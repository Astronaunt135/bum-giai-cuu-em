// ===== Bum Giải Cứu Em — TRẬN CUỐI ở Lâu Đài Trên Mây (finale.js) =====
// API: await G.finale.play(containerEl) -> {won:true} | {quit:true}
//   containerEl: div full màn hình (position fixed). finale tự vẽ, tự dọn sạch khi xong.
// 3D: 1 renderer three.js (trời, lâu đài, biển mây, Quái Mây) + 1 KID3D (Bum) = tối đa 2 WebGL context.
//     Miu (bạn bị nhốt), Bean (em, đánh cùng Bum) & Đốm: chụp ảnh 3D từ KID3D (lần lượt, 1 context tạm, huỷ ngay) rồi hiển thị dạng ảnh.
// Cốt truyện: Quái Mây nhốt bạn Miu (G.state.friendName) trong bong bóng; Bum + Bean (G.state.sibName) + Đốm cùng đánh.
// Không có window.THREE -> bản 2D (CSS + canvas), cùng diễn biến.
// Bong bóng câu hỏi: <button class="F-bub" data-ok="1"> cho đáp án đúng (để test tự chạm).
(function () {
  const G = (window.G = window.G || {});
  const PI = Math.PI, INK = '#2b2140';
  const rnd = (a, b) => a + Math.random() * (b - a);
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const lerp = (a, b, t) => a + (b - a) * t;
  const ease = t => (t = clamp(t, 0, 1), t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
  const outBack = t => { t = clamp(t, 0, 1); const c1 = 1.9, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
  const outCubic = t => 1 - Math.pow(1 - clamp(t, 0, 1), 3);
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const shuffle = a => (G.shuffle ? G.shuffle(a) : a.slice().sort(() => Math.random() - 0.5));
  const NUMW = () => G.NUM || ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín', 'mười', 'mười một', 'mười hai', 'mười ba', 'mười bốn', 'mười lăm', 'mười sáu', 'mười bảy', 'mười tám', 'mười chín', 'hai mươi'];

  // ------------------------------------------------------------------ câu thoại (đăng ký hết cho tts)
  const LET = ['e', 'ê', 'a', 'ă', 'â', 'o', 'ơ', 'u', 'ư'];
  const FAM = [['e', 'ê'], ['a', 'ă', 'â'], ['o', 'ơ'], ['u', 'ư']];
  const FEAT = { e: 'không có mũ', 'ê': 'có cái mũ nhọn', a: 'không có mũ', 'ă': 'đội mũ hình cái chén', 'â': 'có cái mũ nhọn', o: 'tròn xoe, không có râu', 'ơ': 'có cái râu nhỏ bên phải', u: 'không có râu', 'ư': 'có cái râu nhỏ bên phải' };
  function TXT() {
    const st = G.state || {}, h = st.heroName || 'Bum', s = st.sibName || 'Em', f = st.friendName || 'Miu';
    return {
      arrive: 'Lâu đài trên mây đây rồi!',
      boss1: `Hô hô hô! Tớ là Quái Mây! Bạn ${f} đang ở trong bong bóng của tớ!`,
      hero1: `Quái Mây ơi, thả bạn ${f} ra!`,
      sib1: `${s} cũng giúp anh ${h}!`,
      boss2: 'Muốn cứu thì đỡ bong bóng của tớ đây! Hô hô!',
      howto: `${h} và ${s} ơi, nghe kỹ rồi chạm vào bong bóng đúng để bắn tia sáng nhé!`,
      qL: l => `Chạm vào chữ ${l}!`,
      qN: n => `Chạm vào số ${NUMW()[n]}!`,
      bossHit: 'Hô hô! Trúng rồi nhé! Tớ hồi thêm một tim!',
      oops: 'Ối, sai rồi! Mình cùng xem lại nhé.',
      feat: l => `Chữ ${l} ${FEAT[l]}.`,
      feat2: l => `Còn chữ ${l} thì ${FEAT[l]}.`,
      countUp: 'Mình cùng đếm nhé!',
      count: n => `Số ${NUMW()[n]}: ${NUMW().slice(1, n + 1).join(', ')}.`,
      retry: 'Mình thử lại nhé!',
      lose: 'Ôi! Quái Mây thắng rồi! Mình nghe kỹ rồi thử lại nhé.',
      again: 'Cố lên! Mình đánh lại nào!',
      sibHelp: `${s} tung lấp lánh nè!`,
      ouch: ['Ui da! Nhột quá!', 'Ối ối! Trúng tớ rồi!', 'Hứ! Tớ vẫn còn khoẻ lắm!', 'Ái chà! Tớ sắp hết sức rồi!'],
      final: `Tung siêu chưởng nào! ${s} và Đốm cũng giúp sức!`,
      sorry: 'Ôi, cậu giỏi quá! Tớ xin lỗi, tớ chỉ muốn có bạn chơi cùng thôi.',
      thanks: `Cảm ơn ${h} và ${s}!`,
      highfive: 'Đập tay nào! Mình thắng rồi!',
      saved: `Bạn ${f} được cứu rồi! ${h} và ${s} là siêu anh hùng!`,
      join: 'Quái Mây ơi, cậu chơi cùng tụi mình nhé!',
      friends: 'Từ nay mình cùng chơi và cùng học nhé!',
      tapStar: 'Chạm vào ngôi sao để về nhà nhé!',
    };
  }
  function phrases() {
    const t = TXT(), out = [t.arrive, t.boss1, t.hero1, t.sib1, t.boss2, t.howto, ...LET.map(t.qL)];
    for (let n = 1; n <= 20; n++) out.push(t.qN(n));
    out.push(t.bossHit, t.oops, ...LET.map(t.feat), ...LET.map(t.feat2), t.countUp, t.retry, t.lose, t.again);
    for (let n = 1; n <= 20; n++) out.push(t.count(n));
    out.push(t.sibHelp, ...t.ouch, t.final, t.sorry, t.thanks, t.highfive, t.saved, t.join, t.friends, t.tapStar);
    return out;
  }
  if (G.addPhrases) G.addPhrases(phrases, 'bum');

  // ------------------------------------------------------------------ CSS
  const CSS = `
.F-root{position:absolute;inset:0;overflow:hidden;background:linear-gradient(#2e1f5e,#8a5cc9 55%,#ff9ec4);touch-action:none;user-select:none;-webkit-user-select:none;font-family:"Baloo 2","Nunito",system-ui,sans-serif;color:${INK}}
.F-shk{position:absolute;inset:0;will-change:transform}
.F-gl{position:absolute;inset:0;width:100%;height:100%;display:block;z-index:0}
.F-fx{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:6}
.F-chr{position:absolute;z-index:3;pointer-events:none;display:flex;align-items:flex-end;justify-content:center}
.F-chr img,.F-emi img{max-width:100%;max-height:100%;display:block;filter:drop-shadow(0 8px 6px rgba(43,33,64,.35))}
.F-chr svg,.F-emi svg{height:100%;width:auto;max-width:100%}
.F-emo{font-size:120px;line-height:1}
.F-bum{position:absolute;z-index:4}
.F-bum.F-2d{display:flex;align-items:flex-end;justify-content:center}
.F-bum.F-2d>div{height:100%;display:flex;align-items:flex-end;justify-content:center}
.F-shadow{position:absolute;z-index:2;border-radius:50%;background:radial-gradient(closest-side,rgba(43,33,64,.35),rgba(43,33,64,0));pointer-events:none}
.F-em{position:absolute;left:0;top:0;z-index:3;pointer-events:none;will-change:transform}
.F-emi{position:absolute;left:12%;right:12%;top:10%;bottom:6%;display:flex;align-items:flex-end;justify-content:center}
.F-emi.F-wig{animation:F-wig 1.6s ease-in-out infinite}
.F-ebub{position:absolute;inset:0;border-radius:50%;background:radial-gradient(circle at 30% 24%,rgba(255,255,255,.95) 0 5%,rgba(255,255,255,0) 13%),radial-gradient(circle closest-side,rgba(200,235,255,.10) 0 66%,rgba(190,150,255,.38) 84%,rgba(255,255,255,.92) 95%,rgba(255,255,255,0) 100%);box-shadow:0 0 44px 6px rgba(215,180,255,.75);z-index:2}
.F-ebub::after,.F-bub::after{content:'';position:absolute;inset:0;border-radius:50%;background:conic-gradient(from 0deg,rgba(255,80,200,.55),rgba(80,220,255,.55),rgba(255,240,90,.5),rgba(120,255,150,.5),rgba(255,80,200,.55));-webkit-mask:radial-gradient(circle closest-side,transparent 80%,#000 93%,transparent 100%);mask:radial-gradient(circle closest-side,transparent 80%,#000 93%,transparent 100%);animation:F-rot 4s linear infinite;pointer-events:none}
.F-ebub.F-wob{animation:F-wob .5s ease-in-out infinite}
.F-bub{position:absolute;left:0;top:0;width:var(--s);height:var(--s);margin:calc(var(--s) / -2) 0 0 calc(var(--s) / -2);border-radius:50%;padding:0;border:0;background:radial-gradient(circle closest-side,hsla(var(--h),100%,80%,.30) 0 60%,hsla(var(--h),100%,62%,.72) 84%,hsla(var(--h),100%,93%,.98) 95%,hsla(var(--h),100%,60%,0) 100%);box-shadow:0 0 36px 10px hsla(var(--h),100%,64%,.8),inset 0 -14px 34px hsla(var(--h),90%,40%,.45);display:flex;align-items:center;justify-content:center;will-change:transform;z-index:5;touch-action:none;cursor:pointer;transition:opacity .3s,filter .3s}
.F-bub::before{content:'';position:absolute;left:17%;top:11%;width:32%;height:21%;border-radius:50%;background:radial-gradient(closest-side,rgba(255,255,255,.95),rgba(255,255,255,0));transform:rotate(-32deg);pointer-events:none}
.F-bub>span{position:relative;font-size:calc(var(--s) * .58);font-weight:900;line-height:1;color:#fff;margin-top:-6%;pointer-events:none;
 text-shadow:4px 0 0 ${INK},-4px 0 0 ${INK},0 4px 0 ${INK},0 -4px 0 ${INK},3px 3px 0 ${INK},-3px 3px 0 ${INK},3px -3px 0 ${INK},-3px -3px 0 ${INK},0 7px 0 ${INK},0 0 22px hsla(var(--h),100%,60%,1)}
.F-bub>span.F-n2{font-size:calc(var(--s) * .5)}
.F-bub.g-locked{opacity:.82;filter:saturate(.55) brightness(.92)}
.F-bub.F-dim{opacity:.28;filter:grayscale(.8)}
.F-bub.F-hint{animation:F-hint .55s ease-in-out infinite alternate}
.F-bub.F-pop{opacity:0;transition:opacity .25s}
.F-hand{position:absolute;right:-14%;bottom:-26%;font-size:calc(var(--s) * .5);animation:F-tap .6s ease-in-out infinite;pointer-events:none;filter:drop-shadow(0 4px 2px rgba(0,0,0,.3))}
.F-hp{position:absolute;top:16px;left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:8px;z-index:8;padding:8px 20px 8px 10px;border-radius:50px;background:rgba(43,33,64,.5);box-shadow:0 0 0 4px rgba(255,255,255,.55),0 8px 20px rgba(0,0,0,.25);transition:opacity .5s}
.F-hp canvas{width:76px;height:70px;display:block}
.F-hp svg{width:60px;height:56px;display:block;transition:transform .2s,opacity .4s;filter:drop-shadow(0 3px 0 rgba(0,0,0,.25))}
.F-hp svg.F-lost{animation:F-lost .6s ease-out forwards}
.F-pow{position:absolute;z-index:8;font-weight:900;font-size:112px;line-height:1;color:#ffe14d;white-space:nowrap;pointer-events:none;animation:F-pow 1s ease-out forwards;
 text-shadow:6px 0 0 ${INK},-6px 0 0 ${INK},0 6px 0 ${INK},0 -6px 0 ${INK},4px 4px 0 ${INK},-4px 4px 0 ${INK},4px -4px 0 ${INK},-4px -4px 0 ${INK},0 12px 0 #ff7a2f,0 0 40px #fff}
.F-combo{position:absolute;z-index:8;font-weight:900;font-size:76px;color:#fff;white-space:nowrap;pointer-events:none;animation:F-pow 1.2s ease-out forwards;
 text-shadow:5px 0 0 #ff3d7f,-5px 0 0 #ff3d7f,0 5px 0 #ff3d7f,0 -5px 0 #ff3d7f,4px 4px 0 #ff3d7f,-4px 4px 0 #ff3d7f,4px -4px 0 #ff3d7f,-4px -4px 0 #ff3d7f,0 10px 0 ${INK}}
.F-flash{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none;z-index:9}
.F-fade{position:absolute;inset:0;background:#fffaf0;opacity:0;pointer-events:none;z-index:12;transition:opacity .6s}
.F-title{position:absolute;top:12%;left:0;right:0;text-align:center;font-size:88px;font-weight:900;color:#fff;z-index:9;pointer-events:none;animation:F-title 4.2s ease-out forwards;
 text-shadow:6px 0 0 #7b4dd6,-6px 0 0 #7b4dd6,0 6px 0 #7b4dd6,0 -6px 0 #7b4dd6,4px 4px 0 #7b4dd6,-4px 4px 0 #7b4dd6,4px -4px 0 #7b4dd6,-4px -4px 0 #7b4dd6,0 12px 0 ${INK},0 0 50px #ffd6ff}
.F-title small{display:block;font-size:110px;line-height:1.1}
.F-home{position:absolute;left:14px;top:14px;width:88px;height:88px;border-radius:50%;font-size:44px;background:rgba(255,250,240,.92);z-index:11;box-shadow:0 6px 0 rgba(0,0,0,.22);display:flex;align-items:center;justify-content:center;padding:0;border:0}
.F-end{position:absolute;width:190px;height:190px;margin:-95px 0 0 -95px;border-radius:50%;font-size:116px;line-height:1;background:radial-gradient(circle at 40% 35%,#fffbe0,#ffd23f 55%,#ff9f43);box-shadow:0 0 0 10px #fff,0 0 90px 30px #ffd23f;z-index:11;border:0;padding:0;display:flex;align-items:center;justify-content:center;animation:F-endp .8s ease-in-out infinite alternate}
.F-load{position:absolute;left:50%;bottom:9%;transform:translateX(-50%);font-size:70px;z-index:9;animation:F-tap .8s ease-in-out infinite}
.F-b2{position:absolute;left:0;top:0;z-index:1;will-change:transform;pointer-events:none}
.F-b2 i{position:absolute;border-radius:50%;display:block}
.F-b2 canvas{position:absolute;display:block}
.F-b2 b{position:absolute;display:block;line-height:1}
.F-bg2{position:absolute;inset:0;z-index:0;overflow:hidden}
.F-bg2 .F-sun{position:absolute;inset:0;background:linear-gradient(#5ec8ff,#a8e6ff 55%,#fff1c1);opacity:0;transition:opacity 3s}
.F-bg2 i{position:absolute;border-radius:50%;background:radial-gradient(circle at 40% 35%,#fff,#f1eaff 60%,#d7c9ff);box-shadow:0 0 0 0 transparent}
.F-bg2 em{position:absolute;width:4px;height:4px;border-radius:50%;background:#fff;animation:F-tw 1.6s ease-in-out infinite alternate}
@keyframes F-rot{to{transform:rotate(360deg)}}
@keyframes F-wob{0%,100%{transform:scale(1.06,.94)}50%{transform:scale(.94,1.06)}}
@keyframes F-wig{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg) translateY(-4%)}}
@keyframes F-hint{from{box-shadow:0 0 0 6px #fff,0 0 40px 14px #ffd23f;filter:brightness(1.05)}to{box-shadow:0 0 0 14px #fff6a8,0 0 90px 36px #ffd23f;filter:brightness(1.3)}}
@keyframes F-tap{0%,100%{transform:translate(0,0)}50%{transform:translate(-8%,-14%)}}
@keyframes F-lost{0%{transform:scale(1)}35%{transform:scale(1.6) rotate(-14deg)}100%{transform:scale(.8);opacity:.28;filter:grayscale(1)}}
@keyframes F-pow{0%{transform:translate(-50%,-50%) scale(.2) rotate(-22deg);opacity:0}18%{transform:translate(-50%,-50%) scale(1.3) rotate(-8deg);opacity:1}36%{transform:translate(-50%,-50%) scale(1) rotate(-6deg)}78%{opacity:1}100%{transform:translate(-50%,-90%) scale(1.05) rotate(-4deg);opacity:0}}
@keyframes F-title{0%{transform:scale(.3);opacity:0}14%{transform:scale(1.12);opacity:1}24%{transform:scale(1)}82%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(1.1) translateY(-30px)}}
@keyframes F-endp{from{transform:scale(1) rotate(-6deg)}to{transform:scale(1.12) rotate(6deg)}}
@keyframes F-jump{0%,100%{transform:translateY(0) scale(1,1)}15%{transform:translateY(0) scale(1.1,.88)}50%{transform:translateY(-22%) scale(.94,1.08)}85%{transform:translateY(0) scale(1.08,.92)}}
@keyframes F-br{0%,100%{transform:scale(1,1)}50%{transform:scale(1.02,.975)}}
.F-idle>img,.F-idle>svg{transform-origin:50% 100%;animation:F-br 2.2s ease-in-out infinite}
.F-team{position:absolute;left:116px;top:20px;display:flex;gap:6px;z-index:8;padding:8px 14px;border-radius:50px;background:rgba(255,250,240,.85);box-shadow:0 6px 0 rgba(0,0,0,.18)}
.F-team svg{width:58px;height:54px;display:block}
.F-team svg.F-lost{animation:F-lost .7s ease-out forwards}
.F-hp svg.F-heal{animation:F-heal .7s ease-out}
@keyframes F-heal{0%{transform:scale(.3)}50%{transform:scale(1.5)}100%{transform:scale(1)}}
.F-knock{animation:F-knock .8s ease-out}
@keyframes F-knock{0%{transform:none}15%{transform:translateX(-46px) rotate(-10deg)}35%{transform:translateX(-30px) rotate(-6deg)}100%{transform:none}}
.F-minus{position:absolute;z-index:8;font-weight:900;font-size:64px;color:#fff;white-space:nowrap;pointer-events:none;animation:F-pow 1.4s ease-out forwards;text-shadow:4px 0 0 #e8473f,-4px 0 0 #e8473f,0 4px 0 #e8473f,0 -4px 0 #e8473f,3px 3px 0 #e8473f,-3px 3px 0 #e8473f,0 8px 0 ${INK}}
.F-exp{position:absolute;left:50%;top:50%;transform:translate(-50%,-56%);z-index:9;background:rgba(255,250,240,.96);border-radius:40px;padding:26px 40px;box-shadow:0 0 0 8px #fff,0 16px 40px rgba(43,33,64,.35);display:flex;align-items:center;gap:44px;animation:F-in .35s ease-out}
@keyframes F-in{from{transform:translate(-50%,-56%) scale(.4);opacity:0}to{transform:translate(-50%,-56%) scale(1);opacity:1}}
.F-exp .F-big{font-size:210px;font-weight:900;line-height:1;color:#2e9d45;position:relative;text-shadow:0 6px 0 rgba(0,0,0,.12)}
.F-exp .F-big.F-no{font-size:130px;color:#b9b0c9}
.F-exp .F-big i{position:absolute;right:-44px;bottom:6px;font-style:normal;font-size:64px}
.F-exp .F-dots{display:grid;grid-template-columns:repeat(5,52px);gap:12px}
.F-exp .F-dots b{width:52px;height:52px;border-radius:50%;background:#e6def5;box-shadow:inset 0 -5px 0 rgba(0,0,0,.08);transition:transform .2s,background .2s}
.F-exp .F-dots b.on{background:radial-gradient(circle at 35% 30%,#fff6b0,#ffb300);transform:scale(1.15)}
.F-lose{position:absolute;inset:0;z-index:13;background:rgba(43,33,64,.55);display:flex;align-items:center;justify-content:center;animation:F-fd .4s}
@keyframes F-fd{from{opacity:0}}
.F-lose>div{background:#fffaf0;border-radius:44px;padding:30px 50px;text-align:center;box-shadow:0 0 0 10px #fff,0 20px 50px rgba(0,0,0,.4);animation:F-in2 .45s ease-out}
@keyframes F-in2{from{transform:scale(.4)}to{transform:scale(1)}}
.F-lose canvas{width:200px;height:182px;display:block;margin:0 auto}
.F-lose h2{margin:6px 0 20px;font-size:52px;font-weight:900;color:#7b4dd6}
.F-lose .F-row{display:flex;gap:40px;justify-content:center}
.F-lose button{width:170px;height:170px;border-radius:50%;font-size:90px;border:0;padding:0;box-shadow:0 8px 0 rgba(0,0,0,.2);display:flex;align-items:center;justify-content:center}
.F-lose .F-again{background:radial-gradient(circle at 40% 35%,#c6ffb8,#5cc54a);animation:F-endp .8s ease-in-out infinite alternate}
.F-lose .F-quit{background:#fff;width:130px;height:130px;font-size:62px;align-self:center}
@keyframes F-tw{from{opacity:.2}to{opacity:1}}
.F-jump{animation:F-jump .55s ease-in-out}
.F-jump2{animation:F-jump .55s ease-in-out 3}
`;
  function injectCSS() {
    if (document.getElementById('F-css')) return;
    const s = document.createElement('style'); s.id = 'F-css'; s.textContent = CSS; document.head.appendChild(s);
  }

  // ------------------------------------------------------------------ âm thanh (WebAudio, không cần file)
  function makeAudio() {
    const on = !G.MUTE;
    const musicOn = on && (!G.LS || G.LS.get('music', true) !== false);
    let ac = null, master, sfxBus, musBus, noiseBuf, timer = null, step = 0, nextT = 0, mode = 'intro', dead = false;
    function init() {
      if (!on || ac || dead) return ac;
      try {
        ac = new (window.AudioContext || window.webkitAudioContext)();
        master = ac.createGain(); master.gain.value = 0.9; master.connect(ac.destination);
        sfxBus = ac.createGain(); sfxBus.gain.value = 0.55; sfxBus.connect(master);
        musBus = ac.createGain(); musBus.gain.value = 0; musBus.connect(master);
        const n = ac.sampleRate; noiseBuf = ac.createBuffer(1, n, n); const d = noiseBuf.getChannelData(0);
        for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
        if (ac.state === 'suspended') ac.resume().catch(() => { });
      } catch (e) { ac = null; }
      return ac;
    }
    const m2f = m => 440 * Math.pow(2, (m - 69) / 12);
    function osc(type, f0, f1, dur, vol, at, bus, attack = 0.008) {
      const t = at != null ? at : ac.currentTime;
      const o = ac.createOscillator(), g = ac.createGain(); o.type = type;
      o.frequency.setValueAtTime(f0, t); if (f1) o.frequency.exponentialRampToValueAtTime(f1, t + dur);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + attack); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g).connect(bus || sfxBus); o.start(t); o.stop(t + dur + 0.05);
      return o;
    }
    function noise(dur, vol, ftype, f0, f1, at, bus, q = 1) {
      const t = at != null ? at : ac.currentTime;
      const s = ac.createBufferSource(); s.buffer = noiseBuf; s.loop = true;
      const f = ac.createBiquadFilter(); f.type = ftype; f.Q.value = q; f.frequency.setValueAtTime(f0, t); if (f1) f.frequency.exponentialRampToValueAtTime(f1, t + dur);
      const g = ac.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      s.connect(f).connect(g).connect(bus || sfxBus); s.start(t, Math.random() * 0.5); s.stop(t + dur + 0.05);
    }
    const S = {
      pop() { osc('sine', 500, 1400, 0.09, 0.35); noise(0.05, 0.12, 'highpass', 3000, 0, null); },
      boing() { const t = ac.currentTime; const o = ac.createOscillator(), g = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(220, t); o.frequency.exponentialRampToValueAtTime(420, t + 0.12); o.frequency.exponentialRampToValueAtTime(260, t + 0.45); l.frequency.value = 18; lg.gain.value = 40; l.connect(lg).connect(o.frequency); g.gain.setValueAtTime(0.3, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.5); o.connect(g).connect(sfxBus); o.start(t); l.start(t); o.stop(t + 0.55); l.stop(t + 0.55); },
      whoosh() { noise(0.5, 0.22, 'bandpass', 400, 2400, null, null, 2); },
      throwIt() { noise(0.4, 0.15, 'bandpass', 900, 300, null, null, 3); osc('triangle', 300, 600, 0.25, 0.12); },
      spawn(i) { osc('triangle', 700 + i * 180, 1100 + i * 220, 0.12, 0.18, ac.currentTime + i * 0.22); },
      charge(d = 0.5) { osc('sawtooth', 180, 1400, d, 0.09); osc('sine', 360, 2200, d, 0.15); noise(d, 0.06, 'bandpass', 600, 5000, null, null, 4); },
      zap(big) { const d = big ? 1.3 : 0.6; osc('square', 1600, 300, d * 0.6, 0.12); osc('sawtooth', 900, 120, d, 0.12); noise(d, 0.2, 'lowpass', 6000, 400, null); },
      boom(big) { const d = big ? 1.4 : 0.6; osc('sine', 160, 35, d, 0.75); osc('triangle', 90, 30, d, 0.35); noise(d * 0.8, big ? 0.6 : 0.4, 'lowpass', 2500, 120, null); },
      sparkle() { const t = ac.currentTime; [1568, 2093, 2637, 3136, 2637, 3520].forEach((f, i) => osc('triangle', f, 0, 0.18, 0.09, t + i * 0.06)); },
      chime() { const t = ac.currentTime; [784, 988, 1175, 1568].forEach((f, i) => osc('triangle', f, 0, 0.22, 0.14, t + i * 0.07)); },
      laugh() { const t = ac.currentTime; for (let i = 0; i < 4; i++) osc('square', 260 - i * 18, 200 - i * 18, 0.12, 0.06, t + i * 0.15); },
      poof() { noise(0.9, 0.35, 'lowpass', 1800, 200, null); osc('sine', 500, 90, 0.8, 0.3); },
      bubblePop() { osc('sine', 300, 1800, 0.12, 0.4); noise(0.12, 0.3, 'highpass', 2000, 0, null); },
      firework() { const t = ac.currentTime; osc('sine', 300, 1200, 0.35, 0.05, t); noise(0.5, 0.25, 'lowpass', 3000, 300, t + 0.35); for (let i = 0; i < 6; i++) noise(0.04, 0.12, 'highpass', 5000, 0, t + 0.45 + Math.random() * 0.5); },
      fanfare() { const t = ac.currentTime + 0.05; [[72, 0], [76, 0.14], [79, 0.28], [84, 0.42], [79, 0.7], [84, 0.84]].forEach(([m, d]) => { osc('square', m2f(m), 0, 0.3, 0.06, t + d); osc('triangle', m2f(m - 12), 0, 0.35, 0.12, t + d); }); },
      thud() { osc('sine', 120, 50, 0.25, 0.4); },
    };
    // ---- nhạc nền: hành khúc dễ thương (thủ tục)
    const BPM = 132, SP = 60 / BPM / 4;
    const PROG = { fight: [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]], win: [[48, 52, 55], [55, 59, 62], [57, 60, 64], [53, 57, 60]] };
    const MEL = {
      fight: [69, 0, 72, 74, 76, 0, 74, 72, 69, 0, 72, 0, 77, 76, 74, 0, 72, 0, 76, 79, 76, 0, 74, 72, 74, 0, 71, 0, 67, 69, 71, 74],
      win: [72, 76, 79, 84, 0, 79, 84, 0, 79, 0, 83, 86, 0, 83, 79, 0, 81, 0, 84, 88, 84, 0, 81, 0, 77, 81, 84, 89, 88, 86, 84, 0],
    };
    function tick() {
      if (!ac || dead) return;
      const duck = (G.isSpeaking && G.isSpeaking()) ? 0.38 : 1;
      musBus.gain.setTargetAtTime((mode === 'intro' ? 0.5 : 0.62) * duck, ac.currentTime, 0.15);
      while (nextT < ac.currentTime + 0.12) {
        const s = step % 64, bar = Math.floor(s / 16), b16 = s % 16, prog = PROG[mode === 'win' ? 'win' : 'fight'][bar];
        const t = nextT;
        // trống
        if (b16 % 4 === 0 && (mode !== 'intro' || b16 === 0)) osc('sine', 150, 40, 0.18, 0.5, t, musBus, 0.002);
        if (mode !== 'intro' && (b16 === 4 || b16 === 12)) noise(0.12, 0.18, 'bandpass', 1800, 900, t, musBus, 0.8);
        if (mode !== 'intro' && b16 % 2 === 1) noise(0.03, 0.05, 'highpass', 7000, 0, t, musBus);
        // bass
        if (b16 % 2 === 0) osc('triangle', m2f(prog[0] - 12 + (b16 % 4 === 2 ? 12 : 0)), 0, SP * 1.8, 0.2, t, musBus);
        // arp
        if (mode !== 'intro' || b16 % 2 === 0) osc('triangle', m2f(prog[b16 % 3] + 12), 0, SP * 0.9, 0.035, t, musBus);
        // giai điệu (nốt móc đơn)
        if (mode !== 'intro' && b16 % 2 === 0) { const m = MEL[mode === 'win' ? 'win' : 'fight'][(s / 2) | 0]; if (m) { osc('square', m2f(m), 0, SP * 1.7, 0.035, t, musBus); osc('sine', m2f(m + 12), 0, SP * 1.2, 0.03, t, musBus); } }
        // pad đầu ô nhịp
        if (b16 === 0) prog.forEach(n => osc('sine', m2f(n), 0, SP * 15, 0.03, t, musBus, 0.25));
        nextT += SP; step++;
      }
    }
    return {
      init,
      sfx(n, a) { if (!init()) return; try { S[n] && S[n](a); } catch (e) { } },
      music(m) {
        mode = m || 'fight';
        if (!musicOn || !init()) return;
        if (!timer) { nextT = ac.currentTime + 0.1; step = 0; timer = setInterval(tick, 40); }
        if (m === 'win') step = 0;
      },
      dispose() {
        dead = true; clearInterval(timer); timer = null;
        if (ac) { try { musBus.gain.setTargetAtTime(0, ac.currentTime, 0.1); } catch (e) { } const a = ac; setTimeout(() => { try { a.close(); } catch (e) { } }, 400); }
        ac = null;
      },
    };
  }

  // ------------------------------------------------------------------ mặt Quái Mây (canvas, dùng cho cả 3D và 2D)
  const BODY = '#a99bd6', BODY_D = '#8677b8', BODY_L = '#c9bfec';
  function ellp(x, cx, cy, rx, ry, fill, stroke, lw, rot = 0) {
    x.beginPath(); x.ellipse(cx, cy, Math.max(0.1, rx), Math.max(0.1, ry), rot, 0, PI * 2);
    if (fill) { x.fillStyle = fill; x.fill(); } if (stroke) { x.strokeStyle = stroke; x.lineWidth = lw; x.stroke(); }
  }
  function drawBossFace(c, mood, look, body) {
    const x = c.getContext('2d'), w = c.width, h = c.height, s = w / 768;
    const U = u => u * w, V = v => v * h;
    x.clearRect(0, 0, w, h); x.lineCap = 'round'; x.lineJoin = 'round';
    const lx = clamp(look[0], -1, 1), ly = clamp(look[1], -1, 1);
    // má hồng
    const bl = mood === 'sorry' || mood === 'happy' ? 0.8 : mood === 'blow' ? 0.75 : 0.5;
    x.globalAlpha = bl;
    const cr = mood === 'blow' ? 1.35 : 1;
    ellp(x, U(0.15), V(0.62), 72 * s * cr, 44 * s * cr, '#ff8fc8'); ellp(x, U(0.85), V(0.62), 72 * s * cr, 44 * s * cr, '#ff8fc8');
    x.globalAlpha = 1;
    const E = [[0.32, 0.4, 1], [0.68, 0.4, -1]], rx = 96 * s, ry = 114 * s, lw = 13 * s;
    for (let i = 0; i < 2; i++) {
      const [eu, ev, sd] = E[i], cx = U(eu), cy = V(ev);
      if (mood === 'laugh' || mood === 'happy') {
        x.strokeStyle = INK; x.lineWidth = 20 * s; x.beginPath(); x.moveTo(cx - 64 * s, cy + 22 * s); x.quadraticCurveTo(cx, cy - 66 * s, cx + 64 * s, cy + 22 * s); x.stroke();
      } else if (mood === 'ouch') {
        x.strokeStyle = INK; x.lineWidth = 20 * s; x.beginPath();
        x.moveTo(cx - sd * 56 * s, cy - 48 * s); x.lineTo(cx + sd * 40 * s, cy); x.lineTo(cx - sd * 56 * s, cy + 48 * s); x.stroke();
      } else if (mood === 'dizzy') {
        ellp(x, cx, cy, rx, ry, '#fff', INK, lw);
        x.strokeStyle = INK; x.lineWidth = 11 * s; x.beginPath();
        for (let a = 0; a < PI * 6; a += 0.2) { const r = a * 4.2 * s; x.lineTo(cx + Math.cos(a * sd + look[0] * 3) * r, cy + Math.sin(a * sd + look[0] * 3) * r * 1.1); }
        x.stroke();
      } else {
        ellp(x, cx, cy, rx, ry, '#fff', INK, lw);
        const big = mood === 'sorry' ? 1.45 : 1;
        const pr = (i === 0 ? 40 : 50) * s * big;           // mắt to nhỏ khác nhau = ngộ nghĩnh
        const px = cx + lx * (rx - pr - 14 * s) * 0.85, py = cy + ly * (ry - pr - 14 * s) * 0.7 + (mood === 'sorry' ? 10 * s : 0);
        ellp(x, px, py, pr, pr * 1.06, mood === 'sorry' ? '#3a2463' : '#1a1230');
        ellp(x, px - pr * 0.38, py - pr * 0.42, pr * 0.36, pr * 0.36, '#fff');
        ellp(x, px + pr * 0.34, py + pr * 0.36, pr * 0.16, pr * 0.16, '#fff');
        if (mood === 'sorry') { ellp(x, px + pr * 0.42, py - pr * 0.2, pr * 0.14, pr * 0.14, '#fff'); }
      }
      // lông mày
      x.strokeStyle = INK; x.lineWidth = 17 * s; x.beginPath();
      const by = cy - ry - 40 * s;
      if (mood === 'sorry') { x.moveTo(cx - 60 * s, by + sd * -6 * s + 18 * s); x.quadraticCurveTo(cx, by + 8 * s, cx + 60 * s, by - sd * -6 * s + 18 * s); }
      else if (mood === 'blow') { x.moveTo(cx - 64 * s, by + (sd > 0 ? 0 : 34) * s); x.lineTo(cx + 64 * s, by + (sd > 0 ? 34 : 0) * s); }
      else if (mood === 'ouch' || mood === 'dizzy') { x.moveTo(cx - 56 * s, by - 6 * s); x.quadraticCurveTo(cx, by - 40 * s, cx + 56 * s, by - 6 * s); }
      else { x.moveTo(cx - 60 * s, by + 4 * s); x.quadraticCurveTo(cx, by - 34 * s, cx + 60 * s, by + (i ? 10 : -4) * s); }
      x.stroke();
    }
    // miệng
    const mx = U(0.5), my = V(0.74), red = '#7a2347', pink = '#ff8fb1';
    x.lineWidth = 13 * s; x.strokeStyle = INK;
    if (mood === 'laugh') {
      x.beginPath(); x.moveTo(mx - 170 * s, my - 40 * s); x.quadraticCurveTo(mx, my - 10 * s, mx + 170 * s, my - 40 * s); x.quadraticCurveTo(mx + 120 * s, my + 160 * s, mx, my + 160 * s); x.quadraticCurveTo(mx - 120 * s, my + 160 * s, mx - 170 * s, my - 40 * s); x.closePath();
      x.fillStyle = red; x.fill(); x.save(); x.clip(); ellp(x, mx + 20 * s, my + 130 * s, 90 * s, 50 * s, pink); x.fillStyle = '#fff'; x.fillRect(mx - 70 * s, my - 40 * s, 52 * s, 44 * s); x.fillRect(mx + 18 * s, my - 40 * s, 52 * s, 44 * s); x.restore(); x.stroke();
    } else if (mood === 'blow' || mood === 'dizzy') {
      ellp(x, mx, my + 20 * s, (mood === 'blow' ? 34 : 46) * s, (mood === 'blow' ? 40 : 56) * s, red, INK, lw); ellp(x, mx, my + 40 * s, 20 * s, 12 * s, pink);
    } else if (mood === 'ouch') {
      x.beginPath(); x.moveTo(mx - 110 * s, my + 30 * s);
      for (let i = 0; i <= 8; i++) x.lineTo(mx - 110 * s + i * 27.5 * s, my + 30 * s + (i % 2 ? -26 : 14) * s);
      x.stroke();
      // giọt mồ hôi
      x.fillStyle = '#8fdcff'; x.beginPath(); const tx = U(0.9), ty = V(0.22);
      x.moveTo(tx, ty - 44 * s); x.quadraticCurveTo(tx - 32 * s, ty + 12 * s, tx, ty + 24 * s); x.quadraticCurveTo(tx + 32 * s, ty + 12 * s, tx, ty - 44 * s); x.fill(); x.lineWidth = 8 * s; x.stroke();
    } else if (mood === 'sorry') {
      x.beginPath(); x.moveTo(mx - 60 * s, my + 10 * s); x.quadraticCurveTo(mx - 30 * s, my + 40 * s, mx, my + 18 * s); x.quadraticCurveTo(mx + 30 * s, my + 40 * s, mx + 60 * s, my + 10 * s); x.stroke();
    } else if (mood === 'happy') {
      x.beginPath(); x.moveTo(mx - 110 * s, my - 10 * s); x.quadraticCurveTo(mx, my + 120 * s, mx + 110 * s, my - 10 * s); x.quadraticCurveTo(mx, my + 20 * s, mx - 110 * s, my - 10 * s); x.closePath(); x.fillStyle = red; x.fill(); x.save(); x.clip(); ellp(x, mx, my + 70 * s, 60 * s, 30 * s, pink); x.restore(); x.stroke();
    } else { // grin: cười toe, 1 răng khểnh
      x.beginPath(); x.moveTo(mx - 150 * s, my - 24 * s); x.quadraticCurveTo(mx, my + 150 * s, mx + 150 * s, my - 24 * s); x.quadraticCurveTo(mx, my + 14 * s, mx - 150 * s, my - 24 * s); x.closePath();
      x.fillStyle = red; x.fill(); x.save(); x.clip(); ellp(x, mx + 10 * s, my + 100 * s, 80 * s, 40 * s, pink);
      x.fillStyle = '#fff'; x.beginPath(); x.moveTo(mx - 50 * s, my - 4 * s); x.lineTo(mx - 50 * s, my + 34 * s); x.quadraticCurveTo(mx - 30 * s, my + 44 * s, mx - 10 * s, my + 34 * s); x.lineTo(mx - 10 * s, my); x.fill(); x.restore(); x.stroke();
    }
  }

  // ------------------------------------------------------------------ dáng Quái Mây (chung 3D/2D)
  // đơn vị: "mây" (bán kính thân ~2.3)
  const PUFFS = [ // x, y, z, r, shade(0 sáng .. 1 tối)
    [0, 0, 0, 1.55, 0.15], [0, 0.3, -1.0, 1.35, 0.4],
    [0, 1.25, -0.25, 1.0, 0], [-1.05, 0.95, -0.25, 0.86, 0.05], [1.05, 1.0, -0.25, 0.9, 0.05], [-0.5, 1.6, -0.55, 0.72, 0], [0.6, 1.55, -0.55, 0.76, 0],
    [-1.72, 0.1, -0.15, 0.92, 0.25], [1.74, 0.15, -0.15, 0.96, 0.25], [-1.5, -0.72, 0, 0.76, 0.55], [1.52, -0.7, 0, 0.8, 0.55],
    [-0.82, -1.15, 0.05, 0.76, 0.75], [0, -1.32, 0.12, 0.8, 0.8], [0.82, -1.15, 0.05, 0.76, 0.75],
  ];
  const BOLTS = [[-1.45, 1.75, 0.2, 0.55], [1.6, 1.6, 0.2, -0.6], [-2.55, 0.35, 0.1, 1.2], [2.6, 0.2, 0.1, -1.25]]; // x,y,z,rotZ
  function makeBossState() {
    return { st: 'hidden', t: 0, hits: 0, flash: 0, look: [0, 0], lookT: 0, mood: 'grin', moodLock: 0, spin: 0, small: 0, dirty: true, wantMood: 'grin', bolt: 1, kx: 0 };
  }
  function setBoss(B, st) { B.st = st; B.t = 0; if (st === 'hit') B.flash = 1; }
  function bossPose(B, dt) {
    B.t += dt; const t = B.t, T0 = performance.now() / 1000;
    const p = { y: 0, x: 0, rot: 0, sx: 1, sy: 1, sc: 1 - B.hits * 0.045, armL: 0, armR: 0, spinY: 0, vis: 1 };
    let mood = 'grin';
    if (B.st === 'hidden') { p.vis = 0; p.sc = 0.001; }
    else if (B.st === 'appear') {
      const k = clamp(t / 0.9, 0, 1); p.sc *= Math.max(0.001, outBack(k)); p.y = -2.5 * (1 - outCubic(k)); mood = 'laugh';
      if (t > 0.9) setBoss(B, 'laugh');
    } else if (B.st === 'laugh') {
      p.y = Math.abs(Math.sin(t * 9)) * 0.28; p.sx = 1 + Math.sin(t * 18) * 0.04; p.sy = 1 - Math.sin(t * 18) * 0.04; p.armL = p.armR = 0.8 + Math.sin(t * 18) * 0.3; mood = 'laugh';
      if (t > 1.8) setBoss(B, 'idle');
    } else if (B.st === 'idle') {
      p.y = Math.sin(T0 * 1.6) * 0.18; p.rot = Math.sin(T0 * 0.9) * 0.05; p.sx = 1 + Math.sin(T0 * 2.2) * 0.025; p.sy = 1 - Math.sin(T0 * 2.2) * 0.025;
      p.armL = Math.sin(T0 * 2) * 0.25; p.armR = Math.sin(T0 * 2 + 1) * 0.25; mood = 'grin';
    } else if (B.st === 'throw') {
      if (t < 0.4) { const k = ease(t / 0.4); p.rot = -0.16 * k; p.sx = 1 + 0.1 * k; p.sy = 1 - 0.1 * k; p.armL = p.armR = 1.2 * k; }
      else { const k = ease((t - 0.4) / 0.3); p.rot = lerp(-0.16, 0.12, k) * (1 - clamp((t - 0.7) / 0.5, 0, 1)); p.sx = lerp(1.1, 0.92, k); p.sy = lerp(0.9, 1.1, k); p.armL = p.armR = lerp(1.2, -0.9, k); }
      mood = 'blow';
      if (t > 1.2) setBoss(B, 'idle');
    } else if (B.st === 'hit') {
      const e = Math.exp(-t * 4);
      p.x = 0.7 * Math.sin(Math.min(t * 7, PI)) * (1 - clamp(t / 0.9, 0, 1));
      p.sx = 1 + 0.25 * Math.sin(t * 26) * e; p.sy = 1 - 0.25 * Math.sin(t * 26) * e; p.rot = 0.18 * Math.sin(t * 12) * e; p.armL = p.armR = 1.4 * e;
      mood = 'ouch';
      if (t > 1.1) setBoss(B, 'idle');
    } else if (B.st === 'bighit') {
      const e = Math.exp(-t * 2.2);
      p.x = 1.2 * Math.sin(Math.min(t * 4, PI)) * (1 - clamp(t / 1.4, 0, 1));
      p.sx = 1 + 0.32 * Math.sin(t * 22) * e; p.sy = 1 - 0.32 * Math.sin(t * 22) * e; p.rot = 0.3 * Math.sin(t * 10) * e; p.armL = p.armR = 1.6;
      mood = 'dizzy';
    } else if (B.st === 'defeat') {
      const k = clamp(t / 2.3, 0, 1);
      p.spinY = ease(k) * PI * 6; p.y = Math.sin(k * PI) * 1.2; p.rot = Math.sin(t * 7) * 0.2 * (1 - k);
      p.sc = lerp(1 - B.hits * 0.045, 0.42, ease(k)); B.small = ease(k); B.bolt = 1 - clamp(k * 2, 0, 1);
      p.sx = 1 + Math.sin(t * 20) * 0.08 * (1 - k); p.sy = 1 - Math.sin(t * 20) * 0.08 * (1 - k);
      mood = k < 0.75 ? 'dizzy' : 'sorry';
      if (t > 2.3) setBoss(B, 'small');
    } else if (B.st === 'small') {
      p.sc = 0.42; p.y = Math.sin(T0 * 2.2) * 0.25; p.rot = Math.sin(T0 * 1.4) * 0.08; p.sx = 1 + Math.sin(T0 * 3) * 0.03; p.sy = 1 - Math.sin(T0 * 3) * 0.03;
      p.armL = p.armR = 0.3 + Math.sin(T0 * 3) * 0.3; mood = B.wantMood === 'happy' ? 'happy' : 'sorry'; B.small = 1; B.bolt = 0;
    }
    B.flash = Math.max(0, B.flash - dt * 3.2);
    // mắt đảo ngộ nghĩnh
    B.lookT -= dt; if (B.lookT <= 0) { B.lookT = rnd(0.5, 1.4); B.look = [rnd(-0.9, 0.6), rnd(-0.4, 0.8)]; if (mood === 'grin' || mood === 'blow') B.dirty = true; }
    if (B.st === 'dizzy' || mood === 'dizzy') { B.look = [T0 * 2, 0]; B.dirty = true; }
    if (mood !== B.mood) { B.mood = mood; B.dirty = true; }
    return p;
  }

  // ------------------------------------------------------------------ ảnh 3D của Em & Đốm (chụp từ KID3D)
  async function snapChars(host) {
    const out = { friend: {}, sibling: {}, dino: {} };
    if (!window.KID3D || !window.THREE) return out;
    const frame = () => new Promise(r => requestAnimationFrame(r));
    const jobs = [['friend', hasFriend() ? 'friend' : 'sibling', 0, ['sad', 'wow', 'cheer', 'happy']], ['sibling', 'sibling', 0.45, ['happy', 'cheer', 'wow']], ['dino', 'dino', 0.55, ['happy', 'cheer']]];
    for (const [key, kind, face, moods] of jobs) {
      const d = document.createElement('div');
      Object.assign(d.style, { position: 'absolute', left: '0', top: '0', width: '300px', height: '360px', opacity: '0.001', pointerEvents: 'none' });
      host.appendChild(d);
      let m = null;
      try {
        m = KID3D.mount(d, { kind, mood: moods[0], anim: 'idle', face, look: kind === 'dino' ? G.state && G.state.look : undefined });
        for (let i = 0; i < 4; i++) await frame();
        for (const mood of moods) {
          m.setMood(mood); await frame(); await frame();
          const src = m.renderer && m.renderer.domElement; if (!src || !src.width) break;
          const c = document.createElement('canvas'); c.width = src.width; c.height = src.height;
          c.getContext('2d').drawImage(src, 0, 0);
          const u = trimCanvas(c); if (u) out[key][mood] = u;
        }
      } catch (e) { console.warn('finale snap', e); }
      try { m && m.dispose(); } catch (e) { }
      d.remove();
    }
    return out;
  }
  // KID3D có kiểu 'friend' (Miu) chưa? chưa có thì dùng 'sibling'
  function hasFriend() {
    const K = window.KID3D; if (!K) return false;
    if (Array.isArray(K.KINDS || K.kinds)) return (K.KINDS || K.kinds).includes('friend');
    try { return /['"]friend['"]/.test(String(K.mount)); } catch (e) { return false; }
  }
  function trimCanvas(c) {
    const x = c.getContext('2d'), w = c.width, h = c.height;
    let d; try { d = x.getImageData(0, 0, w, h).data; } catch (e) { return null; }
    let x0 = w, y0 = h, x1 = -1, y1 = -1;
    for (let y = 0; y < h; y += 2) for (let i = 0; i < w; i += 2) if (d[(y * w + i) * 4 + 3] > 12) { if (i < x0) x0 = i; if (i > x1) x1 = i; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    if (x1 < 0 || (x1 - x0) < 10) return null;
    const p = 4; x0 = Math.max(0, x0 - p); y0 = Math.max(0, y0 - p); x1 = Math.min(w - 1, x1 + p); y1 = Math.min(h - 1, y1 + p);
    const o = document.createElement('canvas'); o.width = x1 - x0 + 1; o.height = y1 - y0 + 1;
    o.getContext('2d').drawImage(c, x0, y0, o.width, o.height, 0, 0, o.width, o.height);
    return o.toDataURL('image/png');
  }

  // ------------------------------------------------------------------ hiệu ứng 2D (hạt, tia, pháo hoa) trên 1 canvas
  function makeFX(cv) {
    const ctx = cv.getContext('2d');
    let W = 1, H = 1, dpr = 1;
    const P = [], beams = [], glowC = {};
    function resize(w, h, pr) { W = w; H = h; dpr = pr; cv.width = Math.round(w * pr); cv.height = Math.round(h * pr); }
    function glow(hue, light = 65) {
      const k = hue + ':' + light; if (glowC[k]) return glowC[k];
      const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d');
      const g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
      g.addColorStop(0, `hsla(${hue},100%,${Math.min(98, light + 30)}%,1)`); g.addColorStop(0.25, `hsla(${hue},100%,${light}%,.8)`); g.addColorStop(1, `hsla(${hue},100%,${light}%,0)`);
      x.fillStyle = g; x.fillRect(0, 0, 64, 64); return (glowC[k] = c);
    }
    function add(o) { if (P.length > 1100) P.shift(); P.push(Object.assign({ vx: 0, vy: 0, g: 0, drag: 0.98, life: 1, age: 0, size: 10, hue: 50, rot: 0, vr: 0, type: 'spark' }, o)); }
    function burst(x, y, o = {}) {
      const n = o.n || 30, sp = o.speed || 420;
      for (let i = 0; i < n; i++) {
        const a = Math.random() * PI * 2, v = sp * (0.3 + Math.random() * 0.8);
        const type = o.types ? pick(o.types) : 'spark';
        add({ type, x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - (o.up || 0), g: o.g != null ? o.g : 300, drag: o.drag || 0.94, life: (o.life || 0.9) * rnd(0.7, 1.2), size: (o.size || 14) * rnd(0.6, 1.3), hue: o.hues ? pick(o.hues) : (o.hue != null ? o.hue + rnd(-15, 15) : rnd(0, 360)), rot: rnd(0, PI * 2), vr: rnd(-8, 8) });
      }
    }
    function ring(x, y, o = {}) { add({ type: 'ring', x, y, life: o.life || 0.6, size: o.r || 160, hue: o.hue != null ? o.hue : 50, w: o.w || 14 }); }
    function puffs(x, y, r, n = 18) { for (let i = 0; i < n; i++) { const a = Math.random() * PI * 2, d = r * Math.random(); add({ type: 'puff', x: x + Math.cos(a) * d, y: y + Math.sin(a) * d, vx: Math.cos(a) * rnd(60, 220), vy: Math.sin(a) * rnd(60, 220) - 40, g: -30, drag: 0.93, life: rnd(0.8, 1.5), size: rnd(40, 95) }); } }
    function hearts(x, y, n = 10) { for (let i = 0; i < n; i++) add({ type: 'heart', x: x + rnd(-80, 80), y: y + rnd(-30, 30), vx: rnd(-60, 60), vy: rnd(-260, -120), g: -20, drag: 0.98, life: rnd(1.4, 2.2), size: rnd(22, 40), hue: pick([340, 350, 320, 0]), vr: rnd(-1, 1) }); }
    function confetti(n = 120) { for (let i = 0; i < n; i++) add({ type: 'conf', x: rnd(0, W), y: rnd(-H * 0.4, -10), vx: rnd(-60, 60), vy: rnd(60, 220), g: 120, drag: 0.99, life: rnd(3, 5), size: rnd(10, 18), hue: rnd(0, 360), rot: rnd(0, 6), vr: rnd(-10, 10) }); }
    function firework(x, y) {
      add({ type: 'rocket', x, y: H + 10, ax: x + rnd(-60, 60), ay: H + 10, bx: x, by: y, life: 0.75, size: 10, hue: 50, hues: pick([[0, 50], [190, 280], [320, 50], [100, 190], [280, 330]]) });
    }
    function explode(o) {
      const n = 46, sp = rnd(320, 460);
      for (let i = 0; i < n; i++) { const a = (i / n) * PI * 2 + rnd(-0.05, 0.05), v = sp * rnd(0.85, 1.05); add({ type: 'trail', x: o.x, y: o.y, px: o.x, py: o.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: 160, drag: 0.955, life: rnd(1.1, 1.6), size: 7, hue: pick(o.hues) }); }
      burst(o.x, o.y, { n: 14, speed: 160, types: ['star'], hues: o.hues, size: 18, life: 1.2, g: 80 });
      ring(o.x, o.y, { r: 120, hue: o.hues[0], life: 0.5, w: 8 });
    }
    function beam(ax, ay, bx, by, o = {}) { const b = { ax, ay, bx, by, t: 0, dur: o.dur || 0.7, hue: o.hue != null ? o.hue : 190, w: o.w || 44 }; beams.push(b); return b; }
    function charge(x, y, hue, dur = 0.5) {
      for (let i = 0; i < 26; i++) { const a = Math.random() * PI * 2, d = rnd(90, 170), l = rnd(0.25, dur); add({ type: 'spark', x: x + Math.cos(a) * d, y: y + Math.sin(a) * d, vx: -Math.cos(a) * d / l, vy: -Math.sin(a) * d / l, g: 0, drag: 1, life: l, size: rnd(10, 22), hue: hue + rnd(-20, 20) }); }
      add({ type: 'orb', x, y, life: dur + 0.15, size: 70, hue });
    }
    function storm(ax, ay, bx, by, dur = 0.6) { add({ type: 'storm', x: ax, y: ay, ax, ay, bx, by, life: dur, size: 60 }); }
    function orb(ax, ay, bx, by, hue, dur = 0.35) { add({ type: 'fly', x: ax, y: ay, ax, ay, bx, by, life: dur, size: 46, hue }); }
    function heartPath(x, s) { x.beginPath(); x.moveTo(0, s * 0.35); x.bezierCurveTo(-s * 0.1, s * 0.25, -s * 0.5, 0, -s * 0.5, -s * 0.22); x.bezierCurveTo(-s * 0.5, -s * 0.46, -s * 0.2, -s * 0.55, 0, -s * 0.3); x.bezierCurveTo(s * 0.2, -s * 0.55, s * 0.5, -s * 0.46, s * 0.5, -s * 0.22); x.bezierCurveTo(s * 0.5, 0, s * 0.1, s * 0.25, 0, s * 0.35); x.closePath(); }
    function starPath(x, R, r) { x.beginPath(); for (let i = 0; i < 10; i++) { const a = -PI / 2 + i * PI / 5, q = i % 2 ? r : R; x.lineTo(Math.cos(a) * q, Math.sin(a) * q); } x.closePath(); }
    let wasEmpty = false;
    function update(dt) {
      if (!P.length && !beams.length) { if (!wasEmpty) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height); wasEmpty = true; } return; }
      wasEmpty = false;
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const k = Math.pow(1, dt);
      // tia sáng
      for (let i = beams.length - 1; i >= 0; i--) {
        const b = beams[i]; b.t += dt; const k = b.t / b.dur; if (k >= 1) { beams.splice(i, 1); continue; }
        const head = clamp(b.t / 0.16, 0, 1), env = k < 0.12 ? k / 0.12 : k > 0.7 ? (1 - k) / 0.3 : 1;
        const ex = lerp(b.ax, b.bx, head), ey = lerp(b.ay, b.by, head), dx = ex - b.ax, dy = ey - b.ay, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
        ctx.globalCompositeOperation = 'lighter';
        const layers = [[2.4, 0.16, 60], [1.4, 0.32, 62], [0.75, 0.7, 72], [0.32, 1, 97]];
        for (const [wm, al, li] of layers) {
          ctx.beginPath();
          const seg = 18;
          for (let s = 0; s <= seg; s++) { const f = s / seg, wob = Math.sin(f * 14 - b.t * 50) * b.w * 0.12 * (wm > 1 ? 1 : 0.4) * Math.sin(f * PI); ctx.lineTo(b.ax + dx * f + nx * wob, b.ay + dy * f + ny * wob); }
          ctx.strokeStyle = li > 90 ? `rgba(255,255,255,${al * env})` : `hsla(${b.hue},100%,${li}%,${al * env})`; ctx.lineWidth = b.w * wm * env * (1 + Math.sin(b.t * 60) * 0.06); ctx.lineCap = 'round'; ctx.stroke();
        }
        const g1 = glow(b.hue); const s1 = b.w * 3.4 * env; ctx.drawImage(g1, b.ax - s1 / 2, b.ay - s1 / 2, s1, s1);
        if (head >= 1) { const s2 = b.w * (5 + Math.sin(b.t * 40)) * env; ctx.drawImage(g1, ex - s2 / 2, ey - s2 / 2, s2, s2); }
        for (let j = 0; j < 3; j++) { const f = Math.random() * head; add({ type: 'spark', x: b.ax + dx * f / Math.max(head, 0.01) * head, y: b.ay + dy * f / Math.max(head, 0.01) * head, vx: rnd(-80, 80) + dx * 0.4, vy: rnd(-80, 80) + dy * 0.4, g: 0, drag: 0.9, life: 0.35, size: rnd(8, 18), hue: b.hue + rnd(-25, 25) }); }
      }
      // hạt
      for (let i = P.length - 1; i >= 0; i--) {
        const p = P[i]; p.age += dt;
        if (p.age >= p.life) { if (p.type === 'rocket') explode({ x: p.x, y: p.y, hues: p.hues }); P.splice(i, 1); continue; }
        const f = p.age / p.life, a = 1 - f;
        if (p.type === 'rocket') { const e = outCubic(f); p.x = lerp(p.ax, p.bx, e); p.y = lerp(p.ay, p.by, e); if (Math.random() < 0.9) add({ type: 'spark', x: p.x + rnd(-3, 3), y: p.y + 6, vx: rnd(-20, 20), vy: rnd(20, 80), g: 60, life: 0.4, size: rnd(6, 12), hue: 45 }); }
        else if (p.type === 'storm') { const e = ease(f); p.x = lerp(p.ax, p.bx, e); p.y = lerp(p.ay, p.by, e) - Math.sin(f * PI) * 70; if (Math.random() < 0.6) add({ type: 'spark', x: p.x + rnd(-30, 30), y: p.y + rnd(-20, 30), vx: rnd(-60, 60), vy: rnd(-20, 80), g: 100, life: 0.35, size: rnd(8, 14), hue: 55 }); }
        else if (p.type === 'fly') { const e = ease(f); p.x = lerp(p.ax, p.bx, e); p.y = lerp(p.ay, p.by, e) - Math.sin(f * PI) * 90; if (Math.random() < 0.9) add({ type: 'spark', x: p.x, y: p.y, vx: rnd(-40, 40), vy: rnd(-40, 40), g: 0, life: 0.3, size: rnd(10, 20), hue: p.hue }); }
        else {
          p.px = p.x; p.py = p.y;
          p.vx *= Math.pow(p.drag, dt * 60); p.vy *= Math.pow(p.drag, dt * 60); p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt;
        }
        switch (p.type) {
          case 'spark': case 'fly': case 'rocket': {
            ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = p.type === 'fly' ? 1 : a;
            const s = p.size * (p.type === 'spark' ? (0.5 + a * 0.7) : 1.6) * 2.2; ctx.drawImage(glow(p.hue | 0), p.x - s / 2, p.y - s / 2, s, s); break;
          }
          case 'storm': {
            ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(Math.sin(p.age * 20) * 0.15);
            const s = p.size; ctx.fillStyle = '#6d6390'; ctx.strokeStyle = '#2b2140'; ctx.lineWidth = 5;
            [[-0.5, 0.1, 0.5], [0.45, 0.1, 0.5], [0, -0.25, 0.62], [0, 0.2, 0.5]].forEach(([dx, dy, r]) => { ctx.beginPath(); ctx.arc(dx * s, dy * s, r * s, 0, PI * 2); ctx.stroke(); });
            [[-0.5, 0.1, 0.5], [0.45, 0.1, 0.5], [0, -0.25, 0.62], [0, 0.2, 0.5]].forEach(([dx, dy, r]) => { ctx.beginPath(); ctx.arc(dx * s, dy * s, r * s, 0, PI * 2); ctx.fill(); });
            ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(-0.2 * s, -0.15 * s, 0.13 * s, 0, PI * 2); ctx.arc(0.22 * s, -0.15 * s, 0.13 * s, 0, PI * 2); ctx.fill();
            ctx.fillStyle = '#2b2140'; ctx.beginPath(); ctx.arc(-0.18 * s, -0.12 * s, 0.06 * s, 0, PI * 2); ctx.arc(0.24 * s, -0.12 * s, 0.06 * s, 0, PI * 2); ctx.fill();
            ctx.fillStyle = '#ffe14d'; ctx.beginPath(); ctx.moveTo(-0.1 * s, 0.55 * s); ctx.lineTo(0.15 * s, 0.55 * s); ctx.lineTo(0, 0.85 * s); ctx.lineTo(0.2 * s, 0.85 * s); ctx.lineTo(-0.15 * s, 1.35 * s); ctx.lineTo(-0.02 * s, 0.95 * s); ctx.lineTo(-0.2 * s, 0.95 * s); ctx.closePath(); ctx.fill(); ctx.lineWidth = 3; ctx.stroke();
            ctx.restore(); break;
          }
          case 'orb': {
            ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 1; const s = p.size * (0.5 + f * 1.6) * (1 + Math.sin(p.age * 50) * 0.08) * 2.2;
            ctx.drawImage(glow(p.hue | 0), p.x - s / 2, p.y - s / 2, s, s); ctx.drawImage(glow(p.hue | 0, 85), p.x - s / 4, p.y - s / 4, s / 2, s / 2); break;
          }
          case 'trail': {
            ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = a; ctx.strokeStyle = `hsl(${p.hue},100%,${60 + a * 25}%)`; ctx.lineWidth = p.size * (0.4 + a * 0.6); ctx.lineCap = 'round';
            ctx.beginPath(); ctx.moveTo(p.px - p.vx * 0.05, p.py - p.vy * 0.05); ctx.lineTo(p.x, p.y); ctx.stroke();
            const s = p.size * 3.2 * a; ctx.drawImage(glow(p.hue | 0), p.x - s / 2, p.y - s / 2, s, s); break;
          }
          case 'star': {
            ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = Math.min(1, a * 1.6); ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
            starPath(ctx, p.size, p.size * 0.45); ctx.fillStyle = `hsl(${p.hue},100%,62%)`; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = '#fff'; ctx.stroke(); ctx.restore(); break;
          }
          case 'heart': {
            ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = Math.min(1, a * 2); ctx.save(); ctx.translate(p.x + Math.sin(p.age * 4) * 10, p.y); ctx.rotate(Math.sin(p.age * 3) * 0.25);
            heartPath(ctx, p.size * 2); ctx.fillStyle = `hsl(${p.hue},95%,66%)`; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = '#fff'; ctx.stroke(); ctx.restore(); break;
          }
          case 'puff': {
            ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = a * 0.9; const s = p.size * (0.6 + f * 0.9);
            const g = ctx.createRadialGradient(p.x - s * 0.2, p.y - s * 0.25, s * 0.1, p.x, p.y, s);
            g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.6, 'rgba(236,228,255,.9)'); g.addColorStop(1, 'rgba(210,196,255,0)');
            ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, s, 0, PI * 2); ctx.fill(); break;
          }
          case 'conf': {
            ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = Math.min(1, a * 3); ctx.save(); ctx.translate(p.x + Math.sin(p.age * 3 + p.rot) * 20, p.y); ctx.rotate(p.rot);
            ctx.fillStyle = `hsl(${p.hue | 0},90%,62%)`; ctx.fillRect(-p.size / 2, -p.size * 0.3 * Math.abs(Math.cos(p.age * 6)), p.size, p.size * 0.6 * Math.abs(Math.cos(p.age * 6)) + 1); ctx.restore(); break;
          }
          case 'ring': {
            ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = a; ctx.strokeStyle = `hsl(${p.hue},100%,75%)`; ctx.lineWidth = p.w * a + 1;
            ctx.beginPath(); ctx.arc(p.x, p.y, p.size * outCubic(f), 0, PI * 2); ctx.stroke(); break;
          }
        }
      }
      ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
      void k;
    }
    return { resize, update, burst, ring, puffs, hearts, confetti, firework, beam, charge, orb, storm, count: () => P.length + beams.length, clear() { P.length = 0; beams.length = 0; } };
  }

  // ------------------------------------------------------------------ cảnh 3D (three.js)
  function make3D(host, T, size) {
    const disp = new Set(); const tr = o => (o && disp.add(o), o);
    const renderer = new T.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' }); renderer.debug.checkShaderErrors = false;
    let pr = Math.min(2, window.devicePixelRatio || 1); renderer.setPixelRatio(pr);
    const cvs = renderer.domElement; cvs.className = 'F-gl'; host.appendChild(cvs);
    const scene = new T.Scene();
    const camera = new T.PerspectiveCamera(40, 1.6, 0.1, 500);
    const CAM_END = new T.Vector3(0, 2, 14), LOOK_END = new T.Vector3(0, 2.4, 0);
    const CAM_START = new T.Vector3(-5, 10, 52), LOOK_START = new T.Vector3(-3, 5, -30);
    camera.position.copy(CAM_START); camera.lookAt(LOOK_START);
    const grad = tr(new T.DataTexture(new Uint8Array([120, 120, 120, 255, 200, 200, 200, 255, 255, 255, 255, 255]), 3, 1, T.RGBAFormat));
    grad.minFilter = grad.magFilter = T.NearestFilter; grad.needsUpdate = true;
    const toon = (c, o = {}) => tr(new T.MeshToonMaterial(Object.assign({ color: c, gradientMap: grad }, o)));
    const basic = (c, o = {}) => tr(new T.MeshBasicMaterial(Object.assign({ color: c }, o)));
    const geo = g => tr(g);
    const mesh = (g, m, pos, rot, sc, parent) => { const o = new T.Mesh(g, m); if (pos) o.position.set(pos[0], pos[1], pos[2]); if (rot) o.rotation.set(rot[0], rot[1], rot[2]); if (sc != null) { if (typeof sc === 'number') o.scale.setScalar(sc); else o.scale.set(sc[0], sc[1], sc[2]); } (parent || scene).add(o); return o; };

    // ánh sáng
    const hemi = new T.HemisphereLight(0xffffff, 0x9d8fd0, 1.0); scene.add(hemi);
    const sun = new T.DirectionalLight(0xfff0dd, 1.45); sun.position.set(6, 10, 9); scene.add(sun);
    const rim = new T.DirectionalLight(0xffb3e6, 0.9); rim.position.set(-8, 4, -6); scene.add(rim);

    // bầu trời: chuyển từ "mây giông" tím sang trời nắng
    const C = h => new T.Color(h);
    const skyU = { t1: { value: C('#2a1b5c') }, m1: { value: C('#8457c9') }, b1: { value: C('#ff9ec4') }, t2: { value: C('#4fb8ff') }, m2: { value: C('#a6e4ff') }, b2: { value: C('#fff0bf') }, k: { value: 0 } };
    const skyM = tr(new T.ShaderMaterial({
      uniforms: skyU, side: T.BackSide, depthWrite: false, fog: false,
      vertexShader: 'varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
      fragmentShader: 'uniform vec3 t1,m1,b1,t2,m2,b2; uniform float k; varying vec3 vP; void main(){ float h=vP.y; vec3 top=mix(t1,t2,k), mid=mix(m1,m2,k), bot=mix(b1,b2,k); vec3 c = h>0.05 ? mix(mid, top, smoothstep(0.05,0.55,h)) : mix(bot, mid, smoothstep(-0.25,0.05,h)); gl_FragColor=vec4(c,1.0);\n#include <colorspace_fragment>\n}',
    }));
    mesh(geo(new T.SphereGeometry(300, 32, 16)), skyM);
    scene.fog = new T.Fog(C('#ffa7cf'), 40, 150);
    const fogA = C('#f2a0d0'), fogB = C('#fff0d0');

    // sao lấp lánh
    {
      const n = 260, pos = new Float32Array(n * 3), ph = new Float32Array(n);
      for (let i = 0; i < n; i++) { const a = rnd(-PI * 0.9, PI * 0.1) - PI / 2, e = rnd(0.12, 1.2), r = 260; pos[i * 3] = Math.cos(a) * Math.cos(e) * r; pos[i * 3 + 1] = Math.sin(e) * r; pos[i * 3 + 2] = Math.sin(a) * Math.cos(e) * r; ph[i] = Math.random() * 7; }
      const g = geo(new T.BufferGeometry()); g.setAttribute('position', new T.BufferAttribute(pos, 3)); g.setAttribute('ph', new T.BufferAttribute(ph, 1));
      var starU = { t: { value: 0 }, a: { value: 1 }, pr: { value: pr } };
      const m = tr(new T.ShaderMaterial({
        uniforms: starU, transparent: true, depthWrite: false, blending: T.AdditiveBlending, fog: false,
        vertexShader: 'attribute float ph; uniform float t,a,pr; varying float vA; void main(){ vA = a*(0.45+0.55*sin(t*2.3+ph*3.0)); gl_PointSize=(3.0+3.0*fract(ph))*pr; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
        fragmentShader: 'varying float vA; void main(){ vec2 c=gl_PointCoord-0.5; float d=length(c); float s=smoothstep(0.5,0.0,d); s+= (1.0-smoothstep(0.0,0.08,abs(c.x)))*(1.0-smoothstep(0.0,0.5,abs(c.y)))*0.6 + (1.0-smoothstep(0.0,0.08,abs(c.y)))*(1.0-smoothstep(0.0,0.5,abs(c.x)))*0.6; gl_FragColor=vec4(1.0,0.95,0.85,s*vA); }',
      }));
      const pts = new T.Points(g, m); pts.frustumCulled = false; scene.add(pts);
    }
    // quầng sáng sau lâu đài
    function radTex(stops) { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'); const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); stops.forEach(([o, col]) => g.addColorStop(o, col)); x.fillStyle = g; x.fillRect(0, 0, 128, 128); const t = tr(new T.CanvasTexture(c)); t.colorSpace = T.SRGBColorSpace; return t; }
    const halo = new T.Sprite(tr(new T.SpriteMaterial({ map: radTex([[0, 'rgba(255,240,200,1)'], [0.35, 'rgba(255,200,150,.55)'], [1, 'rgba(255,160,200,0)']]), blending: T.AdditiveBlending, depthWrite: false, fog: false, transparent: true })));
    halo.position.set(-10, 12, -90); halo.scale.set(90, 90, 1); scene.add(halo);

    // cầu vồng (hiện khi thắng)
    const rainbow = new T.Group(); rainbow.position.set(-6, -10, -95); scene.add(rainbow);
    const RB = ['#ff5e7e', '#ff9f43', '#ffd23f', '#7ed957', '#3fc5f5', '#6f7bff', '#b48cff'];
    const rbMats = RB.map((c, i) => { const m = basic(c, { transparent: true, opacity: 0, depthWrite: false, fog: false }); mesh(geo(new T.TorusGeometry(46 - i * 1.6, 0.85, 6, 72, PI)), m, [0, 0, 0], null, null, rainbow); return m; });

    // mây: instanced
    const puffG = geo(new T.SphereGeometry(1, 22, 16));
    const cloudM = toon('#ffffff');
    const tmpM = new T.Matrix4(), tmpQ = new T.Quaternion(), tmpV = new T.Vector3(), tmpS = new T.Vector3(), tmpC = new T.Color();
    const sea = [];
    for (let i = 0; i < 70; i++) { const z = rnd(-75, 7), spread = 18 + (7 - z) * 0.9; sea.push([rnd(-spread, spread), rnd(-5.2, -3.4) + (z > 2 ? -0.4 : 0), z, rnd(2.2, 4.8) * (z > 2 ? 0.8 : 1)]); }
    for (let i = 0; i < 12; i++) sea.push([-16 + i * 3 + rnd(-1, 1), -2.9 + rnd(-0.3, 0.3), 4 + rnd(-1.5, 1), rnd(1.8, 2.6)]); // hàng trước
    // đảo mây dưới lâu đài
    const CX = -11, CZ = -48;
    for (let i = 0; i < 22; i++) { const a = rnd(0, PI * 2), d = rnd(4, 15); sea.push([CX + Math.cos(a) * d, -2 + rnd(-1.5, 1.5), CZ + Math.sin(a) * d * 0.6, rnd(3, 5.5)]); }
    const seaM = new T.InstancedMesh(puffG, cloudM, sea.length);
    sea.forEach((p, i) => { tmpM.compose(tmpV.set(p[0], p[1], p[2]), tmpQ.identity(), tmpS.set(p[3] * 1.25, p[3] * 0.85, p[3])); seaM.setMatrixAt(i, tmpM); seaM.setColorAt(i, tmpC.set(pick(['#ffffff', '#fbf6ff', '#f3ecff', '#fff3fb']))); });
    seaM.instanceMatrix.needsUpdate = true; scene.add(seaM);
    // mây bay
    const drift = [];
    for (let c = 0; c < 9; c++) { const cx = rnd(-60, 60), cy = rnd(8, 22), cz = rnd(-110, -40), sp = rnd(0.6, 1.6) * (Math.random() < 0.5 ? 1 : -1), s = rnd(1.5, 3); for (let j = 0; j < 5; j++) drift.push({ cx, cy, cz, sp, ox: (j - 2) * 1.5 * s + rnd(-0.5, 0.5), oy: (j === 2 ? 0.9 : j % 2 ? 0.4 : 0) * s, r: s * (j === 2 ? 1.5 : j % 2 ? 1.15 : 0.9) }); }
    const driftM = new T.InstancedMesh(puffG, cloudM, drift.length); scene.add(driftM);
    drift.forEach((d, i) => driftM.setColorAt(i, tmpC.set('#ffffff')));

    // lâu đài
    const castle = new T.Group(); castle.position.set(CX, -1.5, CZ); castle.scale.setScalar(0.92); scene.add(castle);
    {
      const wall = toon('#f6efff'), wall2 = toon('#e7dcff'), roofP = toon('#ff7aa2'), roofV = toon('#a57cf2'), roofB = toon('#5fc6ff'), gold = toon('#ffd23f', { emissive: '#b07a00', emissiveIntensity: 0.25 });
      const win = basic('#ffe680'), door = toon('#6b4fa0');
      const cyl = (r, h) => geo(new T.CylinderGeometry(r, r * 1.05, h, 24)), cone = (r, h) => geo(new T.ConeGeometry(r, h, 24));
      const tower = (x, z, r, h, roof, rh) => {
        mesh(cyl(r, h), wall, [x, h / 2, z], null, null, castle);
        mesh(geo(new T.CylinderGeometry(r * 1.18, r * 1.18, 0.6, 24)), wall2, [x, h + 0.3, z], null, null, castle);
        mesh(cone(r * 1.3, rh), roof, [x, h + 0.6 + rh / 2, z], null, null, castle);
        mesh(geo(new T.SphereGeometry(r * 0.22, 12, 8)), gold, [x, h + 0.6 + rh + r * 0.1, z], null, null, castle);
        for (let k = 0; k < 2; k++) mesh(geo(new T.CapsuleGeometry(r * 0.17, r * 0.35, 4, 8)), win, [x, h * (0.45 + k * 0.3), z + r * 0.98], null, null, castle);
        const flag = mesh(geo(new T.PlaneGeometry(r * 1.0, r * 0.6)), basic(pick(['#ff7aa2', '#ffd23f', '#7ed957', '#5fc6ff']), { side: T.DoubleSide }), [x + r * 0.5, h + 0.6 + rh + r * 0.9, z], null, null, castle);
        mesh(geo(new T.CylinderGeometry(0.05, 0.05, r * 1.4, 6)), gold, [x, h + 0.6 + rh + r * 0.55, z], null, null, castle);
        flags.push(flag);
      };
      var flags = [];
      mesh(geo(new T.BoxGeometry(18, 7, 3)), wall2, [0, 3.5, 1], null, null, castle);
      for (let i = 0; i < 9; i++) mesh(geo(new T.BoxGeometry(1.1, 1.1, 3.2)), wall2, [-8 + i * 2, 7.5, 1], null, null, castle);
      mesh(geo(new T.CylinderGeometry(4.2, 4.4, 12, 28)), wall, [0, 6, -2], null, null, castle);
      mesh(cone(5.2, 7), roofV, [0, 15.5, -2], null, null, castle);
      tower(0, -5, 2, 19, roofP, 7);
      tower(-8.5, 1.5, 2.1, 12, roofP, 5.5); tower(8.5, 1.5, 2.1, 12, roofB, 5.5);
      tower(-13, -1, 1.5, 8, roofB, 4); tower(13, -1, 1.5, 8, roofV, 4);
      mesh(geo(new T.CylinderGeometry(2.2, 2.2, 3.4, 24, 1, false, 0, PI)), door, [0, 1.4, 2.6], [PI / 2, 0, PI / 2], [1, 1, 1], castle);
      mesh(geo(new T.BoxGeometry(4.4, 2.4, 0.4)), door, [0, 1.2, 2.55], null, null, castle);
      for (let k = -1; k <= 1; k += 2) mesh(geo(new T.CapsuleGeometry(0.5, 0.9, 4, 8)), win, [k * 2.2, 9, 2.2], null, null, castle);
      mesh(geo(new T.CircleGeometry(1.2, 24)), win, [0, 11.2, 2.17], null, null, castle);
      castle.userData.flags = flags;
    }

    // ---------- Quái Mây
    const boss = new T.Group(); scene.add(boss);
    const inner = new T.Group(); boss.add(inner);
    const spin = new T.Group(); inner.add(spin);
    const bossM = toon('#ffffff', { emissive: '#ffffff', emissiveIntensity: 0 });
    const inkM = basic(INK, { side: T.BackSide });
    const bIM = new T.InstancedMesh(puffG, bossM, PUFFS.length), bOM = new T.InstancedMesh(puffG, inkM, PUFFS.length);
    const cTop = C(BODY_L), cBot = C(BODY_D), cMid = C(BODY), cTop2 = C('#fff4ff'), cBot2 = C('#ffc8e4');
    const puffCol = (sh, k) => { const a = sh < 0.4 ? tmpC.copy(cTop).lerp(cMid, sh / 0.4) : tmpC.copy(cMid).lerp(cBot, (sh - 0.4) / 0.6); const b = new T.Color().copy(cTop2).lerp(cBot2, sh); return a.lerp(b, k); };
    PUFFS.forEach((p, i) => {
      tmpM.compose(tmpV.set(p[0], p[1], p[2]), tmpQ.identity(), tmpS.setScalar(p[3])); bIM.setMatrixAt(i, tmpM);
      tmpM.compose(tmpV.set(p[0], p[1], p[2]), tmpQ.identity(), tmpS.setScalar(p[3] * 1.045 + 0.035)); bOM.setMatrixAt(i, tmpM);
      bIM.setColorAt(i, puffCol(p[4], 0));
    });
    spin.add(bOM, bIM);
    // mặt
    const faceCv = document.createElement('canvas'); faceCv.width = 768; faceCv.height = 700;
    const faceTex = tr(new T.CanvasTexture(faceCv)); faceTex.colorSpace = T.SRGBColorSpace; faceTex.anisotropy = 4;
    const FWb = 2.05, TH0 = 0.24 * PI, THL = 0.56 * PI;
    mesh(geo(new T.SphereGeometry(1.55 * 1.008, 48, 32, PI / 2 - FWb / 2, FWb, TH0, THL)), tr(new T.MeshBasicMaterial({ map: faceTex, transparent: true, depthWrite: false })), [0, 0, 0], null, null, spin).renderOrder = 2;
    // tay mây
    const arms = [];
    for (const sd of [-1, 1]) {
      const a = new T.Group(); a.position.set(sd * 2.05, -0.25, 0.5); spin.add(a);
      const ag = new T.Group(); ag.position.set(sd * 0.25, 0, 0.2); a.add(ag);
      mesh(puffG, bossM, [0, 0, 0], null, 0.58, ag); mesh(puffG, inkM, [0, 0, 0], null, 0.62, ag);
      mesh(puffG, bossM, [sd * 0.35, 0.3, 0.1], null, 0.36, ag); mesh(puffG, inkM, [sd * 0.35, 0.3, 0.1], null, 0.4, ag);
      arms.push(a);
    }
    // vương miện nhỏ
    const crown = new T.Group(); crown.position.set(0.35, 2.12, -0.2); crown.rotation.z = -0.28; spin.add(crown);
    {
      const gold = toon('#ffd23f', { emissive: '#ffb000', emissiveIntensity: 0.35 });
      mesh(geo(new T.CylinderGeometry(0.48, 0.42, 0.34, 20, 1, true)), gold, [0, 0, 0], null, null, crown).material.side = T.DoubleSide;
      mesh(geo(new T.CylinderGeometry(0.5, 0.45, 0.38, 20, 1, true)), inkM, [0, 0, 0], null, null, crown);
      for (let i = 0; i < 5; i++) { const a = i / 5 * PI * 2; mesh(geo(new T.ConeGeometry(0.11, 0.3, 8)), gold, [Math.cos(a) * 0.45, 0.3, Math.sin(a) * 0.45], null, null, crown); mesh(geo(new T.SphereGeometry(0.06, 8, 6)), gold, [Math.cos(a) * 0.45, 0.47, Math.sin(a) * 0.45], null, null, crown); }
      mesh(geo(new T.SphereGeometry(0.09, 10, 8)), basic('#ff4f8b'), [0, 0, 0.47], null, null, crown);
      mesh(geo(new T.SphereGeometry(0.07, 10, 8)), basic('#3fc5f5'), [0.3, 0, 0.36], null, null, crown);
      mesh(geo(new T.SphereGeometry(0.07, 10, 8)), basic('#7ed957'), [-0.3, 0, 0.36], null, null, crown);
    }
    // chùm tia sét nhỏ
    const boltShape = new T.Shape(); [[0, 0], [0.32, 0.02], [0.12, 0.42], [0.42, 0.44], [-0.06, 1.15], [0.08, 0.6], [-0.22, 0.58]].forEach((p, i) => i ? boltShape.lineTo(p[0], p[1]) : boltShape.moveTo(p[0], p[1]));
    const boltG = geo(new T.ExtrudeGeometry(boltShape, { depth: 0.12, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.04, bevelSegments: 1 })); boltG.center();
    const boltM = toon('#ffe14d', { emissive: '#ffb000', emissiveIntensity: 0.6 });
    const bolts = BOLTS.map(b => { const g = new T.Group(); g.position.set(b[0], b[1], b[2]); g.rotation.z = b[3]; spin.add(g); mesh(boltG, boltM, [0, 0, 0], null, 0.9, g); mesh(boltG, inkM, [0, 0, -0.02], null, [1.0, 1.0, 1.3], g); g.userData.base = b[3]; return g; });

    // vị trí Quái Mây theo màn hình (tính với camera đích)
    const camEnd = new T.PerspectiveCamera(40, 1.6, 0.1, 500);
    let W = size.w, H = size.h, bAt = [0.70, 0.40], placed = false;
    const bossGoal = new T.Vector3();
    function placeBoss() {
      camEnd.aspect = W / H; camEnd.position.copy(CAM_END); camEnd.lookAt(LOOK_END); camEnd.updateProjectionMatrix(); camEnd.updateMatrixWorld();
      const v = new T.Vector3(bAt[0] * 2 - 1, -(bAt[1] * 2 - 1), 0.5).unproject(camEnd).sub(camEnd.position).normalize().multiplyScalar(15).add(camEnd.position);
      bossGoal.copy(v); if (!placed) { boss.position.copy(v); placed = true; }
    }
    function resize(w, h) {
      W = w; H = h; renderer.setSize(w, h, false); camera.aspect = w / h;
      // màn hẹp: lùi camera một chút
      camera.fov = w / h < 1.4 ? 46 : 40; camEnd.fov = camera.fov; camera.updateProjectionMatrix(); placeBoss();
    }
    resize(W, H);

    const prj = new T.Vector3(), rgt = new T.Vector3();
    function toScreen(v) { prj.copy(v).project(camera); return { x: (prj.x + 1) / 2 * W, y: (1 - prj.y) / 2 * H }; }
    function bossScreen() {
      inner.updateMatrixWorld(true);
      const c = new T.Vector3(); inner.getWorldPosition(c);
      const s = toScreen(c); rgt.setFromMatrixColumn(camera.matrixWorld, 0).multiplyScalar(2.3 * inner.scale.x * boss.scale.x);
      const e = toScreen(c.clone().add(rgt)); s.r = Math.hypot(e.x - s.x, e.y - s.y); return s;
    }

    let camT = 0, camDur = 4.2, skyK = 0, skyTarget = 0, rbA = 0, lastFace = '';
    const B = makeBossState();
    function update(dt, tt) {
      // camera bay vào
      if (camT < camDur) {
        camT += dt; const k = ease(camT / camDur);
        camera.position.lerpVectors(CAM_START, CAM_END, k); camera.position.y += Math.sin(k * PI) * 2.5;
        const lk = new T.Vector3().lerpVectors(LOOK_START, LOOK_END, outCubic(camT / camDur)); camera.lookAt(lk);
      } else { camera.position.copy(CAM_END); camera.position.x += Math.sin(tt * 0.3) * 0.15; camera.position.y += Math.sin(tt * 0.37) * 0.08; camera.lookAt(LOOK_END); }
      if (shakeV.amt > 0.01) { camera.position.x += rnd(-1, 1) * shakeV.amt * 0.012; camera.position.y += rnd(-1, 1) * shakeV.amt * 0.012; }
      // trời
      skyK += (skyTarget - skyK) * (1 - Math.pow(0.35, dt)); skyU.k.value = skyK; starU.a.value = 1 - skyK; starU.t.value = tt;
      scene.fog.color.copy(fogA).lerp(fogB, skyK); hemi.intensity = 1.0 + skyK * 0.35;
      rbA += ((skyTarget > 0.5 ? 0.75 : 0) - rbA) * (1 - Math.pow(0.4, dt)); rbMats.forEach(m => m.opacity = rbA);
      halo.material.opacity = 0.75 + Math.sin(tt * 1.3) * 0.15;
      // mây bay
      drift.forEach((d, i) => { let x = d.cx + d.ox + tt * d.sp; x = ((x + 80) % 160 + 160) % 160 - 80; tmpM.compose(tmpV.set(x, d.cy + d.oy + Math.sin(tt * 0.5 + d.cx) * 0.3, d.cz), tmpQ.identity(), tmpS.set(d.r * 1.2, d.r * 0.9, d.r)); driftM.setMatrixAt(i, tmpM); });
      driftM.instanceMatrix.needsUpdate = true;
      castle.userData.flags.forEach((f, i) => { f.rotation.y = Math.sin(tt * 4 + i) * 0.35; });
      // Quái Mây
      boss.position.lerp(bossGoal, 1 - Math.pow(0.25, dt));
      const p = bossPose(B, dt);
      inner.position.set(p.x, p.y, 0); inner.rotation.z = p.rot; inner.scale.set(p.sc * p.sx, p.sc * p.sy, p.sc);
      spin.rotation.y = p.spinY; boss.visible = p.vis > 0;
      arms[0].rotation.z = -p.armL * 0.8; arms[0].rotation.x = -Math.max(0, p.armL) * 0.3;
      arms[1].rotation.z = p.armR * 0.8; arms[1].rotation.x = -Math.max(0, p.armR) * 0.3;
      bolts.forEach((b, i) => { const f = B.bolt * (0.85 + 0.25 * Math.abs(Math.sin(tt * 13 + i * 2))); b.scale.setScalar(Math.max(0.001, f)); b.rotation.z = b.userData.base + Math.sin(tt * 9 + i) * 0.12; });
      bossM.emissiveIntensity = B.flash * 0.9;
      if (B.small > 0 && B.small < 1.001 && B._colK !== B.small) { B._colK = B.small; PUFFS.forEach((q, i) => bIM.setColorAt(i, puffCol(q[4], B.small))); bIM.instanceColor.needsUpdate = true; }
      if (B.dirty) { B.dirty = false; drawBossFace(faceCv, B.mood, B.look, B.small > 0.5 ? '#f6ecff' : BODY_L); faceTex.needsUpdate = true; }
      renderer.render(scene, camera);
    }
    const shakeV = { amt: 0 };
    return {
      B, update, resize, bossScreen, camDone: () => camT >= camDur, shakeV,
      clearSky() { skyTarget = 1; },
      skipCam() { camT = Math.max(camT, camDur); },
      moveBoss(x, y) { bAt = [x, y]; placeBoss(); },
      setPR(p) { pr = p; renderer.setPixelRatio(p); renderer.setSize(W, H, false); starU.pr.value = p; },
      get pr() { return pr; },
      dispose() {
        scene.traverse(o => { if (o.geometry) disp.add(o.geometry); if (o.material) [].concat(o.material).forEach(m => { disp.add(m); if (m.map) disp.add(m.map); }); if (o.dispose && o.isInstancedMesh) o.dispose(); });
        disp.forEach(d => { try { d.dispose && d.dispose(); } catch (e) { } });
        renderer.dispose(); try { renderer.forceContextLoss(); } catch (e) { }
        cvs.remove();
      },
    };
  }

  // ------------------------------------------------------------------ cảnh 2D dự phòng (không có three)
  function make2D(host, size) {
    const bg = G.el('div', 'F-bg2'); host.appendChild(bg);
    let h = '<div class="F-sun"></div>';
    for (let i = 0; i < 40; i++) h += `<em style="left:${rnd(0, 100)}%;top:${rnd(0, 45)}%;animation-delay:${rnd(0, 2)}s"></em>`;
    // lâu đài SVG đơn giản
    h += `<svg viewBox="0 0 400 300" style="position:absolute;left:14%;top:22%;width:34%;opacity:.92"><g stroke="${INK}" stroke-width="5" stroke-linejoin="round">
      <rect x="60" y="150" width="280" height="120" fill="#e7dcff"/><rect x="150" y="90" width="100" height="180" fill="#f6efff"/><path d="M140 95 L200 20 L260 95 Z" fill="#a57cf2"/>
      <rect x="40" y="120" width="60" height="150" fill="#f6efff"/><path d="M30 125 L70 55 L110 125 Z" fill="#ff7aa2"/><rect x="300" y="120" width="60" height="150" fill="#f6efff"/><path d="M290 125 L330 55 L370 125 Z" fill="#5fc6ff"/>
      <path d="M170 270 L170 220 Q200 190 230 220 L230 270 Z" fill="#6b4fa0"/><circle cx="200" cy="140" r="16" fill="#ffe680"/></g></svg>`;
    for (let i = 0; i < 26; i++) { const s = rnd(140, 320); h += `<i style="width:${s * 1.3}px;height:${s}px;left:${rnd(-10, 100)}%;bottom:${rnd(-22, -8)}%"></i>`; }
    bg.innerHTML = h;
    const sunEl = bg.querySelector('.F-sun');
    // Quái Mây bằng CSS + canvas mặt
    const el = G.el('div', 'F-b2'); host.appendChild(el);
    const K = 70; // px mỗi đơn vị
    let hh = '';
    for (const [pass, ink] of [[0, true], [1, false]]) for (const p of PUFFS) {
      if (p[2] < -0.5) continue;
      const r = p[3] * K + (ink ? 6 : 0), col = p[4] < 0.3 ? BODY_L : p[4] < 0.6 ? BODY : BODY_D;
      hh += `<i style="left:${p[0] * K - r}px;top:${-p[1] * K - r}px;width:${2 * r}px;height:${2 * r}px;background:${ink ? INK : `radial-gradient(circle at 40% 30%,#ece6ff,${col} 65%)`}"></i>`;
      void pass;
    }
    el.innerHTML = hh + `<canvas width="384" height="350" style="left:${-1.5 * K}px;top:${-1.35 * K}px;width:${3 * K}px;height:${2.7 * K}px"></canvas>` +
      `<b style="left:${-0.1 * K}px;top:${-2.85 * K}px;font-size:${0.9 * K}px;transform:rotate(16deg)">👑</b>` +
      BOLTS.map(b => `<b class="F-bolt" style="left:${b[0] * K - 0.4 * K}px;top:${-b[1] * K - 0.5 * K}px;font-size:${0.85 * K}px;transform:rotate(${-b[3]}rad)">⚡</b>`).join('');
    const face = el.querySelector('canvas'), boltEls = el.querySelectorAll('.F-bolt');
    let W = size.w, H = size.h, cx = 0, cy = 0, bAt = [0.70, 0.40], gx = 0, gy = 0;
    const B = makeBossState();
    function resize(w, h2) { W = w; H = h2; gx = W * bAt[0]; gy = H * bAt[1]; if (!cx) { cx = gx; cy = gy; } }
    resize(W, H);
    let cur = { sc: 1, x: 0, y: 0 };
    function update(dt, tt) {
      cx += (gx - cx) * (1 - Math.pow(0.25, dt)); cy += (gy - cy) * (1 - Math.pow(0.25, dt));
      const p = bossPose(B, dt); const k = (H * 0.2) / (2.3 * K) * 1.12;
      cur = p;
      el.style.display = p.vis ? '' : 'none';
      const flip = Math.cos(p.spinY);
      el.style.transform = `translate(${cx + p.x * K * k}px,${cy - p.y * K * k}px) rotate(${p.rot}rad) scale(${p.sc * p.sx * k * (Math.abs(flip) * 0.7 + 0.3) * Math.sign(flip || 1)},${p.sc * p.sy * k})`;
      el.style.filter = B.flash > 0.05 ? `brightness(${1 + B.flash * 1.2})` : '';
      boltEls.forEach((b, i) => { b.style.opacity = B.bolt; b.style.scale = String(0.85 + 0.25 * Math.abs(Math.sin(tt * 13 + i * 2))); });
      if (B.small > 0.5 && !el._pink) { el._pink = true; el.querySelectorAll('i').forEach(i => { if (i.style.background.indexOf('gradient') >= 0) i.style.background = 'radial-gradient(circle at 40% 30%,#fff,#ffd8ee 70%)'; }); }
      if (B.dirty) { B.dirty = false; drawBossFace(face, B.mood, B.look, B.small > 0.5 ? '#fff' : BODY_L); }
    }
    return {
      B, update, resize, camDone: () => true, shakeV: { amt: 0 },
      bossScreen() { const k = (H * 0.2) / (2.3 * K) * 1.12; return { x: cx + cur.x * K * k, y: cy - cur.y * K * k, r: 2.3 * K * k * (cur.sc || 1) }; },
      clearSky() { sunEl.style.opacity = '1'; bg.querySelectorAll('em').forEach(e => { e.style.transition = 'opacity 2s'; e.style.opacity = '0'; e.style.animation = 'none'; }); },
      moveBoss(x, y) { bAt = [x, y]; resize(W, H); },
      setPR() { }, pr: 1,
      dispose() { bg.remove(); el.remove(); },
    };
  }

  // ------------------------------------------------------------------ hình nhân vật (ảnh chụp 3D | SVG ART | emoji)
  function charHTML(snaps, kind, mood) {
    const sn = snaps && snaps[kind];
    const u = sn && (sn[mood] || sn.happy || Object.values(sn)[0]);
    if (u) return `<img src="${u}" alt="">`;
    const A = window.ART, fn = kind === 'friend' ? (A && (A.friend || A.sibling)) : A && A[kind];
    try { if (typeof fn === 'function') { const s = fn({ mood }); if (s) return s; } } catch (e) { }
    return `<div class="F-emo">${kind === 'friend' ? '👧' : kind === 'sibling' ? '👦' : '🦖'}</div>`;
  }
  function makeBum(el, use3d) {
    let m = null;
    if (use3d && window.KID3D && window.THREE) {
      try { m = KID3D.mount(el, { kind: 'hero', look: G.state && G.state.look, mood: 'happy', anim: 'idle', face: 0.55 }); } catch (e) { m = null; }
    }
    const svgBum = mood => { const A = window.ART; try { if (A && A.hero) { const s = A.hero((G.state && G.state.look) || A.DEFAULT_LOOK, { mood }); if (s) return `<div>${s}</div>`; } } catch (e) { } return '<div class="F-emo" style="font-size:170px">🦸</div>'; };
    if (!m) { el.classList.add('F-2d'); el.innerHTML = svgBum('happy'); }
    let at = null;
    return {
      mood(md) { if (m) m.setMood(md); else el.innerHTML = svgBum(md === 'think' ? 'think' : md); },
      anim(a) {
        if (m) m.play(a);
        else if (a === 'cheer' || a === 'spin') { el.classList.remove('F-jump2'); void el.offsetWidth; el.classList.add('F-jump2'); clearTimeout(at); at = setTimeout(() => el.classList.remove('F-jump2'), 1700); }
      },
      dispose() { clearTimeout(at); try { m && m.dispose(); } catch (e) { } },
    };
  }

  // ------------------------------------------------------------------ CHƠI
  let running = null;
  async function play(container) {
    if (running) return running;
    running = run(container).finally(() => { running = null; });
    return running;
  }

  async function run(container) {
    injectCSS();
    const ABORT = { abort: true };
    let dead = false, quitRes = null, raf = 0;
    const quitP = new Promise(r => { quitRes = r; });
    const chk = () => { if (dead) throw ABORT; };
    const W = () => container.clientWidth || innerWidth, H = () => container.clientHeight || innerHeight;
    container.innerHTML = '';
    const root = G.el('div', 'F-root'); container.appendChild(root);
    const shk = G.el('div', 'F-shk'); root.appendChild(shk);
    const audio = makeAudio();
    const T = TXT();
    const set = ph => { api.phase = ph; };
    set('load');

    const home = G.el('button', 'F-home', '🏠'); root.appendChild(home);
    home.addEventListener('pointerdown', e => { e.preventDefault(); if (!dead) { G.sfx && G.sfx('tap'); quitRes({ quit: true }); } });
    const load = G.el('div', 'F-load', '☁️'); root.appendChild(load);

    // chờ three (shell nạp three từ CDN, có thể chậm)
    if (!window.THREE && window.KID3D) await Promise.race([KID3D.whenReady(), wait(1500)]);
    let snaps = { friend: {}, sibling: {}, dino: {} };
    const use3d = !!window.THREE && !new URLSearchParams(location.search).has('fin2d');
    try { if (use3d) snaps = await snapChars(root); } catch (e) { }
    if (dead) return { quit: true };
    load.remove();

    // ---- dựng cảnh
    let view = null;
    if (use3d) { try { view = make3D(shk, window.THREE, { w: W(), h: H() }); } catch (e) { console.warn('finale 3D lỗi, dùng 2D', e); view = null; } }
    if (!view) view = make2D(shk, { w: W(), h: H() });
    const B = view.B;
    const fxC = G.el('canvas', 'F-fx'); shk.appendChild(fxC);
    const fx = makeFX(fxC);
    const flash = G.el('div', 'F-flash'); root.appendChild(flash);
    const fade = G.el('div', 'F-fade'); root.appendChild(fade);
    let flashV = 0;
    // HUD: mặt Quái Mây + 5 tim
    const hp = G.el('div', 'F-hp'); hp.style.opacity = '0';
    const hpFace = document.createElement('canvas'); hpFace.width = 152; hpFace.height = 140; hp.appendChild(hpFace);
    const hpCtx = hpFace.getContext('2d');
    { const fc = document.createElement('canvas'); fc.width = 384; fc.height = 350; drawBossFace(fc, 'grin', [0.3, 0.2]); hpCtx.fillStyle = BODY_L; hpCtx.beginPath(); hpCtx.arc(76, 72, 64, 0, PI * 2); hpCtx.fill(); hpCtx.lineWidth = 6; hpCtx.strokeStyle = INK; hpCtx.stroke(); hpCtx.drawImage(fc, 6, 8, 140, 128); }
    const HEART = '<svg viewBox="0 0 32 30"><defs><linearGradient id="F-hg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e3a6ff"/><stop offset="1" stop-color="#8a3fe0"/></linearGradient></defs><path d="M16 28 C6 20 1.5 14 1.5 8.5 C1.5 4.2 4.8 1.5 8.6 1.5 C12 1.5 14.4 3.4 16 6.2 C17.6 3.4 20 1.5 23.4 1.5 C27.2 1.5 30.5 4.2 30.5 8.5 C30.5 14 26 20 16 28Z" fill="url(#F-hg)" stroke="#2b2140" stroke-width="2.4"/><ellipse cx="9.5" cy="8" rx="3.4" ry="2.4" fill="#fff" opacity=".8" transform="rotate(-30 9.5 8)"/></svg>';
    const hearts = []; for (let i = 0; i < 5; i++) { const s = G.el('span', '', HEART); hp.appendChild(s); hearts.push(s.firstChild); }
    root.appendChild(hp);
    const team = G.el('div', 'F-team'); team.style.opacity = '0'; team.style.transition = 'opacity .5s';
    const RHEART = HEART.replace(/F-hg/g, 'F-hr').replace('#e3a6ff', '#ffb3c4').replace('#8a3fe0', '#e8273f');
    const teamH = []; for (let i = 0; i < 3; i++) { const s = G.el('span', '', RHEART); team.appendChild(s); teamH.push(s.firstChild); }
    root.appendChild(team);
    let lives = 3;

    // nhân vật
    const L = {};
    function layout() {
      const w = W(), h = H();
      L.w = w; L.h = h;
      L.bum = { l: w * 0.115, t: h * 0.43, w: Math.min(w * 0.26, h * 0.46), h: h * 0.58 };
      L.dino = { l: w * 0.0, t: h * 0.6, w: w * 0.17, h: h * 0.34 };
      L.bean = { l: L.bum.l + L.bum.w * 0.78, t: h * 0.6, w: w * 0.15, h: h * 0.37 };
      L.emLand = { x: L.bean.l + L.bean.w + w * 0.075, y: h * 0.985 };
      L.bubD = Math.round(clamp(h * 0.215, 150, 210));
      L.slots = [[0.535, 0.7], [0.705, 0.78], [0.875, 0.69]];
    }
    layout();
    const shadow1 = G.el('div', 'F-shadow'), shadow2 = G.el('div', 'F-shadow'), shadow3 = G.el('div', 'F-shadow'); shk.append(shadow1, shadow2, shadow3);
    const bumEl = G.el('div', 'F-bum'); shk.appendChild(bumEl);
    const dinoEl = G.el('div', 'F-chr F-idle'); shk.appendChild(dinoEl);
    const beanEl = G.el('div', 'F-chr F-idle'); shk.appendChild(beanEl);
    const setBean = m => { beanEl.innerHTML = charHTML(snaps, 'sibling', m); };
    setBean('happy');
    dinoEl.innerHTML = charHTML(snaps, 'dino', 'happy');
    function placeChars() {
      Object.assign(bumEl.style, { left: L.bum.l + 'px', top: L.bum.t + 'px', width: L.bum.w + 'px', height: L.bum.h + 'px' });
      Object.assign(dinoEl.style, { left: L.dino.l + 'px', top: L.dino.t + 'px', width: L.dino.w + 'px', height: L.dino.h + 'px' });
      Object.assign(shadow1.style, { left: L.bum.l + L.bum.w * 0.15 + 'px', top: L.bum.t + L.bum.h * 0.93 + 'px', width: L.bum.w * 0.7 + 'px', height: L.h * 0.05 + 'px' });
      Object.assign(beanEl.style, { left: L.bean.l + 'px', top: L.bean.t + 'px', width: L.bean.w + 'px', height: L.bean.h + 'px' });
      Object.assign(shadow3.style, { left: L.bean.l + L.bean.w * 0.15 + 'px', top: L.bean.t + L.bean.h * 0.9 + 'px', width: L.bean.w * 0.7 + 'px', height: L.h * 0.04 + 'px' });
      Object.assign(shadow2.style, { left: L.dino.l + L.dino.w * 0.1 + 'px', top: L.dino.t + L.dino.h * 0.9 + 'px', width: L.dino.w * 0.8 + 'px', height: L.h * 0.045 + 'px' });
    }
    placeChars();
    bumEl.style.opacity = dinoEl.style.opacity = beanEl.style.opacity = '0';
    const bum = makeBum(bumEl, use3d);
    // Em trong bong bóng
    const emEl = G.el('div', 'F-em'); shk.appendChild(emEl);
    const emBub = G.el('div', 'F-ebub'), emImg = G.el('div', 'F-emi F-wig');
    emImg.innerHTML = charHTML(snaps, 'friend', 'sad'); emEl.append(emImg, emBub);
    const EM = { mode: 'hidden', x: 0, y: 0, s: 1, t: 0, D: L.h * 0.27 };
    const setEm = mood => { emImg.innerHTML = charHTML(snaps, 'friend', mood); };

    // ---- vòng lặp chính
    let last = performance.now(), t0 = last, ts = 1, slowUntil = 0, frames = 0, slowSum = 0;
    const bubs = [];
    let shake = 0;
    function onResize() { layout(); placeChars(); view.resize(W(), H()); fx.resize(W(), H(), Math.min(2, window.devicePixelRatio || 1)); }
    fx.resize(W(), H(), Math.min(2, window.devicePixelRatio || 1));
    window.addEventListener('resize', onResize);
    function loop(now) {
      if (dead) return;
      raf = requestAnimationFrame(loop);
      const rdt = Math.min(0.1, (now - last) / 1000); last = now;
      ts = now < slowUntil ? 0.3 : ts + (1 - ts) * 0.15;
      const dt = rdt * ts, tt = (now - t0) / 1000;
      // pixel ratio tự hạ nếu máy chậm
      frames++; if (frames > 40 && frames < 160) slowSum += rdt; if (frames === 160 && slowSum / 120 > 0.034 && view.pr > 1.2) view.setPR(Math.max(1, view.pr * 0.7));
      view.shakeV.amt = shake;
      try { view.update(dt, tt); } catch (e) { console.warn(e); }
      // rung màn hình
      shake *= Math.pow(0.02, rdt);
      shk.style.transform = shake > 0.5 ? `translate(${rnd(-1, 1) * shake}px,${rnd(-1, 1) * shake}px) rotate(${rnd(-1, 1) * shake * 0.02}deg)` : '';
      flashV *= Math.pow(0.008, rdt); flash.style.opacity = flashV > 0.01 ? flashV.toFixed(3) : '0';
      // Em
      const bs = view.bossScreen();
      if (EM.mode !== 'hidden') {
        EM.t += dt; EM.D = L.h * 0.27;
        if (EM.mode === 'held') { EM.x = bs.x - bs.r * 1.5; EM.y = bs.y - bs.r * 0.62 + Math.sin(tt * 1.8) * 8; EM.s = 1; }
        else if (EM.mode === 'free') { EM.y = EM.fy + Math.sin(tt * 1.8) * 8; }
        else if (EM.mode === 'fly') {
          const k = clamp(EM.t / 1.3, 0, 1), e = ease(k);
          EM.x = lerp(EM.ax, L.emLand.x, e); EM.y = lerp(EM.ay, L.emLand.y - EM.D * 0.5 * 1.75, e) - Math.sin(k * PI) * L.h * 0.22; EM.s = lerp(1, 1.75, e);
          if (k >= 1) EM.mode = 'land';
        } else if (EM.mode === 'land') { EM.x = L.emLand.x; EM.y = L.emLand.y - EM.D * 0.5 * 1.75 - Math.abs(Math.sin(tt * 5)) * 14 * (EM.hop || 0); EM.s = 1.75; }
        emEl.style.width = emEl.style.height = EM.D + 'px';
        emEl.style.transform = `translate(${EM.x - EM.D / 2}px,${EM.y - EM.D / 2}px) scale(${EM.s})`;
      }
      // bong bóng câu hỏi
      for (const b of bubs) {
        if (b.state === 'gone') continue;
        const bt = (now / 1000) - b.t0;
        let x, y, s = 1;
        if (b.state === 'fly') {
          const k = clamp(bt / b.dur, 0, 1);
          if (bt < 0) { b.el.style.opacity = '0'; continue; }
          b.el.style.opacity = '';
          const e = outCubic(k); x = lerp(b.sx, b.tx, e); y = lerp(b.sy, b.ty, e) - Math.sin(k * PI) * L.h * 0.16; s = 0.25 + 0.75 * outBack(k);
          if (k >= 1) { b.state = 'float'; b.ft = now / 1000; }
        } else {
          const ft = now / 1000 - b.ft;
          x = b.tx + Math.sin(tt * 1.3 + b.ph) * 10; y = b.ty + Math.sin(tt * 1.7 + b.ph) * 14; s = 1 + Math.sin(tt * 2.6 + b.ph) * 0.03;
          if (b.state === 'bounce') { const k = (now / 1000 - b.bt); const e = Math.exp(-k * 5); y -= Math.abs(Math.sin(k * 9)) * 50 * e; s *= 1; b.el.style.scale = `${1 + 0.25 * Math.sin(k * 22) * e} ${1 - 0.25 * Math.sin(k * 22) * e}`; if (k > 0.9) { b.state = 'float'; b.el.style.scale = ''; } }
          if (b.state === 'leave') { const k = clamp((now / 1000 - b.lt) / 0.6, 0, 1); y -= k * 120; s *= 1 - k * 0.5; b.el.style.opacity = String(1 - k); if (k >= 1) { b.state = 'gone'; b.el.remove(); continue; } }
          void ft;
        }
        b.x = x; b.y = y;
        b.el.style.transform = `translate3d(${x}px,${y}px,0) scale(${s})`;
      }
      fx.update(rdt * (ts < 1 ? 0.5 + ts * 0.5 : 1));
    }
    raf = requestAnimationFrame(loop);

    const say = async t => { chk(); await Promise.race([G.say ? G.say(t) : wait(800), quitP]); chk(); };
    const pause = async ms => { chk(); await Promise.race([wait(ms), quitP]); chk(); };
    const bumHand = () => ({ x: L.bum.l + L.bum.w * 0.9, y: L.bum.t + L.bum.h * 0.55 });
    const beanHand = () => ({ x: L.bean.l + L.bean.w * 0.8, y: L.bean.t + L.bean.h * 0.45 });
    const dinoMouth = () => ({ x: L.dino.l + L.dino.w * 1.0, y: L.dino.t + L.dino.h * 0.3 });
    const pow = (x, y, txt, cls = 'F-pow') => { const p = G.el('div', cls, txt); p.style.left = x + 'px'; p.style.top = y + 'px'; root.appendChild(p); setTimeout(() => p.remove(), 1300); };
    const jump = (el, n = 1) => { const c = n > 1 ? 'F-jump2' : 'F-jump'; el.classList.remove('F-jump', 'F-jump2'); void el.offsetWidth; el.classList.add(c); setTimeout(() => el.classList.remove(c), 600 * n); };

    async function flow() {
      // ===== 1. đến nơi
      set('intro');
      { const title = G.el('div', 'F-title', '<small>🏰</small>Lâu Đài Trên Mây'); root.appendChild(title); setTimeout(() => title.remove(), 4500); }
      audio.music('intro');
      audio.sfx('whoosh');
      say(T.arrive).catch(() => { });
      await pause(1200);
      bumEl.style.transition = dinoEl.style.transition = beanEl.style.transition = 'opacity .6s'; bumEl.style.opacity = dinoEl.style.opacity = beanEl.style.opacity = '1';
      { const tc = performance.now(); while (!view.camDone() && performance.now() - tc < 3200) await pause(100); view.skipCam && view.skipCam(); }
      await pause(200);
      setBoss(B, 'appear'); audio.sfx('poof'); audio.sfx('laugh');
      const bs0 = view.bossScreen(); fx.puffs(bs0.x, bs0.y, bs0.r * 0.8, 20); shake = 10;
      await pause(500);
      EM.mode = 'held'; emEl.style.opacity = '0'; emEl.style.transition = 'opacity .5s'; requestAnimationFrame(() => { emEl.style.opacity = '1'; });
      set('boss');
      await say(T.boss1);
      bum.mood('wow'); dinoEl.innerHTML = charHTML(snaps, 'dino', 'happy');
      await say(T.hero1);
      setBean('cheer'); jump(beanEl);
      await say(T.sib1);
      setBean('happy');
      setBoss(B, 'laugh'); audio.sfx('laugh');
      await say(T.boss2);
      audio.music('fight');
      hp.style.opacity = '1'; team.style.opacity = '1';
      bum.mood('happy');
      await say(T.howto);

      // ===== 2. đánh nhau: 5 trúng là thắng; sai thì bị Quái Mây đánh, giảng lại, hỏi lại
      let combo = 0, qi = 0;
      let usedL = new Set(), usedN = new Set();
      fight: while (B.hits < 5) {
        const q = makeQ(qi++, usedL, usedN, T);
        let wrongs = 0;
        for (let tryN = 0; ; tryN++) {
          if (tryN > 0) { q.opts = shuffle(q.opts); q.ok = q.opts.indexOf(q.tgt); }
          set('throw' + qi + '.' + tryN);
          setBoss(B, 'throw'); audio.sfx('throwIt');
          await pause(650);
          spawnBubbles(q);
          for (let i = 0; i < 3; i++) setTimeout(() => !dead && audio.sfx('spawn', 0), i * 220);
          bum.mood('think');
          await pause(1250);
          set('ask' + qi + '.' + tryN);
          const btns = bubs.filter(b => b.state !== 'gone').map(b => b.el);
          chk();
          if (tryN > 0) await say(T.retry);
          if (G.askWait) await Promise.race([G.askWait(q.text, btns), quitP]); else await say(q.text);
          chk();
          unlockT = performance.now();
          bum.mood('happy');
          set('answer' + qi + '.' + tryN);
          const res = await waitAnswer(q);
          chk();
          if (res.ok) { combo = wrongs === 0 ? combo + 1 : 1; await attack(B.hits === 4, combo, res.bub); break; }
          wrongs++; combo = 0;
          await punish(res.bub);
          if (lives <= 0) {
            const again = await loseCard();
            if (!again) return { quit: true };
            // chơi lại từ đầu
            set('restart');
            clearBubs(); B.hits = 0; hearts.forEach(h => { h.classList.remove('F-lost'); h.classList.add('F-heal'); setTimeout(() => h.classList.remove('F-heal'), 800); });
            lives = 3; teamH.forEach(h => h.classList.remove('F-lost'));
            qi = 0; usedL = new Set(); usedN = new Set(); combo = 0;
            setBoss(B, 'laugh'); audio.sfx('laugh'); bum.mood('happy'); setBean('happy');
            await say(T.again);
            continue fight;
          }
          clearBubs();
          await explain(q, res.bub.el.dataset.v);
          await pause(300);
        }
      }

      // ===== 3. Quái Mây thua, hoá mây con dễ thương
      set('defeat');
      setBoss(B, 'defeat'); audio.sfx('poof');
      hp.style.opacity = '0'; team.style.opacity = '0';
      for (let i = 0; i < 6; i++) { const bs = view.bossScreen(); fx.puffs(bs.x, bs.y, bs.r, 10); fx.burst(bs.x, bs.y, { n: 10, types: ['star'], hues: [50, 300, 190], size: 16, speed: 380, g: 200 }); await pause(330); }
      flashV = 0.7; audio.sfx('chime');
      { const bs = view.bossScreen(); fx.burst(bs.x, bs.y, { n: 40, hues: [50, 320, 190], speed: 500 }); }
      view.clearSky(); audio.music('win');
      bum.mood('happy'); bum.anim('idle'); setBean('wow');
      await pause(500);
      set('sorry');
      await say(T.sorry);

      // ===== 4. bong bóng vỡ, Miu bay xuống, cảm ơn, đập tay
      set('pop');
      emBub.classList.add('F-wob'); setEm('wow'); await pause(700);
      EM.mode = 'free'; EM.fy = EM.y;
      emBub.remove(); audio.sfx('bubblePop');
      fx.burst(EM.x, EM.y, { n: 36, hues: [190, 300, 50, 120], speed: 420, g: 120 }); fx.ring(EM.x, EM.y, { r: EM.D * 0.8, hue: 200, w: 12 });
      await pause(350);
      setEm('cheer'); emImg.classList.remove('F-wig');
      EM.mode = 'fly'; EM.t = 0; EM.ax = EM.x; EM.ay = EM.y; audio.sfx('whoosh');
      view.moveBoss(0.84, 0.3);
      await pause(1350);
      set('hug');
      EM.hop = 1; setEm('happy'); setBean('cheer'); jump(beanEl, 2);
      const mid = { x: (L.bean.l + L.bean.w * 0.5 + L.emLand.x) / 2, y: L.bean.t + L.bean.h * 0.1 };
      fx.hearts(mid.x, mid.y, 14); audio.sfx('sparkle');
      B.wantMood = 'happy';
      await say(T.thanks);
      // đập tay Bum + Bean
      set('highfive');
      bum.mood('cheer'); bum.anim('cheer'); setBean('cheer'); jump(beanEl, 1);
      const hf = { x: (bumHand().x + beanHand().x) / 2, y: L.bum.t + L.bum.h * 0.12 };
      pow(hf.x, hf.y, '🙌'); fx.burst(hf.x, hf.y, { n: 34, types: ['star', 'spark'], hues: [50, 330, 190], speed: 460, g: 150 }); fx.ring(hf.x, hf.y, { r: 150, hue: 50, w: 14 }); audio.sfx('boom'); audio.sfx('chime'); shake = 8;
      dinoEl.innerHTML = charHTML(snaps, 'dino', 'cheer'); jump(dinoEl, 3);
      await say(T.highfive);
      // pháo hoa!
      set('party');
      let party = true;
      (async () => { let i = 0; while (party && !dead) { fx.firework(W() * (i % 2 ? rnd(0.55, 0.95) : rnd(0.12, 0.5)), H() * rnd(0.08, 0.3)); if (i++ % 2 === 0) setTimeout(() => !dead && audio.sfx('firework'), 50); await wait(rnd(380, 650)); } })();
      fx.confetti(140); audio.sfx('fanfare');
      await say(T.saved);
      fx.hearts(mid.x, mid.y, 8);
      bum.anim('spin');
      await say(T.join);
      { const bs = view.bossScreen(); fx.hearts(bs.x, bs.y - bs.r, 8); }
      await say(T.friends);
      bum.anim('cheer'); EM.hop = 0.5; jump(beanEl, 3);
      // nút ngôi sao để kết thúc
      set('end');
      const end = G.el('button', 'F-end', '⭐'); end.style.left = W() * 0.8 + 'px'; end.style.top = H() * 0.68 + 'px'; root.appendChild(end);
      const endP = new Promise(r => end.addEventListener('pointerdown', e => { e.preventDefault(); audio.sfx('chime'); fx.burst(W() * 0.8, H() * 0.68, { n: 40, types: ['star', 'spark'], hues: [50, 40], speed: 500 }); r(); }));
      await say(T.tapStar);
      await Promise.race([endP, wait(45000), quitP]);
      party = false;
      chk();
      await pause(500);
      return { won: true };
    }

    // ----- câu hỏi
    function makeQ(r, usedL, usedN, T) {
      if (r % 2 === 0) {
        let tg, n = 0; do { tg = pick(LET); } while (usedL.has(tg) && n++ < 30); usedL.add(tg);
        const fam = FAM.find(f => f.includes(tg)) || [];
        let o = shuffle(fam.filter(x => x !== tg)).slice(0, 2);
        while (o.length < 2) { const c = pick(LET); if (c !== tg && !o.includes(c)) o.push(c); }
        const all = shuffle([tg, ...o]); return { text: T.qL(tg), opts: all, ok: all.indexOf(tg), tgt: tg, kind: 'L' };
      }
      let tg, n = 0; do { tg = 1 + Math.floor(Math.random() * 20); } while (usedN.has(tg) && n++ < 30); usedN.add(tg);
      const rev = tg >= 10 ? +String(tg).split('').reverse().join('') : 0;
      let cand = shuffle([tg - 1, tg + 1, tg - 2, tg + 2, tg + 10, tg - 10, rev, tg === 6 ? 9 : 0, tg === 9 ? 6 : 0].filter(x => x >= 1 && x <= 20 && x !== tg));
      cand = [...new Set(cand)].slice(0, 2);
      while (cand.length < 2) { const c = 1 + Math.floor(Math.random() * 20); if (c !== tg && !cand.includes(c)) cand.push(c); }
      const all = shuffle([tg, ...cand].map(String)); return { text: T.qN(tg), opts: all, ok: all.indexOf(String(tg)), tgt: String(tg), n: tg, kind: 'N' };
    }
    function spawnBubbles(q) {
      const bs = view.bossScreen(), hues = shuffle([330, 190, 50, 120, 270]).slice(0, 3);
      q.opts.forEach((txt, i) => {
        const el = G.el('button', 'F-bub', `<span class="${txt.length > 1 ? 'F-n2' : ''}">${txt}</span>`);
        el.style.setProperty('--s', L.bubD + 'px'); el.style.setProperty('--h', hues[i]);
        el.dataset.v = txt; if (i === q.ok) el.dataset.ok = '1';
        const b = { el, ok: i === q.ok, state: 'fly', sx: bs.x + rnd(-30, 30), sy: bs.y + bs.r * 0.3, tx: W() * L.slots[i][0], ty: H() * L.slots[i][1], t0: performance.now() / 1000 + i * 0.22, dur: 1.0, ph: rnd(0, 6) };
        el.style.opacity = '0';
        el.addEventListener('pointerdown', e => { e.preventDefault(); onTap(b); });
        root.appendChild(el); bubs.push(b);
      });
    }
    let answerCb = null, unlockT = 0;
    function onTap(b) { if (performance.now() - unlockT < 600) return; if (dead || b.el.disabled || b.state === 'gone' || b.state === 'leave' || b.dim || !answerCb) return; answerCb(b); }
    function waitAnswer(q) {
      return new Promise((res, rej) => {
        let wrongs = 0, idle = null;
        const live = bubs.filter(b => b.state !== 'gone');
        const okB = live.find(b => b.ok);
        const hint = () => { if (!okB.el.classList.contains('F-hint')) { okB.el.classList.add('F-hint'); const h = G.el('span', 'F-hand', '👆'); okB.el.appendChild(h); } };
        const arm = () => { clearTimeout(idle); idle = setTimeout(async () => { if (dead || !answerCb) return; hint(); try { await G.say([q.text]); } catch (e) { } arm(); }, 9000); };
        arm();
        quitP.then(() => { clearTimeout(idle); answerCb = null; rej(ABORT); });
        answerCb = b => {
          clearTimeout(idle); answerCb = null;
          if (b.ok) { res({ ok: true, bub: b }); return; }
          audio.sfx('boing');
          b.state = 'bounce'; b.bt = performance.now() / 1000; b.dim = true;
          for (const o of bubs) if (o.state !== 'gone') o.el.disabled = true;
          setTimeout(() => { if (b.state !== 'gone') b.el.classList.add('F-dim'); }, 400);
          fx.burst(b.x, b.y, { n: 8, types: ['spark'], hue: 220, speed: 200, size: 10 });
          res({ ok: false, bub: b });
        };
      });
    }
    function clearBubs() { for (const o of bubs) if (o.state !== 'gone' && o.state !== 'leave') { o.state = 'leave'; o.lt = performance.now() / 1000; o.el.disabled = true; } }
    // ----- sai: Quái Mây ném đám mây giông vào Bum, mất 1 tim + 1 sao, Quái Mây hồi 1 tim
    async function punish(b) {
      set('punish');
      setBoss(B, 'throw'); audio.sfx('throwIt');
      await pause(420);
      const bs = view.bossScreen(), tgt = { x: L.bum.l + L.bum.w * 0.5, y: L.bum.t + L.bum.h * 0.35 };
      fx.storm(bs.x - bs.r * 0.3, bs.y, tgt.x, tgt.y, 0.6); audio.sfx('whoosh');
      await pause(600);
      audio.sfx('boom'); audio.sfx('zap');
      shake = 16; flash.style.background = '#c9b8ff'; flashV = 0.45; setTimeout(() => { flash.style.background = '#fff'; }, 500);
      fx.burst(tgt.x, tgt.y, { n: 24, types: ['spark', 'star'], hues: [55, 260], speed: 380, size: 14 }); fx.puffs(tgt.x, tgt.y, 60, 8);
      bumEl.classList.remove('F-knock'); void bumEl.offsetWidth; bumEl.classList.add('F-knock'); setTimeout(() => bumEl.classList.remove('F-knock'), 850);
      bum.mood('sad'); setBean('wow');
      lives = Math.max(0, lives - 1); teamH[lives].classList.add('F-lost');
      if (G.state) { G.state.stars = Math.max(0, (G.state.stars || 0) - 1); try { G.save && G.save(); document.dispatchEvent(new CustomEvent('g-stars')); } catch (e) { } }
      pow(tgt.x + 40, L.bum.t - 20, '-1 ⭐', 'F-minus');
      await pause(500);
      if (B.hits > 0) { B.hits--; const h = hearts[B.hits]; h.classList.remove('F-lost'); h.classList.add('F-heal'); setTimeout(() => h.classList.remove('F-heal'), 800); const r = h.getBoundingClientRect(); fx.burst(r.x + r.width / 2, r.y + r.height / 2, { n: 14, types: ['star'], hues: [280, 320], speed: 200, size: 10, g: 50 }); audio.sfx('sparkle'); }
      setBoss(B, 'laugh'); audio.sfx('laugh');
      await say(T.bossHit);
      bum.mood('happy'); setBean('happy');
    }
    // ----- giảng giải
    async function explain(q, wrongV) {
      set('explain' + q.kind);
      const card = G.el('div', 'F-exp'); root.appendChild(card);
      try {
        if (q.kind === 'L') {
          card.innerHTML = `<div class="F-big">${q.tgt}<i>✅</i></div><div class="F-big F-no">${wrongV}<i style="font-size:48px;right:-34px">❌</i></div>`;
          await say([T.oops, T.feat(q.tgt), T.feat2(wrongV)]);
        } else {
          const n = q.n;
          card.innerHTML = `<div class="F-big">${n}</div><div class="F-dots">${'<b></b>'.repeat(n)}</div>`;
          const dots = card.querySelectorAll('.F-dots b');
          await say([T.oops, T.countUp]);
          let i = 0; const per = G.MUTE ? 90 : 560;
          const tmr = setInterval(() => { if (i < dots.length) { dots[i++].classList.add('on'); audio.sfx('spawn', 0); } else clearInterval(tmr); }, per);
          await Promise.all([say(T.count(n)), wait(per * (n + 1) + (G.MUTE ? 0 : 500))]);
          clearInterval(tmr); dots.forEach(d => d.classList.add('on'));
          await pause(400);
        }
      } finally { card.remove(); }
    }
    // ----- thua: thẻ "Chơi lại" / về nhà
    async function loseCard() {
      set('lose');
      clearBubs(); setBoss(B, 'laugh'); audio.sfx('laugh'); bum.mood('sad'); setBean('sad');
      const ov = G.el('div', 'F-lose', '<div><canvas width="400" height="364"></canvas><h2>Quái Mây thắng rồi!</h2><div class="F-row"><button class="F-again">🔄</button><button class="F-quit">🏠</button></div></div>');
      drawBossFace(ov.querySelector('canvas'), 'laugh', [0, 0]);
      { const c = ov.querySelector('canvas').getContext('2d'); c.globalCompositeOperation = 'destination-over'; c.fillStyle = BODY_L; c.beginPath(); c.arc(200, 190, 175, 0, PI * 2); c.fill(); }
      root.appendChild(ov);
      const pick2 = new Promise(r => {
        ov.querySelector('.F-again').addEventListener('pointerdown', e => { e.preventDefault(); audio.sfx('chime'); r(true); });
        ov.querySelector('.F-quit').addEventListener('pointerdown', e => { e.preventDefault(); r(false); });
      });
      say(T.lose).catch(() => { });
      const v = await Promise.race([pick2, quitP.then(() => false)]);
      ov.remove(); chk();
      if (v) G.stop && G.stop();
      return v;
    }
    async function attack(final, combo, b) {
      const r = B.hits;
      set('hit' + r);
      const hue = +b.el.style.getPropertyValue('--h') || 190;
      // bong bóng vỡ thành quả cầu năng lượng bay về Bum
      b.state = 'gone'; b.el.classList.add('F-pop'); setTimeout(() => b.el.remove(), 300);
      audio.sfx('bubblePop'); audio.sfx('chime');
      fx.burst(b.x, b.y, { n: 30, types: ['spark', 'star'], hues: [hue, 50], speed: 380, size: 14, g: 100 }); fx.ring(b.x, b.y, { r: L.bubD * 0.8, hue, w: 10 });
      for (const o of bubs) if (o.state !== 'gone' && o !== b) { o.state = 'leave'; o.lt = performance.now() / 1000; }
      const hand = bumHand();
      fx.orb(b.x, b.y, hand.x, hand.y, hue, 0.4);
      await pause(380);
      bum.mood('cheer'); bum.anim('cheer');
      audio.sfx('charge', final ? 1.1 : 0.55);
      fx.charge(hand.x, hand.y, hue, final ? 1.1 : 0.55);
      if (combo >= 2) pow(hand.x, L.bum.t - 10, `⚡x${combo}`, 'F-combo');
      setBean('cheer'); jump(beanEl, final ? 2 : 1);
      if (final) {
        dinoEl.innerHTML = charHTML(snaps, 'dino', 'cheer'); jump(dinoEl, 2);
        const dm = dinoMouth(); fx.charge(dm.x, dm.y, 25, 1.0);
        say(T.final).catch(() => { });
        await pause(1150);
      } else await pause(560);
      const bs = view.bossScreen(), tgt = { x: bs.x - bs.r * 0.15, y: bs.y + bs.r * 0.05 };
      audio.sfx('zap', final);
      fx.beam(hand.x, hand.y, tgt.x, tgt.y, { hue, w: final ? 70 : 44, dur: final ? 1.5 : 0.75 });
      if (final) { const dm = dinoMouth(); fx.beam(dm.x, dm.y, tgt.x, tgt.y + 30, { hue: 22, w: 56, dur: 1.45 }); const bh = beanHand(); fx.beam(bh.x, bh.y, tgt.x, tgt.y - 30, { hue: 320, w: 40, dur: 1.4 }); }
      else { const bh = beanHand(); fx.orb(bh.x, bh.y, tgt.x, tgt.y - 20, 320, 0.4); setTimeout(() => !dead && fx.burst(tgt.x, tgt.y - 20, { n: 16, types: ['star'], hues: [320, 50], speed: 300, size: 14 }), 400); }
      await pause(170);
      // TRÚNG!
      setBoss(B, final ? 'bighit' : 'hit'); B.hits = Math.min(5, B.hits + 1); B.flash = 1;
      audio.sfx('boom', final);
      shake = final ? 34 : 16; flashV = final ? 0.85 : 0.4;
      if (final) slowUntil = performance.now() + 900;
      fx.burst(tgt.x, tgt.y, { n: final ? 70 : 36, types: ['spark', 'star', 'spark'], hues: [hue, 50, 0], speed: final ? 700 : 480, size: 16, g: 260 });
      fx.ring(tgt.x, tgt.y, { r: bs.r * (final ? 2.4 : 1.5), hue: 50, w: 18 }); fx.puffs(tgt.x, tgt.y, bs.r * 0.5, final ? 14 : 6);
      pow(tgt.x + rnd(-40, 40), tgt.y - bs.r * 0.9, final ? 'ĐÙNG!!' : pick(['BÙM!', 'BỐP!', 'CHÍU!', 'ĐOÀNG!']));
      hearts[B.hits - 1].classList.add('F-lost');
      if (final) { await pause(500); fx.burst(tgt.x, tgt.y, { n: 50, types: ['star'], hues: [50, 320, 190], speed: 650, size: 20, g: 300 }); shake = 26; flashV = 0.6; audio.sfx('boom', true); await pause(900); }
      else await pause(750);
      bum.anim('idle');
      dinoEl.innerHTML = charHTML(snaps, 'dino', 'happy'); setBean('happy');
      if (r === 2) setEm('wow');
      if (!final) { await say(r === 0 ? [pick(G.PRAISE || ['Giỏi quá!']), T.sibHelp, T.ouch[r]] : [pick(G.PRAISE || ['Giỏi quá!']), T.ouch[r]]); }
    }

    let result;
    try { result = await Promise.race([flow(), quitP]); }
    catch (e) { if (e !== ABORT) console.warn('finale lỗi', e); result = { quit: true, error: e !== ABORT ? String(e) : undefined }; }
    // ---- dọn dẹp
    dead = true; answerCb = null;
    try { G.stop && G.stop(); } catch (e) { }
    fade.style.opacity = '1';
    await wait(450);
    cancelAnimationFrame(raf);
    window.removeEventListener('resize', onResize);
    audio.dispose();
    try { bum.dispose(); } catch (e) { }
    try { view.dispose(); } catch (e) { }
    fx.clear();
    container.innerHTML = '';
    api.phase = 'done';
    return result && result.error ? { quit: true } : result;
  }

  const api = { play, phase: 'idle', phrases };
  G.finale = api;
})();

