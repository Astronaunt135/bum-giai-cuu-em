// ===== Cốt truyện chính của Bum: Bức Tranh Thần. Miu kẹt trong tranh, sáu mảnh tranh bay khắp phố, mỗi chương tìm được một mảnh =====
// Chương là một chuỗi nhiệm vụ có sẵn (C.CHUONG). Khung (city_2play.js) hỏi C.chinh() để biết nhiệm vụ chính đang chờ và đánh dấu 🧩 cho người giao.
// Lưu city_tranh { n: số mảnh, b: bước trong chương, phim: đã xem phim mở đầu, cho: mảnh vừa tìm được mà chưa gắn }. Chỉ Bum có truyện này.
(function () {
  const G = window.G, C = G.CITY, W = C.W, P = C.player, PI = Math.PI, KEY = 'city_tranh', INK = '#2b2140';
  const CH = (C.CHUONG = [
    { id: 'thamtul', icon: '🕵️', ten: 'Vụ án chiếc mũ', chuoi: ['thamtul1', 'thamtul2', 'thamtul3', 'thamtul4'], goi: 'Tượng gấu bị mất mũ rồi. Con tới giúp bác Thị Trưởng nhé!', mieu: 'Tớ thấy trời xanh rồi! Cảm ơn cậu nhé!' },
    { id: 'khobau', icon: '🗺️', ten: 'Bản đồ kho báu', chuoi: ['khobau1', 'khobau2', 'khobau3', 'khobau4'], goi: 'Mảnh thứ hai nằm trong một cái rương. Con đi tìm bản đồ nhé!', mieu: 'Tớ thấy cầu vồng rồi! Đẹp quá!' },
    { id: 'thuy', icon: '🩺', ten: 'Đội cứu hộ thú', chuoi: ['thuy1', 'thuy2', 'thuy3', 'thuy4'], goi: 'Các bạn thú đang cần bác sĩ nhí. Biết đâu có mảnh tranh ở đó!', mieu: 'Tớ thò được một tay ra rồi này!' },
    { id: 'tramvutru', icon: '🚀', ten: 'Trạm Sao Mai', chuoi: ['tramvutru1', 'tramvutru2', 'tramvutru3', 'tramvutru4'], goi: 'Có một mảnh bay tít lên trời. Con làm phi hành gia nhé!', mieu: 'Tớ nhìn thấy cậu rồi! Tớ vẫy tay đây!' },
    { id: 'lehoi', icon: '🏮', ten: 'Lễ hội Ngàn Đèn', chuoi: ['lehoi1', 'lehoi2', 'lehoi3', 'lehoi4'], goi: 'Phố mình sắp có lễ hội đèn. Mảnh tranh đang lấp lánh ở đó!', mieu: 'Chỉ còn một mảnh nữa thôi!' },
    { id: 'may', icon: '🏰', ten: 'Lâu đài trên mây', chuoi: ['tranh6'], goi: 'Năm mảnh rồi! Mảnh cuối cùng ở tít trên mây.', mieu: 'Đủ sáu mảnh rồi! Tớ ra đây!' },
  ]);
  const SO = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu'], THU = ['', 'nhất', 'hai', 'ba', 'tư', 'năm', 'sáu'], MAU = ['#ff8fab', '#ffd23f', '#7ed9a0', '#7fd0ff', '#c9a6ff', '#ffb070'];
  const L = (h, s, f) => ({
    choi: `${h}, ${s} và ${f} chơi trốn tìm ở Quảng Trường!`, tron: `${f} trốn vào Bức Tranh Thần. Suỵt, đừng nói ai nhé!`, may: 'Ơ, Quái Mây bay tới kìa!', hat: 'Quái Mây hắt xì một cái thật to!', vo: 'Ôi! Bức tranh vỡ thành sáu mảnh, bay khắp phố rồi!',
    ket: `${h} ơi, tớ kẹt trong tranh rồi!`, du: 'Cậu tìm đủ sáu mảnh thì tớ ra được!', loi: 'Tớ lỡ hắt xì thôi mà! Tớ xin lỗi!', di: 'Con đi tìm mảnh đầu tiên nhé. Đi theo dấu mảnh ghép!', om: `${f} ra khỏi tranh rồi! ${h} và ${s} giỏi quá!`, ban: 'Quái Mây ơi, mình chơi cùng nhau nhé!', may2: 'Tớ vui quá! Lần sau tớ sẽ che miệng khi hắt xì!', het: 'Sáu mảnh tranh đủ cả rồi. Phố mình vui quá!',
  });
  const manh = n => `Mảnh tranh thứ ${THU[n]} đây rồi!`, co = n => (n ? `Con đã tìm được ${SO[n]} mảnh rồi.` : 'Bức tranh còn thiếu cả sáu mảnh.');
  const ten = () => [G.state.heroName, G.state.sibName, G.state.friendName || 'Miu'];

  // ---------- sổ truyện
  const so = v => (Number.isInteger(v) && v >= 0 ? v : 0), doc = () => { const o = G.LS.get(KEY, {}) || {}; return { n: Math.min(CH.length, so(o.n)), b: Math.min(3, so(o.b)), phim: !!o.phim, cho: !!o.cho }; }, ghi = o => G.LS.set(KEY, o);
  const nv = id => C.missions.find(d => d.id === id);
  C.chinh = () => { if (G.KID === 'bean') return (C.chinhBe && C.chinhBe()) || null; if (!C.missions) return null; const o = doc(), c = CH[o.n]; return !o.phim || o.cho || !c ? null : nv(c.chuoi[o.b]) || null; };

  // ---------- bức tranh ở quảng trường: khung gỗ, bên trong là đồng cỏ có Miu, ngoài phủ sáu ô sương; mỗi mảnh gắn vào thì một ô sương tan
  const X = 5.8, Z = -2.9, RW = 3.9, RH = 3.3, Y0 = .85, o3 = i => ({ x: (i % 3 - 1) * RW / 3, y: Y0 + RH * (i < 3 ? .75 : .25) }), THUTU = [2, 3, 0, 5, 1, 4];      // ô có mặt Miu mở sau cùng
  const gach = (p, i) => { const c = MAU[i]; p.soft(0, -.75, 0, 1.16, 1.5, .16, c, { b: .05 }); p.ball(.66, .1, 0, .24, c, { seg: 8, sz: .34 }); p.ball(.1, .82, 0, .24, c, { seg: 8, sz: .34 }); p.ball(0, .05, .06, .34, '#fffaf0', { seg: 5, sz: .3, flat: 1 }); p.ball(0, .05, .1, .22, '#ffd23f', { seg: 5, sz: .4, flat: 1 }); };
  let T = null, mieu = null, suong = [], lac = 0, tranhG = null, o6 = null;
  C.toy({
    id: 'tranhthan', block: 'plaza', at: [X, Z], icon: '🧩', name: 'Bức Tranh Thần', r: 3.6, kid: 'bum',
    lines: (h, s) => { const l = L(h || G.state.heroName, s || G.state.sibName, G.state.friendName || 'Miu'); return [...Object.values(l), ...CH.flatMap(c => [c.goi, c.mieu]), ...[0, 1, 2, 3, 4, 5, 6].map(co), ...[1, 2, 3, 4, 5, 6].map(manh)]; },
    build(p) {
      const g = '#c98a4b', d = '#a86f3d', w = RW / 2, y = Y0;
      p.cyl(0, 0, 0, 2.5, .2, d, { seg: 16 }); for (const s of [-1, 1]) { p.box(s * (w - .3), .1, -.5, .3, y + 1.4, .3, d); p.box(s * (w + .2), y - .3, 0, .4, RH + .6, .5, g); p.ball(s * (w + .2), y + RH + .35, .05, .34, '#ffd23f', { seg: 9 }); p.ball(s * (w + .2), y - .3, .05, .3, '#ffd23f', { seg: 9 }); }
      p.box(0, y - .35, 0, RW + .5, .35, .6, g); p.box(0, y + RH, 0, RW + .5, .35, .6, g); p.ball(0, y + RH + .42, .05, .42, '#ff8fab', { seg: 9 }); for (const s of [-1, 1]) p.ball(s * .62, y + RH + .36, .05, .28, '#fff3d6', { seg: 8 });
      // đồng cỏ trong tranh
      p.box(0, y - .3, -1.1, RW + 1.1, RH + .55, .08, '#a9e2ff', { flat: 1 }); for (const s of [-1, 1]) p.box(s * (w + .32), y - .3, -.62, .08, RH + .55, 1, '#a9e2ff', { flat: 1 }); p.box(0, y - .06, -.55, RW + .5, .1, 1.1, '#8fd676', { flat: 1 }); p.ball(-1.1, y + .1, -.95, .85, '#79c463', { seg: 10, sz: .2, sy: .8, flat: 1 }); p.ball(1.2, y, -.98, 1, '#a3da8a', { seg: 10, sz: .16, sy: .8, flat: 1 });
      [['#ff7a8a', 1.5], ['#ffd23f', 1.32], ['#7ed9a0', 1.14], ['#7fb8ff', .96]].forEach(([c, r], i) => p.ring(.2, y + 1.1, -1.03 + i * .012, r, .09, c, { seg: 16, flat: 1 })); p.ball(1.4, y + 2.75, -.98, .34, '#ffe066', { seg: 10, sz: .2, flat: 1 });
      for (const [x, k] of [[-1.5, '#ff8fab'], [-1.1, '#ffffff'], [1.05, '#ffd23f'], [1.6, '#ff8fab']]) p.ball(x, y + .16, -.3, .11, k, { seg: 6 });
      p.solid(0, -.2, RW + .9, 1.6);
    },
    async run(m) {
      const o = doc(), l = L(...ten()); if (!o.phim) return phim(m); if (o.cho) return gan(m);
      m.freeze(true); m.shot({ x: X, z: Z, y: 2.6, yaw: .12, dist: 9, pitch: .1 }); C.pal.spot = { x: X + 2.2, z: Z + 3 }; await m.walk(X - 1.6, Z + 3); P.yaw = 2.7; vay(true); await m.say(co(o.n), '🧩'); await m.say(CH[o.n] ? CH[o.n].goi : l.het, '🧩'); vay(false); const d = C.chinh(), n = d && C.who(d.giver); if (n) setTimeout(() => { if (!C.busy && C.on) C.trailTo(n); }, 50);
    },
  });
  const cho = () => { if (!mieu) return; const o = doc(), ra = o.phim && !o.cho && o.n >= 6, A = mieu.a.root; A.rotation.y = 0; if (ra) A.position.set(-3.1, 0, 1.3); else A.position.set(0, Y0, -.5); mieu.dang = ra ? 'wave' : 'idle'; };         // chỗ đứng của Miu: trong tranh, hoặc cạnh tranh khi đã được cứu
  const vay = v => { if (mieu) mieu.dang = v ? 'wave' : 'idle'; };
  function ve() {                                                                          // Miu và sáu ô sương, dựng một lần
    if (mieu || !window.KID3D || !W.ticks) return; T = window.THREE; const b = C.blocks.plaza; if (!b) return; tranhG = new T.Group(); tranhG.position.set(b.x + X, .14, b.z + Z); C.scene.add(tranhG);
    const a = KID3D.actor({ kind: 'friend' }); mieu = { a, dang: 'idle', nha: { x: 0, y: Y0, z: -.5 } }; a.root.scale.setScalar(2.45 / (a.height || 2.2) * .98); a.root.position.set(0, Y0, -.5); tranhG.add(a.root);
    const v = document.createElement('canvas'); v.width = v.height = 128; const x = v.getContext('2d'); x.fillStyle = '#b9aee6'; x.fillRect(0, 0, 128, 128); for (let i = 0; i < 26; i++) { x.fillStyle = i % 2 ? 'rgba(255,255,255,.28)' : 'rgba(126,108,196,.25)'; x.beginPath(); x.arc((i * 47) % 128, (i * 71) % 128, 12 + (i * 13) % 22, 0, 7); x.fill(); } x.strokeStyle = '#fffaf0'; x.lineWidth = 5; x.strokeRect(2, 2, 124, 124); x.fillStyle = '#fffaf0'; x.font = '900 62px sans-serif'; x.textAlign = 'center'; x.fillText('?', 64, 86);
    const t = new T.CanvasTexture(v); t.colorSpace = T.SRGBColorSpace; o6 = new T.PlaneGeometry(RW / 3, RH / 2);
    suong = [0, 1, 2, 3, 4, 5].map(i => { const q = new T.Mesh(o6, new T.MeshBasicMaterial({ map: t, transparent: true, opacity: .8, depthWrite: false })), c = o3(i); q.position.set(c.x, c.y, .1); q.renderOrder = 3; tranhG.add(q); return q; }); phu(doc());
  }
  const phu = o => { const n = o.phim ? o.n - (o.cho ? 1 : 0) : 6; suong.forEach((q, i) => { q.visible = THUTU.indexOf(i) >= n; q.material.opacity = .8; }); };

  // ---------- Quái Mây trong phim: đám mây tím nhạt, xoáy tóc, má hồng
  const may = (p, vui) => p.part(0, 0, 0, q => {
    const c = vui === 1 ? '#fff0f6' : '#d9d3f5', d = vui === 1 ? '#ffc9dd' : '#b9aee6'; for (const [x, y, z, r] of [[0, .1, 0, 1.15], [-1, -.1, 0, .8], [1, -.1, 0, .8], [-.55, .75, -.1, .72], [.55, .8, -.1, .78]]) q.ball(x, y, z, r, c, { seg: 12, sy: .9 }); for (const [x, r] of [[-.95, .5], [-.3, .6], [.4, .58], [1, .48]]) q.ball(x, -.62, 0, r, d, { seg: 9, sy: .75 });
    q.ring(.15, 1.72, 0, .3, .12, c, { seg: 12 }); for (const s of [-1, 1]) { q.ball(s * .4, .42, .98, .27, '#ffffff', { seg: 10, sz: .5 }); q.ball(s * .36, .4, 1.1, .14, INK, { seg: 8, sz: .5 }); q.ball(s * .33, .46, 1.17, .05, '#ffffff', { seg: 5 }); q.ball(s * .78, .02, .92, .19, '#ff9fc0', { seg: 7, sz: .4, sy: .7 }); q.ball(s * 1.75, -.05, .35, .28, c, { seg: 8 }); }
    for (let i = -2; i <= 2; i++) q.ball(i * .1, -.1 + i * i * .02, 1.14, .07, INK, { seg: 6 });
  }, (g, t) => { g.position.y = Math.sin(t * 2.1) * .16; g.rotation.z = Math.sin(t * 1.4) * .06; });

  // ---------- khung phim: hai dải đen, nút bỏ qua ⏭. Bấm bỏ qua thì ném 'bo', người gọi dọn về cảnh cuối
  const CSS = `.TT{position:absolute;inset:0;z-index:58;pointer-events:none}.TT:before,.TT:after{content:"";position:absolute;left:0;right:0;height:64px;background:${INK};animation:TT-v .5s both}.TT:before{top:0}.TT:after{bottom:0;animation-name:TT-w}@keyframes TT-v{from{transform:translateY(-100%)}}@keyframes TT-w{from{transform:translateY(100%)}}
.TT button{position:absolute;right:26px;top:80px;width:96px;height:96px;border-radius:50%;background:#fffaf0;border:5px solid ${INK};box-shadow:0 6px 0 rgba(43,33,64,.35);font-size:46px;z-index:2;pointer-events:auto;padding:0;color:${INK}}
.CT-phim .CT-map,.CT-phim .CT-star,.CT-phim .CT-home,.CT-phim .CT-hud,.CT-phim .CT-labs,.CT-phim .CT-act,.CT-phim .TT-n,.CT-phim .CT-ear{visibility:hidden}.CT-phim .CT-say{bottom:78px;z-index:60}
.TT-c{position:absolute;left:50%;top:150px;transform:translateX(-50%);z-index:57;pointer-events:none;background:#fffaf0;border:6px solid ${INK};border-radius:36px;padding:12px 34px 14px 24px;display:grid;grid-template-columns:auto auto;gap:0 20px;align-items:center;font-size:27px;font-weight:800;color:${INK};line-height:1.2;box-shadow:0 10px 0 rgba(43,33,64,.3);animation:TT-t .5s cubic-bezier(.3,1.6,.6,1) both;white-space:nowrap}.TT-c b{font-size:74px;line-height:1}.TT-c u{text-decoration:none;font-size:42px;font-weight:900}.TT-c p{grid-column:1/3;margin:6px 0 0;display:flex;gap:12px;justify-content:center}.TT-c i{width:22px;height:22px;border-radius:50%;border:4px solid ${INK};background:#fff;box-sizing:border-box}.TT-c .x{background:#7ed957}.TT-c .o{background:#ffd23f}.TT-c.out{opacity:0;transition:opacity .5s}@keyframes TT-t{from{transform:translateX(-50%) scale(.4);opacity:0}}
.TT-n{position:absolute;right:204px;top:86px;z-index:28;background:#fffaf0;border:5px solid ${INK};border-radius:40px;padding:2px 16px;font-size:27px;font-weight:900;pointer-events:none}@media(max-height:700px){.TT-n{right:158px;top:66px;font-size:21px;border-width:4px}}`;
  let chip = null;
  const kieu = () => { if (chip) return; const s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s); chip = G.el('div', 'TT-n'); C.el.appendChild(chip); };
  const dem = () => { kieu(); const o = doc(); chip.hidden = G.KID !== 'bum' || !o.phim; chip.textContent = `🧩 ${o.n - (o.cho ? 1 : 0)}/6`; };
  async function chieu(m, f) {
    kieu(); let bo = null; const cat = new Promise((_, rej) => { bo = () => rej('bo'); }); cat.catch(() => {}); const b = G.el('div', 'TT'), nut = G.el('button', '', '⏭'); nut.setAttribute('aria-label', 'Bỏ qua phim'); b.appendChild(nut); C.el.appendChild(b); C.el.classList.add('CT-phim'); const t0 = performance.now(); nut.onclick = () => { if (performance.now() - t0 < 700) return; G.sfx('tap'); bo(); };
    const don = () => { b.remove(); C.el.classList.remove('CT-phim'); }; m.clean(don); let het = false; const qua = p => { p.catch(() => {}); const r = Promise.race([p, cat]).then(v => { if (het) throw 'bo'; return v; }); r.catch(() => {}); return r; };
    const k = { say: (t, w) => qua(m.say(t, w)), nap: ms => qua(m.nap(ms)), tween: (ms, g) => qua(m.tween(ms, u => { if (!het) g(u); })), walk: (x, z) => qua(m.walk(x, z)), qua };
    try { await f(k); } catch (e) { if (e !== 'bo') throw e; G.stop(); } finally { het = true; don(); }
  }
  const loe = c => { const s = G.el('div'); s.style.cssText = `position:absolute;inset:0;background:${c || '#fff'};z-index:57;pointer-events:none`; C.el.appendChild(s); s.animate([{ opacity: .95 }, { opacity: 0 }], { duration: 650, easing: 'ease-out', fill: 'both' }).onfinish = () => s.remove(); };

  const vang = (m, x, z) => { const an = new Map(), quet = () => { for (const n of W.npcs) if (!an.has(n) && Math.hypot(n.x - x, n.z - z - 2) < 12) { an.set(n, n.hidden); n.hidden = true; } }; quet(); W.ticks.add(quet); m.clean(() => { W.ticks.delete(quet); an.forEach((c, n) => { n.hidden = c; }); }); };      // người dân đứng gần thì tạm tránh khỏi khung hình
  // ---------- phim mở đầu
  async function phim(m) {
    ve(); const b = C.blocks.plaza, bx = b.x, bz = b.z, [h, s, f] = ten(), l = L(h, s, f), A = mieu.a.root, at = (x, y, z) => A.position.set(x - X, y, z - Z), props = []; let q = null;
    m.freeze(true); suong.forEach(v => { v.visible = false; }); vang(m, bx + 4, bz + 1);
    P.x = bx + 1.4; P.z = bz + 3.4; C.pal.x = bx + 3; C.pal.z = bz + 4.4; C.pal.spot = { x: bx + 3, z: bz + 4.4 };
    m.clean(() => { cho(); lac = 0; tranhG.rotation.z = 0; if (q) q.remove(); props.forEach(r => r.remove()); phu(doc()); });
    await chieu(m, async k => {
      at(4.6, 0, 1.6); A.rotation.y = -.6; mieu.dang = 'wave'; P.yaw = 2.3; m.shot({ x: bx + 3.4, z: bz + 1.6, y: 1.7, yaw: .3, dist: 10.5, pitch: .2 }); P.anim = 'cheer'; await k.nap(500); await k.say(l.choi, '🎈'); P.anim = 'idle';
      P.yaw = 0; mieu.dang = 'run'; A.rotation.y = 2.8; m.shot({ x: bx + X - .4, z: bz + Z + 1, y: 2.2, yaw: .1, dist: 9.5, pitch: .14 }); const noi = k.say(l.tron, '🤫');
      await k.tween(1100, u => at(4.6 + (X - 4.6) * u, 0, 1.6 + (Z + 1.5 - 1.6) * u)); G.sfx('pop'); await k.tween(650, u => at(X, Y0 * u + Math.sin(u * PI) * .8, Z + 1.5 - 2 * u)); A.rotation.y = 0; mieu.dang = 'wave'; loe('#fff3d6'); G.sfx('star'); await noi; await k.nap(300);
      // Quái Mây lững lờ bay tới, ngứa mũi
      q = m.prop(may, bx - 3, 9, bz - 1, { shadow: false }); m.shot({ x: bx + 3.4, z: bz - .6, y: 3.1, yaw: -.1, dist: 12.5, pitch: .1 }); const noi2 = k.say(l.may, '☁️'); await k.qua(q.move(bx + 1.6, 3.2, bz + .2, 1900)); q.g.rotation.y = .9; P.yaw = PI; await noi2;
      await k.tween(900, u => { const w = 1 + u * .32 + Math.sin(u * 26) * .03; q.g.scale.set(w, w, w); q.g.rotation.x = -u * .35; });
      G.sfx('pop'); G.BK && G.BK.noise(.7, 1500, .3); loe(); q.g.scale.setScalar(.92); q.g.rotation.x = .3; lac = 1; suong.forEach(v => { v.visible = true; }); mieu.dang = 'idle';
      for (let i = 0; i < 6; i++) { const c = o3(i), r = m.prop(p => gach(p, i), bx + X + c.x, c.y, bz + Z + .5, { shadow: false }), a = -1.35 + i * .54; props.push(r); m.tween(3200, u => { r.g.rotation.set(u * 5, u * 7, u * 3); }).catch(() => {}); r.move(bx + X + Math.sin(a) * 24, 9 + (i % 3) * 3, bz + Z + 6 + Math.cos(a) * 16, 3200, 3).catch(() => {}); }
      m.shot({ x: bx + 3.6, z: bz, y: 3.6, yaw: 0, dist: 19, pitch: .16 }); await k.say(l.hat, '☁️'); lac = 0; await k.say(l.vo, '🧩'); props.splice(0).forEach(r => r.remove());
      m.shot({ x: bx + X, z: bz + Z, y: 2.5, yaw: .05, dist: 7.6, pitch: .06 }); mieu.dang = 'wave'; q.g.visible = false; await k.nap(500); await k.say(l.ket, '👧'); await k.say(l.du, '👧');
      q.g.visible = true; q.g.rotation.set(0, .5, 0); m.shot({ x: bx + 3, z: bz + 1.4, y: 2.2, yaw: .1, dist: 12, pitch: .16 }); const noi3 = k.say(l.loi, '☁️'); await k.nap(900); q.move(bx - 9, 13, bz - 6, 2600).catch(() => {}); await noi3; P.yaw = .3; P.anim = 'cheer'; await k.say(l.di, '🧩'); P.anim = 'idle';
    });
    const o = doc(); if (!o.phim) ghi({ ...o, phim: true }); P.x = bx + 1.4; P.z = bz + 4; P.yaw = 0; sau();
  }
  // ---------- đủ sáu mảnh: Miu nhảy ra khỏi tranh, Quái Mây xuống chơi cùng, cả nhóm nhảy mừng
  async function raNgoai(m, k, l, bx, bz) {
    const A = mieu.a.root, q = m.prop(p => may(p, 1), bx - 4, 11, bz - 2, { shadow: false }), dat = (x, y, z) => A.position.set(x - X, y, z - Z);
    m.shot({ x: bx + X - .8, z: bz + .8, y: 2.1, yaw: .1, dist: 11.5, pitch: .16 }); mieu.dang = 'cheer'; G.sfx('star'); await k.tween(900, u => dat(X, Y0 * (1 - u) + Math.sin(u * PI) * 1.6, Z - .5 + 3.3 * u)); G.sfx('pop'); loe('#fff3d6'); C.pal.anim = 'cheer'; await k.say(l.om, '🎉');
    const noi = k.say(l.ban, '☁️'); await k.qua(q.move(bx + 1.4, 2.7, bz + .3, 2000)); q.g.rotation.y = .5; await noi; for (let i = 0; i < 3; i++) m.tween(2600, u => { q.g.scale.setScalar(1 + Math.abs(Math.sin(u * 9)) * .12); }).catch(() => {}); await k.say(l.may2, '☁️'); await k.nap(700);
  }
  // ---------- phim ngắn sau mỗi chương: mảnh tranh bay về khung, sương tan một ô, Miu nói một câu
  async function gan(m) {
    ve(); const o = doc(), n = o.n, i = THUTU[n - 1], b = C.blocks.plaza, bx = b.x, bz = b.z, l = L(...ten()), c = o3(i); phu(o); let r = null; m.freeze(true); if (Math.hypot(P.x - bx - X, P.z - bz - Z) > 14) { P.x = bx + X - 1.8; P.z = bz + 3.6; C.pal.x = bx + X + 2; C.pal.z = bz + 3.4; } C.pal.spot = { x: bx + X + 2.2, z: bz + 2.4 };
    m.clean(() => { cho(); phu(doc()); }); vang(m, bx + 5, bz + 1);
    await chieu(m, async k => {
      m.shot({ x: bx + X, z: bz + .4, y: 2.4, yaw: .1, dist: 11.5, pitch: .14 }); await k.walk(bx + X - 1.8, bz + 2.6); P.yaw = 2.8; P.anim = 'cheer'; r = m.prop(p => gach(p, i), P.x, 3.2, P.z, { shadow: false }); G.sfx('star'); m.tween(1500, u => { r.g.rotation.y = u * PI * 2; }).catch(() => {}); await k.say(manh(n), '🧩'); P.anim = 'idle';
      m.shot({ x: bx + X, z: bz + Z, y: 2.5, yaw: .05, dist: 8, pitch: .06 }); await k.qua(r.move(bx + X + c.x, c.y, bz + Z + .35, 1300, 1.2)); G.sfx('correct'); loe('#fff3d6'); r.remove(); const v = suong[i]; await k.tween(700, u => { v.material.opacity = .8 * (1 - u); }); v.visible = false; vay(true); await k.say(CH[n - 1].mieu, '👧'); P.anim = 'cheer'; if (CH[n]) await k.say(CH[n].goi, '🧩'); else await raNgoai(m, k, l, bx, bz); P.anim = 'idle';
    });
    ghi({ ...doc(), cho: false }); cho(); sau();
  }
  const sau = () => setTimeout(() => { if (!C.on || C.busy) return; dem(); phu(doc()); C.offers(); const d = C.chinh(), n = d && C.who(d.giver); if (n) C.trailTo(n); }, 60);

  // ---------- nối với khung: xong nhiệm vụ chính thì sang bước sau; hết chương thì có mảnh; vào phố lần đầu thì chiếu phim
  // phim mở đầu đợi giọng về máy và đợi bé rảnh tay rồi mới chiếu
  let dangDoi = false; const doi = async () => { if (dangDoi) return; dangDoi = true; const l = L(...ten()); await Promise.all([G.coTieng([l.choi, l.tron, l.may, l.hat, l.vo, l.ket, l.du, l.loi, l.di].filter(Boolean)), new Promise(r => setTimeout(r, 250))]); (function k() { if (!C.on || G.KID !== 'bum' || doc().phim) { dangDoi = false; return; } if (C.busy || C.in || P.car || P.frozen > 0) return setTimeout(k, 400); dangDoi = false; choi(); })(); };
  const choi = () => { const y = C.toys.tranhthan; if (y && C.on && !C.busy && !C.in && !P.car) C.playToy(y); };
  document.addEventListener('city:done', e => {
    if (G.KID !== 'bum') return; const o = doc(), c = CH[o.n]; if (!o.phim || o.cho || !c || e.detail.id !== c.chuoi[o.b]) return;
    if (o.b + 1 < c.chuoi.length) ghi({ ...o, b: o.b + 1 }); else { ghi({ ...o, n: o.n + 1, b: 0, cho: true }); if (!C.auto) (function doi() { if (!C.on || !doc().cho) return; if (C.busy || C.in || P.car || G.isSpeaking() || G.LS.get('chestPending', false) || P.frozen) return setTimeout(doi, 900); choi(); })(); } sau();
  });
  const jobs0 = C.jobs; if (jobs0) C.jobs = () => jobs0().filter(d => !d.chuong || C.auto || (G.KID === 'bum' && doc().phim && (doc().n >= d.chuong || C.chinh() === d)));       // d.chuong: nhiệm vụ chỉ mở khi truyện tới chương đó
  // bảng tên chương hiện 2,6 giây khi bé nhận nhiệm vụ chính: hình, tên chương, bốn chấm cho bốn phần
  const the = () => { kieu(); const o = doc(), c = CH[o.n], e = G.el('div', 'TT-c', `<b>${c.icon}</b><span>Chương ${o.n + 1}<br><u>${c.ten}</u></span><p>${c.chuoi.map((_, i) => `<i class="${i < o.b ? 'x' : i === o.b ? 'o' : ''}"></i>`).join('')}</p>`); C.el.appendChild(e); setTimeout(() => e.classList.add('out'), 2600); setTimeout(() => e.remove(), 3200); };
  const start0 = C.start; C.start = (d, ...a) => { if (!C.auto && G.KID === 'bum' && d && d === C.chinh()) the(); return start0(d, ...a); };
  C.truyen = { doc, choi, phim: () => { ghi({ ...doc(), phim: false }); choi(); } };
  C.sys({
    id: 'tranh',
    init() { const f = C.onOpen; C.onOpen = () => { const can = G.KID === 'bum' && !doc().phim && !C.quiet && !C.auto && !G.MUTE_PHIM; const q = C.quiet; if (can) C.quiet = true; f(); C.quiet = q; ve(); dem(); if (can) doi(); else if (doc().cho && !C.auto) setTimeout(choi, 1500); }; },
    open() { if (suong.length) { cho(); phu(doc()); } }, close() {},
    tick(now) { if (!mieu) return; const gan = !C.in && Math.hypot(C.view.x - tranhG.position.x, C.view.z - tranhG.position.z) < 46; tranhG.visible = gan && G.KID === 'bum'; if (!tranhG.visible) return; const y = C.toys.tranhthan; if (lac) tranhG.position.x = y.x + Math.sin(now * 50) * .06; else tranhG.position.x = y.x; const p = mieu.a.root.position.y; mieu.a.pose(mieu.dang, now); },
  });
})();


// ===== Hệ thống: thú cưng chạy theo bé trong phố =====
// Bé đang chọn thú nào trong tủ đồ (look.pet) thì kid3d.js đã vẽ sẵn con đó bên chân bé. Ở đây MƯỢN chính con đó (không vẽ con thứ hai):
// cho chạy theo sau với dáng riêng, ngồi khi bé đứng yên, lên xe cùng, bấm vào thì nhảy một vòng quanh bé. Vào nhà hoặc đóng phố thì trả lại chỗ cũ.
// Bé chưa có thú cưng: một chú cún con (tự vẽ, 6 lượt vẽ) chạy tới chơi, bé vào nhà thì cún đợi ngoài cửa.
(function () {
  const G = window.G, C = G.CITY, P = C.player, W = C.W, PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, hyp = Math.hypot;
  const turn = (a, b, k) => { let d = (b - a) % (2 * PI); if (d > PI) d -= 2 * PI; if (d < -PI) d += 2 * PI; return a + d * k; }, clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  // s: phóng to so với tủ đồ, h: chỗ để chạm, f: nhịp chân, car: cỡ khi ngồi xe
  const KIND = { pup: { s: 1, h: .6, f: 11, r: .62 }, babydino: { s: 1.65, h: .6, f: 10, r: .55 }, cloudpup: { s: 1.65, h: .6, f: 7, r: .55 }, bunny: { s: 1.6, h: .6, f: 9.5, r: .5 }, starbird: { s: 1.65, h: 1.2, f: 6, r: .45 } };
  const A = { x: 0, z: 0, yaw: 0, v: 0, mv: 0, ph: 0, y: 0, idle: 0, stuck: 0, rest: false, rx: 0, rz: 0, grow: 1, hop: 0, act: '', t0: 0, a0: 0, r0: 0, n: 0, bow: 0, still: 0, peek: false, px: 0, pz: 0, look: 0, lift: 0 };
  let H = null, pup = null, pet = null, owner = null, kind = 'pup', ins = false, car = null, seat = null, shadow = null, keep = [], hearts = null, dummy = null, live = false;
  const HN = 8, hp = new Float32Array(HN * 4); let hi = 0;               // x, y, z, tuổi của từng trái tim

  // ---------- chú cún con: thân, đầu, đôi tai, đuôi, chân trước, chân sau
  function buildPup() {
    const T = window.THREE, g = new T.Group(), fur = '#eba75c', cream = '#fff1dc', brown = '#a8683a', ink = '#2b2140', j = { g };
    const mk = (to, n, x, y, z, f) => { const p = new C.Paint(); f(p); const m = p.mesh(); m.position.set(x, y, z); to.add(m); return (j[n] = m); };
    mk(g, 'body', 0, .42, -.26, p => {
      p.ball(0, .05, .27, .29, fur, { seg: 12, sy: .92, sz: 1.5 }); p.ball(0, -.01, .5, .235, cream, { seg: 9, sy: 1, sz: .9 }); p.ball(.06, .2, .12, .2, brown, { seg: 8, sy: .72, sz: 1.2 });
      p.ring(0, .24, .5, .205, .05, '#ff5d6c', { seg: 14, rx: PI / 2 - .35 }); p.ball(0, .12, .735, .07, '#ffd23f', { seg: 7 });
    });
    mk(j.body, 'head', 0, .4, .58, p => {
      p.ball(0, .13, 0, .335, fur, { seg: 14, sy: .93 }); p.ball(0, .03, .25, .17, cream, { seg: 9, sy: .8, sz: .95 }); p.ball(0, .3, .16, .13, cream, { seg: 8, sy: 1.25, sz: .85 }); p.ball(0, .1, .41, .062, ink, { seg: 7, sy: .8 });
      p.ball(0, -.065, .34, .062, '#ff7d96', { seg: 7, sy: 1.35, sz: .55 });
      for (const s of [-1, 1]) { p.ball(s * .145, .185, .268, .068, ink, { seg: 8, sy: 1.15 }); p.ball(s * .145 + .022, .215, .325, .023, '#ffffff', { seg: 5, flat: 1 }); p.ball(s * .235, .06, .21, .062, '#ff9fb2', { seg: 6, sz: .5 }); }
    });
    mk(j.head, 'ears', 0, .3, -.02, p => { for (const s of [-1, 1]) p.ball(s * .325, -.17, 0, .1, brown, { seg: 8, sy: 2.15, sz: 1.25, rz: s * .3 }); });
    mk(j.body, 'tail', 0, .14, -.1, p => { p.ball(0, .13, -.07, .075, fur, { seg: 7, sy: 2.4, rx: -.45 }); p.ball(0, .28, -.14, .075, cream, { seg: 7 }); });
    const legs = p => { for (const s of [-1, 1]) { p.cyl(s * .16, -.34, 0, .085, .4, fur, { seg: 7, r2: .1 }); p.ball(s * .16, -.33, .04, .1, cream, { seg: 7, sy: .75, sz: 1.25 }); } };
    mk(g, 'front', 0, .4, .25, legs); mk(g, 'hind', 0, .4, -.24, legs); return j;
  }
  const HEART = p => { p.ball(-.13, 0, 0, .17, '#ff5d7a', { seg: 7, sz: .6 }); p.ball(.13, 0, 0, .17, '#ff5d7a', { seg: 7, sz: .6 }); p.at(0, -.04, 0, 0, q => q.cone(0, 0, 0, .27, .36, '#ff5d7a', { rx: PI, seg: 7 })); };

  // ---------- mượn thú của tủ đồ và trả lại đúng như cũ
  const joints = p => [p.g, p.body, p.head, p.tail, ...(p.ears || []), ...(p.wings || [])].filter(Boolean);
  function take(a) { pet = a.rig.pet; kind = KIND[pet.id] ? pet.id : 'babydino'; keep = joints(pet).map(o => [o, o.position.clone(), o.rotation.clone(), o.scale.clone()]); H.add(pet.g); pet.g.position.set(0, 0, 0); pet.g.rotation.set(0, 0, 0); pet.g.scale.setScalar(.9); }
  function give() { if (!pet) return; for (const [o, p, r, s] of keep) { o.position.copy(p); o.rotation.copy(r); o.scale.copy(s); } if (owner && owner.rig.petPivot) owner.rig.petPivot.add(pet.g); else H.remove(pet.g); pet = null; keep = []; }
  function swap(a, inside) {
    const fresh = a !== owner; give(); owner = a; ins = inside; A.act = ''; A.v = A.mv = A.hop = 0; car = seat = null; H.visible = pup.g.visible = false; if (!a || inside) return;
    if (a.rig.pet) take(a); else { kind = 'pup'; pup.g.visible = true; } H.visible = true; if (shadow) shadow.r = KIND[kind].r; beside();
    if (fresh && kind === 'pup' && !P.car) { const y = C.view.yaw + .5; A.x = P.x + sin(y) * 12; A.z = P.z + cos(y) * 12; C.pushOut(A, .45); A.grow = 1; }       // cún từ phía sau máy quay chạy tới
    else A.hop = 1;
  }
  const gx = () => P.x - sin(P.yaw) * 1.75 - cos(P.yaw) * 1.35, gz = () => P.z - cos(P.yaw) * 1.75 + sin(P.yaw) * 1.35;      // sau lưng, bên trái (anh hoặc em chạy bên phải)
  function beside() { A.x = gx(); A.z = gz(); C.pushOut(A, .45); A.yaw = P.yaw; A.v = 0; A.stuck = 0; A.rest = false; A.grow = .05; }

  // ---------- chỗ ngồi trên xe: dò mặt phẳng trống, thấp, không đè lên hai bé. Dò một lần cho mỗi loại xe
  const SEAT = { buggy: { x: -.42, y: 1.9, z: -1.5 }, robotcar: { x: -.5, y: 1.72, z: -1.5 } };      // hai xe này: đậu sau lưng ghế
  function findSeat(c) {
    const id = c.def.id; if (SEAT[id]) return SEAT[id]; const T = window.THREE, ray = new T.Raycaster(), o = new T.Vector3(), dn = new T.Vector3(0, -1, 0), s1 = c.def.seat || [0, .75, 0], s2 = c.def.seat2 || [0, .75, -1.35], hs = {}, X = [-3, -2, -1, 0, 1, 2, 3], st = .27;
    c.g.updateMatrixWorld(true); const top = (i, k) => { const key = i + '_' + k; if (key in hs) return hs[key]; o.set(i * st, 8, k * st).applyMatrix4(c.g.matrixWorld); ray.set(o, dn); const h = ray.intersectObject(c.g, true)[0]; return (hs[key] = h ? h.point.y - c.g.position.y : -9); };
    let best = null; for (const i of X) for (let k = -8; k <= 8; k++) {
      const h = top(i, k); if (h < .4) continue; let lo = h, hi2 = h; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const q = top(i + a, k + b); lo = Math.min(lo, q); hi2 = Math.max(hi2, q); } if (hi2 - h > .16 || h - lo > .5) continue;
      const x = i * st, z = k * st, near = Math.min(...[s1, s2].map(s => (h > s[1] + 1.9 ? 9 : hyp(x - s[0], z - s[2])))); if (near < .95) continue;
      const v = (z + 2.2) * .55 + abs(x) * .2 + h * .2 + (h - lo) * .4;          // càng về đuôi xe càng dễ thấy, vì máy quay đi sau xe
      if (!best || v < best.v) best = { x, z, y: h, v };
    }
    return (SEAT[id] = best || { x: 0, y: 1.6, z: -1.2, v: 9 });
  }

  // ---------- tiếng kêu tự tạo
  const note = (...a) => { if (G.BK && G.BK.note) G.BK.note(...a); }, later = (ms, ...a) => setTimeout(() => { if (C.on) note(...a); }, ms);
  const VOICE = {
    pup: () => { note(430, .11, 'sawtooth', .1, 190); later(170, 470, .13, 'sawtooth', .1, 200); }, babydino: () => { note(230, .2, 'triangle', .22, 420); later(210, 420, .26, 'triangle', .2, 260); },
    cloudpup: () => { note(620, .1, 'triangle', .16, 380); later(160, 700, .14, 'triangle', .16, 420); }, bunny: () => { note(1250, .07, 'sine', .13, 1750); later(120, 1400, .09, 'sine', .13, 2000); }, starbird: () => { for (let i = 0; i < 3; i++) later(i * 110, 1900 + i * 180, .08, 'sine', .11, 2600 + i * 180); },
  };
  function heart(x, y, z) { const k = hi++ % HN * 4; hp[k] = x; hp[k + 1] = y; hp[k + 2] = z; hp[k + 3] = 1; }
  // bấm vào thú: đang đi bộ thì nhảy một vòng quanh bé, trên xe thì xoay tròn tại chỗ
  function play() { if (A.act || C.busy || C.in || !live) return; VOICE[kind](); A.act = P.car ? 'spin' : 'ring'; A.t0 = C.now; A.a0 = Math.atan2(A.x - P.x, A.z - P.z); A.r0 = hyp(A.x - P.x, A.z - P.z); A.n = 0; A.rest = false; heart(H.position.x, H.position.y + 1.2, H.position.z); }
  // đứng sát nhân vật hay xe thì vùng chạm của thú co lại, để bé vẫn bấm trúng bạn ấy, trúng xe (hoặc còi khi đang lái)
  let va = null; const scr = (x, y, z) => { va.set(x, y, z).project(C.cam); return va.z < 1; };
  function reach() {
    let r = G.KID === 'bean' ? 74 : 62; if (!scr(H.position.x, H.position.y + KIND[kind].h, H.position.z)) return r; const x = va.x * innerWidth / 2, y = va.y * innerHeight / 2;
    const near = (o, h) => { if (scr(o.x, h, o.z)) r = Math.min(r, Math.max(30, hyp(va.x * innerWidth / 2 - x, va.y * innerHeight / 2 - y) / 2)); };
    if (P.car) near(P, 1.3); else { for (const n of W.npcs) if (n.g.visible) near(n, 1.6); if (!C.noCar) for (const c of W.garage || []) near(c, 1.4); } return r;
  }
  const tapMe = { get x() { return H.position.x; }, get z() { return H.position.z; }, get h() { return H.position.y + KIND[kind].h; }, get px() { return reach(); }, fn: play };
  function taps() { const on = !C.busy && !A.act && H.visible, l = W.taps, i = l ? l.indexOf(tapMe) : -1; if (on && i < 0) { if (l) l.push(tapMe); else W.taps = [tapMe]; } else if (!on && i >= 0) { l.splice(i, 1); if (!l.length) W.taps = null; } }

  // ---------- đi theo
  // bé đứng yên mà che mất thú (so với máy quay) thì thú lách ra ngồi bên cạnh, phía không có anh em
  function peek() {
    const c = C.cam.position, ax = P.x - c.x, az = P.z - c.z, L = hyp(ax, az) || 1, ux = ax / L, uz = az / L, bx = A.x - P.x, bz = A.z - P.z, side = bx * -uz + bz * ux, deep = bx * ux + bz * uz, q = C.pal, o = q ? (q.x - P.x) * -uz + (q.z - P.z) * ux : 0, od = q ? (q.x - P.x) * ux + (q.z - P.z) * uz : 0;
    const khuat = (deep > .2 && abs(side) < 1.15) || (q && deep > od + .2 && abs(side - o) < .95), chan = (deep < -.2 && abs(side) < .6) || (q && deep < od - .2 && abs(side - o) < .6); if (!khuat && !chan) return;      // bị che, hoặc đứng chắn trước mặt hai bé
    const s = abs(o) > .3 ? -Math.sign(o) : side < 0 ? -1 : 1; A.px = P.x - uz * s * 1.8 - ux * .3; A.pz = P.z + ux * s * 1.8 - uz * .3; A.peek = true; A.rest = false;
  }
  function apart(o, r) { const dx = A.x - o.x, dz = A.z - o.z, d = hyp(dx, dz); if (d < r && d > .01) { A.x = o.x + dx / d * r; A.z = o.z + dz / d * r; } }
  function follow(dt) {
    A.still = P.v < .5 ? A.still + dt : 0; if (!A.still) A.peek = false; else if (A.still > .8 && A.v < .1 && A.still > A.look) { A.look = A.still + 1.2; peek(); } if (!A.still) A.look = 0;
    const x = A.peek ? A.px : gx(), z = A.peek ? A.pz : gz(), d = hyp(x - A.x, z - A.z); if (d > 14) { A.peek = false; beside(); return; }
    if (A.rest && hyp(P.x - A.rx, P.z - A.rz) > .8) A.rest = false;
    const go = !A.rest && (P.v > 2 || d > (A.v > .5 ? .4 : A.peek ? .7 : 1.7)), want = go ? clamp(P.v * .9 + d * 2.6, 3, 13) : 0; A.v += (want - A.v) * (1 - Math.exp(-dt * 9)); if (!go && A.v < .15) A.v = 0;
    if (A.v > .1 && d > .05) {
      const ox = A.x, oz = A.z, leap = kind === 'bunny' ? .45 + Math.max(0, sin(A.ph)) * 1.5 : 1, s = Math.min(d, A.v * leap * dt); A.x += (x - A.x) / d * s; A.z += (z - A.z) / d * s; C.pushOut(A, .45); apart(P, 1); if (C.pal) apart(C.pal, .9);
      for (let i = 0; i < W.npcs.length; i++) if (W.npcs[i].g.visible) apart(W.npcs[i], 1.1);
      if (go) A.yaw = turn(A.yaw, Math.atan2(x - ox, z - oz), 1 - Math.exp(-dt * 10));
      const got = hyp(A.x - ox, A.z - oz); A.stuck = go && got < s * .35 ? A.stuck + dt : Math.max(0, A.stuck - dt * 2);
      if (A.stuck > .9) { A.stuck = 0; if (d > 3.6) beside(); else { A.rest = true; A.rx = P.x; A.rz = P.z; } }                          // vướng tường thì hiện ra cạnh bé, vướng người thì ngồi luôn
    }
    else if (C.pal && hyp(A.x - C.pal.x, A.z - C.pal.z) < .85) { apart(C.pal, .85); C.pushOut(A, .45); }          // anh em đi tới chỗ thú đang ngồi thì thú nhích ra
    if (A.v > .6) A.idle = 0; else { A.idle += dt; const c = C.cam.position, q = A.idle < 2.6 && !C.busy ? P : c; A.yaw = turn(A.yaw, Math.atan2(q.x - A.x, q.z - A.z), 1 - Math.exp(-dt * 5)); }
  }

  // ---------- dáng: m = 0 ngồi, 1 chạy
  function posePup(t, m) {
    const j = pup, s = sin(A.ph), n = 1 - m, b = A.bow * n, sit = n - b; j.g.position.y = m * Math.max(0, s) * .17;
    j.body.position.y = .42 - sit * .19; j.body.rotation.x = -.62 * sit + .34 * b + m * sin(A.ph + .9) * .16; j.body.scale.y = 1 + n * sin(t * 3.2) * .02;
    j.front.position.set(0, .4 + sit * .03 - b * .14, .25 - sit * .11); j.front.rotation.x = m * s * .85 - sit * .1 - b * 1.05; j.hind.position.set(0, .4 - sit * .24, -.24 + sit * .06); j.hind.rotation.x = -m * sin(A.ph + .5) * .85 - sit * 1.42;
    j.head.rotation.set(.56 * sit - .4 * b - m * sin(A.ph + .9) * .12, 0, n * sin(t * .95) * .2); j.ears.rotation.x = m * (.35 + s * .45) + n * sin(t * 2.1) * .07; j.tail.rotation.set(-.35 * m, 0, sin(t * (m > .5 || b > .3 ? 17 : 10)) * .65);
  }
  function posePet(t, m) {
    const p = pet, b = p.body, s = sin(A.ph), n = 1 - m; let y = 0, sq = 1 + n * sin(t * 2.8) * .02, rx = 0, ry = 0, rz = 0;
    if (kind === 'babydino') { y = m * abs(s) * .05; rx = m * .1 - n * .15; ry = m * s * .2; rz = m * s * .2; p.head.rotation.set(m * abs(s) * .12 + n * .12, n * sin(t * .8) * .35, -rz * .6); p.tail.rotation.set(0, m * -s * .6 + n * sin(t * 4) * .45, 0); }        // lạch bạch
    else if (kind === 'cloudpup') { y = m * (.2 + s * .07); rx = m * .2; rz = m * sin(A.ph * .5) * .12; sq -= n * .05; p.head.rotation.set(-rx * .7, 0, n * sin(t * 1.1) * .16); for (let i = 0; i < 2; i++) { const e = p.ears[i].rotation; e.x = m * .7; e.z = (i ? 1 : -1) * (m * .7 + n * sin(t * 2) * .06); } p.tail.rotation.set(0, sin(t * 13) * .6, 0); }   // lướt là là trên mây
    else if (kind === 'starbird') { y = m * (.62 + sin(t * 5) * .08) ; rx = m * .3; rz = m * sin(t * 2.6) * .2 + n * sin(t * 1.4) * .08; ry = n * sin(t * .7) * .4; const f = m > .15 ? sin(t * 26) * .75 : Math.max(0, sin(t * 1.3) - .8) * 4 * sin(t * 24); p.wings[0].rotation.z = .15 + f; p.wings[1].rotation.z = -.15 - f; y += n * -.02; }          // bay, tới nơi thì đậu xuống
    else { const up = Math.max(0, s); y = m * up * .3; rx = m * (.12 - up * .3); sq = m * (up > .05 ? 1 + up * .1 : .86) + n * sq; p.head.rotation.set(m * up * .1, 0, n * sin(t * 1.2) * .16); for (let i = 0; i < 2; i++) { p.ears[i].rotation.x = -m * (.25 + up * .6) - n * Math.max(0, sin(t * 1.7 + i * .5) - .75) * 1.6; } }        // nhảy cóc
    b.position.set(0, y, 0); b.rotation.set(rx, ry, rz); b.scale.set(1 / Math.sqrt(sq), sq, 1 / Math.sqrt(sq));
  }

  C.sys({
    id: 'vatnuoi',
    init() {
      const T = window.THREE; H = new T.Group(); pup = buildPup(); H.add(pup.g); H.visible = false; C.scene.add(H); shadow = C.shadow(H, .6); dummy = new T.Object3D(); va = new T.Vector3();
      const p = new C.Paint(); HEART(p); hearts = new T.InstancedMesh(p.mesh().children[0].geometry, C.mat(), HN); hearts.frustumCulled = false; hearts.visible = false; C.scene.add(hearts);
    },
    open() { give(); owner = null; live = true; }, close() { live = false; if (!H) return; const l = W.taps, i = l ? l.indexOf(tapMe) : -1; if (i >= 0) { l.splice(i, 1); if (!l.length) W.taps = null; } give(); owner = null; H.visible = hearts.visible = false; hp.fill(0); },
    tick(now, dt) {
      if (!H || !live) return; const a = C.hero.a, inside = !!C.in; if (a !== owner || inside !== ins) swap(a, inside); if (inside || !a) { taps(); hearts.visible = false; return; }
      const K = KIND[kind], c = P.car; let hop = 0, spin = 0;
      if (c !== car) { car = c; A.act = ''; A.hop = 1; if (c) seat = findSeat(c); else { seat = null; beside(); A.grow = 1; } }
      if (A.act && C.busy) A.act = '';
      if (c) { A.v = 0; A.idle = 0; A.x = P.x + sin(P.yaw) * seat.z + cos(P.yaw) * seat.x; A.z = P.z + cos(P.yaw) * seat.z - sin(P.yaw) * seat.x; A.yaw = P.yaw; hop = Math.min(1, P.v / 12) * abs(sin(now * 8)) * .06; }
      if (A.act === 'ring') {
        const u = Math.min(1, (now - A.t0) / 2.5), k = Math.min(1, u * 5), g = A.a0 + u * 2 * PI, r = A.r0 + (1.75 - A.r0) * k; A.x = P.x + sin(g) * r; A.z = P.z + cos(g) * r; C.pushOut(A, .4); A.yaw = turn(A.yaw, g + PI / 2, Math.min(1, dt * 14)); A.v = 6; hop = abs(sin(u * PI * 6)) * .6; A.idle = 0;
        const n = Math.floor(u * 6); if (n > A.n) { A.n = n; heart(A.x, 1.5, A.z); note(523 * Math.pow(2, [0, 2, 4, 7, 9, 12][n - 1] / 12), .12, 'triangle', .13); } if (u >= 1) { A.act = ''; A.v = 0; A.rest = true; A.peek = false; A.rx = P.x; A.rz = P.z; A.still = 0; }
      } else if (A.act === 'spin') { const u = Math.min(1, (now - A.t0) / 1.4), n = Math.floor(u * 3); spin = u * 4 * PI; hop = abs(sin(u * PI * 3)) * .5; if (n > A.n) { A.n = n; heart(A.x, H.position.y + 1.1, A.z); } if (u >= 1) A.act = ''; }
      else if (!c) { follow(dt); if (P.anim === 'cheer' && A.v < .5) hop = abs(sin(now * 6 + 1)) * .4; }
      if (A.hop > 0) { A.hop = Math.max(0, A.hop - dt * 2.4); hop += sin(A.hop * PI) * .6; } A.grow = Math.min(1, A.grow + dt * 4);
      const m = (A.mv += ((A.act === 'ring' ? .85 : clamp((A.v - .3) / 2.2, 0, 1)) - A.mv) * (1 - Math.exp(-dt * 10))); A.ph = (A.ph + dt * (K.f + A.v * .55)) % (4 * PI);
      A.bow += ((kind === 'pup' && !c && !C.busy && A.idle > 6 && A.idle % 9 > 7 ? 1 : 0) - A.bow) * (1 - Math.exp(-dt * 7));                 // thỉnh thoảng cún chúi đầu rủ chơi
      if (pet) posePet(now, m); else posePup(now, m);
      let up = 0; if (!c) for (let i = 0; i < W.pads.length; i++) { const s = W.pads[i]; if (!s.off && s.high && hyp(A.x - s.x, A.z - s.z) < s.r) up = .27; } A.lift += (up - A.lift) * Math.min(1, dt * 14);      // đứng trên bệ đáp án thì chân không lún
      H.position.set(A.x, .14 + (c ? seat.y : A.lift) + hop, A.z); H.rotation.y = A.yaw + spin; H.scale.setScalar(K.s * (c ? .85 : 1) * A.grow); H.visible = a.root.visible;
      taps();
      let any = false; for (let i = 0; i < HN; i++) { const k = i * 4; if (hp[k + 3] > 0) { any = true; hp[k + 3] = Math.max(0, hp[k + 3] - dt * .85); hp[k + 1] += dt * 1.3; if (c) { hp[k] += sin(P.yaw) * P.v * dt; hp[k + 2] += cos(P.yaw) * P.v * dt; } } }
      hearts.visible = any; if (any) { for (let i = 0; i < HN; i++) { const k = i * 4, u = hp[k + 3]; dummy.position.set(hp[k] + sin(u * 9 + i) * .12, hp[k + 1], hp[k + 2]); dummy.rotation.y = C.view.yaw; dummy.scale.setScalar(u > 0 ? Math.min(1, u * 3, (1 - u) * 8) * 1.1 + .001 : 0); dummy.updateMatrix(); hearts.setMatrixAt(i, dummy.matrix); } hearts.instanceMatrix.needsUpdate = true; }
    },
  });
  C.vatnuoi = { play, get kind() { return kind; }, get at() { return A; }, get g() { return H; }, seat: findSeat };
})();


// ===== Hệ thống: xe buýt đi nhanh. 13 trạm (quảng trường, 4 khu góc phố, sân đón 8 vùng); đứng gần trạm bấm 🚌, chọn hình nơi muốn tới, hai bé lên xe chạy vài giây là tới =====
// Không có lời đọc, chỉ tiếng động. Dùng chung:
//   C.xebuyt.di(id) → Promise<bool>   đi tới khu hoặc vùng bất kỳ. Trả false nếu bé đang làm việc, đang trong nhà, đang lái xe, đang bị khoá, hoặc không có nơi đó
//   C.xebuyt.tram = [{ id, name, icon, x, z, ry, y }]   các trạm; x, z là chỗ đứng chờ, null khi trạm chưa dựng (vùng ngoài chỉ dựng khi bé tới gần)
// Trạm trong phố tự tìm chỗ trống ngay lúc khung dựng phố (trước khi khung tính đường). Trạm ở vùng đợi mảnh đất quanh sân đón dựng xong mới tìm chỗ, rồi báo khung bằng C.bakeThem.
(function () {
  const G = window.G, C = G.CITY, P = C.player, W = C.W, PI = Math.PI, sin = Math.sin, cos = Math.cos, hyp = Math.hypot, abs = Math.abs, max = Math.max, kep = (v, a, b) => Math.max(a, Math.min(b, v));
  const GOC = ['plaza', 'beach', 'space', 'zoo', 'art'], RONG = 2.1, SAU = .85, LUI = 2.5;      // nửa bề ngang, nửa bề sâu của trạm; trạm nằm sau chỗ đứng LUI
  const PHIM = { len: .95, chay: 3.1, dung: .5 }, DAI = 60;                                   // lên xe, chạy, dừng (giây); quãng đường xe chạy trong phim
  const PX = -3000, PZ = 0;                                                                   // chỗ dựng cảnh phim, xa hẳn thành phố và dãy núi xa
  const HINH = { zoo: '🐘' };                                                                 // sở thú và thảo nguyên cùng hình hươu cao cổ: trên bảng phải khác nhau
  const LOI = { zoo: [-6, 6, -8.4, 0] };                                                       // lối đi trạm không được bịt: qua cổng hươu cao cổ
  const tram = [], cho = [];                                                                  // cho: trạm ở vùng còn đợi mảnh đất

  // ---------- hình trạm: gốc là chỗ đứng chờ, trạm ở phía sau lưng (bắc), mặt mở ra phía nam
  function veTram(p) {
    const X = '#25b8b0', K = '#fffaf0', V = '#ffd23f', D = '#ff7a6b', z = -LUI;
    p.slab(0, z + .1, 4.6, 2, '#d9cdb8', .1); p.slab(0, z + 1.02, 4.2, .2, V, .12);
    for (const s of [-1, 1]) { p.cyl(s * 1.7, 0, z - .55, .09, 2.72, X, { seg: 7 }); p.cyl(s * 1.7, 0, z + .5, .07, 2.6, X, { seg: 7 }); }
    p.box(0, .95, z - .6, 3.3, 1.35, .07, '#a9e4ff', { top: '#e2f7ff' }); p.box(0, .85, z - .6, 3.4, .1, .13, X); p.box(0, 2.28, z - .6, 3.4, .1, .13, X);
    p.box(1.7, .95, z - .03, .07, 1.35, .95, '#a9e4ff', { top: '#e2f7ff' });
    // mái cong sọc, viền vàng
    for (let i = 0; i < 8; i++) { const u = (i - 3.5) / 3.5; p.box((i - 3.5) * .53, 2.86 - u * u * .24, z, .55, .15, 1.75, i % 2 ? K : D, { rz: -u * .13 }); }
    p.box(0, 2.58, z + .84, 4.1, .1, .08, V);
    // ghế gỗ, hai gối màu
    p.box(-.15, .52, z - .22, 2.7, .13, .56, '#c98a4b'); p.box(-.15, .84, z - .47, 2.7, .42, .09, '#d99a5a'); for (const x of [-1.25, .95]) p.box(x, 0, z - .22, .14, .52, .48, '#5b6478');
    p.soft(-.95, .64, z - .2, .5, .14, .44, V, { b: .06 }); p.soft(.65, .64, z - .2, .5, .14, .44, '#ff9fc4', { b: .06 });
    // cột biển hình xe buýt, thấy được từ hai phía
    p.cyl(-2.05, 0, z + .55, .15, .16, '#5b6478', { seg: 8 }); p.cyl(-2.05, 0, z + .55, .075, 3.4, '#5b6478', { seg: 7 });
    p.cyl(-2.05, 3.98, z + .49, .74, .12, '#2b2140', { rx: PI / 2, seg: 20 }); p.cyl(-2.05, 3.98, z + .48, .66, .14, V, { rx: PI / 2, seg: 20, flat: 1 });
    p.sign(-2.05, 3.36, z + .635, '🚌', { w: 1.24, h: 1.24, bg: 'none', board: false }); p.sign(-2.05, 3.36, z + .465, '🚌', { w: 1.24, h: 1.24, bg: 'none', board: false, ry: PI });
    // chậu hoa bên kia
    p.box(2.02, 0, z - .1, .36, .36, 1.2, '#c9603f'); for (let i = 0; i < 4; i++) { p.ball(2.02, .5, z - .55 + i * .3, .17, ['#ff7aa2', V, '#ffffff', '#b48cff'][i], { seg: 6 }); }
    p.solid(0, z - .1, 4.2, 1.35);
  }

  // ---------- tìm chỗ trống. O: { ox, oz: gốc toạ độ; giu: chữ nhật phải để trống; hop: giới hạn [x0, x1, z0, z1]; tranh: [[x, z, r]]; dinh: đỉnh hình đã vẽ; diem: điểm phải đi thẳng ra được; duong: tránh mặt đường }
  function tim(O) {
    let best = null; const [x0, x1, z0, z1] = O.hop, g = O.giu;
    for (const ry of [0, -PI / 2, PI / 2]) {
      const fx = sin(ry), fz = cos(ry), hx = ry ? SAU : RONG, hz = ry ? RONG : SAU;
      for (let x = x0; x <= x1; x += .5) for (let z = z0; z <= z1; z += .5) {
        const ax = x + fx * LUI, az = z + fz * LUI; let diem = O.gia(x, z, ax, az, ry); if (best && diem >= best.diem) continue;
        if (x - hx < x0 || x + hx > x1 || z - hz < z0 || z + hz > z1) continue;
        if (x + hx > g[0] && x - hx < g[1] && z + hz > g[2] && z - hz < g[3]) continue; if (ax > g[0] && ax < g[1] && az > g[2] && az < g[3]) continue;
        const l = O.loi; if (l && x + hx > l[0] && x - hx < l[1] && z + hz > l[2] && z - hz < l[3]) continue;
        if (O.tranh.some(t => hyp(t[0] - ax, t[1] - az) < t[2] || (abs(t[0] - x) < hx + Math.min(t[2] * .4, 1.4) && abs(t[1] - z) < hz + Math.min(t[2] * .4, 1.4)))) continue;
        let ok = C.free(O.ox + ax, O.oz + az, 1); for (let i = -1; i <= 1 && ok; i += .25) for (let j = -1; j <= 1 && ok; j += .25) { const wx = O.ox + x + i * hx, wz = O.oz + z + j * hz; if (!C.free(wx, wz, .35) || (O.duong && (C.onRoad(wx, wz) || C.onRoad(O.ox + ax, O.oz + az)))) ok = false; } if (!ok) continue;
        const V = O.dinh; for (let i = 0; i < V.length && ok; i += 3) if (V[i + 1] < 3.2 && abs(V[i] - x) < hx + .15 && abs(V[i + 2] - z) < hz + .15) ok = false; if (!ok) continue;
        let vuong = 0, chan = 0; for (let i = 0; i < V.length && ok; i += 3) { const u = V[i] - ax, w = V[i + 2] - az, y = V[i + 1]; if (y > 2.4 && w > 1.4 && w < 9 && abs(u) < 3.2) chan++; if (y > 5.2) continue; if (y > .5 && y < 2.4 && abs(u) < 1.05 && abs(w) < 1.05) ok = false; else if (y > 1.2 && abs(u) < 1.7 && w > -1 && w < 2) vuong = 6; } if (!ok) continue; diem += vuong + (chan > 150 ? 14 : 0); if (best && diem >= best.diem) continue;      // chỗ đứng không có vật; bị dù, cành cây che thì chỉ chọn khi quanh đó hết chỗ; khối lớn đứng giữa máy quay và trạm (chan, như con hươu ở cổng sở thú) cũng vậy
        if (!O.diem.some(([bx, bz]) => { const n = Math.ceil(hyp(bx - ax, bz - az)); for (let i = 1; i <= n; i++) if (!C.free(O.ox + ax + (bx - ax) * i / n, O.oz + az + (bz - az) * i / n, .8)) return false; return true; })) continue;
        best = { x: ax, z: az, ry, diem, khuat: !!l && az < 0 };
      }
    }
    return best;
  }
  // người dân có việc đứng cách dưới 3,8 thì khung hiện nút 💬 thay nút 🚌: tránh xa chỗ họ làm, hết chỗ mới chịu gần hơn
  const timXa = f => f(4.35) || f(3.4) || f(2.7);
  // những thứ phải tránh trong một khu hoặc vùng: người, chỗ người dân làm việc, đồ chơi, cửa nhà, xe trong gara
  function tranhCua(b, id, me, xa) {
    const L = []; for (const n of Object.values(C.npcs)) if (n.block === id) { L.push([...n.at, 4.4]); for (const w of n.viec || []) L.push([...w.at, xa]); for (const w of n.walk || []) L.push([...w, 2.4]); }
    for (const y of Object.values(C.toys)) if (y.block === id && y !== me && !y.room) L.push([...y.at, 4.4]);
    for (const r of Object.values(C.rooms)) if (r.block === id) { L.push([...r.door, 3.6]); if (r.dx != null) L.push([r.dx - b.x, r.dz - b.z, 3.6]); }
    for (const s of C.garageSpots || []) L.push([s.x - b.x, s.z - b.z, 4.5]); return L;
  }
  const v3 = () => new window.THREE.Vector3();
  function dinhCua(g, b, x0, x1, z0, z1) {                                                     // đỉnh cao hơn mặt đất của hình đã dựng, toạ độ tính từ tâm nơi đó
    const V = [], v = v3(); g.updateMatrixWorld(true); g.traverse(o => { const a = o.geometry && o.geometry.attributes.position; if (a) for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i).applyMatrix4(o.matrixWorld); const x = v.x - b.x, z = v.z - b.z; if (v.y > .36 && v.y < 9 && x > x0 && x < x1 && z > z0 && z < z1) V.push(x, v.y, z); } }); return V;
  }
  const gocKhu = (id, me) => {
    const b = C.blocks[id], dinh = dinhCua(b.g, b, -17, 17, -17, 17); return timXa(xa => tim({ ox: b.x, oz: b.z, loi: LOI[id], giu: [-11.85, 11.85, -.4, 15.9], hop: [-16.5, 16.5, -15.5, 16], tranh: tranhCua(b, id, me, xa), dinh, diem: [[-9, 8], [9, 8], [0, 5], [-9, 3], [9, 3], [-9, 13], [9, 13]],
      gia: (x, z, ax, az, ry) => hyp(abs(ax) - 12.5, az - 4) + (az < 1 ? 5 : 0) + max(0, az - 6) + (ry ? 1.5 : 0) }));
  };
  const gocVung = (v, me) => {
    const [hx, hz] = v.hub, b = { x: v.x + hx, z: v.z + hz }, V = [];
    for (const t of v.tiles) if (t.g && hyp(t.x - b.x, t.z - b.z) < 24 + t.r) for (const q of dinhCua(t.g, b, -23, 23, -20, 20)) V.push(q);
    return timXa(xa => tim({ ox: b.x, oz: b.z, giu: [-11.85, 11.85, -8.5, 8.5], hop: [-22, 22, -19, 19], tranh: tranhCua(v, v.id, me, xa).map(t => [t[0] - hx, t[1] - hz, t[2]]), dinh: V, duong: true, diem: [[-7, -5], [7, -5], [0, -4], [-8, 0], [8, 0], [-7, 5], [7, 5]],
      gia: (x, z, ax, az, ry) => hyp(abs(ax) - 6, az + 9) + (ry ? 4 : 0) + (az > 0 ? 8 : 0) }));
  };

  // ---------- khai báo trạm và nút 🚌
  const ghi = (t, x, z, ry) => { t.x = x; t.z = z; t.ry = ry; };
  function khai(id, vung) {
    const n = C.noi(id), t = { id, name: n.name, icon: HINH[id] || n.icon, x: null, z: null, ry: 0, y: null, vung }; tram.push(t);
    const y = { id: 'xebuyt_' + id, block: id, icon: '🚌', name: 'Xe buýt', kid: 'both', r: 3.3, lines: () => [], run: m => chon(m, t) };
    if (vung) { y.at = [n.hub[0] - 6, n.hub[1] - 9]; cho.push(t); }
    else {                                                                                       // khung hỏi `at` ngay trước khi dựng trạm, lúc đó mọi khu đã có vật cản: tìm chỗ đúng một lần
      let at = null; Object.defineProperty(y, 'at', { enumerable: true, get() { const b = C.blocks[id]; if (at) return at; if (!C.scene || !b.g || !Object.values(C.blocks).every(k => k.g)) return [12.5, 9]; at = [12.5, 9]; const k = gocKhu(id, y); if (!k) { console.warn('CITY xe buýt: không có chỗ đặt trạm ở', id); t.hong = true; return at; } at = [k.x, k.z]; t.khuat = k.khuat; ghi(t, b.x + k.x, b.z + k.z, k.ry); return at; } });
      y.build = p => { if (!t.hong) p.at(0, 0, 0, t.ry, veTram); };
    }
    C.toy(y); t.y = C.toys[y.id];
  }
  // trạm của vùng: đủ mảnh quanh sân đón thì đặt
  function datVung(t) {
    const v = C.VUNG[t.id], hx = v.x + v.hub[0], hz = v.z + v.hub[1]; for (const [i, j] of v.manh) { const x = v.x - v.w / 2 + (i + .5) * v.tw, z = v.z - v.d / 2 + (j + .5) * v.td; if (abs(x - hx) < v.tw / 2 + 22 && abs(z - hz) < v.td / 2 + 19 && !v.tiles.some(q => q.i === i && q.j === j && q.g)) return false; }
    const k = gocVung(v, t.y), y = t.y; if (!k) { console.warn('CITY xe buýt: không có chỗ đặt trạm ở', t.id); t.hong = true; y.x = y.z = null; return true; }
    y.at = [k.x + v.hub[0], k.z + v.hub[1]]; y.x = hx + k.x; y.z = hz + k.z; t.khuat = k.khuat; ghi(t, y.x, y.z, k.ry); const p = new C.Paint(); p.at(0, 0, 0, k.ry, veTram);
    y.g = p.mesh(); y.g.position.set(y.x, .14, y.z); C.scene.add(y.g); y.parts = p.parts; y.all = p.all; const L = p.solids.map(s => ({ x0: s.x0 + y.x, x1: s.x1 + y.x, z0: s.z0 + y.z, z1: s.z1 + y.z })); L.forEach(C.addSolid); C.bakeThem(L); return true;
  }
  const datCho = mot => { for (let i = cho.length; i--;) if (datVung(cho[i])) { cho.splice(i, 1); if (mot) return; } };                       // mot: mỗi nhịp một trạm cho khỏi khựng

  // ---------- bảng chọn: bản đồ bằng hình, mỗi nơi nằm đúng hướng thật (bắc ở trên)
  const CSS = `
.XB{position:absolute;inset:0;z-index:46;background:rgba(43,33,64,.55);display:flex;align-items:center;justify-content:center;animation:CT-fi .2s}
.XB-b{position:relative;width:min(1130px,94vw,150vh);height:min(752px,94vh,62.5vw);border-radius:44px;background:#fffaf0;border:7px solid #2b2140;box-shadow:0 12px 0 rgba(0,0,0,.3);box-sizing:border-box;container-type:size}
.XB-b>svg{position:absolute;inset:0;width:100%;height:100%}
.XB-b button{position:absolute;width:17.6cqh;height:17.6cqh;margin:-8.8cqh 0 0 -8.8cqh;border-radius:34%;border:6px solid #2b2140;box-shadow:0 7px 0 #2b2140;font-size:10.4cqh;line-height:1;padding:0;display:flex;align-items:center;justify-content:center;color:#2b2140}
.XB-b button:active{transform:translateY(5px);box-shadow:0 2px 0 #2b2140}.XB-b button.day{box-shadow:0 0 0 7px #ffd23f;opacity:1}
.XB-b button.day i{position:absolute;font-style:normal;left:50%;top:-6.6cqh;font-size:8cqh;transform:translateX(-50%);animation:XB-n .6s ease-in-out infinite alternate}@keyframes XB-n{to{transform:translate(-50%,-1.6cqh)}}
.XB-b button.di{animation:CT-p .35s 3}
.XB-x{position:absolute;left:16px;top:14px;width:92px;height:92px;border-radius:50%;background:#fffaf0;border:5px solid #2b2140;font-size:46px;box-shadow:0 6px 0 rgba(0,0,0,.2);z-index:1;color:#2b2140;padding:0}
.XB-t{position:absolute;inset:0;z-index:27}.XB-t button{position:absolute;right:36px;bottom:40px;width:120px;height:120px;border-radius:50%;background:#ffd23f;border:6px solid #2b2140;font-size:58px;box-shadow:0 7px 0 rgba(0,0,0,.25);color:#2b2140;padding:0}
.XB-m{position:absolute;inset:0;z-index:80;background:#25b8b0;opacity:0;transition:opacity .22s;display:flex;align-items:center;justify-content:center;font-size:150px;pointer-events:none}.XB-m.kin{opacity:1;pointer-events:auto}
`;
  let css = false;
  const viTri = id => { const v = C.VUNG[id]; if (v) return [12 + (v.sx + 1) * 38, 13 + (v.sz + 1) * 37.5]; const b = C.blocks[id]; return [50 + Math.sign(b.x) * 19, 50.5 + Math.sign(b.z) * 18.75]; };
  function bang(m, day) {
    if (!css) { css = true; const s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s); }
    return m.guard(new Promise(res => {
      const e = G.el('div', 'XB'), t0 = performance.now(), b = G.el('div', 'XB-b'), x = G.el('button', 'XB-x', '✖'); let hen = 0; const xong = v => { clearTimeout(hen); e.remove(); res(v); }, doi = () => { clearTimeout(hen); hen = setTimeout(() => xong(null), 40000); };   // bé bỏ đi thì tự đóng
      b.innerHTML = '<svg viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" stroke-linejoin="round"><rect x="1" y="1.4" width="98" height="97.2" rx="3" fill="#cdeec0"/><g stroke="#8a93a8" stroke-width="22" stroke-linecap="round"><path vector-effect="non-scaling-stroke" d="M12 13H88V88H12ZM31 31.75H69V69.25H31ZM31 13V88M69 13V88M12 50.5H88"/></g><g stroke="#fff6cf" stroke-width="3" stroke-dasharray="14 14"><path vector-effect="non-scaling-stroke" d="M12 13H88V88H12ZM31 31.75H69V69.25H31ZM31 13V88M69 13V88M12 50.5H88"/></g></svg>';
      for (const t of tram) {
        const [l, tp] = viTri(t.id), n = C.noi(t.id), o = G.el('button', t === day ? 'day' : '', t.icon + (t === day ? '<i>🚌</i>' : '')); o.style.cssText = `left:${l}%;top:${tp}%;background:${n.ground || '#9be07f'}`; o.dataset.noi = t.id; o.setAttribute('aria-label', t.name);
        o.onclick = () => { if (performance.now() - t0 < 450 || e._chon) return; if (t === day) { G.sfx('pop'); doi(); return; } e._chon = true; G.sfx('star'); o.classList.add('di'); clearTimeout(hen); hen = setTimeout(() => xong(t.id), 420); }; b.appendChild(o);
      }
      x.setAttribute('aria-label', 'Đóng'); x.onclick = () => { if (e._chon) return; G.sfx('tap'); xong(null); }; e.append(b, x); C.el.appendChild(e); doi(); m.clean(() => xong(null));
    }));
  }
  async function chon(m, t) { m.freeze(true); const id = await bang(m, t); if (id) await chay(m, id); }

  // ---------- đoạn phim: xe thật chạy trên một con đường dựng tạm
  const cay = { tuyet: 'pine', rung: 'pine', vinh: 'palm', dao: 'palm', beach: 'palm', khunglong: 'palm' };
  function canh(p, tu, den) {
    const a = tu.ground || '#9be07f', b = den.ground || '#9be07f', giua = DAI * .55;
    p.slab(giua - 100, 0, 200, 200, a, .02); p.slab(giua + 100, 0, 200, 200, b, .02); p.slab(DAI / 2, .6, 300, 6.4, '#70798c', .06); for (const z of [-3.5, 4.7]) p.slab(DAI / 2, z, 300, 1.6, '#e6dccb', .1); for (let x = -30; x < DAI + 34; x += 4.4) p.slab(x, -.9, 2.2, .24, '#fff6cf', .075);
    for (let i = 0; i < 9; i++) { const x = -34 + i * 16; p.ball(x, -3, -36 - (i % 3) * 5, 12 + (i % 4) * 2.5, x < giua ? a : b, { sy: .75, seg: 10 }); }
    const nha = ['#ffe2b0', '#ffd0da', '#cfe9ff', '#e4d6ff'], mai = ['#e8604c', '#ff9f43', '#4d8fd6', '#8a6bd0'];
    for (let i = 0; i < 17; i++) {
      const x = -24 + i * 6.2, d = x < giua ? tu : den, k = cay[d.id] || 'round'; if (abs(x - DAI) < 5) continue;
      if (i % 3 === 1 && !d.vung) { const c = i % 4; p.box(x, 0, -9.4, 4.4, 3.4, 3.4, nha[c]); p.roof(x, 3.4, -9.4, 4.4, 1.9, 5.2, mai[c], { ry: PI / 2 }); p.box(x, 0, -7.68, 1, 1.8, .1, '#c9603f'); for (const s of [-1, 1]) p.box(x + s * 1.4, 1.2, -7.68, .9, .9, .1, '#8fd9ff', { top: '#d6f4ff' }); }
      else { p.tree(x, -7.4 - (i % 2) * 2.4, { kind: k, s: 1.05 + (i % 3) * .2 }); p.bush(x + 2.4, -6, .9); }
      if (i % 2) p.flowers(x + 1, 6.6, 4, 3, .8);
    }
    for (const x of [-2.6, DAI + 3.4]) { p.cyl(x, 0, 4.7, .07, 2.5, '#5b6478', { seg: 6 }); p.cyl(x, 2.95, 4.66, .5, .1, '#ffd23f', { rx: PI / 2, seg: 16, flat: 1 }); p.sign(x, 2.51, 4.78, '🚌', { w: .88, h: .88, bg: 'none', board: false }); }
    // cổng chào nơi tới: hình to, không chữ
    for (const s of [-1, 1]) p.cyl(DAI + s * 2.1, 0, -5.4, .18, 4, '#7a5236', { seg: 8 }); p.box(DAI, 3.02, -5.39, 5.2, 3.26, .14, '#ff7a6b');
    for (let i = 0; i < 9; i++) p.ball(DAI - 2.6 + i * .65, 6.5, -5.35, .22, ['#ff7aa2', '#ffd23f', '#7fd0ff'][i % 3], { seg: 6 });
  }
  // hình trên cổng chào có tấm ảnh nhỏ riêng: tấm ảnh chung của khung đã đầy khi dựng đủ tám vùng
  function hinhCong(m, g, icon) {
    const T = window.THREE, cv = document.createElement('canvas'); cv.width = 320; cv.height = 198; const c = cv.getContext('2d'); c.fillStyle = '#fffaf0'; c.fillRect(0, 0, 320, 198); c.fillStyle = '#2b2140'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '140px "Baloo 2","Nunito",Arial,sans-serif'; c.fillText(icon, 160, 108);
    const t = new T.CanvasTexture(cv), geo = new T.PlaneGeometry(5, 3.1), mat = new T.MeshBasicMaterial({ map: t }), h = new T.Mesh(geo, mat); t.colorSpace = T.SRGBColorSpace; h.position.set(DAI, 4.65, -5.3); g.add(h); m.clean(() => { t.dispose(); geo.dispose(); mat.dispose(); });
  }
  const banh = { goc: 0 };
  function veXe(p) {
    C.cars.bus.build(p, (x, z, r = .5, mau) => p.part(x, r, z, q => { q.cyl(.18, 0, 0, r, .36, '#39324f', { rz: PI / 2, seg: 14 }); q.cyl(x > 0 ? .2 : -.12, 0, 0, r * .5, .1, mau || '#e8edf5', { rz: PI / 2, seg: 8 }); q.box(0, -.06, 0, .42, .12, r * 1.2, '#cfd6e2'); }, g => { g.rotation.x = banh.goc; }));
  }
  const muot = u => u * u * (3 - 2 * u), cap = ms => new Promise(r => setTimeout(r, C.auto ? 20 : ms));
  async function chay(m, id) {
    const noi = C.noi(id); if (!noi) return false; const tu = C.vungAt(P.x, P.z) || Object.values(C.blocks).sort((a, b) => hyp(a.x - P.x, a.z - P.z) - hyp(b.x - P.x, b.z - P.z))[0];
    if (!css) { css = true; const s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s); }
    m.freeze(true); const man = G.el('div', 'XB-m', '🚌'); let xong = false; C.el.appendChild(man); m.clean(() => { if (!xong) man.remove(); }); void man.offsetWidth; const kin = v => { man.classList.toggle('kin', v); return m.guard(cap(250)); };
    G.sfx('pop'); await kin(true);
    // dựng cảnh
    const nen = m.prop(p => canh(p, tu, noi), PX, -.14, PZ, { shadow: false }), xe = m.prop(veXe, PX, 0, PZ, { ry: PI / 2, sr: 2.7 }), be = C.hero.a.root, em = C.pal.a.root, V = C.view, A = C.amthanh; banh.goc = 0; hinhCong(m, nen.g, HINH[id] || noi.icon);
    const tong = PHIM.len + PHIM.chay + PHIM.dung; let t0 = null, s = 0, v = 0, ra = null, coi = 0, nhay = 0; const s2 = { x: PX, z: PZ, y: 2.7, yaw: 0, dist: 15, pitch: .17 }; m.shot(s2); V.x = PX; V.z = PZ; V.yaw = 0; V.dist = 15; V.pitch = .17; V.y = 2.7; P.anim = C.pal.anim = 'sit';
    const ngoi = (r, u, x0, sz) => {                                                             // u 0..1: từ vỉa hè nhảy vào ghế cạnh cửa sổ
      const k = muot(kep(u, 0, 1)), x1 = xe.g.position.x + sz, y1 = xe.g.position.y + 1.02; r.position.set(PX + x0 + (x1 - PX - x0) * k, .2 + (y1 - .2) * k + sin(k * PI) * 1.5, PZ + 4.4 + (.55 - 4.4) * k); r.rotation.set(0, u >= 1 ? .75 : PI + (.75 - PI) * k, 0);
    };
    const tick = (now, dt) => {
      if (t0 == null) t0 = now + (C.auto ? 0 : .3); const t = now - t0, r = t - PHIM.len; let ns = 0;
      if (r > 0) { const u = kep(r / PHIM.chay, 0, 1); ns = DAI * muot(u); if (!coi) { coi = 1; if (!(A && A.phat('coi', P.x, P.z, 1.3))) G.sfx('correct'); } }
      v = dt > 0 ? (ns - s) / dt : 0; s = ns; banh.goc += 0; xe.g.position.set(PX + s, .14 + (v > 1 ? abs(sin(now * 13)) * .05 : 0), PZ); xe.g.rotation.x = 0; banh.goc = s / .52; s2.x = PX + s + v / 4.6;
      C.hero.a.pose(t < .5 && t > 0 ? 'cheer' : 'sit', now); C.pal.a.pose(t < .85 && t > .35 ? 'cheer' : 'sit', now + .4); ngoi(be, t / .5, .4, .36); ngoi(em, (t - .35) / .5, 2, -.76);
      if (t > .5 && nhay < 1) { nhay = 1; G.sfx('pop'); } if (t > .85 && nhay < 2) { nhay = 2; G.sfx('pop'); }
      if (t >= (C.auto ? .05 : tong) && ra) ra();
    };
    W.ticks.add(tick); if (A) A.nguon('xebuyt', 'may', () => (v > .5 ? { x: P.x + 3, z: P.z, v } : null), { to: 1.2 });
    const cham = G.el('div', 'XB-t', '<button aria-label="Bỏ qua">⏩</button>'), het = new Promise(res => { ra = res; }); C.el.appendChild(cham); cham.onclick = () => { if (t0 != null && C.now - t0 > .1) { G.sfx('tap'); ra(); } };
    m.clean(() => { W.ticks.delete(tick); cham.remove(); if (A) A.boNguon('xebuyt'); ra(); });
    await m.guard(cap(120)); await kin(false); await m.guard(het); cham.remove(); G.sfx('star'); await kin(true);
    // tới nơi: khung dựng vùng, rồi hai bé đứng trước trạm (nơi không có trạm, hoặc trạm khuất sau vật lớn, thì ra sân)
    W.ticks.delete(tick); if (A) A.boNguon('xebuyt'); nen.remove(); xe.remove(); P.anim = 'idle'; C.pal.anim = null; m.shot(null); const g = C.place(id); C.tp(g.x, g.z); datCho();
    const t = tram.find(k => k.id === id && k.x != null && !k.khuat), ry = t ? t.ry : 0; if (t) C.tp(t.x + sin(ry) * .5, t.z + cos(ry) * .5); P.yaw = ry; P.v = 0; C.pal.yaw = ry; V.x = P.x; V.z = P.z; V.y = 2; V.yaw = G.KID === 'bean' ? 0 : ry; be.rotation.set(0, ry, 0);
    await m.guard(cap(180)); G.sfx('win'); xong = true; man.classList.remove('kin'); setTimeout(() => man.remove(), 300); return true;
  }

  C.xebuyt = {
    tram,
    async di(id) {
      const n = C.noi(id); if (!n || !C.on || !C.ready || C.busy || C.in || P.car || P.frozen) return false;
      let toi = false; const t = tram.find(k => k.id === id); await C.playToy({ id: t ? t.y.id : 'xebuyt', icon: '🚌', name: 'Xe buýt', block: id, run: async m => { toi = await chay(m, id); } }); return toi;
    },
  };
  GOC.filter(id => C.blocks[id]).forEach(id => khai(id, false)); Object.keys(C.VUNG).forEach(id => khai(id, true));

  C.sys({
    id: 'xebuyt', lines: () => [], init() { for (const t of tram) if (t.hong) t.y.x = t.y.z = null; datCho(); },
    open() { datCho(); }, close() { if (C.el) C.el.querySelectorAll('.XB,.XB-t,.XB-m').forEach(e => e.remove()); },
    tick(now) { if (cho.length && now > this.hen) { this.hen = now + .25; datCho(true); } }, hen: 0,
  });
})();


// ===== Hệ thống: xe đẹp của bé. Ở gara có bàn xoay để sơn màu, dán hình, chọn còi, gắn ăng ten, buộc bóng bay =====
// Trang trí lưu riêng từng bé, mọi xe của bé (xe có `need`) khi C.spawnCar đều mang theo; xe riêng của nhiệm vụ và xe chạy trên phố thì giữ nguyên.
// Màu: ghi lại màu đỉnh của phần sơn, không dựng lại xe. Hình dán, ăng ten, bóng bay của MỌI xe: ba InstancedMesh, ba lượt vẽ.
// Cho phần khác dùng: C.carDeco.honk(), C.carDeco.style(), C.carDeco.set({...}); sự kiện 'city:deco'. Đang lái, chạm vào xe của mình là bấm còi.
(function () {
  const G = window.G, C = G.CITY, W = C.W, P = C.player, PI = Math.PI, EN = C.EN, MAX = 12, has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
  const VI = ['Con trang trí xe theo ý mình nhé!', 'Xe của con đẹp quá!'], EG = [EN('Paint your car!'), EN('Wow! Nice car!')];

  // ---------- các món
  const PAINT = { goc: ['Màu cũ', ''], do: ['Đỏ', '#ff4040'], cam: ['Cam', '#ff8420'], vang: ['Vàng', '#ffc81e'], la: ['Xanh lá', '#4cc441'], duong: ['Xanh dương', '#1f74ff'], tim: ['Tím', '#935cff'], hong: ['Hồng', '#ff6fb5'], cauvong: ['Cầu vồng', 'conic-gradient(#ff5d5d,#ffb02e,#ffe14d,#5fd35a,#3f9bff,#a56bff,#ff5d5d)'] };
  const cut = s => `<svg viewBox="0 0 100 100"><g stroke="#fff" stroke-width="13" stroke-linejoin="round" stroke-linecap="round">${s}</g>${s}</svg>`;
  const arc = (r, c, w) => `<path d="M${50 - r} 74A${r} ${r} 0 0 1 ${50 + r} 74" fill="none" stroke="${c}" stroke-width="${w || 9}"/>`;
  const STICK = {
    khong: ['Bỏ hình', '🧽'],
    sao: ['Ngôi sao', cut('<path d="M50 9L62 36L91 39L69 58L76 87L50 72L24 87L31 58L9 39L38 36Z" fill="#ffcf24"/>')],
    tim: ['Trái tim', cut('<path d="M50 88C-4 52 10 14 32 14C42 14 48 21 50 27C52 21 58 14 68 14C90 14 104 52 50 88Z" fill="#ff3f6c"/>')],
    hoa: ['Bông hoa', cut([0, 1, 2, 3, 4].map(i => `<circle cx="${(50 + 24 * Math.sin(i * 1.2566)).toFixed(1)}" cy="${(50 - 24 * Math.cos(i * 1.2566)).toFixed(1)}" r="17" fill="#ff8fd0"/>`).join('') + '<circle cx="50" cy="50" r="14" fill="#ffd23f"/>')],
    chop: ['Tia chớp', cut('<path d="M60 8L20 56H44L36 92L80 40H54Z" fill="#ffd21f"/>')],
    chan: ['Dấu chân', cut('<ellipse cx="50" cy="66" rx="24" ry="20" fill="#7a4fd0"/><circle cx="20" cy="44" r="10" fill="#7a4fd0"/><circle cx="39" cy="25" r="11" fill="#7a4fd0"/><circle cx="61" cy="25" r="11" fill="#7a4fd0"/><circle cx="80" cy="44" r="10" fill="#7a4fd0"/>')],
    meo: ['Con mèo', cut('<path d="M18 12L42 28H58L82 12L86 54A36 34 0 0 1 14 54Z" fill="#ff9d42"/>').replace('</svg>', '<circle cx="36" cy="51" r="6" fill="#2b2140"/><circle cx="64" cy="51" r="6" fill="#2b2140"/><path d="M45 61H55L50 67ZM50 67Q42 77 35 69M50 67Q58 77 65 69" fill="#2b2140" stroke="#2b2140" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>')],
    vong: ['Cầu vồng', `<svg viewBox="0 0 100 100">${arc(30, '#fff', 42)}<g fill="#fff"><circle cx="18" cy="76" r="15"/><circle cx="82" cy="76" r="15"/></g>${arc(41, '#ff5353')}${arc(32, '#ffc22e')}${arc(23, '#53cf58')}${arc(14, '#3f9bff')}</svg>`],
  };
  const N = (f, d, t, v, to) => G.BK && G.BK.note(f, d, t, v, to), at = (ms, f) => (ms ? setTimeout(f, ms) : f());
  const HORN = {
    bip: ['Bíp bíp', '🚗', () => { for (const t of [0, 210]) at(t, () => { N(466, .17, 'square', .09); N(587, .17, 'square', .09); }); }],
    tau: ['Tu tu', '🚂', () => { for (const [t, d] of [[0, .28], [330, .85]]) at(t, () => { for (const f of [311, 392, 466]) N(f, d, 'sawtooth', .06); }); }],
    vit: ['Quạc quạc', '🦆', () => { for (const t of [0, 190, 380]) at(t, () => { N(560, .15, 'sawtooth', .13, 330); N(840, .1, 'square', .03, 500); }); }],
    bo: ['Ùm bò', '🐮', () => { N(150, .3, 'sawtooth', .12, 200); at(260, () => N(200, .95, 'sawtooth', .16, 125)); }],
    chuong: ['Leng keng', '🔔', () => { for (const t of [0, 110, 220, 470, 580, 690]) at(t, () => { N(1865, .35, 'sine', .14); N(2794, .25, 'sine', .07); }); }],
    nhac: ['Tính tang', '🎵', () => [[0, 523], [150, 659], [300, 880], [450, 784], [680, 1047]].forEach(([t, f]) => at(t, () => N(f, .26, 'triangle', .26)))],
  };
  const rod = (p, h, c = '#e8edf5') => { p.cyl(0, 0, 0, .11, .12, '#4b5568', { seg: 7 }); p.cyl(0, .1, 0, .035, h, c, { seg: 5 }); };
  const ANT = {
    khong: ['Bỏ ăng ten', '🧽'],
    bong: ['Bóng đỏ', '🔴', p => { rod(p, 1.25); p.ball(0, 1.45, 0, .22, '#ff3d55', { seg: 9 }); }],
    sao: ['Ngôi sao', '⭐', p => { rod(p, 1.2); const T = p.T, s = new T.Shape(); for (let i = 0; i < 10; i++) { const a = i * PI / 5, r = i % 2 ? .17 : .37; s[i ? 'lineTo' : 'moveTo'](Math.sin(a) * r, Math.cos(a) * r); } p.raw(new T.ExtrudeGeometry(s, { depth: .14, bevelEnabled: false }).translate(0, 0, -.07), 0, 1.6, 0, 1, 1, 1, '#ffd21f', { flat: 1 }); }],
    co: ['Lá cờ', '🚩', p => { rod(p, 1.75); const T = p.T, s = new T.Shape([[0, 0], [-.85, .27], [0, .56]].map(a => new T.Vector2(...a))); p.raw(new T.ExtrudeGeometry(s, { depth: .06, bevelEnabled: false }).rotateY(-PI / 2), .03, 1.2, 0, 1, 1, 1, '#ff4d6a', { flat: 1 }); p.ball(0, 1.86, 0, .09, '#ffd21f', { seg: 6 }); }],
    hoa: ['Bông hoa', '🌻', p => { rod(p, 1.15, '#4cb04a'); p.at(0, 1.4, 0, 0, q => { for (let i = 0; i < 6; i++) q.ball(Math.sin(i * PI / 3) * .24, Math.cos(i * PI / 3) * .24, 0, .15, '#ffd21f', { seg: 6, sz: .55 }); q.ball(0, 0, 0, .17, '#8a5a34', { seg: 7, sz: .9 }); }); }],
    ga: ['Gà con', '🐤', p => { rod(p, 1.05); p.ball(0, 1.32, 0, .25, '#ffd84d', { seg: 8, sz: 1.15 }); p.ball(0, 1.64, .08, .19, '#ffd84d', { seg: 8 }); p.cone(0, 1.62, .25, .07, .15, '#ff8a2e', { seg: 5, rx: PI / 2 }); for (const s of [-1, 1]) { p.ball(s * .1, 1.7, .22, .035, '#2b2140', { seg: 5 }); p.ball(s * .22, 1.32, -.02, .12, '#ffc42e', { seg: 5, sz: 1.3 }); } }],
  };
  // bóng bay: gốc là chỗ buộc dây, bóng cao hơn đầu bé để không che khi nhìn từ sau xe
  const string = (p, x, y, z) => { const L = Math.hypot(x, y, z); p.raw(new p.T.CylinderGeometry(.018, .018, L, 4, 1, true).translate(0, L / 2, 0), 0, 0, 0, 1, 1, 1, '#ffffff', { flat: 1, rx: Math.asin(z / L), rz: Math.atan2(-x, y) }); };
  const bal = (p, x, y, z, c, r = .4) => { string(p, x, y - r, z); p.ball(x, y, z, r, c, { seg: 9, sy: 1.18 }); p.cone(x, y - r * 1.36, z, r * .2, r * .25, c, { seg: 5 }); p.ball(x - r * .35, y + r * .5, z - r * .72, r * .16, '#ffffff', { seg: 5 }); };
  const BALL = {
    khong: ['Bỏ bóng', '🧽'],
    mot: ['Một quả', '🎈', p => bal(p, 0, 2.5, 0, '#ff3d55', .5)],
    ba: ['Ba quả', '<i class="XD-3"></i>', p => { bal(p, -.45, 2.35, 0, '#ffc81e'); bal(p, .45, 2.45, .05, '#3f9bff'); bal(p, 0, 2.95, -.1, '#ff5fa8'); }],
    tim: ['Trái tim', '💖', p => { string(p, 0, 2, 0); for (const s of [-1, 1]) p.ball(s * .24, 2.62, 0, .36, '#ff4f93', { seg: 9, sz: .75 }); p.cyl(0, 1.98, 0, .04, .62, '#ff4f93', { r2: .56, seg: 12 }); p.ball(-.3, 2.8, -.24, .07, '#ffffff', { seg: 5 }); }],
    vong: ['Vòm bóng', '🌈', p => { ['#ff5353', '#ff9a2e', '#ffd21f', '#53cf58', '#3f9bff', '#935cff'].forEach((c, i) => { const a = PI * (i + .5) / 6; bal(p, -Math.cos(a) * 1.05, 2.55 + Math.sin(a) * .95, 0, c, .31); }); }],
    cho: ['Chó bóng bay', '🐶', p => { const c = '#ff8a2e', o = { seg: 6 }; string(p, 0, 2.2, 0); p.ball(0, 2.75, 0, .2, c, { ...o, sz: 2.1 }); for (const s of [-1, 1]) for (const z of [-.42, .38]) p.ball(s * .13, 2.4, z, .13, c, { ...o, sy: 1.9 }); p.ball(0, 3.05, .42, .13, c, { ...o, sy: 1.6 }); p.ball(0, 3.34, .62, .16, c, { ...o, sz: 1.6 }); for (const s of [-1, 1]) p.ball(s * .13, 3.52, .4, .1, c, { ...o, sy: 1.7, rz: -s * .3 }); p.ball(0, 3.05, -.56, .09, c, { ...o, sy: 2.4, rx: -.4 }); p.ball(0, 3.36, .9, .06, '#2b2140', { seg: 5 }); }],
  };
  const KIND = { mau: PAINT, hinh: STICK, coi: HORN, ant: ANT, bong: BALL }, BLANK = { mau: 'goc', hinh: 'khong', coi: 'bip', ant: 'khong', bong: 'khong' };

  // ---------- sổ của từng bé; sổ trống hoặc hỏng thì về xe mới
  let kid = '', S = { ...BLANK };
  const style = () => {
    if (kid === G.KID) return S; kid = G.KID; S = { ...BLANK }; const v = G.LS.get('city_xedep', null);
    if (v && typeof v === 'object') for (const k in KIND) if (typeof v[k] === 'string' && has(KIND[k], v[k])) S[k] = v[k];
    return S;
  };
  document.addEventListener('bum:kid', () => { kid = ''; });

  // ---------- sơn: tìm màu chính của thân xe (tông chiếm nhiều diện tích nhất), nhớ các đỉnh cùng tông và độ sáng tối của nó
  const MASK = {}, own = c => c && c.def && c.def.need != null, body = c => c.g.children[0].geometry; let col = null;
  const WHITE = { cuuthuong: (y, z) => z > .9 || (y < 1.09 && Math.abs(y - 1) > .001) };       // xe thân trắng: sơn cả thân dưới và nắp máy (nhạt hơn sọc), chừa thùng sau có hình
  function mask(c) {
    const g = body(c), K = g.attributes.color.array, V = g.attributes.position.array, I = g.index.array, n = K.length / 3, old = MASK[c.id]; if (old && old.n === n) return old;
    const hue = new Float32Array(n), bin = new Float64Array(36), lum = i => K[i] * .3 + K[i + 1] * .59 + K[i + 2] * .11;
    for (let i = 0; i < n; i++) { const r = K[i * 3], a = K[i * 3 + 1], b = K[i * 3 + 2], x = Math.max(r, a, b), d = x - Math.min(r, a, b); hue[i] = d < x * .45 || x < .28 ? -1 : ((x === r ? (a - b) / d : x === a ? 2 + (b - r) / d : 4 + (r - a) / d) * 60 + 360) % 360; }
    const area = t => { const [a, b, d] = [I[t] * 3, I[t + 1] * 3, I[t + 2] * 3], ux = V[b] - V[a], uy = V[b + 1] - V[a + 1], uz = V[b + 2] - V[a + 2], vx = V[d] - V[a], vy = V[d + 1] - V[a + 1], vz = V[d + 2] - V[a + 2]; return Math.hypot(uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx); };
    for (let t = 0; t < I.length; t += 3) if (hue[I[t]] >= 0) bin[(hue[I[t]] / 10) | 0] += area(t);
    let best = 0, top = -1; for (let i = 0; i < 36; i++) { const v = bin[(i + 35) % 36] * .6 + bin[i] + bin[(i + 1) % 36] * .6; if (v > top) { top = v; best = i; } }
    const mid = best * 10 + 5, near = h => h >= 0 && Math.abs(((h - mid + 540) % 360) - 180) < 24; let sw = 0, sl = 0;
    for (let t = 0; t < I.length; t += 3) if (near(hue[I[t]])) { const a = area(t); sw += a; sl += a * lum(I[t] * 3); }
    const ref = sl / sw || 1, idx = [], trang = WHITE[c.id]; for (let i = 0; i < n; i++) if (near(hue[i]) || (trang && K[i * 3] > .6 && Math.abs(K[i * 3] - K[i * 3 + 2]) < .01 && trang(V[i * 3 + 1], V[i * 3 + 2]))) idx.push(i);
    let z0 = 9, z1 = -9; for (const i of idx) { z0 = Math.min(z0, V[i * 3 + 2]); z1 = Math.max(z1, V[i * 3 + 2]); }
    return (MASK[c.id] = { n, orig: K.slice(), idx: Uint32Array.from(idx), k: Float32Array.from(idx, i => (near(hue[i]) ? lum(i * 3) / ref : lum(i * 3) * 1.5)), z0, z1 });
  }
  function paint(c, mau, u = 1, from = null) {                           // u < 1: sơn mới mới phủ tới một phần xe, tính từ đầu xe
    const m = mask(c), a = body(c).attributes.color, K = a.array, V = body(c).attributes.position.array, o = m.orig, len = m.z1 - m.z0 || 1; col = col || new window.THREE.Color(); const vong = mau === 'cauvong'; if (mau !== 'goc' && !vong) col.set(PAINT[mau][1]);
    for (let j = 0; j < m.idx.length; j++) {
      const i = m.idx[j] * 3, w = (V[i + 2] - m.z0) / len;
      if (u < 1 && 1 - w > u) { K[i] = from[i]; K[i + 1] = from[i + 1]; K[i + 2] = from[i + 2]; continue; }
      if (mau === 'goc') { K[i] = o[i]; K[i + 1] = o[i + 1]; K[i + 2] = o[i + 2]; continue; }
      if (vong) col.setHSL((1 - Math.round(w * 6) / 6) * .8, 1, .5);
      const k = m.k[j], d = Math.min(1, k), h = Math.max(0, Math.min(.35, (k - 1) * .4)); K[i] = col.r * d * (1 - h) + h; K[i + 1] = col.g * d * (1 - h) + h; K[i + 2] = col.b * d * (1 - h) + h;
    }
    a.needsUpdate = true;
  }

  // ---------- chỗ gắn trên từng xe. side: [z, cao, cỡ] hai bên hông; hood: [z, cỡ] nắp máy; ant, bong: [x, z]. Độ sâu, độ cao mặt xe thì tự dò bằng tia
  const SPOT = {
    buggy: { side: [0, .84, .74], hood: [1.38, 1], ant: [-.82, 1.72], bong: [.78, -1.95] },
    kem: { side: [.1, .8, .66], hood: [1.66, .85], ant: [-.82, 1.95], bong: [.92, -2.05] },
    cuuhoa: { side: [.42, 1.1, .66], ant: [-.8, 2.02], bong: [.72, -2.08] },
    cuuthuong: { side: [.25, .77, .68], ant: [-.45, 1.98], bong: [.75, -2.2] },
    robotcar: { side: [-1.72, 1.26, .66], hood: [1.6, .9], ant: [-.55, -1.85], bong: [.6, -1.85] },
    dinocar: { side: [-.02, .84, .68], ant: [-.72, 1.12], bong: [.72, -1.7] },
    tenlua: { side: [-1.12, 1.02, .62], ant: [-.45, 1.05], bong: [.45, -1.1] },
    moto: { side: [.5, .98, .42], ant: [.12, -1.55], bong: [-.12, -1.55] },
  };
  const JOINT = {};
  function joints(c) {
    if (JOINT[c.id]) return JOINT[c.id]; const T = window.THREE, g = body(c), me = new T.Mesh(g, C.mat()), R = new T.Raycaster(), o = new T.Vector3(), d = new T.Vector3(); g.boundingBox || g.computeBoundingBox(); const b = g.boundingBox;
    const s = SPOT[c.id] || { side: [0, .84, .55], ant: [-.65, b.max.z - .5], bong: [.65, b.min.z + .4] }, hit = (x, y, z, dx, dy) => { R.set(o.set(x, y, z), d.set(dx, dy, 0)); const h = R.intersectObject(me)[0]; return h ? h.point : null; }, J = { st: [], ant: null, bong: null };
    for (const k of [1, -1]) { const h = hit(k * 4, s.side[1], s.side[0], -k, 0); if (h) J.st.push(new T.Matrix4().compose(new T.Vector3(h.x + k * .025, s.side[1], s.side[0]), new T.Quaternion().setFromEuler(new T.Euler(0, k * PI / 2, 0)), new T.Vector3(s.side[2], s.side[2], 1))); }
    if (s.hood) { const h = hit(0, 8, s.hood[0], 0, -1); if (h) J.st.push(new T.Matrix4().makeBasis(new T.Vector3(-s.hood[1], 0, 0), new T.Vector3(0, 0, s.hood[1]), new T.Vector3(0, 1, 0)).setPosition(0, h.y + .025, s.hood[0])); }
    for (const k of ['ant', 'bong']) { const h = hit(s[k][0], 8, s[k][1], 0, -1); J[k] = { x: s[k][0], y: h ? h.y - .03 : 1.1, z: s[k][1] }; }
    return (JOINT[c.id] = J);
  }

  // ---------- ba lưới chung cho mọi xe
  const cars = [], geo = {}, L = { hinh: null, ant: null, bong: null }, lit = { hinh: '', ant: '', bong: '' }; let ready = false, open = false, M = null, D = null, E = null, note = null, noteEnd = 0, popAt = { hinh: -9, ant: -9, bong: -9 };
  // ảnh dán có tấm riêng nhỏ, vẽ sẵn lúc mở phố: ghi thêm vào tấm biển chữ chung (2048x4096) thì mỗi lần dán hình mới máy khựng 0,1 giây
  const HINH = Object.keys(STICK).filter(k => k !== 'khong');
  function album(T) {
    const cv = document.createElement('canvas'); cv.width = 512; cv.height = 256; const x = cv.getContext('2d'), t = new T.CanvasTexture(cv); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4;
    HINH.forEach((k, i) => { const im = new Image(); im.onload = () => { x.drawImage(im, (i % 4) * 128 + 3, (i >> 2) * 128 + 3, 122, 122); t.needsUpdate = true; }; im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(STICK[k][1].replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg" width="122" height="122"')); });
    return t;
  }
  function build() {
    if (ready) return; const T = window.THREE; M = new T.Matrix4(); D = new T.Object3D(); E = new T.BufferGeometry();
    const q = new T.PlaneGeometry(1, 1), mt = new T.MeshBasicMaterial({ map: album(T), transparent: true, alphaTest: .05 }); mt.polygonOffset = true; mt.polygonOffsetFactor = -2; mt.polygonOffsetUnits = -2;
    L.hinh = new T.InstancedMesh(q, mt, MAX * 3); L.ant = new T.InstancedMesh(E, C.mat(), MAX); L.bong = new T.InstancedMesh(E, C.mat(), MAX);
    for (const k in L) { L[k].name = 'xedep_' + k; L[k].frustumCulled = false; L[k].visible = false; L[k].count = 0; L[k].instanceMatrix.setUsage(T.DynamicDrawUsage); C.scene.add(L[k]); } ready = true;
  }
  function dress() {                                                    // đổi hình của lưới theo món đang chọn
    if (!ready) return; const s = style();
    if (lit.hinh !== s.hinh) { lit.hinh = s.hinh; if (s.hinh !== 'khong') { const i = HINH.indexOf(s.hinh), a = (i % 4) / 4, c = a + .25, d = 1 - (i >> 2) / 2, b = d - .5, uv = L.hinh.geometry.attributes.uv; uv.setXY(0, a, d); uv.setXY(1, c, d); uv.setXY(2, a, b); uv.setXY(3, c, b); uv.needsUpdate = true; } }
    for (const k of ['ant', 'bong']) if (lit[k] !== s[k]) { lit[k] = s[k]; const id = k + s[k]; if (s[k] !== 'khong' && !geo[id]) { const p = new C.Paint(); KIND[k][s[k]][2](p); geo[id] = p.mesh().children[0].geometry; } L[k].geometry = geo[id] || E; }
  }
  const deco = c => { if (!own(c) || !c.g.parent) return; const s = style(); if (c._son !== s.mau) { if (c._son || s.mau !== 'goc') paint(c, s.mau); c._son = s.mau; } joints(c); };
  const all = () => { dress(); for (const c of cars) if (c !== show) deco(c); };
  let show = null;                                                      // xe đang trên bàn xoay

  const spawn0 = C.spawnCar; C.spawnCar = (id, ...a) => { const c = spawn0(id, ...a); if (own(c)) try { cars.push(c); deco(c); } catch (e) { console.warn('CITY xedep', id, e); } return c; };

  function tick(now) {
    if (!ready) return; const s = style(); if (lit.hinh !== s.hinh || lit.ant !== s.ant || lit.bong !== s.bong) dress();
    let a = 0, b = 0, n = 0; const cam = C.cam.position, off = !!C.in || !open;
    for (let i = cars.length; i--;) {
      const c = cars[i], g = c.g; if (!g.parent) { cars.splice(i, 1); continue; }                 // xe đã cất đi
      if (off || !g.visible || a >= MAX || n >= MAX || b > MAX * 3 - 3) continue; const dx = g.position.x - cam.x, dz = g.position.z - cam.z; if (dx * dx + dz * dz > 4900) continue;
      const J = JOINT[c.id]; if (!J) continue; g.updateMatrix(); const v = P.car === c ? P.v : 0, t = now + i * 1.7;
      if (s.hinh !== 'khong') { const k = pop(now - popAt.hinh); for (let j = 0; j < J.st.length; j++) { M.multiplyMatrices(g.matrix, J.st[j]); if (k !== 1) { D.scale.set(k, k, 1); D.position.set(0, 0, 0); D.rotation.set(0, 0, 0); D.updateMatrix(); M.multiply(D.matrix); } L.hinh.setMatrixAt(b++, M); } }
      if (s.ant !== 'khong') { put(J.ant, pop(now - popAt.ant), -v * .014 + Math.sin(t * (v > 1 ? 13 : 2.2)) * (v > 1 ? .07 : .03), Math.sin(t * 1.7) * .03); M.multiplyMatrices(g.matrix, D.matrix); L.ant.setMatrixAt(a++, M); }
      if (s.bong !== 'khong') { put(J.bong, pop(now - popAt.bong), -v * .017 + Math.sin(t * 1.5) * .05, Math.sin(t * 1.1) * .07); M.multiplyMatrices(g.matrix, D.matrix); L.bong.setMatrixAt(n++, M); }
    }
    fill(L.hinh, b); fill(L.ant, a); fill(L.bong, n);
  }
  const fill = (m, n) => { m.count = n; m.visible = n > 0; if (n) m.instanceMatrix.needsUpdate = true; };
  const pop = u => (u >= .5 || u < 0 ? 1 : Math.max(.01, 1 - Math.cos(u * 14) * Math.exp(-u * 8)));                       // món mới bật ra, nảy nhẹ
  const put = (j, k, rx, rz) => { D.position.set(j.x, j.y, j.z); D.rotation.set(rx, 0, rz); D.scale.setScalar(k); D.updateMatrix(); };

  // ---------- còi: chạm vào xe đang lái, hoặc phím H. Lên xe lúc đi dạo thì xe tự chào một tiếng
  let lastHonk = -9, tapX = -999, tapY = 0, tapAt = -999;
  function honk(id) { if (performance.now() - lastHonk < 450) return false; lastHonk = performance.now(); HORN[id || style().coi][2](); noteEnd = C.now + .9; return true; }
  const enter0 = C.enter; C.enter = c => { enter0(c); if (P.car === c && !C.busy && own(c)) setTimeout(() => { if (C.on && P.car === c && !C.busy) honk(); }, 420); };
  const walk0 = C.walkTo; C.walkTo = (x, z, o) => {
    if (!o && P.car && performance.now() - tapAt < 60 && !C.in) { const v = (col3 = col3 || new window.THREE.Vector3()).set(P.x, 1.3, P.z).project(C.cam); if (Math.hypot((v.x + 1) * innerWidth / 2 - tapX, (1 - v.y) * innerHeight / 2 - tapY) < 78) { honk(); return Promise.resolve(false); } }
    return walk0(x, z, o);
  }; let col3 = null;

  C.carDeco = { honk, style: () => ({ ...style() }), set(o) { const s = style(); for (const k in KIND) if (o && typeof o[k] === 'string' && has(KIND[k], o[k])) s[k] = o[k]; G.LS.set('city_xedep', s); all(); document.dispatchEvent(new CustomEvent('city:deco', { detail: { ...s } })); }, kinds: Object.fromEntries(Object.entries(KIND).map(([k, v]) => [k, Object.keys(v)])) };

  const CSS = `
.XD{position:absolute;left:50%;bottom:16px;transform:translateX(-50%);z-index:42;display:flex;flex-direction:column;align-items:center;gap:12px;animation:XD-in .35s}@keyframes XD-in{from{transform:translate(-50%,240px)}}
.XD>div{display:flex;gap:10px;align-items:center;justify-content:center}.XD button{padding:0;border:5px solid #2b2140;background:#fffaf0;color:#2b2140;display:flex;align-items:center;justify-content:center;box-sizing:border-box;box-shadow:0 6px 0 rgba(43,33,64,.45);flex:none}.XD button:active{transform:translateY(4px)}
.XD-a button{width:88px;height:88px;border-radius:50%;font-size:48px}.XD-a{background:rgba(255,250,240,.92);border:5px solid #2b2140;border-radius:60px;padding:9px 14px 13px}.XD-a button.on{box-shadow:0 0 0 6px #ffd23f,0 0 0 11px #2b2140}.XD-a svg{width:66px;height:66px;display:block}
.XD-t button{width:104px;height:78px;border-radius:26px;font-size:46px}.XD-t button.on{background:#ffd23f;transform:translateY(-6px)}.XD-t .XD-ok{width:134px;height:96px;background:#7ed957;font-size:58px;margin-left:16px;animation:CT-p 1.3s infinite}.XD-t .XD-xe{background:#c9efff;margin-right:16px}
.XD-3{width:26px;height:32px;border-radius:50%;background:#ff5fa8;box-shadow:-16px 22px 0 -1px #ffc81e,16px 22px 0 -1px #3f9bff;margin-top:-22px}
#city.XD-on .CT-say{bottom:auto;top:18px}#city.XD-on .CT-map,#city.XD-on .CT-star{visibility:hidden}
.XD-honk{font-size:52px;filter:drop-shadow(0 4px 0 rgba(43,33,64,.4));animation:CT-j .16s ease-in-out infinite alternate}`;

  C.sys({
    id: 'xedep',
    init() {
      const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st); build();
      C.el.addEventListener('pointerup', e => { tapX = e.clientX; tapY = e.clientY; tapAt = performance.now(); }, true);
      addEventListener('keydown', e => { if (C.on && P.car && !P.frozen && (e.key === 'h' || e.key === 'H')) honk(); });
      const spot = { x: 0, y: 0, z: 0 }; note = C.label('<div class="XD-honk">🎶</div>', () => { const c = show || P.car; if (!c || C.now > noteEnd) return null; spot.x = c.g.position.x; spot.y = c.g.position.y + 3.1; spot.z = c.g.position.z; return spot; }, { far: 60, min: .6 });
    },
    open() { open = true; all(); }, close() { open = false; for (const k in L) if (L[k]) L[k].visible = false; }, tick,
  });

  // ---------- chỗ chơi ở gara: quầy sơn nhỏ (thùng sơn, cọ lớn, chùm bóng) cạnh cửa phòng khách; bấm chơi thì bàn xoay cầu vồng hiện ra giữa sân
  // Quầy nhỏ vì hai bên là trò Bơm bóng [3.3, -2.5] và hộp đồ nghề [10.2, -3.1], sau lưng là cửa phòng [6.7, -3.4] phải chừa trống.
  const RB = ['#ff5353', '#ff9a2e', '#ffd21f', '#53cf58', '#3f9bff', '#935cff'];
  const ring = (w, k = 1) => w.at(0, 0, 0, 0, p => { p.disc(0, 0, 2.75, '#2b3560', .1, { seg: 30 }); for (let i = 0; i < 24; i++) { const a = i * PI / 12; p.slab(Math.sin(a) * 2.48, Math.cos(a) * 2.48, .6, .36, RB[i % 6], .13, { ry: a }); } p.disc(0, 0, 2.2, '#fff3dc', .13, { seg: 26 }); p.disc(0, 0, .8, '#ffd21f', .15, { seg: 18 }); }, k);
  C.toy({
    id: 'xedep', block: 'garage', at: [8, -1.7], icon: '🎨', name: 'Trang trí xe', r: 2.7, kid: 'both', lines: () => [...VI, ...EG],
    build(p) {
      ring(p, .52); p.post(0, 0, .85);
      // giá sơn: ba thùng sơn chảy tràn
      p.at(-.68, 0, -.1, .25, q => { q.box(0, 0, 0, 1.15, .55, 1, '#c98a4b'); q.box(0, .55, -.25, 1.15, .5, .5, '#b67a3f'); [[-.27, .55, .24, 0], [.3, .55, .22, 4], [0, 1.05, -.25, 2]].forEach(([x, y, z, i]) => { q.cyl(x, y, z, .24, .42, '#e8edf5', { seg: 10 }); q.cyl(x, y + .42, z, .25, .07, RB[i], { seg: 10, flat: 1 }); q.box(x - .06, y + .16, z + .22, .13, .28, .06, RB[i], { flat: 1 }); q.box(x + .1, y + .28, z + .21, .08, .16, .06, RB[i], { flat: 1 }); }); });
      // cọ lớn dựng trong thùng, chùm bóng
      p.at(.72, 0, 0, -.25, q => { q.cyl(0, 0, 0, .52, .8, '#7fd8c4', { seg: 12, r2: .58 }); q.cyl(0, .5, 0, .6, .12, '#fffaf0', { seg: 12 }); q.cyl(-.12, .5, .1, .08, 1.35, '#ff6f61', { seg: 7, rz: .16 }); q.cyl(-.33, 1.8, .1, .14, .3, '#d5deea', { seg: 8, rz: .16 }); q.ball(-.42, 2.32, .1, .24, '#935cff', { seg: 8, sy: 1.6, rz: .16 }); for (const [x, y, z, c] of [[.3, 2.35, 0, '#ff3d55'], [.75, 2.05, -.1, '#ffd21f'], [.62, 2.75, -.15, '#3f9bff']]) { string(q, x, y - .4, z); q.ball(x, y, z, .34, c, { seg: 8, sy: 1.15 }); } });
    },
    async run(m, y) {
      const bean = G.KID === 'bean', say = bean ? EG : VI, el = (t, c, h) => G.el(t, c, h), s = style(), X = y.x - 8, Z = y.z + 5.1, TOP = .33;       // giữa bàn xoay, trong sân chơi
      // xe bé đậu giữa sân, chỗ bàn xoay và máy quay: đưa về ô của nó trong gara, kẻo đè lên xe đang trang trí
      const order = Object.values(C.cars).filter(c => c.need != null).sort((p, q) => p.need - q.need).map(c => c.id), SP = C.garageSpots || [];
      for (const c of W.garage || []) if (Math.abs(c.x - X) < 9 && c.z - Z > -7.5 && c.z - Z < 14) { const free = q => q && !W.garage.some(k => k !== c && Math.hypot(k.x - q.x, k.z - q.z) < 3.2), q = [SP[order.indexOf(c.id)], ...SP].find(free); if (q) { c.x = q.x; c.z = q.z; c.yaw = q.yaw || 0; c.g.position.set(c.x, .14, c.z); c.g.rotation.y = c.yaw; } }
      let list = (W.garage || []).filter(c => own(c) && c.g.parent && c.mine), i = Math.max(0, list.findIndex(c => c.id === last)), quit = null, idle = C.now, tab = 'mau', spin = 0, hop = -9, wave = null, yaw = .75, aim = .75, tmp = null;
      if (!list.length) { tmp = C.spawnCar('buggy', X, Z, 0); list = [tmp]; i = 0; }
      const back = c => { if (!c) return; if (wave) { paint(c, s.mau); wave = null; } c._son = s.mau; c.g.position.set(c.x, .14, c.z); c.g.rotation.y = c.yaw; };
      const take = k => { back(show); i = k; show = list[i]; last = show.id; deco(show); hop = C.now; };
      const bar = el('div', 'XD'), opts = el('div', 'XD-a'), tabs = el('div', 'XD-t');
      m.clean(() => { back(show); show = null; all(); if (tmp) { C.scene.remove(tmp.g); C.unshadow(tmp.g); W.garage = W.garage.filter(c => c !== tmp); } bar.remove(); C.el.classList.remove('XD-on'); W.ticks.delete(turn); P.anim = 'idle'; C.pal.anim = null; if (quit) quit(); });
      const turn = t => {
        if (!show) return; const dt = Math.min(.05, t - (turn.t || t)); turn.t = t; const u = t - hop; yaw += (aim + Math.sin(t * .7) * .16 - yaw) * Math.min(1, dt * 5); spin *= Math.exp(-dt * 3.2);
        if (!driving) { show.g.position.set(X, TOP + (u < .42 && u >= 0 ? Math.sin(u / .42 * PI) * .55 : 0), Z); show.g.rotation.y = yaw + spin; }
        if (wave) { const k = Math.min(1, (t - wave.t) / .75); paint(show, wave.mau, k, wave.from); if (k >= 1) { show._son = wave.mau; wave = null; } }
      }; let driving = false;
      // khung cảnh: xe giữa, hai bé đứng hai bên
      const table = m.prop(p => ring(p), X, .06, Z, { shadow: false }); G.sfx('pop'); m.tween(420, u => table.g.scale.set(Math.max(.01, u), 1, Math.max(.01, u))).catch(() => {});
      m.freeze(true); m.shot({ x: X, z: Z, y: .5, yaw: 0, dist: 12.5, pitch: .33 }); take(i); show.g.position.set(X, TOP, Z); W.ticks.add(turn); C.pal.spot = { x: X - 4.3, z: Z + 1.5 };
      await m.walk(X + 4.3, Z + 1.5); P.yaw = -.5; C.el.classList.add('XD-on');
      const cheer = () => { P.anim = C.pal.anim = 'cheer'; clearTimeout(cheer.t); cheer.t = setTimeout(() => { if (P.anim === 'cheer' && show) { P.anim = 'idle'; C.pal.anim = null; } }, 650); };
      const pick = id => {
        const old = s[tab]; idle = C.now; hop = C.now;
        if (tab === 'mau') { if (old !== id) { wave = { mau: id, t: C.now, from: body(show).attributes.color.array.slice() }; if (G.BK) G.BK.noise(.55, 2600, .13); } spin = -2 * PI; }
        else if (tab === 'coi') { lastHonk = -999; honk(id); }
        else { popAt[tab] = C.now; G.sfx(id === 'khong' ? 'pop' : 'star'); }
        C.carDeco.set({ [tab]: id }); if (id !== 'khong' && id !== 'goc') cheer(); draw();
      };
      const face = { mau: v => (v[1] ? `<i style="width:62px;height:62px;border-radius:50%;background:${v[1]}"></i>` : '🧽'), hinh: v => v[1], coi: v => v[1], ant: v => v[1], bong: v => v[1] }, ICON = { mau: ['🎨', 'Sơn màu'], hinh: ['⭐', 'Dán hình'], coi: ['📯', 'Còi xe'], ant: ['📡', 'Ăng ten'], bong: ['🎈', 'Bóng bay'] };
      const btn = (box, html, name, on, fn, cls = '') => { const b = el('button', cls + (on ? ' on' : ''), html); b.setAttribute('aria-label', name); b.onclick = fn; box.appendChild(b); return b; };
      const draw = () => {
        opts.innerHTML = tabs.innerHTML = ''; for (const id in KIND[tab]) btn(opts, face[tab](KIND[tab][id]), KIND[tab][id][0], s[tab] === id, () => pick(id)).dataset.xd = id;
        if (list.length > 1) btn(tabs, `<span style="font-size:27px">🔁</span><span style="font-size:42px">${show.def.icon}</span>`, 'Đổi xe', false, () => { idle = C.now; G.sfx('pop'); take((i + 1) % list.length); draw(); }, 'XD-xe');
        for (const k in ICON) btn(tabs, ICON[k][0], ICON[k][1], tab === k, () => { idle = C.now; G.sfx('tap'); tab = k; aim = { mau: .75, hinh: 1.15, coi: .4, ant: -.6, bong: 2.3 }[k]; draw(); }).dataset.tab = k;
        btn(tabs, '✔', 'Xong', false, () => { G.sfx('tap'); quit && quit(); }, 'XD-ok');
      };
      draw(); bar.append(opts, tabs); C.el.appendChild(bar); m.say(say[0]).catch(() => {});
      await m.guard(new Promise(res => { const k = t => { if (t - idle > 26 || C.auto) quit(); }; quit = () => { W.ticks.delete(k); quit = null; res(); }; W.ticks.add(k); }));
      // xong: xe chạy về chỗ đậu, các xe khác của bé cũng mặc áo mới và nhảy lên chào
      bar.remove(); if (wave) { paint(show, s.mau); show._son = s.mau; wave = null; } const c = show, near = Math.hypot(c.x - X, c.z - Z) < 26 && !tmp; all(); cheer(); const talk = m.say(say[1]); talk.catch(() => {});
      if (near) {
        driving = true; m.shot({ x: X + (c.x - X) * .55, z: Z + (c.z - Z) * .5 + 1, y: 1.5, yaw: 0, dist: 19, pitch: .42 }); const ry = c.g.rotation.y, a = Math.atan2(c.x - X, c.z - Z), d = (f, t) => Math.atan2(Math.sin(t - f), Math.cos(t - f)), L0 = Math.hypot(c.x - X, c.z - Z); let gone = 0;
        await m.tween(1900, u => { c.g.position.set(X + (c.x - X) * u, .14, Z + (c.z - Z) * u); c.g.rotation.y = u < .3 ? ry + d(ry, a) * u / .3 : u > .75 ? a + d(a, c.yaw) * (u - .75) / .25 : a; c.roll(L0 * (u - gone)); gone = u; if (u > .5) { const k = Math.max(.01, 2 - 2 * u); table.g.scale.set(k, 1, k); } }); table.remove();
      }
      honk(); const row = cars.filter(k => k.mine && k.g.parent), y0 = row.map(k => k.g.position.y); m.clean(() => row.forEach((k, j) => { k.g.position.y = y0[j]; }));
      await m.tween(1100, u => row.forEach((k, j) => { const v = Math.max(0, Math.min(1, u * 1.6 - j * .09)); k.g.position.y = y0[j] + Math.abs(Math.sin(v * 2 * PI)) * .6 * (1 - v * .4); })); await talk; await m.nap(300);
    },
  });
  let last = 'buggy'; const enter1 = C.enter; C.enter = c => { enter1(c); if (P.car === c && own(c)) last = c.id; };
})();


// ===== Trò trong phố ở Thủy Cung =====
// aqua1: cá voi thổi hai bong bóng to, hai bé đứng trong bong bóng, nảy trên vòi nước của cá voi. Chạm màn hình là nảy cao hơn.
// aqua2: rùa khổng lồ nhảy ra khỏi hồ, cõng hai bé bơi qua cổng san hô. Chạm màn hình là rùa nhảy.
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, EN = C.EN, rnd = (a, b) => a + Math.random() * (b - a), lerp = (a, b, u) => a + (b - a) * u, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const PEN = [523, 587, 659, 784, 880, 1047, 1175, 1319], note = (...a) => { if (G.BK && G.BK.note) G.BK.note(...a); }, hiss = (...a) => { if (G.BK && G.BK.noise) G.BK.noise(...a); };
  const lin = u => u < .5 ? Math.sqrt(u / 2) : 1 - Math.sqrt((1 - u) / 2);                    // m.tween có nhanh dần chậm dần; hàm này trả về nhịp đều
  const bez = (a, b, c, u) => { const v = 1 - u, f = k => v * v * a[k] + 2 * u * v * b[k] + u * u * c[k]; return { x: f('x'), y: f('y'), z: f('z') }; };

  // ---------- màng bong bóng trong suốt, viền óng ánh. Dựng một lần rồi dùng lại mãi
  let kit = null;
  function getKit() {
    if (kit) return kit; const T = window.THREE;
    const film = new T.ShaderMaterial({
      transparent: true, depthWrite: false, uniforms: { t: { value: 0 } },
      vertexShader: `varying vec3 vN, vV; void main(){ mat4 M = modelViewMatrix;
        #ifdef USE_INSTANCING
        M = M * instanceMatrix;
        #endif
        vec4 p = M * vec4(position, 1.); vN = normalize(mat3(M) * normal); vV = normalize(-p.xyz); gl_Position = projectionMatrix * p; }`,
      fragmentShader: `uniform float t; varying vec3 vN, vV; void main(){ vec3 n = normalize(vN); float f = pow(1. - abs(dot(n, normalize(vV))), 2.);
        vec3 rb = .5 + .5 * cos(6.283 * (vec3(0., .33, .67) + n.y * .45 + n.x * .25 + f * .5 + t * .12)); vec3 c = mix(vec3(.88, .98, 1.), rb, .5 * smoothstep(.05, .5, f));
        float h = smoothstep(.93, .97, dot(n, normalize(vec3(-.5, .62, .6)))) + .6 * smoothstep(.985, .995, dot(n, normalize(vec3(.45, -.5, .74))));
        gl_FragColor = vec4(mix(c, vec3(1.), min(h, 1.)), clamp(.1 + f * .95 + h * .85, 0., .95)); }`,
    });
    return (kit = { film, big: new T.SphereGeometry(1, 36, 24), small: new T.SphereGeometry(1, 12, 9), drop: new T.SphereGeometry(1, 6, 5), spray: new T.MeshLambertMaterial({ vertexColors: true, emissive: '#5fb4d8', emissiveIntensity: .4 }), water: new T.MeshLambertMaterial({ color: '#c9f1ff', emissive: '#4aa9cf', emissiveIntensity: .35 }) });
  }

  // ---------- giọt nước và bong bóng nhỏ: hai lượt vẽ cho tất cả
  function sprinkle(m) {
    const T = window.THREE, K = getKit(), ND = 130, NB = 60, M = new T.Matrix4(), drops = [], bubs = [];
    const mk = (g, mt, n) => { const s = new T.InstancedMesh(g, mt, n); s.frustumCulled = false; s.count = 0; C.scene.add(s); return s; }, iD = mk(K.drop, K.water, ND), iB = mk(K.small, K.film, NB); iB.renderOrder = 2;
    const tick = (t, dt) => {
      K.film.uniforms.t.value = t % 1000; let n = 0;
      for (let i = drops.length; i--;) { const d = drops[i]; d.vy -= 15 * dt; d.x += d.vx * dt; d.y += d.vy * dt; d.z += d.vz * dt; d.l -= dt; if (d.l < 0 || d.y < .15) drops.splice(i, 1); }
      for (const d of drops) { const s = d.s * Math.min(1, d.l * 3); M.makeScale(s, s * 1.25, s); M.setPosition(d.x, d.y, d.z); iD.setMatrixAt(n++, M); } iD.count = n; iD.instanceMatrix.needsUpdate = true; n = 0;
      for (let i = bubs.length; i--;) { const d = bubs[i]; d.l -= dt; d.x += (d.vx + Math.sin(t * 2 + d.p) * .5) * dt; d.y += d.vy * dt; d.z += d.vz * dt; d.vx *= 1 - dt; d.vz *= 1 - dt; d.vy += (.9 - d.vy) * dt; if (d.l < 0) bubs.splice(i, 1); }
      for (const d of bubs) { const s = d.s * Math.min(1, (d.L - d.l) * 5) * (d.l < .12 ? 1.25 : 1); M.makeScale(s, s, s); M.setPosition(d.x, d.y, d.z); iB.setMatrixAt(n++, M); } iB.count = n; iB.instanceMatrix.needsUpdate = true;
    };
    C.W.ticks.add(tick); m.clean(() => { C.W.ticks.delete(tick); for (const s of [iD, iB]) { C.scene.remove(s); s.dispose(); } });
    return {
      splash(x, y, z, n = 18, v = 6, w = 3) { for (let i = 0; i < n && drops.length < ND; i++) { const a = Math.random() * 2 * PI, q = rnd(.3, 1) * w; drops.push({ x, y, z, vx: Math.cos(a) * q, vz: Math.sin(a) * q, vy: rnd(.45, 1) * v, s: rnd(.1, .24), l: rnd(.8, 1.7) }); } },
      foam(x, y, z, n = 8, v = 2.5, s = .45) { for (let i = 0; i < n && bubs.length < NB; i++) { const a = Math.random() * 2 * PI, e = rnd(-.4, 1), q = rnd(.4, 1) * v, L = rnd(1.4, 3); bubs.push({ x: x + Math.cos(a) * .4, y: y + e * .4, z: z + Math.sin(a) * .4, vx: Math.cos(a) * q, vz: Math.sin(a) * q, vy: e * q, s: rnd(.35, 1) * s, l: L, L, p: Math.random() * 6 }); } },
    };
  }

  // ---------- phần chung: hai bé, lời nói nối nhau, chạm màn hình, dọn dẹp
  function start(m) {
    const P = C.player, pal = C.pal, H = C.hero.a, B = pal.a, up = r => { r.rotation.x = r.rotation.z = 0; };
    m.freeze(true); m.clean(() => { P.anim = 'idle'; P.hop = 0; pal.anim = null; up(H.root); up(B.root); });
    let q = Promise.resolve(); const say = t => { q = q.then(() => m.say(t)); q.catch(() => {}); return q; };
    // bạn đi cùng tự bước nốt tới đúng chỗ đứng (khung cho phép đứng lệch hơn một mét)
    const near = (t, dt) => { const s = pal.spot; if (!s) return; const dx = s.x - pal.x, dz = s.z - pal.z, d = Math.hypot(dx, dz); if (d < .06 || d > 1.5) { if (pal.anim === 'walk') pal.anim = null; return; } const k = Math.min(1, 3.5 * dt / d); pal.x += dx * k; pal.z += dz * k; pal.yaw = Math.atan2(dx, dz); pal.anim = 'walk'; };
    const step = { on: true }, st = (t, dt) => { if (step.on) near(t, dt); }; C.W.ticks.add(st); m.clean(() => C.W.ticks.delete(st));
    const arrive = async () => { for (let i = 0; i < 25 && pal.spot && Math.hypot(pal.spot.x - pal.x, pal.spot.z - pal.z) > .15; i++) await m.tween(100, () => {}); step.on = false; pal.anim = null; };
    return { P, pal, H, B, say, arrive, done: () => q, tap(f) { const cv = C.el.querySelector('.CT-cv'), g = e => { f(e); }; cv.addEventListener('pointerdown', g); const off = () => cv.removeEventListener('pointerdown', g); m.clean(off); return off; } };
  }
  const HINT = '<div style="font-size:92px;line-height:1;filter:drop-shadow(0 5px 0 rgba(43,33,64,.35));animation:CT-p .8s ease-in-out infinite">👆</div>';
  const turnTo = (y, to, k) => { let d = (to - y) % (2 * PI); if (d > PI) d -= 2 * PI; if (d < -PI) d += 2 * PI; return y + d * k; };

  // ==================== aqua1: bong bóng cá voi ====================
  const fishy = (p, c1, c2) => { p.ball(0, 0, 0, .6, c1, { sy: .72, sz: .45, seg: 8 }); p.ball(.05, 0, 0, .24, '#ffffff', { sy: 1.75, sz: 1.2, seg: 6 }); p.cone(-1.02, 0, 0, .42, .6, c2, { rz: -PI / 2, seg: 4 }); p.cone(-.05, .32, 0, .25, .4, c2, { rz: .5, seg: 4 }); for (const s of [-1, 1]) { p.ball(.34, .1, s * .2, .13, '#ffffff', { seg: 6 }); p.ball(.4, .1, s * .28, .075, '#2b2140', { seg: 5 }); } };
  const V1 = ['Cá voi thổi bong bóng tặng con kìa!', 'Con chạm vào màn hình để nảy cao nhé!', 'Bụp! Vui quá đi!'], E1 = [EN('Wow! Big bubbles!'), EN('Tap to go higher!'), EN('Pop! That was fun!')]; let turn1 = Math.floor(Math.random() * 3);
  C.toy({
    id: 'aqua1', block: 'aqua', at: [0, -1.9], icon: '🫧', name: 'Bong bóng cá voi', r: 3.6, kid: 'both',
    lines: () => [...V1, ...E1],
    build(p) {                                                                               // miệng san hô nhỏ sủi bọt: dấu hiệu ở đây có trò
      p.disc(0, 0, 1.25, '#ffffff', .05, { seg: 18 }); p.disc(0, 0, 1.02, '#4fc6e8', .07, { seg: 18 }); for (let i = 0; i < 9; i++) p.ball(Math.cos(i * .698) * 1.12, .08, Math.sin(i * .698) * 1.12, .2, i % 2 ? '#ff9fb8' : '#ffd23f', { sy: .6, seg: 6 });
      p.part(0, 0, 0, q => { for (let i = 0; i < 6; i++) q.ball(Math.cos(i * 2.4) * .5, .35 + i * .36, Math.sin(i * 2.4) * .5, .24 - i * .02, i % 2 ? '#e3f8ff' : '#b5ebff', { seg: 6 }); }, (g, t) => { const u = (t * .45) % 1; g.position.y = .1 + u * .5; g.rotation.y = t * .8; g.scale.setScalar(.35 + .65 * Math.sin(u * PI)); });
    },
    async run(m, y) {
      const T = window.THREE, K = getKit(), b = C.blocks.aqua, X = b.x, Z = b.z, L = G.KID === 'bean' ? E1 : V1, S = start(m), F = sprinkle(m), { P, pal } = S, R = 1.8, MID = 1.12, fin = turn1++ % 3;
      const HO = { x: X + 1.74, y: 12.6, z: Z - 9.6 };                                         // lỗ phun nước của cá voi
      const cam = { x: X, y: 6, z: Z, yaw: 0, dist: 21, pitch: .14 }; m.shot(cam);
      const mk = (a, side, sx, sz) => {
        const g = new T.Mesh(K.big, K.film); g.visible = false; g.renderOrder = 3; C.scene.add(g); m.clean(() => C.scene.remove(g));
        const jet = m.prop(p => { p.cyl(0, 0, 0, .3, 1, '#8fdcff', { r2: .5, seg: 9, top: '#e9fbff' }); }, 0, -40, 0, { shadow: false }), cap = m.prop(p => { for (let i = 0; i < 7; i++) p.ball(Math.cos(i * .9) * .62, (i % 2) * .12, Math.sin(i * .9) * .62, .42, i % 2 ? '#ffffff' : '#c9f1ff', { seg: 6 }); p.ball(0, .1, 0, .6, '#eafbff', { seg: 7 }); }, 0, -40, 0, { shadow: false });
        for (const o of [jet, cap]) o.g.children[0].material = K.spray;
        return { a, side, sx: X + sx, sz: Z + sz, g, jet, cap, c: { x: X + sx, y: 0, z: Z + sz }, r: 0, on: false, wob: 0, w0: 0, v: 0, yaw: PI, spin: 0, joy: 0 };
      };
      const kids = [mk(S.H, -1, -2.7, 3.2), mk(S.B, 1, 2.7, 3.2)], [K0, K1] = kids; let jet = 0, play = false, idle = 0, n = 0, hint = null;
      const up = new T.Vector3(0, 1, 0), dir = new T.Vector3();
      const kick = strong => {
        const i = n++ % 2; kids.forEach((k, j) => { k.v = Math.min(12.5, Math.max(k.v, 0) + (strong ? 11 : 6.5) * (i === j ? 1 : .62)); k.wob = 1; k.w0 = C.now; if (i === j || strong) { k.joy = 1.1; if (strong && i === j) k.spin = 1; } F.splash(k.c.x, k.c.y - R, k.c.z, strong ? 9 : 5, 6, 3.4); if (strong) F.foam(k.c.x, k.c.y - 1, k.c.z, 3, 2.4, .4); });
        note(PEN[n % PEN.length], .3, 'sine', .16, PEN[n % PEN.length] * 1.5); hiss(.3, 1500, strong ? .07 : .04); idle = 0;
      };
      const tick = (t, dt) => {
        if (play) { idle += dt; if (idle > (n && hint ? 1.5 : 1.7)) kick(false); }
        for (const k of kids) {
          k.wob *= Math.exp(-dt * 2.6); k.joy = Math.max(0, k.joy - dt); const w = Math.sin((t - k.w0) * 15) * k.wob * .1, br = Math.sin(t * 2.3 + k.side) * .015;
          if (play) { const y0 = 17.2; k.v += (-13 * (k.c.y - y0) - 1.5 * k.v) * dt; k.c.y += k.v * dt; if (k.c.y < y0 - 1.5) { k.c.y = y0 - 1.5; k.v = Math.abs(k.v) * .6; } k.c.x = HO.x + k.side * (3.35 + Math.sin(t * 1.1) * .2); k.c.z = HO.z + Math.sin(t * 1.3 + k.side) * .35 + .6; }
          k.g.visible = k.r > .02; k.g.position.set(k.c.x, k.c.y, k.c.z); k.g.scale.set(k.r * (1 + w + br), k.r * (1 - w - br), k.r * (1 + w + br));
          if (k.on) {                                                                          // bé đứng trong bong bóng, quay mặt ra máy quay
            const anim = k.joy > 0 ? 'cheer' : 'wave'; if (k === K0) P.anim = anim; else pal.anim = anim;
            k.yaw = turnTo(k.yaw, Math.sin(t * .8 + k.side) * .35, 1 - Math.exp(-dt * 4)); if (k.spin > 0) k.spin = Math.max(0, k.spin - dt * 1.3);
            const r = k.a.root; r.position.set(k.c.x, k.c.y - MID, k.c.z); r.rotation.set(0, k.yaw + (1 - (1 - k.spin) ** 2) * 2 * PI, Math.sin(t * 1.7 + k.side) * .07);
          }
          // tia nước nâng bong bóng
          const vis = jet > .02; k.jet.g.visible = k.cap.g.visible = vis;
          if (vis) { const ty = k.c.y - R * .93; dir.set(k.c.x - HO.x, ty - HO.y, k.c.z - HO.z); const l = dir.length() * jet; dir.normalize(); k.jet.g.position.set(HO.x, HO.y, HO.z); k.jet.g.quaternion.setFromUnitVectors(up, dir); k.jet.g.scale.set(1 + Math.sin(t * 17) * .07, l, 1 + Math.cos(t * 15) * .07); k.cap.g.position.set(HO.x + dir.x * l, HO.y + dir.y * l, HO.z + dir.z * l); k.cap.g.rotation.y = t * 3; k.cap.g.scale.setScalar(jet * (1 + Math.sin(t * 13) * .1)); if (Math.random() < dt * 9) F.splash(k.cap.g.position.x, k.cap.g.position.y, k.cap.g.position.z, 1, 3.4, 3); }
        }
      };
      C.W.ticks.add(tick); m.clean(() => C.W.ticks.delete(tick));

      // 1. hai bé ra đứng nhìn cá voi, cá voi kêu rồi phun hai bong bóng
      pal.spot = { x: K1.sx, z: K1.sz }; await m.walk(K0.sx, K0.sz); await S.arrive(); P.x = K0.sx; P.z = K0.sz; P.yaw = PI; pal.yaw = PI;
      note(150, 1.1, 'sine', .22, 260); S.say(L[0]); await m.tween(700, u => { cam.y = 6 + u * .7; cam.dist = 21 + u * 5; });
      const blow = async (k, wait) => {
        await m.tween(wait + 1, () => {}); note(240, .5, 'sine', .2, 620); hiss(.5, 900, .08); F.splash(HO.x, HO.y + 3, HO.z, 22, 7, 4); F.foam(HO.x, HO.y + 3, HO.z, 6, 3, .6); k.wob = 1; k.w0 = C.now;
        const to = { x: k === K0 ? P.x : pal.x, y: .14 + MID + .06, z: k === K0 ? P.z : pal.z }, mid = { x: X + k.side * 7, y: 19, z: Z - 1 };
        await m.tween(2300, u => { k.c = bez({ x: HO.x, y: HO.y + 2.4, z: HO.z }, mid, to, u); k.r = lerp(.35, R, Math.min(1, u * 1.25)); });
        k.on = true; k.yaw = PI; k.wob = 1.6; k.w0 = C.now; k.joy = 1; note(420, .25, 'sine', .25, 900); G.sfx('pop'); F.foam(k.c.x, k.c.y, k.c.z, 5, 3, .35);
      };
      await Promise.all([blow(K0, 0), blow(K1, 550), m.tween(2200, u => { cam.y = lerp(6.7, 4.2, u); cam.z = Z + u * 2; cam.dist = 26 - u * 10; })]); await m.tween(650, () => {});

      // 2. bay lên, vòng qua đầu cá voi
      note(330, 1.6, 'sine', .14, 990); const from = kids.map(k => ({ ...k.c }));
      const lift = m.tween(3400, u => { kids.forEach((k, i) => { k.c = bez(from[i], { x: X + k.side * 4.4, y: 21, z: Z + 2 }, { x: HO.x + k.side * 3.35, y: 17.2, z: HO.z + .6 }, u); k.c.x += Math.sin(u * PI * 3 + i * 2) * .35 * Math.sin(u * PI); }); cam.y = lerp(4.2, 16.6, Math.min(1, u * 1.15)); cam.x = lerp(X, HO.x, u); cam.z = lerp(Z + 2, HO.z, u); cam.dist = 16 + Math.sin(u * PI) * 3 + u * .8; cam.pitch = .16; });
      const trail = (async () => { for (let i = 0; i < 6; i++) { await m.tween(480, () => {}); kids.forEach(k => F.foam(k.c.x, k.c.y - R, k.c.z, 1, .8, .35)); note(PEN[i], .18, 'sine', .08); } })(); await Promise.all([lift, trail]);

      // 3. nảy trên vòi nước. Bé chạm đâu cũng nảy; không chạm thì cá voi tự tung nhẹ
      hiss(.9, 700, .12); await m.tween(350, u => { jet = u; }); play = true; kick(false);
      hint = m.label(HINT, () => ({ x: HO.x, y: 12.6, z: HO.z + 4 }), { far: 300, ref: 18, max: 1 }); const off = S.tap(() => { if (!play) return; if (hint) { hint.remove(); hint = null; } kick(true); });
      S.say(L[1]); await m.tween(4600, () => {});
      const show = [
        async () => {                                                                          // cầu vồng mọc lên sau lưng cá voi
          const bow = m.prop(p => { ['#ff6b6b', '#ff9f43', '#ffd23f', '#6cc95a', '#4db8f0', '#9b7bea'].forEach((c, i) => p.ring(0, 0, 0, 12.4 - i * .62, .34, c, { seg: 44, flat: 1 })); }, HO.x, -6, Z - 17.4, { shadow: false }); G.sfx('win');
          await m.tween(1400, u => { bow.g.position.y = -6 + u * 15; }); await m.tween(4200, () => {}); m.tween(1400, u => { bow.g.position.y = 9 - u * 24; }).catch(() => {});
        },
        async () => {                                                                          // đàn cá nhảy cầu qua đầu hai bé
          const C2 = [['#ff8a3d', '#ffd23f'], ['#ff5d8f', '#ffb0c8'], ['#ffd23f', '#ff9f43'], ['#b48cff', '#7a55d8'], ['#46c98b', '#ffd23f'], ['#ff8a3d', '#ffd23f'], ['#4db8f0', '#ffffff']], l = C2.map(c => m.prop(p => fishy(p, ...c), 0, -40, 0, { shadow: false })); G.sfx('star');
          await m.tween(5600, e => { const u = lin(e); l.forEach((f, i) => { const q = (u * 2 * 1.5 - i * .078) % 1.5, d = u < .5 ? 1 : -1; if (q < 0 || q > 1) { f.g.visible = false; return; } f.g.visible = true; const a = PI * (1 - q); f.g.position.set(HO.x + Math.cos(a) * 11.5 * d, 12.6 + Math.sin(a) * 9.6, HO.z - 2.6 + (i % 3) * .5); f.g.rotation.set(0, d > 0 ? 0 : PI, Math.atan2(-Math.cos(a) * 9.6, Math.sin(a) * 11.5)); f.g.scale.setScalar(1.25); }); });
        },
        async () => {                                                                          // pháo hoa bong bóng
          for (let i = 0; i < 9; i++) { const x = HO.x + rnd(-8, 8), yy = rnd(14, 21.5); F.foam(x, yy, HO.z - 2.5, 8, 5.5, .55); F.splash(x, yy, HO.z - 2.5, 7, 5, 4); note(PEN[(i * 3) % 8], .35, 'triangle', .13); await m.tween(620, () => {}); }
        }];
      await show[fin](); play = false; off(); if (hint) { hint.remove(); hint = null; }

      // 4. đáp nhẹ xuống sân rồi bong bóng vỡ
      note(990, 1.8, 'sine', .13, 330); const f2 = kids.map(k => ({ ...k.c })), ex = kids.map(k => ({ x: X + k.side * 2.7, y: .14 + MID + .06, z: Z + 5 }));
      await m.tween(3600, u => { jet = Math.max(0, 1 - u * 5); kids.forEach((k, i) => { k.c = bez(f2[i], { x: X + k.side * 5, y: 21, z: Z + 6 }, ex[i], u); k.c.x += Math.sin(u * PI * 4 + i * 2) * .4 * Math.sin(u * PI); }); cam.y = lerp(16.6, 3, u); cam.x = lerp(HO.x, X, u); cam.z = lerp(HO.z, Z + 5, u); cam.dist = 16.8 - u * 3.3 + Math.sin(u * PI) * 3; cam.pitch = .16 + u * .1; });
      kids.forEach(k => { k.wob = 1.5; k.w0 = C.now; }); await m.tween(420, () => {});
      P.x = K0.c.x; P.z = K0.c.z; P.yaw = 0; pal.x = K1.c.x; pal.z = K1.c.z; pal.yaw = 0; pal.spot = { x: pal.x, z: pal.z };
      S.say(L[2]); for (const k of kids) { F.foam(k.c.x, k.c.y, k.c.z, 12, 4.5, .4); F.splash(k.c.x, k.c.y, k.c.z, 16, 5, 4); note(k === K0 ? 700 : 900, .1, 'square', .1, 1800); G.sfx('pop'); k.on = false; k.r = 0; k.a.root.rotation.z = 0; if (k === K0) P.anim = 'cheer'; else pal.anim = 'cheer'; if (k === K0) await m.tween(260, () => {}); }
      G.sfx('win'); await m.tween(1500, () => {}); await S.done(); P.anim = 'idle'; pal.anim = null;
    },
  });

  // ==================== aqua2: cưỡi rùa khổng lồ ====================
  const V2 = ['Rùa khổng lồ mời con lên lưng kìa!', 'Con chạm vào màn hình để rùa nhảy nhé!', 'Tạm biệt bạn rùa nhé!'], E2 = [EN('Wow! A big turtle!'), EN('Tap to jump!'), EN('Bye-bye, turtle!')];
  const SH = [['#3fa66b', '#7fdc92', '#f2dc8f'], ['#3f8fd0', '#8fd3ff', '#ffe6a8'], ['#9b6fe0', '#d3b8ff', '#ffe0ef']]; let turn2 = Math.floor(Math.random() * 3);
  function turtle(p, [c1, c2, rim]) {                                                          // đầu hướng +z
    const SK = '#a6dc74', INK = '#2b2140';
    p.ball(0, .5, 0, 1.9, c1, { ry2: 1, sz: 1.12, seg: 16, top: c1 }); p.at(0, .12, 0, 0, q => q.raw(new window.THREE.CylinderGeometry(1.86, 2.08, .42, 20), 0, .2, 0, 1, 1, 1.12, rim)); p.ball(0, .2, 0, 1.7, '#fff3cf', { ry2: .55, sz: 1.12, seg: 12 });
    for (const [x, z, r] of [[0, 1.45, .4], [0, -1.55, .42], [1.2, .75, .42], [-1.2, .75, .42], [1.2, -.75, .42], [-1.2, -.75, .42]]) p.ball(x, .5 + Math.sqrt(Math.max(0, 1 - (x / 1.9) ** 2 - (z / 2.13) ** 2)) * .98, z, r, c2, { sy: .22, seg: 8, rx: z * .24, rz: -x * .3 });
    for (const [z, c] of [[.62, '#ff7a6b'], [-.72, '#ffd23f']]) { p.ball(0, 1.42, z, .62, c, { sy: .3, seg: 10 }); }              // hai đệm ngồi
    p.cyl(0, .35, 1.75, .45, 1.1, SK, { rx: PI / 2 - .35, r2: .5, seg: 9 }); p.ball(0, 1.05, 3, .86, SK, { sy: .9, seg: 14, top: '#bdeb8e' });
    for (const s of [-1, 1]) { p.ball(s * .42, 1.35, 3.55, .27, '#ffffff', { seg: 9 }); p.ball(s * .4, 1.36, 3.75, .16, INK, { seg: 8 }); p.ball(s * .36, 1.43, 3.88, .055, '#ffffff', { seg: 5 }); p.ball(s * .62, .95, 3.5, .17, '#ff9fb2', { sz: .5, seg: 7 }); p.ball(s * 1.35, .1, -1.75, .75, SK, { sy: .22, sz: .55, ry: s * .8, seg: 7 }); p.box(s * .15, .76, 3.74, .2, .06, .1, '#4f8f3a', { rz: s * .3 }); }
    p.cone(0, .15, -2, .3, .8, SK, { rx: -PI / 2, seg: 6 });
    for (const s of [-1, 1]) p.part(s * 1.45, .3, 1.15, q => { q.ball(s * .85, 0, -.25, 1.1, SK, { sy: .16, sz: .46, ry: s * .45, seg: 9, top: '#bdeb8e' }); }, (g, t) => { g.rotation.z = s * Math.sin(t * 5) * .42; });
  }
  C.toy({
    id: 'aqua2', block: 'aqua', at: [-13.9, 2.5], icon: '🐢', name: 'Cưỡi rùa khổng lồ', r: 4.2, kid: 'both',
    lines: () => [...V2, ...E2],
    async run(m, y) {
      const T = window.THREE, b = C.blocks.aqua, X = b.x, Z = b.z, L = G.KID === 'bean' ? E2 : V2, S = start(m), F = sprinkle(m), { P, pal, H, B } = S, n0 = turn2++, POOL = { x: X - 13.9, z: Z + 2.5 };
      const O = { x: X, z: Z + 7.9, rx: 7.6, rz: 4.6 }, HOV = .55, at = a => ({ x: O.x + Math.cos(a) * O.rx, z: O.z + Math.sin(a) * O.rz }), dirAt = a => Math.atan2(Math.sin(a) * O.rx, -Math.cos(a) * O.rz);   // rùa bơi theo chiều a giảm dần
      const cam = { x: X - 7.5, y: 2.4, z: Z + 5.5, yaw: 0, dist: 17, pitch: .32 }; m.shot(cam);
      const A0 = at(PI), stand = [{ x: X - 3.1, z: Z + 9.4 }, { x: X - 3.1, z: Z + 6.3 }];
      const tu = m.prop(p => turtle(p, SH[n0 % 3]), POOL.x, -6, POOL.z, { sr: 2.4 }), q = { x: POOL.x, y: -6, z: POOL.z, yaw: PI / 2, rx: 0, rz: 0, s: .2 };
      const seat = [new T.Vector3(0, 1.62, .62), new T.Vector3(0, 1.62, -.72)], v = new T.Vector3(), kids = [{ a: H, on: 0 }, { a: B, on: 0 }];
      let ride = false, a = PI, sp = 0, vy = 0, n = 0, hint = null, sway = 0, last = 0;
      const jump = () => { if (!ride || q.y > HOV + .25) return; vy = 7.4; n++; note(300, .3, 'triangle', .2, 760); F.splash(q.x, .5, q.z, 12, 5, 4); F.foam(q.x, 1, q.z, 4, 3, .4); };
      const tick = (t, dt) => {
        if (ride) {
          a -= sp * dt; const e = at(a), yw = dirAt(a); q.x = e.x; q.z = e.z; sway = Math.sin(t * 2.2) * .06; q.yaw = yw; q.rz = lerp(q.rz, -.12 * Math.min(1, sp), 1 - Math.exp(-dt * 3));
          vy -= 17 * dt; q.y += vy * dt; const base = HOV + Math.sin(t * 2.6) * .16; if (q.y <= base) { if (vy < -5) { F.splash(q.x, .5, q.z, 14, 4.5, 4.5); hiss(.25, 1100, .07); } q.y = base; vy = 0; } q.rx = lerp(q.rx, clamp(-vy * .035, -.3, .3), 1 - Math.exp(-dt * 8)); if (sp > .3 && t > last) { last = t + .3; F.foam(q.x - Math.sin(yw) * 2, q.y + .4, q.z - Math.cos(yw) * 2, 1, .6, .35); }
          cam.x = X + (q.x - X) * .5; cam.z = O.z + (q.z - O.z) * .45;
        }
        tu.g.position.set(q.x, q.y + .14, q.z); tu.g.rotation.set(0, 0, 0); tu.g.rotation.order = 'YXZ'; tu.g.rotation.set(q.rx, q.yaw, q.rz + sway); tu.g.scale.setScalar(q.s); tu.g.updateMatrixWorld();
        kids.forEach((k, i) => {
          if (!k.on) return; v.copy(seat[i]).applyMatrix4(tu.g.matrixWorld); const r = k.a.root, u = k.on, s0 = k.from;
          v.y -= .5; if (u < 1) { r.position.set(lerp(s0.x, v.x, u), lerp(.14, v.y, u) + Math.sin(u * PI) * 1.6, lerp(s0.z, v.z, u)); r.rotation.set(0, turnTo(s0.yaw, q.yaw, u), 0); }
          else { r.position.copy(v); r.rotation.order = 'YXZ'; r.rotation.set(q.rx, q.yaw, q.rz + sway); }
          const an = u < 1 ? 'cheer' : q.y > HOV + .7 ? 'cheer' : 'sit'; if (i) pal.anim = an; else P.anim = an;
        });
      };
      C.W.ticks.add(tick); m.clean(() => { C.W.ticks.delete(tick); H.root.rotation.order = B.root.rotation.order = 'XYZ'; });

      // 1. rùa nhảy ra khỏi hồ
      pal.spot = stand[1]; await m.walk(stand[0].x, stand[0].z); await S.arrive(); P.yaw = pal.yaw = -PI / 2;
      hiss(.8, 500, .1); for (let i = 0; i < 3; i++) { F.foam(POOL.x, 1, POOL.z, 4, 1.4, .5); note(200 + i * 60, .2, 'sine', .15, 300 + i * 80); await m.tween(260, () => {}); }
      note(180, .8, 'sine', .22, 520); hiss(.6, 900, .12); F.splash(POOL.x, .9, POOL.z, 34, 9, 4.5); S.say(L[0]);
      await m.tween(1500, e => { const u = lin(e); q.x = lerp(POOL.x, A0.x, u); q.z = lerp(POOL.z, A0.z, u); q.y = lerp(.2, HOV, u) + Math.sin(u * PI) * 4.4; q.s = lerp(.25, 1, Math.min(1, u * 1.6)); q.yaw = lerp(PI / 2, 0, u); q.rx = lerp(-.5, .25, u); });
      F.splash(q.x, .4, q.z, 22, 5, 6); note(130, .3, 'sine', .25, 80); await m.tween(300, u => { q.rx = .25 * (1 - u); });

      // 2. hai bé nhảy lên lưng rùa
      const hop = async (i, w) => { await m.tween(w + 1, () => {}); const k = kids[i]; k.from = i ? { x: pal.x, z: pal.z, yaw: pal.yaw } : { x: P.x, z: P.z, yaw: P.yaw }; note(500 + i * 150, .2, 'sine', .2, 900 + i * 200); await m.tween(750, u => { k.on = Math.max(.001, u); }); G.sfx('pop'); await m.tween(260, u => { q.y = HOV - Math.sin(u * PI) * .18; }); };
      const GC = [['#ff7a6b', '#ffd0c8'], ['#ffd23f', '#fff3b0'], ['#ff8fc0', '#ffd0e6'], ['#8f7bf0', '#d6ccff']], gates = [2.3, .7, -.85, -2.45].map((g, i) => {          // hai cổng san hô và hai sao biển lơ lửng, xen kẽ trên đường bơi
        const e = at(g), [c1, c2] = GC[(i + n0) % 4], star = i % 2 === 1;
        const w = m.prop(star ? p => { p.cyl(0, 0, -.14, .5, .28, '#ffb52e', { rx: PI / 2, seg: 5 }); for (let k = 0; k < 5; k++) { const f = PI / 2 + k * 1.2566; p.cone(Math.cos(f) * .3, Math.sin(f) * .3, 0, .36, .95, '#ffd23f', { rz: f - PI / 2, seg: 6 }); } for (const s of [-1, 1]) for (const z of [-1, 1]) p.ball(s * .16, .08, z * .26, .09, '#2b2140', { seg: 6 }); }
          : p => { p.ring(0, 0, 0, 4.7, .34, c1, { seg: 28 }); for (let k = 0; k <= 8; k++) { const f = .02 + k * (PI - .04) / 8; p.ball(Math.cos(f) * 4.7, Math.sin(f) * 4.7, 0, .5, k % 2 ? c2 : '#ffffff', { seg: 6 }); } }, e.x, -8, e.z, { ry: star ? 0 : dirAt(g), shadow: star, sr: .7 });
        return { a: g, w, i, star };
      });
      const rise = u => gates.forEach(g => { if (!g.gone) g.w.g.position.y = lerp(-8, g.star ? 7 : 2.6, clamp(u * 1.6 - g.i * .2, 0, 1)); });
      await Promise.all([hop(0, 0), hop(1, 450)]); m.tween(1500, rise).catch(() => {}); await m.tween(500, () => {});

      // 3. bơi hai vòng qua cổng san hô
      cam.dist = 18.5; cam.y = 2.8; cam.pitch = .36; ride = true; hint = m.label(HINT, () => ({ x: q.x, y: q.y + 6.6, z: q.z }), { far: 300, ref: 20, max: 1 });
      const off = S.tap(() => { if (hint) { hint.remove(); hint = null; } jump(); }); S.say(L[1]);
      let passed = 0; const END = PI - 4 * PI, near = t => { const g = gates[passed % 4]; if (passed < 8 && a < g.a - Math.floor(passed / 4) * 2 * PI) { passed++; const e = g.w.g.position; note(PEN[passed - 1], .4, 'triangle', .2); note(PEN[passed - 1] * 1.5, .5, 'sine', .1); F.foam(e.x, g.star ? 6.8 : 3, e.z, 7, 4.5, .45); if (g.star) G.sfx('star'); else F.splash(e.x, 6.8, e.z, 8, 2, 4); g.hit = t; if (passed === 5) g.gone = t; } const g0 = gates[0]; if (g0.gone) g0.w.g.position.y = Math.max(-8, 2.6 - Math.max(0, t - g0.gone - 1) * 7);   /* cổng gần máy quay chìm xuống sớm để không che hai bé lúc rùa về */ for (const k of gates) if (k.star) { const h = k.hit ? t - k.hit : 9; k.w.g.rotation.y = Math.sin(t * 2 + k.i) * .5 + (h < 1.2 ? h * 9 : 0); k.w.g.scale.setScalar(h < .25 ? 1 + h * 2 : h < .6 ? Math.max(.01, 1.5 - (h - .25) * 4.3) : clamp((h - 1.8) * 1.5, .01, 1)); } else k.w.g.scale.setScalar(1 + (k.hit ? Math.exp(-(t - k.hit) * 3) * Math.abs(Math.sin((t - k.hit) * 12)) * .09 : 0)); };
      let auto = 2.6; const drive = (t, dt) => { near(t); const left = a - END; sp += (clamp(left * 1.3, .05, .98) - sp) * (1 - Math.exp(-dt * 2)); auto -= dt; if (auto < 0 && left > 1.2) { auto = 2.4; if (!n || Math.random() < .6) { jump(); } } };
      C.W.ticks.add(drive); m.clean(() => C.W.ticks.delete(drive));
      while (a > END + .06) await m.tween(120, () => {});
      C.W.ticks.delete(drive); off(); if (hint) { hint.remove(); hint = null; } const y0 = q.y, r0 = q.rz, w0 = q.yaw; ride = false; await m.tween(350, u => { q.y = lerp(y0, HOV, u); q.rz = lerp(r0, 0, u); q.rx = 0; sway *= 1 - u; q.yaw = turnTo(w0, 0, u); });

      // 4. xuống sân, rùa về hồ
      m.tween(1100, u => rise(1 - u)).catch(() => {});
      const down = async (i, w) => { await m.tween(w + 1, () => {}); const k = kids[i], to = stand[i]; k.from = { ...to, yaw: -PI / 2 }; if (i) { pal.x = to.x; pal.z = to.z; pal.yaw = -PI / 2; } else { P.x = to.x; P.z = to.z; P.yaw = -PI / 2; } note(800 - i * 150, .2, 'sine', .18, 450); await m.tween(700, u => { k.on = Math.max(.001, 1 - u); }); k.on = 0; const r = k.a.root; r.rotation.set(0, -PI / 2, 0); G.sfx('pop'); if (i) pal.anim = 'wave'; else P.anim = 'wave'; };
      cam.x = X - 7.5; cam.z = Z + 5.5; cam.dist = 17; await Promise.all([down(0, 0), down(1, 350)]);
      S.say(L[2]); note(260, .7, 'sine', .2, 180); await m.tween(700, u => { q.yaw = -u * 2.2; q.rz = Math.sin(u * PI * 2) * .15; }); const s1 = { x: q.x, z: q.z, y: q.y };
      await m.tween(1400, e => { const u = lin(e); q.x = lerp(s1.x, POOL.x, u); q.z = lerp(s1.z, POOL.z, u); q.y = lerp(s1.y, .1, u) + Math.sin(u * PI) * 4.2; q.s = lerp(1, .22, clamp(u * 1.5 - .5, 0, 1)); q.rx = lerp(-.4, .6, u); q.rz = 0; }); q.y = -8; q.s = .01;
      F.splash(POOL.x, .9, POOL.z, 34, 8, 4.5); F.foam(POOL.x, 1.2, POOL.z, 8, 2.5, .5); hiss(.7, 800, .12); note(400, .3, 'sine', .2, 150);
      await m.tween(1200, () => {}); await S.done(); P.anim = 'idle'; pal.anim = null;
    },
  });
})();


// ===== Trò trong phố, khu Xưởng Vẽ: (1) nhảy vào vũng sơn, chạy để lại dấu chân nhiều màu rồi cả tấm vải dựng lên thành tranh; (2) cưỡi cọ vẽ cầu vồng rồi trượt xuống =====
// Trò 1: bé tự chạy bằng cần điều khiển hoặc chạm chỗ muốn tới; bé đứng yên thì nhân vật tự chạy tới vũng tiếp theo. Nút 🦘 là nhảy.
(function () {
  const G = window.G, C = G.CITY, W = C.W, P = C.player, PI = Math.PI, EN = C.EN, hyp = Math.hypot, sin = Math.sin, cos = Math.cos;
  const note = (...a) => G.BK && G.BK.note(...a), noise = (...a) => G.BK && G.BK.noise(...a);
  const RB = ['#ff4d5e', '#ff9a2e', '#ffd021', '#4fc54a', '#2fa8f0', '#9a63ea'], RB7 = ['#ff4d5e', '#ff9a2e', '#ffd021', '#4fc54a', '#2fa8f0', '#5a6be8', '#b06cf0'], PENTA = [392, 440, 523, 587, 659, 784, 880, 1047];
  const pick = a => a[Math.floor(Math.random() * a.length)], mix = (a, b, u) => a + (b - a) * u, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), ease = u => u * u * (3 - 2 * u), rnd = (a, b) => a + Math.random() * (b - a);

  // ---------- đồ dùng chung: giờ, giọt sơn bay, nút to, đặt hai bé ở chỗ bất kỳ; tự dọn khi xong hoặc khi bé thoát
  function kit(m) {
    const T = window.THREE, my = new Set(), wait = new Set(), S = { T }, O = new T.Object3D(), col = new T.Color(); let btn = null;
    S.tick = f => { W.ticks.add(f); my.add(f); return () => { W.ticks.delete(f); my.delete(f); }; };
    // hai bé: fix = { p, q } thì bé đứng đúng chỗ đó thay vì trên mặt đất
    S.kids = [[P, C.hero.a], [C.pal, C.pal.a]].map(([who, a]) => ({ who, a, small: a.height < 2.15, fix: null, up: 0, arms: null }));
    S.anim = s => { P.anim = s || 'idle'; C.pal.anim = s || null; };
    S.place = () => { for (const k of S.kids) {
      const r = k.a.root; if (k.fix) { r.position.copy(k.fix.p); r.quaternion.copy(k.fix.q); k.who.x = k.fix.p.x; k.who.z = k.fix.p.z; if (k.who === C.pal) { C.pal.spot = { x: C.pal.x, z: C.pal.z }; C.pal.v = 0; } } else if (k.up) r.position.y += k.up;
      if (k.arms) k.arms(k.a.rig);
    } };
    let done = -1; S.tick(t => { done = t; S.place(); });
    // chạy đều trong ms: f(u 0..1, giây mỗi hình)
    S.flow = (ms, f = () => {}) => m.guard(new Promise(res => { const t0 = C.now; wait.add(res); const off = S.tick((t, dt) => { const u = Math.min(1, (t - t0) * 1000 / ms); f(u, dt); for (const k of S.kids) if (k.fix) { k.a.root.position.copy(k.fix.p); k.a.root.quaternion.copy(k.fix.q); } if (u >= 1) { off(); wait.delete(res); res(); } }); }));
    S.until = f => m.guard(new Promise(res => { wait.add(res); const off = S.tick((t, dt) => { if (f(t, dt)) { off(); wait.delete(res); res(); } }); }));
    S.say = t => { const p = m.say(t); p.catch(() => {}); return p; };
    // nhiều hình giống nhau trong một lượt vẽ
    S.many = (geo, n, o = {}) => {
      const mat = o.lit ? new T.MeshLambertMaterial() : new T.MeshBasicMaterial({ depthWrite: false }), q = new T.InstancedMesh(geo, mat, n); q.frustumCulled = false; q.renderOrder = o.order || 0; O.scale.setScalar(0); O.position.set(0, -9, 0); O.updateMatrix(); for (let i = 0; i < n; i++) { q.setMatrixAt(i, O.matrix); q.setColorAt(i, col.set('#ffffff')); }
      (o.on || C.scene).add(q); m.clean(() => { q.removeFromParent(); geo.dispose(); mat.dispose(); q.dispose(); });
      return { q, set(i, x, y, z, sx, sy, sz, ry, c) { O.position.set(x, y, z); O.rotation.set(0, ry, 0); O.scale.set(sx, sy, sz); O.updateMatrix(); q.setMatrixAt(i, O.matrix); q.instanceMatrix.needsUpdate = true; if (c) { q.setColorAt(i, c.isColor ? c : col.set(c)); q.instanceColor.needsUpdate = true; } } };
    };
    // giọt sơn bắn lên rồi rơi
    const ND = 110, drops = S.many(new T.SphereGeometry(1, 7, 5), ND, { lit: true }), D = Array.from({ length: ND }, () => ({ on: false })); let nd = 0;
    S.spray = (x, y, z, n, cols, o = {}) => { for (let i = 0; i < n; i++) { const a = i / n * 2 * PI + Math.random(), v = rnd(.4, 1) * (o.wide || 3), k = nd++ % ND; Object.assign(D[k], { on: true, x, y, z, vx: cos(a) * v, vz: sin(a) * v, vy: rnd(.6, 1) * (o.high || 5.5), r: rnd(.09, .2) * (o.r || 1), t: 0 }); drops.set(k, x, y, z, .01, .01, .01, 0, cols[i % cols.length]); } };
    S.tick((t, dt) => { for (let i = 0; i < ND; i++) { const d = D[i]; if (!d.on) continue; d.t += dt; d.vy -= 13 * dt; d.x += d.vx * dt; d.y += d.vy * dt; d.z += d.vz * dt; if (d.y < .2 || d.t > 2.5) { d.on = false; drops.set(i, 0, -9, 0, 0, 0, 0, 0); } else drops.set(i, d.x, d.y, d.z, d.r, d.r * 1.25, d.r, 0); } });
    // nút to góc phải, đúng chỗ nút bé vừa bấm
    S.button = (icon, f) => { if (btn) { btn.remove(); btn = null; } if (icon) { btn = document.createElement('button'); btn.className = 'CT-b CT-act'; btn.textContent = icon; btn.addEventListener('pointerdown', e => { e.preventDefault(); f(); }); C.el.appendChild(btn); } };
    m.clean(() => { my.forEach(f => W.ticks.delete(f)); if (btn) btn.remove(); for (const k of S.kids) { k.fix = null; k.arms = null; k.a.root.position.set(k.who.x, .14, k.who.z); k.a.root.rotation.set(0, k.who.yaw, 0); } S.anim(); C.halt(); wait.forEach(r => r()); });
    return S;
  }
  const fan = (T, list) => { const p = [], ix = []; for (const [x, z, rx, rz, n, wob, turn] of list) { const b = p.length / 3; p.push(x, 0, z); for (let i = 0; i < n; i++) { const a = i / n * 2 * PI + (turn || 0), k = 1 + (wob ? wob * sin(i * 2.4 + 1) : 0); p.push(x + cos(a) * rx * k, 0, z + sin(a) * rz * k); ix.push(b, b + 1 + (i + 1) % n, b + 1 + i); } } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(p.map((_, i) => (i % 3 === 1 ? 1 : 0)), 3)); g.setIndex(ix); return g; };
  // bàn chân: mũi hướng +z; vết sơn: một vũng méo và vài giọt quanh
  const footGeo = T => fan(T, [[0, .1, .155, .2, 9], [0, -.2, .115, .14, 8], ...[-.135, -.06, .015, .085, .14].map((x, i) => [x, .36 - Math.abs(i - 1) * .032, .043 - i * .002, .055, 5])]);
  const blotGeo = T => fan(T, [[0, 0, 1, 1, 22, .11], ...Array.from({ length: 6 }, (_, i) => { const a = i * 1.05 + .3, d = 1.18 + (i % 3) * .16, r = .2 - (i % 3) * .05; return [cos(a) * d, sin(a) * d, r, r, 7]; })]);

  // ---------- khung tranh khoét hình: điểm (x, y) tính từ giữa tranh
  const mirror = l => [...l, ...l.slice(1, -1).reverse().map(([x, y]) => [-x, y])], INK = '#2b2140';
  const eyes = (p, x, y, d, r = .34) => { for (const s of [-1, 1]) { p.ball(x + s * d, y, .1, r, INK, { sy: 1.25, sz: .25, seg: 10 }); p.ball(x + s * d + r * .3, y + r * .45, .2, r * .32, '#ffffff', { sz: .3, seg: 7 }); } };
  const smile = (p, x, y, r) => p.raw(new p.T.TorusGeometry(r, r * .17, 5, 12, PI), x, y, .12, 1, .8, 1, INK, { rz: PI, flat: 1 }), cheek = (p, x, y, d) => { for (const s of [-1, 1]) p.ball(x + s * d, y, .08, .34, '#ff9fb8', { sy: .7, sz: .2, seg: 9 }); };
  const PIC = [
    { vi: 'Ôi, một trái tim nhiều màu!', en: EN('Wow! A rainbow heart!'), mat: '#3d4a9e', pts: Array.from({ length: 48 }, (_, i) => { const t = i / 48 * 2 * PI; return [16 * sin(t) ** 3 * .34, (13 * cos(t) - 5 * cos(2 * t) - 2 * cos(3 * t) - cos(4 * t)) * .32 + .6]; }), face(p) { eyes(p, 0, 1.2, 1.35); smile(p, 0, .3, .75); cheek(p, 0, .3, 2.2); } },
    { vi: 'Ôi, một ngôi sao nhiều màu!', en: EN('Wow! A rainbow star!'), mat: '#2f6f8f', pts: Array.from({ length: 10 }, (_, i) => { const a = PI / 2 + i * PI / 5, r = i % 2 ? 3.15 : 5.5; return [cos(a) * r, sin(a) * r - .4]; }), face(p) { eyes(p, 0, .5, 1); smile(p, 0, -.3, .65); cheek(p, 0, -.3, 1.75); } },
    { vi: 'Ôi, một bạn bướm nhiều màu!', en: EN('Wow! A rainbow butterfly!'), mat: '#2f8f72', pts: mirror([[0, 1.5], [1.3, 3.2], [3.6, 4.4], [5.8, 3.7], [6, 1.6], [4.2, .2], [4.9, -1.3], [4.4, -3.4], [2.5, -4.1], [.9, -2.8], [0, -2.1]]), face(p) { p.ball(0, -.5, .02, .55, '#5a3f8f', { sy: 4.4, sz: .4, seg: 12 }); p.ball(0, 2.5, .1, 1, '#ffd976', { sz: .3, seg: 14 }); for (const s of [-1, 1]) { p.cyl(s * .35, 3.3, .1, .07, 1.3, '#ffd976', { rz: -s * .45, seg: 5 }); p.ball(s * .95, 4.55, .1, .2, '#ff7aa2', { seg: 7 }); } p.at(0, 0, .28, 0, q => { eyes(q, 0, 2.7, .4, .17); smile(q, 0, 2.35, .3); }); } },
    { vi: 'Ôi, một bạn cá nhiều màu!', en: EN('Wow! A rainbow fish!'), mat: '#27589e', pts: [[5.6, .1], [4.2, 2.4], [1.4, 3.7], [-1.6, 2.8], [-3.6, 1.1], [-6, 3.3], [-5.5, 0], [-6, -3.3], [-3.6, -1.1], [-1.6, -2.8], [1.4, -3.7], [4.2, -2.4]], face(p) { p.ball(3, 1, .06, .85, '#ffffff', { sz: .15, seg: 14 }); p.ball(3.15, 1, .16, .45, INK, { sz: .25, seg: 12 }); p.ball(3.32, 1.2, .28, .15, '#ffffff', { sz: .3, seg: 7 }); smile(p, 3.9, -.5, .55); for (const [x, y, r] of [[6.6, 2.4, .3], [7.1, 3.4, .42], [6.5, 4.3, .24]]) p.ring(x, y, .06, r, .07, '#d6f4ff', { seg: 14, flat: 1 }); } },
  ];

  // ==================== 1. VŨNG SƠN VÀ DẤU CHÂN ====================
  const V1 = 'Nhảy vào vũng sơn nào!', E1 = EN('Jump in the paint!');
  const pot = (p, x, z, r, h, c) => { p.cyl(x, 0, z, r * .88, h, '#d5dfeb', { r2: r, seg: 14, open: 1 }); p.cyl(x, h * .3, z, r * .94, h * .36, c, { r2: r * .99, seg: 14, open: 1 }); p.ring(x, h, z, r, r * .09, '#fffaf0', { rx: PI / 2, seg: 14 }); p.disc(x, z, r * .97, c, h, { seg: 14 }); };
  let lastPic = -1;
  C.toy({
    id: 'art1', block: 'art', at: [8.8, -2.5], icon: '👣', name: 'Vũng sơn dấu chân', r: 3.6, lines: () => [V1, E1, ...PIC.flatMap(a => [a.vi, a.en])],
    build(p) {
      pot(p, -.85, -.2, .62, .85, RB[0]); pot(p, .75, -.3, .68, 1, RB[4]); pot(p, 0, .45, .5, .6, RB[2]); p.post(0, 0, 1.25);
      const f = footGeo(p.T); for (let i = 0; i < 6; i++) p.raw(f, -.3 + i * -.32 + (i % 2 ? .26 : -.26), .085, 1.6 + i * .62, 1.25, 1, 1.25, RB[i], { flat: 1, ry: -.45 });
    },
    async run(m, y) {
      const b = C.blocks.art, X = b.x, Z = b.z, S = kit(m), T = S.T, bean = G.KID === 'bean', CZ = Z + 7, HX = 8.7, HZ = 5.6, SY = .222;   // tấm vải: nửa rộng, nửa sâu, mặt trên (thấp hơn bóng tròn .235)
      m.freeze(true); C.noCar = true; const cam = { x: X, z: Z + 7.4, y: 1.4, yaw: 0, dist: 17, pitch: .66 }; m.shot(cam); S.say(bean ? E1 : V1);
      C.pal.spot = { x: X + 1.3, z: Z + 14 }; await m.walk(X - 1.1, Z + 14);
      P.yaw = PI;

      // ---- trải vải: gốc của tranh ở mép nam, sau này dựng quanh mép này
      const pic = new T.Group(); pic.position.set(X, SY - .03, CZ + HZ); C.scene.add(pic); m.clean(() => C.scene.remove(pic));
      const into = (q, x, yy, z) => { pic.add(q.g); q.g.position.set(x, yy, z); m.clean(() => q.g.removeFromParent()); return q; };
      const sheet = into(m.prop(p => p.box(HX, 0, 0, HX * 2, .03, HZ * 2, '#fffdf6', { flat: 1 }), 0, 0, 0, { shadow: false }), -HX, 0, -HZ);
      const roll = m.prop(p => { p.cyl(0, 0, -HZ - .1, 1, HZ * 2 + .2, '#fff3da', { rx: PI / 2, seg: 16 }); for (const s of [-1, 1]) { p.cyl(0, 0, s * (HZ + .12) - .1, .8, .2, '#ff9a2e', { rx: PI / 2, seg: 14 }); p.box(0, -.12, s * (HZ + .24), .9, .24, .05, '#fffaf0'); } }, X - HX, 0, CZ, { shadow: false });
      noise(.7, 700, .16); await S.flow(800, u => { const e = ease(u), r = mix(.62, .16, e); sheet.g.scale.x = Math.max(.001, e); roll.g.position.set(X - HX + HX * 2 * e, SY + r, CZ); roll.g.scale.set(r, r, 1); roll.g.rotation.z = -e * 22; }); roll.remove(); G.sfx('pop');

      // ---- vòi sơn bắn sáu giọt to xuống thành sáu vũng
      const under = S.many(fan(T, [[0, 0, 1, 1, 24, .1]]), 40, { on: pic, order: 1 }), blots = S.many(blotGeo(T), 120, { on: pic, order: 2 }), prints = S.many(footGeo(T), 460, { on: pic, order: 3 }); let nb = 0, np = 0; const grow = [], tint = new T.Color(), white = new T.Color('#ffffff');
      const flat = (im, i, x, z, r, c, ry, ms = .16) => { const o = { im, i, x: x - X, z: z - CZ - HZ, r, ry, t: 0, ms }; im.set(i, o.x, .032, o.z, 0, 1, 0, ry, c); grow.push(o); };
      S.tick((t, dt) => { for (let i = grow.length; i--;) { const o = grow[i]; o.t += dt; if (o.t < 0) continue; const u = Math.min(1, o.t / o.ms), k = o.r * (1 - (1 - u) ** 3); o.im.set(o.i, o.x, .032, o.z, k, 1, k, o.ry); if (u >= 1) grow.splice(i, 1); } });
      const blot = (x, z, r, c) => { r = Math.min(r, (HX - Math.abs(x - X)) / 1.4, (HZ - Math.abs(z - CZ)) / 1.4); if (r > .12) flat(blots, nb++ % 120, x, z, r, c, Math.random() * 6); };
      const cols = G.shuffle(RB), pud = [[-6.2, -2.9], [-.4, -3.3], [6.1, -2.8], [5.6, 2.9], [.2, 1.5], [-5.8, 2.8]].map(([x, z], i) => { const c = cols[i], hi = '#' + new T.Color(c).lerp(white, .75).getHexString(), q = m.prop(p => { p.ball(0, 0, 0, 1.3, c, { sy: .07, seg: 20, flat: 1 }); for (let k = 0; k < 6; k++) { const a = k * 1.05 + i, d = 1.12 + (k % 2) * .2; p.ball(cos(a) * d, 0, sin(a) * d, .5 - (k % 3) * .1, c, { sy: .12, seg: 9, flat: 1 }); } p.ball(-.45, .075, -.5, .34, hi, { sy: .06, sz: .4, ry: .5, seg: 8, flat: 1 }); p.ball(.05, .085, -.68, .1, hi, { sy: .1, seg: 6, flat: 1 }); }, X + x, SY - .15, CZ + z, { shadow: false }); q.g.scale.setScalar(.001); return { q, c, i, x: X + x, z: CZ + z, on: false, hit: -9 }; });
      const from = { x: X + 10.7, y: 5.3, z: Z - 7.6 }, blobs = pud.map(d => { const q = m.prop(p => { p.ball(0, 0, 0, .5, d.c, { seg: 10 }); p.ball(-.16, .22, .3, .12, '#ffffff', { seg: 6, flat: 1 }); }, from.x, from.y, from.z, { shadow: false }); q.g.visible = false; return q; });
      await S.flow(1750, u => pud.forEach((d, i) => { const k = clamp((u * 1.75 - i * .2) / .72, 0, 1), g = blobs[i].g; if (k > 0 && !d.on) { if (k < 1) { if (!g.visible) { g.visible = true; note(PENTA[i], .2, 'sine', .14, PENTA[i] * 1.6); } g.position.set(mix(from.x, d.x, k), mix(from.y, SY, k) + sin(k * PI) * 4, mix(from.z, d.z, k)); } else { d.on = true; g.visible = false; d.hit = C.now; splash(d, 9); } } }));
      function splash(d, n) { d.hit = C.now; S.spray(d.x, .3, d.z, n, [d.c], { wide: 3.4, high: 5.6 }); note(180 + d.i * 25, .18, 'sine', .3, 70); noise(.16, 900, .22); for (let i = 0; i < 2; i++) { const a = Math.random() * 2 * PI, r = rnd(1.6, 2.3); blot(d.x + cos(a) * r, d.z + sin(a) * r, rnd(.22, .5), d.c); } }
      let dry = 1; S.tick(t => pud.forEach(d => { if (!d.on) return; const u = t - d.hit, k = u < .9 ? sin(u * 17) * Math.exp(-u * 5) * .22 : 0; const s = Math.max(.001, (u < .2 && !d.big ? u / .2 : 1) * dry); if (u >= .2) d.big = true; d.q.g.scale.set(s * (1 + k), Math.max(.001, 1 - k * 1.5), s * (1 + k)); }));

      // ---- hai bé chạy trên vải: mỗi vũng thêm một màu vào dấu chân, thêm một chấm sơn lên người
      const DOTS = [['head', .43, -.2, .42], ['head', -.45, -.06, .4], ['body', -.1, .72, .34], ['head', .12, .36, .45], ['body', .17, .6, .31], ['head', -.3, -.32, .4]];
      const K = S.kids.map((k, i) => ({ ...k, k, i, cols: [], n: 0, side: 1, lx: k.who.x, lz: k.who.z, at: null, air: false, hop: 0 }));
      const colour = (k, c) => { if (!k.cols.includes(c)) { const [part, dx, dy, dz] = DOTS[k.cols.length % DOTS.length], par = k.a.rig[part]; k.cols.push(c); if (par) { const q = m.prop(p => p.ball(0, 0, 0, .1, c, { seg: 8, sz: .5 }), 0, 0, 0, { shadow: false }).g; par.add(q); q.position.set(dx, dy, dz); m.clean(() => par.remove(q)); } } };
      const inPud = (x, z, r) => pud.find(d => d.on && hyp(d.x - x, d.z - z) < r); let play = true;
      const run = S.tick((t, dt) => { for (const k of K) {
        const w = k.who, a = w.x, c = w.z; if (k.i) { if (k.hop > 0) { k.hop = Math.max(0, k.hop - dt * 2); k.a.root.position.y += sin((1 - k.hop) * PI) * 1.2; } } const air = k.i ? k.hop > 0 : P.hop > 0, on = Math.abs(a - X) < HX - .25 && Math.abs(c - CZ) < HZ - .3; k.k.up = on ? SY - .14 : 0;
        const d = play && inPud(a, c, 1.35); if (d && d !== k.at) { colour(k, d.c); splash(d, 12); } k.at = d;
        if (k.air && !air) { if (d) splash(d, 16); else if (on && k.cols.length) { blot(a, c, rnd(.6, .85), k.cols[k.n++ % k.cols.length]); S.spray(a, .3, c, 8, k.cols, { wide: 2.6, high: 4 }); note(200, .15, 'sine', .25, 90); noise(.12, 800, .15); } } k.air = air;
        const g = hyp(a - k.lx, c - k.lz); if (g > .82) { if (on && !air && !d && k.cols.length && g < 3) { const yw = Math.atan2(a - k.lx, c - k.lz), s = k.small ? 1.45 : 1.7; k.side = -k.side; prints.set(np++ % 460, a + cos(yw) * .25 * k.side - X, .034, c - sin(yw) * .25 * k.side - CZ - HZ, s * k.side, 1, s, yw, k.cols[k.n % k.cols.length]); if (!k.i && k.n % 2 === 0) note(PENTA[(k.n >> 1) % 8], .12, 'triangle', .07); k.n++; } k.lx = a; k.lz = c; }
      } });
      m.clean(run);
      // ---- em (hoặc anh) tự chạy từ vũng này sang vũng khác, tránh vũng bé đang đứng
      let palGo = null, palT = 0; const PK = K[1]; const palTick = S.tick((t, dt) => { if (!play) return; const p = C.pal; if (!palGo || (palT += dt) > (palGo.there ? .75 : 4)) { const l = pud.filter(d => (!palGo || d !== palGo.d) && !(P.frozen && d === pud[4]) && hyp(d.x - P.x, d.z - P.z) > 3), n = l.filter(d => !PK.cols.includes(d.c)); palGo = { d: pick(n.length ? n : l.length ? l : pud), there: false }; palT = 0; C.pal.spot = { x: palGo.d.x, z: palGo.d.z }; } if (!palGo.there && hyp(p.x - palGo.d.x, p.z - palGo.d.z) < .7) { palGo.there = true; palT = 0; PK.hop = 1; } const dx = p.x - P.x, dz = p.z - P.z, g = hyp(dx, dz); if (g < 1.4 && g > .01) { p.x += dx / g * (1.4 - g) * .5; p.z += dz / g * (1.4 - g) * .5; } });
      const first = pud[4]; await m.walk(first.x, first.z);
      // ---- bé tự chơi. Đứng yên hơn một nhịp thì nhân vật tự chạy tới vũng tiếp theo
      while (P.frozen) m.freeze(false); C.jump(); S.button('🦘', () => { C.jump(); });
      const order = [...G.shuffle([0, 1, 2, 3, 5]), 4], keep = { p: null }; let idle = 0, self = 0, time = 0, k = 0, leap = true;
      await S.until((t, dt) => {
        const ex = clamp(P.x, X - HX + .5, X + HX - .5), ez = clamp(P.z, CZ - HZ + .5, CZ + HZ - .5); if (ex !== P.x || ez !== P.z) { P.x = ex; P.z = ez; C.hero.a.root.position.x = ex; C.hero.a.root.position.z = ez; if (P.path && P.path !== keep.p) C.halt(); }
        time += dt; if (P.v > 1 && P.path !== keep.p) self += dt; cam.x = X + (P.x - X) * .3; cam.z = Z + 7.4 + (P.z - CZ) * .3; cam.dist = 15.5;
        if (P.path || P.v > .8 || P.hop > 0) idle = 0; else idle += dt;
        if (!P.path && keep.p && leap) { leap = false; if (inPud(P.x, P.z, 1.2)) C.jump(); }
        if (idle > (self > 1 ? 1.3 : .22)) { idle = 0; const d = pud[order[k++ % order.length]]; C.walkTo(d.x, d.z, { near: .45 }); keep.p = P.path; leap = true; }
        return time > (self > 2.5 ? 20 : 12.5) && !(P.hop > 0) && PK.hop <= 0;
      });

      // ---- ra khỏi vải; sáu vũng nổ tung thành bảy sắc phủ kín tấm vải (dấu chân của bé vẫn nằm trên cùng)
      S.button(null); m.freeze(true); play = false; cam.x = X; cam.z = Z + 7.4; cam.dist = 17; C.pal.spot = { x: X + 1.4, z: Z + 14 }; await m.walk(X - 1.2, Z + 14); P.yaw = PI; await S.flow(150); S.anim('cheer');
      let nu = 0; const cells = []; for (let i = 0; i < 7; i++) for (let j = 0; j < 4; j++) cells.push([X - 7 + i * 2.33 + rnd(-.3, .3), CZ - 4 + j * 2.66 + rnd(-.25, .25), i + j]);
      pud.forEach(d => S.spray(d.x, .4, d.z, 14, [d.c, pick(RB)], { wide: 5, high: 9, r: 1.5 })); noise(.5, 700, .3); PENTA.forEach((f, i) => setTimeout(() => C.busy && note(f, .25, 'triangle', .16), i * 85));
      G.shuffle(cells).forEach(([x, z, n], i) => { tint.set(RB[n % 6]).lerp(white, .38); const e = Math.min(1.8, (HX - Math.abs(x - X)) / 1.12, (HZ - Math.abs(z - CZ)) / 1.12); flat(under, nu++, x, z, Math.max(1, e), tint, Math.random() * 6, .3); grow[grow.length - 1].t = -i * .025; });
      await S.flow(1150, u => { dry = 1 - ease(Math.min(1, u * 2.2)); }); pud.forEach(d => { d.on = false; d.q.g.visible = false; }); S.anim();

      // ---- dựng tranh lên, khung khoét hình rơi xuống: dấu chân thành hình trái tim, ngôi sao…
      let pi; do pi = Math.floor(Math.random() * PIC.length); while (pi === lastPic); lastPic = pi; const pc = PIC[pi], H = HZ * 2;
      const mat = into(m.prop(p => {
        const w = HX + .25, sh = new T.Shape([[-w, -.25], [w, -.25], [w, H + .25], [-w, H + .25]].map(a => new T.Vector2(...a))), cv = new T.CatmullRomCurve3(pc.pts.map(a => new T.Vector3(a[0], a[1] + HZ, 0)), true, 'catmullrom', pc.pts.length === 10 ? .25 : .5), L = cv.getPoints(96).slice(0, -1); sh.holes.push(new T.Path(L.map(v => new T.Vector2(v.x, v.y))));
        p.raw(new T.ShapeGeometry(sh), 0, 0, 0, 1, 1, 1, pc.mat, { flat: 1 }); p.raw(new T.TubeGeometry(cv, 96, .15, 5, true), 0, 0, .04, 1, 1, 1, '#fffaf0', { flat: 1 });
        for (const s of [-1, 1]) { p.box(s * (w + .2), -.65, 0, .8, H + 1.3, .5, '#e9a94f', { top: '#ffd27a' }); p.box(0, s > 0 ? H + .05 : -.65, .02, w * 2 + 1.2, .6, .5, '#f3b85c'); } for (const s of [-1, 1]) for (const v of [-.35, H + .35]) p.ball(s * (w + .2), v, .2, .55, '#ffe08a', { seg: 10, sz: .7 });
        for (const [x, yy, r] of [[-7.4, 9.7, .3], [-6.8, 1.4, .24], [7.2, 9.4, .34], [7.5, 1.6, .26], [-7.6, 5.4, .2], [7.6, 6.2, .2]]) if (!(pi === 3 && x > 0 && yy > 6)) p.raw(blotGeo(T).rotateX(PI / 2), x, yy, .05, r, r, 1, '#ffe08a', { flat: 1 });
        p.at(0, HZ, .1, 0, q => pc.face(q));
      }, 0, 0, 0, { shadow: false }), 0, .06, 0); mat.g.rotation.x = -PI / 2; mat.g.visible = false;
      Object.assign(cam, { z: Z + 4, y: 5.1, dist: 20.5, pitch: .06 }); noise(.8, 400, .16); note(220, .9, 'sine', .18, 660);
      await S.flow(1150, u => { const e = ease(u); pic.rotation.x = e * 1.5; pic.position.z = mix(CZ + HZ, Z + 2.4, e); pic.position.y = mix(SY - .03, 1, e); });
      C.pal.spot = { x: X + 1.35, z: Z + 6.6 }; const go = m.walk(X - 1.35, Z + 6.6); go.catch(() => {}); mat.g.visible = true;
      await S.flow(750, u => { const e = u < .7 ? (u / .7) ** 2 : 1 - sin((u - .7) / .3 * PI) * .035; mat.g.position.z = -15 * (1 - e); }); noise(.12, 300, .3); note(130, .25, 'sine', .4, 70); await go;
      S.tick(() => { P.yaw = 0; if (C.pal.v < 1) { C.pal.yaw = 0; C.pal.a.root.rotation.y = 0; } }); S.anim('cheer'); G.sfx('win'); G.burst(innerWidth / 2, innerHeight * .4); for (const s of [-1, 1]) S.spray(X + s * 6, 1, Z + 5, 22, RB, { wide: 4, high: 13, r: 1.4 });
      const said = S.say(bean ? pc.en : pc.vi), t0 = C.now; await S.flow(2600, () => { pic.rotation.x = 1.5 + sin((C.now - t0) * 5) * .012; pic.scale.setScalar(1 + Math.abs(sin((C.now - t0) * 4)) * .014); }); await said.catch(() => {}); await m.guard(Promise.resolve());
      // ---- tranh bay về xưởng
      S.anim('wave'); note(523, .7, 'triangle', .16, 1568); const p0 = pic.position.clone(); await S.flow(900, u => { const e = ease(u); pic.scale.setScalar(Math.max(.01, 1 - e)); pic.position.set(X, mix(p0.y, 4.7, e) + sin(e * PI) * 4, mix(p0.z, Z - 5.7, e)); pic.rotation.x = 1.5; pic.rotation.z = 0; }); pic.visible = false; G.sfx('star'); S.spray(X, 4.7, Z - 5.2, 16, RB, { wide: 3, high: 4 }); await S.flow(500); S.anim();
    },
  });

  // ==================== 2. CƯỠI CỌ VẼ CẦU VỒNG ====================
  const V2 = ['Mình cưỡi cọ vẽ cầu vồng nào!', 'Trượt cầu vồng thôi!'], E2 = [EN('Let\'s paint a rainbow!'), EN('Slide down the rainbow!')];
  const R = 9.6, TOP = 6.4, high = x => TOP * (1 + cos(PI * clamp(x / R, -1, 1))) / 2, slope = x => (Math.abs(x) >= R ? 0 : -TOP * PI / 2 / R * sin(PI * x / R)), WIDE = 4.2, NS = 72; let turn2 = Math.random() < .5 ? 1 : -1;
  // cọ bản to: cán hướng +x, lông cọ bảy màu ở sau (-x)
  const bigBrush = p => { p.cyl(-.7, 0, 0, .3, 3.6, '#ff7a6b', { rz: -PI / 2, r2: .24, seg: 10 }); p.ball(2.95, 0, 0, .36, '#ffd23f', { seg: 10 }); p.ring(2.3, 0, 0, .27, .07, '#fffaf0', { ry: PI / 2, seg: 12 }); p.soft(-1, -.3, 0, .7, .6, WIDE * .7, '#ff7a6b', { b: .2 }); p.box(-1.6, -.36, 0, .75, .72, WIDE, '#cfd9e6', { top: '#f2f6fb' }); for (const x of [-1.85, -1.35]) p.box(x, -.39, 0, .1, .78, WIDE + .04, '#a9b8ca'); RB7.forEach((c, i) => { const z = WIDE / 2 - WIDE / 7 * (i + .5), w = WIDE / 7 * .97; p.box(-2.15, -.32, z, .5, .64, w, '#f6dcae'); p.box(-2.95, -.4, z, 1.2, .62, w, c, { rz: .16 }); }); };
  C.toy({
    id: 'art2', block: 'art', at: [-10.6, -2.1], icon: '🌈', name: 'Cọ vẽ cầu vồng', r: 3.6, lines: () => [...V2, ...E2],
    build(p) { pot(p, 0, 0, .95, 1.05, RB[5]); p.post(0, 0, 1); p.at(.1, .6, 0, 0, q => { q.cyl(0, 0, 0, .13, 1.7, '#ff7a6b', { seg: 8, rz: -.12 }); q.box(.21, 1.68, 0, 1.15, .4, .34, '#cfd9e6', { rz: -.12, top: '#f2f6fb' }); RB7.forEach((c, i) => q.box(.255 + (i - 3) * .155, 2.06 - (i - 3) * .018, 0, .15, .72 + (i % 2) * .08, .3, c, { rz: -.12 })); }); },
    async run(m, y) {
      const b = C.blocks.art, X = b.x, Z = b.z, S = kit(m), T = S.T, V = G.KID === 'bean' ? E2 : V2, CZ = Z + 6, D = (turn2 = -turn2), v3 = (x, yy, z) => new T.Vector3(x, yy, z), base = D > 0 ? 0 : PI, AY = v3(0, 1, 0), AZ = v3(0, 0, 1), AX = v3(1, 0, 0), Q = () => new T.Quaternion(), wx = u => X + D * u;
      const [hk, pk] = S.kids, SINK = k => (k.small ? .3 : .37), qa = Q(), qb = Q(), off = v3(0, 0, 0), face = Q().setFromAxisAngle(AY, PI / 2);
      m.freeze(true); C.noCar = true; const cam = { x: X, z: CZ - 1, y: 3.4, yaw: 0, dist: 19, pitch: .3 }; m.shot(cam); S.say(V[0]);
      // ---- cọ bay từ lọ sơn ra đợi
      const br = m.prop(bigBrush, y.x, .8, y.z, { shadow: false }), pos = br.g.position, st = { yaw: base, pit: 0, roll: 0 }, home = v3(y.x, 1.4, y.z), pt = v3(0, 0, 0);
      const pose = () => { br.g.quaternion.setFromAxisAngle(AY, st.yaw).multiply(qa.setFromAxisAngle(AZ, st.pit)).multiply(qa.setFromAxisAngle(AX, st.roll)); };
      const ride = (k, ax) => { k.fix = k.fix || { p: v3(0, 0, 0), q: Q() }; off.set(ax, .27 - SINK(k), 0).applyQuaternion(br.g.quaternion); k.fix.p.copy(pos).add(off); k.fix.q.copy(br.g.quaternion).multiply(face); };
      const wait0 = v3(wx(-R - .2), 1.5, CZ); C.pal.spot = { x: wx(-R + .4), z: CZ + 3.1 }; const go = m.walk(wx(-R + 1.9), CZ + 2.9); go.catch(() => {});
      note(330, .8, 'triangle', .18, 880); await S.flow(1300, u => { const e = ease(u); pos.set(mix(home.x, wait0.x, e), mix(home.y, wait0.y, e) + sin(e * PI) * 3.5, mix(home.z, wait0.z, e)); br.g.scale.setScalar(mix(.3, 1, Math.min(1, e * 1.6))); st.yaw = base + (1 - e) * 2 * PI; pose(); }); await go; G.sfx('pop');
      // ---- hai bé nhảy lên cán cọ
      const SEAT = [1.55, .35], bob = () => { pos.y = wait0.y + sin(C.now * 4) * .08; pose(); };
      const mount = async (k, ax) => { const a = k.a.root.position.clone(), q0 = k.a.root.quaternion.clone(); k.fix = { p: a.clone(), q: q0.clone() }; if (k === hk) P.anim = 'cheer'; else C.pal.anim = 'cheer'; note(523, .15, 'triangle', .16, 784); await S.flow(480, u => { bob(); const p1 = v3(0, 0, 0); ride(k, ax); p1.copy(k.fix.p); qb.copy(k.fix.q); k.fix.p.copy(a).lerp(p1, u); k.fix.p.y += sin(u * PI) * 1.5; k.fix.q.copy(q0).slerp(qb, ease(u)); if (k === pk && hk.fix) ride(hk, SEAT[0]); }); if (k === hk) P.anim = 'sit'; else C.pal.anim = 'sit'; };
      await mount(hk, SEAT[0]); await mount(pk, SEAT[1]);

      // ---- dải cầu vồng: mặt trên bảy sọc, mặt trước bảy dải, hiện dần theo cọ
      const P3 = [], N3 = [], C3 = [], I3 = [], c0 = new T.Color(), quad = (a, e, nx, ny, nz, c) => { c0.set(c); const n = P3.length / 3; P3.push(...a[0], ...a[1], ...e[0], ...e[1]); for (let i = 0; i < 4; i++) { N3.push(nx, ny, nz); C3.push(c0.r, c0.g, c0.b); } const p = a[0], u = a[1].map((v, i) => v - p[i]), w = e[0].map((v, i) => v - p[i]), out = (w[1] * u[2] - w[2] * u[1]) * nx + (w[2] * u[0] - w[0] * u[2]) * ny + (w[0] * u[1] - w[1] * u[0]) * nz > 0; I3.push(...(out ? [n, n + 2, n + 1, n + 1, n + 2, n + 3] : [n, n + 1, n + 2, n + 1, n + 3, n + 2])); }, TH = .24;
      for (let i = 0; i < NS; i++) { const u0 = -R + 2 * R * i / NS, u1 = -R + 2 * R * (i + 1) / NS, y0 = high(u0), y1 = high(u1), s = slope((u0 + u1) / 2), l = hyp(1, s), F = WIDE / 2; for (let k = 0; k < 7; k++) { const za = F - WIDE / 7 * k, zb = za - WIDE / 7; quad([[D * u0, y0, za], [D * u0, y0, zb]], [[D * u1, y1, za], [D * u1, y1, zb]], -D * s / l, 1 / l, 0, RB7[k]); quad([[D * u0, y0 - TH * k, F], [D * u0, y0 - TH * (k + 1), F]], [[D * u1, y1 - TH * k, F], [D * u1, y1 - TH * (k + 1), F]], 0, .86, .5, RB7[k]); quad([[D * u0, y0 - TH * k, -F], [D * u0, y0 - TH * (k + 1), -F]], [[D * u1, y1 - TH * k, -F], [D * u1, y1 - TH * (k + 1), -F]], 0, .86, -.5, RB7[6 - k]); } quad([[D * u0, y0 - TH * 7, F], [D * u0, y0 - TH * 7, -F]], [[D * u1, y1 - TH * 7, F], [D * u1, y1 - TH * 7, -F]], 0, -1, 0, RB7[6]); }
      const g3 = new T.BufferGeometry(); g3.setAttribute('position', new T.Float32BufferAttribute(P3, 3)); g3.setAttribute('normal', new T.Float32BufferAttribute(N3, 3)); g3.setAttribute('color', new T.Float32BufferAttribute(C3, 3)); g3.setIndex(I3); const m3 = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide }), arch = new T.Mesh(g3, m3), PER = 22 * 6; arch.frustumCulled = false; arch.position.set(X, .24, CZ); g3.setDrawRange(0, 0); C.scene.add(arch); m.clean(() => { C.scene.remove(arch); g3.dispose(); m3.dispose(); });
      const show = (a, e) => { const i = clamp(Math.round((a + R) / (2 * R) * NS), 0, NS), j = clamp(Math.round((e + R) / (2 * R) * NS), 0, NS); g3.setDrawRange(i * PER, Math.max(0, j - i) * PER); };

      // ---- bay và vẽ; bấm nút thì cọ lộn một vòng tung sao
      let spin = 0, spins = 0, lastN = -1; const twirl = () => { if (spin <= 0) { spin = 1; spins++; note(659, .5, 'triangle', .2, 1568); noise(.4, 1500, .12); } }; S.button('🌀', twirl); const arms = r => { r.armL.rotation.z = 2.3 + sin(C.now * 9) * .25; r.armL.rotation.x = 0; };
      hk.arms = arms; const u0 = -R - .2, u1 = R + 2.4;
      const step = dt => { if (spin > 0) { spin = Math.max(0, spin - dt / .8); if (Math.random() < .5) S.spray(pos.x, pos.y, CZ, 2, RB7, { wide: 4, high: 4 }); } st.roll = -ease(1 - spin) * 2 * PI * (spin > 0 ? 1 : 0); };
      await S.flow(5200, (u, dt) => {
        const e = u < .12 ? u * u / .24 : u - .06, x = mix(u0, u1, e / .94), t = C.now; step(dt); if (u > .42 && !spins) twirl();
        pos.set(wx(x), .24 + high(x - .6) + 1.34 + sin(t * 5) * .07 + sin(spin * PI) * 1.9 + Math.max(0, x - R) * .35, CZ); const ta = Math.atan(slope(x - .6)) * .9; st.pit += (ta - st.pit) * Math.min(1, dt * 9); pose(); show(-R, x - 2.5);
        ride(hk, SEAT[0]); ride(pk, SEAT[1]); const n = Math.floor((x + R) / (2 * R) * 16); if (n !== lastN) { lastN = n; note([262, 330, 392, 440, 523, 659, 784, 880, 1047, 880, 784, 659, 523, 440, 392, 330, 262][clamp(n, 0, 16)], .3, 'triangle', .15); if (x > -R + 2 && x < R + 1) S.spray(wx(x - 2.6), high(x - 2.6) + .5, CZ + 1.4, 3, [pick(RB7)], { wide: 1.6, high: 3 }); }
        cam.x = X + D * clamp(x, -5, 5) * .35;
      });
      S.button(null); show(-R, R); hk.arms = null; G.sfx('star');
      // ---- vòng lên đỉnh, thả hai bé xuống
      await S.until((t, dt) => { step(dt); pose(); ride(hk, SEAT[0]); ride(pk, SEAT[1]); S.place(); return spin <= 0; });
      const a0 = pos.clone(), a1 = v3(wx(R + 1), 9.6, CZ), a2 = v3(wx(-.9), high(0) + 1.75, CZ); cam.x = X + D * 2.4; cam.y = 4.8; cam.dist = 20.5; noise(1.1, 900, .12); note(392, 1.2, 'sine', .16, 1175);
      await S.flow(1700, u => { const e = ease(u), w = 1 - e; pos.set(w * w * a0.x + 2 * w * e * a1.x + e * e * a2.x, w * w * a0.y + 2 * w * e * a1.y + e * e * a2.y, CZ); st.yaw = base - D * 2 * PI * ease(clamp(u * 1.15, 0, 1)); st.pit = sin(u * PI) * .35; pose(); ride(hk, SEAT[0]); ride(pk, SEAT[1]); });
      st.yaw = base; S.say(V[1]); const spot = [.55, .55], side = [1.02, -1.02], q1 = Q();
      const sit = (k, i, x) => { const s = slope(x); q1.setFromAxisAngle(AY, base).multiply(qa.setFromAxisAngle(AZ, Math.atan(s) * .72)).multiply(face); k.fix.q.copy(q1); const n = SINK(k) - .13; off.set(0, -n, 0).applyQuaternion(q1); k.fix.p.set(wx(x), .24 + high(x), CZ + side[i]).add(off); };
      const b0 = pos.clone(), fly = S.flow(1500, u => { const e = u ** 1.25; pos.set(b0.x - D * e * 9, b0.y + e * 9, b0.z - e * 7); st.pit = 0; st.yaw = base + PI * ease(Math.min(1, u * 2)); pose(); br.g.scale.setScalar(Math.max(.01, 1 - e)); if (u >= 1) br.g.visible = false; }); fly.catch(() => {});
      const p0 = S.kids.map(k => k.fix.p.clone()), k0 = S.kids.map(k => k.fix.q.clone()); await S.flow(620, u => { S.kids.forEach((k, i) => { sit(k, i, spot[i]); k.fix.p.lerpVectors(p0[i], k.fix.p, u); k.fix.p.y += sin(u * PI) * 1.1; k.fix.q.slerpQuaternions(k0[i], q1, ease(u)); }); }); G.sfx('pop');
      await S.flow(550); // ---- trượt
      hk.arms = pk.arms = r => { r.armL.rotation.set(0, 0, 2.5 + sin(C.now * 13) * .2); r.armR.rotation.set(0, 0, -2.5 - sin(C.now * 13) * .2); }; noise(2.2, 1100, .16); let sx = spot[0], vx = 1.2, ln = -1;
      await S.until((t, dt) => {
        const s = slope(sx); vx = Math.max(.9, vx + (-s / hyp(1, s) * 12 - vx * .35 - (sx > R - 2.4 ? vx * 1.7 : 0)) * dt); sx = Math.min(R + .1, sx + vx / hyp(1, s) * dt); S.kids.forEach((k, i) => sit(k, i, sx - i * .25)); S.place();
        cam.x = X + D * sx * .55; cam.y = 1.8 + high(sx) * .45; cam.dist = 14.5; const n = Math.floor(sx / R * 10); if (n !== ln) { ln = n; note(PENTA[clamp(7 - n, 0, 7)] * 1.2, .2, 'triangle', .16); S.spray(wx(sx - .8), high(sx) + .3, CZ, 5, RB7, { wide: 2.4, high: 3.6 }); }
        return sx >= R;
      });
      // ---- đứng dậy reo mừng, cầu vồng tan thành sao màu
      hk.arms = pk.arms = null; const f0 = S.kids.map(k => ({ p: k.fix.p.clone(), q: k.fix.q.clone() })), stand = Q().setFromAxisAngle(AY, 0); S.anim('cheer'); G.sfx('win'); G.burst(innerWidth / 2, innerHeight * .4);
      await S.flow(420, u => S.kids.forEach((k, i) => { k.fix.p.lerpVectors(f0[i].p, qv(i), u); k.fix.p.y += sin(u * PI) * .8; k.fix.q.slerpQuaternions(f0[i].q, stand, ease(u)); }));
      function qv(i) { return v3(wx(R + .3), .14, CZ + side[i] * 1.1); }
      S.kids.forEach((k, i) => { const g = qv(i); k.who.x = g.x; k.who.z = g.z; k.who.yaw = 0; k.who.v = 0; k.fix = null; }); C.pal.spot = { x: C.pal.x, z: C.pal.z };
      Object.assign(cam, { x: X + D * 4, y: 3, dist: 17 }); await S.flow(1300); let ls = -1;
      await S.flow(1100, u => { const x = mix(-R, R, ease(u)); show(x, R); const n = Math.floor(u * 9); if (n !== ls) { ls = n; S.spray(wx(x), high(x) + .3, CZ, 8, RB7, { wide: 2.6, high: 5 }); note(PENTA[n % 8], .2, 'triangle', .12); } }); show(R, R); await S.flow(500); S.anim();
    },
  });
})();


// Trò trong phố, khu Tiệm Bánh: (1) bay bánh quy lên nóc thổi nến bánh kem khổng lồ, kẹo rơi đầy sân; (2) nhún bánh flan qua các vòng bánh
(function () {
  const G = window.G, C = G.CITY, W = C.W, PI = Math.PI, EN = C.EN, hyp = Math.hypot, sin = Math.sin, cos = Math.cos, bean = () => G.KID === 'bean';
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), ss = v => { v = cl(v); return v * v * (3 - 2 * v); }, mix = (a, b, u) => a + (b - a) * u, rnd = (a, b) => a + Math.random() * (b - a);
  const SCALE = [523, 587, 659, 784, 880, 1047, 1175, 1319, 1568, 1760], note = (...a) => { if (G.BK && G.BK.note) G.BK.note(...a); }, noise = (...a) => { if (G.BK && G.BK.noise) G.BK.noise(...a); };
  const COL = ['#ff5f8f', '#ffd23f', '#58c7f3', '#7ed957', '#b48cff', '#ff9f43'], CRUST = '#e2a457', PINK = '#ff8fb0', CHOCO = '#7d4a2f';

  // dùng chung cho cả hai trò: đợi theo giờ của cảnh, nói không chặn, gắn tick, nút lớn để bé bấm, trả hai bé về như cũ
  const kit = m => {
    const wait = ms => m.tween(ms, () => { }), say = t => { m.say(t).catch(() => { }); }, tick = f => { W.ticks.add(f); m.clean(() => W.ticks.delete(f)); return () => W.ticks.delete(f); };
    m.clean(() => { C.player.anim = 'idle'; C.pal.anim = null; for (const a of [C.hero.a, C.pal.a]) if (a) { const r = a.root.rotation; r.order = 'XYZ'; r.x = r.z = 0; a.root.scale.setScalar(1); } });
    // hai bé đi vào chỗ: bé chính ở (x1, z1), bé kia ở (x2, z2)
    const stand = async (x1, z1, x2, z2) => { C.pal.spot = { x: x2, z: z2 }; await m.walk(x1, z1); for (let i = 0; i < 24 && hyp(C.pal.x - x2, C.pal.z - z2) > 1.45; i++) await wait(100); };
    const button = icon => {
      const b = G.el('button', 'CT-b CT-act', icon); b.setAttribute('aria-label', icon); b.style.zIndex = 46; C.el.appendChild(b); let hit = 0, seen = 0;
      const f = e => { if (e.target.closest && e.target.closest('.CT-home')) return; hit++; seen = 1; }; C.el.addEventListener('pointerdown', f);
      const off = () => { b.remove(); C.el.removeEventListener('pointerdown', f); }; m.clean(off);
      // đợi bé bấm; lâu quá thì tự làm tiếp để không ai bị kẹt
      return { off, take: () => { const h = hit; hit = 0; return h; }, press: async () => { hit = 0; for (let t = 0, n = seen ? 42 : 26; t < n && !hit; t++) await wait(100); hit = 0; } };
    };
    return { wait, say, tick, stand, button };
  };

  // ==================== 1. Thổi nến bánh kem khổng lồ ====================
  const V1 = ['Bay lên thổi nến nào!', 'Ơ, nến thần cháy lại kìa!', 'Mưa kẹo! Mình nhặt thôi!'], E1 = [EN('Let\'s blow the candles!'), EN('Oh! It is back!'), EN('Candy rain! Catch it!')];
  const cookie = p => { p.cyl(0, 0, 0, 1.3, .3, '#d79a55', { r2: 1.22, seg: 22 }); p.cyl(0, .3, 0, 1.2, .05, '#f0c184', { r2: 1.12, seg: 22, flat: 1 }); for (let i = 0; i < 8; i++) p.ball(cos(i * .785) * (i % 2 ? 1 : .8), .35, sin(i * .785) * (i % 2 ? 1 : .8), .13, i % 2 ? CHOCO : COL[i % 6], { seg: 6, sy: .5 }); };
  const flame = p => { p.ball(0, .3, 0, .3, '#ff9f43', { seg: 9, sy: 1.6, flat: 1 }); p.cone(0, .5, 0, .24, .6, '#ff9f43', { seg: 9, flat: 1 }); p.ball(0, .22, .07, .19, '#fff3a0', { seg: 8, sy: 1.5, sz: 1.35, flat: 1 }); };
  const CANDY = [p => { p.ball(0, 0, 0, .34, '#ffffff', { seg: 9 }); p.ring(0, 0, 0, .345, .05, '#ffe9a8', { seg: 12, ry: PI / 2 }); for (const s of [-1, 1]) p.cone(s * .66, 0, 0, .27, .4, '#fff0c0', { seg: 7, rz: s * PI / 2 }); },
    p => { p.cyl(0, .1, -.08, .4, .16, '#ffffff', { seg: 14, rx: PI / 2 }); p.ring(0, .1, .09, .22, .05, '#fff3c4', { seg: 12 }); p.cyl(0, -.75, 0, .055, .6, '#fff6e6', { seg: 6 }); },
    p => { p.ring(0, 0, 0, .3, .17, '#ffffff', { seg: 12 }); for (let i = 0; i < 6; i++) p.ball(cos(i * 1.05) * .3, sin(i * 1.05) * .3, .16, .05, '#fff3a0', { seg: 5 }); }];

  C.toy({
    id: 'bakery1', block: 'bakery', at: [0, -2.4], icon: '🎂', name: 'Thổi nến bánh khổng lồ', r: 3.4, lines: () => [...V1, ...E1],
    async run(m) {
      const B = C.blocks.bakery, T = window.THREE, P = C.player, L = bean() ? E1 : V1, { wait, say, tick, stand, button } = kit(m), TOP = 5.4 + .13;
      m.freeze(true); C.noCar = true; m.shot({ x: B.x, z: B.z - 2, y: 3.4, yaw: 0, dist: 15, pitch: .26 });
      // nến thật của khu: giấu lửa cũ, thay ba ngọn lửa thổi tắt được
      const old = B.parts.reduce((a, b) => (b.y > a.y ? b : a)); old.g.visible = false; m.clean(() => { old.g.visible = true; });
      const fl = [0, 1, 2].map(i => { const a = PI / 2 + i * 2 * PI / 3 + .5, x = B.x + cos(a) * 1.3, z = B.z - 10 + sin(a) * 1.3; return { x, z, y: TOP + 7.95, on: 1, lean: 0, p: m.prop(flame, x, TOP + 7.81, z, { shadow: false }) }; });
      const pos = (s, u) => [B.x + s * mix(2.1, 3.75, ss((u - .3) / .7)), mix(.14, TOP + 5.1, ss(u / .72)), B.z + mix(-1.1, -9.1, ss((u - .34) / .66))];
      const st = { u: 0, hop: 0, size: .001, away: 1 }, cook = [-1, 1].map(s => m.prop(cookie, B.x + s * 2.1, 0, B.z - 1.1, { sr: 1.3 }));
      tick(t => {
        fl.forEach((f, i) => { const k = Math.max(.001, f.on * (1 + sin(t * 11 + i * 2) * .09)); f.p.g.scale.set(k, k * (1 + sin(t * 17 + i) * .1), k); f.p.g.rotation.z = f.lean * (.5 + sin(t * 30) * .12); });
        [[C.hero.a, P, -1], [C.pal.a, C.pal, 1]].forEach(([a, o, s], i) => {
          const [x, y0, z] = pos(s, st.u), y = y0 + (st.u > .02 ? sin(t * 2.1 + i * 1.7) * .1 * ss(st.u * 6) : 0), g = cook[i].g, r = a.root; g.position.set(x, y, z); g.scale.setScalar(st.size); g.rotation.y = t * .25 * (st.hop ? 0 : 1); if (!st.hop) return;
          const h = st.hop, arc = sin(h * PI) * .9; r.position.set(mix(o.x, x, h), mix(.14, y + .35, h) + arc, mix(o.z, z, h)); const face = -s * mix(.35, s < 0 ? .75 : 1.15, ss((st.u - .5) * 2)); r.rotation.y = mix(o === P ? P.yaw : o.yaw, face, h);
        });
      });
      await m.tween(260, () => { }); G.sfx('star'); m.tween(450, u => { st.size = Math.max(.001, u * (1 + sin(u * PI) * .25)); }).catch(() => { });
      await stand(B.x - 2.1, B.z - 1.1, B.x + 2.1, B.z - 1.1); P.yaw = C.pal.yaw = 0; G.sfx('pop'); await m.tween(420, u => { st.hop = Math.max(.001, u); }); say(L[0]);
      note(300, 1.6, 'sine', .12, 900); m.shot({ x: B.x, z: B.z - 9.6, y: 11.7, yaw: -.5, dist: 12.6, pitch: .2 }); await m.tween(3000, u => { st.u = u; });
      // thổi: mỗi lần bấm tắt một ngọn
      const btn = button('🌬️'), puffs = Array.from({ length: 10 }, () => { const p = m.prop(q => { q.ball(0, 0, 0, .3, '#ffffff', { seg: 7, flat: 1 }); q.ball(.22, .1, 0, .2, '#eaf8ff', { seg: 6, flat: 1 }); }, B.x, 0, B.z, { shadow: false }); p.g.visible = false; return p; });
      const smoke = m.prop(q => { for (let i = 0; i < 3; i++) q.ball(sin(i * 2) * .18, i * .42, 0, .22 - i * .03, '#f3eef8', { seg: 7, flat: 1 }); }, B.x, 0, B.z, { shadow: false }); smoke.g.visible = false; let blows = 0;
      const blow = async f => {
        await btn.press(); noise(.55, 850, .5); const from = [C.hero.a, C.pal.a].map(a => a.root.position.clone()); f.lean = 1;
        await m.tween(720, u => { puffs.forEach((p, i) => { const s = i % 2, v = cl(u * 1.75 - (i >> 1) * .16), g = p.g, a = from[s]; g.visible = v > 0 && v < 1; const dx = s ? -.55 : .55; g.position.set(mix(a.x + dx, f.x, v), mix(a.y + 1.35, f.y + .3, v) + sin(v * PI) * .25, mix(a.z + .3, f.z + .25, v)); g.scale.setScalar(.4 + v * .85); }); f.on = 1 - ss((u - .45) / .4); });
        puffs.forEach(p => { p.g.visible = false; }); f.on = 0; f.lean = 0; note(SCALE[2 + blows++ % 7], .3, 'triangle', .2); smoke.g.visible = true;
        m.tween(800, u => { smoke.g.position.set(f.x + sin(u * 6) * .12, f.y + u * 1.5, f.z); smoke.g.scale.setScalar(Math.max(.001, sin(u * PI) * 1.1)); }).then(() => { smoke.g.visible = false; }).catch(() => { });
      };
      for (const f of G.shuffle(fl)) await blow(f);
      // nến thần: một hoặc hai ngọn tự cháy lại
      const again = G.shuffle(fl).slice(0, Math.random() < .3 ? 2 : 1); await wait(650); G.sfx('star'); say(L[1]); await m.tween(420, u => { again.forEach(f => { f.on = u * (1 + sin(u * PI) * .8); }); }); for (const f of again) await blow(f);
      btn.off(); await wait(250);

      // kẹo phun ra từ đỉnh bánh rồi rơi xuống sân
      const N = 45, per = N / 3, sets = CANDY.map(d => { const q = new C.Paint(); d(q); const g = q.mesh().children[0].geometry, im = new T.InstancedMesh(g, C.mat(), per); im.frustumCulled = false; C.scene.add(im); m.clean(() => { C.scene.remove(im); g.dispose(); im.dispose(); }); return im; });
      const c0 = new T.Color(), list = []; const mt = new T.Matrix4(), qt = new T.Quaternion(), eu = new T.Euler(), pv = new T.Vector3(), sv = new T.Vector3(), t0 = C.now;
      for (let i = 0; i < N; i++) { let x = 0, z = 0; for (let k = 0; k < 60; k++) { x = rnd(-9.5, 9.5); z = rnd(-1, 11.5); if (C.free(B.x + x, B.z + z, .9) && list.every(o => hyp(o.x - B.x - x, o.z - B.z - z) > 1.25 - k * .012)) break; } const d = .1 + i * .075, fly = rnd(1.75, 2.3); list.push({ i, x: B.x + x, z: B.z + z, d, fly, v: (.5 * 15 * fly * fly - TOP - 7.2) / fly, sp: rnd(3, 8), r: rnd(0, 6), got: 0, by: null, down: false }); sets[i % 3].setColorAt((i / 3) | 0, c0.set(COL[(((i / 3) | 0) + i * 2) % 6])); }
      sets.forEach(s => { s.instanceColor.needsUpdate = true; }); let got = 0;
      const take = (o, by) => { o.got = C.now; o.by = by; note(SCALE[got++ % 10], .22, 'triangle', .2); };
      tick(t => {
        list.forEach(o => {
          const e = t - t0 - o.d; let x = o.x, y = .52, z = o.z, s = 1, rx = 0, ry = o.r + t * .8;
          if (e < 0) s = 0; else if (e < o.fly) { const u = e / o.fly; x = mix(B.x, o.x, u); z = mix(B.z - 10, o.z, u); y = TOP + 7.7 + o.v * e - 7.5 * e * e; s = cl(e * 4, .2); rx = e * o.sp; }
          else { const h = e - o.fly; o.down = h > .1; y += h < .55 ? sin(h / .55 * PI) * 1.1 : h < .9 ? sin((h - .55) / .35 * PI) * .4 : sin(t * 3 + o.i) * .05; rx = h < .55 ? (1 - h / .55) * 6 : 0; }
          if (o.got) { const u = cl((t - o.got) / .34), a = o.by.root.position; x = mix(x, a.x, u); z = mix(z, a.z, u); y = mix(y, a.y + 1.5, u) + sin(u * PI) * 1.2; s = 1 - u * u; ry += u * 8; }
          mt.compose(pv.set(x, y, z), qt.setFromEuler(eu.set(rx, ry, 0)), sv.setScalar(Math.max(.0001, s * 1.12))); sets[o.i % 3].setMatrixAt((o.i / 3) | 0, mt);
        }); sets.forEach(s => { s.instanceMatrix.needsUpdate = true; });
      });
      G.sfx('win'); noise(.4, 500, .4); P.anim = C.pal.anim = 'cheer'; m.shot({ x: B.x, z: B.z - 1, y: 6.6, yaw: 0, dist: 25, pitch: .3 }); await wait(1100); say(L[2]); note(900, 1.8, 'sine', .1, 320); P.anim = 'idle'; C.pal.anim = null;
      await m.tween(2500, u => { st.u = 1 - u; }); P.yaw = C.pal.yaw = 0; await m.tween(380, u => { st.hop = Math.max(0, 1 - u); }); st.hop = 0; m.tween(300, u => { st.size = Math.max(.001, 1 - u); }).then(() => cook.forEach(c => { c.g.visible = false; })).catch(() => { });

      // chạy nhặt tự do: bé tự đi, bạn kia cũng chạy nhặt
      m.shot({ y: 1.8, yaw: 0, dist: 19, pitch: .6 }); m.freeze(false); const f0 = C.now; let aim = null, rest = 0;
      const stop = tick(t => {
        const live = list.filter(o => o.down && !o.got); for (const o of live) { if (hyp(P.x - o.x, P.z - o.z) < 1.35) take(o, C.hero.a); else if (hyp(C.pal.x - o.x, C.pal.z - o.z) < 1.35) { take(o, C.pal.a); if (o === aim) { aim = null; rest = t + .35; } } }
        if (aim && aim.got) aim = null; if (!aim && t > rest) aim = live.filter(o => !o.got && hyp(P.x - o.x, P.z - o.z) > 2.6).sort((a, b) => hyp(a.x - C.pal.x, a.z - C.pal.z) - hyp(b.x - C.pal.x, b.z - C.pal.z))[0] || null; if (aim) C.pal.spot = { x: aim.x, z: aim.z };
      });
      while (C.now - f0 < (C.auto ? .1 : 9) && list.some(o => !o.got)) await wait(150);
      stop(); m.freeze(true); const yaw = C.openYaw(P.x, P.z, 14, 0, .42), side = { x: P.x + cos(yaw) * 2.2, z: P.z - sin(yaw) * 2.2 }; C.pal.spot = C.free(side.x, side.z, .6) ? side : { x: P.x - cos(yaw) * 2.2, z: P.z + sin(yaw) * 2.2 }; const left = G.shuffle(list.filter(o => !o.got)); m.shot({ x: (P.x + C.pal.spot.x) / 2, z: (P.z + C.pal.spot.z) / 2, y: 1.8, yaw, dist: 12, pitch: .42 });
      for (let i = 0; i < left.length; i++) { take(left[i], i % 2 ? C.pal.a : C.hero.a); if (i % 3 === 2) await wait(70); }
      for (let i = 0; i < 25 && hyp(C.pal.x - C.pal.spot.x, C.pal.z - C.pal.spot.z) > 1.4; i++) await wait(100); P.yaw = C.pal.yaw = yaw; G.sfx('win'); P.anim = C.pal.anim = 'cheer'; await wait(1700); P.anim = 'idle';
    },
  });

  // ==================== 2. Nhún bánh flan ====================
  const V2 = ['Nhún nhún, cao nữa nào!', 'Bay qua vòng bánh rồi!', 'Ồ, tháp bánh vòng!'], E2 = [EN('Bounce, bounce, bounce!'), EN('Up through the donuts!'), EN('Wow! A donut tower!')];
  const FX = -14.2, FZ = [7.3, 10.4], MID = 8.85, H = 1.15, flan = [{ s: 0 }, { s: 0 }];
  const donut = c => p => { p.ring(0, 0, 0, 1.24, .22, CRUST, { rx: PI / 2, seg: 20 }); p.ring(0, .07, 0, 1.24, .2, c, { rx: PI / 2, seg: 20 }); for (let i = 0; i < 12; i++) p.box(cos(i * .524) * (1.24 + (i % 2 ? .08 : -.08)), .25, sin(i * .524) * (1.24 + (i % 2 ? .08 : -.08)), .2, .07, .08, ['#ffffff', '#ffd23f', '#58c7f3'][i % 3], { ry: i * 1.9 }); };

  C.toy({
    id: 'bakery2', block: 'bakery', at: [FX + 1, MID], icon: '🍮', name: 'Nhún bánh flan', r: 3.4, lines: () => [...V2, ...E2],
    build(p) {
      FZ.forEach((z, i) => {
        const x = -1, dz = z - MID; p.cyl(x, 0, dz, 1.5, .12, '#ffffff', { r2: 1.58, seg: 16 }); p.post(x, dz, 1.35); for (let k = 0; k < 4; k++) p.ball(x + cos(k * 1.571 + i) * 1.42, .22, dz + sin(k * 1.571 + i) * 1.42, .15, k % 2 ? '#f2384f' : '#ffffff', { seg: 6 });
        p.part(x, .12, dz, q => { q.cyl(0, 0, 0, 1.32, .92, '#ffd76a', { r2: 1.1, seg: 16, open: 1, top: '#ffe08a' }); q.cyl(0, .86, 0, 1.14, .29, '#a4561f', { r2: 1.02, seg: 16, flat: 1, top: '#b9662a' }); for (let k = 0; k < 6; k++) q.ball(cos(k * 1.047) * 1.1, .8 - (k % 3) * .08, sin(k * 1.047) * 1.1, .2, '#a4561f', { seg: 6, sy: 1.5, sz: 1 }); },
          (g, t) => { const s = flan[i].s + sin(t * 3 + i * 1.4) * .018; g.scale.set(1 + s * .45, 1 - s, 1 + s * .45); });
      });
    },
    async run(m) {
      const B = C.blocks.bakery, P = C.player, L = bean() ? E2 : V2, { wait, say, tick, stand, button } = kit(m), X = B.x + FX, GX = B.x - 11.3, Z = FZ.map(z => B.z + z), TOP = .14 + .12 + H, GV = 15;
      m.freeze(true); C.noCar = true; m.clean(() => flan.forEach(f => { f.s = 0; })); m.shot({ x: X + .8, z: B.z + MID, y: 2.6, yaw: 1.2, dist: 13, pitch: .2 });
      await stand(GX, Z[0], GX, Z[1]); G.sfx('pop');
      // ba vòng bánh treo trên mỗi bánh flan
      const RY = [1.8, 3.4, 5], hue = G.shuffle([PINK, CHOCO, '#8fdcc4', '#ffd23f', '#b48cff']), rings = Z.map(z => RY.map((y, k) => ({ y: TOP + y, k, z, hit: 0, size: .001, p: m.prop(donut(hue[k]), X, 0, z, { shadow: false }) }))), all = rings.flat();
      const S = [C.hero.a, C.pal.a].map((a, i) => ({ a, i, z: Z[i], mode: 'ground', t0: 0, h: 0, lv: 0, n: 0, done: false })), HT = [.9, 2.6, 4.2, 5.8], dur = h => 2 * Math.sqrt(2 * h / GV); let push = 0, idle = 0, lead = 0, wob = [-9, -9], over = false; const btn = button('⬆️');
      const face = i => PI / 2 + (i ? .28 : -.28) - .1, go = (s, mode, t) => { s.mode = mode; s.t0 = t; };
      const spin = (r, yaw, th) => { r.rotation.order = 'YXZ'; r.rotation.set(th, yaw, 0); r.position.x -= 1.15 * sin(th) * sin(yaw); r.position.z -= 1.15 * sin(th) * cos(yaw); r.position.y += 1.15 * (1 - cos(th)); };
      tick(t => {
        all.forEach(o => { const e = o.hit ? t - o.hit : 9, g = o.p.g; if (!o.fall) g.position.set(X, o.y + sin(t * 2 + o.k) * .06 + (o.up ? 6.5 * ss((t - o.up) / .4) : 0), o.z); g.rotation.y = t * .7 + (o.hit ? 7 * (1 - Math.exp(-e * 1.6)) : 0); g.scale.setScalar(Math.max(.001, o.size * (1 + (e < .5 ? sin(e / .5 * PI) * .28 : 0)))); });
        S.forEach(s => {
          const r = s.a.root, i = s.i, base = i ? C.pal : P; let e = t - s.t0; flan[i].s = 0;
          if (s.mode === 'ground') { r.rotation.y = face(i); return; }
          if (s.mode === 'on') { const u = cl(e / .62); r.position.set(mix(base.x, X, u), mix(.14, TOP, u) + sin(u * PI) * 1.3, mix(base.z, s.z, u)); r.rotation.y = face(i); if (u >= 1) { go(s, 'dip', t); e = 0; } else return; }
          if (s.mode === 'air') {
            const T = dur(s.h), u = cl(e / T), y = s.h * 4 * u * (1 - u); r.position.set(X, TOP + y, s.z); r.rotation.y = face(i); const w = t - wob[i]; flan[i].s = -.26 * Math.exp(-w * 4.5) * sin(w * 19);
            for (const o of rings[i]) if (!o.hit && TOP + y > o.y - .2 && u < .55) { o.hit = t; note(SCALE[o.k * 2 + i + 2], .35, 'triangle', .22); }
            if (u >= 1) { go(s, 'dip', t - (e - T)); e -= T; note(150, .22, 'sine', .25, 330); }
          }
          if (s.mode === 'dip') {
            const u = cl(e / .24), d = sin(u * PI) * (.3 + s.h * .05); flan[i].s = d; r.position.set(X, .14 + .12 + H * (1 - d), s.z); r.rotation.y = face(i);
            if (u >= 1) {
              wob[i] = t; if (over && s.lv === 3 && s.n) { go(s, 'off', t); rings[i].forEach(o => { o.up = t; }); G.sfx('pop'); return; }
              if (!i) { if (push || ++idle > 1) { lead = Math.min(3, lead + 1); push = 0; idle = 0; } s.lv = lead; } else s.lv = Math.min(lead, s.lv + 1); s.n = s.lv === 3 ? s.n + 1 : 0; s.h = HT[s.lv]; if (S.every(q => q.lv === 3 && q.n)) over = true; go(s, 'air', t);
            }
          }
          if (s.mode === 'off') { const u = cl(e / 1.05); r.position.set(mix(X, base.x, u), mix(TOP, .14, u) + sin(u * PI) * 2.4, mix(s.z, base.z, u)); spin(r, face(i), u < .12 ? 0 : 2 * PI * ss((u - .12) / .76)); const w = t - wob[i]; flan[i].s = -.26 * Math.exp(-w * 4.5) * sin(w * 19); if (u >= 1) { go(s, 'ground', t); r.rotation.x = 0; r.position.set(base.x, .14, base.z); s.done = true; G.sfx('pop'); } }
        });
      });
      P.yaw = C.pal.yaw = PI / 2; m.tween(700, u => { all.forEach(o => { o.size = cl(u * 2 - o.k * .4) * (1 + sin(cl(u * 2 - o.k * .4) * PI) * .2); }); }).catch(() => { }); await wait(300);
      P.anim = C.pal.anim = 'hold'; go(S[0], 'on', C.now); say(L[0]); await wait(480); go(S[1], 'on', C.now); m.shot({ x: X + .4, z: B.z + MID, y: 5.1, yaw: 1.2, dist: 16.5, pitch: .1 }); btn.take();
      let told = false; while (!S.every(s => s.done)) { if (btn.take()) push = 1; if (!told && all.filter(o => o.hit).length >= 3) { told = true; say(L[1]); } await wait(60); }
      btn.off(); P.anim = 'idle'; C.pal.anim = null; m.shot({ x: X + 1.2, z: B.z + MID, y: 2.7, yaw: 1.2, dist: 13, pitch: .2 });
      // vòng bánh rơi xuống xếp thành tháp trên bánh flan
      all.forEach(o => { o.fall = true; o.y0 = o.p.g.position.y; }); let done = 0;
      await m.tween(1500, u => { all.forEach(o => { const v = cl(u * 1.9 - o.k * .42), to = TOP + .22 + o.k * .42, k = v * v; o.p.g.position.y = v < 1 ? mix(o.y0, to, k) : to; if (v >= 1 && !o.land) { o.land = true; if (done++ % 2 === 0) note([392, 523, 659][o.k], .3, 'triangle', .22); } }); });
      G.sfx('win'); say(L[2]); P.anim = C.pal.anim = 'cheer'; await wait(1900); P.anim = 'idle'; C.pal.anim = null; G.sfx('pop'); await m.tween(420, u => { all.forEach(o => { o.size = Math.max(.001, 1 - u); }); });
    },
  });
})();


// ===== Trò trong phố: bãi biển. beach1: xây lâu đài cát, hoá ra là nhà của bạn cua, cua cõng hai bé đi dạo. beach2: nhảy sóng =====
// Chạm màn hình lúc nào cũng được đáp lại (xây nhanh hơn, cua nhún, nhảy cao hơn); không chạm thì trò tự chạy tới hết.
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, EN = C.EN, SAND = '#f0c47a', SAND2 = '#dea257', TOP = '#f9d99b', WHITE = '#fffaf0', CRAB = '#ff7046', CRAB2 = '#ff8a5c', INK = '#2b2140';
  const rnd = (a, b) => a + Math.random() * (b - a), pick = l => l[Math.floor(Math.random() * l.length)], lerp = (a, b, u) => a + (b - a) * u, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), smooth = u => u * u * (3 - 2 * u);
  const turn = (a, b, u) => { let d = (b - a) % (2 * PI); if (d > PI) d -= 2 * PI; if (d < -PI) d += 2 * PI; return a + d * u; };
  const note = (...a) => { if (G.BK && G.BK.note) G.BK.note(...a); }, noise = (...a) => { if (G.BK && G.BK.noise) G.BK.noise(...a); };

  // ---------- đồ nghề chung: điều khiển hai bé, đợi (có thể chạm để đi tiếp), hạt cát / giọt nước
  function kit(m) {
    const P = C.player, pal = C.pal, S = { tap: 0, onTap: null, act: null, kids: null }, hush = p => { p.catch(() => {}); return p; }, wait = new Set(), bits = [], loose = [];
    const k = (h, i) => ({ h, i, on: false, x: 0, y: 0, z: 0, yaw: 0, anim: null, dig: 0, air: 0, go: null });
    S.kids = [k(C.hero, 0), k(pal, 1)];
    const tick = (t, dt) => {
      if (S.act) S.act(t, dt);
      for (const o of S.kids) {
        if (!o.on) continue; const a = o.h.a, r = a.rig;
        if (o.go) { const u = Math.min(1, (t - o.go.t0) / o.go.d), g = o.go, q = g.to(); o.x = lerp(g.x, q.x, u); o.z = lerp(g.z, q.z, u); o.y = lerp(g.y, q.y, u) + Math.sin(u * PI) * g.arc; o.yaw = turn(g.yaw, q.yaw, u); o.air = Math.sin(u * PI) * (g.arc ? 1 : 0); if (u >= 1) { o.go = null; o.air = 0; g.res(); } }
        a.root.position.set(o.x, .14 + o.y, o.z); a.root.rotation.y = o.yaw; a.pose(o.anim || 'idle', t + o.i * .4);
        if (o.dig) { const s = Math.sin(t * 9 + o.i * 2); r.armL.rotation.set(-1.1 + s * .55, 0, .1); r.armR.rotation.set(-1.1 + s * .55, 0, -.1); a.root.rotation.z = 0; r.root.position.y = Math.max(0, -s) * .1; }
        if (o.air > .02) { const s = Math.min(1, o.air * 1.6); r.armL.rotation.z = lerp(r.armL.rotation.z, 2.5, s); r.armR.rotation.z = lerp(r.armR.rotation.z, -2.5, s); r.legL.rotation.x = -.7 * s; r.legR.rotation.x = .5 * s; }
      }
      for (const b of bits) { if (!b.on) continue; b.vy -= 17 * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.z += b.vz * dt; if (b.y < .05 && b.vy < 0) { b.on = false; b.g.visible = false; continue; } b.g.position.set(b.x, .14 + b.y, b.z); }
      for (const w of [...wait]) if (t >= w.t1 || (w.tap && S.tap > w.n && t >= w.t0 + w.min)) { wait.delete(w); w.res(); }
    };
    C.W.ticks.add(tick);
    const down = e => { if (e.target.closest && e.target.closest('button')) return; S.tap++; if (S.hand) { S.hand.remove(); S.hand = null; } if (S.onTap) S.onTap(); };
    C.el.addEventListener('pointerdown', down);
    m.clean(() => { C.W.ticks.delete(tick); C.el.removeEventListener('pointerdown', down); wait.forEach(w => w.res()); wait.clear(); for (const o of S.kids) { if (o.go) { o.go.res(); o.go = null; } o.on = false; } pal.anim = null; P.anim = 'idle'; C.halt(); });
    // đợi theo đồng hồ của phố. tap: chạm là đi tiếp ngay (ít nhất min giây)
    S.wait = (sec, tap, min = .35) => hush(m.guard(new Promise(res => wait.add({ t0: C.now, t1: C.now + sec, tap, min, n: S.tap, res }))));
    S.anim = (sec, f) => { const t0 = C.now, g = t => { const u = Math.min(1, (t - t0) / sec); f(u); if (u >= 1) C.W.ticks.delete(g); }; C.W.ticks.add(g); loose.push(g); return S.wait(sec); }; m.clean(() => loose.forEach(g => C.W.ticks.delete(g)));
    // nắm hai bé từ đúng chỗ đang đứng; đứng yên một chỗ hoặc bay vòng cung tới chỗ mới
    S.take = () => S.kids.forEach(o => { const r = o.h.a.root; o.x = r.position.x; o.y = r.position.y - .14; o.z = r.position.z; o.yaw = r.rotation.y; o.on = true; });
    S.fly = (o, to, sec, arc = 0) => hush(m.guard(new Promise(res => { o.go = { x: o.x, y: o.y, z: o.z, yaw: o.yaw, t0: C.now, d: sec, arc, res, to: typeof to === 'function' ? to : () => to }; })));
    // trả hai bé về mặt đất cho khung điều khiển tiếp
    S.give = () => { const [a, b] = S.kids; P.x = a.x; P.z = a.z; P.yaw = a.yaw; pal.x = b.x; pal.z = b.z; pal.yaw = b.yaw; pal.v = 0; pal.spot = { x: b.x, z: b.z }; a.on = b.on = false; };
    S.bits = (n, cols, r) => { for (let i = 0; i < n; i++) { const p = m.prop(q => q.ball(0, 0, 0, r * (.7 + (i % 3) * .25), cols[i % cols.length], { seg: 6, flat: 1 }), 0, -5, 0, { shadow: false }); p.g.visible = false; bits.push({ g: p.g, on: false }); } };
    S.toss = (x, y, z, vx, vy, vz) => { const b = bits.find(b => !b.on); if (!b) return; Object.assign(b, { x, y, z, vx, vy, vz, on: true }); b.g.visible = true; b.g.position.set(x, .14 + y, z); };
    S.puff = (x, y, z, n, r = 1, v = 4) => { for (let i = 0; i < n; i++) { const a = rnd(0, 2 * PI); S.toss(x + Math.cos(a) * r, y, z + Math.sin(a) * r, Math.cos(a) * v * rnd(.4, 1), rnd(3, 6.5), Math.sin(a) * v * rnd(.4, 1)); } };
    S.point = at => { S.hand = m.label('<div style="font-size:76px;animation:CT-j .5s ease-in-out infinite alternate;filter:drop-shadow(0 4px 0 rgba(43,33,64,.35))">👆</div>', at, { far: 200, ref: 18 }); };
    S.talk = s => m.say(s).catch(() => {});
    // cắt cảnh: đặt máy quay thẳng tới góc mới, không quét qua nhà
    S.cut = s => { if (!S.turned) { S.turned = 1; m.clean(() => { C.view.yaw = 0; }); } C.shot(s); Object.assign(C.view, { x: s.x, y: s.y, z: s.z, yaw: s.yaw, dist: s.dist, pitch: s.pitch }); };
    return S;
  }
  const back = u => 1 + 2.7 * (u - 1) ** 3 + 1.7 * (u - 1) ** 2;                     // phồng quá một chút rồi về đúng cỡ
  const pop = (S, g, sec = .5) => { g.visible = true; return S.anim(sec, u => { const b = Math.max(.02, back(u)), w = 1 + Math.sin(u * PI) * .14; g.scale.set(w, b, w); }); };

  // ---------- beach1
  const V1 = ['Mình xây lâu đài cát nào!', 'Ô, nhà của bạn cua! Bạn cõng mình đi chơi!', 'Tạm biệt bạn cua nhé!'], E1 = [EN("Let's build a sandcastle!"), EN('Wow! A crab! Ride with me!'), EN('Bye-bye, crab!')];
  const spade = (p, c) => { p.cyl(0, .5, 0, .06, 1, '#c98a4b', { seg: 6 }); p.box(0, 1.46, 0, .36, .1, .1, c); p.ball(0, .32, 0, .28, c, { seg: 8, sz: .28, sy: 1.25 }); };
  const bucket = (p, c) => { p.cyl(0, 0, 0, .34, .66, c, { r2: .46, seg: 12 }); p.cyl(0, .62, 0, .5, .09, WHITE, { seg: 12 }); p.ball(0, .68, 0, .42, SAND, { seg: 8, sy: .55 }); };
  const flag = (p, y, c) => { p.cyl(0, y, 0, .05, .95, WHITE, { seg: 5 }); p.roof(.36, y + .68, 0, .46, .66, .06, c, { rz: -PI / 2 }); };
  const scallop = (p, x, y, z, c, s = 1) => { for (let i = -2; i <= 2; i++) p.ball(x + i * .085 * s, y + (.12 - Math.abs(i) * .03) * s, z, .09 * s, c, { seg: 6, sy: 1.7, sz: .5, rz: -i * .35 }); };
  const base = th => p => {
    p.cyl(0, 0, 0, 2.4, 1.4, SAND, { r2: 2.2, seg: 24, top: TOP }); p.cyl(0, 0, 0, 2.52, .3, SAND2, { r2: 2.44, seg: 24 }); p.cyl(0, 1.34, 0, 2.3, .14, SAND2, { seg: 24 }); p.cyl(0, 1.44, 0, 2.12, .05, TOP, { seg: 24, flat: 1 });
    for (let i = 0; i < 9; i++) { const a = PI * (.06 + .11 * i); p.box(Math.cos(a) * 2.12, 1.46, Math.sin(a) * 2.12, .3, .3, .42, SAND, { ry: -a + PI / 2 }); }
    p.box(0, .02, 2.22, 1.1, .62, .2, '#9a5c2c', { flat: 1 }); p.cyl(0, .64, 2.12, .55, .2, '#9a5c2c', { rx: PI / 2, seg: 16, flat: 1 });
    for (const s of [-1, 1]) { scallop(p, s * 1.12, .66, 2.02, th.a, 1.5); scallop(p, s * 1.75, .8, 1.5, th.b, 1.2); }
  };
  const tower = c => p => { p.cyl(0, 0, 0, .64, 1.35, SAND, { r2: .56, seg: 14, top: TOP }); p.cyl(0, 1.32, 0, .72, .16, SAND2, { seg: 14 }); p.cone(0, 1.48, 0, .72, 1.05, c, { seg: 14 }); flag(p, 2.42, WHITE); p.box(0, .5, .55, .22, .4, .1, '#9a5c2c', { flat: 1 }); };
  const keep = th => p => {
    p.cyl(0, 0, 0, .98, 2.15, SAND, { r2: .86, seg: 16, top: TOP }); p.cyl(0, 2.1, 0, 1.05, .18, SAND2, { seg: 16 }); for (let i = 0; i < 8; i++) { const a = i * PI / 4; p.box(Math.cos(a) * .9, 2.26, Math.sin(a) * .9, .24, .26, .24, SAND, { ry: -a }); }
    p.cone(0, 2.26, 0, .74, 1.25, th.a, { seg: 16 }); flag(p, 3.42, th.b); p.box(0, .95, .85, .34, .42, .12, '#9a5c2c', { flat: 1 }); p.cyl(0, 1.37, .81, .17, .12, '#9a5c2c', { rx: PI / 2, seg: 10, flat: 1 });
  };
  // mặt cua ở dưới cổng thành: mắt to, má hồng, miệng cười
  const face = p => {
    p.ball(0, .62, 0, .86, CRAB, { seg: 16, sy: .7, sz: .72, top: CRAB2 });
    for (const s of [-1, 1]) { p.cyl(s * .34, .95, .12, .09, .6, CRAB, { seg: 7 }); p.ball(s * .34, 1.68, .16, .31, '#ffffff', { seg: 12, flat: 1 }); p.ball(s * .31, 1.7, .4, .15, INK, { seg: 9 }); p.ball(s * .31 + .05, 1.77, .53, .05, '#ffffff', { seg: 6, flat: 1 }); p.ball(s * .55, .56, .47, .13, '#ffb3a0', { seg: 7, sz: .5, flat: 1 }); }
    for (let i = -4; i <= 4; i++) p.ball(i * .08, .4 + i * i * .014, .615 - i * i * .007, .06, '#8f2f2a', { seg: 5, flat: 1 });
  };
  const claw = s => p => {
    p.cyl(0, 0, 0, .17, .8, CRAB, { seg: 8, rz: -s * .9 }); p.ball(s * .92, .82, 0, .56, CRAB, { seg: 14, sy: .8, sz: .62, top: CRAB2 });
    for (const [x, y, q, l, w] of [[1.38, 1.22, -.5, .5, .25], [1.5, 1.66, .15, .4, .19], [.5, 1.22, .45, .36, .2], [.58, 1.52, -.25, .26, .15]]) p.ball(s * x, y, 0, w, CRAB2, { seg: 9, ry2: l, sz: 1, rz: s * q });
  };
  const legs = s => p => { for (let i = 0; i < 3; i++) { const z = .9 - i * .95; p.cyl(s * 1.85, .62, z, .17, 1.0, CRAB, { seg: 7, rz: -s * 1.25 }); p.cyl(s * 3.02, -.04, z, .1, 1.02, CRAB2, { seg: 7, r2: .16, rz: s * .28 }); } };

  C.toy({
    id: 'beach1', block: 'beach', at: [4, -1.7], icon: '🏰', name: 'Xây lâu đài cát', r: 3.6, kid: 'both',
    build(p) {                                                                       // ụ cát, xô, xẻng: chỗ bắt đầu
      p.ball(0, 0, 0, .95, SAND, { seg: 12, sy: .6, top: TOP }); p.cyl(0, .5, 0, .34, .55, SAND, { r2: .28, seg: 10, top: TOP }); p.cone(0, 1.05, 0, .36, .42, SAND2, { seg: 10 }); p.cyl(0, 1.4, 0, .035, .5, WHITE, { seg: 5 }); p.roof(.2, 1.74, 0, .26, .4, .05, '#ff5d7c', { rz: -PI / 2 });
      p.at(1.15, 0, .15, 0, q => bucket(q, '#3fa9f5')); p.at(-1.1, -.1, .1, 0, q => spade(q, '#ff5d7c'));
      p.post(0, 0, .55);
    },
    lines: () => [...V1, ...E1],
    async run(m, y) {
      const S = kit(m), L = G.KID === 'bean' ? E1 : V1, b = C.blocks.beach, cx = b.x + .5, cz = b.z + 6.6, [me, pal] = S.kids, P = C.player;
      const th = pick([{ a: '#ff7aa2', b: '#ffd23f', c: '#5fc27a', d: '#4db8f0' }, { a: '#4db8f0', b: '#ff9f43', c: '#ff7aa2', d: '#ffd23f' }, { a: '#9b7bea', b: '#5fc27a', c: '#ffd23f', d: '#ff7aa2' }, { a: '#3fc1c9', b: '#ff5d7c', c: '#ff9f43', d: '#9b7bea' }]);
      m.freeze(true); const shot = { x: cx, z: cz + .4, y: 2.2, yaw: 0, dist: 13.6, pitch: .3 }; m.shot(shot);
      const sx = 4.1, sz = 1.5; C.pal.spot = { x: cx + sx, z: cz + sz }; S.talk(L[0]); await m.walk(cx - sx, cz + sz);
      for (let i = 0; i < 40 && Math.hypot(C.pal.x - cx - sx, C.pal.z - cz - sz) > 1.5; i++) await S.wait(.05);
      S.take(); const seat = s => ({ x: cx + s * sx, y: 0, z: cz + sz, yaw: -s * 2 }); await Promise.all([S.fly(me, seat(-1), .3), S.fly(pal, seat(1), .3)]);
      S.bits(26, [SAND, TOP, SAND2], .17);

      // thân lâu đài: mọi mảnh gắn vào một nhóm để cua cõng đi được
      const body = m.prop(() => {}, cx, 0, cz, { shadow: false }), shell = m.prop(() => {}, 0, 0, 0, { shadow: false }); body.g.position.y = .14; shell.g.position.set(0, 0, 0); body.g.add(shell.g);
      const part = (to, f, x, py, z) => { const r = m.prop(f, 0, 0, 0, { shadow: false }); r.g.position.set(x, py, z); r.g.visible = false; to.add(r.g); return r.g; };
      const mound = part(shell.g, p => { p.ball(0, 0, 0, 2.3, SAND, { seg: 18, sy: .5, top: TOP }); p.ball(.9, 0, .8, 1.2, SAND, { seg: 12, sy: .55, top: TOP }); p.ball(-1, 0, .6, 1.1, SAND, { seg: 12, sy: .5, top: TOP }); }, 0, 0, 0);
      const gBase = part(shell.g, base(th), 0, 0, 0), gL = part(shell.g, tower(th.c), -1.42, 1.44, -.62), gR = part(shell.g, tower(th.d), 1.42, 1.44, -.62), gK = part(shell.g, keep(th), 0, 1.44, -1.02);
      const sp = [-1, 1].map(s => m.prop(p => spade(p, s < 0 ? '#ff5d7c' : '#3fc1c9'), cx + s * (sx - .8), .1, cz + sz - .35, { shadow: false })), bk = [-1, 1].map(s => m.prop(p => bucket(p, s < 0 ? '#3fa9f5' : '#ff9f43'), cx + s * (sx + .4), 0, cz + sz - 1.5, { sr: .6 }));

      // 1. xúc cát: cát bay thành ụ. Chạm thì cát bay nhiều hơn, xây nhanh hơn
      let next = 0, side = 0, dig = true; me.dig = pal.dig = 1;
      const lump = () => { side ^= 1; const s = side ? 1 : -1; S.toss(cx + s * (sx - .9), .9, cz + sz - .2, -s * rnd(3.3, 4.6), rnd(4.6, 6), -rnd(1.2, 2.6)); };
      S.act = t => { sp.forEach((q, i) => { q.g.rotation.z = (i ? 1 : -1) * (dig ? .25 + Math.sin(t * 9 + i * 2) * .3 : .2); q.g.position.y = .14 + (dig ? Math.max(0, Math.sin(t * 9 + i * 2)) * .25 : 0); }); if (dig && t > next) { next = t + .13; lump(); if (Math.random() < .5) noise(.09, 900, .07); } };
      let tone = 0; const tune = pick([[523, 587, 659, 784, 1047], [392, 523, 659, 784, 1047], [440, 554, 659, 880, 1109]]), ding = () => { const f = tune[Math.min(4, tone++)]; note(f, .35, 'triangle', .22); note(f * 2, .2, 'sine', .08); };
      S.onTap = () => { for (let i = 0; i < 4; i++) lump(); noise(.1, 1100, .1); }; S.point(() => ({ x: cx, y: 3.6, z: cz }));
      mound.visible = true; const dark = C.shadow(body.g, .3); m.clean(() => C.unshadow(body.g)); await S.anim(2, u => { const s = .1 + .9 * smooth(u); mound.scale.set(s, s, s); dark.r = 2.9 * s; });
      const stage = async (g, x, py, z, r) => { ding(); S.puff(cx + x, py, cz + z, 9, r, 3); await pop(S, g, .5); await S.wait(.75, true, .05); };
      const melt = S.anim(.4, u => mound.scale.set(1, 1 - u * .98, 1)).then(() => { mound.visible = false; }); melt.catch(() => {}); await stage(gBase, 0, .3, 0, 2.3); await melt;
      const two = [[gL, -1.42], [gR, 1.42]]; if (Math.random() < .5) two.reverse(); for (const [g, x] of two) await stage(g, x, 1.6, -.6, .5);
      await stage(gK, 0, 1.6, -1, .8); dig = false; me.dig = pal.dig = 0; if (S.hand) { S.hand.remove(); S.hand = null; }
      G.sfx('star'); me.anim = pal.anim = 'cheer'; S.fly(me, { ...seat(-1), yaw: -.4 }, .3); S.fly(pal, { ...seat(1), yaw: .4 }, .3); await S.wait(1.3); me.anim = pal.anim = null;

      // 2. lâu đài lắc lư, mắt cua ló ra ở cổng, càng và chân thò ra, cả toà nhấc lên
      S.onTap = null; const tidy = S.anim(.4, u => [...sp, ...bk].forEach(q => q.g.scale.setScalar(Math.max(.001, 1 - u)))).then(() => [...sp, ...bk].forEach(q => q.remove())), LIFT = .85;  tidy.catch(() => {}); const head = part(body.g, face, 0, 0, 1.5), cl = [-1, 1].map(s => part(body.g, claw(s), s * 1.75, .55, 1.75)), lg = [-1, 1].map(s => part(body.g, legs(s), 0, 0, 0));
      for (let i = 0; i < 2; i++) { note(220 + i * 40, .16, 'sine', .2, 300 + i * 60); S.puff(cx, .2, cz, 5, 2.4, 2); await S.anim(.42, u => { shell.g.rotation.z = Math.sin(u * 2 * PI) * .045 * (1 - u * .3); }); await S.wait(.12); }
      await tidy; const aside = s => ({ ...seat(s), x: cx + s * (sx + .7) }); head.visible = true; note(392, .3, 'triangle', .2, 784); S.fly(me, aside(-1), .4, .5); S.fly(pal, aside(1), .4, .5); await S.anim(.5, u => { const v = back(u); head.position.set(0, 0, lerp(.9, 2.25, v)); head.scale.setScalar(Math.max(.1, v)); });
      cl.forEach(g => { g.visible = true; }); lg.forEach(g => { g.visible = true; }); G.sfx('pop'); S.puff(cx, .2, cz, 12, 2.5, 4);
      await S.anim(.6, u => { const v = back(u); shell.g.position.y = LIFT * v; cl.forEach(g => g.scale.setScalar(Math.max(.05, v))); lg.forEach(g => g.scale.set(Math.max(.05, v), Math.max(.05, v), Math.max(.05, v))); });
      S.talk(L[1]); let excite = 1, walking = 0, last = 0, hop = -9;
      const crabAct = t => {                                                        // càng vẫy, chân bước, thân nhún
        cl.forEach((g, i) => { g.rotation.z = (i ? 1 : -1) * (Math.sin(t * 5 + i) * .22 * excite); }); lg.forEach((g, i) => { g.rotation.z = walking * Math.sin(t * 13 + i * PI) * .07; g.position.y = walking * Math.max(0, Math.sin(t * 13 + i * PI)) * .12; });
        head.rotation.z = Math.sin(t * 2.6) * .07; const h = t - hop; body.g.position.y = .14 + (h < .5 ? Math.sin(h / .5 * PI) * .75 : 0); shell.g.position.y = LIFT + (walking ? Math.abs(Math.sin(t * 13)) * .06 : 0); shell.g.rotation.z = walking * Math.sin(t * 6.5) * .025;
        if (walking && t > last) { last = t + .24; note(pick([330, 392, 440]), .07, 'triangle', .07); S.toss(body.g.position.x + rnd(-2.6, 2.6), .1, body.g.position.z + rnd(-1, 1), rnd(-1, 1), rnd(2, 3), rnd(-1, 1)); }
      };
      S.act = crabAct; me.anim = 'wave'; pal.anim = 'wave'; await S.wait(1.1); me.anim = pal.anim = null;

      // 3. hai bé nhảy lên lưng, cua cõng đi một vòng. Chạm thì cua nhún lên
      const T = window.THREE, v = new T.Vector3(), on = s => { shell.g.updateWorldMatrix(true, false); v.set(s * .98, 1.49, 1).applyMatrix4(shell.g.matrixWorld); return { x: v.x, y: v.y - .14, z: v.z, yaw: body.g.rotation.y }; };
      G.sfx('pop'); const f1 = S.fly(me, () => on(-1), .75, 1.5); await S.wait(.25); G.sfx('pop'); await Promise.all([f1, S.fly(pal, () => on(1), .75, 1.5)]);
      const way = pick([0, 1, 2]), D = 8.5, t0 = C.now, dir = pick([-1, 1]); walking = 1; me.anim = pal.anim = 'wave';
      S.onTap = () => { if (C.now - hop > .55) { hop = C.now; note(523, .22, 'triangle', .2, 1047); S.puff(body.g.position.x, .1, body.g.position.z, 6, 2.4, 3); } }; S.point(() => ({ x: body.g.position.x, y: 8.1, z: body.g.position.z }));
      let auto = t0 + 2.2; const ride = (t) => {
        const u = clamp((t - t0) / D, 0, 1), a = smooth(u) * 2 * PI, k = Math.sin(u * PI);
        let x, z, r; if (way === 0) { x = Math.sin(a) * 4.2 * dir; z = (1 - Math.cos(a)) * .8 - .3 * k; r = -dir * a; } else if (way === 1) { x = Math.sin(a * 1.5) * Math.min(1, k * 1.6) * 4.2 * dir; z = Math.sin(a * 3) * .5; r = Math.sin(a * 2) * .3; } else { x = Math.sin(a) * 4.4 * dir; z = Math.sin(a * 2) * 1.2; r = Math.sin(a) * .5 * dir; }
        body.g.position.x = cx + x; body.g.position.z = cz + z; body.g.rotation.y = r; shot.x = cx + x * .45; if (t > auto && u < .9) { auto = t + 2.4; if (t - hop > .7) hop = t; }
        crabAct(t); for (const [o, s] of [[me, -1], [pal, 1]]) if (!o.go) { Object.assign(o, on(s)); o.air = t - hop < .5 ? Math.sin((t - hop) / .5 * PI) : 0; o.y += o.air * .45; }
      };
      S.act = ride; await S.wait(D + .1); walking = 0; S.onTap = null; if (S.hand) { S.hand.remove(); S.hand = null; } await S.wait(.55); S.act = crabAct; body.g.position.set(cx, .14, cz); body.g.rotation.y = 0; shot.x = cx; me.air = pal.air = 0; me.anim = pal.anim = null;

      // 4. xuống đất, chào nhau, cua đào cát về nhà
      G.sfx('pop'); const off = s => ({ x: cx + s * (sx + 1), y: 0, z: cz + sz + .4, yaw: s * .5 }), g1 = S.fly(me, off(-1), .75, 1.2); await S.wait(.2); await Promise.all([g1, S.fly(pal, off(1), .75, 1.2)]);
      S.fly(me, { ...off(-1), yaw: 1.9 }, .3); S.fly(pal, { ...off(1), yaw: -1.9 }, .3); me.anim = pal.anim = 'wave'; excite = 2.2; const bye = S.talk(L[2]); await S.wait(1.3);
      let st = 0; note(500, 1.6, 'sine', .14, 140); await S.anim(1.7, u => { const w = smooth(u); body.g.position.y = .14 - 8.4 * w * w; body.g.rotation.y = w * 2 * PI; body.g.position.x = cx + Math.sin(u * 40) * .05; if (C.now > st) { st = C.now + .07; S.puff(cx, .05, cz, 2, 2.3, 2.5); noise(.08, 700, .07); } S.act = t => { crabAct(t); body.g.position.y = .14 - 8.4 * w * w; }; });
      S.act = null; body.g.visible = false; C.unshadow(body.g);
      // quà: ngôi sao biển bật lên từ chỗ cua chui xuống
      const gift = m.prop(p => { const c = th.a; for (let i = 0; i < 5; i++) { const a = i * 2 * PI / 5 + PI / 2; p.cone(0, 0, 0, .3, .95, c, { seg: 6, rz: a - PI / 2 }); } p.ball(0, 0, 0, .4, c, { seg: 10, sz: .7 }); for (const s of [-1, 1]) p.ball(s * .13, .06, .3, .06, INK, { seg: 6 }); }, cx, -1, cz + .6, { sr: .8 });
      G.sfx('win'); me.anim = pal.anim = 'cheer'; S.puff(cx, .1, cz + .6, 12, .6, 4); await S.anim(1, u => { gift.g.position.y = .14 + 1.1 * back(u) + Math.sin(u * PI) * 1.6; gift.g.rotation.y = u * 4 * PI; gift.g.rotation.z = 0; }); await S.wait(.8); await bye;
      await S.anim(.45, u => { const k = Math.max(.001, 1 - u); gift.g.scale.setScalar(k); }); me.anim = pal.anim = null; S.give();
    },
  });

  // ---------- beach2
  const V2 = ['Sóng tới kìa, mình nhảy nào!', 'Sóng to quá, nhảy thật cao!', 'Vui quá, ướt hết cả rồi!'], E2 = [EN('Here comes a wave! Jump!'), EN('Big wave! Jump high!'), EN('Splash! That was fun!')];
  const wave = p => {                                                               // con sóng cao 1, dài 7.6, sống sóng chạy theo x
    p.ball(0, 0, 0, 3.8, '#3fb4e6', { seg: 20, ry2: 1, sz: .3, top: '#a5ecf7' }); p.ball(0, 0, -.55, 3.7, '#6fd3ef', { seg: 18, ry2: .55, sz: .3 }); for (let i = 0; i < 9; i++) { const u = (i - 4) / 4.5; p.ball(u * 3.6, .06, -.6 - Math.sqrt(1 - u * u) * 1.02, .3, '#ffffff', { seg: 7, flat: 1, sy: .5, sz: .7 }); }
    for (let i = 0; i < 15; i++) { const u = (i - 7) / 7.4, h = Math.sqrt(1 - u * u); p.ball(u * 3.75, h * .93, .12 + (i % 2) * .14, .22 + h * .17, '#ffffff', { seg: 7, flat: 1, sy: .75 }); }
  };
  const buddy = {
    fish: p => { p.ball(0, 0, 0, .46, '#ff9f43', { seg: 12, sy: .78, sz: .5, top: '#ffd23f' }); p.cone(-.72, 0, 0, .3, .45, '#ff7a3d', { seg: 6, rz: -PI / 2 }); for (const s of [-1, 1]) { p.ball(.22, .1, s * .2, .1, '#ffffff', { seg: 7, flat: 1 }); p.ball(.25, .1, s * .27, .055, INK, { seg: 6 }); } p.ball(-.02, .38, 0, .18, '#ff7a3d', { seg: 6, sz: .3 }); },
    dolphin: p => { p.ball(0, 0, 0, .95, '#5b93d6', { seg: 14, sy: .42, sz: .42 }); p.ball(.1, -.1, 0, .8, '#e8f4ff', { seg: 12, sy: .4, sz: .42 }); p.ball(.95, -.05, 0, .3, '#5b93d6', { seg: 8, sy: .35, sz: .5 }); p.cone(-.1, .3, 0, .22, .5, '#3f74b8', { seg: 5, rz: .5 }); for (const s of [-1, 1]) { p.ball(-1.1, .05, s * .24, .34, '#3f74b8', { seg: 7, sy: .28, sz: .6, ry: s * .6 }); p.ball(.62, .1, s * .3, .07, INK, { seg: 6 }); } },
    duck: p => { p.ball(0, 0, 0, .5, '#ffd84d', { seg: 12, sy: .7, sz: .8 }); p.ball(.3, .5, 0, .32, '#ffd84d', { seg: 11 }); p.ball(.62, .46, 0, .15, '#ff8a3d', { seg: 7, sy: .5 }); for (const s of [-1, 1]) p.ball(.45, .6, s * .22, .06, INK, { seg: 6 }); p.cone(-.42, .1, 0, .2, .4, '#ffd84d', { seg: 6, rz: .7 }); },
  };
  C.toy({
    id: 'beach2', block: 'beach', at: [-7.6, -1.9], icon: '🌊', name: 'Nhảy sóng', r: 3.4, kid: 'both',
    build(p) {                                                                       // phao vịt nằm trên cát, biển hình con sóng
      const c = ['#3fa9f5', WHITE]; for (let i = 0; i < 8; i++) p.raw(new p.T.TorusGeometry(1, .32, 6, 3, PI / 4).rotateZ(i * PI / 4), 0, .3, 0, .85, .85, .85, c[i % 2], { rx: PI / 2, flat: 1 });
      p.ball(0, .75, .85, .36, '#ffd84d', { seg: 11 }); p.ball(0, .7, 1.2, .16, '#ff8a3d', { seg: 7, sy: .5 }); for (const s of [-1, 1]) p.ball(s * .16, .86, 1.12, .06, INK, { seg: 6 }); p.cyl(0, .35, .82, .2, .35, '#ffd84d', { seg: 8 });
      p.post(0, 0, .9);
    },
    lines: () => [...V2, ...E2],
    async run(m, y) {
      const S = kit(m), L = G.KID === 'bean' ? E2 : V2, b = C.blocks.beach, cx = b.x + .5, kz = b.z - 10.35, [me, pal] = S.kids, P = C.player, HX = 1.05, x0 = P.x, z0 = P.z; let done = false; m.clean(() => { if (!done) C.tp(x0, z0); });   // thoát giữa chừng: về lại chỗ bấm nút
      m.freeze(true); const far = { x: P.x, z: P.z - 2, y: 2, yaw: 0, dist: 15, pitch: .5 }; m.shot(far); S.talk(L[0]);
      C.pal.spot = { x: b.x - 3.2, z: b.z - 6.4 }; await m.walk(b.x - 3.5, b.z - 7.6);
      // cắt sang góc nhìn từ ngoài biển vào: thấy mặt hai bé, sau lưng là chòi cứu hộ
      S.take(); const shot = { x: cx, z: kz + .1, y: 1.55, yaw: PI, dist: 9.3, pitch: .32 }; S.cut(shot); Object.assign(me, { x: cx - 2.6, z: kz, y: 0, yaw: PI / 2 }); Object.assign(pal, { x: cx - 4.4, z: kz, y: 0, yaw: PI / 2 });
      const spot = s => ({ x: cx + s * HX, y: 0, z: kz, yaw: PI }); me.anim = pal.anim = 'run'; await Promise.all([S.fly(me, { ...spot(1), yaw: PI / 2 }, .7), S.fly(pal, { ...spot(-1), yaw: PI / 2 }, .7)]); me.anim = pal.anim = null; await Promise.all([S.fly(me, spot(1), .25), S.fly(pal, spot(-1), .25)]);
      S.bits(34, ['#ffffff', '#8fe3f5', '#c8f1ff'], .13);

      const w = m.prop(wave, cx, -3, b.z - 13, { shadow: false }), foam = m.prop(p => { for (let i = 0; i < 7; i++) p.disc((i - 3) * 1.05, Math.sin(i * 2.1) * .2, .95, '#ffffff', .05, { seg: 12 }); p.slab(0, -1.2, 7.4, 2.2, '#9be8f3', .045); }, cx, -.5, b.z - 9.9, { shadow: false }); w.g.visible = foam.g.visible = false;
      let H = 0, wz = 0, run = false, vel = 2.4; const jump = [me, pal].map(() => ({ t0: -9, h: 0, d: 1, wait: 0 })), kids = [me, pal];
      const leap = (i, h, d) => { const j = jump[i]; if (C.now - j.t0 < j.d) return false; j.t0 = C.now; j.h = h; j.d = d; if (!i) note(440, .2, 'triangle', .16, 880); return true; };
      const crest = z => { const u = (z - wz) / 1.25; return Math.abs(u) < 1 && run ? Math.sqrt(1 - u * u) * H : 0; };
      S.act = t => {
        kids.forEach((o, i) => {
          if (o.go) return; const j = jump[i], u = (t - j.t0) / j.d, up = u < 1 ? Math.sin(u * PI) * j.h : 0, f = crest(kz); o.y = Math.max(up, f * .95); o.air = Math.max(u < 1 ? Math.sin(u * PI) : 0, Math.min(1, f)); if (u >= 1 && j.h) { S.puff(o.x, .1, o.z, 5, .4, 2.4); noise(.12, 1500, .06); j.h = 0; }
          // sóng sát chân mà bé còn đứng thì tự nhảy, em nhảy sau một nhịp
          if (run && wz < kz && kz - wz < 1.25 + vel * (.3 + i * -.07) && u >= 1) leap(i, H + .75, 1.05);
        });
      };
      S.onTap = () => { if (leap(0, 1.15, .75)) S.puff(me.x, .1, me.z, 4, .3, 2); setTimeout(() => { if (C.busy && pal.on) leap(1, 1.05, .72); }, 90); }; S.point(() => ({ x: cx, y: 4, z: kz }));
      // từng con sóng: nhỏ, vừa, vừa, rồi thật to
      const pets = G.shuffle(['fish', 'dolphin', 'duck']), N = 4;
      for (let n = 0; n < N; n++) {
        const big = n === N - 1; H = big ? 1.75 : [.55, .8, 1][n] * rnd(.9, 1.1); vel = big ? 2.6 : rnd(2.3, 3); if (big) { S.talk(L[1]); note(140, 1.4, 'sine', .16, 300); shot.y = 2; shot.dist = 9.8; }
        w.g.visible = true; run = true; noise(1.6, big ? 380 : 520, big ? .2 : .12); const z0 = b.z - 12.7, z1 = b.z - 9.3, D = (z1 - z0) / vel, t0 = C.now; let hit = false;
        // bạn biển nhảy qua đầu hai bé theo con sóng
        const pet = m.prop(buddy[pets[n % 3]], cx, -3, kz, { shadow: false }), side = n % 2 ? -1 : 1; pet.g.visible = false; if (side < 0) pet.g.rotation.y = PI; let pt = 0;
        await S.anim(D, () => {
          const u = Math.min(1, (C.now - t0) / D), grow = smooth(clamp(u * 3, 0, 1)), fade = 1 - smooth(clamp((u - .8) / .2, 0, 1)); wz = lerp(z0, z1, u); const h = H * grow * fade; w.g.position.set(cx, .1, wz); w.g.scale.set(.85 + .15 * grow, Math.max(.02, h), .9 + H * .15);
          if (!hit && wz > kz - .5) { hit = true; noise(.7, 1300, big ? .22 : .14); for (const o of kids) S.puff(o.x, H * .6, o.z - .3, big ? 13 : 6, .6, 3.2); pt = C.now + .42; pet.g.visible = true; if (n < 3) G.sfx('pop'); }
          if (pt) { const q = clamp((C.now - pt) / .95, 0, 1); petAt(pet, q, side, n); }
        });
        run = false; w.g.visible = false; foam.g.visible = true; const p0 = pt || C.now;
        await S.anim(.9, u => { foam.g.position.set(cx, .1, lerp(b.z - 9.5, b.z - 11.6, smooth(u))); foam.g.scale.set(1, 1, 1 - u * .5); const q = clamp((C.now - p0) / .95, 0, 1); petAt(pet, q, side, n); if (q >= 1) pet.g.visible = false; });
        foam.g.visible = false; pet.remove(); if (!big) await S.wait(rnd(.1, .5));
      }
      function petAt(pet, q, s, n) { pet.g.position.set(cx - s * lerp(3.7, -3.7, q), -.4 + Math.sin(q * PI) * (n === N - 1 ? 4.9 : 4.4), kz - .9); pet.g.rotation.z = lerp(1, -1, q); }

      // kết: té nước, nhảy ăn mừng, rồi về bãi cát
      S.onTap = null; if (S.hand) { S.hand.remove(); S.hand = null; } await S.wait(.4); S.act = null; for (const o of kids) { o.y = 0; o.air = 0; o.anim = 'cheer'; } G.sfx('win'); const end = S.talk(L[2]);
      for (let i = 0; i < 5; i++) { S.puff(cx + (i % 2 ? 1 : -1) * HX, .2, kz - .5, 7, .5, 3); noise(.15, 1600, .07); await S.wait(.38); } await end; me.anim = pal.anim = null;
      // cắt về chỗ bấm nút, hai bé đứng trên bãi cát trống
      Object.assign(me, { x: b.x - 6.6, z: b.z + 2, yaw: 1.2, y: 0 }); Object.assign(pal, { x: b.x - 8.2, z: b.z + .3, yaw: 1.2, y: 0 }); S.give(); done = true; S.cut({ x: P.x, z: P.z, y: 2, yaw: 0, dist: G.KID === 'bean' ? 17 : 13.5, pitch: G.KID === 'bean' ? .72 : .42 }); await S.wait(.3);
    },
  });
})();


// ===== Trò trong phố ở Công Trường Khối Màu: (1) cần cẩu biết cười nhấc hai bé ngồi trên khối tím bay quanh phố, thả khối đeo dù xếp thành tháp; (2) domino khổng lồ đổ dây chuyền, hất bạn sao lên trời =====
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, EN = C.EN, sin = Math.sin, cos = Math.cos, rnd = (a, b) => a + Math.random() * (b - a), lerp = (a, b, k) => a + (b - a) * k, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), smooth = u => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); }, pick = a => a[Math.floor(Math.random() * a.length)];
  const SUN = '#ffcb45', CREAM = '#fff3dc', CORAL = '#ff7a6b', TEAL = '#45b5c4', LEAF = '#7bcf6a', GRAPE = '#a98bf0', SKY = '#6db8f5', PEACH = '#ff9f55', PINK = '#ff8fb8', WOOD = '#d59a5b', INK = '#2b3560', ALL = [CORAL, SUN, TEAL, LEAF, SKY, PEACH, PINK, GRAPE];
  const note = (...a) => G.BK && G.BK.note(...a), noise = (...a) => G.BK && G.BK.noise(...a);

  // ---------- đồ dùng chung
  const waits = m => async s => { const e = C.now + s; while (C.now < e) await m.nap(16); };                                    // nghỉ theo đồng hồ của phố
  const loop = (m, f) => { C.W.ticks.add(f); m.clean(() => C.W.ticks.delete(f)); };
  const taps = (m, fn) => { const f = e => { if (!(e.target.closest && e.target.closest('button'))) fn(); }; C.el.addEventListener('pointerdown', f); m.clean(() => C.el.removeEventListener('pointerdown', f)); };   // chạm bất cứ đâu, trừ các nút
  const kids = m => { const r = [C.hero.a, C.pal.a]; m.clean(() => { C.player.anim = 'idle'; C.pal.anim = null; r.forEach(a => a.root.rotation.set(0, a.root.rotation.y, 0, 'XYZ')); }); return r; };
  const face = (p, y, z, k = 1) => { for (const s of [-1, 1]) { p.ball(s * .24 * k, y, z, .1 * k, INK, { seg: 7, sz: .5 }); p.ball(s * .24 * k + .03, y + .04 * k, z + .05 * k, .035 * k, '#ffffff', { seg: 4 }); p.ball(s * .42 * k, y - .17 * k, z, .09 * k, '#ff9fb2', { seg: 5, sz: .3 }); } for (let i = -2; i <= 2; i++) p.box(i * .075 * k, y - .27 * k + i * i * .018 * k, z, .09 * k, .045 * k, .04, INK, { rz: i * .26, flat: 1 }); };
  // hoa giấy: các mảnh vuông bay ra rồi rơi, dùng lại nhiều lần
  const confetti = (m, n) => {
    const L = Array.from({ length: n }, (_, i) => { const r = m.prop(p => p.box(0, -.16, 0, .32, .32, .08, ALL[i % 8], { flat: 1 }), 0, 0, 0, { shadow: false }); r.g.visible = false; r.t = -9; return r; }); let k = 0;
    loop(m, t => L.forEach(r => { const u = t - r.t; r.g.visible = u >= 0 && u < r.life; if (!r.g.visible) return; const d = 1 - Math.exp(-u * 2.4); r.g.position.set(r.x + r.vx * d, Math.max(.3, r.y + r.vy * d - 1.7 * u * u), r.z + r.vz * d); r.g.rotation.set(u * r.w, u * r.w * .7, 0); r.g.scale.setScalar(clamp((r.life - u) * 3, .01, 1)); }));
    return (x, y, z, c, f = 4) => { for (let i = 0; i < c; i++) { const r = L[k++ % n], a = rnd(0, 2 * PI), e = rnd(-.2, 1.2); Object.assign(r, { t: C.now, life: rnd(1.4, 2.2), x, y, z, vx: cos(a) * cos(e) * f * rnd(.6, 1), vz: sin(a) * cos(e) * f * rnd(.6, 1), vy: sin(e) * f, w: rnd(3, 9) }); } };
  };

  // =====================================================================================================
  // TRÒ 1: cần cẩu của khu (hình có sẵn trong khu) tạm nghe lời trò này, xong thì trả lại nhịp cũ
  const TX = 8, TZ = -9.2, REACH = 6.4, TOP = 14.4, PICK = -1.65, PADX = TX + cos(PICK) * REACH, PADZ = TZ - sin(PICK) * REACH, HIGH = 9.4;
  const V1 = ['Cần cẩu ơi, nhấc lên nào!', 'Con chạm để thả khối nhé!', 'Ôi, tháp của con cao quá!'], E1 = ['Up, up, up!', 'Tap to drop a block!', 'Wow! A tall tower!'].map(EN);
  C.toy({
    id: 'build1', block: 'build', at: [7.5, -.9], icon: '🏗️', name: 'Bay cùng cần cẩu', r: 3.6, lines: () => [...V1, ...E1],
    build(p) {                                                                                                               // sân đáp: ô vuông viền sọc, mũi tên chỉ lên
      const z = PADZ + .9; p.slab(0, z, 3, 3, INK, .1); for (let i = 0; i < 10; i++) for (const s of [-1, 1]) { p.slab(-1.35 + i * .3, z + s * 1.35, .3, .3, i % 2 ? CREAM : SUN, .12); p.slab(s * 1.35, z - 1.35 + i * .3, .3, .3, i % 2 ? CREAM : SUN, .12); }
      p.slab(0, z, 2.3, 2.3, '#d9ccff', .12); p.slab(0, z + .35, .5, .9, GRAPE, .14); p.raw(new p.T.CylinderGeometry(.75, .75, .03, 3).rotateY(PI), 0, .13, z - .3, 1, 1, 1, GRAPE, { flat: 1 });
    },
    async run(m, y) {
      const L = G.KID === 'bean' ? E1 : V1, B = C.blocks.build, P = C.player, rest = waits(m), kid = kids(m), T3 = window.THREE, [cab, rope, box] = B.parts, old = [cab, rope, box].map(a => a.tick), g0 = cab.g, g1 = rope.g, g2 = box.g;
      const st = { a: 0, y: 0, w: 0, s: 0, sv: 0, l: 0, b: 0, bv: 0, q: 0, qv: 0, va: 0, in: [0, 0], t: C.now, arms: 0 }, eul = new T3.Euler(0, 0, 0, 'YXZ'), quat = new T3.Quaternion(), v = new T3.Vector3();
      // nhịp cũ của cần cẩu lúc này: góc tay cần và độ cao khối
      const wild = () => { const q0 = g0.quaternion.clone(), q2 = g2.quaternion.clone(), p2 = g2.position.clone(); g0.rotation.set(0, 0, 0); g2.rotation.set(0, 0, 0); old[0](g0, C.now); old[2](g2, C.now); const r = { a: g0.rotation.y, y: g2.position.y, ry: g2.rotation.y }; g0.quaternion.copy(q0); g2.quaternion.copy(q2); g2.position.copy(p2); return r; };
      const w0 = wild(); st.a = w0.a; st.y = w0.y; let own = w0;
      [cab, rope, box].forEach(a => { a.tick = null; });
      m.clean(() => { [cab, rope, box].forEach((a, i) => { a.tick = old[i]; a.g.rotation.set(0, 0, 0, 'XYZ'); a.g.scale.set(1, 1, 1); }); old.forEach((f, i) => f([g0, g1, g2][i], C.now)); });
      m.freeze(true); const shot = { x: y.x, z: y.z - .6, y: 2.8, yaw: 0, dist: 13.5, pitch: .24 }; m.shot(shot);
      const foot = [0, 1].map(i => ({ x: B.x + PADX + (i ? .95 : -.95), z: B.z + .5 })), pop = confetti(m, 40);
      let follow = 0;                                                                                                          // 1: máy quay bay theo; 2: vừa bay vừa xoay quanh, lên cao khi ngang toà nhà
      loop(m, t => {
        const dt = clamp(t - st.t, 0, .05); st.t = t;
        // lắc như con lắc, nhún như lò xo
        const acc = dt ? clamp((st.a - (st.pa == null ? st.a : st.pa)) / dt, -3, 3) : st.va; st.pa = st.a; st.sv += (-7 * st.s - 1.3 * st.sv) * dt - (acc - st.va) * .06; st.va = acc; st.s = clamp(st.s + st.sv * dt, -.2, .2);
        st.bv += (-60 * st.b - 5 * st.bv) * dt; st.b += st.bv * dt; st.qv += (-140 * st.q - 9 * st.qv) * dt; st.q += st.qv * dt;
        const Y = Math.max(st.y + clamp(st.b, -.5, .5) * smooth(st.y - 1), .02), len = TOP - Y - 3.2, th = st.a + PI / 2, sx = B.x + TX + cos(st.a) * REACH, sz = B.z + TZ - sin(st.a) * REACH;
        g0.rotation.set(0, st.a, sin(t * 5) * .012 + st.b * .05); g0.scale.y = 1 + st.b * .12;
        quat.setFromEuler(eul.set(-st.l, lerp(own.ry, th, st.w), st.s)); g1.position.set(sx - B.x, TOP, sz - B.z); g1.quaternion.copy(quat); g1.scale.y = len;
        v.set(0, -(len + 3.2), 0).applyQuaternion(quat); g2.position.set(g1.position.x + v.x, TOP + v.y, g1.position.z + v.z); g2.quaternion.copy(quat); const sq = clamp(st.q, -.25, .25); g2.scale.set(1 - sq * .4, 1 + sq, 1 - sq * .4);
        kid.forEach((r, i) => {
          const k = st.in[i]; if (k <= 0) return; const o = r.root, hip = r.rig.legL.position.y, e = smooth(k);
          v.set((i ? 1 : -1) * .64, 2.1 * (1 + sq) - hip + .1, .8).applyQuaternion(quat); const px = B.x + g2.position.x + v.x, py = .13 + g2.position.y + v.y, pz = B.z + g2.position.z + v.z;
          if (k >= 1) { o.position.set(px, py, pz); o.quaternion.copy(quat); const G2 = r.rig, sw = sin(t * 5 + i * 2) * .22; G2.legL.rotation.x = -1.2 + sw; G2.legR.rotation.x = -1.2 - sw; const u = st.arms, z = lerp(.15, 2.55 + sin(t * 11 + i) * .18, u); G2.armL.rotation.set(lerp(-.55, 0, u), 0, z); G2.armR.rotation.set(lerp(-.55, 0, u), 0, -z); }
          else { o.position.set(lerp(foot[i].x, px, e), lerp(.14, py, e) + sin(k * PI) * 1.5, lerp(foot[i].z, pz, e)); o.rotation.set(0, st.off ? 0 : lerp(PI, 0, smooth(k * 1.4 - .4)), 0); r.rig.armL.rotation.set(0, 0, 2.4); r.rig.armR.rotation.set(0, 0, -2.4); }
        });
        st.arms += ((t < st.wave ? 1 : 0) - st.arms) * (1 - Math.exp(-dt * 9));
        if (follow) { shot.x = B.x + g2.position.x; shot.z = B.z + g2.position.z; shot.y = g2.position.y + 2.9; shot.pitch = follow === 2 ? .17 + .37 * smooth(-cos(st.a) * 1.3) : .2; shot.yaw = follow === 2 ? th : (((th + PI) % (2 * PI) + 2 * PI) % (2 * PI) - PI) * .45; }
      });
      // đi từ tư thế này tới tư thế kia: nhấc cao, quay, rồi hạ
      const travel = (ms, to, w, up) => { const a = st.a, y0 = st.y, ww = st.w; return m.tween(ms, u => { const q = to(), e = smooth((u - .15) / .65), h = smooth(u / .4) - smooth((u - .6) / .4); st.a = lerp(a, q.a, e); st.y = lerp(y0, q.y, e) * (1 - h) + up * h; st.w = lerp(ww, w, e); }); };

      C.pal.spot = foot[1]; note(196, .5, 'triangle', .2, 294); noise(.6, 420, .08);
      await Promise.all([travel(2500, () => ({ a: PICK, y: .16 }), 1, 6.4), m.walk(foot[0].x, foot[0].z).then(() => { P.yaw = PI; }), m.say(L[0])]);
      st.qv = -2; noise(.2, 300, .15); note(131, .25, 'sine', .3, 80); await rest(.25);
      // hai bé nhảy lên khối tím
      P.yaw = PI; P.anim = C.pal.anim = 'sit'; G.sfx('pop'); const on = [0, 1].map(i => rest(i * .28).then(() => { if (i) G.sfx('pop'); return m.tween(720, u => { st.in[i] = u; }); }).then(() => { st.in[i] = 1; st.qv = -2.6; note(i ? 392 : 330, .2, 'triangle', .22); })); await Promise.all(on);
      st.wave = C.now + 1; await rest(.35);
      // kéo lên, mỗi nấc một nốt
      const up = [262, 294, 330, 392, 440, 523, 587, 659]; let nk = 0; follow = 1; shot.dist = 13;
      await m.tween(3000, u => { st.y = lerp(.16, HIGH, u); if (u * 8 > nk && nk < 8) { note(up[nk++], .28, 'triangle', .2); noise(.06, 900, .1); } }); st.bv = 1.5; st.wave = C.now + 1.2;

      // chạm: khối tím nhún một cái và thả khối đeo dù; khối rơi đúng chỗ, xếp thành tháp cạnh sân đáp
      const HX = B.x + 4.1, HZ = B.z - 1.1, MAX = 7, SH = .92, cols = G.shuffle(ALL.slice()), drops = [], tune = pick([[523, 587, 659, 784, 880, 1047, 1175], [523, 659, 587, 784, 659, 880, 1047], [784, 659, 523, 659, 784, 1047, 1319]]); let can = false, landed = 0, lastDrop = 0;
      const drop = () => {
        if (!can || drops.length >= MAX || C.now - lastDrop < .32) return; lastDrop = C.now; const n = drops.length, c = cols[n], c2 = cols[(n + 3) % 8];
        const d = m.prop(p => { p.soft(0, 0, 0, 1.25, SH - .02, 1.25, c, { b: .14 }); p.cyl(0, SH - .06, 0, .5, .16, c, { seg: 4, r2: .42, ry: PI / 4 }); face(p, .56, .64, 1.05); }, 0, 0, 0, { shadow: false });
        const chute = m.prop(p => { const g = new p.T.SphereGeometry(1, 10, 4, 0, 2 * PI, 0, PI / 2); p.raw(g, 0, 0, 0, 1.25, .95, 1.25, c2, { top: '#ffffff' }); p.raw(g, 0, 0, 0, -1.22, .9, 1.22, c2, { flat: 1 }); for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) p.cyl(a * .5, -1.05, b * .5, .025, 1.1, INK, { seg: 3, rz: -a * .3, rx: b * .3 }); }, 0, 0, 0, { shadow: false });
        const x0 = B.x + g2.position.x, y0 = .13 + g2.position.y - 1.1, z0 = B.z + g2.position.z; Object.assign(d, { chute, x0, y0, z0, t: C.now, n, hit: 0 }); drops.push(d); st.bv = 3.2; st.qv = 1.6; st.sv += pick([-1, 1]) * .25; st.wave = C.now + .9; note(tune[n], .35, 'triangle', .25); noise(.3, 1400, .08); pop(x0, y0 + .6, z0, 5, 2.5);
      };
      const FALL = 3.6; loop(m, t => drops.forEach(d => {
        const u = clamp((t - d.t) / FALL, 0, 1), e = smooth(u), ye = .14 + d.n * SH, f = Math.min(1, (t - d.t) * 2.4), sw = sin(t * 2.6 + d.n) * .22 * (1 - u) * f;
        d.g.position.set(lerp(d.x0, HX, e) + sw * 1.4, lerp(d.y0, ye, u * u * .35 + u * .65), lerp(d.z0, HZ, e)); d.g.rotation.set(0, (1 - e) * 2.5, sw);
        if (u >= 1 && !d.hit) { d.hit = t; landed = Math.max(landed, d.n + 1); note(196 + d.n * 24, .16, 'triangle', .2, 150); }
        const h = d.hit ? t - d.hit : 0, bump = d.hit ? sin(h * 16) * Math.exp(-h * 6) * .22 : 0; d.g.scale.set(1 + bump * .5, 1 - bump, 1 + bump * .5); if (st.dance && d.hit) d.g.position.x += sin((t - st.dance) * 9 - d.n * .7) * .035 * d.n;
        const cs = d.hit ? 1 - h * 3 : f; d.chute.g.visible = cs > .02; if (d.chute.g.visible) { d.chute.g.scale.set(cs, d.hit ? cs * .5 : cs, cs); d.chute.g.position.set(d.g.position.x - sw * 1.5, d.g.position.y + 1.9, d.g.position.z); d.chute.g.rotation.z = sw; }
      }));
      taps(m, drop); can = true; m.say(L[1]).catch(() => {});
      let auto = C.now + 1.6; const turn = (to, ms) => { const a = st.a; return m.tween(ms, u => { st.a = lerp(a, to, u); if (C.now > auto) { auto = C.now + 1.5; drop(); } }); }; shot.dist = 14.5;
      const flip = Math.random() < .5; await turn(flip ? -2.75 : -.35, 2700); await turn(flip ? -.35 : -2.95, 4300); if (flip) await turn(-2.95, 3600); can = false;
      // bay một vòng quanh phố
      follow = 2; shot.dist = 13.5; st.wave = C.now + 7; [523, 659, 784, 1047].forEach((f, i) => rest(i * .13).then(() => note(f, .3, 'triangle', .2)).catch(() => {}));
      { const a = st.a, b = PICK - 2 * PI, t0 = C.now, D = 7, R = .22; let nt = 0; await m.tween(D * 1000, () => { const u = clamp((C.now - t0) / D, 0, 1), k = u < R ? u * u / (2 * R) : u > 1 - R ? 1 - R - (1 - u) ** 2 / (2 * R) : u - R / 2; st.a = lerp(a, b, k / (1 - R)); st.l = smooth(Math.min(u, 1 - u) * 5) * .08; st.y = HIGH + sin(u * 4 * PI) * .35; if (u * 14 > nt) { note([523, 659, 784, 659][nt++ % 4], .22, 'sine', .12); } }); }
      st.a = st.pa = PICK; st.l = 0; st.wave = 0;
      // hạ xuống, thấy tháp khối vừa xếp
      follow = 0; Object.assign(shot, { x: B.x + 6, z: B.z - 1.4, y: 4.2, yaw: 0, dist: 17.5, pitch: .2 }); nk = 7; await m.tween(2500, u => { st.y = lerp(HIGH, .16, u); shot.y = lerp(9.5, 4.2, u); if ((1 - u) * 8 < nk && nk >= 0) note(up[nk--], .22, 'triangle', .16); });
      st.qv = -2.2; noise(.2, 300, .15); note(131, .25, 'sine', .3, 80); await rest(.25);
      st.off = 1; G.sfx('pop'); await Promise.all([0, 1].map(i => rest(i * .2).then(() => m.tween(650, u => { st.in[i] = 1 - u * .999; })).then(() => { st.in[i] = 0; P.yaw = C.pal.yaw = 0; st.qv = 1.2; (i ? C.pal : P).anim = 'cheer'; note(i ? 330 : 392, .2, 'triangle', .2); })));
      // tháp đội mũ cứng, lắc lư ăn mừng; cần cẩu quay về việc của mình
      const th = drops.length * SH, hat = m.prop(p => { p.ball(0, 0, 0, .72, SUN, { seg: 14, sy: .8 }); p.cyl(0, -.04, 0, .92, .1, SUN, { seg: 16 }); p.soft(0, .08, 0, .22, .58, 1.3, CREAM, { b: .08 }); }, HX, th + 3, HZ, { shadow: false }), back = travel(2700, () => { own = wild(); return own; }, 0, 7);
      back.catch(() => {}); await m.tween(420, u => { hat.g.position.y = lerp(th + 3.2, th + .3, u); }); G.sfx('win'); st.dance = C.now; pop(HX, th + 1, HZ + .4, 26, 5); m.say(L[2]).catch(() => {});
      loop(m, t => { hat.g.position.x = HX + sin((t - st.dance) * 9 - drops.length * .7) * .035 * drops.length; }); await back; await rest(.2);
      G.sfx('star'); P.anim = 'idle'; C.pal.anim = null;
    },
  });

  // =====================================================================================================
  // TRÒ 2: domino khổng lồ xếp hình chữ U trên sân, đẩy một cái là đổ hết, tấm cuối đập bập bênh hất bạn sao lên trời
  const V2 = ['Con chạm để dựng domino nhé!', 'Đẩy một cái nào!', 'Đổ hết rồi, vui quá!'], E2 = ['Tap to build!', 'One, two, push!', 'They all fell down!'].map(EN);
  const H = 2.2, TH = .42, WD = 1.45, GAP = 1.25, NP = 27;
  const domino = (c, i) => p => { const s = [CREAM, '#fff8e8'][i % 2]; p.soft(0, 0, -TH / 2, WD, H, TH, c, { b: .12 }); for (const e of [0, 1]) { const z = e ? .01 : -TH - .01, k = i % 6 + 1, D = { 1: [[0, 0]], 2: [[-1, 1], [1, -1]], 3: [[-1, 1], [0, 0], [1, -1]], 4: [[-1, 1], [1, 1], [-1, -1], [1, -1]], 5: [[-1, 1], [1, 1], [0, 0], [-1, -1], [1, -1]], 6: [[-1, 1], [1, 1], [-1, 0], [1, 0], [-1, -1], [1, -1]] }[k]; for (const [a, b] of D) p.cyl(a * .36, 1.1 + b * .55, z - .02, .17, .04, s, { rx: PI / 2, seg: 10, flat: 1 }); } };
  // tấm trước ngả được tới đâu khi tấm sau đang ngả góc f (độ): đo một lần rồi tra bảng
  const LEAN = (() => {
    const hit = (a, f) => { const ca = cos(a), sa = sin(a), cf = cos(f), sf = sin(f), tx = H * sa - GAP, ty = H * ca, lx = tx * cf - ty * sf, ly = tx * sf + ty * cf; if (lx > -TH && ly > 0 && ly < H) return true; for (const yy of [0, H]) { const qx = GAP - TH * cf + yy * sf, qy = TH * sf + yy * cf, mx = qx * ca - qy * sa, my = qx * sa + qy * ca; if (mx < 0 && my > 0 && my < H) return true; } return false; };
    return Array.from({ length: 91 }, (_, d) => { const f = d * PI / 180; let a = 0; while (a < PI / 2 && !hit(a + .004, f)) a += .004; return a; });
  })();
  const lean = f => { const d = clamp(f * 180 / PI, 0, 89.99), i = Math.floor(d); return lerp(LEAN[i], LEAN[i + 1], d - i); };
  const lane = s => { const A = 13.6, r = 2.75, K = PI * r; if (s < A) return { x: -7.6 + s, z: 2.4, ry: PI / 2 }; if (s < A + K) { const a = (s - A) / r; return { x: 6 + sin(a) * r, z: 2.4 + r - cos(a) * r, ry: PI / 2 - a }; } return { x: 6 - (s - A - K), z: 2.4 + 2 * r, ry: -PI / 2 }; };
  C.toy({
    id: 'build2', block: 'build', at: [-8.9, -3.2], icon: '🧱', name: 'Domino khổng lồ', r: 3.6, lines: () => [...V2, ...E2],
    build(p) {                                                                                                               // khay domino mẫu
      p.soft(0, 0, -.6, 3, .3, 1.3, INK, { b: .1 }); p.solid(0, -.6, 3, 1.3); [[-1.05, CORAL, 0], [-.35, SUN, 0], [.35, TEAL, 0]].forEach(([x, c], i) => p.at(x, .3, -.6, PI / 2, q => q.at(0, 0, .2, 0, k => domino(c, i + 1)(k), .8)));
      p.at(1, .3, -.6, 0, q => { q.box(-.1, 0, 0, .33, 1.72, 1.16, GRAPE, { rz: -.42 + .84 }); });
    },
    async run(m, y) {
      const L = G.KID === 'bean' ? E2 : V2, B = C.blocks.build, P = C.player, rest = waits(m); kids(m); const pop = confetti(m, 48);
      m.freeze(true); const shot = { x: B.x - .6, z: B.z + 5, y: .8, yaw: 0, dist: 21.5, pitch: .6 }; m.shot(shot);
      const off = Math.floor(rnd(0, 8)), pcs = Array.from({ length: NP }, (_, i) => { const q = lane(i * GAP), r = m.prop(domino(ALL[(i + off) % 8], i + off), B.x + q.x, 0, B.z + q.z, { shadow: false }); Object.assign(r, q, { up: 0, a: 0, X: B.x + q.x, Z: B.z + q.z }); r.g.rotation.order = 'YXZ'; r.g.visible = false; return r; });
      // bập bênh và bạn ngồi trên đó
      const EX = B.x - 7.7, EZ = B.z + 7.9, S = { a: -.27, up: 0, star: 0, t: C.now, k: 0 }, who = pick(['star', 'sun', 'heart']);
      const base = m.prop(p => { p.roof(0, 0, 0, 1.1, .62, 1.1, INK); }, EX, 0, EZ, { shadow: false }), plank = m.prop(p => { p.soft(0, 0, 0, 3.5, .18, 1.2, WOOD, { b: .06 }); p.cyl(1.35, .18, 0, .42, .08, CORAL, { seg: 14 }); p.cyl(-1.3, .18, 0, .5, .1, TEAL, { seg: 14 }); }, EX, .55, EZ, { shadow: false });
      const bud = m.prop(p => {
        if (who === 'star') { const s = new p.T.Shape(); for (let i = 0; i < 10; i++) { const r = i % 2 ? .52 : 1, a = i * PI / 5; s[i ? 'lineTo' : 'moveTo'](sin(a) * r, cos(a) * r); } const g = new p.T.ExtrudeGeometry(s, { depth: .3, bevelEnabled: true, bevelThickness: .1, bevelSize: .1, bevelSegments: 2 }).translate(0, 0, -.15); p.raw(g, 0, 0, 0, .85, .85, 1, '#ffd23f', { flat: 1 }); face(p, .12, .27, 1); }
        else if (who === 'sun') { for (let i = 0; i < 10; i++) p.cone(sin(i * PI / 5) * .62, cos(i * PI / 5) * .62, 0, .2, .42, PEACH, { seg: 5, rz: -i * PI / 5 }); p.ball(0, 0, 0, .68, SUN, { seg: 14, sz: .7 }); face(p, .12, .48, 1); }
        else { for (const s of [-1, 1]) p.ball(s * .33, .22, 0, .5, PINK, { seg: 12, sz: .7 }); p.raw(new p.T.ConeGeometry(.76, 1, 16).rotateX(PI), 0, -.38, 0, 1, 1, .46, PINK); face(p, .16, .4, 1); }
      }, EX - 1.3, 1, EZ, { shadow: false }); bud.g.rotation.order = 'YXZ';
      // khối domino đầu đẩy, các khối phía sau tựa theo (đúng hình học), chạy mỗi hình
      let front = -1, fa = 0;
      loop(m, t => {
        const dt = clamp(t - S.t, 0, .05); S.t = t;
        if (front >= 0) {
          const lastOne = front === NP - 1, lim = lastOne ? 1.36 : LEAN[0]; fa = Math.min(lim, fa + dt * (lastOne ? 2.6 + fa * 2 : 1.35 + fa * 3.4)); if (front === 0) fa = Math.min(fa, lim);
          if (!lastOne && fa >= lim) { front++; fa = .001; tick(front); }
          for (let i = front, f = fa; i >= 0; i--) { pcs[i].a = f; f = lean(f); }
        }
        pcs.forEach((r, i) => { const u = r.up; r.g.visible = u > .01; if (!r.g.visible) return; const f = Math.min(1, u), b = r.bump ? sin((t - r.bump) * 18) * Math.exp(-(t - r.bump) * 7) * .25 : 0; r.g.position.set(r.X, .24 + (1 - f) * (1 - f) * 3.2, r.Z); r.g.scale.set(Math.min(1, u * 3) * (1 - b * .4), Math.min(1, u * 3) * (1 + b), Math.min(1, u * 3)); r.g.rotation.set(r.a, r.ry, 0); });
        const L0 = pcs[NP - 1].a; if (S.hit == null) { S.a = -.27; if (front === NP - 1 && L0 > .98) { S.hit = t; launch(); } } else if (S.k < 2) S.a = lerp(-.27, .27, smooth((t - S.hit) / .16)) + (t - S.hit < 1.2 ? sin((t - S.hit) * 22) * Math.exp(-(t - S.hit) * 5) * .08 : 0);
        base.g.scale.setScalar(Math.max(.001, S.up)); plank.g.scale.setScalar(Math.max(.001, S.up)); plank.g.rotation.z = -S.a;
        if (S.hit == null) { bud.g.scale.setScalar(Math.max(.001, S.up)); bud.g.position.set(EX - 1.3 * cos(S.a), .69 + .18 + 1.3 * sin(S.a) + .85 + Math.abs(sin(t * 4)) * .1, EZ); bud.g.rotation.z = sin(t * 3) * .12; }
      });
      const twinkle = [0, 0, 4, 4, 5, 5, 4, 3, 3, 2, 2, 1, 1, 0, 4, 4, 3, 3, 2, 2, 1, 4, 4, 3, 3, 2, 1], tune = pick([twinkle.map(k => [523, 587, 659, 698, 784, 880][k]), Array.from({ length: NP }, (_, i) => [392, 440, 523, 587, 659, 784, 880, 1047, 880, 784, 659, 587, 523, 440][i % 14])]);
      const tick = i => { note(tune[i], .3, 'triangle', .26); noise(.05, 1800, .12); };
      const launch = () => { note(196, .5, 'sine', .3, 1175); noise(.25, 500, .2); S.fly = C.now; };

      // dựng: chạm một cái mọc ba tấm, không chạm thì tự mọc từng tấm
      C.pal.spot = { x: B.x - 9, z: B.z + 5 }; let made = 0; const add = n => { for (let i = 0; i < n && made < NP; i++) { const r = pcs[made++], k = made; rest(i * .07).then(() => { note(tune[k - 1] / 2, .16, 'triangle', .18); return m.tween(260, u => { r.up = u; }); }).then(() => { r.up = 1; r.bump = C.now; }).catch(() => {}); } };
      m.say(L[0]).catch(() => {}); m.tween(500, u => { S.up = u; }).catch(() => {}); await m.walk(B.x - 9.15, B.z + 2.4); P.yaw = PI / 2; C.pal.yaw = PI / 2; taps(m, () => { if (made < NP) add(3); });
      while (made < NP) { add(1); await rest(.21); } await rest(.6);
      // đẩy
      P.yaw = PI / 2; await m.say(L[1]); P.anim = 'carry'; await m.tween(260, u => { P.x = B.x - 9.15 + u * .45; }); G.sfx('pop'); front = 0; fa = .02; tick(0); await rest(.25); P.anim = 'idle';
      // hai bé chạy theo ở lối giữa; máy quay bám tấm đang đổ
      const cam = () => { const q = pcs[Math.max(0, front)]; shot.x = B.x + q.x * .62; shot.z = B.z + 5.1; }; loop(m, () => { if (front >= 0 && !S.fly) cam(); }); shot.dist = 17.5; shot.pitch = .82;
      const run = (async () => { C.pal.spot = { x: B.x + 2, z: B.z + 5.1 }; await m.walk(B.x - 9, B.z + 4.8); await m.walk(B.x + 3.3, B.z + 4.4); while (front < 15) await m.nap(16); C.pal.spot = { x: B.x - 2.2, z: B.z + 4.9 }; await m.walk(B.x - 4, B.z + 4.7); })(); run.catch(() => {});
      while (!S.fly) await m.nap(16);
      // bạn sao bay lên, nổ thành hoa giấy rồi thả dù xuống
      Object.assign(shot, { x: B.x - 4.4, z: B.z + 5, y: 5.6, dist: 21, pitch: .16 }); const p0 = bud.g.position.clone(), TOPY = 9.6;
      await m.tween(1200, u => { const e = 1 - (1 - u) * (1 - u); bud.g.position.set(lerp(p0.x, B.x - 4.2, u), lerp(p0.y, TOPY, e), lerp(p0.z, B.z + 4.4, u)); bud.g.rotation.z = -u * 4 * PI; bud.g.scale.setScalar(1 + u * .7); });
      await run; P.yaw = C.pal.yaw = 0; P.anim = C.pal.anim = 'cheer'; G.sfx('win'); bud.g.rotation.z = 0; for (let i = 0; i < 3; i++) rest(i * .45).then(() => { pop(bud.g.position.x, bud.g.position.y, bud.g.position.z + .3, 16, 6.5); note([784, 988, 1175][i], .4, 'triangle', .2); }).catch(() => {});
      m.say(L[2]).catch(() => {}); { const t0 = C.now; await m.tween(2600, u => { const t = C.now - t0; bud.g.position.y = lerp(TOPY, 5.2, u); bud.g.position.x = B.x - 4.2 + sin(t * 2.4) * .5; bud.g.rotation.z = sin(t * 5) * .2; bud.g.scale.setScalar(1.7 + Math.abs(sin(t * 6)) * .18); }); }
      // domino bật dậy một lượt rồi biến mất
      front = -1; const a0 = pcs.map(r => r.a), s0 = bud.g.scale.x; shot.y = 1.6; shot.dist = 20; shot.pitch = .7; await m.tween(1000, u => { pcs.forEach((r, i) => { r.a = a0[i] * (1 - smooth(u * 2 - (NP - i) / NP)); }); bud.g.scale.setScalar(Math.max(.001, s0 * (1 - u))); });
      G.sfx('star'); S.k = 2; await m.tween(650, u => { S.up = 1 - u; pcs.forEach((r, i) => { r.up = 1 - smooth(u * 2 - i / NP); }); }); P.anim = 'idle'; C.pal.anim = null;
    },
  });
})();

