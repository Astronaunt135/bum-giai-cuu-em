// ===== Vùng ngoài phố: 8 vùng rộng bao quanh 25 khu, nối bằng đường vành đai. Mỗi vùng chia mảnh, dựng dần khi bé tới gần =====
(function () {
  const C = window.G.CITY, W = C.W, PI = Math.PI, hyp = Math.hypot, H0 = C.H0, H = C.HALF, D = H - H0, M = (H + H0) / 2, RW = C.RV = 14;
  // tên vùng, hướng (sx, sz), màu đất. Bắc là z âm.
  const DS = { vinh: ['Vịnh Biển Xanh', '🌊', 0, 1, '#f7e2ab'], dao: ['Đảo Kho Báu', '🏝️', 1, 1, '#f3dc9c'], khunglong: ['Thung Lũng Khủng Long', '🦕', 1, 0, '#b9d676'], tuyet: ['Núi Tuyết', '⛄', 1, -1, '#eef6ff'], lang: ['Làng Quê', '🌾', 0, -1, '#a9d86a'], rung: ['Rừng Cổ Thụ', '🌳', -1, -1, '#79bf5f'], thac: ['Hồ và Thác Nước', '💦', -1, 0, '#93d889'], thaonguyen: ['Thảo Nguyên', '🦒', -1, 1, '#e3cf7a'] };
  C.VUNG = {}; for (const [id, [name, icon, sx, sz, ground]] of Object.entries(DS)) {
    const x = sx * M, z = sz * M, w = sx ? D : 2 * H0, d = sz ? D : 2 * H0, nx = Math.round(w / 44), nz = Math.round(d / 44);
    C.VUNG[id] = { id, name, icon, sx, sz, x, z, w, d, nx, nz, tw: w / nx, td: d / nz, ground, hub: sx ? [sx * 22, 0] : [0, sz * 22], manh: [], tiles: [], vung: true };
  }
  // C.vung({ id, manh: [[i, j, p => vẽ], …], ground? }): toạ độ tính từ TÂM vùng; mảnh (i, j) đếm từ góc tây bắc
  C.vung = d => { const v = C.VUNG[d.id]; if (!v) throw new Error('Không có vùng ' + d.id); for (const [i, j] of d.manh) if (!(i >= 0 && j >= 0 && i < v.nx && j < v.nz)) throw new Error(`Vùng ${d.id}: không có mảnh ${i},${j}`); if (d.ground) v.ground = d.ground; v.manh.push(...d.manh); };
  C.noi = id => C.blocks[id] || C.VUNG[id];                             // khu trong phố hoặc vùng ngoài
  C.vungAt = (x, z) => (Math.abs(x) <= H0 && Math.abs(z) <= H0 ? null : Object.values(C.VUNG).find(v => Math.abs(x - v.x) <= v.w / 2 && Math.abs(z - v.z) <= v.d / 2) || null);

  // đường: vành đai vuông ở cách tâm M, tám đường nối ra từ phố. [x0, x1, z0, z1]
  const R = RW / 2, roads = C.roads = []; for (const s of [-1, 1]) {
    roads.push([-M - R, M + R, s * M - R, s * M + R], [s * M - R, s * M + R, -M - R, M + R]);
    for (const t of [-72, 72]) roads.push([t - 6, t + 6, Math.min(s * H0, s * M), Math.max(s * H0, s * M)], [Math.min(s * H0, s * M), Math.max(s * H0, s * M), t - 6, t + 6]);
  }
  const trong = C.onRoad; C.onRoad = (x, z) => (Math.abs(x) <= H0 && Math.abs(z) <= H0 ? trong(x, z) : roads.some(r => x > r[0] && x < r[1] && z > r[2] && z < r[3]));

  C.datVung = p => {                                                   // nền và đường, gọi một lần lúc dựng phố
    for (const v of Object.values(C.VUNG)) p.slab(v.x, v.z, v.w, v.d, v.ground, .1);
    for (const r of roads) p.slab((r[0] + r[1]) / 2, (r[2] + r[3]) / 2, r[1] - r[0], r[3] - r[2], '#70798c', .14);
    for (const s of [-1, 1]) { for (let a = -M + 12; a < M - 8; a += 8) { p.slab(a, s * M, 3.4, .35, '#fff6cf', .155); p.slab(s * M, a, .35, 3.4, '#fff6cf', .155); } for (const t of [-72, 72]) for (let a = H0 + 5; a < M - 9; a += 8) { p.slab(t, s * a, .3, 3.4, '#fff6cf', .155); p.slab(s * a, t, 3.4, .3, '#fff6cf', .155); } }
    for (const v of Object.values(C.VUNG)) { const [hx, hz] = v.hub; p.disc(v.x + hx + v.sx * 2, v.z + hz + v.sz * 2, 15, '#efe2c8', .13, { seg: 32 }); }
  };
  C.duongVanh = () => { const a = M - 3.4, b = M + 3.4; return [[{ x: a, z: -a }, { x: a, z: a }, { x: -a, z: a }, { x: -a, z: -a }], [{ x: b, z: b }, { x: b, z: -b }, { x: -b, z: -b }, { x: -b, z: b }]]; };

  // ---------- dựng dần: mỗi lượt một mảnh, gần nhất trước
  let hang = null, den = 0; const XA = 185;
  function xep() { hang = []; for (const v of Object.values(C.VUNG)) for (let i = 0; i < v.nx; i++) for (let j = 0; j < v.nz; j++) { const ve = v.manh.filter(m => m[0] === i && m[1] === j).map(m => m[2]); if (ve.length) { const t = { v, i, j, ve, x: v.x - v.w / 2 + (i + .5) * v.tw, z: v.z - v.d / 2 + (j + .5) * v.td, r: hyp(v.tw, v.td) / 2 }; v.tiles.push(t); hang.push(t); } } }
  function dung(t) {
    hang.splice(hang.indexOf(t), 1); const p = new C.Paint(); for (const f of t.ve) try { f(p); } catch (e) { console.error(`Vùng ${t.v.id} mảnh ${t.i},${t.j}`, e); }
    t.tris = p.tris; t.all = p.all; t.parts = p.parts; t.solids = p.solids; t.g = p.mesh(); t.g.position.set(t.v.x, .13, t.v.z); C.scene.add(t.g); const them = p.solids.map(s => (s.r ? { ...s, x: s.x + t.v.x, z: s.z + t.v.z } : { ...s, x0: s.x0 + t.v.x, x1: s.x1 + t.v.x, z0: s.z0 + t.v.z, z1: s.z1 + t.v.z }));
    them.forEach(C.addSolid); C.bakeThem(them);
  }
  C.dungVung = (x, z, r = 70) => { if (!hang) xep(); for (const t of [...hang]) if (hyp(t.x - x, t.z - z) < r + t.r) dung(t); };          // dựng ngay quanh một điểm (trước khi đưa bé tới)
  C.dungHet = id => { if (!hang) xep(); for (const t of [...hang]) if (!id || t.v.id === id) dung(t); };
  C.vungTick = (now, dt) => {
    if (!hang) xep(); const x = C.view.x, z = C.view.z;
    if (hang.length && now > den && !C.in) { den = now + (C.busy ? .25 : .08); let b = null, bd = 1e9; for (const t of hang) { const d = hyp(t.x - x, t.z - z); if (d < bd) { bd = d; b = t; } } if (b && bd < XA) dung(b); }
    for (const v of Object.values(C.VUNG)) for (const t of v.tiles) if (t.g) { const d = hyp(t.x - x, t.z - z); t.g.visible = d < 135 + t.r && !C.in; if (d < 62) for (const a of t.parts) a.tick && a.tick(a.g, now, dt); }
  };
})();


// ===== Quái nghịch ngợm trong nhiệm vụ của phố: 3 tim. Đúng thì hai bé tung chưởng, sai thì quái ném kẹo dẻo, mất một tim và một sao =====
// Bật cho nhiệm vụ có thay: 'ch_…' hoặc có `quai`. quai: p => vẽ quái (chân ở gốc, cao chừng 2,4, mặt hướng nam); không có thì khung tự vẽ. Hết tim: quái cười, đủ lại 3 tim, làm lại từ câu đang dở.
(function () {
  const G = window.G, C = G.CITY, W = C.W, P = C.player, PI = Math.PI, hyp = Math.hypot, MAX = 3;
  const THUA = ['Ôi! Bạn quái trêu thắng rồi!', 'Mình nghe kỹ, nghĩ kỹ rồi mới chạm nhé. Thử lại nào!'];      // đã có giọng từ trận đánh cũ
  C.quaiLines = () => THUA;
  C.coQuai = d => G.KID === 'bum' && !d.old && (!!d.quai || [].concat(d.thay || []).some(t => /^ch_/.test(t)));
  const MAU = [['#c4adff', '#7ae0ff'], ['#8fcaff', '#ff9f43'], ['#ffb3cf', '#ffd23f'], ['#a8e6a1', '#ff7aa2'], ['#ffd36b', '#3fa9f5']];
  const ve = (p, k) => { const [a, b] = MAU[k % 5]; p.ball(0, 1.15, 0, 1.05, a, { seg: 16, sy: 1.05 }); for (const s of [-1, 1]) { p.ball(s * .45, .16, .1, .34, a, { seg: 9, sy: .6 }); p.ball(s * 1.05, 1.05, .1, .3, a, { seg: 9 }); p.cone(s * .5, 2, 0, .22, .6, b, { seg: 9, rz: -s * .35 }); p.ball(s * .36, 1.4, .88, .27, '#ffffff', { seg: 12 }); p.ball(s * .34, 1.38, 1.1, .13, '#2b2140', { seg: 9 }); p.ball(s * .66, 1.02, .82, .17, '#ff9fb5', { seg: 8, sy: .6 }); } p.ball(0, .92, .95, .24, '#8a3b5c', { seg: 10, sy: .7, sz: .5 }); p.box(.06, .94, 1.04, .12, .12, .08, '#ffffff'); p.ball(0, .75, .45, .68, '#ffffff', { seg: 12, sy: .75 }); };
  const CSS = '.CQ{position:absolute;left:122px;top:20px;z-index:29;display:flex;gap:6px;background:rgba(255,250,240,.95);border:5px solid #2b2140;border-radius:40px;padding:6px 16px;font-size:42px;line-height:1}.CQ i{font-style:normal;transition:.3s}.CQ i.m{filter:grayscale(1);opacity:.32;transform:scale(.78)}.CQ i.r{animation:CQ-r .6s}@keyframes CQ-r{30%{transform:scale(1.6) rotate(-14deg)}60%{transform:scale(.6) rotate(10deg)}}.CQ-t{position:absolute;left:50%;top:22%;transform:translateX(-50%);z-index:46;background:#fffaf0;border:7px solid #2b2140;border-radius:40px;padding:18px 36px;font-size:44px;font-weight:900;text-align:center;white-space:nowrap;animation:CT-in .45s}.CQ-t div{font-size:66px}';
  C.tranh = m => {
    const d = m.d, T = window.THREE; let tim = MAX, vui = 0, lac = 0, chet = false; const hop = G.el('div', 'CQ'); hop.setAttribute('aria-label', 'Tim');
    if (!document.getElementById('CQ-css')) { const s = G.el('style', '', CSS); s.id = 'CQ-css'; document.head.appendChild(s); }
    const vetim = k => { hop.innerHTML = ''; for (let i = 0; i < MAX; i++) hop.appendChild(G.el('i', (i >= tim ? 'm' : '') + (i === k ? ' r' : ''), '❤️')); }; vetim(-1); C.el.appendChild(hop);
    const q = new C.Paint(); if (typeof d.quai === 'function') d.quai(q); else ve(q, [...d.id].reduce((a, c) => a + c.charCodeAt(0), 0)); const g = q.mesh(); g.visible = false; C.scene.add(g); C.shadow(g, 1.1); const pos = { x: 0, z: 0, on: false, t: 0 };
    const tick = now => {                                                // đứng cạnh sân chơi khi có câu hỏi, ẩn khi bé đang đi đường
      const s = m._san; g.visible = !!s && C.on; if (!s) { pos.on = false; return; } const vuong = (x, z) => W.pads.some(q => !q.off && hyp(q.x - x, q.z - z) < (q.r || 1.6) + 1.7);      // đừng đứng lên trạm
      if (!pos.on || (now > pos.t && (pos.t = now + .4, vuong(pos.x, pos.z)))) { let c = null; for (const [a, b] of [[-8.8, 1.2], [8.8, 1.2], [-8.2, 3.6], [8.2, 3.6], [-10.6, 0], [10.6, 0], [-9.6, -3], [9.6, -3], [-6.5, -8], [6.5, -8], [-11.5, 3], [11.5, 3]]) if (C.free(s.x + a, s.z + b, 1) && !vuong(s.x + a, s.z + b)) { c = [a, b]; break; } if (c || !pos.on) { c = c || [-8.8, 1.2]; pos.x = s.x + c[0]; pos.z = s.z + c[1]; } pos.on = true; }
      const v = Math.max(0, vui - now), l = Math.max(0, lac - now); g.position.set(pos.x, .16 + Math.abs(Math.sin(now * (v ? 9 : 2.6))) * (v ? .9 : .12), pos.z); g.rotation.y = Math.atan2(P.x - pos.x, P.z + 3 - pos.z) + (l ? l * 9 : 0); g.scale.set(1 + (l ? Math.sin(now * 30) * .07 : 0), 1 + Math.sin(now * 2.6) * .03, 1);
    }; W.ticks.add(tick);
    m.clean(() => { chet = true; W.ticks.delete(tick); C.unshadow(g); C.scene.remove(g); g.traverse(o => o.geometry && o.geometry.dispose()); hop.remove(); m._san = null; });
    const nem = (tu, den, mau, n) => Promise.all(Array.from({ length: n }, (_, i) => (async () => { const b = m.prop(p => { p.ball(0, 0, 0, .42, mau[i % mau.length], { seg: 10 }); p.ball(.12, .14, .26, .14, '#ffffff', { seg: 6 }); }, tu.x + i * .4, tu.y, tu.z, { sr: .5 }); await b.move(den.x, den.y, den.z, 380 + i * 110, 2.2); b.remove(); })()));
    const o = c => ({ x: c.x, y: 1.3, z: c.z }), noi = () => pos.on && g.visible;
    return {
      get tim() { return tim; },
      async trung() { if (!noi()) return; G.sfx('pop'); await nem(o(P), o(pos), ['#ffd23f', '#7ae0ff', '#ff9fd0'], 3); lac = C.now + .7; G.sfx('star'); },
      async truot() {
        G.state.stars = Math.max(0, G.state.stars - 1); G.save(); document.dispatchEvent(new CustomEvent('g-stars')); vui = C.now + 1;
        if (noi()) { await nem(o(pos), o(P), ['#ff7ac0', '#b48cff'], 1); if (chet) return; P.hop = 1; } G.sfx('pop'); tim--; vetim(tim);
      },
      async het() {                                                      // hết tim: không mất gì thêm, làm lại từ câu đang dở với đủ tim
        if (tim > 0) return; vui = C.now + 4; const b = G.el('div', 'CQ-t', '<div>😜 🍬</div>Bạn quái trêu thắng rồi!'); C.el.appendChild(b); m.clean(() => b.remove()); try { await m.say(THUA); await m.nap(300); } finally { b.remove(); } tim = MAX; vetim(-1); G.sfx('star'); return true;
      },
    };
  };
})();


// Khu Thủy Cung: cá voi khổng lồ trên nóc phun nước, hai bể kính có cá bơi
(function () {
  const C = G.CITY, PI = Math.PI, INK = '#2b2140';
  // cá nhỏ, đầu hướng +x
  const fish = (p, x, y, z, ry, s, col, fin, band) => p.at(x, y, z, ry, q => {
    q.ball(0, 0, 0, .5, col, { sy: .74, sz: .5, seg: 7 }); if (band) q.ball(.06, 0, 0, .2, band, { sy: 1.86, sz: 1.34, seg: 5 });
    q.cone(-.86, 0, 0, .36, .5, fin, { rz: -PI / 2, seg: 4 }); q.cone(-.05, .28, 0, .22, .34, fin, { seg: 4, rz: .5 });
    for (const k of [-1, 1]) { q.ball(.3, .09, k * .17, .11, '#ffffff', { seg: 5 }); q.box(.34, .05, k * .27, .09, .09, .04, INK); }
  }, s);
  const star = (p, x, y, z, r, col) => { p.cyl(x, y - .06, z, r * .42, .14, col, { r2: r * .3, seg: 5 }); for (let i = 0; i < 5; i++) { const a = i * 1.2566; p.cone(x + Math.cos(a) * r * .22, y, z - Math.sin(a) * r * .22, r * .26, r * .85, col, { ry: a, rz: -PI / 2, seg: 4 }); } };
  const turtle = (p, x, y, z, ry, s) => p.at(x, y, z, ry, q => {
    q.ball(0, 0, 0, .8, '#3fa66b', { sy: .55, sz: .85, seg: 9 }); q.cyl(0, -.14, 0, .88, .14, '#f2dc8f', { r2: .8, seg: 9 }); q.cyl(0, .36, 0, .26, .1, '#8fe09a', { r2: .2, seg: 6 }); for (let i = 0; i < 4; i++) q.cyl(Math.cos(i * 1.57 + .8) * .44, .24, Math.sin(i * 1.57 + .8) * .4, .17, .1, '#8fe09a', { r2: .13, seg: 5 });
    q.ball(1, .1, 0, .32, '#a6dc74', { seg: 7 }); for (const k of [-1, 1]) { q.box(1.18, .14, k * .19, .13, .15, .12, INK); q.ball(.45, -.1, k * .85, .5, '#a6dc74', { sy: .2, sz: .45, ry: k * .9, seg: 5 }); q.box(-.65, -.11, k * .6, .5, .1, .24, '#a6dc74', { ry: k * .7 }); }
  }, s);
  const weed = (p, x, z, h, col) => { for (let i = 0; i < h; i++) p.cone(x + (i % 2 ? .09 : -.09), .7 + i * .42, z, .3 - i * .015, .8, col, { rz: i % 2 ? -.28 : .28, seg: 4 }); };
  const coral = (p, x, z, s, col) => { for (const [a, h] of [[-.5, 1], [0, 1.5], [.5, 1.15]]) { p.cyl(x + a * .25 * s, .7, z, .17 * s, h * s, col, { rz: -a * .8, seg: 5 }); p.ball(x + a * (.25 + h * .75) * s, .7 + h * s * .95, z, .25 * s, col, { seg: 5 }); } };
  const penguin = (p, x, z, ry, s, scarf) => { p.post(x, z, .5 * s); p.at(x, 0, z, ry, q => {
    q.ball(0, .85, 0, .6, '#33415f', { sy: 1.3, seg: 9 }); q.ball(0, .8, .3, .45, '#ffffff', { sy: 1.25, sz: .8, seg: 7 }); q.ball(0, 1.72, 0, .46, '#33415f', { seg: 8 }); q.ball(0, 1.68, .2, .36, '#ffffff', { sy: .82, seg: 7 });
    for (const k of [-1, 1]) { q.box(k * .16, 1.7, .5, .12, .15, .05, INK); q.box(k * .62, .55, 0, .13, .75, .42, '#33415f', { rz: k * .42 }); q.box(k * .24, 0, .3, .32, .14, .55, '#ff9f43'); }
    q.cone(0, 1.6, .48, .13, .32, '#ff9f43', { rx: PI / 2, seg: 5 }); q.cyl(0, 1.24, 0, .52, .2, scarf, { r2: .47, seg: 9 }); q.box(.24, .78, .62, .2, .52, .08, scarf, { rz: .15 });
  }, s); };
  const jelly = (p, x, z, col, hi) => { p.cyl(x, 0, z, .14, 2.7, '#ffffff', { seg: 5 }); p.cyl(x, 0, z, .42, .25, '#4fb9d8', { seg: 8 }); p.post(x, z, .4); for (let i = 0; i < 6; i++) { const a = i * PI / 3; p.cyl(x + Math.cos(a) * .5, 1.75 + (i % 2) * .3, z + Math.sin(a) * .5, .05, 1.3, hi, { r2: .15, seg: 4 }); } p.ball(x, 3.1, z, .85, col, { sy: .82, top: hi, seg: 9 }); for (const k of [-1, 1]) p.box(x + k * .27, 2.98, z + .72, .14, .2, .1, INK); };
  const palm = (p, x, z, s, k) => { p.post(x, z, .45); p.cyl(x, 0, z, .3 * s, 4.1 * s, '#b58350', { r2: .19 * s, seg: 6 }); for (let i = 0; i < 5; i++) p.ball(x + Math.cos(i * 1.257 + k) * 1.05 * s, 4 * s, z + Math.sin(i * 1.257 + k) * 1.05 * s, 1.2 * s, i % 2 ? '#57b84a' : '#6cc95a', { sy: .16, sz: .4, ry: -i * 1.257 - k, rz: -.3, seg: 5 }); };

  // ô cửa tròn vẽ phẳng cho mặt sau nhà (không tốn tam giác)
  const portSvg = (c, a, b) => `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="49" fill="${c}"/><circle cx="50" cy="50" r="38" fill="${a}"/><path d="M14 62A38 38 0 0 1 62 14Z" fill="${b}"/></svg>`;

  C.block({ id: 'aqua', at: [0, 1], name: 'Thủy Cung', icon: '🐠', ground: '#f4e3b9', high: 15.5,
    build(p) {
      const F = -5.6, B = -15.6, W1 = '#e9fbff', TEAL = '#1fa7b8', CORAL = '#ff7a6b';
      // nền: sóng nước lát gạch
      p.slab(0, -4.4, 23.6, 3.4, '#8edbe8', .05); for (let i = 0; i < 9; i++) p.disc(-10.48 + i * 2.62, -2.75, 1.31, '#8edbe8', .07, { seg: 8 });
      for (const [x, z] of [[-7.5, 4], [7.5, 11]]) { p.disc(x, z, 1.6, '#c9edf0', .055, { seg: 12 }); p.disc(x, z, 1.15, '#f4e3b9', .075, { seg: 10 }); p.disc(x, z, .65, '#c9edf0', .095, { seg: 7 }); }
      // nhà: tường sau, trụ, hai bể sâu, cổng
      p.solid(0, (F + B) / 2, 21.8, F - B); p.box(0, 0, (F + B) / 2, 22.2, .3, F - B + .5, '#cfc6b8');
      p.box(0, 0, -12.9, 21.6, 5.9, 5.4, W1); for (const s of [-1, 1]) p.box(s * 10.45, 0, -7.9, .7, 5.9, 4.6, W1);
      p.box(0, 0, -7.9, 5.6, 5.9, 4.6, W1); p.box(0, 4.7, -7.9, 21.6, 1.2, 4.6, W1);
      for (const s of [-1, 1]) {
        const x = s * 6.45; p.box(x, .7, -10.15, 7.3, 4, .1, '#0b69b8', { top: '#46c3f2', flat: 1 }); for (const k of [-1, 1]) p.box(x + k * 3.58, .7, -7.9, .1, 4, 4.4, '#1480c6', { top: '#58cdf5', flat: 1 });
        p.box(x, 0, -7.98, 7.3, .72, 4.3, '#ffe2a0', { flat: 1 }); p.box(x, 4.62, -7.85, 7.3, .1, 4.5, '#bff0ff', { flat: 1 });
        // khung bể, vệt sáng trên kính
        p.box(x, .2, F + .05, 7.9, .55, .5, TEAL, { top: '#35c4d2' }); p.box(x, 4.45, F + .05, 7.9, .5, .5, TEAL, { top: '#35c4d2' }); for (const k of [-1, 1]) p.box(x + k * 3.7, .7, F + .05, .5, 3.8, .5, TEAL);
        for (const [a, w] of [[-2.75, .16], [-2.4, .07]]) p.box(x + a, 3.05, F, w, 1.25, .03, '#e8fbff', { rz: -.5, flat: 1 });
        for (let i = 0; i < 3; i++) p.ball(x + s * 2.7 + (i % 2) * .24, 1.9 + i * .9, -8.6, .11 + (i % 3) * .05, '#d8f7ff', { seg: 4 });
        // tường bên: sóng xanh và cửa sổ tròn
        p.box(s * 10.82, .3, -10.6, .1, 1.1, 9.9, '#7fd6e6'); for (const z of [-8.3, -12.9]) { p.cyl(s * 10.95 + .13, 3.5, z, 1.15, .26, TEAL, { rz: PI / 2, seg: 10 }); p.cyl(s * 11.02 + .13, 3.5, z, .85, .26, '#9be4fa', { rz: PI / 2, seg: 8 }); }
      }
      // bể trái: rạn san hô; bể phải: rương báu, sao biển
      coral(p, -9.2, -7, 1, '#ff6f91'); coral(p, -3.8, -8.6, 1.3, '#ff9f43'); weed(p, -7.6, -9.6, 6, '#2fbf7f'); weed(p, -6.8, -9.7, 4, '#6fdc7a'); star(p, -7.6, .84, -6.5, .5, '#ff8a3d');
      weed(p, 3.6, -9.5, 7, '#2fbf7f'); weed(p, 9.5, -9.4, 5, '#6fdc7a'); weed(p, 8.7, -9.6, 7, '#22a876'); coral(p, 9.2, -7, .9, '#ff6f91');
      p.at(5, .72, -7, .35, q => { q.box(0, 0, 0, 1.5, .7, .9, '#a4602c'); q.box(0, .35, 0, 1.36, .45, .76, '#ffd23f'); q.box(0, .72, -.5, 1.5, .8, .3, '#b8703a', { rx: -.35 }); for (const k of [-1, 1]) q.box(k * .5, -.01, 0, .14, .74, .94, '#ffd23f'); for (let i = 0; i < 4; i++) q.box(-.45 + i * .3, .74, (i % 2) * .2, .24, .24, .24, i % 2 ? '#ff5d7a' : '#fff0a0', { rx: .6, rz: .7 }); });
      // mặt sau: dải sóng, năm ô cửa tròn có bạn biển nhìn ra
      p.box(0, .3, B - .02, 21.4, 1.1, .1, '#7fd6e6'); ['🐠', '🐙', '🐬', '🐢', '🦀'].forEach((e, i) => { const x = (i - 2) * 4.1, y = i % 2 ? 2.2 : 1.9; p.sign(x, y, B - .03, portSvg('#1fa7b8', '#1c86bd', '#46b3e6'), { w: 3, h: 3, board: false, ry: PI }); p.sign(x, y + .55, B - .06, e, { w: 2, h: 2, bg: 'none', board: false, ry: PI }); });
      // cổng vòm vỏ sò
      p.box(0, .1, F + .02, 3.5, 2.6, .12, '#0d5f94', { top: '#1c86bd' }); p.cyl(0, 2.35, F - .03, 1.75, .14, '#1c86bd', { rx: PI / 2, seg: 14 }); p.ring(0, 2.35, F + .1, 1.85, .3, CORAL, { seg: 14 });
      for (const s of [-1, 1]) { p.cyl(s * 1.85, .1, F + .1, .32, 2.3, CORAL, { seg: 8 }); p.box(s * .72, .15, F + .1, 1.3, 2.7, .1, '#9be4fa', { top: '#e2faff' }); p.box(s * .22, 1.1, F + .16, .12, .7, .12, '#ffd23f'); p.ball(s * 1.85, .4, F + .2, .5, '#ffd0c8', { sy: .7, seg: 6 }); }
      p.box(0, 0, F + .9, 4.6, .16, 1.7, '#fff3d6');
      // nóc: hồ nước, riềm sóng
      p.box(0, 5.85, (F + B) / 2, 22.4, .5, F - B + .9, TEAL); p.box(0, 6.3, (F + B) / 2, 21.4, .12, F - B, '#43bfe8', { flat: 1 });
      for (let i = 0; i < 9; i++) p.cyl(-9.96 + i * 2.49, 6.1, F + .25, 1.26, .34, i % 2 ? '#a5ecff' : '#4fcdf2', { rx: PI / 2, seg: 14, flat: 1 }); for (const s of [-1, 1]) p.box(s * 11, 6.1, (F + B) / 2, .5, .75, F - B + 1, '#4fcdf2', { top: '#a5ecff' });
      p.sign(0, 4.95, F + .75, 'THỦY CUNG', { w: 7.4, h: 1.5, bg: '#ffd23f', fg: '#0b5c8f', frame: '#ffffff' });
      // CÁ VOI
      const ry = -.62, SK = '#3f8fe0', DK = '#2f74c4', HI = '#64b2f5';
      p.at(.6, 8.7, -10.4, ry, q => {
        const cx = 1.5, a = 5.1, b = 3.6, c = 4;
        q.ball(cx, 0, 0, a, SK, { ry2: b, sz: c / a, seg: 20, top: HI }); q.ball(-2.6, .25, 0, 4, SK, { ry2: 2.6, sz: .73, seg: 12, top: HI }); q.ball(-5.2, 1, 0, 2.6, SK, { ry2: 1.5, sz: .6, seg: 10, rz: -.45, top: HI });
        q.ball(cx + .1, -1.25, 0, a * 1.0, '#fff6e2', { ry2: b * .84, sz: c * 1.03 / a, seg: 18 });
        const on = (f, e, k = 1) => [cx + a * k * Math.cos(e) * Math.cos(f), b * k * Math.sin(e), c * k * Math.cos(e) * Math.sin(f)];
        // miệng cười: một dải liền
        const lip = f => { let e = .3; for (; e > -1; e -= .005) { const [x, y, z] = on(f, e); if (((x - cx - .1) / a) ** 2 + ((y + 1.25) / (b * .84)) ** 2 + (z / (c * 1.03)) ** 2 < 1) break; } return e; };
        const M = []; for (let i = 0; i <= 14; i++) { const f = -1.26 + i * .18; M.push(on(f, lip(f) + Math.max(0, Math.abs(f) - .75) ** 2 * .75, 1.015)); }
        for (let i = 0; i < 14; i++) { const [x, y, z] = M[i], d = M[i + 1].map((v, k) => v - M[i][k]), L = Math.hypot(...d), h = Math.hypot(d[0], d[2]); q.box(x + d[0] / 2, y + d[1] / 2 - .1, z + d[2] / 2, L * 1.08, .24, .26, '#1f4f8f', { ry: -Math.atan2(d[2], d[0]), rz: Math.atan2(d[1], h) }); }
        for (const s of [-1, 1]) {
          let [x, y, z] = on(s * .72, .32, .94); q.ball(x, y, z, .74, '#ffffff', { seg: 10 }); [x, y, z] = on(s * .69, .32, 1.045); q.ball(x, y, z, .46, INK, { seg: 9 }); [x, y, z] = on(s * .63, .39, 1.135); q.ball(x, y, z, .18, '#ffffff', { seg: 5 });
          [x, y, z] = on(s * 1.1, .2, .98); q.ball(x, y, z, .55, '#ff9fb8', { sy: .7, sz: .45, seg: 7 });
          q.ball(.2, -1.2, s * 4.6, 2, DK, { ry2: .4, sz: .5, ry: s * 1.0, rx: s * .35, seg: 8 });
        }
        for (const [x, y, z, r] of [[-1.2, 2.85, 1.1, .42], [-2.4, 2.65, .5, .3], [-1.7, 2.45, 1.7, .24]]) q.ball(x, y, z, r, '#9fd4fb', { sy: .4, seg: 5 });
        q.cyl(1.4, 3.4, 0, .75, .34, DK, { r2: .55, seg: 10 });
        // vòi nước
        q.part(1.4, 3.6, 0, w => { w.cyl(0, 0, 0, .32, 2.8, '#9fe4ff', { r2: .55, seg: 8, top: '#e6faff' }); w.ball(0, 2.9, 0, .95, '#eafbff', { sy: .6, seg: 8 }); for (let i = 0; i < 7; i++) { const f = i * PI / 3.5; for (let j = 0; j < 3; j++) { const u = .95 + j * .65; w.ball(Math.cos(f) * u, 3.1 + .5 * j - .42 * j * j, Math.sin(f) * u, .46 - j * .09, j % 2 ? '#a9e6ff' : '#dff7ff', { seg: 5 }); } } }, (g, t) => { const k = Math.sin(t * 2.6); g.scale.set(1 + k * .06, 1 + k * .2, 1 + k * .06); g.rotation.y = t * .7; });
        // đuôi vẫy
        q.part(-6.6, 1.9, 0, w => w.at(0, 0, 0, ry, v => { v.ball(-.3, .5, 0, 1.6, SK, { ry2: .75, sz: .5, rz: -.95, seg: 9 }); for (const s of [-1, 1]) v.ball(-1.3, 2, s * 1.35, 1.9, DK, { ry2: .36, sz: .5, ry: s * 1.05, rx: -s * .25, seg: 9, top: '#5aa8f0' }); }), (g, t) => { g.rotation.x = Math.sin(t * 1.8) * .1; g.position.y = 10.6 + Math.sin(t * 1.8) * .18; });
      });
      // cá bơi vòng trong bể
      p.part(-6.45, 0, -7.95, q => { const L = [['#ff8a3d', '#ffd23f', '#ffffff', 1.2, 2.6], ['#ffd23f', '#ff9f43', 0, .9, 1.7], ['#ff5d8f', '#ffb0c8', '#ffe680', 1.05, 3.3], ['#ffd23f', '#3f6fd8', '#3f6fd8', 1, 2.2], ['#b48cff', '#7a55d8', '#ffffff', 1.15, 3]]; L.forEach(([c1, c2, bd, s, y], i) => { const a = i * PI / 2.5; fish(q, Math.cos(a) * 1.72, y, Math.sin(a) * 1.72, PI / 2 - a, s, c1, c2, bd); }); }, (g, t) => { g.rotation.y = t * .55; g.position.y = Math.sin(t * 1.4) * .14; });
      p.part(6.45, 0, -7.95, q => { turtle(q, 0, 2.7, 1.4, PI, 1.1); fish(q, 1.75, 1.9, -.5, 1.9, 1, '#ff5d8f', '#ffd23f', '#ffffff'); fish(q, 0, 3.1, -1.7, 0, 1.2, '#ffd23f', '#ff7a6b', '#ff7a6b'); fish(q, -1.75, 2, -.4, -1.4, 1, '#ff8a3d', '#ffd23f', '#ffffff'); }, (g, t) => { g.rotation.y = -t * .4; g.position.y = Math.sin(t * 1.1) * .16; });
      // sân: chim cánh cụt đón khách, tàu ngầm vàng, hồ chạm tay, đèn sứa
      penguin(p, -3.4, -3.7, .2, 1, CORAL); penguin(p, 3.4, -3.7, -.2, .8, '#7ed957');
      p.at(13.9, 0, -4.4, 0, q => { q.solid(0, 0, 3, 5); for (const z of [-1.3, 1.3]) q.box(0, 0, z, 1.8, .7, .4, '#5b6b80'); q.ball(0, 1.75, 0, 1.3, '#ffc928', { sz: 1.85, seg: 12, top: '#ffe06a' }); q.cyl(0, 2.7, -.2, .75, .95, CORAL, { r2: .62, seg: 9 }); q.cyl(.1, 3.6, -.3, .1, .8, '#5b6b80', { seg: 5 }); q.box(.1, 4.3, -.12, .24, .24, .55, '#5b6b80'); q.cyl(0, 1.85, 1.95, .75, .3, '#ffffff', { rx: PI / 2, r2: .62, seg: 12 }); q.ball(0, 1.85, 2.15, .52, '#7bdcf5', { sz: .5, seg: 7 }); for (const z of [-.85, .65]) for (const s of [-1, 1]) { q.cyl(s * 1.18 + .15, 1.95, z, .46, .3, '#ffffff', { rz: PI / 2, seg: 9 }); q.cyl(s * 1.24 + .15, 1.95, z, .31, .3, '#7bdcf5', { rz: PI / 2, seg: 8 }); } for (const s of [-1, 1]) q.box(s * .5, 1.75 - .5, -2.4, .16, 1, .5, CORAL, { rz: s * .78 }), q.box(s * .5, 1.75, -2.4, .16, 1, .5, CORAL, { rz: -s * .78 }); });
      p.at(-13.9, 0, 2.5, 0, q => { q.cyl(0, 0, 0, 2, .75, '#ffffff', { solid: true, r2: 1.9, seg: 12 }); q.cyl(0, .72, 0, 1.62, .08, '#5fd0f0', { seg: 12, flat: 1 }); turtle(q, .3, .94, -.45, -.6, .66); star(q, -.8, .86, .75, .55, '#ff8a3d'); });
      jelly(p, -15.2, 14.8, '#a48cf5', '#dcd0ff'); jelly(p, 15.2, 14.8, '#ff8fc0', '#ffd0e6');
      p.bench(-14.6, 7.6, PI / 2); palm(p, -13.8, -7, 1.25, 0); palm(p, 14.4, -9.6, 1.25, .5);
    } });
})();


// Khu Xưởng Vẽ: mái nhà đổ bảy màu sơn, trên nóc là bảng màu biết cười và cây cọ khổng lồ, tường tranh cầu vồng, vòi sơn chảy
(function () {
  const C = G.CITY, PI = Math.PI, cos = Math.cos, sin = Math.sin;
  const RB = ['#ff5d6c', '#ff9f43', '#ffd23f', '#63c95a', '#3fb4f0', '#6a7be8', '#b47cf0'], CREAM = '#fffaf0', WOOD = '#e9b06a', DARK = '#8a5a34', INK = '#3a2a4d', GOLD = '#ffc63d', TIN = '#d5dfeb', CORAL = '#ff7a6b';
  const geo = {}, own = (k, f) => geo[k] || (geo[k] = f(window.THREE));
  const flat = (p, x, y, z, r, color, n = 10, k = 1) => p.raw(own('flat' + n, T => new T.CircleGeometry(1, n).rotateX(-PI / 2)), x, y, z, r, 1, r * k, color, { flat: 1 });
  const face = (p, x, y, z, r, color, o = {}) => p.raw(own('face', T => new T.CircleGeometry(1, 12)), x, y, z, r, r * (o.sy || 1), 1, color, { flat: 1, ...o });
  const dot = (p, x, y, z, r, color, sy = 1, sz = 1, o = {}) => p.raw(own('dot', T => new T.SphereGeometry(1, 6, 4)), x, y, z, r, r * sy, r * sz, color, o), mid = (p, x, y, z, r, color, sy = 1, sz = 1, o = {}) => p.raw(own('mid', T => new T.SphereGeometry(1, 9, 6)), x, y, z, r, r * sy, r * sz, color, o);
  const rim = (p, x, y, z, r, h, color, seg = 12) => p.cyl(x, y, z, r, h, color, { seg, open: 1 });
  const dome = (p, x, y, z, r, color, sy = 1, sz = .5) => p.raw(own('dome', T => new T.SphereGeometry(1, 11, 3, 0, 2 * PI, 0, PI / 2).rotateX(PI / 2)), x, y, z, r, r * sy, r * sz, color);   // nửa quả cầu lồi ra phía nam
  // vệt sơn bắn: một vũng to, mấy giọt tròn quanh; put(dx, dy, r) vẽ từng giọt
  const splat = (put, r) => { put(0, 0, r); for (let i = 0; i < 6; i++) { const a = i * 1.05 + r, d = r * (1.02 + (i % 3) * .2); put(cos(a) * d, sin(a) * d, r * (.34 - (i % 3) * .09)); } };
  const ground = (p, x, z, r, c, y = .06) => { let k = 0; splat((a, b, q) => flat(p, x + a, y + (k++ ? 0 : .012), z + b, q, c, q > .4 ? 16 : 6), r); };
  // giọt sơn chảy dọc tường: phồng ở giữa, thon hai bên; (nx, nz) là hướng tường
  const drop = (p, x, z, nx, nz, w, y, len, fat, color) => {
    const T = p.T, P = [], I = [], S = 4;
    for (let i = 0; i <= S; i++) { const v = i / S * 2 - 1, d = 1 - v ** 4, L = len * (.12 + d * .88), o = fat * (.35 + d * .65), a = x + nz * v * w / 2, b = z - nx * v * w / 2; P.push(a - nx * .1, y, b - nz * .1, a + nx * o, y - L * .55, b + nz * o, a, y - L, b); if (i < S) for (let j = 0; j < 2; j++) { const q = i * 3 + j; I.push(q, q + 1, q + 3, q + 1, q + 4, q + 3); } }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return p.raw(g, 0, 0, 0, 1, 1, 1, color, { flat: 1 });
  };
  // cọ vẽ đứng, chân cán ở gốc, cao chừng 15.6
  const brush = (q, paint, handle) => {
    q.cyl(0, -3, 0, .28, 9, handle, { r2: .62, seg: 9 }); q.cyl(0, 6, 0, .62, 4.3, handle, { r2: .46, seg: 9, open: 1 }); rim(q, 0, -1.6, 0, .36, .6, CREAM, 9);
    q.cyl(0, 10.2, 0, .6, 1.9, TIN, { r2: .92, seg: 12, open: 1 }); for (const y of [10.45, 11.5]) rim(q, 0, y, 0, .74 + (y - 10.45) * .17, .22, '#aab9cb');
    q.cyl(0, 12.05, 0, .88, 1.1, '#f6dcae', { r2: 1.2, seg: 12, open: 1 }); q.ball(0, 13.3, 0, 1.28, paint, { seg: 12, sy: .95 }); q.cone(0, 13.6, 0, 1.2, 2.5, paint, { seg: 12, open: 1 });
  };
  const pencil = (p, x, y, z, r, h, c) => { p.cyl(x, y, z, r, h, c, { seg: 6, open: 1 }); p.cone(x, y + h, z, r, r * 2.2, '#f7d9a8', { seg: 6, open: 1 }); p.cone(x, y + h + r * 1.4, z, r * .4, r * .9, c, { seg: 6, open: 1 }); };
  // xô sơn: vỏ thiếc, sơn đầy miệng, một dòng tràn
  const bucket = (p, x, y, z, r, h, c, o = {}) => { p.cyl(x, y, z, r * .86, h, o.tin || TIN, { r2: r, seg: 12, open: 1, solid: o.solid }); rim(p, x, y + h - r * .1, z, r * 1.07, r * .16, CREAM); flat(p, x, y + h + r * .05, z, r * 1.05, c, 12); for (const [a, l] of [[-.4, .75], [.35, .5]]) drop(p, x + sin(a) * r, z + cos(a) * r, sin(a), cos(a), r * .68, y + h + .05, h * l, r * .13, c); };
  // một dải cầu vồng phồng, bỏ mặt sau: (r) bán kính giữa dải, quét từ phải sang trái tới góc a1
  const arc = (T, r, a1) => { const P = [], I = [], n = 16, S = [[.16, -.34], [.17, .4], [.07, .55], [-.07, .55], [-.17, .4], [-.16, -.34]], K = [0, 1, 1, 2, 2, 3, 3, 4, 4, 5]; for (const k of K) for (let i = 0; i <= n; i++) { const a = a1 * i / n, q = r + S[k][0]; P.push(cos(a) * q, sin(a) * q, S[k][1]); } for (let j = 0; j < 5; j++) { if ((j === 0 && r < 3.4) || (j === 4 && r > 1.6)) continue; for (let i = 0; i < n; i++) { const b = j * 2 * (n + 1) + i, c = b + n + 1; I.push(b, b + 1, c, b + 1, c + 1, c); } } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g; };
  // tuýp màu: đuôi dẹt ở y = 0, đầu tròn ở y = 2
  const tubeGeo = () => own('tube', T => { const P = [], I = [], n = 9, S = [[0, .1, 1.25], [.12, .12, 1.25], [.5, .5, 1.12], [1, .86, 1], [1.8, .95, .95], [2, .4, .4]]; for (const [y, a, b] of S) for (let i = 0; i <= n; i++) { const t = i * 2 * PI / n; P.push(cos(t) * b, y, sin(t) * a); } for (let j = 0; j < S.length - 1; j++) for (let i = 0; i < n; i++) { const a = j * (n + 1) + i, b = a + n + 1; I.push(a, b, a + 1, b, b + 1, a + 1); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex([...I]); g.computeVertexNormals(); return g; });

  const PAINTING = '<svg viewBox="0 0 80 100"><rect width="80" height="100" fill="#bfe8ff"/><circle cx="62" cy="18" r="10" fill="#ffd23f"/><path d="M0 62q22-14 42-3t38-6v47H0z" fill="#7fd36c"/><path d="M0 78q30-12 80 2v20H0z" fill="#57b84a"/><g stroke="#3f8f3b" stroke-width="4" fill="none" stroke-linecap="round"><path d="M37 92V52"/><path d="M37 78q-12-1-14-11M37 82q12-2 13-12"/></g><g fill="#ff7aa2"><circle cx="37" cy="27" r="9"/><circle cx="51" cy="36" r="9"/><circle cx="46" cy="52" r="9"/><circle cx="28" cy="52" r="9"/><circle cx="23" cy="36" r="9"/></g><circle cx="37" cy="41" r="10" fill="#ffd23f"/><circle cx="33.500" cy="39" r="1.700" fill="#3a2a4d"/><circle cx="40.500" cy="39" r="1.700" fill="#3a2a4d"/><path d="M33 44q4 4 8 0" stroke="#3a2a4d" stroke-width="1.600" fill="none" stroke-linecap="round"/></svg>';

  C.block({ id: 'art', at: [4, 4], name: 'Xưởng Vẽ', icon: '🎨', ground: '#f7e3c4', high: 19.4,
    build(p) {
      // ---- sân: vệt cọ bảy màu dẫn từ cửa ra phố, vũng sơn nhạt màu
      p.slab(0, -3.4, 24, 4, '#ecd0a6', .05);
      const PALE = ['#ffb7b4', '#ffd0a0', '#ffeaa0', '#bfe8b0', '#b0def5', '#c0c6f3', '#dcc4f5'];
      PALE.forEach((c, i) => { const e = 13.4 + [0, 1.2, .5, 1.7, .8, 1.5, .2][i]; p.slab(-2.4 + i * .8, (e - 5.4) / 2, .82, e + 5.4, c, .075); flat(p, -2.4 + i * .8, .076, e, .41, c, 12); });
      [[-7.6, 3.4, 1.35, 4], [7.8, 5.6, 1.5, 0], [-7, 11.4, 1.2, 2], [7, 12.4, 1.05, 3]].forEach(([x, z, r, c]) => ground(p, x, z, r, PALE[c]));

      // ---- nhà: tường kem, mái bảy sọc sơn đang chảy xuống bốn phía
      const Z = -10.4, D = 8.4, F = Z + D / 2, W = 14, H = 5.3, Q = W + 1.2, w7 = Q / 7;
      p.box(0, 0, Z, W + .6, .4, D + .6, '#c98a5a'); p.soft(0, 0, Z, W, H + .1, D, CREAM, { b: .4, solid: true });
      RB.forEach((c, i) => {
        const x = -Q / 2 + w7 * (i + .5); p.box(x, H, Z, w7, .75, D + 1.1, c);
        for (const s of [-1, 1]) { const f = Z + s * (D / 2 + .5); [[-.24, 1.15, .95], [.25, 1.05, 1.7]].forEach(([k, w, l], j) => drop(p, x + s * k * w7, f, 0, s, w, H + .55, s > 0 && i > 1 && i < 5 ? .62 + j * .16 : l + ((i * 5 + j * 3) % 4) * .24, .24, c)); }
      });
      for (const s of [-1, 1]) for (let i = 0; i < 7; i++) drop(p, s * Q / 2, Z - D / 2 + .22 + i * 1.33, s, 0, 1.4, H + .55, [1, 1.8, 1.2, 2.2, .9][i % 5], .24, RB[s < 0 ? 0 : 6]);
      p.door(0, .1, F + .04, 2, 2.9, '#6a7be8'); p.cyl(0, 1.95, F + .1, .52, .16, '#d6f4ff', { rx: PI / 2, seg: 14, flat: 1 });
      p.sign(0, 3.3, F + .55, 'XƯỞNG VẼ', { w: 6.8, h: 1.6, bg: CREAM, fg: '#e8485f', frame: WOOD });
      for (const s of [-1, 1]) {
        p.window(s * 4.5, 1.1, F + .04, 3.1, 1.9, 0, WOOD); p.box(s * 4.5, .9, F + .3, 3.7, .16, .6, DARK);
        for (let i = 0; i < 4; i++) { const x = s * 4.5 - 1.2 + i * .8; p.cyl(x, 1.06, F + .34, .22, .42, CREAM, { r2: .27, seg: 7, open: 1 }); flat(p, x, 1.47, F + .34, .26, RB[(s > 0 ? 3 : 0) + i], 7); }
        p.window(s * (W / 2 + .03), 1.3, Z, 3.4, 2, s * PI / 2, WOOD);
        p.window(s * 4.2, 1.4, Z - D / 2 - .04, 2.6, 1.9, PI, WOOD);
      }
      { let k = 0; splat((a, b, r) => face(p, a, 2.1 + b, Z - D / 2 - .03 - (k++ ? 0 : .01), r, RB[4], { ry: PI }), .8); }

      // ---- giá vẽ khổng lồ trên nóc, bảng màu biết cười
      const Y = H + .75, B = -9.4;
      p.box(0, Y, B, 11.6, .5, 2.3, WOOD); p.box(0, Y + .5, B + 1.05, 11.6, .35, .22, DARK);
      for (const s of [-1, 1]) { p.box(s * 3.4, Y, B - 2.2, .5, 9.2, .4, DARK, { rz: s * .22 }); p.box(s * 4.2, Y + .3, B - 1.6, .3, .3, 1.6, DARK); } p.box(0, Y + 6.4, B - 2.2, 4.6, .45, .4, DARK);
      p.part(0, Y + .5, B, q => {
        const T = q.T, V = [[-6.1, 4.7], [-5.3, 7.6], [-2.6, 9.4], [1.2, 9.6], [4.6, 8.3], [6.3, 5.6], [5.9, 3], [4.1, 1.7], [2.4, 2], [1, 1.7], [-.3, .45], [-2.6, 0], [-4.9, 1.5]].map(a => new T.Vector3(a[0], a[1], 0));
        const sh = new T.Shape(new T.CatmullRomCurve3(V, true).getPoints(30).map(v => new T.Vector2(v.x, v.y))), hole = new T.Path(); hole.absarc(-2.7, 2.3, .95, 0, 2 * PI, true); sh.holes.push(hole);
        const g = (d, b) => new T.ExtrudeGeometry(sh, { depth: d, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelSegments: 1, curveSegments: 5 });
        q.raw(g(.45, .16), 0, 0, -.2, 1, 1, 1, WOOD, { top: '#f7cb8a' });
        [[-4.7, 4.5], [-4.1, 6.9], [-1.75, 8.25], [1.05, 8.4], [3.65, 7.25], [4.95, 5.05], [4.15, 3.1]].forEach(([x, y], i) => { const r = i === 6 ? .72 : .98; dome(q, x, y, .36, r, RB[i], .94, .62); dot(q, x + r * .75, y - r * .5, .36, r * .42, RB[i], 1, .6); face(q, x - r * .34, y + r * .38, .36 + r * .57, r * .17, '#ffffff', { rx: -.5, ry: -.4 }); });
        for (const s of [-1, 1]) { dome(q, .35 + s * 1.15, 5.9, .4, .48, INK, 1.25, .4); face(q, .5 + s * 1.15, 6.14, .62, .16, '#ffffff'); face(q, .35 + s * 2.05, 4.85, .44, .44, '#ff9f9a', { sy: .7 }); }
        q.raw(new T.TorusGeometry(.95, .15, 4, 10, PI), .35, 5.05, .44, 1, 1, 1, INK, { rz: PI });
        // mặt sau: trái tim sơn
        for (const s of [-1, 1]) face(q, s * .855, 6.35, -.42, 1.21, CORAL, { ry: PI }); q.box(.855, 4.64, -.42, 2.42, 2.42, .02, CORAL, { rz: PI / 4, flat: 1 });
      }, (g, t) => { g.rotation.x = -.1; g.rotation.z = sin(t * 1.3) * .025; });
      // cọ khổng lồ gác chéo sau bảng màu
      p.part(-2.9, Y + 2.2, B - 1.25, q => brush(q, RB[0], '#4bb7c9'), (g, t) => { g.rotation.z = -.92 + sin(t * 1.3) * .05; });
      bucket(p, 4.6, Y + .5, B + .3, .62, .95, RB[4]); bucket(p, 3, Y + .5, B + .35, .5, .75, RB[2]);

      // ---- tường tranh cầu vồng: cầu vồng nổi vượt đầu tường, dải ngoài cùng sơn dở, con lăn còn dính sơn
      p.at(-12.1, 0, -7.6, .3, q => {
        const T = q.T; q.box(0, 0, 0, 7.4, .35, 1.1, '#c98a5a'); q.box(0, 0, 0, 7.1, 4.1, .6, '#bfe9ff', { top: '#8fd6fa', solid: true });
        for (const [x, r, c] of [[-2.2, 1.5, '#8edb78'], [1.9, 1.75, '#6cc95a'], [0, 1.2, '#7ed36c']]) q.raw(own('hill', T => new T.CircleGeometry(1, 10, 0, PI)), x, .3, .33 + (r - 1.2) * .06, r * 1.05, r * .72, 1, c, { flat: 1 });
        for (let i = 0; i < 7; i++) q.raw(arc(T, 3.42 - i * .32, i ? PI : PI * .66), 0, 1.25, 0, 1, 1, 1, RB[i]);
        { const a = PI * .66, x = cos(a) * 3.42, y = 1.25 + sin(a) * 3.42; q.cyl(x - .05, y - .16, .3, .26, .8, RB[0], { rx: PI / 2, seg: 10 }); q.cyl(x - .05, y - .16, 1.1, .05, .2, INK, { rx: PI / 2, seg: 5 }); q.box(x - .52, y - .2, 1.22, 1, .07, .07, INK); q.cyl(x - 1, y - 1.6, 1.25, .11, 1.45, GOLD, { seg: 7 }); }
        for (const s of [-1, 1]) for (const [x, y, r] of [[0, 0, .5], [.48, -.08, .38], [-.48, -.08, .38]]) dome(q, s * 2.62 + x, 1.32 + y, .5, r, '#ffffff', 1, .7);
        // nhà bé vẽ trong tranh
        q.box(0, .75, .38, .85, .7, .05, '#ff9f43', { flat: 1 }); q.cyl(0, 1.45, .4, .72, .5, RB[0], { r2: 0, seg: 4, ry: PI / 4 }); q.box(0, .75, .42, .24, .42, .04, INK, { flat: 1 });
        for (const [x, c] of [[-2.9, '#ff7aa2'], [-1.35, GOLD], [1.3, '#ffffff'], [2.95, '#ff7aa2']]) { q.box(x, .4, .4, .06, .45, .04, '#3f8f3b', { flat: 1 }); face(q, x, .9, .46, .2, c); }
        // mặt sau: mấy bàn tay sơn
        for (let i = 0; i < 4; i++) { const x = -2.4 + i * 1.6, y = 1.7 + (i % 2) * .7, c = RB[[4, 0, 2, 3][i]]; face(q, x, y, -.33, .36, c, { ry: PI }); for (let j = 0; j < 5; j++) { const a = .1 + j * .62; q.raw(own('ngon', T => new T.PlaneGeometry(1, 1).translate(0, .5, 0).rotateY(PI)), x + cos(a) * .3, y + sin(a) * .3, -.34, .15, .42, 1, c, { rz: a - PI / 2, flat: 1 }); } }
      });
      bucket(p, -15, 0, -5.2, .62, .95, RB[0], { solid: true }); bucket(p, -8.7, 0, -5.9, .55, .8, RB[2], { solid: true }); ground(p, -14.6, -3.9, .5, RB[0]);

      // ---- vòi sơn khổng lồ rót sơn bảy màu vào xô
      const TX = 10.7, TZ = -7.6;
      p.cyl(14.7, 0, TZ, 1.05, .45, DARK, { seg: 9 }); p.cyl(14.7, .4, TZ, .62, 6.6, GOLD, { seg: 10, open: 1, top: '#ffdf7a' }); p.post(14.7, TZ, 1); for (const y of [.5, 3.3]) p.cyl(14.7, y, TZ, .85, .45, '#eda52a', { seg: 8 });
      p.ball(14.7, 7.1, TZ, .86, GOLD, { seg: 9 }); p.cyl(14.7, 7.1, TZ, .66, 3.2, GOLD, { rz: PI / 2, seg: 10, open: 1, top: '#ffdf7a' }); p.cyl(13.2, 7.1, TZ, .92, .4, '#eda52a', { rz: PI / 2, seg: 8 });
      p.raw(new p.T.TorusGeometry(.95, .62, 8, 5, PI / 2), 11.65, 6.15, TZ, 1, 1, 1, GOLD, { rz: PI / 2 }); p.cyl(TX, 5.25, TZ, .82, .5, '#eda52a', { seg: 10 }); p.cyl(TX, 5.7, TZ, .64, .5, GOLD, { seg: 9, open: 1 });
      p.cyl(12.5, 7.5, TZ, .34, 1.5, TIN, { seg: 10 }); for (const a of [.4, .4 + PI / 2]) p.at(12.5, 8.9, TZ, a, q => { q.cyl(1.35, 0, 0, .25, 2.7, CORAL, { rz: PI / 2, seg: 6, open: 1 }); for (const s of [-1, 1]) dot(q, s * 1.35, 0, 0, .44, CORAL); }); dot(p, 12.5, 9.05, TZ, .52, CREAM, .7);
      p.cyl(TX, 0, TZ, 1.7, 2.3, TIN, { r2: 2, seg: 18, open: 1, solid: true }); p.cyl(TX, .55, TZ, 1.8, 1.05, CORAL, { r2: 1.92, seg: 18, open: 1 }); rim(p, TX, 2.14, TZ, 2.1, .3, CREAM, 18); flat(p, TX, 2.42, TZ, 2.06, RB[4], 18);
      [[-1.15, 1.9, 0], [-.62, 1.2, 1], [.72, 1.4, 3], [1.2, 2.1, 6]].forEach(([a, l, c]) => drop(p, TX + sin(a) * 2, TZ + cos(a) * 2, sin(a), cos(a), .85, 2.42, l, .26, RB[c]));
      for (const s of [-1, 1]) dot(p, TX + s * .42, 1.35, TZ + 1.86, .15, INK, 1.3); p.raw(new p.T.TorusGeometry(.28, .06, 3, 7, PI), TX, 1.1, TZ + 1.92, 1, 1, 1, INK, { rz: PI });
      ground(p, 11.6, -4.6, .75, RB[6]); ground(p, 9.3, -4.9, .5, RB[0], .065);
      p.part(TX, 2.3, TZ, q => {
        const T = q.T; for (let k = 0; k < 4; k++) { const V = []; for (let i = 0; i <= 14; i++) { const a = k * PI / 2 + i * .52, r = .27 + (i < 2 ? (2 - i) * .09 : 0); V.push(new T.Vector3(cos(a) * r, i * .23 - .05, sin(a) * r)); } q.raw(new T.TubeGeometry(new T.CatmullRomCurve3(V), 13, .28, 4), 0, 0, 0, 1, 1, 1, RB[[0, 2, 4, 6][k]], { flat: 1 }); }
        for (let i = 0; i < 5; i++) { const a = i * 2 * PI / 5, r = 1 + (i % 2) * .3; dot(q, cos(a) * r, .16, sin(a) * r, .36 + (i % 3) * .07, RB[i + 1], .75); }
      }, (g, t) => { g.rotation.y = t * 3.2; g.scale.y = 1 + sin(t * 9) * .012; });

      // ---- giá vẽ với bức tranh hoa cười
      p.at(-5, 0, -3.5, .12, q => { for (const s of [-1, 1]) q.box(s * .95, 0, .1, .16, 3.9, .16, DARK, { rz: s * .13 }); q.box(0, 0, -1, .16, 3.9, .16, DARK, { rx: .22 }); q.box(0, .95, .22, 2.5, .16, .45, WOOD); q.box(0, 1.1, .2, 2.3, 2.75, .12, CREAM); q.sign(0, 1.22, .28, PAINTING, { w: 2.02, h: 2.52, board: false }); q.box(0, 3.8, .2, .5, .2, .2, WOOD); q.solid(0, -.3, 2.4, 1.5); });
      bucket(p, -7.1, 0, -3.1, .42, .62, RB[4], { solid: true }); bucket(p, -8.1, 0, -3.4, .42, .62, RB[3], { solid: true });
      // ---- lọ cắm cọ và bút chì
      p.cyl(5, 0, -3.5, 1.02, 1.9, '#8fdcc4', { r2: 1.15, seg: 12, open: 1, solid: true }); rim(p, 5, 1.72, -3.5, 1.22, .24, CREAM); p.cyl(5, .7, -3.5, 1.1, .45, CREAM, { r2: 1.13, seg: 12, open: 1 }); flat(p, 5, 1.88, -3.5, 1.2, '#57a890');
      pencil(p, 4.45, 1, -3.75, .24, 2.5, GOLD); pencil(p, 5.15, 1, -4.1, .24, 3.1, RB[3]); pencil(p, 5.65, 1, -3.7, .22, 2.1, RB[6]);
      for (const [x, z, h, c] of [[4.8, -3.05, 1.9, RB[0]], [5.45, -3.05, 2.4, RB[4]]]) { p.cyl(x, 1, z, .11, h, WOOD, { seg: 6 }); p.cyl(x, 1 + h, z, .15, .35, TIN, { seg: 7, r2: .2 }); dot(p, x, 1.55 + h, z, .26, c, 1.5); }

      // ---- chong chóng vòng màu
      p.cyl(14.2, 0, -1.6, .5, .3, DARK, { seg: 8 }); p.cyl(14.2, 0, -1.6, .13, 3.7, CREAM, { seg: 7 }); p.post(14.2, -1.6, .5);
      p.part(14.2, 3.7, -1.35, q => { for (let i = 0; i < 7; i++) { const a = i * 2 * PI / 7; dot(q, cos(a) * .85, sin(a) * .85, 0, .8, RB[i], .52, .22, { rz: a }); } dot(q, 0, 0, .12, .3, CREAM, 1, .7); }, (g, t) => { g.rotation.z = -t * 1.1; });

      // ---- tuýp màu đứng trên nắp, giọt sơn rơi, sáp màu làm ghế, xô làm ghế, ốc sên hoạ sĩ
      p.at(-13.9, 0, 12.3, .35, q => { q.cyl(0, .06, 0, .4, .5, CREAM, { seg: 9 }); q.cyl(0, .5, 0, .28, .2, INK, { seg: 8, open: 1 }); q.raw(tubeGeo(), 0, 2.85, 0, .72, 1.15, .72, RB[1], { rz: PI, flat: 1 }); q.box(0, 2.72, 0, 1.82, .22, .16, '#e8862a'); q.at(0, .98, .7, 0, k => { face(k, 0, .25, 0, .42, CREAM, { rx: -.12 }); let n = 0; splat((a, b, r) => face(k, a, .25 + b, .03 + b * -.12 + (n++ ? 0 : .01), r, RB[0], { rx: -.12 }), .18); }); q.post(0, 0, .7); });
      mid(p, -12.75, .1, 13.1, .5, RB[1], .5); dot(p, -12.4, .1, 13.6, .28, RB[1], .5);
      p.at(14.4, 0, 6, 0, q => { for (const s of [-1, 1]) q.box(0, 0, s * .9, .8, .45, .3, DARK); q.cyl(0, .8, -1.5, .5, 2.7, RB[1], { rx: PI / 2, seg: 12 }); for (const s of [-1, .75]) q.cyl(0, .8, s * 1.15, .52, .2, INK, { rx: PI / 2, seg: 12 }); q.cyl(0, .8, 1.2, .4, .6, RB[1], { rx: PI / 2, r2: .17, seg: 12 }); q.solid(0, 0, 1.1, 3.4); });
      for (const [z, c] of [[8, 4], [10, 2]]) bucket(p, -14.4, 0, z, .7, .95, RB[c], { solid: true });
      p.at(14.2, 0, 10.8, -PI / 2 + .35, q => {
        mid(q, 0, .22, 0, .34, '#ffd9a8', .7, 3.2); mid(q, 0, .62, .95, .34, '#ffd9a8', 1.35); for (const s of [-1, 1]) { q.cyl(s * .15, .95, 1, .045, .45, '#ffd9a8', { seg: 4, open: 1 }); dot(q, s * .15, 1.45, 1, .12, INK); dot(q, s * .24, .62, 1.2, .07, INK); }
        q.cyl(-.38, .98, -.2, .84, .76, RB[6], { rz: -PI / 2, seg: 14, open: 1 }); for (const s of [-1, 1]) [[.84, RB[6]], [.62, GOLD], [.42, CORAL], [.2, CREAM]].forEach(([r, c], i) => face(q, s * (.385 + i * .025), .98, -.2, r, c, { ry: s * PI / 2 }));
      });
      RB.slice(0, 5).forEach((c, i) => p.slab(15.3, 10.62 + i * .16, 1.6, .16, c, .07));

      // ---- hàng rào bút chì phía sau, cây, hoa, đèn
      [-15.6, -13.4, -11.2, -9, 9, 11.2, 13.4, 15.6].forEach((x, i) => { pencil(p, x, 0, -16.3, .5, 2.2 + (i % 3) * .55, RB[i % 7]); p.post(x, -16.3, .5); });
      for (const [x, z, c] of [[-13.6, -12.6, RB[0]], [12.2, -13, GOLD]]) { p.cyl(x, 0, z, .34, 2.4, DARK, { seg: 6, r2: .24, open: 1 }); p.post(x, z, .6); mid(p, x, 3.3, z, 1.65, '#6cc95a'); mid(p, x + .95, 2.7, z + .4, 1, '#57b84a'); mid(p, x - .95, 2.8, z + .1, 1.05, '#57b84a'); for (const [a, b] of [[-.8, 3.7], [.2, 4.2], [.9, 3.5]]) dot(p, x + a, b, z + 1.45, .25, c); }
      for (const s of [-1, 1]) { p.lamp(s * 15.7, 15.4); for (let i = 0; i < 3; i++) { const x = s * 13.1 + s * i * .8, z = 14.6 + (i % 2) * .5; p.cyl(x, 0, z, .05, .5, '#4aa84e', { seg: 3, open: 1 }); dot(p, x, .6, z, .25, ['#ff7aa2', '#ffffff', GOLD, '#b48cff'][i], .6); } } mid(p, 14.4, .45, 2.6, .75, '#6cc95a', .8); mid(p, 15.1, .35, 2.8, .55, '#57b84a', .8);
    } });
})();


// Khu Tiệm Bánh: tiệm bánh phủ kem, trên nóc là cái bánh kem ba tầng khổng lồ
(function () {
  const C = G.CITY, PI = Math.PI, cos = Math.cos, sin = Math.sin;
  const PINK = '#ff8fb0', CREAM = '#fff6e6', CHOCO = '#7d4a2f', CRUST = '#e2a457', CORAL = '#ff7a6b', MINT = '#8fdcc4', GOLD = '#ffd23f', RED = '#f2384f', BUTTER = '#ffe1a0';
  // hình nhẹ dùng riêng cho khu này: giọt kem chỉ có nửa mặt ngoài (hướng +z), hạt tròn nhỏ, hình tròn dẹt
  const geo = {}, own = (k, f) => geo[k] || (geo[k] = f(window.THREE));
  const dot = (p, x, y, z, r, color, sy = 1, big) => p.raw(own(big ? 'mid' : 'dot', T => new T.SphereGeometry(1, big ? 7 : 5, big ? 4 : 3)), x, y, z, r, r * sy, r, color);
  const flat = (p, x, y, z, r, color, n = 18) => p.raw(own('flat' + n, T => new T.CircleGeometry(1, n).rotateX(-PI / 2)), x, y, z, r, 1, r, color, { flat: 1 });
  // viền kem chảy liền một dải theo đường path(u) = [x, z, hướng ra ngoài nx, nz]: n giọt dài ngắn khác nhau, phồng ở giữa
  const icing = (p, path, y, n, len, fat, color) => {
    const T = p.T, P = [], I = [], S = 4, N = n * S;
    for (let i = 0; i <= N; i++) {
      const [x, z, a, b] = path(i / N), v = (i % S) / S * 2 - 1, k = Math.floor(i / S) % n, d = 1 - v ** 4, L = len * (.38 + d * [.62, 1.15, .4, .9, .55][k % 5]), o = fat * (.55 + d * .45);
      P.push(x - a * .12, y, z - b * .12, x + a * o, y - L * .5, z + b * o, x + a * .02, y - L, z + b * .02);
      if (i < N) for (let j = 0; j < 2; j++) { const q = i * 3 + j; I.push(q, q + 1, q + 3, q + 1, q + 4, q + 3); }
    }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return p.raw(g, 0, 0, 0, 1, 1, 1, color, { flat: 1 });
  };
  const drip = (p, y, z, r, n, len, fat, color) => icing(p, u => { const a = u * 2 * PI; return [sin(a) * r, z + cos(a) * r, sin(a), cos(a)]; }, y, n, len, fat, color);
  const berry = (p, x, y, z, s) => { p.cone(x, y + s * 1.7, z, s, s * 1.7, RED, { seg: 7, rx: PI }); dot(p, x, y + s * 1.65, z, s, RED, .5, 1); p.cone(x, y + s * 1.95, z, s * .85, s * .55, '#4fae49', { seg: 5 }); };
  const cupcake = (p, x, y, z, s, icing, top) => { p.cyl(x, y, z, .3 * s, .4 * s, CRUST, { r2: .42 * s, seg: 7, open: 1 }); dot(p, x, y + .5 * s, z, .46 * s, icing, .6, 1); dot(p, x, y + .76 * s, z, .29 * s, icing, .8); dot(p, x, y + 1 * s, z, .14 * s, top || RED); };
  const loaf = (p, x, y, z, L, o = {}) => p.ball(x, y, z, L, '#d98d43', { seg: 7, sy: .3, sz: .36, ...o });

  // cửa sổ vẽ phẳng cho mặt sau nhà (không tốn tam giác), c là màu khung
  const winSvg = c => `<svg viewBox="0 0 100 100"><rect width="100" height="84" rx="7" fill="${c}"/><rect x="9" y="9" width="82" height="66" fill="#8fd9ff"/><path d="M9 75V52L52 9H80L14 75Z" fill="#c4efff"/><path d="M50 9V75M9 42H91" stroke="${c}" stroke-width="6"/><rect x="2" y="78" width="96" height="20" rx="5" fill="#c98a4b"/>${['#ff7aa2', '#ffd23f', '#ffffff', '#ff7aa2', '#ffd23f'].map((k, i) => `<circle cx="${14 + i * 18}" cy="78" r="11" fill="#5bbf50"/><circle cx="${14 + i * 18}" cy="74" r="7" fill="${k}"/>`).join('')}</svg>`;
  const doorSvg = (c, d) => `<svg viewBox="0 0 60 100"><rect width="60" height="100" rx="4" fill="#fffaf0"/><rect x="6" y="6" width="48" height="94" fill="${c}"/><rect x="14" y="14" width="32" height="30" rx="4" fill="#bfeaff"/><rect x="14" y="54" width="32" height="34" rx="4" fill="${d}"/><circle cx="47" cy="52" r="4" fill="#ffd23f"/></svg>`;
  const dripSvg = '<svg viewBox="0 0 900 64"><path d="M0 0H900V18' + Array.from({ length: 30 }, (_, i) => `V${[34, 60, 26, 48, 38][i % 5] - 14}a13 13 0 0 1 -26 0V18h-4`).join('') + 'V0Z" fill="#ff8fb0"/></svg>';

  C.block({ id: 'bakery', at: [1, 1], name: 'Tiệm Bánh', icon: '🧁', ground: '#ffe0cf', high: 16.6,
    build(p) {
      // ---- sân: bánh quy tròn lát đường ra phố
      p.slab(0, -3.1, 22, 3.4, '#f6c79c', .06);
      for (const [x, z, r] of [[0, 1.6, 1.7], [-1.3, 5.2, 1.5], [1.2, 8.7, 1.6], [-.6, 12.4, 1.7]]) { flat(p, x, .06, z, r, '#dba262'); flat(p, x, .08, z, r * .87, '#edbd7e'); for (let i = 0; i < 6; i++) flat(p, x + cos(i * 1.26 + r) * r * .52 * (i < 5), .1, z + sin(i * 1.26 + r) * r * .52 * (i < 5), .2, CHOCO, 6); }

      // ---- nhà
      const Z = -10, D = 9.4, F = Z + D / 2, H = 4.6;
      p.box(0, 0, Z, 16.6, .4, D + .5, '#c98a5a'); p.soft(0, 0, Z, 16, H + .2, D, '#ffd3c4', { b: .5, solid: true });
      p.box(0, .4, F + .02, 15.2, .75, .1, CREAM);
      for (const s of [-1, 1]) {
        const x = s * 4.9;
        p.window(x, 1.45, F + .04, 4.3, 1.75, 0, CREAM);
        p.box(x, 1.2, F + .35, 4.8, .16, .7, '#b9774a');
        if (s < 0) { loaf(p, x - 1.4, 1.55, F + .45, .62); loaf(p, x, 1.6, F + .45, .7); loaf(p, x + 1.4, 1.55, F + .45, .62); }
        else for (let i = 0; i < 3; i++) cupcake(p, x - 1.4 + i * 1.4, 1.36, F + .45, .95, [PINK, MINT, BUTTER][i]);
        p.awning(x, 3.5, F, 5.3, 1.5, CORAL, CREAM);
        p.window(s * 8.04, 1.5, Z + .6, 3, 1.7, s * PI / 2, CREAM);
      }
      p.door(0, .1, F + .04, 1.9, 2.8, '#c9603f'); p.ball(0, 2.05, F + .2, .5, '#d6f4ff', { seg: 10, sz: .2 });
      p.awning(0, 3.3, F, 3, 1.3, PINK, CREAM);
      // mặt sau: cửa sổ hoa, cửa bếp, bánh vẽ trên tường, kem chảy
      const K = Z - D / 2 - .03; for (const s of [-1, 1]) { p.sign(s * 5.7, 1.1, K, winSvg(CREAM), { w: 2.4, h: 2.4, board: false, ry: PI }); } p.sign(2.2, .4, K, doorSvg('#c9603f', '#e07a56'), { w: 1.9, h: 3.1, board: false, ry: PI }); p.sign(-2, 1, K, '🧁', { w: 2.4, h: 2.4, bg: 'none', board: false, ry: PI }); p.sign(0, H - .8, Z - D / 2 - .49, dripSvg, { w: 16.4, h: 1.2, board: false, ry: PI });
      // mái phủ kem hồng, giọt kem chảy xuống tường
      p.soft(0, H, Z, 17, .85, D + 1, PINK, { b: .36 });
      icing(p, u => [-8.35 + u * 16.7, F + .42, 0, 1], H + .5, 15, 1.15, .3, PINK);
      for (const s of [-1, 1]) icing(p, u => [s * 8.42, Z + s * (D / 2 + .3) * (1 - 2 * u), s, 0], H + .5, 9, 1.05, .3, PINK);
      const DOT = [GOLD, '#ffffff', MINT, '#b48cff', '#7ec8ff'];
      for (let i = 0; i < 14; i++) p.box(-7.7 + i * 1.18, H + .84, F + .1 - (i % 3) * .3, .42, .1, .13, DOT[i % 5], { ry: i * 1.7 });
      p.sign(0, H + .2, F + 1, 'TIỆM BÁNH', { w: 6.4, h: 1.35, bg: '#fff6e6', fg: '#c93f63', frame: CHOCO });

      // ---- bánh kem khổng lồ
      const Y = H + .8, B = -10;
      p.cyl(0, Y, B, 4.9, .3, '#ffffff', { r2: 5.3, seg: 26 });
      p.cyl(0, Y + .3, B, 4.3, 2.3, '#f7c873', { seg: 26, open: 1 }); p.cyl(0, Y + 1.2, B, 4.36, .4, '#fffaf0', { seg: 26, flat: 1, open: 1 }); p.cyl(0, Y + 2.3, B, 4.45, .45, '#ffffff', { r2: 4.3, seg: 26 }); drip(p, Y + 2.72, B, 4.34, 17, 1.55, .3, '#ffffff');
      for (let i = 0; i < 18; i++) { const a = i * PI / 9; dot(p, cos(a) * 4.45, Y + .52, B + sin(a) * 4.45, .46, PINK); }
      p.cyl(0, Y + 2.7, B, 3, 2, '#ff9dbb', { seg: 22, open: 1 }); p.cyl(0, Y + 4.5, B, 3.12, .4, CHOCO, { r2: 3, seg: 22 }); drip(p, Y + 4.86, B, 3.04, 13, 1.35, .26, CHOCO);
      for (let i = 0; i < 8; i++) { const a = i * PI / 4 + PI / 8; berry(p, cos(a) * 3.65, Y + 2.7, B + sin(a) * 3.65, .42); }
      p.cyl(0, Y + 4.85, B, 1.85, 1.6, CREAM, { seg: 18, open: 1 }); p.cyl(0, Y + 6.3, B, 1.95, .35, MINT, { r2: 1.85, seg: 18 }); drip(p, Y + 6.62, B, 1.88, 10, 1.05, .22, MINT);
      for (let i = 0; i < 9; i++) { const a = i * PI / 4.5; dot(p, cos(a) * 2.45, Y + 5.05, B + sin(a) * 2.45, .32, [GOLD, '#ffffff'][i % 2]); }
      p.cyl(0, Y + 6.6, B, .95, .35, '#ffffff', { r2: .6, seg: 14 }); berry(p, 0, Y + 6.75, B, .72);
      for (let i = 0; i < 3; i++) { const a = PI / 2 + i * 2 * PI / 3, x = cos(a + .5) * 1.3, z = B + sin(a + .5) * 1.3; p.cyl(x, Y + 6.6, z, .15, 1.35, ['#7ec8ff', GOLD, '#b48cff'][i], { seg: 7 }); }
      p.part(0, Y + 8.05, B, q => { for (let i = 0; i < 3; i++) { const a = PI / 2 + i * 2 * PI / 3 + .5, x = cos(a) * 1.3, z = sin(a) * 1.3; q.ball(x, .22, z, .24, '#ff9f43', { seg: 7, sy: 1.6 }); q.ball(x, .16, z, .15, '#fff3a0', { seg: 6, sy: 1.5, sz: 1.7 }); } }, (g, t) => { g.scale.y = 1 + sin(t * 11) * .16 + sin(t * 17) * .08; });

      // ---- ống khói gạch, khói bông gòn
      p.box(6.6, H + .7, -12.2, 1.7, 3.3, 1.7, '#d9694f'); for (let j = 0; j < 4; j++) p.box(6.6 + (j % 2 ? .3 : -.3), H + 1.15 + j * .7, -11.36, .75, .25, .08, '#f0927a'); p.box(6.6, H + 4, -12.2, 2.1, .45, 2.1, CREAM); p.box(6.6, H + 4.4, -12.2, 1.2, .1, 1.2, '#4a332c');
      p.part(6.6, H + 4.6, -12.2, q => { q.ball(0, 0, 0, .75, '#ffffff', { seg: 8 }); q.ball(.65, .55, 0, .6, '#fff6f0', { seg: 7 }); q.ball(-.4, .95, .1, .65, '#ffffff', { seg: 7 }); }, (g, t) => { const u = (t * .22) % 1, s = sin(u * PI); g.position.set(6.6 + u * 1.3, H + 4.6 + u * 3.6, -12.2); g.scale.setScalar(.05 + s * 1.05); g.rotation.y = t * .5; });

      // ---- tủ bánh ngoài hiên (bên trái)
      p.at(-6.2, 0, -2.9, 0, q => {
        q.box(0, 0, 0, 5, 1.15, 1.5, '#fffaf0', { solid: true }); for (let i = 0; i < 6; i++) q.box(-2.05 + i * .82, .15, .74, .4, .8, .06, i % 2 ? CORAL : PINK);
        q.box(0, 1.1, 0, 5.2, .14, 1.7, '#b9774a'); q.box(0, 2.2, -.45, 4.8, .1, .7, '#d8f3ff'); q.box(0, 1.2, -.78, 4.9, 2.1, .08, '#bfe9fb', { top: '#e6f8ff' });
        for (const s of [-1, 1]) for (const z of [-.72, .72]) q.cyl(s * 2.42, 1.2, z, .07, 2.15, GOLD, { seg: 5, open: 1 });
        q.box(0, 3.3, 0, 5.3, .28, 1.85, PINK);
        [[-1.75, PINK, CREAM], [0, CHOCO, PINK], [1.75, CREAM, MINT]].forEach(([x, a, b], i) => { q.cyl(x, 1.24, .15, .72, .08, '#ffffff', { seg: 10 }); q.cyl(x, 1.32, .15, .58, .42, a, { seg: 11, open: 1 }); q.cyl(x, 1.72, .15, .61, .13, b, { seg: 11 }); dot(q, x, 1.95, .15, .16, i === 1 ? GOLD : RED); });
        for (let i = 0; i < 5; i++) if (i % 2) q.ring(-1.8 + i * .9, 2.63, -.25, .24, .13, [CHOCO, PINK][(i - 1) / 2], { seg: 8 }); else cupcake(q, -1.8 + i * .9, 2.3, -.35, .72, [MINT, BUTTER, PINK][i / 2]);
      });
      // ---- khay bánh xoay (bên phải)
      p.cyl(5, 0, -3, 1.25, .5, '#b9774a', { seg: 16, solid: true, r2: 1.1 }); p.cyl(5, .5, -3, .16, 2.9, GOLD, { seg: 8 });
      p.part(5, 0, -3, q => { q.cyl(0, .9, 0, 1.35, .12, '#ffffff', { seg: 14 }); q.cyl(0, 2.1, 0, .9, .12, '#ffffff', { seg: 12 }); for (let i = 0; i < 6; i++) cupcake(q, cos(i * PI / 3) * .95, 1.02, sin(i * PI / 3) * .95, .92, [PINK, BUTTER, MINT][i % 3]); for (let i = 0; i < 4; i++) cupcake(q, cos(i * PI / 2) * .55, 2.22, sin(i * PI / 2) * .55, .75, [CHOCO, PINK][i % 2], GOLD); berry(q, 0, 3.3, 0, .36); }, (g, t) => { g.rotation.y = t * .55; });
      // ---- giỏ bánh mì que và bao bột
      p.cyl(8.4, 0, -3, .75, 1.1, '#c98a4b', { r2: .95, seg: 12, solid: true }); p.ring(8.4, 1.1, -3, .92, .1, '#a86f38', { rx: PI / 2, seg: 12 }); for (let i = 0; i < 6; i++) { const a = i * PI / 3; p.ball(8.4 + cos(a) * .48, 1.55, -3 + sin(a) * .48, .24, i % 2 ? '#d98d43' : '#e8a95c', { seg: 6, sy: 4, rz: -cos(a) * .3, rx: sin(a) * .3 }); }
      p.soft(10.3, 0, -3.4, 1.2, 1.5, .9, '#fff3dc', { b: .3, solid: true }); p.ball(10.3, 1.55, -3.4, .4, '#f3dfb8', { seg: 7, sy: .6 }); p.sign(10.3, .45, -2.92, 'BỘT', { w: .85, h: .5, bg: '#fff3dc', fg: '#a86f38', board: false });

      // ---- bánh vòng khổng lồ xoay trên cột
      p.cyl(13.4, 0, -5.4, .85, .35, CREAM, { seg: 10 }); p.cyl(13.4, 0, -5.4, .2, 4.2, CHOCO, { seg: 8 }); p.post(13.4, -5.4, .6);
      p.part(13.4, 5.6, -5.4, q => { q.ring(0, 0, 0, 1.05, .54, CRUST, { seg: 16 }); q.ring(0, 0, .12, 1.05, .5, PINK, { seg: 16 }); q.ring(0, 0, -.12, 1.05, .5, PINK, { seg: 16 }); for (const s of [-1, 1]) { for (let i = 0; i < 9; i++) { const a = i * .698, r = 1.05 + (i % 2 ? .16 : -.14); q.box(cos(a) * r, sin(a) * r - .05, s * .62, .28, .1, .08, DOT[i % 5], { rz: i * 2.1 }); } } }, (g, t) => { g.rotation.y = sin(t * .9) * .9; g.position.y = 5.6 + sin(t * 2) * .08; });

      // ---- cây hồng, hoa, ghế, đèn
      for (const s of [-1, 1]) { p.tree(s * 13.8, -13, { color: s < 0 ? '#ffa9c4' : '#ffbfd0', s: 1.15 }); p.lamp(s * 15.6, 15.4); for (let i = 0; i < 5; i++) { const x = s * 14.2 + cos(i * 1.26) * (i ? .75 : 0), z = 12.8 + sin(i * 1.26) * (i ? .6 : 0); p.cyl(x, 0, z, .06, .5, '#4aa84e', { seg: 4, open: 1 }); dot(p, x, .6, z, .26, ['#ffffff', '#ff7aa2', GOLD, '#b48cff', CORAL][i], .6); dot(p, x, .74, z, .11, '#ffb800'); } dot(p, s * 13.6, .4, -1.6, .85, '#6cc95a', .8, 1); dot(p, s * 14.4, .3, -1.4, .6, '#7ed36c', .8, 1); }
      p.tree(-13.8, -6.4, { kind: 'pine', color: '#57b84a' }); p.bench(14.6, 5, -PI / 2);
      p.cyl(14.4, 0, 8.4, .16, .8, CREAM, { seg: 8, solid: true }); p.cyl(14.4, .75, 8.4, .8, .14, PINK, { seg: 16 }); cupcake(p, 14.4, .89, 8.4, .9, CREAM);
    } });
})();


// Khu bãi biển: hải đăng sọc đỏ trắng có đèn quay, biển xanh, lâu đài cát, chòi cứu hộ
(function () {
  const C = G.CITY, PI = Math.PI, SAND = '#eebf74', SAND2 = '#dea257', RED = '#f4574f', WHITE = '#fffaf0', WOOD = '#c98a4b';
  // chia múi: ô dù, quả bóng, phao tròn (màu xen kẽ)
  const gores = (p, make, n, cols, x, y, z, sx, sy, sz, o) => { for (let i = 0; i < n; i++) p.raw(make(p.T, i * 2 * PI / n, 2 * PI / n), x, y, z, sx, sy, sz, cols[i % cols.length], { flat: 1, ...o }); };
  const dome = (T, a, w) => new T.SphereGeometry(1, 2, 4, a, w, 0, PI / 2), melon = (T, a, w) => new T.SphereGeometry(1, 2, 7, a, w), donut = (T, a, w) => new T.TorusGeometry(1, .3, 5, 2, w).rotateZ(a);
  const buoy = (p, x, y, z, r, o) => gores(p, donut, 8, [RED, WHITE], x, y, z, r, r, r, o);
  const parasol = (p, x, z, a, tilt = 0) => { p.cyl(x, 0, z, .09, 3, WHITE, { seg: 7, rz: tilt }); const tx = x - Math.sin(tilt) * 2.55, o = { rz: tilt }; p.raw(new p.T.CircleGeometry(1, 8).rotateX(PI / 2), tx, 2.56, z, 2.03, 1, 2.03, '#ffe9d6', { flat: 1, keep: 1, ...o }); gores(p, dome, 8, [a, WHITE], tx, 2.55, z, 2.05, 1, 2.05, o); p.ball(x - Math.sin(tilt) * 3.65, 3.62, z, .15, a, { seg: 5 }); p.post(x, z, .3); };
  // bỏ mặt đáy úp xuống đất của các vật thấp (không góc nhìn nào thấy) cho nhẹ hình
  const light = p => { const raw = p.raw; p.raw = function (g, x, y, z, sx, sy, sz, c, o = {}) { const n = this.I.length; raw.call(this, g, x, y, z, sx, sy, sz, c, o); if (y < 5 && !o.keep) { const t = this.I.splice(n), N = this.N; for (let i = 0; i < t.length; i += 3) if (N[t[i] * 3 + 1] > -.98 || N[t[i + 1] * 3 + 1] > -.98 || N[t[i + 2] * 3 + 1] > -.98) this.I.push(t[i], t[i + 1], t[i + 2]); } return this; };
    const ball = p.ball; p.ball = function (x, y, z, r, c, o = {}) { return o.seg === 5 ? this.raw(bead(this.T), x, y, z, r * 1.08, (o.ry2 || r * (o.sy || 1)) * 1.08, r * (o.sz || 1) * 1.08, c, o) : ball.call(this, x, y, z, r, c, o); }; return p; };
  // hạt tròn nhỏ 20 mặt cho mắt, quả dừa, giọt nước
  const bead = T => { const g = new T.IcosahedronGeometry(1, 0); g.setAttribute('normal', g.attributes.position.clone()); return g; };
  const palm = (p, x, z, s) => {
    for (let i = 0; i < 3; i++) p.cyl(x + i * i * .05 * s, i * 1.3 * s, z, (.3 - i * .04) * s, 1.36 * s, i % 2 ? '#a87444' : '#bb8550', { seg: 7, r2: (.22 - i * .02) * s, open: 1, flat: 1 });
    for (let i = 0; i < 7; i++) { const a = i * PI * 2 / 7; p.raw(leaf(p.T), x + .25 * s, 3.85 * s, z, 2.3 * s, 1.5 * s, 1.5 * s, i % 2 ? '#43ad55' : '#5cc463', { flat: 1, ry: -a }); }
    for (const a of [.7, 2.4]) p.ball(x + .25 * s + Math.cos(a) * .27 * s, 3.62 * s, z + Math.sin(a) * .27 * s, .2 * s, '#8a5a34', { seg: 5 }); p.post(x, z, .45 * s);
  };
  // lá dừa cong rủ, gập đôi ở sống lá
  const leaf = T => { const P = [], I = [], n = 3; for (let i = 0; i <= n; i++) { const u = i / n, y = .32 * Math.sin(u * 2.2) - .5 * u * u, w = .27 * Math.sin(PI * (.12 + u * .88)); P.push(u, y, 0, u, y - w * .5, w, u, y - w * .5, -w); if (i < n) { const a = i * 3; for (const [q, e, f] of [[0, 4, 3], [0, 1, 4], [0, 3, 5], [0, 5, 2]]) I.push(a + q, a + e, a + f, a + q, a + f, a + e); } }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); const N = []; for (let i = 0; i <= n; i++) N.push(.2, .97, 0, .1, .8, .6, .1, .8, -.6); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); return g; };
  const towel = (p, x, z, a, ry = 0) => p.at(x, 0, z, ry, q => { q.box(0, .03, 0, 1.5, .06, 2.9, a, { flat: 1 }); for (const k of [-1, 0, 1]) q.box(0, .05, k * .85, 1.5, .06, .28, WHITE, { flat: 1 }); });
  const starGeo = T => { const g = new T.ConeGeometry(1, 1, 10, 1, true), P = g.attributes.position; for (let i = 0; i < P.count; i++) if (P.getY(i) < 0 && i % 11 % 2) { P.setX(i, P.getX(i) * .42); P.setZ(i, P.getZ(i) * .42); } g.computeVertexNormals(); return g.translate(0, .5, 0); };
  const star = (p, x, z, c, s = 1, ry = 0) => p.raw(starGeo(p.T), x, .02, z, .62 * s, .22, .62 * s, c, { flat: 1, ry });
  const dot = (p, x, z, r, c, y, n = 11) => p.raw(new p.T.CircleGeometry(1, n).rotateX(-PI / 2), x, y, z, r, 1, r, c, { flat: 1 });   // chấm tròn phẳng nhẹ hơn p.disc
  const bucket = (p, x, z, c) => { p.cyl(x, 0, z, .36, .75, c, { r2: .5, seg: 10, open: 1 }); p.cyl(x, .7, z, .54, .1, WHITE, { seg: 10 }); p.ball(x, .78, z, .45, SAND, { seg: 7, sy: .5 }); };
  const crab = (p, x, z, ry) => p.at(x, 0, z, ry, q => {
    q.ball(0, .42, 0, .5, '#ff7046', { seg: 9, sy: .68, sz: .8 }); q.box(0, .3, .39, .22, .05, .05, '#a8342b');
    for (const s of [-1, 1]) { q.cyl(s * .17, .6, .22, .045, .32, '#ff7046', { seg: 5 }); q.ball(s * .17, .98, .24, .13, '#ffffff', { seg: 5 }); q.ball(s * .17, 1, .35, .065, '#2b2140', { seg: 5 }); q.ball(s * .72, .62, .3, .27, '#ff8a5c', { seg: 6, sy: .9, sz: .6 }); q.cone(s * .64, .78, .3, .11, .3, '#ff8a5c', { seg: 4, rz: s * .3 }); q.cone(s * .85, .78, .3, .11, .3, '#ff8a5c', { seg: 4, rz: -s * .3 }); for (let i = 0; i < 3; i++) q.box(s * .55, .06, -.24 + i * .2, .42, .1, .1, '#e85a36', { rz: -s * .5 }); }
  });

  C.block({ id: 'beach', at: [0, 0], name: 'Bãi Biển', icon: '🏖️', ground: '#fbe6b4', high: 10,
    build(p) {
      light(p);
      // ---- cát ướt, sóng, biển (nhạt ở bờ, đậm ra khơi)
      const edge = (z, r, c, y, k) => { p.slab(0, (z - 17) / 2, 34, z + 17, c, y); for (let i = 0; i < 9; i++) dot(p, -14.6 + i * 3.65, z + Math.sin(i * k) * .45 - r * .55, r, c, y); };
      edge(-9.6, 1.9, '#ecc98c', .05, 2.1); edge(-11.2, 1.8, '#86e3f0', .1, 1.7); p.slab(0, -15, 33.96, 4, '#4fc4ec', .13); for (let i = 0; i < 9; i++) dot(p, -15 + i * 3.75, -13.7 + (i % 2) * .3, 1.95, '#4fc4ec', .13); p.slab(0, -16.2, 33.92, 1.6, '#2fa6dc', .15);
      p.solid(0, -14.6, 34, 4.8);
      p.part(0, 0, 0, q => { light(q);
        for (let i = 0; i < 9; i++) dot(q, -14.6 + i * 3.65, -11.2 + Math.sin(i * 1.7) * .45 - .75, 2.1, '#ffffff', .08, 14);
        for (let i = 0; i < 10; i++) { const x = -14.5 + i * 3.2, z = -13 - (i * 7 % 5) * .8; for (const [d, w, a] of [[0, 1.1, 0], [.75, .5, -.45], [-.75, .5, .45]]) q.raw(new q.T.PlaneGeometry(1, 1).rotateX(-PI / 2), x + d, .21, z + (d ? .12 : 0), w, 1, .14, '#e9fbff', { flat: 1, ry: a }); }
      }, (g, t) => { g.position.z = Math.sin(t * 1.1) * .32; });

      // ---- hải đăng
      const lx = -9, lz = -8.4;
      for (const [a, r, d, c] of [[.3, 1.3, 2.9, '#9aa3b5'], [1.2, 1.1, 3, '#b4bccb'], [2.2, 1.4, 2.7, '#8a93a7'], [3.3, 1.2, 3, '#a7b0c1'], [5.4, 1.2, 2.9, '#b4bccb']]) p.ball(lx + Math.cos(a) * d, .3, lz + Math.sin(a) * d * .9, r, c, { seg: 6, sy: .75 });
      p.cyl(lx, 0, lz, 3.1, 1.1, '#c3cad6', { r2: 2.85, seg: 18 }); p.post(lx, lz, 3.7);
      const R = u => 2.35 - .95 * u; for (let i = 0; i < 7; i++) p.cyl(lx, 1.1 + i * 1.45, lz, R(i / 7), 1.45, i % 2 ? WHITE : RED, { r2: R((i + 1) / 7), seg: 16, open: 1, flat: 1 });
      p.door(lx, 1.1, lz + 2.22, 1.25, 2.1, '#3f8fd6'); p.ball(lx, 3.45, lz + 2.2, .3, '#ffd23f', { seg: 9, sz: .4 });
      p.window(lx, 6, lz + 1.86, .75, .95); p.window(lx, 4.4, lz - 2.05, .75, .95, PI); p.window(lx, 7.4, lz - 1.72, .65, .8, PI); p.window(lx, 9.1, lz + 1.55, .65, .8); for (let i = 0; i < 3; i++) p.box(lx, 0, lz + 3.95 - i * .42, 1.7, .4 + i * .35, .45, '#e2e6ee');
      p.cyl(lx, 11.2, lz, 1.5, .35, '#3a4668', { r2: 2.15, seg: 18 }); p.cyl(lx, 11.55, lz, 2.2, .16, '#4b5a82', { seg: 18 }); p.raw(new p.T.TorusGeometry(1, .03, 4, 14), lx, 12.4, lz, 2.05, 2.05, 2.05, WHITE, { rx: PI / 2 });  for (let i = 0; i < 12; i++) p.box(lx + Math.cos(i * .5236) * 2.02, 11.7, lz + Math.sin(i * .5236) * 2.02, .1, .72, .1, WHITE);
      p.cyl(lx, 11.7, lz, 1.05, 1.75, '#fff0a0', { seg: 12, flat: 1 }); for (let i = 0; i < 6; i++) p.cyl(lx + Math.cos(i * 1.047 + .5) * 1.1, 11.7, lz + Math.sin(i * 1.047 + .5) * 1.1, .07, 1.75, '#3a4668', { seg: 5 });
      p.cyl(lx, 13.4, lz, 1.5, .16, '#c93c3c', { seg: 16 }); p.cone(lx, 13.55, lz, 1.45, 1.5, RED, { seg: 16 }); p.ball(lx, 15.1, lz, .24, '#ffd23f', { seg: 8 });
      p.part(lx, 12.55, lz, q => { for (const s of [0, PI]) { q.at(0, 0, 0, s, k => { k.cyl(0, 0, .9, .4, 7.5, '#fff3a0', { r2: 1.7, rx: PI / 2 + .07, seg: 14, open: 1, flat: 1 }); }); } }, (g, t) => {
        const m = g.children[0]; if (!g.userData.den) { g.userData.den = 1; m.material = new window.THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: .42, depthWrite: false, side: window.THREE.DoubleSide }); }
        g.rotation.y = t * .7;
      });

      // ---- chòi cứu hộ, biển tên
      p.at(1.2, 0, -7.2, 0, q => {
        for (const x of [-2.3, 2.3]) for (const z of [-1.3, 1.3]) q.cyl(x, 0, z, .17, 1.2, '#a86c3a', { seg: 7 });
        q.box(0, 1.1, .35, 5.8, .22, 4.1, WOOD); q.solid(0, .2, 5.8, 4.2);
        for (let i = 0; i < 9; i++) q.box(-2.13 + i * .5325, 1.3, -.5, .54, 2.6, 2.3, i % 2 ? '#ffffff' : '#7ed3ee');
        q.box(0, 1.35, .68, 1.5, 2.1, .1, WHITE); q.box(0, 1.35, .72, 1.25, 1.95, .1, '#ff9f43'); q.ball(.42, 2.3, .85, .09, '#ffd23f', { seg: 6 });
        q.window(-1.6, 2, .68, .95, .95); q.window(1.1, 2.1, -1.67, 1.1, 1, PI); buoy(q, -1.1, 2.6, -1.72, .5); buoy(q, 1.62, 2.5, .8, .5);
        q.roof(0, 3.9, -.2, 3.9, 1.35, 5.9, RED, { ry: PI / 2 });
        for (const s of [-1, 1]) { q.box(s * 1.95, 1.75, 2.3, 1.75, .13, .12, WHITE); for (const x of [1.2, 2.75]) q.box(s * x, 1.25, 2.3, .14, .85, .14, WHITE); q.box(s * 2.75, 1.75, 1.5, .12, .13, 1.7, WHITE); }
        for (let i = 0; i < 3; i++) q.box(0, 0, 2.6 + i * .36, 1.8, .9 - i * .3, .38, '#d99c5c');
        for (const s of [-1, 1]) q.cyl(s * 2.2, 4, 1.55, .1, 1.3, '#a86c3a', { seg: 6 });
        q.sign(0, 4.75, 1.65, 'BÃI BIỂN', { w: 5.4, h: 1.45, bg: '#2f9fe0', fg: '#ffffff', frame: WHITE });
        q.cyl(2.75, 1.2, -1.2, .07, 5.6, WHITE, { seg: 6 }); q.box(3.4, 5.95, -1.2, 1.3, .42, .06, '#ffd23f'); q.box(3.4, 5.53, -1.2, 1.3, .42, .06, RED);
      });

      // ---- lâu đài cát khổng lồ
      p.at(9.2, 0, -5.9, 0, q => {
        dot(q, 0, 0, 4.3, '#dcb06a', .11, 22); dot(q, 0, 0, 4, '#63cdee', .13, 22); q.cyl(0, 0, 0, 3.55, .55, SAND2, { r2: 3.3, seg: 18 }); q.post(0, 0, 3.7);
        const crown = (x, y, z, r, n) => { for (let i = 0; i < n; i++) { const a = i * 2 * PI / n; q.box(x + Math.cos(a) * r, y, z + Math.sin(a) * r, .3, .36, .3, SAND, { ry: -a }); } };
        const flag = (x, y, z, c) => { q.cyl(x, y, z, .05, 1.1, WHITE, { seg: 5 }); q.roof(x + .4, y + .8, z, .52, .76, .06, c, { rz: -PI / 2 }); };
        q.box(0, .5, .2, 4.4, 1.7, 3.6, SAND, { top: '#f7d391' }); for (let i = 0; i < 5; i++) q.box(-1.5 + i * .75, 2.2, 1.85, .42, .36, .3, SAND);
        for (const [x, z, h, c] of [[-2.2, 1.8, 2.5, '#ff7aa2'], [2.2, 1.8, 2.5, '#5fc27a'], [-2.1, -1.5, 3.3, '#ffd23f'], [2.1, -1.5, 3.3, '#9b7bff']]) { q.cyl(x, .4, z, .95, h, SAND, { r2: .82, seg: 10, top: '#f7d391', open: 1 }); q.cyl(x, .4 + h, z, 1, .22, SAND2, { seg: 10 }); q.cone(x, .62 + h, z, .95, 1.25, SAND2, { seg: 10, open: 1, top: '#f3c983' }); flag(x, 1.75 + h, z, c); q.box(x, .4 + h * .55, z + .84, .28, .55, .1, '#b87a3c'); }
        q.cyl(0, 2.1, -.5, 1.4, 2.3, SAND, { r2: 1.25, seg: 14, top: '#f7d391' }); q.cyl(0, 4.4, -.5, 1.5, .25, SAND2, { seg: 14 }); crown(0, 4.6, -.5, 1.28, 8); q.cone(0, 4.6, -.5, 1, 1.5, SAND2, { seg: 12, top: '#f3c983' }); flag(0, 5.95, -.5, RED);
        q.box(0, .5, 2, 1.15, .85, .12, '#a5652f', { flat: 1 }); q.cyl(0, 1.35, 1.94, .575, .12, '#a5652f', { rx: PI / 2, seg: 14, flat: 1 });
        q.box(0, .28, 3.1, 1.2, .14, 2.3, WOOD, { rx: .17 });
        for (const [x, y, c] of [[-1, 1.5, '#ff9fb2'], [1, 1.5, '#ff9fb2'], [0, 3.3, '#fff3df']]) q.ball(x, y, y > 3 ? .83 : 2, .24, c, { seg: 5, sz: .4 });
      });
      crab(p, 4.8, -3, .35); bucket(p, 13.4, -2.8, '#3fa9f5'); p.cyl(14.5, .1, -2.6, .07, 1.3, WOOD, { seg: 6, rz: .35 }); p.ball(14.55, .12, -2.6, .34, RED, { seg: 7, sz: .3 });

      // ---- dù, khăn, đồ chơi bãi biển
      parasol(p, -5.2, -4.3, '#ff9f43', .1); towel(p, -6.2, -3.3, '#ff7aa2', .12); towel(p, -3.9, -3.3, '#3fc1c9', -.08);
      parasol(p, 14.3, 10.4, '#ff5d7c', -.06); towel(p, 14, 8.5, '#ffd23f'); parasol(p, -14.2, 8, '#3fa9f5', .06); towel(p, -14, 9.7, '#b48cff');
      gores(p, melon, 6, [RED, WHITE, '#ffd23f', WHITE, '#3fa9f5', WHITE], -13.2, .75, -2.6, .75, .75, .75, { rz: .5, rx: .3 }); buoy(p, -14.3, .2, 4.6, .62, { rx: PI / 2 }); bucket(p, -12.7, 5.6, '#ff7aa2');
      [['#ff7a6b', '#ffd23f'], ['#3fc1c9', '#ffffff'], ['#ffd23f', '#ff7aa2']].forEach(([a, b], i) => { const x = 14 + i * .95, z = -9.4 + i * .25; p.ball(x, 1.75, z, .48, a, { seg: 8, ry2: 1.85, sz: .28, rx: -.1 }); p.ball(x, 1.75, z + .06, .17, b, { seg: 5, ry2: 1.7, sz: .8, rx: -.1 }); }); p.box(14.95, .9, -9.55, 3.2, .16, .16, WOOD); for (const s of [-1, 1]) p.box(14.95 + s * 1.5, 0, -9.65, .16, 1.1, .16, WOOD); p.solid(14.95, -9.4, 3.2, .7);
      for (const [x, z, c, s, r] of [[-11.9, 1, '#ff8a5c', 1, .3], [12.1, 12.4, '#ff8fab', 1.1, 1], [-12.3, 13.6, '#ffb347', 1.2, .6], [5.9, -1.7, '#ff8fab', .9, .2], [-8.3, -2, '#ffb347', 1, .8]]) star(p, x, z, c, s, r);
      for (const [x, z, s] of [[-15.2, -4.6, 1.35], [15.3, -5.6, 1.4], [15.9, 8.4, .95], [-15.4, 1.6, 1.05]]) { palm(p, x, z, s); }
      for (const s of [-1, 1]) { p.lamp(s * 15.4, 15.3); p.bench(s * 14.6, s > 0 ? 13.6 : 12.2, -s * PI / 2); }
      for (let i = 0; i < 16; i++) p.raw(new p.T.PlaneGeometry(1, 1).rotateX(-PI / 2), -15 + i * 2, .05, 15.5, 1.86, 1, 1, i % 2 ? '#dba468' : '#cf955a', { flat: 1 });                                       // lối ván gỗ
      for (let i = 0; i < 6; i++) dot(p, -9.6 + (i * 5.3 % 19.6), 1 + (i * 3.7 % 12), .35 + (i % 3) * .2, '#f7dfa8', .02, 10);             // vết lõm trên cát

      // ---- cá voi phun nước, thuyền buồm, hải âu
      p.at(-3.2, .1, -14.2, -.3, q => { q.ball(0, .35, 0, 1.75, '#3f7fd0', { seg: 11, sy: .78, sz: .8, flat: 1 }); q.ball(.18, .02, .16, 1.6, '#eaf6ff', { seg: 9, sy: .55, sz: .8, flat: 1 }); q.ball(1.05, .85, .98, .13, '#2b2140', { seg: 5 }); q.ball(1.09, .9, 1.09, .045, '#ffffff', { seg: 5 }); q.ball(-1.75, .75, 0, .75, '#3f7fd0', { seg: 7, sy: .5, sz: .5, rz: -.7 }); for (const s of [-1, 1]) q.ball(-2.25, 1.4, s * .42, .6, '#3f7fd0', { seg: 6, sy: .35, sz: .6, ry: s * .7, rz: -.4 }); q.cyl(.1, 1.6, 0, .1, .9, '#c8f1ff', { r2: .16, seg: 6, flat: 1 }); for (let i = 0; i < 5; i++) q.ball(.1 + Math.cos(i * 1.257) * .42, 2.55 - (i % 2) * .15, Math.sin(i * 1.257) * .42, .22, '#c8f1ff', { seg: 5, flat: 1 }); });
      p.part(5.6, .1, -15, q => { light(q); q.soft(0, 0, 0, 3, .75, 1.2, '#ff9f43', { b: .3 }); q.cone(1.4, .38, 0, .42, .95, '#ff9f43', { seg: 8, rz: -PI / 2 }); q.box(0, .62, 0, 2.8, .16, 1.24, WHITE); q.cyl(.1, .6, 0, .08, 4, '#a86c3a', { seg: 6 }); for (let i = 0; i < 4; i++) q.box(-.02 - (1.75 - i * .42) / 2, 1.05 + i * .8, 0, 1.75 - i * .42, .8, .07, i % 2 ? WHITE : '#ff7aa2', { flat: 1 }); for (let i = 0; i < 3; i++) q.box(.2 + (1.05 - i * .33) / 2, 1.05 + i * .8, 0, 1.05 - i * .33, .8, .07, '#fff3c4', { flat: 1 }); q.box(.42, 4.4, 0, .6, .3, .05, RED); }, (g, t) => { g.position.x = 5.6 + Math.sin(t * .22) * 1.1; g.position.y = .1 + Math.sin(t * 1.6) * .1; g.rotation.z = Math.sin(t * 1.3) * .06; });
      p.part(-4, 8.6, -8, q => { light(q); for (let i = 0; i < 3; i++) q.at(Math.cos(i * 2.1) * (6.5 + i), i * .8, Math.sin(i * 2.1) * (5 + i * .5), -i * 2.1, k => { k.ball(0, 0, 0, .28, '#ffffff', { seg: 6, sz: 2.2 }); k.ball(0, .16, .55, .22, '#ffffff', { seg: 6 }); k.cone(0, .12, .72, .08, .3, '#ffb347', { seg: 5, rx: PI / 2 }); for (const s of [-1, 1]) { k.ball(s * .62, .16, 0, .6, '#ffffff', { seg: 6, sy: .12, sz: .45, rz: s * .35 }); k.ball(s * 1.3, .3, -.08, .35, '#7f8ea3', { seg: 5, sy: .14, sz: .5, rz: -s * .15 }); } }); }, (g, t) => { g.rotation.y = -t * .35; g.position.y = 8.6 + Math.sin(t * .9) * .5; });
    } });
})();


// Công Trường Khối Màu: toà nhà xếp bằng khối đồ chơi khổng lồ (mỗi cột ghi số khối của nó), cần cẩu biết cười chở một khối vuông từ xe tải sang nhà rồi lại chở về
(function () {
  const C = G.CITY, PI = Math.PI, SUN = '#ffcb45', CREAM = '#fff3dc', CORAL = '#ff7a6b', TEAL = '#45b5c4', LEAF = '#7bcf6a', GRAPE = '#a98bf0', SKY = '#6db8f5', PEACH = '#ff9f55', INK = '#2b3560', STEEL = '#b9c6d6', WOOD = '#d59a5b';
  const flat = { rx: PI / 2, flat: 1 };
  const S = 2.5, GAP = 2.56, F = -6.6, ZC = -9.2;                                // cạnh khối, bước cột, mặt tiền, tâm sâu
  const TX = 8, REACH = 6.4, TOP = 14.4, A0 = -.8, A1 = -PI;                      // cần cẩu: chân, tầm với, độ cao tay cần, góc ở xe tải, góc ở toà nhà
  // khối bo cạnh gọn (44 tam giác): 6 mặt, 12 cạnh vát, 8 góc; pháp tuyến theo mặt nên cạnh vát trông tròn
  const geo = {};
  const blk = (q, x, y, z, w, h, d, c, o = {}) => {
    const b = Math.min(o.b || .18, w / 3, h / 3, d / 3), key = [w, h, d, b].join();
    if (!geo[key]) {
      const P = [], N = [], I = [], H = [w / 2, h / 2, d / 2], id = {}, sg = [-1, 1];
      for (let a = 0; a < 3; a++) for (const s of sg) for (const u of sg) for (const v of sg) { const k = [0, 0, 0], n = [0, 0, 0], e = [(a + 1) % 3, (a + 2) % 3], c3 = [0, 0, 0]; k[a] = s * H[a]; k[e[0]] = u * (H[e[0]] - b); k[e[1]] = v * (H[e[1]] - b); n[a] = s; c3[a] = s; c3[e[0]] = u; c3[e[1]] = v; id[a + ':' + c3] = P.length / 3; P.push(k[0], k[1] + h / 2, k[2]); N.push(...n); }
      const tri = (i, j, k, out) => { const p = m => [P[m * 3], P[m * 3 + 1], P[m * 3 + 2]], A = p(i), B = p(j), D = p(k), e = B.map((v, m) => v - A[m]), g = D.map((v, m) => v - A[m]); const dot = (e[1] * g[2] - e[2] * g[1]) * out[0] + (e[2] * g[0] - e[0] * g[2]) * out[1] + (e[0] * g[1] - e[1] * g[0]) * out[2]; I.push(...(dot > 0 ? [i, j, k] : [i, k, j])); };
      const quad = (i, j, k, l, out) => { tri(i, j, k, out); tri(j, l, k, out); }, V = (a, c3) => id[a + ':' + c3];
      for (let a = 0; a < 3; a++) { const e = (a + 1) % 3, g = (a + 2) % 3, mk = (x1, x2, x3) => { const m = [0, 0, 0]; m[a] = x1; m[e] = x2; m[g] = x3; return m; };
        for (const s of sg) { quad(V(a, mk(s, -1, -1)), V(a, mk(s, 1, -1)), V(a, mk(s, -1, 1)), V(a, mk(s, 1, 1)), mk(s, 0, 0));
          for (const u of sg) quad(V(a, mk(s, u, -1)), V(e, mk(s, u, -1)), V(a, mk(s, u, 1)), V(e, mk(s, u, 1)), mk(s, u, 0)); } }
      for (const i of sg) for (const j of sg) for (const k of sg) tri(V(0, [i, j, k]), V(1, [i, j, k]), V(2, [i, j, k]), [i, j, k]);
      const T = window.THREE, g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setIndex(I); geo[key] = g;
    }
    return q.raw(geo[key], x, y, z, 1, 1, 1, c, o);
  };
  const ease = (a, b, x) => { const u = Math.max(0, Math.min(1, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
  const crane = t => { const k = t % 20, m = k < 10 ? k : 20 - k, s = ease(3.2, 6.8, m), up = ease(1.2, 3.4, m) - ease(6.6, 8.8, m); return { a: A0 + (A1 - A0) * s, y: (1.72 + 1.2 * s) * (1 - up) + 8.4 * up, up }; };
  // khối đồ chơi: hộp bo tròn, núm vuông vát to trên đầu
  const knob = (q, x, y, z, c) => q.cyl(x, y, z, 1.05, .34, c, { seg: 4, r2: .82, ry: PI / 4 });
  const smile = (q, x, y, z, r, c = INK) => { for (let i = -2; i <= 2; i++) q.box(x + i * r * .3, y + i * i * r * .07, z, r * .34, r * .16, .06, c, { rz: i * .26, flat: 1 }); };
  // hình khảm trên mặt khối: tròn, tam giác, sao, cửa sổ, số
  const inlay = (q, kind, x, y, z, c) => {
    if (kind === 'star') { for (let i = 0; i < 5; i++) q.at(x, y, z, 0, k => k.cone(-Math.sin(i * 1.2566) * .3, Math.cos(i * 1.2566) * .3, .02, .36, .62, c, { seg: 4, rz: i * 1.2566, flat: 1 })); q.cyl(x, y, z - .05, .46, .16, c, { ...flat, seg: 10 }); return; }
    if (kind === 'tri') { q.cyl(x, y - .12, z - .02, .92, .12, c, { rx: PI / 2, ry: PI, seg: 3, flat: 1 }); return; }
    if (kind === 'win') { q.box(x, y - .8, z, 1.6, 1.6, .2, CREAM); q.box(x, y - .62, z + .09, 1.24, 1.24, .08, '#8fd9ff', { top: '#d6f4ff' }); q.box(x, y - .62, z + .13, .1, 1.24, .06, CREAM); q.box(x, y - .05, z + .13, 1.24, .1, .06, CREAM); return; }
    q.cyl(x, y, z - .05, .92, .14, CREAM, { ...flat, seg: 14 }); if (kind === 'dot') q.cyl(x, y, z + .06, .56, .08, c, { ...flat, seg: 12 });
    else q.sign(x, y - .72, z + .13, kind, { w: 1.44, h: 1.44, bg: 'none', fg: c, board: false });
  };
  // bạn thợ tí hon đội mũ cứng, chân ở gốc
  const buddy = (q, x, y, z, c, ear, ry = 0, s = 1) => q.at(x, y, z, ry, k => {
    for (const e of [-1, 1]) { k.box(e * .17, 0, .06, .24, .2, .34, c); k.cyl(e * .33, 1.32, 0, .15, .2 * ear, c, { seg: 5, r2: .09 }); k.box(e * .15, 1.07, .37, .09, .12, .08, INK); }
    k.cyl(0, .12, 0, .36, .68, PEACH, { seg: 7, r2: .27 }); k.box(0, .4, 0, .62, .1, .62, '#fff6b8'); k.ball(0, 1.05, 0, .43, c, { seg: 7 }); k.box(0, .86, .34, .26, .18, .14, CREAM); k.box(0, .98, .49, .09, .07, .05, INK);
    k.ball(0, 1.28, 0, .43, SUN, { seg: 7, sy: .72 }); k.cyl(0, 1.26, .04, .54, .06, SUN, { seg: 10 });
    k.cyl(-.3, .68, 0, .08, .5, c, { seg: 4, rz: 2.2 }); k.cyl(.3, .68, 0, .08, .55, c, { seg: 4, rz: -.6 });
  }, s);
  const coneT = (p, x, z, s = 1) => { p.box(x, 0, z, .8 * s, .1, .8 * s, CORAL); p.cyl(x, .1, z, .3 * s, .95 * s, '#ff8a4c', { seg: 7, r2: .07 * s }); p.cyl(x, .4 * s, z, .235 * s, .22 * s, CREAM, { seg: 7, r2: .185 * s }); };

  C.block({ id: 'build', at: [3, 4], name: 'Công Trường Khối Màu', icon: '🏗️', ground: '#f1dcb4', high: 18.8,
    build(p) {
      // ---- nền: sân đất, thảm xốp nhiều màu ở sân chơi
      p.slab(0, -9.2, 33, 15, '#dcc59c', .05); p.slab(-3.6, -8.6, 14.6, 8, '#cfc6b8', .08);
      const PAL = ['#ffd98a', '#ffb9a6', '#a9e2dc', '#cdbdf7', '#bfe6a8'];
      p.slab(0, 7.8, 16.4, 9.9, CREAM, .05); for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) { const x = (i - 2) * 3.2, z = 7.8 + (j - 1) * 3.2; p.slab(x, z, 3.04, 3.04, PAL[(i + j * 2) % 5], .08); if ((i + j) % 2) p.slab(x, z, 1.15, 1.15, CREAM, .1, { ry: PI / 4 }); }

      // ---- toà nhà: năm cột cao 3, 4, 5, 3, 1 khối
      const cx = i => -8.72 + i * GAP, N = [3, 4, 5, 3, 1];
      const COL = [[TEAL, PEACH, LEAF], [CORAL, SUN, SKY, GRAPE], [SUN, LEAF, CORAL, TEAL, PEACH], [GRAPE, SKY, SUN], [LEAF]];
      const ART = [['win', '', '3'], ['', '', 'win', '4'], ['win', '', 'win', 'star', '5'], ['dot', 'win', '3'], ['1']];
      N.forEach((n, i) => { for (let j = 0; j < n; j++) {
        const x = cx(i), y = .1 + j * S, c = COL[i][j], a = ART[i][j];
        blk(p, x, y, ZC, S, S - .03, 5.1, c, { b: .2 }); if (j === n - 1 && i !== 0) for (const e of [-1, 1]) knob(p, x, y + S - .05, ZC + e * 1.25, c);
        if (a) inlay(p, a, x, y + S / 2, F + .06, a === 'star' ? '#ffe07a' : { 3: '#e8604c', 4: '#7a5fd0', 5: '#e8752d', 1: '#3f9e4c' }[a] || CORAL);
        if ((i + j) % 2 === 0 && j < 4 && i) p.at(x, y + S / 2, ZC - 2.61, PI, q => inlay(q, ['win', 'tri', 'win'][(i * 2 + j) % 3], 0, 0, 0, c === SUN ? CORAL : SUN));   // mặt sau cũng có hình
      } });
      p.solid(-3.6, ZC, 12.9, 5.2);
      // mái tam giác, tháp nhọn có cờ
      p.roof(cx(0), 7.55, ZC, 2.9, 1.9, 5.5, CORAL, { top: '#ff9a83' }); p.cyl(cx(0), 8.25, F + .16, .4, .1, CREAM, { ...flat, seg: 14 });
      p.cyl(cx(2), 12.55, F + 1.3, .06, 2.5, INK, { seg: 5 }); p.box(cx(2) + .72, 14.1, F + 1.3, 1.36, .85, .06, CORAL); p.ball(cx(2), 15.1, F + 1.3, .16, SUN, { seg: 6 });
      // mặt bên: cửa sổ và hình khảm
      for (const y of [1.35, 3.85, 6.35]) p.at(cx(0) - 1.26, y, ZC, -PI / 2, q => { inlay(q, 'win', -1.2, 0, 0); inlay(q, y < 5 ? 'tri' : 'dot', 1.2, 0, 0, SUN); });
      p.at(cx(4) + 1.26, 1.35, ZC, PI / 2, q => { inlay(q, 'tri', 1.2, 0, 0, SUN); inlay(q, 'dot', -1.2, 0, 0, CORAL); }); p.at(cx(3) + 1.26, 6.35, ZC, PI / 2, q => inlay(q, 'win', 0, 0, 0));
      // cổng vòm
      const D = cx(1); p.box(D, .1, F - .05, 1.9, 1.35, .3, CREAM); p.cyl(D, 1.45, F - .05, .95, .15, CREAM, { ...flat, seg: 18 }); p.box(D, .1, F + .04, 1.5, 1.35, .3, INK); p.cyl(D, 1.45, F, .75, .19, INK, { ...flat, seg: 18 });
      p.box(D, .1, F + .7, 2.2, .16, 1.3, '#e9d6ae'); for (const s of [-1, 1]) p.ball(D + s * .95, 2.35, F + .15, .16, '#fff3b0', { seg: 6 });
      p.sign(cx(1), 4.05, F + .3, 'CÔNG TRƯỜNG', { w: 5.6, h: .95, bg: INK, fg: '#ffe07a', frame: CREAM }); p.sign(cx(1), 2.72, F + .3, 'KHỐI MÀU', { w: 6.6, h: 1.25, bg: CORAL, fg: '#ffffff', frame: CREAM });

      // ---- giàn giáo, thang, các bạn thợ
      const GX = cx(3); for (const x of [-1.2, 1.2]) for (const z of [-6.25, -4.75]) p.cyl(GX + x, 0, z, .09, 5.5, CORAL, { seg: 6 });
      for (const y of [2.6, 5.1]) p.box(GX, y, -5.5, 2.7, .14, 1.7, WOOD); p.box(GX, 3.5, -4.75, 2.4, .1, .08, CORAL); p.solid(GX, -5.5, 2.7, 1.8);
      for (const s of [-1, 1]) p.box(GX + .55 + s * .32, 0, -4.2, .1, 3.5, .1, SUN, { rx: -.16 }); for (let i = 0; i < 5; i++) p.box(GX + .55, .45 + i * .6, -4.27 - i * .097, .64, .09, .09, SUN); p.solid(GX, -4.4, 1.6, .7);
      buddy(p, GX - .55, 2.74, -5.4, '#ffffff', 2.4, .15, .98); buddy(p, cx(3) + .1, 7.94, ZC + 2, '#b9b4c4', 1.2, .4, 1.15); buddy(p, 9.6, .05, -2.9, '#d9a066', 1, .5, 1.25); p.post(9.6, -2.9, .5);
      for (const [x, c] of [[-.95, SKY], [-.4, CORAL]]) { p.cyl(GX + x, 5.24, -5, .22, .4, c, { seg: 7 }); p.cyl(GX + x, 5.6, -5, .24, .06, CREAM, { seg: 7 }); }

      // ---- cần cẩu tháp
      p.box(TX, 0, ZC, 3.4, .55, 3.4, '#cfc6b8'); p.solid(TX, ZC, 3.4, 3.4); blk(p, TX, .5, ZC, 2.3, .8, 2.3, INK, { b: .15 });
      for (const a of [-1, 1]) for (const b of [-1, 1]) p.box(TX + a * .68, 1.2, ZC + b * .68, .24, 11.9, .24, SUN);
      for (let i = 0; i < 6; i++) { const y = 1.35 + i * 1.95, e = i % 2 ? 1 : -1; for (const s of [-1, 1]) { p.box(TX, y, ZC + s * .68, 1.5, .14, .14, SUN); if (i % 2) p.box(TX + s * .68, y, ZC, .14, .14, 1.5, SUN); p.box(TX - e * .68, y + .06, ZC + s * .68, .12, 2.3, .12, '#ffb52e', { rz: -e * .61 }); p.box(TX + s * .68, y + .06, ZC - e * .68, .12, 2.3, .12, '#ffb52e', { rx: e * .61 }); } }
      p.part(TX, 13, ZC, q => {                                                    // buồng lái có mặt cười, tay cần hướng +x
        q.cyl(0, 0, 0, 1.15, .3, INK, { seg: 14 }); blk(q, .15, .25, 0, 2.3, 2, 2.1, SUN, { b: .4, top: '#ffe07a' });
        for (const s of [-1, 1]) { q.ball(1.24, 1.42, s * .48, .38, '#ffffff', { seg: 8 }); q.ball(1.52, 1.4, s * .46, .2, INK, { seg: 6 }); q.box(1.68, 1.46, s * .42, .06, .11, .11, '#ffffff'); q.ball(1.2, .82, s * .78, .2, '#ff9fb2', { seg: 5 }); q.box(.1, .85, s * 1.02, 1.1, .85, .1, '#8fd9ff', { top: '#d6f4ff' }); }
        q.at(1.3, .62, 0, PI / 2, k => smile(k, 0, 0, 0, .55));
        q.ball(.1, 2.15, 0, 1.12, CORAL, { seg: 11, sy: .72 }); q.cyl(.25, 2.1, 0, 1.38, .13, CORAL, { seg: 14 }); blk(q, .1, 2.1, 0, 2.1, .98, .32, CREAM, { b: .14 });      // mũ cứng
        for (const s of [-1, 1]) { q.box(5.1, 1.5, s * .52, 7.4, .18, .16, CORAL); q.box(-2.3, 1.5, s * .52, 3.4, .18, .16, CORAL); }
        q.box(5.2, 2.5, 0, 7, .16, .16, CORAL); for (let i = 0; i < 6; i++) for (const s of [-1, 1]) q.box(2.1 + i * 1.18, 1.6, s * .3, .1, 1.2, .1, CREAM, { rz: i % 2 ? .5 : -.5, rx: -s * .42 });
        q.box(8.8, 1.45, 0, .22, 1.2, 1.3, SUN); blk(q, -3.6, .45, 0, 1.5, 1.5, 1.7, GRAPE, { b: .2 }); for (const s of [-1, 1]) q.box(-3.6, .95, s * .84, .7, .45, .1, CREAM);
        q.box(REACH, 1.2, 0, .8, .3, .9, INK);
      }, (g, t) => { g.rotation.y = crane(t).a; });
      const spot = (g, t) => { const c = crane(t); g.position.x = TX + Math.cos(c.a) * REACH; g.position.z = ZC - Math.sin(c.a) * REACH; return c; };
      p.part(TX + 4.5, TOP, -4.6, q => q.cyl(0, -1, 0, .06, 1, INK, { seg: 5 }), (g, t) => { const c = spot(g, t); g.scale.y = TOP - c.y - 3.2; });
      p.part(TX + 4.5, 1.72, -4.6, q => {                                          // khối vuông biết cười
        blk(q, 0, 0, 0, 2.2, 2.1, 2.2, GRAPE, { b: .25, top: '#c3aaff' }); q.cyl(0, 2.05, 0, .9, .28, GRAPE, { seg: 4, r2: .7, ry: PI / 4 });
        q.at(0, 0, 0, 0, k => { for (const s of [-1, 1]) { k.ball(s * .42, 1.25, 1.1, .17, INK, { seg: 6, sz: .5 }); { k.ball(s * .42 + .05, 1.32, 1.19, .06, '#ffffff', { seg: 4 }); k.ball(s * .74, .92, 1.1, .16, '#ffb3d1', { seg: 5, sz: .3 }); } } smile(k, 0, .72, 1.12, .55); });
        for (const a of [-1, 1]) q.cyl(a * .85, 2, 0, .05, 1.35, INK, { seg: 4, rz: a * .72 }); q.box(0, 2.9, 0, .36, .34, .3, SUN); for (const e of [1, 2, 3]) q.at(e === 2 ? 0 : (2 - e) * 1.1, 1.05, e === 2 ? -1.1 : 0, e * PI / 2, k => k.cyl(0, 0, -.04, .6, .1, '#c9b4ff', { ...flat, seg: 12 }));
      }, (g, t) => { const c = spot(g, t); g.position.y = c.y; g.rotation.y = Math.sin(t * 1.3) * .12 * c.up; g.rotation.z = Math.sin(t * 1.9) * .05 * c.up; });

      // ---- xe tải đồ chơi đứng chờ
      p.at(12.7, 0, -4.6, 0, q => {
        q.box(.3, .5, 0, 4.2, .3, 1.7, INK); blk(q, -.3, .8, 0, 3, .4, 2.5, TEAL, { b: .1 }); for (const s of [-1, 1]) q.box(-.3, 1.15, s * 1.2, 3, .5, .14, TEAL); q.box(-1.75, 1.15, 0, .14, .5, 2.4, TEAL);
        blk(q, 1.95, .75, 0, 1.4, 2, 2.3, CORAL, { b: .25 }); q.box(2.62, 1.65, 0, .1, .75, 1.7, '#a9e6ff'); for (const s of [-1, 1]) { q.box(2, 1.65, s * 1.13, .8, .72, .08, '#a9e6ff'); q.ball(2.65, 1.05, s * .75, .2, '#fff3b0', { seg: 6 }); } for (const x of [-1.2, 1.75]) { q.cyl(x, .52, -1.17, .52, 2.34, INK, { ...flat, seg: 12 }); q.cyl(x, .52, -1.22, .26, 2.44, SUN, { ...flat, seg: 7 }); }
        q.solid(.1, 0, 5, 2.6);
      });

      // ---- máy trộn kẹo dẻo xi măng, thùng quay
      p.at(5.1, 0, -4.4, 0, q => { for (const s of [-1, 1]) { q.box(s * 1.02, 0, 0, .18, 1.75, .2, CORAL); q.box(s * 1.02, 0, 0, .3, .16, 1.7, CORAL); q.cyl(s * 1.02 + .16, 1.6, 0, .24, .32, SUN, { rz: PI / 2, seg: 8 }); } q.solid(0, 0, 2.4, 1.8); });
      p.part(5.1, 1.65, -4.4, q => { q.cyl(0, -.8, 0, .5, .45, SKY, { seg: 12, r2: .85 }); q.cyl(0, -.35, 0, .85, .55, SKY, { seg: 12 }); q.cyl(0, .2, 0, .85, .75, SKY, { seg: 12, r2: .48 }); q.cyl(0, .92, 0, .56, .12, CREAM, { seg: 12 }); q.cyl(0, 1, 0, .4, .06, '#ffb9d2', { seg: 10 });
        for (let i = 0; i < 6; i++) { const a = i * PI / 3; q.box(Math.sin(a) * .85, -.33, Math.cos(a) * .85, .3, .5, .07, i % 2 ? SUN : CREAM, { ry: a }); } }, (g, t) => { g.rotation.set(.75, t * 1.3, 0); });

      // ---- chi tiết nhỏ quanh sân
      [[1, CORAL], [2, SUN], [3, TEAL]].forEach(([n, c], i) => { for (let j = 0; j < n; j++) blk(p, -15.2 + i * 1.3, j * 1.24, -4.2, 1.22, 1.22, 1.22, c, { b: .12 }); p.sign(-15.2 + i * 1.3, (n - 1) * 1.24 + .14, -3.56, String(n), { w: .94, h: .94, bg: 'none', fg: '#ffffff', board: false }); }); p.solid(-13.9, -4.2, 3.9, 1.3);       // bậc thang 1, 2, 3
      p.cone(14, 0, 1.6, 1.35, 1.15, '#f4cd7c', { seg: 12 }); p.post(14, 1.6, 1.1); p.cyl(14.3, .7, 1.5, .05, 1.3, WOOD, { seg: 5, rz: -.3 }); p.box(14.7, 1.93, 1.5, .4, .1, .1, CORAL, { rz: -.3 });              // đống cát, xẻng
      for (const [x, y, z, c] of [[13.4, 0, 9.4, SKY], [14.6, 0, 9.2, SUN], [14, .8, 9.3, CORAL]]) blk(p, x, y, z, 1.15, .8, 1.15, c, { b: .12 }); p.solid(14, 9.3, 2.5, 1.2);
      for (const [x, z] of [[-12.6, -1.6], [-14.6, 7.2]]) coneT(p, x, z);
      for (const s of [-1, 1]) { p.at(s * 14.2, 0, 13.4, 0, q => { for (const e of [-1, 1]) { q.box(e * .95, 0, 0, .14, 1.2, .5, INK); q.ball(e * .95, 1.38, 0, .2, SUN, { seg: 5 }); } for (let i = 0; i < 6; i++) q.box(-1.05 + i * .42, .62, 0, .42, .5, .16, i % 2 ? CREAM : CORAL); q.solid(0, 0, 2.3, .5); }); p.lamp(s * 15.8, 15.4); p.tree(s * 15, -14.8, { s: 1.15, kind: 'pine' }); }
      p.bush(-14.4, 10.2, 1.1);
    } });
})();


// Khu Cắm Trại: lều to, thác nước, rừng thông, bếp lửa trại
(function () {
  const C = G.CITY, PI = Math.PI, sin = Math.sin, cos = Math.cos;
  const geo = {}, mem = (k, f) => geo[k] || (geo[k] = f(window.THREE));
  const rockGeo = () => mem('rock', T => new T.IcosahedronGeometry(1, 0));
  // tam giác phẳng có bề dày: cánh cửa lều
  const triGeo = (k, a) => mem(k, T => new T.ExtrudeGeometry(new T.Shape(a.map(v => new T.Vector2(...v))), { depth: .1, bevelEnabled: false }));
  // cầu nhỏ dùng khối ít mặt, nón không đáy: đỡ tốn tam giác
  const dot = k => mem('dot' + k, T => new T.OctahedronGeometry(1, k));
  const ball = (p, x, y, z, r, c, o = {}) => r < .46 ? p.raw(dot(r < .13 && c !== '#2b2140' ? 0 : 1), x, y, z, r, r * (o.sy || 1), r * (o.sz || 1), c, o) : p.ball(x, y, z, r, c, o);
  const coneGeo = n => mem('cone' + n, T => { const g = new T.ConeGeometry(1, 1, n, 1, true).translate(0, .5, 0), a = [], P = g.attributes.position, I = g.index, k = i => [0, 1, 2].map(j => P.getX(I.getX(i + j)).toFixed(4) + P.getY(I.getX(i + j)).toFixed(4) + P.getZ(I.getX(i + j)).toFixed(4)); for (let i = 0; i < I.count; i += 3) if (new Set(k(i)).size === 3) a.push(I.getX(i), I.getX(i + 1), I.getX(i + 2)); g.setIndex(a); return g; });
  const cone = (p, x, y, z, r, h, c, o = {}) => p.raw(coneGeo(o.seg || 8), x, y, z, r, h, r, c, o);
  const flat = (p, x, z, r, c, y, n = 14) => p.raw(mem('flat' + n, T => new T.CircleGeometry(1, n).rotateX(-PI / 2)), x, y, z, r, 1, r, c, { flat: 1 });
  const flowers = (p, x, z, n, w, d) => { const K = ['#ff7aa2', '#ffd23f', '#ff9f43', '#b48cff', '#ffffff']; for (let i = 0; i < n; i++) { const a = x + ((i * 37 % 10) / 10 - .45) * w, b = z + ((i * 53 % 10) / 10 - .45) * d; p.cyl(a, 0, b, .06, .55, '#4aa84e', { seg: 6, open: true }); p.cyl(a, .5, b, .12, .16, K[i % 5], { r2: .27, seg: 6 }); p.raw(dot(0), a, .67, b, .11, .1, .11, '#ffb800'); } };
  const bush = (p, x, z, s, c = '#5bbf50') => { p.raw(dot(2), x, .4 * s, z, .78 * s, .72 * s, .75 * s, c, { top: '#93dc6b' }); p.raw(dot(1), x + .62 * s, .3 * s, z + .15, .52 * s, .48 * s, .5 * s, c, { top: '#93dc6b' }); };
  const rock = (p, x, y, z, sx, sy, sz, c, ry = 0, top) => p.raw(rockGeo(), x, y, z, sx, sy, sz, c, { ry, top });
  const pine = (p, x, z, s, c = 0, y = 0) => {
    const [a, b] = [['#2f8f56', '#6fcb6a'], ['#23805a', '#58bd74'], ['#3f9a4a', '#8fd765']][c % 3];
    p.cyl(x, y, z, .3 * s, 1.5 * s, '#8a5a34', { seg: 6, open: true }); if (!y) p.post(x, z, .5 * s);
    for (let i = 0; i < 4; i++) cone(p, x, y + (.95 + i * .95) * s, z, (1.6 - i * .34) * s, 1.65 * s, a, { seg: 8, top: b, ry: i * .4 });
  };
  const log = (p, x, y, z, r, L, ry, c = '#9a6538') => p.at(x, y, z, ry, q => { q.cyl(-L / 2, r, 0, r, L, c, { rz: -PI / 2, seg: 9 }); for (const s of [-1, 1]) q.cyl(s * (L / 2 + .01) - .02, r, 0, r * .84, .04, '#f0cf98', { rz: -PI / 2, seg: 9, flat: 1 }); });
  const shroom = (p, x, z, s, c = '#ff5d5d') => { p.cyl(x, 0, z, .16 * s, .5 * s, '#fff3df', { seg: 7 }); ball(p, x, .5 * s, z, .42 * s, c, { seg: 9, sy: .7 }); for (let i = 0; i < 3; i++) ball(p, x + cos(i * 1.1 + .4) * .27 * s, .64 * s, z + sin(i * 1.1 + .4) * .27 * s, .085 * s, '#ffffff', { seg: 5 }); };
  const lantern = (p, x, z) => { p.cyl(x, 0, z, .14, 2.5, '#8a5a34', { seg: 6, open: true }); p.box(x + .3, 2.3, z, .9, .12, .12, '#8a5a34'); p.cyl(x + .6, 1.6, z, .24, .5, '#ffe27a', { seg: 6 }); cone(p, x + .6, 2.08, z, .32, .22, '#d9483b', { seg: 8 }); p.cyl(x + .6, 1.52, z, .28, .1, '#d9483b', { seg: 6 }); p.post(x, z, .25); };
  const lights = (p, a, b, sag, n) => { const K = ['#ffd23f', '#ff7a6b', '#7ae0ff', '#b48cff', '#7ed957']; for (let i = 0; i < n; i++) { const u = i / (n - 1), y = a[1] + (b[1] - a[1]) * u - sin(u * PI) * sag; p.raw(rockGeo(), a[0] + (b[0] - a[0]) * u, y, a[2] + (b[2] - a[2]) * u, .19, .23, .19, K[i % 5]); } };

  // mặt nước thác: tấm lưới uốn theo vách đá, màu trôi xuống
  const PATH = [[8.75, -12.6], [8.75, -11.5], [8.3, -10.95], [4.55, -10.75], [4.3, -9.7], [3.8, -9.2], [.25, -8.9]];
  const waterGeo = () => mem('water', T => {
    const g = new T.PlaneGeometry(1, 1, 8, 25), P = g.attributes.position, len = PATH.slice(1).map((q, i) => Math.hypot(q[0] - PATH[i][0], q[1] - PATH[i][1])), sum = len.reduce((a, b) => a + b);
    for (let i = 0; i < P.count; i++) { let d = (.5 - P.getY(i)) * sum, k = 0; while (k < len.length - 1 && d > len[k]) d -= len[k++]; const u = Math.min(1, d / len[k]), a = PATH[k], b = PATH[k + 1], x = P.getX(i), low = Math.max(0, (6 - a[0]) / 6); P.setXYZ(i, x * (3 + low * 1.1), a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u + (.25 - x * x) * .9); }
    g.computeVertexNormals(); return g;
  });

  C.block({ id: 'camp', at: [3, 0], name: 'Khu Cắm Trại', icon: '🏕️', ground: '#a8da7c', high: 11.5,
    build(p) {
      // nền: lối mòn đất, thảm cỏ
      flat(p, .4, -3.9, 3.3, '#e3c08a', .16, 20); for (let i = 0; i < 7; i++) flat(p, .4 + sin(i * 1.1) * .8, .6 + i * 2.3, 1.25 - (i % 2) * .2, '#e3c08a', .16, 12);
      for (const [x, z, r] of [[-7, 4, 2], [7, 9, 2.4], [-6, 12, 1.7], [8, 2.5, 1.5]]) flat(p, x, z, r, '#b9e58c', .155, 14);

      // núi đá và thác
      const A = '#8f97ad', B = '#a7aec0', D = '#7b839b';
      p.box(-8, 0, -13.4, 4.4, 8.5, 4.2, D); p.box(-8, 0, -11.6, 4.8, 4.1, 3.9, D); p.solid(-8.4, -13, 10.4, 6.6);
      rock(p, -11.4, 3, -13, 2.6, 5.6, 2.6, A, .4, '#c3c8d6'); rock(p, -4.9, 2.8, -13.2, 2.1, 5.2, 2.5, A, 1.1, '#c3c8d6'); rock(p, -8.4, 6.6, -14.9, 3.6, 5, 2, B, .8, '#ffffff'); rock(p, -10.4, 5.6, -11.3, .9, 1.3, .8, '#c5cad8', .7); rock(p, -5.7, 5.4, -11.3, .8, 1.1, .8, '#c5cad8', 2); rock(p, -10.6, 2.2, -9.6, .8, 1.1, .7, A, 1.2, '#c3c8d6'); rock(p, -5.4, 1.6, -9.5, .75, 1.1, .7, A, .1, '#c3c8d6');
      rock(p, -11.9, 1.3, -10.6, 1.9, 2.8, 1.8, B, .9, '#cfd4e0'); rock(p, -4.5, 1.2, -10.5, 1.7, 2.5, 1.7, B, .2, '#cfd4e0'); rock(p, -10.6, 7.9, -12.2, 1.2, 1.5, 1.2, B, .3, '#d6dae5'); rock(p, -5.6, 7.6, -12.2, 1.1, 1.5, 1.2, A, 1.4, '#d6dae5');
      rock(p, -10.9, 4.4, -10.4, 1, .8, 1, A, .5, '#c3c8d6'); rock(p, -5.3, 4.2, -10.4, .9, .8, .9, A, 1.5, '#c3c8d6');
      for (const [x, y, z, r] of [[-11.8, 7.9, -13, 1.1], [-4.7, 7.4, -13.2, 1], [-12, 3.9, -10.7, .9], [-4.4, 3.5, -10.5, .8]]) ball(p, x, y, z, r, '#7ccb5c', { seg: 9, sy: .4 });
      pine(p, -11.9, -13, .75, 0, 7.9); pine(p, -4.6, -13.2, .6, 2, 7.5);
      p.part(-8, 0, 0, q => q.raw(waterGeo(), 0, 0, 0, 1, 1, 1, '#ffffff', { flat: 1 }), (g, t) => {
        const c = g.children[0].geometry.attributes.color, W = 9;
        for (let i = 0; i < c.count; i++) { const r = i / W | 0, k = i % W, a = sin(r * .62 - t * 6 + k * 2.1), b = sin(r * .3 - t * 3.6 + k * 4.3), u = Math.max(0, a * .5 + b * .5) + (k % 3 === 1 ? .18 : 0) + (r > 21 ? .5 : 0) + (r > 12 && r < 15 ? .4 : 0) + (r < 4 ? .2 : 0), v = Math.min(1, u); c.setXYZ(i, .12 + .83 * v, .56 + .41 * v, .9 + .1 * v); }
        c.needsUpdate = true;
      });
      // hồ nước
      p.cyl(-8, 0, -5.7, 3.95, .3, '#d9c79c', { seg: 20 }); p.post(-8, -5.7, 4.1); flat(p, -8, -5.7, 3.6, '#4fc0ee', .33, 20); flat(p, -8, -5.9, 2.5, '#74d3f5', .36, 16);
      for (let i = 0; i < 14; i++) { const a = -PI * .3 + i * PI * 1.6 / 13; rock(p, -8 + cos(a) * 3.95, .2, -5.7 + sin(a) * 3.95, .62 + (i % 3) * .1, .44 + (i % 2) * .14, .5, i % 2 ? B : '#c5cad8', i); }
      for (let i = 0; i < 8; i++) ball(p, -9.8 + i * .52, .34, -8.5 + (i % 2) * .4, .4 + (i % 3) * .025, '#ffffff', { seg: 7, sy: .7 });
      for (const [x, z] of [[-10.6, -4.6], [-9.9, -3.7], [-5.3, -6.8]]) { p.cyl(x, .34, z, .5, .05, '#5dbb4e', { seg: 10 }); ball(p, x + .1, .46, z, .17, '#ff9ec4', { seg: 7 }); }
      for (const [x, z] of [[-11.6, -3.3], [-12, -4], [-4.3, -3.4]]) for (let i = 0; i < 3; i++) { const h = 1.3 + i * .3; p.cyl(x + i * .22, 0, z - i * .15, .05, h, '#4aa84e', { seg: 6, open: true }); p.cyl(x + i * .22, h - .2, z - i * .15, .12, .5, '#8a5a34', { seg: 6, open: true }); }
      // gấu con nằm phao trong hồ
      p.part(-7.5, .42, -4.9, q => {
        q.ring(0, .12, 0, .85, .27, '#ff5d5d', { rx: PI / 2, seg: 14 }); for (let i = 0; i < 4; i++) ball(q, cos(i * PI / 2 + .78) * .85, .12, sin(i * PI / 2 + .78) * .85, .3, '#ffffff', { seg: 7 });
        ball(q, 0, .4, 0, .55, '#a8744a', { seg: 9 }); ball(q, 0, 1.15, 0, .5, '#a8744a', { seg: 10 }); for (const s of [-1, 1]) { ball(q, s * .36, 1.55, 0, .18, '#a8744a', { seg: 7 }); ball(q, s * .17, 1.22, .44, .07, '#2b2140', { seg: 6 }); ball(q, s * .7, .5, .3, .18, '#a8744a', { seg: 7 }); ball(q, s * .3, 1.06, .38, .08, '#ff9fb2', { seg: 5 }); }
        ball(q, 0, 1.05, .4, .2, '#fff3df', { seg: 8, sy: .75 }); ball(q, 0, 1.12, .58, .07, '#2b2140', { seg: 6 });
      }, (g, t) => { g.position.y = .42 + sin(t * 2) * .07; g.rotation.y = sin(t * .5) * .7; g.rotation.z = sin(t * 1.6) * .08; });

      // lều to
      p.at(8, 0, -9, 0, q => {
        const w = 4.5, h = 6.3, L = Math.hypot(w, h), th = Math.atan2(w, h), n = 7, d = 7.4, c = ['#ff8a3d', '#fff0d2'];
        q.slab(0, .1, 8.6, d + .5, '#c98f57', .2); q.slab(0, .3, 5, 6.6, '#7a5fc4', .23); for (const x of [-2.1, 2.1]) q.slab(x, .3, .25, 6.6, '#ffd23f', .25);
        for (let i = 0; i < n; i++) { const z = -d / 2 + d * (i + .5) / n; for (const s of [-1, 1]) q.box(s * w, .05, z, .16, L, d / n, c[i % 2], { rz: s * th }); }
        q.roof(0, .05, -d / 2 + .1, w * 2, h, .12, '#e87430');
        for (const z of [-d / 2 - .1, d / 2 + .12]) { for (const s of [-1, 1]) q.box(s * (w + .12), 0, z, .2, L + 1, .2, '#8a5a34', { rz: s * th }); }
        q.cyl(0, h - .05, -d / 2 - .4, .12, d + .8, '#8a5a34', { rx: PI / 2, seg: 7 });
        // cánh cửa lều vén hai bên, có nơ buộc
        for (const s of [-1, 1]) { q.raw(triGeo('flap' + s, s > 0 ? [[4.4, 0], [0, 6.15], [2.75, 1.9], [3, 0]] : [[-4.4, 0], [-3, 0], [-2.75, 1.9], [0, 6.15]]), 0, .06, d / 2 + .06, 1, 1, 1, '#ffb347', { top: '#ffd48a' }); ball(q, s * 2.85, 1.9, d / 2 + .24, .22, '#ff5d7a', { seg: 7 }); for (const k of [-1, 1]) cone(q, s * 2.85, 1.9, d / 2 + .24, .17, .5, '#ff5d7a', { seg: 5, rz: k * PI / 2 }); }
        // trong lều: túi ngủ, gối, gấu bông, đèn
        for (const [x, a, b] of [[-1.5, '#3fa9f5', '#8fd0ff'], [1.5, '#ff7aa2', '#ffc0d3']]) { q.soft(x, .22, -.2, 1.9, .55, 4.2, a, { b: .25 }); q.box(x, .3, .3, 1.94, .5, .7, b); q.raw(dot(2), x, .65, -2.1, .9, .34, .6, '#ffffff'); }
        q.at(1.5, .75, -1.35, 0, e => { ball(e, 0, .35, 0, .36, '#c98a52', { seg: 8 }); ball(e, 0, .9, 0, .34, '#c98a52', { seg: 9 }); for (const s of [-1, 1]) { ball(e, s * .25, 1.18, 0, .13, '#c98a52', { seg: 6 }); ball(e, s * .12, .95, .3, .05, '#2b2140', { seg: 5 }); } ball(e, 0, .82, .28, .13, '#fff3df', { seg: 6 }); });
        q.cyl(0, 4.4, 1.6, .04, 1.7, '#5b6478', { seg: 6, open: true }); q.cyl(0, 3.8, 1.6, .34, .6, '#fff2a0', { seg: 9, flat: 1 }); cone(q, 0, 4.38, 1.6, .46, .32, '#d9483b', { seg: 9 }); q.cyl(0, 3.7, 1.6, .4, .12, '#d9483b', { seg: 9 });
        // dây chằng và cọc
        for (const s of [-1, 1]) for (const z of [-2.6, 2.6]) { q.box(s * 5.2, 0, z, .16, .5, .16, '#ffd23f', { rz: -s * .3 }); q.box(s * 5.2, .3, z, .05, 3, .05, '#fffaf0', { rz: s * 1.02 }); }
        q.solid(-3.2, 0, 2.7, d); q.solid(3.2, 0, 2.7, d); q.solid(0, -.3, 4, d - .6);
      });
      // cờ trên đỉnh lều
      p.cyl(8, 6.2, -5.4, .08, 2.2, '#8a5a34', { seg: 6, open: true });
      p.part(8, 7.4, -5.4, q => { q.raw(triGeo('co', [[0, 0], [1.9, .45], [0, .9]]), 0, 0, 0, 1, 1, 1, '#ff4d5e'); ball(q, .55, .45, .12, .2, '#ffd23f', { seg: 7, sz: .3 }); ball(q, .55, .45, -.02, .2, '#ffd23f', { seg: 7, sz: .3 }); }, (g, t) => { g.rotation.y = -.25 + sin(t * 2.4) * .4; });

      // bếp lửa trại
      flat(p, .4, -3.9, 1.5, '#5b5160', .18, 16); p.post(.4, -3.9, 1.35);
      for (let i = 0; i < 8; i++) rock(p, .4 + cos(i * .785) * 1.25, .22, -3.9 + sin(i * .785) * 1.25, .38, .32, .36, i % 2 ? A : '#c5cad8', i);
      for (let i = 0; i < 5; i++) { const a = i * 1.257; p.cyl(.4 + cos(a) * .85, .2, -3.9 + sin(a) * .85, .15, 1.35, '#7a4a28', { seg: 6, open: true, rz: cos(a) * .85, rx: -sin(a) * .85 }); }
      p.part(.4, .35, -3.9, q => {
        for (let i = 0; i < 5; i++) { const a = i * 1.257; cone(q, cos(a) * .36, 0, sin(a) * .36, .42, 1.25 + (i % 2) * .4, '#ff6a2b', { seg: 7, top: '#ffb02e', flat: 1 }); }
        cone(q, 0, 0, 0, .62, 2.3, '#ff7a2b', { seg: 8, top: '#ffd23f', flat: 1 }); for (let i = 0; i < 3; i++) cone(q, cos(i * 2.1 + .5) * .4, .05, sin(i * 2.1 + .5) * .4, .3, 1.15, '#ffe45c', { seg: 6, top: '#fff7b0', flat: 1 });
        for (let i = 0; i < 6; i++) ball(q, cos(i * 2.2) * .5, 2.1 + i * .33, sin(i * 2.2) * .5, .07, '#ffd23f', { seg: 5 });
      }, (g, t) => { g.rotation.y = t * 1.4; g.scale.set(1 + sin(t * 9) * .07, 1 + sin(t * 13) * .1 + sin(t * 7) * .07, 1 + sin(t * 9) * .07); });
      // xiên kẹo dẻo hơ quanh lửa
      for (const [dx, dz] of [[-2, .9], [2, .9], [-1.9, -1]]) { const x = .4 + dx, z = -3.9 + dz, r = .75; p.cyl(x, 0, z, .05, 2.3, '#b58350', { seg: 6, open: true, rz: dx / 2 * r, rx: -dz / 2 * r }); for (let i = 0; i < 2; i++) { const u = 1.75 + i * .4; ball(p, x - dx / 2 * sin(r) * u, u * .74, z - dz / 2 * sin(r) * u, .2, i ? '#ffc2d6' : '#ffffff', { seg: 7 }); } }
      // khúc gỗ ngồi
      log(p, .4, 0, -7.2, .42, 3.2, 0); p.solid(.4, -7.2, 3.4, .9); 
      log(p, 3, 0, -2.6, .4, 1.9, PI / 2 - .5); p.post(3, -2.6, .7);
      // sóc ngồi trên khúc gỗ
      p.at(1.3, .84, -7.2, -.2, q => { ball(q, 0, .3, 0, .28, '#d9773b', { seg: 8, sy: 1.2 }); ball(q, 0, .8, .06, .27, '#d9773b', { seg: 9 }); ball(q, 0, .3, .16, .18, '#fff3df', { seg: 7 }); ball(q, 0, .45, -.35, .24, '#b85a26', { seg: 8, sy: 2 }); ball(q, 0, .92, -.5, .24, '#b85a26', { seg: 8 }); for (const s of [-1, 1]) { cone(q, s * .15, .98, .04, .08, .2, '#b85a26', { seg: 5 }); ball(q, s * .1, .85, .29, .045, '#2b2140', { seg: 5 }); } ball(q, 0, .42, .36, .13, '#8a5a34', { seg: 6 }); });

      // cổng tên bằng gỗ, dây đèn
      for (const s of [-1, 1]) { p.cyl(.3 + s * 2.75, 0, -9.6, .24, 6.6, '#8a5a34', { seg: 6, open: true, solid: true }); }
      p.sign(.3, 4.5, -9.35, 'CẮM TRẠI', { w: 5, h: 1.5, bg: '#2f8f56', fg: '#fff7dc', frame: '#8a5a34' }); log(p, .3, 6.2, -9.5, .22, 6.6, 0); for (const s of [-1, 1]) ball(p, .3 + s * 2.75, 6.95, -9.6, .34, '#ffd23f', { seg: 8 });
      lights(p, [-5, 6.6, -11], [-2.4, 6.4, -9.6], .8, 6); lights(p, [3, 6.4, -9.6], [8, 6.4, -5.3], 1.3, 9);

      // rừng thông
      [[-15.2, -15.2, 1.6, 1], [-15, -10.8, 1.3, 0], [-1.6, -15, 1.75, 1], [1.7, -13.2, 1.35, 2], [3.6, -15.6, 1.9, 0], [7.6, -15.6, 1.5, 1], [11.4, -15.4, 1.9, 2], [15, -15, 1.7, 0], [15.1, -10.6, 1.35, 1], [15, -5.6, 1.1, 2], [-15, -6.4, 1.05, 2], [15.4, -1.8, .75, 1], [15.3, 8.6, .8, 0], [-15.2, 12, .85, 0]].forEach(a => pine(p, ...a));
      // cú mèo trên cọc
      p.at(-14.6, 0, -2.6, .5, q => { q.cyl(0, 0, 0, .34, 1.9, '#8a5a34', { seg: 6, open: true }); q.post(0, 0, .5); ball(q, 0, 2.5, 0, .56, '#8d6bc4', { seg: 8, sy: 1.2 }); ball(q, 0, 2.35, .26, .38, '#e8d9ff', { seg: 8 }); for (const s of [-1, 1]) { ball(q, s * .22, 2.85, .38, .22, '#fffaf0', { seg: 8 }); ball(q, s * .22, 2.85, .56, .1, '#2b2140', { seg: 6 }); cone(q, s * .32, 3, .05, .14, .4, '#8d6bc4', { seg: 5 }); ball(q, s * .54, 2.4, 0, .22, '#7653ad', { seg: 7, sy: 1.8 }); } cone(q, 0, 2.68, .5, .09, .2, '#ff9f43', { seg: 4, rx: 1.9 }); });
      // xuồng dựng nghiêng, mái chèo
      p.at(-15.3, 0, .3, .3, q => { ball(q, 0, 2, 0, .75, '#e8483f', { seg: 8, sy: 2.7, sz: .5, rz: .12 }); ball(q, .02, 2, .16, .55, '#ffe2b0', { seg: 8, sy: 3.1, sz: .5, rz: .12 }); for (const y of [1.3, 2.5]) q.box(.12 - y * .06, y, .42, 1, .2, .14, '#c98a4b', { rz: .12 }); q.cyl(-1.05, 0, .2, .07, 2.8, '#c98a4b', { seg: 6, open: true }); ball(q, -1.05, 3, .2, .26, '#ffd23f', { seg: 7, sy: 1.8, sz: .3 }); q.post(0, 0, .8); });
      // biển chỉ đường
      p.cyl(-14, 0, 8.2, .16, 3.3, '#8a5a34', { seg: 6, open: true }); p.post(-14, 8.2, .3); p.sign(-14, 2.3, 8.4, '🏕️ Lều', { w: 2.3, h: .75, bg: '#ffd23f', ry: .12 }); p.sign(-14, 1.35, 8.4, '💧 Thác', { w: 2.3, h: .75, bg: '#8fdcff', ry: -.1 });
      // nấm, hoa, bụi, đèn, gốc cây
      for (const a of [[-13.3, 5.2, 1.5], [-14.2, 5.7, 1], [13.2, 11, 1.4, '#ff9f43'], [14, 11.6, .9, '#ff9f43'], [3.4, -1.5, .8], [14.2, -3, 1.1, '#b48cff']]) shroom(p, ...a);
      flowers(p, -13.8, 14.6, 5, 3, 1.6); flowers(p, 14, 14.4, 5, 3, 1.6); flowers(p, 13.6, -4.4, 4, 1.4, 1); bush(p, 13.4, 6.4, .9); bush(p, -13.6, -9, 1); bush(p, -14.2, 2.9, .8, '#7ccb5c');
      lantern(p, -13.4, 10.8); lantern(p, 13, 9);
    } });
})();


// Khu Nông Trại: nhà kho đỏ, cối xay gió quay, luống rau, chuồng gà, máy cày, ao vịt
(function () {
  const C = G.CITY, PI = Math.PI, RED = '#dc4b40', RED2 = '#c23c35', WHITE = '#fffaf0', HAY = '#f5cf62', HAY2 = '#e0b144', LEAF = '#4aa84e', SOIL = '#8f5f3e';
  // cọ tiết kiệm: vật càng nhỏ càng ít mặt, để cả khu vẫn dưới 9000 tam giác mà nhiều chi tiết
  const geo = {}, sph = (T, a, b) => geo[a + '_' + b] || (geo[a + '_' + b] = new T.SphereGeometry(1, a, b));
  const lite = p => {
    p.ball = (x, y, z, r, c, o = {}) => { const [a, b] = o.q || (r < .1 ? [4, 3] : r < .25 ? [5, 3] : r < .4 ? [6, 4] : r < .6 ? [7, 5] : r < 1.2 ? [8, 5] : [10, 6]); return p.raw(sph(p.T, a, b), x, y, z, r * (o.sx || 1), r * (o.sy || 1), r * (o.sz || 1), c, o); };
    const cyl = p.cyl; p.cyl = (x, y, z, r, h, c, o = {}) => cyl.call(p, x, y, z, r, h, c, r < .11 && !o.rx && !o.rz ? { ...o, seg: 4, open: true } : { ...o, seg: Math.min(o.seg || 14, r < .25 ? 6 : r < .5 ? 8 : 14) });
    return p;
  };
  // thanh nối hai điểm trên mặt phẳng x-y, dày về phía trên
  const bar = (p, x1, y1, x2, y2, z, th, d, color) => p.box((x1 + x2) / 2, (y1 + y2) / 2, z, Math.hypot(x2 - x1, y2 - y1), th, d, color, { rz: Math.atan2(y2 - y1, x2 - x1), flat: 1 });

  function barn(p) {                                                    // tâm (0,0), rộng 10, sâu 8, mặt tiền z = 4
    const T = p.T, f = 4, side = [[-5, 0], [5, 0], [5, 4.7], [3.7, 7.5], [0, 9.2], [-3.7, 7.5], [-5, 4.7]];
    p.box(0, 0, 0, 10.5, .35, 8.5, '#d8cbb6');
    p.raw(new T.ExtrudeGeometry(new T.Shape(side.map(a => new T.Vector2(...a))), { depth: 8, bevelEnabled: false }).translate(0, 0, -4), 0, 0, 0, 1, 1, 1, RED, { top: '#ee6552' }); p.solid(0, 0, 10.2, 8.2);
    for (let i = -4; i <= 4; i++) if (Math.abs(i) > 2) p.box(i * 1.12, .35, f, .07, 4.3, .06, RED2, { flat: 1 });   // vân ván gỗ
    for (const s of [-1, 1]) {                                          // mái hai tầng dốc, viền trắng
      const e = (a, b) => (s < 0 ? [-a[0], a[1], -b[0], b[1]] : [b[0], b[1], a[0], a[1]]);
      const lo = [[5.4, 4.0], [3.7, 7.5]], hi = [[3.75, 7.45], [0, 9.2]];
      bar(p, ...e(...lo), 0, .3, 9.3, '#566b95'); bar(p, ...e(...hi), 0, .3, 9.3, '#6980ad');
      bar(p, ...e([5.45, 3.9], lo[1]), 4.7, .36, .16, WHITE); bar(p, ...e(hi[0], [-.02, 9.22]), 4.7, .36, .16, WHITE);
      for (const z of [-2, 1.6]) p.window(s * 5.03, 1.7, z, 1.3, 1.3, s * PI / 2);
      p.box(s * 4.85, .3, f + .02, .32, 4.3, .16, WHITE);
      // cánh cửa mở ép vào tường
      p.box(s * 3.35, .35, f + .12, 2.0, 3.5, .14, RED2, { flat: 1 });
      for (const y of [.35, 3.63]) p.box(s * 3.35, y, f + .22, 2, .22, .08, WHITE, { flat: 1 }); for (const x of [-.9, .9]) p.box(s * 3.35 + x, .35, f + .22, .2, 3.5, .08, WHITE, { flat: 1 });
      bar(p, s * 3.35 - .85, .5, s * 3.35 + .85, 3.6, f + .22, .18, .07, WHITE); bar(p, s * 3.35 - .85, 3.6, s * 3.35 + .85, .5, f + .22, .18, .07, WHITE);
    }
    p.box(0, 9.3, 0, .5, .25, 9.3, '#566b95');
    // lòng kho: tối ấm, rơm và bê con ló ra
    p.box(0, .35, f + .02, 4.5, 3.75, .1, WHITE, { flat: 1 }); p.box(0, .35, f + .06, 4.1, 3.5, .1, '#6b3529', { top: '#4c2620', flat: 1 });
    p.box(-1.25, .3, f + .3, 1.4, .95, .7, HAY2, { top: HAY }); p.box(-1.35, 1.25, f + .25, 1, .7, .5, HAY2, { top: '#ffe08a' }); for (const x of [-1.6, -.9]) p.box(x, .3, f + .32, .1, .97, .7, '#c98a4b');
    p.at(.75, .3, f + .35, 0, q => {
      q.ball(0, 1, -.1, .55, WHITE, { sz: .9 }); for (const s of [-1, 1]) q.cyl(s * .28, 0, .2, .13, .6, WHITE, { seg: 6 });
      q.ball(0, 1.75, .3, .56, WHITE, { seg: 12 }); q.ball(.25, 1.95, .42, .36, '#8a5a40', { seg: 8 }); q.ball(0, 1.52, .74, .34, '#ffb7bd', { seg: 10, sy: .72, sz: .7 });
      for (const s of [-1, 1]) { q.ball(s * .22, 1.85, .82, .08, '#2b2140', { seg: 6 }); q.ball(s * .12, 1.55, .98, .045, '#c96b78', { seg: 5 }); q.ball(s * .66, 1.9, .2, .2, '#8a5a40', { seg: 7, sy: .7, sz: .5 }); q.cone(s * .3, 2.15, .25, .1, .28, '#f0dcb0', { seg: 5, rz: -s * .3 }); }
      q.ball(0, 1.12, .62, .14, '#ffd23f', { seg: 7 });
    });
    p.sign(0, 4.5, f + .3, 'NÔNG TRẠI', { w: 5.6, h: 1.15, bg: '#fff3cf', fg: '#b5382f' });
    // mặt sau: cửa kho hai cánh chéo trắng, ô gác có rơm
    p.sign(0, .36, -f - .03, backDoor, { w: 4.8, h: 4, board: false, ry: PI }); p.sign(0, 5.4, -f - .03, backLoft, { w: 2.4, h: 2.4, board: false, ry: PI }); for (const s of [-1, 1]) p.sign(s * 3.7, 1.6, -f - .03, s < 0 ? '🌻' : '🐓', { w: 1.9, h: 1.9, bg: 'none', board: false, ry: PI });
    // cửa gác xép đầy rơm
    p.box(0, 6.1, f, 2.1, 1.9, .14, WHITE, { flat: 1 }); p.box(0, 6.25, f + .06, 1.7, 1.55, .12, '#6b3529', { flat: 1 }); p.ball(-.3, 6.45, f + .15, .55, HAY, { seg: 8, sz: .6, sy: .7 }); p.ball(.4, 6.4, f + .18, .5, HAY2, { seg: 8, sz: .6, sy: .6 });
    // gà trống chỉ hướng gió trên nóc
    p.cyl(0, 9.4, 3.2, .06, 1.1, '#4b5d78', { seg: 6 }); p.box(0, 10.0, 3.2, 1.3, .07, .07, '#4b5d78'); p.ball(0, 10.7, 3.2, .36, '#ffc93c', { seg: 9, sz: .5, sy: .8 }); p.ball(.3, 11.05, 3.2, .2, '#ffc93c', { seg: 7, sz: .6 }); p.ball(.3, 11.27, 3.2, .1, RED, { seg: 5 }); p.cone(.45, 11.03, 3.2, .07, .2, '#ff9f43', { seg: 5, rz: -PI / 2 }); p.ball(-.38, 10.92, 3.2, .3, '#ff9f43', { seg: 7, sz: .3, sy: 1.2, rz: .5 });
  }

  function mill(p) {                                                    // thân cối, mặt nam z+
    p.cyl(0, 0, 0, 2.9, 1.3, '#c9b79c', { seg: 12, r2: 2.75, solid: true }); p.cyl(0, 1.3, 0, 2.6, 6.9, '#fff1d6', { seg: 14, r2: 1.75, open: true });
    p.cyl(0, 3.55, 0, 3.05, .18, '#c98a4b', { seg: 16 }); for (let i = 0; i < 12; i++) p.cyl(Math.cos(i * PI / 6) * 2.9, 3.7, Math.sin(i * PI / 6) * 2.9, .06, .7, WHITE, { seg: 5 }); p.cyl(0, 4.36, 0, 2.93, .13, WHITE, { seg: 16, open: true });
    p.cyl(0, 8.1, 0, 2.05, .3, '#3f9e97', { seg: 14 }); p.cyl(0, 8.4, 0, 1.95, 1.9, '#46b3aa', { seg: 14, r2: .3 }); p.ball(0, 10.35, 0, .32, '#ffd23f', { seg: 8 });
    p.door(0, .1, 2.7, 1.4, 2.4, '#3f9e97'); p.window(0, 5.6, 2.0, .9, 1.1);
    p.cyl(0, 8.75, 1.2, .3, 1.5, '#8a5a34', { rx: PI / 2, seg: 8 });
  }

  function sails(q) {
    lite(q);
    q.cyl(0, 0, -.1, .55, .45, '#ffd23f', { rx: PI / 2, seg: 12 }); q.ball(0, 0, .4, .32, RED, { seg: 8 });
    ['#ff7a6b', '#ffd23f', '#5fc9f3', '#7ed08a'].forEach((c, i) => {
      const a = i * PI / 2, u = [Math.cos(a), Math.sin(a)], v = [-u[1], u[0]], b = (r, s, L, w, col, z, d) => q.box(u[0] * r + v[0] * s - v[0] * 0, u[1] * r + v[1] * s - w / 2 * 0, z, L, w, d, col, { rz: a, flat: 1 });
      b(2.45, -.11, 4.7, .22, '#8a5a34', .1, .16); b(3.1, .1, 3.3, 1.25, c, .1, .06);
      b(3.1, 1.3, 3.4, .12, WHITE, .14, .1); for (const r of [1.5, 3.05, 4.7]) b(r, .1, .12, 1.25, WHITE, .15, .08); b(3.1, .68, 3.3, .1, WHITE, .15, .08);
    });
  }

  function hen(q, x, z, ry, s, c) {
    const chick = s < .6;
    q.at(x, 0, z, ry, p => {
      p.ball(0, .55, 0, .42, c, { q: chick ? [6, 4] : [7, 5], sy: .9, sz: 1.2 }); p.ball(0, 1, .36, .27, c, { q: chick ? [5, 4] : [6, 4] }); p.cone(0, .97, .58, .09, .24, '#ff9f43', { seg: 5, rx: PI / 2 });
      if (!chick) { p.ball(0, .86, -.5, .27, c, { seg: 7, sy: 1.3, sz: .6, rx: -.4 }); for (let i = 0; i < 3; i++) p.ball(0, 1.27 - Math.abs(i - 1) * .05, .46 - i * .13, .09, RED, { seg: 5 }); p.ball(0, .8, .6, .08, RED, { seg: 5 }); }
      for (const k of [-1, 1]) { p.ball(k * .15, 1.06, .56, .05, '#2b2140', { q: [4, 2] }); if (!chick) p.ball(k * .38, .6, -.04, .24, '#f2dcc0', { sz: 1.4, sx: .5, sy: .8 }); p.cyl(k * .15, 0, .02, .045, .26, '#ff9f43'); }
    }, s);
  }

  function coop(p) {                                                    // chuồng gà trên chân, cầu thang rơm
    for (const x of [-1.4, 1.4]) for (const z of [-1, 1]) p.box(x, 0, z, .22, .9, .22, '#8a5a34');
    p.box(0, .85, 0, 3.4, 2, 2.5, '#ffcf6b', { solid: true }); p.roof(0, 2.8, 0, 3.4, 1.5, 4.1, '#3f9e97', { ry: PI / 2 });
    p.cyl(-.7, 1.75, 1.2, .62, .12, WHITE, { rx: PI / 2, seg: 14 }); p.cyl(-.7, 1.75, 1.27, .48, .1, '#6b3529', { rx: PI / 2, seg: 14 }); p.box(-.7, .98, 1.26, .96, .75, .1, '#6b3529', { flat: 1 });
    p.at(-.7, 0, 0, 0, q => { q.box(0, .42, 2.0, .95, .1, 1.9, '#c98a4b', { rx: .5 }); for (let i = 0; i < 4; i++) q.box(0, .24 + i * .23, 2.55 - i * .42, .95, .07, .1, '#8a5a34'); });
    p.box(.85, 1.25, 1.42, 1.2, .3, .5, '#c98a4b'); p.ball(.85, 1.55, 1.42, .5, HAY, { seg: 8, sy: .3, sz: .5 }); for (let i = -1; i <= 1; i++) p.ball(.85 + i * .3, 1.74, 1.5, .15, i ? '#fff6ea' : '#ffd9b8', { seg: 7, sy: 1.3 });
    p.sign(.85, 2.1, 1.32, 'GÀ', { w: 1.1, h: .6, bg: WHITE, fg: '#b5382f' });
  }

  function tractor(p) {                                                 // đầu hướng +z
    const G1 = '#ff9b3d', G2 = '#e57f24', K = '#3b4356';
    const wheel = (x, y, z, r, w) => { p.cyl(x - w / 2, y, z, r, w, K, { rz: -PI / 2, seg: 14 }); p.cyl(x - w / 2 - .03, y, z, r * .56, w + .06, '#ffe08a', { rz: -PI / 2, seg: 10 }); p.box(x, y - r * .14, z, w + .14, r * .28, r * .28, G2); };
    for (const s of [-1, 1]) { wheel(s * .95, 1, -.8, 1, .5); wheel(s * .8, .6, 1.4, .6, .38); p.box(s * .95, 1.85, -.8, .66, .2, 1.7, G2); p.ball(s * .36, 1.45, 2.1, .17, '#fff6c8', { seg: 8 }); p.cyl(s * .62, 1.9, -1.35, .06, 1.75, K, { seg: 5 }); p.cyl(s * .62, 1.9, .15, .06, 1.75, K, { seg: 5 }); }
    p.soft(0, .85, 1.05, 1.15, 1.05, 2.1, G1, { b: .22 }); p.box(0, .75, -.7, 1.3, .7, 1.5, G2); p.box(0, .98, 2.08, .75, .42, .08, K);
    p.box(0, 1.4, -.85, .8, .3, .7, '#4b5d8c'); p.box(0, 1.6, -1.2, .8, .75, .2, '#4b5d8c'); p.cyl(0, 1.9, .1, .28, .07, K, { rx: .6, seg: 8 }); p.box(0, 3.6, -.6, 1.7, .2, 2, RED);
    p.cyl(.35, 1.8, 1.3, .08, .9, K, { seg: 7 }); p.cyl(.35, 2.65, 1.3, .12, .16, '#8b93a5', { seg: 7 }); p.solid(0, 0, 2.6, 4.2);
  }

  function garden(p) {                                                  // x 7..16, ba luống
    p.slab(11.5, -4.3, 9.6, 5.6, '#b98a58', .07);
    for (const z of [-6.2, -4.35, -2.5]) { p.box(11.5, 0, z, 9, .24, 1.3, '#7c5034'); p.box(11.5, .2, z, 8.8, .16, .95, SOIL, { flat: 1 }); }
    for (let i = 0; i < 9; i++) {                                       // bắp
      const x = 7.6 + i * .98, z = -6.2; if (Math.abs(x - 11.5) < .6) continue;
      p.cyl(x, .3, z, .08, 1.9, '#5fae4a', { seg: 5 }); for (const s of [-1, 1]) p.ball(x + s * .28, 1.2 + s * .15, z, .42, '#6cc95a', { q: [4, 3], sy: .28, sz: .35, rz: s * .7 }); p.ball(x + .06, 1.55, z + .16, .17, '#ffd23f', { seg: 7, sy: 2 }); p.cone(x, 2.1, z, .12, .4, '#e8c88a', { seg: 5 });
    }
    for (let i = 0; i < 7; i++) {                                       // bắp cải và bí ngô
      const x = 7.8 + i * 1.23, z = -4.35; if (i === 3) continue;
      if (i < 3) { for (let k = 0; k < 4; k++) p.ball(x + Math.cos(k * PI / 2 + .7) * .3, .5, z + Math.sin(k * PI / 2 + .7) * .3, .34, '#6cc95a', { q: [5, 3], sy: .7 }); p.ball(x, .68, z, .35, '#b9ec8b', { seg: 8 }); }
      else { for (let k = 0; k < 5; k++) p.ball(x + Math.cos(k * 1.257 + .3) * .22, .66, z + Math.sin(k * 1.257 + .3) * .22, .32, k % 2 ? '#ff9838' : '#ff8420', { q: [5, 3], sy: 1.1 }); p.cyl(x, .92, z, .07, .26, LEAF, { seg: 5, rz: .2 }); }
    }
    for (let i = 0; i < 9; i++) { const x = 7.6 + i * .98, z = -2.5; p.cyl(x, .2, z, .1, .42, '#ff8420', { seg: 8, r2: .22 }); for (const s of [-1, 0, 1]) p.ball(x + s * .13, .86, z, .11, s ? '#4aa84e' : '#6cc95a', { q: [4, 2], sy: 2.6, rz: -s * .45 }); }  // cà rốt
  }

  const backDoor = '<svg viewBox="0 0 120 100"><rect width="120" height="100" fill="#fffaf0"/>' + [6, 62].map(x => `<rect x="${x}" y="6" width="52" height="94" fill="#c23c35"/><path d="M${x + 4} 10L${x + 48} 96M${x + 48} 10L${x + 4} 96" stroke="#fffaf0" stroke-width="7"/><rect x="${x + 3}" y="9" width="46" height="88" fill="none" stroke="#fffaf0" stroke-width="6"/>`).join('') + '</svg>';
  const backLoft = '<svg viewBox="0 0 100 100"><path d="M0 100V50a50 50 0 0 1 100 0V100Z" fill="#fffaf0"/><path d="M9 91V50a41 41 0 0 1 82 0V91Z" fill="#6b3529"/><path d="M9 91V74q14-18 27-6q14-20 29-2q14-10 26 8V91Z" fill="#f5cf62"/><path d="M20 82l12-8M44 84l10-12M66 82l12-6" stroke="#e0b144" stroke-width="4"/></svg>';

  C.block({ id: 'farm', at: [2, 0], name: 'Nông Trại', icon: '🚜', ground: '#a9dd79', high: 13,
    build(p) {
      lite(p);
      p.slab(-3.5, -3.6, 5, 5, '#ecd29b', .06); p.disc(0, 7.8, 7, '#bfe88d', .05); p.disc(-3.5, -1.2, 2.5, '#ecd29b', .062, { seg: 16 });
      p.at(-3.5, 0, -10.5, 0, barn);
      // tháp trữ lúa
      p.cyl(-11, 0, -12, 1.9, 7.6, '#fbe7bd', { seg: 16, solid: true }); for (const y of [1.6, 3.6, 5.6]) p.cyl(-11, y, -12, 1.97, .22, '#e6b866', { seg: 14, open: true }); p.cyl(-11, 7.5, -12, 2.1, .3, '#3f9e97', { seg: 14 }); p.cyl(-11, 7.8, -12, 2, .8, '#46b3aa', { seg: 14, r2: 1.6, open: true, flat: 1 }); p.cyl(-11, 8.6, -12, 1.6, .65, '#4fbdb3', { seg: 14, r2: .8, open: true, flat: 1 }); p.cyl(-11, 9.25, -12, .8, .28, '#58c7bd', { seg: 14, r2: .2, flat: 1 }); p.ball(-11, 9.6, -12, .24, '#ffd23f'); for (let i = 0; i < 7; i++) p.box(-11, .8 + i * .95, -10.02, .6, .08, .1, '#8a5a34'); for (const s of [-1, 1]) p.box(-11 + s * .3, .3, -10.04, .08, 6.8, .1, '#8a5a34');
      p.at(9.6, 0, -11.6, 0, mill); p.part(9.6, 8.75, -8.75, sails, (g, t) => { g.rotation.z = -t * .55; });
      garden(p);
      // bù nhìn đung đưa
      p.part(11.5, .3, -4.35, q => {
        lite(q);        q.cyl(0, 0, 0, .09, 1.5, '#8a5a34', { seg: 6 }); q.box(0, 1.75, 0, 2.5, .13, .13, '#8a5a34'); q.cyl(0, 1.05, 0, .5, 1.05, '#4f86e0', { seg: 10, r2: .32 }); q.box(.18, 1.3, .4, .26, .26, .08, '#ffd23f', { rx: -.15 }); for (const s of [-1, 1]) { q.box(s * .62, 1.6, 0, .85, .36, .36, '#4f86e0'); q.ball(s * 1.12, 1.78, 0, .2, HAY, { seg: 6 }); }
        q.cyl(0, 2.02, 0, .4, .16, RED, { seg: 10 }); q.ball(0, 2.55, 0, .48, '#ffe2ac', { seg: 12 }); for (const s of [-1, 1]) { q.ball(s * .17, 2.62, .43, .07, '#2b2140', { seg: 6 }); q.ball(s * .3, 2.47, .36, .08, '#ff9fb2', { seg: 6 }); } q.cone(0, 2.52, .42, .08, .3, '#ff8420', { seg: 6, rx: PI / 2 }); q.box(0, 2.32, .42, .24, .05, .05, '#a8434f');
        q.cyl(0, 2.83, 0, .8, .07, HAY, { seg: 14 }); q.cone(0, 2.88, 0, .5, .7, HAY, { seg: 12 }); q.cyl(0, 2.9, 0, .5, .12, RED, { seg: 12 });
      }, (g, t) => { g.rotation.z = Math.sin(t * 1.6) * .07; g.rotation.y = Math.sin(t * .8) * .25; });
      p.at(4.3, 0, -4.6, -.55, tractor, .92);
      // sân gà
      p.slab(-12.9, -5, 6.6, 6, '#e6cb8f', .065); p.at(-14.1, 0, -6.9, 0, coop); p.fence(-16.3, -1.9, -9.4, -1.9); p.fence(-9.4, -1.9, -9.4, -7.6);
      hen(p, -15.3, -3.6, .9, .85, '#fff6ea'); hen(p, -10.4, -6.6, -.8, .85, '#d98a4e'); p.box(-10.5, 0, -7.7, 1.2, .3, .5, '#8a5a34'); p.box(-10.5, .22, -7.7, 1, .12, .34, '#ffd23f');
      p.part(-12, .02, -3.9, q => { lite(q); hen(q, 1.05, 0, PI, .85, '#fff6ea'); for (let i = 1; i < 4; i++) { const a = -i * .85 - .2; hen(q, Math.cos(a) * 1.05, Math.sin(a) * 1.05, PI - a, .45, '#ffdf5a'); } }, (g, t) => { g.rotation.y = t * .5; g.position.y = .02 + Math.abs(Math.sin(t * 5)) * .06; });

      // ao vịt ở mép tây
      p.disc(-14.1, 9.6, 2.1, '#d9c79a', .07, { seg: 16 }); p.disc(-14.1, 9.6, 1.8, '#5fc9f3', .1, { seg: 16 }); p.disc(-13.9, 9.4, 1.1, '#8adcf9', .115, { seg: 16 });
      p.part(-14.1, .1, 9.6, q => { lite(q); for (let i = 0; i < 3; i++) { const a = i * .95, s = i ? .5 : .8; q.at(Math.cos(a) * 1.05, 0, Math.sin(a) * 1.05, -a, w => { w.ball(0, .25, 0, .42, i ? '#ffdf5a' : WHITE, { q: [7, 4], sy: .75, sz: 1.35 }); w.ball(0, .75, -.42, .28, i ? '#ffdf5a' : WHITE, { seg: 8 }); w.ball(0, .7, -.72, .13, '#ff9f43', { seg: 6, sy: .5, sz: 1.4 }); for (const k of [-1, 1]) w.ball(k * .16, .84, -.6, .05, '#2b2140', { seg: 5 }); }, s); } }, (g, t) => { g.rotation.y = t * .35; g.position.y = .1 + Math.sin(t * 2.4) * .03; });
      p.post(-14.1, 9.6, 1.5); for (const [x, z] of [[-15.9, 8.2], [-16, 10.6], [-15.4, 11.5]]) for (let i = 0; i < 3; i++) { p.cyl(x + i * .16, 0, z + i * .12, .04, 1 + i * .25, LEAF, { seg: 4 }); p.cyl(x + i * .16, .9 + i * .25, z + i * .12, .09, .4, '#9b5f35', { seg: 6 }); }

      // cuộn rơm, bình sữa, bí ngô
      for (const [x, z, r] of [[-14.6, 3.6, .3], [-14.2, 5.6, -.2]]) p.at(x, 0, z, r, q => { q.cyl(-.75, .85, 0, .85, 1.5, HAY, { rz: -PI / 2, seg: 14 }); [[.66, HAY2], [.48, '#ffe08a'], [.24, HAY2]].forEach(([k, c], i) => q.cyl(-.76 - i * .012, .85, 0, k, 1.52 + i * .024, c, { rz: -PI / 2, seg: 10, flat: 1 })); q.solid(0, 0, 1.6, 1.7); });
      for (const x of [2.1, 2.9]) { p.cyl(x, 0, -6.2, .3, .8, '#cfd8e6', { seg: 9 }); p.cyl(x, .8, -6.2, .3, .25, '#cfd8e6', { seg: 9, r2: .17 }); }
 const apple = (x, z, k) => { p.tree(x, z, { s: k }); for (const [a, b, c] of [[-.75, 2.35, .85], [.1, 2.9, 1.3], [.75, 2, 1.12], [-.2, 2.05, 1.12], [-1.15, 2.95, .75]]) p.ball(x + a * k, b * k, z + c * k, .22 * k, '#ff4d4d'); }; apple(15, -14.6, 1.15); p.tree(4, -14.8, { kind: 'pine', s: 1.2 }); apple(14.8, 9, .85); p.bush(-15.4, 14.8, 1); p.bench(14.9, 6, -PI / 2);
      p.at(14.4, 0, 11.6, .3, q => { q.box(0, .35, 0, 1.6, .5, 1, '#c98a4b', { solid: true }); q.box(0, .5, 0, 1.7, .12, 1.1, '#a86f38'); for (const s of [-1, 1]) q.cyl(s * .85 - .08, .4, .1, .4, .16, '#8a5a34', { rz: -PI / 2, seg: 10 }); for (let i = 0; i < 7; i++) q.ball(-.5 + (i % 4) * .33, .95 + (i > 3 ? .22 : 0), i % 2 * .3 - .15, .24, i % 3 ? '#ff4d4d' : '#8fd14f', { seg: 7 }); });
 p.lamp(15.6, 15.4); p.lamp(-15.8, .4); p.flowers(14, 14.2, 4, 2.2, 1.4); p.flowers(-13, 13.2, 5, 2, 1.2); p.bush(-15.6, 7, .7);
    } });
})();

