// ===== Bum Giải Cứu Em — lớp "đánh Quái Mây" 3D cho mọi bài học (battle.js) =====
// Shell gọi: G.battle.start(layerEl, les) · await G.battle.win(result) · G.battle.end()
// Đúng (G.cheer) = Bum tung chưởng trúng Quái Mây; sai (G.retry) = Quái Mây trêu nhẹ. Chỉ khi đang có trận.
// 3D: KID3D (Bum) + 1 renderer three.js riêng cho Quái Mây (tối đa 2 WebGL context). Không có THREE -> 2D (SVG + CSS).
// Nhạc nền WebAudio thủ tục (mỗi vùng một giọng/nhịp), nhỏ, tự hạ khi đang đọc; tắt khi G.MUTE hoặc G.LS 'music' = false.
(function () {
  const G = (window.G = window.G || {});
  const INK = '#2b2140';
  const PI = Math.PI;

  // ---------------------------------------------------------------- vị trí theo bài (toạ độ thiết kế 1280x800)
  // bum/mon: {l|r, t|b, w, h}; mon.bar: 'top' (thanh máu trên đầu) | 'left' (thanh máu bên trái, cho dải hẹp)
  const LAYOUT = {
    cards: { hearts: { l: 256, b: 200, sz: 40 }, bum: { l: 252, b: 2, w: 150, h: 192 }, bean: { l: 372, b: 0, w: 108, h: 140 }, mon: { r: 14, t: 258, w: 172, h: 196 } },
    hunt: { hearts: { l: 296, t: 64, sz: 30 }, bum: { l: 112, t: 2, w: 104, h: 112, badge: [176, 4] }, bean: { l: 204, t: 20, w: 80, h: 94 }, mon: { r: 14, t: 0, w: 120, h: 114, bar: 'left' } },
    build: { hearts: { l: 210, b: 206, sz: 40 }, bum: { l: 205, b: 2, w: 160, h: 200 }, bean: { l: 350, b: 0, w: 112, h: 146 }, mon: { r: 78, t: 168, w: 182, h: 206 } },
    math: { hearts: { l: 176, t: 368, sz: 38 }, bum: { l: 16, t: 336, w: 160, h: 210 }, bean: { l: 140, t: 420, w: 108, h: 140 }, mon: { r: 28, t: 300, w: 172, h: 200 } },
    listen: { hearts: { l: 12, b: 200, sz: 40 }, bum: { l: 8, b: 0, w: 150, h: 196 }, bean: { l: 136, b: 0, w: 100, h: 132 }, mon: { r: 18, t: 376, w: 182, h: 194 } },
    _def: { hearts: { l: 14, b: 196, sz: 40 }, bum: { l: 12, b: 0, w: 150, h: 188 }, bean: { l: 140, b: 0, w: 104, h: 136 }, mon: { r: 12, t: 112, w: 164, h: 186 } },
  };
  LAYOUT.review = Object.assign({}, LAYOUT._def, { mon: { r: 8, t: 92, w: 196, h: 236 } });
  // biến thể Quái Mây theo vùng
  const MON = {
    cards: { body: '#fff1b8', acc: 'leaf', c1: '#4fbf4a', c2: '#2f8f3a', cheek: '#ff9fb5' },
    hunt: { body: '#c4adff', acc: 'crystal', c1: '#ff7aa2', c2: '#7ae0ff', cheek: '#ff8fc0' },
    build: { body: '#ffb3cf', acc: 'party', c1: '#ffd23f', c2: '#3fa9f5', cheek: '#ff7aa2' },
    math: { body: '#8fcaff', acc: 'beanie', c1: '#ff9f43', c2: '#ffffff', cheek: '#ff9fb5' },
    listen: { body: '#ffd36b', acc: 'phones', c1: '#3fa9f5', c2: '#ff7aa2', cheek: '#ff9f80' },
    _def: { body: '#d9d0ff', acc: 'horns', c1: '#ffd23f', c2: '#ff9f43', cheek: '#ff9fb5' },
  };
  // nhạc: root (MIDI), bpm, kiểu sóng giai điệu
  const MUS = {
    cards: { root: 60, bpm: 112, wave: 'triangle', seed: 11 },
    hunt: { root: 57, bpm: 100, wave: 'sine', seed: 23 },
    build: { root: 62, bpm: 120, wave: 'square', seed: 37 },
    math: { root: 64, bpm: 106, wave: 'triangle', seed: 41 },
    listen: { root: 65, bpm: 94, wave: 'sine', seed: 53 },
    _def: { root: 60, bpm: 110, wave: 'triangle', seed: 7 },
  };

  const heroName = () => (G.state && G.state.heroName) || 'Bum';
  const OUCH = 'Ui da!';
  const LOSE_LINES = ['Ôi! Quái Mây thắng rồi!', 'Mình nghe kỹ, nghĩ kỹ rồi mới chạm nhé. Thử lại nào!'];
  const MINI_LOSE = ['Ôi! Bạn quái trêu thắng rồi!', LOSE_LINES[1]];      // thua trong bài có quái nhỏ
  const sibName = () => (G.state && G.state.sibName) || 'Bean';
  const LINE_WIN = () => `${heroName()} và ${sibName()} tung chưởng!`;
  if (G.addPhrases) G.addPhrases(() => { const h = (G.state && G.state.heroName) || 'Bum', sb = (G.state && G.state.sibName) || 'Bean'; return [...new Set([`${h} và ${sb} tung chưởng!`, ...LOSE_LINES, MINI_LOSE[0], OUCH])]; });   // bài có trận đánh là của Bum, trừ Quái Cũ chung cho hai bé

  // ---------------------------------------------------------------- CSS
  const CSS = `
.bt-root{position:absolute;inset:0;pointer-events:none;overflow:hidden;contain:layout style}
.bt-root *{pointer-events:none}
.bt-box{position:absolute}
.bt-bum{filter:drop-shadow(0 6px 6px rgba(43,33,64,.18))}
.bt-bum::after{content:'';position:absolute;left:18%;right:18%;bottom:1%;height:8%;border-radius:50%;background:rgba(43,33,64,.18);z-index:-1}
.bt-in{animation:bt-in .55s cubic-bezier(.2,1.6,.4,1) both}
@keyframes bt-in{from{transform:scale(.2) translateY(40px);opacity:0}to{transform:none;opacity:1}}
.bt-mon3d{position:absolute;left:0;right:0;bottom:0}
.bt-bar{position:absolute;height:22px;border-radius:14px;background:#fffaf0;border:4px solid ${INK};box-shadow:0 3px 0 rgba(43,33,64,.25);overflow:hidden}
.bt-bar i{position:absolute;left:0;top:0;bottom:0;border-radius:10px;transition:width .45s cubic-bezier(.3,1.4,.5,1),background-color .3s}
.bt-bar .g{background:#ffffff;opacity:.85;transition:width .5s .45s ease-in}
.bt-bar .f{background:#5cd65c;box-shadow:inset 0 -5px 0 rgba(0,0,0,.12),inset 0 4px 0 rgba(255,255,255,.45)}
.bt-bar.low .f{background:#ff7aa2;animation:bt-blink .6s infinite alternate}
.bt-bar.mid .f{background:#ffc83f}
@keyframes bt-blink{to{filter:brightness(1.3)}}
.bt-bar.hit{animation:bt-barhit .35s}
@keyframes bt-barhit{25%{transform:translateY(3px) scale(1.06,.9)}60%{transform:translateY(-2px)}}
.bt-barico{position:absolute;width:34px;height:34px;border-radius:50%;background:#fffaf0;border:4px solid ${INK};font-size:20px;line-height:26px;text-align:center}
.bt-fx{position:absolute;inset:0}
.bt-ball{position:absolute;left:0;top:0;width:66px;height:66px;margin:-33px 0 0 -33px;border-radius:50%;opacity:0;will-change:transform,opacity;
 background:radial-gradient(circle at 50% 50%,#fff 0 22%,#fff7a8 34%,#ffc21a 52%,rgba(255,150,0,.55) 62%,rgba(255,140,0,0) 72%)}
.bt-ball::after{content:'★';position:absolute;inset:0;text-align:center;font-size:30px;line-height:64px;color:#fff;text-shadow:0 0 8px #ffb000}
.bt-ball.sup{background:radial-gradient(circle,#fff 0 20%,#ffe8ff 30%,#ff7aa2 44%,#7ae0ff 56%,rgba(122,224,255,.5) 63%,rgba(122,224,255,0) 72%)}
.bt-ball.tr::after{content:''}
.bt-ball.bn{width:40px;height:40px;margin:-20px 0 0 -20px;background:radial-gradient(circle,#fff 0 24%,#ffe3f0 36%,#ff7aa2 54%,rgba(255,122,162,0) 72%)}
.bt-ball.bn::after{content:'✦';font-size:20px;line-height:40px;text-shadow:0 0 6px #ff7aa2}
.bt-ring{position:absolute;left:0;top:0;width:120px;height:120px;margin:-60px 0 0 -60px;border-radius:50%;border:10px solid #fff3a0;box-shadow:0 0 18px #ffd23f, inset 0 0 18px #ffd23f;opacity:0}
.bt-p{position:absolute;left:0;top:0;width:30px;height:30px;margin:-15px 0 0 -15px;font-size:28px;line-height:30px;text-align:center;opacity:0;text-shadow:0 2px 3px rgba(43,33,64,.25);will-change:transform,opacity}
.bt-txt{position:absolute;left:0;top:0;white-space:nowrap;font-weight:900;color:#fff;opacity:0;transform-origin:50% 50%;
 -webkit-text-stroke:7px ${INK};paint-order:stroke fill;text-shadow:0 5px 0 rgba(43,33,64,.35);letter-spacing:1px}
.bt-flash{position:absolute;inset:0;opacity:0;background:radial-gradient(circle at var(--x,50%) var(--y,50%),rgba(255,255,255,.95),rgba(255,248,200,.35) 28%,rgba(255,255,255,0) 55%)}
.bt-streak{position:absolute;padding:2px 12px 4px;border-radius:18px;background:#ff7a3d;border:4px solid ${INK};color:#fff;font-weight:900;font-size:24px;line-height:28px;
 box-shadow:0 3px 0 rgba(43,33,64,.3);transform:scale(0);transition:transform .3s cubic-bezier(.2,1.7,.4,1)}
.bt-streak.on{transform:scale(1) rotate(-6deg)}
.bt-streak.on.pump{animation:bt-pump .35s}
@keyframes bt-pump{40%{transform:scale(1.35) rotate(4deg)}}
.bt-hearts{position:absolute;display:flex;gap:4px;filter:drop-shadow(0 3px 0 rgba(43,33,64,.35))}
.bt-hearts span{display:block;line-height:1;transition:transform .25s,filter .3s,opacity .3s}
.bt-hearts span.lost{filter:grayscale(1) brightness(1.6);opacity:.45;transform:scale(.8)}
.bt-hearts span.pop{animation:bt-hpop .6s}
@keyframes bt-hpop{30%{transform:scale(1.6) rotate(-10deg)}60%{transform:scale(.9)}}
.bt-storm{position:absolute;left:0;top:0;width:80px;height:80px;margin:-40px 0 0 -40px;font-size:64px;line-height:80px;text-align:center;opacity:0;filter:drop-shadow(0 0 8px rgba(120,110,160,.8))}
.bt-rflash{position:absolute;inset:0;opacity:0;background:radial-gradient(circle at var(--x,20%) var(--y,80%),rgba(255,60,80,.75),rgba(255,90,110,.25) 25%,rgba(255,80,100,0) 45%)}
.bt-dizzy{position:absolute;width:60px;height:24px;margin-left:-30px;animation:bt-diz 1s linear infinite;font-size:26px;line-height:24px;text-align:center}
@keyframes bt-diz{0%{transform:rotate(0) translateX(18px) rotate(0)}100%{transform:rotate(360deg) translateX(18px) rotate(-360deg)}}
.bt-root .bt-dim,.bt-root .bt-dim *{pointer-events:auto}
.bt-dim{position:absolute;inset:0;background:rgba(43,33,64,.5);display:flex;align-items:center;justify-content:center;opacity:0;transition:opacity .35s;touch-action:none}
.bt-dim.on{opacity:1}
.bt-card{background:#fffaf0;border:6px solid ${INK};border-radius:40px;box-shadow:0 10px 0 rgba(43,33,64,.35);padding:30px 44px 34px;text-align:center;max-width:78vw;transform:scale(.5);transition:transform .45s cubic-bezier(.2,1.6,.4,1)}
.bt-dim.on .bt-card{transform:none}
.bt-card .ic{font-size:84px;line-height:1}
.bt-card h2{margin:8px 0 6px;font-size:46px;color:${INK};font-weight:900}
.bt-card p{margin:0 0 24px;font-size:28px;color:#5a4a8a;font-weight:700;line-height:1.3}
.bt-card .row{display:flex;gap:26px;justify-content:center;align-items:center}
.bt-card button{font:inherit;font-weight:900;border:5px solid ${INK};border-radius:60px;box-shadow:0 7px 0 rgba(43,33,64,.35);cursor:pointer;color:#fff}
.bt-card .again{background:#ff7aa2;font-size:40px;min-height:104px;padding:0 44px}
.bt-card .home{background:#7fd3ff;font-size:46px;width:104px;height:104px;padding:0}
.bt-card button:active{transform:translateY(5px);box-shadow:0 2px 0 rgba(43,33,64,.35)}
.bt-m2.dance .in{animation:bt-wig 1.1s infinite}
/* ---- 2D (không có 3D) ---- */
.bt-m2{position:absolute;left:0;right:0;bottom:0;animation:bt-float 2.4s ease-in-out infinite}
.bt-m2 svg,.bt-b2 svg{width:100%;height:100%;display:block;overflow:visible}
.bt-m2 .in{width:100%;height:100%;transform-origin:50% 85%}
.bt-m2.hit .in{animation:bt-squash .55s}
.bt-m2.tease .in{animation:bt-wig 1.1s}
.bt-m2.ko{animation:bt-ko .82s cubic-bezier(.5,0,.8,.4) forwards}
@keyframes bt-float{50%{transform:translateY(-8px)}}
@keyframes bt-squash{15%{transform:scale(1.25,.72) translateX(10px)}40%{transform:scale(.9,1.12)}65%{transform:scale(1.06,.95)}}
@keyframes bt-wig{10%,30%,50%,70%{transform:rotate(-9deg) translateY(-6px)}20%,40%,60%,80%{transform:rotate(9deg)}}
@keyframes bt-ko{20%{transform:scale(1.2,.8)}100%{transform:translate(40px,-180px) rotate(720deg) scale(.15);opacity:0}}
.bt-b2{position:absolute;inset:0;transform-origin:50% 100%}
.bt-b2.cheer{animation:bt-jump .45s 2}
.bt-b2.spin{animation:bt-spin .9s}
@keyframes bt-jump{50%{transform:translateY(-22%) scale(1.05)}}
@keyframes bt-spin{50%{transform:translateY(-15%) rotateY(180deg)}100%{transform:rotateY(360deg)}}
`;
  function ensureCss() {
    if (document.getElementById('bt-css')) return;
    const s = document.createElement('style'); s.id = 'bt-css'; s.textContent = CSS; document.head.appendChild(s);
  }

  // ---------------------------------------------------------------- âm thanh (WebAudio)
  let AC = null, master = null, musBus = null, sfxBus = null, noiseBuf = null;
  const audioOn = () => !G.MUTE;
  function ac() {
    if (!audioOn()) return null;
    try {
      if (!AC) {
        AC = new (window.AudioContext || window.webkitAudioContext)();
        master = AC.createGain(); master.gain.value = 0.9; master.connect(AC.destination);
        musBus = AC.createGain(); musBus.gain.value = 0; musBus.connect(master);
        sfxBus = AC.createGain(); sfxBus.gain.value = 0.55; sfxBus.connect(master);
        const n = AC.sampleRate | 0; noiseBuf = AC.createBuffer(1, n, AC.sampleRate);
        const d = noiseBuf.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
      }
      if (AC.state === 'suspended') AC.resume().catch(() => {});
      return AC;
    } catch (e) { return null; }
  }
  const mtof = m => 440 * Math.pow(2, (m - 69) / 12);
  function note(bus, f, t, dur, type, vol, glideTo) {
    const o = AC.createOscillator(), g = AC.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t);
    if (glideTo) o.frequency.exponentialRampToValueAtTime(glideTo, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(bus); o.start(t); o.stop(t + dur + 0.02);
  }
  function noise(bus, t, dur, vol, ftype, f0, f1, q) {
    const s = AC.createBufferSource(); s.buffer = noiseBuf; s.loop = true;
    const fl = AC.createBiquadFilter(); fl.type = ftype; fl.Q.value = q || 1;
    fl.frequency.setValueAtTime(f0, t); if (f1) fl.frequency.exponentialRampToValueAtTime(f1, t + dur);
    const g = AC.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(fl); fl.connect(g); g.connect(bus); s.start(t, Math.random() * 0.5); s.stop(t + dur + 0.02);
  }
  const SFX = {
    whoosh(sup) { if (!ac()) return; const t = AC.currentTime; noise(sfxBus, t, 0.34, sup ? 0.5 : 0.35, 'bandpass', 500, 3200, 1.4); note(sfxBus, sup ? 520 : 440, t, 0.3, 'triangle', 0.12, sup ? 1560 : 1100); },
    impact(level) {
      if (!ac()) return; const t = AC.currentTime;
      note(sfxBus, 340, t, 0.28, 'sine', 0.5, 70);                    // bụp
      noise(sfxBus, t, 0.16, 0.35, 'highpass', 1800, 0, 0.7);          // tách
      note(sfxBus, 620, t + 0.03, 0.22, 'triangle', 0.18, 300);        // boing
      const sp = level >= 3 ? [1319, 1568, 2093, 2637] : level === 2 ? [1175, 1568, 2093] : [1568, 2093];
      sp.forEach((f, i) => note(sfxBus, f, t + 0.06 + i * 0.06, 0.18, 'square', 0.05));
    },
    miss() { // "na-na" trêu, nhẹ nhàng
      if (!ac()) return; const t = AC.currentTime;
      [[784, 0], [659, 0.16], [880, 0.32], [784, 0.48]].forEach(([f, d]) => note(sfxBus, f, t + d, 0.15, 'triangle', 0.12, f * 0.97));
      note(sfxBus, 220, t, 0.5, 'sine', 0.08, 180);
    },
    ko() {
      if (!ac()) return; const t = AC.currentTime;
      noise(sfxBus, t, 0.5, 0.45, 'bandpass', 300, 4000, 1);
      note(sfxBus, 200, t, 0.6, 'sawtooth', 0.08, 900);
      [523, 659, 784, 1047, 1319, 1568, 2093].forEach((f, i) => note(sfxBus, f, t + 0.45 + i * 0.07, 0.25, 'square', 0.06));
      note(sfxBus, 900, t + 0.9, 0.12, 'sine', 0.4, 1800);              // bốp!
      noise(sfxBus, t + 0.9, 0.3, 0.4, 'highpass', 2500, 0, 0.7);
    },
    windup() { if (!ac()) return; const t = AC.currentTime; note(sfxBus, 300, t, 0.25, 'triangle', 0.12, 520); },
    zap() { if (!ac()) return; const t = AC.currentTime; noise(sfxBus, t, 0.3, 0.3, 'bandpass', 2500, 600, 1.2); note(sfxBus, 900, t, 0.25, 'square', 0.06, 200); },
    ouch() { if (!ac()) return; const t = AC.currentTime; note(sfxBus, 520, t, 0.3, 'triangle', 0.2, 180); noise(sfxBus, t, 0.12, 0.25, 'lowpass', 900, 0, 0.7); },
    lose() { if (!ac()) return; const t = AC.currentTime; [[392, 0], [370, 0.3], [349, 0.6], [330, 0.9]].forEach(([f, d], i) => note(sfxBus, f, t + d, i === 3 ? 0.8 : 0.28, 'triangle', 0.14, i === 3 ? 300 : f * 0.98)); },
    appear() { if (!ac()) return; const t = AC.currentTime; note(sfxBus, 300, t, 0.25, 'sine', 0.2, 900); note(sfxBus, 1200, t + 0.2, 0.12, 'triangle', 0.08); },
  };

  // ---- nhạc nền: vòng lặp 8 ô nhịp, ngũ cung trưởng, bass + trống nhẹ
  const music = { on: false, timer: 0, step: 0, next: 0, cfg: null, mel: null, ducked: false };
  function rng(seed) { let s = seed >>> 0 || 1; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
  function makeMelody(seed) {
    const R = rng(seed), PENT = [0, 2, 4, 7, 9, 12, 14, 16];
    const phrase = () => { const a = []; let i = 2 + (R() * 3 | 0); for (let k = 0; k < 16; k++) { if (k % 4 !== 0 && R() < 0.22) { a.push(-1); continue; } i = Math.max(0, Math.min(PENT.length - 1, i + ((R() * 5 | 0) - 2))); a.push(PENT[i]); } a[15] = -1; return a; };
    const A = phrase(), B = phrase(), A2 = A.slice(); A2[12] = 0; A2[13] = 4; A2[14] = 0; A2[15] = -1;
    return [].concat(A, A2, B, A2); // 64 nốt móc đơn = 8 ô nhịp
  }
  const CHORDS = [0, 7, 9, 5, 0, 7, 5, 0]; // I V vi IV ...
  function musicStart(id) {
    musicStop();
    if (!audioOn() || !G.LS || !G.LS.get('music', true) || !ac()) return;
    music.cfg = MUS[id] || MUS._def; music.mel = makeMelody(music.cfg.seed);
    music.on = true; music.step = 0; music.next = AC.currentTime + 0.25; music.ducked = false;
    musBus.gain.cancelScheduledValues(AC.currentTime); musBus.gain.setValueAtTime(0, AC.currentTime); musBus.gain.linearRampToValueAtTime(0.32, AC.currentTime + 1.2);
    music.timer = setInterval(musicTick, 40);
  }
  function musicTick() {
    if (!music.on || !AC) return;
    const now = AC.currentTime;
    const sp = !!(G.isSpeaking && G.isSpeaking());
    if (sp !== music.ducked) { music.ducked = sp; musBus.gain.setTargetAtTime(sp ? 0.09 : 0.32, now, sp ? 0.06 : 0.35); }
    if (document.hidden) { music.next = Math.max(music.next, now + 0.1); return; }
    const c = music.cfg, st = 60 / c.bpm / 2;
    while (music.next < now + 0.15) {
      const t = music.next, k = music.step % 64, bar = (k / 8) | 0, chord = c.root + CHORDS[bar];
      const m = music.mel[k];
      if (m >= 0) note(musBus, mtof(c.root + 12 + m), t, st * 1.6, c.wave, c.wave === 'square' ? 0.05 : 0.11);
      if (k % 2 === 0) note(musBus, mtof(chord - 24 + (k % 4 === 2 ? 7 : 0)), t, st * 1.8, 'triangle', 0.16);
      if (k % 4 === 0) note(musBus, 150, t, 0.16, 'sine', 0.22, 45);           // trống trầm
      if (k % 2 === 1) noise(musBus, t, 0.05, 0.05, 'highpass', 6000, 0, 0.7); // xèng
      if (k % 8 === 4) noise(musBus, t, 0.12, 0.07, 'bandpass', 1800, 0, 0.8); // vỗ tay
      if (k % 16 === 0) [0, 4, 7].forEach(i => note(musBus, mtof(chord + i), t, st * 6, 'sine', 0.025)); // đệm
      music.next += st; music.step++;
    }
  }
  function musicStop(fade) {
    music.on = false; clearInterval(music.timer); music.timer = 0;
    if (AC && musBus) { const t = AC.currentTime; musBus.gain.cancelScheduledValues(t); musBus.gain.setValueAtTime(musBus.gain.value, t); musBus.gain.linearRampToValueAtTime(0, t + (fade || 0.15)); }
  }

  // ---------------------------------------------------------------- Quái Mây 3D
  function faceDraw(ctx, W, H, mood, cheek) {
    ctx.clearRect(0, 0, W, H); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const ex = [W * 0.3, W * 0.7], ey = H * 0.4, my = H * 0.72;
    const ell = (x, y, rx, ry, f, s, lw) => { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, PI * 2); if (f) { ctx.fillStyle = f; ctx.fill(); } if (s) { ctx.strokeStyle = s; ctx.lineWidth = lw; ctx.stroke(); } };
    const stroke = (lw) => { ctx.strokeStyle = INK; ctx.lineWidth = lw; ctx.stroke(); };
    ctx.globalAlpha = 0.55; ell(W * 0.13, H * 0.62, 46, 28, cheek); ell(W * 0.87, H * 0.62, 46, 28, cheek); ctx.globalAlpha = 1;
    const openEye = (x, wink) => {
      if (wink) { ctx.beginPath(); ctx.moveTo(x - 40, ey + 6); ctx.quadraticCurveTo(x, ey - 34, x + 40, ey + 6); stroke(13); return; }
      ell(x, ey, 84, 98, '#ffffff', INK, 13);
      ell(x + 6, ey + 16, 60, 72, INK);
      ell(x + 6, ey + 34, 36, 30, '#6a55a8');
      ell(x - 14, ey - 10, 22, 26, '#ffffff'); ell(x + 30, ey + 46, 11, 11, '#ffffff');
    };
    if (mood === 'blink') { for (const x of ex) { ctx.beginPath(); ctx.moveTo(x - 42, ey + 4); ctx.quadraticCurveTo(x, ey + 26, x + 42, ey + 4); stroke(13); } }
    else if (mood === 'oof') { for (let i = 0; i < 2; i++) { const x = ex[i], s = i ? -1 : 1; ctx.beginPath(); ctx.moveTo(x - 34 * s, ey - 30); ctx.lineTo(x + 26 * s, ey); ctx.lineTo(x - 34 * s, ey + 30); stroke(14); } }
    else if (mood === 'laugh') { for (const x of ex) { ctx.beginPath(); ctx.moveTo(x - 42, ey + 12); ctx.quadraticCurveTo(x, ey - 36, x + 42, ey + 12); stroke(14); } }
    else if (mood === 'ko') { for (const x of ex) { ctx.beginPath(); for (let a = 0; a < PI * 5; a += 0.25) { const r = 6 + a * 3.4; ctx.lineTo(x + Math.cos(a) * r, ey + Math.sin(a) * r); } stroke(9); } }
    else if (mood === 'tease') { openEye(ex[0], false); openEye(ex[1], true); }
    else { openEye(ex[0], false); openEye(ex[1], false); }
    // miệng
    ctx.beginPath();
    if (mood === 'oof') { ell(W / 2, my + 6, 28, 34, '#5a2340', INK, 10); ell(W / 2, my + 22, 16, 12, '#ff7aa2'); }
    else if (mood === 'laugh') {
      ctx.moveTo(W / 2 - 70, my - 14); ctx.quadraticCurveTo(W / 2, my - 4, W / 2 + 70, my - 14); ctx.quadraticCurveTo(W / 2, my + 90, W / 2 - 70, my - 14); ctx.closePath();
      ctx.fillStyle = '#5a2340'; ctx.fill(); stroke(10);
      ell(W / 2, my + 34, 30, 18, '#ff7aa2');
    } else if (mood === 'ko') { ctx.moveTo(W / 2 - 54, my); for (let i = 1; i <= 6; i++) ctx.lineTo(W / 2 - 54 + i * 18, my + (i % 2 ? -12 : 10)); stroke(10); }
    else if (mood === 'tease') {
      ctx.moveTo(W / 2 - 52, my - 6); ctx.quadraticCurveTo(W / 2, my + 30, W / 2 + 52, my - 6); stroke(11);
      ctx.beginPath(); ctx.moveTo(W / 2 - 20, my + 10); ctx.quadraticCurveTo(W / 2 - 22, my + 58, W / 2 + 2, my + 58); ctx.quadraticCurveTo(W / 2 + 24, my + 58, W / 2 + 22, my + 8);
      ctx.fillStyle = '#ff7aa2'; ctx.fill(); stroke(8);
    } else { // cười ranh mãnh "w" + răng nanh nhỏ
      ctx.moveTo(W / 2 - 50, my - 8); ctx.quadraticCurveTo(W / 2 - 25, my + 22, W / 2, my - 2); ctx.quadraticCurveTo(W / 2 + 25, my + 22, W / 2 + 50, my - 8); stroke(11);
      ctx.beginPath(); ctx.moveTo(W / 2 + 14, my + 6); ctx.lineTo(W / 2 + 22, my + 24); ctx.lineTo(W / 2 + 30, my + 4); ctx.closePath(); ctx.fillStyle = '#ffffff'; ctx.fill(); stroke(5);
    }
  }

  function Monster3D(T, box, variant, faceDir) {
    const V = MON[variant] || MON._def;
    const disp = [];
    const keep = x => { disp.push(x); return x; };
    const gl = window.KID3D.gl.take(), renderer = gl.r;            // renderer mượn của kho trong kid3d.js, shader đã dịch sẵn
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    renderer.setClearColor(0x000000, 0);
    const cvs = renderer.domElement;
    cvs.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;display:block';
    box.appendChild(cvs);
    const scene = new T.Scene();
    const camera = new T.PerspectiveCamera(30, 1, 0.1, 50);
    scene.add(new T.HemisphereLight(0xffffff, 0xb8a6d9, 1.6));
    const dl = new T.DirectionalLight(0xffffff, 1.8); dl.position.set(2, 4, 5); scene.add(dl);
    scene.add(new T.DirectionalLight(0xffffff, 0));                // đủ số đèn như KID3D thì dùng chung được shader
    const grad = (() => { const d = new Uint8Array([170, 170, 170, 255, 220, 220, 220, 255, 255, 255, 255, 255]); const t = new T.DataTexture(d, 3, 1, T.RGBAFormat); t.minFilter = t.magFilter = T.NearestFilter; t.generateMipmaps = false; t.needsUpdate = true; return keep(t); })();
    const M = (c, extra) => keep(new T.MeshToonMaterial(Object.assign({ color: new T.Color(c), gradientMap: grad }, extra || {})));
    const outl = keep(new T.ShaderMaterial({
      uniforms: { color: { value: new T.Color(INK) }, th: { value: 0.035 } },
      vertexShader: 'uniform float th; void main(){ vec3 p = position + normal * th; gl_Position = projectionMatrix * modelViewMatrix * vec4(p,1.0); }',
      fragmentShader: 'uniform vec3 color; void main(){ gl_FragColor = vec4(color,1.0);\n#include <colorspace_fragment>\n}',
      side: T.BackSide,
    }));
    const add = (parent, g, mat, p, o) => {
      o = o || {}; keep(g);
      const m = new T.Mesh(g, mat); if (p) m.position.set(p[0], p[1], p[2]);
      if (o.rot) m.rotation.set(o.rot[0], o.rot[1], o.rot[2]);
      if (o.s) { if (typeof o.s === 'number') m.scale.setScalar(o.s); else m.scale.set(o.s[0], o.s[1], o.s[2]); }
      if (o.outline !== false) m.add(new T.Mesh(g, outl));
      parent.add(m); return m;
    };
    const sph = (r, w, h) => new T.SphereGeometry(r, w || 22, h || 16);

    const root = new T.Group(); scene.add(root);      // vị trí/knockback
    const body = new T.Group(); root.add(body);       // squash, xoay
    const bodyMat = M(V.body), shadeMat = M(mixHex(V.body, '#b8a6d9', 0.25)); bodyMat.userData.glow = shadeMat.userData.glow = true;
    // mây bông: cụm cầu
    add(body, sph(0.7, 28, 20), bodyMat, [0, 0, 0]);
    [[-0.58, -0.08, -0.12, 0.45], [0.58, -0.08, -0.12, 0.45], [-0.3, 0.46, -0.08, 0.42], [0.3, 0.46, -0.08, 0.42], [0, 0.6, -0.2, 0.4],
     [-0.36, -0.48, 0.08, 0.34], [0.36, -0.48, 0.08, 0.34], [0, -0.56, 0.02, 0.32], [-0.78, 0.18, -0.25, 0.3], [0.78, 0.18, -0.25, 0.3]]
      .forEach(([x, y, z, r], i) => add(body, sph(r, 18, 14), i >= 5 && i < 8 ? shadeMat : bodyMat, [x, y, z]));
    // mặt (miếng cầu dán canvas)
    const FW = 512, FH = 448, fc = document.createElement('canvas'); fc.width = FW; fc.height = FH;
    const fctx = fc.getContext('2d');
    const ftex = keep(new T.CanvasTexture(fc)); ftex.colorSpace = T.SRGBColorSpace; ftex.anisotropy = 4;
    const PW = 1.5, TS = 0.3 * PI, TL = 0.42 * PI;
    add(body, new T.SphereGeometry(0.704, 32, 20, PI / 2 - PW / 2, PW, TS, TL), keep(new T.MeshBasicMaterial({ map: ftex, transparent: true, depthWrite: false })), [0, 0, 0], { outline: false });
    // tay mũm mĩm
    const arm = x => { const g = new T.Group(); g.position.set(x, -0.18, 0.3); g.scale.set(1, 1.15, 1); body.add(g); add(g, sph(0.17, 14, 10), bodyMat); return g; };
    const armL = arm(-0.74), armR = arm(0.74);
    // phụ kiện
    const A = new T.Group(); body.add(A); A.position.set(0, 0.78, 0);
    const c1 = M(V.c1), c2 = M(V.c2);
    const horn = (s) => { add(A, new T.ConeGeometry(0.09, 0.24, 12), c1, [s * 0.34, -0.06, 0.16], { rot: [0.25, 0, -s * 0.45] }); add(A, sph(0.05, 8, 6), c2, [s * 0.4, 0.06, 0.19]); };
    if (V.acc === 'leaf') {
      add(A, sph(0.2, 16, 10), c1, [0.06, 0.16, 0], { s: [1.6, 0.25, 0.8], rot: [0, 0.4, 0.35] });
      add(A, new T.CylinderGeometry(0.025, 0.03, 0.2, 6), c2, [-0.03, 0.05, 0], { rot: [0, 0, 0.3] });
      horn(-1); horn(1);
    } else if (V.acc === 'crystal') {
      [[-0.32, 0, 0.1, -0.5, 0.3], [0.32, 0, 0.1, 0.5, 0.3], [0, 0.06, -0.05, 0, 0.36]].forEach(([x, y, z, rz, h], i) =>
        add(A, new T.ConeGeometry(0.1, h, 5), i === 2 ? c2 : c1, [x, y + h / 2 - 0.05, z], { rot: [0, 0, rz] }));
    } else if (V.acc === 'party') {
      add(A, new T.ConeGeometry(0.2, 0.48, 18), c1, [0.12, 0.2, 0], { rot: [0, 0, -0.28] });
      add(A, new T.TorusGeometry(0.17, 0.035, 8, 20), c2, [0.08, 0.06, 0], { rot: [PI / 2, 0.28, 0] });
      add(A, sph(0.08, 12, 8), c2, [0.25, 0.44, 0]);
      horn(-1);
    } else if (V.acc === 'beanie') {
      add(A, new T.SphereGeometry(0.42, 22, 12, 0, PI * 2, 0, PI / 2), c1, [0, -0.08, -0.05], { s: [1.05, 0.8, 1] });
      add(A, new T.TorusGeometry(0.42, 0.07, 8, 28), c2, [0, -0.08, -0.05], { rot: [PI / 2, 0, 0], s: [1.05, 1, 1] });
      add(A, sph(0.12, 12, 10), c2, [0, 0.28, -0.05]);
    } else if (V.acc === 'phones') {
      add(A, new T.TorusGeometry(0.78, 0.05, 8, 30, PI), c2, [0, -0.38, -0.05], { s: [1.08, 0.85, 1] });
      add(A, new T.CylinderGeometry(0.17, 0.17, 0.12, 18), c1, [-0.86, -0.42, -0.05], { rot: [0, 0, PI / 2] });
      add(A, new T.CylinderGeometry(0.17, 0.17, 0.12, 18), c1, [0.86, -0.42, -0.05], { rot: [0, 0, PI / 2] });
      horn(-1); horn(1);
    } else { horn(-1); horn(1); }
    // bóng dưới chân
    const shMat = keep(new T.MeshBasicMaterial({ color: 0x2b2140, transparent: true, opacity: 0.16, depthWrite: false }));
    const shadow = new T.Mesh(keep(new T.CircleGeometry(0.62, 28)), shMat); shadow.rotation.x = -PI / 2; shadow.position.y = -1.02; scene.add(shadow);

    const kit = { grad, hullMat: keep(new T.MeshBasicMaterial({ color: new T.Color(INK), side: T.BackSide })), geo: keep, disposables: disp };
    window.KID3D.weld(T, kit, [body, armL, armR]);                 // gộp các mảnh đứng yên, còn vài draw call
    // ---- trạng thái hoạt hình (chỉ số vô hướng, không cấp phát trong vòng lặp)
    let mood = '', moodUntil = 0, blinkAt = 1.5, t0 = performance.now(), last = t0, raf = 0, alive = true, drawn = 0;
    let atkAt = -9, dance = false, hitAt = -9, hitPow = 1, teaseAt = -9, koAt = -9, appearAt = 0, popped = false, onPop = null;
    const now = () => (performance.now() - t0) / 1000;
    function setMood(m, dur) { if (m !== mood) { mood = m; faceDraw(fctx, FW, FH, m, V.cheek); ftex.needsUpdate = true; } moodUntil = dur ? now() + dur : 0; }
    setMood('idle');
    function fit() {
      const w = box.clientWidth || 160, h = box.clientHeight || 160;
      renderer.setSize(w, h, false); camera.aspect = w / h;
      const vf = 2 * Math.tan(camera.fov * PI / 360), H = 2.55, Wd = 2.2;
      const d = Math.max(H / vf, Wd / (vf * camera.aspect));
      camera.position.set(0, 0.25, d); camera.lookAt(0, 0.05, 0); camera.updateProjectionMatrix();
    }
    fit();
    const baseYaw = 0.38 * faceDir;
    function pose(t, dt) {
      let y = Math.sin(t * 2.1) * 0.06, x = 0, rz = Math.sin(t * 1.3) * 0.05, ry = baseYaw + Math.sin(t * 0.8) * 0.08, sy = 1 + Math.sin(t * 4.2) * 0.015, sc = 1, emi = 0;
      let aL = Math.sin(t * 3) * 0.08, aR = -aL;
      const ka = t - appearAt; if (ka < 0.6) sc *= 1 - Math.pow(1 - ka / 0.6, 3) * 1 + Math.sin(ka / 0.6 * PI) * 0.12;
      const kh = t - hitAt;
      if (kh >= 0 && kh < 0.9) {
        const e = Math.exp(-kh * 6.5);
        sy *= 1 - 0.32 * hitPow * e * Math.cos(kh * 24);
        x += -faceDir * 0.35 * hitPow * e * (kh < 0.08 ? kh / 0.08 : 1);
        rz += -faceDir * 0.35 * e * Math.sin(kh * 16);
        emi = Math.max(0, 1 - kh * 5.5) * 0.85;
        aL += 0.9 * e; aR -= 0.9 * e;
      }
      const kt = t - teaseAt;
      if (kt >= 0 && kt < 1.5) {
        const f = 1 - kt / 1.5;
        rz += Math.sin(kt * 15) * 0.2 * f; y += Math.abs(Math.sin(kt * 10)) * 0.16 * f; ry += Math.sin(kt * 7) * 0.25 * f;
        aL = 1.6 + Math.sin(kt * 20) * 0.5; aR = -aL;
      }
      const kq = t - atkAt;
      if (kq >= 0 && kq < 0.7) { // lấy đà rồi ném
        if (kq < 0.28) { const e = kq / 0.28; x += -faceDir * 0.25 * e; rz += -faceDir * 0.25 * e; sy *= 1 - 0.12 * e; aL = aR = 0; aR = -(aL = 2.2 * e); }
        else { const e = Math.min(1, (kq - 0.28) / 0.12), f = 1 - Math.min(1, (kq - 0.4) / 0.3); x += faceDir * 0.3 * e * f - faceDir * 0.25 * (1 - e); rz += faceDir * 0.2 * e * f; sy *= 1 + 0.1 * e * f; }
      }
      if (dance) { y += Math.abs(Math.sin(t * 7)) * 0.2; rz += Math.sin(t * 7) * 0.22; ry += Math.sin(t * 3.5) * 0.4; aL = 2 + Math.sin(t * 14) * 0.5; aR = -aL; }
      const kk = t - koAt;
      if (koAt > 0 && kk >= 0) {
        if (kk < 0.25) { const e = kk / 0.25; sy *= 1 - 0.3 * Math.sin(e * PI); emi = 1 - e; }
        else { const e = Math.min(1, (kk - 0.25) / 0.55); ry += e * e * PI * 5; y += e * e * 1.4; x += -faceDir * e * 0.6; sc *= 1 - e * 0.75; rz += e * 0.6; }
        if (kk > 0.8 && !popped) { popped = true; root.visible = false; shadow.visible = false; if (onPop) onPop(); }
      }
      root.position.set(x, y, 0);
      body.rotation.set(0, ry, rz);
      const sx = 1 / Math.sqrt(sy);
      body.scale.set(sx * sc, sy * sc, sx * sc);
      armL.rotation.z = aL; armR.rotation.z = aR;
      shadow.scale.setScalar(Math.max(0.2, (1 - y * 0.5) * sc));
      kit.glow.emissiveIntensity = emi;
      // mặt
      if (moodUntil && t > moodUntil) setMood('idle');
      if (mood === 'idle' && t > blinkAt) { setMood('blink', 0.13); blinkAt = t + 2 + Math.random() * 2.5; }
    }
    function busy(t) { return dance || t - atkAt < 0.7 || t - hitAt < 0.9 || t - teaseAt < 1.5 || koAt > 0 || t - appearAt < 0.6 || mood === 'blink'; }
    function loop(nowMs) {
      if (!alive) return;
      raf = requestAnimationFrame(loop);
      if (document.hidden) return;
      const t = (nowMs - t0) / 1000;
      if (!busy(t) && nowMs - drawn < 28) return;   // lúc nghỉ: 30 khung/giây là đủ
      const dt = Math.min(0.05, (nowMs - last) / 1000); last = drawn = nowMs;
      pose(t, dt);
      renderer.render(scene, camera); window.KID3D.gl.settle(gl);
    }
    appearAt = now();
    raf = requestAnimationFrame(loop);
    const ro = new ResizeObserver(fit); ro.observe(box);
    return {
      hit(level) { hitAt = now(); hitPow = level >= 3 ? 1.4 : level === 2 ? 1.15 : 1; setMood('oof', 0.75); },
      tease() { teaseAt = now(); setMood('tease', 1.5); },
      laugh() { teaseAt = now(); setMood('laugh', 1.2); },
      attack() { atkAt = now(); setMood('laugh', 1.6); },
      dance() { dance = true; setMood('laugh'); },
      ko(cb) { onPop = cb; koAt = now(); setMood('ko'); },
      dispose() {
        alive = false; cancelAnimationFrame(raf); ro.disconnect();
        window.KID3D.gl.give(gl, disp);
      },
    };
  }
  function mixHex(a, b, t) {
    const A = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16);
    const c = s => Math.round(((A >> s) & 255) * (1 - t) + ((B >> s) & 255) * t);
    return '#' + ((1 << 24) | (c(16) << 16) | (c(8) << 8) | c(0)).toString(16).slice(1);
  }

  // ---------------------------------------------------------------- Quái Mây 2D (dự phòng)
  function svgCloud(variant, mood) {
    const V = MON[variant] || MON._def;
    const P = [[100, 98, 58], [52, 104, 38], [148, 104, 38], [72, 62, 36], [128, 62, 36], [100, 50, 34], [70, 138, 30], [130, 138, 30], [100, 146, 28]];
    const circ = (f, extra) => P.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r + extra}" fill="${f}"/>`).join('');
    let acc = '';
    const horn = s => `<path d="M${100 + s * 28} 34 L${100 + s * 44} 6 L${100 + s * 50} 36Z" fill="${V.c1}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
    if (V.acc === 'party') acc = `<path d="M84 34 L112 -18 L128 30Z" fill="${V.c1}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><circle cx="112" cy="-20" r="9" fill="${V.c2}" stroke="${INK}" stroke-width="4"/>`;
    else if (V.acc === 'beanie') acc = `<path d="M62 44 Q100 -14 138 44Z" fill="${V.c1}" stroke="${INK}" stroke-width="5"/><rect x="58" y="36" width="84" height="16" rx="8" fill="${V.c2}" stroke="${INK}" stroke-width="5"/><circle cx="100" cy="8" r="10" fill="${V.c2}" stroke="${INK}" stroke-width="4"/>`;
    else if (V.acc === 'leaf') acc = horn(-1) + horn(1) + `<path d="M100 26 Q120 -6 146 10 Q126 34 100 26Z" fill="${V.c1}" stroke="${INK}" stroke-width="5"/>`;
    else if (V.acc === 'crystal') acc = `<path d="M66 40 L58 4 L84 30Z M134 40 L142 4 L116 30Z" fill="${V.c1}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M92 26 L100 -10 L110 26Z" fill="${V.c2}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
    else if (V.acc === 'phones') acc = horn(-1) + horn(1) + `<path d="M40 96 Q40 6 100 6 Q160 6 160 96" fill="none" stroke="${V.c2}" stroke-width="9"/><rect x="24" y="84" width="22" height="38" rx="10" fill="${V.c1}" stroke="${INK}" stroke-width="5"/><rect x="154" y="84" width="22" height="38" rx="10" fill="${V.c1}" stroke="${INK}" stroke-width="5"/>`;
    else acc = horn(-1) + horn(1);
    const ey = 92, my = 122;
    const eye = (x, wink) => wink ? `<path d="M${x - 13} ${ey + 2} Q${x} ${ey - 12} ${x + 13} ${ey + 2}" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>`
      : `<ellipse cx="${x}" cy="${ey}" rx="17" ry="20" fill="#fff" stroke="${INK}" stroke-width="4"/><ellipse cx="${x + 2}" cy="${ey + 4}" rx="11" ry="14" fill="${INK}"/><circle cx="${x - 3}" cy="${ey - 2}" r="5" fill="#fff"/>`;
    let face;
    if (mood === 'oof') face = `<path d="M70 80 L86 92 L70 104 M130 80 L114 92 L130 104" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="100" cy="${my + 4}" rx="9" ry="11" fill="#5a2340" stroke="${INK}" stroke-width="4"/>`;
    else if (mood === 'tease') face = eye(78) + eye(122, true) + `<path d="M84 ${my - 2} Q100 ${my + 10} 116 ${my - 2}" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M94 ${my + 3} Q94 ${my + 18} 100 ${my + 18} Q106 ${my + 18} 106 ${my + 3}" fill="#ff7aa2" stroke="${INK}" stroke-width="3"/>`;
    else if (mood === 'ko') face = `<path d="M68 82 L88 102 M88 82 L68 102 M112 82 L132 102 M132 82 L112 102" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path d="M84 ${my} l6 -5 l6 5 l6 -5 l6 5 l6 -5" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    else face = eye(78) + eye(122) + `<path d="M84 ${my - 4} Q92 ${my + 6} 100 ${my - 2} Q108 ${my + 6} 116 ${my - 4}" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    return `<svg viewBox="0 -30 200 210"><ellipse cx="100" cy="176" rx="56" ry="8" fill="rgba(43,33,64,.16)"/>${circ(INK, 6)}${circ(V.body, 0)}<circle cx="54" cy="112" r="10" fill="${V.cheek}" opacity=".55"/><circle cx="146" cy="112" r="10" fill="${V.cheek}" opacity=".55"/>${face}${acc}</svg>`;
  }

  // ---------------------------------------------------------------- trận đấu
  let B = null;          // trận đang chạy
  let gen = 0;           // chống hẹn giờ cũ
  const timers = new Set();
  const later = (ms, f) => { const my = gen; const id = setTimeout(() => { timers.delete(id); if (my === gen) f(); }, ms); timers.add(id); return id; };
  function clearTimers() { timers.forEach(clearTimeout); timers.clear(); }

  function scaleF() { return Math.min(innerWidth / 1280, innerHeight / 800) || 1; }
  function place(el, r) {
    const s = scaleF();
    el.style.left = r.l != null ? r.l * s + 'px' : 'auto'; el.style.right = r.r != null ? r.r * s + 'px' : 'auto';
    el.style.top = r.t != null ? r.t * s + 'px' : 'auto'; el.style.bottom = r.b != null ? r.b * s + 'px' : 'auto';
    el.style.width = r.w * s + 'px'; el.style.height = r.h * s + 'px';
  }
  function layout() {
    if (!B) return;
    const L = B.L, s = scaleF();
    place(B.bumBox, L.bum); place(B.monBox, L.mon); if (B.beanBox) place(B.beanBox, L.bean);
    const H = L.hearts || LAYOUT._def.hearts;
    Object.assign(B.heartsEl.style, { left: H.l * s + 'px', top: H.t != null ? H.t * s + 'px' : 'auto', bottom: H.b != null ? H.b * s + 'px' : 'auto', fontSize: H.sz * s + 'px' });
    const barLeft = L.mon.bar === 'left';
    const bw = barLeft ? 150 : L.mon.w - 34, bh = 22;
    if (barLeft) {
      Object.assign(B.monArt.style, { top: '0', height: '100%' });
      Object.assign(B.bar.style, { width: bw * s + 'px', height: bh * s + 'px', left: -(bw + 14) * s + 'px', top: (L.mon.h / 2 - 11) * s + 'px' });
    } else {
      Object.assign(B.monArt.style, { top: 34 * s + 'px', height: 'auto' });
      Object.assign(B.bar.style, { width: bw * s + 'px', height: bh * s + 'px', left: 30 * s + 'px', top: 4 * s + 'px' });
    }
    const ico = B.barIco; const isz = 34 * s;
    Object.assign(ico.style, { width: isz + 'px', height: isz + 'px', fontSize: 20 * s + 'px', lineHeight: (isz - 8 * s) + 'px', left: (parseFloat(B.bar.style.left) - 20 * s) + 'px', top: (parseFloat(B.bar.style.top) - 6 * s) + 'px' });
    B.streak.style.fontSize = 22 * s + 'px';
    const bx = L.bum.l != null ? L.bum.l * s : innerWidth - (L.bum.r + L.bum.w) * s;
    const by = L.bum.t != null ? L.bum.t * s : innerHeight - (L.bum.b + L.bum.h) * s;
    const bd = L.bum.badge || [L.bum.w - 34, 4];
    B.streak.style.left = (bx + bd[0] * s) + 'px'; B.streak.style.top = (by + bd[1] * s) + 'px';
  }
  const center = el => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };

  // ---- pool DOM hiệu ứng
  function pool(cls, n, parent) { const a = []; for (let i = 0; i < n; i++) { const d = document.createElement('div'); d.className = cls; parent.appendChild(d); a.push(d); } a.i = 0; return a; }
  const take = a => a[(a.i = (a.i + 1) % a.length)];

  function start(layerEl, les, opts) {
    end();
    if (!layerEl) return;
    ensureCss();
    gen++;
    const id = (les && les.id) || '_def';
    const variant = MON[id] ? id : '_def';
    const L = LAYOUT[id] || LAYOUT._def;
    const root = document.createElement('div'); root.className = 'bt-root'; layerEl.appendChild(root);
    const beanBox = L.bean ? document.createElement('div') : null;
    if (beanBox) { beanBox.className = 'bt-box bt-bum bt-in'; beanBox.style.animationDelay = '.12s'; }
    const bumBox = document.createElement('div'); bumBox.className = 'bt-box bt-bum bt-in';
    const monBox = document.createElement('div'); monBox.className = 'bt-box bt-mon bt-in'; monBox.style.animationDelay = '.25s';
    const monArt = document.createElement('div'); monArt.className = 'bt-mon3d'; monBox.appendChild(monArt);
    const bar = document.createElement('div'); bar.className = 'bt-bar'; bar.innerHTML = '<i class="g" style="width:100%"></i><i class="f" style="width:100%"></i>';
    const barIco = document.createElement('div'); barIco.className = 'bt-barico'; barIco.textContent = '☁️';
    monBox.appendChild(bar); monBox.appendChild(barIco);
    const fx = document.createElement('div'); fx.className = 'bt-fx';
    const flash = document.createElement('div'); flash.className = 'bt-flash';
    const streak = document.createElement('div'); streak.className = 'bt-streak';
    if (beanBox) root.appendChild(beanBox); root.appendChild(bumBox); root.appendChild(monBox); root.appendChild(fx); root.appendChild(streak); root.appendChild(flash);
    B = {
      id, variant, L, root, bumBox, beanBox, bean: null, monBox, monArt, bar, barIco, fx, flash, streak,
      hp: 1, combo: 0, hits: 0, misses: 0, hearts: 5, defeated: false, opts: opts || {}, mode: '2d', bum: null, mon: null, winning: false,
      balls: pool('bt-ball', 4, fx), sparks: pool('bt-ball bn', 3, fx), trails: pool('bt-ball tr', 9, fx), rings: pool('bt-ring', 3, fx), parts: pool('bt-p', 36, fx), txts: pool('bt-txt', 6, fx),
    };
    B.heartsEl = document.createElement('div'); B.heartsEl.className = 'bt-hearts';
    B.heartsEl.innerHTML = '<span>❤️</span><span>❤️</span><span>❤️</span><span>❤️</span><span>❤️</span>';
    root.insertBefore(B.heartsEl, fx);
    B.storm = document.createElement('div'); B.storm.className = 'bt-storm'; B.storm.textContent = '🌩️'; fx.appendChild(B.storm);
    B.rflash = document.createElement('div'); B.rflash.className = 'bt-rflash'; root.appendChild(B.rflash);
    later(1000, () => { bumBox.classList.remove('bt-in'); monBox.classList.remove('bt-in'); beanBox && beanBox.classList.remove('bt-in'); });
    layout();
    // monster nhìn về phía Bum
    const faceDir = (L.bum.l != null) === (L.mon.l != null) ? 1 : (L.bum.l != null ? -1 : 1);
    B.faceDir = faceDir;
    const T = window.THREE;
    if (T && window.KID3D) {
      try {
        B.bum = window.KID3D.mount(bumBox, { kind: 'hero', look: G.state && G.state.look, mood: 'happy', anim: 'wave' });
        if (beanBox) B.bean = window.KID3D.mount(beanBox, { kind: 'sibling', look: (G.state && G.state.sibLook) || {}, mood: 'happy', anim: 'idle' });
        B.mon = les && les.mini ? miniMon() : Monster3D(T, monArt, variant, faceDir);
        B.mode = '3d';
        later(1600, () => { B && B.bum && B.bum.play('idle'); });
        if (B.bean) { B.bean.play('wave'); later(1900, () => { B && B.bean && B.bean.play('idle'); }); }
      } catch (e) {
        console.warn('battle 3D lỗi, dùng 2D', e);
        try { B.bum && B.bum.dispose(); } catch (e2) {}
        try { B.mon && B.mon.dispose(); } catch (e2) {}
        try { B.bean && B.bean.dispose(); } catch (e2) {}
        B.bum = B.mon = B.bean = null; monArt.innerHTML = ''; bumBox.innerHTML = ''; if (beanBox) beanBox.innerHTML = '';
      }
    }
    if (B.mode === '2d') { setup2D(); if (les && les.mini) { B.mon.dispose(); B.mon = miniMon(); } }
    B.mini = !!(les && les.mini);
    B.onResize = () => layout(); addEventListener('resize', B.onResize);
    later(300, () => SFX.appear());
    musicStart(id);
  }

  // quái nhỏ (bài có les.mini, vd. "Quái Cũ Quay Lại"): thay Quái Mây bằng hình SVG, đổi con theo từng câu bằng G.battle.setMini(mood => svg)
  function miniMon() {
    const w = document.createElement('div'); w.className = 'bt-m2'; w.innerHTML = '<div class="in"></div>';
    B.monArt.innerHTML = ''; B.monArt.style.bottom = '0'; B.monArt.appendChild(w);
    B.bar.style.display = B.barIco.style.display = 'none';
    const inner = w.firstChild; let art = () => '', T = 0;
    const draw = m => { inner.innerHTML = art(m); };
    const act = (m, cls, ms) => { clearTimeout(T); draw(m); w.classList.remove('hit', 'tease'); void w.offsetWidth; w.classList.add(cls); T = setTimeout(() => draw('idle'), ms); };
    return {
      set(f) { clearTimeout(T); art = f; w.classList.remove('hit', 'tease', 'ko'); draw('idle'); w.classList.remove('bt-in'); void w.offsetWidth; w.classList.add('bt-in'); },
      hit() { act('oof', 'hit', 700); clearTimeout(T); T = setTimeout(() => draw('happy'), 700); },   // trúng chưởng rồi thành bạn
      tease() { act('tease', 'tease', 1300); }, attack() { act('tease', 'hit', 1500); },
      dance() { clearTimeout(T); draw('tease'); w.classList.add('dance'); },
      ko(cb) { clearTimeout(T); draw('happy'); setTimeout(() => cb && cb(), 500); },
      dispose() { clearTimeout(T); },
    };
  }

  function setup2D() {
    const b2 = document.createElement('div'); b2.className = 'bt-b2';
    const heroSvg = m => (window.ART && window.ART.hero) ? (() => { try { return window.ART.hero(G.state.look, { mood: m }); } catch (e) { return ''; } })() : '';
    const h = heroSvg('happy');
    b2.innerHTML = h || '<div style="font-size:120px;line-height:1;text-align:center">🦸</div>';
    B.bumBox.appendChild(b2);
    if (B.beanBox) {
      const s2 = document.createElement('div'); s2.className = 'bt-b2';
      const sibSvg = m => (window.ART && window.ART.sibling) ? (() => { try { return window.ART.sibling({ mood: m }); } catch (e) { return ''; } })() : '';
      s2.innerHTML = sibSvg('happy') || '<div style="font-size:80px;line-height:1;text-align:center">🧒</div>';
      B.beanBox.appendChild(s2);
      B.bean = {
        setMood(m) { const sv = sibSvg(m); if (sv) s2.innerHTML = sv; },
        play(a) { if (a === 'cheer' || a === 'spin') { s2.classList.remove(a); void s2.offsetWidth; s2.classList.add(a); } },
        dispose() {},
      };
    }
    const m2 = document.createElement('div'); m2.className = 'bt-m2'; m2.innerHTML = '<div class="in"></div>';
    B.monArt.appendChild(m2);
    const inner = m2.firstChild;
    const draw = mood => { inner.innerHTML = svgCloud(B.variant, mood); };
    draw('idle');
    B.monArt.style.bottom = '0';
    let moodT = 0;
    const reClass = (el, c) => { el.classList.remove(c); void el.offsetWidth; el.classList.add(c); };
    B.bum = {
      setMood(m) { if (window.ART && window.ART.hero) { const s = heroSvg(m === 'think' ? 'think' : m); if (s) b2.innerHTML = s; } },
      play(a) { if (a === 'cheer') reClass(b2, 'cheer'); else if (a === 'spin') reClass(b2, 'spin'); },
      dispose() {},
    };
    const back = (ms) => { clearTimeout(moodT); moodT = setTimeout(() => { if (B && !B.winning) draw('idle'); }, ms); };
    B.mon = {
      hit() { draw('oof'); reClass(m2, 'hit'); back(700); },
      tease() { draw('tease'); reClass(m2, 'tease'); back(1300); },
      attack() { draw('tease'); reClass(m2, 'hit'); back(1500); },
      dance() { clearTimeout(moodT); draw('tease'); m2.classList.add('dance'); },
      ko(cb) { clearTimeout(moodT); draw('ko'); m2.classList.remove('hit', 'tease'); reClass(m2, 'ko'); setTimeout(() => cb && cb(), 800); },
      dispose() { clearTimeout(moodT); },
    };
  }

  // ---- hiệu ứng
  function anim(el, kf, opt) { try { return el.animate(kf, opt); } catch (e) { return null; } }
  function shoot(level, onHit) {
    const sup = level >= 3;
    const [x0, y0] = center(B.bumBox), [x1, y1] = center(B.monArt);
    const s = scaleF(), lift = (120 + Math.abs(x1 - x0) * 0.08) * s;
    const dur = sup ? 420 : 380;
    const big = (sup ? 1.6 : level === 2 ? 1.25 : 1) * s;
    const kf = [];
    for (let i = 0; i <= 6; i++) { const k = i / 6, x = x0 + (x1 - x0) * k, y = y0 + (y1 - y0) * k - Math.sin(k * PI) * lift; kf.push({ transform: `translate(${x}px,${y}px) scale(${big * (0.6 + 0.4 * Math.min(1, k * 3))}) rotate(${k * 540}deg)`, opacity: 1 }); }
    const ball = take(B.balls); ball.classList.toggle('sup', sup);
    anim(ball, kf, { duration: dur, easing: 'cubic-bezier(.4,0,.8,.6)' });
    for (let j = 1; j <= 3; j++) {
      const tr = take(B.trails); tr.classList.toggle('sup', sup);
      anim(tr, kf.map(f => ({ transform: f.transform.replace(/scale\(([\d.]+)\)/, (m, v) => `scale(${v * (1 - j * 0.2)})`), opacity: 0.55 - j * 0.13 })), { duration: dur, delay: j * 32, easing: 'cubic-bezier(.4,0,.8,.6)' });
    }
    SFX.whoosh(sup);
    later(dur, () => onHit(x1, y1));
  }
  const PCH = ['★', '✦', '●', '★', '✶'], PCOL = ['#ffd23f', '#ff7aa2', '#7ae0ff', '#9dff7a', '#ffffff', '#ff9f43'];
  function burst(x, y, n, spread, chars) {
    const s = scaleF();
    for (let i = 0; i < n; i++) {
      const p = take(B.parts), a = (i / n) * PI * 2 + Math.random() * 0.5, d = (spread * (0.55 + Math.random() * 0.6)) * s;
      p.textContent = (chars || PCH)[i % (chars || PCH).length]; p.style.color = PCOL[i % PCOL.length];
      const sc = (0.7 + Math.random() * 0.9) * s;
      anim(p, [{ transform: `translate(${x}px,${y}px) scale(${sc})`, opacity: 1 },
        { transform: `translate(${x + Math.cos(a) * d}px,${y + Math.sin(a) * d * 0.8 - 20 * s}px) scale(${sc}) rotate(${(Math.random() - 0.5) * 360}deg)`, opacity: 1, offset: 0.6 },
        { transform: `translate(${x + Math.cos(a) * d * 1.15}px,${y + Math.sin(a) * d + 40 * s}px) scale(.2)`, opacity: 0 }],
      { duration: 650 + Math.random() * 300, easing: 'cubic-bezier(.15,.75,.35,1)' });
    }
  }
  function ring(x, y, size) {
    const r = take(B.rings), s = scaleF() * size;
    anim(r, [{ transform: `translate(${x}px,${y}px) scale(${0.2 * s})`, opacity: 1 }, { transform: `translate(${x}px,${y}px) scale(${2 * s})`, opacity: 0 }], { duration: 420, easing: 'cubic-bezier(.1,.8,.3,1)' });
  }
  function text(x, y, str, size, color, rise, dur) {
    const t = take(B.txts), s = scaleF();
    t.textContent = str; t.style.fontSize = size * s + 'px'; t.style.color = color || '#fff';
    const tw = t.offsetWidth || str.length * size * 0.6 * s, th = t.offsetHeight || size * s;
    x = Math.max(12 * s, Math.min(innerWidth - tw * 1.12 - 12 * s, x - tw / 2)); y = Math.max(rise * s + 4, Math.min(innerHeight - th - 4, y - th / 2));
    anim(t, [{ transform: `translate(${x}px,${y}px) scale(.3)`, opacity: 0 }, { transform: `translate(${x}px,${y - 10 * s}px) scale(1.25)`, opacity: 1, offset: 0.18 },
      { transform: `translate(${x}px,${y - 18 * s}px) scale(1)`, opacity: 1, offset: 0.35 }, { transform: `translate(${x}px,${y - rise * s}px) scale(.95)`, opacity: 0 }],
    { duration: dur || 950, easing: 'ease-out' });
  }
  function shake(amp, dur) {
    const s = scaleF() * amp, k = [];
    for (let i = 0; i <= 6; i++) { const f = 1 - i / 6; k.push({ transform: `translate(${(i % 2 ? -1 : 1) * s * f}px,${((i * 7) % 3 - 1) * s * f * 0.6}px)` }); }
    anim(B.root, k, { duration: dur || 280 });
  }
  function doFlash(x, y, str) {
    B.flash.style.setProperty('--x', x + 'px'); B.flash.style.setProperty('--y', y + 'px');
    anim(B.flash, [{ opacity: 0 }, { opacity: str, offset: 0.25 }, { opacity: 0 }], { duration: 260 });
  }
  function setHp(v) {
    B.hp = v;
    const f = B.bar.querySelector('.f'), g = B.bar.querySelector('.g');
    f.style.width = v * 100 + '%'; g.style.width = v * 100 + '%';
    B.bar.classList.toggle('low', v <= 0.25); B.bar.classList.toggle('mid', v > 0.25 && v <= 0.5);
    B.bar.classList.remove('hit'); void B.bar.offsetWidth; B.bar.classList.add('hit');
  }
  function showStreak() {
    const st = B.streak;
    if (B.combo >= 2) { st.textContent = '🔥x' + B.combo; st.classList.add('on'); st.classList.remove('pump'); void st.offsetWidth; st.classList.add('pump'); }
    else st.classList.remove('on', 'pump');
  }

  let bumT = 0;
  function bumAct(mood, animName, ms) {
    if (!B || !B.bum) return;
    try { B.bum.setMood(mood); B.bum.play(animName); } catch (e) {}
    clearTimeout(bumT);
    bumT = setTimeout(() => { if (B && B.bum && !B.winning) { try { B.bum.setMood('happy'); B.bum.play('idle'); } catch (e) {} } }, ms);
  }

  let beanT = 0;
  function beanAct(mood, animName, ms) {
    if (!B || !B.bean) return;
    try { B.bean.setMood(mood); B.bean.play(animName); } catch (e) {}
    clearTimeout(beanT);
    beanT = setTimeout(() => { if (B && B.bean && !B.winning) { try { B.bean.setMood('happy'); B.bean.play('idle'); } catch (e) {} } }, ms);
  }
  // Bean ném tia lấp lánh nhập vào chưởng của Bum
  function beanSpark(dur) {
    if (!B || !B.beanBox) return;
    const [x0, y0] = center(B.beanBox), [x1, y1] = center(B.bumBox), s = scaleF();
    const sp = take(B.sparks), kf = [];
    for (let i = 0; i <= 4; i++) { const k = i / 4; kf.push({ transform: `translate(${x0 + (x1 - x0) * k}px,${y0 + (y1 - y0) * k - Math.sin(k * PI) * 50 * s}px) scale(${s * (1 - 0.3 * k)}) rotate(${k * 360}deg)`, opacity: 1 }); }
    kf[4].opacity = 0.2;
    anim(sp, kf, { duration: dur, easing: 'ease-in' });
    later(dur, () => { if (B) { burst(x1, y1, 6, 40, ['✦', '★']); } });
  }

  function onHit() {
    if (!B || B.winning || B.defeated) return;
    B.combo++; B.hits++;
    if (B.combo % 3 === 0 && B.hearts < 5) later(700, () => { if (!B || B.defeated) return; setHearts(B.hearts + 1, B.hearts); SFX.appear(); const r = B.heartsEl.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2, 8, 60, ['❤️', '✦', '💖']); });
    const lvl = B.combo >= 3 ? 3 : B.combo;
    bumAct('cheer', 'cheer', 1000);
    beanAct('cheer', 'cheer', 1100);
    beanSpark(170);
    later(180, () => shoot(lvl, (x, y) => {
      const s = scaleF();
      SFX.impact(lvl);
      B.mon && B.mon.hit(lvl);
      ring(x, y, lvl >= 3 ? 1.5 : 1);
      if (lvl >= 3) later(90, () => ring(x, y, 1.0));
      burst(x, y, lvl >= 3 ? 22 : lvl === 2 ? 16 : 12, lvl >= 3 ? 150 : 110);
      shake(lvl >= 3 ? 13 : lvl === 2 ? 9 : 6, lvl >= 3 ? 380 : 280);
      doFlash(x, y, lvl >= 3 ? 0.55 : 0.35);
      setHp(Math.max(0.08, B.hp - (lvl >= 3 ? 0.14 : 0.12)));
      const above = B.L.mon.bar === 'left' ? y + 30 * s : y - 70 * s;
      text(x + 40 * s, above, '+1', 40, '#ffd23f', 70, 900);
      if (B.combo >= 2) later(110, () => text(x - 10 * s, above + 50 * s, B.combo >= 3 ? `x${B.combo} SIÊU!` : `x${B.combo}!`, B.combo >= 3 ? 46 : 38, B.combo >= 3 ? '#ff7aa2' : '#7ae0ff', 40, 1100));
      showStreak();
    }));
  }
  function setHearts(n, popIdx) {
    B.hearts = n;
    [...B.heartsEl.children].forEach((h, i) => { h.classList.toggle('lost', i >= n); h.textContent = i < n ? '❤️' : '🤍'; if (i === popIdx) { h.classList.remove('pop'); void h.offsetWidth; h.classList.add('pop'); } });
  }
  // sai: Quái Mây phản công. Trả Promise: 'ok' sau ~1.15 s, hoặc 'defeat' (thua)
  function onMiss() {
    if (!B || B.winning || B.defeated) return null;
    const my = gen, s = scaleF();
    B.combo = 0; B.misses++; showStreak();
    B.mon && B.mon.attack && B.mon.attack();
    SFX.windup();
    const lose = B.hearts - 1;
    if (lose <= 0) B.defeated = true;   // chặn đòn đúng/sai tiếp theo ngay
    return new Promise(res => {
      const done = r => { if (my === gen) res(r); else res('ok'); };
      setTimeout(() => {
        if (!B || my !== gen) return done('ok');
        const [x0, y0] = center(B.monArt), [x1, y1] = center(B.bumBox), lift = 90 * s;
        const kf = [];
        for (let i = 0; i <= 5; i++) { const k = i / 5; kf.push({ transform: `translate(${x0 + (x1 - x0) * k}px,${y0 + (y1 - y0) * k - Math.sin(k * PI) * lift}px) scale(${s * (0.7 + 0.5 * k)}) rotate(${-k * 30}deg)`, opacity: 1 }); }
        anim(B.storm, kf, { duration: 300, easing: 'ease-in' });
        SFX.zap();
      }, 250);
      setTimeout(() => {
        if (!B || my !== gen) return done('ok');
        const [x1, y1] = center(B.bumBox);
        SFX.ouch();
        burst(x1, y1, 10, 90, ['⚡', '💨', '✦', '⚡']);
        B.rflash.style.setProperty('--x', x1 + 'px'); B.rflash.style.setProperty('--y', y1 + 'px');
        anim(B.rflash, [{ opacity: 0 }, { opacity: 1, offset: 0.2 }, { opacity: 0 }], { duration: 450 });
        shake(10, 320);
        const back = B.L.bum.l != null ? -1 : 1;
        const kb = [{ transform: 'none' }, { transform: `translateX(${back * 26 * s}px) rotate(${back * 12}deg)`, offset: 0.25 }, { transform: `translateX(${back * 8 * s}px) rotate(${-back * 4}deg)`, offset: 0.6 }, { transform: 'none' }];
        anim(B.bumBox, kb, { duration: 600, easing: 'ease-out' });
        if (B.beanBox) anim(B.beanBox, kb, { duration: 600, delay: 60, easing: 'ease-out' });
        bumAct('sad', 'idle', 1800); beanAct('sad', 'idle', 1800);
        // mất tim
        const hEl = B.heartsEl.children[Math.max(0, lose)], hr = hEl.getBoundingClientRect();
        setHearts(Math.max(0, lose));
        const t = take(B.txts); t.textContent = '💔'; t.style.fontSize = 50 * s + 'px'; t.style.color = '#fff';
        anim(t, [{ transform: `translate(${hr.left}px,${hr.top}px) scale(1.3)`, opacity: 1 }, { transform: `translate(${hr.left + 30 * s}px,${hr.top - 90 * s}px) rotate(40deg) scale(.8)`, opacity: 0 }], { duration: 900, easing: 'ease-out' });
        // trừ sao
        if (G.state && G.state.stars > 0) {
          G.state.stars = Math.max(0, (G.state.stars | 0) - 1); G.save && G.save();
          try { document.dispatchEvent(new CustomEvent('g-stars')); } catch (e) {}
          text(x1 + 70 * s, y1 - 60 * s, '-1⭐', 42, '#ff5a6e', 60, 1000);
        }
        if (G.say) G.say(OUCH);
        // Quái Mây hồi máu
        setTimeout(() => {
          if (!B || my !== gen) return;
          setHp(Math.min(1, B.hp + 0.1));
          const [mx, my2] = center(B.monArt);
          burst(mx, my2, 6, 70, ['💚', '+', '✚', '♪']);
          if (!B.mini) text(mx, my2 - 70 * s, '+10%', 34, '#5cd65c', 50, 900);
        }, 250);
      }, 560);
      setTimeout(() => {
        if (!B || my !== gen) return done('ok');
        if (B.hearts <= 0) { defeat(); done('defeat'); } else done('ok');
      }, 1150);
    });
  }

  function defeat() {
    const my = gen, s = scaleF();
    B.defeated = true;
    clearTimeout(bumT); clearTimeout(beanT);
    musicStop(0.6);
    SFX.lose();
    B.mon && B.mon.dance && B.mon.dance();
    const fall = (box, d) => {
      if (!box) return;
      const back = B.L.bum.l != null ? -1 : 1;
      anim(box, [{ transform: 'none' }, { transform: `translateY(${8 * s}px) rotate(${back * 80}deg)` }], { duration: 500, delay: d, easing: 'cubic-bezier(.5,0,.7,1.4)', fill: 'forwards' });
      const r = box.getBoundingClientRect();
      for (let i = 0; i < 2; i++) {
        const z = document.createElement('div'); z.className = 'bt-dizzy'; z.textContent = i ? '⭐' : '💫';
        z.style.left = (r.left + r.width / 2) + 'px'; z.style.top = (r.top + r.height * 0.45) + 'px'; z.style.fontSize = 26 * s + 'px';
        z.style.animationDelay = (-i * 0.5) + 's'; z.style.opacity = '0';
        B.fx.appendChild(z); later(d + 450, () => { z.style.opacity = '1'; });
      }
    };
    try { B.bum && B.bum.setMood('sad'); B.bum && B.bum.play('idle'); B.bean && B.bean.setMood('sad'); B.bean && B.bean.play('idle'); } catch (e) {}
    fall(B.bumBox, 0); fall(B.beanBox, 120);
    later(1100, () => {
      if (!B || my !== gen) return;
      const dim = document.createElement('div'); dim.className = 'bt-dim';
      dim.innerHTML = `<div class="bt-card"><div class="ic">${B.mini ? '😜' : '☁️😜'}</div><h2>${(B.mini ? MINI_LOSE : LOSE_LINES)[0]}</h2><p>Nghe kỹ, nghĩ kỹ rồi mới chạm nhé!</p><div class="row"><button class="again">🔄 Chơi lại</button>${B.opts.quit ? '<button class="home">🏠</button>' : ''}</div></div>`;
      dim.addEventListener('pointerdown', e => e.stopPropagation());
      B.root.appendChild(dim);
      void dim.offsetWidth; dim.classList.add('on');
      const o = B.opts;
      dim.querySelector('.again').onclick = () => { G.sfx && G.sfx('tap'); if (o.restart) o.restart(); else { dim.remove(); B.defeated = false; setHearts(3); } };
      const h = dim.querySelector('.home'); if (h) h.onclick = () => { G.sfx && G.sfx('tap'); o.quit && o.quit(); };
      if (G.say) G.say(B.mini ? MINI_LOSE : LOSE_LINES);
    });
  }

  function win(result) {
    if (!B) return Promise.resolve();
    if (B.winning) return B.winP;
    B.winning = true;
    const my = gen;
    B.winP = new Promise(res => {
      const s = scaleF();
      try { B.bum && (B.bum.setMood('cheer'), B.bum.play('cheer')); } catch (e) {}
      clearTimeout(bumT); clearTimeout(beanT);
      try { B.bean && (B.bean.setMood('cheer'), B.bean.play('cheer')); } catch (e) {}
      beanSpark(150);
      musicStop(0.4);
      const sp = Promise.resolve(G.say ? G.say(LINE_WIN()) : null).catch(() => {});
      const sayDone = new Promise(r => { sp.then(r); setTimeout(r, 3000); });
      later(150, () => shoot(4, (x, y) => {
        SFX.ko();
        setHp(0);
        ring(x, y, 1.8); later(120, () => ring(x, y, 1.3)); later(240, () => ring(x, y, 0.9));
        burst(x, y, 24, 170); shake(16, 450); doFlash(x, y, 0.7);
        text(x, y - 70 * s, 'BÙM!', 64, '#ffd23f', 50, 1000);
        B.mon && B.mon.ko(() => {
          if (!B || my !== gen) return;
          const [px, py] = center(B.monArt);
          burst(px, py - 60 * s, 36, 230, ['★', '✦', '●', '🎉', '★', '♥', '✶']);
          ring(px, py - 60 * s, 2.2);
          text(px, py - 40 * s, 'THẮNG RỒI!', 58, '#9dff7a', 40, 1200);
          try { B.bum && B.bum.play('spin'); } catch (e) {}
          later(250, () => { try { B && B.bean && B.bean.play('spin'); } catch (e) {} });
        });
      }));
      const minT = new Promise(r => setTimeout(r, 2100 + ((result && result._hold) | 0)));  // _hold: chỉ dùng khi test
      Promise.all([minT, sayDone]).then(() => { if (my === gen) end(); res(); });
    });
    return B.winP;
  }

  function end() {
    gen++;
    clearTimers(); clearTimeout(bumT); clearTimeout(beanT);
    musicStop();
    if (!B) return;
    const b = B; B = null;
    removeEventListener('resize', b.onResize);
    try { b.bum && b.bum.dispose(); } catch (e) {}
    try { b.bean && b.bean.dispose(); } catch (e) {}
    try { b.mon && b.mon.dispose(); } catch (e) {}
    if (b.root.parentNode) b.root.parentNode.removeChild(b.root);
  }

  // ---- bọc G.cheer / G.retry (vẫn gọi bản gốc)
  const mark = ok => { try { if (G.learn) G.learn.answer(ok); } catch (e) { console.warn('learn', e); } };   // sổ học (learn.js)
  function wrap() {
    if (G.cheer && !G.cheer.__bt) {
      const o = G.cheer; G.cheer = function () { mark(true); if (B) { try { onHit(); } catch (e) { console.warn('battle hit', e); } } return o.apply(this, arguments); }; G.cheer.__bt = 1;
    }
    if (G.retry && !G.retry.__bt) {
      const o = G.retry; G.retry = function () {
        const self = this, args = arguments;
        if (B && B.defeated) return new Promise(() => {});           // đã thua: bài cũ đứng yên
        mark(false);
        let p = null;
        if (B) { try { p = onMiss(); } catch (e) { console.warn('battle miss', e); } }
        if (!p) return o.apply(self, args);
        return p.then(r => r === 'defeat' ? new Promise(() => {}) : o.apply(self, args));
      }; G.retry.__bt = 1;
    }
  }
  wrap();

  G.battle = {
    start(layerEl, les, opts) { wrap(); start(layerEl, les, opts); },
    win, end,
    hit: onHit, miss: onMiss,
    setMini(art) { if (B && B.mon && B.mon.set) B.mon.set(art); },
    get active() { return !!B; },
    _debug: () => B ? { id: B.id, mode: B.mode, bean: !!B.bean, hearts: B.hearts, defeated: B.defeated, stars: G.state && G.state.stars, hp: +B.hp.toFixed(2), combo: B.combo, hits: B.hits, misses: B.misses, canvases: B.root.querySelectorAll('canvas').length, music: music.on } : null,
    LAYOUT, MON,
  };
})();


// ===== Bum Giải Cứu Em — bản đồ thế giới 3D (three r160, dựng thủ tục, không ảnh) =====
// window.W3D: init(mapEl) -> bool, enter(state, opt), walkTo(i, opt) -> Promise, flyKey(i) -> Promise,
//             hint(i), shake(i), setLook(look), bindSpots(el), onSettle, busy
// Một WebGL context cho thế giới + 1 context KID3D cho Bum (overlay, chiếu theo toạ độ 3D).
(function () {
  const W = (window.W3D = window.W3D || {});
  W.ok = false; W.busy = false;
  const PI = Math.PI, OUT = '#2b2140';
  let T = null, renderer = null, scene = null, camera = null, host = null, mapEl = null, spotsEl = null;
  let raf = 0, active = false, failed = false, last = 0, t0 = 0, now = 0;

  // ---------- layout of the world
  const ISL = [
    { x: -9.0, z: 3.0, r: 2.55, top: 2.6 },   // 0 Rừng Thẻ Chữ
    { x: -2.9, z: 4.2, r: 2.45, top: 2.3 },   // 1 Hang Khủng Long
    { x: 3.4, z: 3.3, r: 2.55, top: 2.2 },    // 2 Làng Ghép Chữ
    { x: 8.6, z: -1.6, r: 2.45, top: 3.6 },   // 3 Núi Que Tính
    { x: 1.8, z: -4.0, r: 2.5, top: 2.5 },    // 4 Đảo Nghe Hết Câu
  ];
  const C = { x: -9.6, y: 3.7, z: -3.9 }, CS = 1.3;   // castle scale      // lâu đài trên mây
  const DOME = 0.5, BASE = 0.2;
  const ground = (i, lx, lz) => { const r = ISL[i].r, d = Math.hypot(lx, lz) / r; return BASE + DOME * Math.sqrt(Math.max(0, 1 - d * d)); };
  const STAND = ISL.map(I => [0.15, I.r * 0.46]);   // local stand point (front of island)
  const DINO_OFF = [-0.85, -0.25], BEAN_OFF = [0.78, -0.05];

  // ---------- small utils
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const rr = (a, b) => a + (b - a) * rnd();
  const hash3 = (x, y, z) => { const s = Math.sin(x * 12.9898 + y * 78.233 + z * 37.719) * 43758.5453; return s - Math.floor(s); };
  const ease = u => u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
  const damp = (k, dt) => 1 - Math.exp(-k * dt);

  // ---------- CSS
  function css() {
    if (document.getElementById('w3dCss')) return;
    const s = document.createElement('style'); s.id = 'w3dCss';
    s.textContent = `
#map .w3host{position:absolute;inset:0;z-index:0;background:linear-gradient(#7fd3ff,#d9f3ff)}
#map .w3host canvas{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none}
#map.w3d #bgMap,#map.w3d #me{display:none}
#map.w3d #spots .spot{background:transparent;border:0;box-shadow:none;border-radius:42%;animation:none!important;transition:none;z-index:1}
#map.w3d #spots .spot::after{display:none}
#map.w3d #spots .spot .ic{display:none}
#map.w3d #spots .spot:active{background:rgba(255,255,255,.12)}
#map.w3d #spots .spot .lbl{top:calc(100% - 14px);font-size:21px;transition:opacity .25s;border:3px solid #2b2140;box-shadow:0 3px 0 rgba(43,33,64,.35)}
#map.w3d #spots .spot .lbl.up{top:auto;bottom:calc(100% - 6px)}
#map.w3d #spots .spot.next .lbl{background:#ffd23f}
#map.w3d #spots .spot.done .lbl{background:#d8f7c6}
#map.w3d #spots .spot.locked .lbl{background:#e6e0f0;color:#6a5f80}
#map.w3d #spots .spot.won .lbl{background:#ffd1e2}
#map.w3d #spots.moving .lbl{opacity:0}
#map .w3hero{position:absolute;left:0;top:0;width:220px;height:280px;z-index:2;pointer-events:none;transform-origin:50% 100%;will-change:transform}
#map .w3hero canvas{pointer-events:none!important}
#map .w3-hero{z-index:3}
#map .w3bub{position:absolute;left:0;top:0;width:220px;height:220px;border-radius:50%;z-index:3;pointer-events:none;transform-origin:0 0;will-change:transform;background:radial-gradient(circle at 30% 26%,rgba(255,255,255,.95) 0 6%,rgba(255,255,255,0) 7.5%),radial-gradient(circle at 70% 76%,rgba(255,255,255,.55) 0 3%,rgba(255,255,255,0) 4%),radial-gradient(circle at 50% 50%,rgba(190,235,255,.06) 0 54%,rgba(170,225,255,.32) 64%,rgba(255,255,255,.85) 69%,rgba(255,255,255,0) 70.5%)}
`;
    document.head.appendChild(s);
  }

  // ---------- geometry merge (vertex colours + island id)
  function Merge(uv) { this.P = []; this.N = []; this.C = []; this.I = []; this.U = uv ? [] : null; this.X = []; this.n = 0; }
  const _m = () => new T.Matrix4(), _v = () => new T.Vector3();
  let tm, tq, te, tv, tn, ts, tnm;
  function mtx(p, r, s) {
    te.set(r ? r[0] : 0, r ? r[1] : 0, r ? r[2] : 0); tq.setFromEuler(te);
    if (s == null) ts.set(1, 1, 1); else if (typeof s === 'number') ts.set(s, s, s); else ts.set(s[0], s[1], s[2]);
    tv.set(p[0], p[1], p[2]);
    return tm.compose(tv, tq, ts);
  }
  // add(geometry, [x,y,z], [rx,ry,rz], scale, '#hex', islandId, {vary, cell, cells})
  Merge.prototype.add = function (g, p, r, s, color, isl, o) {
    o = o || {};
    const m = o.matrix || mtx(p, r, s);
    tnm.getNormalMatrix(m);
    const pa = g.attributes.position, na = g.attributes.normal, ua = g.attributes.uv;
    const c = new T.Color(color);
    if (o.vary) { const hsl = {}; c.getHSL(hsl); c.setHSL(hsl.h, hsl.s, Math.min(1, Math.max(0, hsl.l + rr(-o.vary, o.vary)))); }
    for (let i = 0; i < pa.count; i++) {
      tv.fromBufferAttribute(pa, i).applyMatrix4(m); this.P.push(tv.x, tv.y, tv.z);
      tn.fromBufferAttribute(na, i).applyMatrix3(tnm).normalize(); this.N.push(tn.x, tn.y, tn.z);
      this.C.push(c.r, c.g, c.b); this.I.push(isl);
      if (this.U) {
        let u = ua ? ua.getX(i) : 0, v = ua ? ua.getY(i) : 0;
        if (o.cell != null) { const cx = o.cell % 4, cy = Math.floor(o.cell / 4); u = (cx + 0.08 + u * 0.84) / 4; v = 1 - (cy + 0.08 + (1 - v) * 0.84) / 4; }
        else { u = 0.995; v = 0.005; }   // plain (white corner of atlas)
        this.U.push(u, v);
      }
    }
    if (g.index) for (let i = 0; i < g.index.count; i++) this.X.push(g.index.getX(i) + this.n);
    else for (let i = 0; i < pa.count; i++) this.X.push(i + this.n);
    this.n += pa.count;
    g.dispose();
    return this;
  };
  Merge.prototype.build = function () {
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(this.P, 3));
    g.setAttribute('normal', new T.Float32BufferAttribute(this.N, 3));
    g.setAttribute('color', new T.Float32BufferAttribute(this.C, 3));
    g.setAttribute('isl', new T.Float32BufferAttribute(this.I, 1));
    if (this.U) g.setAttribute('uv', new T.Float32BufferAttribute(this.U, 2));
    g.setIndex(this.X);
    g.computeBoundingSphere();
    return g;
  };
  // organic wobble (same displacement for coincident vertices -> no cracks)
  function jit(g, a, k = 1.7) {
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      p.setXYZ(i, x + (hash3(x * k, y * k, z * k) - 0.5) * a, y + (hash3(y * k + 3, z * k, x * k) - 0.5) * a, z + (hash3(z * k + 7, x * k, y * k) - 0.5) * a);
    }
    g.computeVertexNormals(); return g;
  }

  // ---------- materials
  let grad, matV, matTex, matOut, matOutThin, uSat, uLit, atlasTex;
  const disposables = [];
  function toonPatch(m) {
    m.onBeforeCompile = sh => {
      sh.uniforms.uSat = { value: uSat }; sh.uniforms.uLit = { value: uLit };
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute float isl;\nuniform float uSat[40];\nuniform float uLit[40];\nvarying float vSat;\nvarying float vLit;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nint ii = int(isl + 0.5); vSat = uSat[ii]; vLit = uLit[ii];');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vSat;\nvarying float vLit;')
        .replace('#include <color_fragment>', '#include <color_fragment>\nfloat gy = dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114));\ndiffuseColor.rgb = mix(vec3(gy) * vec3(0.95, 0.95, 1.08) + 0.06, diffuseColor.rgb, vSat) * (1.0 + vLit);');
    };
    m.customProgramCacheKey = () => 'w3sat';
    return m;
  }
  function outlineMat(th) {
    const m = new T.ShaderMaterial({
      uniforms: { color: { value: new T.Color(OUT) }, th: { value: th } },
      vertexShader: 'uniform float th; void main(){ vec3 p = position; vec3 n = normal;\n#ifdef USE_INSTANCING\n p = (instanceMatrix * vec4(p, 1.0)).xyz; n = mat3(instanceMatrix) * n;\n#endif\n p += normalize(n) * th; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }',
      fragmentShader: 'uniform vec3 color; void main(){ gl_FragColor = vec4(color, 1.0);\n#include <colorspace_fragment>\n}',
      side: T.BackSide,
    });
    disposables.push(m); return m;
  }
  function mesh(geo, mat, parent, outline = matOut) {
    const m = new T.Mesh(geo, mat); disposables.push(geo);
    if (outline) { const o = new T.Mesh(geo, outline); m.add(o); }
    if (parent) parent.add(m);
    return m;
  }

  // ---------- canvas textures
  function cv(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
  function texOf(c) { const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; disposables.push(t); return t; }
  const LETTERS = ['a', 'ă', 'â', 'e', 'ê', 'ư', 'b', 'm', 'ẹ', 'o', 'ô', 'i', 'A', 'B', '1', '2'];
  function atlas() {
    const c = cv(512, 512), x = c.getContext('2d');
    x.fillStyle = '#ffffff'; x.fillRect(0, 0, 512, 512);
    x.textAlign = 'center'; x.textBaseline = 'middle';
    const cols = ['#e8473f', '#3f7cff', '#8e44d9', '#ff7a1a', '#1fa05a', '#d6336c', '#3f7cff', '#e8473f', '#8e44d9', '#1fa05a', '#ff7a1a', '#d6336c', '#e8473f', '#3f7cff', '#1fa05a', '#ff7a1a'];
    LETTERS.forEach((l, i) => {
      const cx = (i % 4) * 128 + 64, cy = Math.floor(i / 4) * 128 + 64;
      x.fillStyle = cols[i]; x.font = '800 92px "Baloo 2", "Nunito", Arial, sans-serif';
      x.fillText(l, cx, cy + 4);
    });
    return texOf(c);
  }
  function skyTex() {
    const c = cv(16, 512), x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 512);
    g.addColorStop(0, '#6cc8ff'); g.addColorStop(0.45, '#a8e2ff'); g.addColorStop(0.7, '#e2f6ff'); g.addColorStop(1, '#f4fbff');
    x.fillStyle = g; x.fillRect(0, 0, 16, 512); return texOf(c);
  }
  function glowTex(col) {
    const c = cv(128, 128), x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, col); g.addColorStop(0.35, col.replace(',1)', ',.45)')); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.fillRect(0, 0, 128, 128); return texOf(c);
  }
  function glyphTex(ch, col) {
    const c = cv(128, 128), x = c.getContext('2d');
    x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '800 96px "Baloo 2", Arial, sans-serif';
    x.lineWidth = 12; x.strokeStyle = '#ffffff'; x.lineJoin = 'round'; x.strokeText(ch, 64, 68);
    x.fillStyle = col; x.fillText(ch, 64, 68); return texOf(c);
  }
  function heartTex() {
    const c = cv(128, 128), x = c.getContext('2d');
    x.beginPath(); x.moveTo(64, 108); x.bezierCurveTo(8, 70, 14, 18, 64, 40); x.bezierCurveTo(114, 18, 120, 70, 64, 108);
    x.fillStyle = '#ff5c8a'; x.fill(); x.lineWidth = 8; x.strokeStyle = '#ffffff'; x.stroke();
    x.fillStyle = 'rgba(255,255,255,.7)'; x.beginPath(); x.ellipse(44, 50, 10, 7, -0.6, 0, PI * 2); x.fill();
    return texOf(c);
  }
  function faceTex(happy) {
    const c = cv(256, 256), x = c.getContext('2d');
    x.lineCap = 'round'; x.lineJoin = 'round'; x.strokeStyle = OUT; x.fillStyle = OUT;
    x.globalAlpha = 0.55; x.fillStyle = '#ff8fb0';
    for (const s of [-1, 1]) { x.beginPath(); x.ellipse(128 + s * 70, 150, 22, 13, 0, 0, PI * 2); x.fill(); }
    x.globalAlpha = 1;
    for (const s of [-1, 1]) {
      const ex = 128 + s * 44, ey = 112;
      if (happy) { x.lineWidth = 9; x.beginPath(); x.moveTo(ex - 18, ey + 6); x.quadraticCurveTo(ex, ey - 18, ex + 18, ey + 6); x.stroke(); }
      else {
        x.fillStyle = '#fff'; x.beginPath(); x.ellipse(ex, ey, 20, 24, 0, 0, PI * 2); x.fill(); x.lineWidth = 6; x.stroke();
        x.fillStyle = OUT; x.beginPath(); x.ellipse(ex + s * 3, ey + 4, 10, 13, 0, 0, PI * 2); x.fill();
        x.fillStyle = '#fff'; x.beginPath(); x.arc(ex + s * 3 - 4, ey - 2, 4, 0, PI * 2); x.fill();
        x.lineWidth = 8; x.beginPath(); x.moveTo(ex - s * 22, ey - 34); x.lineTo(ex + s * 16, ey - 24); x.stroke();   // naughty brows
      }
    }
    x.lineWidth = 8; x.fillStyle = '#9e2f3d';
    x.beginPath();
    if (happy) { x.moveTo(92, 150); x.quadraticCurveTo(128, 205, 164, 150); x.quadraticCurveTo(128, 162, 92, 150); }
    else { x.moveTo(96, 150); x.quadraticCurveTo(132, 190, 166, 142); x.quadraticCurveTo(130, 160, 96, 150); }
    x.fill(); x.stroke();
    if (!happy) { x.fillStyle = '#fff'; x.fillRect(118, 152, 12, 10); }
    return texOf(c);
  }

  // ---------- theme props
  // keep the walking lanes (stand point -> bridge ends) free of props
  function lanes(i) {
    const I = ISL[i], st = STAND[i], out = [];
    const nb = [i - 1, i + 1].filter(j => j >= 0 && j <= 4);
    for (const j of nb) { const J = ISL[j], dx = J.x - I.x, dz = J.z - I.z, L = Math.hypot(dx, dz); out.push([st[0], st[1], dx / L * I.r * 0.86, dz / L * I.r * 0.86]); }
    if (i === 4) { const dx = C.x - I.x, dz = C.z + 1.6 - I.z, L = Math.hypot(dx, dz); out.push([st[0], st[1], dx / L * I.r * 0.8, dz / L * I.r * 0.8]); }
    return out;
  }
  function clear(i, x, z, rad) {
    const st = STAND[i];
    if (Math.hypot(x - st[0], z - st[1]) < rad + 0.35 || Math.hypot(x - st[0] - DINO_OFF[0], z - st[1] - DINO_OFF[1]) < rad + 0.25 || Math.hypot(x - st[0] - BEAN_OFF[0], z - st[1] - BEAN_OFF[1]) < rad + 0.2) return false;
    for (const [ax, az, bx, bz] of lanes(i)) {
      const vx = bx - ax, vz = bz - az, t = Math.max(0, Math.min(1, ((x - ax) * vx + (z - az) * vz) / (vx * vx + vz * vz)));
      if (Math.hypot(x - ax - vx * t, z - az - vz * t) < rad + 0.25) return false;
    }
    return true;
  }
  function tree(m, i, x, z, s, leaf, y0) {
    const g = y0 != null ? y0 : ground(i, x, z);
    m.add(new T.CylinderGeometry(0.09 * s, 0.15 * s, 1.0 * s, 7), [x, g + 0.45 * s, z], null, 1, '#a0693a', i);
    const L = leaf || ['#4fbf5a', '#66d17a', '#3fae55'];
    m.add(jit(new T.SphereGeometry(0.62 * s, 12, 9), 0.08), [x, g + 1.25 * s, z], null, [1, 0.9, 1], L[0], i, { vary: 0.04 });
    m.add(jit(new T.SphereGeometry(0.45 * s, 10, 8), 0.06), [x - 0.38 * s, g + 1.05 * s, z + 0.12 * s], null, 1, L[1], i, { vary: 0.04 });
    m.add(jit(new T.SphereGeometry(0.42 * s, 10, 8), 0.06), [x + 0.36 * s, g + 1.12 * s, z + 0.05 * s], null, 1, L[2], i, { vary: 0.04 });
    m.add(jit(new T.SphereGeometry(0.36 * s, 10, 8), 0.05), [x + 0.05 * s, g + 1.72 * s, z - 0.05 * s], null, 1, L[1], i);
  }
  function flowers(m, i, pts) {
    const cols = ['#ff7aa2', '#ffd23f', '#ffffff', '#b48cff', '#ff9f43'];
    pts.forEach(([x, z], k) => {
      if (!clear(i, x, z, 0.4)) return;
      const g = ground(i, x, z);
      m.add(new T.CylinderGeometry(0.015, 0.015, 0.16, 4), [x, g + 0.08, z], null, 1, '#3fae55', i);
      m.add(new T.SphereGeometry(0.075, 8, 6), [x, g + 0.18, z], null, [1, 0.7, 1], cols[k % cols.length], i);
      m.add(new T.SphereGeometry(0.03, 6, 4), [x, g + 0.21, z + 0.02], null, 1, '#ffd23f', i);
    });
  }
  function bush(m, i, x, z, s, y0) { if (y0 == null && !clear(i, x, z, 0.5)) return; const g = y0 != null ? y0 : ground(i, x, z); m.add(jit(new T.SphereGeometry(0.3 * s, 10, 8), 0.05), [x, g + 0.12 * s, z], null, [1.2, 0.85, 1], '#58c46a', i, { vary: 0.05 }); }
  function bundle(m, i, x, z, len, lean, cols, y0) {
    const g = y0 != null ? y0 : ground(i, x, z);
    const rot = [lean[0], 0, lean[1]];
    tm.compose(tv.set(x, g, z), tq.setFromEuler(te.set(rot[0], rot[1], rot[2])), ts.set(1, 1, 1));
    const base = tm.clone(), mm = new T.Matrix4();
    const pts = [[0, 0]]; for (let k = 0; k < 9; k++) { const a = k / 9 * PI * 2; pts.push([Math.cos(a) * 0.085, Math.sin(a) * 0.085]); }
    pts.forEach(([px, pz], k) => {
      mm.copy(base).multiply(new T.Matrix4().makeTranslation(px, len / 2 + (k % 3) * 0.02, pz));
      m.add(new T.CylinderGeometry(0.036, 0.036, len, 6), null, null, 1, cols[k % cols.length], i, { matrix: mm });
    });
    mm.copy(base).multiply(new T.Matrix4().makeTranslation(0, len * 0.5, 0)).multiply(new T.Matrix4().makeRotationX(PI / 2));
    m.add(new T.TorusGeometry(0.13, 0.035, 6, 14), null, null, 1, '#e8473f', i, { matrix: mm });
  }
  function buildIsland(i) {
    const I = ISL[i], m = new Merge(false), mt = new Merge(true);
    seed = 11 + i * 97;
    // land: sand ring + grass dome + rock base
    m.add(jit(new T.CylinderGeometry(I.r * 1.1, I.r * 1.2, 0.42, 22, 1), 0.06), [0, 0.02, 0], null, 1, '#ffe3a3', i);
    m.add(jit(new T.CylinderGeometry(I.r * 1.18, I.r * 0.5, 1.6, 16, 1), 0.2), [0, -1.0, 0], null, 1, '#b99a7a', i);
    const grass = ['#7ed957', '#86d65a', '#7ed957', '#9be070', '#8fdc6a'][i];
    m.add(jit(new T.SphereGeometry(1, 26, 10, 0, PI * 2, 0, PI / 2), 0.035, 3), [0, BASE, 0], null, [I.r, DOME, I.r], grass, i);
    // a few rocks on the beach
    for (let k = 0; k < 4; k++) { const a = rnd() * PI * 2; if (Math.sin(a) > 0.3) continue; m.add(jit(new T.SphereGeometry(0.18, 7, 5), 0.06), [Math.cos(a) * I.r * 1.08, 0.22, Math.sin(a) * I.r * 1.08], null, [1.3, 0.8, 1], '#c9b9a6', i); }
    if (i === 0) {          // Rừng Thẻ Chữ
      const trees = [[-1.25, -0.85, 1.05], [0.05, -1.6, 1.2], [-1.85, 0.45, 0.8], [1.6, -1.2, 0.8]];
      trees.forEach(([x, z, s]) => tree(m, i, x, z, s));
      const cards = [[-1.25, -0.85, 1.05, 0, -0.3], [-1.25, -0.85, 1.05, 3, 0.35], [0.05, -1.6, 1.2, 1, -0.32], [0.05, -1.6, 1.2, 4, 0.34], [1.6, -1.2, 0.8, 5, 0], [-1.85, 0.45, 0.8, 2, 0.05]];
      cards.forEach(([x, z, s, cell, dx]) => {
        const g = ground(i, x, z), y = g + 0.86 * s, cz = z + 0.55 * s, cx = x + dx;
        m.add(new T.CylinderGeometry(0.012, 0.012, 0.26, 4), [cx, y - 0.1, cz], null, 1, '#6b4220', i);
        mt.add(new T.BoxGeometry(0.46, 0.52, 0.05), [cx, y - 0.48, cz], [0.05, dx * 0.4, (rnd() - 0.5) * 0.2], 1, '#ffffff', i, { cell });
      });
      // mushrooms
      bush(m, i, 0.9, -0.5, 0.8);
      for (const [x, z, s] of [[-0.6, 0.3, 1], [-0.35, -0.55, 0.8], [1.2, 1.6, 0.75]]) {
        if (!clear(i, x, z, 0.25)) continue;
        const g = ground(i, x, z);
        m.add(new T.CylinderGeometry(0.06 * s, 0.08 * s, 0.2 * s, 8), [x, g + 0.1 * s, z], null, 1, '#fff3d6', i);
        m.add(new T.SphereGeometry(0.18 * s, 12, 6, 0, PI * 2, 0, PI / 2), [x, g + 0.18 * s, z], null, [1, 0.8, 1], '#ff5a5a', i);
        for (const [dx, dz] of [[0.07, 0.08], [-0.08, 0.05], [0, -0.1]]) m.add(new T.SphereGeometry(0.03 * s, 6, 4), [x + dx * s, g + 0.3 * s, z + dz * s], null, [1, 0.5, 1], '#ffffff', i);
      }
      flowers(m, i, [[-2.1, -0.3], [-0.2, 0.0], [0.9, 0.55], [0.6, -0.45], [-1.0, 0.9], [1.6, 0.35]]);
    } else if (i === 1) {   // Hang Khủng Long
      m.add(jit(new T.SphereGeometry(1, 12, 9), 0.2), [0.05, 0.5, -0.95], null, [1.55, 1.3, 1.1], '#a594c2', i);
      m.add(jit(new T.SphereGeometry(1, 10, 8), 0.2), [-1.3, 0.45, -1.4], null, [0.75, 0.8, 0.7], '#b8a8d2', i);
      m.add(jit(new T.SphereGeometry(1, 10, 8), 0.2), [1.4, 0.45, -1.35], null, [0.65, 0.65, 0.65], '#9887b5', i);
      m.add(new T.CircleGeometry(0.6, 18, 0, PI), [0.05, 0.62, 0.2], [-0.4, 0, 0], [1, 1.1, 1], '#2b2140', i);
      m.add(new T.CircleGeometry(0.48, 16, 0, PI), [0.05, 0.63, 0.23], [-0.4, 0, 0], [1, 1.05, 1], '#140d24', i);
      for (let k = 0; k <= 6; k++) { const a = k / 6 * PI; m.add(jit(new T.SphereGeometry(0.13, 7, 5), 0.04), [0.05 + Math.cos(a) * 0.66, 0.62 + Math.sin(a) * 0.66 * 0.94, 0.2 - Math.sin(a) * 0.66 * 0.35], null, 1, '#7d6c9c', i); }
      m.add(jit(new T.SphereGeometry(0.3, 8, 6), 0.05), [0.5, 1.75, -0.95], null, [1.2, 0.5, 1], '#6fcf5a', i);
      // nest with eggs
      const nx = 1.3, nz = 1.6, ng = ground(i, nx, nz);
      m.add(new T.TorusGeometry(0.36, 0.12, 8, 16), [nx, ng + 0.06, nz], [PI / 2, 0, 0], 1, '#c08a4f', i);
      [['#fff4d6', -0.12, -0.05], ['#c9f2d4', 0.13, -0.08], ['#ffd6e7', 0.0, 0.14]].forEach(([c, dx, dz]) => m.add(new T.SphereGeometry(0.15, 12, 10), [nx + dx, ng + 0.2, nz + dz], [0.15, 0, dx], [1, 1.3, 1], c, i));
      // hatching baby dino
      const bx = -1.35, bz = 0.75, bg = ground(i, bx, bz);
      m.add(new T.SphereGeometry(0.2, 12, 8, 0, PI * 2, PI / 2, PI / 2), [bx, bg + 0.2, bz], null, [1, 1.2, 1], '#fff4d6', i);
      for (let k = 0; k < 8; k++) { const a = k / 8 * PI * 2; m.add(new T.ConeGeometry(0.05, 0.1, 4), [bx + Math.cos(a) * 0.18, bg + 0.24, bz + Math.sin(a) * 0.18], null, 1, '#fff4d6', i); }
      m.add(new T.SphereGeometry(0.17, 12, 10), [bx, bg + 0.38, bz + 0.02], null, 1, '#6fcf5a', i);
      for (const s of [-1, 1]) { m.add(new T.SphereGeometry(0.05, 8, 6), [bx + s * 0.07, bg + 0.42, bz + 0.15], null, 1, '#ffffff', i); m.add(new T.SphereGeometry(0.028, 6, 4), [bx + s * 0.07, bg + 0.42, bz + 0.19], null, 1, OUT, i); }
      m.add(new T.ConeGeometry(0.04, 0.09, 5), [bx, bg + 0.56, bz], null, 1, '#ffd23f', i);
      // ferns + footprints
      for (const [fx, fz] of [[-2.0, -0.2], [1.95, 0.35], [-0.75, 0.25], [0.75, 0.15], [-0.9, -0.3], [0.9, -0.2], [-2.0, 0.6]]) {
        if (!clear(i, fx, fz, 0.35)) continue;
        const g = ground(i, fx, fz);
        for (let k = 0; k < 5; k++) { const a = k / 5 * PI * 2; m.add(new T.ConeGeometry(0.07, 0.55, 5), [fx + Math.cos(a) * 0.1, g + 0.22, fz + Math.sin(a) * 0.1], [Math.sin(a) * 0.5, 0, -Math.cos(a) * 0.5], 1, '#3fae55', i, { vary: 0.06 }); }
      }
      for (const [fx, fz, a] of [[-0.35, 0.55, 0.4], [0.25, 0.85, 0.2], [-0.15, 1.2, 0.5]]) { const g = ground(i, fx, fz); m.add(new T.SphereGeometry(0.16, 8, 4), [fx, g - 0.005, fz], [0, a, 0], [0.8, 0.12, 1.1], '#4a9a3c', i); }
    } else if (i === 2) {   // Làng Ghép Chữ
      const huts = [[-1.45, -0.75, '#ff7aa2', 0.9], [0.0, -1.6, '#ff9f43', 1.1], [1.7, 0.55, '#7fb8ff', 0.85]];
      huts.forEach(([x, z, roof, s]) => {
        const g = ground(i, x, z);
        m.add(new T.CylinderGeometry(0.48 * s, 0.52 * s, 0.64 * s, 14), [x, g + 0.3 * s, z], null, 1, '#fff1d6', i);
        m.add(jit(new T.ConeGeometry(0.72 * s, 0.95 * s, 14), 0.03), [x, g + 1.08 * s, z], null, 1, roof, i);
        m.add(new T.SphereGeometry(0.08 * s, 8, 6), [x, g + 1.58 * s, z], null, 1, '#ffd23f', i);
        m.add(new T.BoxGeometry(0.26 * s, 0.4 * s, 0.06), [x, g + 0.2 * s, z + 0.5 * s], null, 1, '#a0693a', i);
        m.add(new T.SphereGeometry(0.025, 6, 4), [x + 0.07 * s, g + 0.2 * s, z + 0.54 * s], null, 1, '#ffd23f', i);
        for (const s2 of [-1, 1]) m.add(new T.CylinderGeometry(0.09 * s, 0.09 * s, 0.04, 10), [x + s2 * 0.32 * s, g + 0.42 * s, z + 0.38 * s], [PI / 2, s2 * -0.65, 0], 1, s2 > 0 ? '#ffe680' : '#5a4a78', i);
      });
      // word blocks: b a | m ẹ
      [[-0.55, -0.2, 6, '#ffd6e7'], [-0.17, -0.15, 0, '#d6ecff'], [0.22, -0.25, 7, '#fff3b0']].forEach(([x, z, cell, c]) => {
        const g = ground(i, x, z);
        mt.add(new T.BoxGeometry(0.36, 0.36, 0.36), [x, g + 0.16, z], [0, (rnd() - 0.5) * 0.4, 0], 1, c, i, { cell });
      });
      mt.add(new T.BoxGeometry(0.34, 0.34, 0.34), [-0.36, ground(i, -0.36, -0.18) + 0.5, -0.18], [0, 0.3, 0.06], 1, '#d8f7c6', i, { cell: 8 });
      // well
      const wx = 2.05, wz = -0.45, wg = ground(i, wx, wz);
      m.add(new T.CylinderGeometry(0.26, 0.28, 0.3, 12), [wx, wg + 0.12, wz], null, 1, '#c9c3d6', i);
      m.add(new T.CylinderGeometry(0.2, 0.2, 0.02, 12), [wx, wg + 0.28, wz], null, 1, '#3fa9f5', i);
      // path stones + bushes + flowers
      for (const [x, z] of [[0.1, 0.55], [-0.05, 0.05], [-1.2, 0.9], [1.25, 0.95]]) if (clear(i, x, z, 0.1)) m.add(new T.CylinderGeometry(0.16, 0.18, 0.05, 8), [x, ground(i, x, z), z], null, 1, '#e6dccb', i);
      bush(m, i, 1.1, -1.75, 0.8); bush(m, i, -2.1, -0.05, 0.8); bush(m, i, 2.2, -0.2, 0.7);
      flowers(m, i, [[-1.0, 1.5], [0.75, 1.55], [2.1, 0.95], [-0.6, -1.0], [0.6, -0.95]]);
    } else if (i === 3) {   // Núi Que Tính
      m.add(jit(new T.ConeGeometry(1.5, 2.5, 10, 4), 0.14), [0.75, 1.15, -0.65], null, 1, '#d9a86e', i);
      m.add(jit(new T.ConeGeometry(0.6, 0.95, 10, 2), 0.05), [0.75, 2.08, -0.65], null, 1, '#ffffff', i);
      m.add(jit(new T.ConeGeometry(0.9, 1.4, 9, 3), 0.12), [-0.7, 0.85, -1.7], null, 1, '#c99a62', i);
      const C1 = ['#ffd23f', '#f5c36b', '#ffd23f'], C2 = ['#ff7a5a', '#ffb36b'], C3 = ['#7fd3ff', '#5cc54a', '#ffd23f'];
      bundle(m, i, 0.75, -0.65, 1.15, [0.05, 0.1], C1, 2.42);                 // big bundle on the summit
      bundle(m, i, 1.55, -0.1, 0.8, [0, -0.15], C2);
      bundle(m, i, -1.9, 0.6, 0.7, [0.1, 0.25], C3);
      bundle(m, i, 1.95, 0.35, 0.6, [-0.1, -0.35], C1);
      // loose sticks to count: 3 + 2
      for (const [x, z, a] of [[0.95, 1.3, 0.1], [1.08, 1.33, 0.12], [1.21, 1.36, 0.14], [1.6, 0.95, -0.2], [1.73, 0.92, -0.18]]) {
        const g = ground(i, x, z);
        m.add(new T.CylinderGeometry(0.035, 0.035, 0.55, 6), [x, g + 0.04, z], [PI / 2, 0, a], 1, '#ffd23f', i);
      }
      // flag on the small peak
      m.add(new T.CylinderGeometry(0.02, 0.02, 0.5, 5), [-0.7, 1.75, -1.7], null, 1, '#ffffff', i);
      flowers(m, i, [[1.9, 0.4], [-1.95, -0.25], [0.7, -0.2]]);
      bush(m, i, 2.05, -0.95, 0.8);
    } else if (i === 4) {   // Đảo Nghe Hết Câu
      // palm tree
      const px = -1.3, pz = -1.2; let y = ground(i, px, pz), x = px;
      for (let k = 0; k < 6; k++) { m.add(new T.CylinderGeometry(0.1 - k * 0.008, 0.12 - k * 0.008, 0.36, 8), [x, y + 0.18, pz], [0, 0, -0.12 - k * 0.04], 1, k % 2 ? '#b07a45' : '#c08a4f', i); x += 0.04 + k * 0.016; y += 0.33; }
      for (let k = 0; k < 6; k++) { const a = k / 6 * PI * 2; m.add(new T.SphereGeometry(1, 10, 6), [x + Math.cos(a) * 0.42, y + 0.02, pz + Math.sin(a) * 0.42], [0, -a, -0.45], [0.55, 0.05, 0.17], '#3fae55', i, { vary: 0.05 }); }
      for (const [dx, dz] of [[0.08, 0.06], [-0.07, 0.07], [0, -0.08]]) m.add(new T.SphereGeometry(0.08, 8, 6), [x + dx, y - 0.08, pz + dz], null, 1, '#7a4a22', i);
      // giant ear (listening!)
      const ex = 0.35, ez = -1.15, eg = ground(i, ex, ez);
      m.add(jit(new T.SphereGeometry(0.35, 10, 8), 0.08), [ex, eg + 0.1, ez], null, [1.3, 0.6, 1], '#c9b9a6', i);
      m.add(new T.TorusGeometry(0.55, 0.19, 10, 24, PI * 1.55), [ex, eg + 0.95, ez], [0, 0, PI * 0.72], [0.85, 1, 1], '#ffb8a0', i);
      m.add(new T.TorusGeometry(0.26, 0.09, 8, 18, PI * 1.4), [ex + 0.02, eg + 0.98, ez + 0.06], [0, 0, PI * 0.8], [0.85, 1, 1], '#f59a86', i);
      m.add(new T.SphereGeometry(0.2, 10, 8), [ex - 0.15, eg + 0.42, ez + 0.02], null, [1, 1.1, 0.8], '#ffb8a0', i);
      // conch shell
      const cx = 1.35, cz = -0.45, cg = ground(i, cx, cz);
      m.add(new T.ConeGeometry(0.36, 1.0, 14), [cx, cg + 0.35, cz], [0, 0.4, 1.25], 1, '#ff9ec0', i);
      for (let k = 0; k < 3; k++) m.add(new T.TorusGeometry(0.3 - k * 0.08, 0.04, 6, 14), [cx - 0.12 - k * 0.2, cg + 0.37 + k * 0.06, cz + 0.05], [0, PI / 2 - 0.4, 0.3], 1, '#ffd1e2', i);
      m.add(new T.SphereGeometry(0.3, 12, 8), [cx + 0.38, cg + 0.25, cz - 0.15], null, [0.5, 1, 1], '#ffe8f0', i);
      // scallops + starfish
      for (const [x2, z2, c, ry] of [[1.85, 0.55, '#ffc38a', -0.4], [-1.95, -0.35, '#ffd6e7', 0.5], [0.85, 0.6, '#ffe08a', -0.2], [-1.6, 0.9, '#ffd6e7', 0.3], [1.9, -0.5, '#ffe08a', -0.5]]) {
        if (!clear(i, x2, z2, 0.3)) continue;
        const g = ground(i, x2, z2);
        m.add(new T.CylinderGeometry(0.28, 0.28, 0.07, 9, 1, false, 0, PI), [x2, g + 0.12, z2], [PI / 2 - 0.35, ry, 0], 1, c, i);
      }
      const sx = -0.5, sz = 1.7, sg = ground(i, sx, sz);
      for (let k = 0; k < 5; k++) { const a = k / 5 * PI * 2; m.add(new T.ConeGeometry(0.06, 0.24, 5), [sx + Math.cos(a) * 0.1, sg + 0.03, sz + Math.sin(a) * 0.1], [PI / 2, 0, -a + PI / 2], [1, 1, 0.5], '#ff9f43', i); }
      bush(m, i, 2.0, -0.6, 0.8);
    }
    const grp = new T.Group(); grp.position.set(I.x, 0, I.z);
    mesh(m.build(), matV, grp);
    if (mt.n) mesh(mt.build(), matTex, grp);
    return grp;
  }

  function buildCastle() {
    const m = new Merge(false), i = 5;
    seed = 555;
    for (let k = 0; k < 12; k++) {
      const a = k / 12 * PI * 2, rad = 1.9 + rnd() * 0.6;
      m.add(new T.SphereGeometry(rr(0.8, 1.25), 14, 10), [Math.cos(a) * rad, rr(-0.35, -0.05), Math.sin(a) * rad * 0.85], null, [1, 0.62, 1], k % 3 ? '#ffffff' : '#f1ecff', i);
    }
    m.add(new T.SphereGeometry(2.4, 18, 10), [0, -0.25, 0], null, [1, 0.35, 0.85], '#ffffff', i);
    const y0 = 0.1;
    m.add(new T.BoxGeometry(2.0, 1.55, 1.25), [0, y0 + 0.78, 0], null, 1, '#e6dcff', i);
    for (let k = 0; k < 5; k++) m.add(new T.BoxGeometry(0.24, 0.24, 0.24), [-0.8 + k * 0.4, y0 + 1.66, 0.52], null, 1, '#d6c8ff', i);
    for (const [x, z] of [[-1.05, 0.62], [1.05, 0.62], [-1.05, -0.62], [1.05, -0.62]]) {
      m.add(new T.CylinderGeometry(0.36, 0.4, 2.25, 14), [x, y0 + 1.1, z], null, 1, '#ffc6de', i);
      m.add(new T.ConeGeometry(0.52, 0.85, 14), [x, y0 + 2.65, z], null, 1, '#9b7bff', i);
      m.add(new T.SphereGeometry(0.08, 8, 6), [x, y0 + 3.12, z], null, 1, '#ffd23f', i);
      m.add(new T.BoxGeometry(0.14, 0.22, 0.04), [x, y0 + 1.55, z + 0.38], null, 1, z > 0 && x > 0 ? '#ffe680' : '#5a4a78', i);
    }
    m.add(new T.CylinderGeometry(0.48, 0.5, 3.0, 14), [0, y0 + 1.6, -0.3], null, 1, '#ffd6ea', i);
    m.add(new T.ConeGeometry(0.7, 1.15, 14), [0, y0 + 3.65, -0.3], null, 1, '#ff7aa2', i);
    m.add(new T.CylinderGeometry(0.02, 0.02, 0.6, 5), [0, y0 + 4.45, -0.3], null, 1, '#ffffff', i);
    m.add(new T.ConeGeometry(0.16, 0.42, 3), [0.2, y0 + 4.6, -0.3], [0, 0, -PI / 2], [1, 1, 0.25], '#ffd23f', i);
    m.add(new T.CylinderGeometry(0.16, 0.16, 0.05, 12), [0, y0 + 2.7, 0.2], [PI / 2, 0, 0], 1, '#ffe680', i);
    // gate
    m.add(new T.BoxGeometry(0.66, 0.6, 0.08), [0, y0 + 0.32, 0.62], null, 1, '#3a2a5c', i);
    m.add(new T.CylinderGeometry(0.33, 0.33, 0.08, 16, 1, false, 0, PI), [0, y0 + 0.62, 0.62], [PI / 2, PI / 2, 0], 1, '#3a2a5c', i);
    // key plaque with 5 holes
    m.add(new T.BoxGeometry(1.7, 0.36, 0.1), [0, y0 + 1.25, 0.66], null, 1, '#ffd23f', i);
    for (let k = 0; k < 5; k++) m.add(new T.CylinderGeometry(0.12, 0.12, 0.04, 14), [-0.64 + k * 0.32, y0 + 1.25, 0.72], [PI / 2, 0, 0], 1, '#7a5a20', i);
    const g = new T.Group(); g.position.set(C.x, C.y, C.z); g.scale.setScalar(CS);
    mesh(m.build(), matV, g);
    return g;
  }
  function slotPos(k, out) { return out.set(C.x + (-0.64 + k * 0.32) * CS, C.y + 1.35 * CS, C.z + 0.76 * CS); }

  function buildBridges() {
    const m = new Merge(false);
    seed = 999;
    for (let k = 0; k < 4; k++) {
      const P = BR[k];
      const n = Math.max(6, Math.round(P.len / 0.3));
      for (let j = 0; j <= n; j++) {
        const u = j / n; brPoint(P, u, tv);
        const y = tv.y;
        const ang = Math.atan2(P.dx, P.dz);
        const slope = Math.atan(brSlope(P, u));
        m.add(new T.BoxGeometry(0.95, 0.07, 0.22), [tv.x, y, tv.z], [-slope * Math.cos(0), ang, 0], 1, j % 2 ? '#c08a4f' : '#b07a45', 6, { vary: 0.03, matrix: mtx([tv.x, y, tv.z], [0, ang, 0], 1).multiply(new T.Matrix4().makeRotationX(-slope)) });
      }
      // posts + ropes
      for (const side of [-1, 1]) {
        const ox = Math.cos(Math.atan2(P.dx, P.dz)) * 0.48 * side, oz = -Math.sin(Math.atan2(P.dx, P.dz)) * 0.48 * side;
        let prev = null;
        for (let j = 0; j <= 4; j++) {
          brPoint(P, j / 4, tv);
          const x = tv.x + ox, z = tv.z + oz, y = tv.y;
          if (j === 0 || j === 4 || j === 2) m.add(new T.CylinderGeometry(0.05, 0.06, 0.5, 6), [x, y + 0.2, z], null, 1, '#8a5a2b', 6);
          const cur = new T.Vector3(x, y + 0.36, z);
          if (prev) {
            const d = cur.clone().sub(prev), L = d.length(), mid = cur.clone().add(prev).multiplyScalar(0.5);
            const q = new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize());
            m.add(new T.CylinderGeometry(0.018, 0.018, L, 4), null, null, 1, '#f5e6c8', 6, { matrix: new T.Matrix4().compose(mid, q, new T.Vector3(1, 1, 1)) });
          }
          prev = cur;
        }
      }
    }
    // rainbow road to the castle
    const cols = ['#ff5a5a', '#ff9f43', '#ffd23f', '#5cc54a', '#3fa9f5', '#9b7bff'];
    const pts = []; for (let j = 0; j <= 40; j++) { RB.getPoint(j / 40, tv); pts.push(tv.clone()); }
    cols.forEach((c, k) => {
      const off = (k - 2.5) * 0.15;
      const P2 = pts.map((p, j) => { const a = RBside; return new T.Vector3(p.x + a.x * off, p.y - 0.06, p.z + a.z * off); });
      const curve = new T.CatmullRomCurve3(P2);
      m.add(new T.TubeGeometry(curve, 60, 0.085, 6, false), [0, 0, 0], null, 1, c, 5);
    });
    return mesh(m.build(), matV, scene, matOutThin);
  }

  // ---------- path network
  const BR = [];   // bridges k -> k+1 (edge to edge)
  let RB = null, RBside = null;
  const SEG = [];  // walking curves k -> k+1 (k = 0..4, 4 -> castle)
  function standW(i, out) {
    if (i === 5) return out.set(C.x, C.y + 0.32 * CS, C.z + 1.55 * CS);
    const I = ISL[i], [lx, lz] = STAND[i]; return out.set(I.x + lx, ground(i, lx, lz), I.z + lz);
  }
  function brPoint(P, u, out) { out.set(P.ax + P.dx * u, P.ay + (P.by - P.ay) * u + Math.sin(u * PI) * P.arc, P.az + P.dz * u); return out; }
  function brSlope(P, u) { return ((P.by - P.ay) + Math.cos(u * PI) * PI * P.arc) / P.len; }
  function buildPaths() {
    for (let k = 0; k < 4; k++) {
      const A = ISL[k], B = ISL[k + 1];
      const dx = B.x - A.x, dz = B.z - A.z, L = Math.hypot(dx, dz), ux = dx / L, uz = dz / L;
      const ax = A.x + ux * A.r * 0.86, az = A.z + uz * A.r * 0.86, bx = B.x - ux * B.r * 0.86, bz = B.z - uz * B.r * 0.86;
      const ay = ground(k, ax - A.x, az - A.z) + 0.02, by = ground(k + 1, bx - B.x, bz - B.z) + 0.02;
      BR.push({ ax, ay, az, by, dx: bx - ax, dz: bz - az, len: Math.hypot(bx - ax, bz - az), arc: 0.35 });
    }
    // rainbow: from island 4 toward castle
    const A = ISL[4], s4 = standW(4, new T.Vector3()), c0 = standW(5, new T.Vector3());
    const dx = C.x - A.x, dz = (C.z + 1.6 * CS) - A.z, L = Math.hypot(dx, dz), ux = dx / L, uz = dz / L;
    const e = new T.Vector3(A.x + ux * A.r * 0.8, 0, A.z + uz * A.r * 0.8); e.y = ground(4, e.x - A.x, e.z - A.z) + 0.05;
    const end = new T.Vector3(C.x + 0.0, C.y + 0.32 * CS, C.z + 2.2 * CS);
    const mid = e.clone().lerp(end, 0.5); mid.y = Math.max(e.y, end.y) + 2.6;
    RB = new T.QuadraticBezierCurve3(e, mid, end);
    RBside = new T.Vector3(-uz, 0, ux);
    // walking curves
    const p = () => new T.Vector3();
    for (let k = 0; k < 5; k++) {
      const pts = [standW(k, p())];
      if (k < 4) {
        const P = BR[k];
        for (let j = 0; j <= 8; j++) { const q = brPoint(P, j / 8, p()); q.y += 0.05; pts.push(q); }
      } else {
        for (let j = 0; j <= 12; j++) { const q = RB.getPoint(j / 12, p()); q.y += 0.04; pts.push(q); }
      }
      pts.push(standW(k + 1, p()));
      const cu = new T.CatmullRomCurve3(pts, false, 'centripetal');
      cu.getLength(); SEG.push(cu);
    }
  }
  function pathAt(s, out) {
    s = Math.max(0, Math.min(5, s));
    const k = Math.min(4, Math.floor(s)), f = s - k;
    if (f < 1e-4 && s < 5) return standW(k, out);
    return SEG[k].getPointAt(Math.min(1, f), out);
  }

  // ---------- dynamic objects
  let islands = [], castle, keysIM, keysOut, flagsIM, flagsOut, arrow, ring, lock, lockHalo, door, sparks, sparkMat, clouds, birds, butter, monster, monsterFace, faceA, faceB, water, waterMat;
  let dino, dinoLegs = [], dinoTail, shadows = [], floaters = [];
  const st = { done: [0, 0, 0, 0, 0], next: 0, all: false, rescued: false, fly: -1, slotShown: [0, 0, 0, 0, 0], slotPop: [0, 0, 0, 0, 0] };
  const sat = new Float32Array(40).fill(1), lit = new Float32Array(40);
  const SAT_LOW = 0.5;

  function keyGeo() {
    const m = new Merge(false);
    m.add(new T.TorusGeometry(0.2, 0.07, 8, 18), [0, 0.32, 0], null, 1, '#ffd23f', 6);
    m.add(new T.CylinderGeometry(0.055, 0.055, 0.62, 8), [0, -0.08, 0], null, 1, '#ffd23f', 6);
    m.add(new T.BoxGeometry(0.16, 0.08, 0.08), [0.09, -0.3, 0], null, 1, '#ffc21a', 6);
    m.add(new T.BoxGeometry(0.12, 0.07, 0.08), [0.07, -0.16, 0], null, 1, '#ffc21a', 6);
    m.add(new T.SphereGeometry(0.07, 8, 6), [0, 0.32, 0.0], null, [1, 1, 0.6], '#fff3a8', 6);
    return m.build();
  }
  function flagGeo() {
    const m = new Merge(false);
    m.add(new T.CylinderGeometry(0.03, 0.035, 1.1, 6), [0, 0.55, 0], null, 1, '#ffffff', 6);
    m.add(new T.SphereGeometry(0.06, 8, 6), [0, 1.12, 0], null, 1, '#ffd23f', 6);
    m.add(new T.ConeGeometry(0.22, 0.56, 3), [0.29, 0.9, 0], [0, 0, -PI / 2], [1, 1, 0.25], '#ff5a8a', 6);
    return m.build();
  }
  function arrowGeo() {
    const sh = new T.Shape();
    sh.moveTo(0, 0); sh.lineTo(0.62, 0.62); sh.lineTo(0.26, 0.62); sh.lineTo(0.26, 1.25); sh.lineTo(-0.26, 1.25); sh.lineTo(-0.26, 0.62); sh.lineTo(-0.62, 0.62); sh.closePath();
    const g = new T.ExtrudeGeometry(sh, { depth: 0.22, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.08, bevelSegments: 2, curveSegments: 4 });
    g.translate(0, 0, -0.11); g.deleteAttribute('uv');
    const m = new Merge(false);
    m.add(g, [0, 0, 0], null, 1, '#ffcf1f', 6);
    m.add(new T.SphereGeometry(0.09, 8, 6), [-0.12, 1.02, 0.2], null, [1, 1.4, 0.5], '#fff6b8', 6);
    return m.build();
  }
  function lockGeo() {
    const m = new Merge(false);
    m.add(new T.BoxGeometry(0.56, 0.46, 0.2), [0, 0, 0], null, 1, '#ffd23f', 6);
    m.add(new T.TorusGeometry(0.17, 0.055, 8, 16, PI), [0, 0.22, 0], null, 1, '#e0b020', 6);
    m.add(new T.CylinderGeometry(0.055, 0.055, 0.04, 10), [0, 0.04, 0.11], [PI / 2, 0, 0], 1, OUT, 6);
    m.add(new T.BoxGeometry(0.04, 0.11, 0.04), [0, -0.05, 0.11], null, 1, OUT, 6);
    return m.build();
  }
  function dinoParts() {
    const g = '#6fcf5a', sp = '#ffd23f', m = new Merge(false);
    m.add(new T.SphereGeometry(0.42, 16, 12), [0, 0.55, 0], null, [1, 1.05, 0.95], g, 6);
    m.add(new T.SphereGeometry(0.36, 14, 10), [0, 0.5, 0.17], null, [0.82, 0.88, 0.55], '#fff3c4', 6);
    m.add(new T.SphereGeometry(0.42, 16, 12), [0, 1.14, 0.06], null, [1.1, 0.95, 1], g, 6);
    m.add(new T.SphereGeometry(0.27, 14, 10), [0, 1.02, 0.36], null, [1.15, 0.78, 1], '#7fd96a', 6);
    for (const s of [-1, 1]) {
      m.add(new T.SphereGeometry(0.11, 12, 10), [s * 0.16, 1.24, 0.37], null, 1, '#ffffff', 6);
      m.add(new T.SphereGeometry(0.06, 10, 8), [s * 0.16, 1.24, 0.46], null, 1, OUT, 6);
      m.add(new T.SphereGeometry(0.022, 6, 4), [s * 0.14, 1.27, 0.51], null, 1, '#ffffff', 6);
      m.add(new T.SphereGeometry(0.07, 8, 6), [s * 0.29, 1.04, 0.38], null, [1, 0.6, 0.4], '#ff9fb0', 6);
      m.add(new T.CapsuleGeometry(0.07, 0.14, 4, 8), [s * 0.37, 0.7, 0.16], [0.5, 0, s * 0.5], 1, g, 6);
    }
    m.add(new T.TorusGeometry(0.09, 0.018, 6, 12, PI), [0, 1.0, 0.62], [0, 0, PI], 1, OUT, 6);
    for (let k = 0; k < 5; k++) { const a = -0.85 + k * 0.42; m.add(new T.ConeGeometry(0.07, 0.19, 7), [0, 1.14 + Math.cos(a) * 0.42, 0.06 - Math.sin(a) * 0.42 * 0], [0, 0, 0], 1, sp, 6, { matrix: mtx([Math.sin(a) * 0.4, 1.14 + Math.cos(a) * 0.39, -0.05], [0, 0, -a], 1) }); }
    for (let k = 0; k < 3; k++) m.add(new T.ConeGeometry(0.06, 0.15, 6), [0, 0.92 - k * 0.2, -0.4 + k * 0.02], [-PI / 2 + 0.5, 0, 0], 1, sp, 6);
    const body = m.build();
    const lg = new Merge(false);
    lg.add(new T.CapsuleGeometry(0.11, 0.12, 4, 10), [0, -0.08, 0], null, 1, g, 6);
    lg.add(new T.SphereGeometry(1, 12, 8), [0, -0.17, 0.06], null, [0.14, 0.07, 0.19], g, 6);
    const leg = lg.build();
    const tg = new Merge(false);
    tg.add(new T.ConeGeometry(0.19, 0.66, 12, 3), [0, 0, -0.3], [-PI / 2 - 0.35, 0, 0], 1, g, 6);
    for (let k = 0; k < 3; k++) tg.add(new T.ConeGeometry(0.05, 0.12, 6), [0, 0.12 - k * 0.05, -0.12 - k * 0.16], [-0.4, 0, 0], 1, sp, 6);
    return { body, leg, tail: tg.build() };
  }
  function cloudGeo() {
    const m = new Merge(false);
    for (const [x, y, z, r] of [[0, 0, 0, 1], [-0.95, -0.2, 0.1, 0.72], [0.95, -0.15, 0, 0.78], [0.4, 0.45, -0.1, 0.62], [-0.45, 0.35, 0.05, 0.58], [1.6, -0.35, 0.05, 0.5], [-1.6, -0.35, 0, 0.45]])
      m.add(new T.SphereGeometry(r, 12, 9), [x, y, z], null, [1, 0.8, 0.9], '#ffffff', 6);
    return m.build();
  }

  function waterMaterial() {
    const isl = []; for (let k = 0; k < 16; k++) { const I = ISL[k]; isl.push(I ? new T.Vector3(I.x, I.z, I.r * 1.18) : new T.Vector3(0, 0, -50)); }
    return new T.ShaderMaterial({
      uniforms: { uT: { value: 0 }, uIs: { value: isl }, uN: { value: 5 }, uNight: { value: 0 }, uCam: { value: new T.Vector3() } },
      vertexShader: 'varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
      fragmentShader: `
uniform float uT; uniform vec3 uIs[16]; uniform int uN; uniform float uNight; uniform vec3 uCam; varying vec3 vW;
void main(){
  float dmin = 100.0;
  for (int i = 0; i < 16; i++) { if (i >= uN) break; float d = length(vW.xz - uIs[i].xy) - uIs[i].z; dmin = min(dmin, d); }
  vec3 deep = vec3(0.22, 0.64, 0.92), shal = vec3(0.50, 0.90, 0.95);
  float sh = 1.0 - smoothstep(0.0, 2.6, dmin);
  vec3 col = mix(deep, shal, sh);
  float band = sin(vW.x * 0.35 + vW.z * 0.9 + uT * 0.6) * 0.5 + 0.5;
  col = mix(col, col * 1.06 + 0.02, step(0.72, band));
  float wob = 0.07 * sin(uT * 1.7 + vW.x * 1.3 + vW.z);
  float foam = 1.0 - smoothstep(0.05, 0.16, abs(dmin - 0.06 - wob));
  float rp = fract(uT * 0.22);
  float ring = (1.0 - smoothstep(0.03, 0.09, abs(dmin - 0.25 - rp * 1.6))) * (1.0 - rp) * 0.8;
  float s = sin(vW.x * 1.9 + uT * 1.4) * sin(vW.z * 2.6 - uT * 1.1) + 0.5 * sin((vW.x - vW.z) * 3.3 + uT * 2.3);
  float spark = smoothstep(1.3, 1.42, s) * (0.6 + 0.4 * sin(uT * 3.0 + vW.x * 0.5));
  col = mix(col, vec3(1.0), clamp(foam + ring + spark * 0.55, 0.0, 1.0));
  float dist = length(vW - uCam);
  col = mix(col, vec3(0.88, 0.96, 1.0), smoothstep(30.0, 72.0, dist));
  if (uNight > 0.0) {   // Chương 3: trời đêm có tinh vân và sao lấp lánh
    float n1 = sin(vW.x * 0.16 + sin(vW.z * 0.21) * 1.7) * sin(vW.z * 0.19 + sin(vW.x * 0.13) * 1.9) * 0.5 + 0.5;
    vec3 nt = mix(vec3(0.10, 0.09, 0.29), vec3(0.33, 0.20, 0.58), n1 * n1);
    nt = mix(nt, vec3(0.13, 0.32, 0.60), 0.45 * smoothstep(0.55, 1.0, sin(vW.x * 0.11 - vW.z * 0.17) * 0.5 + 0.5));
    vec2 sg = vW.xz * 0.8, si = floor(sg); float sh2 = fract(sin(dot(si, vec2(12.9898, 78.233))) * 43758.5453);
    vec2 sc2 = vec2(0.25 + 0.5 * fract(sh2 * 17.0), 0.25 + 0.5 * fract(sh2 * 31.0));
    float sd = length(fract(sg) - sc2), sr = 0.05 + 0.10 * fract(sh2 * 7.0);
    nt += vec3(1.0, 0.95, 0.8) * step(0.62, sh2) * (1.0 - smoothstep(sr * 0.3, sr, sd)) * (0.65 + 0.35 * sin(uT * 2.0 + sh2 * 60.0));
    nt = mix(nt, vec3(0.16, 0.13, 0.40), smoothstep(40.0, 80.0, dist));
    col = mix(col, nt, uNight);
  }
  gl_FragColor = vec4(col, 1.0);
}`,
    });
  }
  function sparkMaterial(n) {
    n = n || 7;
    return new T.ShaderMaterial({
      uniforms: { uT: { value: 0 }, uOn: { value: new Float32Array(n) }, uScale: { value: 400 } },
      vertexShader: `
attribute float ph; attribute float isl; uniform float uT; uniform float uOn[${n}]; uniform float uScale; varying float vA;
void main(){
  vec3 p = position; float k = fract(uT * 0.32 + ph);
  p.y += k * 1.7; p.x += sin(uT * 1.7 + ph * 21.0) * 0.18; p.z += cos(uT * 1.3 + ph * 17.0) * 0.18;
  vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv;
  float on = uOn[int(isl + 0.5)];
  vA = on * sin(k * 3.14159);
  gl_PointSize = on * 0.42 * uScale * (0.7 + 0.3 * sin(uT * 7.0 + ph * 40.0)) / -mv.z;
}`,
      fragmentShader: `
varying float vA;
void main(){
  vec2 c = gl_PointCoord * 2.0 - 1.0; float d = length(c);
  float cr = max(0.0, 1.0 - abs(c.x) * 7.0) * max(0.0, 1.0 - abs(c.y)) + max(0.0, 1.0 - abs(c.y) * 7.0) * max(0.0, 1.0 - abs(c.x));
  float core = 1.0 - smoothstep(0.0, 0.38, d);
  float a = clamp(cr + core, 0.0, 1.0) * vA;
  if (a < 0.01) discard;
  gl_FragColor = vec4(mix(vec3(1.0, 0.84, 0.3), vec3(1.0), core), a);
}`,
      transparent: true, depthWrite: false, blending: T.AdditiveBlending,
    });
  }

  function build() {
    tm = new T.Matrix4(); tq = new T.Quaternion(); te = new T.Euler(); tv = new T.Vector3(); tn = new T.Vector3(); ts = new T.Vector3(); tnm = new T.Matrix3();
    const d = new Uint8Array([160, 160, 160, 255, 212, 212, 212, 255, 255, 255, 255, 255]);
    grad = new T.DataTexture(d, 3, 1, T.RGBAFormat); grad.minFilter = grad.magFilter = T.NearestFilter; grad.generateMipmaps = false; grad.needsUpdate = true; disposables.push(grad);
    uSat = sat; uLit = lit;
    matV = toonPatch(new T.MeshToonMaterial({ vertexColors: true, gradientMap: grad }));
    atlasTex = atlas();
    matTex = toonPatch(new T.MeshToonMaterial({ vertexColors: true, gradientMap: grad, map: atlasTex }));
    matTex.customProgramCacheKey = () => 'w3satT';
    matOut = outlineMat(0.035); matOutThin = outlineMat(0.022);
    disposables.push(matV, matTex);

    scene = new T.Scene();
    scene.background = skyTex();
    scene.fog = new T.Fog(0xdcf3ff, 34, 80);
    scene.add(new T.HemisphereLight(0xffffff, 0xb8a6d9, 1.55));
    const dl = new T.DirectionalLight(0xffffff, 1.85); dl.position.set(-6, 14, 9); scene.add(dl);
    const fl = new T.DirectionalLight(0xffe8d0, 0.45); fl.position.set(8, 3, 6); scene.add(fl);

    // water
    waterMat = waterMaterial(); disposables.push(waterMat);
    water = new T.Mesh(new T.PlaneGeometry(220, 220), waterMat); water.rotation.x = -PI / 2; water.position.set(0, 0, -30); scene.add(water); disposables.push(water.geometry);

    buildPaths();
    for (let i = 0; i < 5; i++) { const g = buildIsland(i); scene.add(g); islands.push(g); }
    castle = buildCastle(); scene.add(castle);
    const brMesh = buildBridges();

    // keys: 0-4 island keys, 5-9 castle slots, 10 flying
    const kg = keyGeo(); disposables.push(kg);
    keysIM = new T.InstancedMesh(kg, matV, 11); keysIM.frustumCulled = false; scene.add(keysIM);
    keysOut = new T.InstancedMesh(kg, matOutThin, 11); keysOut.frustumCulled = false; scene.add(keysOut);
    const fg = flagGeo(); disposables.push(fg);
    flagsIM = new T.InstancedMesh(fg, matV, 5); flagsIM.frustumCulled = false; scene.add(flagsIM);
    flagsOut = new T.InstancedMesh(fg, matOutThin, 5); flagsOut.frustumCulled = false; scene.add(flagsOut);
    arrow = mesh(arrowGeo(), matV, scene, matOutThin);
    const rg = new T.TorusGeometry(1, 0.07, 6, 56); rg.rotateX(PI / 2); disposables.push(rg);
    const rm = new T.MeshBasicMaterial({ color: 0xffc81a, transparent: true, opacity: 0.9, fog: false }); disposables.push(rm);
    ring = new T.Mesh(rg, rm); scene.add(ring);
    lock = mesh(lockGeo(), matV, scene, matOutThin); lock.scale.setScalar(CS); lock.position.set(C.x, C.y + 0.42 * CS, C.z + 0.82 * CS);
    const hm = new T.SpriteMaterial({ map: glowTex('rgba(255,230,120,1)'), transparent: true, depthWrite: false, blending: T.AdditiveBlending, fog: false }); disposables.push(hm);
    lockHalo = new T.Sprite(hm); lockHalo.scale.set(1.6, 1.6, 1); lockHalo.position.copy(lock.position); lockHalo.position.z -= 0.05; scene.add(lockHalo);
    const dm = new T.MeshBasicMaterial({ color: 0xfff1a8, fog: false }); disposables.push(dm);
    door = new T.Mesh(new T.CircleGeometry(0.3, 18), dm); disposables.push(door.geometry); door.position.set(C.x, C.y + 0.58 * CS, C.z + 0.675 * CS); door.scale.set(CS, 1.5 * CS, 1); scene.add(door);

    // sparkles (14 per land + 24 on castle)
    const N = 5 * 14 + 24, sp = new Float32Array(N * 3), ph = new Float32Array(N), il = new Float32Array(N);
    let n = 0;
    for (let i = 0; i < 6; i++) {
      const cnt = i < 5 ? 14 : 24, cx = i < 5 ? ISL[i].x : C.x, cz = i < 5 ? ISL[i].z : C.z, R = i < 5 ? ISL[i].r * 0.8 : 2.2 * CS, y = i < 5 ? 0.6 : C.y + 0.6;
      for (let k = 0; k < cnt; k++) { const a = rnd() * PI * 2, d2 = Math.sqrt(rnd()) * R; sp[n * 3] = cx + Math.cos(a) * d2; sp[n * 3 + 1] = y + rnd() * 0.8; sp[n * 3 + 2] = cz + Math.sin(a) * d2 * 0.8; ph[n] = rnd(); il[n] = i; n++; }
    }
    const sg = new T.BufferGeometry(); sg.setAttribute('position', new T.BufferAttribute(sp, 3)); sg.setAttribute('ph', new T.BufferAttribute(ph, 1)); sg.setAttribute('isl', new T.BufferAttribute(il, 1));
    sparkMat = sparkMaterial(); disposables.push(sg, sparkMat);
    sparks = new T.Points(sg, sparkMat); sparks.frustumCulled = false; scene.add(sparks);


    // floaters: music notes over the ear island, hearts over the castle (after rescue)
    const notes = [glyphTex('♪', '#8e44d9'), glyphTex('♫', '#3f7cff'), glyphTex('♪', '#ff5a8a')], heart = heartTex();
    for (let k = 0; k < 3; k++) floaters.push(floater(notes[k], ISL[4].x + 0.35 + (k - 1) * 0.35, 1.6, ISL[4].z - 1.0, 0.5, k / 3, 4));
    for (let k = 0; k < 5; k++) floaters.push(floater(heart, C.x + (k - 2) * 0.9, C.y + 2.6 * CS, C.z + 0.6 * CS, 0.6, k / 5, 5));

    // clouds
    const cg = cloudGeo(); disposables.push(cg);
    const cm = new T.MeshToonMaterial({ color: 0xffffff, gradientMap: grad, emissive: 0x404858 }); disposables.push(cm);
    clouds = new T.InstancedMesh(cg, cm, 9); clouds.frustumCulled = false; scene.add(clouds);
    clouds.userData.c = [];
    for (let k = 0; k < 9; k++) clouds.userData.c.push({ x: rr(-30, 30), y: rr(5.5, 10), z: rr(-26, -12), s: rr(0.9, 1.8), v: rr(0.25, 0.5) });
    // birds + butterflies: instanced wings
    const wg = new T.BufferGeometry();
    wg.setAttribute('position', new T.Float32BufferAttribute([0, 0, -0.08, 0.5, 0.0, 0.05, 0, 0, 0.16, 0, 0, -0.08, 0.5, 0, 0.05, 0, 0, 0.16], 3));
    wg.setAttribute('normal', new T.Float32BufferAttribute([0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0], 3));
    disposables.push(wg);
    const bm = new T.MeshBasicMaterial({ color: 0xffffff, side: T.DoubleSide }); disposables.push(bm);
    birds = new T.InstancedMesh(wg, bm, 10); birds.frustumCulled = false; scene.add(birds);
    birds.userData.b = []; for (let k = 0; k < 5; k++) birds.userData.b.push({ cx: rr(-8, 8), cz: rr(-14, -6), y: rr(5, 8), r: rr(3, 6), w: rr(0.25, 0.4) * (k % 2 ? 1 : -1), ph: rnd() * 6 });
    const fwg = new T.CircleGeometry(0.16, 8); fwg.translate(0.17, 0, 0); fwg.rotateX(-PI / 2); disposables.push(fwg);
    const fm = new T.MeshBasicMaterial({ color: 0xffffff, side: T.DoubleSide }); disposables.push(fm);
    butter = new T.InstancedMesh(fwg, fm, 14); butter.frustumCulled = false; scene.add(butter);
    const bcols = ['#ff7aa2', '#ffd23f', '#b48cff', '#7fd3ff', '#ff9f43', '#ffffff', '#ff7aa2'];
    butter.userData.b = [];
    for (let k = 0; k < 7; k++) {
      const i = [0, 0, 2, 2, 4, 1, 3][k], c = new T.Color(bcols[k]);
      butter.setColorAt(k * 2, c); butter.setColorAt(k * 2 + 1, c);
      butter.userData.b.push({ i, ph: rnd() * 6, r: rr(0.8, 1.6), h: rr(0.9, 1.6), w: rr(0.5, 0.9) });
    }
    butter.instanceColor.needsUpdate = true;

    // Quái Mây (naughty cloud monster) beside the castle
    monster = new T.Group(); scene.add(monster);
    const mg = cloudGeo(); disposables.push(mg);
    const mm = new T.MeshToonMaterial({ color: 0xece4ff, gradientMap: grad }); disposables.push(mm);
    const mb = new T.Mesh(mg, mm); mb.scale.set(0.8, 0.85, 0.8); monster.add(mb); const mo = new T.Mesh(mg, matOutThin); mb.add(mo);
    faceA = faceTex(false); faceB = faceTex(true);
    const fsm = new T.SpriteMaterial({ map: faceA, transparent: true, fog: false }); disposables.push(fsm);
    monsterFace = new T.Sprite(fsm); monsterFace.scale.set(1.25, 1.25, 1); monsterFace.position.set(0, 0.05, 0.9); monsterFace.renderOrder = 5; monster.add(monsterFace);

    // Đốm the dino
    const dp = dinoParts(); disposables.push(dp.body, dp.leg, dp.tail);
    dino = new T.Group(); dino.scale.setScalar(0.85); scene.add(dino);
    const dbody = new T.Group(); dino.add(dbody); dino.userData.body = dbody;
    const b1 = new T.Mesh(dp.body, matV); b1.add(new T.Mesh(dp.body, matOutThin)); dbody.add(b1);
    for (const s of [-1, 1]) { const l = new T.Mesh(dp.leg, matV); l.add(new T.Mesh(dp.leg, matOutThin)); l.position.set(s * 0.19, 0.24, 0.02); dino.add(l); dinoLegs.push(l); }
    dinoTail = new T.Mesh(dp.tail, matV); dinoTail.add(new T.Mesh(dp.tail, matOutThin)); dinoTail.position.set(0, 0.45, -0.34); dbody.add(dinoTail);
    // blob shadows
    const shg = new T.CircleGeometry(0.5, 20); shg.rotateX(-PI / 2); disposables.push(shg);
    const shm = new T.MeshBasicMaterial({ color: 0x2b2140, transparent: true, opacity: 0.22, depthWrite: false, fog: false }); disposables.push(shm);
    for (let k = 0; k < 3; k++) { const s = new T.Mesh(shg, shm); s.renderOrder = 1; scene.add(s); shadows.push(s); }
    // chapter 1 objects in one group (hidden while chapter 2 is shown), then chapter 2
    ch1G = new T.Group(); scene.add(ch1G);
    for (const o of [...islands, castle, brMesh, keysIM, keysOut, flagsIM, flagsOut, lock, lockHalo, door, sparks, monster, ...floaters.map(f => f.sp)]) ch1G.add(o);
    buildCh2();
    buildCh3();
  }
  function floater(tex, x, y, z, s, ph, isl) {
    const m = new T.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, fog: false }); disposables.push(m);
    const sp = new T.Sprite(m); sp.scale.set(s, s, 1); sp.position.set(x, y, z); scene.add(sp);
    return { sp, x, y, z, ph, isl };
  }

  // ======================= CHƯƠNG 2 =======================
  // 15 islands in three regions (Biển Chữ, Núi Số, Rừng Khám Phá) + Lễ Hội Ngôi Sao, far to the east (+X2).
  const X2 = 64;
  const N2 = [
    // Biển Chữ (letters)
    ['boat', -13.2, 4.8, 0], ['rhyme', -9.4, 3.0, 0], ['read', -13.2, 0.6, 0], ['caps', -9.6, -1.8, 0], ['memory', -12.2, -5.2, 0],
    // Núi Số (math)
    ['bond', -5.6, -6.0, 1], ['compare', -1.6, -4.2, 1], ['tens', -4.6, -1.0, 1], ['hop', -0.8, 1.2, 1], ['pattern', -3.6, 4.6, 1],
    // Rừng Khám Phá (discovery)
    ['phonics', 3.7, 5.6, 2], ['beans', 7.5, 3.6, 2], ['sort', 4.7, 0.4, 2], ['story', 8.7, -1.6, 2], ['simon', 6.1, -5.0, 2],
  ].map(([id, x, z, reg]) => ({ id, x: X2 + x, z, reg, r: 1.75, top: 1.9 }));
  N2.push({ id: 'fest', x: X2 + 11.6, z: -6.6, reg: 3, r: 2.3, top: 3.4 });      // index 15
  W.ch2Layout = () => N2.map(n => ({ id: n.id, x: n.x - X2, z: n.z, reg: n.reg }));
  // voice lines for the chapter-2 map (shell uses W3D.lines; dựng sẵn qua G.addPhrases)
  const nm = () => (window.G && G.state) || {};
  W.lines = {
    ch2Intro: () => `Chương hai! Biển Chữ, Núi Số và Rừng Khám Phá đang chờ ${nm().heroName || 'Bum'} và ${nm().sibName || 'Bean'} đó!`,
    ch1Back: () => `Về chương một, lâu đài trên mây nào!`,
    beansToday: () => `Hôm nay mình chưa chăm vườn đậu thần đó!`,
    festLocked: () => `Con đi hết mười lăm đảo thì lễ hội ngôi sao sẽ sáng lên nhé!`,
    ch2Done: () => `Hoan hô! Con đã đi hết chương hai! Lễ hội ngôi sao bắt đầu rồi!`,
  };
  if (window.G && G.addPhrases) G.addPhrases(() => Object.values(W.lines).map(f => f()), 'bum');
  const ISL2 = j => 7 + j;                       // island id in the shared saturation uniform (festival = 22)
  const REG2 = [{ name: 'Biển Chữ', ic: '🌊' }, { name: 'Núi Số', ic: '⛰️' }, { name: 'Rừng Khám Phá', ic: '🌳' }];
  const REGCOL = [['#a6e27a', '#ffe7a8'], ['#8fd46a', '#e9dcc8'], ['#5fc25a', '#ffe3a3'], ['#ffd6ec', '#fff1c4']];
  const ground2 = (j, lx, lz) => { const r = N2[j].r, d = Math.hypot(lx, lz) / r; return BASE + DOME * Math.sqrt(Math.max(0, 1 - d * d)); };
  const STAND2 = [0.1, 0.42];
  let chap = 1, entered = false, ch1G = null, ch2G = null, islands2 = [], festG = null, flags2IM, flags2Out, sparks2, spark2Mat, sprout, todayRing, festStar, regEls = [];
  const st2 = { done: new Array(16).fill(0), next: 0, all: false, beansDays: 0, beansToday: true, shown: new Array(16).fill(0), pop: new Array(16).fill(0) };
  const BR2 = [], SEG2 = [];

  function stand2(j, out) { const n = N2[j]; return out.set(n.x + STAND2[0] * n.r, ground2(j, STAND2[0] * n.r, STAND2[1] * n.r), n.z + STAND2[1] * n.r); }
  function buildPaths2() {
    for (let k = 0; k < 15; k++) {
      const A = N2[k], B = N2[k + 1];
      const dx = B.x - A.x, dz = B.z - A.z, L = Math.hypot(dx, dz), ux = dx / L, uz = dz / L;
      const ax = A.x + ux * A.r * 0.86, az = A.z + uz * A.r * 0.86, bx = B.x - ux * B.r * 0.86, bz = B.z - uz * B.r * 0.86;
      const ay = ground2(k, ax - A.x, az - A.z) + 0.02, by = ground2(k + 1, bx - B.x, bz - B.z) + 0.02;
      const P = { ax, ay, az, by, dx: bx - ax, dz: bz - az, len: Math.hypot(bx - ax, bz - az), arc: 0.3 + Math.min(0.4, L * 0.03) };
      BR2.push(P);
      const pts = [stand2(k, new T.Vector3())];
      for (let j = 0; j <= 8; j++) { const q = brPoint(P, j / 8, new T.Vector3()); q.y += 0.05; pts.push(q); }
      pts.push(stand2(k + 1, new T.Vector3()));
      const cu = new T.CatmullRomCurve3(pts, false, 'centripetal'); cu.getLength(); SEG2.push(cu);
    }
  }
  function pathAt2(s, out) {
    s = Math.max(0, Math.min(15, s));
    const k = Math.min(14, Math.floor(s)), f = s - k;
    if (f < 1e-4 && s < 15) return stand2(k, out);
    return SEG2[k].getPointAt(Math.min(1, f), out);
  }
  function bridgeInto(m, P, isl) {
    const n = Math.max(6, Math.round(P.len / 0.3)), ang = Math.atan2(P.dx, P.dz);
    for (let j = 0; j <= n; j++) {
      const u = j / n; brPoint(P, u, tv);
      const slope = Math.atan(brSlope(P, u));
      m.add(new T.BoxGeometry(0.85, 0.07, 0.22), null, null, 1, j % 2 ? '#c08a4f' : '#b07a45', isl, { vary: 0.03, matrix: mtx([tv.x, tv.y, tv.z], [0, ang, 0], 1).multiply(new T.Matrix4().makeRotationX(-slope)) });
    }
    for (const side of [-1, 1]) {
      const ox = Math.cos(ang) * 0.43 * side, oz = -Math.sin(ang) * 0.43 * side;
      let prev = null;
      for (let j = 0; j <= 4; j++) {
        brPoint(P, j / 4, tv);
        const cur = new T.Vector3(tv.x + ox, tv.y + 0.34, tv.z + oz);
        if (j === 0 || j === 4) m.add(new T.CylinderGeometry(0.05, 0.06, 0.46, 6), [cur.x, tv.y + 0.18, cur.z], null, 1, '#8a5a2b', isl);
        if (prev) {
          const d = cur.clone().sub(prev), L = d.length(), mid = cur.clone().add(prev).multiplyScalar(0.5);
          const q = new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize());
          m.add(new T.CylinderGeometry(0.018, 0.018, L, 4), null, null, 1, '#f5e6c8', isl, { matrix: new T.Matrix4().compose(mid, q, new T.Vector3(1, 1, 1)) });
        }
        prev = cur;
      }
    }
  }
  function tile(mt, x, y, z, cell, size, col, isl, rot) { mt.add(new T.BoxGeometry(size, size, size), [x, y + size / 2, z], rot || [0, (rnd() - 0.5) * 0.5, 0], 1, col, isl, { cell }); }
  function buildIsland2(j) {
    const N = N2[j], m = new Merge(false), mt = new Merge(true), i = ISL2(j), r = N.r, g = (x, z) => ground2(j, x, z);
    seed = 300 + j * 31;
    const [grass, sand] = j === 15 ? REGCOL[3] : REGCOL[N.reg];
    m.add(jit(new T.CylinderGeometry(r * 1.1, r * 1.2, 0.42, 20, 1), 0.05), [0, 0.02, 0], null, 1, sand, i);
    m.add(jit(new T.CylinderGeometry(r * 1.18, r * 0.5, 1.6, 14, 1), 0.18), [0, -1.0, 0], null, 1, '#b99a7a', i);
    m.add(jit(new T.SphereGeometry(1, 22, 9, 0, PI * 2, 0, PI / 2), 0.03, 3), [0, BASE, 0], null, [r, DOME, r], grass, i);
    for (let k = 0; k < 3; k++) { const a = rnd() * PI * 2; if (Math.sin(a) > 0.3) continue; m.add(jit(new T.SphereGeometry(0.15, 7, 5), 0.05), [Math.cos(a) * r * 1.08, 0.22, Math.sin(a) * r * 1.08], null, [1.3, 0.8, 1], '#c9b9a6', i); }
    const id = N.id;
    if (id === 'boat') {
      for (let k = 0; k < 4; k++) m.add(new T.BoxGeometry(0.22, 0.06, 0.7), [-0.9 + k * 0.24, 0.32, -1.85], null, 1, k % 2 ? '#c08a4f' : '#b07a45', i);
      m.add(new T.SphereGeometry(0.55, 14, 8, 0, PI * 2, PI / 2, PI / 2), [-0.55, 0.18, -2.5], null, [1.3, 0.6, 0.55], '#e8743a', i);
      m.add(new T.CylinderGeometry(0.035, 0.035, 1.3, 6), [-0.55, 0.8, -2.5], null, 1, '#8a5a2b', i);
      mt.add(new T.BoxGeometry(0.62, 0.7, 0.04), [-0.2, 0.95, -2.5], [0, 0, 0], 1, '#ffffff', i, { cell: 0 });
      m.add(new T.ConeGeometry(0.1, 0.24, 3), [-0.45, 1.5, -2.5], [0, 0, -PI / 2], [1, 1, 0.3], '#ff5a5a', i);
    } else if (id === 'rhyme') {
      for (const [x, z, h] of [[-0.6, -0.7, 0.9], [0.1, -0.95, 1.15], [0.8, -0.6, 0.8]]) {
        m.add(new T.CylinderGeometry(0.035, 0.04, h, 6), [x, g(x, z) + h / 2, z], null, 1, '#3fae55', i);
        m.add(new T.SphereGeometry(0.12, 8, 6), [x + 0.1, g(x, z) + h * 0.45, z], null, [1, 0.3, 0.6], '#4fbf5a', i);
        m.add(new T.CylinderGeometry(0.26, 0.26, 0.05, 12), [x, g(x, z) + h, z + 0.03], [PI / 2 - 0.3, 0, 0], 1, '#ffd23f', i);
        m.add(new T.CylinderGeometry(0.12, 0.12, 0.07, 10), [x, g(x, z) + h + 0.01, z + 0.06], [PI / 2 - 0.3, 0, 0], 1, '#8a5a2b', i);
      }
    } else if (id === 'read') {
      const y = g(0, -0.6);
      m.add(new T.BoxGeometry(0.5, 0.5, 0.36), [0, y + 0.25, -0.65], null, 1, '#a0693a', i);
      for (const sd of [-1, 1]) {
        m.add(new T.BoxGeometry(0.5, 0.04, 0.62), [sd * 0.26, y + 0.6, -0.62], [0.35, 0, sd * -0.18], 1, '#ff6b6b', i);
        m.add(new T.BoxGeometry(0.46, 0.04, 0.58), [sd * 0.25, y + 0.63, -0.6], [0.35, 0, sd * -0.18], 1, '#fffaf0', i);
      }
      tile(mt, 0.85, g(0.85, -0.3), -0.3, 6, 0.3, '#d6ecff', i); tile(mt, -0.85, g(-0.85, -0.3), -0.3, 0, 0.3, '#ffd6e7', i);
    } else if (id === 'caps') {
      tile(mt, -0.35, g(-0.35, -0.7), -0.7, 12, 0.62, '#fff3b0', i); tile(mt, 0.45, g(0.45, -0.6), -0.6, 0, 0.42, '#d8f7c6', i);
      tile(mt, 0.95, g(0.95, -0.1), -0.1, 13, 0.4, '#ffd6e7', i); tile(mt, 1.25, g(1.25, -0.6), -0.6, 6, 0.3, '#d6ecff', i);
    } else if (id === 'memory') {
      for (let a = 0; a < 2; a++) for (let b = 0; b < 3; b++) {
        const x = -0.5 + b * 0.5, z = -1.05 + a * 0.55, up = a === 1 && b === 1;
        m.add(new T.BoxGeometry(0.38, 0.04, 0.48), [x, g(x, z) + 0.05, z], [0.15, 0, 0], 1, up ? '#fffaf0' : '#9b7bff', i);
        if (up) m.add(new T.ConeGeometry(0.1, 0.05, 5), [x, g(x, z) + 0.1, z], null, 1, '#ffd23f', i);
        else m.add(new T.SphereGeometry(0.05, 6, 4), [x, g(x, z) + 0.08, z], null, [1, 0.3, 1], '#ffd23f', i);
      }
    } else if (id === 'bond') {
      m.add(new T.TorusGeometry(0.6, 0.12, 8, 18, PI), [0, g(0, -0.7) - 0.05, -0.7], null, [1, 1, 1.6], '#c08a4f', i);
      tile(mt, -0.95, g(-0.95, -0.3), -0.3, 14, 0.36, '#d6ecff', i); tile(mt, 0.95, g(0.95, -0.3), -0.3, 15, 0.36, '#ffd6e7', i);
      m.add(jit(new T.ConeGeometry(0.6, 0.9, 7, 2), 0.06), [0.9, g(0.9, -1.0) + 0.3, -1.05], null, 1, '#c99a62', i);
    } else if (id === 'compare') {
      const x = 0, z = -0.75, y = g(x, z);
      m.add(new T.SphereGeometry(0.5, 14, 10), [x, y + 0.45, z], null, [1, 0.9, 0.9], '#6fcf5a', i);
      m.add(new T.ConeGeometry(0.3, 0.45, 12), [x, y + 0.4, z + 0.42], [PI / 2, 0, 0], [1, 1, 0.6], '#2b2140', i);
      for (const sd of [-1, 1]) { m.add(new T.SphereGeometry(0.13, 8, 6), [x + sd * 0.2, y + 0.78, z + 0.3], null, 1, '#ffffff', i); m.add(new T.SphereGeometry(0.06, 6, 4), [x + sd * 0.2, y + 0.79, z + 0.42], null, 1, OUT, i); }
      for (let k = 0; k < 4; k++) m.add(new T.ConeGeometry(0.07, 0.18, 6), [x, y + 0.9 - k * 0.12, z - 0.15 - k * 0.12], [-0.5 - k * 0.3, 0, 0], 1, '#ffd23f', i);
      tile(mt, -0.95, g(-0.95, 0.0), 0.0, 14, 0.32, '#fff3b0', i); tile(mt, 1.0, g(1.0, -0.1), -0.1, 15, 0.32, '#d8f7c6', i);
    } else if (id === 'tens') {
      bundle(m, i, -0.5, -0.8, 0.8, [0.05, 0.1], ['#ffd23f', '#f5c36b'], g(-0.5, -0.8));
      bundle(m, i, 0.35, -0.95, 0.95, [-0.05, -0.12], ['#ff7a5a', '#ffb36b'], g(0.35, -0.95));
      bundle(m, i, 1.0, -0.4, 0.7, [0.1, -0.3], ['#7fd3ff', '#5cc54a'], g(1.0, -0.4));
    } else if (id === 'hop') {
      for (const [x, z] of [[-1.9, -1.4], [-1.3, -2.15], [-0.4, -2.45], [0.6, -2.3]]) m.add(new T.CylinderGeometry(0.28, 0.28, 0.04, 12, 1, false, 0.4, PI * 1.8), [x, 0.05, z], null, 1, '#4fbf5a', i);
      const x = 0.2, z = -0.7, y = g(x, z);
      m.add(new T.SphereGeometry(0.32, 12, 9), [x, y + 0.22, z], null, [1, 0.75, 0.9], '#5cc54a', i);
      for (const sd of [-1, 1]) { m.add(new T.SphereGeometry(0.11, 8, 6), [x + sd * 0.15, y + 0.42, z + 0.12], null, 1, '#ffffff', i); m.add(new T.SphereGeometry(0.05, 6, 4), [x + sd * 0.15, y + 0.43, z + 0.22], null, 1, OUT, i); }
      m.add(new T.TorusGeometry(0.1, 0.02, 6, 10, PI), [x, y + 0.24, z + 0.27], [0, 0, PI], 1, OUT, i);
    } else if (id === 'pattern') {
      const cols = ['#ff4d5e', '#ffd23f', '#3d9bff'];
      for (let k = 0; k <= 10; k++) { const a = k / 10 * PI; m.add(new T.SphereGeometry(0.11, 10, 8), [Math.cos(a) * 0.8, g(Math.cos(a) * 0.8, -0.8) + Math.sin(a) * 0.85, -0.8], null, 1, cols[k % 3], i); }
      for (const sd of [-1, 1]) m.add(new T.CylinderGeometry(0.04, 0.05, 0.3, 6), [sd * 0.8, g(sd * 0.8, -0.8) + 0.1, -0.8], null, 1, '#8a5a2b', i);
    } else if (id === 'phonics') {
      tile(mt, -0.5, g(-0.5, -0.7), -0.7, 12, 0.48, '#ffd6e7', i); tile(mt, 0.15, g(0.15, -0.85), -0.85, 13, 0.48, '#d6ecff', i);
      tile(mt, -0.18, g(-0.18, -0.75) + 0.48, -0.75, 0, 0.4, '#fff3b0', i);
      m.add(new T.SphereGeometry(0.34, 12, 8), [0.95, g(0.95, -0.6) + 0.95, -0.6], null, [1.2, 0.85, 0.4], '#ffffff', i);
      m.add(new T.ConeGeometry(0.1, 0.25, 4), [0.75, g(0.95, -0.6) + 0.62, -0.6], [0, 0, 0.6], 1, '#ffffff', i);
      tree(m, i, 1.0, -1.15, 0.6, null, g(1.0, -1.15));
    } else if (id === 'beans') {
      const y = g(0, -0.55);
      m.add(new T.BoxGeometry(1.3, 0.22, 0.7), [0, y + 0.05, -0.55], null, 1, '#a0693a', i);
      m.add(new T.BoxGeometry(1.18, 0.06, 0.58), [0, y + 0.17, -0.55], null, 1, '#6b4220', i);
      m.add(new T.CylinderGeometry(0.16, 0.18, 0.28, 10), [1.05, g(1.05, -0.1) + 0.14, -0.1], null, 1, '#3fa9f5', i);
      m.add(new T.CylinderGeometry(0.03, 0.04, 0.32, 6), [1.25, g(1.05, -0.1) + 0.24, -0.1], [0, 0, -0.9], 1, '#3fa9f5', i);
      for (const x of [-0.95, 1.4]) bush(m, i, x, -1.1, 0.6, g(x, -1.1));
    } else if (id === 'sort') {
      const x = -0.3, z = -0.8, y = g(x, z);
      m.add(new T.TorusGeometry(0.34, 0.07, 8, 20), [x, y + 0.75, z], [0, 0, 0.3], 1, '#ffd23f', i);
      m.add(new T.CircleGeometry(0.33, 18), [x, y + 0.75, z + 0.01], [0, 0, 0], 1, '#bfeaff', i);
      m.add(new T.CylinderGeometry(0.06, 0.07, 0.55, 8), [x + 0.25, y + 0.3, z], [0, 0, 0.6], 1, '#8a5a2b', i);
      [['#ff7aa2', 0.55, -0.5], ['#7fd3ff', 1.05, -0.05], ['#7ed957', 0.55, 0.15]].forEach(([c, bx, bz]) => m.add(new T.CylinderGeometry(0.22, 0.17, 0.26, 12), [bx, g(bx, bz) + 0.12, bz], null, 1, c, i));
    } else if (id === 'story') {
      const cols = ['#ff6b6b', '#3fa9f5', '#ffd23f', '#7ed957', '#b48cff'];
      let y = g(-0.3, -0.75);
      for (let k = 0; k < 5; k++) { m.add(new T.BoxGeometry(0.62 - k * 0.04, 0.13, 0.46), [-0.3, y + 0.07, -0.75], [0, (rnd() - 0.5) * 0.4, 0], 1, cols[k], i); y += 0.13; }
      m.add(new T.BoxGeometry(0.55, 0.04, 0.4), [0.65, g(0.65, -0.5) + 0.3, -0.5], [0.5, 0, 0.1], 1, '#fffaf0', i);
      tree(m, i, 1.1, -1.0, 0.7, null, g(1.1, -1.0));
    } else if (id === 'simon') {
      const x = 0, z = -0.75, y = g(x, z);
      m.add(new T.TorusGeometry(0.5, 0.07, 8, 20, PI), [x, y + 0.75, z], null, 1, '#ff7aa2', i);
      for (const sd of [-1, 1]) m.add(new T.CylinderGeometry(0.2, 0.2, 0.18, 14), [x + sd * 0.5, y + 0.75, z], [0, 0, PI / 2], 1, '#b48cff', i);
      m.add(new T.CylinderGeometry(0.05, 0.06, 0.5, 6), [x, y + 0.25, z], null, 1, '#8a5a2b', i);
      m.add(new T.CylinderGeometry(0.28, 0.28, 0.3, 14), [0.95, g(0.95, -0.2) + 0.15, -0.2], null, 1, '#ff5d5d', i);
      m.add(new T.CylinderGeometry(0.27, 0.27, 0.04, 14), [0.95, g(0.95, -0.2) + 0.31, -0.2], null, 1, '#fffaf0', i);
    } else if (id === 'fest') {
      // tents + stage + lantern strings; the big star is a separate spinning mesh
      for (const [x, z, c1, s] of [[-1.15, -0.6, '#ff7aa2', 1], [1.2, -0.55, '#7fb8ff', 0.9], [0.0, -1.35, '#ffd23f', 1.15]]) {
        const y = g(x, z);
        m.add(new T.CylinderGeometry(0.5 * s, 0.55 * s, 0.5 * s, 12), [x, y + 0.25 * s, z], null, 1, '#fffaf0', i);
        m.add(new T.ConeGeometry(0.72 * s, 0.8 * s, 12), [x, y + 0.9 * s, z], null, 1, c1, i);
        m.add(new T.SphereGeometry(0.07 * s, 8, 6), [x, y + 1.32 * s, z], null, 1, '#ffffff', i);
      }
      const lc = ['#ff5a5a', '#ffd23f', '#7fd3ff', '#7ed957', '#b48cff'];
      for (let k = 0; k <= 8; k++) { const u = k / 8, x = -1.7 + u * 3.4, z = 0.3 - Math.sin(u * PI) * 0.2; m.add(new T.SphereGeometry(0.09, 8, 6), [x, g(x, z) + 1.0 - Math.sin(u * PI) * 0.25, z], null, [1, 1.2, 1], lc[k % 5], i); }
      for (const sd of [-1, 1]) m.add(new T.CylinderGeometry(0.04, 0.05, 1.1, 6), [sd * 1.75, g(sd * 1.75, 0.3) + 0.55, 0.3], null, 1, '#8a5a2b', i);
    }
    const grp = new T.Group(); grp.position.set(N.x, 0, N.z);
    mesh(m.build(), matV, grp);
    if (mt.n) mesh(mt.build(), matTex, grp);
    return grp;
  }
  function starGeo(R, r, d) {
    const sh = new T.Shape();
    for (let k = 0; k < 10; k++) { const a = PI / 2 + k * PI / 5, q = k % 2 ? r : R; if (k) sh.lineTo(Math.cos(a) * q, Math.sin(a) * q); else sh.moveTo(Math.cos(a) * q, Math.sin(a) * q); }
    sh.closePath();
    const g = new T.ExtrudeGeometry(sh, { depth: d, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.06, bevelSegments: 2 });
    g.translate(0, 0, -d / 2); g.deleteAttribute('uv');
    const m = new Merge(false); m.add(g, [0, 0, 0], null, 1, '#ffd23f', 22); return m.build();
  }
  function buildCh2() {
    ch2G = new T.Group(); ch2G.visible = false; scene.add(ch2G);
    buildPaths2();
    for (let j = 0; j < 16; j++) { const g = buildIsland2(j); ch2G.add(g); islands2.push(g); }
    festG = islands2[15];
    const m = new Merge(false);
    for (let k = 0; k < 15; k++) bridgeInto(m, BR2[k], k === 14 ? 22 : 6);
    // region scenery: lighthouse (sea), far mountains (numbers), tree clumps (forest)
    const lx = X2 - 16.4, lz = 1.6;
    m.add(jit(new T.SphereGeometry(0.9, 10, 7), 0.15), [lx, 0.1, lz], null, [1.2, 0.5, 1], '#c9b9a6', 6);
    m.add(new T.CylinderGeometry(0.3, 0.42, 2.1, 12), [lx, 1.25, lz], null, 1, '#ffffff', 6);
    for (const y of [0.75, 1.55]) m.add(new T.CylinderGeometry(0.39 - (y - 0.75) * 0.08, 0.41 - (y - 0.75) * 0.08, 0.3, 12), [lx, y, lz], null, 1, '#ff5a5a', 6);
    m.add(new T.CylinderGeometry(0.34, 0.34, 0.3, 10), [lx, 2.45, lz], null, 1, '#ffe680', 6);
    m.add(new T.ConeGeometry(0.42, 0.45, 10), [lx, 2.82, lz], null, 1, '#ff5a5a', 6);
    for (const [x, z, s, c] of [[-4.5, -10.5, 2.6, '#b9a6d9'], [-0.5, -11.5, 3.3, '#a594c2'], [3.2, -10.8, 2.4, '#c4b4e0']]) {
      m.add(jit(new T.ConeGeometry(s, s * 1.5, 9, 3), 0.15), [X2 + x, s * 0.6, z], null, 1, c, 6);
      m.add(jit(new T.ConeGeometry(s * 0.38, s * 0.5, 9, 2), 0.05), [X2 + x, s * 1.13, z], null, 1, '#ffffff', 6);
    }
    for (const [x, z] of [[11.2, 4.0], [12.6, 1.2], [10.6, -9.5], [7.5, -9.8]]) {
      m.add(jit(new T.CylinderGeometry(1.0, 1.2, 0.4, 12), 0.08), [X2 + x, 0.05, z], null, 1, '#ffe3a3', 6);
      tree(m, 6, X2 + x, z, 0.9, ['#3f9e4a', '#4fbf5a', '#2f8f45'], 0.25);
    }
    mesh(m.build(), matV, ch2G, matOutThin);
    // flags (15), festival star, beans sprout + "hôm nay" ring
    const fg = flagGeo(); disposables.push(fg);
    flags2IM = new T.InstancedMesh(fg, matV, 15); flags2IM.frustumCulled = false; ch2G.add(flags2IM);
    flags2Out = new T.InstancedMesh(fg, matOutThin, 15); flags2Out.frustumCulled = false; ch2G.add(flags2Out);
    festStar = mesh(starGeo(0.75, 0.33, 0.2), matV, festG, matOutThin); festStar.position.set(0, 3.1, -0.4);
    const sm = new Merge(false);
    sm.add(new T.CylinderGeometry(0.03, 0.045, 1, 6), [0, 0.5, 0], null, 1, '#3fae55', 6);
    sm.add(new T.SphereGeometry(0.16, 8, 6), [0.14, 0.62, 0], [0, 0, -0.5], [1, 0.35, 0.6], '#5cc54a', 6);
    sm.add(new T.SphereGeometry(0.16, 8, 6), [-0.14, 0.82, 0], [0, 0, 0.5], [1, 0.35, 0.6], '#5cc54a', 6);
    sm.add(new T.SphereGeometry(0.13, 8, 6), [0.12, 1.0, 0], [0, 0, -0.5], [1, 0.35, 0.6], '#7ed957', 6);
    sm.add(new T.SphereGeometry(0.09, 8, 6), [0, 1.05, 0.02], null, 1, '#ffd23f', 6);
    const bj = N2.findIndex(n => n.id === 'beans');
    sprout = mesh(sm.build(), matV, islands2[bj], matOutThin); sprout.position.set(0, ground2(bj, 0, -0.55) + 0.2, -0.55);
    const tg = new T.TorusGeometry(1, 0.08, 6, 48); tg.rotateX(PI / 2); disposables.push(tg);
    const tmat = new T.MeshBasicMaterial({ color: 0x7dff6a, transparent: true, opacity: 0.8, fog: false }); disposables.push(tmat);
    todayRing = new T.Mesh(tg, tmat); todayRing.position.set(N2[bj].x, 0.1, N2[bj].z); ch2G.add(todayRing);
    // sparkles: 10 per island, 40 on the festival
    const cnt = 15 * 10 + 40, sp = new Float32Array(cnt * 3), ph = new Float32Array(cnt), il = new Float32Array(cnt);
    let n = 0;
    for (let j = 0; j < 16; j++) {
      const c = j < 15 ? 10 : 40, R = N2[j].r * 0.85;
      for (let k = 0; k < c; k++) { const a = rnd() * PI * 2, d2 = Math.sqrt(rnd()) * R; sp[n * 3] = N2[j].x + Math.cos(a) * d2; sp[n * 3 + 1] = 0.6 + rnd() * (j < 15 ? 0.6 : 2.0); sp[n * 3 + 2] = N2[j].z + Math.sin(a) * d2 * 0.8; ph[n] = rnd(); il[n] = j; n++; }
    }
    const sg = new T.BufferGeometry(); sg.setAttribute('position', new T.BufferAttribute(sp, 3)); sg.setAttribute('ph', new T.BufferAttribute(ph, 1)); sg.setAttribute('isl', new T.BufferAttribute(il, 1));
    spark2Mat = sparkMaterial(16); disposables.push(sg, spark2Mat);
    sparks2 = new T.Points(sg, spark2Mat); sparks2.frustumCulled = false; ch2G.add(sparks2);
    // region banners (DOM)
    for (let r2 = 0; r2 < 3; r2++) { const e = document.createElement('div'); e.className = 'w3reg'; e.innerHTML = `<b>${REG2[r2].ic}</b>${REG2[r2].name}`; e.style.display = 'none'; host.after(e); regEls.push(e); }
  }
  function regAnchor(r2, out) {
    let x = 0, zmin = 1e9, n = 0;
    for (const N of N2) if (N.reg === r2) { x += N.x; n++; zmin = Math.min(zmin, N.z); }
    return out.set(x / n, 2.2, zmin - 2.2);
  }
  // ======================= CHƯƠNG 3: BẦU TRỜI SAO =======================
  // các hành tinh nhỏ nổi giữa trời đêm + bệ phóng tàu vũ trụ (đảo cuối), nằm ở +X3.
  // Thêm bài: thêm một dòng vào P3 (tối đa 8 hành tinh) và một dòng vào CH3 trong shell.
  const X3 = X2 * 2;                              // = chB * X2 khi chB = 2, nên mây/chim không phải tính riêng
  const P3 = [
    ['clock', -10.6, 4.4, '#ffb35c', '#d9793a'], ['sounds', -5.4, 5.6, '#7fe0d0', '#3aa79c'], ['earth', 0, 5.3, '#8fd46a', '#3f8fd9'],
    ['day', 5.2, 4.2, '#ff9ec4', '#c95f9b'], ['senses', 8.4, -0.2, '#c3a6ff', '#7f62cf'], ['goats', 5.6, -5, '#9be37a', '#4f9a6a'],
    ['pigs', 2.4, 0, '#ffc0cf', '#d96f8a'], ['moves', -3, -0.2, '#8fb4ff', '#5566c9'],
  ];
  const N3 = P3.map(([id, x, z, c1, c2]) => ({ id, x: X3 + x, z, c1, c2, r: 2.2, top: 2.3 }));
  const NP = N3.length;                           // chỉ số của bệ phóng
  N3.push({ id: 'launch', x: X3 - 7, z: -4.4, c1: '#d5dcf0', c2: '#8a93b8', r: 2.7, top: 4.2 });
  const ISL3 = j => 24 + j;
  const ground3 = (j, lx, lz) => { const r = N3[j].r, d = Math.hypot(lx, lz) / r; return BASE + DOME * Math.sqrt(Math.max(0, 1 - d * d)); };
  const st3 = { done: new Array(NP).fill(0), shown: new Array(NP).fill(0), pop: new Array(NP).fill(0), next: 0, open: false, flown: false };
  const BR3 = [], SEG3 = [], spotRect3 = N3.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let ch3G = null, islands3 = [], orbIM, orbOut, sparks3, spark3Mat, rocket, flame, bgDay, bgNight, fogDay, fogNight, trip = null;
  Object.assign(W.lines, {
    ch3Intro: () => `Chương ba! Tàu vũ trụ của Đốm hết năng lượng rồi. ${nm().heroName || 'Bum'} và ${nm().sibName || 'Bean'} giúp Đốm nhé!`,
    ch2Back: () => `Về chương hai nào!`,
    orb: () => `Con nhận được một viên năng lượng!`,
    padLocked: () => `Tàu chưa đủ năng lượng. Con đi hết các hành tinh nhé!`,
    padOpen: () => `Tàu đủ năng lượng rồi! Con chạm vào tàu vũ trụ nhé!`,
    lift: () => `Tàu vũ trụ bay lên nào!`,
    ch3Done: () => `Hoan hô! Con đã giúp tàu vũ trụ bay lên bầu trời sao!`,
  });

  function stand3(j, out) { const n = N3[j], k = j === NP ? 0.62 : STAND2[1]; return out.set(n.x + STAND2[0] * n.r, ground3(j, STAND2[0] * n.r, k * n.r), n.z + k * n.r); }
  function buildPaths3() {
    for (let k = 0; k < NP; k++) {
      const A = N3[k], B = N3[k + 1], dx = B.x - A.x, dz = B.z - A.z, L = Math.hypot(dx, dz), ux = dx / L, uz = dz / L;
      const ax = A.x + ux * A.r * 0.9, az = A.z + uz * A.r * 0.9, bx = B.x - ux * B.r * 0.9, bz = B.z - uz * B.r * 0.9;
      const ay = ground3(k, ax - A.x, az - A.z), by = ground3(k + 1, bx - B.x, bz - B.z);
      const P = { ax, ay, az, by, dx: bx - ax, dz: bz - az, len: Math.hypot(bx - ax, bz - az), arc: 0.35 };
      BR3.push(P);
      const pts = [stand3(k, new T.Vector3())];
      if (k + 1 === NP) pts.push(new T.Vector3(ax, ay, az));
      for (let j = 0; j <= 8; j++) { const q = brPoint(P, j / 8, new T.Vector3()); q.y += 0.07; pts.push(q); }
      pts.push(stand3(k + 1, new T.Vector3()));
      const cu = new T.CatmullRomCurve3(pts, false, 'centripetal'); cu.getLength(); SEG3.push(cu);
    }
  }
  function pathAt3(s, out) {
    s = Math.max(0, Math.min(NP, s));
    const k = Math.min(NP - 1, Math.floor(s)), f = s - k;
    if (f < 1e-4 && s < NP) return stand3(k, out);
    return SEG3[k].getPointAt(Math.min(1, f), out);
  }
  function buildIsland3(j) {
    let m = new Merge(false); const N = N3[j], mt = new Merge(true), i = ISL3(j), r = N.r, g = (x, z) => ground3(j, x, z);
    seed = 700 + j * 37;
    // nửa trên thoai thoải để đứng, nửa dưới tròn như quả bóng
    m.add(new T.SphereGeometry(1, 30, 9, 0, PI * 2, 0, PI / 2), [0, BASE, 0], null, [r, DOME, r], N.c1, i);
    m.add(new T.SphereGeometry(1, 30, 12, 0, PI * 2, PI / 2, PI / 2), [0, BASE, 0], null, [r, r * 0.92, r], N.c2, i);
    m.add(new T.TorusGeometry(r * 0.995, 0.09, 6, 40), [0, BASE, 0], [PI / 2, 0, 0], 1, '#fff6d8', i);
    const id = N.id, base = m;
    if (id !== 'launch') for (const [a, d, s] of [[2.6, 0.78, 0.26], [0.5, 0.8, 0.2], [4.0, 0.83, 0.17]]) {   // miệng hố
      const x = Math.cos(a) * d * r, z = Math.sin(a) * d * r;
      m.add(new T.TorusGeometry(s, 0.06, 6, 16), [x, g(x, z) + 0.01, z], [PI / 2, 0, 0], 1, N.c2, i);
    }
    if (id !== 'launch') m = new Merge(false);
    if (id === 'clock') {
      const z = -0.85, y = g(0, z), R = new T.Matrix4().makeRotationX(-0.45).setPosition(0, y + 0.72, z);   // đồng hồ báo thức lớn: 3 giờ
      const put = (geo, p, rot, sc, c) => m.add(geo, null, null, 1, c, i, { matrix: R.clone().multiply(mtx(p, rot || [0, 0, 0], sc || 1)) });
      put(new T.CylinderGeometry(0.68, 0.68, 0.3, 32), [0, 0, 0], [PI / 2, 0, 0], 1, '#ff5a5a');
      put(new T.CylinderGeometry(0.56, 0.56, 0.05, 32), [0, 0, 0.15], [PI / 2, 0, 0], 1, '#ffffff');
      for (let k = 0; k < 12; k++) { const q = k / 12 * PI * 2; put(new T.SphereGeometry(k % 3 ? 0.03 : 0.05, 6, 5), [Math.sin(q) * 0.46, Math.cos(q) * 0.46, 0.18], null, 1, OUT); }
      put(new T.BoxGeometry(0.07, 0.4, 0.04), [0, 0.2, 0.2], null, 1, OUT); put(new T.BoxGeometry(0.28, 0.08, 0.04), [0.14, 0, 0.2], null, 1, '#3f7cff');
      for (const q of [-1, 1]) { put(new T.SphereGeometry(0.22, 14, 10), [q * 0.42, 0.68, 0], null, [1, 0.8, 1], '#ffd23f'); put(new T.CylinderGeometry(0.06, 0.05, 0.3, 8), [q * 0.4, -0.72, 0], [0, 0, q * 0.4], 1, '#ffd23f'); }
    } else if (id === 'sounds') {
      tile(mt, -0.6, g(-0.6, -0.8), -0.8, 12, 0.52, '#ffd6e7', i); tile(mt, 0.02, g(0.02, -0.95), -0.95, 13, 0.52, '#d6ecff', i); tile(mt, -0.28, g(-0.28, -0.88) + 0.52, -0.88, 6, 0.44, '#fff3b0', i);
      const x = 0.95, z = -0.7, y = g(x, z);                                                           // loa kèn
      m.add(new T.CylinderGeometry(0.05, 0.06, 0.6, 8), [x, y + 0.3, z], null, 1, '#8a5a2b', i);
      m.add(new T.CylinderGeometry(0.38, 0.09, 0.62, 20), [x, y + 0.82, z], [0, -0.5, -PI / 2 - 0.0], 1, '#ffd23f', i);
      m.add(new T.CylinderGeometry(0.3, 0.3, 0.05, 20), [x + 0.28, y + 0.82, z + 0.15], [0, -0.5, -PI / 2], 1, '#ff9f43', i);
    } else if (id === 'earth') {
      const y = g(-0.25, -0.85);
      m.add(new T.CylinderGeometry(0.22, 0.32, 0.22, 14), [-0.25, y + 0.1, -0.85], null, 1, '#a0693a', i);
      m.add(new T.SphereGeometry(0.52, 22, 16), [-0.25, y + 0.75, -0.85], null, 1, '#3f9fe8', i);
      for (const [a, b, s] of [[0.3, 0.35, 0.27], [-0.65, 0.0, 0.22], [0.75, -0.35, 0.18], [0.0, 1.0, 0.18]])
        m.add(jit(new T.SphereGeometry(s, 9, 7), 0.05), [-0.25 + Math.sin(a) * Math.cos(b) * 0.43, y + 0.75 + Math.sin(b) * 0.43, -0.85 + Math.cos(a) * Math.cos(b) * 0.43], null, 1, '#5cc54a', i);
      const x = 1.0, z = -0.6, h = g(x, z);                                                             // kính thiên văn
      for (const a of [0, 2.1, 4.2]) m.add(new T.CylinderGeometry(0.03, 0.03, 0.62, 5), [x + Math.cos(a) * 0.12, h + 0.28, z + Math.sin(a) * 0.12], [Math.sin(a) * 0.35, 0, -Math.cos(a) * 0.35 * -1], 1, '#8a5a2b', i);
      m.add(new T.CylinderGeometry(0.13, 0.17, 0.72, 12), [x, h + 0.75, z], [0.5, 0, -0.75], 1, '#ff7a5a', i);
    } else if (id === 'day') {
      const z = -0.9, y = g(0, z);
      m.add(new T.TorusGeometry(0.85, 0.07, 8, 26, PI), [0, y, z], null, 1, '#ffffff', i);              // vòm ngày và đêm
      m.add(new T.SphereGeometry(0.3, 16, 12), [-0.6, y + 0.66, z], null, 1, '#ffd23f', i);
      for (let k = 0; k < 8; k++) { const a = k / 8 * PI * 2; m.add(new T.ConeGeometry(0.07, 0.17, 6), [-0.6 + Math.cos(a) * 0.4, y + 0.66 + Math.sin(a) * 0.4, z], [0, 0, a - PI / 2], 1, '#ff9f43', i); }
      m.add(new T.TorusGeometry(0.22, 0.09, 8, 16, PI * 1.25), [0.6, y + 0.66, z], [0, 0, PI * 0.6], 1, '#fff3a8', i);
      m.add(new T.BoxGeometry(0.6, 0.46, 0.08), [0, y + 0.3, z + 0.35], [-0.2, 0, 0], 1, '#fffaf0', i);  // tờ lịch
      m.add(new T.BoxGeometry(0.6, 0.13, 0.1), [0, y + 0.49, z + 0.32], [-0.2, 0, 0], 1, '#ff5a5a', i);
    } else if (id === 'senses') {
      const x = -0.15, z = -0.85, y = g(x, z);
      m.add(new T.TorusGeometry(0.44, 0.08, 8, 26), [x, y + 0.95, z], null, 1, '#ffd23f', i);            // kính lúp có con mắt
      m.add(new T.CylinderGeometry(0.41, 0.41, 0.04, 24), [x, y + 0.95, z], [PI / 2, 0, 0], 1, '#ffffff', i);
      m.add(new T.CylinderGeometry(0.21, 0.21, 0.05, 20), [x, y + 0.95, z + 0.03], [PI / 2, 0, 0], 1, '#3f7cff', i);
      m.add(new T.CylinderGeometry(0.1, 0.1, 0.06, 16), [x, y + 0.95, z + 0.05], [PI / 2, 0, 0], 1, OUT, i);
      m.add(new T.CylinderGeometry(0.07, 0.08, 0.6, 8), [x, y + 0.27, z], null, 1, '#a0693a', i);
      const f = 1.0, fz = -0.6, h = g(f, fz);                                                            // bông hoa để ngửi
      m.add(new T.CylinderGeometry(0.035, 0.04, 0.6, 6), [f, h + 0.3, fz], null, 1, '#3fae55', i);
      for (let k = 0; k < 6; k++) { const a = k / 6 * PI * 2; m.add(new T.SphereGeometry(0.13, 8, 6), [f + Math.cos(a) * 0.17, h + 0.68 + Math.sin(a) * 0.17, fz], null, [1, 1, 0.5], '#ff7aa2', i); }
      m.add(new T.SphereGeometry(0.11, 8, 6), [f, h + 0.68, fz + 0.05], null, 1, '#ffd23f', i);
    } else if (id === 'goats') {
      const z = -0.85, y = g(0, z);                                                                     // cầu gỗ cong, dê trắng đứng trên
      for (let k = -3; k <= 3; k++) m.add(new T.BoxGeometry(0.27, 0.09, 0.62), [k * 0.29, y + 0.42 - k * k * 0.035, z], [0, 0, -k * 0.08], 1, k % 2 ? '#c98a4b' : '#a0693a', i);
      for (const q of [-1, 1]) m.add(new T.CylinderGeometry(0.07, 0.08, 0.5, 8), [q * 0.86, y + 0.02, z + 0.2], null, 1, '#8a5a2b', i);
      m.add(new T.SphereGeometry(0.27, 14, 10), [-0.05, y + 0.86, z], null, [1.25, 0.85, 0.85], '#fff6e4', i);
      for (const [a, b] of [[-0.22, 0.12], [-0.22, -0.12], [0.14, 0.12], [0.14, -0.12]]) m.add(new T.CylinderGeometry(0.05, 0.05, 0.3, 6), [a, y + 0.6, z + b], null, 1, '#fff6e4', i);
      m.add(new T.SphereGeometry(0.19, 12, 9), [0.33, y + 1.1, z + 0.04], null, [1.15, 0.95, 0.9], '#fff6e4', i);
      for (const q of [-1, 1]) { m.add(new T.ConeGeometry(0.05, 0.26, 7), [0.26, y + 1.34, z + 0.04 + q * 0.08], [0, 0, 0.4], 1, '#a0693a', i); m.add(new T.SphereGeometry(0.032, 6, 5), [0.42, y + 1.15, z + 0.04 + q * 0.13], null, 1, OUT, i); }
    } else if (id === 'pigs') {
      const x = -0.3, z = -0.9, y = g(x, z);                                                            // nhà gạch mái nâu, heo đứng cạnh
      m.add(new T.BoxGeometry(0.95, 0.72, 0.7), [x, y + 0.34, z], null, 1, '#e2683c', i);
      for (let r = 0; r < 3; r++) for (let k = 0; k < 3; k++) m.add(new T.BoxGeometry(0.2, 0.08, 0.03), [x - 0.32 + k * 0.3 + (r % 2) * 0.06, y + 0.16 + r * 0.2, z + 0.355], null, 1, '#ffd0b8', i);
      m.add(new T.BoxGeometry(0.24, 0.42, 0.05), [x, y + 0.2, z + 0.37], null, 1, '#6b4423', i);
      m.add(new T.ConeGeometry(0.78, 0.5, 4), [x, y + 0.94, z], [0, PI / 4, 0], 1, '#c0452e', i);
      m.add(new T.BoxGeometry(0.16, 0.4, 0.16), [x + 0.3, y + 1.08, z], null, 1, '#c3cede', i);
      const px = 0.85, pz = -0.55, h = g(px, pz);
      m.add(new T.SphereGeometry(0.24, 12, 9), [px, h + 0.22, pz], null, [1, 1, 0.9], '#5cc8ff', i);
      m.add(new T.SphereGeometry(0.25, 14, 10), [px, h + 0.58, pz], null, 1, '#ffb3c6', i);
      m.add(new T.CylinderGeometry(0.1, 0.1, 0.1, 12), [px, h + 0.55, pz + 0.25], [PI / 2, 0, 0], 1, '#ff8fab', i);
      for (const q of [-1, 1]) { m.add(new T.ConeGeometry(0.08, 0.16, 6), [px + q * 0.16, h + 0.82, pz], [0, 0, -q * 0.4], 1, '#ff8fab', i); m.add(new T.SphereGeometry(0.032, 6, 5), [px + q * 0.09, h + 0.66, pz + 0.22], null, 1, OUT, i); }
    } else if (id === 'moves') {
      const x = 0, z = -0.85, y = g(x, z);                                                              // quái con tím giơ hai tay nhảy trên bục
      m.add(new T.CylinderGeometry(0.62, 0.7, 0.16, 24), [x, y + 0.05, z], null, 1, '#ff9ec4', i);
      m.add(new T.SphereGeometry(0.42, 18, 14), [x, y + 0.82, z], null, [0.9, 1.15, 0.85], '#b58cff', i);
      for (const q of [-1, 1]) {
        m.add(new T.CylinderGeometry(0.08, 0.09, 0.3, 8), [x + q * 0.17, y + 0.28, z], null, 1, '#b58cff', i);
        m.add(new T.CylinderGeometry(0.065, 0.075, 0.52, 8), [x + q * 0.5, y + 1.08, z], [0, 0, -q * 0.75], 1, '#b58cff', i);
        m.add(new T.SphereGeometry(0.1, 10, 8), [x + q * 0.7, y + 1.29, z], null, 1, '#ffd23f', i);
        m.add(new T.SphereGeometry(0.1, 10, 8), [x + q * 0.14, y + 0.98, z + 0.31], null, 1, '#ffffff', i); m.add(new T.SphereGeometry(0.045, 8, 6), [x + q * 0.14, y + 0.98, z + 0.4], null, 1, OUT, i);
        m.add(new T.BoxGeometry(0.3, 0.52, 0.28), [x + q * 1.12, g(q * 1.12, -0.5) + 0.24, -0.5], null, 1, '#3b3672', i); m.add(new T.CylinderGeometry(0.1, 0.1, 0.04, 14), [x + q * 1.12, g(q * 1.12, -0.5) + 0.2, -0.35], [PI / 2, 0, 0], 1, '#7fe0d0', i);
      }
      m.add(new T.SphereGeometry(0.07, 8, 6), [x, y + 0.84, z + 0.37], null, 1, '#ff5a5a', i);
      m.add(new T.ConeGeometry(0.1, 0.26, 8), [x, y + 1.4, z], null, 1, '#ffd23f', i);
    } else if (id === 'launch') {
      const y = g(0, -0.3);
      m.add(new T.CylinderGeometry(1.35, 1.5, 0.22, 28), [0, y + 0.02, -0.3], null, 1, '#6d7599', i);
      m.add(new T.TorusGeometry(1.18, 0.07, 6, 36), [0, y + 0.15, -0.3], [PI / 2, 0, 0], 1, '#ffd23f', i);
      for (const s of [-1, 1]) m.add(new T.BoxGeometry(0.12, 2.3, 0.12), [1.15 + s * 0.14, y + 1.2, -0.95], null, 1, '#ff7a5a', i);
      for (let k = 0; k < 4; k++) m.add(new T.BoxGeometry(0.4, 0.08, 0.12), [1.15, y + 0.5 + k * 0.52, -0.95], null, 1, '#ffb39f', i);
      for (let k = 0; k < NP; k++) { const [x, z] = padSlot(k); m.add(new T.CylinderGeometry(0.2, 0.24, 0.2, 12), [x, g(x, z) + 0.06, z], null, 1, '#4d5478', i); }
    }
    const grp = new T.Group(); grp.position.set(N.x, 0, N.z);
    mesh(base.build(), matV, grp);
    if (m !== base) {
      const K = 1.4, pr = new T.Group(); pr.scale.setScalar(K); pr.position.set(-0.05, g(0, -0.85) * (1 - K), 0.85 * (K - 1) - 0.12); grp.add(pr);
      mesh(m.build(), matV, pr); if (mt.n) mesh(mt.build(), matTex, pr);
    }
    return grp;
  }
  // chỗ cắm viên năng lượng: vòng cung phía trước bệ
  const padSlot = k => { const a = PI * (0.92 - 0.84 * (NP > 1 ? k / (NP - 1) : 0.5)); return [Math.cos(a) * 2.05, Math.sin(a) * 1.75 - 0.05]; };
  function rocketParts() {
    const m = new Merge(false), f = new Merge(false);
    m.add(new T.CylinderGeometry(0.46, 0.52, 1.5, 20), [0, 1.35, 0], null, 1, '#ffffff', 6);
    m.add(new T.SphereGeometry(0.46, 20, 12, 0, PI * 2, 0, PI / 2), [0, 2.1, 0], null, [1, 1.75, 1], '#ff5a5a', 6);
    m.add(new T.CylinderGeometry(0.53, 0.53, 0.16, 20), [0, 0.72, 0], null, 1, '#ff5a5a', 6);
    m.add(new T.CylinderGeometry(0.3, 0.42, 0.24, 16), [0, 0.52, 0], null, 1, '#4d5478', 6);
    m.add(new T.TorusGeometry(0.23, 0.06, 8, 20), [0, 1.62, 0.46], null, 1, '#ffd23f', 6);
    m.add(new T.SphereGeometry(0.21, 14, 10), [0, 1.62, 0.42], null, [1, 1, 0.4], '#7fd3ff', 6);
    for (let k = 0; k < 3; k++) { const a = k / 3 * PI * 2 + PI / 6; m.add(new T.BoxGeometry(0.12, 0.75, 0.5), [Math.cos(a) * 0.62, 0.62, Math.sin(a) * 0.62], [0, -a + PI / 2, 0], 1, '#3fa9f5', 6); }
    f.add(new T.ConeGeometry(0.34, 1.2, 14), [0, -0.2, 0], [PI, 0, 0], 1, '#ff9f43', 6);
    f.add(new T.ConeGeometry(0.2, 0.8, 12), [0, 0.0, 0.05], [PI, 0, 0], 1, '#fff3a8', 6);
    return [m.build(), f.build()];
  }
  const PAD_Y = () => ground3(NP, 0, -0.3) + 0.12;
  function buildCh3() {
    bgDay = scene.background; fogDay = scene.fog.color.clone(); fogNight = new T.Color(0x1b1746);
    const c = cv(16, 512), x = c.getContext('2d'), gr = x.createLinearGradient(0, 0, 0, 512);
    gr.addColorStop(0, '#0f0d33'); gr.addColorStop(0.5, '#2a2064'); gr.addColorStop(1, '#4a3390'); x.fillStyle = gr; x.fillRect(0, 0, 16, 512); bgNight = texOf(c);
    ch3G = new T.Group(); ch3G.visible = false; scene.add(ch3G);
    buildPaths3();
    for (let j = 0; j <= NP; j++) { const g = buildIsland3(j); ch3G.add(g); islands3.push(g); }
    // cầu bằng các phiến sao + vành đai hành tinh ở xa
    const m = new Merge(false);
    for (const P of BR3) { const n = Math.max(2, Math.round(P.len / 0.62)); for (let j = 0; j <= n; j++) { brPoint(P, j / n, tv); m.add(new T.CylinderGeometry(0.36, 0.3, 0.12, 6), [tv.x, tv.y, tv.z], [0, j, 0], 1, j % 2 ? '#ffe680' : '#ffb8dc', 6); } }
    for (const [px, py, pz, r, c1, c2] of [[12.5, 1.0, -8.5, 1.5, '#ffc88a', '#fff0c9'], [-15.5, 0.0, -6.5, 1.0, '#8fc7ff', '#dff1ff'], [11.8, -1.5, 5.6, 0.7, '#ff9ec4', null]]) {
      m.add(new T.SphereGeometry(r, 20, 14), [X3 + px, py, pz], null, 1, c1, 6);
      if (c2) m.add(new T.TorusGeometry(r * 1.55, 0.13, 6, 40), [X3 + px, py, pz], [PI / 2 - 0.35, 0.3, 0], [1, 1, 0.5], c2, 6);
    }
    mesh(m.build(), matV, ch3G, matOutThin);
    // viên năng lượng: NP viên nổi trên hành tinh + NP viên cắm ở bệ phóng
    const om = new Merge(false); om.add(new T.OctahedronGeometry(0.3), [0, 0, 0], null, [0.85, 1.25, 0.85], '#5ef0ff', 6); om.add(new T.OctahedronGeometry(0.15), [-0.07, 0.1, 0.17], null, 1, '#ffffff', 6);
    const og = om.build(); disposables.push(og);
    orbIM = new T.InstancedMesh(og, matV, NP * 2 + 1); orbOut = new T.InstancedMesh(og, matOutThin, NP * 2 + 1);
    for (const o of [orbIM, orbOut]) { o.frustumCulled = false; ch3G.add(o); }
    const [rg, fg] = rocketParts(); disposables.push(rg, fg);
    rocket = new T.Group(); ch3G.add(rocket); mesh(rg, matV, rocket);
    flame = mesh(fg, matV, rocket, matOutThin); flame.visible = false;
    const cnt = NP * 12 + 40, sp = new Float32Array(cnt * 3), ph = new Float32Array(cnt), il = new Float32Array(cnt);
    let n = 0;
    for (let j = 0; j <= NP; j++) for (let k = 0; k < (j < NP ? 12 : 40); k++) { const a = rnd() * PI * 2, d = Math.sqrt(rnd()) * N3[j].r * 0.9; sp.set([N3[j].x + Math.cos(a) * d, 0.6 + rnd() * (j < NP ? 0.6 : 2.2), N3[j].z + Math.sin(a) * d * 0.8], n * 3); ph[n] = rnd(); il[n] = j; n++; }
    const sg = new T.BufferGeometry(); sg.setAttribute('position', new T.BufferAttribute(sp, 3)); sg.setAttribute('ph', new T.BufferAttribute(ph, 1)); sg.setAttribute('isl', new T.BufferAttribute(il, 1));
    spark3Mat = sparkMaterial(NP + 1); disposables.push(sg, spark3Mat);
    sparks3 = new T.Points(sg, spark3Mat); sparks3.frustumCulled = false; ch3G.add(sparks3);
  }
  function setOrb(i, x, y, z, s, t) {
    kv.p.set(x, y, z); kv.e.set(0, t * 1.5 + i, 0); kv.q.setFromEuler(kv.e); kv.s.setScalar(s); kv.m.compose(kv.p, kv.q, kv.s);
    orbIM.setMatrixAt(i, kv.m); orbOut.setMatrixAt(i, kv.m);
  }
  let orbFly = null;
  function updateCh3(t, dt) {
    const nx = st3.next, on = spark3Mat.uniforms.uOn.value;
    if (nx >= 0) lit[ISL3(nx)] = 0.08 + 0.08 * Math.sin(t * (hintI === nx ? 9 : 4));
    for (let j = 0; j <= NP; j++) {
      const g = islands3[j], N = N3[j];
      let y = 0, s = 1;
      if (chap === 3 && hintI === j) y = Math.max(0, Math.sin(t * 7)) * 0.25;
      if (chap === 3 && hopI === j) { const h = t - hopT; if (h < 0.6) s = 1 - Math.sin(h / 0.6 * PI) * 0.05; else hopI = -1; }
      g.position.x = N.x + (chap === 3 && shakeI === j && t - shakeT < 0.5 ? Math.sin((t - shakeT) * 40) * 0.08 * (1 - (t - shakeT) / 0.5) : 0);
      g.position.y = y; g.scale.set(1 / Math.sqrt(s), s, 1 / Math.sqrt(s));
      const want = j < NP ? (st3.done[j] || nx === j ? 1 : 0.62) : (st3.open || st3.flown ? 1 : 0.62);
      sat[ISL3(j)] += (want - sat[ISL3(j)]) * damp(4, dt);
      if (j < NP) {
        const has = st3.done[j] && st3.shown[j], pop = st3.pop[j] ? Math.max(0, 1 - (t - st3.pop[j]) / 0.6) : 0;
        setOrb(j, N.x, N.top + 0.75 + Math.sin(t * 2 + j) * 0.12 + y, N.z - 0.8, has ? 1 : 0, t);
        const [px, pz] = padSlot(j), P = N3[NP];
        setOrb(NP + j, islands3[NP].position.x + px, ground3(NP, px, pz) + 0.5, P.z + pz, has ? 0.72 * (1 + Math.sin(pop * PI) * 0.8) : 0, t);
        on[j] = has ? 1 : 0;
      }
    }
    if (orbFly) {
      const F = orbFly, u = Math.min(1, (t - F.t0) / 1.2), e = ease(u);
      kv.a.copy(F.a).lerp(F.b, e); setOrb(NP * 2, kv.a.x, kv.a.y + Math.sin(u * PI) * 2.6, kv.a.z, 1.5 - u * 0.7, t * 4);
      if (u >= 1) { orbFly = null; F.done(); }
    } else setOrb(NP * 2, 0, 0, 0, 0, t);
    orbIM.instanceMatrix.needsUpdate = orbOut.instanceMatrix.needsUpdate = true;
    on[NP] = st3.flown ? 1.6 : 0; spark3Mat.uniforms.uT.value = t;
    // tàu: đứng trên bệ, hoặc bay một vòng quanh bầu trời rồi đáp xuống
    const P = N3[NP], hx = islands3[NP].position.x, hy = PAD_Y() + islands3[NP].position.y, hz = P.z - 0.3;
    if (trip) {
      const e = t - trip.t0, D = 8.6, u = Math.min(1, e / D);
      if (e < 0.9) { rocket.position.set(hx + Math.sin(t * 60) * 0.04, hy, hz); rocket.rotation.set(0, 0, 0); }
      else { trip.pos(Math.max(0, (e - 0.9) / (D - 0.9)), kv.a); trip.pos(Math.min(1, (e - 0.9) / (D - 0.9) + 0.012), kv.b); rocket.position.copy(kv.a);
        const v = kv.b.sub(kv.a), k = Math.min(1, Math.sin(Math.min(1, (e - 0.9) / (D - 0.9)) * PI) * 2.2);
        if (v.lengthSq() > 1e-7) { kv.c.set(v.x, Math.max(0.25, v.y) + (1 - k) * 0.8, v.z).normalize(); if (k < 0.12) kv.c.set(0, 1, 0); kv.p.set(0, 1, 0); kv.q.setFromUnitVectors(kv.p, kv.c); rocket.quaternion.slerp(kv.q, damp(7, dt)); } }
      flame.visible = u < 1; flame.scale.set(1, 0.8 + Math.random() * 0.5, 1);
      if (u >= 1) { const f = trip; trip = null; f.done(); }
    } else { flame.visible = false; rocket.quaternion.identity(); rocket.position.set(hx, hy + (st3.open || st3.flown ? Math.max(0, Math.sin(t * 5)) * 0.1 : 0), hz); }
    if (chap === 3) {
      const n3 = st3.next; arrow.visible = ring.visible = n3 >= 0 && !trip;
      if (n3 >= 0) {
        const N = N3[n3], big = hintI === n3, fr = big ? 8 : 4, sq = 1 + Math.sin(t * fr) * 0.06;
        arrow.position.set(N.x + (n3 === NP ? 1.9 : 0), (n3 === NP ? 1.6 : N.top + 0.6) + islands3[n3].position.y + Math.abs(Math.sin(t * fr * 0.5)) * (big ? 0.55 : 0.28), N.z - 0.3);
        arrow.rotation.set(-0.55, Math.sin(t * 2) * 0.35, 0); arrow.scale.set(sq, 1 / sq, sq);
        const R = N.r * 1.16 * (1 + 0.04 * Math.sin(t * 4)); ring.position.set(N.x, BASE, N.z); ring.scale.set(R, 1, R); ring.material.opacity = 0.75 + 0.25 * Math.sin(t * 4);
      }
    }
  }
  // trời tối dần khi bay sang Chương 3
  function updateNight() {
    const k = Math.min(1, Math.max(0, cam.chB - 1)); waterMat.uniforms.uNight.value = k; water.position.y = -7 * k; water.position.x = cam.chB * X2;
    const bg = k > 0.5 ? bgNight : bgDay; if (scene.background !== bg) scene.background = bg;
    scene.fog.color.copy(fogDay).lerp(fogNight, k);
    clouds.visible = birds.visible = k < 0.5; butter.visible = chap !== 3;
  }
  function projRect3(j, R) {
    const W2 = host.clientWidth / 2, H2 = host.clientHeight / 2, N = N3[j], r = N.r;
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    for (const [dx, dy, dz] of [[-r, 0.2, 0], [r, 0.2, 0], [0, 0.2, r], [0, 0.2, -r], [0, N.top, -0.5]]) {
      pv.set(N.x + dx, islands3[j].position.y + dy, N.z + dz).project(camera);
      const sx = (pv.x + 1) * W2, sy = (1 - pv.y) * H2;
      x0 = Math.min(x0, sx); x1 = Math.max(x1, sx); y0 = Math.min(y0, sy); y1 = Math.max(y1, sy);
    }
    R.x = (x0 + x1) / 2; R.y = (y0 + y1) / 2; R.w = (x1 - x0) * 0.92; R.h = (y1 - y0) * 0.92;
  }
  // viên năng lượng bay từ hành tinh j sang bệ phóng
  W.flyOrb = function (j) {
    if (!W.ok || chap !== 3) return Promise.resolve();
    if (window.G && G.sfx) G.sfx('pop');
    const N = N3[j], P = N3[NP], [px, pz] = padSlot(j);
    return new Promise(res => { orbFly = { t0: now, a: new T.Vector3(N.x, N.top + 0.3, N.z - 0.6), b: new T.Vector3(P.x + px, ground3(NP, px, pz) + 0.5, P.z + pz), done: () => {
      st3.shown[j] = 1; st3.pop[j] = now; hopI = NP; hopT = now;
      const r = W.project(orbPos(j)); if (window.G) { G.sfx && G.sfx('star'); G.burst && G.burst(r.x, r.y); } res(r);
    } }; });
  };
  const orbPos = j => { const P = N3[NP], [px, pz] = padSlot(j); return new T.Vector3(P.x + px, ground3(NP, px, pz) + 0.5, P.z + pz); };
  // tàu bay một vòng; Bum và Bean ngồi trong tàu nên tạm ẩn
  W.launch = function () {
    if (!W.ok || chap !== 3 || trip) return Promise.resolve();
    const P = N3[NP], h = new T.Vector3(P.x, PAD_Y(), P.z - 0.3), Y = (x, y, z) => new T.Vector3(x, y, z);
    const cu = new T.CatmullRomCurve3([h.clone(), Y(h.x, h.y + 2.4, h.z), Y(X3 - 2, 5, -4.5), Y(X3 + 4.6, 4.6, -2.4), Y(X3 + 5.4, 4, 1.8), Y(X3 + 1, 4.2, 5), Y(X3 - 8, 4.4, 3), Y(X3 - 9.5, 5, -2), Y(h.x, h.y + 3.2, h.z), h.clone()], false, 'centripetal');
    cu.getLength(); W.busy = true; hideKids(true);
    return new Promise(res => { trip = { t0: now, pos: (u, out) => cu.getPointAt(Math.min(1, ease(u) * 0.6 + u * 0.4), out), done: () => { st3.flown = true; W.busy = false; hideKids(false); setHero('cheer', 'cheer'); setTimeout(() => { if (!walk.on) setHero('idle', 'happy'); }, 2500); res(); } }; });
  };
  function hideKids(h) { for (const a of [A_BUM, A_BEAN]) if (a.box) a.box.style.visibility = h ? 'hidden' : ''; dino.visible = !h; for (const s of shadows) s.visible = !h; }
  W.ch3Ids = () => N3.map(n => n.id);
  W.ch3Layout = () => N3.map(n => ({ id: n.id, x: n.x - X3, z: n.z }));

  const islYC = ri => chap === 3 ? islands3[Math.min(NP, ri)].position.y : chap === 1 ? (ri < 5 ? islands[ri].position.y : castle.position.y - C.y) : islands2[Math.min(15, ri)].position.y;
  function groundC(ri, wx, wz, islY, fb) {
    if (chap === 3) { const q = Math.min(NP, ri); return ground3(q, wx - N3[q].x, wz - N3[q].z) + islY; }
    if (chap === 1) return ri < 5 ? ground(ri, wx - ISL[ri].x, wz - ISL[ri].z) + islY : fb;
    const j = Math.min(15, ri); return ground2(j, wx - N2[j].x, wz - N2[j].z) + islY;
  }
  const pathC = (s, out) => chap === 3 ? pathAt3(s, out) : chap === 1 ? pathAt(s, out) : pathAt2(s, out);
  const standC = (i, out) => chap === 3 ? stand3(i, out) : chap === 1 ? standW(i, out) : stand2(i, out);
  const NMAX = () => chap === 3 ? NP : chap === 1 ? 5 : 15;
  function setWaterIslands() {
    const a = waterMat.uniforms.uIs.value;
    const list = chap === 3 ? [] : chap === 1 ? ISL : N2;
    for (let k = 0; k < 16; k++) { const I = list[k]; if (I) a[k].set(I.x, I.z, I.r * 1.18); else a[k].set(0, 0, -50); }
    waterMat.uniforms.uN.value = Math.min(16, list.length);
  }
  function updateCh2(t, dt) {
    const m = kv.m, nx = st2.next;
    if (chap === 2 && nx >= 0) lit[ISL2(nx)] = 0.08 + 0.08 * Math.sin(t * (hintI === nx ? 9 : 4));
    for (let j = 0; j < 16; j++) {
      const g = islands2[j], N = N2[j];
      let y = 0, s = 1;
      if (chap === 2 && hintI === j) y = Math.max(0, Math.sin(t * 7)) * 0.25;
      if (chap === 2 && hopI === j) { const h = t - hopT; if (h < 0.6) s = 1 - Math.sin(h / 0.6 * PI) * 0.05; else hopI = -1; }
      g.position.x = N.x + (chap === 2 && shakeI === j && t - shakeT < 0.5 ? Math.sin((t - shakeT) * 40) * 0.08 * (1 - (t - shakeT) / 0.5) : 0);
      g.position.y = y; g.scale.set(1 / Math.sqrt(s), s, 1 / Math.sqrt(s));
      if (j < 15) {
        const on = st2.done[j] && st2.shown[j] ? 1 : 0, pop = st2.pop[j] ? Math.max(0, 1 - (t - st2.pop[j]) / 0.6) : 0;
        kv.p.set(N.x + N.r * 0.62, ground2(j, N.r * 0.62, N.r * 0.25) - 0.05 + y, N.z + N.r * 0.25);
        kv.e.set(0, Math.sin(t * 3 + j) * 0.25 - 0.3, 0); kv.q.setFromEuler(kv.e); kv.s.setScalar(on * 0.8 * (1 + Math.sin(pop * PI) * 0.6));
        m.compose(kv.p, kv.q, kv.s); flags2IM.setMatrixAt(j, m); flags2Out.setMatrixAt(j, m);
      }
      const want = j < 15 ? (st2.done[j] || nx === j ? 1 : SAT_LOW) : (st2.all ? 1 : 0.55);
      sat[ISL2(j)] += (want - sat[ISL2(j)]) * damp(4, dt);
    }
    flags2IM.instanceMatrix.needsUpdate = flags2Out.instanceMatrix.needsUpdate = true;
    const on = spark2Mat.uniforms.uOn.value;
    for (let j = 0; j < 15; j++) on[j] = st2.done[j] && st2.shown[j] ? 1 : 0;
    on[15] = st2.all ? 1.6 : 0;
    spark2Mat.uniforms.uT.value = t;
    festStar.rotation.y = t * (st2.all ? 1.6 : 0.4);
    festStar.position.y = 3.1 + Math.sin(t * 1.5) * 0.12;
    const sc = st2.all ? 1.15 + Math.sin(t * 4) * 0.08 : 0.85; festStar.scale.setScalar(sc);
    const stage = Math.min(6, st2.beansDays);
    sprout.scale.set(0.35 + stage * 0.11, 0.2 + stage * 0.16, 0.35 + stage * 0.11);
    sprout.rotation.z = Math.sin(t * 1.8) * 0.06;
    todayRing.visible = !st2.beansToday;
    if (todayRing.visible) { const bj = 11, R = N2[bj].r * 1.38 * (1 + 0.06 * Math.sin(t * 5)); todayRing.scale.set(R, 1, R); todayRing.material.opacity = 0.55 + 0.4 * Math.sin(t * 5); }
    // region banners
    if (chap === 2 || cam.flying) {
      const W2 = host.clientWidth / 2, H2 = host.clientHeight / 2;
      for (let r2 = 0; r2 < 3; r2++) {
        regAnchor(r2, kv.c).project(camera);
        const e = regEls[r2], vis = kv.c.z < 1 && Math.abs(kv.c.x) < 1.2, d = vis && !cam.mv ? 'block' : 'none';
        if (e._d !== d) { e._d = d; e.style.display = d; }
        if (vis) { const X = Math.round((kv.c.x + 1) * W2), Y = Math.round((1 - kv.c.y) * H2); if (X !== e._x || Y !== e._y) { e._x = X; e._y = Y; e.style.transform = `translate(${X}px,${Y}px) translate(-50%,-50%)`; } }
      }
    } else for (const e of regEls) if (e._d !== 'none') { e._d = 'none'; e.style.display = 'none'; }
  }
  function projRect2(j, R) {
    const W2 = host.clientWidth / 2, H2 = host.clientHeight / 2, N = N2[j], r = N.r;
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    const pts = [[-r * 1.15, 0.3, 0], [r * 1.15, 0.3, 0], [0, 0.3, r * 1.12], [0, 0.3, -r * 0.85], [0, N.top, -0.4]];
    for (const [dx, dy, dz] of pts) {
      pv.set(N.x + dx, islands2[j].position.y + dy, N.z + dz).project(camera);
      const sx = (pv.x + 1) * W2, sy = (1 - pv.y) * H2;
      x0 = Math.min(x0, sx); x1 = Math.max(x1, sx); y0 = Math.min(y0, sy); y1 = Math.max(y1, sy);
    }
    R.x = (x0 + x1) / 2; R.y = (y0 + y1) / 2; R.w = (x1 - x0) * 0.92; R.h = (y1 - y0) * 0.92;
  }

  // ---------- camera rig
  const cam = { T0: null, D0: 30, dir: null, f: 0, fT: 0, k: 2.2, foc: null, focT: null, settled: true, follow: null, A: null, B: null, chB: 0, chFrom: 0, chTo: 0, chT0: 0, flying: false };
  const FIT_Y = [-0.86, 0.66], FIT_X = 0.94;
  let fitPts = null, fitPts2 = null;
  function setCam(T0, D, f, foc, t) {
    const Tg = tv.copy(T0).lerp(foc, f), Dd = D * (1 - 0.56 * f);
    const sx = Math.sin(t * 0.21) * 0.18, sy = Math.sin(t * 0.17 + 1) * 0.1;
    camera.position.set(Tg.x + cam.dir.x * Dd + sx, Tg.y + cam.dir.y * Dd + sy, Tg.z + cam.dir.z * Dd);
    camera.lookAt(Tg.x + sx * 0.4, Tg.y, Tg.z);
  }
  function fit() {
    const w = host.clientWidth || innerWidth, h = host.clientHeight || innerHeight;
    camera.aspect = w / h; camera.updateProjectionMatrix();
    cam.dir = new T.Vector3(0, 1.1, 1.0).normalize();
    if (!fitPts) {
      fitPts = [];
      for (const I of ISL) for (const [dx, dz, y] of [[-I.r * 1.15, 0, 0], [I.r * 1.15, 0, 0], [0, I.r * 1.25, 0], [0, -I.r, 0], [0, -0.6, I.top]]) fitPts.push(new T.Vector3(I.x + dx, y, I.z + dz));
      for (const [dx, dy, dz] of [[-2.6, -0.4, 0], [2.6, -0.4, 0], [0, 4.7, -0.3], [3.95 + 1.3, 2.3, 0.8]]) fitPts.push(new T.Vector3(C.x + dx * CS, C.y + dy * CS, C.z + dz * CS));
    }
    if (!fitPts2) {
      fitPts2 = [];
      for (const I of N2) for (const [dx, dz, y] of [[-I.r * 1.15, 0, 0], [I.r * 1.15, 0, 0], [0, I.r * 1.3, 0], [0, -I.r, 0], [0, -0.4, I.top]]) fitPts2.push(new T.Vector3(I.x + dx, y, I.z + dz));
      for (let r2 = 0; r2 < 3; r2++) fitPts2.push(regAnchor(r2, new T.Vector3()));
    }
    const ex = Math.min(0.2, 150 / w);   // keep room at the screen edge for the chapter button
    cam.A = fitFor(fitPts, new T.Vector3(0, 1.5, -2.5), [-FIT_X, FIT_X - ex]); cam.B = fitFor(fitPts2, new T.Vector3(X2, 1.5, -1), [-FIT_X + ex * 1.15, FIT_X]);
    const f3 = [];
    for (const I of N3) for (const [dx, dz, y] of [[-I.r, 0, 0], [I.r, 0, 0], [0, I.r * 1.25, 0], [0, -I.r, 0], [0, -0.4, I.top]]) f3.push(new T.Vector3(I.x + dx, y, I.z + dz));
    cam.C = fitFor(f3, new T.Vector3(X3, 1.5, -1), [-FIT_X + ex * 1.15, FIT_X - 0.04]);
    if (!cam.T0) cam.T0 = new T.Vector3();
    camBlend();
    if (!small) resize();
  }
  function camBlend() {
    const b = cam.chB, lift = 1 + 0.42 * Math.sin(Math.PI * Math.min(1, Math.max(0, cam.flying ? (b - cam.chFrom) / ((cam.chTo - cam.chFrom) || 1) : 0)));
    const p = b > 1 ? cam.B : cam.A, q = b > 1 ? cam.C : cam.B, f = b > 1 ? b - 1 : b;
    cam.T0.copy(p.T).lerp(q.T, f); cam.D0 = (p.D + (q.D - p.D) * f) * lift;
  }
  function fitFor(pts, Tg, xr) {
    let D = 30;
    const p = new T.Vector3(), fitPts = pts;
    for (let it = 0; it < 40; it++) {
      camera.position.copy(Tg).addScaledVector(cam.dir, D); camera.lookAt(Tg); camera.updateMatrixWorld();
      let x0 = 9, x1 = -9, y0 = 9, y1 = -9;
      for (const q of fitPts) { p.copy(q).project(camera); x0 = Math.min(x0, p.x); x1 = Math.max(x1, p.x); y0 = Math.min(y0, p.y); y1 = Math.max(y1, p.y); }
      const sc = Math.max((x1 - x0) / (xr[1] - xr[0]), (y1 - y0) / (FIT_Y[1] - FIT_Y[0]));
      const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, ty = (FIT_Y[0] + FIT_Y[1]) / 2;
      const hh = D * Math.tan(camera.fov * PI / 360);
      Tg.x += (cx - (xr[0] + xr[1]) / 2) * hh * camera.aspect;
      // vertical NDC shift -> move target along the camera's up vector projected to the ground plane
      Tg.y += (cy - ty) * hh * 0.55; Tg.z -= (cy - ty) * hh * 0.6;
      D *= Math.pow(sc, 0.8);
    }
    return { T: Tg, D };
  }

  // ---------- spots (DOM tap targets) follow the projection
  const spotRect = []; for (let i = 0; i < 6; i++) spotRect.push({ x: 0, y: 0, w: 0, h: 0 });
  const spotRect2 = []; for (let i = 0; i < 16; i++) spotRect2.push({ x: 0, y: 0, w: 0, h: 0 });
  let pv;
  function projRect(i, R) {
    const W2 = host.clientWidth / 2, H2 = host.clientHeight / 2;
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    const pts = i < 5 ? [[-ISL[i].r * 1.15, 0.3, 0], [ISL[i].r * 1.15, 0.3, 0], [0, 0.3, ISL[i].r * 1.12], [0, 0.3, -ISL[i].r * 0.8], [0, ISL[i].top * 0.85, -0.5]] : [[-2.3, 0, 0.5], [2.3, 0, 0.5], [0, -0.3, 2.0], [0, 4.2, -0.3]];
    const ox = i < 5 ? ISL[i].x : C.x, oy = i < 5 ? islands[i].position.y : castle.position.y, oz = i < 5 ? ISL[i].z : C.z;
    for (const [dx, dy, dz] of pts) {
      const k = i < 5 ? 1 : CS;
      pv.set(ox + dx * k, oy + dy * k, oz + dz * k).project(camera);
      const sx = (pv.x + 1) * W2, sy = (1 - pv.y) * H2;
      x0 = Math.min(x0, sx); x1 = Math.max(x1, sx); y0 = Math.min(y0, sy); y1 = Math.max(y1, sy);
    }
    const w = (x1 - x0) * 0.9, h = (y1 - y0) * 0.92;
    R.x = (x0 + x1) / 2; R.y = (y0 + y1) / 2; R.w = w; R.h = h;
  }
  function layoutSpots() {
    if (!spotsEl) return;
    const list = spotsEl.children;
    for (let k = 0; k < list.length; k++) {
      const el = list[k], i = +el.dataset.i, j = el.dataset.j != null ? +el.dataset.j : -1;
      let R;
      if (chap === 3 && j >= 0 && j <= NP) { R = spotRect3[j]; projRect3(j, R); }
      else if (j >= 0 && j < 16) { R = spotRect2[j]; projRect2(j, R); }
      else if (i >= 0 && i <= 5) { R = spotRect[i]; projRect(i, R); }
      else continue;
      const c = el._w3 || (el._w3 = [NaN, NaN, NaN, NaN]), s = el.style;
      const x = Math.round(R.x), y = Math.round(R.y), w = Math.round(R.w), h = Math.round(R.h);
      if (c[0] !== x) { c[0] = x; s.left = x + 'px'; }
      if (c[1] !== y) { c[1] = y; s.top = y + 'px'; }
      if (c[2] !== w) { c[2] = w; s.width = w + 'px'; s.marginLeft = Math.round(-w / 2) + 'px'; }
      if (c[3] !== h) { c[3] = h; s.height = h + 'px'; s.marginTop = Math.round(-h / 2) + 'px'; }
    }
  }

  // ---------- walking state
  const walk = { s: 0, from: 0, to: 0, t0: 0, dur: 0, on: false, res: null, cheerUntil: 0, lesson: false };
  const bumP = { x: 0, y: 0, z: 0 }, dinoP = { x: 0, y: 0, z: 0, yaw: 0 };
  let hintI = -1, shakeI = -1, shakeT = 0, flyAnim = null, hopI = -1, hopT = 0;
  const kv = { p: null, q: null, s: null, m: null, e: null, a: null, b: null, c: null };



  function update(t, dt) {
    // walk
    if (walk.on) {
      const u = Math.min(1, (t - walk.t0) / walk.dur);
      walk.s = walk.from + (walk.to - walk.from) * ease(u);
      if (u >= 1) {
        walk.on = false; walk.s = walk.to;
        walk.cheerUntil = t + (walk.lesson ? 0.75 : 0.9);
        setHero('cheer', 'cheer'); hopI = walk.to; hopT = t;
      }
    } else if (walk.cheerUntil && t > walk.cheerUntil) {
      walk.cheerUntil = 0; setHero('idle', 'happy');
      const r = walk.res; walk.res = null; if (r) r(true);
    }
    pathC(walk.s, kv.a);
    const rest = !walk.on && Math.abs(walk.s - Math.round(walk.s)) < 1e-3;
    const ri = Math.round(walk.s);
    const islY = rest ? islYC(ri) : 0;
    bumP.x = kv.a.x; bumP.y = kv.a.y + islY; bumP.z = kv.a.z;
    // dino follows a bit behind on the path, or stands beside Bum
    const dir = walk.to >= walk.from ? 1 : -1;
    let tx, ty, tz;
    if (walk.on) { pathC(Math.max(0, Math.min(NMAX(), walk.s - 0.16 * dir)), kv.b); tx = kv.b.x - 0.35; ty = kv.b.y; tz = kv.b.z - 0.15; }
    else { tx = bumP.x + DINO_OFF[0]; tz = bumP.z + DINO_OFF[1]; ty = groundC(ri, tx, tz, islY, bumP.y); }
    const k = damp(walk.on ? 14 : 6, dt);
    const ox = dinoP.x, oz = dinoP.z;
    dinoP.x += (tx - dinoP.x) * k; dinoP.y += (ty - dinoP.y) * k; dinoP.z += (tz - dinoP.z) * k;
    const vx = dinoP.x - ox, vz = dinoP.z - oz, sp2 = Math.hypot(vx, vz) / Math.max(dt, 1e-3);
    const wantYaw = sp2 > 0.4 ? Math.atan2(vx, vz) : Math.atan2(camera.position.x - dinoP.x, camera.position.z - dinoP.z) * 0.6 + 0.35;
    let dy = wantYaw - dinoP.yaw; while (dy > PI) dy -= 2 * PI; while (dy < -PI) dy += 2 * PI;
    dinoP.yaw += dy * damp(8, dt);
    const moving = sp2 > 0.4, cheering = walk.cheerUntil > 0;
    const bob = moving ? Math.abs(Math.sin(t * 11)) * 0.12 : cheering ? Math.max(0, Math.sin((t - hopT) * 9)) * 0.35 : Math.sin(t * 2.6) * 0.015;
    dino.position.set(dinoP.x, dinoP.y + bob, dinoP.z); dino.rotation.y = dinoP.yaw;
    dinoLegs[0].rotation.x = moving ? Math.sin(t * 11) * 0.7 : 0; dinoLegs[1].rotation.x = moving ? -Math.sin(t * 11) * 0.7 : 0;
    dinoTail.rotation.y = Math.sin(t * (moving ? 9 : 3)) * 0.35;
    dino.userData.body.rotation.z = moving ? Math.sin(t * 11) * 0.06 : 0;
    shadows[0].position.set(bumP.x, bumP.y + 0.03, bumP.z); shadows[0].scale.setScalar(walk.on ? 0.85 : 0.95);
    shadows[1].position.set(dinoP.x, dinoP.y + 0.03, dinoP.z); shadows[1].scale.setScalar(0.8 - bob * 0.8);
    A_BUM.p.x = bumP.x; A_BUM.p.y = bumP.y; A_BUM.p.z = bumP.z;
    // Bean: right behind Bum on the path, beside him when resting
    let bx, by, bz;
    if (walk.on) { pathC(Math.max(0, Math.min(NMAX(), walk.s - 0.09 * dir)), kv.c); bx = kv.c.x + 0.3; by = kv.c.y; bz = kv.c.z - 0.1; }
    else { bx = bumP.x + BEAN_OFF[0]; bz = bumP.z + BEAN_OFF[1]; by = groundC(ri, bx, bz, islY, bumP.y); }
    const kb = damp(walk.on ? 16 : 6, dt), BP = A_BEAN.p;
    BP.x += (bx - BP.x) * kb; BP.y += (by - BP.y) * kb; BP.z += (bz - BP.z) * kb;
    if (shadows[2]) { shadows[2].position.set(BP.x, BP.y + 0.03, BP.z); shadows[2].scale.setScalar(0.75); }
    // Miu: in a bubble beside Quái Mây until rescued, then on the castle cloud
    const MP = A_MIU.p;
    if (!st.rescued) { MP.x = C.x + 2.45 * CS + Math.sin(t * 0.9) * 0.12; MP.y = C.y + 1.45 * CS + Math.sin(t * 1.4) * 0.15; MP.z = C.z + 1.3 * CS; }
    else { MP.x = C.x + 1.7 * CS; MP.y = C.y + 0.36 * CS + (castle.position.y - C.y); MP.z = C.z + 1.35 * CS; }

    // island states
    for (let i = 0; i < 40; i++) lit[i] = 0;
    const nx = chap === 1 ? st.next : -1;
    if (nx >= 0) lit[nx] = 0.08 + 0.08 * Math.sin(t * (hintI === nx ? 9 : 4));
    for (let i = 0; i < 5; i++) {
      let y = 0, s = 1;
      if (hintI === i) y = Math.max(0, Math.sin(t * 7)) * 0.25;
      if (hopI === i) { const h = t - hopT; if (h < 0.6) { s = 1 - Math.sin(h / 0.6 * PI) * 0.05; } else hopI = -1; }
      if (shakeI === i && t - shakeT < 0.5) islands[i].position.x = ISL[i].x + Math.sin((t - shakeT) * 40) * 0.08 * (1 - (t - shakeT) / 0.5);
      else islands[i].position.x = ISL[i].x;
      islands[i].position.y = y; islands[i].scale.set(1 / Math.sqrt(s), s, 1 / Math.sqrt(s));
    }
    castle.position.y = C.y + Math.sin(t * 0.8) * 0.08 + (hintI === 5 ? Math.max(0, Math.sin(t * 7)) * 0.2 : 0);
    castle.position.x = C.x + (shakeI === 5 && t - shakeT < 0.6 ? Math.sin((t - shakeT) * 38) * 0.12 * (1 - (t - shakeT) / 0.6) : 0);
    const cdy = castle.position.y - C.y, cdx = castle.position.x - C.x;

    // keys
    const m = kv.m;
    for (let i = 0; i < 5; i++) {
      const on = st.done[i] ? 1 : 0;
      kv.p.set(ISL[i].x, ISL[i].top + 0.55 + Math.sin(t * 2 + i) * 0.12 + islands[i].position.y, ISL[i].z - 0.2);
      kv.e.set(0, t * 1.6 + i, 0.25); kv.q.setFromEuler(kv.e); kv.s.setScalar(on * 0.95);
      m.compose(kv.p, kv.q, kv.s); keysIM.setMatrixAt(i, m); keysOut.setMatrixAt(i, m);
      slotPos(i, kv.p); kv.p.x += cdx; kv.p.y += cdy;
      kv.e.set(0, 0, 0); kv.q.setFromEuler(kv.e); kv.s.setScalar(st.slotShown[i] ? 0.38 * CS * (1 + Math.max(0, (st.slotPop[i] || 0) - t) * 1.2) : 0);
      m.compose(kv.p, kv.q, kv.s); keysIM.setMatrixAt(5 + i, m); keysOut.setMatrixAt(5 + i, m);
      // flags
      kv.p.set(ISL[i].x + FLAG[i][0], ground(i, FLAG[i][0], FLAG[i][1]) - 0.05 + islands[i].position.y, ISL[i].z + FLAG[i][1]);
      kv.e.set(0, Math.sin(t * 3 + i) * 0.25 - 0.3, 0); kv.q.setFromEuler(kv.e); kv.s.setScalar(on);
      m.compose(kv.p, kv.q, kv.s); flagsIM.setMatrixAt(i, m); flagsOut.setMatrixAt(i, m);
    }
    if (flyAnim) {
      const F = flyAnim, u = Math.min(1, (t - F.t0) / F.dur), e = ease(u);
      kv.p.copy(F.a).lerp(F.b, e); kv.p.y += Math.sin(u * PI) * 3.0;
      kv.e.set(0, u * PI * 6, Math.sin(u * PI) * 0.6); kv.q.setFromEuler(kv.e); kv.s.setScalar(0.95 + Math.sin(u * PI) * 0.9 - u * 0.55);
      m.compose(kv.p, kv.q, kv.s);
      if (u >= 1) { flyAnim = null; kv.s.setScalar(0); m.compose(kv.p, kv.q, kv.s); F.done(); }
    } else { kv.s.setScalar(0); m.compose(kv.p, kv.q, kv.s); }
    keysIM.setMatrixAt(10, m); keysOut.setMatrixAt(10, m);
    keysIM.instanceMatrix.needsUpdate = keysOut.instanceMatrix.needsUpdate = true;
    flagsIM.instanceMatrix.needsUpdate = flagsOut.instanceMatrix.needsUpdate = true;

    // next arrow + ring
    const showN = nx >= 0;
    arrow.visible = ring.visible = showN;
    if (showN) {
      const hx = nx < 5 ? ISL[nx].x : C.x + cdx, hz = nx < 5 ? ISL[nx].z : C.z, top = nx < 5 ? ISL[nx].top + islands[nx].position.y : C.y + cdy + 4.9 * CS;
      const amp = hintI === nx ? 0.55 : 0.28, fr = hintI === nx ? 8 : 4;
      arrow.position.set(hx, top + 0.25 + Math.abs(Math.sin(t * fr * 0.5)) * amp, hz - (nx < 5 ? 0.2 : 0));
      arrow.rotation.set(-0.55, Math.sin(t * 2) * 0.35, 0); const sq = 1 + Math.sin(t * fr) * 0.06; arrow.scale.set(sq, 1 / sq, sq);
      const R = nx < 5 ? ISL[nx].r * 1.3 : 3.3 * CS, pul = 1 + 0.05 * Math.sin(t * 4);
      ring.position.set(hx, nx < 5 ? 0.08 + Math.sin(t * 2) * 0.03 : C.y + cdy + 0.05, hz); ring.scale.set(R * pul, 1, R * pul * (nx < 5 ? 1 : 0.85));
      ring.material.opacity = 0.75 + 0.25 * Math.sin(t * 4);
    }
    if (chap === 2) {
      const n2 = st2.next; arrow.visible = ring.visible = n2 >= 0;
      if (n2 >= 0) {
        const N = N2[n2], amp = hintI === n2 ? 0.55 : 0.28, fr = hintI === n2 ? 8 : 4, yy = islands2[n2].position.y;
        arrow.position.set(N.x, N.top + 0.35 + yy + Math.abs(Math.sin(t * fr * 0.5)) * amp, N.z - 0.2);
        arrow.rotation.set(-0.55, Math.sin(t * 2) * 0.35, 0); const sq = 1 + Math.sin(t * fr) * 0.06; arrow.scale.set(sq * 0.85, 0.85 / sq, sq * 0.85);
        const R = N.r * 1.32 * (1 + 0.05 * Math.sin(t * 4)); ring.position.set(N.x, 0.08 + Math.sin(t * 2) * 0.03, N.z); ring.scale.set(R, 1, R);
        ring.material.opacity = 0.75 + 0.25 * Math.sin(t * 4);
      }
    }
    if (ch2G.visible) updateCh2(t, dt);
    if (ch3G.visible) updateCh3(t, dt);
    updateNight();
    // castle lock / door / monster
    const lockOn = !st.rescued;
    lock.visible = lockOn;
    if (lockOn) {
      const open = st.all ? 1 : 0;
      lock.position.set(C.x + cdx + Math.sin(t * 2) * 0.02, C.y + cdy + (0.42 + open * (0.2 + Math.sin(t * 3) * 0.06)) * CS, C.z + 0.82 * CS);
      lock.rotation.z = (shakeI === 5 && t - shakeT < 0.6) ? Math.sin((t - shakeT) * 30) * 0.4 : Math.sin(t * 1.5) * 0.08;
      lockHalo.visible = true; lockHalo.position.set(lock.position.x, lock.position.y, lock.position.z - 0.05);
      const hs = ((st.all ? 2.2 : 1.5) + Math.sin(t * 3) * 0.2) * CS; lockHalo.scale.set(hs, hs, 1);
    } else lockHalo.visible = false;
    door.visible = st.rescued || st.all; door.position.x = C.x + cdx; door.position.y = C.y + cdy + 0.58 * CS;
    monster.position.set(C.x + 3.95 * CS + Math.sin(t * 0.7) * 0.25, C.y + 2.2 * CS + Math.sin(t * 1.3) * 0.18, C.z + 0.8);
    monster.rotation.z = Math.sin(t * 1.1) * 0.08;
    // sparkles: done lands + rescued castle
    const on = sparkMat.uniforms.uOn.value;
    for (let i = 0; i < 5; i++) on[i] = st.done[i] ? 1 : 0;
    on[5] = st.rescued ? 1.4 : 0;
    sparkMat.uniforms.uT.value = t;
    for (const F of floaters) {
      const vis = F.isl === 4 ? 1 : (st.rescued ? 1 : 0);
      F.sp.visible = !!vis;
      if (!vis) continue;
      const u = (t * 0.28 + F.ph) % 1;
      F.sp.position.set(F.x + Math.sin(t * 1.5 + F.ph * 9) * 0.2 + (F.isl === 5 ? cdx : 0), F.y + u * 1.6 + (F.isl === 5 ? cdy : islands[4].position.y), F.z);
      F.sp.material.opacity = Math.sin(u * PI);
    }
    // clouds, birds, butterflies
    const cl = clouds.userData.c;
    for (let k = 0; k < cl.length; k++) {
      const c = cl[k]; c.x += c.v * dt; if (c.x > 34) c.x = -34;
      kv.p.set(c.x + cam.chB * X2, c.y + Math.sin(t * 0.3 + k) * 0.15, c.z); kv.q.identity(); kv.s.set(c.s * 1.4, c.s, c.s);
      m.compose(kv.p, kv.q, kv.s); clouds.setMatrixAt(k, m);
    }
    clouds.instanceMatrix.needsUpdate = true;
    const bl = birds.userData.b;
    for (let k = 0; k < bl.length; k++) {
      const b = bl[k], a = t * b.w + b.ph;
      const fl = Math.sin(t * 9 + k) * 0.7;
      kv.p.set(b.cx + cam.chB * X2 + Math.cos(a) * b.r, b.y + Math.sin(t * 0.6 + k) * 0.3, b.cz + Math.sin(a) * b.r * 0.5);
      const yaw = -a + (b.w > 0 ? 0 : PI);
      for (let s = 0; s < 2; s++) {
        kv.e.set(0, yaw, s ? fl : PI - fl); kv.q.setFromEuler(kv.e); kv.s.set(0.7, 0.7, 0.7);
        m.compose(kv.p, kv.q, kv.s); birds.setMatrixAt(k * 2 + s, m);
      }
    }
    birds.instanceMatrix.needsUpdate = true;
    const bf = butter.userData.b;
    for (let k = 0; k < bf.length; k++) {
      const b = bf[k], I = chap === 1 ? ISL[b.i] : N2[b.i * 3 + 1], a = t * b.w + b.ph; if (chap === 3) break;
      kv.p.set(I.x + Math.sin(a) * b.r, b.h + Math.sin(a * 2.3) * 0.25, I.z + Math.sin(a * 2) * b.r * 0.45 + 0.3);
      const fl = Math.sin(t * 22 + k) * 1.0 + 0.2;
      for (let s = 0; s < 2; s++) {
        kv.e.set(0, a + (s ? 0 : PI), fl); kv.q.setFromEuler(kv.e); kv.s.setScalar(1);
        m.compose(kv.p, kv.q, kv.s); butter.setMatrixAt(k * 2 + s, m);
      }
    }
    butter.instanceMatrix.needsUpdate = true;
    waterMat.uniforms.uT.value = t;

    // islands' saturation (smooth)
    for (let i = 0; i < 6; i++) {
      const want = i < 5 ? (st.done[i] || st.next === i ? 1 : SAT_LOW) : (st.all || st.rescued ? 1 : 0.6);
      sat[i] += (want - sat[i]) * damp(4, dt);
    }

    // camera (+ flight between chapters)
    if (cam.flying) {
      const u = Math.min(1, (t - cam.chT0) / 1.8);
      cam.chB = cam.chFrom + (cam.chTo - cam.chFrom) * ease(u);
      if (u >= 1) { cam.flying = false; cam.chB = cam.chTo; applyVis(); }
    }
    camBlend(); if (!cam.follow && cam.f < 0.001) cam.foc.copy(cam.T0);
    const fw = cam.follow ? damp(cam.follow === 'lesson' ? 5 : 3, dt) : 0;
    if (cam.follow) cam.foc.set(cam.foc.x + (bumP.x - cam.foc.x) * fw, cam.foc.y + (bumP.y + 0.6 - cam.foc.y) * fw, cam.foc.z + (bumP.z - cam.foc.z) * fw);
    cam.f += (cam.fT - cam.f) * damp(cam.k, dt);
    setCam(cam.T0, cam.D0, cam.f, cam.foc, t);
    waterMat.uniforms.uCam.value.copy(camera.position);
    const settled = Math.abs(cam.f - cam.fT) < 0.015 && !walk.on && !cam.flying;
    const mv = !settled && (cam.f > 0.03 || cam.fT > 0.03 || cam.flying);
    if (mv !== cam.mv) { cam.mv = mv; if (spotsEl) spotsEl.classList.toggle('moving', mv); }
    if (settled !== cam.settled) {
      cam.settled = settled;
      if (settled && W.onSettle) try { W.onSettle(); } catch (e) { console.warn(e); }
    }
  }
  const FLAG = [[-1.5, 1.25], [-1.0, 1.65], [-1.05, 1.55], [0.0, 0.45], [0.95, -1.6]];

  // ---------- KID3D overlays: Bum, Bean (sibling) and Miu (friend, in a bubble at the castle)
  // each is a KID3D mount in its own small canvas, positioned on the projected 3D feet point.
  // dims.height of each kind maps to ~259 of the 280px box (KID3D framing), feet ~13px above the box bottom.
  const ACT = [
    { key: 'hero', kind: 'hero', H: 1.7, p: { x: 0, y: 0, z: 0 }, xy: [NaN, NaN, NaN], box: null, kid: null, anim: '', lk: '' },
    { key: 'bean', kind: 'sibling', H: 1.32, p: { x: 0, y: 0, z: 0 }, xy: [NaN, NaN, NaN], box: null, kid: null, anim: '', lk: '' },
    { key: 'miu', kind: 'friend', H: 1.55, p: { x: 0, y: 0, z: 0 }, xy: [NaN, NaN, NaN], box: null, kid: null, anim: '', lk: '', bub: null },
  ];
  const [A_BUM, A_BEAN, A_MIU] = ACT;
  const friendKind = () => (window.KID3D && /'friend'/.test(String(KID3D.mount))) ? 'friend' : 'sibling';
  function lookOf(a) {
    const S = (window.G && G.state) || {};
    if (a === A_BUM) return S.look || {};
    if (a === A_BEAN) return S.sibLook || S.beanLook || {};
    return S.friendLook || (friendKind() === 'friend' ? {} : { shirt: '#ff7aa2' });
  }
  function placeActor(a) {
    if (!a.box) return;
    pv.set(a.p.x, a.p.y, a.p.z).project(camera);
    const W2 = host.clientWidth / 2, H2 = host.clientHeight / 2;
    const fx = (pv.x + 1) * W2, fy = (1 - pv.y) * H2;
    const e = camera.matrixWorld.elements;      // camera right axis: un-foreshortened screen scale
    pv.set(a.p.x + e[0] * a.H, a.p.y + e[1] * a.H, a.p.z + e[2] * a.H).project(camera);
    const px = Math.max(10, Math.hypot((pv.x + 1) * W2 - fx, (1 - pv.y) * H2 - fy));
    const k = px / 259;
    const X = Math.round((fx - 110) * 2) / 2, Y = Math.round((fy - 280 + 13 * k) * 2) / 2, K = Math.round(k * 500) / 500;
    if (X !== a.xy[0] || Y !== a.xy[1] || K !== a.xy[2]) { a.xy[0] = X; a.xy[1] = Y; a.xy[2] = K; a.box.style.transform = `translate(${X}px,${Y}px) scale(${K})`; }
    if (a.kid && a.kid.setRes) {                // vẽ đúng cỡ đang hiện (dư một nửa cho mịn), đổi theo nấc để khỏi cấp lại canvas liên tục
      const w = Math.min(1, K * 1.5), r = a.res || 0;
      if (w > r || w < r * 0.6) { a.res = Math.min(1, Math.ceil(w * 6) / 6); a.kid.setRes(a.res); }
    }
    if (a.bub) {
      const show = !st.rescued;
      if (show !== a.bubOn) { a.bubOn = show; a.bub.style.display = show ? 'block' : 'none'; }
      if (show) { const d = px * 1.75; a.bub.style.transform = `translate(${(fx - d / 2).toFixed(1)}px,${(fy - px * 0.52 - d / 2).toFixed(1)}px) scale(${(d / 220).toFixed(3)})`; }
    }
  }
  function placeHero() { camera.updateMatrixWorld(); for (const a of ACT) placeActor(a); }
  function actPlay(a, anim, mood) {
    if (!a.kid) return;
    if (anim && anim !== a.anim) { a.anim = anim; try { a.kid.play(anim); } catch (e) {} }
    if (mood) try { a.kid.setMood(mood); } catch (e) {}
  }
  // Bum + Bean share the walk/cheer/wave animation
  function setHero(anim, mood) { actPlay(A_BUM, anim, mood); actPlay(A_BEAN, anim, mood); }
  function mountActor(a) {
    if (a.kid || !window.KID3D || !a.box || (a === A_MIU && chap !== 1)) return;   // Miu chỉ có ở Chương 1
    try {
      const look = lookOf(a), kind = a === A_MIU ? friendKind() : a.kind;
      a.kid = KID3D.mount(a.box, { kind, look, mood: 'happy', anim: a === A_MIU ? 'wave' : 'idle' });
      a.lk = JSON.stringify(look); a.anim = a === A_MIU ? 'wave' : 'idle';
    } catch (e) { console.warn('W3D actor', a.key, e); a.kid = null; }
  }
  function mountHero() { for (const a of ACT) mountActor(a); }
  function unmountHero() { for (const a of ACT) if (a.kid) { try { a.kid.dispose(); } catch (e) {} a.kid = null; a.anim = ''; a.res = 0; } }

  // ---------- loop + adaptive resolution
  const PR0 = (window.devicePixelRatio || 1) > 1.5 ? 0.81 : 1;
  let prScale = PR0, prev = 0, drawn = 0, covered = false, coverAt = 0, wasBusy = 0;
  const pace = { n: 0, sum: 0, slow: 0, t0: 0, off: false };
  // máy chậm (đa số khung trễ quá 24 ms) thì hạ dần độ nét. Hạ hết mà không nhanh hơn (máy đang tiết kiệm pin, khoá 30 Hz) thì trả lại và thôi.
  function watch(iv) {
    if (pace.off) return;
    if (iv > 250) { pace.n = pace.sum = pace.slow = 0; return; }          // vừa ngừng hoặc vừa khựng một cái, không tính
    pace.n++; pace.sum += iv; if (iv > 24) pace.slow++;
    if (pace.n < 90) return;
    const mean = pace.sum / pace.n, slow = pace.slow > 50; pace.n = pace.sum = pace.slow = 0;
    if (!slow) return;
    if (prScale > 0.62) { if (!pace.t0) pace.t0 = mean; prScale = Math.max(0.61, prScale - 0.19); }
    else { pace.off = true; if (mean < pace.t0 * 0.92) return; prScale = PR0; }
    resize();
  }
  // có bảng (tủ đồ, rương quà, thư viện...) phủ kín bản đồ: đứng hình cho tới khi bảng đóng
  function checkCover(ts) {
    if (ts - coverAt < 300) return covered;
    coverAt = ts;
    const w = host.clientWidth, h = host.clientHeight; let seen = 0;
    for (const [x, y] of [[0.5, 0.5], [0.2, 0.3], [0.8, 0.3], [0.25, 0.8], [0.75, 0.8]]) { const e = document.elementFromPoint(w * x, h * y); if (!e || mapEl.contains(e)) { seen = 1; break; } }
    if (covered !== !seen) {
      covered = !seen;
      for (const a of ACT) if (a.kid && a.kid.sleep) a.kid.sleep(covered || (a === A_MIU && (chap !== 1 || cam.flying)));
    }
    return covered;
  }
  // chỉ có sóng, mây, chìa khoá đung đưa, đảo gợi ý nhún nhảy thì 30 khung/giây là đủ
  const moving = () => walk.on || walk.cheerUntil || cam.flying || !cam.settled || flyAnim || orbFly || trip || (hopI >= 0 && now - hopT < 0.8) || (shakeI >= 0 && now - shakeT < 0.8);
  function frame(ts) {
    if (!active) { raf = 0; return; }
    raf = requestAnimationFrame(frame);
    if (document.hidden) return;
    watch(ts - prev); prev = ts; now = (ts - t0) / 1000;
    const mv = moving(), cov = checkCover(ts); if (mv) wasBusy = ts;
    if (!mv && cov) { last = ts; return; }
    if (ts - wasBusy > 700 && ts - drawn < 28) return;
    const dt = Math.max(0.001, Math.min(0.05, (ts - last) / 1000 || 0.016)); last = drawn = ts;
    try {
      update(now, dt);
      renderer.render(scene, camera);
      layoutSpots(); placeHero();
    } catch (e) { console.warn('W3D frame', e); }
  }
  function resize() {
    const w = host.clientWidth || innerWidth, h = host.clientHeight || innerHeight, dpr = Math.min(2, window.devicePixelRatio || 1) * prScale;
    renderer.setPixelRatio(dpr); renderer.setSize(w, h, false); drawn = 0;
    for (const m of [sparkMat, spark2Mat, spark3Mat]) m.uniforms.uScale.value = h * dpr / (2 * Math.tan(camera.fov * PI / 360));
    if (covered) renderer.render(scene, camera);   // đổi cỡ là canvas bị xoá trắng, mà đang đứng hình
  }
  let small = false;
  function start() {
    if (active) return;
    active = true; last = prev = performance.now(); wasBusy = last; pace.n = pace.sum = pace.slow = 0;
    if (small) { small = false; resize(); }
    raf = requestAnimationFrame(frame);
  }
  function stop() {
    if (covered) for (const a of ACT) if (a.kid && a.kid.sleep) a.kid.sleep(a === A_MIU && chap !== 1);   // đang bị bảng che: đánh thức, nếu không lần chạy sau sẽ đứng hình
    active = covered = false; coverAt = 0; if (raf) cancelAnimationFrame(raf); raf = 0;
    if (renderer && W.ok && !mapEl.classList.contains('on')) { small = true; renderer.setPixelRatio(1); renderer.setSize(2, 2, false); }   // rời bản đồ: trả bộ nhớ màn hình cho bài học
  }


  // Dựng sẵn từ màn chọn bé: vẽ nháp một khung 2x2 đủ ba chương để shader và hình lên card trước, lúc vào bản đồ khỏi khựng
  function warm() {
    if (active || !W.ok || renderer.getContext().isContextLost()) return;
    const cull = [], vis = [ch1G, ch2G, ch3G].map(g => g.visible);
    scene.traverse(o => { if (o.frustumCulled) { o.frustumCulled = false; cull.push(o); } });
    ch1G.visible = ch2G.visible = ch3G.visible = true;
    try { renderer.render(scene, camera); } catch (e) { console.warn('W3D warm', e); }
    cull.forEach(o => { o.frustumCulled = true; }); [ch1G, ch2G, ch3G].forEach((g, i) => { g.visible = vis[i]; });
  }

  // ---------- public API
  W.init = function (el) {
    if (W.ok) return true;
    if (failed || !window.THREE) return false;
    try {
      T = window.THREE; mapEl = el; css();
      host = document.createElement('div'); host.className = 'w3host';
      const bg = el.querySelector('#bgMap'); if (bg && bg.nextSibling) el.insertBefore(host, bg.nextSibling); else el.insertBefore(host, el.firstChild);
      renderer = new T.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' }); renderer.debug.checkShaderErrors = false;
      renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
      host.appendChild(renderer.domElement);
      camera = new T.PerspectiveCamera(34, 1.6, 0.5, 140);
      pv = new T.Vector3();
      kv.p = new T.Vector3(); kv.q = new T.Quaternion(); kv.s = new T.Vector3(); kv.m = new T.Matrix4(); kv.e = new T.Euler(); kv.a = new T.Vector3(); kv.b = new T.Vector3(); kv.c = new T.Vector3();
      build();
      cam.foc = new T.Vector3(); cam.focT = new T.Vector3();
      let prev = host;
      for (const a of ACT) { a.box = document.createElement('div'); a.box.className = 'w3hero w3-' + a.key; prev.after(a.box); prev = a.box; }
      A_MIU.bub = document.createElement('div'); A_MIU.bub.className = 'w3bub'; A_MIU.box.after(A_MIU.bub);
      fit();
      renderer.domElement.addEventListener('webglcontextlost', e => { e.preventDefault(); stop(); });
      renderer.domElement.addEventListener('webglcontextrestored', () => { if (mapEl.classList.contains('on')) start(); });
      document.addEventListener('bum:screen', e => {
        const id = e && e.detail && e.detail.id;
        if (id === 'map' && G.KID !== 'bean') { start(); if (entered) mountHero(); }   // Bean có màn riêng
        else { stop(); unmountHero(); }
      });
      addEventListener('resize', () => { if (W.ok) { fit(); } });
      // warm up shaders once
      update(0, 0.016); renderer.compile(scene, camera);
      W.ok = true;
      if (!mapEl.classList.contains('on')) { stop(); setTimeout(warm, 900); }
      return true;
    } catch (e) {
      console.warn('W3D init failed, using 2D map', e);
      failed = true; W.ok = false;
      try { if (renderer) { renderer.dispose(); renderer.forceContextLoss(); } } catch (e2) {}
      if (host && host.parentNode) host.parentNode.removeChild(host);
      for (const a of ACT) if (a.box && a.box.parentNode) a.box.parentNode.removeChild(a.box);
      if (A_MIU.bub && A_MIU.bub.parentNode) A_MIU.bub.parentNode.removeChild(A_MIU.bub);
      return false;
    }
  };
  W.bindSpots = el => { spotsEl = el; if (W.ok) { layoutSpots(); } };
  // state: {done:[bool x5], next:-1..5, all, rescued, fly: idx|-1}; opt: {at, focus:idx|null, instant}
  function applyVis() {
    if (!ch1G) return;
    const via = c => cam.flying && c - 1 >= Math.min(cam.chFrom, cam.chTo) - 0.01 && c - 1 <= Math.max(cam.chFrom, cam.chTo) + 0.01;
    ch1G.visible = chap === 1 || via(1); ch2G.visible = chap === 2 || via(2); ch3G.visible = chap === 3 || via(3);
    const m = chap === 1 && !cam.flying;
    if (A_MIU.box) A_MIU.box.style.visibility = m ? '' : 'hidden';
    if (A_MIU.bub) A_MIU.bub.style.visibility = m ? '' : 'hidden';
    if (A_MIU.kid && A_MIU.kid.sleep) A_MIU.kid.sleep(!m || covered);
  }
  function setState(s) {
    if (s.done) { st.done = s.done.map(x => x ? 1 : 0); st.next = s.next; st.all = !!s.all; st.rescued = !!s.rescued; }
    if (s.done3) { for (let j = 0; j < NP; j++) st3.done[j] = s.done3[j] ? 1 : 0; st3.next = s.next3 == null ? -1 : s.next3; st3.open = !!s.open3; st3.flown = !!s.flown3; }
    if (s.done2) {
      for (let j = 0; j < 15; j++) st2.done[j] = s.done2[j] ? 1 : 0;
      st2.next = s.next2 == null ? -1 : s.next2; st2.all = !!s.all2;
      st2.beansDays = s.beansDays | 0; st2.beansToday = s.beansToday !== false;
    }
  }
  // state (chapter 1): {done:[x5], next, all, rescued, fly}; (chapter 2): {chap:2, done2:[x15], next2, all2, beansDays, beansToday, fly2}
  // opt: {at, focus, instant}
  W.enter = function (s, opt) {
    if (!W.ok) return;
    opt = opt || {};
    const ch = s.chap === 3 ? 3 : s.chap === 2 ? 2 : 1;
    if (trip) { const f = trip; trip = null; f.done(); }
    orbFly = null;
    if (opt.instant && W.busy && ch === chap) { setState(s); W.setLook((window.G && G.state && G.state.look) || {}); return; }
    setState(s);
    if (s.done) { st.fly = s.fly; st.slotShown = st.done.map((d, i) => d && i !== s.fly ? 1 : 0); st.slotPop = [0, 0, 0, 0, 0]; }
    if (s.done2) for (let j = 0; j < 15; j++) { st2.shown[j] = st2.done[j] && j !== s.fly2 ? 1 : 0; st2.pop[j] = 0; }
    if (s.done3) for (let j = 0; j < NP; j++) { st3.shown[j] = st3.done[j] && j !== s.fly3 ? 1 : 0; st3.pop[j] = 0; }
    let fly = false;
    if (ch !== chap) {
      if (entered && !opt.instant) { cam.flying = true; cam.chFrom = cam.chB; cam.chTo = ch - 1; cam.chT0 = now; fly = true; }
      else { cam.flying = false; cam.chB = ch - 1; }
      chap = ch; setWaterIslands(); applyVis();
    }
    entered = true;
    faceTexSet(st.rescued);
    if (walk.res) { const r = walk.res; walk.res = null; r(false); }
    walk.on = false; walk.cheerUntil = 0; W.busy = false;
    walk.s = walk.from = walk.to = opt.at;
    hintI = -1; flyAnim = null;
    pathC(walk.s, kv.a); dinoP.x = kv.a.x + DINO_OFF[0]; dinoP.z = kv.a.z + DINO_OFF[1]; dinoP.y = kv.a.y;
    A_BEAN.p.x = kv.a.x + BEAN_OFF[0]; A_BEAN.p.z = kv.a.z + BEAN_OFF[1]; A_BEAN.p.y = kv.a.y;
    const look = (window.G && G.state && G.state.look) || {};
    W.setLook(look);
    mountHero(); setHero(opt.instant ? 'idle' : 'wave', 'happy');
    if (!opt.instant) setTimeout(() => { if (!walk.on && !walk.cheerUntil) setHero('idle'); }, 1600);
    cam.follow = null;
    camBlend();
    if (opt.focus != null && !opt.instant && !fly) { standC(opt.focus, cam.foc); cam.foc.y += 0.6; cam.f = 0.92; cam.fT = 0; cam.k = 2.0; }
    else { cam.foc.copy(cam.T0); cam.f = 0; cam.fT = 0; }
    cam.settled = false;
    start();
    update(now, 0.016); layoutSpots(); placeHero();
  };
  function faceTexSet(happy) { if (monsterFace) { monsterFace.material.map = happy ? faceB : faceA; monsterFace.material.needsUpdate = true; } }
  W.setLook = function (look) {
    for (const a of ACT) {
      if (!a.kid) continue;
      const L = a === A_BUM ? (look || {}) : lookOf(a), k = JSON.stringify(L);
      if (k !== a.lk) { a.lk = k; try { a.kid.setLook(L); } catch (e) { console.warn(e); } }
    }
  };
  // walk Bum (Đốm follows) along bridges to land i. opt.lesson: camera dives in; resolves after the cheer.
  W.walkTo = function (i, opt) {
    opt = opt || {};
    if (!W.ok) return Promise.resolve(false);
    if (walk.res) { const r = walk.res; walk.res = null; r(false); }
    const from = walk.s, d = Math.abs(i - from);
    walk.from = from; walk.to = i; walk.t0 = now; walk.lesson = !!opt.lesson;
    walk.dur = d < 1e-3 ? 0.001 : Math.min(opt.lesson ? 2.7 : 3.2, 0.45 + (d > 4 ? 0.3 : 0.62) * d + (chap === 1 && (i === 5 || from === 5) ? 0.5 : 0));
    walk.on = true; walk.cheerUntil = 0;
    if (d > 1e-3) setHero('walk', 'happy');
    W.busy = !!opt.lesson;
    if (opt.lesson) { cam.follow = 'lesson'; cam.foc.copy(cam.T0).lerp(cam.foc, cam.f); cam.fT = 0.85; cam.k = 1.6; }
    else { cam.follow = 'light'; cam.fT = Math.max(cam.fT, 0); }
    return new Promise(res => { walk.res = v => { W.busy = false; if (!opt.lesson) { cam.follow = null; } res(v); }; });
  };
  W.flyKey = function (i) {
    if (!W.ok) return Promise.resolve();
    return new Promise(res => {
      const a = new T.Vector3(ISL[i].x, ISL[i].top + 0.6, ISL[i].z - 0.2), b = slotPos(i, new T.Vector3());
      if (window.G && G.sfx) G.sfx('pop');
      flyAnim = { a, b, t0: now, dur: 1.15, done: () => {
        st.slotShown[i] = 1; st.slotPop[i] = now + 0.45;
        const r = W.project(b); if (window.G && G.burst) G.burst(r.x, r.y);
        res(r);
      } };
    });
  };
  // chapter 2: plant the flag on island j with a pop + star burst
  W.popFlag = function (j) {
    if (!W.ok || chap !== 2) return Promise.resolve();
    st2.shown[j] = 1; st2.pop[j] = now; hopI = j; hopT = now;
    if (window.G && G.sfx) { G.sfx('pop'); setTimeout(() => G.sfx('star'), 250); }
    const N = N2[j], r = W.project(new T.Vector3(N.x + N.r * 0.62, 1.2, N.z + N.r * 0.25));
    if (window.G && G.burst) G.burst(r.x, r.y);
    return new Promise(res => setTimeout(() => res(r), 650));
  };
  W.chapter = () => chap;
  W.flying = () => cam.flying;
  W.ch2Ids = () => N2.slice(0, 15).map(n => n.id);
  W.project = function (v) { camera.updateMatrixWorld(); pv.copy(v).project(camera); return { x: (pv.x + 1) * host.clientWidth / 2, y: (1 - pv.y) * host.clientHeight / 2 }; };
  W.hint = i => { hintI = i; };
  W.shake = i => { shakeI = i; shakeT = now; };
  W.where = () => walk.s;
  W.debug = () => ({ f: cam.f, fT: cam.fT, k: cam.k, T0: cam.T0 && cam.T0.toArray(), D0: cam.D0, foc: cam.foc && cam.foc.toArray(), active, w: host && host.clientWidth, h: host && host.clientHeight, s: walk.s });
  W.isActive = () => active;
  W.stats = () => renderer ? { calls: renderer.info.render.calls, tris: renderer.info.render.triangles, geos: renderer.info.memory.geometries, tex: renderer.info.memory.textures, pr: renderer.getPixelRatio() } : null;
})();


// ===== Bum Giải Cứu Em — Phần thưởng: rương báu sau mỗi bài, Tủ đồ (mua đồ bằng ⭐), giới hạn giờ chơi =====
// Script thường. Dựa trên: G (core.js), KID3D (kid3d.js, look.hat/cape/pet/aura), sự kiện 'bum:screen' + 'bum:reward' của shell.
(function () {
  const G = window.G; if (!G) return;
  const S = G.state;

  // ---------- danh mục đồ (thiết kế riêng) ----------
  const CAT = [
    { slot: 'hat', id: 'cap', name: 'Mũ lưỡi trai', price: 3, emoji: '🧢' },
    { slot: 'hat', id: 'wreath', name: 'Vòng hoa', price: 4, emoji: '🌸' },
    { slot: 'hat', id: 'dinohat', name: 'Mũ khủng long', price: 6, emoji: '🦖' },
    { slot: 'hat', id: 'pilot', name: 'Mũ phi công', price: 8, emoji: '🥽' },
    { slot: 'hat', id: 'wizard', name: 'Mũ phù thuỷ sao', price: 10, emoji: '🧙' },
    { slot: 'hat', id: 'crown', name: 'Vương miện', price: 12, emoji: '👑' },
    { slot: 'cape', id: 'red', name: 'Áo choàng đỏ', price: 5, emoji: '🟥' },
    { slot: 'cape', id: 'bluestar', name: 'Áo choàng sao xanh', price: 7, emoji: '🌟' },
    { slot: 'cape', id: 'rainbow', name: 'Áo choàng cầu vồng', price: 11, emoji: '🌈' },
    { slot: 'cape', id: 'gold', name: 'Áo choàng vàng', price: 15, emoji: '✨' },
    { slot: 'pet', id: 'bunny', name: 'Thỏ bông', price: 7, emoji: '🐰' },
    { slot: 'pet', id: 'cloudpup', name: 'Cún mây', price: 8, emoji: '🐶' },
    { slot: 'pet', id: 'babydino', name: 'Khủng long con', price: 9, emoji: '🦕' },
    { slot: 'pet', id: 'starbird', name: 'Chim sao', price: 10, emoji: '🐤' },
    { slot: 'aura', id: 'bubbles', name: 'Bong bóng', price: 6, emoji: '🫧' },
    { slot: 'aura', id: 'sparkle', name: 'Sao lấp lánh', price: 13, emoji: '💫' },
  ];
  const SLOTS = [{ id: 'hat', icon: '👑' }, { id: 'cape', icon: '🦸' }, { id: 'pet', icon: '🐾' }, { id: 'aura', icon: '✨' }];
  const BONUS = 3;
  const key = it => it.slot + ':' + it.id;
  const num = n => G.NUM[n] || String(n);
  const T_ = {
    open: 'Mở rương nào!', tap: 'Chạm vào rương đi con!', got: it => `Con được ${it.name}!`, bonus: `Con được thêm ${num(BONUS)} ngôi sao!`,
    tryOn: 'Mặc thử nào!', shop: 'Tủ đồ đây! Con chọn đồ con thích nhé.', price: p => `Cái này giá ${num(p)} sao.`,
    buy: 'Của con rồi!', need: 'Con cần thêm sao nhé. Học bài để có thêm sao!', on: 'Mặc vào!', off: 'Cởi ra!', owned: 'Đồ của con đây!',
    rest: h => `${h} nghỉ mắt nhé!`, rest2: 'Mắt con mệt rồi. Mình nghỉ một chút, mai chơi tiếp nhé!', rest3: 'Hẹn gặp lại con nhé!', restBoth: 'Hai anh em nghỉ mắt nhé!', bye: 'Chơi tiếp nào!',
  };
  G.addPhrases(() => {
    const out = [T_.open, T_.tap, T_.bonus, T_.tryOn, T_.shop, T_.buy, T_.need, T_.on, T_.off, T_.owned, T_.rest('Bum'), T_.restBoth, T_.rest2, T_.rest3, T_.bye];
    for (const it of CAT) { out.push(it.name, T_.got(it)); }
    for (const p of new Set(CAT.map(c => c.price))) out.push(T_.price(p));
    return out;
  });
  G.SHOP = { CAT };

  // ---------- trạng thái ----------
  const owned = () => new Set(G.LS.get('owned', []));
  const setOwned = s => G.LS.set('owned', [...s]);
  const look = () => (S.look = S.look || {});
  const sibLook = () => (S.sibLook = (S.sibLook && typeof S.sibLook === 'object') ? S.sibLook : {});
  const lookOf = who => who === 'bean' ? sibLook() : look();
  const solo = () => G.KID === 'bean';          // Bean có tủ riêng, chỉ mặc cho mình; 'bum' trong file này là nhân vật chính
  const kindOf = who => who === 'bean' ? 'sibling' : 'hero';
  const has3D = () => !!(window.THREE && window.KID3D && KID3D.version >= 2);
  const $ = s => document.querySelector(s);
  const wait = ms => new Promise(r => setTimeout(r, ms));
  let curScreen = 'splash';
  function starsChanged() { G.save(); try { document.dispatchEvent(new CustomEvent('g-stars')); } catch (e) {} updateBtn(); }
  function lookChanged() {
    G.save();
    try { document.dispatchEvent(new CustomEvent('bum:look', { detail: { look: S.look } })); } catch (e) {}
    try { if (G.CITY && G.CITY.on) G.CITY.people(); else if ($('#map') && $('#map').classList.contains('on') && window.__shell && __shell.goMap) __shell.goMap({ instant: true }); } catch (e) {}
  }

  // ---------- ảnh nhỏ cho thẻ đồ (render 3D một lần, có emoji dự phòng) ----------
  let THUMBS = null, thumbP = null;
  function loadThumbs() {
    if (THUMBS || thumbP || !has3D() || !KID3D.thumbs) return thumbP;
    thumbP = KID3D.thumbs(CAT.map(c => ({ slot: c.slot, id: c.id })), 220).then(t => { THUMBS = t; document.querySelectorAll('[data-thumb]').forEach(fillThumb); if (shop) drawGrid(); return t; }).catch(() => null);
    return thumbP;
  }
  function thumbHTML(it, cls = '') { return `<span class="sh-th ${cls}" data-thumb="${key(it)}">${THUMBS && THUMBS[key(it)] ? `<img src="${THUMBS[key(it)]}" alt="">` : `<i>${it.emoji}</i>`}</span>`; }
  function fillThumb(el) { const k = el.dataset.thumb; if (THUMBS && THUMBS[k]) el.innerHTML = `<img src="${THUMBS[k]}" alt="">`; }

  // ---------- 2D dự phòng cho nhân vật ----------
  function hero2D(el, lk, mood, kind) {
    let h = '';
    try { if (window.ART) h = kind === 'sibling' ? (ART.sibling ? ART.sibling({ mood }) : '') : (ART.hero ? ART.hero(lk, { mood }) : ''); } catch (e) {}
    const acc = CAT.filter(c => lk && lk[c.slot] === c.id).map(c => `<span class="sh-acc2d sh-acc-${c.slot}">${c.emoji}</span>`).join('');
    el.innerHTML = `<div class="sh-2d">${h || `<div style="font-size:190px;line-height:1">${kind === 'sibling' ? '👶' : '🧒'}</div>`}${acc}</div>`;
    return { setLook: l => hero2D(el, l, mood, kind), setMood() {}, play() {}, turnTo() {}, dispose() { el.innerHTML = ''; } };
  }
  function mountHero(el, lk, mood = 'happy', anim = 'idle', zoom = 1.1, kind = 'hero') {
    if (has3D()) { try { return KID3D.mount(el, { kind, look: lk, mood, anim, zoom }); } catch (e) { console.warn(e); } }
    return hero2D(el, lk, mood, kind);
  }

  // ---------- CSS ----------
  const CSS = `
.sh-btn{position:fixed;z-index:20;width:88px;height:88px;border-radius:50%;background:linear-gradient(#fff6d6,#ffd23f);box-shadow:0 5px 0 rgba(0,0,0,.2),0 0 0 5px #fff inset;font-size:46px;display:none;align-items:center;justify-content:center;border:4px solid #2b2140;cursor:pointer;padding:0}
.sh-btn.on{display:flex}.sh-btn:active{transform:translateY(3px)}
.sh-btn.can{animation:shWig 2.4s ease-in-out infinite}
.sh-btn.can::after{content:"";position:absolute;right:-4px;top:-4px;width:26px;height:26px;border-radius:50%;background:#ff4d5e;border:4px solid #fff;animation:shPulse 1s ease-in-out infinite}
@keyframes shWig{0%,70%,100%{transform:rotate(0)}75%{transform:rotate(-14deg) scale(1.08)}85%{transform:rotate(12deg) scale(1.08)}93%{transform:rotate(-6deg)}}
@keyframes shPulse{50%{transform:scale(1.25)}}
.sh-ov{position:fixed;inset:0;z-index:82;display:none;overflow:hidden;font-family:inherit;user-select:none;-webkit-user-select:none;touch-action:none}
.sh-ov.on{display:block}
.sh-x{position:absolute;left:18px;top:14px;width:96px;height:96px;border-radius:50%;background:#fffaf0;border:5px solid #2b2140;box-shadow:0 6px 0 rgba(0,0,0,.25);font-size:46px;z-index:5;display:flex;align-items:center;justify-content:center;padding:0}
.sh-x:active,.sh-go:active,.sh-card:active,.sh-tab:active,.sh-buy:active{transform:translateY(4px)}
.sh-pill{position:absolute;top:18px;right:22px;z-index:5;background:rgba(255,250,240,.95);border:5px solid #2b2140;border-radius:999px;padding:6px 26px;font-size:42px;font-weight:900;box-shadow:0 6px 0 rgba(0,0,0,.2);display:flex;align-items:center;gap:8px;color:#2b2140}
.sh-pill.shake{animation:shShake .5s}
.sh-pill.bump b{display:inline-block;animation:shBump .5s}
@keyframes shShake{20%,60%{transform:translateX(-12px)}40%,80%{transform:translateX(12px)}}
@keyframes shBump{40%{transform:scale(1.6);color:#ff4d5e}}
/* shop */
#shShop{background:radial-gradient(circle at 24% 62%,#fff4c4 0,#ffd9ec 34%,transparent 60%),linear-gradient(160deg,#c7b5ff,#ffc4dd 55%,#ffe2a8)}
#shShop .sh-stage{position:absolute;left:0;top:70px;width:44%;bottom:0}
#shShop .sh-pod{position:absolute;left:12%;right:12%;bottom:118px;height:86px;border-radius:50%;background:radial-gradient(#fff 0,#ffeaa0 45%,#f5b93c 70%);border:5px solid #2b2140;box-shadow:0 12px 0 #c9861d}
#shShop .sh-spot{position:absolute;left:8%;right:8%;top:-40px;bottom:60px;background:conic-gradient(from 180deg at 50% 0,transparent 160deg,rgba(255,255,255,.55) 172deg,rgba(255,255,255,.55) 188deg,transparent 200deg);pointer-events:none}
#shShop .sh-hero{position:absolute;left:0;right:0;top:0;bottom:140px}
#shShop .sh-hint{position:absolute;left:50%;bottom:4px;transform:translateX(-50%);font-size:40px;opacity:.75;animation:shSw 2s ease-in-out infinite;pointer-events:none}
@keyframes shSw{50%{transform:translateX(-30%)}}
.sh-buy{position:absolute;left:50%;bottom:14px;transform:translateX(-50%);z-index:4;display:none;align-items:center;gap:10px;padding:14px 34px;border-radius:999px;font-size:48px;font-weight:900;color:#fff;background:linear-gradient(#8ff06e,#3fbf3a);border:6px solid #2b2140;box-shadow:0 8px 0 #24802a;text-shadow:0 3px 0 rgba(0,0,0,.25);white-space:nowrap}
.sh-buy.on{display:flex;animation:shBuyIn .45s cubic-bezier(.3,1.7,.5,1),shBreath 1.3s ease-in-out .45s infinite}
.sh-buy.poor{background:linear-gradient(#d9d4e3,#a99fbd);box-shadow:0 8px 0 #7a7091;animation:shBuyIn .45s cubic-bezier(.3,1.7,.5,1)}
@keyframes shBuyIn{from{transform:translateX(-50%) scale(0)}}
@keyframes shBreath{50%{transform:translateX(-50%) scale(1.08)}}
#shShop .sh-right{position:absolute;left:45%;right:18px;top:110px;bottom:18px;display:flex;flex-direction:column;gap:14px}
.sh-tabs{display:flex;gap:14px}
.sh-tab img{max-height:88px;max-width:88%}.sh-tab{flex:1;height:104px;border-radius:28px;background:rgba(255,250,240,.7);border:5px solid transparent;font-size:58px;display:flex;align-items:center;justify-content:center;box-shadow:0 6px 0 rgba(0,0,0,.12);padding:0}
.sh-tab.sel{background:#fffaf0;border-color:#2b2140;box-shadow:0 6px 0 #2b2140;transform:translateY(-4px)}
.sh-grid{flex:1;display:grid;grid-template-columns:repeat(3,1fr);grid-auto-rows:minmax(0,1fr);gap:16px;background:rgba(255,250,240,.55);border-radius:34px;padding:16px;border:5px solid rgba(43,33,64,.18)}
.sh-card{position:relative;border-radius:26px;background:#fff;border:5px solid #2b2140;box-shadow:0 7px 0 rgba(43,33,64,.35);display:flex;align-items:center;justify-content:center;padding:0;overflow:visible;min-height:0}
.sh-card .sh-th{position:absolute;inset:6px 6px 40px 6px;display:flex;align-items:center;justify-content:center}
.sh-th img{max-width:100%;max-height:100%;filter:drop-shadow(0 4px 0 rgba(43,33,64,.18))}
.sh-th i{font-style:normal;font-size:84px;line-height:1}
.sh-card .sh-pr{position:absolute;left:50%;bottom:-14px;transform:translateX(-50%);background:#fffaf0;border:4px solid #2b2140;border-radius:999px;padding:2px 14px;font-size:30px;font-weight:900;white-space:nowrap;color:#2b2140}
.sh-card.poor .sh-pr{background:#e6e0ee;color:#7a7091}
.sh-card.own .sh-pr{display:none}
.sh-card.own::after{content:"✓";position:absolute;right:-12px;top:-12px;width:48px;height:48px;border-radius:50%;background:#5cc54a;color:#fff;border:4px solid #2b2140;font-size:30px;font-weight:900;display:flex;align-items:center;justify-content:center}
.sh-card.eq{background:radial-gradient(#fff8d4,#ffe27a);box-shadow:0 0 0 6px #ffd23f,0 7px 0 rgba(43,33,64,.35)}
.sh-card.eq::before{content:"👕";position:absolute;left:-12px;top:-12px;font-size:40px}
.sh-card.try{border-color:#ff7aa2;box-shadow:0 0 0 6px #ff7aa2,0 7px 0 rgba(43,33,64,.35);animation:shTry .9s ease-in-out infinite}
@keyframes shTry{50%{transform:scale(1.04) rotate(-1.5deg)}}
.sh-2d{position:relative;width:100%;height:100%;display:flex;align-items:flex-end;justify-content:center}
.sh-2d svg{height:92%;width:auto}
.sh-acc2d{position:absolute;font-size:90px;line-height:1}
.sh-acc-hat{top:0;left:50%;transform:translateX(-50%)}.sh-acc-cape{left:14%;bottom:20%}.sh-acc-pet{right:6%;bottom:0}.sh-acc-aura{right:20%;top:12%}
/* chest */
#shChest{background:radial-gradient(circle at 50% 58%,#7b5cff 0,#3a2a78 45%,#1d1540 100%)}
#shChest canvas{position:absolute;inset:0;width:100%;height:100%}
#shChest .sh-tw,#shRest .sh-tw{position:absolute;color:#fff;font-size:26px;animation:shTw 2s ease-in-out infinite;pointer-events:none}
@keyframes shTw{50%{opacity:.2;transform:scale(.6)}}
#shChest .sh-emo{position:absolute;left:50%;top:56%;transform:translate(-50%,-50%);font-size:260px;line-height:1;animation:shWob 1.1s ease-in-out infinite}
@keyframes shWob{0%,60%,100%{transform:translate(-50%,-50%) rotate(0)}70%{transform:translate(-50%,-50%) rotate(-8deg) scale(1.05)}85%{transform:translate(-50%,-50%) rotate(8deg) scale(1.05)}}
.sh-hand{position:absolute;left:58%;top:62%;font-size:96px;pointer-events:none;animation:shHand .8s ease-in-out infinite;z-index:3;filter:drop-shadow(0 4px 0 rgba(0,0,0,.3))}
@keyframes shHand{50%{transform:translate(-16px,-20px)}}
.sh-prize{position:absolute;left:50%;top:48%;width:380px;height:380px;margin:-190px 0 0 -190px;z-index:4;pointer-events:none;display:flex;align-items:center;justify-content:center;opacity:0}
.sh-prize .sh-halo{position:absolute;inset:-90px;border-radius:50%;background:radial-gradient(rgba(255,246,190,.95) 0,rgba(255,210,63,.55) 35%,transparent 68%);animation:shHalo 1.4s ease-in-out infinite}
.sh-prize .sh-th{position:relative;width:100%;height:100%;display:flex;align-items:center;justify-content:center}
.sh-prize .sh-th i{font-size:200px}
@keyframes shHalo{50%{transform:scale(1.12)}}
.sh-prize.up{animation:shUp 1.1s cubic-bezier(.2,1.5,.4,1) forwards}
@keyframes shUp{0%{opacity:0;transform:translateY(160px) scale(.1) rotate(-200deg)}60%{opacity:1}100%{opacity:1;transform:translateY(-40px) scale(1) rotate(0)}}
.sh-name{position:absolute;left:50%;top:3%;transform:translateX(-50%);z-index:5;background:linear-gradient(#fff6c9,#ffd23f);border:6px solid #2b2140;border-radius:999px;padding:8px 40px;font-size:52px;font-weight:900;color:#2b2140;white-space:nowrap;box-shadow:0 8px 0 rgba(0,0,0,.3);display:none}
.sh-name.on{display:block;animation:badgeIn2 .6s cubic-bezier(.3,1.7,.5,1)}
@keyframes badgeIn2{from{transform:translateX(-50%) scale(0) rotate(-12deg)}}
.sh-bum{position:absolute;left:50%;top:19%;width:620px;height:610px;margin-left:-310px;opacity:0;transition:opacity .5s;z-index:3}
.sh-bum.on{opacity:1}
.sh-duo{position:absolute;left:50%;top:19%;width:900px;height:610px;margin-left:-450px;z-index:3;opacity:0;transition:opacity .5s}
.sh-duo.on{opacity:1}
.sh-duo .sh-k{position:absolute;bottom:0}
.sh-duo .sh-k.b{left:0;width:500px;height:610px}.sh-duo .sh-k.e{right:0;width:420px;height:500px}
.sh-who{position:absolute;left:50%;top:0;transform:translateX(-50%);z-index:4;display:flex;gap:10px;background:rgba(255,250,240,.75);border-radius:999px;padding:6px;border:4px solid rgba(43,33,64,.2)}
.sh-who button{height:72px;min-width:132px;border-radius:999px;font-size:26px;font-weight:900;color:#5a4a78;background:transparent;display:flex;align-items:center;gap:6px;padding:0 16px;border:4px solid transparent}
.sh-who button b{font-size:40px}
.sh-who button.sel{background:#fffaf0;border-color:#2b2140;color:#2b2140;box-shadow:0 5px 0 #2b2140}
.sh-tab.off{display:none}
.sh-go{position:absolute;right:30px;bottom:30px;z-index:6;width:150px;height:150px;border-radius:50%;font-size:80px;color:#fff;background:linear-gradient(#8ff06e,#3fbf3a);border:7px solid #2b2140;box-shadow:0 9px 0 #24802a;display:none;align-items:center;justify-content:center;padding:0}
.sh-go.on{display:flex;animation:shBuyIn2 .5s cubic-bezier(.3,1.7,.5,1),shPulse 1.2s ease-in-out .5s infinite}
@keyframes shBuyIn2{from{transform:scale(0)}}
.sh-conf{position:absolute;top:-30px;width:16px;height:24px;border-radius:4px;z-index:6;pointer-events:none;animation:shFall linear forwards}
@keyframes shFall{to{transform:translate(var(--dx),110vh) rotate(var(--r))}}
.sh-flash{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none;z-index:7}
.sh-flash.go{animation:shFlash .6s ease-out}
@keyframes shFlash{15%{opacity:.85}100%{opacity:0}}
.sh-fly{position:absolute;z-index:6;width:220px;height:220px;pointer-events:none;transition:all .8s cubic-bezier(.5,-.3,.6,1)}
/* rest */
#shRest{z-index:89;background:linear-gradient(#2b2a6b,#5b4bb0 55%,#9a7ad6)}
#shRest .sh-moon{position:absolute;right:13%;top:9%;width:150px;height:150px;border-radius:50%;background:#fff3b0;box-shadow:0 0 60px 20px rgba(255,243,176,.45),inset -26px -8px 0 #f3d65e}
#shRest .sh-cloud{position:absolute;height:70px;border-radius:999px;background:rgba(255,255,255,.85);animation:shCl 18s linear infinite}
#shRest .sh-cloud::before,#shRest .sh-cloud::after{content:"";position:absolute;background:inherit;border-radius:50%}
#shRest .sh-cloud::before{width:90px;height:90px;left:22%;top:-45px}#shRest .sh-cloud::after{width:66px;height:66px;left:52%;top:-30px}
@keyframes shCl{from{transform:translateX(-30vw)}to{transform:translateX(130vw)}}
#shRest .sh-rt{position:absolute;left:50%;top:6%;transform:translateX(-50%);font-size:54px;font-weight:900;color:#fff;text-shadow:0 5px 0 #2b2140,0 0 30px rgba(255,255,255,.4);white-space:nowrap}
#shRest .sh-duo{top:16%;opacity:1}
#shRest .sh-zz{position:absolute;left:58%;top:26%;font-size:70px;color:#fff;animation:shZz 2.6s ease-in-out infinite;pointer-events:none;z-index:4}
@keyframes shZz{0%{opacity:0;transform:translate(0,30px) scale(.5)}40%{opacity:1}100%{opacity:0;transform:translate(60px,-90px) scale(1.2)}}
#shRest .sh-bed{position:absolute;left:50%;bottom:-60px;width:760px;height:200px;margin-left:-380px;border-radius:50%;background:radial-gradient(#a8e4ff,#6fb7e8);border:6px solid #2b2140;opacity:.9}
.sh-lock{position:absolute;right:26px;bottom:26px;z-index:6;display:flex;flex-direction:column;align-items:center;gap:6px;color:#fff;font-size:18px;font-weight:800;opacity:.85}
.sh-hold{width:118px;height:118px;border-radius:50%;background:#fffaf0;border:6px solid #ffd23f;font-size:52px;position:relative;overflow:hidden;isolation:isolate;padding:0;box-shadow:0 7px 0 rgba(0,0,0,.3)}
.sh-hold i{position:absolute;left:0;bottom:0;width:100%;height:0;background:linear-gradient(#ffe07a,#ffd23f);z-index:-1;pointer-events:none}
.sh-kid{position:absolute;left:24px;bottom:24px;z-index:6;height:76px;padding:0 26px;border-radius:40px;background:#fffaf0;border:5px solid #2b2140;font-size:28px;font-weight:900;color:#2b2140}
/* parent setting */
#shLimit .sh-used{font-size:18px;opacity:.7;margin-top:6px}
`;

  // ---------- nút Tủ đồ trên bản đồ ----------
  let btn = null;
  function canAfford() { const o = owned(); return CAT.some(c => !o.has(key(c)) && c.price <= S.stars); }
  function placeBtn() {
    if (!btn) return;
    const on = curScreen === 'map' && !!$('#map') && $('#map').classList.contains('on') && !$('.sh-ov.on');
    btn.classList.toggle('on', on);
    if (!on) return;
    const tc = $('#toCreator'); let x = 124, y = 14;
    if (tc) { const r = tc.getBoundingClientRect(); if (!r.width || solo()) x = 18; else { x = r.right + 16; y = r.top + (r.height - 88) / 2; } }
    // không đè lên ô sao/chìa
    const pill = $('#map .pill'); if (pill) { const r = pill.getBoundingClientRect(); if (r.width && x + 88 > r.left - 6 && x < r.right && y < r.bottom) y = r.bottom + 12; }
    btn.style.left = x + 'px'; btn.style.top = Math.max(6, y) + 'px';
    updateBtn();
  }
  function updateBtn() { if (btn) btn.classList.toggle('can', canAfford()); const p = $('#shShop .sh-pill b'); if (p) p.textContent = S.stars; }

  // ---------- TỦ ĐỒ ----------
  let shop = null;
  function openShop() {
    G.sfx('tap'); loadThumbs();
    const ov = $('#shShop');
    const st = { who: 'bum', slot: 'hat', trial: Object.assign({}, look()), sel: null, hero: null };
    shop = st;
    ov.innerHTML = `<button class="sh-x" aria-label="Đóng">✖</button><div class="sh-pill">⭐ <b>${S.stars}</b></div>
      <div class="sh-stage"><div class="sh-spot"></div><div class="sh-pod"></div><div class="sh-hero"></div><button class="sh-buy"></button>
        <div class="sh-who"><button data-w="bum"><b>👦</b>${esc(S.heroName)}</button><button data-w="bean"><b>🧒</b>${esc(S.sibName)}</button></div></div>
      <div class="sh-right"><div class="sh-tabs">${SLOTS.map(s => `<button class="sh-tab" data-s="${s.id}">${tabIcon(s)}</button>`).join('')}</div><div class="sh-grid"></div></div>`;
    ov.querySelector('.sh-who').style.display = solo() ? 'none' : '';
    ov.classList.add('on'); placeBtn();
    st.hero = mountHero(ov.querySelector('.sh-hero'), st.trial, 'happy', 'idle', solo() ? 1.3 : 1.1);
    drawGrid();
    ov.querySelector('.sh-x').onclick = closeShop;
    ov.querySelector('.sh-tabs').onclick = e => { const b = e.target.closest('.sh-tab'); if (!b) return; G.sfx('tap'); st.slot = b.dataset.s; st.sel = null; drawGrid(); };
    ov.querySelector('.sh-grid').onclick = e => { const b = e.target.closest('.sh-card'); if (b) tapCard(CAT.find(c => key(c) === b.dataset.k)); };
    ov.querySelector('.sh-buy').onclick = buy;
    ov.querySelector('.sh-who').onclick = e => { const b = e.target.closest('button'); if (b) setWho(b.dataset.w); };
    G.say(T_.shop);
  }
  function esc(t) { return String(t || '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
  function setWho(w) {
    const st = shop; if (!st || st.who === w) return; G.sfx('tap');
    st.who = w; st.sel = null; st.trial = Object.assign({}, lookOf(w));
    if (w === 'bean' && st.slot === 'pet') st.slot = 'hat';
    clearTimeout(st.t); try { st.hero.dispose(); } catch (e) {}
    const el = $('#shShop .sh-hero'); el.innerHTML = '';
    st.hero = mountHero(el, st.trial, 'cheer', 'cheer', w === 'bean' ? 1.3 : 1.1, kindOf(w));
    st.t = setTimeout(() => { if (shop !== st) return; st.hero.play('idle'); st.hero.setMood('happy'); }, 1400);
    drawGrid(); G.say(w === 'bean' ? S.sibName : S.heroName);
  }
  const TABREP = { hat: 'hat:crown', cape: 'cape:red', pet: 'pet:babydino', aura: 'aura:sparkle' };
  function tabIcon(s) { const k = TABREP[s.id]; return THUMBS && THUMBS[k] ? `<img src="${THUMBS[k]}" alt="">` : s.icon; }
  function drawGrid() {
    const st = shop, ov = $('#shShop'), o = owned(), L = lookOf(st.who);
    ov.querySelectorAll('.sh-who button').forEach(b => b.classList.toggle('sel', b.dataset.w === st.who));
    ov.querySelectorAll('.sh-tab').forEach(b => { b.classList.toggle('sel', b.dataset.s === st.slot); b.classList.toggle('off', st.who === 'bean' && b.dataset.s === 'pet'); if (THUMBS && !b.querySelector('img')) b.innerHTML = tabIcon(SLOTS.find(s => s.id === b.dataset.s)); });
    ov.querySelector('.sh-grid').innerHTML = CAT.filter(c => c.slot === st.slot).map(c => {
      const k = key(c), own = o.has(k), eq = own && L[c.slot] === c.id, tr = st.sel === k && !own;
      return `<button class="sh-card ${own ? 'own' : ''} ${eq ? 'eq' : ''} ${tr ? 'try' : ''} ${!own && c.price > S.stars ? 'poor' : ''}" data-k="${k}" aria-label="${c.name}">${thumbHTML(c)}<span class="sh-pr">⭐${c.price}</span></button>`;
    }).join('');
    const sel = CAT.find(c => key(c) === st.sel), bb = ov.querySelector('.sh-buy');
    if (sel && !o.has(key(sel))) {
      const poor = sel.price > S.stars;
      bb.className = 'sh-buy on' + (poor ? ' poor' : '');
      bb.innerHTML = poor ? `⭐${sel.price} 🔒` : `🛍️ ⭐${sel.price}`;
    } else bb.className = 'sh-buy';
    ov.querySelector('.sh-pill b').textContent = S.stars;
  }
  function showOn(st, slot) {
    st.hero.setLook(st.trial);
    st.hero.setMood('cheer'); st.hero.play(slot === 'cape' ? 'idle' : 'spin');
    if (slot === 'cape') { st.hero.turnTo && st.hero.turnTo(Math.PI * 0.85); setTimeout(() => shop === st && st.hero.turnTo && st.hero.turnTo(0), 1900); }
    clearTimeout(st.t); st.t = setTimeout(() => { if (shop !== st) return; st.hero.play('idle'); st.hero.setMood('happy'); }, 1600);
  }
  function tapCard(it) {
    if (!it) return; const st = shop; G.sfx('pop');
    const k = key(it), o = owned(), L = lookOf(st.who);
    if (o.has(k)) {
      const on = L[it.slot] !== it.id;
      L[it.slot] = on ? it.id : null; st.trial = Object.assign({}, L); st.sel = null; lookChanged();
      showOn(st, it.slot); drawGrid(); G.say(on ? [it.name, T_.on] : T_.off);
    } else {
      st.trial = Object.assign({}, L, { [it.slot]: it.id }); st.sel = k;
      showOn(st, it.slot); drawGrid(); G.say([it.name, T_.price(it.price)]);
    }
  }
  function buy() {
    const st = shop, it = CAT.find(c => key(c) === st.sel); if (!it) return;
    const pill = $('#shShop .sh-pill');
    if (it.price > S.stars) { G.sfx('wrong'); pill.classList.remove('shake'); void pill.offsetWidth; pill.classList.add('shake'); G.say(T_.need); return; }
    S.stars -= it.price; const o = owned(); o.add(key(it)); setOwned(o);
    lookOf(st.who)[it.slot] = it.id; st.trial = Object.assign({}, lookOf(st.who)); st.sel = null;
    starsChanged(); lookChanged();
    pill.classList.remove('bump'); void pill.offsetWidth; pill.classList.add('bump');
    G.sfx('win'); confetti($('#shShop'), 70);
    const r = $('#shShop .sh-hero').getBoundingClientRect(); G.burst(r.left + r.width / 2, r.top + r.height * 0.35);
    st.hero.setLook(st.trial); st.hero.setMood('cheer'); st.hero.play('cheer');
    clearTimeout(st.t); st.t = setTimeout(() => { if (shop !== st) return; st.hero.play('idle'); st.hero.setMood('happy'); }, 2600);
    drawGrid(); G.say([T_.buy, G.PRAISE[Math.floor(Math.random() * G.PRAISE.length)]]);
  }
  function closeShop() {
    const st = shop; if (!st) return; G.sfx('tap'); G.stop();
    clearTimeout(st.t); try { st.hero && st.hero.dispose(); } catch (e) {}
    shop = null; const ov = $('#shShop'); ov.classList.remove('on'); ov.innerHTML = '';
    lookChanged(); placeBtn(); checkRest();
  }

  // ---------- giấy màu ----------
  function confetti(host, n = 80) {
    const cols = ['#ff4d5e', '#ffd23f', '#5cc54a', '#3fa9f5', '#ff7aa2', '#b48bff', '#ffffff'];
    for (let i = 0; i < n; i++) {
      const c = document.createElement('div'); c.className = 'sh-conf';
      c.style.left = Math.random() * 100 + '%'; c.style.background = cols[i % cols.length];
      c.style.setProperty('--dx', (Math.random() * 200 - 100) + 'px'); c.style.setProperty('--r', (Math.random() * 1080 - 540) + 'deg');
      c.style.animationDuration = (1.8 + Math.random() * 1.8) + 's'; c.style.animationDelay = Math.random() * 0.5 + 's';
      host.appendChild(c); setTimeout(() => c.remove(), 4400);
    }
  }

  // ---------- RƯƠNG BÁU (3D) ----------
  function pickPrize() {
    const o = owned(), left = CAT.filter(c => !o.has(key(c)));
    if (!left.length) return null;
    const w = left.map(c => 1 / Math.pow(c.price, 1.6)), tot = w.reduce((a, b) => a + b, 0);
    let r = Math.random() * tot;
    for (let i = 0; i < left.length; i++) { r -= w[i]; if (r <= 0) return left[i]; }
    return left[0];
  }
  function chestScene(host) {
    const T = window.THREE; if (!T) return null;
    let R; try { R = new T.WebGLRenderer({ antialias: true, alpha: true }); } catch (e) { return null; }
    R.setPixelRatio(Math.min(2, devicePixelRatio || 1)); R.setClearColor(0, 0);
    host.appendChild(R.domElement);
    const scene = new T.Scene(), cam = new T.PerspectiveCamera(34, 1, 0.1, 60);
    scene.add(new T.HemisphereLight(0xffffff, 0x8a74d0, 1.6));
    const dl = new T.DirectionalLight(0xffffff, 2); dl.position.set(3, 5, 6); scene.add(dl);
    const glowL = new T.PointLight(0xffd23f, 0, 6); glowL.position.set(0, 1.05, -0.15); scene.add(glowL);
    const disp = [];
    const gd = new T.DataTexture(new Uint8Array([150, 150, 150, 255, 210, 210, 210, 255, 255, 255, 255, 255]), 3, 1, T.RGBAFormat); gd.minFilter = gd.magFilter = T.NearestFilter; gd.needsUpdate = true; disp.push(gd);
    const mats = {};
    const M = (c, ex) => { const k = c + (ex ? JSON.stringify(Object.keys(ex)) : ''); if (!mats[k]) { mats[k] = new T.MeshToonMaterial(Object.assign({ color: new T.Color(c), gradientMap: gd }, ex || {})); disp.push(mats[k]); } return mats[k]; };
    const hull = new T.MeshBasicMaterial({ color: 0x2b2140, side: T.BackSide }); disp.push(hull);
    const add = (par, g, m, p, o) => { o = o || {}; disp.push(g); const me = new T.Mesh(g, m); if (p) me.position.set(p[0], p[1], p[2]); if (o.rot) me.rotation.set(o.rot[0], o.rot[1], o.rot[2]); if (o.s) me.scale.set(o.s[0], o.s[1], o.s[2]); if (o.ol !== false) { const h = new T.Mesh(g, hull); const k = o.ol || 0.035; h.scale.set(1 + k / ((o.dim && o.dim[0]) || 1), 1 + k / ((o.dim && o.dim[1]) || 1), 1 + k / ((o.dim && o.dim[2]) || 1)); me.add(h); } par.add(me); return me; };
    // wood texture
    const wc = document.createElement('canvas'); wc.width = wc.height = 256; const x = wc.getContext('2d');
    x.fillStyle = '#c9813f'; x.fillRect(0, 0, 256, 256);
    x.fillStyle = '#b56f30'; for (let i = 0; i < 4; i++) x.fillRect(0, i * 64 + 58, 256, 6);
    x.strokeStyle = 'rgba(120,70,20,.35)'; x.lineWidth = 3; for (let i = 0; i < 9; i++) { x.beginPath(); x.moveTo(0, i * 29 + 10); x.bezierCurveTo(80, i * 29 + 2, 170, i * 29 + 18, 256, i * 29 + 8); x.stroke(); }
    const wt = new T.CanvasTexture(wc); wt.colorSpace = T.SRGBColorSpace; disp.push(wt);
    const wood = M('#ffffff', { map: wt }), gold = M('#ffd23f'), goldD = M('#f0a91e');
    const root = new T.Group(); scene.add(root);
    const chest = new T.Group(); root.add(chest);
    const W = 1.7, H = 0.9, D = 1.05;
    add(chest, new T.BoxGeometry(W, H, D), wood, [0, H / 2, 0], { dim: [W, H, D], ol: 0.06 });
    for (const s of [-1, 1]) add(chest, new T.BoxGeometry(0.18, H + 0.02, D + 0.04), gold, [s * 0.52, H / 2, 0], { dim: [0.18, H, D], ol: 0.05 });
    add(chest, new T.BoxGeometry(W + 0.04, 0.12, D + 0.04), goldD, [0, 0.06, 0], { dim: [W, 0.12, D], ol: 0.05 });
    const inner = add(chest, new T.BoxGeometry(W - 0.1, 0.04, D - 0.1), new T.MeshBasicMaterial({ color: 0xfff3a0 }), [0, H - 0.01, 0], { ol: false }); disp.push(inner.material);
    // lid
    const lid = new T.Group(); lid.position.set(0, H, -D / 2); chest.add(lid);
    const lg = new T.CylinderGeometry(D / 2, D / 2, W, 24, 1, false, 0, Math.PI); lg.rotateZ(Math.PI / 2);
    add(lid, lg, wood, [0, 0, D / 2], { s: [1, 0.72, 1], ol: 0.06 });
    add(lid, new T.BoxGeometry(W - 0.02, 0.04, D - 0.02), M('#8a5226'), [0, 0.02, D / 2], { ol: false });
    add(lid, new T.BoxGeometry(W - 0.3, 0.02, D - 0.3), M('#ff7aa2'), [0, 0.0, D / 2], { ol: false });
    for (const s of [-1, 1]) { const bg = new T.CylinderGeometry(D / 2 + 0.025, D / 2 + 0.025, 0.18, 24, 1, false, 0, Math.PI); bg.rotateZ(Math.PI / 2); add(lid, bg, gold, [s * 0.52, 0, D / 2], { s: [1, 0.72, 1], ol: 0.05 }); }
    add(lid, new T.SphereGeometry(0.12, 16, 12), M('#ff4d5e'), [0, D / 2 * 0.72 + 0.02, D / 2], { s: [1, 0.7, 1], ol: 0.03 });
    add(lid, new T.SphereGeometry(0.08, 12, 10), M('#3fa9f5'), [-0.52, D / 2 * 0.72 + 0.04, D / 2], { s: [1, 0.7, 1], ol: 0.03 });
    add(lid, new T.SphereGeometry(0.08, 12, 10), M('#5cc54a'), [0.52, D / 2 * 0.72 + 0.04, D / 2], { s: [1, 0.7, 1], ol: 0.03 });
    // lock
    add(chest, new T.BoxGeometry(0.34, 0.4, 0.1), gold, [0, H - 0.14, D / 2 + 0.04], { dim: [0.34, 0.4, 0.1], ol: 0.04 });
    add(chest, new T.CylinderGeometry(0.045, 0.045, 0.12, 12), M('#2b2140'), [0, H - 0.1, D / 2 + 0.06], { rot: [Math.PI / 2, 0, 0], ol: false });
    add(chest, new T.BoxGeometry(0.04, 0.12, 0.12), M('#2b2140'), [0, H - 0.18, D / 2 + 0.06], { ol: false });
    // rays (behind) + beam
    const rc = document.createElement('canvas'); rc.width = rc.height = 512; const rx = rc.getContext('2d');
    const gr = rx.createRadialGradient(256, 256, 0, 256, 256, 256); gr.addColorStop(0, 'rgba(255,250,210,1)'); gr.addColorStop(0.4, 'rgba(255,220,90,.6)'); gr.addColorStop(1, 'rgba(255,200,60,0)');
    rx.fillStyle = gr; for (let i = 0; i < 16; i++) { rx.beginPath(); rx.moveTo(256, 256); rx.arc(256, 256, 256, i * Math.PI / 8, i * Math.PI / 8 + Math.PI / 16); rx.closePath(); rx.fill(); }
    const rt = new T.CanvasTexture(rc); rt.colorSpace = T.SRGBColorSpace; disp.push(rt);
    const rm = new T.MeshBasicMaterial({ map: rt, transparent: true, opacity: 0, depthWrite: false, blending: T.AdditiveBlending }); disp.push(rm);
    const rays = new T.Mesh(new T.PlaneGeometry(7, 7), rm); rays.position.set(0, 1.2, -1.2); root.add(rays); disp.push(rays.geometry);
    const bm = new T.MeshBasicMaterial({ color: 0xfff0a0, transparent: true, opacity: 0, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide }); disp.push(bm);
    const beam = new T.Mesh(new T.CylinderGeometry(1.1, 0.7, 3.2, 24, 1, true), bm); beam.position.set(0, H + 1.6, 0); root.add(beam); disp.push(beam.geometry);
    const sh = new T.Mesh(new T.CircleGeometry(1.25, 32), new T.MeshBasicMaterial({ color: 0x120c2a, transparent: true, opacity: 0.35, depthWrite: false })); sh.rotation.x = -Math.PI / 2; sh.position.y = 0.005; sh.scale.set(1, 0.6, 1); root.add(sh); disp.push(sh.geometry, sh.material);
    // star particles
    const sp = new T.Shape(); for (let i = 0; i < 10; i++) { const a = Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 0.045 : 0.1; i ? sp.lineTo(Math.cos(a) * r, Math.sin(a) * r) : sp.moveTo(Math.cos(a) * r, Math.sin(a) * r); }
    const sg = new T.ExtrudeGeometry(sp, { depth: 0.03, bevelEnabled: false }); disp.push(sg);
    const parts = [];
    const cols = [0xffd23f, 0xffffff, 0xff7aa2, 0x7fd3ff, 0x9dff7a];
    cols.forEach(c => disp.push(new T.MeshBasicMaterial({ color: c })));
    const pm = disp.slice(-cols.length);
    function burst(n) {
      for (let i = 0; i < n; i++) {
        const m = new T.Mesh(sg, pm[i % pm.length]); m.position.set((Math.random() - 0.5) * 0.8, H + 0.1, (Math.random() - 0.5) * 0.5);
        const a = Math.random() * Math.PI * 2, sp2 = 1.4 + Math.random() * 2.2;
        m.userData = { v: new T.Vector3(Math.cos(a) * sp2 * 0.55, 3.2 + Math.random() * 3, Math.sin(a) * sp2 * 0.3 + 0.6), w: (Math.random() - 0.5) * 14, life: 2.2 };
        m.scale.setScalar(0.8 + Math.random() * 1.4); root.add(m); parts.push(m);
      }
    }
    function fit() { const w = host.clientWidth || innerWidth, h = host.clientHeight || innerHeight; R.setSize(w, h, false); cam.aspect = w / h; cam.position.set(0, 2.4, 5.3); cam.lookAt(0, 0.95, 0); cam.updateProjectionMatrix(); }
    fit(); const ro = new ResizeObserver(fit); ro.observe(host);
    const st = { phase: 'drop', t0: performance.now() / 1000, openT: 0, shakeT: 0, alive: true };
    let last = performance.now() / 1000, raf = 0;
    function loop() {
      if (!st.alive) return; raf = requestAnimationFrame(loop);
      const now = performance.now() / 1000, dt = Math.min(0.05, now - last); last = now; const t = now - st.t0;
      let y = 0, rz = 0, sq = 1, lidA = 0;
      if (st.phase === 'drop' || st.phase === 'idle') {
        if (t < 0.9) { const k = t / 0.9; y = k < 0.55 ? 5 * (1 - Math.pow(k / 0.55, 2)) : Math.abs(Math.sin((k - 0.55) / 0.45 * Math.PI)) * 0.45 * (1 - k); sq = k > 0.5 && k < 0.65 ? 0.85 : 1; }
        else {
          st.phase = 'idle'; const ph = (t - 0.9) % 1.4, k = ph < 0.5 ? Math.sin(ph / 0.5 * Math.PI) : 0;
          rz = Math.sin(ph * 40) * 0.07 * k; y = k * 0.12; sq = 1 + k * 0.05; lidA = -k * 0.14;
          glowL.intensity = k * 3; inner.visible = k > 0.1;
        }
      } else if (st.phase === 'shake') {
        const k = Math.min(1, (now - st.shakeT) / 0.55);
        rz = Math.sin(now * 70) * 0.12 * (0.5 + k); y = 0.1 * k; sq = 1 - 0.1 * k; lidA = -Math.abs(Math.sin(now * 40)) * 0.2;
        glowL.intensity = 2 + k * 3; inner.visible = true;
      } else if (st.phase === 'open') {
        const k = now - st.openT;
        const e = Math.min(1, k / 0.45); lidA = -2.15 * (1 - Math.pow(1 - e, 3)) + (k > 0.45 ? Math.sin((k - 0.45) * 12) * 0.12 * Math.exp(-(k - 0.45) * 4) : 0);
        y = k < 0.35 ? Math.sin(k / 0.35 * Math.PI) * 0.35 : 0; sq = k < 0.08 ? 0.82 : 1;
        rm.opacity = Math.min(1, k * 2); bm.opacity = Math.min(0.45, k) * (0.85 + 0.15 * Math.sin(now * 6)); glowL.intensity = 5; inner.visible = true;
      }
      chest.position.y = y; chest.rotation.z = rz; chest.scale.set(1 / Math.sqrt(sq), sq, 1 / Math.sqrt(sq)); lid.rotation.x = lidA;
      root.rotation.y = Math.sin(now * 0.7) * 0.18;
      rays.rotation.z += dt * 0.5; rays.scale.setScalar(1 + Math.sin(now * 3) * 0.05);
      for (let i = parts.length - 1; i >= 0; i--) {
        const m = parts[i], u = m.userData; u.life -= dt; u.v.y -= 7 * dt; m.position.addScaledVector(u.v, dt); m.rotation.z += u.w * dt; m.rotation.y += u.w * 0.5 * dt;
        if (u.life <= 0) { root.remove(m); parts.splice(i, 1); }
      }
      R.render(scene, cam);
    }
    raf = requestAnimationFrame(loop);
    return {
      shake() { if (st.phase === 'shake' || st.phase === 'open') return; st.phase = 'shake'; st.shakeT = performance.now() / 1000; },
      open() { st.phase = 'open'; st.openT = performance.now() / 1000; burst(46); setTimeout(() => st.alive && burst(24), 350); },
      burst,
      dispose() { st.alive = false; cancelAnimationFrame(raf); ro.disconnect(); disp.forEach(d => d && d.dispose && d.dispose()); R.dispose(); R.forceContextLoss && R.forceContextLoss(); R.domElement.remove(); },
    };
  }

  let chestOn = false;
  async function openChest() {
    if (chestOn) return; if (G.CITY && G.CITY.dropTouch) { G.CITY.dropTouch(); G.CITY.halt(); } chestOn = true; G.LS.set('chestPending', false);
    loadThumbs();
    const ov = $('#shChest'); ov.innerHTML = ''; ov.classList.add('on'); placeBtn();
    for (let i = 0; i < 26; i++) { const s = document.createElement('div'); s.className = 'sh-tw'; s.textContent = i % 3 ? '✦' : '★'; s.style.left = Math.random() * 100 + '%'; s.style.top = Math.random() * 70 + '%'; s.style.animationDelay = Math.random() * 2 + 's'; s.style.fontSize = (16 + Math.random() * 26) + 'px'; ov.appendChild(s); }
    const host = document.createElement('div'); host.style.cssText = 'position:absolute;inset:0'; ov.appendChild(host);
    const prize = pickPrize();
    let sc = chestScene(host);
    if (!sc) host.innerHTML = '<div class="sh-emo">🎁</div>';
    const hand = G.el('div', 'sh-hand', '👆'); hand.style.display = 'none'; ov.appendChild(hand);
    const flash = G.el('div', 'sh-flash'); ov.appendChild(flash);
    const name = G.el('div', 'sh-name'); ov.appendChild(name);
    G.sfx('pop');
    let opened = false, tapRes;
    const tapped = new Promise(r => (tapRes = r));
    ov.onpointerdown = () => { if (!opened) tapRes(); };
    const intro = G.say([T_.open, T_.tap]);
    setTimeout(() => { if (!opened) hand.style.display = ''; }, 900);
    await Promise.race([tapped, (async () => { await intro; await wait(G.MUTE ? 600 : 3000); })()]);
    if (!chestOn) return;
    opened = true; hand.remove(); G.stop(); G.sfx('tap');
    if (sc) { sc.shake(); await wait(600); } else { const e = host.querySelector('.sh-emo'); if (e) e.style.animationDuration = '.25s'; await wait(500); }
    if (!chestOn) return;
    flash.classList.add('go'); G.sfx('win');
    if (sc) sc.open(); else host.innerHTML = '<div class="sh-emo" style="animation:none">🎉</div>';
    confetti(ov, 90);
    await wait(380);
    // phần thưởng bay ra
    const pz = G.el('div', 'sh-prize', `<div class="sh-halo"></div>${prize ? thumbHTML(prize) : '<span class="sh-th"><i style="font-size:120px">⭐⭐⭐</i></span>'}`);
    ov.appendChild(pz); void pz.offsetWidth; pz.classList.add('up');
    if (thumbP && !THUMBS) thumbP.then(() => { const t = pz.querySelector('[data-thumb]'); if (t) fillThumb(t); });
    G.sfx('star');
    if (prize) {
      const o = owned(); o.add(key(prize)); setOwned(o);
      name.innerHTML = `${prize.emoji} ${prize.name}`; name.classList.add('on');
      await G.say(T_.got(prize));
    } else {
      G.addStars(BONUS); updateBtn();
      name.innerHTML = `⭐ +${BONUS}`; name.classList.add('on');
      await G.say(T_.bonus);
    }
    if (!chestOn) return;
    await wait(G.MUTE ? 400 : 700);
    // Bum mặc thử
    // ai mặc? thú cưng -> Bum; đồ khác: lần lượt Bum / Bean
    let who = 'bum';
    if (prize && prize.slot !== 'pet' && !solo()) { who = G.LS.get('chestWho', 'bum'); G.LS.set('chestWho', who === 'bum' ? 'bean' : 'bum'); }
    const duo = G.el('div', 'sh-duo', '<div class="sh-k b"></div><div class="sh-k e"></div>'); ov.appendChild(duo);
    if (sc) { host.style.transition = 'opacity .45s'; host.style.opacity = '0'; await wait(460); sc.dispose(); sc = null; host.remove(); }
    const hb = mountHero(duo.querySelector('.b'), Object.assign({}, look()), 'wow', 'idle', 1.28, 'hero');
    const he = mountHero(duo.querySelector('.e'), Object.assign({}, sibLook()), 'wow', 'idle', 1.22, 'sibling');
    duo.classList.add('on');
    const hero = who === 'bean' ? he : hb, bumEl = duo.querySelector(who === 'bean' ? '.e' : '.b');
    const both = (m, a) => { [hb, he].forEach(h => { h.setMood(m); h.play(a); }); };
    if (prize) {
      // đồ bay vào người Bum
      const pr = pz.getBoundingClientRect(), br = bumEl.getBoundingClientRect();
      const fly = G.el('div', 'sh-fly', thumbHTML(prize)); fly.style.left = pr.left + 40 + 'px'; fly.style.top = pr.top + 40 + 'px'; ov.appendChild(fly); pz.remove();
      const tgt = { hat: 0.08, cape: 0.42, pet: 0.75, aura: 0.4 }[prize.slot];
      await wait(60);
      fly.style.left = (br.left + br.width / 2 - 70 + (prize.slot === 'pet' ? 120 : 0)) + 'px'; fly.style.top = (br.top + br.height * tgt - 70) + 'px'; fly.style.width = fly.style.height = '140px'; fly.style.opacity = '0.2';
      const say = G.say(T_.tryOn);
      await wait(820); fly.remove();
      lookOf(who)[prize.slot] = prize.id; lookChanged();
      hero.setLook(lookOf(who)); both('cheer', 'cheer');
      if (prize.slot === 'cape' && hero.turnTo) { hero.turnTo(Math.PI * 0.85); setTimeout(() => hero.turnTo(0), 1800); }
      G.sfx('win'); const r2 = bumEl.getBoundingClientRect(); G.burst(r2.left + r2.width / 2, r2.top + r2.height * 0.3); confetti(ov, 50);
      await say;
      await G.say(G.PRAISE[Math.floor(Math.random() * G.PRAISE.length)]);
    } else { const r3 = pz.getBoundingClientRect(); pz.remove(); G.burst(r3.left + r3.width / 2, r3.top + r3.height / 2); both('cheer', 'cheer'); G.sfx('star'); await G.say(G.PRAISE[Math.floor(Math.random() * G.PRAISE.length)]); }
    if (!chestOn) { hb.dispose(); he.dispose(); return; }
    const go = G.el('button', 'sh-go', '➜'); go.setAttribute('aria-label', 'Tiếp'); ov.appendChild(go);
    void go.offsetWidth; go.classList.add('on');
    await new Promise(r => { go.onclick = r; setTimeout(r, G.MUTE ? 1500 : 60000); });
    G.sfx('tap'); try { hb.dispose(); he.dispose(); } catch (e) {}
    if (sc) sc.dispose();
    ov.onpointerdown = null; ov.classList.remove('on'); ov.innerHTML = ''; chestOn = false;
    updateBtn(); placeBtn(); checkRest();
  }

  // ---------- GIỚI HẠN GIỜ CHƠI ----------
  const today = () => { const d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
  function pt() { let p = G.LS.get('playtime', null); if (!p || p.d !== today()) { p = { d: today(), ms: 0, rest: false }; G.LS.set('playtime', p); } return p; }
  const limitMin = () => +G.LS.get('playlimit', 0) || 0;
  const due = () => { const L = limitMin(), p = pt(); return p.rest || (L > 0 && p.ms >= L * 60000); };
  let restOn = false, restHero = null, lastTick = Date.now();
  const SAFE = ['map', 'lib', 'creator', 'story'];      // màn chọn bé không tính giờ của ai
  function tickPlay() {
    const now = Date.now(), d = Math.min(20000, now - lastTick); lastTick = now;
    if (document.hidden || restOn || curScreen === 'splash' || document.querySelector('#parent.on')) return;   // ba mẹ đang xem cài đặt hay báo cáo thì không tính giờ của bé
    const p = pt(); p.ms += d; G.LS.set('playtime', p);
    checkRest();
  }
  function checkRest() {
    if (restOn || chestOn || !due() || document.querySelector('#map.lift')) return;
    if (!SAFE.includes(curScreen) && !(curScreen === 'city' && G.CITY && !G.CITY.busy)) return;          // đang học: đợi xong bài
    if (G.LS.get('chestPending', false) && curScreen === 'map') return; // mở rương trước
    if (shop) closeShop();
    showRest();
  }
  function showRest() {
    if (G.CITY && G.CITY.dropTouch) { G.CITY.dropTouch(); G.CITY.halt(); } restOn = true; const p = pt(); p.rest = true; G.LS.set('playtime', p);
    const ov = $('#shRest'); G.stop();
    ov.innerHTML = `<div class="sh-moon"></div><div class="sh-cloud" style="top:20%;width:200px"></div><div class="sh-cloud" style="top:44%;width:150px;animation-delay:-9s;animation-duration:24s"></div>
      ${Array.from({ length: 22 }, (_, i) => `<div class="sh-tw" style="left:${(i * 37) % 100}%;top:${(i * 23) % 60}%;animation-delay:${(i % 7) * 0.3}s">✦</div>`).join('')}
      <div class="sh-rt">😴 ${esc(S.heroName)} & ${esc(S.sibName)} nghỉ mắt nhé!</div><div class="sh-bed"></div><div class="sh-duo"><div class="sh-k b"></div><div class="sh-k e"></div></div><div class="sh-zz">💤</div>
      <div class="sh-lock"><button class="sh-hold" aria-label="Ba mẹ mở">🔒<i></i></button><span>Ba mẹ giữ 2 giây</span></div><button class="sh-kid">🔄 Đổi bé</button>`;
    ov.querySelector('.sh-kid').onclick = () => { G.sfx('tap'); hideRest(false); window.__shell.chooseKid(); };   // bé này hết giờ, bé kia vẫn chơi được
    ov.classList.add('on'); placeBtn();
    const el = ov.querySelector('.sh-duo');
    const k1 = mountHero(el.querySelector('.b'), look(), 'sleepy', 'yawn', 1.1, 'hero');
    const k2 = mountHero(el.querySelector('.e'), sibLook(), 'sleepy', 'idle', 1.1, 'sibling');
    restHero = { list: [k1, k2], dispose() { this.list.forEach(h => h.dispose()); } };
    let k = 0; const cyc = () => { if (!restOn || !restHero) return; k++; const a = k % 2 ? 'wave' : 'yawn', m = k % 2 ? 'happy' : 'sleepy'; k1.play(a); k1.setMood(m); setTimeout(() => { if (restOn) { k2.play(a); k2.setMood(m); } }, 700); restHero._t = setTimeout(cyc, k % 2 ? 2600 : 3300); };
    setTimeout(() => restOn && k2.play('yawn'), 700);
    restHero._t = setTimeout(cyc, 3300);
    el.onclick = () => { G.sfx('pop'); [k1, k2].forEach(h => { h.play('wave'); h.setMood('happy'); }); G.say([T_.restBoth, T_.rest3]); };
    G.say([T_.restBoth, T_.rest2]);
    const hb = ov.querySelector('.sh-hold'), fill = hb.querySelector('i'); let h0 = 0, raf = 0;
    let to = 0;
    const done = () => { cancel(); hideRest(true); };
    const cancel = () => { cancelAnimationFrame(raf); clearTimeout(to); h0 = 0; fill.style.height = 0; };
    hb.addEventListener('pointerdown', e => { e.preventDefault(); h0 = Date.now(); to = setTimeout(done, 2000); const tick = () => { if (!h0) return; const q = Math.min(1, (Date.now() - h0) / 2000); fill.style.height = q * 100 + '%'; if (q < 1) raf = requestAnimationFrame(tick); }; tick(); });
    const up = () => { if (h0 && Date.now() - h0 >= 2000) done(); else cancel(); };
    hb.addEventListener('pointerup', up); hb.addEventListener('pointerleave', cancel); hb.addEventListener('pointercancel', cancel);
  }
  function hideRest(byParent) {
    if (!restOn) return;
    if (byParent) { const p = pt(); p.ms = 0; p.rest = false; G.LS.set('playtime', p); }
    restOn = false; if (restHero) { clearTimeout(restHero._t); restHero.dispose(); restHero = null; }
    const ov = $('#shRest'); ov.classList.remove('on'); ov.innerHTML = ''; G.stop(); placeBtn();
  }
  // cài đặt cho ba mẹ
  function injectParent() {
    const par = $('#parent'); if (!par) return;
    const body = par.querySelector('.body') || par.querySelector('.card') || par;
    let box = $('#shLimit');
    if (!box) {
      box = document.createElement('div'); box.id = 'shLimit';
      box.innerHTML = `<label>Giới hạn giờ chơi mỗi ngày</label><div class="seg" id="pLimit">${[0, 15, 20, 30].map(v => `<button data-v="${v}">${v ? v + ' phút' : 'Tắt'}</button>`).join('')}</div><div class="sh-used"></div>`;
      const row = body.querySelector('.row'), note = body.querySelector('.note');
      body.insertBefore(box, note || row || null);
      box.querySelector('#pLimit').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; G.LS.set('playlimit', +b.dataset.v); const p = pt(); if (p.rest) { p.rest = false; G.LS.set('playtime', p); } refreshParent(); });
    }
    refreshParent();
  }
  function refreshParent() {
    const box = $('#shLimit'); if (!box) return; const L = limitMin();
    box.querySelectorAll('button').forEach(b => b.classList.toggle('sel', +b.dataset.v === L));
    const m = Math.floor(pt().ms / 60000);
    box.querySelector('.sh-used').textContent = `Hôm nay bé đã chơi khoảng ${m} phút.` + (L ? ` Hết ${L} phút, sau khi xong bài đang học sẽ hiện màn "nghỉ mắt" (ba mẹ giữ nút 🔒 2 giây để cho chơi thêm).` : '');
  }

  // ---------- nối với shell ----------
  function init() {
    const st = document.createElement('style'); st.id = 'shCSS'; st.textContent = CSS; document.head.appendChild(st);
    for (const id of ['shShop', 'shChest', 'shRest']) { const d = document.createElement('div'); d.id = id; d.className = 'sh-ov'; document.body.appendChild(d); }
    btn = document.createElement('button'); btn.className = 'sh-btn'; btn.id = 'shopBtn'; btn.setAttribute('aria-label', 'Tủ đồ'); btn.textContent = '🛍️';
    btn.onclick = openShop; document.body.appendChild(btn);
    const on = document.querySelector('.scr.on'); if (on) curScreen = on.id;
    document.addEventListener('bum:reward', () => { G.LS.set('chestPending', true); });
    document.addEventListener('bum:screen', e => {
      curScreen = (e.detail && e.detail.id) || curScreen;
      if (!daNha() && shop) closeShop();
      if (curScreen === 'parent') injectParent();
      placeBtn();
      if (daNha() && G.LS.get('chestPending', false)) {
        let held = false;
        const tryChest = () => {
          if (!daNha() || chestOn || restOn || !G.LS.get('chestPending', false)) return;
          if (document.querySelector('#map.lift')) { held = true; setTimeout(tryChest, 500); return; }   // tàu đang bay
          if (held) { held = false; setTimeout(tryChest, 5000); return; }                                // để bé nghe lời khen, xem pháo hoa
          openChest();
        };
        setTimeout(tryChest, pendingDelay());
      } else setTimeout(checkRest, 400);
    });
    document.addEventListener('g-stars', updateBtn);
    document.addEventListener('bum:kid', () => { if (shop) closeShop(); lastTick = Date.now(); refreshParent(); updateBtn(); });
    addEventListener('resize', placeBtn);
    // ô cài đặt ba mẹ: chèn sẵn + làm mới mỗi lần mở (#parent bật bằng class 'on')
    injectParent();
    const par = $('#parent'); if (par && window.MutationObserver) new MutationObserver(() => { if (par.classList.contains('on')) injectParent(); }).observe(par, { attributes: true, attributeFilter: ['class'] });
    setTimeout(() => { placeBtn(); checkRest(); }, 800);
    setInterval(placeBtn, 1500);
    setInterval(tickPlay, 5000);   // bản đồ có thể được vẽ lại (3D) — giữ nút đúng chỗ
  }
  const daNha = () => curScreen === 'map' || (curScreen === 'city' && G.CITY && !G.CITY.busy);         // bản đồ cũ, hoặc đang dạo phố
  document.addEventListener('city:done', () => { setTimeout(function thu() { if (curScreen !== 'city' || !G.LS.get('chestPending', false)) return; if (!daNha() || G.isSpeaking() || chestOn || restOn) return setTimeout(thu, 1200); openChest(); }, 1500); });
  const pendingDelay = () => (G.MUTE ? 3200 : 3600);  // để chìa khoá bay vào ô trước
  G.SHOP.state = () => ({ screen: curScreen, chestOn, restOn, shop: !!shop, due: due(), play: pt(), limit: limitMin() });
  G.SHOP.open = () => openShop(); G.SHOP.chest = () => openChest(); G.SHOP.rest = () => showRest(); G.SHOP.hideRest = () => hideRest(true);
  if (document.head && typeof document.head.appendChild === 'function' && document.body && typeof document.body.appendChild === 'function' && document.getElementById) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  }
})();

