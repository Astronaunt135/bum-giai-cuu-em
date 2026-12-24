// ===== Nhiệm vụ "Mật Khẩu Ninja" (tumat) — từ nhìn là đọc (tricky words): nhớ mặt chữ, không ghép từng âm =====
(function () {
  const { EN, pic } = G.K3, K = '#2b2140', st = `stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
  G.learn.SKILLS['ph.tumat'] = 'Từ nhìn là đọc (tricky words)';
  const pick = (a, n) => G.shuffle([...a]).slice(0, n), one = a => pick(a, 1)[0], Cap = w => w[0].toUpperCase() + w.slice(1), low = w => (w === 'I' ? w : w.toLowerCase());

  // từ gây nhầm: FAR khác hẳn (mức 1), NEAR gần giống (mức 2, 3)
  const FAR = { the: ['no', 'my', 'go'], to: ['she', 'my', 'he'], I: ['the', 'go', 'she'], no: ['he', 'the', 'my'], go: ['she', 'the', 'my'], he: ['to', 'no', 'go'], she: ['to', 'no', 'my'], my: ['he', 'go', 'to'] };
  const NEAR = { the: ['he', 'they', 'to', 'she'], to: ['the', 'no', 'go'], no: ['go', 'to', 'me'], go: ['no', 'to', 'he'], he: ['she', 'we', 'me', 'be', 'the'], she: ['he', 'the', 'we'], we: ['he', 'me', 'was', 'be'], me: ['my', 'we', 'he', 'be'], be: ['he', 'we', 'me'], was: ['we', 'are', 'you'], my: ['me', 'we', 'be'], you: ['to', 'they', 'my'], they: ['the', 'you', 'he', 'my'], are: ['was', 'we', 'be'] };
  const WORDS = ['I', ...Object.keys(NEAR)];
  const VI = { the: 'Từ này đứng trước tên một vật.', to: 'Từ này nghĩa là tới.', I: 'Từ này nghĩa là mình.', no: 'Từ này nghĩa là không.', go: 'Từ này nghĩa là đi.', he: 'Từ này chỉ một bạn trai.', she: 'Từ này chỉ một bạn gái.', we: 'Từ này nghĩa là chúng mình.', me: 'Từ này là mình, nhưng không đứng đầu câu.', be: 'Từ này nghĩa là trở thành.', was: 'Từ này kể chuyện đã qua.', my: 'Từ này nghĩa là của mình.', you: 'Từ này nghĩa là bạn.', they: 'Từ này nghĩa là các bạn ấy.', are: 'Từ này đi với nhiều bạn.' };
  const P = {
    pass: 'Mật khẩu là', find: 'Con tìm chữ đó để mở cổng nhé.', chose: 'Con chọn', first: 'Chữ cần tìm bắt đầu bằng', last: 'Chữ cần tìm kết thúc bằng', open: 'Cổng mở rồi!', trick: 'Từ này mình nhìn là đọc ngay.',
    who: 'Ninja nào đọc đúng chữ trên cổng?', touch: 'Con chạm từng bạn để nghe nhé.', says: 'Bạn này đọc từ', cmp: 'Con so chữ này với chữ trên cổng nhé.',
    dart: 'Con bắt hết phi tiêu có chữ', dartX: 'Phi tiêu này ghi chữ',
    gap: 'Con nghe câu, rồi tìm từ còn thiếu nhé.', gap3: 'Con nhìn hình. Từ nào còn thiếu?', noFit: 'Từ này chưa hợp với câu.', hear: 'Con nghe cả câu nhé.', look: 'Con nhìn lại hình nhé.',
    see: 'Con nhìn kỹ mật khẩu nhé.', hide: 'Bùm! Khói che mất rồi. Con xếp lại nhé.', again: 'Con nhìn lại mật khẩu nhé.',
    make: 'Con nhìn hình rồi xếp thành câu nhé.', cap: 'Từ đầu câu có chữ in hoa.',
    bug: 'Ninja viết nhầm một từ. Con nghe câu đúng nhé.', bug2: 'Con chạm vào từ viết nhầm nhé.', fine: 'Từ này viết đúng rồi. Nó đọc là', fix: 'Sửa lại là đúng rồi!',
    say: 'Con đọc to cùng ninja nhé.', end: 'Mọi cổng đã mở! Con là ninja đọc chữ siêu giỏi!',
  };

  // ---- hình: khung 280x170 ----
  const face = (x, y, girl, mood = 'vui', k = 1, extra = '') => `<g transform="translate(${x} ${y}) scale(${k})">${girl ? `<path d="M-25 26Q-36-30 0-31T25 26Q14 30 12 10H-12Q-14 30-25 26z" fill="#8a4a2a" ${st}/>` : ''}<circle r="22" fill="#ffd9b8" ${st}/>${girl ? `<path d="M-21-6Q-10-10-4-20Q8-8 21-6Q18-26 0-26T-21-6z" fill="#8a4a2a" ${st}/><path d="M12-26l14-8v16zM12-26l-10-10-2 14z" fill="#ff5c8a" ${st} stroke-width="3"/>` : `<path d="M-22-4Q-24-28 0-28T22-4Q14-8 12-14Q0-6-14-13Q-16-6-22-4z" fill="#3d2c26" ${st}/>`}<circle cx="-8" cy="2" r="3" fill="${K}"/><circle cx="8" cy="2" r="3" fill="${K}"/><path d="${mood === 'buon' ? 'M-7 14q7-8 14 0' : 'M-7 9q7 8 14 0'}" fill="none" ${st} stroke-width="3.5"/>${mood === 'buon' ? '<path d="M-13 7q-6 9 0 11t0-11z" fill="#4fb4ff"/>' : ''}${extra}</g>`;
  const kid = (x, y, girl, o = {}) => `<g transform="translate(${x} ${y})">${o.sit ? `<path d="M-9 58V92h-9M9 58V92h9" fill="none" ${st} stroke-width="8"/>` : o.walk ? `<path d="M-4 58L-16 88h-8M6 58L18 84l8-3" fill="none" ${st} stroke-width="8"/>` : `<path d="M-8 58V88h-8M8 58V88h8" fill="none" ${st} stroke-width="8"/>`}${o.arm || `<path d="M-14 34L-28 48M14 34L30 ${o.walk ? 42 : 48}" ${st} stroke-width="8"/>`}<path d="${girl ? 'M-12 22H12L24 64H-24z' : 'M-16 22H16V62H-16z'}" fill="${o.c || (girl ? '#ff8ab8' : '#4f9dff')}" ${st}/>${face(0, 0, girl, o.mood, 1, o.extra)}</g>`;
  const em = (e, x, y, s) => `<text x="${x}" y="${y}" font-size="${s}" text-anchor="middle">${e}</text>`;
  const talk = (x, y, inner = '') => `<path d="M${x} ${y}h44q9 0 9 9v16q0 9-9 9h-26l-14 13 2-13h-6q-9 0-9-9v-16q0-9 9-9z" fill="#fff" ${st}/>${inner || [8, 22, 36].map(d => `<circle cx="${x + d}" cy="${y + 17}" r="4" fill="${K}"/>`).join('')}`;
  const BUS = (x, y, k = 1, win = '') => `<g transform="translate(${x} ${y}) scale(${k})"><rect width="150" height="92" rx="16" fill="#ff5c5c" ${st}/><path d="M12 14h40v36H12zM58 14h40v36H58zM106 14h32v64h-32z" fill="#d6f3ff" ${st}/>${win}<path d="M8 62h92" stroke="#ffd23f" stroke-width="7"/><circle cx="34" cy="94" r="15" fill="#4a4560" ${st}/><circle cx="112" cy="94" r="15" fill="#4a4560" ${st}/><circle cx="34" cy="94" r="5" fill="#fff"/><circle cx="112" cy="94" r="5" fill="#fff"/></g>`;
  const BED = (x, y) => `<g transform="translate(${x} ${y})"><path d="M0-34V54M124-8V54" ${st} stroke-width="9"/><path d="M2 14h122v24H2z" fill="#6aa8ff" ${st}/><path d="M6 0h34q8 0 8 14H4z" fill="#fff" ${st}/></g>`;
  const arrow = (x, y, w = 40) => `<path d="M${x} ${y}h${w}m-13-12l14 12-14 12" fill="none" stroke="#ff8a2b" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`;
  const HAT = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-22 0Q-24-34 0-34T22 0z" fill="#ffd23f" ${st}/><path d="M-22-9h44v9h-44z" fill="#ff5c5c" ${st}/><ellipse cy="2" rx="36" ry="7" fill="#ffd23f" ${st}/></g>`;
  const drops = a => a.map(([x, y]) => `<path d="M${x} ${y}q-9 13 0 16t0-16z" fill="#4fb4ff" stroke="${K}" stroke-width="2.5"/>`).join('');
  const ground = '<ellipse cx="140" cy="156" rx="130" ry="11" fill="#bfe3a0"/>';
  const ART = {
    togo: () => ground + kid(48, 58, 0, { walk: 1 }) + talk(62, 4) + arrow(84, 100, 28) + BUS(126, 44, .98),
    bed: () => ground + kid(48, 58, 0, { walk: 1 }) + talk(62, 4) + arrow(86, 104, 34) + BED(142, 96) + em('🌙', 226, 52, 40),
    hebus: () => ground + BUS(38, 16, 1.32, face(78, 34, 0, 'vui', .72)),
    shebox: () => ground + `<path d="M84 84h112v14H84z" fill="#8a5a3b" ${st}/>` + kid(140, 46, 1, { arm: `<path d="M-14 34L-34 12M14 34L34 12" ${st} stroke-width="8"/>` }) + `<path d="M84 92L60 78M196 92l24-14" ${st} stroke-width="7"/><path d="M84 92h112v66H84z" fill="#dba563" ${st}/><path d="M84 122h112" stroke="#fff3d6" stroke-width="9"/>`,
    hesad: () => ground + kid(140, 58, 0, { mood: 'buon' }) + `<path d="M108 26q-14 0-12-14 2-10 14-8 6-12 20-8 14-4 18 8 14-2 14 10 0 12-14 12z" transform="translate(58 6) scale(.9)" fill="#a9b4cc" ${st}/>` + drops([[178, 42], [198, 46], [216, 40]]),
    shebed: () => ground + BED(78, 102) + kid(156, 40, 1, { sit: 1 }),
    log: () => ground + `<path d="M48 108h180a10 17 0 0 1 0 34H48z" fill="#a9764a" ${st}/><ellipse cx="48" cy="125" rx="11" ry="17" fill="#e6bd8a" ${st}/><path d="M90 120h34M150 130h40" stroke="#7a5030" stroke-width="4" stroke-linecap="round"/>` + kid(98, 46, 0, { sit: 1 }) + kid(168, 46, 1, { sit: 1 }) + talk(206, 4),
    pigs: () => ground + em('🐖', 56, 146, 74) + em('🐖', 140, 116, 70) + em('🐖', 222, 146, 74),
    dogs: () => ground + em('🐕', 82, 142, 92) + em('🐕', 198, 142, 92) + drops([[30, 36], [62, 20], [98, 40], [136, 18], [168, 40], [204, 18], [240, 38], [138, 74], [138, 112]]),
    egg: () => ground + `<g stroke-dasharray="9 7"><path d="M62 52q32 0 34 52 0 38-34 38t-34-38q2-52 34-52z" fill="#fff6e0" stroke="${K}" stroke-width="4"/></g>` + arrow(114, 104, 46) + em('🐥', 218, 146, 88),
    cat: () => ground + kid(140, 58, 0, { c: '#ff9a3d', extra: `<path d="M-24-12l-2-30 20 12zM24-12l2-30-20 12z" fill="#ff9a3d" ${st}/><path d="M-3 5h6l-3 4z" fill="#ff5c8a"/><path d="M-13 6l-22-4M-13 10l-22 4M13 6l22-4M13 10l22 4" stroke="${K}" stroke-width="2.5"/>` }) + `<path d="M156 116q42 6 34-34" fill="none" stroke="${K}" stroke-width="13" stroke-linecap="round"/><path d="M156 116q42 6 34-34" fill="none" stroke="#ff9a3d" stroke-width="6" stroke-linecap="round"/>` + talk(56, 6),
    hat: () => ground + kid(136, 60, 0, { arm: `<path d="M-14 34L-34 50M14 34L34 44" ${st} stroke-width="8"/>` }) + HAT(192, 108, 1.15) + talk(162, 6),
    me: () => ground + kid(140, 58, 1, { arm: `<path d="M-14 34L-40 4M14 34L4 44" ${st} stroke-width="8"/>` }) + talk(172, 8) + em('✨', 72, 44, 34) + em('✨', 214, 112, 30),
    see: () => ground + kid(60, 58, 0, { arm: `<path d="M-14 34L-28 48M14 34L46 34" ${st} stroke-width="8"/>` }) + talk(74, 4) + arrow(118, 92, 34) + kid(222, 62, 1) + `<path d="M172 96q4-22 26-16 18-14 34 2 26-2 24 22 8 22-14 48h-64q-18-22-6-56z" fill="#5fbf5a" ${st}/>`,
    nodogs: () => `<circle cx="140" cy="84" r="74" fill="#fff" ${st}/>` + em('🐕', 140, 120, 92) + `<circle cx="140" cy="84" r="66" fill="none" stroke="#e8313f" stroke-width="15"/><path d="M94 38l92 92" stroke="#e8313f" stroke-width="15"/>`,
    pig: () => ground + em('🐷', 118, 146, 118) + talk(190, 14),
  };
  // câu: s = các từ, g = vị trí từ còn thiếu, x = nhiễu (đúng một đáp án hợp câu và hình), e = từ thừa khi xếp, b = [vị trí, từ viết nhầm]
  const S = [
    { a: 'togo', s: 'I go to the bus.', g: 2, x: ['no', 'me'], e: 'no', b: [[2, 'no'], [3, 'he'], [1, 'no']] }, { a: 'togo', s: 'I go to the bus.', g: 3, x: ['he', 'she'] },
    { a: 'bed', s: 'I go to bed.', g: 1, x: ['no', 'he'], b: [[1, 'no'], [2, 'the']] }, { a: 'hebus', s: 'He is on the bus.', g: 0, x: ['she', 'we'], e: 'She', b: [[0, 'She'], [3, 'they']] },
    { a: 'shebox', s: 'She is in the box.', g: 0, x: ['he', 'we'], e: 'He', b: [[0, 'He'], [3, 'he']] }, { a: 'hesad', s: 'He is sad.', g: 0, x: ['she', 'they'], b: [[0, 'She']] },
    { a: 'shebed', s: 'She is on the bed.', g: 0, x: ['he', 'they'], e: 'He', b: [[0, 'He'], [3, 'they']] }, { a: 'log', s: 'We are on the log.', g: 0, x: ['he', 'she'], e: 'He', b: [[0, 'Me'], [1, 'was']] },
    { a: 'pigs', s: 'They are pigs.', g: 0, x: ['he', 'she'], b: [[0, 'The'], [1, 'was']] }, { a: 'dogs', s: 'The dogs are wet.', g: 2, x: ['she', 'my'], e: 'she', b: [[0, 'They'], [2, 'was']] },
    { a: 'egg', s: 'It was an egg.', g: 1, x: ['we', 'they'], e: 'we', b: [[1, 'we']] }, { a: 'cat', s: 'I can be a cat.', g: 2, x: ['he', 'me'], e: 'me', b: [[2, 'he'], [2, 'me']] },
    { a: 'hat', s: 'It is my hat.', g: 2, x: ['me', 'he'], e: 'me', b: [[2, 'me']] }, { a: 'me', s: 'Look at me!', g: 2, x: ['my', 'he'], b: [[2, 'my']] },
    { a: 'see', s: 'I can see you!', g: 3, x: ['my', 'he'], e: 'he', b: [[3, 'they'], [3, 'my']] }, { a: 'nodogs', s: 'No dogs!', g: 0, x: ['we', 'she'] }, { a: 'pig', s: 'I am a pig.', g: 0, x: ['he', 'we'] },
  ].map(o => { const w = o.s.replace(/[.!]$/, '').split(' '); return { ...o, w, end: o.s.slice(-1), k: low(w[o.g]), pre: w.slice(0, o.g).join(' '), post: w.slice(o.g + 1).join(' ') }; });

  const ninja = (c, open) => `<svg viewBox="0 0 110 130"><path d="M88 34l20-12-4 18 6 12-20-4z" fill="#ff4d5e" ${st}/><path d="M22 126Q18 74 55 74T88 126z" fill="${c}" ${st}/><path d="M34 78l42 34" stroke="${K}" stroke-width="9"/><path d="M34 78l42 34" stroke="#ffd23f" stroke-width="4"/><circle cx="55" cy="44" r="38" fill="${c}" ${st}/><path d="M20 38Q55 26 90 38V58Q55 68 20 58z" fill="#ffd9b8" ${st}/><path d="M19 28Q55 14 91 28V38Q55 26 19 38z" fill="#ff4d5e" ${st}/><circle cx="41" cy="48" r="6" fill="${K}"/><circle cx="69" cy="48" r="6" fill="${K}"/><circle cx="43" cy="46" r="2" fill="#fff"/><circle cx="71" cy="46" r="2" fill="#fff"/>${open ? '<ellipse cx="55" cy="72" rx="7" ry="5" fill="#fff" opacity=".6"/>' : ''}</svg>`;
  const NC = ['#3f7be0', '#2fa36b', '#8a55d6'];
  const star = c => `<svg viewBox="0 0 120 120"><path d="M60 2L76 38 118 60 80 78 60 118 42 80 2 60 40 42z" fill="${c}" ${st}/><path d="M60 2L76 38 60 60zM118 60L80 78 60 60zM60 118L42 80 60 60zM2 60L40 42 60 60z" fill="#fff" opacity=".28"/></svg>`;

  const CSS = `
.TM-gw{display:flex;align-items:flex-end;gap:26px;margin-right:60px}
.TM-nj{width:170px;flex:none}.TM-nj svg,.TM-one svg{width:100%;display:block;overflow:visible}
.TM-gate{position:relative;width:440px;height:372px;flex:none}
.TM-gate>svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.TM-hole{position:absolute;left:62px;right:62px;top:92px;bottom:10px;overflow:hidden;background:radial-gradient(#fff6b8,#ffc94a);display:flex;align-items:center;justify-content:center;font-size:130px}
.TM-hole i{font-style:normal;transform:scale(.3);transition:transform .7s .35s cubic-bezier(.3,1.7,.5,1)}
.TM-door{position:absolute;top:0;bottom:0;width:50%;background:repeating-linear-gradient(90deg,#b56a3a 0 34px,#a35c30 34px 38px);border:5px solid ${K};box-sizing:border-box;transition:transform .9s ease-in-out}
.TM-door.l{left:0}.TM-door.r{right:0}
.TM-plate{position:absolute;left:50%;top:58%;transform:translate(-50%,-50%);min-width:200px;height:124px;padding:0 24px;box-sizing:border-box;background:#fff8e4;border:6px solid ${K};border-radius:20px;font-weight:900;font-size:88px;line-height:104px;text-align:center;transition:transform .5s,opacity .5s;overflow:hidden}
.TM-plate.puff:after{content:"💨";position:absolute;inset:0;background:#8b86a8;font-size:74px;line-height:112px;animation:K3-swap .35s}
.TM-open .TM-door.l{transform:translateX(-88%)}.TM-open .TM-door.r{transform:translateX(88%)}.TM-open .TM-hole i{transform:none}
.TM-open .TM-plate{transform:translate(-50%,-50%) translateY(-157px) scale(.62)}
.TM-open+.TM-nj,.TM-hop{animation:TM-hop .45s 4 alternate ease-out}
@keyframes TM-hop{to{transform:translateY(-26px)}}
.TM-gate.s{width:360px;height:290px}.TM-gate.s .TM-hole{left:51px;right:51px;top:72px;bottom:8px;font-size:100px}.TM-gate.s .TM-plate{height:104px;font-size:74px;line-height:86px;min-width:176px}.TM-gate.s .TM-plate.puff:after{line-height:92px;font-size:62px}
.TM-gate.s.TM-open .TM-plate{transform:translate(-50%,-50%) translateY(-124px) scale(.55)}
.q_tumat3 .K3-card.TM-w{font-size:80px;min-width:200px;background:#fff8e4;line-height:1;padding-bottom:12px}
.q_tumat3 .K3-card.TM-w.bad{background:#ffd0da}.q_tumat3 .K3-card.TM-w.ok{background:#d9ffc9}
.q_tumat3 .K3-card.TM-l{font-size:78px;min-width:122px;padding:0 0 10px;line-height:1}
.q_tumat3 .K3-card.TM-s{font-size:44px;min-width:104px;height:120px;padding:0 14px;border-radius:26px}
.q_tumat3 .K3-slot i{font-weight:900;font-size:42px;color:${K}}.q_tumat3 .TM-big .K3-slot i{font-size:70px}
.TM-njs{display:flex;gap:40px;margin-right:104px;margin-left:104px}
.TM-one{width:150px;height:196px;padding:6px 12px;border-radius:30px;border:6px solid transparent;background:rgba(255,255,255,.35);position:relative;font-family:inherit;color:${K}}
.TM-one svg{height:176px}
.TM-one.sel{background:#ffe14d;border-color:${K}}
.TM-one u{position:absolute;left:14px;right:14px;top:-34px;padding:0 0 6px;background:#fff;border:5px solid ${K};border-radius:18px;font-size:46px;font-weight:900;text-decoration:none;line-height:1.1;z-index:3;animation:K3-swap .3s}
.TM-sky{display:grid;grid-template-columns:repeat(var(--n),176px);gap:18px 20px;justify-content:center;margin:0 0 96px 40px}
.TM-d{width:176px;height:176px;background:none;border:0;padding:0;position:relative;font-family:inherit;color:${K}}
.TM-d svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;transition:transform .8s}
.TM-d b{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);min-width:112px;height:84px;box-sizing:border-box;padding:0 10px;border-radius:44px;background:#fff8e4;border:5px solid ${K};font-size:50px;line-height:66px}
.q_tumat3 .TM-d.found{outline:0}.TM-d.found svg{transform:rotate(720deg) scale(1.08);filter:drop-shadow(0 0 14px #ffe14d)}.TM-d.found b{background:#a8f08c}
.q_tumat3 .TM-d.bad b{background:#ffb3c2}
.TM-pic{width:470px;height:286px;background:#e9f8ff;border:6px solid ${K};border-radius:30px;box-shadow:0 8px 0 ${K};padding:8px;box-sizing:border-box;overflow:hidden;flex:none}
.TM-pic svg{width:100%;height:100%;display:block}
.TM-pic.s{width:410px;height:252px}
.TM-go svg{animation:TM-hop2 .4s 6 alternate ease-out}@keyframes TM-hop2{to{transform:translateY(-10px) scale(1.04)}}
.TM-sen{background:#fff8e4;border:6px solid ${K};border-radius:26px;box-shadow:0 8px 0 ${K};padding:4px 30px 12px;font-size:62px;font-weight:900;display:flex;gap:.28em;align-items:center;white-space:nowrap;margin-right:110px;margin-left:110px}
.TM-sen .gap{min-width:132px;height:76px;border:5px dashed #ff8a2b;border-radius:18px;background:#fff1c2;display:flex;align-items:center;justify-content:center;padding:0 10px}
.TM-sen .gap.full{border-style:solid;border-color:#3f9e2c;background:#d9ffc9;animation:K3-swap .4s}
.TM-sen button{font:inherit;color:inherit;background:#fff;border:5px solid ${K};border-radius:20px;min-width:92px;height:96px;padding:0 14px 6px;transition:background .2s}
.TM-sen button.bad{background:#ffb3c2}.q_tumat3 .TM-sen .found{background:#d9ffc9}
.TM-sen.bug{gap:14px;padding:16px 22px;margin:0}
.q_tumat3 .g-locked:not(.K3-card):not(.K3-ear){opacity:1;filter:none}
`;
  const bam = (x, h, k = 1) => `<g transform="translate(${x} 800) scale(${k})">${Array.from({ length: Math.ceil(h / 90) }, (_, i) => `<rect x="-13" y="${-90 * (i + 1)}" width="26" height="88" rx="7" fill="#58b368" ${st}/>`).join('')}<path d="M12-190q50-34 78-6-40 24-78 6zM-12-330q-50-34-78-6 40 24 78 6zM12-420q46-40 78-18-34 32-78 18z" fill="#7fd07a" ${st}/></g>`;
  const pagoda = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})" stroke="${K}" stroke-width="4" stroke-linejoin="round">${[0, 1, 2].map(i => `<path d="M${-60 + i * 12} ${-i * 78}v-50h${120 - i * 24}v50z" fill="#ffe0b0"/><path d="M-12 ${-i * 78}v-30h24v30z" fill="#ffb84a"/><path d="M${-104 + i * 16} ${-44 - i * 78}Q-60 ${-58 - i * 78}-44 ${-84 - i * 78}h88Q60 ${-58 - i * 78} ${104 - i * 16} ${-44 - i * 78}z" fill="#d9485a"/>`).join('')}<path d="M0-240v-34" stroke-width="8"/></g>`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="tumatSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a5fc7"/><stop offset=".6" stop-color="#c58be0"/><stop offset="1" stop-color="#ffc1a8"/></linearGradient></defs><rect width="1280" height="800" fill="url(#tumatSky)"/><circle cx="930" cy="170" r="92" fill="#fff3c4"/><circle cx="900" cy="150" r="14" fill="#ffe59a"/><circle cx="960" cy="196" r="20" fill="#ffe59a"/>${G.K3.stars(38, 330, 11)}<path d="M0 520Q200 360 420 500T860 470T1280 500V800H0z" fill="#8c78c9"/>${pagoda(150, 570, 1)}${pagoda(1150, 610, 1.15)}<path d="M0 590Q640 520 1280 600V800H0z" fill="#7cc58a"/><path d="M0 690Q640 630 1280 700V800H0z" fill="#5aa873"/>${bam(28, 520)}${bam(1254, 640)}${bam(1196, 300, .8)}</svg>`;
  const FRAME = `<svg viewBox="0 0 440 372" preserveAspectRatio="none"><path d="M36 74h30v294H36zM374 74h30v294h-30z" fill="#d9384a" ${st} stroke-width="6"/><path d="M48 62h344v30H48z" fill="#d9384a" ${st} stroke-width="6"/><path d="M4 8Q220 44 436 8L420 58Q220 80 20 58z" fill="#3d3560" ${st} stroke-width="6"/><path d="M26 362h50v12H26zM364 362h50v12h-50z" fill="#3d3560" ${st}/></svg>`;
  const gate = (txt, small) => G.el('div', 'TM-gate' + (small ? ' s' : ''), `${FRAME}<div class="TM-hole"><i>${one(['🐉', '🎁', '💎', '🍣', '🐼', '👑', '🦊', '🍩'])}</i><div class="TM-door l"></div><div class="TM-door r"></div></div><div class="TM-plate">${txt}</div>`);
  const withNinja = g => { const b = G.el('div', 'TM-gw'); b.append(g, G.el('div', 'TM-nj', ninja('#4a4a8c'))); return b; };
  const stack = (...e) => { const b = G.el('div', 'Q-stack'); b.append(...e); return b; }, picture = (a, s) => G.el('div', 'TM-pic' + (s ? ' s' : ''), `<svg viewBox="0 0 280 170">${ART[a]()}</svg>`);
  const L = x => EN('letter ' + x.toUpperCase());

  function rounds(c, lv) {
    // chữ khác nhau ở đâu: chữ đầu, hoặc chữ cuối
    const clue = (w, x) => c.say(w[0].toLowerCase() !== x[0].toLowerCase() ? [P.first, L(w[0])] : [P.last, L(w[w.length - 1])]);
    const open = async (g, w) => { const pl = g.querySelector('.TM-plate'); pl.classList.remove('puff'); pl.textContent = w; g.classList.add('TM-open'); G.sfx('pop'); await c.nap(900); await c.say([P.open, EN(w)]); };
    // nghe từ, chọn chữ
    const nghe = (w, bad) => () => {
      const g = gate('🔒');
      return c.choice({
        key: 'nghe-' + w, label: `Nghe "${w}", chọn chữ`, scene: withNinja(g), options: [w, ...bad].map(x => ({ x, ok: x === w, cls: 'TM-w', html: x })),
        ask: async re => { await c.say([P.pass, EN(w)]); await c.nap(250); await c.say(EN(w)); if (!re) await c.say(P.find); },
        explain: async o => { await c.say([P.chose, EN(o.x)]); await clue(w, o.x); await c.say([P.pass, EN(w)]); }, after: () => open(g, w),
      });
    };
    // nhìn chữ, chọn ninja đọc đúng
    const nhin = (w, bad) => () => {
      let who, sel = null, g; const xs = G.shuffle([w, ...bad]);
      const set = e => { sel = e; who.forEach(x => x.classList.toggle('sel', x === e)); }, okE = () => who.find(e => e._w === w);
      const show = async e => { e.insertAdjacentHTML('beforeend', `<u>${e._w}</u>`); await c.say([P.says, EN(e._w)]); };
      return c.make({
        key: 'nhin-' + w, label: `Nhìn chữ "${w}", chọn tiếng đọc`,
        build(host, api) { g = gate(w, 1); const r = G.el('div', 'TM-njs'); who = xs.map((x, i) => { const e = G.el('button', 'TM-one', ninja(NC[i])); e._w = x; api.on(e, async () => { set(e); c.retrigger(e, 'TM-hop'); await c.say(EN(e._w)); }); r.appendChild(e); return e; }); host.append(g, r); },
        ready: () => !!sel, check: () => sel._w === w || 'sai', wrong: () => set(who.find(e => e._w !== w)),
        reset: () => { const v = G.shuffle(who.map(e => e._w)); who.forEach((e, i) => { e._w = v[i]; e.querySelectorAll('u').forEach(u => u.remove()); }); set(null); },
        solve: async fast => { set(okE()); if (!fast) await show(okE()); },
        ask: () => c.say([P.who, P.touch]), explain: async () => { await show(sel); await c.say(P.cmp); }, brief: () => show(sel), after: () => open(g, w),
      });
    };
    // bắt hết phi tiêu có một chữ
    const phi = (w, bad, n, k) => () => {
      const box = G.el('div', 'TM-sky'); box.style.setProperty('--n', n / 2);
      const col = ['#ff8a5c', '#6fc3ff', '#b48cff', '#ffd23f', '#7ee0b0'], xs = [...Array(k).fill(w), ...Array.from({ length: n - k }, (_, i) => bad[i % bad.length])];
      const T = xs.map((x, i) => { const el = G.el('button', 'TM-d', `${star(col[i % 5])}<b>${x}</b>`); return { el, x, ok: x === w }; }), mix = () => G.shuffle([...T]).forEach(t => box.appendChild(t.el)); mix();
      return c.tap({ key: 'phi-' + w, label: `Tìm mọi chữ "${w}"`, scene: box, targets: T, reshuffle: mix, ask: () => c.say([P.dart, EN(w)]), explain: async t => { await c.say([P.dartX, EN(t.x)]); await clue(w, t.x); }, found: () => c.say(EN(w)), after: () => c.say(P.trick) });
    };
    const read = async o => { await c.say(P.say); await c.say(EN(o.s)); await c.nap(1000); };
    // điền từ vào câu có hình; tuNghi: không đọc hộ từ thiếu
    const dien = (o, tuNghi, n = 3) => () => {
      const f = w => (o.g ? w : Cap(w)), p = picture(o.a), s = G.el('div', 'TM-sen', o.w.map((w, i) => i === o.g ? '<span class="gap"></span>' : `<span>${w}${i === o.w.length - 1 ? o.end : ''}</span>`).join('') + (o.g === o.w.length - 1 ? `<span>${o.end}</span>` : ''));
      const parts = async () => { if (o.pre) await c.say(EN(o.pre)); G.sfx('pop'); await c.nap(650); if (o.post) await c.say(EN(o.post)); };
      return c.choice({
        key: `dien-${o.a}-${o.k}`, label: `Điền từ "${o.k}": ${o.s}`, scene: stack(p, s), reask: tuNghi ? P.look : undefined, options: [o.k, ...o.x].slice(0, n).map(x => ({ x, ok: x === o.k, cls: 'TM-w', html: f(x) })),
        ask: async () => { if (tuNghi) { await c.say(P.gap3); await parts(); } else await c.say([P.gap, EN(o.s)]); },
        explain: async e => { await c.say([P.chose, EN(e.x)]); await c.say([VI[e.x], P.noFit]); if (tuNghi) await parts(); else await c.say([P.hear, EN(o.s)]); }, brief: () => c.say([EN(o.s), VI[o.k]]),
        after: async () => { const b = s.querySelector('.gap'); b.textContent = f(o.k); b.classList.add('full'); p.classList.add('TM-go'); G.sfx('pop'); await read(o); },
      });
    };
    // nhớ mặt chữ: nhìn mật khẩu, khói che, xếp lại từng chữ cái
    const nho = (w, extra) => () => {
      const g = gate(w, 1), pl = g.querySelector('.TM-plate'), dec = pick([...'aehmnostuwy'].filter(x => !w.includes(x)), extra);
      const peek = async t => { pl.classList.remove('puff'); await c.say([t, EN(w)]); await c.nap(1500); pl.classList.add('puff'); G.sfx('pop'); };
      const sc = G.el('div', '', ''); sc.appendChild(g); setTimeout(() => sc.parentNode && sc.parentNode.classList.add('TM-big'));
      return c.order({
        key: 'nho-' + w, label: `Nhớ và xếp lại chữ "${w}"`, scene: sc, slots: [...w].map(() => ''), slotSize: [112, 104], items: [...[...w].map((x, pos) => ({ x, pos })), ...dec.map(x => ({ x }))].map(o => ({ ...o, cls: 'TM-l', html: o.x })),
        ask: async () => { await peek(P.see); await c.say(P.hide); }, explain: async o => { await c.say([P.chose, L(o.x)]); await peek(P.again); }, brief: () => peek(P.again), placed: o => c.say(L(o.x)), after: () => open(g, w),
      });
    };
    // xếp từ thành câu hợp với hình
    const xep = o => () => {
      const p = picture(o.a, 1), n = o.w.length;
      return c.order({
        key: 'xep-' + o.a, label: `Xếp câu: ${o.s}`, scene: p, slots: o.w.map(() => ''), slotSize: [Math.min(170, 780 / n - 18), 92], reask: P.look,
        items: [...o.w.map((w, pos) => ({ w, pos })), { w: o.e }].map(e => ({ ...e, cls: 'TM-s', html: e.w + (e.pos === n - 1 ? o.end : '') })),
        ask: () => c.say(P.make), explain: async (e, pos) => { await c.say([P.chose, EN(low(e.w))]); if (!pos && e.w === low(e.w)) await c.say(P.cap); else if (VI[low(e.w)] && e.pos == null) await c.say([VI[low(e.w)], P.noFit]); else await c.say([P.hear, EN(o.s)]); }, brief: () => c.say([P.hear, EN(o.s)]), placed: e => c.say(EN(low(e.w))), after: async () => { p.classList.add('TM-go'); await read(o); },
      });
    };
    // tìm từ viết nhầm: nghe câu đúng, so với chữ
    const loi = o => () => {
      const [at, bad] = one(o.b), p = picture(o.a), s = G.el('div', 'TM-sen bug'), T = o.w.map((w, i) => { const x = i === at ? bad : w, el = G.el('button', '', x + (i === o.w.length - 1 ? o.end : '')); s.appendChild(el); return { el, x, ok: i === at }; });
      return c.tap({
        key: `loi-${o.a}-${low(o.w[at])}`, label: `Tìm từ viết nhầm: ${o.w[at]} thành ${bad}`, scene: stack(p, s), targets: T, ask: async re => { if (!re) await c.say(P.bug); await c.say(EN(o.s)); if (!re) await c.say(P.bug2); },
        explain: async t => { await c.say([P.fine, EN(low(t.x))]); await c.say([P.hear, EN(o.s)]); }, found: async t => { await c.say(EN(low(bad))); t.el.textContent = o.w[at] + (at === o.w.length - 1 ? o.end : ''); c.retrigger(t.el, 'swap'); G.sfx('pop'); await c.say(P.fix); }, after: async () => { p.classList.add('TM-go'); await read(o); },
      });
    };
    // các câu khác hình và khác từ thiếu
    const sens = (n, ok = () => true) => { const out = []; G.shuffle([...S]).filter(ok).forEach(o => { if (out.length < n && !out.some(p => p.a === o.a || p.k === o.k)) out.push(o); }); return out; };
    if (lv === 1) {
      const w = pick(Object.keys(FAR), 4), [s] = sens(1, o => FAR[o.k] && o.a !== 'nodogs' && !w.slice(0, 3).includes(o.k));
      return [nghe(w[0], pick(FAR[w[0]], 1)), phi(w[1], FAR[w[1]], 6, 3), nghe(w[2], pick(FAR[w[2]], 2)), nhin(w[3], pick(FAR[w[3]], 1)), dien(s, false)];
    }
    if (lv === 2) {
      const h = one(['the', 'she', 'was', 'you', 'are']), w = pick(Object.keys(NEAR).filter(x => x !== h), 3), s = sens(2, o => !w.includes(o.k));
      return [nghe(w[0], pick(NEAR[w[0]], 2)), dien(s[0], false), phi(w[1], NEAR[w[1]], 8, 3), nhin(w[2], pick(NEAR[w[2]], 2)), dien(s[1], false), nho(h, 0)];
    }
    const x = sens(2, o => o.e), used = x.map(o => o.a), l = sens(1, o => o.b && !used.includes(o.a)), d = sens(2, o => !used.includes(o.a) && o.a !== l[0].a);
    return [dien(d[0], true), nho(one(['they', 'was', 'you', 'are', 'she']), 2), xep(x[0]), loi(l[0]), dien(d[1], true), xep(x[1])];
  }

  const uniq = a => [...new Set(a)];
  G.Q.add({
    id: 'tumat', fresh: true, area: 'phonics', skill: 'ph.tumat', trains: ['ph.cau', 'ph.gan'],
    title: 'Mật Khẩu Ninja', icon: '🥷', who: '🥷',
    story: h => `${h} ơi, cổng thành ninja khoá mất rồi. Giúp mình với!`,
    goals: ['Mình nghe mật khẩu rồi mở cổng nhé.', 'Mình đọc nhanh các mật khẩu gần giống nhau nhé.', 'Thử thách khó đây! Mình điền từ và xếp câu nhé.'],
    end: P.end, css: CSS, bg: BG, rounds, finale: () => { const g = gate('👑'); setTimeout(() => g.classList.add('TM-open'), 500); return withNinja(g); },
    lines: () => [...Object.values(P), ...Object.values(VI), ...uniq([...WORDS, ...S.flatMap(o => [o.s, ...o.w.map(low), o.pre, o.post]), ...[...new Set(WORDS.join('').toLowerCase())].map(x => 'letter ' + x.toUpperCase())]).filter(Boolean).map(EN)],
  });
})();


// ===== Nhiệm vụ "Lò Bánh Vần" (van) — bỏ miếng âm đầu, miếng vần, miếng dấu vào lò để nướng ra một tiếng có hình =====
(function () {
  const { card, pic } = G.K3, K = '#2b2140', S = `stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
  // ---------- hình tự vẽ (khung 100x100)
  const blob = col => `<path d="M50 8q14 8 28 6 14 14 8 32 12 16-2 30-12 18-32 14-22 8-36-8-14-14-6-32-4-20 14-30 12-2 26-12z" fill="${col}" ${S}/><path d="M30 32q6-10 16-12" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none" opacity=".8"/>`;
  const ART = {
    ban: `<path d="M20 50v42M80 50v42" stroke="${K}" stroke-width="13" stroke-linecap="round"/><path d="M20 50v42M80 50v42" stroke="#c98a5a" stroke-width="6" stroke-linecap="round"/><rect x="4" y="38" width="92" height="16" rx="6" fill="#e0a26c" ${S}/><path d="M42 38l-4-20h24l-4 20z" fill="#7cc8ff" ${S}/><circle cx="42" cy="13" r="8" fill="#ff7a9c" ${S}/><circle cx="58" cy="13" r="8" fill="#ffd23f" ${S}/>`,
    quay: `<rect x="12" y="34" width="7" height="58" fill="#c98a5a" ${S}/><rect x="81" y="34" width="7" height="58" fill="#c98a5a" ${S}/><circle cx="50" cy="46" r="13" fill="#ffd9b8" ${S}/><path d="M37 43q13-18 26 0z" fill="${K}"/><circle cx="45" cy="47" r="2.4" fill="${K}"/><circle cx="55" cy="47" r="2.4" fill="${K}"/><path d="M45 52q5 4 10 0" stroke="${K}" stroke-width="2.6" fill="none"/><rect x="6" y="66" width="88" height="28" rx="4" fill="#e0a26c" ${S}/><g ${S}><circle cx="24" cy="63" r="8" fill="#ff5a4e"/><circle cx="40" cy="63" r="8" fill="#ff9f2e"/><circle cx="60" cy="63" r="8" fill="#7ed957"/><circle cx="76" cy="63" r="8" fill="#ff5a4e"/></g>${[0, 1, 2, 3, 4].map(i => `<path d="M${5 + i * 18} 12h18v16a9 9 0 0 1-18 0z" fill="${i % 2 ? '#fff' : '#ff5a6e'}" ${S}/>`).join('')}`,
    lan: `<path d="M50 96q-4-24 0-44" stroke="#4fa64a" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M50 92q-34 2-38-20 28-2 38 20zM50 92q34 2 38-20-28-2-38 20z" fill="#7ed957" ${S}/><g fill="#d58bff" ${S}><ellipse cx="50" cy="17" rx="11" ry="15"/><ellipse cx="27" cy="33" rx="17" ry="12"/><ellipse cx="73" cy="33" rx="17" ry="12"/><ellipse cx="35" cy="55" rx="11" ry="14" transform="rotate(30 35 55)"/><ellipse cx="65" cy="55" rx="11" ry="14" transform="rotate(-30 65 55)"/></g><circle cx="50" cy="39" r="10" fill="#ffd23f" ${S}/>`,
    cat: `<path d="M2 90q22-10 34-40 8-14 20-4 20 14 42 44z" fill="#ffd98a" ${S}/><g fill="#d9a24a"><circle cx="40" cy="66" r="3"/><circle cx="54" cy="60" r="3"/><circle cx="30" cy="80" r="3"/><circle cx="62" cy="78" r="3"/><circle cx="46" cy="82" r="3"/></g><path d="M76 72V26" stroke="${K}" stroke-width="10" stroke-linecap="round"/><path d="M76 68V26" stroke="#ff7a9c" stroke-width="4" stroke-linecap="round"/><path d="M66 8h20v14a10 10 0 0 1-20 0z" fill="#ff7a9c" ${S}/>`,
    hat: `<g fill="#b5743f" ${S}><path d="M50 8q22 22 16 40-16 14-32 0-6-18 16-40z"/><path d="M26 46q20 20 15 36-15 12-29 0-5-16 14-36z"/><path d="M74 46q20 20 15 36-15 12-29 0-5-16 14-36z"/></g><g stroke="#ffe0b0" stroke-width="4" stroke-linecap="round"><path d="M44 28q-4 8-2 14M21 62q-3 7-1 12M69 62q-3 7-1 12"/></g>`,
    non: `<path d="M22 62q28 58 56 0" fill="none" stroke="#ff7a9c" stroke-width="5"/><path d="M50 12L96 64q-46 18-92 0z" fill="#ffe7a8" ${S}/><path d="M36 28q14 6 28 0M24 42q26 9 52 0M13 54q37 12 74 0" stroke="#d3a548" stroke-width="3.5" fill="none"/>`,
    tron: `<circle cx="50" cy="50" r="42" fill="#5cc8ff" ${S}/><circle cx="36" cy="44" r="5" fill="${K}"/><circle cx="64" cy="44" r="5" fill="${K}"/><path d="M34 62q16 15 32 0" ${S} fill="none"/>`,
    vong: `<circle cx="50" cy="52" r="33" fill="none" stroke="#d3a548" stroke-width="5"/>${Array.from({ length: 12 }, (_, i) => `<circle cx="${(50 + 33 * Math.cos(i * Math.PI / 6)).toFixed(1)}" cy="${(52 + 33 * Math.sin(i * Math.PI / 6)).toFixed(1)}" r="9" fill="${['#ff7a9c', '#ffd23f', '#5cc8ff'][i % 3]}" stroke="${K}" stroke-width="3.5"/>`).join('')}`,
    vongngu: `<path d="M10 96V14M90 96V14" stroke="${K}" stroke-width="13" stroke-linecap="round"/><path d="M10 96V14M90 96V14" stroke="#a9764a" stroke-width="6" stroke-linecap="round"/><path d="M12 30q38 84 76 0-38 34-76 0z" fill="#ff9f6b" ${S}/><path d="M30 52l8 14M44 57l3 17M58 57l-3 17M70 52l-8 14" stroke="#fff" stroke-width="4"/>`,
    bang: `<rect x="5" y="12" width="90" height="62" rx="5" fill="#c98a5a" ${S}/><rect x="13" y="20" width="74" height="46" fill="#2f8f66" stroke="${K}" stroke-width="3"/><path d="M24 54l12-24 12 24M29 46h14M58 34h20M58 46h14" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M24 74l-8 20M76 74l8 20" ${S}/>`,
    hang: `<path d="M3 92Q6 40 30 22 50 2 72 22q24 20 25 70z" fill="#a39bb8" ${S}/><path d="M28 92q-2-46 22-46t22 46z" fill="${K}"/><circle cx="43" cy="68" r="4" fill="#ffd23f"/><circle cx="57" cy="68" r="4" fill="#ffd23f"/><path d="M22 44l8-8M74 34l6 8M14 72h8" ${S}/>`,
    thang: `<path d="M30 6v88M70 6v88M30 22h40M30 40h40M30 58h40M30 76h40" stroke="${K}" stroke-width="14" stroke-linecap="round"/><path d="M30 6v88M70 6v88M30 22h40M30 40h40M30 58h40M30 76h40" stroke="#ffb84d" stroke-width="7" stroke-linecap="round"/>`,
    tam: `<circle cx="50" cy="50" r="45" fill="#fff" ${S}/><text x="50" y="78" text-anchor="middle" font-size="80" font-weight="900" fill="#e8457a" font-family="Nunito,Arial">8</text>`,
  };
  // tiếng: [âm đầu, vần, dấu, hình]; dấu '' là không có dấu
  const H = 'huyền', T1 = 'sắc', R = 'hỏi', NG = 'ngã', Z = 'nặng';
  const RAW = [['c', 'a', T1, '🐟'], ['g', 'a', H, '🐔'], ['b', 'a', H, '👵'], ['b', 'o', H, '🐄'], ['b', 'e', T1, '👶'], ['l', 'a', T1, '🍃'], ['h', 'ô', R, '🐯'], ['d', 'ê', '', '🐐'], ['m', 'e', Z, '👩'], ['m', 'u', NG, '🧢'],
    ['nh', 'a', H, '🏠'], ['nh', 'o', '', '🍇'], ['th', 'o', R, '🐰'], ['ch', 'o', T1, '🐶'],
    ['b', 'an', H, ART.ban], ['b', 'an', Z, '👫'], ['b', 'an', T1, ART.quay], ['l', 'an', '', ART.lan],
    ['c', 'am', '', '🍊'], ['t', 'am', T1, ART.tam], ['x', 'am', T1, blob('#a9a6b3')],
    ['h', 'at', T1, '🎤'], ['c', 'at', T1, ART.cat], ['b', 'at', T1, '🥣'], ['h', 'at', Z, ART.hat],
    ['n', 'on', T1, ART.non], ['s', 'on', '', '💄'], ['tr', 'on', H, ART.tron],
    ['b', 'ong', T1, '🎈'], ['v', 'ong', H, ART.vong], ['v', 'ong', NG, ART.vongngu],
    ['v', 'ang', H, blob('#ffd21f')], ['b', 'ang', R, ART.bang], ['h', 'ang', '', ART.hang], ['th', 'ang', '', ART.thang]];
  const MARK = { [H]: '\u0300', [T1]: '\u0301', [R]: '\u0309', [NG]: '\u0303', [Z]: '\u0323' }, KS = ['on', 'rime', 'tone'];
  const mark = (rime, t) => t ? rime.replace(/[aoeôêơiu]/, v => (v + MARK[t]).normalize('NFC')) : rime, syl = p => p.on + mark(p.rime, p.tone);
  const W = {}; RAW.forEach(([on, rime, tone, art]) => { const p = { on, rime, tone, art }; p.w = syl(p); W[p.w] = p; });
  const ALL = Object.values(W), L1 = ALL.filter(p => p.on.length === 1 && p.rime.length === 1), FIN = ALL.filter(p => p.rime.length > 1);
  // các cặp dễ lẫn khi nghe giọng vùng miền: không bao giờ bắt bé phân biệt chúng
  const SIM = ['an ang', 'on ong', 'o ô', 'o ơ', 'ô ơ', 'e ê', 'tr ch', 's x', 'l n', `${R} ${NG}`].map(s => s.split(' '));
  const sim = (a, b) => SIM.some(s => a !== b && s.includes(a) && s.includes(b));
  const badMix = (on, r) => (/^[cg]$/.test(on) && /^[eêiu]$/.test(r)) || (on === 'đ' && r === 'i') || (on === 'l' && r === 'on');   // "ce", "gê"… không viết như vậy
  const diff = (a, b) => KS.filter(k => a[k] !== b[k]);
  const near = (a, b) => { const d = diff(a, b); return d.length === 1 && !sim(a[d[0]], b[d[0]]); };    // hai tiếng khác nhau đúng một phần

  // ---------- lời đọc
  const SND = { b: 'bờ', c: 'cờ', g: 'gờ', l: 'lờ', h: 'hờ', d: 'dờ', 'đ': 'đờ', m: 'mờ', v: 'vờ', r: 'rờ', nh: 'nhờ', th: 'thờ', ch: 'chờ', s: 'sờ', t: 'tờ', x: 'xờ', n: 'nờ', tr: 'trờ' };
  const snd = (k, v) => k === 'on' ? SND[v] : v === 'at' ? 'át' : v, KN = { on: 'âm', rime: 'vần', tone: 'dấu' };
  const nm = (k, v) => `${KN[k]} ${snd(k, v)}`;     // chỉ dùng cho nhãn
  // câu ghép: phần đầu dùng chung, đọc liền với âm, vần hoặc dấu ở sau ("Mình cần vần" + "an")
  const HEAD = { has: 'Con chọn', need: 'Mình cần', both: 'Miếng này đúng rồi. Cả hai tiếng đều có' }, NONE = { has: 'Bánh con chọn không có dấu.', need: 'Bánh này không cần dấu.', both: 'Miếng này đúng rồi. Cả hai tiếng đều không có dấu.' };
  const say2 = h => (k, v) => v ? [`${HEAD[h]} ${KN[k]}`, snd(k, v)] : [NONE[h]], has = say2('has'), need = say2('need'), both = say2('both');
  const RIME = { inn: 'Tiếng này có vần', tray: 'Khay con chọn là vần', find: 'Con tìm hết các bánh có vần', plus: 'Rồi thêm dấu' };
  const inn = r => [RIME.inn, snd('rime', r)], tray = r => [RIME.tray, snd('rime', r)], find = r => [RIME.find, snd('rime', r)];
  const plus = t => t ? [RIME.plus, t] : need('tone', '');
  const spell = p => [snd('on', p.on), snd('rime', p.rime), ...(p.tone ? [...(p.rime === 'at' ? [] : [p.on + p.rime]), p.tone] : []), p.w];   // bờ, an, ban, huyền, bàn
  const P = {
    hear: 'Con nghe từng miếng bánh, ghép lại, rồi chọn hình nhé.', you: 'Con chọn', slow: 'Mình ghép lại thật chậm nhé.',
    make: 'Khách muốn mua bánh này. Con bỏ các miếng bột vào lò nhé.', again: 'Con nghe lại tiếng này.',
    sort: 'Con nghe tên bánh, rồi xếp vào khay có cùng vần nhé.', sortTip: 'Con nhìn phần chữ màu hồng nhé.',
    now: 'Bánh trong lò đang là', swap: 'Con đổi đúng một miếng để thành', on: 'Mình chỉ đổi âm đầu thôi.', rime: 'Mình chỉ đổi vần thôi.', tone: 'Mình chỉ đổi dấu thôi.',
    want: 'Khách gọi bánh này.', got: 'Nhưng lò lại nướng ra bánh này.', bad: 'Con chạm vào miếng bị sai nhé.', cmp: 'Con so hai tiếng này nhé.', fixed: 'Mình thay miếng đúng rồi!',
    rec: 'Công thức bí mật đây! Âm đầu lấy từ bánh này.', recR: 'Vần lấy từ bánh này.', out: 'Bánh bí mật là', srcOn: 'Con nghe âm đầu của bánh này.', srcR: 'Con nghe vần của bánh này.',
    common: 'Ba bánh này có chung vần nào?', tail: 'Con nghe phần cuối của từng tiếng nhé.', end: 'Lò bánh thơm phức! Con ghép vần giỏi quá!',
  };

  // ---------- giao diện
  const toneSvg = t => `<svg viewBox="0 0 100 100"><circle cx="50" cy="${t === Z ? 46 : 66}" r="21" fill="none" stroke="#a08a5a" stroke-width="5" stroke-dasharray="8 7"/>${{ [H]: '<path d="M30 12l26 22"/>', [T1]: '<path d="M70 12L44 34"/>', [R]: '<path d="M40 14q20-10 20 4 0 8-10 10v8"/>', [NG]: '<path d="M26 30q10-20 24-8t24-8"/>', [Z]: '<circle cx="50" cy="94" r="4"/>' }[t] || ''}</svg>`;
  const long = (k, v) => k !== 'tone' && v.length > 2 ? ' l3' : '', tile = (k, v) => k === 'tone' ? toneSvg(v) : v;
  const word = p => `<b class="VAN-w">${p.on}<em>${mark(p.rime, p.tone)}</em></b>`;
  const loaf = html => `<svg viewBox="0 0 200 110" preserveAspectRatio="none"><path d="M16 104q-6-30 0-46Q-2 6 60 8h80q62-2 44 50 6 16 0 46z" fill="#f0b45e" ${S}/><path d="M28 92q-4-20 2-34Q20 20 62 20h76" fill="none" stroke="#ffe0a0" stroke-width="8" stroke-linecap="round"/></svg><span>${html}</span>`;
  const CSS = `
.q_van3 .K3-card.pic{width:226px;height:218px}
.q_van3 .K3-card.pic .K3-p{width:172px;height:172px}
.q_van3 em{font-style:normal;color:#d92f6b}
.VAN-row{display:flex;gap:18px;align-items:center;justify-content:center;margin-right:96px}
.VAN-side{width:186px;display:flex;flex-direction:column;gap:14px;align-items:center}
.VAN-pic{width:176px;height:176px;padding:10px;box-sizing:border-box;border-radius:30px;background:#fffaf0;border:6px solid ${K};transition:transform .3s,background .3s}
.VAN-pic svg{width:100%;height:100%}
.VAN-pic.on{border-color:#2f8fe0}.VAN-pic.rime{border-color:#e8457a}
.VAN-loaf{position:relative;width:186px;height:108px;font-size:54px;font-weight:900;transition:transform .3s}
.VAN-loaf svg{position:absolute;inset:0;width:100%;height:100%}
.VAN-loaf span{position:absolute;inset:10px 0 0;display:flex;align-items:center;justify-content:center}
.VAN-loaf.Q-lit{background:none!important}
.VAN-oven{position:relative;background:#c9603f;border:6px solid ${K};border-radius:56px 56px 26px 26px;padding:22px 22px 44px;box-shadow:inset 0 0 0 8px #e58560,0 9px 0 ${K}}
.VAN-win{display:flex;gap:12px;padding:16px;border-radius:30px;background:#4a2a35;border:6px solid ${K};transition:background .4s}
.VAN-fire{position:absolute;left:0;right:0;bottom:-2px;text-align:center;font-size:32px;line-height:42px;letter-spacing:14px;opacity:.55;transition:.4s}
.VAN-oven.bake .VAN-win{background:#ffb02e}
.VAN-oven.bake .VAN-fire{opacity:1;transform:scale(1.15)}
.VAN-t{width:136px;height:126px;border-radius:26px;border:6px solid ${K};background:#cfe9ff;font-size:70px;font-weight:900;color:${K};display:flex;align-items:center;justify-content:center;padding:0 0 8px;box-sizing:border-box;font-family:inherit;line-height:1;transition:transform .2s,background .2s}
.VAN-t.rime{background:#ffd3e2;color:#d92f6b}.VAN-t.tone{background:#fff0a6}
.VAN-t.tone svg,.VAN-c.tone svg{width:78%;height:92%;fill:none;stroke:${K};stroke-width:10;stroke-linecap:round}
.VAN-t.no{background:rgba(255,255,255,.16);border:6px dashed #d9b3a6}
.VAN-t.no svg{opacity:0}
.VAN-t.over{background:#ffe680}
.VAN-t.big{width:162px;height:154px;font-size:88px}
.VAN-t.l3{font-size:58px}.VAN-t.big.l3{font-size:68px}
.q_van3 .Q-item{min-width:250px;height:270px}.q_van3 .Q-item>.K3-p{width:176px;height:176px}
.VAN-trays{display:flex;gap:12px;padding:16px 28px 0}
.VAN-tr{width:136px;display:flex;flex-direction:column;gap:10px;align-items:center}
.VAN-tr.tone{width:auto;min-width:136px;display:grid;grid-template-columns:repeat(2,84px);justify-content:center}
.VAN-c{width:124px;height:88px;border-radius:44px;border:5px solid ${K};background:#cfe9ff;box-shadow:0 6px 0 ${K};font-family:inherit;font-size:52px;font-weight:900;line-height:1;color:${K};padding:0 0 6px;display:flex;align-items:center;justify-content:center;position:relative;transition:transform .2s}
.VAN-c.rime{background:#ffd3e2;color:#d92f6b}.VAN-c.tone{background:#fff0a6;width:84px}
.VAN-t.g-locked,.VAN-b.g-locked{opacity:1;filter:none}
.VAN-c.sel{opacity:.4!important}
.VAN-shelf{display:grid;grid-template-columns:repeat(3,194px);gap:20px 16px}
.VAN-b{width:194px;height:216px;border-radius:34px;background:#fffaf0;border:6px solid ${K};box-shadow:0 8px 0 ${K};display:flex;flex-direction:column;align-items:center;justify-content:center;font-family:inherit;color:${K};padding:4px}
.VAN-b .K3-p{width:128px;height:128px}
.VAN-w{font-size:50px;line-height:1.15;font-weight:900}
.VAN-trio{display:flex;gap:22px}.VAN-trio .VAN-pic{width:196px;height:196px}
.VAN-bin{font-size:66px;line-height:1;color:#d92f6b;width:180px;height:112px;border-radius:20px;background:#d5dbe6;border:6px solid ${K};display:flex;align-items:center;justify-content:center;padding-bottom:8px;box-sizing:border-box}
.VAN-pop{animation:VAN-pop .6s ease-out}
@keyframes VAN-pop{0%{transform:translateY(50px) scale(.4)}60%{transform:translateY(-16px) scale(1.15)}100%{transform:none}}
`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#ffd9a6"/><g fill="none" stroke="#f2bd82" stroke-width="5">${Array.from({ length: 10 }, (_, r) => `<path d="M0 ${r * 64}h1280"/>` + Array.from({ length: 11 }, (_, i) => `<path d="M${i * 128 + (r % 2 ? 64 : 0)} ${r * 64}v64"/>`).join('')).join('')}</g><path d="M0 640h1280v160H0z" fill="#8fbf9a"/><g fill="#a9d3b0">${Array.from({ length: 16 }, (_, i) => `<rect x="${i * 80}" y="${i % 2 ? 640 : 720}" width="80" height="80"/>`).join('')}</g><path d="M0 626h1280v22H0z" fill="#a9643a" stroke="${K}" stroke-width="4"/>
<g stroke="${K}" stroke-width="4"><rect x="24" y="300" width="196" height="16" fill="#a9643a"/><path d="M36 300q-8-46 34-46t34 46zM112 300q-6-60 40-60t44 60z" fill="#e6a552"/><path d="M58 268l10 16M78 264l8 18M138 256l10 20M162 254l10 20" stroke="#fff0c8" stroke-width="6"/><path d="M1096 356h170" stroke-width="8"/><path d="M1130 356v40M1210 356v30"/><circle cx="1130" cy="430" r="34" fill="#d9834a"/><path d="M1184 386h52v44q-26 20-52 0z" fill="#8fa6c9"/><g fill="#e6a552"><rect x="1112" y="470" width="30" height="130" rx="15" transform="rotate(-14 1127 540)"/><rect x="1156" y="452" width="30" height="150" rx="15"/><rect x="1200" y="470" width="30" height="130" rx="15" transform="rotate(14 1215 540)"/></g><path d="M1092 556h156l-18 70h-120z" fill="#c98a5a"/><path d="M1100 580h140M1106 602h128M1132 558l6 66M1170 558v66M1208 558l-6 66" stroke-width="3" stroke="#8a5a36"/></g></svg>`;

  const ASC = { 'đ': 'dd', 'ê': 'ee', 'ô': 'oo', 'ơ': 'ow', [H]: 'huyen', [T1]: 'sac', [R]: 'hoi', [NG]: 'nga', [Z]: 'nang', '': 'ngang' };
  const kk = p => KS.map(k => ASC[p[k]] || p[k]).join('-');

  function rounds(c, lv) {
    const used = new Set(), take = (list, n = 1) => { const a = G.shuffle(list.filter(p => !used.has(p.w))).slice(0, n); a.forEach(p => used.add(p.w)); return a; };
    const one = list => take(list)[0], picEl = (p, cls = '') => G.el('div', 'VAN-pic ' + cls, pic(p.art));
    // các miếng bột nhiễu cho phần k của tiếng p, thêm vào những miếng đang có
    const pool = (p, k, n, have, ons) => {
      const src = lv === 1 ? L1 : ALL.filter(x => (x.rime.length > 1) === (p.rime.length > 1));
      const ok = v => v && !have.includes(v) && !have.some(h => sim(h, v)) && (k === 'on' ? !badMix(v, p.rime) : k === 'rime' ? !ons.some(o => badMix(o, v)) && v !== 'at' : p.rime !== 'at' || [T1, Z].includes(v));
      const out = [];
      for (const v of G.shuffle([...new Set((k === 'tone' ? ALL : src).map(x => x[k]))])) if (out.length < n && ok(v) && !out.some(o => sim(o, v))) out.push(v);
      return [...have, ...out];
    };
    const sayParts = async (els, p) => {                     // sáng từng miếng khi đánh vần
      const s = spell(p); await c.lit(els[0], s[0]); await c.lit(els[1], s[1]);
      if (p.tone) { if (s.length === 5) await c.lit([els[0], els[1]], s[2]); await c.lit(els[2], p.tone); }
      await c.lit(els.slice(0, p.tone ? 3 : 2), p.w);
    };
    const oven = p => { const o = G.el('div', 'VAN-oven', `<div class="VAN-win">${KS.map(k => `<div class="VAN-t ${k}${p[k] ? '' : ' no'}${long(k, p[k])}">${tile(k, p[k])}</div>`).join('')}</div><div class="VAN-fire">🔥🔥🔥</div>`); return { o, els: [...o.querySelectorAll('.VAN-t')] }; };

    // 1. nghe các miếng rồi chọn hình
    const hearQ = (p, n) => () => {
      const { o, els } = oven(p), far = q => q.w !== p.w && q.rime !== p.rime && q.on !== p.on;
      const share = G.shuffle(FIN.filter(q => near(q, p))), cand = lv === 1 ? G.shuffle(L1.filter(far)) : [...share, ...G.shuffle(FIN.filter(q => far(q) && !sim(q.rime, p.rime)))];
      const parts = async () => { for (const [i, k] of KS.entries()) if (p[k]) { await c.lit(els[i], snd(k, p[k])); await c.nap(200); } };
      return c.choice({
        key: 'nghe-' + kk(p), label: `Nghe đánh vần, chọn hình “${p.w}”`, scene: o,
        options: [p, ...cand.slice(0, n - 1)].map(q => ({ q, ok: q === p, cls: 'pic', html: card(q.art) })),
        ask: async re => { if (!re) await c.say(P.hear); await parts(); },
        explain: async ({ q }) => { await c.say([P.you, q.w]); const k = diff(q, p)[0], i = KS.indexOf(k); await c.say(has(k, q[k])); await c.lit(els[i], need(k, p[k])); await c.say(P.slow); await parts(); },
        brief: () => sayParts(els, p),
        after: async () => { o.classList.add('bake'); await sayParts(els, p); },
      });
    };

    // 2. lò bánh: bỏ miếng vào ô rồi bấm ✔. o: { key, label, p, start, trays, side(box), ask, hint(k), after(ui) }
    const bakeQ = o => () => {
      const p = o.p, st = { on: '', rime: '', tone: '', ...o.start }, ui = {}, chips = [];
      const draw = () => {
        KS.forEach((k, i) => { ui.els[i].className = `VAN-t ${k}${st[k] ? '' : ' no'}${long(k, st[k])}${chips.some(x => x.k === k) ? ' Q-ctl' : ''}`; ui.els[i].innerHTML = tile(k, st[k]); });
        chips.forEach(x => x.el.classList.toggle('sel', st[x.k] === x.v));
        if (ui.loaf) ui.loaf.innerHTML = loaf(st.rime ? `${st.on}<em>${mark(st.rime, st.tone)}</em>` : st.on || '…');
      };
      const put = (k, v, quiet) => { st[k] = v; draw(); if (v && !quiet) G.say(snd(k, v)); };
      const home = () => { KS.forEach(k => { st[k] = o.start && k in o.start ? o.start[k] : st[k] === p[k] ? st[k] : ''; }); if (!diff(st, p).length) st.on = st.rime = ''; draw(); };       // giữ miếng đúng, bỏ miếng sai; nếu bỏ xong mà đã đủ (tiếng không dấu) thì ghép lại từ đầu
      return c.make({
        key: o.key, label: o.label,
        build(host, api) {
          const row = G.el('div', 'VAN-row'), side = G.el('div', 'VAN-side'), right = G.el('div'), ov = oven(p), trays = G.el('div', 'VAN-trays'); ui.els = ov.els; ui.oven = ov.o; ui.side = side;
          o.side(side, ui); right.append(ov.o, trays); row.append(side, right); host.append(row);
          KS.forEach((k, i) => {
            const t = G.el('div', 'VAN-tr ' + k); trays.append(t);
            if (!o.trays[k]) return;
            api.on(ui.els[i], () => put(k, ''));                   // chạm vào ô thì lấy miếng ra
            G.shuffle(o.trays[k]).forEach(v => {
              const el = G.el('button', 'VAN-c ' + k, tile(k, v)); el.setAttribute('aria-label', nm(k, v)); t.append(el); chips.push({ el, k, v });
              api.drag(el, { targets: () => [ui.els[i]], drop: x => x && put(k, v), tap: () => put(k, k === 'tone' && st[k] === v ? '' : v) });
            });
          });
          draw();
        },
        ready: () => st.on && st.rime && (!o.swap || diff(st, o.start).length > 0),
        check: () => { const d = diff(st, p); return (o.swap && d.find(k => st[k] !== o.start[k])) || d[0] || true; },     // đổi miếng: nói về miếng bé vừa đổi sai
        reset: home,
        solve: async fast => { for (const k of KS) if (st[k] !== p[k]) { put(k, p[k], true); if (!fast) { await c.lit(ui.els[KS.indexOf(k)], p[k] ? snd(k, p[k]) : need(k, '')); } } if (!fast) await c.say(p.w); },
        wrong: () => { KS.forEach(k => put(k, p[k], true)); const x = G.shuffle(chips.filter(y => y.v !== p[y.k] && (!o.swap || y.v !== o.start[y.k])))[0]; put(x.k, x.v, true); },
        ask: re => o.ask(re, ui),
        explain: async k => { const e = ui.els[KS.indexOf(k)]; await c.lit(e, has(k, st[k])); if (o.hint) await o.hint(k, ui); else await c.say([P.again, p.w]); await c.lit(e, need(k, p[k])); },
        after: async () => {
          ui.oven.classList.add('bake'); await sayParts(ui.els, p);
          if (o.after) await o.after(ui); G.sfx('pop'); const f = ui.loaf || ui.side.firstChild; c.retrigger(f, 'VAN-pop'); await c.nap(600);
        },
      });
    };
    const sidePic = p => (side, ui) => { ui.loaf = G.el('div', 'VAN-loaf'); ui.pic = picEl(p); side.append(ui.pic, ui.loaf); };
    const makeQ = p => {
      const on = pool(p, 'on', 1, [p.on]), rime = pool(p, 'rime', 1, [p.rime], on), tone = lv > 1 && pool(p, 'tone', p.tone ? 2 : 3, p.tone ? [p.tone] : []);
      return bakeQ({ key: 'ghep-' + kk(p), label: `Ghép tiếng “${p.w}”`, p, start: lv === 1 ? { tone: p.tone } : null, trays: { on, rime, tone }, side: sidePic(p), ask: async (re, ui) => { if (!re) await c.say(P.make); await c.lit(ui.pic, p.w); } });
    };
    const swapQ = (a, b) => {
      const k = diff(a, b)[0], tr = {}; tr.on = pool(b, 'on', k === 'on' ? 0 : 1, [...new Set([a.on, b.on])]); tr.rime = pool(b, 'rime', k === 'rime' ? 0 : 1, [...new Set([a.rime, b.rime])], tr.on); tr.tone = pool(b, 'tone', 1, [...new Set([a.tone, b.tone])].filter(Boolean));
      return bakeQ({
        key: `doi-${kk(a)}-${kk(b)}`, label: `Đổi “${a.w}” thành “${b.w}”`, p: b, swap: true, start: { on: a.on, rime: a.rime, tone: a.tone }, trays: tr, side: sidePic(b),
        ask: async (re, ui) => { await c.say(P.now); await c.lit(ui.loaf, a.w); await c.say(P.swap); await c.lit(ui.pic, b.w); },
        hint: async (x, ui) => { await c.say(P.cmp); await c.say([a.w, b.w]); }, after: () => c.say([a.w, b.w, P[k]]),
      });
    };
    // công thức: âm đầu của bánh A, vần của bánh B, thêm dấu
    const recipeQ = p => {
      const A = G.shuffle(ALL.filter(q => q.on === p.on && q.rime !== p.rime && !sim(q.rime, p.rime)))[0], B = G.shuffle(ALL.filter(q => q.rime === p.rime && q.on !== p.on && q.w !== A.w))[0];
      const h1 = sim(B.on, p.on) || badMix(B.on, p.rime) ? [p.on] : [p.on, B.on], on = pool(p, 'on', 2 - h1.length, h1);
      const h2 = A.rime === 'at' || on.some(o => badMix(o, A.rime)) ? [p.rime] : [p.rime, A.rime], rime = pool(p, 'rime', 2 - h2.length, h2, on);     // bẫy: âm và vần của chính hai bánh mẫu
      return bakeQ({
        key: 'congthuc-' + kk(p), label: `Âm đầu của “${A.w}”, vần của “${B.w}” thành “${p.w}”`, p, trays: { on, rime, tone: pool(p, 'tone', p.tone ? 1 : 2, p.tone ? [p.tone] : []) },
        side: (s, ui) => { ui.a = picEl(A, 'on'); ui.b = picEl(B, 'rime'); s.append(ui.a, ui.b); },
        ask: async (re, ui) => { await c.say(P.rec); await c.lit(ui.a, A.w); await c.say(P.recR); await c.lit(ui.b, B.w); await c.say(plus(p.tone)); },
        hint: async (k, ui) => { if (k === 'tone') return; await c.say(k === 'on' ? P.srcOn : P.srcR); await c.lit(k === 'on' ? ui.a : ui.b, (k === 'on' ? A : B).w); },
        after: async ui => { ui.side.replaceChildren(picEl(p)); ui.loaf = G.el('div', 'VAN-loaf', loaf(word(p))); ui.side.append(ui.loaf); await c.say([P.out, p.w]); },
      });
    };

    // 3. xếp khay theo vần
    const sortQ = (r1, r2) => () => c.sort({
      key: `khay-${r1}-${r2}`, label: `Xếp bánh vần “${r1}” và vần “${r2}”`,
      bins: [r1, r2].map(id => ({ id, html: `<span class="VAN-bin">${id}</span>` })),
      items: [r1, r2].flatMap(r => G.shuffle(ALL.filter(p => p.rime === r)).slice(0, 2)).map(p => ({ p, bin: p.rime, html: `<span class="K3-p">${pic(p.art)}</span>${word(p)}` })),
      ask: () => c.say(P.sort), show: (it, api) => c.lit(api.el, it.p.w),
      explain: async (it, bin, api) => { await c.say(tray(bin.id)); await c.lit(api.el, it.p.w); await c.say([...inn(it.bin), P.sortTip]); },
    });
    // 4. tìm hết bánh cùng vần trên kệ
    const shelfQ = r => () => {
      const box = G.el('div', 'VAN-shelf'), list = G.shuffle([...G.shuffle(FIN.filter(p => p.rime === r)).slice(0, 3), ...G.shuffle(FIN.filter(p => p.rime !== r && !sim(p.rime, r))).slice(0, 3)]);
      const T = list.map(p => { const el = G.el('button', 'VAN-b', `<span class="K3-p">${pic(p.art)}</span>${word(p)}`); box.append(el); return { el, p, ok: p.rime === r }; });
      return c.tap({
        key: 'ke-' + r, label: `Tìm hết bánh có vần “${r}”`, scene: box, targets: T, reshuffle: () => G.shuffle(T).forEach(t => box.append(t.el)),
        ask: async () => { for (const e of [...box.children]) await c.lit(e, T.find(t => t.el === e).p.w); await c.say(find(r)); },
        explain: async t => { await c.lit(t.el, t.p.w); await c.say([...inn(t.p.rime), ...need('rime', r)]); },
        found: t => c.say(t.p.w), after: () => c.say(T.filter(t => t.ok).map(t => t.p.w)),
      });
    };
    // 5. bánh nướng nhầm: miếng nào sai?
    const faultQ = (p, bad) => () => {
      const k0 = diff(p, bad)[0], wrap = G.el('div', 'Q-stack'), side = picEl(p), { o, els } = oven(bad); side.style.cssText = 'width:230px;height:230px'; wrap.append(side, o); els.forEach(e => e.classList.add('big'));
      const T = els.map((el, i) => ({ el, k: KS[i], ok: KS[i] === k0 })), two = async () => { await c.lit(side, p.w); await c.lit(o.firstChild, bad.w); };
      return c.tap({
        key: `nham-${kk(p)}-${kk(bad)}`, label: `Tìm miếng sai: “${bad.w}” phải là “${p.w}”`, scene: wrap, targets: T,
        ask: async () => { await c.say(P.want); await c.lit(side, p.w); await c.say(P.got); await c.lit(o.firstChild, bad.w); await c.say(P.bad); },
        explain: async t => { await c.lit(t.el, both(t.k, p[t.k])); await c.say(P.cmp); await two(); },
        found: async t => { t.el.innerHTML = tile(k0, p[k0]); c.retrigger(t.el, 'VAN-pop'); await c.say([...need(k0, p[k0]), P.fixed]); },
        after: async () => { o.classList.add('bake'); await sayParts(els, p); },
      });
    };
    // 6. vần chung của ba bánh (chỉ nghe, không thấy chữ)
    const commonQ = r => () => {
      const three = G.shuffle(FIN.filter(p => p.rime === r)).slice(0, 3), box = G.el('div', 'VAN-trio'), els = three.map(p => box.appendChild(picEl(p)));
      const other = []; for (const v of G.shuffle([...new Set(FIN.map(p => p.rime))])) if (v !== r && other.length < 2 && ![r, ...other].some(x => sim(x, v))) other.push(v);
      const names = async (tail) => { for (let i = 0; i < 3; i++) { await c.lit(els[i], three[i].w); if (tail) await c.lit(els[i], snd('rime', r)); } };
      return c.choice({
        key: 'chung-' + r, label: `Tìm vần chung “${r}”`, scene: box, options: [r, ...other].map(v => ({ v, ok: v === r, cls: 'num', html: `<em>${v}</em>` })),
        ask: async () => { await c.say(P.common); await names(); },
        explain: async x => { await c.say([...has('rime', x.v), P.tail]); await names(); },
        brief: async () => { await names(true); await c.say(need('rime', r)); },
        after: async () => { box.querySelectorAll('.VAN-pic').forEach((e, i) => { e.style.height = '262px'; e.innerHTML = `<span class="K3-p" style="height:172px">${pic(three[i].art)}</span><div style="text-align:center">${word(three[i])}</div>`; }); await names(); },
      });
    };

    const any = l => G.shuffle(l)[0], links = (a, ks = KS) => ALL.filter(b => near(a, b) && ks.includes(diff(a, b)[0]));
    if (lv === 1) return [hearQ(one(L1), 2), makeQ(one(L1)), hearQ(one(L1), 3), makeQ(one(L1)), sortQ('a', 'o')];
    if (lv === 2) return [hearQ(one(FIN), 3), makeQ(one(FIN)), sortQ(...any([['an', 'at'], ['am', 'at'], ['am', 'ang'], ['on', 'an'], ['ong', 'at'], ['am', 'ong']])), makeQ(one(FIN)), shelfQ(any(['an', 'at', 'am', 'on', 'ong', 'ang'])), makeQ(one(FIN))];
    // chuỗi biến hình ba tiếng, mỗi bước đổi một phần, hai bước đổi hai phần khác nhau
    const chains = []; ALL.forEach(a => links(a).forEach(b => links(b, KS.filter(k => k !== diff(a, b)[0])).forEach(d => { if (d.w !== a.w && a.rime.length > 1) chains.push([a, b, d]); })));
    const [x, y, z] = any(chains); [x, y, z].forEach(p => used.add(p.w));
    const fk = G.shuffle(KS), fault = ks => { const l = ALL.flatMap(a => links(a, ks).map(b => [a, b])).filter(q => q.every(p => !used.has(p.w))), q = any(l.length ? l : ALL.flatMap(a => links(a, ks).map(b => [a, b]))); q.forEach(p => used.add(p.w)); return faultQ(...q); };
    const canRec = FIN.filter(p => ALL.some(q => q.on === p.on && q.rime !== p.rime && !sim(q.rime, p.rime)));
    return [swapQ(x, y), swapQ(y, z), fault([fk[0]]), commonQ(any(['an', 'at', 'am', 'on', 'ong', 'ang'])), recipeQ(one(canRec) || any(canRec)), fault([fk[1]])];
  }

  const vals = k => [...new Set(ALL.map(p => p[k]))], pairs = KS.flatMap(k => vals(k).map(v => [k, v]));
  G.Q.add({
    id: 'van', area: 'tv', skill: 'tv.van', trains: ['tv.van', 'tv.chu'],
    title: 'Lò Bánh Vần', icon: '🥖', who: '👨‍🍳',
    story: (h, s) => `${h} ơi, ${s} ơi! Lò của bác nướng ra bánh biết nói. Giúp bác ghép bột nhé!`,
    goals: ['Mình ghép âm đầu với vần để nướng bánh nhé.', 'Mình ghép âm đầu, vần và dấu thanh nhé.', 'Thử thách khó đây! Đổi một miếng là ra bánh khác đấy.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => [...new Set([...Object.values(P), ...ALL.flatMap(spell), ...pairs.flatMap(([k, v]) => [...has(k, v), ...need(k, v), ...both(k, v)]), ...Object.values(RIME)])],
  });
})();


// ===== Nhiệm vụ "Diều Có Đuôi" (vancuoi) — thân diều là âm đầu và âm chính, bé gắn đuôi ng, nh, ch, c, p thì diều thành từ và bay lên; đổi đuôi, bỏ đuôi thì từ đổi =====
(function () {
  G.learn.SKILLS['tv.vancuoi'] = 'Vần có âm cuối ng, nh, ch, c, p';
  const { pic, card } = G.K3, K = '#2b2140', S = `stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
  // ---------- hình tự vẽ, khung 100x100
  const em = (e, x, y, s) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${s}">${e}</text>`;
  const tree = (x, y, k, f) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-5 30h10v20h-10z" fill="#a8703c" ${S}/><path d="M0-34L26 4H14L32 34H-32L-14 4H-26z" fill="${f}" ${S}/></g>`;
  const ART = {
    thang: `<path d="M34 4L22 96M66 4l12 92" stroke="${K}" stroke-width="12" stroke-linecap="round"/><path d="M33 18h34M31 36h38M29 54h42M26 72h48" stroke="${K}" stroke-width="12"/><path d="M33 18h34M31 36h38M29 54h42M26 72h48M34 4L22 96M66 4l12 92" stroke="#ffb84d" stroke-width="6" stroke-linecap="round"/>`,
    bang: `<path d="M24 78L16 98M76 78l8 20" stroke="${K}" stroke-width="7" stroke-linecap="round"/><rect x="3" y="10" width="94" height="70" rx="6" fill="#c98a5a" ${S}/><rect x="11" y="18" width="78" height="54" fill="#2f7d57" ${S}/><path d="M22 34h30M22 46h46M22 58h22" stroke="#fff" stroke-width="4" stroke-linecap="round"/><rect x="58" y="74" width="20" height="7" rx="2" fill="#fff" ${S}/>`,
    vang: `<g fill="#ffcf2e" ${S}><path d="M30 24h40l8 26H22zM8 56h36l8 28H0zM56 56h36l8 28H48z"/></g><path d="M36 32h26M13 64h24M61 64h24" stroke="#fff3b0" stroke-width="5" stroke-linecap="round"/><path d="M88 8v18M79 17h18M12 18v12M6 24h12" stroke="#ff9a1f" stroke-width="4" stroke-linecap="round"/>`,
    vong: `<path d="M10 96V14M90 96V14" stroke="${K}" stroke-width="13" stroke-linecap="round"/><path d="M10 96V14M90 96V14" stroke="#a8703c" stroke-width="6" stroke-linecap="round"/><path d="M12 26q38 62 76 0-6 54-38 54T12 26z" fill="#ff8fb3" ${S}/><path d="M24 42q26 32 52 0M22 54q28 30 56 0" stroke="#fff" stroke-width="4" fill="none"/>`,
    song: `<rect x="2" y="6" width="96" height="88" rx="14" fill="#8fd66a" ${S}/><path d="M42 8q-24 22 8 40T34 92h40q14-24-14-44T64 8z" fill="#4fb4ff" ${S}/><path d="M50 24q6 4 8 0M54 58q8 5 12 0M46 80q8 5 14 0" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="18" cy="30" r="10" fill="#3f9e4a" ${S}/><circle cx="84" cy="66" r="10" fill="#3f9e4a" ${S}/>`,
    rung: tree(24, 40, .8, '#3fae5a') + tree(76, 40, .8, '#3fae5a') + tree(50, 40, 1.05, '#5cc86a') + tree(26, 66, .66, '#5cc86a') + tree(75, 66, .66, '#5cc86a'),
    canh: `<path d="M8 84Q-2 30 40 14q30-10 56-6-4 14-18 18 8 2 12 0-6 16-24 18 6 3 12 2-8 14-26 16 5 3 10 2Q40 86 8 84z" fill="#cfe9ff" ${S}/><path d="M22 68q6-30 40-36M32 72q8-16 28-20" stroke="#6ba7dc" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    dinh: `<g transform="rotate(28 50 50)"><path d="M43 18h14v58l-7 22-7-22z" fill="#b9c2d4" ${S}/><path d="M50 26v44" stroke="#fff" stroke-width="4" stroke-linecap="round"/><ellipse cx="50" cy="14" rx="24" ry="9" fill="#dfe6f2" ${S}/></g>`,
    gach: `<path d="M4 40l24-18h68v36L74 78H4z" fill="#e8693f" ${S}/><path d="M4 40h70v38M74 40l22-18" fill="none" ${S}/><g fill="#8f3417"><ellipse cx="33" cy="31" rx="7" ry="4"/><ellipse cx="54" cy="31" rx="7" ry="4"/><ellipse cx="75" cy="31" rx="7" ry="4"/></g><path d="M14 52h34M40 66h24" stroke="#ff9d78" stroke-width="4" stroke-linecap="round"/>`,
    thac: `<path d="M2 12h96v80H2z" fill="#8a7f74" ${S}/><path d="M2 12h96v14H2z" fill="#6cc04a" ${S}/><path d="M30 12h40v66H30z" fill="#7ccbff" ${S}/><path d="M39 18v50M50 14v56M61 20v48" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M2 78h96v14q0 4-4 4H6q-4 0-4-4z" fill="#4fb4ff" ${S}/><g fill="#fff" ${S}><circle cx="30" cy="77" r="9"/><circle cx="50" cy="81" r="10"/><circle cx="70" cy="77" r="9"/></g>`,
    toc: `<path d="M50 4Q12 4 12 48q0 28-8 46 20 4 28-6h36q8 10 28 6-8-18-8-46Q88 4 50 4z" fill="#6b3f24" ${S}/><path d="M28 44q18-2 26-16 6 14 20 16v14q0 24-23 24T28 58z" fill="#ffd9b8" ${S}/><path d="M18 50q0 24-6 38M82 50q0 24 6 38M36 12q-14 8-16 26" stroke="#b57a4c" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="41" cy="58" r="3.5" fill="${K}"/><circle cx="61" cy="58" r="3.5" fill="${K}"/><path d="M44 69q7 6 14 0" ${S} fill="none"/>`,
    coc: `<path d="M68 34h10q18 0 18 18T78 70H66" fill="none" stroke="${K}" stroke-width="14"/><path d="M68 34h10q18 0 18 18T78 70H66" fill="none" stroke="#ff7a6b" stroke-width="6"/><path d="M10 18h60v62q0 12-12 12H22q-12 0-12-12z" fill="#ff7a6b" ${S}/><ellipse cx="40" cy="18" rx="30" ry="8" fill="#fff" ${S}/><path d="M22 38v34" stroke="#ffc2b8" stroke-width="6" stroke-linecap="round"/>`,
    oc: `<path d="M4 84q34-14 66-10 10-4 12-24 14 0 14 14 0 26-24 28H10q-8 0-6-8z" fill="#ffe0a8" ${S}/><path d="M84 52l-4-16M92 54l4-16" ${S}/><circle cx="42" cy="48" r="34" fill="#d98a4a" ${S}/><path d="M42 48q8-8 12 2 0 14-16 12-16-6-10-22 10-16 28-8 14 10 10 28" fill="none" ${S}/>`,
    mac: em('👕', 50, 78, 80) + `<path d="M8 30v-14h14M92 30v-14H78" fill="none" stroke="#ff9a1f" stroke-width="6" stroke-linecap="round"/><circle cx="50" cy="14" r="13" fill="#ffd9b8" ${S}/><path d="M37 12q2-12 13-12t13 12q-13-6-26 0z" fill="#6b3f24" ${S}/><circle cx="45" cy="16" r="2" fill="${K}"/><circle cx="55" cy="16" r="2" fill="${K}"/>`,
    rac: `<path d="M4 92q0-26 22-32 6-22 26-22t24 20q22 8 20 34z" fill="#9a93a8" ${S}/><path d="M46 40l10-26 14 6-10 26z" fill="#fff" ${S}/><path d="M18 62l18-14 10 16-16 14z" fill="#ff7a6b" ${S}/><path d="M58 60h24v22H58z" fill="#7cc8ff" ${S}/><path d="M24 24q8-6 4-14M80 34q8-6 4-14" stroke="#7aa84a" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M50 74q-14 0-12 14 16 2 16-10" fill="#ffd23f" ${S}/>`,
    thap: `<path d="M8 96h84" stroke="${K}" stroke-width="6" stroke-linecap="round"/><g fill="#ffd98a" ${S}><path d="M24 74h52v22H24zM30 50h40v18H30zM36 28h28v16H36z"/></g><g fill="#e8693f" ${S}><path d="M14 76q10-2 14-12h44q4 10 14 12zM22 52q8-2 10-10h36q2 8 10 10zM30 30q14-6 20-20 6 14 20 20z"/></g><path d="M50 10V2" ${S}/><path d="M44 96V84q6-8 12 0v12z" fill="#8f3417" ${S}/>`,
    hop: em('👩', 22, 44, 34) + em('👨', 50, 36, 34) + em('👵', 79, 44, 34) + `<ellipse cx="50" cy="66" rx="46" ry="22" fill="#e0a26c" ${S}/><path d="M26 60h16v10H26zM58 60h16v10H58z" fill="#fff" ${S}/>`,
    hopgiay: `<path d="M6 40l44-14 44 14v40L50 96 6 80z" fill="#e0a26c" ${S}/><path d="M6 40l44 14 44-14M50 54v42" fill="none" ${S}/><path d="M6 40L-2 24l42-12 10 14zM94 40l8-16-42-12-10 14z" fill="#f2c290" ${S}/>`,
    bup: `<path d="M24 58L8 76M76 58l16 18M38 86v10M62 86v10" stroke="${K}" stroke-width="12" stroke-linecap="round"/><path d="M24 58L8 76M76 58l16 18M38 86v10M62 86v10" stroke="#ffd9b8" stroke-width="5" stroke-linecap="round"/><path d="M36 48h28l18 40H18z" fill="#ff7fb0" ${S}/><circle cx="16" cy="32" r="11" fill="#ffb02e" ${S}/><circle cx="84" cy="32" r="11" fill="#ffb02e" ${S}/><circle cx="50" cy="28" r="25" fill="#ffd9b8" ${S}/><path d="M25 26Q28 2 50 2t25 24Q60 22 50 12 40 22 25 26z" fill="#ffb02e" ${S}/><circle cx="41" cy="31" r="4" fill="${K}"/><circle cx="59" cy="31" r="4" fill="${K}"/><path d="M44 41q6 5 12 0" ${S} fill="none"/><circle cx="50" cy="64" r="3.5" fill="#fff"/><circle cx="50" cy="75" r="3.5" fill="#fff"/>`,
    ho: `<rect x="2" y="10" width="96" height="80" rx="14" fill="#8fd66a" ${S}/><path d="M50 26q38 0 38 26T50 80 12 54t38-28z" fill="#4fb4ff" ${S}/><path d="M28 46q7-5 14 0t14 0M44 64q7-5 14 0t14 0" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/><g fill="#ff8fb3" ${S}><path d="M66 46l5-9 5 9z"/></g><path d="M12 30v-14M20 28V12M88 82v-12" stroke="#3f9e4a" stroke-width="5" stroke-linecap="round"/>`,
    hoc: em('👧', 50, 52, 56) + `<path d="M50 62Q30 50 6 58v34q24-8 44 4 20-12 44-4V58q-24-8-44 4z" fill="#fff" ${S}/><path d="M50 62v34M16 68q12-3 24 2M16 78q12-3 24 2M60 70q12-5 24-2M60 80q12-5 24-2" fill="none" stroke="#5c8fd6" stroke-width="3.5" stroke-linecap="round"/>`,
    bu: em('👶', 40, 66, 70) + `<g transform="translate(4 6) rotate(28 74 66)"><rect x="58" y="56" width="40" height="24" rx="8" fill="#fff" ${S}/><path d="M58 60h-8v16h8z" fill="#5cb8ff" ${S}/><path d="M50 64h-7q-5 4 0 8h7z" fill="#ffb6a3" ${S}/></g>`,
  };
  // từ: [âm đầu, âm chính, đuôi, dấu, hình, thêm]; x: hình có thể gọi tên khác nên chỉ dùng khi đã nghe từ; pre, post: tiếng đi kèm
  const T1 = '\u0301', H = '\u0300', R = '\u0309', NG = '\u0323', TI = '\u0303';
  const RAW = [
    ['th', 'a', 'ng', '', ART.thang], ['b', 'a', 'ng', R, ART.bang], ['v', 'a', 'ng', H, ART.vang, { x: 1 }], ['', 'o', 'ng', '', '🐝'], ['b', 'o', 'ng', T1, '⚽'], ['v', 'o', 'ng', TI, ART.vong], ['s', 'o', 'ng', T1, '🌊'],
    ['', 'ô', 'ng', '', '👴'], ['s', 'ô', 'ng', '', ART.song], ['tr', 'ô', 'ng', T1, '🥁'], ['c', 'ô', 'ng', '', '🦚'], ['h', 'ô', 'ng', H, '🌹'], ['đ', 'u', 'ng', T1, '✅', { x: 1 }], ['r', 'ư', 'ng', H, ART.rung], ['tr', 'ư', 'ng', T1, '🥚'],
    ['b', 'a', 'nh', T1, '🎂'], ['ch', 'a', 'nh', '', '🍋'], ['c', 'a', 'nh', T1, ART.canh], ['k', 'i', 'nh', T1, '👓'], ['đ', 'i', 'nh', '', ART.dinh], ['l', 'i', 'nh', T1, '💂', { x: 1 }], ['b', 'ê', 'nh', NG, '🤒', { x: 1 }],
    ['s', 'a', 'ch', T1, '📚'], ['g', 'a', 'ch', NG, ART.gach], ['l', 'i', 'ch', NG, '📅'], ['x', 'i', 'ch', T1, '⛓️'], ['', 'ê', 'ch', T1, '🐸'],
    ['nh', 'a', 'c', NG, '🎵'], ['th', 'a', 'c', T1, ART.thac], ['r', 'a', 'c', T1, ART.rac, { x: 1 }], ['m', 'ă', 'c', NG, ART.mac, { x: 1 }], ['s', 'o', 'c', T1, '🐿️'], ['kh', 'o', 'c', T1, '😭'], ['t', 'o', 'c', T1, ART.toc], ['h', 'o', 'c', NG, ART.hoc, { x: 1 }], ['c', 'ô', 'c', T1, ART.coc], ['', 'ô', 'c', T1, ART.oc],
    ['th', 'a', 'p', T1, ART.thap], ['đ', 'a', 'p', NG, '🚲', { pre: 'xe' }], ['h', 'o', 'p', NG, ART.hop, { x: 1 }], ['h', 'ô', 'p', NG, ART.hopgiay], ['b', 'u', 'p', T1, ART.bup, { post: 'bê' }],
    ['c', 'a', '', T1, '🐟'], ['c', 'ô', '', '', '👩‍🏫'], ['h', 'ô', '', H, ART.ho], ['b', 'o', '', T1, '💐', { post: 'hoa' }], ['đ', 'i', '', '', '🚶'], ['b', 'u', '', T1, ART.bu],
  ];
  const ALL = RAW.map(([on, v, t, d, art, o]) => { const b = on + (v + d).normalize('NFC'); return { on, v, t, b, art, w: b + t, say: [o && o.pre, b + t, o && o.post].filter(Boolean).join(' '), ...o }; });
  const W = Object.fromEntries(ALL.map(p => [p.w, p])), TAILS = ['ng', 'nh', 'ch', 'c', 'p'], of = t => ALL.filter(p => p.t === t), CLEAR = ALL.filter(p => p.t && !p.x);
  const FAR = { ng: ['p', 'ch'], nh: ['c', 'p'], ch: ['ng', 'p'], c: ['nh', 'p'], p: ['ng', 'nh'] };      // mức 1: khác hẳn
  const NEAR = { ng: ['nh', 'c'], nh: ['ng', 'ch'], ch: ['c', 'nh'], c: ['ch', 'ng'], p: ['c', 'ng'] };     // mức 2, 3: hay nhầm
  const SWAP = { ng: 'nh', nh: 'ng', ch: 'c', c: 'ch', p: 'c' };
  const PAIR = [['cá', 'cánh'], ['cô', 'công'], ['hồ', 'hồng'], ['bó', 'bóng'], ['đi', 'đinh'], ['bú', 'búp'], ['sóng', 'sóc'], ['thác', 'tháp'], ['học', 'họp']];
  const TRIO = [['cá', 'cánh', 'cốc'], ['cô', 'công', 'cốc'], ['bó', 'bóng', 'bánh'], ['bảng', 'bánh', 'bóng'], ['sóc', 'sóng', 'sách'], ['thang', 'thác', 'tháp'], ['hồ', 'hồng', 'hộp'], ['trống', 'trứng', 'tháp'], ['đi', 'đinh', 'đạp']];
  const ANCHOR = { ng: ['thang', 'bảng'], nh: ['chanh', 'bánh'], ch: ['sách', 'gạch'], c: ['nhạc', 'thác'], p: ['tháp', 'đạp'] };
  const LAW = { i: { nh: 'kính', ch: 'lịch' }, 'ê': { nh: 'bệnh', ch: 'ếch' }, o: { ng: 'bóng', c: 'sóc' }, 'ô': { ng: 'trống', c: 'cốc' } };
  const WATER = ['sông', 'hồ', 'sóng', 'thác'];
  const asc = s => s.normalize('NFD').replace(/đ/g, 'dd').replace(/[\u0300-\u036f]/g, m => m.charCodeAt(0).toString(16)) || '0';

  // ---------- lời đọc
  const NM = { ng: 'ngờ', nh: 'nhờ', ch: 'chờ', c: 'cờ', p: 'pờ' };
  const LIKE = t => `Đuôi ${NM[t]} nghe như trong từ`, NEED = t => t ? `Từ này có đuôi ${NM[t]}.` : P.none, FIND = t => `Con tìm các diều có đuôi ${NM[t]} nhé.`, LAWQ = v => `Hai đuôi nào gắn được sau chữ ${v}?`;
  const P = {
    add: 'Con gắn đuôi diều để thành từ', now: 'Diều đang viết từ', chg: 'Con đổi đuôi để thành từ', cut: 'Con cắt đuôi để thành từ', none: 'Từ này không có đuôi.', want: 'Từ này cần có đuôi.', hear: 'Con nghe lại từ này.',
    hard: 'Đuôi ngờ và cờ không đi sau i, ê.', soft: 'Đuôi nhờ và chờ chỉ đi sau a, ê, i.',
    sort: 'Con đưa mỗi diều về đúng đuôi của nó nhé.', read: 'Con đọc chữ trên diều rồi chọn tranh nhé.', pick: 'Con chọn tranh', how: 'Con đọc thân diều trước, rồi đọc đuôi.', is: 'Chữ trên diều là',
    bad: 'Có một diều gắn sai đuôi. Con tìm diều đó nhé.', good: 'Diều này viết đúng rồi.', fix: 'Đúng là diều này sai đuôi. Mình sửa nhé.',
    end: 'Diều nào cũng có đuôi và bay cao rồi! Con giỏi quá!',
  };

  // ---------- giao diện: diều bay ngang để đọc được từ trái sang phải
  const COL = ['#ffd23f', '#8fd9ff', '#b9ec8f', '#ffc3da', '#dcc6ff'], hue = p => COL[(p.b.length * 3 + p.w.charCodeAt(0)) % 5];
  const TXT = 'font-family="Nunito,Arial" font-weight="900" text-anchor="middle"';
  const RIB = `<path d="M8 22q32-20 64 0t64 0v64q-32 20-64 0t-64 0z" fill="#fff0f6" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M136 54q14-14 26 0" fill="none" stroke="${K}" stroke-width="5"/><path d="M162 54l16-14v28zM162 54l-14-14v28z" fill="#ff5c8a" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>`;
  const rib = t => t ? RIB + `<text x="72" y="74" font-size="68" fill="#d92f6b" ${TXT}>${t}</text>` : '';
  // t = undefined: chưa có đuôi (vẽ chỗ trống); '' = từ không đuôi
  const kite = (p, t, o = {}) => `<svg class="VC-kite" viewBox="0 0 ${o.cut ? 218 : p.post ? 470 : 396} 212"><path d="M108 6L212 106 108 206 4 106z" fill="${o.col || hue(p)}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M108 6v200M4 106h208" stroke="#fff" stroke-width="4" opacity=".75"/>${p.pre ? `<text x="108" y="62" font-size="36" fill="${K}" ${TXT}>${p.pre}</text>` : ''}${o.pic ? `<svg x="48" y="46" width="120" height="120" viewBox="0 0 100 100" overflow="visible">${pic(p.art)}</svg>` : `<text x="108" y="131" font-size="${p.b.length > 2 ? 68 : 78}" fill="${K}" ${TXT}>${p.b}</text>`}
    <g class="VC-tail" transform="translate(208 52)">${t === undefined ? `<path d="M8 22q32-20 64 0t64 0v64q-32 20-64 0t-64 0z" fill="#fff" fill-opacity=".6" stroke="#8d80ab" stroke-width="5" stroke-dasharray="12 10"/><text x="72" y="78" font-size="64" fill="#8d80ab" ${TXT}>?</text>` : rib(t)}</g>${p.post ? `<text x="${t === '' ? 262 : 430}" y="128" font-size="44" fill="${K}" ${TXT}>${p.post}</text>` : ''}</svg>`;
  const tail = t => `<svg viewBox="0 0 184 108">${t ? rib(t) : `<text x="92" y="84" font-size="80" text-anchor="middle">✂️</text>`}</svg>`;
  const both = (p, t) => `<span class="K3-p">${pic(p.art)}</span>${kite(p, t)}`;
  const CSS = `
.VC-kite{display:block;overflow:visible}.VC-kite svg{overflow:visible}
.VC-sky{display:flex;flex-direction:column;align-items:center;gap:14px}
.VC-row{display:flex;align-items:center;gap:20px}
.VC-ph{width:150px;height:150px;box-sizing:border-box;padding:14px;border-radius:50px;background:#fffaf0;border:6px solid ${K};flex:none;transition:transform .25s}.VC-ph svg{width:100%;height:100%;overflow:visible}
.VC-ar{font-size:66px;line-height:1}
.VC-big{border-radius:40px;transition:transform .25s}.VC-big .VC-kite{height:226px;width:auto}
.VC-big.over{transform:scale(1.05)}
.VC-bob{animation:VC-bob 2.6s ease-in-out infinite alternate}
@keyframes VC-bob{from{transform:translateY(-7px) rotate(-2deg)}to{transform:translateY(7px) rotate(2deg)}}
.VC-ts{display:flex;gap:20px;justify-content:center;padding-bottom:18px}
.VC-t{width:186px;height:122px;padding:4px;border-radius:30px;border:5px solid ${K};background:#bfe6ff;box-shadow:0 7px 0 ${K};display:flex;align-items:center;justify-content:center}.VC-t svg{width:100%;height:100%;overflow:visible}
.VC-ts.n4{gap:12px}.VC-ts.n4 .VC-t{width:150px}.VC-t.sel{background:#fff1a8}
.q_vancuoi3 .Q-lit{border-radius:40px}.q_vancuoi3 .VC-big.Q-lit,.q_vancuoi3 .Q-item.Q-lit{background:none!important;filter:drop-shadow(0 0 12px #ffb800)}
.VC-gr{display:grid;grid-template-columns:repeat(3,210px);gap:14px;margin-right:32px}
.VC-gr.three{grid-template-columns:repeat(3,256px);margin:0 0 130px}.VC-gr.three .VC-c{width:256px}.VC-gr.three .VC-c .VC-kite{max-width:238px}
.VC-c{width:210px;height:232px;padding:6px;border-radius:32px;border:5px solid ${K};background:rgba(255,255,255,.72);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px}
.VC-c .K3-p{width:96px;height:96px}.VC-c .VC-kite{height:112px;width:auto;max-width:196px}
.VC-gr.three .VC-c{height:320px}.VC-gr.three .VC-c .K3-p{width:148px;height:148px}.VC-gr.three .VC-c .VC-kite{height:128px}
.VC-chip{width:150px;height:92px}.VC-chip svg{width:100%;height:100%}
.q_vancuoi3 .Q-item{background:none;border:0;box-shadow:none;height:auto;padding:0}.q_vancuoi3 .Q-item.bad{background:none}.q_vancuoi3 .Q-item .VC-kite{height:270px;width:auto;transform:translateX(0)}
.q_vancuoi3 .Q-bin svg{width:190px;height:112px}.q_vancuoi3 .Q-bin .Q-got svg{width:28px;height:28px}
.q_vancuoi3 .K3-card.pic .K3-p{width:176px;height:176px}
.VC-cmp{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);display:flex;gap:22px;padding:18px 22px;border-radius:40px;background:#fff;border:6px solid ${K};box-shadow:0 10px 0 ${K};z-index:40}
.VC-cmp div{width:290px;height:320px;border-radius:28px;background:#f1edf8;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px}
.VC-cmp .K3-p{width:120px;height:120px}.VC-cmp .VC-kite{height:130px;width:auto;max-width:276px}.VC-cmp i{font-style:normal;font-size:34px;line-height:38px}
.VC-cmp div.on{background:#fff1a8}
`;
  const cl = (x, y, k) => `<g fill="#fff" transform="translate(${x} ${y}) scale(${k})"><ellipse rx="80" ry="26"/><ellipse cx="-24" cy="-18" rx="38" ry="28"/><ellipse cx="26" cy="-14" rx="34" ry="24"/></g>`;
  const mini = (x, y, c) => `<g transform="translate(${x} ${y})" opacity=".75"><path d="M0-34L26 0 0 40-26 0z" fill="${c}" stroke="${K}" stroke-width="3"/><path d="M0 40q-20 26 0 50t-6 54" fill="none" stroke="${K}" stroke-width="2.5"/></g>`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="vc-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd3ff"/><stop offset="1" stop-color="#e6f7ff"/></linearGradient></defs><rect width="1280" height="800" fill="url(#vc-sky)"/>${cl(330, 110, 1)}${cl(930, 80, .9)}${cl(150, 330, .8)}${cl(1150, 440, .9)}${mini(130, 190, '#ff9ab8')}${mini(1200, 560, '#ffd23f')}<path d="M0 660q300-90 640-30t640-20v190H0z" fill="#a6dd7c"/><path d="M0 730q360-60 700-10t580-20v100H0z" fill="#86c95e"/></svg>`;

  function rounds(c, lv) {
    const used = new Set(), some = (a, n = 1) => G.shuffle([...a]).slice(0, n), one = a => some(a)[0];
    const take = (list, n = 1) => { const s = G.shuffle([...list]), a = [...s.filter(p => !used.has(p.w)), ...s.filter(p => used.has(p.w))].slice(0, n); a.forEach(p => used.add(p.w)); return a; };
    const scene = () => c.main.querySelector('.K3-scene') || c.main;
    const fly = async el => { G.sfx('pop'); const a = el.animate([{ transform: 'none' }, { transform: 'translate(-20px,24px) rotate(3deg)', offset: .25 }, { transform: 'translate(120px,-760px) rotate(-14deg)' }], { duration: 1250, easing: 'ease-in', fill: 'forwards' }); await c.nap(1200); el.style.visibility = 'hidden'; a.cancel(); };
    // vì sao đuôi vừa gắn chưa đúng: luật chính tả, hoặc so với hai từ quen
    const why = async (t, p) => {
      if (/[iê]/.test(p.v) && /^(ng|c)$/.test(t)) return c.say([P.hard, NEED(p.t)]);
      if (/[oôuưă]/.test(p.v) && /^(nh|ch)$/.test(t)) return c.say([P.soft, NEED(p.t)]);
      const an = x => W[ANCHOR[x].find(w => w !== p.w)], a = an(t), b = an(p.t), box = G.el('div', 'VC-cmp', `<div>${both(a, a.t)}<i>❌</i></div><div>${both(b, b.t)}<i>✅</i></div>`), [x, y] = box.children;
      scene().append(box);
      x.classList.add('on'); await c.say([LIKE(t), a.say]); x.classList.remove('on'); y.classList.add('on'); await c.say([LIKE(p.t), b.say]); box.remove();
    };
    // kéo hoặc chạm đuôi để gắn vào thân diều; from: từ đang có trên diều (mức 3)
    const ganQ = (p, opts, from) => () => {
      const t0 = from ? from.t : undefined; let st = t0, row, big, ph, bs = [];
      const draw = () => { big.innerHTML = kite({ ...p, ...(from && st === from.t ? { pre: from.pre, post: from.post } : {}) }, st); bs.forEach(x => x.el.classList.toggle('sel', x.t === st && st !== t0)); }, put = t => { st = t; draw(); };
      return c.make({
        key: from ? `doi-${asc(from.w)}-${asc(p.w)}` : 'gan-' + asc(p.w), label: from ? `Đổi đuôi: “${from.w}” thành “${p.w}”` : `Gắn đuôi thành từ “${p.say}”`,
        build(host, api) {
          row = G.el('div', 'VC-row'); ph = G.el('div', 'VC-ph', pic(p.art)); big = G.el('div', 'VC-big');
          if (from) row.append(G.el('div', 'VC-ph', pic(from.art)), G.el('div', 'VC-ar', '➡️'), ph); else row.append(ph);
          const sky = G.el('div', 'VC-sky'), ts = G.el('div', 'VC-ts n' + opts.length); sky.append(row, big);
          bs = G.shuffle([...opts]).map(t => ({ t, el: G.el('button', 'VC-t', tail(t)) }));
          bs.forEach(x => { ts.append(x.el); api.drag(x.el, { targets: () => [big], drop: z => z && put(x.t), tap: () => put(x.t) }); });
          host.append(sky, ts); draw();
        },
        ready: () => st !== t0, check: () => st === p.t || { t: st }, reset: () => put(t0), wrong: () => put(one(opts.filter(t => t !== p.t && t !== t0))),
        solve: async fast => { put(p.t); if (!fast) await c.lit(big, p.say); },
        ask: async () => { if (from) await c.say([P.now, from.say]); await c.say(from && from.t ? (p.t ? P.chg : P.cut) : P.add); await c.lit(ph, p.say); },
        explain: async r => { if (!p.t || !r.t) await c.say(p.t ? P.want : P.none); else await why(r.t, p); await c.say(P.hear); await c.lit(ph, p.say); },
        brief: () => c.say(NEED(p.t)),
        after: async () => { await c.lit([ph, big], p.say); await c.say(NEED(p.t)); await fly(big); },
      });
    };
    // tìm mọi diều có đuôi này
    const timQ = t => () => {
      const good = take(of(t).filter(p => !p.x), 3), badd = take(CLEAR.filter(p => FAR[t].includes(p.t)), 3), wrap = G.el('div', 'VC-sky'), box = G.el('div', 'VC-gr');
      const T = G.shuffle([...good, ...badd]).map(p => ({ p, ok: p.t === t, el: G.el('button', 'VC-c', both(p, p.t)) })), chip = G.el('div', 'VC-chip', tail(t));
      T.forEach(x => box.append(x.el)); wrap.append(chip, box);
      return c.tap({
        key: 'tim-' + t, label: `Tìm từ có đuôi ${t}`, scene: wrap, targets: T, reshuffle: () => G.shuffle(T.filter(x => !x.got)).forEach(x => box.append(x.el)),
        ask: async () => { await c.lit(chip, FIND(t)); }, explain: async x => { await c.lit(x.el, x.p.say); await c.say(NEED(x.p.t)); },
        found: async x => { await c.say(x.p.say); await fly(x.el.querySelector('.VC-kite')); },
      });
    };
    // chia diều theo đuôi nghe được
    const xepQ = ts => () => c.sort({
      key: 'xep-' + ts.join('-'), label: `Xếp từ theo đuôi ${ts.join(', ')}`, bins: ts.map(id => ({ id, html: tail(id) })),
      items: ts.flatMap((t, i) => take(of(t), i < 2 ? 2 : 1)).map(p => ({ p, bin: p.t, html: kite({ ...p, pre: '', post: '' }, '', { pic: 1, cut: 1 }) })),
      ask: () => c.say(P.sort), show: (it, api) => c.lit(api.el, it.p.say),
      explain: async (it, bin, api) => { await why(bin.id, it.p); await c.say(P.hear); await c.lit(api.el, it.p.say); }, brief: it => c.say(NEED(it.p.t)),
      placed: async (it, api) => { api.el.style.visibility = 'visible'; api.el.innerHTML = kite(it.p, it.p.t); await c.say(it.p.say); await fly(api.el); },
    });
    // tự đọc từ rồi chọn tranh
    const docQ = (p, others) => () => {
      const box = G.el('div', 'VC-big VC-bob', kite(p, p.t));
      return c.choice({
        key: 'doc-' + asc(p.w), label: `Đọc từ “${p.say}”, chọn tranh`, scene: box, options: [p, ...others].map(q => ({ q, ok: q === p, cls: 'pic', html: card(q.art) })),
        ask: () => c.say(P.read), explain: async o => { await c.say([P.pick, o.q.say, P.how]); await c.say(NEED(p.t)); }, brief: async () => { await c.say(P.is); await c.lit(box, p.say); }, after: async () => { await c.lit(box, p.say); await fly(box); },
      });
    };
    // ba diều có tranh, một diều gắn sai đuôi
    const saiQ = () => {
      const ps = take(CLEAR.filter(p => p.w !== 'đạp' && p.w !== 'búp'), 3), box = G.el('div', 'VC-gr three');
      const T = ps.map((p, i) => ({ p, ok: i === 0, el: G.el('button', 'VC-c', both(p, i ? p.t : SWAP[p.t])) })); G.shuffle([...T]).forEach(x => box.append(x.el));
      return c.tap({
        key: 'sai-' + asc(ps[0].w), label: `Tìm từ viết sai đuôi: “${ps[0].b + SWAP[ps[0].t]}” (đúng: ${ps[0].w})`, scene: box, targets: T, reshuffle: () => G.shuffle([...T]).forEach(x => box.append(x.el)),
        ask: async () => { for (const el of [...box.children]) await c.lit(el, T.find(x => x.el === el).p.say); await c.say(P.bad); }, explain: async x => { await c.lit(x.el, x.p.say); await c.say([NEED(x.p.t), P.good]); },
        found: async x => {
          const g = x.el.querySelector('.VC-tail'), a = g.animate([{ transform: 'translate(208px,52px)', opacity: 1 }, { transform: 'translate(208px,260px) rotate(40deg)', opacity: 0 }], { duration: 900, easing: 'ease-in', fill: 'forwards' });
          await c.say(P.fix); await c.nap(300); a.cancel(); x.el.innerHTML = both(x.p, x.p.t); G.sfx('pop'); await c.say([x.p.say, NEED(x.p.t)]);
        },
      });
    };
    // luật: sau i, ê chỉ có nh, ch; sau o, ô chỉ có ng, c
    const luatQ = v => () => {
      const k = LAW[v], bp = { b: v, w: v }, wrap = G.el('div', 'VC-sky'), row = G.el('div', 'VC-row'), big = G.el('div', 'VC-big', kite(bp, undefined, { col: COL[0] })), ph = G.el('div', 'VC-ph'), ts = G.el('div', 'VC-ts n4'); ph.style.visibility = 'hidden';
      const T = G.shuffle(['ng', 'nh', 'ch', 'c']).map(t => ({ t, ok: !!k[t], el: G.el('button', 'VC-t', tail(t)) })); T.forEach(x => ts.append(x.el)); row.append(big, ph); wrap.style.gap = '80px'; wrap.append(row, ts);
      const law = () => c.say(/[iê]/.test(v) ? P.hard : P.soft);
      return c.tap({
        key: 'luat-' + asc(v), label: `Đuôi nào đi được sau ${v}`, scene: wrap, targets: T, reshuffle: () => G.shuffle([...T]).forEach(x => ts.append(x.el)),
        ask: () => c.lit(big, LAWQ(v)), explain: law,
        found: async x => { const p = W[k[x.t]]; big.innerHTML = kite(bp, x.t, { col: COL[0] }); await c.nap(500); big.innerHTML = kite(p, p.t); ph.innerHTML = pic(p.art); ph.style.visibility = 'visible'; await c.lit([big, ph], p.say); await c.nap(300); if (T.some(y => y.ok && !y.got)) { ph.style.visibility = 'hidden'; big.innerHTML = kite(bp, undefined, { col: COL[0] }); } },
        after: law,
      });
    };
    const gan = (t, D) => { const [p] = take(of(t)); return ganQ(p, [t, ...(lv === 1 ? some(D[t], 1) : D[t])]); };
    if (lv === 1) { const [a, b, d] = some(TAILS, 3), [m, n] = some(TAILS, 2); return [gan(a, FAR), timQ(m), gan(b, FAR), timQ(n), gan(d, FAR)]; }
    const doc = () => { const [p] = take(CLEAR); let o; do o = some(CLEAR.filter(q => q.t !== p.t && q.on !== p.on), 2); while ([p, ...o].filter(q => WATER.includes(q.w)).length > 1); return docQ(p, o); };
    if (lv === 2) { const [a, b, d] = some(TAILS, 3); return [gan(a, NEAR), xepQ(some(TAILS, 3)), doc(), gan(b, NEAR), doc(), gan(d, NEAR)]; }
    const doi = pr => {
      const [f, p] = (Math.random() < .5 ? pr : [...pr].reverse()).map(w => W[w]), base = p.t || f.t, ts = [base, ...NEAR[base]];
      return ganQ(p, [...(f.t && !ts.includes(f.t) ? [base, f.t, NEAR[base].find(t => t !== f.t)] : ts), ...(f.t ? [''] : [])], f);
    };
    const [x, y] = [one(PAIR.slice(0, 6)), one(PAIR.slice(6))], tr = G.shuffle(one(TRIO).map(w => W[w])), first = tr.find(p => p.t);
    return [doi(x), saiQ, docQ(first, tr.filter(p => p !== first)), luatQ(one(Object.keys(LAW))), doi(y), saiQ];
  }

  G.Q.add({
    id: 'vancuoi', fresh: true, area: 'tv', skill: 'tv.vancuoi', trains: ['tv.van'],
    title: 'Diều Có Đuôi', icon: '🪁', who: '🦊',
    story: h => `${h} ơi, gió to làm rơi hết đuôi diều rồi!`,
    goals: ['Mình gắn đuôi cho diều bay lên nhé.', 'Có đuôi nghe gần giống nhau. Con nghe kĩ nhé.', 'Thử thách khó đây! Đổi đuôi thì từ cũng đổi.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => [...Object.values(P), ...TAILS.flatMap(t => [LIKE(t), NEED(t), FIND(t)]), ...Object.keys(LAW).map(LAWQ), ...ALL.map(p => p.say)],
    _check: { ALL, TRIO, PAIR },
  });
})();


// ===== Nhiệm vụ "Suối Vần" (vandai): ếch nhảy lên hòn đá mang vần của từ vừa nghe; đổi vần thì từ và tranh đổi theo. Vần ai ay ây, ao au âu, oi ôi ơi, ua ưa =====
(function () {
  G.learn.SKILLS['tv.vandai'] = 'Vần ai ay ây, ao au âu, oi ôi ơi, ua ưa';
  const { pic } = G.K3, K = '#2b2140', S = `stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
  const num = (n, col) => `<circle cx="50" cy="50" r="45" fill="#fff" ${S}/><text x="50" y="78" text-anchor="middle" font-size="80" font-weight="900" fill="${col}" font-family="Nunito,Arial">${n}</text>`;
  const nut = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="14" ry="18" fill="#6cc04a" ${S}/><path d="M${x - 9} ${y - 13}q9-10 18 0-9 7-18 0z" fill="#c9a36b" ${S}/><path d="M${x - 5} ${y}q-1 7 3 10" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/>`;
  const ART = {
    cau: `<path d="M50 4v22M50 18Q28 22 22 40M50 18q22 4 28 22M50 22v24M50 22q-14 18-14 44M50 22q14 18 14 44" fill="none" stroke="#a9834a" stroke-width="6" stroke-linecap="round"/>${nut(20, 52)}${nut(80, 52)}${nut(50, 50)}${nut(34, 78)}${nut(66, 78)}`,
    coi: `<path d="M8 34h50v20H8z" fill="#ff7a6b" ${S}/><circle cx="64" cy="60" r="27" fill="#ff7a6b" ${S}/><circle cx="64" cy="60" r="11" fill="#fff" ${S}/><path d="M40 34h14v10H40z" fill="${K}"/><path d="M62 26V12M78 28l8-13M48 26l-6-12" ${S} fill="none"/>`,
    goi: `<path d="M12 24q38 10 76 0 8 26 0 54-38-10-76 0-8-28 0-54z" fill="#a9d4ff" ${S}/><path d="M26 40q24 6 48 0M26 62q24-6 48 0" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/>`,
  };
  const H = '\u0300', T1 = '\u0301', R = '\u0309', NG = '\u0323', TI = '\u0303';
  // [âm đầu, vần, dấu, hình]; ở cả mười một vần này dấu luôn nằm trên chữ đầu của vần
  const RAW = [
    ['t', 'ai', '', '👂'], ['n', 'ai', '', '🦌'], ['h', 'ai', '', num(2, '#2f6fe0')], ['ch', 'ai', '', '🍾'],
    ['t', 'ay', '', '✋'], ['b', 'ay', '', '🕊️'], ['v', 'ay', T1, '👗'], ['gi', 'ay', H, '👟'], ['ch', 'ay', NG, '🏃'],
    ['c', 'ây', '', '🌳'], ['m', 'ây', '', '☁️'], ['d', 'ây', '', '🪢'],
    ['s', 'ao', '', '⭐'], ['d', 'ao', '', '🔪'], ['c', 'ao', T1, '🦊'], ['đ', 'ao', H, '🍑'],
    ['c', 'au', '', ART.cau], ['r', 'au', '', '🥬'], ['t', 'au', H, '🚂'], ['s', 'au', T1, num(6, '#d92f6b')],
    ['tr', 'âu', '', '🐃'], ['g', 'âu', T1, '🐻'], ['c', 'âu', '', '🎣'], ['r', 'âu', '', '🧔'], ['s', 'âu', '', '🐛'], ['d', 'âu', '', '🍓'], ['c', 'âu', H, '🌉'],
    ['v', 'oi', '', '🐘'], ['s', 'oi', T1, '🐺'], ['t', 'oi', R, '🧄'], ['c', 'oi', H, ART.coi], ['g', 'oi', T1, '🎁'],
    ['ch', 'ôi', R, '🧹'], ['m', 'ôi', '', '👄'], ['n', 'ôi', H, '🍲'], ['g', 'ôi', T1, ART.goi],
    ['b', 'ơi', '', '🏊'], ['d', 'ơi', '', '🦇'], ['r', 'ơi', '', '🍂'],
    ['c', 'ua', '', '🦀'], ['r', 'ua', H, '🐢'], ['v', 'ua', '', '🤴'], ['m', 'ua', '', '🛒'], ['b', 'ua', T1, '🔨'],
    ['d', 'ưa', '', '🍉'], ['m', 'ưa', '', '🌧️'], ['ng', 'ưa', NG, '🐴'], ['s', 'ưa', TI, '🥛'], ['c', 'ưa', '', '🪚'],
  ];
  const tone = (r, t) => (r[0] + t).normalize('NFC') + r[1], spell = (on, r, t) => on + tone(r, t || '');
  const ALL = RAW.map(([on, r, t, art]) => ({ on, r, t, art, w: spell(on, r, t) })), W = Object.fromEntries(ALL.map(p => [p.w, p]));
  const FAM = [['ai', 'ay', 'ây'], ['ao', 'au', 'âu'], ['oi', 'ôi', 'ơi'], ['ua', 'ưa']], RIMES = FAM.flat();
  const fam = r => FAM.find(f => f.includes(r)), of = r => ALL.filter(p => p.r === r);
  const FEAT = {
    ai: 'Vần ai đọc dài, cuối vần là i ngắn.', ay: 'Vần ay đọc nhanh, cuối vần là y dài.', 'ây': 'Vần ây có chữ ớ đội mũ.',
    ao: 'Vần ao đọc dài, cuối vần là chữ o.', au: 'Vần au đọc nhanh, cuối vần là chữ u.', 'âu': 'Vần âu có chữ ớ đội mũ.',
    oi: 'Vần oi có chữ o, không có mũ.', 'ôi': 'Vần ôi có chữ ô đội mũ.', 'ơi': 'Vần ơi có chữ ơ mang râu.',
    ua: 'Vần ua có chữ u, không có râu.', 'ưa': 'Vần ưa có chữ ư mang râu.',
  };
  const has = r => `Từ này có vần ${r}.`, hunt = r => `Con tìm hết hình có vần ${r} nhé.`;
  const PAIRS = [['tai', 'tay'], ['cau', 'câu'], ['mua', 'mưa'], ['cua', 'cưa'], ['sao', 'sâu'], ['rau', 'râu'], ['dao', 'dâu'], ['gối', 'gói']];
  const TRIO = [['tai', 'tay', 'tàu'], ['cau', 'câu', 'cây'], ['mua', 'mưa', 'mây'], ['cua', 'cưa', 'cau'], ['sao', 'sâu', 'sữa'], ['rau', 'râu', 'rùa'], ['dao', 'dâu', 'dưa'], ['gói', 'gối', 'gấu']];
  const CHAIN = [['cau', 'câu', 'trâu'], ['sao', 'sâu', 'câu'], ['cau', 'rau', 'râu'], ['mua', 'cua', 'cưa'], ['cua', 'mua', 'mưa'], ['mua', 'mưa', 'dưa'], ['tai', 'tay', 'bay'], ['bay', 'tay', 'tai'], ['sao', 'dao', 'dâu'], ['nai', 'tai', 'tay'], ['dưa', 'cưa', 'cua'], ['dao', 'dâu', 'râu']];
  const P = {
    hop: 'Ếch nhảy lên đá có vần của từ này.', stone: 'Hòn đá này mang vần khác.', again: 'Con nghe lại từ này nhé.',
    swap: 'Con đổi vần để thành từ này nhé.',
    chain: 'Mỗi lần con chỉ đổi một hòn đá.', to: 'Đầu tiên, con đổi thành từ này.', then: 'Rồi con đổi thành từ này.', on: 'Mình cần đổi hòn đá đầu.',
    names: 'Con nghe tên các hình nhé.', read: 'Con đọc từ đang sáng, rồi chọn hình.', sound: 'Con nhìn kĩ phần chữ màu hồng.', chose: 'Con chọn hình này.',
    bad: 'Có một từ viết sai vần. Con tìm nhé.', good: 'Từ này viết đúng rồi.', fixed: 'Ếch sửa lại đúng rồi!',
    end: 'Ếch qua suối rồi! Con nghe vần giỏi quá!',
  };
  const some = (a, n) => G.shuffle([...a]).slice(0, n), one = a => some(a, 1)[0];
  const asc = s => s.normalize('NFD').replace(/đ/g, 'dd').replace(/[\u0300-\u036f]/g, m => m.charCodeAt(0).toString(16));

  const FROG = `<svg viewBox="0 0 120 110"><g ${S}><path d="M24 98q-22 2-18-12 8-22 28-22zM96 98q22 2 18-12-8-22-28-22z" fill="#58b544"/><ellipse cx="60" cy="70" rx="40" ry="33" fill="#7ed957"/><ellipse cx="60" cy="82" rx="24" ry="18" fill="#e9ffd6" stroke="none"/><circle cx="37" cy="30" r="17" fill="#7ed957"/><circle cx="83" cy="30" r="17" fill="#7ed957"/><path d="M36 102h16M68 102h16" stroke-width="9" stroke="#58b544"/></g><circle cx="37" cy="29" r="10" fill="#fff"/><circle cx="83" cy="29" r="10" fill="#fff"/><circle cx="39" cy="28" r="5.5" fill="${K}"/><circle cx="81" cy="28" r="5.5" fill="${K}"/><path d="M38 56q22 16 44 0" fill="none" ${S}/><circle cx="29" cy="58" r="5" fill="#ff9fb5"/><circle cx="91" cy="58" r="5" fill="#ff9fb5"/></svg>`;
  const word = (p, r = p.r) => `<span class="VD-w">${p.on}<b>${tone(r, p.t)}</b></span>`;
  const pc = (p, px) => `<span class="K3-p" style="width:${px}px;height:${px}px">${pic(p.art)}</span>`;
  const wait = p => `<span class="VD-w">${p.on}<b class="q">?</b></span>`;

  const CSS = `
.VD-w{font-size:64px;font-weight:900;line-height:1.1;white-space:nowrap}.VD-w b{color:#d92f6b}.VD-w b.q{display:inline-block;width:70px;text-align:center;border:4px dashed #d92f6b;border-radius:16px;margin-left:4px}
.VD-st{position:relative;width:700px;height:640px;margin-right:90px}
.VD-goal{position:absolute;left:215px;top:0;width:270px;height:270px;box-sizing:border-box;border-radius:36px;border:6px solid ${K};background:#fffaf0;box-shadow:0 9px 0 ${K};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;transition:background .2s}
.VD-row{position:absolute;left:0;right:0;top:380px;display:flex;justify-content:center;gap:30px}
.VD-s{width:186px;height:128px;padding:0 0 8px;border:6px solid ${K};border-radius:58% 46% 52% 50%/62% 56% 48% 46%;background:#c3c9d6;box-shadow:0 10px 0 #7f879b,0 16px 0 4px rgba(255,255,255,.55);font-family:inherit;font-size:72px;line-height:1;font-weight:900;color:#d92f6b;display:flex;align-items:center;justify-content:center;transition:transform .2s,background .2s}
.VD-s.on{color:${K};background:#e8dcc2;box-shadow:0 10px 0 #a8946a,0 16px 0 4px rgba(255,255,255,.55)}
.VD-s.sel{background:#fff1a8}
.K3-root .VD-s.found,.K3-root .VD-s.glow{border-radius:58% 46% 52% 50%/62% 56% 48% 46%}
.VD-mk .VD-s{width:150px;height:112px;font-size:60px}.VD-ch .VD-s{width:124px;height:102px;font-size:52px}
.VD-mk{display:flex;gap:18px;justify-content:center;margin-right:100px}
.VD-frog{position:absolute;left:285px;top:528px;width:130px;height:120px;pointer-events:none;z-index:5}
.VD-frog svg,.VD-fr svg{width:100%;height:100%;overflow:visible}
.VD-fr{width:120px;height:110px;flex:none}.VD-fr.hop{animation:VD-hop .5s}@keyframes VD-hop{50%{transform:translateY(-46px)}}
.VD-now{display:flex;align-items:center;gap:20px;margin-right:60px}
.VD-box{width:220px;height:236px;box-sizing:border-box;border-radius:34px;border:6px solid ${K};background:#fffaf0;box-shadow:0 8px 0 ${K};display:flex;flex-direction:column;align-items:center;justify-content:center;transition:background .2s,transform .2s}
.VD-box.want{border:6px dashed #8d80ab;box-shadow:none;background:rgba(255,255,255,.82)}.VD-box.want.aim{border:6px solid #ffb800;background:#fff6c9}.VD-box.done{background:#d9ffc9!important}
.VD-ch .VD-box,.VD-box.sm{width:190px;height:212px}
.VD-ar{font-size:64px;font-weight:900;color:#fff;text-shadow:0 3px 0 ${K},0 0 5px ${K}}
.VD-gr{display:grid;grid-template-columns:repeat(3,192px);gap:18px;margin-right:90px}
.VD-t{width:192px;height:206px;border-radius:32px;border:6px solid ${K};background:#fffaf0;box-shadow:0 8px 0 ${K};display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0;font-family:inherit;color:${K};transition:transform .2s,background .2s}
.VD-t .VD-w{font-size:50px}
.VD-hd{display:flex;align-items:center;gap:20px;margin:0 90px 18px 0}.VD-hd .VD-s{width:170px;height:104px;font-size:66px}
.VD-sg{display:flex;gap:22px;margin-right:0}.VD-sg .VD-t{width:226px;height:280px}.VD-sg .VD-w{font-size:68px}
.q_vandai3 .K3-slot span{font-size:64px;line-height:1.15;background:#fffaf0;border:5px solid ${K};border-radius:24px;padding:0 24px 6px}
.q_vandai3 .K3-slot span .VD-w{border:0;padding:0;background:none}
.q_vandai3 .K3-slot.lit>span{background:#ffe680}
.q_vandai3 .K3-slot i .K3-p{width:150px!important;height:150px!important}
.VD-cmp{position:absolute;left:0;right:0;top:300px;display:flex;justify-content:center;gap:40px;z-index:8}
`;
  const pad = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse rx="52" ry="20" fill="#4fae5a" stroke="#2f7f45" stroke-width="4"/><path d="M0 0L50 -12L52 8z" fill="#7cc9ee"/></g>`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#bfeaff"/><path d="M0 170Q300 90 640 150T1280 130V800H0z" fill="#a6dd7c"/><path d="M0 300Q320 230 640 280T1280 260V690Q960 740 640 700T0 720z" fill="#7cc9ee"/><g fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".6"><path d="M60 360q40-16 80 0t80 0M1080 380q40-16 80 0t80 0M90 500q40-16 80 0t80 0M1060 560q40-16 80 0t80 0M500 670q40-16 80 0t80 0M820 340q40-16 80 0t80 0M300 340q40-16 80 0t80 0"/></g>${pad(130, 430, 1)}${pad(1190, 470, 1.1)}${pad(1130, 640, .8)}<g stroke="#3f8f3a" stroke-width="8" stroke-linecap="round"><path d="M30 300V180M60 300V210M1240 270V150M1210 270V190"/></g><g fill="#9a6338"><rect x="21" y="150" width="18" height="52" rx="9"/><rect x="51" y="182" width="18" height="48" rx="9"/><rect x="1231" y="122" width="18" height="52" rx="9"/></g></svg>`;

  function rounds(c, lv) {
    const hopTo = async (frog, box, el, dy) => {
      const a = box.getBoundingClientRect(), b = el.getBoundingClientRect(), k = a.width / box.offsetWidth, x = (b.left + b.width / 2 - a.left) / k - 65, y = (b.top - a.top) / k + dy, x0 = frog.offsetLeft, y0 = frog.offsetTop;
      frog.style.left = x + 'px'; frog.style.top = y + 'px';
      frog.animate([{ transform: `translate(${x0 - x}px,${y0 - y}px)` }, { transform: `translate(${(x0 - x) / 2}px,${(y0 - y) / 2 - 90}px) scale(1.12)` }, { transform: 'none' }], { duration: 520, easing: 'ease-in-out' });
      await c.nap(560);
    };
    // 1. nghe từ, ếch nhảy lên hòn đá mang vần
    const nhay = (p, rs) => () => {
      const box = G.el('div', 'VD-st'), goal = G.el('div', 'VD-goal', pc(p, 160) + wait(p)), row = G.el('div', 'VD-row'), frog = G.el('div', 'VD-frog', FROG);
      const T = G.shuffle(rs.map(r => ({ r, ok: r === p.r, el: G.el('button', 'VD-s', r) }))); T.forEach(t => row.append(t.el)); box.append(goal, row, frog);
      return c.tap({
        key: 'nhay-' + asc(p.w), label: `Nghe “${p.w}”, tìm vần ${p.r}`, scene: box, targets: T, reshuffle: () => { const w = T.map(t => [...row.children].indexOf(t.el)), ok = T.findIndex(t => t.ok); let n = G.shuffle([...T]); while (n.indexOf(T[ok]) === w[ok]) n = G.shuffle([...T]); n.forEach(t => row.append(t.el)); },
        ask: async () => { await c.say(P.hop); await c.lit(goal, p.w); },
        explain: async t => { await c.say(P.stone); await c.lit(t.el, FEAT[t.r]); await c.say(P.again); await c.lit(goal, p.w); }, brief: async t => { await c.lit(t.el, FEAT[t.r]); await c.lit(goal, p.w); },
        found: async t => { await hopTo(frog, box, t.el, -102); goal.innerHTML = pc(p, 160) + word(p); await c.lit(goal, p.w); await c.say(has(p.r)); },
      });
    };
    // 2. đổi vần: từ và tranh đổi theo
    const doi = (a, b, n) => () => {
      const rest = fam(b.r).filter(r => r !== b.r && r !== a.r), far = some(RIMES.filter(r => !fam(b.r).includes(r)), 3);
      const near = lv === 1 ? far : [...rest, ...far], rs = G.shuffle([b.r, ...near.slice(0, n - 1)]); let st = a.r, now, want, frog, btn = [];
      const put = r => { st = r; const q = W[spell(a.on, r, a.t)]; now.innerHTML = (q ? pc(q, 126) : '<span style="font-size:96px;line-height:126px">❔</span>') + word(a, r); btn.forEach(x => x.el.classList.toggle('sel', x.r === r)); if (r !== a.r) c.retrigger(frog, 'hop'); return q; };
      return c.make({
        key: `doi-${asc(a.w)}-${asc(b.w)}`, label: `Đổi “${a.w}” thành “${b.w}”`,
        build(host, api) {
          now = G.el('div', 'VD-box'); want = G.el('div', 'VD-box want', pc(b, 170)); frog = G.el('div', 'VD-fr', FROG);
          const top = G.el('div', 'VD-now'), row = G.el('div', 'VD-mk'); top.append(frog, now, G.el('span', 'VD-ar', '➜'), want);
          btn = rs.map(r => ({ r, el: G.el('button', 'VD-s', r) })); btn.forEach(x => { row.append(x.el); api.on(x.el, () => { const q = put(x.r); if (q) G.say(q.w); }); });
          host.style.gap = '46px'; host.append(top, row); put(a.r);
        },
        ready: () => st !== a.r, check: () => st === b.r || st, reset: () => put(a.r), wrong: () => put(rs.find(r => r !== b.r)), solve: async fast => { put(b.r); if (!fast) await c.lit(now, b.w); },
        ask: async () => { await c.lit(now, a.w); await c.say(P.swap); await c.lit(want, b.w); },
        explain: async r => { await c.lit(now, FEAT[r]); await c.say(P.again); await c.lit(want, b.w); await c.say(FEAT[b.r]); }, brief: async () => { await c.lit(want, b.w); await c.say(FEAT[b.r]); },
        after: async () => { want.classList.add('done'); await c.lit(now, b.w); await c.say(has(b.r)); },
      });
    };
    // 3. tìm hết hình có vần đó
    const het = r => () => {
      const others = fam(r).filter(x => x !== r), good = some(of(r), 3), bads = others.length > 1 ? [...some(of(others[0]), 2), ...some(of(others[1]), 1)] : some(of(others[0]), 3);
      const box = G.el('div', ''), hd = G.el('div', 'VD-hd', `<div class="VD-fr">${FROG}</div><div class="VD-s">${r}</div>`), gr = G.el('div', 'VD-gr'), T = G.shuffle([...good, ...bads].map(p => ({ p, ok: p.r === r, el: G.el('button', 'VD-t', pc(p, 128)) }))), fr = hd.children[0];
      hd.style.justifyContent = 'center'; T.forEach(t => gr.append(t.el)); box.append(hd, gr);
      return c.tap({
        key: 'het-' + asc(r), label: `Tìm hết hình có vần ${r}`, scene: box, targets: T, reshuffle: () => G.shuffle([...T]).forEach(t => gr.append(t.el)),
        ask: async () => { await c.say(P.names); for (const e of [...gr.children]) await c.lit(e, T.find(t => t.el === e).p.w); await c.lit(hd.children[1], hunt(r)); },
        explain: async t => { await c.lit(t.el, t.p.w); await c.say(has(t.p.r)); await c.say(FEAT[t.p.r]); await c.lit(hd.children[1], FEAT[r]); }, brief: async t => { await c.lit(t.el, t.p.w); await c.say(has(t.p.r)); },
        found: async t => { c.retrigger(fr, 'hop'); t.el.innerHTML = pc(t.p, 110) + word(t.p); await c.say(t.p.w); },
      });
    };
    // 4. chuỗi đổi hai bước, mỗi bước đổi đúng một hòn đá (âm đầu hoặc vần)
    const chain = ws => () => {
      const [a, b, d] = ws.map(w => W[w]), ons = G.shuffle([...new Set([a.on, b.on, d.on])]), rs0 = [...new Set([a.r, b.r, d.r])];
      if (ons.length < 2) ons.push('tr');
      const rs = G.shuffle([...rs0, ...fam(d.r).filter(r => !rs0.includes(r))].slice(0, 3)); let st, step, moved, now, w1, w2, btn = [], frog;
      const draw = () => { const q = W[st.on + st.r]; now.innerHTML = (q ? pc(q, 108) : '<span style="font-size:84px;line-height:108px">❔</span>') + word({ on: st.on, r: st.r, t: '' }); btn.forEach(x => x.el.classList.toggle('sel', st[x.k] === x.v)); w1.classList.toggle('done', step > 0); w1.classList.toggle('aim', step === 0); w2.classList.toggle('aim', step === 1); return q; };
      const put = (k, v) => { st[k] = v; moved = true; if (step === 0 && st.on === b.on && st.r === b.r) step = 1; c.retrigger(frog, 'hop'); return draw(); };
      const reset = () => { st = { on: a.on, r: a.r }; step = 0; moved = false; draw(); };
      const goal = () => step === 0 ? [w1, b] : [w2, d];
      const tell = async () => { const [e, p] = goal(); await c.lit(e, p.w); await c.say(st.r !== p.r ? FEAT[p.r] : P.on); };
      return c.make({
        key: 'chuoi-' + ws.map(asc).join('-'), label: `Đổi hai bước: ${ws.join(' → ')}`, reask: P.chain,
        build(host, api) {
          now = G.el('div', 'VD-box'); w1 = G.el('div', 'VD-box want', pc(b, 140)); w2 = G.el('div', 'VD-box want', pc(d, 140)); frog = G.el('div', 'VD-fr', FROG); frog.style.cssText = 'width:86px;height:80px';
          const top = G.el('div', 'VD-now'), row = G.el('div', 'VD-mk'); host.classList.add('VD-ch'); top.style.gap = '10px'; row.style.gap = '12px'; top.append(frog, now, G.el('span', 'VD-ar', '➜'), w1, G.el('span', 'VD-ar', '➜'), w2);
          btn = [...ons.map(v => ({ k: 'on', v })), ...rs.map(v => ({ k: 'r', v }))].map(x => ({ ...x, el: G.el('button', 'VD-s' + (x.k === 'on' ? ' on' : ''), x.v) }));
          btn.forEach(x => { row.append(x.el); api.on(x.el, () => { const q = put(x.k, x.v); if (q) G.say(q.w); }); });
          host.style.gap = '46px'; host.append(top, row); reset();
        },
        ready: () => moved, check: () => (step === 1 && st.on === d.on && st.r === d.r) || step + 1, reset,
        wrong: () => { reset(); const k = a.on !== b.on ? 'on' : 'r'; put(k, b[k]); },
        solve: async fast => { reset(); for (const p of [b, d]) { const k = st.on !== p.on ? 'on' : 'r'; put(k, p[k]); if (!fast) { await c.lit(btn.find(x => x.k === k && x.v === p[k]).el); await c.lit(now, p.w); } } },
        ask: async () => { await c.lit(now, a.w); await c.say(P.to); await c.lit(w1, b.w); await c.say(P.then); await c.lit(w2, d.w); if (st.on === a.on && !moved) await c.say(P.chain); },
        explain: tell, brief: tell, after: async () => { w2.classList.remove('aim'); w2.classList.add('done'); for (const [e, p] of [[w1, b], [w2, d]]) { e.innerHTML = pc(p, 108) + word(p); await c.lit(e, p.w); } },
      });
    };
    // 5. đọc hai từ gần giống, chọn hình cho từng từ
    const noi = tr => () => {
      const [x, y] = G.shuffle(tr.slice(0, 2)).map(w => W[w]), z = W[tr[2]], ps = [x, y];
      const slot = i => c.main.querySelectorAll('.K3-slot')[i], lit = i => ps.forEach((_, k) => slot(k).classList.toggle('lit', k === i));
      return c.order({
        key: 'noi-' + [x, y].map(p => asc(p.w)).join('-'), label: `Đọc và nối tranh: ${x.w}, ${y.w}`, slots: ps.map(p => word(p)), slotSize: [186, 176],
        items: [{ p: x, pos: 0 }, { p: y, pos: 1 }, { p: z }].map(o => ({ ...o, cls: 'pic', html: pc(o.p, 160) })),
        ask: async () => { const cur = ps.findIndex((_, i) => !slot(i).classList.contains('full')); lit(cur); await c.say(P.names); for (const e of [...c.main.querySelectorAll('.K3-cards .K3-card')]) await c.lit(e, e._o.p.w); await c.say(P.read); },
        explain: async (o, i) => { await c.say(P.chose); await c.say([o.p.w, has(o.p.r)]); await c.lit(slot(i).firstElementChild, FEAT[ps[i].r]); }, brief: async (o, i) => { await c.lit(slot(i).firstElementChild, ps[i].w); }, reask: P.sound,
        placed: async (o, i) => { slot(i).classList.remove('lit'); await c.lit(slot(i).firstElementChild, ps[i].w); if (!i) { lit(1); await c.say(P.read); } },
      });
    };
    // 6. ba biển, một biển viết sai vần
    const sai = first => () => {
      const fs = [first, ...some(FAM.filter(f => f !== first), 2)], ps = fs.map(f => one(ALL.filter(p => f.includes(p.r)))), k = 0, p0 = ps[k], bad = one(fam(p0.r).filter(r => r !== p0.r && !(p0.w === 'giày' && r === 'ây')));   // “giầy” cũng là cách viết được chấp nhận
      const box = G.el('div', 'VD-sg'), T = G.shuffle(ps.map((p, i) => ({ p, ok: i === k, el: G.el('button', 'VD-t', pc(p, 150) + word(p, i === k ? bad : p.r)) }))); T.forEach(t => box.append(t.el));
      return c.tap({
        key: `sai-${asc(p0.w)}-${asc(bad)}`, label: `Tìm từ viết sai: “${spell(p0.on, bad, p0.t)}” phải là “${p0.w}”`, scene: box, targets: T, reshuffle: () => G.shuffle([...T]).forEach(t => box.append(t.el)),
        ask: async () => { await c.say(P.bad); for (const e of [...box.children]) await c.lit(e, T.find(t => t.el === e).p.w); },
        explain: async t => { await c.lit(t.el, P.good); await c.say([t.p.w, FEAT[t.p.r]]); await c.say(P.sound); }, brief: t => c.lit(t.el, P.good),
        found: async t => { await c.say(FEAT[bad]); await c.lit(t.el, t.p.w); await c.say(FEAT[t.p.r]); t.el.innerHTML = pc(t.p, 150) + word(t.p); c.retrigger(t.el, 'in'); await c.say(P.fixed); },
      });
    };

    const pick = f => one(ALL.filter(p => f.includes(p.r)));
    const pairs = n => some(PAIRS, 8).filter((x, i, l) => l.findIndex(y => fam(W[y[0]].r) === fam(W[x[0]].r)) === i).slice(0, n).map(x => G.shuffle([...x]).map(w => W[w]));
    if (lv === 1) {
      const fs = some(FAM, 3), [m, n] = pairs(2), n1 = f => { const p = pick(f); return nhay(p, [p.r, one(RIMES.filter(r => !f.includes(r) && r[0] !== p.r[0] && r[1] !== p.r[1]))]); };
      return [n1(fs[0]), doi(m[0], m[1], 2), n1(fs[1]), doi(n[0], n[1], 2), n1(fs[2])];
    }
    if (lv === 2) {
      const fs = some(FAM, 4), [m, n] = pairs(2), n2 = f => { const p = pick(f); return nhay(p, f.length > 2 ? f : [...f, one(['oi', 'ao'])]); };
      return [n2(fs[0]), doi(m[0], m[1], 3), het(one(fs[1])), n2(fs[2]), doi(n[0], n[1], 3), het(one(fs[3]))];
    }
    const [a, b] = some(CHAIN, 2), [x, y] = some(TRIO, 2), [f, g] = some(FAM, 2);
    return [noi(x), chain(a), sai(f), noi(y), chain(b), sai(g)];
  }

  G.Q.add({
    id: 'vandai', fresh: true, area: 'tv', skill: 'tv.vandai', trains: ['tv.van', 'tv.chu', 'ph.gan'],
    title: 'Suối Vần', icon: '🐸', who: '🐸',
    story: h => `${h} ơi, ếch con muốn nhảy qua suối về nhà!`,
    goals: ['Con nghe từ, rồi tìm hòn đá có vần đó nhé.', 'Các vần nghe rất giống nhau. Con nghe thật kĩ nhé.', 'Thử thách khó đây! Con đổi vần hai bước và tìm từ viết sai nhé.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => [...Object.values(P), ...RIMES.flatMap(r => [FEAT[r], has(r), hunt(r)]), ...ALL.map(p => p.w)],
  });
})();


// ===== Nhiệm vụ "Xiếc Xe Hai Bánh" (vandoi): hai nguyên âm là hai bánh xe, xe chạy vào giữa thì thành tiếng. iê uô ươ, ia ua ưa; luật còn chữ phía sau hay hết chữ =====
// Xe quay đầu sang trái, nên bánh trước là chữ thứ nhất, bánh sau là chữ thứ hai, đúng chiều đọc.
// iê và ia đọc giống nhau, nên mức 1 và 2 không bao giờ bắt bé chọn giữa hai cách viết đó; mức 3 mới hỏi, và dùng luật.
(function () {
  G.learn.SKILLS['tv.vandoi'] = 'Vần có nguyên âm đôi: iê, uô, ươ, ia, ua, ưa';
  const { card, pic } = G.K3, K = '#2b2140', S = `stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
  const ART = {
    bien: `<rect x="4" y="10" width="92" height="80" rx="14" fill="#bfe8ff" ${S}/><circle cx="74" cy="28" r="10" fill="#ffd23f"/><path d="M6 46q11-9 22 0t22 0 22 0 22 0V72H6z" fill="#3fa4ec"/><path d="M6 60q11-8 22 0t22 0 22 0 22 0" stroke="#fff" stroke-width="4" fill="none"/><path d="M6 74q44-12 88 2v2q0 10-12 10H18Q6 88 6 78z" fill="#ffe0a0"/><rect x="4" y="10" width="92" height="80" rx="14" fill="none" ${S}/>`,
    luoc: `<g fill="#ff9ec4" ${S}><path d="M8 26q0-10 10-10h64q10 0 10 10v18H8z"/>${[8, 20, 32, 44, 56, 68, 80].map(x => `<path d="M${x} 44h9v34q-4 8-9 0z"/>`).join('')}</g>`,
    guong: `<path d="M26 94h48M50 80v14" ${S} stroke-width="7"/><ellipse cx="50" cy="44" rx="33" ry="40" fill="#e0a03c" ${S}/><ellipse cx="50" cy="44" rx="24" ry="31" fill="#d5f2ff" ${S}/><path d="M38 52L56 24M46 60L66 30" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`,
    mia: `<g fill="none" stroke="#5fb046" stroke-width="7" stroke-linecap="round"><path d="M34 26Q26 6 8 14M34 26Q40 6 54 6M64 26Q60 8 46 14M64 26Q78 4 94 16"/></g>${[[26, -4], [56, 4]].map(([x, a]) => `<g transform="rotate(${a} 50 90)">${[24, 41, 58, 75].map(y => `<rect x="${x}" y="${y}" width="17" height="17" rx="4" fill="#9b4f86" ${S}/>`).join('')}</g>`).join('')}`,
    dia: `<ellipse cx="50" cy="56" rx="46" ry="30" fill="#fff" ${S}/><ellipse cx="50" cy="53" rx="29" ry="17" fill="#e4f1ff" stroke="#5b9be8" stroke-width="4"/>`,
  };
  const T1 = '\u0301', H = '\u0300', R = '\u0309', NG = '\u0323', TI = '\u0303';
  // [âm đầu, chữ phía sau, dấu, hình]; từ đầu tiên là từ mẫu của cặp
  const RAW = {
    'iê': [['k', 'n', T1, '🐜'], ['t', 'n', H, '💵'], ['b', 'n', R, ART.bien], ['d', 'u', H, '🪁']],
    'uô': [['ch', 'i', T1, '🍌'], ['ch', 'ng', '', '🔔'], ['m', 'i', TI, '🦟'], ['th', 'c', T1, '💊']],
    'ươ': [['b', 'm', T1, '🦋'], ['gi', 'ng', H, '🛏️'], ['g', 'ng', '', ART.guong], ['l', 'c', NG, ART.luoc], ['h', 'u', '', '🦒']],
    ia: [['th', '', H, '🥄'], ['m', '', T1, ART.mia], ['đ', '', TI, ART.dia]],
    ua: [['c', '', '', '🦀'], ['r', '', H, '🐢'], ['b', '', T1, '🔨'], ['đ', '', TI, '🥢']],
    'ưa': [['ng', '', NG, '🐴'], ['s', '', TI, '🥛'], ['d', '', H, '🥥'], ['c', '', '', '🪚'], ['c', '', R, '🚪'], ['l', '', R, '🔥']],
  };
  // dấu thanh: còn chữ phía sau thì nằm trên bánh sau, hết chữ thì nằm trên bánh trước
  const nuc = (p, n) => p.end ? n[0] + (n[1] + p.t).normalize('NFC') : (n[0] + p.t).normalize('NFC') + n[1];
  const spell = (p, n = p.n) => p.on + nuc(p, n) + p.end;
  const ALL = Object.entries(RAW).flatMap(([n, l]) => l.map(([on, end, t, art], i) => { const p = { n, on, end, t, art, first: !i }; p.w = spell(p); return p; }));
  const CL = ['iê', 'uô', 'ươ'], OP = ['ia', 'ua', 'ưa'], NS = [...CL, ...OP];
  const of = n => ALL.filter(p => p.n === n), twin = n => CL.includes(n) ? OP[CL.indexOf(n)] : CL[OP.indexOf(n)];

  // ---------- lời đọc
  const cap = s => s[0].toUpperCase() + s.slice(1);
  const ex = n => `${cap(n[0])} với ${n[1]}, như trong từ ${of(n)[0].w}.`, rear = x => `Bánh sau là ${x}.`;
  const RULE = { c: 'Còn chữ phía sau thì dùng ê, ô, ơ.', o: 'Hết chữ phía sau thì dùng a.' }, rule = p => p.end ? RULE.c : RULE.o;
  const P = {
    pick: 'Xe nào chạy vào thì thành từ này?', turn1: 'Con xoay bánh trước để thành từ này.', turn2: 'Con xoay hai bánh xe để thành từ này.', no: 'Bánh này chưa hợp.',
    sort: 'Con đưa mỗi hình về đúng xe.', find: 'Có ba hình dùng xe này. Con tìm nhé.',
    rear: 'Con nhìn bánh sau màu hồng, rồi xếp từ.', more: 'Bảng nào còn chữ phía sau màu hồng?', end0: 'Bảng nào hết chữ phía sau màu hồng?', hasEnd: 'Bảng này còn chữ phía sau.', noEnd: 'Bảng này hết chữ phía sau.',
    read: 'Con tự đọc từ này, rồi chọn hình.', chose: 'Con chọn hình này.', part: 'Con đọc âm đầu, rồi đọc phần màu.',
    wrong: 'Có hai từ viết sai. Con tìm nhé.', good: 'Từ này viết đúng rồi.', fix: 'Mình sửa lại nhé.', yay: 'Xe chạy êm quá!', end: 'Đoàn xiếc diễn xong rồi! Con đọc giỏi quá!',
  };

  // ---------- xe đạp: gấu ngồi, quay đầu sang trái
  const wheel = (x, rear, q) => `<svg viewBox="0 0 140 140"><circle cx="70" cy="70" r="60" fill="#fff" stroke="${K}" stroke-width="16"/><g class="XH-rim"><circle cx="70" cy="70" r="60" fill="none" stroke="${rear ? '#ff6fa5' : '#4a95ff'}" stroke-width="9" stroke-dasharray="37.7 9.42"/></g><text x="70" y="97" text-anchor="middle" font-size="${q ? 70 : 88}" font-weight="900" fill="${q ? '#b9a98c' : rear ? '#d92f6b' : '#1f5fc8'}" font-family="Nunito,Arial">${x}</text></svg>`;
  const FRAME = `<svg viewBox="0 0 320 250"><g fill="none" stroke="${K}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"><path d="M80 178L104 96 200 118 240 178M104 96L160 178H240L200 118 160 178M104 96L98 80H78M200 118L206 104"/></g><g fill="none" stroke="#ffb61e" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><path d="M80 178L104 96 200 118 240 178M104 96L160 178H240L200 118 160 178M104 96L98 80H78M200 118L206 104"/></g>
<g ${S}><path d="M184 102h46" stroke-width="12"/><path d="M196 92Q166 118 164 164" stroke-width="22" fill="none"/><path d="M196 92Q166 118 164 164" stroke="#b97a45" stroke-width="14" fill="none"/><path d="M150 168h22" stroke-width="12"/><ellipse cx="196" cy="74" rx="26" ry="32" fill="#e8455a"/><path d="M182 66Q140 84 96 80" stroke-width="18" fill="none"/><path d="M182 66Q140 84 96 80" stroke="#b97a45" stroke-width="10" fill="none"/><circle cx="162" cy="14" r="10" fill="#b97a45"/><circle cx="204" cy="14" r="10" fill="#b97a45"/><circle cx="183" cy="32" r="28" fill="#c98a52"/><ellipse cx="172" cy="42" rx="14" ry="10" fill="#f3d9b4"/><circle cx="166" cy="38" r="4" fill="${K}"/><path d="M190 6L206-22 216 10z" fill="#ffd23f"/></g><circle cx="174" cy="24" r="4" fill="${K}"/><circle cx="190" cy="25" r="4" fill="${K}"/></svg>`;
  const bike = n => `<span class="XH-bike">${FRAME}<span class="XH-wh a">${wheel(n[0], 0)}</span><span class="XH-wh b">${wheel(n[1], 1)}</span></span>`;
  const word = (p, n = p.n) => { const v = nuc(p, n).normalize('NFC'); return `<b class="XH-w">${p.on}<i>${v[0]}</i><em>${v[1]}</em>${p.end ? `<u>${p.end}</u>` : ''}</b>`; };
  const pair = n => `<b class="XH-w"><i>${n[0]}</i><em>${n[1]}</em></b>`;
  const art = p => `<span class="K3-p">${pic(p.art)}</span>`;

  const CSS = `
.XH-bike{position:relative;display:block;width:320px;height:250px;flex:none}.XH-bike>svg{position:absolute;inset:0;width:320px;height:250px;overflow:visible}
.XH-wh{position:absolute;top:108px;width:140px;height:140px;padding:0;border:0;background:none;border-radius:50%;display:block}.XH-wh.a{left:10px}.XH-wh.b{left:170px}.XH-wh svg{width:140px;height:140px;display:block}
.XH-rim{transform-origin:70px 70px}.XH-wh.spin .XH-rim{animation:XH-spin .5s ease-out}.XH-in .XH-rim{animation:XH-back 1.1s ease-out}
@keyframes XH-spin{from{transform:rotate(-120deg)}}@keyframes XH-back{from{transform:rotate(540deg)}}
.XH-in{animation:XH-in 1.1s cubic-bezier(.3,.7,.4,1)}@keyframes XH-in{from{transform:translateX(620px)}70%{transform:translate(-14px,-12px)}}
.XH-hop{animation:XH-hop .5s 2}@keyframes XH-hop{50%{transform:translateY(-26px) rotate(-4deg)}}
.XH-turn{position:absolute;top:-46px;left:46px;width:48px;height:48px;border-radius:50%;background:#58c43a;color:#fff;border:4px solid ${K};font:900 30px/38px Nunito,Arial;text-align:center;box-sizing:border-box}
.XH-wh.b .XH-turn{left:80px}.XH-wh.a .XH-turn{left:12px}
.XH-st{display:flex;flex-direction:column;align-items:center;gap:12px;margin-right:70px}
.XH-top{display:flex;gap:22px;align-items:center;justify-content:center}
.XH-pic{width:170px;height:170px;box-sizing:border-box;padding:12px;border-radius:32px;background:#fffaf0;border:6px solid ${K};box-shadow:0 8px 0 ${K}}.XH-pic svg{width:100%;height:100%}
.XH-model{height:100px;box-sizing:border-box;padding:0 22px;border-radius:28px;background:#fff1c4;border:5px dashed #b98a2c;display:flex;align-items:center;gap:12px}.XH-model .K3-p{width:70px;height:70px}
.XH-road{display:flex;align-items:flex-end;justify-content:center;position:relative;padding:0 26px 16px;min-width:560px;box-sizing:border-box;border-bottom:16px solid #6b6484;border-radius:0 0 12px 12px}
.XH-sg{font-size:120px;line-height:150px;font-weight:900;color:${K};padding:0 12px;border-radius:26px;background:#fffaf0;border:6px solid ${K};margin:0 4px;min-width:60px;text-align:center}
.XH-sg.no{visibility:hidden;min-width:0;width:0;padding:0;border-width:0;margin:0}
.XH-gap{width:320px;height:250px;position:relative;flex:none}.XH-gap>s{position:absolute;top:114px;width:128px;height:128px;box-sizing:border-box;border-radius:50%;border:7px dashed #fff;background:rgba(43,33,64,.28)}.XH-gap>s:first-child{left:16px}.XH-gap>s+s{left:176px}
.q_vandoi3 .K3-card.pic{height:214px}.q_vandoi3 .K3-card.pic .K3-p{width:164px;height:164px}
.q_vandoi3 .K3-card.XH-c{width:226px;height:206px}.XH-c .XH-bike{transform:scale(.64);margin:-45px -58px}
.XH-w{font-size:52px;line-height:1.2;font-weight:900;color:${K};white-space:nowrap}.XH-w i,.XH-w em{font-style:normal;color:#1f5fc8}.XH-w em{color:#d92f6b}.XH-w u{text-decoration:none}
.XH-w u.lit{background:#ffe04a;border-radius:10px;padding:0 6px}
.XH-big .XH-w{font-size:130px}
.q_vandoi3 .Q-item{min-width:210px;height:230px}.q_vandoi3 .Q-item .K3-p{width:140px;height:140px}
.q_vandoi3 .Q-bin .XH-w{font-size:78px;line-height:92px}.q_vandoi3 .Q-bin .XH-ls{font-size:66px}
.q_vandoi3 .Q-bin .XH-m .K3-p{width:68px;height:68px}.XH-m{display:block;height:68px}
.XH-shelf{display:grid;grid-template-columns:repeat(3,206px);gap:20px 18px}
.XH-b{width:206px;height:206px;border-radius:34px;background:#fffaf0;border:6px solid ${K};box-shadow:0 8px 0 ${K};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:0;font-family:inherit;padding:4px}.XH-b.g-locked{opacity:1;filter:none}
.XH-b .K3-p{width:116px;height:116px}.XH-b.solo .K3-p{width:156px;height:156px}
.q_vandoi3 .K3-card.XH-tb{width:300px;height:290px;gap:8px}.XH-tb .XH-w{font-size:62px}
`;
  const flag = (x, i) => `<path d="M${x} ${26 + 34 * Math.sin((i + .5) / 13 * Math.PI)}h70l-35 58z" fill="${['#ff6fa5', '#ffd23f', '#4a95ff', '#7ed957'][i % 4]}"/>`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#ffe3b8"/>${Array.from({ length: 8 }, (_, i) => `<path d="M640-60L${i * 160} 560h80z" fill="#ffc9a3" opacity=".7"/>`).join('')}${Array.from({ length: 13 }, (_, i) => flag(20 + i * 98, i)).join('')}<path d="M0 540Q640 480 1280 540V800H0z" fill="#e9a25f"/><path d="M0 590Q640 530 1280 590V800H0z" fill="#f4bd7c"/><g fill="#fff" opacity=".5"><circle cx="80" cy="660" r="7"/><circle cx="1190" cy="640" r="8"/><circle cx="1130" cy="740" r="6"/></g></svg>`;
  const kk = p => p.w.replace(/đ/g, 'dd').normalize('NFD').replace(/[\u0300-\u036f]/g, m => ({ '\u0300': 'f', '\u0301': 's', '\u0309': 'r', '\u0303': 'x', '\u0323': 'j', '\u0302': 'z', '\u031b': 'w' }[m]));

  function rounds(c, lv) {
    const used = new Set(), any = (a, n) => G.shuffle([...a]).slice(0, n), one = a => any(a, 1)[0];
    const pick = l => { const a = l.filter(p => !used.has(p.w)), p = one(a.length ? a : l); used.add(p.w); return p; };
    const fresh = n => of(n).filter(p => !p.first);                                                // không hỏi lại chính từ mẫu
    const names = async (els, get) => { for (const e of els) { await c.lit(e, get(e)); await c.nap(120); } };
    // sân khấu: hình ở trên, dưới là đường với âm đầu, chỗ đậu xe, chữ phía sau
    const stage = (p, mid, model) => {
      const box = G.el('div', 'XH-st'), top = G.el('div', 'XH-top'), pc = G.el('div', 'XH-pic', pic(p.art)), road = G.el('div', 'XH-road'), gap = G.el('div', 'XH-gap');
      top.append(pc); if (model) top.append(G.el('div', 'XH-model', word(of(model)[0]) + art(of(model)[0])));
      if (typeof mid === 'string') gap.innerHTML = mid; else gap.append(mid);
      road.append(G.el('span', 'XH-sg', p.on), gap, G.el('span', 'XH-sg' + (p.end ? '' : ' no'), p.end)); box.append(top, road);
      return { box, pc, road, gap, show: async () => { const w = G.el('div', 'XH-model', word(p)); w.style.background = '#d9ffc9'; const m = top.querySelector('.XH-model'); if (m) m.remove(); top.append(w); await c.lit(w, p.w); } };
    };
    // 1. chọn xe chạy vào chỗ trống
    const ride = (p, ns) => () => {
      const u = stage(p, '<s></s><s></s>', lv === 1 ? p.n : null);
      return c.choice({
        key: 'xe-' + kk(p), label: `Chọn ${p.n} cho “${p.w}”`, scene: u.box, options: ns.map(n => ({ n, ok: n === p.n, cls: 'XH-c', html: bike(n) })),
        ask: async () => { await c.say(P.pick); await c.lit(u.pc, p.w); },
        explain: async (o, e) => { await c.lit(e, ex(o.n)); await c.lit(u.pc, p.w); await c.say(ex(p.n)); }, brief: async () => { await c.lit(u.pc, p.w); await c.say(ex(p.n)); },
        after: async () => { u.gap.innerHTML = bike(p.n); u.gap.firstChild.classList.add('XH-in'); G.sfx('pop'); await c.nap(1150); await c.say(ex(p.n)); await u.show(); },
      });
    };
    // 2. xoay bánh xe đến khi thành tiếng. a, b: các chữ trên bánh trước, bánh sau (một chữ thì bánh đứng yên)
    const dial = (p, a, b) => () => {
      const D = [a, b].map(l => l.length > 1 ? G.shuffle([...l]) : l), at = D.map(l => l.length > 1 ? -1 : 0), W = [], mid = G.el('div', 'XH-bike', FRAME); let u;
      const get = i => at[i] < 0 ? '' : D[i][at[i]];
      const draw = (i, spin) => { W[i].innerHTML = wheel(get(i) || '?', i, !get(i)) + (D[i].length > 1 ? '<span class="XH-turn">↻</span>' : ''); if (spin) c.retrigger(W[i], 'spin'); };
      const set = (i, x) => { at[i] = D[i].indexOf(x); draw(i, 1); }, clear = () => D.forEach((l, i) => { if (l.length > 1) { at[i] = -1; draw(i); } });
      return c.make({
        key: 'xoay-' + kk(p), label: `Xoay bánh xe thành “${p.w}”`,
        build(host, api) {
          D.forEach((l, i) => { const e = G.el(l.length > 1 ? 'button' : 'span', 'XH-wh ' + 'ab'[i]); W.push(e); draw(i); mid.append(e); if (l.length > 1) { e.setAttribute('aria-label', 'Xoay bánh xe'); api.on(e, () => { at[i] = (at[i] + 1) % l.length; draw(i, 1); }); } });
          u = stage(p, mid, lv === 1 ? p.n : null); host.append(u.box);
        },
        ready: () => at.every(x => x >= 0), check: () => { const i = [0, 1].findIndex(j => get(j) !== p.n[j]); return i < 0 || { i, x: get(i) }; }, reset: clear,
        solve: async fast => { clear(); for (const i of [0, 1]) if (D[i].length > 1) { set(i, p.n[i]); if (!fast) await c.nap(800); } if (!fast) await c.lit(u.pc, p.w); },
        wrong: () => D.forEach((l, i) => { if (l.length > 1) set(i, l.find(x => x !== p.n[i])); }),
        ask: async () => { await c.say(D[0].length > 1 && D[1].length > 1 ? P.turn2 : P.turn1); await c.lit(u.pc, p.w); },
        // đúng bánh trước, chỉ nhầm a với ê, ô, ơ thì nhắc luật; còn lại thì nhắc cặp mẫu
        explain: async r => { await c.lit(W[r.i], P.no); await c.say(r.i === 1 && (r.x === 'a') !== (p.n[1] === 'a') ? rule(p) : ex(p.n)); }, brief: () => c.say(ex(p.n)),
        after: async () => { G.sfx('pop'); mid.classList.add('XH-hop'); await c.say(P.yay); mid.classList.remove('XH-hop'); await c.say(lv === 3 ? rule(p) : ex(p.n)); await u.show(); },
      });
    };
    // 3. đưa hình về đúng xe (mức 1 thấy chữ, mức 2 chỉ nghe)
    const sortQ = (ns, need) => () => c.sort({
      key: 've-' + ns.map(n => kk(of(n)[0])).join('-'), label: 'Xếp hình theo ' + ns.join(', '), bins: ns.map(id => ({ id, html: pair(id) + `<span class="XH-m">${art(of(id)[0])}</span>` })),
      items: ns.flatMap((n, i) => any(fresh(n), need[i])).map(p => ({ p, bin: p.n, html: art(p) + (lv === 1 ? word(p) : '') })),
      ask: () => c.say(P.sort), show: (it, api) => c.lit(api.el, it.p.w),
      explain: async (it, b, api) => { await c.lit(api.el, it.p.w); await c.say(ex(it.bin)); }, brief: it => c.say(ex(it.bin)), placed: () => c.nap(350),
    });
    // 4. tìm ba hình dùng xe này
    const findQ = n => () => {
      const box = G.el('div', 'Q-stack'), top = G.el('div', 'XH-model', pair(n) + art(of(n)[0])), g = G.el('div', 'XH-shelf'), bad = any(NS.filter(x => x !== n && x !== twin(n)), 3).map(x => one(fresh(x)));
      const T = G.shuffle([...any(fresh(n), 3), ...bad]).map(p => { const el = G.el('button', 'XH-b solo', art(p)); g.append(el); return { el, p, ok: p.n === n }; }); box.append(top, g);
      return c.tap({
        key: 'tim-' + kk(of(n)[0]), label: `Tìm ba hình có ${n}`, scene: box, targets: T, reshuffle: () => G.shuffle(T).forEach(t => g.append(t.el)),
        ask: async re => { if (!re) await names(T.map(t => t.el), e => T.find(t => t.el === e).p.w); await c.lit(top, ex(n)); await c.say(P.find); },
        explain: async t => { await c.lit(t.el, t.p.w); await c.say(ex(t.p.n)); }, brief: () => c.lit(top, ex(n)),
        found: async t => { t.el.classList.remove('solo'); t.el.insertAdjacentHTML('beforeend', word(t.p)); await c.say(t.p.w); },
      });
    };
    // 5. xếp theo bánh sau, rồi so hai bảng để tự thấy luật
    const rearQ = ps => () => c.sort({
      key: 'banh-sau', label: 'Xếp từ theo chữ ê, ô, ơ hay chữ a', bins: [['c', 'ê ô ơ'], ['o', 'a']].map(([id, t]) => ({ id, html: `<b class="XH-w XH-ls"><em>${t}</em></b>` })),
      items: ps.map(p => ({ p, bin: p.end ? 'c' : 'o', html: art(p) + word(p) })), ask: () => c.say(P.rear), show: (it, api) => c.lit(api.el, it.p.w),
      explain: (it, b, api) => c.lit(api.el, rear(it.p.n[1])), placed: () => c.nap(350),
    });
    const ruleQ = more => () => {
      const opt = [['c', CL], ['o', OP]].map(([k, ns]) => ({ k, ok: (k === 'c') === more, cls: 'XH-tb', html: ns.map(n => word(pick(of(n)))).join('') }));
      const lit = e => e.querySelectorAll('u').forEach(x => x.classList.add('lit'));
      const by = k => [...c.main.querySelectorAll('.XH-tb')].find(e => !!e.querySelector('u') === (k === 'c'));
      return c.choice({
        key: more ? 'bang-con' : 'bang-het', label: more ? 'Bảng nào còn chữ phía sau' : 'Bảng nào hết chữ phía sau', options: opt, ask: () => c.say(more ? P.more : P.end0),
        explain: async (o, e) => { lit(e); await c.lit(e, o.k === 'c' ? P.hasEnd : P.noEnd); }, brief: (o, e) => c.lit(e, o.k === 'c' ? P.hasEnd : P.noEnd),
        after: async () => { lit(by('c')); await c.lit(by('c'), RULE.c); await c.lit(by('o'), RULE.o); },
      });
    };
    // 6. tự đọc rồi chọn hình: hai hình kia cùng cặp vần hoặc cùng âm đầu
    const readQ = p => () => {
      const near = G.shuffle(ALL.filter(x => x !== p)).sort((x, y) => sc(y) - sc(x)), box = G.el('div', 'K3-panel XH-big', word(p));
      function sc(x) { return (x.n === p.n) * 2 + (x.on === p.on) * 2 + (x.end === p.end); }
      return c.choice({
        key: 'doc-' + kk(p), label: `Tự đọc từ “${p.w}”`, scene: box, reask: P.part, options: [p, ...near.slice(0, 2)].map(x => ({ p: x, ok: x === p, cls: 'pic', html: card(x.art) })),
        ask: () => c.say(P.read), explain: async (o, e) => { await c.lit(e, P.chose); await c.say(o.p.w); await c.lit(box, ex(p.n)); }, brief: () => c.lit(box, ex(p.n)), after: () => c.lit(box, p.w),
      });
    };
    // 7. tìm hai từ viết sai
    const wrongQ = () => {
      const bad = [pick(CL.flatMap(of)), pick(OP.flatMap(of))], good = [...any(CL, 2), ...any(OP, 2)].map(n => pick(of(n).filter(p => !bad.includes(p)))), box = G.el('div', 'XH-shelf');
      const T = G.shuffle([...bad, ...good]).map(p => { const ok = bad.includes(p), el = G.el('button', 'XH-b', art(p) + word(p, ok ? twin(p.n) : p.n)); box.append(el); return { el, p, ok }; });
      return c.tap({
        key: 'sai-' + bad.map(kk).join('-'), label: `Tìm từ viết sai: ${bad.map(p => spell(p, twin(p.n))).join(', ')}`, scene: box, targets: T, reshuffle: () => G.shuffle(T).forEach(t => box.append(t.el)),
        ask: async re => { if (!re) await names(T.map(t => t.el), e => T.find(t => t.el === e).p.w); await c.say(P.wrong); },
        explain: async t => { await c.lit(t.el, P.good); await c.say(rule(t.p)); }, brief: t => c.lit(t.el, P.good),
        found: async t => { await c.say([rule(t.p), P.fix]); t.el.querySelector('.XH-w').outerHTML = word(t.p); c.retrigger(t.el, 'XH-hop'); G.sfx('pop'); await c.say(t.p.w); },
      });
    };

    if (lv === 1) {                                                                                // hai cặp luôn khác bánh trước: i với u hoặc ư
      const f = (set, far) => [set[0], set[far]], a = f(CL, one([1, 2])), b = f(OP, one([1, 2])), n1 = one(a), n2 = a.find(x => x !== n1), n3 = one(b), n4 = b.find(x => x !== n3);
      return [ride(pick(fresh(n1)), a), ride(pick(fresh(n3)), b), dial(pick(fresh(n2)), a.map(x => x[0]), [n2[1]]), dial(pick(fresh(n4)), b.map(x => x[0]), ['a']), sortQ(one([f(CL, one([1, 2])), f(OP, one([1, 2]))]), [2, 2])];
    }
    if (lv === 2) {
      const [a, a2] = any(CL, 2), [b, b2] = any(OP, 2), s = one([CL, OP]);
      return [ride(pick(fresh(a)), CL), dial(pick(fresh(b)), ['i', 'u', 'ư'], ['a']), ride(pick(fresh(b2)), OP), dial(pick(fresh(a2)), ['i', 'u', 'ư'], ['ê', 'ô', 'ơ']), sortQ(G.shuffle([...s]), [2, 2, 1]), findQ(one(s === CL ? ['ua', 'ưa'] : CL))];
    }
    const ps = [...CL.map(n => pick(of(n))), ...any(OP, 2).map(n => pick(of(n)))];
    return [rearQ(ps), ruleQ(one([true, false])), dial(pick(NS.flatMap(of)), ['i', 'u', 'ư'], ['ê', 'ô', 'ơ', 'a']), readQ(pick(CL.flatMap(of))), wrongQ, readQ(pick(OP.flatMap(of)))];
  }

  G.Q.add({
    id: 'vandoi', fresh: true, area: 'tv', skill: 'tv.vandoi', trains: ['tv.van'],
    title: 'Xiếc Xe Hai Bánh', icon: '🚲', who: '🎪',
    story: h => `${h} ơi, xe của gấu xiếc cần hai bánh chữ!`,
    goals: ['Mình chọn xe cho đúng từ nhé.', 'Có xe rất giống nhau. Con nghe kĩ nhé.', 'Thử thách khó đây! Chữ phía sau sẽ mách con cách viết.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => [...Object.values(P), ...Object.values(RULE), ...NS.map(ex), ...'êôơa'.split('').map(rear), ...ALL.map(p => p.w)],
  });
})();


// ===== Nhiệm vụ "Ga Ra Vần" (vangan): xe chở tranh về đúng ga ra mang vần; phân biệt an ăn ân, am ăm âm, at ăt ât, on ôn ơn, ut ưt, en ên =====
(function () {
  G.learn.SKILLS['tv.vangan'] = 'Vần dễ nhầm: an ăn ân, am ăm âm…';
  const { pic } = G.K3, K = '#2b2140', S = `stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
  // ---------- hình tự vẽ, khung 100x100
  const digit = (n, col) => `<circle cx="50" cy="50" r="45" fill="#fff" ${S}/><text x="50" y="78" text-anchor="middle" font-size="80" font-weight="900" fill="${col}" font-family="Nunito,Arial">${n}</text>`;
  const ART = {
    ngan: `<path d="M42 84v10M58 84v10M34 95h12M50 95h12" ${S} fill="none"/><path d="M28 26q-6 26 0 40 8 20 34 20 26-2 32-34-14 8-28 4-20-6-20-30z" fill="#fff" ${S}/><path d="M52 60q14 14 34 2-8 18-24 16-10-4-10-18z" fill="#4a4560" ${S}/><path d="M18 24L3 29q5 8 16 7z" fill="#ffb02e" ${S}/><circle cx="32" cy="24" r="17" fill="#fff" ${S}/><path d="M17 26q2-14 15-14 10 4 6 14-8 10-19 8z" fill="#f0453a" ${S}/><circle cx="29" cy="21" r="4.5" fill="#fff"/><circle cx="29" cy="21" r="2.8" fill="${K}"/>`,
    ban: `<path d="M18 50v42M82 50v42" stroke="${K}" stroke-width="13" stroke-linecap="round"/><path d="M18 50v42M82 50v42" stroke="#c98a5a" stroke-width="6" stroke-linecap="round"/><rect x="4" y="36" width="92" height="17" rx="6" fill="#e0a26c" ${S}/><path d="M30 36V20h16v16z" fill="#7cc8ff" ${S}/><path d="M58 36q-6-10 4-14 12-6 16 4 2 8-6 10z" fill="#ff6b5e" ${S}/>`,
    lan: `<path d="M50 96q-4-24 0-44" stroke="#4fa64a" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M50 93q-34 2-38-20 28-2 38 20zM50 93q34 2 38-20-28-2-38 20z" fill="#7ed957" ${S}/><g fill="#d58bff" ${S}><ellipse cx="50" cy="17" rx="11" ry="14"/><ellipse cx="27" cy="32" rx="17" ry="12"/><ellipse cx="73" cy="32" rx="17" ry="12"/><ellipse cx="35" cy="54" rx="11" ry="14" transform="rotate(30 35 54)"/><ellipse cx="65" cy="54" rx="11" ry="14" transform="rotate(-30 65 54)"/></g><circle cx="50" cy="38" r="10" fill="#ffd23f" ${S}/>`,
    chan: `<path d="M8 74q0-46 20-46h44q20 0 20 46v14H8z" fill="#7cc8ff" ${S}/><path d="M8 66q42 12 84 0v22H8z" fill="#fff" ${S}/><g fill="#ffd23f"><circle cx="32" cy="46" r="6"/><circle cx="52" cy="54" r="6"/><circle cx="70" cy="42" r="6"/></g><rect x="24" y="12" width="52" height="22" rx="11" fill="#ffc6dc" ${S}/>`,
    can: `<path d="M22 24h56l-8 14H30z" fill="#ffb84d" ${S}/><path d="M50 38v8" ${S}/><path d="M22 46h56l10 46H12z" fill="#ff7a6b" ${S}/><circle cx="50" cy="68" r="18" fill="#fff" ${S}/><path d="M50 68l8-11" ${S}/><path d="M50 54v3M36 68h3M61 68h3" stroke="${K}" stroke-width="3"/><circle cx="42" cy="14" r="9" fill="#ff5a4e" ${S}/><circle cx="60" cy="14" r="9" fill="#ff9f2e" ${S}/>`,
    san: `<path d="M20 22h60l18 66H2z" fill="#6cc95a" ${S}/><path d="M50 22v66M11 54h78" stroke="#fff" stroke-width="3" fill="none"/><ellipse cx="50" cy="54" rx="15" ry="10" fill="none" stroke="#fff" stroke-width="3"/><path d="M38 22V8h24v14" fill="none" ${S}/><circle cx="66" cy="72" r="7" fill="#fff" ${S}/>`,
    xam: `<path d="M50 8q14 8 28 6 14 14 8 32 12 16-2 30-12 18-32 14-22 8-36-8-14-14-6-32-4-20 14-30 12-2 26-12z" fill="#a9a6b3" ${S}/><path d="M30 32q6-10 16-12" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none" opacity=".8"/>`,
    am: `<path d="M26 40q24-26 48 0" fill="none" stroke="${K}" stroke-width="5"/><path d="M76 52q18-4 16 12-2 14-18 14" fill="none" stroke="${K}" stroke-width="12"/><path d="M76 52q18-4 16 12-2 14-18 14" fill="none" stroke="#ff9f6b" stroke-width="5"/><path d="M26 58L6 42l-3 8 20 30z" fill="#ff9f6b" ${S}/><path d="M24 44h52q12 40-10 48H34q-22-8-10-48z" fill="#ff9f6b" ${S}/><path d="M28 44q22-16 44 0z" fill="#ffd23f" ${S}/><circle cx="50" cy="29" r="6" fill="#ff5a6e" ${S}/>`,
    cat: `<path d="M2 90q22-10 34-40 8-14 20-4 20 14 42 44z" fill="#ffd98a" ${S}/><g fill="#d9a24a"><circle cx="40" cy="66" r="3"/><circle cx="54" cy="60" r="3"/><circle cx="30" cy="80" r="3"/><circle cx="62" cy="78" r="3"/><circle cx="46" cy="82" r="3"/></g><path d="M76 72V26" stroke="${K}" stroke-width="10" stroke-linecap="round"/><path d="M76 68V26" stroke="#ff7a9c" stroke-width="4" stroke-linecap="round"/><path d="M66 8h20v14a10 10 0 0 1-20 0z" fill="#ff7a9c" ${S}/>`,
    non: `<path d="M22 62q28 58 56 0" fill="none" stroke="#ff7a9c" stroke-width="5"/><path d="M50 12L96 64q-46 18-92 0z" fill="#ffe7a8" ${S}/><path d="M36 28q14 6 28 0M24 42q26 9 52 0M13 54q37 12 74 0" stroke="#d3a548" stroke-width="3.5" fill="none"/>`,
    tron: `<circle cx="50" cy="50" r="42" fill="#5cc8ff" ${S}/><circle cx="36" cy="44" r="5" fill="${K}"/><circle cx="64" cy="44" r="5" fill="${K}"/><path d="M34 62q16 15 32 0" ${S} fill="none"/>`,
    son: `<path d="M20 36Q50-14 80 36" fill="none" stroke="${K}" stroke-width="4"/><path d="M16 36h68l-5 56H21z" fill="#dfe6f2" ${S}/><path d="M12 30h76v14q-6 0-7 10t-9 10-8-12-9-2 0 22q-6 12-11 0V56q-1-8-8-6t-7 14-9 0-6-20q-2 0-2 0z" fill="#3fa8ff" ${S}/>`,
    lut: `<path d="M20 48L50 16l30 32z" fill="#ff6b5e" ${S}/><path d="M28 48h44v40H28z" fill="#ffe7a8" ${S}/><rect x="42" y="52" width="16" height="14" fill="#7cc8ff" ${S}/><path d="M2 70q12-10 24 0t24 0 24 0 24 0v26H2z" fill="#4fa8f0" ${S}/><path d="M12 84q8-7 16 0t16 0M58 84q8-7 16 0t16 0" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    mut: `<rect x="24" y="8" width="52" height="16" rx="5" fill="#ffd23f" ${S}/><path d="M26 24h48q14 8 12 24v32q0 14-14 14H28q-14 0-14-14V48q-2-16 12-24z" fill="#f0405f" ${S}/><rect x="22" y="44" width="56" height="34" rx="6" fill="#fffaf0" ${S}/><path d="M50 74q-16-10-12-20 12-6 24 0 4 10-12 20z" fill="#ff5a6e" stroke="${K}" stroke-width="3"/><path d="M42 53l8-5 8 5" fill="none" stroke="#4fa64a" stroke-width="5" stroke-linecap="round"/>`,
    nut: `<path d="M50 6q36 24 34 56-4 32-34 32T16 62Q14 30 50 6z" fill="#fff1d6" ${S}/><path d="M15 54l14-10 10 14 12-18 11 18 10-12 13 10" fill="none" stroke="${K}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/><path d="M39 58l-5 14M62 58l6 12" stroke="${K}" stroke-width="4" stroke-linecap="round"/>`,
  };
  // từ: [âm đầu, vần, dấu, hình]
  const T1 = '\u0301', H = '\u0300', Z = '\u0323';
  const RAW = [
    ['ng', 'an', '', ART.ngan], ['b', 'an', H, ART.ban], ['l', 'an', '', ART.lan], ['kh', 'ăn', '', '🧣'], ['r', 'ăn', T1, '🐍'], ['ch', 'ăn', '', ART.chan], ['c', 'ân', '', ART.can], ['ch', 'ân', '', '🦶'], ['s', 'ân', '', ART.san],
    ['c', 'am', '', '🍊'], ['t', 'am', T1, digit(8, '#e8457a')], ['x', 'am', T1, ART.xam], ['n', 'ăm', '', digit(5, '#2f8fe0')], ['t', 'ăm', T1, '🛁'], ['n', 'ăm', H, '🛌'], ['n', 'âm', T1, '🍄'], ['', 'âm', T1, ART.am], ['m', 'âm', H, '🌱'],
    ['h', 'at', T1, '🎤'], ['b', 'at', T1, '🥣'], ['c', 'at', T1, ART.cat], ['m', 'ăt', T1, '👁️'], ['c', 'ăt', T1, '✂️'], ['m', 'ăt', Z, '😀'], ['m', 'ât', Z, '🍯'], ['t', 'ât', T1, '🧦'], ['nh', 'ât', T1, '🥇'],
    ['n', 'on', T1, ART.non], ['s', 'on', '', '💄'], ['tr', 'on', H, ART.tron], ['b', 'ôn', T1, digit(4, '#2fae5a')], ['h', 'ôn', '', '😘'], ['ch', 'ôn', H, '🦨'], ['l', 'ơn', Z, '🐷'], ['s', 'ơn', '', ART.son],
    ['b', 'ut', T1, '🖊️'], ['h', 'ut', T1, '🥤'], ['l', 'ut', Z, ART.lut], ['m', 'ưt', T1, ART.mut], ['n', 'ưt', T1, ART.nut], ['v', 'ưt', T1, '🚮'],
    ['đ', 'en', H, '💡'], ['k', 'en', H, '🎺'], ['l', 'en', '', '🧶'], ['n', 'ên', T1, '🕯️'], ['s', 'ên', '', '🐌'], ['t', 'ên', '', '🏹'],
  ];
  const FAM = [['an', 'ăn', 'ân'], ['am', 'ăm', 'âm'], ['at', 'ăt', 'ât'], ['on', 'ôn', 'ơn'], ['ut', 'ưt'], ['en', 'ên']], TRI = FAM.slice(0, 4);
  const EASY = [['an', 'ân'], ['am', 'âm'], ['at', 'ât'], ['on', 'ơn'], ['ut', 'ưt'], ['en', 'ên']];      // mức 1: hai vần nghe khác nhau rõ
  const tone = (r, t) => (r[0] + t).normalize('NFC') + r.slice(1), fam = r => FAM.find(f => f.includes(r));
  const ALL = RAW.map(([on, r, t, art]) => ({ on, r, t, art, w: on + tone(r, t) })), of = r => ALL.filter(p => p.r === r);
  const word = (p, r = p.r) => `<b class="VG-w">${p.on}<em>${tone(r, p.t)}</em></b>`;
  const asc = s => s.normalize('NFD').replace(/đ/g, 'dd').replace(/[\u0300-\u036f]/g, m => m.charCodeAt(0).toString(16));

  // ---------- lời đọc
  const snd = r => /t$/.test(r) ? tone(r, T1) : r;                    // vần có âm cuối t đọc kèm dấu sắc: át, ắt, ất
  const FEAT = {
    a: 'Chữ a không có mũ.', 'ă': 'Chữ á có mũ cong như trăng khuyết.', 'â': 'Chữ ớ có mũ nhọn.', e: 'Chữ e không có mũ.', 'ê': 'Chữ ê có mũ nhọn.',
    u: 'Chữ u không có râu.', 'ư': 'Chữ ư có râu.', o: 'Chữ o không có mũ, không có râu.', 'ô': 'Chữ ô có mũ nhọn.', 'ơ': 'Chữ ơ có râu.',
  };
  const P = {
    sort: 'Con đưa mỗi xe về ga ra đúng vần nhé.', carry: 'Xe này chở', which: 'Xe này về ga ra nào?',
    toa: 'Con kéo toa vần để thành từ', you: 'Con chọn vần', need: 'Từ này có vần', hear: 'Con nghe lại từ này.',
    bad: 'Có một biển viết sai. Con tìm biển đó nhé.', good: 'Biển này viết đúng rồi.', fixed: 'Mình sửa lại biển nhé.',
    fix: 'Biển này viết sai. Con sửa để thành từ', now: 'Biển đang viết vần',
    here: 'Đây là ga ra của vần', lost: 'Một xe đỗ nhầm. Con tìm xe đó nhé.', right: 'Xe này đỗ đúng rồi.', out: 'Đúng là xe này đỗ nhầm.', pick: 'Con chọn xe có vần này nhé.',
    end: 'Xe nào cũng về đúng ga ra rồi! Tai con thính quá!',
  };

  // ---------- giao diện
  const HAT = { 'â': 1, 'ê': 1, 'ô': 1 }, HORN = { 'ơ': 1, 'ư': 1 }, BASE = { 'ă': 'a', 'â': 'a', 'ê': 'e', 'ô': 'o', 'ơ': 'o', 'ư': 'u' }, base = v => BASE[v] || v;
  // chữ to vẽ bằng nét (không phụ thuộc phông), phần mũ và râu tô đỏ; chỗ không có mũ, râu thì vẽ vòng chấm
  const LET = {
    a: 'M80 98A28 30 0 1 1 24 98A28 30 0 1 1 80 98M80 68V128', o: 'M86 98A31 30 0 1 1 24 98A31 30 0 1 1 86 98', e: 'M26 98H84Q82 68 55 68Q25 69 25 98Q26 128 56 128Q72 128 81 117', u: 'M28 68V104Q29 128 54 128Q80 127 80 102M80 68V128',
    n: 'M112 68V128M112 96Q113 68 136 68Q159 69 159 96V128', m: 'M112 68V128M112 92Q113 68 131 68Q150 69 150 92V128M150 92Q151 68 169 68Q188 69 188 92V128', t: 'M128 44V108Q129 129 150 126M110 68H150',
  };
  const glyph = (r, ghost) => {
    const v = r[0], d = HAT[v] ? 'M32 48L54 26L76 48' : v === 'ă' ? 'M32 26Q54 62 76 26' : v === 'ơ' ? 'M78 77Q102 72 95 48' : v === 'ư' ? 'M82 74Q106 68 98 44' : '', w = r.length < 2 ? 116 : /m$/.test(r) ? 206 : 180;
    const none = base(v) === 'u' ? '<circle cx="96" cy="42" r="14"/>' : '<ellipse cx="54" cy="36" rx="26" ry="14"/>';
    return `<svg viewBox="0 0 ${w} 142"><path d="${LET[base(v)]}${r.length > 1 ? LET[r[1]] : ''}" fill="none" stroke="${ghost ? '#b9b2c9' : K}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/>${d ? `<path class="VG-mk" d="${d}" fill="none" stroke="#e5243b" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>` : `<g class="VG-mk" fill="none" stroke="#e5243b" stroke-width="4" stroke-dasharray="7 7">${none}</g>`}</svg>`;
  };
  const truck = (p, text, col = '#ff8a4c') => `<div class="VG-truck"><svg viewBox="0 0 300 200"><path d="M206 56h42q12 0 18 14l20 40v46h-80z" fill="${col}" ${S}/><path d="M220 70h26l16 34h-42z" fill="#cdeeff" ${S}/><rect x="6" y="6" width="202" height="150" rx="14" fill="#fffaf0" stroke="${K}" stroke-width="5"/><path d="M6 142h202v10q0 6-6 6H12q-6 0-6-6z" fill="${col}"/><circle cx="282" cy="132" r="7" fill="#ffd23f" ${S}/>${[52, 156, 248].map(x => `<circle cx="${x}" cy="166" r="25" fill="#4a4560" ${S}/><circle cx="${x}" cy="166" r="10" fill="#dfe6f2"/>`).join('')}</svg><div class="VG-load"><span class="K3-p">${pic(p.art)}</span>${text ? word(p) : ''}</div></div>`;
  const garage = r => `<span class="VG-gar"><svg viewBox="0 0 220 170"><path d="M8 52L110 6l102 46v114H8z" fill="#ffb84d" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><rect x="24" y="112" width="172" height="54" fill="#6b6480" ${S}/><path class="VG-door" d="M24 112h172v54H24z" fill="#dfe6f2" ${S}/><path d="M30 124h160" stroke="#a9a3bb" stroke-width="4"/></svg><b>${r}</b></span>`;
  const sign = (p, r) => `<span class="K3-p">${pic(p.art)}</span>${word(p, r)}`;
  const COLS = ['#ff8a4c', '#5cb8ff', '#7ed957', '#d58bff'];
  const CSS = `
.q_vangan3 em{font-style:normal;color:#d92f6b}
.VG-w{font-weight:900;line-height:1.1}
.VG-truck{position:relative;width:330px;height:220px}.VG-truck>svg{width:100%;height:100%;overflow:visible}
.VG-load{position:absolute;left:2%;top:4%;width:67%;height:68%;display:flex;flex-direction:column;align-items:center;justify-content:center}
.VG-load .K3-p{width:120px;height:120px}.VG-load .VG-w{font-size:48px;line-height:1}
.VG-load .K3-p:not(:last-child){width:86px;height:86px}
.q_vangan3 .Q-item{background:none;border:0;box-shadow:none;height:auto;padding:0}
.q_vangan3 .Q-item.bad{background:none}.q_vangan3 .Q-item.Q-lit,.VG-truck.Q-lit{background:none!important;filter:drop-shadow(0 0 14px #ffd23f) drop-shadow(0 0 6px #ffb800)}
.VG-big .VG-truck{width:460px;height:307px}.VG-big .VG-load .K3-p{width:184px;height:184px}.VG-big .VG-load .K3-p:not(:last-child){width:130px;height:130px}.VG-big .VG-w{font-size:66px}
.q_vangan3 .K3-card.gar{width:240px;min-width:0;height:206px;padding:4px}
.VG-gar{position:relative;display:block;width:216px;height:168px}.VG-gar svg{width:100%;height:100%}
.VG-gar b{position:absolute;left:0;right:0;top:32px;text-align:center;font-size:74px;line-height:78px;color:#d92f6b;-webkit-text-stroke:10px #fffaf0;paint-order:stroke fill}
.VG-door{transform:scaleY(.25);transform-origin:0 112px;transition:transform .4s}.VG-shut .VG-door{transform:none}
.VG-cmp{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);display:flex;gap:26px;padding:20px 26px;border-radius:40px;background:#fff;border:6px solid ${K};box-shadow:0 10px 0 ${K};z-index:40}
.VG-cmp div{width:270px;height:236px;border-radius:28px;background:#f1edf8;display:flex;flex-direction:column;align-items:center;justify-content:center;transition:background .3s,transform .3s}
.VG-cmp div svg{width:246px;height:162px}.VG-cmp div i{font-style:normal;font-size:38px;line-height:48px}
.VG-cmp div.on{background:#fff1a8;transform:scale(1.05)}
.VG-cmp div.on .VG-mk{animation:VG-mk .5s infinite alternate;transform-box:fill-box;transform-origin:center}
@keyframes VG-mk{to{transform:scale(1.3)}}
.VG-rail{position:relative;display:flex;align-items:flex-end;gap:14px;padding:0 16px 30px;transition:transform 1.3s ease-in}
.VG-rail:after{content:"";position:absolute;left:0;right:0;bottom:6px;height:10px;background:${K};border-radius:6px}
.VG-rail.go{transform:translateX(1100px)}
.VG-car{position:relative;box-sizing:border-box;width:184px;height:138px;border:6px solid ${K};border-radius:22px;background:#ffd3e2;font:900 78px/1 "Nunito",Arial;color:#d92f6b;display:flex;align-items:center;justify-content:center;padding:0 0 14px}
.VG-car:before,.VG-car:after{content:"";position:absolute;bottom:-22px;width:28px;height:28px;border-radius:50%;background:#dfe6f2;border:7px solid #4a4560;box-sizing:content-box}
.VG-car:before{left:18px}.VG-car:after{right:18px}
.VG-car.on{background:#cfe9ff;color:${K}}
.VG-car.no{background:rgba(255,255,255,.7);border-style:dashed;border-color:#8d80ab}.VG-car.no:before,.VG-car.no:after{opacity:.35}.VG-car.over{background:#ffe680}
.VG-pick{display:flex;gap:26px;justify-content:center;padding:6px 0 34px}.VG-pick .VG-car.sel{opacity:.3!important}
.VG-eng{width:170px;height:170px;margin-bottom:-24px;transform:scaleX(-1)}
.VG-pic{width:170px;height:170px;box-sizing:border-box;padding:10px;border-radius:30px;background:#fffaf0;border:6px solid ${K}}.VG-pic svg{width:100%;height:100%}
.VG-signs{display:flex;gap:20px;margin-bottom:70px}
.VG-sign{position:relative;box-sizing:border-box;width:250px;height:300px;border-radius:30px;border:7px solid ${K};background:#fff6d8;box-shadow:0 9px 0 ${K};font-family:inherit;color:${K};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:0}
.VG-sign .K3-p{width:150px;height:150px}.VG-sign .VG-w{font-size:76px;line-height:1.2}
.VG-sign.huge{flex-direction:row;width:640px;height:230px;gap:34px}.VG-sign.huge .K3-p{width:176px;height:176px}.VG-sign.huge .VG-w{font-size:124px}
.VG-marks{display:flex;gap:26px}.VG-mt{width:160px;height:150px;border-radius:30px;border:6px solid ${K};background:#fffaf0;box-shadow:0 8px 0 ${K};padding:6px}.VG-mt svg{width:130px;height:126px}.VG-mt.sel{background:#fff1a8}
.VG-lot{position:relative;display:grid;grid-template-columns:repeat(2,262px);gap:14px 20px;padding:104px 26px 20px;background:#8b84a0;border:7px solid ${K};border-radius:34px}
.VG-lot>b{position:absolute;left:50%;top:-6px;transform:translateX(-50%);min-width:220px;text-align:center;background:#fffaf0;border:6px solid ${K};border-radius:0 0 28px 28px;font-size:72px;line-height:88px;color:#d92f6b}
.VG-lot button{width:262px;height:190px;background:#a49eb8;border:4px dashed #fff;border-radius:22px;padding:0;display:flex;align-items:center;justify-content:center;font-family:inherit;color:${K}}
.VG-lot .VG-truck{width:246px;height:164px}.VG-lot .VG-load .K3-p{width:98px;height:98px}.VG-lot .VG-load .K3-p:not(:last-child){width:64px;height:64px}.VG-lot .VG-w{font-size:40px}
.VG-lot .VG-truck{transition:transform .9s ease-in}.VG-lot .away{position:relative;z-index:5}.VG-lot .away .VG-truck{transform:translateX(900px)}
.q_vangan3 .K3-card.pic{width:236px;height:226px}.q_vangan3 .K3-card.pic .VG-truck{width:216px;height:144px}.q_vangan3 .K3-card.pic .VG-load .K3-p{width:86px;height:86px}
`;
  const ENG = `<svg viewBox="0 0 170 170"><path d="M24 40h66v90H24z" fill="#ff5c6c" ${S}/><rect x="36" y="54" width="42" height="32" rx="5" fill="#cdeeff" ${S}/><path d="M14 28h86v14H14z" fill="#ffd23f" ${S}/><path d="M90 74h58q12 12 12 28t-8 28H90z" fill="#ff8a4c" ${S}/><path d="M118 74V46h-6l-4-14h34l-4 14h-6v28z" fill="#4a4560" ${S}/><circle cx="50" cy="138" r="19" fill="#4a4560" ${S}/><circle cx="102" cy="138" r="19" fill="#4a4560" ${S}/><circle cx="142" cy="142" r="15" fill="#4a4560" ${S}/><g fill="#dfe6f2"><circle cx="50" cy="138" r="7"/><circle cx="102" cy="138" r="7"/><circle cx="142" cy="142" r="5"/></g></svg>`;
  const house = (x, y, w, h, f, roof) => `<path d="M${x} ${y}h${w}v${h}h-${w}z" fill="${f}"/><path d="M${x - 10} ${y}h${w + 20}l-16-26h-${w - 12}z" fill="${roof}"/><path d="M${x + 16} ${y + 26}h28v28h-28zM${x + w - 44} ${y + 26}h28v28h-28z" fill="#fff" opacity=".8"/>`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#c9ecff"/><g fill="#fff"><ellipse cx="180" cy="150" rx="70" ry="24"/><ellipse cx="220" cy="134" rx="40" ry="26"/><ellipse cx="1000" cy="90" rx="80" ry="24"/><ellipse cx="960" cy="74" rx="40" ry="24"/></g><g stroke="${K}" stroke-width="4" stroke-linejoin="round">${house(20, 380, 150, 170, '#ffd9b0', '#ff7a6b')}${house(196, 420, 120, 130, '#d9f2c4', '#5cb85c')}${house(960, 420, 120, 130, '#e3d6ff', '#9a63e0')}${house(1106, 370, 150, 180, '#ffe9a8', '#ff9a3d')}</g><path d="M0 550h1280v60H0z" fill="#9bd67a"/><path d="M0 604h1280v196H0z" fill="#8b84a0"/><path d="M0 604h1280" stroke="${K}" stroke-width="5"/><path d="M0 704h1280" stroke="#fff" stroke-width="10" stroke-dasharray="70 46"/></svg>`;

  function rounds(c, lv) {
    const used = new Set(), some = (a, n = 1) => G.shuffle([...a]).slice(0, n), one = a => some(a)[0];
    const take = (list, n = 1) => { const s = G.shuffle([...list]), a = [...s.filter(p => !used.has(p.w)), ...s.filter(p => used.has(p.w))].slice(0, n); a.forEach(p => used.add(p.w)); return a; };
    // so hai vần: chữ to, phần mũ và râu tô đỏ
    const compare = async (mine, p, head = P.you) => {
      const box = G.el('div', 'VG-cmp', (mine ? `<div>${glyph(mine)}<i>❌</i></div>` : '') + `<div>${glyph(p.r)}<i>✅</i></div>`), [a, b] = mine ? box.children : [null, box.children[0]];
      (c.main.querySelector('.K3-scene') || c.main).append(box);
      if (a) { a.classList.add('on'); await c.say([head, snd(mine), FEAT[mine[0]]]); a.classList.remove('on'); }
      b.classList.add('on'); await c.say([P.need, snd(p.r), FEAT[p.r[0]]]); box.remove();
    };
    // xe chạy vào ga ra rồi cửa đóng lại
    const park = async (el, gar, w) => {
      const a = el.getBoundingClientRect(), b = gar.getBoundingClientRect(); el.style.visibility = 'visible'; el.style.zIndex = 60; el.style.position = 'relative';
      const go = el.animate([{ transform: 'none' }, { transform: `translate(${b.left + b.width / 2 - a.left - a.width / 2}px,${b.top + b.height * .62 - a.top - a.height / 2}px) scale(.3)` }], { duration: 750, easing: 'ease-in', fill: 'forwards' });
      await Promise.all([c.say(w), c.nap(780)]); el.style.visibility = 'hidden'; go.cancel(); gar.classList.add('VG-shut'); G.sfx('pop'); await c.nap(450); gar.classList.remove('VG-shut');
    };

    // 1. nghe từ, chọn ga ra
    const chonQ = (p, opts) => () => {
      const box = G.el('div', 'VG-big', truck(p, false, one(COLS))), t = box.firstChild;
      return c.choice({
        key: 'chon-' + asc(p.w), label: `Nghe từ “${p.w}”, chọn vần`, scene: box, options: opts.map(r => ({ r, ok: r === p.r, cls: 'gar', html: garage(r) })),
        ask: async () => { await c.say(P.carry); await c.lit(t, p.w); await c.say(P.which); },
        explain: async o => { await compare(o.r, p); await c.say(P.hear); await c.lit(t, p.w); },
        brief: async () => { await compare(null, p); },
        after: async card => { box.innerHTML = truck(p, true); await c.nap(700); await c.say([p.w, P.need, snd(p.r)]); await park(box.firstChild, card, p.w); },
      });
    };
    // 2. đưa cả đoàn xe về ga ra
    const xeQ = (rs, n) => () => {
      const items = rs.flatMap((r, i) => take(of(r), n[i])).map((p, i) => ({ p, bin: p.r, html: truck(p, lv === 1, COLS[i % 4]) }));
      return c.sort({
        key: 'xe-' + rs.map(asc).join('-'), label: `Đưa xe về ga ra vần ${rs.join(', ')}`, bins: rs.map(id => ({ id, html: garage(id) })), items,
        ask: () => c.say(P.sort), show: async (it, api) => { await c.say(P.carry); await c.lit(api.el, it.p.w); },
        explain: async (it, bin, api) => { await compare(bin.id, it.p); await c.say(P.hear); await c.lit(api.el, it.p.w); },
        brief: it => compare(null, it.p),
        placed: (it, api) => { api.el.innerHTML = truck(it.p, true, '#ff8a4c'); return park(api.el, api.bins.find(b => b._o.id === it.bin), it.p.w); },
      });
    };
    // 3. kéo toa vần nối vào đầu tàu
    const toaQ = (p, opts) => () => {
      let st = null, slot, rail, pc, cars = [];
      const draw = () => { slot.className = 'VG-car' + (st ? '' : ' no'); slot.textContent = st ? tone(st, p.t) : ''; cars.forEach(x => x.el.classList.toggle('sel', x.r === st)); }, put = r => { st = r; draw(); };
      return c.make({
        key: 'toa-' + asc(p.w), label: `Nối toa vần thành từ “${p.w}”`,
        build(host, api) {
          pc = G.el('div', 'VG-pic', pic(p.art)); rail = G.el('div', 'VG-rail', `<div class="VG-eng">${ENG}</div><div class="VG-car on">${p.on}</div>`); slot = G.el('div', 'VG-car no'); rail.append(slot);
          const row = G.el('div', 'VG-pick'); cars = G.shuffle([...opts]).map(r => ({ r, el: G.el('button', 'VG-car', tone(r, p.t)) }));
          cars.forEach(x => { row.append(x.el); api.drag(x.el, { targets: () => [slot], drop: t => t && put(x.r), tap: () => put(x.r) }); });
          host.append(pc, rail, row); draw();
        },
        ready: () => !!st, check: () => st === p.r || st, reset: () => put(null), wrong: () => put(one(opts.filter(r => r !== p.r))),
        solve: async fast => { put(p.r); if (!fast) await c.lit(slot, snd(p.r)); },
        ask: async () => { await c.say(P.toa); await c.lit(pc, p.w); },
        explain: async r => { await compare(r, p); await c.say(P.hear); await c.lit(pc, p.w); }, brief: () => compare(null, p),
        after: async () => { await c.lit([rail.children[1], slot], p.w); rail.classList.add('go'); G.sfx('pop'); await c.nap(1200); },
      });
    };
    // 4. ba biển, một biển viết sai vần
    const saiQ = () => {
      const fs = some(FAM, 3), ps = fs.map(f => take(ALL.filter(p => f.includes(p.r)))[0]), k = G.shuffle([0, 1, 2])[0], bad = one(fam(ps[k].r).filter(r => r !== ps[k].r));
      const box = G.el('div', 'VG-signs'), T = ps.map((p, i) => { const el = G.el('button', 'VG-sign', sign(p, i === k ? bad : p.r)); box.append(el); return { el, p, ok: i === k }; });
      return c.tap({
        key: `sai-${asc(ps[k].w)}-${asc(bad)}`, label: `Tìm biển viết sai: “${ps[k].on + tone(bad, ps[k].t)}” phải là “${ps[k].w}”`, scene: box, targets: T, reshuffle: () => G.shuffle(T).forEach(t => box.append(t.el)),
        ask: async () => { await c.say(P.bad); for (const e of [...box.children]) await c.lit(e, T.find(t => t.el === e).p.w); },
        explain: async t => { await c.lit(t.el, P.good); await compare(null, t.p); }, brief: async t => { await c.lit(t.el, P.good); },
        found: async t => { await c.say(P.fixed); await compare(bad, t.p, P.now); t.el.innerHTML = sign(t.p); await c.lit(t.el, t.p.w); },
      });
    };
    // 5. sửa biển: đổi mũ, râu của chữ
    const suaQ = p => () => {
      const f = fam(p.r), start = one(f.filter(r => r !== p.r)); let st = start, bo, marks = [];
      const put = r => { st = r; bo.innerHTML = sign(p, st); marks.forEach(x => x.el.classList.toggle('sel', x.r === st)); };
      return c.make({
        key: `sua-${asc(p.w)}-${asc(start)}`, label: `Sửa biển “${p.on + tone(start, p.t)}” thành “${p.w}”`,
        build(host, api) {
          bo = G.el('div', 'VG-sign huge'); const row = G.el('div', 'VG-marks');
          marks = f.map(r => ({ r, el: G.el('button', 'VG-mt', glyph(r[0], true)) }));
          marks.forEach(x => { row.append(x.el); api.drag(x.el, { targets: () => [bo], drop: t => t && put(x.r), tap: () => put(x.r) }); });
          host.style.gap = '44px'; host.append(bo, row); put(start);
        },
        check: () => st === p.r || st, reset: () => put(start), wrong: () => put(one(f.filter(r => r !== p.r))), solve: async fast => { put(p.r); if (!fast) await c.lit(bo, p.w); },
        ask: async () => { await c.say(P.fix); await c.lit(bo, p.w); },
        explain: async r => { await compare(r, p, P.now); await c.say(P.hear); await c.lit(bo, p.w); }, brief: () => compare(null, p), after: () => c.lit(bo, p.w),
      });
    };
    // 6. bốn xe trong một ga ra, một xe đỗ nhầm (chỉ có hình, phải nhớ âm)
    const lacQ = f => () => {
      const r = one(f.filter(x => of(x).length > 2)), odd = take(ALL.filter(p => f.includes(p.r) && p.r !== r))[0], ps = G.shuffle([odd, ...take(of(r), 3)]);
      const box = G.el('div', 'VG-lot', `<b>${r}</b>`), T = ps.map((p, i) => { const el = G.el('button', '', truck(p, false, COLS[i])); box.append(el); return { el, p, col: COLS[i], ok: p === odd }; });
      const names = async ok => { for (const e of [...box.querySelectorAll('button')]) if (!ok || !e.classList.contains('away')) await c.lit(e.firstChild, T.find(t => t.el === e).p.w); };
      return c.tap({
        key: `lac-${asc(r)}-${asc(odd.w)}`, label: `Ga ra vần “${r}”: tìm xe đỗ nhầm “${odd.w}”`, scene: box, targets: T, reshuffle: () => G.shuffle(T).forEach(t => box.append(t.el)),
        ask: async () => { await c.say([P.here, snd(r)]); await names(); await c.say(P.lost); },
        explain: async t => { await c.lit(t.el.firstChild, t.p.w); await compare(null, t.p); await c.say(P.right); }, brief: async t => { await c.lit(t.el.firstChild, t.p.w); await c.say([P.need, snd(r)]); await c.say(P.right); },
        found: async t => { t.el.innerHTML = truck(t.p, true, t.col); await c.say([P.out, t.p.w]); await compare(null, t.p); t.el.classList.add('away'); await c.nap(900); },
        after: async () => { T.filter(t => !t.ok).forEach(t => { t.el.innerHTML = truck(t.p, true, t.col); }); await names(true); },
      });
    };
    // 7. hỏi ngược: cho vần, chọn hình
    const nguocQ = f => () => {
      const ps = f.map(r => take(of(r))[0]), p = one(ps), box = G.el('div', '', garage(p.r)); box.style.cssText = 'transform:scale(1.7)';
      const cards = () => [...c.main.querySelectorAll('.K3-cards .K3-card')];
      return c.choice({
        key: `nguoc-${asc(p.w)}`, label: `Vần “${p.r}”: chọn hình “${p.w}”`, scene: box, options: ps.map(q => ({ q, ok: q === p, cls: 'pic', html: truck(q, false, COLS[ps.indexOf(q)]) })),
        ask: async () => { await c.say([P.here, snd(p.r)]); for (const e of cards()) await c.lit(e, e._o.q.w); await c.say(P.pick); },
        explain: async (o, el) => { await c.lit(el, o.q.w); const b = G.el('div', 'VG-cmp', `<div class="on">${glyph(o.q.r)}<i>❌</i></div><div>${glyph(p.r)}<i>✅</i></div>`); c.main.querySelector('.K3-scene').append(b); await c.say([P.need, snd(o.q.r), FEAT[o.q.r[0]]]); b.children[0].classList.remove('on'); b.children[1].classList.add('on'); await c.say([P.here, snd(p.r), FEAT[p.r[0]]]); b.remove(); },
        brief: async (o, el) => { await c.lit(el, o.q.w); await c.say([P.need, snd(o.q.r)]); },
        after: async el => { el.innerHTML = `<span class="K3-p" style="width:124px;height:124px">${pic(p.art)}</span><span style="font-size:52px">${word(p)}</span>`; await c.lit(el, p.w); await c.say([P.need, snd(p.r)]); },
      });
    };

    const sub = (rs, list) => take(list.filter(p => rs.includes(p.r)))[0], LINK = ALL.filter(p => p.on);
    if (lv === 1) {
      const [a, b, d, e, f] = some(EASY, 5), flat = LINK.filter(p => !p.t);      // toa ở mức 1 chỉ dùng từ không dấu thanh nếu có
      const toa1 = rs => toaQ(sub(rs, flat.some(p => rs.includes(p.r)) ? flat : LINK), rs);
      return [chonQ(sub(a, ALL), a), toa1(b), xeQ(d, [2, 2]), chonQ(sub(e, ALL), e), toa1(f)];
    }
    if (lv === 2) {
      const [a, b, d, e] = some(TRI, 4), pr = G.shuffle(FAM.slice(4));
      return [chonQ(sub(a, ALL), a), xeQ(b, G.shuffle([2, 2, 1])), toaQ(sub(d, LINK), d), saiQ, toaQ(sub(e, LINK), e), xeQ(pr[0], [2, 2])];
    }
    const [a, b, d, e] = some(TRI, 4), pr = G.shuffle(FAM.slice(4));
    return [nguocQ(a), suaQ(sub(b, ALL)), lacQ(d), saiQ, suaQ(sub(e, ALL)), lacQ(pr[0])];
  }

  G.Q.add({
    id: 'vangan', fresh: true, area: 'tv', skill: 'tv.vangan', trains: ['tv.van', 'tv.chu', 'ph.gan'],
    title: 'Ga Ra Vần', icon: '🚚', who: '👷',
    story: h => `${h} ơi, các xe chở hàng quên đường về ga ra rồi!`,
    goals: ['Con nghe từ, rồi tìm vần cho xe nhé.', 'Các vần rất giống nhau. Con nhìn mũ và râu của chữ nhé.', 'Thử thách khó đây! Con tìm xe đỗ nhầm và sửa biển nhé.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => [...Object.values(P), ...Object.values(FEAT), ...FAM.flat().map(snd), ...ALL.map(p => p.w)],
  });
})();


// ===== Nhiệm vụ "Có Sống Không Nhỉ?" (vatsong) — máy quét sự sống: vật sống lớn lên, cần nước, thức ăn; vật không sống thì không =====
(function () {
  const { card, pic, EN } = G.K3, K = '#2b2140', any = (a, n) => G.shuffle([...a]).slice(0, n), one = a => any(a, 1)[0];
  const S = `stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
  G.learn.SKILLS['kh.vatsong'] = 'Vật sống và vật không sống';

  // ---------- hình, khung 100x100, chân vật ở y = 94
  const em = (e, s = 84) => `<text x="50" y="${94 - s * .1}" text-anchor="middle" font-size="${s}">${e}</text>`;
  const leaf = (x, y, l, a, f = '#6fd04e') => `<path transform="translate(${x} ${y}) rotate(${a})" d="M0 0Q${l * .4} ${-l * .45} ${l} 0Q${l * .4} ${l * .45} 0 0z" fill="${f}" ${S}/>`;
  const stem = (y, w) => `<path d="M50 94V${y}" stroke="${K}" stroke-width="${w + 7}" stroke-linecap="round"/><path d="M50 94V${y}" stroke="#4fae3a" stroke-width="${w}" stroke-linecap="round"/>`;
  const SOIL = `<path d="M26 97Q50 82 74 97z" fill="#9a6238" ${S}/>`;
  const SPROUT = stem(66, 6) + leaf(50, 68, 26, -30) + leaf(50, 68, 26, -150) + SOIL;
  const TREE = `<path d="M42 94L45 52H55L58 94z" fill="#a9643a" ${S}/><path d="M22 58a17 17 0 0 1-2-32A19 19 0 0 1 48 10 19 19 0 0 1 78 24a17 17 0 0 1 0 34z" fill="#5cc13f" ${S}/><circle cx="34" cy="40" r="5" fill="#ff5c6c" stroke="${K}" stroke-width="2.5"/><circle cx="54" cy="27" r="5" fill="#ff5c6c" stroke="${K}" stroke-width="2.5"/><circle cx="68" cy="45" r="5" fill="#ff5c6c" stroke="${K}" stroke-width="2.5"/>`;
  const FLOWER = stem(48, 6) + leaf(50, 82, 30, -24) + leaf(50, 76, 30, -156) + Array.from({ length: 9 }, (_, i) => `<ellipse cx="50" cy="13" rx="8" ry="12" fill="#ffc929" stroke="${K}" stroke-width="3" transform="rotate(${i * 40} 50 32)"/>`).join('') + `<circle cx="50" cy="32" r="13" fill="#8a5230" ${S}/>` + SOIL;
  const ROBOT = `<path d="M50 18V6" ${S}/><circle cx="50" cy="6" r="5" fill="#ff5c6c" ${S}/><path d="M24 62L10 50M76 62L90 50" ${S} stroke-width="7"/><rect x="28" y="16" width="44" height="32" rx="8" fill="#a9d6ff" ${S}/><circle cx="41" cy="30" r="5" fill="${K}"/><circle cx="59" cy="30" r="5" fill="${K}"/><path d="M42 40H58" ${S}/><rect x="24" y="50" width="52" height="32" rx="8" fill="#3f8fff" ${S}/><circle cx="40" cy="66" r="5" fill="#ffd23f"/><circle cx="60" cy="66" r="5" fill="#ff5c6c"/><circle cx="36" cy="87" r="8" fill="#4a4560" ${S}/><circle cx="64" cy="87" r="8" fill="#4a4560" ${S}/>`;
  const STONE = `<path d="M8 92Q4 62 28 50Q46 32 66 46Q94 56 93 92z" fill="#a3a3b0" ${S}/><path d="M30 62Q42 50 54 54M66 74L78 70" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/><path d="M26 78l10 4" ${S}/>`;

  // ---------- các vật. v: 1 sống, 0 không; w: khoá lời giải thích; y: hình lúc bé
  const O = {
    meo: { n: 'Con mèo.', v: 1, w: 'an', a: em('🐱') }, cho: { n: 'Con chó.', v: 1, w: 'an', a: em('🐶') }, ga: { n: 'Con gà.', v: 1, w: 'an', a: em('🐔'), y: em('🐥') }, be: { n: 'Em bé.', v: 1, w: 'an', a: em('👶') },
    cay: { n: 'Cái cây.', v: 1, w: 'pl', a: TREE, y: SPROUT }, hoa: { n: 'Cây hoa.', v: 1, w: 'pl', a: FLOWER, y: SPROUT },
    oto: { n: 'Ô tô.', w: 'oto', a: em('🚗') }, robot: { n: 'Robot.', w: 'robot', a: ROBOT }, da: { n: 'Hòn đá.', w: 'toy', a: STONE }, bong: { n: 'Quả bóng.', w: 'toy', a: em('⚽') }, gau: { n: 'Gấu bông.', w: 'toy', a: em('🧸') },
    may: { n: 'Đám mây.', w: 'may', a: `<path d="M20 78a18 18 0 0 1 2-36A22 22 0 0 1 62 32 20 20 0 0 1 82 78z" fill="#fff" ${S}/>` }, lua: { n: 'Ngọn lửa.', w: 'lua', a: em('🔥') },
  };
  const WHY = {
    an: 'Biết ăn, biết uống và lớn lên.', pl: 'Cây đứng yên, nhưng vẫn lớn lên.', oto: 'Ô tô chạy nhờ máy, không lớn lên.', robot: 'Robot nói nhờ máy, không lớn lên.',
    toy: 'Không ăn, không uống, không lớn lên.', may: 'Gió đẩy mây bay. Mây không ăn uống.', lua: 'Lửa chuyển động, nhưng không ăn uống.',
  };
  const PET = ['meo', 'cho', 'ga'], PLANT = ['cay', 'hoa'], MOVE = ['oto', 'robot'], STILL = ['da', 'bong', 'gau'], why = k => WHY[O[k].w];
  const isV = k => O[k].v ? 1 : 0;
  // vật k ở cỡ s (0..1), đứng trên mặt đất
  const fig = (k, s = 1) => `<g transform="translate(50 94) scale(${s}) translate(-50 -94)">${s < .75 && O[k].y ? `<g transform="translate(50 94) scale(${1.15}) translate(-50 -94)">${O[k].y}</g>` : O[k].a}</g>`;

  const YES = `<circle cx="50" cy="50" r="46" fill="#c9f7b0" stroke="#3a9a2a" stroke-width="6"/><g transform="translate(9 0) scale(.82)">${SPROUT}</g><path d="M50 40C38 30 32 24 38 15 43 9 49 13 50 19 51 13 57 9 62 15 68 24 62 30 50 40z" fill="#ff5c6c" stroke="${K}" stroke-width="3"/>`;
  const NO = `<circle cx="50" cy="50" r="46" fill="#dcdce6" stroke="#77778a" stroke-width="6"/><g transform="translate(9 0) scale(.82)" opacity=".55">${SPROUT}</g><path d="M20 20L80 80" stroke="#e2403a" stroke-width="10" stroke-linecap="round"/>`;
  const TAG = [NO, YES];

  // ---------- lời nói của các bạn (mức 3): b = nói là sống hay không, i = hình lý do, no = phản bác
  const GROW = '<g transform="translate(-10 32) scale(.5)">' + SPROUT + '</g><path d="M36 60H54M47 51L56 60 47 69" fill="none" ' + S + '/><g transform="translate(50 12) scale(.5)">' + FLOWER + '</g>';
  const NOGROW = `<g transform="translate(0 24) scale(.42)">${STONE}</g><path d="M44 48H56M44 58H56" ${S}/><g transform="translate(58 24) scale(.42)">${STONE}</g>`;
  const SAY = {
    ko: { t: 'Không sống, vì nó không lớn lên.', b: 0, i: NOGROW }, lon: { t: 'Sống, vì nó lớn lên và cần nước.', b: 1, i: GROW },
    chay: { t: 'Sống, vì nó chạy được.', b: 1, i: em('💨', 74), no: 'Chạy được chưa chắc là vật sống.' }, noi: { t: 'Sống, vì nó biết nói.', b: 1, i: em('💬', 74), no: 'Nói được chưa chắc là vật sống.' },
    cung: { t: 'Không sống, vì nó cứng.', b: 0, i: em('🔨', 70), no: 'Con rùa có mai cứng mà vẫn sống.' }, yen: { t: 'Không sống, vì nó đứng yên.', b: 0, i: em('🛑', 70), no: 'Cây đứng yên mà vẫn sống.' },
    dep: { t: 'Sống, vì nó có màu đẹp.', b: 1, i: em('🎨', 72), no: 'Quả bóng màu đẹp mà không sống.' }, mat: { t: 'Sống, vì nó có mắt.', b: 1, i: em('👀', 74), no: 'Búp bê có mắt mà không sống.' },
  };
  const TALK = { oto: ['ko', 'chay', 'cung'], robot: ['ko', 'noi', 'cung'], gau: ['ko', 'mat', 'yen'], cay: ['lon', 'yen', 'dep'], hoa: ['lon', 'yen', 'dep'], meo: ['lon', 'chay', 'mat'], cho: ['lon', 'chay', 'mat'] };
  // manh mối: d = di chuyển, l = lớn lên
  const CLUE = { d1: ['Nó tự đi lại được.', '💨'], d0: ['Nó đứng yên một chỗ.', '🛑'], l1: ['Nó lớn dần lên.', GROW], l0: ['Nó không bao giờ lớn lên.', NOGROW] };

  const P = {
    push: 'Con chạm nút tia sáng để quét nhé.', film: 'Mình xem nhiều tháng sau nhé.', yes: 'Nó lớn lên. Nó là vật sống.', no: 'Nó vẫn như cũ. Nó không sống.',
    pick: 'Con tìm vật sống nhé.', sort: 'Vật này sống hay không sống?', guess: 'Nhiều tháng sau, nó sẽ thế nào?', big: 'Vật sống thì lớn lên.', same: 'Vật không sống thì không lớn lên.', small: 'Hình này bị nhỏ lại rồi.',
    find: 'Con tìm hết các vật sống nhé.', care: 'Con cho mỗi bạn đúng thứ cần nhé.', care2: 'Bạn nào không sống thì không cho gì cả.',
    e_may: 'Bạn này không sống, không cần ăn uống.', e_cay: 'Cây không ăn như thú. Cây cần nắng.', e_thu: 'Con vật cần thức ăn.', e_nuoc: 'Vật sống nào cũng cần nước.',
    order: 'Con xếp từ bé đến lớn nhé.', less: 'Vẫn còn hình bé hơn.', who: 'Bạn nào có lý do đúng?', bug: 'Robot dán nhầm vài nhãn. Con tìm nhé.',
    tagok: 'Nhãn này đúng rồi.', con: 'Vật sống sinh con được.', box: 'Trong hộp có gì nhỉ?', proof: 'Hình nào cho biết đây là vật sống?', p_no: 'Đồ chơi cũng làm thế được.', end: 'Máy quét chạy tốt quá! Con hiểu vật sống rồi!',
  };
  const E = { y: 'It is alive.', n: 'It is not alive.', w: 'Living things need water.', g: 'Living things grow.' };

  const CSS = `
.VS-tv{position:relative;width:560px;height:350px;flex:none}
.VS-scr{position:absolute;left:0;top:0;width:410px;height:350px;border:8px solid ${K};border-radius:34px;overflow:hidden;background:#c9efff;transition:background .15s;box-shadow:0 9px 0 ${K};box-sizing:border-box}
.VS-scr.night{background:#5a5fa8}
.VS-scr>svg{position:absolute;inset:0;width:100%;height:100%}
.VS-o{position:absolute;left:92px;bottom:30px;width:240px;height:240px}.VS-o svg{width:100%;height:100%;overflow:visible}
.VS-cal{position:absolute;right:12px;top:10px;width:62px;height:62px;font-size:52px;line-height:62px;text-align:center}
.VS-cal.f{animation:VS-f .16s}@keyframes VS-f{50%{transform:rotateX(80deg)}}
.VS-ray{position:absolute;left:0;right:0;top:-40px;height:34px;background:linear-gradient(transparent,#5dff8a,transparent);opacity:0}
.VS-ray.go{animation:VS-ray .8s 1 linear}@keyframes VS-ray{0%{top:-30px;opacity:1}100%{top:340px;opacity:1}}
.VS-btn{position:absolute;right:0;top:100px;width:124px;height:124px;border-radius:50%;background:#7ed957;border:7px solid ${K};box-shadow:0 9px 0 ${K};font-size:62px;display:flex;align-items:center;justify-content:center;padding:0}
.VS-btn:disabled{opacity:.55}.VS-btn.on{animation:Q-glow 1s infinite;opacity:1}
.VS-dark{filter:brightness(.55)}
.q_vatsong3 .K3-card.pic{width:228px;height:226px}.q_vatsong3 .K3-card.pic .K3-p{width:156px;height:156px}
.VS-yard{position:relative;width:690px;height:560px;margin-right:130px;border:7px solid ${K};border-radius:36px;overflow:hidden;box-shadow:0 9px 0 ${K};flex:none}
.VS-yard>svg{position:absolute;inset:0;width:100%;height:100%}
.VS-t{position:absolute;width:142px;height:142px;background:none;border:0;padding:0;border-radius:26px}.VS-t svg{width:100%;height:100%;overflow:visible;pointer-events:none}
.VS-m svg{animation:VS-m 1.4s infinite alternate ease-in-out}@keyframes VS-m{from{transform:translateX(-12px)}to{transform:translateX(12px)}}
.VS-h svg{animation:VS-h .7s infinite alternate ease-in-out}@keyframes VS-h{to{transform:translateY(-9px) rotate(3deg)}}
.VS-gd{display:flex;gap:22px}.VS-r{width:228px;height:300px;border:6px solid ${K};border-radius:32px;background:#e6ffd4;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:8px 4px;box-sizing:border-box;transition:background .2s,transform .2s}
.VS-r.over{background:#fff1a8}.VS-r .f{width:170px;height:178px}.VS-r .f svg{width:100%;height:100%;overflow:visible;transition:transform 1s;transform-origin:50% 94%;transform:scale(.62)}.VS-r.big .f svg{transform:scale(1)}.VS-r.eq .f svg{transform:scale(.8)}
.VS-sl{width:204px;height:84px;border-radius:20px;border:4px dashed #8d80ab;background:#fff;display:flex;justify-content:center;align-items:center;box-sizing:border-box}
.VS-tr{display:flex;gap:16px;min-height:92px;min-width:400px;padding:8px 26px;box-sizing:content-box}
.VS-k{width:80px;height:80px;font-size:60px;line-height:80px;background:none;border:0;padding:0;flex:none}.VS-sl .VS-k{width:64px;height:70px;font-size:46px;line-height:70px;margin:0 -6px}
.VS-kid{display:flex;align-items:center;gap:26px}.VS-now{width:270px;height:270px}.VS-now svg{width:100%;height:100%;overflow:visible}
.q_vatsong3 .K3-card.say{width:228px;min-width:0;height:236px;padding:6px}
.VS-sp{display:flex;align-items:center;gap:4px}.VS-sp svg{width:98px;height:98px;overflow:visible}.VS-f{font-size:76px;line-height:92px}
.VS-lab{display:grid;grid-template-columns:repeat(3,196px);gap:20px;margin-right:110px}
.VS-c{position:relative;width:196px;height:232px;background:#fffaf0;border:6px solid ${K};border-radius:30px;padding:0}.VS-c>svg{position:absolute;left:14px;top:10px;width:138px;height:138px;overflow:visible}.VS-c i{position:absolute;right:6px;bottom:6px;width:88px;height:88px}.VS-c i svg{width:100%;height:100%}
.VS-box{display:flex;align-items:center;gap:30px}.VS-box .b{width:230px;height:230px}.VS-box .b svg{width:100%;height:100%;overflow:visible;animation:VS-h .7s infinite alternate}.VS-cl{width:180px;height:180px;border-radius:30px;background:#fffaf0;border:6px solid ${K};padding:14px;box-sizing:border-box}.VS-cl svg{width:100%;height:100%;overflow:visible}
`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#d5f3ee"/><path d="M0 0H1280V66H0z" fill="#58b8a6" stroke="${K}" stroke-width="5"/>${Array.from({ length: 13 }, (_, i) => `<path d="M${i * 104 + 14} 66q18 44 36 0" fill="#6fd04e" stroke="${K}" stroke-width="4"/>`).join('')}<g opacity=".5" fill="none" stroke="#58b8a6" stroke-width="6"><circle cx="112" cy="330" r="70"/><circle cx="112" cy="330" r="44"/><path d="M112 330L160 282"/><path d="M1110 470h30l14-44 26 88 18-60 12 16h60"/></g><path d="M0 650H1280V800H0z" fill="#8bcf6a"/><path d="M0 650H1280" stroke="${K}" stroke-width="5"/>${[60, 200, 330, 560, 760, 930, 1100, 1230].map((x, i) => `<path d="M${x} ${710 + i % 3 * 26}q-4-20-14-26m14 26q0-22 4-32m-4 32q6-18 16-22" fill="none" stroke="#4f9a3a" stroke-width="5" stroke-linecap="round"/>`).join('')}</svg>`;
  const GROUND = `<svg viewBox="0 0 410 350" preserveAspectRatio="none"><path d="M0 296H410V350H0z" fill="#7ac957" stroke="${K}" stroke-width="5"/><path d="M34 296V60" stroke="${K}" stroke-width="6"/>${[0, 1, 2, 3, 4].map(i => `<path d="M34 ${72 + i * 48}h${i % 2 ? 18 : 30}" stroke="${K}" stroke-width="5"/>`).join('')}</svg>`;

  function rounds(c, lv) {
    // ---------- máy quét: chạm nút thì chiếu phim "nhiều tháng sau"
    function tv(k) {
      const box = G.el('div', 'VS-tv', `<div class="VS-scr">${GROUND}<div class="VS-o"></div><div class="VS-cal">📅</div><div class="VS-ray"></div></div>`), q = s => box.querySelector(s), btn = G.el('button', 'VS-btn', '🔦');
      btn.setAttribute('aria-label', 'Quét'); btn.disabled = true; box.appendChild(btn);
      const put = s => { q('.VS-o').innerHTML = `<svg viewBox="0 0 100 100">${fig(k, s)}</svg>`; }, base = isV(k) ? .55 : .7; put(base);
      return {
        box, put, base,
        // chờ bé bấm nút; lâu quá thì máy tự quét
        wait: async () => { btn.disabled = false; btn.classList.add('on'); await Promise.race([new Promise(r => { btn.onclick = r; }), c.nap(7000)]); btn.disabled = true; btn.classList.remove('on'); },
        play: async () => {
          put(base); G.sfx('pop'); c.retrigger(q('.VS-ray'), 'go'); await c.nap(800);
          for (let i = 1; i <= 10; i++) { q('.VS-scr').classList.toggle('night', i % 2 === 1); c.retrigger(q('.VS-cal'), 'f'); if (isV(k)) put(base + (1 - base) * i / 10); await c.nap(190); }
          G.sfx('pop'); await c.nap(250);
        },
      };
    }
    const quet = k => () => {
      const T = tv(k), v = isV(k);
      return c.choice({
        key: 'quet-' + k, label: `Quét: ${O[k].n.slice(0, -1)} có sống không`, scene: T.box, options: [1, 0].map(x => ({ x, ok: x === v, cls: 'pic', html: card(TAG[x], x ? 'Sống' : 'Không sống') })),
        ask: async re => { await c.say(O[k].n); if (!re) { await c.say(P.push); await T.wait(); } await c.say(P.film); await T.play(); await c.say(P.sort); },
        explain: async () => { await T.play(); await c.lit(T.box.firstChild, v ? P.yes : P.no); }, brief: () => c.say(why(k)), after: () => c.say([why(k), EN(v ? E.y : E.n)]),
      });
    };
    // đoán trước phim: lớn lên, vẫn vậy hay nhỏ lại
    const doan = k => () => {
      const T = tv(k), v = isV(k), b = v ? .62 : .66, line = `<path d="M2 94H98" ${S}/>`;
      return c.choice({
        key: 'doan-' + k, label: `Đoán: ${O[k].n.slice(0, -1)} nhiều tháng sau`, scene: T.box, options: [[1, 'big'], [b, 'same'], [.36, 'small']].map(([s, r]) => ({ r, ok: r === (v ? 'big' : 'same'), cls: 'pic', html: card(line + fig(k, s)) })),
        ask: () => c.say([O[k].n, P.guess]), explain: async (o, el) => { if (o.r === 'small') await c.lit(el, P.small); await c.say(v ? P.big : P.same); }, brief: () => c.say(why(k)),
        after: async () => { await T.play(); await c.say(v ? P.yes : P.no); await c.say(EN(v ? E.g : E.n)); },
      });
    };
    const chon = (ok, bad) => () => c.choice({
      key: 'chon-' + ok, label: `Chọn vật sống: ${O[ok].n.slice(0, -1)}`, options: [ok, ...bad].map(k => ({ k, ok: k === ok, cls: 'pic', html: card(O[k].a) })),
      ask: () => c.say(P.pick), explain: (o, el) => c.lit(el, [O[o.k].n, why(o.k)]), after: () => c.say([O[ok].n, why(ok), EN(E.y)]),
    });
    const phan = L => () => c.sort({
      key: 'phan-loai', label: 'Phân loại sống, không sống', bins: [1, 0].map(id => ({ id, html: card(TAG[id], id ? 'Sống' : 'Không sống') })), items: L.map(k => ({ k, bin: isV(k), html: card(O[k].a) })),
      ask: () => c.say(P.sort), show: it => c.say(O[it.k].n), explain: (it, b, api) => c.lit(api.el, why(it.k)), after: () => c.say(EN(E.g)),
    });
    // sân chơi: vật chuyển động chưa chắc sống, vật đứng yên vẫn có thể sống
    const san = L => () => {
      const spots = [0, 1, 2, 3, 4, 5].map(i => [40 + (i % 3) * 226 + (i > 2 ? 14 : 0), i < 3 ? 208 : 392]);
      const yard = G.el('div', 'VS-yard', `<svg viewBox="0 0 690 560"><rect width="690" height="560" fill="#bfe9ff"/><circle cx="70" cy="74" r="40" fill="#ffd23f" ${S}/><path d="M0 230Q170 170 350 224T690 210V560H0z" fill="#9bdc78" stroke="${K}" stroke-width="5"/><path d="M0 376Q200 350 400 378T690 366V560H0z" fill="#7ac957"/></svg>`);
      const g = L.filter(k => k !== 'may'), T = ['may', ...g].map(k => { const el = G.el('button', 'VS-t' + (k === 'may' || k === 'oto' ? ' VS-m' : k === 'robot' || k === 'lua' ? ' VS-h' : ''), pic(O[k].a)); yard.appendChild(el); return { k, el, ok: !!O[k].v }; });
      const put = () => { const p = G.shuffle(spots); T.forEach((t, i) => { const [x, y] = i ? p[i - 1] : [360, 14]; t.el.style.left = x + 'px'; t.el.style.top = y + 'px'; }); }; put();
      return c.tap({
        key: 'san-choi', label: 'Tìm vật sống trong sân', scene: yard, targets: T, reshuffle: put, ask: () => c.say(P.find), explain: t => c.lit(t.el, [O[t.k].n, why(t.k)]), found: t => c.say(O[t.k].n), after: () => c.say([P.big, EN(E.g)]),
      });
    };
    // khu vườn chăm sóc: nước cho mọi vật sống, nắng cho cây, thức ăn cho thú, không gì cho vật không sống
    const vuon = (pl, an, no) => () => {
      const R = {}, FOOD = { meo: '🐟', cho: '🦴', ga: '🌽' }[an], ks = G.shuffle([pl, an, ...(no ? [no] : [])]); let tray, toks = [];
      const inb = k => [...R[k].sl.children].map(e => e._t), go = (t, k) => (k ? R[k].sl : tray).appendChild(t), want = () => [['nuoc', pl], ['nang', pl], ['nuoc', an], ['an', an]];
      return c.make({
        key: `vuon-${pl}-${an}${no ? '-' + no : ''}`, label: 'Chăm vật sống: nước, nắng, thức ăn',
        build(host, api) {
          const row = G.el('div', 'VS-gd'); tray = G.el('div', 'K3-panel VS-tr');
          ks.forEach(k => { const e = G.el('div', 'VS-r', `<div class="f">${pic(k === pl ? SPROUT : O[k].a)}</div><div class="VS-sl"></div>`); e._k = k; R[k] = { e, sl: e.lastChild }; row.appendChild(e); if (!isV(k)) e.classList.add('eq'); });
          host.append(row, tray);
          toks = [['nuoc', '💧'], ['nang', '☀️'], ['nuoc', '💧'], ['an', FOOD]].map(([t, e]) => {
            const b = G.el('button', 'VS-k', e); b._t = t;
            const at = () => ks.find(k => R[k].sl === b.parentNode);
            return api.drag(b, { targets: () => ks.map(k => R[k].e), drop: z => go(b, z && z._k), tap: () => go(b, ks[ks.indexOf(at()) + 1]) });
          });
          G.shuffle([...toks]).forEach(t => go(t));
        },
        ready: () => !tray.children.length,
        check: () => no && inb(no).length ? 'may' : inb(pl).includes('an') && inb(pl).includes('nang') ? 'thu' : !inb(pl).includes('nang') ? 'cay' : [pl, an].some(k => !inb(k).includes('nuoc')) ? 'nuoc' : true,
        reset: () => toks.forEach(t => go(t)),
        solve: async fast => { toks.forEach(t => go(t)); for (const [t, k] of want()) { go(toks.find(x => x._t === t && x.parentNode === tray), k); if (!fast) { G.sfx('pop'); await c.nap(500); } } },
        wrong: () => { const o = [pl, an, no || an, pl]; toks.forEach((t, i) => go(t, o[i])); },
        ask: () => c.say(no ? [P.care, P.care2] : P.care),
        explain: r => { const k = r === 'may' ? no : r === 'cay' ? pl : r === 'thu' ? an : [pl, an].find(x => !inb(x).includes('nuoc')); return c.lit(R[k].e, P['e_' + r]); },
        after: async () => { const f = R[pl].e.firstChild; for (const k of [pl, an]) R[k].e.classList.add('big'); f.innerHTML = pic(O[pl].a); G.sfx('pop'); await c.nap(900); await c.say([P.big, EN(E.w)]); },
      });
    };
    const SEQ = { nguoi: ['👶', '👧', '👩'].map(e => em(e)), hoa: [fig('hoa', .5), `<g transform="translate(15 28) scale(.7)">${stem(44, 6) + leaf(50, 78, 34, -24) + leaf(50, 74, 34, -156) + leaf(50, 48, 28, -40) + leaf(50, 48, 28, -140) + SOIL}</g>`, FLOWER], ga: [em('🐣', 62), em('🐥', 66), em('🐔', 90)] };
    const lon = k => () => c.order({
      key: 'lon-' + k, label: 'Xếp thứ tự lớn lên', slots: SEQ[k].map(() => ''), slotSize: [174, 190], items: SEQ[k].map((a, pos) => ({ pos, cls: 'pic', html: card(a) })), ask: () => c.say(P.order), explain: () => c.say(P.less), after: () => c.say([P.big, EN(E.g)]),
    });
    // ---------- mức 3
    const ai = k => () => {
      const kids = G.shuffle(['👧', '👦', '👵']), sc = G.el('div', 'K3-panel', `<div class="VS-now">${pic(O[k].a)}</div>`);
      const ops = TALK[k].map((r, i) => ({ r, ok: !i, cls: 'say', html: `<span class="VS-f">${kids[i]}</span><span class="VS-sp"><svg viewBox="0 0 100 100">${TAG[SAY[r].b]}</svg><svg viewBox="0 0 100 100">${SAY[r].i}</svg></span>` }));
      return c.choice({
        key: 'ai-dung-' + k, label: `Ai nói đúng về: ${O[k].n.slice(0, -1)}`, scene: sc, options: ops,
        ask: async () => { await c.say([O[k].n, P.who]); for (const e of [...c.main.querySelectorAll('.K3-cards .K3-card')]) { e.classList.add('focus'); await c.lit(e, SAY[e._o.r].t); e.classList.remove('focus'); } },
        explain: (o, el) => c.lit(el, [SAY[o.r].t, SAY[o.r].no]), brief: o => c.say([SAY[o.r].no, isV(k) ? P.big : P.same]), after: async el => { await c.lit(el, SAY[TALK[k][0]].t); await c.say(EN(isV(k) ? E.y : E.n)); },
      });
    };
    const bimat = (d, l) => () => {
      const a = one(PET), p = one(PLANT), m = 'oto', s = 'da', L = d ? l ? [a, p, m] : [m, a, s] : l ? [p, a, s] : [s, p, a], F = k => ({ d: PET.includes(k) || k === m ? 1 : 0, l: isV(k) }), C = ['d' + d, 'l' + l];
      const sc = G.el('div', 'VS-box', `<div class="b"><svg viewBox="0 0 100 100"><path d="M10 34H90V94H10z" fill="#d9a066" ${S}/><path d="M4 20H96V38H4z" fill="#f0c080" ${S}/><text x="50" y="82" font-size="42" font-weight="900" text-anchor="middle" fill="${K}">?</text></svg></div>` + C.map(x => `<div class="VS-cl">${pic(CLUE[x][1])}</div>`).join('')), cl = sc.querySelectorAll('.VS-cl');
      const clues = async () => { for (let i = 0; i < 2; i++) await c.lit(cl[i], CLUE[C[i]][0]); };
      return c.choice({
        key: `bi-mat-${d}${l}`, label: `Đoán vật trong hộp: ${O[L[0]].n.slice(0, -1)}`, scene: sc, options: L.map((k, i) => ({ k, ok: !i, cls: 'pic', html: card(O[k].a) })),
        ask: async () => { await c.say(P.box); await clues(); }, explain: async (o, el) => { const f = F(o.k), i = f.d !== d ? 0 : 1; await c.lit(el, [O[o.k].n, CLUE[i ? 'l' + f.l : 'd' + f.d][0]]); await c.lit(cl[i], CLUE[C[i]][0]); }, brief: clues,
        after: async () => { sc.firstChild.innerHTML = pic(O[L[0]].a); G.sfx('pop'); await c.say([O[L[0]].n, why(L[0])]); },
      });
    };
    // bằng chứng: lớn lên, sinh con, chứ không phải đội mũ, ngồi xe
    const chung = k => () => {
      const at = (a, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${a}</g>`, A = O[k].a, arrow = `<path d="M34 72H46M40 65L47 72 40 79" fill="none" ${S}/>`, kid = O[k].y || A;
      const good = one([['lon', at(kid, 0, 60, .36) + arrow + at(A, 42, 34, .62)], ['con', at(A, -14, 14, .84) + at(kid, 44, 50, .46) + at(kid, 74, 50, .46)]]);
      const bad = [['mu', at(A, 12, 24, .76) + `<text x="50" y="42" font-size="40" text-anchor="middle">🎩</text>`], ['xe', at(A, 22, 2, .56) + `<path d="M12 56H88L80 82H20z" fill="#ff5c6c" ${S}/><circle cx="32" cy="87" r="9" fill="#4a4560" ${S}/><circle cx="68" cy="87" r="9" fill="#4a4560" ${S}/>`]];
      return c.choice({
        key: 'bang-chung-' + k, label: `Bằng chứng ${O[k].n.slice(0, -1).toLowerCase()} là vật sống`, scene: G.el('div', 'K3-panel', `<div class="VS-now">${pic(A)}</div>`), options: [good, ...bad].map(([r, h], i) => ({ r, ok: !i, cls: 'pic', html: card(h) })),
        ask: () => c.say([O[k].n, P.proof]), explain: (o, el) => c.lit(el, P.p_no), brief: () => c.say(good[0] === 'con' ? P.con : P.big), after: async el => { await c.lit(el, good[0] === 'con' ? P.con : P.big); await c.say(EN(E.y)); },
      });
    };
    const nhan = L => () => {
      const bad = any(L.filter(k => O[k].v), 1).concat(any(L.filter(k => !O[k].v && k !== 'da'), 1)), box = G.el('div', 'VS-lab');
      const T = G.shuffle([...L]).map(k => { const ok = bad.includes(k), el = G.el('button', 'VS-c', `${pic(O[k].a)}<i>${pic(TAG[ok ? 1 - isV(k) : isV(k)])}</i>`); box.appendChild(el); return { k, el, ok }; });
      return c.tap({
        key: 'nhan-sai', label: 'Tìm nhãn dán nhầm', scene: box, targets: T, reshuffle: () => G.shuffle([...T]).forEach(t => box.appendChild(t.el)), ask: () => c.say(P.bug), explain: t => c.lit(t.el, [P.tagok, O[t.k].n, why(t.k)]),
        found: async t => { t.el.querySelector('i').innerHTML = pic(TAG[isV(t.k)]); await c.say([O[t.k].n, why(t.k)]); }, after: () => c.say(EN(E.g)),
      });
    };

    const pet = any(PET, 3), pl = any(PLANT, 2), st = any(STILL, 3), mv = any(MOVE, 2);
    if (lv === 1) return [quet(pet[0]), quet(st[0]), chon(pl[0], st.slice(1)), vuon(pl[1], pet[1]), phan([pet[2], pl[0], st[1], mv[0]])];
    if (lv === 2) return [doan(one([pet[0], pl[0]])), doan(mv[0]), san([pet[1], pet[2], ...pl, 'oto', one(['robot', 'lua'])]), vuon(pl[1], pet[0], one(['robot', 'gau'])), lon(one(Object.keys(SEQ))), phan([pl[0], one(['be', pet[1]]), 'may', 'lua', mv[1]])];
    const cl = any([[1, 0], [0, 1], [1, 1], [0, 0]], 1)[0];
    return [ai(mv[0]), nhan([pet[0], pl[0], 'be', 'da', mv[1], one(['may', 'lua'])]), bimat(...cl), ai(pl[1]), chung(pet[1]), ai(one(['gau', pet[2] === 'ga' ? 'meo' : pet[2]]))];
  }

  G.Q.add({
    id: 'vatsong', fresh: true, area: 'kh', skill: 'kh.vatsong', trains: ['kh.cay', 'kh.dongvat'],
    title: 'Có Sống Không Nhỉ?', icon: '🔦', who: '👩‍🔬',
    story: h => `${h} ơi, cô có máy quét sự sống. Giúp cô nhé!`,
    goals: ['Mình tìm xem vật nào sống nhé.', 'Mình đoán vật nào sẽ lớn lên nhé.', 'Thử thách khó đây! Mình tìm lý do đúng nhé.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => [...Object.values(P), ...Object.values(O).map(o => o.n), ...Object.values(WHY), ...Object.values(SAY).flatMap(x => x.no ? [x.t, x.no] : [x.t]), ...Object.values(CLUE).map(x => x[0]), ...Object.values(E).map(EN)],
  });
})();


// ===== Nhiệm vụ "Biệt Đội Đuổi Vi Khuẩn" (vesinh) — soi vi khuẩn, chà tay, thí nghiệm hạt tiêu, đánh răng, thói quen khoẻ =====
(function () {
  const K = '#2b2140', { card, pic, EN } = G.K3, one = a => G.shuffle([...a])[0], some = (a, n) => G.shuffle([...a]).slice(0, n);
  G.learn.SKILLS['kh.suckhoe'] = 'Giữ sạch, giữ khoẻ';
  const S = `stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`, SKIN = '#ffd0a6';
  const em = (e, x, y, s) => `<text x="${x}" y="${y}" font-size="${s}" text-anchor="middle">${e}</text>`;

  // ---- hình ----
  // vi khuẩn ngộ nghĩnh, khung quanh tâm (0,0), bán kính chừng 20
  const GC = ['#8ddb4a', '#c58bff', '#ff9d5c', '#5fd0d8', '#ff8fc0'];
  const germ = i => {
    const f = GC[i % 5], legs = [0, 45, 90, 135, 180, 225, 270, 315].map(a => `<path d="M0 -15V-23" transform="rotate(${a + i * 17})"/>`).join('');
    return `<g ${S} stroke-width="3">${legs}${i % 2 ? `<ellipse rx="19" ry="15" fill="${f}"/>` : `<circle r="17" fill="${f}"/>`}</g><circle cx="-6" cy="-4" r="5" fill="#fff"/><circle cx="6" cy="-4" r="5" fill="#fff"/><circle cx="-5" cy="-3" r="2.4" fill="${K}"/><circle cx="7" cy="-3" r="2.4" fill="${K}"/><path d="M-6 5Q0 11 6 5" fill="none" stroke="${K}" stroke-width="2.6" stroke-linecap="round"/>`;
  };
  const at = (x, y, s, a) => `<g transform="translate(${x} ${y}) scale(${s})">${a}</g>`;
  const bub = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="#7cc4ea" stroke-width="2.5"/><circle cx="${x - r * .3}" cy="${y - r * .3}" r="${r * .22}" fill="#bfe8ff"/>`;
  const foam = (x, y, k = 1) => [[-17, 6, 15], [16, 8, 16], [0, -10, 18], [-26, -9, 10], [25, -10, 11], [1, 16, 13]].map(([a, b, r]) => bub(x + a * k, y + b * k, r * k)).join('');
  // bàn tay xoè, khung 400x430
  const FG = [[122, 236, 84, 122], [160, 216, 142, 68], [206, 210, 210, 46], [250, 222, 278, 74], [262, 318, 356, 226]];
  const PALM = 'M100 236Q96 200 140 200H256Q292 204 290 256L282 330Q276 368 250 380V426H146V384Q112 366 104 310Z';
  const HAND = (() => {
    const ln = (w, c) => FG.map(([a, b, x, y]) => `<path d="M${a} ${b}L${x} ${y}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none"/>`).join('');
    const nail = FG.map(([a, b, x, y]) => { const g = Math.atan2(y - b, x - a) * 180 / Math.PI + 90; return `<path d="M-14 -20Q0 -46 14 -20Z" transform="translate(${x} ${y}) rotate(${g})" fill="#fff" stroke="${K}" stroke-width="4"/>`; }).join('');
    return `${nail}${ln(56, K)}<path d="${PALM}" fill="${SKIN}" stroke="${K}" stroke-width="12"/>${ln(45, SKIN)}<path d="${PALM}" fill="${SKIN}"/><path d="M128 262Q180 286 262 250M140 318Q190 300 226 250M236 372Q214 330 262 288" fill="none" stroke="#e79a6d" stroke-width="5" stroke-linecap="round"/><path d="M146 418H250" stroke="#7fb8ff" stroke-width="24"/>`;
  })();
  const Z = {          // chỗ hay có vi khuẩn trên tay
    long: [[156, 296], [236, 288], [196, 346]], ke: [[140, 190], [182, 178], [232, 184], [298, 258]], mong: [[82, 112], [210, 36], [360, 220]],
  };
  // miệng cười, khung 480x360: răng trước và răng trong
  const MOUTH = (() => {
    const T = [[92, 122, 52, 62], [146, 104, 50, 72], [198, 96, 44, 80], [244, 96, 44, 80], [290, 104, 50, 72], [342, 122, 52, 62]], L = [[102, 214, 50, 50], [154, 224, 48, 54], [204, 230, 36, 54], [242, 230, 36, 54], [280, 224, 48, 54], [330, 214, 50, 50]];
    const r = ([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="13" fill="#fff" ${S}/>`;
    return `<path d="M30 160Q60 40 180 56Q240 78 300 56Q420 40 450 160Q440 340 240 344T30 160Z" fill="#ff7d93" stroke="${K}" stroke-width="7"/><path d="M68 164Q120 84 240 88T412 164Q400 306 240 310T68 164Z" fill="#7d2242" ${S}/><ellipse cx="240" cy="206" rx="104" ry="34" fill="#ff9db0"/>${L.map(r).join('')}${T.map(r).join('')}`;
  })();
  const ZM = { truoc: [[222, 142], [268, 146], [222, 256], [170, 146]], trong: [[116, 156], [370, 156], [126, 240], [354, 240]] };
  const BRUSH = `<path d="M14 14L150 96" stroke="${K}" stroke-width="26" stroke-linecap="round"/><path d="M14 14L150 96" stroke="#3f8fff" stroke-width="17" stroke-linecap="round"/><path d="M-6 -2L44 28L32 48L-18 18Z" fill="#fff" ${S}/>`;
  const SOAP = `<rect x="-46" y="-26" width="92" height="52" rx="20" fill="#ff9fc8" ${S}/><path d="M-26 -10H18" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`;
  const sh = (inner = '', tx = 14, ty = 22, s = .18) => `<g transform="translate(${tx} ${ty}) scale(${s})">${HAND}${inner}</g>`;
  // phóng to một chỗ trên tay trong khung tròn
  const zoom = (x, y, k, inner) => `<defs><clipPath id="VS-zc"><circle cx="50" cy="50" r="46"/></clipPath></defs><circle cx="50" cy="50" r="46" fill="#bfe8ff"/><g clip-path="url(#VS-zc)"><g transform="translate(${50 - x * k} ${50 - y * k}) scale(${k})">${HAND}${inner}</g></g><circle cx="50" cy="50" r="46" fill="none" ${S}/>`;
  const TAP = `<path d="M8 20H52Q68 20 68 34H50V30H8Z" fill="#b9c3d6" ${S}/><path d="M26 20V8M16 7H36" ${S}/>`;
  const STEP = {
    uot: { n: 'Làm ướt tay', a: `${TAP}${sh('', 24, 34, .155)}<path d="M59 38V58M52 42V54M66 42V54" stroke="#3f9cff" stroke-width="5" stroke-linecap="round"/>` },
    xp: { n: 'Lấy xà phòng', a: at(50, 60, 1, SOAP) + at(50, 32, .62, foam(0, 0)) },
    cha: { n: 'Chà hai tay', a: `${sh('', 4, 14, .165)}<g transform="translate(98 14) scale(-.165 .165)">${HAND}</g>${at(50, 62, .8, foam(0, 0))}<path d="M14 94Q50 104 86 94M78 88L87 94L79 100" fill="none" stroke="#e8452f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>` },
    long: { n: 'Chà lòng tay', a: zoom(194, 296, .3, foam(194, 296, 2)) },
    ke: { n: 'Chà kẽ ngón', a: zoom(186, 150, .42, Z.ke.slice(0, 3).map(p => foam(p[0], p[1] - 14, .85)).join('')) },
    xa: { n: 'Xả nước', a: `${TAP}<path d="M59 38V96" stroke="#6bb8ff" stroke-width="18"/><path d="M55 40V94" stroke="#d6efff" stroke-width="4"/>${at(32, 70, .6, foam(0, 0))}${at(82, 78, .6, foam(0, 0))}${at(59, 92, .5, foam(0, 0))}` },
    lau: { n: 'Lau khô', a: `<path d="M8 12H92" stroke="${K}" stroke-width="7" stroke-linecap="round"/><path d="M20 12H80V88H20Z" fill="#ffe07a" ${S}/><path d="M20 66H80M20 76H80" stroke="#ff7d93" stroke-width="5"/><path d="M50 12V60" stroke="#e0b93c" stroke-width="3"/>` },
  };
  const head = `<circle cx="42" cy="46" r="31" fill="${SKIN}" ${S}/><path d="M11 42Q12 10 44 12T74 38Q50 32 40 24Q28 38 11 42Z" fill="#5a3b2a" ${S}/>`, eyes = `<path d="M26 44l9 4l-9 3M58 44l-9 4l9 3" fill="none" ${S} stroke-width="3.5"/>`;
  const HO = {
    khuyu: `<path d="M8 100Q10 80 42 80T76 100Z" fill="#ff8a5c" ${S}/>${head}${eyes}<path d="M72 98L20 74L70 58" fill="none" stroke="${K}" stroke-width="25" stroke-linejoin="round" stroke-linecap="round"/><path d="M72 98L20 74L64 60" fill="none" stroke="#ff8a5c" stroke-width="17" stroke-linejoin="round" stroke-linecap="round"/><circle cx="74" cy="56" r="10" fill="${SKIN}" ${S}/>`,
    ho: `<path d="M8 100Q10 80 42 80T76 100Z" fill="#5fb8ff" ${S}/>${head}${eyes}<ellipse cx="46" cy="63" rx="9" ry="8" fill="#7d2242" ${S}/>${at(78, 58, .42, germ(0))}${at(92, 76, .4, germ(1))}${at(91, 40, .4, germ(2))}${at(68, 78, .36, germ(3))}`,
    tay: `<path d="M8 100Q10 80 42 80T76 100Z" fill="#7ed957" ${S}/>${head}${eyes}<path d="M80 98L54 72" stroke="${K}" stroke-width="20" stroke-linecap="round"/><path d="M80 98L54 72" stroke="${SKIN}" stroke-width="12" stroke-linecap="round"/><path d="M30 62Q44 52 60 62Q64 78 46 80Q30 78 30 62Z" fill="${SKIN}" ${S}/><path d="M39 60V68M47 58V67M54 60V68" ${S} stroke-width="3"/>`,
  };
  // bát nước nhìn từ trên: kiểu xếp hạt tiêu
  const seed = i => { const a = i * 2.399, r = Math.sqrt((i + .5) / 40); return [Math.cos(a), Math.sin(a), r]; };
  const dot = (kind, i, R) => { const [x, y, r] = seed(i), k = kind === 'xa' ? .9 + .07 * (i % 2) : kind === 'giua' ? r * .3 : r * .86; return [x * k * R, y * k * R]; };
  const bowl = kind => `<circle cx="50" cy="52" r="46" fill="#ff9d5c" ${S}/><circle cx="50" cy="52" r="39" fill="#bfe8ff" ${S} stroke-width="3"/>${Array.from({ length: 40 }, (_, i) => { const [x, y] = dot(kind, i, 38); return `<circle cx="${(50 + x).toFixed(1)}" cy="${(52 + y).toFixed(1)}" r="2.3" fill="${K}"/>`; }).join('')}`;
  const BED = `<path d="M8 40V92M92 60V92M8 78H92" fill="none" ${S} stroke-width="7"/><rect x="8" y="62" width="84" height="18" rx="6" fill="#7fb8ff" ${S}/><rect x="12" y="50" width="24" height="15" rx="6" fill="#fff" ${S}/>`;
  const GIO = [['Ngủ dậy', BED + em('☀️', 66, 46, 42), 1], ['Đi ngủ', `<rect x="2" y="2" width="96" height="96" rx="16" fill="#5a62b8"/>${BED}${em('🌙', 64, 46, 38)}`, 1], ['Đá bóng', em('⚽', 50, 78, 74)], ['Đọc sách', em('📖', 50, 78, 74)]];
  const TS = [      // rửa tay trước hay sau
    ['🍚', 'Ăn cơm', 't'], ['🍪', 'Làm bánh', 't'], ['👶', 'Bế em bé', 't'], ['🚽', 'Đi vệ sinh', 's'], ['🏖️', 'Chơi cát', 's'], ['🐶', 'Vuốt ve chó', 's'], ['🤧', 'Xì mũi', 's']];
  const KHOE = [['🥦', 'Ăn rau quả', 1], ['💧', 'Uống nước', 1], ['🏃', 'Chạy nhảy', 1], ['😴', 'Ngủ đủ', 1], ['🍭', 'Ăn kẹo cả ngày'], ['📺', 'Xem ti vi cả ngày'], ['🌃', 'Thức rất khuya']];
  const TAYSACH = sh('', 6, 6, .215) + em('✨', 78, 34, 36), TAYBAN = sh(at(194, 300, 3, germ(0)) + at(142, 90, 2.2, germ(1)) + at(278, 100, 2.2, germ(2)), 6, 6, .215);
  // mỗi câu "vì sao" có lời đáp riêng; lời đáp của câu khác là hình nhiễu. x: không đặt cùng
  const WHY = {
    thay: { q: 'Tay nhìn sạch, sao vẫn phải rửa?', a: 'Vì vi khuẩn nhỏ quá, mắt không thấy.', s: sh('', 6, 6, .215), i: `<g transform="translate(46 44)">${at(0, 0, 1, germ(0))}<circle r="32" fill="none" ${S} stroke-width="7"/><path d="M24 24L46 46" ${S} stroke-width="11"/></g>`, x: 'xp' },
    xp: { q: 'Rửa tay sao phải có xà phòng?', a: 'Vì bọt xà phòng kéo vi khuẩn trôi đi.', s: at(50, 56, 1, SOAP), i: foam(50, 46, 1.6) + at(50, 50, .9, germ(1)), x: 'thay' },
    ho: { q: 'Khi ho, sao phải che miệng?', a: 'Vì vi khuẩn bay theo giọt nước bọt.', s: HO.khuyu, i: [[22, 32, 0], [54, 62, 2], [78, 28, 3]].map(([x, y, i]) => `<path d="M${x} ${y - 24}Q${x + 23} ${y + 4} ${x + 16} ${y + 14}A20 20 0 0 1 ${x - 16} ${y + 14}Q${x - 23} ${y + 4} ${x} ${y - 24}Z" fill="#bfe8ff" ${S} stroke-width="3"/>${at(x, y + 8, .5, germ(i))}`).join('') },
    rang: { q: 'Tối đến, sao phải đánh răng?', a: 'Vì đồ ăn còn dính ở răng.', s: `<g transform="translate(20 20) scale(.6)">${BRUSH}</g>`, i: `<path d="M20 24Q34 8 50 20Q66 8 80 24Q90 46 74 62Q72 90 62 92Q56 70 50 68Q44 70 38 92Q28 90 26 62Q10 46 20 24Z" fill="#fff" ${S}/><path d="M28 36l12-6l6 10l-10 8zM58 50l12-4l4 10l-12 4z" fill="#a8683a" ${S} stroke-width="3"/>` },
  };

  // ---- lời ----
  const P = {
    lens: 'Con di kính lúp để tìm vi khuẩn nhé.', lensNo: 'Vẫn còn bạn đang trốn. Con soi khắp nơi nhé.', lensOk: 'Vi khuẩn nhỏ xíu, phải có kính mới thấy.',
    rub: 'Con xoa ngón tay lên hình để tạo bọt.', rinse: 'Khi có đủ bọt, con chạm vòi nước.',
    long: 'Lòng tay vẫn còn vi khuẩn.', ke: 'Kẽ ngón vẫn còn vi khuẩn.', mong: 'Đầu móng vẫn còn vi khuẩn.', nuoc: 'Bọt vẫn còn trên tay. Con xả nước nhé.', bye: 'Vi khuẩn trôi hết rồi!',
    rang: 'Con cầm bàn chải, chải hết vi khuẩn nhé.', truoc: 'Răng cửa vẫn còn vi khuẩn.', trong: 'Răng ở phía trong vẫn còn vi khuẩn.',
    pep: 'Mình coi hạt tiêu là vi khuẩn nhé.', pepAsk: 'Con làm sao cho hạt tiêu chạy ra xa?', pepNo: 'Ngón tay chưa có xà phòng, hạt tiêu đứng yên.', pepOk: 'Có xà phòng, hạt tiêu chạy ra xa!',
    bowl: 'Bát nào đã có xà phòng chạm vào?', tan: 'Hạt tiêu ở bát này không chạy ra xa.',
    ho: 'Khi ho, con che miệng thế nào cho sạch?', hoNo: 'Không che thì vi khuẩn bay sang bạn.', hoTay: 'Vi khuẩn dính vào tay, rồi dính vào đồ chơi.', hoOk: 'Con ho vào khuỷu tay nhé.',
    gio: 'Con đánh răng vào hai lúc nào?', gioNo: 'Lúc này con đang chơi hoặc đọc.', gioOk: 'Sáng dậy và trước khi ngủ, con đánh răng.',
    ts: 'Rửa tay trước hay sau việc này?', t: 'Việc này cần tay sạch ngay từ đầu.', s: 'Làm xong việc này thì tay bị bẩn.',
    khoe: 'Việc này làm cơ thể khoẻ hay mệt?', k1: 'Việc này giúp cơ thể khoẻ và mau lớn.', k0: 'Làm thế thì cơ thể mệt lắm.',
    xep: 'Con xếp các bước rửa tay nhé.', dry: 'Tay chưa ướt thì khó có bọt.', noSoap: 'Chưa có xà phòng thì chưa sạch được.', palm: 'Con chà lòng tay trước đã nhé.', early: 'Xả bây giờ thì vi khuẩn chưa trôi hết.', wipe: 'Tay chưa rửa xong, con chưa lau vội.',
    sot: 'Bạn quái chà tay chưa kỹ.', sotAsk: 'Con tìm hết chỗ chưa có bọt nhé.', sotNo: 'Chỗ này có bọt rồi.', sotOk: 'Móng tay và kẽ ngón hay bị quên lắm.',
    quen: 'Bạn quái rửa tay, quên mất bước nào?', quenNo: 'Bước này bạn làm rồi. Con nhìn nhé.',
    other: 'Điều đó đúng, nhưng là cho câu hỏi khác.', end: 'Biệt đội thắng rồi! Tay sạch, răng sạch, người khoẻ!',
  };
  const WASH = EN('Wash your hands!'), TEETH = EN('Brush your teeth!'), dotted = s => s + '.';

  const CSS = `
.VS-pad{position:relative;touch-action:none;cursor:pointer;background:#fffaf0;border:6px solid ${K};border-radius:36px;box-shadow:0 9px 0 ${K};overflow:hidden}
.VS-pad>svg{display:block;width:100%;height:100%;pointer-events:none}
.VS-row{display:flex;align-items:center;justify-content:center;gap:22px;margin-right:0}
.VS-g{transition:transform .5s,opacity .5s}.VS-g>g{animation:VS-w 1.1s ease-in-out infinite alternate}
.VS-g.in{transform:scale(.62)}.VS-g.go{transform:translateY(420px) rotate(200deg);opacity:0;transition:transform 1s ease-in,opacity 1s}.VS-g.pop{transform:scale(0);opacity:0}
@keyframes VS-w{from{transform:rotate(-9deg)}to{transform:rotate(9deg) scale(1.07)}}
.VS-fo{transition:transform 1s ease-in,opacity 1s}.VS-fo.go{transform:translateY(420px);opacity:0}
.VS-wa{opacity:0;transition:opacity .25s}.VS-wa.on{opacity:.8}
.VS-tap{width:132px;height:132px;border-radius:34px;border:6px solid ${K};background:#dff3ff;box-shadow:0 8px 0 ${K};padding:6px}.VS-tap svg{width:100%;height:100%}
.VS-cnt{display:flex;flex-direction:column;gap:10px}.VS-cnt svg{width:60px;height:60px;opacity:.2;filter:grayscale(1);transition:.3s}.VS-cnt svg.on{opacity:1;filter:none;transform:scale(1.15)}
.VS-pp{transition:transform .7s cubic-bezier(.1,.8,.3,1)}
.VS-hand{position:relative;width:480px;height:516px;transition:transform .5s}.VS-hand>svg{width:100%;height:100%;overflow:visible}.VS-hand button{position:absolute;width:84px;height:84px;margin:-42px 0 0 -42px;border-radius:50%;background:none;border:0;padding:0;overflow:visible}.VS-hand button svg{width:100%;height:100%;overflow:visible;pointer-events:none}
.VS-grid{display:grid;grid-template-columns:repeat(2,250px);gap:22px}.VS-grid button{height:232px;border-radius:34px;border:6px solid ${K};background:#fffaf0;box-shadow:0 9px 0 ${K};font:900 34px Nunito,Arial;color:${K};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px}.VS-grid .K3-p{width:150px;height:150px}
.VS-sm{width:210px;height:226px}.VS-sm svg{width:100%;height:100%;overflow:visible}
.VS-st{padding:16px 18px;gap:12px}.VS-st span{width:112px;height:120px;border-radius:22px;border:4px solid ${K};background:#eaf7ff;padding:6px;font-size:72px;line-height:1.4;transition:transform .3s}.VS-st span svg{width:100%;height:100%;overflow:visible}
.VS-ic{width:190px;height:190px}.VS-ic svg{width:100%;height:100%;overflow:visible}
.q_vesinh3 .K3-card.pic{font-size:29px}.q_vesinh3 .K3-card.pic.VS-w{height:200px}.q_vesinh3 .K3-card.pic.VS-w .K3-p{width:168px;height:168px}
.q_vesinh3 .K3-card.VS-s{min-width:0;width:122px;height:128px;padding:6px;border-radius:26px}.VS-s .K3-p{width:104px;height:104px}.q_vesinh3 .K3-slot i .K3-p{width:92px;height:92px}
.q_vesinh3 .K3-slots{gap:12px}.q_vesinh3 .K3-card.Q-bin{font-size:29px}
`;
  const BG = `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><rect width="1280" height="800" fill="#c9f0ee"/><path d="${Array.from({ length: 12 }, (_, i) => `M${i * 116} 0V650`).join('')}${Array.from({ length: 6 }, (_, i) => `M0 ${i * 116}H1280`).join('')}" stroke="#aee0de" stroke-width="7"/><g opacity=".8"><rect x="36" y="190" width="166" height="200" rx="83" fill="#eafcff" stroke="${K}" stroke-width="7"/><path d="M80 330L150 240M106 350L168 270" stroke="#fff" stroke-width="12" stroke-linecap="round"/><path d="M1112 420H1262" stroke="${K}" stroke-width="10" stroke-linecap="round"/><path d="M1128 420H1190V566H1128Z" fill="#ffb8cf" stroke="${K}" stroke-width="5"/><path d="M1204 420H1250V528H1204Z" fill="#ffe07a" stroke="${K}" stroke-width="5"/><path d="M1128 540H1190" stroke="#fff" stroke-width="8"/></g>${[[232, 70, 26], [1050, 60, 18], [1100, 640, 30], [226, 480, 22], [1230, 640, 20]].map(b => bub(...b)).join('')}<path d="M0 650H1280V800H0Z" fill="#6fc7c9"/><path d="M0 650H1280" stroke="${K}" stroke-width="5"/><path d="M0 724H1280M160 650V724M480 650V724M800 650V724M1120 650V724M320 724V800M640 724V800M960 724V800" stroke="#5ab2b6" stroke-width="5"/></svg>`;

  function rounds(c, lv) {
    // miếng vẽ nhận ngón tay: move(x, y) theo toạ độ của svg
    const padOf = (W, H, w, inner, api, move) => {
      const pad = G.el('div', 'VS-pad Q-ctl', `<svg viewBox="0 0 ${W} ${H}">${inner}</svg>`); pad.style.width = w + 'px'; pad.style.height = Math.round(w * H / W) + 'px';
      let id = null; const go = e => { const r = pad.firstChild.getBoundingClientRect(); move((e.clientX - r.left) / r.width * W, (e.clientY - r.top) / r.height * H); };
      pad.addEventListener('pointerdown', e => { if (id !== null || pad.disabled) return; id = e.pointerId; try { pad.setPointerCapture(id); } catch (x) {} go(e); });
      pad.addEventListener('pointermove', e => { if (e.pointerId === id && !pad.disabled) go(e); });
      ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(n => pad.addEventListener(n, e => { if (e.pointerId === id) id = null; }));
      api.ctl.add(pad); return pad;
    };
    const near = (a, x, y, d) => Math.hypot(a.x - x, a.y - y) < d;
    const gs = L => L.map((g, i) => `<g transform="translate(${g.x} ${g.y}) scale(${g.s || 1})"><g class="VS-g" data-i="${i}"><g>${germ(g.k)}</g></g></g>`).join('');

    // 1. soi kính lúp
    const soi = where => () => {
      const spots = where === 'tay' ? [...some(Z.long, 2), ...some(Z.ke, 1), ...some(Z.mong, 2)] : some([[130, 150], [270, 140], [200, 210], [110, 270], [290, 280], [200, 330]], 5);
      const art = where === 'tay' ? HAND : `${['#ff5c6c', '#fff', '#ffd23f', '#fff', '#3f8fff', '#fff'].map((f, i) => `<path d="M170 180Q${[[250, 110, 300, 97], [330, 180, 368, 232], [290, 270, 284, 377], [190, 290, 116, 377], [90, 240, 32, 232], [110, 130, 100, 97]][i].join(' ')}A168 168 0 0 1 ${[[368, 232], [284, 377], [116, 377], [32, 232], [100, 97], [300, 97]][i].join(' ')}Q${[[330, 180], [290, 270], [190, 290], [90, 240], [110, 130], [250, 110]][i].join(' ')} 170 180Z" fill="${f}" ${S} stroke-width="7"/>`).join('')}<circle cx="170" cy="180" r="20" fill="#fff" ${S} stroke-width="6"/>`;
      let L, pad, cnt; const q = s => pad.querySelector(s);
      const put = (x, y) => { q('#VS-cc').setAttribute('cx', x); q('#VS-cc').setAttribute('cy', y); q('.VS-ln').setAttribute('transform', `translate(${x} ${y})`); };
      const hit = g => { if (g.f) return; g.f = 1; q('.VS-f').insertAdjacentHTML('beforeend', gs([{ ...g, s: 1.25 }])); cnt.children[L.filter(z => z.f).length - 1].classList.add('on'); G.sfx('pop'); };
      const move = (x, y) => { put(x, y); L.forEach(g => near(g, x, y, 42) && hit(g)); };
      const reset = () => { L.forEach(g => { g.f = 0; }); q('.VS-f').innerHTML = ''; [...cnt.children].forEach(e => e.classList.remove('on')); put(330, 356); };
      return c.make({
        key: 'soi-' + where, label: where === 'tay' ? 'Soi kính lúp tìm vi khuẩn trên tay' : 'Soi kính lúp tìm vi khuẩn trên quả bóng',
        build(host, api) {
          L = spots.map(([x, y], i) => ({ x, y, k: i, s: 1.5, f: 0 }));
          pad = padOf(400, 430, 490, `<defs><clipPath id="VS-cp"><circle id="VS-cc" r="62"/></clipPath></defs>${art}<g class="VS-f"></g><g clip-path="url(#VS-cp)"><rect width="400" height="430" fill="#e6fbff" opacity=".45"/>${gs(L)}</g><g class="VS-ln"><path d="M46 46L84 84" stroke="${K}" stroke-width="24" stroke-linecap="round"/><path d="M50 50L82 82" stroke="#ffb02e" stroke-width="13" stroke-linecap="round"/><circle r="62" fill="none" stroke="${K}" stroke-width="15"/><circle r="62" fill="none" stroke="#ffb02e" stroke-width="7"/></g>`, api, move);
          cnt = G.el('div', 'VS-cnt', L.map(g => `<svg viewBox="-25 -25 50 50">${germ(g.k)}</svg>`).join(''));
          const r = G.el('div', 'VS-row'); r.append(pad, cnt); host.append(r); reset();
        },
        ready: () => L.some(g => g.f), check: () => L.every(g => g.f) || 'left', reset, wrong: () => move(L[0].x, L[0].y),
        solve: async fast => { for (const g of L) { move(g.x, g.y); if (!fast) await c.nap(450); } },
        ask: () => c.say(P.lens), explain: () => c.say(P.lensNo), after: () => c.say(P.lensOk),
      });
    };

    // 2. chà tay hoặc chải răng: zs = các vùng có vi khuẩn
    const cha = (zs, teeth) => () => {
      const ZZ = teeth ? ZM : Z, W = teeth ? 480 : 400, H = teeth ? 360 : 430, spots = zs.flatMap(z => (lv === 1 ? some(ZZ[z], 2) : ZZ[z]).map(p => ({ z, x: p[0], y: p[1] })));
      let L, pad, fo, busy = 0, lx = -99, ly = 0, n = 0; const q = s => pad.querySelector(s), el = g => q(`.VS-g[data-i="${L.indexOf(g)}"]`);
      const start = () => { busy++; L.forEach(g => { g.hp = 3; g.st = 0; }); fo.innerHTML = ''; fo.setAttribute('class', 'VS-fo'); q('.VS-gs').innerHTML = gs(L); n = 0; lx = -99; if (teeth) q('.VS-br').setAttribute('transform', 'translate(300 262)'); };
      const catchG = g => { g.st = teeth ? 2 : 1; const e = el(g); if (!teeth) e.insertAdjacentHTML('beforeend', '<circle r="29" fill="#e6f7ff" fill-opacity=".6" stroke="#4fb0e6" stroke-width="4"/>'); e.classList.add(teeth ? 'pop' : 'in'); G.sfx('pop'); };
      const move = (x, y) => {
        if (teeth) q('.VS-br').setAttribute('transform', `translate(${x} ${y})`);
        if (Math.hypot(x - lx, y - ly) < 12) return; lx = x; ly = y;
        fo.insertAdjacentHTML('beforeend', bub(x + (n * 7) % 23 - 11, y + (n * 11) % 21 - 10, (teeth ? 7 : 11) + (n * 5) % 9)); n++; if (n > 150) fo.firstChild.remove(), fo.firstChild.remove();
        L.forEach(g => { if (!g.st && near(g, x, y, 38) && --g.hp <= 0) catchG(g); });
      };
      const rinse = () => {
        const old = fo; old.classList.add('go'); fo = document.createElementNS('http://www.w3.org/2000/svg', 'g'); fo.setAttribute('class', 'VS-fo'); old.after(fo); n = 0; setTimeout(() => old.remove(), 1000);
        q('.VS-wa').classList.add('on'); setTimeout(() => pad.isConnected && q('.VS-wa').classList.remove('on'), 1000); G.sfx('star');
        L.forEach(g => { if (g.st === 1) { g.st = 2; el(g).classList.add('go'); } });
      };
      const some3 = g => { for (let k = 0; k < 4; k++) move(g.x + (k % 2 ? 13 : -13), g.y + (k > 1 ? 9 : -9)); };
      return c.make({
        key: teeth ? 'chai-rang' : 'cha-' + zs.join('-'), label: teeth ? 'Chải sạch răng trong và răng ngoài' : 'Xoa bọt rồi xả nước cho sạch tay',
        build(host, api) {
          L = spots.map((g, i) => ({ ...g, k: i, s: teeth ? 1 : 1.15 }));
          pad = padOf(W, H, teeth ? 600 : 490, `${teeth ? MOUTH : HAND}<g class="VS-gs"></g><g class="VS-fo"></g>${teeth ? `<g class="VS-br">${BRUSH}</g>` : `<g class="VS-wa"><path d="M60 -10H350V440H60Z" fill="#8fd0ff" opacity=".6"/><path d="M100 0V430M160 0V430M220 0V430M280 0V430M330 0V430" stroke="#fff" stroke-width="9" stroke-dasharray="60 30"/></g>`}`, api, move);
          fo = pad.querySelector('.VS-fo');
          const r = G.el('div', 'VS-row'); r.append(pad);
          if (!teeth) { const b = G.el('button', 'VS-tap', pic(TAP + `<path d="M59 40V92" stroke="#3f9cff" stroke-width="15" stroke-linecap="round"/>`)); b.setAttribute('aria-label', 'Vòi nước'); api.on(b, rinse); r.append(b); }
          host.append(r); start();
        },
        ready: () => n > 0 || L.some(g => g.st), check: () => { const a = L.find(g => !g.st); return a ? a.z : L.some(g => g.st === 1) ? 'nuoc' : true; },
        reset: start, wrong: () => { L.slice(0, -1).forEach(some3); if (!teeth) rinse(); },
        solve: async fast => { for (const g of L) { some3(g); if (!fast) await c.nap(320); } if (!teeth) { rinse(); if (!fast) await c.nap(900); } },
        ask: () => c.say(teeth ? P.rang : [P.rub, P.rinse]),
        explain: async r => { const b = L.filter(g => g.z === r && !g.st).map(el); b.forEach(e => { e.style.transform = 'scale(1.6)'; }); await c.say(P[r]); },
        after: () => c.say(teeth ? TEETH : [P.bye, WASH]),
      });
    };

    // 3. thí nghiệm hạt tiêu
    const tieu = () => {
      let pad, soap, ran, dip; const q = s => pad.querySelector(s), R = 140;
      const pep = k => pad.querySelectorAll('.VS-pp').forEach((e, i) => { const [x, y] = dot(k, i, R); e.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; });
      const fin = (x, y) => q('.VS-fi').setAttribute('transform', `translate(${x} ${y})`);
      const reset = () => { soap = ran = dip = false; q('.VS-sf').style.opacity = 0; pep('tan'); fin(430, 80); };
      const move = (x, y) => {
        fin(x, y);
        if (!soap && near({ x: 470, y: 290 }, x, y, 72)) { soap = true; q('.VS-sf').style.opacity = 1; G.sfx('pop'); }
        if (near({ x: 190, y: 200 }, x, y, 120)) { dip = true; if (soap && !ran) { ran = true; pep('xa'); G.sfx('star'); } }
      };
      return c.make({
        key: 'hat-tieu', label: 'Thí nghiệm hạt tiêu và xà phòng',
        build(host, api) {
          pad = padOf(580, 400, 650, `<circle cx="190" cy="200" r="172" fill="#ff9d5c" ${S} stroke-width="6"/><circle cx="190" cy="200" r="${R + 6}" fill="#bfe8ff" ${S}/><path d="M100 150Q120 110 160 96" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round"/><g transform="translate(190 200)">${'<circle class="VS-pp" r="6" fill="#3a2b2b"/>'.repeat(40)}</g><ellipse cx="470" cy="306" rx="84" ry="42" fill="#fff" ${S}/>${at(470, 288, 1.25, SOAP)}<g class="VS-fi"><path d="M10 14L96 112" stroke="${K}" stroke-width="46" stroke-linecap="round"/><path d="M10 14L96 112" stroke="${SKIN}" stroke-width="36" stroke-linecap="round"/><path d="M-2 4L10 -4L22 10L10 20Z" fill="#fff" opacity=".7"/><g class="VS-sf">${foam(8, 12, .9)}</g></g>`, api, move);
          host.append(pad); reset();
        },
        ready: () => dip, check: () => ran || 'plain', reset, wrong: () => move(190, 200),
        solve: async fast => { move(470, 288); if (!fast) await c.nap(900); move(190, 200); if (!fast) await c.nap(900); },
        ask: () => c.say([P.pep, P.pepAsk]), explain: () => c.say(P.pepNo), after: () => c.say(P.pepOk),
      });
    };
    const batNao = () => c.choice({
      key: 'bat-nao', label: 'Bát hạt tiêu nào đã chạm xà phòng', scene: G.el('div', 'K3-panel', `<div class="VS-ic">${pic(at(50, 54, 1.05, SOAP))}</div><div class="VS-ic">${pic('<circle cx="50" cy="52" r="46" fill="#ff9d5c" ' + S + '/><circle cx="50" cy="52" r="39" fill="#bfe8ff" ' + S + '/><text x="50" y="74" font-size="60" font-weight="900" text-anchor="middle" fill="' + K + '">?</text>')}</div>`),
      options: ['xa', 'tan', 'giua'].map(k => ({ k, ok: k === 'xa', cls: 'pic VS-w', html: card(bowl(k)) })),
      ask: () => c.say(P.bowl), explain: () => c.say(P.tan), after: () => c.say(P.pepOk),
    });

    // 4. che miệng, giờ đánh răng
    const hoQ = ks => () => c.choice({
      key: 'ho-' + ks.length, label: 'Khi ho che miệng thế nào', options: ks.map(k => ({ k, ok: k === 'khuyu', cls: 'pic VS-w', html: card(HO[k]) })),
      ask: () => c.say(P.ho), explain: o => c.say(o.k === 'ho' ? P.hoNo : P.hoTay), after: () => c.say(P.hoOk),
    });
    const gioQ = () => {
      const box = G.el('div', 'VS-grid'), T = GIO.map(([t, a, ok]) => ({ ok: !!ok, el: G.el('button', '', card(a, t)) })), mix = () => G.shuffle([...T]).forEach(t => box.append(t.el)); mix();
      return c.tap({ key: 'gio-rang', label: 'Hai lúc cần đánh răng', scene: box, targets: T, reshuffle: mix, ask: () => c.say(P.gio), explain: () => c.say(P.gioNo), after: () => c.say(P.gioOk) });
    };

    // 5. phân loại
    const half = (L, f, n, m) => [...some(L.filter(f), n), ...some(L.filter(x => !f(x)), m)];
    const tsQ = () => c.sort({
      key: 'truoc-sau', label: 'Rửa tay trước hay sau khi làm', bins: [{ id: 't', html: card(TAYSACH, 'Rửa trước') }, { id: 's', html: card(TAYBAN, 'Rửa sau') }],
      items: half(TS, x => x[2] === 't', 2, 3).map(([e, n, b]) => ({ html: card(e, n), bin: b, n })),
      ask: () => c.say(P.ts), show: i => c.say(dotted(i.n)), explain: i => c.say(P[i.bin]), after: () => c.say(WASH),
    });
    const khoeQ = () => c.sort({
      key: 'khoe-met', label: 'Việc làm cơ thể khoẻ hay mệt', bins: [{ id: 'k1', html: card('💪', 'Khoẻ') }, { id: 'k0', html: card('😫', 'Mệt') }],
      items: half(KHOE, x => x[2], 2, 2).map(([e, n, b]) => ({ html: card(e, n), bin: b ? 'k1' : 'k0', n })),
      ask: () => c.say(P.khoe), show: i => c.say(dotted(i.n)), explain: i => c.say(P[i.bin]),
    });

    // 6. xếp bước rửa tay
    const xep = ks => () => {
      const L = [...Z.long.slice(0, 2), Z.mong[1], Z.ke[0]].map(([x, y], i) => ({ x, y, k: i, s: 1.5 })), sc = G.el('div', 'VS-sm', `<svg viewBox="0 0 400 430">${HAND}${gs(L)}<g class="VS-fo"></g></svg>`), fo = sc.querySelector('.VS-fo');
      return c.order({
        key: 'xep-' + ks.length, label: `Xếp ${ks.length} bước rửa tay`, scene: sc, slots: ks.map(() => ''), slotSize: [108, 116],
        items: ks.map((k, i) => ({ k, pos: i, cls: 'VS-s', html: card(STEP[k].a) })),
        ask: () => c.say(P.xep),
        explain: (o, p) => { const k = ks[p]; return c.say(o.k === 'lau' ? P.wipe : p === 0 ? P.dry : k === 'xp' ? P.noSoap : o.k === 'ke' && k === 'long' ? P.palm : P.early); },
        brief: (o, p) => c.say(dotted(STEP[ks[p]].n)),
        placed: async o => {
          if (o.k === 'long' || o.k === 'cha') fo.innerHTML += foam(194, 300, 2.4); if (o.k === 'ke' || o.k === 'cha') fo.innerHTML += foam(140, 190, 1.4) + foam(210, 60, 1.4);
          if (o.k === 'xa') { fo.classList.add('go'); sc.querySelectorAll('.VS-g').forEach(e => e.classList.add('go')); }
          await c.say(dotted(STEP[o.k].n));
        },
        after: () => c.say(WASH),
      });
    };
    const quen = k => () => {
      const ks = ['uot', 'xp', 'cha', 'xa', 'lau'], box = G.el('div', 'K3-panel VS-st', ks.map(x => `<span data-k="${x}">${x === k ? '❓' : pic(STEP[x].a)}</span>`).join('')), sp = x => box.querySelector(`[data-k="${x}"]`);
      return c.choice({
        key: 'quen-' + k, label: 'Tìm bước rửa tay bị quên: ' + STEP[k].n.toLowerCase(), scene: box, options: [k, ...some(ks.filter(x => x !== k), 2)].map(x => ({ x, ok: x === k, cls: 'pic', html: card(STEP[x].a, STEP[x].n) })),
        ask: () => c.say(P.quen), explain: o => c.lit(sp(o.x), P.quenNo),
        after: async () => { sp(k).innerHTML = pic(STEP[k].a); await c.lit(sp(k), dotted(STEP[k].n)); },
      });
    };

    // 7. chỗ còn sót (nâng cao)
    const sot = () => {
      const D = { long: [[186, 306, 2]], ke1: [[186, 188], [138, 196, .8], [234, 192, .8]], ke2: [[298, 256]], m1: [[82, 112]], m2: [[142, 56]], m3: [[212, 34]], m4: [[280, 66]], m5: [[358, 222]], tay: [[198, 394, 1.2]] };
      const miss = G.shuffle([...some(['m1', 'm2', 'm3', 'm4', 'm5'], 1), ...some(['ke1', 'ke2'], 1), ...some(['long', 'm1', 'm5'], 3)]).filter((x, i, l) => l.indexOf(x) === i).slice(0, 3);
      const w = G.el('div', 'VS-hand', `<svg viewBox="0 0 400 430">${HAND}${[[102, 170], [150, 124], [208, 110], [264, 136]].map(p => foam(...p, .75)).join('')}</svg>`);
      const T = Object.entries(D).map(([k, L], i) => { const [x, y] = L[0], fm = `<svg viewBox="-35 -35 70 70">${L.map(([a, b, r = 1]) => foam(a - x, b - y, r)).join('')}</svg>`, ok = miss.includes(k), el = G.el('button', '', ok ? '' : fm); el.style.left = x / 4 + '%'; el.style.top = y / 4.3 + '%'; el.setAttribute('aria-label', 'Chỗ trên tay'); w.append(el); return { el, i, fm, ok }; });
      let f = 1;
      return c.tap({
        key: 'con-sot', label: 'Tìm chỗ trên tay chưa có bọt', scene: w, targets: T, reshuffle: () => { f = -f; w.style.transform = `scaleX(${f})`; },
        ask: () => c.say([P.sot, P.sotAsk]), explain: () => c.say(P.sotNo),
        found: async t => { t.el.innerHTML = `<svg viewBox="-25 -25 50 50"><g class="VS-g"><g>${germ(t.i)}</g></g></svg>`; await c.nap(650); t.el.innerHTML = t.fm; },
        after: () => c.say(P.sotOk),
      });
    };
    // 8. chọn lý do: mọi lời đáp đều là điều đúng, chỉ một lời hợp với câu hỏi
    const vi = k => () => {
      const W = WHY[k], ot = some(Object.keys(WHY).filter(x => x !== k && x !== W.x), 2);
      const read = async () => { for (const e of [...c.main.querySelectorAll('.K3-card')]) await c.lit(e, WHY[e._o.x].a); };
      return c.choice({
        key: 'vi-sao-' + k, label: W.q, scene: G.el('div', 'K3-panel', `<div class="VS-ic">${pic(W.s)}</div><span style="font-size:130px;line-height:1">❓</span>`),
        options: [k, ...ot].map(x => ({ x, ok: x === k, cls: 'pic VS-w', html: card(WHY[x].i) })),
        ask: async () => { await c.say(W.q); await read(); },
        explain: async (o, e) => { await c.say([WHY[o.x].a, P.other, W.q]); }, brief: () => c.say(W.a), after: e => c.lit(e, W.a),
      });
    };

    if (lv === 1) return [soi(one(['tay', 'bong'])), cha(['long', 'mong']), one([hoQ(['khuyu', 'ho']), gioQ]), khoeQ, tieu];
    if (lv === 2) return [xep(['uot', 'xp', 'cha', 'xa', 'lau']), cha(['long', 'ke', 'mong']), tsQ, one([tieu, batNao]), cha(['truoc', 'trong'], true), one([hoQ(['khuyu', 'ho', 'tay']), gioQ])];
    const [a, b] = some(Object.keys(WHY), 2);
    return [sot, xep(['uot', 'xp', 'long', 'ke', 'xa', 'lau']), vi(a), one([batNao, cha(['truoc', 'trong'], true)]), quen(one(['xp', 'cha', 'xa'])), vi(b)];
  }

  G.Q.add({
    id: 'vesinh', fresh: true, area: 'kh', skill: 'kh.suckhoe', trains: ['kh.giacquan', 'kn.kehoach'],
    title: 'Biệt Đội Đuổi Vi Khuẩn', icon: '🧼', who: '👩‍⚕️',
    story: h => `${h} ơi! Biệt đội cần con đuổi vi khuẩn đi.`,
    goals: ['Mình soi vi khuẩn rồi rửa sạch nhé.', 'Mình rửa tay, đánh răng thật kỹ nhé.', 'Thử thách khó đây! Con tìm chỗ còn sót nhé.'],
    end: P.end, css: CSS, bg: BG, rounds,
    lines: () => [...Object.values(P).filter(x => x !== P.end), WASH, TEETH, ...Object.values(STEP).map(s => dotted(s.n)), ...[...TS, ...KHOE].map(x => dotted(x[1])), ...Object.values(WHY).flatMap(w => [w.q, w.a])],
  });
})();

