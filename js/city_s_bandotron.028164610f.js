// ===== Hệ thống: bản đồ tròn dễ nhìn cho bé 3 và 5 tuổi. Một canvas nằm đúng chỗ bản đồ cũ (C.ui.map), bản cũ trong suốt bên dưới vẫn nhận chạm =====
// Hình khu to, viền trắng; đường có vạch; mũi tên bé màu xanh; dấu ! gần nhau thì gộp; đích có vòng nhấp nháy; mỗi vùng ngoài một màu và hình riêng; lái xe thì nhìn xa hơn.
// Nền (đất, đường, cây) và hình khu vẽ sẵn một lần lúc mở phố; mỗi lượt vẽ chỉ dán ảnh, tối đa 8 lượt mỗi giây. C.bandotron.marks cho máy thử đọc các dấu vừa vẽ.
(function () {
  const G = window.G, C = G.CITY, W = C.W, P = C.player, PI = Math.PI, hyp = Math.hypot, INK = '#2b2140';
  const S = 176, R = S / 2, K0 = 1.35, CELL = 60, KHU = 27;             // S: cỡ trong viền; K0: điểm ảnh mỗi bước ở ảnh nền; CELL: ô hình trong ảnh ghép; KHU: hình khu rộng bao nhiêu bước
  const VE = {                                                           // vùng ngoài: màu đất, hình nhỏ rải khắp vùng
    vinh: ['#7fdcea', ['🌊', '⛵', '🐚']], dao: ['#ffd071', ['🌴', '🦀']], khunglong: ['#cbdc4e', ['🌋', '🥚']], tuyet: ['#f1f7ff', ['❄️', '🏔️']],
    lang: ['#9fe8a4', ['🌾', '🛖']], rung: ['#46a35c', ['🌲', '🍄']], thac: ['#b5a6ff', ['💧', '🌈']], thaonguyen: ['#e0a765', ['🌵', '🦓']],
  };
  const CSS = `
.CT-map.BTR,.CT-map.BTR-on{width:188px;height:188px;right:8px;top:6px;transition:right .2s,top .2s,width .2s,height .2s}
.CT-map.BTR{pointer-events:none;background:#58bdec}.CT-map.BTR[hidden]{display:none}.CT-map.BTR-on{opacity:0;animation:none!important}
.CT-map.BDL-ok+.BTR{border-color:#ffd23f;box-shadow:0 0 0 5px ${INK}}.CT-map.BDL-ok:active+.BTR{transform:scale(.94)}.CT-map.BDL-new+.BTR{animation:BTR-n 1.4s ease-in-out infinite}@keyframes BTR-n{50%{transform:scale(1.03)}}
@media(max-height:510px){.CT-out:not([hidden])~.CT-map.BTR,.CT-out:not([hidden])~.CT-map.BTR-on,.CT-door:not([hidden])~.CT-map.BTR,.CT-door:not([hidden])~.CT-map.BTR-on{right:164px;top:97px;width:124px;height:124px}}
`;
  let cv = null, g = null, dpr = 1, base = null, atlas = null, next = 0, k = 0, kb = 1, nop = null, live = false, arrow = null, than = null, sun = null, sx = 0, sy = 0, sr = 0;
  const icons = [];                                                      // hình lớn: 25 khu và 8 vùng
  const marks = Array.from({ length: 24 }, () => ({ kind: '', x: 0, y: 0, r: 0, n: 1, edge: false, a: 0, col: '', id: '' })); let nm = 0;

  // ---------- vẽ sẵn
  const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = Math.round(w); c.height = Math.round(h || w); return c; };
  const emo = (c, s, x, y, z) => { c.font = `${z}px "Segoe UI Emoji","Noto Color Emoji",sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = INK; c.fillText(s, x, y); };
  function sprites() {                                                   // mỗi hình có viền trắng dày để nổi trên mọi màu đất
    const n = icons.length, z = CELL * dpr, t = canvas(z), q = canvas(z), tc = t.getContext('2d'), qc = q.getContext('2d'); atlas = canvas(z * 6, z * Math.ceil(n / 6)); const a = atlas.getContext('2d');
    icons.forEach((o, i) => {
      o.sx = (i % 6) * z; o.sy = Math.floor(i / 6) * z; tc.globalCompositeOperation = 'source-over'; tc.clearRect(0, 0, z, z); emo(tc, o.icon, z / 2, z * .54, z * .72); qc.clearRect(0, 0, z, z); qc.drawImage(t, 0, 0);
      tc.globalCompositeOperation = 'source-in'; tc.fillStyle = '#fff'; tc.fillRect(0, 0, z, z); for (let j = 0; j < 16; j++) a.drawImage(t, o.sx + Math.cos(j * PI / 8) * z * .055, o.sy + Math.sin(j * PI / 8) * z * .055); a.drawImage(q, o.sx, o.sy);
    });
  }
  function ground() {
    const H = C.HALF, q = kb = dpr * K0; base = canvas(2 * H * q); const b = base.getContext('2d'); b.setTransform(q, 0, 0, q, H * q, H * q); let sd = 11; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
    const rect = (r, e) => b.fillRect(r[0] - e, r[2] - e, r[1] - r[0] + 2 * e, r[3] - r[2] + 2 * e);
    for (const v of Object.values(C.VUNG)) {
      const [col, pics] = VE[v.id] || [v.ground, []], x0 = v.x - v.w / 2, z0 = v.z - v.d / 2; b.fillStyle = col; b.fillRect(x0, z0, v.w, v.d); let i = 0;
      if (pics.length) for (let z = z0 + 14; z < z0 + v.d - 8; z += 26) for (let x = x0 + 14 + (i % 2) * 10; x < x0 + v.w - 8; x += 28) { const X = x + rnd() * 6 - 3, Z = z + rnd() * 6 - 3; i++; if (hyp(X - v.x - v.hub[0], Z - v.z - v.hub[1]) < 30 || C.onRoad(X, Z) || C.onRoad(X - 9, Z) || C.onRoad(X + 9, Z) || C.onRoad(X, Z - 9) || C.onRoad(X, Z + 9)) continue; emo(b, pics[Math.floor(rnd() * pics.length)], X, Z, 14); }
    }
    b.strokeStyle = '#fffaf0'; b.lineWidth = 6; b.strokeRect(-H + 3, -H + 3, 2 * H - 6, 2 * H - 6); b.fillStyle = '#fffaf0'; for (const r of C.roads) rect(r, 1.6); rect([-C.H0, C.H0, -C.H0, C.H0], 1.6); b.fillStyle = '#7d879e'; for (const r of C.roads) rect(r, 0); rect([-C.H0, C.H0, -C.H0, C.H0], 0);
    b.strokeStyle = '#fff3b8'; b.lineWidth = 1.7; b.setLineDash([6, 6]); b.beginPath(); for (let i = 0; i < 6; i++) for (let j = 0; j < 5; j++) { const a = C.road(i), m = C.mid(j); b.moveTo(a, m - 15); b.lineTo(a, m + 15); b.moveTo(m - 15, a); b.lineTo(m + 15, a); }
    for (const [x0, x1, z0, z1] of C.roads) if (x1 - x0 > z1 - z0) { b.moveTo(x0 + 9, (z0 + z1) / 2); b.lineTo(x1 - 9, (z0 + z1) / 2); } else { b.moveTo((x0 + x1) / 2, z0 + 9); b.lineTo((x0 + x1) / 2, z1 - 9); } b.stroke(); b.setLineDash([]);
    for (const d of Object.values(C.blocks)) { b.beginPath(); b.roundRect(d.x - 18, d.z - 18, 36, 36, 6); b.fillStyle = '#fffaf0'; b.fill(); b.beginPath(); b.roundRect(d.x - 16.4, d.z - 16.4, 32.8, 32.8, 5); b.fillStyle = d.ground || '#9be07f'; b.fill(); }
  }

  // ---------- các dấu: đích, chỗ chọn đáp án, bạn cần giúp. Đặt lần lượt, dấu ! chạm dấu đã có thì gộp vào đó
  function mark(kind, id, x, z, r, col) {
    if (nm >= marks.length - 1) return; let a = (x - P.x) * k, b = (z - P.z) * k, d = hyp(a, b); const far = R - r - 9, near = 19 + r, edge = d > far;
    if (d < .5) { a = 0; b = -1; d = 1; } if (edge) { a *= far / d; b *= far / d; } else if (d < near) { a *= near / d; b *= near / d; }   // xa quá thì nằm sát viền, gần quá thì đứng cạnh mũi tên
    // vướng ông mặt trời thì hit là ô cuối của marks (ô để dành, không bao giờ dùng)
    const turn = sr && a * sy - b * sx > 0 ? -.16 : .16;
    for (let t = 0; t < 20; t++) {
      let hit = sr && hyp(sx - a, sy - b) < sr + r ? marks[marks.length - 1] : null; if (!hit) for (let i = 0; i < nm; i++) if (hyp(marks[i].x - a, marks[i].y - b) < marks[i].r + r + 7) { hit = marks[i]; break; }
      if (!hit) break; if (kind === 'ban' && hit !== marks[marks.length - 1]) { hit.n++; return; }
      const e = Math.atan2(b, a) + turn, l = hyp(a, b); a = Math.cos(e) * l; b = Math.sin(e) * l;                                                // đáp án thì không gộp, và không dấu nào nằm dưới mặt trời: xê dịch dọc viền
    }
    const o = marks[nm++]; o.kind = kind; o.id = id; o.x = a; o.y = b; o.r = r; o.n = 1; o.edge = edge; o.a = Math.atan2(z - P.z, x - P.x); o.col = col;
  }
  const disc = (x, y, r, col, w) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = col; g.fill(); g.lineWidth = w; g.strokeStyle = INK; g.stroke(); };
  const bang = (x, y, r) => { g.fillStyle = INK; g.beginPath(); g.roundRect(x - r * .17, y - r * .64, r * .34, r * .78, r * .15); g.fill(); g.beginPath(); g.arc(x, y + r * .46, r * .21, 0, 7); g.fill(); };
  const star = (x, y, r) => { g.beginPath(); for (let i = 0; i < 10; i++) { const a = -PI / 2 + i * PI / 5, l = i % 2 ? r * .48 : r; g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); } g.closePath(); g.fillStyle = '#fff'; g.fill(); };

  const stamp = (z, f) => { const c = canvas(z * dpr), o = g; g = c.getContext('2d'); g.scale(dpr, dpr); g.translate(z / 2, z / 2); g.lineJoin = 'round'; f(); g = o; return c; };     // vẽ sẵn mũi tên và dấu ! thành ảnh
  const small = () => {
    than = stamp(36, () => { disc(0, 0, 15, '#ffd23f', 3); bang(0, 0, 15); });
    arrow = stamp(52, () => { g.beginPath(); g.moveTo(0, -20); g.lineTo(15, 15); g.lineTo(0, 7); g.lineTo(-15, 15); g.closePath(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke(); g.lineWidth = 5.5; g.strokeStyle = '#fff'; g.stroke(); g.fillStyle = '#1f6bff'; g.fill(); });
  };
  function sunAt() {                                                     // hình mặt trời, mặt trăng của hệ thống ngày đêm chạy quanh viền bản đồ, nằm trên các dấu
    sr = 0; if (!sun) { const e = C.el.querySelector(':scope>div[aria-hidden]>svg>g.s'); sun = e ? e.closest('div') : null; } if (!sun || sun.style.display === 'none') return;
    if (innerHeight <= 510 && !(C.ui.out.hidden && C.ui.door.hidden)) return;                                                                          // bản đồ đang dời chỗ
    sx = 102 - parseFloat(sun.style.right) - 19; sy = parseFloat(sun.style.top) + 19 - 100; sr = sx === sx && sy === sy ? 19 : 0;
  }

  function draw(t) {
    const bean = G.KID === 'bean', to = P.car ? .74 : bean ? 1.4 : 1.28; k = k ? (Math.abs(to - k) < .02 ? to : k + (to - k) * .4) : to;
    const H = C.HALF; g.setTransform(dpr, 0, 0, dpr, 0, 0); g.fillStyle = '#58bdec'; g.fillRect(0, 0, S, S); g.translate(R, R); g.drawImage(base, (P.x + H - R / k) * kb, (P.z + H - R / k) * kb, S / k * kb, S / k * kb, -R, -R, S, S);
    const z = CELL * dpr; for (let i = 0; i < icons.length; i++) { const o = icons[i], s = o.w * k, x = (o.x - P.x) * k, y = (o.z - P.z) * k; if (Math.abs(x) < R + s / 2 && Math.abs(y) < R + s / 2) g.drawImage(atlas, o.sx, o.sy, z, z, x - s / 2, y - s / 2, s, s); }
    nm = 0; sunAt(); const q = W.goal; let gb = false;
    if (q) { for (let i = 0; i < W.npcs.length; i++) { const n = W.npcs[i]; if (n.bang && hyp(n.x - q.x, n.z - q.z) < 6) gb = true; } mark('dich', gb ? '!' : '', q.x, q.z, 15, gb ? '#ffd23f' : '#ff4f7b'); }
    for (let i = 0; i < W.pads.length; i++) { const s = W.pads[i]; if (s.far && !s.off) mark('cho', '', s.x, s.z, 12, s.col); }
    for (let i = 0; i < W.npcs.length; i++) { const n = W.npcs[i]; if (n.bang && !(gb && hyp(n.x - q.x, n.z - q.z) < 6)) mark('ban', n.id, n.x, n.z, bean ? 15 : 14, '#ffd23f'); }
    g.lineJoin = 'round';
    for (let i = 0; i < nm; i++) {
      const o = marks[i], { x, y, r } = o;
      if (o.kind === 'dich') for (let j = 0; j < 2; j++) { const u = (t * .9 + j / 2) % 1; g.globalAlpha = 1 - u * u; g.beginPath(); g.arc(x, y, r + 2 + u * 15, 0, 7); g.lineWidth = 7; g.strokeStyle = '#fff'; g.stroke(); g.lineWidth = 4; g.strokeStyle = '#ff2f66'; g.stroke(); g.globalAlpha = 1; }
      if (o.edge) { const c = Math.cos(o.a), s = Math.sin(o.a), e = r + 8; g.beginPath(); g.moveTo(x + c * e, y + s * e); g.lineTo(x + c * r * .5 - s * r * .8, y + s * r * .5 + c * r * .8); g.lineTo(x + c * r * .5 + s * r * .8, y + s * r * .5 - c * r * .8); g.closePath(); g.fillStyle = o.col; g.fill(); g.lineWidth = 3; g.strokeStyle = INK; g.stroke(); }
      if (o.n > 1) disc(x + 5, y - 4, r, '#ffd23f', 3);
      if (o.kind === 'ban' || o.id === '!') { const e = 36 * r / 15; g.drawImage(than, x - e / 2, y - e / 2, e, e); } else { disc(x, y, r, o.col, 3); if (o.kind === 'dich') star(x, y, r * .72); }
    }
    g.rotate(PI - P.yaw); g.drawImage(arrow, -26, -26, 52, 52);
  }

  // ---------- bật: bản cũ trong suốt và thôi vẽ (C.ui.map đưa ra một cây cọ rỗng). Tắt hoặc có lỗi: trả lại bản cũ nguyên vẹn
  function show(v) { live = v; if (!cv) return; cv.hidden = !v; C.ui.map.classList.toggle('BTR-on', v); if (v) C.ui.map.getContext = () => nop; else delete C.ui.map.getContext; }
  C.bandotron = { get marks() { return marks.slice(0, nm).map(o => ({ ...o })); }, get zoom() { return k; }, get on() { return live; }, draws: 0, get canvas() { return cv; }, draw };
  C.sys({
    id: 'bandotron',
    init() {
      const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st); const f = () => { }; nop = new Proxy({}, { get: () => f, set: () => true });
      dpr = Math.min(1.5, Math.max(1, window.devicePixelRatio || 1)); for (const b of Object.values(C.blocks)) icons.push({ icon: b.icon, x: b.x, z: b.z, w: KHU + 6 }); for (const v of Object.values(C.VUNG)) icons.push({ icon: v.icon, x: v.x + v.hub[0], z: v.z + v.hub[1], w: 44 });
      sprites(); ground(); small(); const c = canvas(S * dpr); c.className = 'CT-map BTR'; c.hidden = true; c.setAttribute('aria-hidden', 'true'); g = c.getContext('2d'); C.ui.map.after(c); cv = c;
    },
    open() { if (!cv) return; next = 0; k = 0; draw(0); show(true); }, close() { show(false); },
    tick(now) {
      if (!live) return; const s = C.ui.map.style; if (cv.style.visibility !== s.visibility) cv.style.visibility = s.visibility;      // vào nhà hoặc phim cắt cảnh giấu bản đồ cũ thì giấu theo
      if (now < next || C.in || s.visibility === 'hidden') return; next = now + .13; C.bandotron.draws++;
      try { draw(now); } catch (e) { show(false); throw e; }
    },
  });
})();


// ===== Hệ thống (mẫu): đàn bướm bay quanh bé khi đi dạo ở chỗ có cỏ. Một lưới InstancedMesh, một lượt vẽ =====
(function () {
  const G = window.G, C = G.CITY, N = 14; let mesh = null, m4 = null, B = [];
  C.sys({
    id: 'buom',
    init() {
      const T = window.THREE, g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([0, 0, 0, .34, .16, .22, .34, .16, -.2, 0, 0, 0, -.34, .16, -.2, -.34, .16, .22], 3)); g.computeVertexNormals();
      mesh = new T.InstancedMesh(g, new T.MeshBasicMaterial({ side: T.DoubleSide }), N); mesh.frustumCulled = false; C.scene.add(mesh); m4 = new T.Object3D();
      const c = new T.Color(); for (let i = 0; i < N; i++) { B.push({ x: 0, z: 0, s: i * 2.4 }); mesh.setColorAt(i, c.set(['#ff7aa2', '#ffd23f', '#7fd0ff', '#c9a6ff', '#ffffff'][i % 5])); }
    },
    open() { if (mesh) mesh.visible = true; }, close() { if (mesh) mesh.visible = false; },
    tick(now) {
      if (!mesh) return; const P = C.player, off = !!C.in; mesh.visible = !off; if (off) return;
      B.forEach((b, i) => {
        if (Math.hypot(b.x - P.x, b.z - P.z) > 26) { const a = b.s * 5 + now, r = 10 + (i % 5) * 3; b.x = P.x + Math.cos(a) * r; b.z = P.z + Math.sin(a) * r; }
        const t = now * .5 + b.s; m4.position.set(b.x + Math.sin(t) * 2.4, C.onRoad(b.x, b.z) ? -5 : 1.5 + Math.sin(t * 2.3) * .6, b.z + Math.cos(t * .8) * 2.4); m4.rotation.set(0, t, 0); m4.scale.set(.35 + Math.abs(Math.sin(now * 11 + b.s)) * .9, 1, 1); m4.updateMatrix(); mesh.setMatrixAt(i, m4.matrix);
      }); mesh.instanceMatrix.needsUpdate = true;
    },
  });
})();


// ===== Hệ thống: cử chỉ của hai bé. Nút 👋 mở vòng 5 hình (vẫy tay, nhảy múa, ngồi, tung tăng, ôm nhau), người đứng gần làm theo; đứng yên 12 giây thì ngáp, nhìn quanh, đá chân =====
// Cách làm: khung đặt dáng trước, tick của hệ thống chạy sau rồi xoay lại các khớp. Mỗi người có một ô nhớ (slot) để chuyển dáng mềm, không giật.
// Cho hệ thống khác dùng: C.cuchi.play('vay'|'nhay'|'ngoi'|'tung'|'om'), C.cuchi.stop(), C.cuchi.on (id đang diễn hoặc ''), sự kiện document 'city:cuchi' { id, x, z, r } (id '' là vừa thôi).
(function () {
  const G = window.G, C = G.CITY, W = C.W, P = C.player, PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, max = Math.max, min = Math.min, hyp = Math.hypot;
  const NEAR = 9, IDLE = 12, INK = '#2b2140';
  const ACTS = {
    vay: { dur: 3.8, gap: 1.75, dist: 10, vi: 'Vẫy tay nào!', en: 'Wave!', bg: '#ffe08a' },
    nhay: { dur: 8, gap: 1.95, dist: 11, vi: 'Mình nhảy nào!', en: 'Dance!', bg: '#ffb3d1' },
    ngoi: { dur: 24, gap: 1.6, dist: 9, vi: 'Mình ngồi nghỉ nhé!', en: 'Sit down!', bg: '#b9eca0' },
    tung: { dur: 8, gap: 2.1, dist: 11.5, vi: 'Tung tăng nào!', en: 'Skip, skip!', bg: '#a8dcff' },
    om: { dur: 4.8, gap: 1.17, dist: 7.6, vi: 'Ôm nhau nào!', en: 'Big hug!', bg: '#d3c0ff' },
  }, IDS = ['vay', 'nhay', 'ngoi', 'tung', 'om'];

  // ---------- dáng: mảng số cho từng khớp
  const Y = 0, RX = 1, RY = 2, RZ = 3, ALX = 4, ALZ = 5, ARX = 6, ARZ = 7, LLX = 8, LLZ = 9, LRX = 10, LRZ = 11, HX = 12, HY = 13, HZ = 14, AS = 15, OX = 16, OZ = 17, N = 18;
  const B = new Float32Array(N), D = new Float32Array(N);
  const slot = () => ({ ad: null, n: null, key: '', live: false, e: 1, snap: new Float32Array(N), out: new Float32Array(N), mood: '' });
  const KID = [slot(), slot()], FOLK = Array.from({ length: 8 }, slot);
  // ad: { root, armL, armR, legL, legR, head, holder, yaw: có được xoay root.y không, sit: hạ bao nhiêu khi ngồi }
  const kidAd = a => a && a.rig && a.rig.armL && a.rig.legL && a.rig.head ? { root: a.rig.root, armL: a.rig.armL, armR: a.rig.armR, legL: a.rig.legL, legR: a.rig.legR, head: a.rig.head, holder: a.root, actor: a, yaw: true, sit: a.rig.legL.position.y - .15 } : null;
  const folkAd = (v, yaw) => { const J = v && v.J; return J && v.g && J.armL && J.armR && J.legL && J.legR && J.head ? { root: v.g, armL: J.armL, armR: J.armR, legL: J.legL, legR: J.legR, head: J.head, holder: null, actor: null, yaw, sit: .4 * (v.g.scale.y || 1) } : null; };
  function base(a) {
    B.fill(0); B[Y] = a.root.position.y; B[ALX] = a.armL.rotation.x; B[ALZ] = a.armL.rotation.z; B[ARX] = a.armR.rotation.x; B[ARZ] = -a.armR.rotation.z; B[LLX] = a.legL.rotation.x; B[LRX] = a.legR.rotation.x; B[HZ] = a.head.rotation.z; B[AS] = 1;
  }
  function write(a, o) {
    a.root.position.y = o[Y]; a.root.rotation.x = o[RX]; a.root.rotation.z = o[RZ]; if (a.yaw) a.root.rotation.y = o[RY];
    a.armL.rotation.x = o[ALX]; a.armL.rotation.z = o[ALZ]; a.armR.rotation.x = o[ARX]; a.armR.rotation.z = -o[ARZ]; a.armL.scale.y = a.armR.scale.y = o[AS];
    a.legL.rotation.x = o[LLX]; a.legL.rotation.z = o[LLZ]; a.legR.rotation.x = o[LRX]; a.legR.rotation.z = -o[LRZ];
    a.head.rotation.x = o[HX]; a.head.rotation.y = o[HY]; a.head.rotation.z = o[HZ];
    if (a.holder) { a.holder.position.x += o[OX]; a.holder.position.z += o[OZ]; }
  }
  function wipe(s) {                                                  // trả ngay về dáng gốc (những khớp mà khung không tự đặt lại)
    const a = s.ad; if (a && s.live) { a.root.rotation.x = a.root.rotation.z = 0; if (a.yaw) a.root.rotation.y = 0; a.armL.scale.y = a.armR.scale.y = 1; a.legL.rotation.z = a.legR.rotation.z = 0; a.head.rotation.x = a.head.rotation.y = 0; if (a.actor) a.actor.setMood('happy'); }
    s.key = ''; s.live = false; s.e = 1; s.n = null; s.mood = '';
  }
  const smooth = u => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u)), bump = (t, a, b, k) => smooth((t - a) / k) * (1 - smooth((t - b) / k));
  // key: '' là thôi diễn; t: giây kể từ lúc bắt đầu; who: 0 bé, 1 em (anh), 2 người trong phố
  function drive(s, key, fn, t, who, dt) {
    if (!key && !s.live) return; const a = s.ad; base(a);
    if (key !== s.key) { if (s.live) { s.snap.set(s.out); s.snap[RY] = ((s.snap[RY] + PI) % (2 * PI) + 2 * PI) % (2 * PI) - PI; } else s.snap.set(B); s.key = key; s.e = 0; s.live = true; }
    s.e = min(1, s.e + dt / .28); const k = smooth(s.e), o = s.out; D.set(B); if (key) fn(D, t, who, a);
    for (let i = 0; i < N; i++) o[i] = s.snap[i] + (D[i] - s.snap[i]) * k;
    write(a, o); if (!key && s.e >= 1) { s.live = false; s.n = null; }
  }
  const mood = (s, m) => { if (s.mood !== m) { s.mood = m; s.ad.actor.setMood(m || 'happy'); } };

  // ---------- năm cử chỉ
  let flip = 1, hugYaw = 0;                                           // flip: em đứng bên phải (1) hay bên trái (-1) của bé, nhìn từ máy quay
  const POSE = {
    vay(o, t, who, a) {
      const up = 2.1 + sin(t * 9.5) * .42, L = who === 2 ? a.near > 0 : who === 1 ? flip > 0 : flip < 0;     // hai bé giơ tay phía ngoài
      o[L ? ALZ : ARZ] = up; o[L ? ALX : ARX] = 0; o[L ? ARZ : ALZ] = .35; o[HZ] = (L ? -1 : 1) * .1 + sin(t * 4.7) * .05; o[RZ] = sin(t * 4.7) * .05; o[Y] = abs(sin(t * 4.7)) * .06; o[AS] = who === 2 ? 1 : 1.3;
    },
    nhay(o, t, who) {
      const sw = sin(t * 2 * PI), sec = ((t / 2) | 0) % 4, u = (t % 2) / 2, a = max(0, sw), b = max(0, -sw); o[Y] = abs(sw) * .1; o[ALX] = o[ARX] = 0; if (who < 2) o[AS] = 1.2;
      if (sec === 0) { o[ALZ] = 2.4 + sw * .35; o[ARZ] = 2.4 - sw * .35; o[RZ] = -sw * .15; o[HZ] = sw * .12; o[LLX] = -b * .7; o[LRX] = -a * .7; }
      else if (sec === 1) { o[RY] = sw * .6; o[HY] = -sw * .45; o[ALZ] = o[ARZ] = 1.25; o[ALX] = sw * .5; o[ARX] = -sw * .5; o[LLZ] = o[LRZ] = .16; o[Y] = .02; o[RZ] = cos(t * 4 * PI) * .04; }
      else if (sec === 2) { o[ALZ] = .5 + a * 2.1; o[ARZ] = .5 + b * 2.1; o[RZ] = sw * .1; o[HZ] = -sw * .16; o[LLX] = -b * .8; o[LRX] = -a * .8; o[LLZ] = b * .25; o[LRZ] = a * .25; }
      else { o[RY] = smooth(u) * 2 * PI; o[ALZ] = o[ARZ] = 1.55 + abs(sw) * .4; o[Y] = abs(sw) * .34; o[LLX] = -a * .5; o[LRX] = -b * .5; }
    },
    ngoi(o, t, who, a) {
      const q = t + who * .7; o[Y] = -a.sit; o[RX] = -.1; o[LLX] = -1.42 + max(0, sin(q * 3.2)) * -.28; o[LRX] = -1.42 + max(0, -sin(q * 3.2)) * -.28; o[LLZ] = o[LRZ] = .24;
      o[ALX] = o[ARX] = .5; o[ALZ] = o[ARZ] = .42; o[HX] = .06; o[HZ] = sin(q * 1.6) * .13; o[RZ] = sin(q * 1.6) * .04; o[HY] = sin(q * .7) * .25;
    },
    tung(o, t, who) {
      const k = sin(t * 5), a = max(0, k), b = max(0, -k); o[Y] = abs(k) * .4; o[LLX] = -a * 1.15 + b * .4; o[LRX] = -b * 1.15 + a * .4; o[ALX] = k * .95; o[ARX] = -k * .95; o[ALZ] = o[ARZ] = .5; o[HZ] = k * .1; o[RX] = .06;
      if (who < 2 && ring.r) {                                          // hai anh em nhảy chân sáo vòng tròn quanh nhau
        const w = ring.a + who * PI + smooth(t / A.dur) * 4 * PI, h = KID[who].ad.holder, x = ring.x + sin(w) * ring.r, z = ring.z + cos(w) * ring.r; o[OX] = x - h.position.x; o[OZ] = z - h.position.z;
        o[RY] = w + PI / 2 - h.rotation.y; const f = KID[who].out[RY]; while (o[RY] - f > PI) o[RY] -= 2 * PI; while (o[RY] - f < -PI) o[RY] += 2 * PI;
      }
    },
    om(o, t, who) {
      const sw = sin(t * 3), up = smooth((t - .1) / .5), sg = who === 0 ? flip : -flip;
      if (who === 2) { o[ALX] = o[ARX] = -1.25; o[ALZ] = o[ARZ] = -.55; o[HZ] = sw * .14; o[RZ] = sw * .07; return; }
      o[ALX] = o[ARX] = -1.42 * up; o[ALZ] = o[ARZ] = .3 * (1 - up) + .06 * up; o[AS] = 1 + .95 * up; o[RZ] = sg * sw * .045; o[HZ] = -sg * .16 * up; o[HX] = who ? -.1 : .1; o[Y] = 0; o[RX] = .07 * up;
    },
  };
  // ---------- ba kiểu đứng chơi khi bé không làm gì
  const IDLES = {
    ngap: { dur: 3.4, f(o, t) { const u = bump(t, .3, 2.5, .6); o[ALX] = o[ARX] = 0; o[ALZ] = .22 + u * 2.45 + u * sin(t * 13) * .03; o[ARZ] = .22 + u * 2.2; o[HX] = -u * .26; o[HZ] = u * .08; o[RX] = -u * .06; o[Y] = u * .03; } },
    nhin: { dur: 4, f(o, t) { const u = bump(t, 0, 3.6, .35), s = sin(min(t, 3.7) / 3.7 * 2 * PI); o[HY] = s * .85 * u; o[RY] = s * .22 * u; o[HX] = -u * .06; o[ALX] = -bump(t, .4, 1.5, .25) * 1.9; o[ALZ] = .22; } },
    da: { dur: 3.6, f(o, t) { const u = bump(t, 0, 3.2, .3), s = sin(t * 4.2); o[LRX] = u * (-s * .85 - .2); o[LRZ] = u * .12; o[ALX] = o[ARX] = u * .55; o[ALZ] = o[ARZ] = .22 - u * .3; o[HX] = u * .2; o[HZ] = u * s * .07; o[RZ] = u * -.05; } },
  }, IK = Object.keys(IDLES);

  // ---------- trái tim (ôm) và nốt nhạc (nhảy) bay lên: mỗi loại một lượt vẽ, chỉ hiện khi đang dùng
  const NP = 8; let fx = null, tmp = null;
  function particles() {
    const T = window.THREE, mat = new T.MeshBasicMaterial({ side: T.DoubleSide }), col = new T.Color();
    const heart = new T.Shape(); heart.moveTo(0, -.5); heart.bezierCurveTo(-.9, .1, -.5, .75, 0, .32); heart.bezierCurveTo(.5, .75, .9, .1, 0, -.5);
    const note = [new T.CircleGeometry(.2, 10).scale(1.25, 1, 1).translate(-.12, -.35, 0), new T.PlaneGeometry(.09, .85).translate(.09, .05, 0), new T.PlaneGeometry(.34, .16).rotateZ(-.5).translate(.2, .38, 0)], pos = [];
    for (const g of note) { const q = g.toNonIndexed().attributes.position; for (let i = 0; i < q.count; i++) pos.push(q.getX(i), q.getY(i), 0); g.dispose(); }
    const ng = new T.BufferGeometry(); ng.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    const mk = (g, cs) => { const m = new T.InstancedMesh(g, mat, NP); m.frustumCulled = false; m.visible = false; for (let i = 0; i < NP; i++) m.setColorAt(i, col.set(cs[i % cs.length])); C.scene.add(m); return m; };
    fx = { om: mk(new T.ShapeGeometry(heart, 7), ['#ff4d7d', '#ff8fb3', '#ff6b6b']), nhay: mk(ng, ['#7b4dff', '#ff5d9e', '#1fa3ff', '#ff9f1a']) }; tmp = new T.Object3D();
  }
  function drawFx(id, t, x, z) {
    if (!fx) return; for (const k in fx) if (k !== id) fx[k].visible = false; const m = fx[id]; if (!m) return; m.visible = true; const yaw = C.view.yaw, end = 1 - smooth((t - A.dur + .5) / .5);
    for (let i = 0; i < NP; i++) {
      const c = 2.4, q = t - .5 - i * c / NP, u = q < 0 ? 0 : (q % c) / c, side = ((i * 5) % NP) / (NP - 1) - .5, s = (q < 0 ? 0 : bump(u, 0, .72, .22)) * (.34 + (i % 3) * .08) * end, w = side * (id === 'om' ? 1.7 : 4) + sin(t * 2.2 + i) * .18;
      tmp.position.set(x + cos(yaw) * w, 2.35 + u * 1.5, z - sin(yaw) * w); tmp.rotation.set(0, yaw, sin(t * 3 + i * 2) * .22); tmp.scale.setScalar(s + .0001); tmp.updateMatrix(); m.setMatrixAt(i, tmp.matrix);
    }
    m.instanceMatrix.needsUpdate = true;
  }

  // ---------- âm thanh tự tổng hợp: một điệu nhảy ngắn, tiếng nhảy chân sáo, hợp âm ôm
  const TUNE = [523, 0, 659, 0, 784, 659, 587, 0, 659, 0, 784, 0, 880, 0, 784, 0, 698, 0, 880, 0, 784, 659, 523, 0, 587, 659, 587, 784, 523, 0, 1047, 0], BASS = [131, 196, 165, 196, 175, 220, 196, 131];
  const note = (f, d, k, v, to) => { if (G.BK && G.BK.note) G.BK.note(f, d, k, v, to); };
  function sound(id, t) {
    const n = id === 'nhay' ? (t * 4) | 0 : id === 'tung' ? (t * 5 / PI) | 0 : 0; if (n === A.beat) return; A.beat = n; const soft = G.isSpeaking && G.isSpeaking() ? .4 : 1;
    if (id === 'nhay' && n < 32) { if (TUNE[n]) note(TUNE[n], .22, 'triangle', .13 * soft); if (n % 4 === 0) note(BASS[n >> 2], .3, 'sine', .16 * soft); else if (n % 4 === 2) G.BK && G.BK.noise && G.BK.noise(.05, 5200, .05 * soft); }
    if (id === 'tung' && t < A.dur - .3) note([523, 659, 784, 659][n % 4], .1, 'triangle', .09 * soft, [659, 784, 1047, 784][n % 4]);
    if (id === 'om' && n === 0) [392, 494, 587, 784].forEach(f => note(f, 1.6, 'sine', .05));
    if (id === 'ngoi' && n === 0) note(330, .16, 'sine', .12, 190);
    if (id === 'vay' && n === 0) { note(784, .14, 'triangle', .1); note(988, .3, 'triangle', .05); }
  }

  // ---------- bắt đầu, dừng
  const A = { id: '', t: 0, dur: 0, beat: -1, x: 0, z: 0 }, ring = { x: 0, z: 0, r: 0, a: 0 }, S = { x: 0, z: 0, tx: 0, tz: 0, on: false }, shot = { x: 0, z: 0, y: 1.5, yaw: 0, dist: 10, pitch: .3 }, I = { t: 0, on: false, at: 0, k: ['', ''], last: 0 };
  const POSES = {}; IDS.forEach(k => { POSES[k] = POSE[k]; }); IK.forEach(k => { POSES[k] = IDLES[k].f; });
  let pop = null, popT = 0; const told = new Set();
  const tell = id => document.dispatchEvent(new CustomEvent('city:cuchi', { detail: { id, x: P.x, z: P.z, r: NEAR } }));
  const can = () => C.on && !C.busy && !P.car && !P.held && !P.frozen && P.anim === 'idle' && !!C.hero.a && !!C.pal.a;
  const hold = (x, z) => { S.on = true; S.tx = x; S.tz = z; S.x = C.pal.x; S.z = C.pal.z; C.pal.spot = S; };
  const letGo = () => { if (!S.on) return; S.on = false; if (C.pal.spot === S) C.pal.spot = null; if (C.pal.anim === 'run') C.pal.anim = null; };
  const unshot = () => { if (C.view.shot === shot) C.shot(null); };
  function end() { if (!A.id) return; A.id = ''; unshot(); if (fx) for (const k in fx) fx[k].visible = false; I.t = 0; tell(''); }
  function hard() { end(); letGo(); I.on = false; I.t = 0; close(); KID.forEach(wipe); FOLK.forEach(wipe); }
  const cars = (x, z, r) => { for (const c of W.garage || []) if (c.g.visible && hyp(c.x - x, c.z - z) < r) return false; return true; };
  // hướng máy quay gần hướng cũ nhất mà không bị nhà, cây, người hay xe đang đậu che
  function look(d, yaw, pitch) {
    let first = null;
    for (const e of [0, .5, -.5, 1, -1, 1.6, -1.6, 2.4, -2.4, PI]) {
      const w = C.openYaw(P.x, P.z, d, yaw + e, pitch), sx = sin(w), sz = cos(w); if (first == null) first = w; let ok = true;
      const hit = (x, z, r) => { const f = (x - P.x) * sx + (z - P.z) * sz; return f > .8 && f < d + 1 && abs((x - P.x) * sz - (z - P.z) * sx) < r + f * .24; };
      for (const n of W.npcs) if (!n.hidden && hit(n.x, n.z, 1.9)) ok = false; for (const c of W.garage || []) if (hit(c.x, c.z, 3)) ok = false; for (const c of W.traffic) if (hit(c.x, c.z, 3.4)) ok = false; if (ok) return w;
    }
    return first;
  }
  // tìm chỗ trống cạnh bé cho em đứng, ưu tiên bên em đang đứng (nhìn từ máy quay)
  function place(gap, yaw) {
    const px = C.pal.x - P.x, pz = C.pal.z - P.z, rx = cos(yaw), rz = -sin(yaw), side = px * rx + pz * rz >= 0 ? 1 : -1;
    for (const front of [1.7, 0]) for (const k of [side, -side]) for (const e of [0, .5, -.5, 1]) {      // vòng đầu chỉ nhận chỗ không có ghế, bàn chắn phía máy quay
      const dx = rx * k * cos(e) + sin(yaw) * sin(e), dz = rz * k * cos(e) + cos(yaw) * sin(e), x = P.x + dx * gap, z = P.z + dz * gap;
      if (C.free(x, z, .55) && C.free(P.x + dx * gap / 2, P.z + dz * gap / 2, .4) && W.npcs.every(n => n.hidden || hyp(n.x - x, n.z - z) > 1.35) && cars(x, z, 2.5) && (!front || C.free(x + sin(yaw) * front, z + cos(yaw) * front, .5))) { flip = k; return [x, z]; }
    }
    return null;
  }
  function play(id) {
    const d = ACTS[id]; if (!d || !can()) return false; if (A.id) { A.id = ''; unshot(); } close(); C.halt(); I.on = false; I.t = 0;
    const room = C.in, pitch = room ? .42 : .3; let yaw = room ? 0 : look(d.dist, G.KID === 'bean' ? 0 : C.view.yaw, pitch); const p = place(d.gap, yaw);
    if (p) hold(p[0], p[1]); else { hold(C.pal.x, C.pal.z); flip = (C.pal.x - P.x) * cos(yaw) - (C.pal.z - P.z) * sin(yaw) >= 0 ? 1 : -1; }
    const mx = (P.x + S.tx) / 2, mz = (P.z + S.tz) / 2; hugYaw = Math.atan2(S.tx - P.x, S.tz - P.z); A.near = hyp(S.tx - P.x, S.tz - P.z) < 2.6;
    ring.x = mx; ring.z = mz; ring.a = Math.atan2(P.x - mx, P.z - mz); ring.r = p && C.free(mx, mz, d.gap / 2 + .75) && cars(mx, mz, 3.8) && W.npcs.every(n => n.hidden || hyp(n.x - mx, n.z - mz) > d.gap / 2 + 1.3) ? d.gap / 2 : 0;
    A.id = id; A.t = 0; A.dur = d.dur; A.beat = -1; A.x = A.near ? mx : P.x; A.z = A.near ? mz : P.z; A.yaw = yaw;
    if (!C.view.shot) { shot.x = A.x; shot.z = A.z; shot.yaw = yaw; shot.dist = d.dist + (room ? 2 : 0); shot.pitch = pitch; C.shot(shot); }
    const line = G.KID === 'bean' ? C.EN(d.en) : d.vi; if (!told.has(line) && !(G.isSpeaking && G.isSpeaking())) { told.add(line); if (C.log) C.log([line], {}); G.say(line); }
    tell(id); return true;
  }

  // ---------- vòng 5 hình
  const CSS = `.CU{position:absolute;inset:0;z-index:43;pointer-events:none}.CU button{position:absolute;width:148px;height:148px;margin:-74px 0 0 -74px;border-radius:50%;border:6px solid ${INK};box-shadow:0 8px 0 ${INK};padding:0;pointer-events:auto;display:flex;align-items:center;justify-content:center;animation:CU-in .32s cubic-bezier(.3,1.6,.5,1) backwards}.CU button:active{transform:translateY(6px);box-shadow:0 2px 0 ${INK}}.CU svg{width:124px;height:124px;display:block;overflow:visible;pointer-events:none}@keyframes CU-in{from{transform:scale(0)}}`;
  // hình bé: đầu, áo, tay chân là nét to có viền. arms, legs: toạ độ [x, y, …] của từng nét
  const limb = (p, c, w) => `<path d="M${p}" fill="none" stroke="${INK}" stroke-width="${w + 5}" stroke-linecap="round" stroke-linejoin="round"/><path d="M${p}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const boy = (o, small) => {
    const sk = small ? '#ffe0c7' : '#f6cfa6', top = small ? '#ffc93c' : '#3f6fe0', x = o.x || 50, y = o.y || 0, r = o.r || 0, H = `<circle cx="50" cy="29" r="18" fill="${sk}" stroke="${INK}" stroke-width="3"/><path d="M32 28Q32 9 50 9T68 28Q60 18 50 20T32 28z" fill="#241c30" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/><path d="M41 28q2.500-3 5 0M54 28q2.500-3 5 0" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><path d="M43 34q7 9 14 0z" fill="#b0384a" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`;
    return `<g transform="translate(${x - 50} ${y}) rotate(${r} 50 50)">${o.legs.map(p => limb(p, sk, 7)).join('')}${(o.back || []).map(p => limb(p, sk, 7)).join('')}<path d="M40 47Q50 43 60 47L62 68Q50 72 38 68z" fill="${top}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>${H}${(o.arms || []).map(p => limb(p, sk, 7)).join('')}</g>`;
  };
  const pic = s => `<svg viewBox="0 0 100 100">${s}</svg>`, nt = (x, y, c) => `<g fill="${c}" stroke="${c}"><ellipse cx="${x}" cy="${y}" rx="5" ry="4" stroke="none"/><path d="M${x + 4} ${y}v-15q7 1 7 7" fill="none" stroke-width="3" stroke-linecap="round"/></g>`;
  const PIC = {
    vay: () => pic(boy({ legs: ['45 70L44 88', '55 70L56 88'], arms: ['41 52L30 63', '59 52L78 38'] }) + `<path d="M84 22q7 5 6 14M75 20q3 1 5 4" fill="none" stroke="${INK}" stroke-width="3.500" stroke-linecap="round"/>`),
    nhay: () => pic(boy({ r: -8, legs: ['45 70L35 80L42 90', '55 70L62 88'], arms: ['41 52L25 44L24 28', '59 52L74 44L76 28'] }) + nt(12, 62, '#7b4dff') + nt(82, 74, '#e0307a')),
    ngoi: () => pic(boy({ y: 12, legs: ['45 68L30 74L20 73', '55 68L70 74L80 73'], arms: ['41 52L32 66', '59 52L68 66'] }) + `<path d="M12 92H88" stroke="#4aa84e" stroke-width="6" stroke-linecap="round"/>`),
    tung: () => pic(boy({ y: -6, r: 7, legs: ['45 70L40 84L28 84', '55 70L68 72L70 84'], arms: ['41 52L26 50', '59 52L73 60'] }) + `<path d="M26 94q14-6 28 0M66 94q8-4 16 0" fill="none" stroke="${INK}" stroke-width="3.500" stroke-linecap="round" stroke-dasharray="6 7"/>`),
    om: () => pic(boy({ x: 32, y: 6, r: 3, legs: ['45 70L45 88', '55 70L55 88'], arms: [] }) + boy({ x: 67, y: 14, r: -3, legs: ['45 69L45 80', '55 69L55 80'], arms: [] }, true) + limb('24 60Q38 74 58 66', '#f6cfa6', 7) + limb('76 68Q62 80 45 72', '#ffe0c7', 7) + `<path d="M50 16C40 8 43-3 50 3C57-3 60 8 50 16z" fill="#ff4d7d" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`),
  };
  function close() { if (pop) { pop.remove(); pop = null; } }
  function open() {
    if (pop) { close(); return; } if (!can()) return; C.halt(); popT = 0; I.t = 0; pop = G.el('div', 'CU'); const w = innerWidth, h = innerHeight, k = min(1, h / 800, w / 1100), rx = 300 * k, ry = 246 * k;
    IDS.forEach((id, i) => {
      const d = ACTS[id], a = -PI / 2 + i * 2 * PI / 5, b = G.el('button', '', PIC[id]()); b.setAttribute('aria-label', G.KID === 'bean' ? d.en : d.vi); b.dataset.cu = id; b.style.cssText = `left:${w / 2 + cos(a) * rx}px;top:${h / 2 + 8 + sin(a) * ry}px;background:${d.bg};animation-delay:${i * .05}s;zoom:1`; if (k < 1) b.style.scale = k;
      b.onclick = () => { G.sfx('tap'); play(id); }; pop.appendChild(b);
    }); C.el.appendChild(pop);
  }

  // ---------- mỗi hình
  const turn = (a, b, k) => { let d = (b - a) % (2 * PI); if (d > PI) d -= 2 * PI; if (d < -PI) d += 2 * PI; return a + d * k; };
  function palStep(dt) {                                              // tự dắt em tới chỗ diễn; trả true khi đã tới nơi
    const q = C.pal; if (!S.on || q.spot !== S) return true; const dx = S.tx - q.x, dz = S.tz - q.z, d = hyp(dx, dz);
    if (d < .06 || S.stuck > .8) { S.x = q.x; S.z = q.z; S.stuck = 0; if (d >= .06) { S.tx = q.x; S.tz = q.z; } if (q.anim === 'run') q.anim = null; return true; }
    const m = min(d, 5.5 * dt), ox = q.x, oz = q.z; q.x += dx / d * m; q.z += dz / d * m; if (hyp(q.x - P.x, q.z - P.z) < .95) { const e = hyp(q.x - P.x, q.z - P.z) || 1; q.x = P.x + (q.x - P.x) / e * .95; q.z = P.z + (q.z - P.z) / e * .95; } C.pushOut(q, .5);
    S.stuck = hyp(q.x - ox, q.z - oz) < m * .3 ? (S.stuck || 0) + dt : 0; S.x = q.x; S.z = q.z; q.anim = 'run'; q.yaw = turn(q.yaw, Math.atan2(dx, dz), 1 - Math.exp(-dt * 12)); return false;
  }
  function bind(s, a) { if (!a) return false; if (!s.ad || s.ad.actor !== a) { s.ad = kidAd(a); s.key = ''; s.live = false; s.e = 1; s.mood = ''; } return !!s.ad; }
  function folkOne(n, v, x, z, still, seed, dt, yaw) {
    let s = null, spare = null; for (const q of FOLK) { if (q.n === n) s = q; else if (!q.n) spare = spare || q; }
    const late = A.t - .35 - (seed * .37 % .6), want = A.id && still && late > 0 && hyp(x - A.x, z - A.z) < (C.in ? 20 : NEAR); if (!s) { if (!want || !spare) return; const ad = folkAd(v, yaw); if (!ad) return; s = spare; s.n = n; s.ad = ad; s.key = ''; s.live = false; s.e = 1; const w = Math.atan2(P.x - x, P.z - z); ad.near = cos(w) * (C.cam.position.x - x) - sin(w) * (C.cam.position.z - z) >= 0 ? 1 : -1; }
    const J = v.nv; if (J && J.job) { J.w = max(0, J.w - dt * 11); if (J.w < .15) for (let i = 0; i < 3; i++) { const o = i === 0 ? J.tr : i === 1 ? J.tf : J.th; if (o) o.visible = false; } }      // cất đồ nghề khi làm theo bé
    const t = A.id === 'nhay' || A.id === 'tung' ? A.t : late; drive(s, want ? A.id + (A.id === 'nhay' ? (t / 2) | 0 : '') : '', POSES[A.id], t, 2, dt);
  }
  let step = 0;
  function folk(dt) {
    let any = !!A.id; if (!any) for (const q of FOLK) if (q.n) any = true; if (!any) return;
    if (C.in) {                                                       // người trong nhà được khung đặt dáng SAU các hệ thống, nên phải nối vào ngay sau pose
      step = dt; for (const f of C.in.folk || []) if (!f.v.cuchi) { const v = f.v, pose = v.pose; v.cuchi = true; v.pose = (a, t) => { pose.call(v, a, t); if (C.in) folkOne(f, v, v.g.position.x, v.g.position.z, true, f.i * 1.3, step, false); }; } return;
    }
    for (const n of W.npcs) if (n.g.visible) folkOne(n, n.v, n.x, n.z, !n.talking && !n.to && !n.lead && n.anim === 'idle' && !(n.walk && hyp(P.x - n.x, P.z - n.z) > 5), n.seed || 0, dt, true); else for (const q of FOLK) if (q.n === n) wipe(q);
  }
  // người đi bộ trên vỉa hè (city_s_nguoidibo, nếu có) dừng lại, quay về phía bé, giơ tay nhún theo; đang qua đường thì đi tiếp
  function walkers() {
    if (!A.id || C.in || !C.dibo || A.t < .5 || A.t > min(A.dur - .4, 8)) return; const l = C.dibo.list;
    for (let i = 0; i < l.length; i++) { const p = l[i]; if (p.on && p.sc > .5 && p.mode !== 'cross' && hyp(p.px - A.x, p.pz - A.z) < NEAR) { p.wv = max(p.wv, .4); p.cool = max(p.cool, 6); } }
  }
  const used = q => !!q.n;
  function tick(now, dt) {
    const h = C.hero.a, q = C.pal.a; if (!h || !q) return; if (!bind(KID[0], h) || !bind(KID[1], q)) return;
    if (C.busy || P.car || P.frozen || P.held || P.anim !== 'idle') { if (A.id || S.on || pop || I.on || KID[0].live || KID[1].live || I.t || FOLK.some(used)) hard(); return; }
    const go = !!P.path || P.v > .8; if (go && (A.t > .45 || P.path)) end(); if (go && !A.id || hyp(P.x - S.tx, P.z - S.tz) > 4) letGo();
    if (pop && ((popT += dt) > 14 || (go && popT > .5))) close();
    let b1 = true, k0 = '', k1 = '', t0 = 0, t1 = 0, m0 = '', m1 = ''; const face = C.view.yaw;
    if (A.id) {
      const id = A.id, there = palStep(dt), hug = id === 'om', c = 1 - Math.exp(-dt * 9); if (hug && !there && A.t > .3) A.t = .3; else A.t += dt;      // ôm thì đợi em chạy tới nơi
      if (A.t > A.dur) end(); else {
        const e = hug && A.near ? .56 : 0, mix = (to) => turn(face, to, e); P.yaw = turn(P.yaw, mix(hugYaw), c); if (there) C.pal.yaw = turn(C.pal.yaw, mix(hugYaw + PI), c);
        const n = id + (id === 'nhay' ? (A.t / 2) | 0 : ''); if (!hug || there) k0 = n; if (there && A.near) k1 = n; else if (there) k1 = id === 'om' ? 'vay' : n; t0 = t1 = A.t; m0 = m1 = id === 'ngoi' ? '' : 'cheer'; sound(id, A.t); drawFx(id, A.t, A.x, A.z);
        drive(KID[0], k0, POSES[id], t0, 0, dt); drive(KID[1], k1, k1 === 'vay' ? POSE.vay : POSES[id], t1, 1, dt);
      }
      I.t = 0;
    }
    if (!A.id) {
      if (go || pop || P.hop > 0) { I.t = 0; I.on = false; } else I.t += dt;
      if (I.t > IDLE && !C.view.shot) {
        if (!I.on) { I.on = true; I.at = -9; if (!S.on) { const q = place(1.6, face), sx = (C.pal.x - P.x) * cos(face) - (C.pal.z - P.z) * sin(face); if (q && abs(sx) < 1.3) hold(q[0], q[1]); else hold(C.pal.x, C.pal.z); } }
        const c = 1 - Math.exp(-dt * 3.5); P.yaw = turn(P.yaw, face + .12, c); if (palStep(dt)) C.pal.yaw = turn(C.pal.yaw, face - .12, c); else b1 = false;
        if (I.at < 0 || I.t - I.at > 8.5) { I.at = I.t; I.last = (I.last + 1 + ((Math.random() * 2) | 0)) % 3; I.k[0] = IK[I.last]; I.k[1] = IK[(I.last + 1 + ((Math.random() * 2) | 0)) % 3]; I.beep = 0; }
        const a = I.t - I.at - .5, b = a - .9; if (a > 0 && a < IDLES[I.k[0]].dur) { k0 = I.k[0]; t0 = a; if (k0 === 'ngap' && a > .45 && a < 2.7) m0 = 'sleepy'; } if (b1 && b > 0 && b < IDLES[I.k[1]].dur) { k1 = I.k[1]; t1 = b; if (k1 === 'ngap' && b > .45 && b < 2.7) m1 = 'sleepy'; }
        if ((m0 || m1) && !I.beep) { I.beep = 1; note(420, .9, 'sine', .035, 230); }
      } else I.on = false;
      drive(KID[0], k0, POSES[k0], t0, 0, dt); drive(KID[1], k1, POSES[k1], t1, 1, dt);
    }
    mood(KID[0], m0); mood(KID[1], m1); folk(dt); walkers();
  }

  C.cuchi = { play, stop: () => { end(); letGo(); }, get on() { return A.id; }, get idle() { return I.on; } };
  C.sys({
    id: 'cuchi',
    init() { const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st); particles(); C.hud({ id: 'cuchi', icon: '👋', label: 'Cử chỉ', fn: open, show: () => !P.car }); },
    open() { hard(); told.clear(); }, close() { hard(); },
    tick,
    lines: (h, s, kid) => IDS.map(k => (kid === 'bean' ? C.EN(ACTS[k].en) : ACTS[k].vi)),
  });
})();


// ===== Hệ thống: đèn giao thông ở 8 ngã tư giữa phố. Xe dừng đèn đỏ, đèn người đi bộ hình bé, bé đợi đèn xanh qua đường thì leng keng và sao nhỏ bay =====
// Mỗi ngã tư: xe dọc đi, xe ngang đi, rồi mọi xe dừng cho người đi bộ. Bé đứng ở góc đường thì đèn đổi sớm. Không điểm, không phạt.
// Cho hệ thống khác: C.den.canCross(x, z), C.den.near(x, z), C.den.list; sự kiện 'city:quaduong' trên document khi bé qua đường lúc đèn xanh.
(function () {
  const G = window.G, C = G.CITY, W = C.W, PI = Math.PI, EN = C.EN, P = () => C.player;
  const AT = []; for (const j of [2, 3]) for (const i of [1, 2, 3, 4]) AT.push([i, j]);
  const LEN = [7, 1.6, .8, 7, 1.6, .8, 6, 2.4, .8];                       // 0 dọc xanh, 1 vàng, 2 chờ trống, 3 ngang xanh, 4 vàng, 5 chờ trống, 6 người đi, 7 nhấp nháy, 8 chờ trống
  const STOP = 12.4, POLE = 6.4, PAD = 7.7, QN = 28;                      // khoảng cách tới tâm ngã tư: xe dừng, cột, ô đứng đợi; số mặt hình mỗi ngã tư
  const VI = ['Đèn đỏ, mình đợi một chút nhé.', 'Đèn xanh rồi, mình qua đường nhé!'], E = [EN('Red light. Let’s wait!'), EN('Green light! Let’s walk!')];
  let poles = null, faces = null, uv = null, m4 = null, stars = null, L = [], shown = -1;
  const S = [], kid = { l: null, from: -1, waited: 0, still: 0, tock: 0, asked: false, seen: false, told: false, done: false, go: false, off: false }, bell = { i: 99, at: 0, vol: 0 }, said = [0, 0];

  // ---------- tấm hình đèn: 7 ô 128x256 (người đỏ, xanh 1, xanh 2, tắt; xe đỏ, vàng, xanh) và 2 ô nền 256x256
  function picture() {
    const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const g = c.getContext('2d');
    const dot = (x, y, r, f) => { g.fillStyle = f; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
    const line = (w, f, ...p) => { g.strokeStyle = f; g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; g.beginPath(); p.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); };
    const stand = f => { dot(64, 34, 17, f); line(26, f, [64, 66], [64, 84]); line(10, f, [50, 62], [38, 88]); line(10, f, [78, 62], [90, 88]); line(12, f, [57, 92], [57, 114]); line(12, f, [71, 92], [71, 114]); };
    const walk = (f, k) => { dot(66, 34, 17, f); line(9, f, [70, 20], [90, 24]); line(24, f, [62, 66], [62, 84]); line(14, f, [45, 62], [45, 78]); const a = k ? 1 : -1; line(10, f, [64, 62], [64 + 22, 78 - 6 * a]); line(10, f, [60, 62], [60 - 20, 86 + 4 * a]); if (k) { line(12, f, [66, 92], [86, 112]); line(12, f, [60, 92], [40, 112]); } else { line(12, f, [65, 92], [74, 114]); line(12, f, [60, 92], [58, 113]); } };
    const face = (x, y) => { dot(x - 6, y - 1, 2.6, '#1b2440'); dot(x + 6, y - 1, 2.6, '#1b2440'); g.strokeStyle = '#1b2440'; g.lineWidth = 2.6; g.beginPath(); g.arc(x, y + 3, 6, .3, PI - .3); g.stroke(); };
    for (let k = 0; k < 7; k++) {
      g.save(); g.translate(k * 128, 0); g.fillStyle = '#1b2440'; g.fillRect(0, 0, 128, 256);
      if (k < 4) { const r = k === 0, w = k === 1 || k === 2; if (r) { g.fillStyle = '#5a1524'; g.fillRect(6, 6, 116, 118); } if (w) { g.fillStyle = '#0f4a2c'; g.fillRect(6, 132, 116, 118); } stand(r ? '#ff5468' : '#3a2f4a'); if (r) face(64, 34); g.translate(0, 126); walk(w ? '#5dff8a' : '#25404a', k === 2); if (w) face(70, 34); }
      else { const col = [['#ff4d5e', '#4a2433'], ['#ffd23f', '#4a4030'], ['#4dff85', '#1f4a3c']]; for (let i = 0; i < 3; i++) { const on = i === k - 4, y = 45 + i * 83; if (on) { g.globalAlpha = .35; dot(64, y, 41, col[i][0]); g.globalAlpha = 1; } dot(64, y, 33, col[i][on ? 0 : 1]); if (on) { g.globalAlpha = .55; dot(53, y - 12, 8, '#ffffff'); g.globalAlpha = 1; } } }
      g.restore();
    }
    for (let k = 0; k < 2; k++) {                                         // ô đứng đợi trên vỉa hè: đỏ hai bàn chân đứng yên, xanh hai bàn chân bước
      const x = 128 + k * 256, y = 384; dot(x, y, 124, '#fffaf0'); dot(x, y, 110, k ? '#5fdc7d' : '#ff7d8b');
      for (const s of [-1, 1]) { g.save(); g.translate(x + s * 36, y + (k ? s * 26 : 0)); g.fillStyle = '#fffaf0'; g.beginPath(); g.ellipse(0, -14, 24, 34, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(0, 36, 17, 19, 0, 0, 7); g.fill(); g.restore(); }
    }
    const t = new window.THREE.CanvasTexture(c); t.colorSpace = window.THREE.SRGBColorSpace; t.anisotropy = 4; return t;
  }
  // đổi hình của một mặt; cell 0..6 đèn, 7..8 ô nền
  function cell(q, k) {
    const i = q * 8, a = uv.array, d = k > 6, u0 = d ? (k - 7) * .25 + .001 : k * .125 + .002, u1 = d ? u0 + .248 : u0 + .121, v0 = d ? .001 : .502, v1 = d ? .499 : .998;
    a[i] = a[i + 6] = u0; a[i + 2] = a[i + 4] = u1; a[i + 1] = a[i + 3] = v0; a[i + 5] = a[i + 7] = v1; uv.needsUpdate = true;
  }

  function build() {
    const T = window.THREE, p = new C.Paint(), Y = '#ffc83d', D = '#3d4a68', flat = new T.PlaneGeometry(1, 1).rotateX(-PI / 2), pos = [], ix = [];
    for (let k = 0; k < 4; k++) p.at(0, 0, 0, k * PI / 2, q => {          // góc tây nam, đèn cho xe chạy về đông; ba góc kia là xoay 90 độ
      q.cyl(-POLE, 0, POLE, .3, .5, Y, { seg: 8, r2: .22 }); q.cyl(-POLE, .4, POLE, .13, 4.4, D, { seg: 6 });
      q.box(-POLE, 2.5, POLE, 1.04, 1.9, 1.04, D); q.box(-POLE, 4.4, POLE, 1.24, .13, 1.24, Y); q.box(-POLE, 2.39, POLE, 1.16, .12, 1.16, Y);
      q.box(-POLE, 4.75, POLE, .5, 1.86, .98, D); q.box(-POLE, 6.6, POLE, .72, .13, 1.18, Y); q.ball(-POLE, 6.84, POLE, .2, Y, { seg: 6 });
      for (let i = 0; i < 5; i++) q.raw(flat, -7.6, .037, -4.4 + i * 2.2, 2.6, 1, 1.15, '#ffffff', { flat: 1 });
      q.raw(flat, -9.7, .037, 3, .45, 1, 5.2, '#ffffff', { flat: 1 });
    });
    poles = new T.InstancedMesh(p.mesh().children[0].geometry, C.mat(), AT.length); poles.frustumCulled = false; C.scene.add(poles);
    // mặt hình: mỗi góc 1 đèn xe (hai mặt trước sau), 4 đèn người (bốn phía), 1 ô nền
    const quad = (o, ux, uz, h, up) => { const b = pos.length / 3; for (const [s, t] of [[-1, 0], [1, 0], [1, 1], [-1, 1]]) pos.push(o[0] + ux * s + (up ? 0 : (t * 2 - 1) * uz * h), o[1] + (up ? t * h : 0), o[2] + uz * s - (up ? 0 : (t * 2 - 1) * ux * h)); ix.push(b, b + 1, b + 2, b, b + 2, b + 3); };
    for (const [i, j] of AT) {
      const x = C.road(i), z = C.road(j); for (let k = 0; k < 4; k++) {
        const c = [1, 0, -1, 0][k], s = [0, 1, 0, -1][k], X = (a, b) => x + a * c + b * s, Z = (a, b) => z - a * s + b * c, cx = X(-POLE, POLE), cz = Z(-POLE, POLE);
        quad([X(-POLE - .27, POLE), 4.8, Z(-POLE - .27, POLE)], .44 * s, .44 * c, 1.76, true);
        for (let f = 0; f < 4; f++) { const nx = Math.round(Math.sin(f * PI / 2)), nz = Math.round(Math.cos(f * PI / 2)); quad([cx + nx * .535, 2.55, cz + nz * .535], nz * .46, -nx * .46, 1.8, true); }
        quad([X(-PAD, PAD), .165, Z(-PAD, PAD)], 1.05, 0, 1.05, false); quad([X(-POLE + .27, POLE), 4.8, Z(-POLE + .27, POLE)], -.44 * s, -.44 * c, 1.76, true);
      }
    }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); uv = new T.Float32BufferAttribute(new Float32Array(pos.length / 3 * 2), 2); g.setAttribute('uv', uv); g.setIndex(ix);
    faces = new T.Mesh(g, new T.MeshBasicMaterial({ map: picture(), alphaTest: .4 })); C.scene.add(faces);
    // sao nhỏ
    const sh = new T.Shape(); for (let i = 0; i < 10; i++) { const a = PI / 2 + i * PI / 5, r = i % 2 ? .13 : .3; sh[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); }
    stars = new T.InstancedMesh(new T.ShapeGeometry(sh), new T.MeshBasicMaterial({ side: T.DoubleSide }), 14); stars.frustumCulled = false; stars.visible = false; C.scene.add(stars);
    const col = new T.Color(); for (let i = 0; i < 14; i++) { S.push({ x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, t: 9, r: 0 }); stars.setColorAt(i, col.set(['#ffd23f', '#fff3b0', '#ff9fc4', '#8fe3ff'][i % 4])); }
  }

  // ---------- đổi pha
  function show(l) {
    const p = l.ph, ns = p === 0 ? 6 : p === 1 ? 5 : 4, ew = p === 3 ? 6 : p === 4 ? 5 : 4, w = p === 6 ? 1 + l.fr : p === 7 ? (l.fr ? 3 : 1) : 0;
    for (let k = 0; k < 4; k++) { const q = l.q + k * 7; cell(q, k % 2 ? ns : ew); cell(q + 6, k % 2 ? ns : ew); for (let f = 1; f < 5; f++) cell(q + f, w); cell(q + 5, p === 6 || p === 7 ? 8 : 7); }
  }
  function phase(l, dt, here) {
    l.t += dt; const p = l.ph, call = here && kid.asked && !kid.done; let end = l.t >= LEN[p];
    if ((p === 0 || p === 3) && call && l.t > 2.5) end = true;            // bé đang đợi: đổi sớm
    if ((p === 2 || p === 5 || p === 8) && end && l.box && l.t < 5) end = false;   // còn xe trong ngã tư thì đợi xe ra, nhưng không đợi mãi
    if (p === 6 && end && here && kid.go && l.t < 16) end = false;        // bé đang đi giữa đường: giữ đèn xanh
    if (end) { if (p === 2 || p === 5) { l.next = p === 2 ? 3 : 0; l.ph = p === 5 || call ? 6 : 3; } else l.ph = p === 8 ? l.next : p + 1; l.t = 0; l.fr = 0; show(l); return; }
    if (l.near && (p === 6 || p === 7)) { const f = Math.floor(l.t * 3.2) % 2; if (f !== l.fr) { l.fr = f; show(l); } }
  }

  // ---------- xe: sau khi khung cho xe chạy, hãm lại nếu trước mặt là đèn đỏ hoặc xe đang đợi. Chỉ hãm tốc độ nên hết đỏ là xe tự chạy tiếp
  function cars(dt) {
    const Q = W.traffic; for (const l of L) l.box = false;
    for (const c of Q) { if (!c.loop) continue; const n = c.loop.length, a = c.loop[c.i], b = c.loop[(c.i + n - 1) % n]; c.dirX = Math.sign(Math.round(a.x - b.x)); c.dirZ = Math.sign(Math.round(a.z - b.z)); }
    for (const c of Q) {
      if (!c.loop) continue; const dx = c.dirX, dz = c.dirZ; let lim = 99;
      for (const l of L) {
        const ex = l.x - c.x, ez = l.z - c.z; if (Math.abs(ex) < 9.5 && Math.abs(ez) < 9.5) l.box = true;
        const s = ex * dx + ez * dz - STOP; const lo = s < -.6; if (s > 32 || (lo && (s < -2.9 || c.v > 2.5)) || Math.abs(ex * dz - ez * dx) > 5) continue;   // lo: xe bị bé chặn ngay trên vạch thì cũng đợi đèn xanh, không lăn vào lúc bé qua đường
        const go = dx ? 3 : 0; if (l.ph === go || (!lo && l.ph === go + 1 && s < c.v * c.v / 12)) continue; lim = Math.min(lim, s > 0 ? Math.sqrt(10 * s) : 0);
      }
      for (const o of Q) {
        if (o === c || !o.loop || o.dirX !== dx || o.dirZ !== dz) continue; const ex = o.x - c.x, ez = o.z - c.z, f = ex * dx + ez * dz; if (f < .01 || f > 20 || Math.abs(ex * dz - ez * dx) > 2.4) continue;
        lim = Math.min(lim, f > 6.4 ? Math.sqrt(10 * (f - 6.4)) + o.v : 0);
      }
      if (c.v > lim) { const d = (c.v - lim) * dt; c.v = lim; c.x -= Math.sin(c.yaw) * d; c.z -= Math.cos(c.yaw) * d; if (c.g.visible) { c.g.position.x = c.x; c.g.position.z = c.z; c.roll(-d); } }
    }
  }

  // ---------- bé
  const at = k => { kid.from = k; kid.waited = kid.still = 0; kid.asked = kid.seen = kid.told = kid.done = kid.go = kid.off = false; }, forget = () => { kid.l = null; at(-1); };
  const corner = (l, x, z) => { const a = x - l.x, b = z - l.z, u = Math.abs(a), v = Math.abs(b); return u > 5.9 && v > 5.9 && u < 10.8 && v < 10.8 ? (a > 0 ? 1 : 0) + (b > 0 ? 2 : 0) : -1; };
  const speak = i => { if (C.busy || said[i] > i || G.isSpeaking()) return false; said[i]++; G.say((G.KID === 'bean' ? E : VI)[i]); return true; };
  const ting = (f, v) => { if (G.BK && G.BK.note) { G.BK.note(f, .7, 'sine', v); G.BK.note(f * 2.76, .25, 'sine', v * .35); } };
  function party(big) {
    const p = P(), n = C.busy ? 5 : big ? 14 : 7; for (let i = 0; i < 14; i++) { const s = S[i], a = i / n * 2 * PI + Math.random() * .5; s.t = i < n ? -i * .05 : 9; s.x = p.x; s.y = 2.2; s.z = p.z; s.vx = Math.cos(a) * (1.6 + Math.random()); s.vz = Math.sin(a) * (1.6 + Math.random()); s.vy = 3.6 + Math.random() * 1.4; s.r = a; } stars.visible = true;
    bell.i = big ? 0 : 3; bell.at = 0; bell.vol = G.isSpeaking() ? 0 : C.busy ? .07 : .16; document.dispatchEvent(new CustomEvent('city:quaduong', { detail: { waited: big } }));
  }
  function child(dt, now) {
    const p = P(); if (p.car) { if (kid.l) forget(); return; }
    let l = null; for (const o of L) if (Math.abs(o.x - p.x) < 13 && Math.abs(o.z - p.z) < 13) l = o;
    if (l !== kid.l) { forget(); kid.l = l; } if (!l) return;
    const k = corner(l, p.x, p.z), walk = l.ph === 6 || l.ph === 7;
    if (k >= 0) {
      if (kid.go && kid.from !== k) { party(kid.waited > .4); at(k); kid.still = -2.5; return; }
      if (kid.from !== k) at(k); kid.go = kid.off = false; if (p.v < 1) kid.still += dt; else kid.still = Math.min(0, kid.still);
      if (walk) { if (kid.waited > .4 && !kid.seen) { kid.seen = true; if (!C.busy && !G.isSpeaking()) ting(1319, .1); } if (kid.seen && !kid.told && l.ph === 6 && l.t < 3) kid.told = speak(1); }
      else { if (kid.seen) { kid.seen = kid.asked = kid.told = false; kid.done = true; } if (kid.still > .35) { kid.waited += dt; kid.asked = !kid.done; if (kid.waited > .5) speak(0); } }   // đã được mời một lần mà bé chưa đi thì đèn chạy như thường
    } else if (Math.abs(p.x - l.x) < 5.9 || Math.abs(p.z - l.z) < 5.9) { if (kid.from >= 0 && !kid.go && !kid.off) { if (walk) kid.go = true; else kid.off = true; } } else at(-1);
    if (l.ph === 6 && (kid.go || kid.seen) && now > kid.tock) { kid.tock = now + .5; if (!C.busy && !G.isSpeaking() && G.BK) G.BK.note(740, .07, 'sine', .05); }
  }

  function fx(now, dt) {
    if (bell.i < 5 && now > bell.at) { if (bell.vol) ting(BELL[bell.i], bell.vol); bell.i++; bell.at = now + .13; }
    if (!stars.visible) return; let live = false; const yaw = C.view.yaw;
    for (let i = 0; i < 14; i++) { const s = S[i]; s.t += dt; let k = 0; if (s.t < 1.5) { live = true; if (s.t > 0) { s.x += s.vx * dt; s.y += s.vy * dt; s.z += s.vz * dt; s.vy -= 3.2 * dt; k = Math.min(1, s.t * 6) * Math.min(1, (1.5 - s.t) * 2.2); } } m4.position.set(s.x, s.y, s.z); m4.rotation.set(0, yaw, s.r + s.t * 3); m4.scale.setScalar(k * 1.3 + .0001); m4.updateMatrix(); stars.setMatrixAt(i, m4.matrix); }
    stars.instanceMatrix.needsUpdate = true; stars.visible = live;
  }
  const BELL = [1568, 2093, 1760, 2349, 3136];

  function near() {                                                       // chỉ vẽ cột của ngã tư gần và ở trước máy quay
    const c = C.cam.position, v = C.view; let n = 0, sig = 0; for (let i = 0; i < L.length; i++) { const l = L[i], ex = l.x - c.x, ez = l.z - c.z; l.near = Math.hypot(ex, ez) < 60; if (Math.hypot(ex, ez) < 105 && -ex * Math.sin(v.yaw) - ez * Math.cos(v.yaw) > -14) sig |= 1 << i; }
    if (sig === shown) return; shown = sig; for (let i = 0; i < L.length; i++) if (sig >> i & 1) { m4.position.set(L[i].x, 0, L[i].z); m4.rotation.set(0, 0, 0); m4.scale.setScalar(1); m4.updateMatrix(); poles.setMatrixAt(n++, m4.matrix); }
    poles.count = n; poles.instanceMatrix.needsUpdate = true;
  }
  const vis = v => { if (!poles) return; poles.visible = faces.visible = v; if (!v) stars.visible = false; };

  C.den = {
    list: L,
    near: (x, z) => { for (const l of L) if (Math.abs(l.x - x) < 11 && Math.abs(l.z - z) < 11) return l; return null; },
    canCross: (x, z) => { const l = C.den.near(x, z); return !l || l.ph === 6; },
  };
  C.sys({
    id: 'denduong',
    init() {
      m4 = new window.THREE.Object3D(); build();
      AT.forEach(([i, j], n) => { const l = { x: C.road(i), z: C.road(j), ph: [0, 3, 6, 3, 3, 0, 3, 0][n], t: (n * 1.7) % 5, fr: 0, next: n % 2 ? 0 : 3, q: n * QN, box: false, near: false }; L.push(l); show(l); for (const a of [-1, 1]) for (const b of [-1, 1]) C.addSolid({ x: l.x + a * POLE, z: l.z + b * POLE, r: .3, h: 6 }); });
    },
    open() { forget(); said[0] = said[1] = 0; bell.i = 99; shown = -1; vis(true); }, close() { forget(); bell.i = 99; for (const s of S) s.t = 9; vis(false); },
    tick(now, dt) {
      if (!poles) return; const inn = !!C.in; if (poles.visible === inn) { vis(!inn); if (inn) { forget(); bell.i = 99; for (const s of S) s.t = 9; } }
      cars(dt); if (!inn) child(dt, now); for (const l of L) phase(l, dt, kid.l === l); if (inn) return; near(); fx(now, dt);
    },
    lines(h, s, k) { return k === 'bean' ? E : VI; },
  });
})();


// ===== Hệ thống: cảm giác đi lại. Nhún, nghiêng, bụi chân, dấu chân trên cát; xe nghiêng, chúi khi phanh, đèn phanh, khói mây, vệt bánh =====
// Chỉ chỉnh hình SAU khung trong tick (root.rotation x/z, scale, độ cao), không đụng P.x, P.z, P.v, vật cản. Cả hệ thống 3 lượt vẽ.
// Dùng chung: C.puff(x, y, z, cỡ, màu, số cụm) thả mây bụi; C.sand(x, z) nền cát (0 không, 1 cát, 2 cát mặt trăng, 3 tuyết); C.squash(lực) cho bé nhún một cái.
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), wrap = d => { d %= 2 * PI; return d > PI ? d - 2 * PI : d < -PI ? d + 2 * PI : d; };
  const NP = 44, NF = 44, NK = 84, NQ = NF + NK, NL = 16, LIFE_F = 11, LIFE_K = 8;
  let T, on = false, puffs, marks, lights, col, mtx, loc, vec, now = 0;

  // ---------- nền đất dưới chân
  const local = (x, z, id) => { const b = C.blocks[id]; if (!b) return null; vec.set(x - b.x, 0, z - b.z); return Math.abs(vec.x) < 16 && Math.abs(vec.z) < 16 ? vec : null; };
  const VUNGCAT = { vinh: 1, dao: 1, tuyet: 3 };
  C.sand = (x, z) => {
    if (C.in || !vec) return 0; const w = C.vungAt(x, z); if (w) return C.onRoad(x, z) ? 0 : VUNGCAT[w.id] || 0; let q = local(x, z, 'beach'); if (q) return q.z > -11 && q.z < 14.4 ? 1 : 0;
    if (local(x, z, 'space')) return 2; q = local(x, z, 'zoo'); if (q) return Math.abs(q.x) < 2.6 ? 1 : 0;
    q = local(x, z, 'park'); return q && Math.hypot((q.x + 11) / 2.4, (q.z + 3) / 1.8) < 1 ? 1 : 0;
  };
  const dustOf = (x, z) => { if (C.weather && C.weather.rain > .3) return '#d3efff'; const s = C.sand(x, z); return s === 1 ? '#fff1cc' : s === 2 ? '#ddd3f2' : s === 3 ? '#ffffff' : C.onRoad(x, z) ? '#e9e6e4' : '#f6f0dc'; };

  // ---------- mây bụi, khói: số cố định, cụm nào hết đời thì thu nhỏ về 0
  const F = n => new Float32Array(n), px = F(NP), py = F(NP), pz = F(NP), vx = F(NP), vy = F(NP), vz = F(NP), born = F(NP), life = F(NP), size = F(NP), turn = F(NP); let pi = 0, top = 0;
  function puff(x, y, z, s, c, ux, uy, uz, l) { const i = pi; pi = (pi + 1) % NP; px[i] = x; py[i] = y; pz[i] = z; vx[i] = ux; vy[i] = uy; vz[i] = uz; born[i] = now; life[i] = l; size[i] = s; turn[i] = (i * 2.4) % 6.28; puffs.setColorAt(i, col.set(c)); puffs.instanceColor.needsUpdate = true; if (i >= top) top = i + 1; }
  function ring(x, z, n, s, c, out) { for (let i = 0; i < n; i++) { const a = i / n * 2 * PI + turn[pi]; puff(x + Math.sin(a) * .45, .26, z + Math.cos(a) * .45, s * (.8 + (i % 3) * .15), c, Math.sin(a) * out, .5, Math.cos(a) * out, .5 + (i % 2) * .1); } }
  C.puff = (x, y, z, s = .3, c = '#ffffff', n = 1) => { if (!puffs || !on) return; if (n > 1) ring(x, z, Math.min(n, 10), s, c, 1.8); else puff(x, y, z, s, c, 0, .7, 0, .8); };
  function drawPuffs(dt) {
    let live = 0; const k = Math.exp(-dt * 2.6);
    for (let i = 0; i < top; i++) {
      const u = life[i] ? (now - born[i]) / life[i] : 1; let s = 0;
      if (u < 1) { live = i + 1; px[i] += vx[i] * dt; py[i] += vy[i] * dt; pz[i] += vz[i] * dt; vx[i] *= k; vz[i] *= k; s = size[i] * (u < .22 ? .45 + u * 2.5 : Math.sqrt(1 - (u - .22) / .78)); }
      mtx.makeRotationY(turn[i]); mtx.elements[0] *= s; mtx.elements[2] *= s; mtx.elements[5] = s; mtx.elements[8] *= s; mtx.elements[10] *= s; mtx.setPosition(px[i], py[i], pz[i]); puffs.setMatrixAt(i, mtx);
    }
    top = live; puffs.count = live; puffs.visible = live > 0; if (live) puffs.instanceMatrix.needsUpdate = true;
  }

  // ---------- dấu dưới đất: dấu chân (ô 0..NF) và vệt bánh (dải nối nhau), chung một lưới, mờ dần bằng alpha ở đỉnh
  const mBorn = F(NQ).fill(-99), mA = F(NQ); let MP, MC, fi = 0, ki = 0, tFade = 0;
  // cao hơn mọi tấm lát nền trong khu; công viên lát dày hơn (hố cát, lối đi, vạt cỏ)
  // vùng ngoài: đất .1, đường .14 (vạch sơn .155), sân đón .13, còn cát, tuyết, cầu của từng mảnh thì dò xuống đúng mặt trên
  let tia = null; const cham = [];
  function vungY(v, x, z) {
    let y = C.onRoad(x, z) ? .155 : hyp(x - v.x - v.hub[0] - v.sx * 2, z - v.z - v.hub[1] - v.sz * 2) < 15 ? .13 : .1; tia = tia || new T.Raycaster(); tia.far = 1.2;
    for (const t of v.tiles) if (t.g && t.g.visible && Math.abs(x - t.x) < v.tw / 2 + 8 && Math.abs(z - t.z) < v.td / 2 + 8) { cham.length = 0; tia.ray.origin.set(x, .75, z); tia.ray.direction.set(0, -1, 0); tia.intersectObject(t.g.children[0] || t.g, false, cham); for (const h of cham) if (h.point.y > y) y = h.point.y; }
    return y + .012;
  }
  const hyp = Math.hypot, groundY = (x, z) => { const v = C.vungAt(x, z); if (v) return vungY(v, x, z); if (C.onRoad(x, z)) return .165; return local(x, z, 'park') ? .345 : .24; };
  function tint(q, c, a) { col.set(c); for (let v = q * 4; v < q * 4 + 4; v++) MC.setXYZW(v, col.r, col.g, col.b, a); mA[q] = a; mBorn[q] = now; MC.needsUpdate = MP.needsUpdate = marks.visible = true; }
  function foot(x, z, yaw, side, k, s) {
    const q = fi, sn = Math.sin(yaw), cs = Math.cos(yaw), y = groundY(x, z), w = .2 * k, h = .34 * k, cx = x + cs * side * .22, cz = z - sn * side * .22; fi = (fi + 1) % NF;
    for (let i = 0; i < 4; i++) { const a = (i === 1 || i === 2 ? w : -w) * side, b = i > 1 ? h : -h; MP.setXYZ(q * 4 + i, cx + cs * a + sn * b, y, cz - sn * a + cs * b); } tint(q, s === 2 ? '#75659f' : s === 3 ? '#8fa9d0' : '#a86f33', .72);
  }
  const tk = { has: false, x: 0, z: 0, lx: 0, lz: 0, rx: 0, rz: 0 };
  function track(x, z, yaw, w, hard) {
    const d = Math.hypot(x - tk.x, z - tk.z); if (tk.has && d < 1.1) return; const cs = Math.cos(yaw) * w, sn = Math.sin(yaw) * w, lx = x - cs, lz = z + sn, rx = x + cs, rz = z - sn;
    if (tk.has && d < 4) { const q = NF + ki, v = q * 4, y0 = groundY(tk.x, tk.z), y1 = groundY(x, z), r = C.onRoad(x, z), s = C.sand(x, z); ki = (ki + 1) % NK; MP.setXYZ(v, tk.lx, y0, tk.lz); MP.setXYZ(v + 1, tk.rx, y0, tk.rz); MP.setXYZ(v + 2, rx, y1, rz); MP.setXYZ(v + 3, lx, y1, lz); tint(q, s === 2 ? '#75659f' : s === 3 ? '#8fa9d0' : r ? '#2f3340' : '#8a6a45', (r ? .2 : s ? .36 : .24) * (hard ? 1.6 : 1)); }
    tk.has = true; tk.x = x; tk.z = z; tk.lx = lx; tk.lz = lz; tk.rx = rx; tk.rz = rz;
  }
  function fade() {
    if (!marks.visible || now < tFade) return; tFade = now + .1; let any = false; const n = C.night ? C.night() : 0; marks.material.color.setRGB(1 - .6 * n, 1 - .5 * n, 1 - .2 * n);   // ban đêm dấu cũng tối theo
    for (let q = 0; q < NQ; q++) { if (!mA[q]) continue; const u = (now - mBorn[q]) / (q < NF ? LIFE_F : LIFE_K), a = u >= 1 ? 0 : mA[q] * Math.min(1, (1 - u) * 1.8); if (!a) mA[q] = 0; else any = true; for (let v = q * 4; v < q * 4 + 4; v++) MC.setW(v, a); }
    MC.needsUpdate = true; if (!any) marks.visible = false;
  }

  // ---------- hai bé
  const kid = () => ({ a: null, yaw: 0, rx: 0, rz: 0, q: 0, qv: 0, sy: 1, step: 0, hop: 0, run: false, x: 0, z: 0, mine: false }), K1 = kid(), K2 = kid();
  C.squash = (v = 3) => { K1.qv -= v; K2.qv -= v * .7; };
  // trả hình về như khung để; trò trong phố đang tự xoay bé thì không đụng tới
  function free(s) { const r = s.a && s.a.root; if (!r || !s.mine) return; if (r.rotation.x === s.rx) r.rotation.x = 0; if (r.rotation.z === s.rz) r.rotation.z = 0; r.rotation.order = 'XYZ'; if (r.scale.y === s.sy) r.scale.set(1, 1, 1); s.rx = s.rz = s.q = s.qv = 0; s.sy = 1; s.mine = false; }
  function own(s, a, o) {                                              // khung vừa đặt bé đúng chỗ, và không ai khác xoay hay co giãn bé
    if (s.a !== a) { free(s); s.a = a; s.rx = s.rz = s.q = s.qv = 0; s.sy = 1; s.mine = false; s.yaw = o.yaw; s.x = o.x; s.z = o.z; }
    const r = a.root, e = r.rotation, zero = !e.x && !e.z; return r.visible && (zero || (e.x === s.rx && e.z === s.rz)) && (r.scale.y === 1 || r.scale.y === s.sy);
  }
  const put = (s, rx, rz) => { const r = s.a.root, k = 1 - s.q * .55; r.rotation.order = 'YXZ'; r.rotation.x = rx; r.rotation.z = rz; s.rx = r.rotation.x; s.rz = r.rotation.z; r.scale.set(k, 1 + s.q, k); s.sy = r.scale.y; s.mine = true; };
  function moveKid(s, o, a, t, dt, hero) {
    if (!a) return; const r = a.root, held = hero && C.player.held;
    if (!own(s, a, o) || Math.abs(r.position.x - o.x) > .001 || Math.abs(r.position.z - o.z) > .001) { free(s); s.yaw = o.yaw; s.x = o.x; s.z = o.z; s.hop = 0; return; }
    const jump = Math.hypot(o.x - s.x, o.z - s.z) > 2.5, rate = jump ? 0 : wrap(o.yaw - s.yaw) / dt, v = o.v, idle = hero ? C.player.anim === 'idle' : !C.pal.anim, go = v > (hero ? .6 : 1) && idle, run = go && !held && v > (hero ? 6.4 : 1), f = run ? 11 : 8, hop = hero ? C.player.hop || 0 : 0;
    s.yaw = o.yaw; s.x = o.x; s.z = o.z; const k = 1 - Math.exp(-dt * 9), rz = s.rz + ((go ? clamp(-rate * v * .0062, -.24, .24) * (held ? .4 : 1) : 0) - s.rz) * k, rx = s.rx + ((run ? .13 : go ? .04 : 0) - s.rx) * k;
    const st = Math.floor((t * f) / PI + .5), side = st % 2 ? -1 : 1, out = !C.in;
    if (go && st !== s.step && !hop && !jump) {
      const sd = out ? C.sand(o.x, o.z) : 0; if (sd) foot(o.x, o.z, o.yaw, side, hero === (G.KID === 'bum') ? 1.12 : .92, sd);
      if (run && out) puff(o.x - Math.sin(o.yaw) * .35 + Math.cos(o.yaw) * side * .22, .26, o.z - Math.cos(o.yaw) * .35 - Math.sin(o.yaw) * side * .22, hero ? .3 : .25, dustOf(o.x, o.z), -Math.sin(o.yaw) * 1.1, .75, -Math.cos(o.yaw) * 1.1, .5);
    }
    s.step = st; if (s.hop && !hop) { s.qv -= 4.6; if (out) ring(o.x, o.z, 7, .3, dustOf(o.x, o.z), 2.2); } else if (!s.hop && hop) s.qv += 2.6; s.hop = hop;
    if (s.run && !go && idle) { s.qv -= 1.7; if (out && hero && !jump) puff(o.x + Math.sin(o.yaw) * .4, .26, o.z + Math.cos(o.yaw) * .4, .26, dustOf(o.x, o.z), Math.sin(o.yaw) * 1.4, .6, Math.cos(o.yaw) * 1.4, .5); } s.run = run;
    s.qv += (-260 * s.q - 15 * s.qv) * dt; s.q = clamp(s.q + s.qv * dt, -.24, .16);
    const up = run ? Math.abs(Math.cos(t * f)) : 0; if (run) r.position.y += up * .13; const q0 = s.q; if (run) s.q += up * .07 - .035; put(s, rx, rz); s.q = q0;
    if (held) { r.updateMatrix(); held.position.set(0, 2.5, 0).applyMatrix4(r.matrix); }
  }

  // ---------- xe
  // đèn sau của từng kiểu xe: tìm khối đỏ sát đuôi; không có thì dò mặt đuôi xe
  const LAMP = { moto: [.17, 1.24, -1.76], xemay: [.1, .86, -1.48], cuuhoa: [.8, 1.11, -2.37], tenlua: [.36, .78, -2.38] }, seen = {};
  function lamp(c) {
    const id = c.def.id; if (seen[id]) return seen[id]; if (LAMP[id]) return (seen[id] = LAMP[id]); const m = c.g.children[0], g = m && m.geometry; if (!g || !g.attributes.color) return (seen[id] = [.75, .85, -2.3]);
    const p = g.attributes.position, k = g.attributes.color; g.boundingBox || g.computeBoundingBox(); const z0 = g.boundingBox.min.z; let x0 = 9, x1 = -9, y0 = 9, y1 = -9, zz = 9;
    for (let i = 0; i < p.count; i++) { const r = k.getX(i); if (r > .5 && k.getY(i) < r * .13 && k.getZ(i) < r * .16 && p.getX(i) > .3 && p.getY(i) < 1.5 && p.getZ(i) < z0 + .4) { x0 = Math.min(x0, p.getX(i)); x1 = Math.max(x1, p.getX(i)); y0 = Math.min(y0, p.getY(i)); y1 = Math.max(y1, p.getY(i)); zz = Math.min(zz, p.getZ(i)); } }
    if (x1 > x0 && x1 - x0 < .8) return (seen[id] = [(x0 + x1) / 2, (y0 + y1) / 2, zz]);
    const ray = new T.Raycaster(), o = new T.Vector3(), d = new T.Vector3(0, 0, 1), body = new T.Mesh(g, C.mat());                  // không có đèn đỏ: dò từ phía sau, gắn đèn sát mặt đuôi xe (mỗi kiểu xe dò một lần)
    for (const x of [.75, .6, .45]) for (const y of [.85, 1, .7, 1.2, .55]) { ray.set(o.set(x, y, z0 - 2), d); const h = ray.intersectObject(body)[0]; if (h && h.point.z < z0 + .8) return (seen[id] = [x, y, h.point.z]); }
    return (seen[id] = [.75, .85, z0]);
  }
  let nl = 0;
  function glow(c) { const l = lamp(c); for (let s = -1; s < 2; s += 2) { if (nl >= NL) return; loc.makeTranslation(l[0] * s, l[1], l[2] - .06); mtx.multiplyMatrices(c.g.matrix, loc); lights.setMatrixAt(nl++, mtx); } }
  const feel = c => c.feel || (c.feel = { rx: 0, rv: 0, rz: 0, h: 0, hv: 0, v: 0, a: 0, yaw: c.yaw, x: c.x, z: c.z, stop: 0, smoke: 0, dust: 0 });
  function pose(c, rx, rz, h) {                                        // thân xe nghiêng, bánh vẫn bám đường
    const g = c.g; g.rotation.order = 'YXZ'; g.rotation.x = rx; g.rotation.z = rz; g.position.y = .14 + h;
    for (const w of c.wheels) { w.rotation.order = 'ZXY'; w.rotation.z = c.def.bike ? 0 : -rz; w.position.y = w._r + w.position.z * Math.sin(rx) - h; } g.updateMatrix();
  }
  function rest(c) { if (!c || !c.feel) return; pose(c, 0, 0, 0); c.g.rotation.order = 'XYZ'; c.feel = null; }
  function moveCar(c, v, wait, dt, mine) {
    const s = feel(c), jump = Math.hypot(c.x - s.x, c.z - s.z) > 4, raw = jump ? 0 : (v - s.v) / dt, rate = jump ? 0 : wrap(c.yaw - s.yaw) / dt; s.a += (raw - s.a) * (1 - Math.exp(-dt * 14)); s.v = v; s.yaw = c.yaw; s.x = c.x; s.z = c.z;
    s.rz += ((c.def.bike ? clamp(rate * v * -.0095, -.4, .4) : clamp(rate * v * .0036, -.11, .11)) - s.rz) * (1 - Math.exp(-dt * 7));
    s.rv += (150 * (clamp(s.a * -.0022, -.05, .085) - s.rx) - 9 * s.rv) * dt; s.rx = clamp(s.rx + s.rv * dt, -.09, .12);
    s.hv += (-190 * s.h - 9 * s.hv) * dt; s.h = clamp(s.h + s.hv * dt, -.12, .12);
    pose(c, s.rx, s.rz, s.h + (v > 2 ? Math.sin(now * 23) * .008 : Math.sin(now * 30) * .004));
    if (s.a < -5 && (v > .4 || mine)) s.stop = now + (v < 3 ? .9 : .3); if (wait || now < s.stop) glow(c);
    const l = lamp(c), sn = Math.sin(c.yaw), cs = Math.cos(c.yaw);
    if (now > s.smoke) {                                               // ống xả bên trái đuôi xe: tăng tốc thì khói dày, đứng yên thì thỉnh thoảng phụt
      s.smoke = now + (mine ? (s.a > 5 ? .13 : v > 2 ? .42 : .75) : v > 1 ? .7 : 1.3); const x = c.def.bike ? -.42 : -.45, z = l[2] - .15, e = mine ? .3 : .24;
      puff(c.x + cs * x + sn * z, .5, c.z - sn * x + cs * z, e * (s.a > 5 ? 1.2 : 1), '#fbfaff', sn * v * .25 - sn * .8, .85, cs * v * .25 - cs * .8, 1.05);
    }
    if (!mine) return; const w = c.wheels[0] ? c.wheels.reduce((m, q) => (q.position.z < m.position.z ? q : m)) : null, bz = w ? w.position.z : -1.35, bx = c.x + sn * bz, b = c.z + cs * bz;
    if (v > 1.5) track(bx, b, c.yaw, c.def.bike ? .3 : 1.32, s.a < -12); else if (v < .1) tk.has = false;
    if (v > 6 && now > s.dust && !C.onRoad(bx, b)) { s.dust = now + .1; const e = (pi % 2 ? 1 : -1) * (c.def.bike ? .2 : 1.05); puff(bx + cs * e, .3, b - sn * e, .34, dustOf(bx, b), -sn, .9, -cs, .55); }
  }
  let car = null;
  const seat = (s, a, at) => { if (!a) return; if (!own(s, a, C.player)) return free(s); s.q = s.qv = 0; put(s, car.g.rotation.x, car.g.rotation.z); a.root.position.set(at[0], at[1], at[2]).applyMatrix4(car.g.matrix); s.yaw = car.yaw; s.x = C.player.x; s.z = C.player.z; s.hop = 0; s.run = false; }, S1 = [0, .75, 0], S2 = [0, .75, -1.35];

  function wipe() { life.fill(0); top = 0; mA.fill(0); mBorn.fill(-99); tk.has = false; nl = 0; tFade = 0; if (!puffs) return; for (let v = 0; v < NQ * 4; v++) MC.setW(v, 0); MC.needsUpdate = true; puffs.count = lights.count = 0; hide(); }
  const hide = () => { puffs.visible = marks.visible = lights.visible = false; };
  function calm() { free(K1); free(K2); rest(car); car = null; for (const c of C.W.traffic) rest(c); }

  C.sys({
    id: 'dichuyen', lines: () => [],
    init() {
      T = window.THREE; col = new T.Color(); mtx = new T.Matrix4(); loc = new T.Matrix4(); vec = new T.Vector3();
      const p = new C.Paint(), b = new T.OctahedronGeometry(1, 1), b2 = new T.OctahedronGeometry(1, 2); for (const g of [b, b2]) g.setAttribute('normal', g.attributes.position.clone());   // cụm mây: quả giữa 72 mặt, hai quả bên 32 mặt
      p.raw(b2, 0, .1, 0, .78, .7, .72, '#ffffff', { flat: 1 }); p.raw(b, .72, -.08, .1, .52, .46, .52, '#ffffff', { flat: 1 }); p.raw(b, -.7, -.1, -.08, .56, .48, .54, '#ffffff', { flat: 1 });
      puffs = new T.InstancedMesh(p.mesh().children[0].geometry, new T.MeshLambertMaterial({ emissive: '#ffffff', emissiveIntensity: .12 }), NP); for (let i = 0; i < NP; i++) puffs.setColorAt(i, col.set('#ffffff'));

      const cv = document.createElement('canvas'); cv.width = 128; cv.height = 64; const x = cv.getContext('2d'); x.fillStyle = '#fff';
      x.beginPath(); x.ellipse(32, 21, 14, 16, 0, 0, 7); x.fill(); x.beginPath(); x.ellipse(33, 50, 10.5, 9, 0, 0, 7); x.fill();                      // đế giày: mũi và gót
      for (const s of [70, 111]) for (let i = 0; i < 4; i++) { x.fillRect(s, i * 16 + 2, 11, 9); }                                                          // hai lốp, gai lốp
      const tex = new T.CanvasTexture(cv), g = new T.BufferGeometry(), uv = F(NQ * 8), ix = []; for (let q = 0; q < NQ; q++) { const a = q < NF ? .02 : .52, e = q < NF ? .48 : .98; uv.set([a, .02, e, .02, e, .98, a, .98], q * 8); ix.push(q * 4, q * 4 + 1, q * 4 + 2, q * 4, q * 4 + 2, q * 4 + 3); }
      g.setAttribute('position', (MP = new T.BufferAttribute(F(NQ * 12), 3))); g.setAttribute('color', (MC = new T.BufferAttribute(F(NQ * 16), 4))); g.setAttribute('uv', new T.BufferAttribute(uv, 2)); g.setIndex(ix); MP.usage = MC.usage = T.DynamicDrawUsage;
      marks = new T.Mesh(g, new T.MeshBasicMaterial({ map: tex, vertexColors: true, transparent: true, depthWrite: false, side: T.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })); marks.renderOrder = -1;

      const cl = document.createElement('canvas'); cl.width = cl.height = 64; const y = cl.getContext('2d'), gr = y.createRadialGradient(32, 32, 3, 32, 32, 31); gr.addColorStop(0, '#fff3ee'); gr.addColorStop(.26, '#ff6a6a'); gr.addColorStop(.42, 'rgba(255,40,60,.75)'); gr.addColorStop(1, 'rgba(255,30,60,0)'); y.fillStyle = gr; y.fillRect(0, 0, 64, 64);
      const lt = new T.CanvasTexture(cl); lt.colorSpace = T.SRGBColorSpace; lights = new T.InstancedMesh(new T.PlaneGeometry(1.1, .95).rotateY(PI), new T.MeshBasicMaterial({ map: lt, transparent: true, depthWrite: false }), NL);
      for (const m of [puffs, marks, lights]) { m.frustumCulled = false; m.matrixAutoUpdate = false; C.scene.add(m); } wipe();
    },
    open() { on = true; wipe(); }, close() { on = false; if (!puffs) return; calm(); wipe(); },
    tick(t, dt) {
      if (!puffs || dt <= 0) return; now = t; nl = 0; const P = C.player, cam = C.view;
      if (P.car !== car) { rest(car); car = P.car; tk.has = false; if (car) { feel(car).hv = -1.1; } else { K1.qv = -2.4; K2.qv = -2; } }
      if (car) { moveCar(car, P.v, false, dt, true); seat(K1, C.hero.a, car.def.seat || S1); seat(K2, C.pal.a, car.def.seat2 || S2); }
      else { moveKid(K1, P, C.hero.a, t, dt, true); moveKid(K2, C.pal, C.pal.a, t + .4, dt, false); }
      if (C.in) { hide(); if (top) { life.fill(0); top = 0; } return; }
      for (const c of C.W.traffic) { if (c.g.visible && Math.abs(c.x - cam.x) < 42 && Math.abs(c.z - cam.z) < 42) moveCar(c, c.v, !!c.st, dt, false); else if (c.feel) rest(c); }
      drawPuffs(dt); fade(); lights.count = nl; lights.visible = nl > 0; if (nl) lights.instanceMatrix.needsUpdate = true;
    },
  });
})();


// ===== Hệ thống: chi tiết đường phố trên vỉa hè. Thùng thư, trụ nước, thùng rác hình thú, trạm xe buýt, quầy báo, xe đạp dựng, bồn hoa, nắp cống, dây cờ, biển chỉ đường =====
// Mỗi khu gộp thành MỘT lưới (cả chữ và hình, chung một tấm ảnh nhỏ), khu ở xa thì không vẽ, nên quanh bé chỉ có vài lượt vẽ. Đồ ở mép xa tự lớn dần trong shader.
// Khi đi dạo mà bé chạm vào món nào thì món đó lắc lư và kêu một tiếng nhỏ. Không lời nào, không lưu gì.
// Phần khác dùng: C.duongpho = { items, near(r), wiggle(món) }; sự kiện 'city:duongpho' trên document, detail { kind, block, x, z }.
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, INK = '#2b2140', FAR = 52, FADE = 8, Y0 = .1, OUT = 17.3;
  // ---------- tấm ảnh chung 1024: 25 ô tên khu (3 cột), dưới cùng là tranh trạm xe, bìa báo, nắp cống, biển xe buýt, phong bì, và một mảng trắng cho mọi hình không có tranh
  const S = 1024, TW = 340, TH = 84, ROW = 9 * TH + 6, PIC = { tram: [2, ROW, 256, 192], bao: [262, ROW, 256, 128], ten: [262, ROW + 132, 256, 60], cong0: [522, ROW, 124, 124], cong1: [650, ROW, 124, 124], xe: [778, ROW, 124, 124], thu: [906, ROW, 96, 64] }, WHITE = [960 / S, 1 - 1000 / S];
  const NEN = ['#ffd84d', '#8fe08a', '#8fd3ff', '#ffb3cf', '#ffb98a', '#d5c2ff'];
  let tex = null, mat = null, U = null, ok = false; const items = [], groups = [], solids = [];

  function picture(names) {
    const cv = document.createElement('canvas'); cv.width = cv.height = S; const c = cv.getContext('2d'); c.fillStyle = '#ffffff'; c.fillRect(0, 0, S, S); c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = c.lineCap = 'round';
    const F = '"Baloo 2","Nunito",Arial,sans-serif', emo = (e, x, y, s) => { c.fillStyle = INK; c.font = `${s}px ${F}`; c.fillText(e, x, y); }, dot = (x, y, r, f) => { c.fillStyle = f; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }, box = (x, y, w, h, f, r = 0) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
    const fit = (t, x, y, w, s) => { c.font = `800 ${s}px ${F}`; while (c.measureText(t).width > w && s > 14) c.font = `800 ${--s}px ${F}`; c.fillStyle = INK; c.fillText(t, x, y); };
    names.forEach((b, i) => {                                            // tên khu: hình bên trái, chữ bên phải, tên dài thì hai dòng
      const x = (i % 3) * (TW + 1), y = Math.floor(i / 3) * TH; b.uv = [x + 2, y + 2, TW - 4, TH - 4]; c.fillStyle = NEN[(b.at[0] + b.at[1] * 2) % 6]; c.fillRect(x, y, TW, TH); dot(x + 72, y + TH / 2, 35, '#fffaf0'); emo(b.icon, x + 72, y + TH / 2 + 4, 50);
      const w = b.name.split(' '); if (b.name.length < 11) fit(b.name, x + 206, y + TH / 2 + 4, 184, 46); else { let k = 1; const n = j => Math.abs(w.slice(0, j).join(' ').length - w.slice(j).join(' ').length); for (let j = 1; j < w.length; j++) if (n(j) < n(k)) k = j; fit(w.slice(0, k).join(' '), x + 206, y + 24, 184, 36); fit(w.slice(k).join(' '), x + 206, y + 61, 184, 36); }
    });
    { const [x, y, w, h] = PIC.tram; box(x, y, w, h, '#bfe8ff'); dot(x + 206, y + 40, 22, '#ffd84d'); c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); dot(x + 50, y + 170, 70, '#8fe08a'); dot(x + 190, y + 190, 80, '#7fd07a'); box(x, y + 152, w, 40, '#70798c'); box(x + 34, y + 62, 180, 92, '#ff8a5c', 18); box(x + 34, y + 122, 180, 14, '#fffaf0'); for (let i = 0; i < 4; i++) box(x + 46 + i * 41, y + 76, 34, 34, '#e2f7ff', 6); for (const a of [78, 172]) { dot(x + a, y + 156, 18, INK); dot(x + a, y + 156, 8, '#e8edf5'); } for (const [a, f] of [[63, '#ffdcb8'], [104, '#ffb566'], [145, '#f2c8a0']]) { dot(x + a, y + 98, 11, f); dot(x + a - 4, y + 96, 2, INK); dot(x + a + 4, y + 96, 2, INK); } c.restore(); }
    { const [x, y] = PIC.bao, P = ['🦕', '🐠', '🚀', '🌻', '🐱', '🍓', '⚽', '🎈']; box(x, y, 256, 128, '#c98a4b'); P.forEach((e, i) => { const a = x + 5 + (i % 4) * 63, b = y + 4 + (i > 3 ? 63 : 0); box(a, b, 57, 57, ['#ffd84d', '#8fd3ff', '#d5c2ff', '#8fe08a', '#ffb3cf', '#fffaf0', '#b7ec9c', '#ffb98a'][i], 5); box(a + 5, b + 4, 47, 8, '#ff6b5e', 3); emo(e, a + 28.5, b + 36, 32); }); }
    { const [x, y, w, h] = PIC.ten; box(x, y, w, h, '#fffaf0'); emo('📰', x + 60, y + 33, 40); fit('Báo', x + 150, y + 34, 150, 48); }
    [PIC.cong0, PIC.cong1].forEach(([x, y, w], k) => {                   // nắp cống: hoa hoặc cá
      const m = w / 2; box(x, y, w, w, '#5f6880'); c.strokeStyle = '#8d97ad'; c.lineWidth = 6; c.beginPath(); c.arc(x + m, y + m, 53, 0, 7); c.stroke(); c.fillStyle = c.strokeStyle = '#a9b3c8';
      for (let i = 0; i < 12; i++) dot(x + m + Math.cos(i * PI / 6) * 42, y + m + Math.sin(i * PI / 6) * 42, 4, '#a9b3c8');
      if (k) { c.beginPath(); c.ellipse(x + m - 5, y + m, 22, 14, 0, 0, 7); c.fill(); c.beginPath(); c.moveTo(x + m + 12, y + m); c.lineTo(x + m + 30, y + m - 13); c.lineTo(x + m + 30, y + m + 13); c.fill(); dot(x + m - 15, y + m - 3, 3, INK); } else { for (let i = 0; i < 6; i++) dot(x + m + Math.cos(i * PI / 3) * 17, y + m + Math.sin(i * PI / 3) * 17, 10, '#a9b3c8'); dot(x + m, y + m, 9, '#ffd84d'); }
    });
    { const [x, y, w] = PIC.xe; box(x, y, w, w, '#3f8fe0'); emo('🚌', x + w / 2, y + w / 2 + 5, 80); }
    { const [x, y, w, h] = PIC.thu; box(x, y, w, h, '#fffaf0'); c.strokeStyle = INK; c.lineWidth = 5; c.strokeRect(x + 3, y + 3, w - 6, h - 6); c.beginPath(); c.moveTo(x + 5, y + 6); c.lineTo(x + w / 2, y + 38); c.lineTo(x + w - 5, y + 6); c.stroke(); dot(x + w / 2, y + 40, 9, '#ff5d7a'); }
    const T = window.THREE; tex = new T.CanvasTexture(cv); tex.colorSpace = T.SRGBColorSpace; tex.anisotropy = 4;
  }

  // ---------- cọ phụ: hình ít tam giác, và tấm có tranh (ghi uv vào p.uv, đỉnh nào không có thì là mảng trắng)
  const kho = {}, geo = (k, f) => kho[k] || (kho[k] = f(window.THREE));
  const kim = (p, x, y, z, r, c, o = {}) => p.raw(geo('kim' + (o.d || 0), T => new T.OctahedronGeometry(1, o.d || 0)), x, y, z, r * (o.sx || 1), r * (o.sy || 1), r * (o.sz || 1), c, { flat: 1, ...o });
  const qua = (p, x, y, z, r, c, o = {}) => p.raw(geo(`q${o.seg || 7}_${o.h || 5}`, T => new T.SphereGeometry(1, o.seg || 7, o.h || 5)), x, y, z, r * (o.sx || 1), r * (o.sy || 1), r * (o.sz || 1), c, o);
  const vom = (p, x, y, z, r, c, o = {}) => p.raw(geo('v' + (o.seg || 8), T => new T.SphereGeometry(1, o.seg || 8, 3, 0, 2 * PI, 0, PI / 2)), x, y, z, r, r * (o.sy || 1), r, c, o);
  const ong = (p, x, y, z, r, h, c, o = {}) => p.cyl(x, y, z, r, h, c, { seg: 7, open: 1, ...o });
  // đa giác phẳng pts [[x,y,z]…] (ngược chiều kim đồng hồ khi nhìn từ mặt có tranh), uvs [[u,v]…] theo ô tranh, 0..1
  function face(p, pts, uvs, tile, color = '#ffffff', sway) {
    const T = p.T, b = p.P.length / 3, a = pts.map(q => new T.Vector3(...q).applyMatrix4(p.M)), n = a[1].clone().sub(a[0]).cross(a[2].clone().sub(a[0])).normalize(), c = new T.Color(color); p.uv = p.uv || {}; p.sw = p.sw || {};
    a.forEach((v, i) => { p.P.push(v.x, v.y, v.z); p.N.push(n.x, n.y, n.z); p.K.push(c.r, c.g, c.b); if (tile) p.uv[b + i] = [(tile[0] + tile[2] * uvs[i][0]) / S, 1 - (tile[1] + tile[3] * (1 - uvs[i][1])) / S]; if (sway) p.sw[b + i] = sway[i]; }); for (let i = 2; i < pts.length; i++) p.I.push(b, b + i - 1, b + i);
  }
  const Q4 = [[0, 0], [1, 0], [1, 1], [0, 1]], tranh = (p, x, y, z, w, h, tile, lean = 0) => face(p, [[x - w / 2, y, z], [x + w / 2, y, z], [x + w / 2, y + h, z - lean], [x - w / 2, y + h, z - lean]], Q4, tile);

  // ---------- từng món, vẽ quanh gốc, mặt trước quay về +z (sẽ xoay ra phía đường)
  // cham: chấm tròn phẳng ôm mặt; mieng: miệng cười mở to nằm sát mặt quả cầu bẹp (tâm cao y, bán kính r, bẹp sy)
  const cham = (p, x, y, z, r, c, ry = 0) => p.raw(geo('cham', T => new T.CircleGeometry(1, 9)), x, y, z, r, r, 1, c, { flat: 1, ry });
  const cung = (p, y, r, sy, w, up, dn, c, k) => { const n = 6, g = (a, h) => { const e = Math.sqrt(Math.max(.02, 1 - (h / sy) ** 2)); return [Math.sin(a) * e * r * k, y + h * r, Math.cos(a) * e * r * k]; }; for (let i = 0; i < n; i++) { const a = -w + 2 * w * i / n, b = a + 2 * w / n, d = u => up - (up - dn) * Math.sqrt(Math.max(0, 1 - (u / w) ** 2)); face(p, [g(a, d(a)), g(b, d(b)), g(b, up), g(a, up)], Q4, null, c); } };
  const mieng = (p, y, r, sy, w, up, dn) => { cung(p, y, r, sy, w, up, dn, INK, 1.07); cung(p, y, r, sy, w * .55, dn + (up - dn) * .5, dn + .03, '#ff7a8a', 1.1); };
  const thung = (p, c, c2) => { ong(p, 0, 0, 0, .4, .7, c, { r2: .5, seg: 9 }); ong(p, 0, .62, 0, .54, .12, c2, { seg: 9, r2: .54 }); for (const s of [-1, 1]) p.box(s * .2, 0, .32, .24, .1, .3, c2); };
  const VE = {
    thu: p => { ong(p, 0, 0, 0, .42, .14, INK, { seg: 9 }); ong(p, 0, .12, 0, .37, .92, '#ff5d5d', { seg: 10 }); vom(p, 0, 1.12, 0, .43, '#e8443f', { seg: 10, sy: .8 }); ong(p, 0, 1.02, 0, .43, .11, '#ffd84d', { seg: 10 }); p.box(0, .84, .33, .46, .09, .1, INK); tranh(p, 0, .34, .385, .5, .36, PIC.thu); p.box(.45, .72, 0, .07, .5, .07, '#ffd84d'); p.box(.45, 1.1, .1, .07, .2, .26, '#ffd84d'); },
    nuoc: p => { ong(p, 0, 0, 0, .34, .12, '#c93f3a', { r2: .3 }); ong(p, 0, .1, 0, .24, .6, '#ff6b4a', { seg: 8 }); ong(p, 0, .62, 0, .31, .1, '#ffd84d', { seg: 8 }); vom(p, 0, .7, 0, .26, '#ff6b4a', { seg: 8, sy: 1.1 }); p.box(0, .95, 0, .12, .12, .12, '#ffd84d'); for (const s of [-1, 1]) { ong(p, s * .2, .46, 0, .12, .2, '#ffd84d', { rz: -s * PI / 2, seg: 6, open: 0 }); } ong(p, 0, .4, .2, .15, .17, '#ffd84d', { rx: PI / 2, seg: 8, open: 0 }); for (const s of [-1, 1]) cham(p, s * .1, .79, .262, .045, INK, s * .35); },
    ech: p => { thung(p, '#63c74d', '#4aa84e'); qua(p, 0, .95, 0, .56, '#7ed957', { seg: 9, h: 6, sy: .7 }); mieng(p, .95, .56, .7, .85, .12, -.3); for (const s of [-1, 1]) { qua(p, s * .27, 1.31, .1, .19, '#7ed957', { seg: 6 }); cham(p, s * .27, 1.33, .295, .13, '#ffffff', s * .1); cham(p, s * .26, 1.33, .315, .075, INK, s * .1); } },
    heo: p => { thung(p, '#ff9fbd', '#ef7fa4'); qua(p, 0, .97, 0, .54, '#ffb3c9', { seg: 9, h: 6, sy: .82 }); mieng(p, .97, .54, .82, .7, -.1, -.42); ong(p, 0, 1.0, .44, .17, .14, '#ff7fa6', { rx: PI / 2, seg: 8, open: 0 }); for (const s of [-1, 1]) { cham(p, s * .065, 1.0, .585, .035, INK); cham(p, s * .25, 1.2, .455, .065, INK, s * .5); p.cone(s * .32, 1.28, .02, .17, .3, '#ff8fb0', { seg: 4, rz: -s * .3, open: 1 }); } },
    truc: p => { thung(p, '#5b6478', INK); qua(p, 0, .99, 0, .55, '#ffffff', { seg: 9, h: 6, sy: .82 }); mieng(p, .99, .55, .82, .6, -.16, -.42); kim(p, 0, 1.03, .53, .07, INK); for (const s of [-1, 1]) { qua(p, s * .4, 1.4, 0, .18, INK, { seg: 6, h: 4 }); cham(p, s * .23, 1.13, .5, .125, INK, s * .45); cham(p, s * .22, 1.14, .52, .045, '#ffffff', s * .45); } },
    hoa: p => {
      p.box(0, 0, 0, 1.6, .5, .72, '#c98a4b', { top: '#dda35f' }); p.box(0, .42, 0, 1.74, .12, .86, '#fffaf0'); for (const [x, z, r] of [[-.45, .02, .36], [.08, -.06, .4], [.52, .04, .34]]) kim(p, x, .6, z, r, '#57b84a', { d: 1, sy: .62, flat: 0 });
      p.sw = p.sw || {}; [[-.6, .12, .84, 0], [-.27, -.08, 1, 1], [.04, .2, .87, 4], [.28, -.1, 1.04, 3], [.6, .1, .88, 2]].forEach(([x, z, y, i]) => { const b = p.P.length / 3; qua(p, x, y, z, .2, ['#ff7aa2', '#ffd84d', '#ff8a3d', '#a98bff', '#ffffff'][i], { seg: 6, h: 3, sy: .55, rx: .4, flat: 1 }); kim(p, x, y + .08, z + .05, .1, i === 1 ? '#ff8a3d' : '#ffc400'); for (let k = b; k < p.P.length / 3; k++) p.sw[k] = .05; });
    },
    cong: (p, k) => { const n = 14, pts = [], uv = []; for (let i = 0; i < n; i++) { const a = i / n * 2 * PI; pts.push([Math.cos(a) * .72, .025, -Math.sin(a) * .72]); uv.push([.5 + Math.cos(a) * .48, .5 + Math.sin(a) * .48]); } face(p, pts, uv, k % 2 ? PIC.cong1 : PIC.cong0); },
    tram: p => {
      p.slab(0, -.05, 3.7, 1.5, '#cfd6e2', .04); for (const s of [-1, 1]) { p.box(s * 1.65, 0, -.55, .13, 2.5, .13, '#3f6fb5'); p.box(s * 1.65, 0, .3, .1, 2.45, .1, '#3f6fb5'); p.box(s * 1.65, .5, -.12, .05, 1.5, .74, '#bfeaff'); }
      p.box(0, 2.48, -.08, 3.8, .16, 1.55, '#ff8a5c', { rx: .07 }); p.box(0, 2.44, .68, 3.8, .28, .08, '#ffd84d'); p.box(0, .62, -.58, 3.2, 1.55, .07, '#fffaf0'); tranh(p, 0, .7, -.535, 1.86, 1.39, PIC.tram); p.at(0, 0, -.58, PI, q => { tranh(q, 0, .7, .045, 1.86, 1.39, PIC.tram); });
      p.box(0, .48, -.28, 2.7, .1, .46, '#c98a4b'); for (const s of [-1, 1]) p.box(s * 1.1, 0, -.28, .1, .5, .36, '#5b6478');
      ong(p, 2.15, 0, .4, .07, 2.5, '#5b6478', { seg: 6 }); p.box(2.15, 2.0, .4, .8, .8, .08, '#fffaf0'); tranh(p, 2.15, 2.05, .45, .7, .7, PIC.xe); p.at(2.15, 0, .4, PI, q => tranh(q, 0, 2.05, .05, .7, .7, PIC.xe));
    },
    bao: p => {
      p.box(0, 0, -.12, 2.5, .95, .95, '#2fa79b', { top: '#46c4b6' }); p.box(0, .92, -.05, 2.66, .1, 1.12, '#fffaf0'); for (const s of [-1, 1]) p.box(s * 1.18, 1, -.45, .12, 1.35, .3, '#2fa79b'); p.box(0, 1, -.55, 2.3, 1.4, .08, '#ffe2b0');
      tranh(p, 0, 1.06, .1, 2.1, .95, PIC.bao, .55); p.at(0, 0, -.6, PI, q => tranh(q, 0, 1.12, 0, 1.9, .95, PIC.bao)); tranh(p, 0, .2, .365, 1.9, .5, PIC.ten);
      for (let i = 0; i < 6; i++) p.box(-1.2 + i * .48, 2.3, .02, .48, .09, 1.35, i % 2 ? '#fffaf0' : '#ff6b5e', { rx: .2 }); p.box(.95, 1.02, .22, .34, .2, .3, '#fffaf0'); p.box(.95, 1.22, .22, .34, .05, .3, '#8fd3ff');
    },
    xe: p => {
      const lop = (x, z) => p.raw(geo('lop', T => new T.TorusGeometry(1, .13, 3, 10)), x, .42, z, .37, .37, .37, '#39324f'), ngang = (x1, y1, x2, y2, z, w, c) => { const L = Math.hypot(x2 - x1, y2 - y1); ong(p, x1, y1, z, w * .62, L, c, { seg: 4, rz: Math.atan2(y2 - y1, x2 - x1) - PI / 2, flat: 1 }); };
      [[-1.02, '#ff5d7a', '#ffffff'], [1.02, '#3fa9f5', '#ffd84d']].forEach(([x, c, g]) => {
        lop(x - .52, 0); lop(x + .52, 0); for (const s of [-1, 1]) kim(p, x + s * .52, .42, 0, .1, '#e8edf5'); ngang(x - .52, .42, x - .05, .42, 0, .07, c); ngang(x - .52, .42, x - .22, .86, 0, .07, c); ngang(x - .05, .42, x - .26, .96, 0, .08, c); ngang(x - .05, .42, x + .36, .88, 0, .08, c); ngang(x - .24, .86, x + .36, .9, 0, .08, c); ngang(x + .52, .42, x + .32, 1.12, 0, .07, c);
        p.box(x - .29, .97, 0, .34, .1, .2, INK); p.box(x + .3, 1.1, 0, .08, .07, .56, INK); p.box(x + .56, .84, 0, .3, .26, .36, g, { top: '#fffaf0' });
      });
      for (const x of [-1.02, 1.02]) for (const s of [-1, 1]) p.box(x + s * .52, 0, -.2, .08, .62, .08, '#7ed957'); p.box(0, .58, -.2, 3.3, .08, .08, '#7ed957');
    },
    co: p => {                                                          // hai cột và dây cờ dài 8,4
      const L = 8.4, y = u => 3.35 - 4 * u * (1 - u) * .5, N = 8, CO = ['#ff6b5e', '#ffd84d', '#5cc8ff', '#7ed957', '#ff8fc0', '#a98bff']; for (const s of [-1, 1]) { ong(p, s * L / 2, 0, 0, .1, 3.4, '#fffaf0', { seg: 6 }); ong(p, s * L / 2, .9, 0, .115, .3, '#ff6b5e', { seg: 6 }); ong(p, s * L / 2, 2.1, 0, .115, .3, '#ff6b5e', { seg: 6 }); kim(p, s * L / 2, 3.5, 0, .2, '#ffd84d'); }
      for (let i = 0; i < N; i++) { const a = i / N, b = (i + 1) / N, X = u => (u - .5) * L, m = [[X(a), y(a) - .03, 0], [X(b), y(b) - .03, 0], [X(b), y(b) + .03, 0], [X(a), y(a) + .03, 0]]; face(p, m, Q4, null, '#8a5a34'); face(p, [m[1], m[0], m[3], m[2]], Q4, null, '#8a5a34'); }
      for (let i = 0; i < 13; i++) { const u = (i + .75) / 13.5, x = (u - .5) * L, h = y(u) - .02, c = CO[i % 6], t = [[x - .24, h, 0], [x, h - .52, 0], [x + .24, h, 0]]; face(p, t, Q4, null, c, [0, .16, 0]); face(p, [t[2], t[1], t[0]], Q4, null, c, [0, .16, 0]); }
    },
  };
  // biển chỉ đường: mỗi tấm chỉ thật về phía khu bên cạnh (dx, dz), hai mặt đều đọc được
  function bien(p, b, list) {
    ong(p, 0, 0, 0, .3, .16, INK, { r2: .24, seg: 8 }); ong(p, 0, .1, 0, .1, 2.5 + list.length * .8, '#fffaf0', { seg: 7 }); kim(p, 0, 2.72 + list.length * .8, 0, .2, '#ff6b5e', { d: 1 });
    list.forEach(({ to, dx, dz }, i) => p.at(0, 2.46 + (list.length - 1 - i) * .8, 0, Math.atan2(-dz, dx), () => {
      const a = -.62, e = 2.05, t = 2.5, h = .74, d = .13, L = t - a, poly = [[a, 0], [e, 0], [t, h / 2], [e, h], [a, h]];
      face(p, poly.map(([x, y]) => [x, y, d]), poly.map(([x, y]) => [(x - a) / L, y / h]), to.uv); face(p, poly.slice().reverse().map(([x, y]) => [x, y, -d]), poly.slice().reverse().map(([x, y]) => [1 - (x - a) / L, y / h]), to.uv);
      poly.forEach(([x, y], k) => { const [x2, y2] = poly[(k + 1) % 5]; face(p, [[x, y, -d], [x2, y2, -d], [x2, y2, d], [x, y, d]], Q4, null, '#fffaf0'); });
    }));
  }

  // ---------- xếp chỗ. t: dọc theo vỉa hè; mỗi món có nửa chiều dài, nửa bề sâu, chiều cao
  const CO = { thu: [.45, .42, 1.5], nuoc: [.36, .34, 1], ech: [.5, .5, 1.5], heo: [.5, .5, 1.5], truc: [.5, .5, 1.6], hoa: [.85, .42, 1], cong: [.7, .66, 0], tram: [2.2, .72, 2.6], bao: [1.3, .62, 2.4], xe: [2, .4, 1.2], co: [4.35, .12, 3.5], bien: [.25, .25, 4.6] };
  const SIDE = { S: [0, 1, 0], E: [1, 0, PI / 2], N: [0, -1, PI], W: [-1, 0, -PI / 2] }, THU = ['ech', 'heo', 'truc'];
  // chỗ các nhiệm vụ đặt trạm trên vỉa hè: Quy luật (mọi khu) và Tàu màu của Bean (tiệm kem)
  const GIU = [[null, -9.5, 16.5, 3.4], ['icecream', -5.6, 15.2, 2.6], ['icecream', 5.6, 15.2, 2.6]];
  const seg = (px, pz, a, b) => { const vx = b.x - a.x, vz = b.z - a.z, u = Math.max(0, Math.min(1, ((px - a.x) * vx + (pz - a.z) * vz) / (vx * vx + vz * vz || 1))); return Math.hypot(px - a.x - vx * u, pz - a.z - vz * u); };
  function good(b, k, x, z, ew, mine, side, t) {
    const [hl, hd, high] = CO[k], n = Math.max(1, Math.ceil(hl / .6)); if (Math.abs(t) + hl > 14.3) return false;
    for (const o of mine) if (o.side === side && o.k !== 'cong' && !(o.k === 'xe' && k === 'co') && Math.abs(o.t - t) < CO[o.k][0] + hl + 1.75) return false;
    for (let i = -n; i <= n; i++) {
      const u = hl * i / n, px = x + (ew ? 0 : u), pz = z + (ew ? u : 0), far = (o, r) => o.x == null || Math.hypot(o.x - px, o.z - pz) > r;
      if ((k !== 'co' || Math.abs(i) === n) && !C.free(px, pz, hd + .08)) return false; if (k !== 'cong' && GIU.some(([id, a, c, r]) => (!id || id === b.id) && Math.hypot(b.x + a - px, b.z + c - pz) < r)) return false;
      for (const w of C.W.npcs) { if (!far(w, high > 2 ? 5.2 : 3)) return false; const r = w.walk; if (r) for (let q = 0; q < r.length; q++) if (seg(px, pz, r[q], r[(q + 1) % r.length]) < 1.8) return false; }
      for (const y of Object.values(C.toys)) if (!y.room && !far(y, 2.4)) return false; for (const r of Object.values(C.rooms)) if (!far({ x: r.dx, z: r.dz }, 3)) return false; for (const s of C.garageSpots || []) if (!far(s, 3.6)) return false;
    }
    return true;
  }
  const them = s => { solids.push(s); C.addSolid(s); };
  function plan(b) {
    const [i, j] = b.at, k = i + 2 * j, mine = [], TO = ['tram', 'bao', 'xe'];
    const put = (kind, side, t0, o = {}) => {
      const [sx, sz, ry] = SIDE[side], ew = sx !== 0;
      for (const d of [0, .7, -.7, 1.4, -1.4, 2.1, -2.1, 2.8, -2.8, 3.6, -3.6]) {
        const t = t0 + (o.stay ? 0 : d), x = b.x + (ew ? sx * OUT : t), z = b.z + (ew ? t : sz * OUT); if (!good(b, kind, x, z, ew, mine, side, t)) { if (o.stay) break; continue; }
        const it = { k: kind, side, t, x, z, ry, block: b.id, id: items.length + 1, at: -99, armed: true, n: k, ...o }; mine.push(it); items.push(it); return it;
      } return null;
    };
    const solid = it => {
      if (!it || it.k === 'cong') return; const [hl, hd, h] = CO[it.k], ew = SIDE[it.side][0] !== 0;
      if (it.k === 'co') for (const s of [-1, 1]) them({ x: it.x + (ew ? 0 : s * 4.2), z: it.z + (ew ? s * 4.2 : 0), r: .14, h, duongpho: true }); else if (hl <= .5) them({ x: it.x, z: it.z, r: Math.max(hd, .3), h, duongpho: true }); else them({ x0: it.x - (ew ? hd : hl), x1: it.x + (ew ? hd : hl), z0: it.z - (ew ? hl : hd), z1: it.z + (ew ? hl : hd), h, duongpho: true });
    };
    const to = [[1, 0], [-1, 0], ...(k % 2 ? [[0, 1], [0, -1]] : [[0, -1], [0, 1]])].map(([dx, dz]) => ({ dx, dz, to: Object.values(C.blocks).find(q => q.at[0] === i + dx && q.at[1] === j + dz) })).filter(q => q.to && q.to.uv).slice(0, 3);
    if (to.length) put('bien', 'E', 12.4, { ry: 0, to });
    const lon = (kind, side, t) => { const it = put(kind, side, t); if (kind === 'xe' && it) put('co', side, it.t, { stay: true }); };
    lon(TO[k % 3], 'E', -8); lon(TO[(k + 1) % 3], 'W', -8);
    put('hoa', 'S', -4.7); put('hoa', 'S', 5.7); put('nuoc', 'S', 8.9); put(THU[k % 3], 'S', 11.7); put('thu', 'W', 10.4); put(THU[(k + 1) % 3], 'E', 7.6); if (k % 2) put('hoa', 'W', -1.4);
    put('cong', 'S', -9.5); put('cong', 'N', 4 - (k % 3) * 4); mine.forEach(solid);
    return mine;
  }

  // ---------- gộp một khu: aO = gốc của món (x, z so với tâm khu), số thứ tự, độ đung đưa
  function weld(b, mine) {
    const T = window.THREE, P = [], N = [], K = [], V = [], O = [], I = [];
    for (const it of mine) {
      const p = new C.Paint(); p.at(it.x - b.x, Y0, it.z - b.z, it.ry, () => (it.k === 'bien' ? bien(p, b, it.to) : VE[it.k](p, it.id))); const s = P.length / 3, n = p.P.length / 3; it.tris = p.I.length / 3;
      for (const v of p.P) P.push(v); for (const v of p.N) N.push(v); for (const v of p.K) K.push(v); for (const v of p.I) I.push(s + v);
      for (let i = 0; i < n; i++) { const u = (p.uv && p.uv[i]) || WHITE; V.push(u[0], u[1]); O.push(it.x - b.x, it.z - b.z, it.id, (p.sw && p.sw[i]) || 0); }
    }
    const g = new T.BufferGeometry(), at = (k, a, n) => g.setAttribute(k, new T.Float32BufferAttribute(a, n)); at('position', P, 3); at('normal', N, 3); at('color', K, 3); at('uv', V, 2); at('aO', O, 4); g.setIndex(I); g.computeBoundingSphere();
    const m = new T.Mesh(g, mat); m.position.set(b.x, 0, b.z); m.updateMatrix(); m.matrixAutoUpdate = false; m.visible = false; C.scene.add(m); groups.push({ m, x: b.x, z: b.z, tris: I.length / 3, id: b.id });
  }
  function material() {
    const T = window.THREE; U = { uC: { value: new T.Vector2() }, uW: { value: new T.Vector3() }, uT: { value: 0 } }; mat = new T.MeshLambertMaterial({ vertexColors: true, map: tex });
    mat.onBeforeCompile = s => {
      Object.assign(s.uniforms, U); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aO; uniform vec2 uC; uniform vec3 uW; uniform float uT;')
        .replace('#include <begin_vertex>', `vec3 transformed=position; vec3 dO=vec3(aO.x,${Y0.toFixed(2)},aO.y); vec3 dP=transformed-dO; vec2 dC=(modelMatrix*vec4(dO,1.)).xz;
dP.xz+=vec2(sin(uT*2.6+dC.x*.9+dP.x*1.7+dP.z*1.3),cos(uT*2.1+dC.y*.7+dP.x))*aO.w;
if(abs(aO.z-uW.x)<.5){dP.x+=dP.y*uW.y; dP.z+=dP.y*uW.y*.5; dP.y*=1.+uW.z; dP.xz*=1.-uW.z*.6;}
transformed=dO+dP*(1.-smoothstep(${(FAR - FADE).toFixed(1)},${FAR.toFixed(1)},distance(dC,uC)));`);
    };
    mat.customProgramCacheKey = () => 'duongpho';
  }

  // ---------- chạm vào thì lắc và kêu
  let cur = null, t0 = 0, quiet = 0; const n2 = (...a) => { if (G.BK && G.BK.note) G.BK.note(...a); }, later = (ms, f) => setTimeout(() => { if (C.on && !C.busy) f(); }, ms);
  const KEU = {
    thu: () => { n2(660, .09, 'triangle', .1); later(110, () => n2(880, .14, 'triangle', .1)); }, nuoc: () => { if (G.BK && G.BK.noise) G.BK.noise(.35, 2400, .07); n2(300, .16, 'sine', .08, 620); }, ech: () => { n2(170, .1, 'square', .035, 120); later(130, () => n2(200, .13, 'square', .035, 130)); }, heo: () => { n2(210, .09, 'sawtooth', .035, 290); later(110, () => n2(230, .1, 'sawtooth', .035, 300)); }, truc: () => n2(260, .22, 'triangle', .1, 360),
    hoa: () => { n2(1046, .12, 'sine', .06); later(90, () => n2(1318, .16, 'sine', .06)); }, tram: () => { n2(523, .16, 'triangle', .1); later(150, () => n2(392, .22, 'triangle', .1)); }, bao: () => { if (G.BK && G.BK.noise) G.BK.noise(.16, 3200, .06); }, xe: () => { n2(1760, .16, 'sine', .08); later(140, () => n2(1760, .3, 'sine', .08)); }, bien: () => n2(440, .14, 'triangle', .08, 560),
  };
  function wiggle(it) {
    if (!ok || !it || it.k === 'cong' || it.k === 'co') return false; cur = it; t0 = C.now; it.at = t0; quiet = t0 + 1.1; if (!(G.isSpeaking && G.isSpeaking()) && KEU[it.k]) KEU[it.k]();
    document.dispatchEvent(new CustomEvent('city:duongpho', { detail: { kind: it.k, block: it.block, x: it.x, z: it.z } })); return true;
  }
  const hide = () => { for (const g of groups) g.m.visible = false; cur = null; if (U) U.uW.value.set(0, 0, 0); };
  const touch = (it, x, z) => { const [hl, hd] = CO[it.k], ew = it.side === 'E' || it.side === 'W'; return Math.hypot(Math.max(0, Math.abs(x - it.x) - (ew ? hd : hl)), Math.max(0, Math.abs(z - it.z) - (ew ? hl : hd))); };

  // bé chạm tay vào một món: đi tới đứng sát trước món đó (gốc của món nằm trong vật cản nên khung sẽ dừng ở một ô bất kỳ quanh đó)
  // ngón tay thường chạm vào THÂN món, mà khung lại tính ra điểm đất phía sau món, nên dò tia từ máy quay tới điểm đất đó xem có xuyên qua hộp của món nào không
  let aim = null, tay = null; const di = C.walkTo; addEventListener('pointerup', e => { tay = { x: e.clientX, y: e.clientY, at: performance.now() }; }, true);
  function trung(x, z) {
    if (!tay || performance.now() - tay.at > 60) return null; const c = C.cam, v = new window.THREE.Vector3(x, 0, z).project(c); if (Math.hypot((v.x + 1) * innerWidth / 2 - tay.x, (1 - v.y) * innerHeight / 2 - tay.y) > 8) return null;   // không phải bé chạm vào chỗ này (chạm nhân vật, xe…)
    const p = c.position, D = [x - p.x, -p.y, z - p.z], O = [p.x, p.y, p.z]; let it = null, best = 1;
    for (const q of items) {
      if (!KEU[q.k]) continue; const [hl, hd, h] = CO[q.k], ew = q.side === 'E' || q.side === 'W', a = (ew ? hd : hl) + .15, b = (ew ? hl : hd) + .15, lo = [q.x - a, 0, q.z - b], hi = [q.x + a, h + .1, q.z + b]; let t0 = 0, t1 = 1;
      for (let i = 0; i < 3; i++) { const d = D[i] || 1e-6, u = (lo[i] - O[i]) / d, w = (hi[i] - O[i]) / d; t0 = Math.max(t0, Math.min(u, w)); t1 = Math.min(t1, Math.max(u, w)); } if (t0 <= t1 && t0 < best) { best = t0; it = q; }
    }
    return it;
  }
  // điểm đến nằm sát vật cản của mình thì bé bị đẩy ra hoài, không bao giờ "tới nơi": dời điểm đó ra vừa đủ chỗ đứng
  const sat = (x, z) => solids.some(s => (s.r ? Math.hypot(x - s.x, z - s.z) - s.r : Math.hypot(Math.max(0, s.x0 - x, x - s.x1), Math.max(0, s.z0 - z, z - s.z1))) < .72);
  C.walkTo = (x, z, o) => {
    const P = C.player; let it = null; aim = null; if (ok && !C.busy && !C.in && !P.car && !P.frozen && !(o && (o.force || o.near))) { it = trung(x, z); if (!it) for (const q of items) if (KEU[q.k] && touch(q, x, z) < .35) { it = q; break; } }
    if (!it) { if (ok && !C.in && !P.car && sat(x, z)) { const e = { x, z }; for (let i = 0; i < 4 && C.pushOut(e, .74); i++); x = e.x; z = e.z; } return di(x, z, o); } const [hl, hd] = CO[it.k], ew = it.side === 'E' || it.side === 'W', a = ew ? hd : hl, b = ew ? hl : hd, cx = Math.max(it.x - a, Math.min(it.x + a, P.x)), cz = Math.max(it.z - b, Math.min(it.z + b, P.z)), L = Math.hypot(P.x - cx, P.z - cz) || 1; let nx = 0, nz = 0, near = .9;
    for (const r of [1, 1.3, 1.6, 1.9, 2.2]) { nx = cx + (P.x - cx) / L * r; nz = cz + (P.z - cz) / L * r; const e = C.path(P.x, P.z, nx, nz).pop(); if (Math.hypot(e.x - nx, e.z - nz) < .1) { near = .5; break; } } aim = it;       // lùi dần tới khi ô lưới đó đứng được, không thì khung chọn một ô lệch
    return di(nx, nz, { ...o, near }).then(v => { if (aim === it) { aim = null; if (v && !C.busy && !C.in && C.now - it.at > 1 && touch(it, P.x, P.z) < 3.2) { it.armed = false; wiggle(it); } } return v; });
  };

  C.sys({
    id: 'duongpho',
    init() { const B = Object.values(C.blocks); picture(B); material(); for (const b of B) weld(b, plan(b)); C.unbake(); ok = true; },
    open() { quiet = (C.now || 0) + 1; for (const it of items) it.at = -99; }, close: hide,
    tick(now) {
      if (!ok) return; if (C.in) { if (groups.length && U.uT.value >= 0) { hide(); U.uT.value = -1; } return; }
      const v = C.view, P = C.player; U.uC.value.set(v.x, v.z); U.uT.value = now % 1000;
      for (const g of groups) { const dx = Math.max(0, Math.abs(g.x - v.x) - 17.5), dz = Math.max(0, Math.abs(g.z - v.z) - 17.5); g.m.visible = dx * dx + dz * dz < FAR * FAR; }
      if (cur) { const u = (now - t0) / .9; if (u >= 1 || u < 0) { cur = null; U.uW.value.set(0, 0, 0); } else { const e = (1 - u) * (1 - u); U.uW.value.set(cur.id, Math.sin(u * 22) * .13 * e, Math.sin(u * 16) * .11 * e); } }
      if (C.busy || P.car || P.frozen > 0) return;
      for (let i = 0; i < items.length; i++) {
        const it = items[i], dx = it.x - P.x, dz = it.z - P.z; if (dx > 5 || dx < -5 || dz > 5 || dz < -5 || it.k === 'cong' || it.k === 'co') continue;
        const d = touch(it, P.x, P.z); if (d > 2.5) it.armed = true; else if ((d < 1.2 || (d < 2 && P.v < .8)) && (!aim || aim === it) && it.armed && now > quiet && now - it.at > 6) { it.armed = false; wiggle(it); }
      }
    },
    lines: () => [],
  });
  C.duongpho = { items, groups, near: r => items.filter(it => Math.hypot(it.x - C.player.x, it.z - C.player.z) < r), wiggle };
})();

