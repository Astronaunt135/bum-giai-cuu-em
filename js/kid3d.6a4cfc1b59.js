// ===== Bum Giải Cứu Em — nhân vật 3D chibi (three.js r160, dựng thủ tục, không chứa ảnh) =====
// Cần window.THREE (trang tự nạp three.module.js rồi gán window.THREE). Script thường, không import.
// KID3D.mount(container, {kind:'hero'|'sibling'|'dino', look, mood, anim, spin, transparent}) -> {setLook, setMood, play, dispose}
(function () {
  const OUT = '#2b2140';
  const DEF_OPT = {
    skins: ['#f2c8a0', '#ffe0c7', '#d9a477', '#a8754f'],
    hairColors: ['#1e1a28', '#5a3a22', '#8b5a2b', '#d9a441'],
    shirts: ['#26335f', '#ff7aa2', '#3fa9f5', '#5cc54a', '#ffd23f', '#ff9f43'],
  };
  const FRIEND = { skin: '#ffe0c7', dress: '#ff9cc4' };
  const OUTFIT0 = { bum: '#26335f', dino: '#5cc54a', knight: '#e8473f', hero: '#3f7cff', ninja: '#26335f' };
  const OPTS = () => (window.ART && window.ART.OPTIONS) || DEF_OPT;
  const PI = Math.PI;

  function mix(hex, to, t) {
    const a = parseInt(hex.slice(1), 16), b = parseInt(to.slice(1), 16);
    const r = Math.round(((a >> 16) & 255) * (1 - t) + ((b >> 16) & 255) * t), g = Math.round(((a >> 8) & 255) * (1 - t) + ((b >> 8) & 255) * t), bl = Math.round((a & 255) * (1 - t) + (b & 255) * t);
    return '#' + ((1 << 24) | (r << 16) | (g << 8) | bl).toString(16).slice(1);
  }
  const dark = (h, t = 0.25) => mix(h, '#000000', t), light = (h, t = 0.3) => mix(h, '#ffffff', t);
  const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

  function resolveLook(look) {
    const L = Object.assign({ outfit: 'bum', skin: 0, hair: 0, hairColor: 0, shirt: 0, faceImg: null, hat: null, cape: null, pet: null, aura: null }, look || {});
    const O = OPTS();
    const pick = (arr, v, d) => (typeof v === 'string' && v[0] === '#') ? v : (arr[v | 0] || d);
    const out = OUTFIT0[L.outfit] ? L.outfit : 'bum';
    return {
      outfit: out,
      skin: pick(O.skins, L.skin, O.skins[0]),
      hair: L.hair | 0,
      hairColor: pick(O.hairColors, L.hairColor, O.hairColors[0]),
      main: (typeof L.shirt === 'string' && L.shirt[0] === '#') ? L.shirt : ((L.shirt | 0) === 0 ? OUTFIT0[out] : (O.shirts[L.shirt | 0] || OUTFIT0[out])),
      faceImg: (typeof L.faceImg === 'string' && /^(data:image\/|blob:)/.test(L.faceImg)) ? L.faceImg : null,
      hat: accId('hat', L.hat), cape: accId('cape', L.cape), pet: accId('pet', L.pet), aura: accId('aura', L.aura),
    };
  }

  // ---------- 2D canvas helpers ----------
  function cv(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
  function star(ctx, cx, cy, R, r) { ctx.beginPath(); for (let i = 0; i < 10; i++) { const a = -PI / 2 + i * PI / 5, rr = i % 2 ? r : R; ctx.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } ctx.closePath(); }
  function ell(ctx, x, y, rx, ry, fill, stroke, lw) { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, PI * 2); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } }

  // Face patch: phi ∈ [-FW/2, FW/2], theta ∈ [T0, T0+TH]; 1 rad = PX pixels
  const FW = 1.9, T0 = 0.28 * PI, TH = 0.5 * PI, PX = 300;
  const FCW = Math.round(FW * PX), FCH = Math.round(TH * PX);
  const fx = phi => (phi + FW / 2) * PX, fy = th => (th - T0) * PX;

  function drawFace(ctx, o) {
    const { mood, blink, kind, skin, img } = o;
    ctx.clearRect(0, 0, FCW, FCH);
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const ink = OUT;
    const sib = kind === 'sibling', dn = kind === 'dino';
    const ey = fy(0.54 * PI), ex = sib ? 0.36 : 0.37;
    if (img && img.complete && img.naturalWidth) {
      const cx = fx(0), cy = fy(0.56 * PI), r = 0.6 * PX;
      ctx.save(); ctx.beginPath(); ctx.ellipse(cx, cy, r, r * 1.05, 0, 0, PI * 2); ctx.clip();
      const s = Math.max(2 * r / img.naturalWidth, 2.1 * r / img.naturalHeight);
      ctx.drawImage(img, cx - img.naturalWidth * s / 2, cy - img.naturalHeight * s / 2, img.naturalWidth * s, img.naturalHeight * s);
      ctx.restore();
      ell(ctx, cx, cy, r, r * 1.05, null, ink, 9);
      return;
    }
    // blush
    ctx.globalAlpha = 0.5;
    for (const s of [-1, 1]) ell(ctx, fx(s * (sib ? 0.64 : 0.66)), fy(0.64 * PI), 44, 26, '#ff8fa3');
    ctx.globalAlpha = 1;
    // eyes
    const iris = dn ? OUT : '#3a2218';
    for (const s of [-1, 1]) {
      const x = fx(s * ex), y = ey;
      const closed = blink || mood === 'cheer' || mood === 'sleepy';
      if (closed) {
        ctx.strokeStyle = ink; ctx.lineWidth = 11; ctx.beginPath();
        if (mood === 'cheer') { ctx.moveTo(x - 34, y + 10); ctx.quadraticCurveTo(x, y - 30, x + 34, y + 10); }
        else if (mood === 'sleepy') { ctx.moveTo(x - 32, y + 4); ctx.quadraticCurveTo(x, y + 22, x + 32, y + 4); ctx.moveTo(x - s * 30, y + 8); ctx.lineTo(x - s * 42, y + 2); }
        else { ctx.moveTo(x - 32, y); ctx.quadraticCurveTo(x, y + 16, x + 32, y); }
        ctx.stroke(); continue;
      }
      const big = mood === 'wow' ? 1.15 : 1;
      const rx = (sib ? 46 : dn ? 40 : 42) * big, ry = (sib ? 51 : dn ? 45 : 48) * big;
      let ox = 0, oy = 0;
      if (mood === 'think') { ox = 8; oy = -10; }
      if (dn) ell(ctx, x, y, rx + 12, ry + 12, '#fff', ink, 8);
      else ell(ctx, x, y, rx + 4, ry + 4, '#fff');
      ell(ctx, x + ox, y + oy, rx, ry, iris);
      ell(ctx, x + ox, y + oy + 4, rx * 0.56, ry * 0.56, '#120a08');
      ell(ctx, x + ox - rx * 0.36, y + oy - ry * 0.38, rx * 0.36, rx * 0.36, '#fff');
      ell(ctx, x + ox + rx * 0.38, y + oy + ry * 0.36, rx * 0.17, rx * 0.17, '#fff');
      if (mood === 'sad') ell(ctx, x + ox + rx * 0.3, y + oy - ry * 0.1, rx * 0.16, rx * 0.16, '#fff');
      if (!sib && !dn) { // upper lid (almond, like Bum)
        ctx.strokeStyle = ink; ctx.lineWidth = 10; ctx.beginPath();
        ctx.moveTo(x - rx - 6, y - 4); ctx.quadraticCurveTo(x, y - ry - 16, x + rx + 6, y - 4); ctx.stroke();
        if (kind === 'friend') { ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(x + s * (rx + 2), y - 10); ctx.lineTo(x + s * (rx + 22), y - 26); ctx.moveTo(x + s * (rx - 10), y - ry * 0.7); ctx.lineTo(x + s * (rx + 6), y - ry - 8); ctx.stroke(); }
      }
    }
    // brows
    if (!dn) {
      ctx.strokeStyle = ink; ctx.lineWidth = 10;
      const by = fy((mood === 'wow' ? 0.425 : 0.448) * PI);
      for (const s of [-1, 1]) {
        const x = fx(s * ex);
        ctx.beginPath();
        if (mood === 'sad') { ctx.moveTo(x - s * 30, by + 4); ctx.quadraticCurveTo(x, by - 8, x + s * 30, by - 14); }
        else if (mood === 'think' && s > 0) { ctx.moveTo(x - 30, by - 4); ctx.quadraticCurveTo(x, by - 22, x + 30, by - 8); }
        else { ctx.moveTo(x - 30, by + 4); ctx.quadraticCurveTo(x, by - 10, x + 30, by + 2); }
        ctx.stroke();
      }
    }
    // nose
    ctx.strokeStyle = dn ? dark('#6fcf5a', 0.3) : dark(skin, 0.3); ctx.lineWidth = 8;
    if (dn) { ell(ctx, fx(-0.07), fy(0.6 * PI), 6, 5, dark('#6fcf5a', 0.3)); ell(ctx, fx(0.07), fy(0.6 * PI), 6, 5, dark('#6fcf5a', 0.3)); }
    else { ctx.beginPath(); ctx.moveTo(fx(-0.04), fy(0.6 * PI)); ctx.quadraticCurveTo(fx(0), fy(0.61 * PI), fx(0.045), fy(0.598 * PI)); ctx.stroke(); }
    // mouth
    const my = fy(0.672 * PI), mx = fx(0);
    const red = '#9e2f3d', pink = '#ff8fa3';
    ctx.lineWidth = 8; ctx.strokeStyle = ink;
    if (mood === 'wow') {
      ell(ctx, mx, my + 8, 24, 30, red, ink, 8); ell(ctx, mx, my + 22, 14, 9, pink);
    } else if (mood === 'sleepy') {
      ell(ctx, mx, my + 10, 20, 26, red, ink, 8); ell(ctx, mx, my + 22, 12, 8, pink);
    } else if (mood === 'think') {
      ctx.beginPath(); ctx.moveTo(mx - 24, my + 4); ctx.quadraticCurveTo(mx - 6, my - 8, mx + 4, my + 2); ctx.quadraticCurveTo(mx + 14, my + 10, mx + 26, my); ctx.stroke();
    } else if (mood === 'sad') {
      ctx.beginPath(); ctx.moveTo(mx - 26, my + 14); ctx.quadraticCurveTo(mx, my - 10, mx + 26, my + 14); ctx.stroke();
      // tear
      ctx.fillStyle = '#7fd3ff'; ctx.beginPath(); const tx = fx(0.5), ty = fy(0.6 * PI);
      ctx.moveTo(tx, ty - 16); ctx.quadraticCurveTo(tx - 14, ty + 6, tx, ty + 12); ctx.quadraticCurveTo(tx + 14, ty + 6, tx, ty - 16); ctx.fill(); ctx.lineWidth = 5; ctx.stroke();
    } else {
      const w = mood === 'cheer' ? 56 : 46, h = mood === 'cheer' ? 88 : 66;
      const mp = () => { ctx.beginPath(); ctx.moveTo(mx - w, my - 10); ctx.quadraticCurveTo(mx, my + h, mx + w, my - 10); ctx.quadraticCurveTo(mx, my + 2, mx - w, my - 10); ctx.closePath(); };
      mp(); ctx.fillStyle = red; ctx.fill();
      ctx.save(); ctx.clip();
      ell(ctx, mx, my + h * 0.42, w * 0.55, h * 0.2, pink);
      if (mood === 'cheer' || dn) { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(mx - w, my - 12); ctx.quadraticCurveTo(mx, my + 2, mx + w, my - 12); ctx.lineTo(mx + w, my + 6); ctx.quadraticCurveTo(mx, my + 18, mx - w, my + 6); ctx.fill(); }
      ctx.restore();
      mp(); ctx.lineWidth = 8; ctx.strokeStyle = ink; ctx.stroke();
    }
  }

  function crabCanvas() {
    const c = cv(256, 256), x = c.getContext('2d');
    x.translate(128, 140); x.scale(4.2, 4.2); x.lineCap = 'round'; x.lineJoin = 'round';
    const col = '#ff6a2b';
    x.strokeStyle = col; x.lineWidth = 3.5;
    x.beginPath(); x.moveTo(-14, 4); x.lineTo(-24, 10); x.moveTo(-14, 8); x.lineTo(-22, 17); x.moveTo(14, 4); x.lineTo(24, 10); x.moveTo(14, 8); x.lineTo(22, 17); x.stroke();
    x.lineWidth = 4; x.beginPath(); x.moveTo(-12, -4); x.quadraticCurveTo(-22, -10, -22, -18); x.moveTo(12, -4); x.quadraticCurveTo(22, -10, 22, -18); x.stroke();
    x.fillStyle = col;
    for (const s of [-1, 1]) { x.beginPath(); x.moveTo(s * -22, -16); x.quadraticCurveTo(s * -30, -26, s * -24, -32); x.lineTo(s * -21, -24); x.lineTo(s * -16, -30); x.quadraticCurveTo(s * -12, -22, s * -22, -16); x.fill(); }
    x.beginPath(); x.ellipse(0, 2, 16, 10, 0, 0, PI * 2); x.fill();
    x.strokeStyle = '#fff'; x.lineWidth = 2; x.beginPath(); x.moveTo(-5, -7); x.lineTo(-6, -15); x.moveTo(5, -7); x.lineTo(6, -15); x.stroke();
    for (const s of [-1, 1]) { x.fillStyle = '#fff'; x.beginPath(); x.ellipse(s * 6, -17, 4, 3.6, 0, 0, PI * 2); x.fill(); x.fillStyle = OUT; x.beginPath(); x.arc(s * 6, -17, 1.6, 0, PI * 2); x.fill(); }
    x.strokeStyle = '#7a2208'; x.lineWidth = 1.8; x.beginPath(); x.moveTo(-4, 1); x.quadraticCurveTo(0, 4, 4, 1); x.stroke();
    return c;
  }
  function starCanvas(bg) {
    const c = cv(256, 256), x = c.getContext('2d');
    ell(x, 128, 128, 100, 100, '#fff', OUT, 12);
    star(x, 128, 134, 80, 36); x.fillStyle = '#ffd23f'; x.fill(); x.lineWidth = 10; x.lineJoin = 'round'; x.strokeStyle = OUT; x.stroke();
    return c;
  }
  function bellyCanvas(withLines) {
    const c = cv(256, 256), x = c.getContext('2d');
    ell(x, 128, 128, 118, 118, '#fff3c4', OUT, 10);
    if (withLines) { x.strokeStyle = '#e9d48a'; x.lineWidth = 9; x.lineCap = 'round'; for (const y of [92, 132, 172]) { x.beginPath(); x.moveTo(60, y); x.quadraticCurveTo(128, y + 16, 196, y); x.stroke(); } }
    return c;
  }
  function giraffeCanvas() {
    const c = cv(512, 256), x = c.getContext('2d');
    x.fillStyle = '#e8b52e'; x.fillRect(0, 0, 512, 256);
    x.strokeStyle = '#9a6a1c'; x.fillStyle = '#9a6a1c'; x.lineWidth = 5; x.lineCap = 'round'; x.lineJoin = 'round'; x.globalAlpha = 0.85;
    const g = (cx, cy, k, rot) => {
      x.save(); x.translate(cx, cy); x.rotate(rot); x.scale(k, k);
      x.beginPath(); x.moveTo(-8, 0); x.quadraticCurveTo(0, -4, 8, 0); x.quadraticCurveTo(9, 5, 6, 6); x.lineTo(-6, 6); x.quadraticCurveTo(-9, 5, -8, 0);
      x.moveTo(6, 0); x.lineTo(9, -14); x.lineTo(13, -15); x.moveTo(-6, 6); x.lineTo(-6, 11); x.moveTo(-2, 6); x.lineTo(-2, 11); x.moveTo(3, 6); x.lineTo(3, 11); x.moveTo(6, 6); x.lineTo(6, 11);
      x.lineWidth = 2; x.stroke();
      [[-3, 2], [2, 1.5], [8, -8]].forEach(p => { x.beginPath(); x.arc(p[0], p[1], 1.3, 0, PI * 2); x.fill(); });
      x.restore();
    };
    for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++) g(50 + i * 102 + (j ? 50 : 0), 74 + j * 112, 2.6, (i + j) % 2 ? 0.15 : -0.15);
    return c;
  }
  function dotsCanvas(base, dots, n, r, y0 = 20, y1 = 108) {
    const c = cv(256, 128), x = c.getContext('2d');
    x.fillStyle = base; x.fillRect(0, 0, 256, 128);
    let s = 7;
    const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
    for (let i = 0; i < n; i++) { x.fillStyle = dots[i % dots.length]; x.beginPath(); x.arc(rnd() * 256, y0 + rnd() * (y1 - y0), r * (0.7 + rnd() * 0.6), 0, PI * 2); x.fill(); }
    return c;
  }

  // ---------- accessories (look.hat / look.cape / look.pet / look.aura) ----------
  const ACC = {
    hat: ['crown', 'cap', 'dinohat', 'wizard', 'wreath', 'pilot'],
    cape: ['red', 'bluestar', 'rainbow', 'gold'],
    pet: ['babydino', 'cloudpup', 'starbird', 'bunny'],
    aura: ['sparkle', 'bubbles'],
  };
  const accId = (slot, v) => (typeof v === 'string' && ACC[slot].includes(v)) ? v : null;

  function starShape(T, R, r, n = 5) {
    const s = new T.Shape();
    for (let i = 0; i < n * 2; i++) { const a = PI / 2 + i * PI / n, rr = i % 2 ? r : R, x = Math.cos(a) * rr, y = Math.sin(a) * rr; if (i) s.lineTo(x, y); else s.moveTo(x, y); }
    s.closePath(); return s;
  }
  // puffy 3D star (extruded, centred), with inverted-hull outline
  function star3(T, kit, parent, R, color, pos, opt) {
    opt = opt || {};
    const d = opt.depth || R * 0.35;
    const g = kit.geo(new T.ExtrudeGeometry(starShape(T, R, R * 0.48), { depth: d, bevelEnabled: true, bevelThickness: d * 0.5, bevelSize: R * 0.12, bevelSegments: 2, curveSegments: 1 }));
    g.translate(0, 0, -d / 2);
    const m = new T.Mesh(g, opt.basic ? kit.B(color) : kit.M(color));
    if (pos) m.position.set(pos[0], pos[1], pos[2]);
    if (opt.rot) m.rotation.set(opt.rot[0], opt.rot[1], opt.rot[2]);
    if (opt.outline !== false) { const o = new T.Mesh(g, kit.hullMat); o.scale.set(1.12, 1.12, 1.5); m.add(o); }
    parent.add(m); return m;
  }
  function eyes(T, kit, parent, x, y, z, r, opt) {
    opt = opt || {};
    const pm = kit.M(OUT), wm = kit.B('#ffffff');
    const pg = kit.geo(new T.SphereGeometry(r, 12, 10)), hg = kit.geo(new T.SphereGeometry(r * 0.38, 8, 6));
    for (const s of [-1, 1]) {
      const e = new T.Mesh(pg, pm); e.position.set(s * x, y, z); e.scale.set(1, 1.15, 0.7); parent.add(e);
      const h = new T.Mesh(hg, wm); h.position.set(s * x - r * 0.3, y + r * 0.4, z + r * 0.6); parent.add(h);
    }
    if (opt.blush) for (const s of [-1, 1]) {
      const b = new T.Mesh(kit.geo(new T.SphereGeometry(r * 0.75, 10, 6)), kit.B('#ff9fb4')); b.position.set(s * (x + r * 1.2), y - r * 1.5, z - r * 0.4); b.scale.set(1, 0.55, 0.35); parent.add(b);
    }
  }
  function canvasTex(kit, w, h, draw) { const c = cv(w, h), x = c.getContext('2d'); draw(x, w, h); return kit.tex(c); }
  const domeGeo = (T, kit, r, ws = 26, hs = 12) => kit.geo(new T.SphereGeometry(r, ws, hs, 0, PI * 2, 0, PI / 2));

  // hats: built in head-space (hs). Origin = head centre. Hair top ≈ y 0.66.
  function buildHat(T, kit, parent, id) {
    const { M, geo, add } = kit;
    const g = new T.Group(); parent.add(g);
    if (id === 'crown') {
      g.position.y = 0.47; g.rotation.z = -0.12;
      const gold = M('#ffd23f'), goldD = M('#f0a91e');
      const pts = [[0.405, 0], [0.445, 0], [0.465, 0.17], [0.425, 0.17], [0.405, 0]].map(p => new T.Vector2(p[0], p[1]));
      add(g, geo(new T.LatheGeometry(pts, 28)), gold);
      add(g, geo(new T.TorusGeometry(0.452, 0.022, 6, 30)), goldD, [0, 0.02, 0], { rot: [PI / 2, 0, 0], outline: false });
      const cg = geo(new T.ConeGeometry(0.085, 0.2, 10)), bg = geo(new T.SphereGeometry(0.04, 10, 8));
      for (let i = 0; i < 7; i++) {
        const a = i / 7 * PI * 2, rr = 0.44;
        add(g, cg, gold, [Math.sin(a) * rr, 0.26, Math.cos(a) * rr], { rot: [Math.cos(a) * 0.12, 0, -Math.sin(a) * 0.12] });
        add(g, bg, M(i % 2 ? '#ff7aa2' : '#ffffff'), [Math.sin(a) * rr * 1.03, 0.38, Math.cos(a) * rr * 1.03]);
      }
      const gems = ['#3fa9f5', '#ff4d5e', '#5cc54a'];
      [-0.55, 0, 0.55].forEach((a, i) => add(g, geo(new T.SphereGeometry(0.055, 12, 8)), M(gems[i]), [Math.sin(a) * 0.465, 0.085, Math.cos(a) * 0.465], { rot: [0, a, 0], scale: [1, 1.15, 0.45] }));
    } else if (id === 'cap' || id === 'dinohat' || id === 'pilot') {
      const col = id === 'cap' ? '#ff4d5e' : id === 'dinohat' ? '#5cc54a' : '#a0673a';
      const cy = id === 'pilot' ? 0.15 : 0.19;
      add(g, domeGeo(T, kit, 0.665), M(col), [0, cy, 0], { scale: [1, 0.84, 1] });
      if (id === 'cap') {
        add(g, geo(new T.CylinderGeometry(0.42, 0.42, 0.04, 24, 1, false, -PI / 2, PI)), M('#ffd23f'), [0, cy + 0.02, 0.4], { rot: [0.2, 0, 0], scale: [1.05, 1, 1.15] });
        add(g, geo(new T.SphereGeometry(0.07, 12, 8)), M('#ffd23f'), [0, cy + 0.56, 0], { scale: [1, 0.6, 1] });
        for (let i = 0; i < 6; i++) { const a = i / 6 * PI * 2; const tg = geo(new T.TorusGeometry(0.66, 0.008, 3, 20, PI / 2)); tg.rotateZ(PI / 2); tg.rotateY(a); const m = new T.Mesh(tg, M(dark(col, 0.25))); m.position.y = cy; m.scale.set(1, 0.84, 1); g.add(m); }
        star3(T, kit, g, 0.15, '#ffffff', [0, cy + 0.34, 0.565], { rot: [-0.6, 0, 0], depth: 0.04 });
      } else if (id === 'dinohat') {
        const tg = geo(new T.ConeGeometry(0.05, 0.11, 8));
        for (let i = 0; i < 9; i++) { const a = -1.15 + i * 2.3 / 8; add(g, tg, M('#ffffff'), [Math.sin(a) * 0.66, cy - 0.02, Math.cos(a) * 0.66], { rot: [PI, 0, 0], th: 0.014 }); }
        const sg = geo(new T.ConeGeometry(0.1, 0.24, 10));
        for (let i = 0; i < 6; i++) { const e = 0.85 + i * 0.36, r = 0.665; add(g, sg, M('#ffb33f'), [0, cy + Math.sin(e) * r * 0.84, Math.cos(e) * r], { rot: [PI / 2 - e, 0, 0], scale: 1.05 - Math.abs(i - 2) * 0.12 }); }
        for (const s of [-1, 1]) {
          add(g, geo(new T.SphereGeometry(0.11, 14, 10)), M('#ffffff'), [s * 0.22, cy + 0.46, 0.4]);
          add(g, geo(new T.SphereGeometry(0.055, 10, 8)), M(OUT), [s * 0.22, cy + 0.47, 0.5], { outline: false });
          add(g, geo(new T.SphereGeometry(0.02, 6, 5)), kit.B('#ffffff'), [s * 0.22 - 0.02, cy + 0.5, 0.55], { outline: false });
        }
        for (const s of [-1, 1]) add(g, geo(new T.SphereGeometry(0.09, 10, 8)), M('#ffd23f'), [s * 0.5, cy + 0.32, -0.3], { scale: [1, 1, 0.4], rot: [0, s * 0.9, 0], outline: false });
      } else { // pilot
        add(g, geo(new T.TorusGeometry(0.665, 0.065, 8, 34)), M('#fff3d6'), [0, cy, 0], { rot: [PI / 2, 0, 0] });
        for (const s of [-1, 1]) {
          add(g, geo(new T.SphereGeometry(1, 14, 10)), M(col), [s * 0.6, cy - 0.27, -0.02], { scale: [0.1, 0.25, 0.2] });
          add(g, geo(new T.SphereGeometry(1, 12, 8)), M('#fff3d6'), [s * 0.6, cy - 0.47, -0.02], { scale: [0.1, 0.07, 0.17] });
        }
        const gy = cy + 0.2;
        add(g, geo(new T.TorusGeometry(0.64, 0.03, 6, 34)), M('#6b4220'), [0, gy, 0], { rot: [PI / 2 + 0.05, 0, 0], outline: false });
        for (const s of [-1, 1]) {
          const lg = new T.Group(); lg.position.set(s * 0.18, gy + 0.02, 0.56); lg.rotation.set(-0.42, s * 0.3, 0); g.add(lg);
          add(lg, geo(new T.TorusGeometry(0.115, 0.04, 8, 20)), M('#c9d1dd'));
          add(lg, geo(new T.SphereGeometry(0.115, 14, 10)), M('#7fe0ff'), [0, 0, 0], { scale: [1, 1, 0.35], outline: false });
          add(lg, geo(new T.SphereGeometry(0.03, 6, 5)), kit.B('#ffffff'), [-0.04, 0.04, 0.04], { outline: false });
        }
        add(g, geo(new T.CylinderGeometry(0.03, 0.03, 0.1, 8)), M('#c9d1dd'), [0, gy + 0.03, 0.6], { rot: [0, 0, PI / 2], outline: false });
      }
    } else if (id === 'wizard') {
      g.position.y = 0.3;
      const pm = M('#7b5cff');
      const bpts = [[0.53, 0.03], [0.62, -0.01], [0.92, -0.05], [0.93, 0.0], [0.62, 0.05], [0.53, 0.06]].map(p => new T.Vector2(p[0], p[1]));
      add(g, geo(new T.LatheGeometry(bpts, 32)), pm);
      const H = 1.0, cp = [];
      for (let i = 0; i <= 12; i++) { const s = i / 12; cp.push(new T.Vector2(Math.max(0.004, 0.57 * Math.pow(1 - s, 1.25)), 0.03 + s * H)); }
      const cone = new T.LatheGeometry(cp, 24); const p = cone.attributes.position;
      for (let i = 0; i < p.count; i++) { const s = Math.max(0, Math.min(1, (p.getY(i) - 0.03) / H)); p.setZ(i, p.getZ(i) - 0.42 * Math.pow(s, 2.3)); p.setY(i, p.getY(i) - 0.12 * Math.pow(s, 3)); }
      cone.computeVertexNormals();
      add(g, geo(cone), pm);
      add(g, geo(new T.TorusGeometry(0.545, 0.06, 8, 30)), M('#ff7aa2'), [0, 0.1, 0], { rot: [PI / 2, 0, 0] });
      star3(T, kit, g, 0.15, '#ffd23f', [0, H - 0.08, -0.42], { rot: [0, 0, 0.3] });
      star3(T, kit, g, 0.09, '#ffd23f', [0.12, 0.42, 0.33], { rot: [-0.35, 0.3, 0.2] });
      star3(T, kit, g, 0.06, '#ffffff', [-0.15, 0.62, 0.17], { rot: [-0.5, -0.4, -0.2] });
      star3(T, kit, g, 0.07, '#ffd23f', [-0.3, 0.3, 0.36], { rot: [-0.3, -0.6, 0.3] });
    } else if (id === 'wreath') {
      g.position.y = 0.43; g.rotation.x = 0.12;
      add(g, geo(new T.TorusGeometry(0.5, 0.05, 6, 28)), M('#5cc54a'), [0, 0, 0], { rot: [PI / 2, 0, 0] });
      const pg = geo(new T.SphereGeometry(0.068, 8, 6)), cg = geo(new T.SphereGeometry(0.052, 8, 6)), lg = geo(new T.SphereGeometry(1, 6, 4));
      const cols = ['#ff7aa2', '#ffd23f', '#ffffff', '#7fd3ff', '#c58bff', '#ff9f43'];
      for (let i = 0; i < 7; i++) {
        const a = i / 7 * PI * 2 + 0.15, f = new T.Group(); f.rotation.order = 'YXZ';
        f.position.set(Math.sin(a) * 0.5, 0.04, Math.cos(a) * 0.5); f.rotation.set(-0.75, a, 0); g.add(f);
        const pc = M(cols[i % cols.length]);
        for (let k = 0; k < 5; k++) { const b = k / 5 * PI * 2; add(f, pg, pc, [Math.cos(b) * 0.065, Math.sin(b) * 0.065, 0], { scale: [1, 1, 0.5], th: 0.012 }); }
        add(f, cg, M(i % 2 ? '#ff9f43' : '#ffd23f'), [0, 0, 0.025], { scale: [1, 1, 0.6], th: 0.012 });
        add(g, lg, M('#3f9a38'), [Math.sin(a + 0.35) * 0.52, -0.01, Math.cos(a + 0.35) * 0.52], { rot: [0, a + 0.35 + PI / 2, 0.3], scale: [0.09, 0.035, 0.045], outline: false });
      }
    }
    return g;
  }

  // cape canvases (u: around, v: height; v=1 at top)
  function capeTex(kit, id) {
    return canvasTex(kit, 256, 256, (x, w, h) => {
      if (id === 'rainbow') {
        const c = ['#ff4d5e', '#ff9f43', '#ffd23f', '#5cc54a', '#3fa9f5', '#8b5cff'];
        c.forEach((k, i) => { x.fillStyle = k; x.fillRect(0, i * h / 6, w, h / 6 + 1); });
        x.fillStyle = 'rgba(255,255,255,.35)'; for (let i = 0; i < 6; i++) x.fillRect(0, i * h / 6 + 4, w, 5);
      } else {
        const base = id === 'red' ? '#ff4d5e' : id === 'bluestar' ? '#3f7cff' : '#ffc83d';
        const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, light(base, 0.12)); gr.addColorStop(1, dark(base, 0.1)); x.fillStyle = gr; x.fillRect(0, 0, w, h);
        x.globalAlpha = 0.18; x.fillStyle = id === 'gold' ? '#fff8d0' : '#ffffff';
        for (let i = 0; i < 5; i++) { x.beginPath(); x.ellipse(26 + i * 52, h / 2, 9, h, 0, 0, PI * 2); x.fill(); }
        x.globalAlpha = 1;
        if (id === 'bluestar' || id === 'gold') {
          let s = 3; const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
          for (let i = 0; i < (id === 'gold' ? 16 : 11); i++) {
            const cx = 20 + rnd() * 216, cy = 30 + rnd() * 196, R = id === 'gold' ? 7 + rnd() * 6 : 13 + rnd() * 8;
            if (id === 'gold') { x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(cx, cy - R * 1.6); x.quadraticCurveTo(cx, cy, cx + R * 1.6, cy); x.quadraticCurveTo(cx, cy, cx, cy + R * 1.6); x.quadraticCurveTo(cx, cy, cx - R * 1.6, cy); x.quadraticCurveTo(cx, cy, cx, cy - R * 1.6); x.fill(); }
            else { star(x, cx, cy, R, R * 0.48); x.fillStyle = '#ffd23f'; x.fill(); x.lineWidth = 3; x.strokeStyle = OUT; x.lineJoin = 'round'; x.stroke(); }
          }
        }
        if (id === 'red') { x.fillStyle = '#ffd23f'; x.fillRect(0, h - 22, w, 12); }
      }
      // ink border on sides + bottom (cape is open geometry without outline mesh)
      x.fillStyle = OUT; x.fillRect(0, 0, 6, h); x.fillRect(w - 6, 0, 6, h); x.fillRect(0, h - 8, w, 8);
    });
  }
  function buildCape(T, kit, parent, id, y, tr) {
    const g = new T.Group(); g.position.set(0, y, 0); parent.add(g);
    const H = 0.98, rt = tr * 0.82, rb = tr * 1.62;
    const geom = kit.geo(new T.CylinderGeometry(rt, rb, H, 20, 10, true, PI - 1.3, 2.6));
    geom.translate(0, -H / 2, -0.02);
    { const q = geom.attributes.position; for (let i = 0; i < q.count; i++) { const a = Math.atan2(q.getX(i), -q.getZ(i)) / 1.3; q.setY(i, q.getY(i) * (1 - 0.24 * a * a)); } geom.computeVertexNormals(); }
    const mat = kit.M('#ffffff', { map: capeTex(kit, id), side: T.DoubleSide });
    const m = new T.Mesh(geom, mat); g.add(m);
    const clasp = id === 'gold' ? '#ff7aa2' : '#ffd23f';
    kit.add(g, kit.geo(new T.TorusGeometry(tr * 0.62, 0.035, 6, 20)), kit.M(id === 'rainbow' ? '#ff4d5e' : id === 'bluestar' ? '#3f7cff' : id === 'red' ? '#d93347' : '#f0a91e'), [0, 0.02, 0.0], { rot: [PI / 2 + 0.1, 0, 0] });
    for (const s of [-1, 1]) kit.add(g, kit.geo(new T.SphereGeometry(0.055, 12, 8)), kit.M(clasp), [s * tr * 0.5, 0.0, tr * 0.42], { scale: [1, 1, 0.6] });
    const base = Float32Array.from(geom.attributes.position.array);
    return { g, geom, base, H };
  }
  function flutterCape(c, t, amp) {
    const p = c.geom.attributes.position, b = c.base;
    for (let i = 0; i < p.count; i++) {
      const x = b[i * 3], y = b[i * 3 + 1], z = b[i * 3 + 2];
      const v = Math.min(1, Math.max(0, -y / c.H)), a = Math.atan2(x, -z);
      const k = Math.pow(v, 1.6) * (amp * (0.6 + 0.4 * Math.sin(t * 7 + v * 5 + a * 2.5)) + 0.015 * Math.sin(t * 3 + a * 4));
      const rl = Math.hypot(x, z) || 1;
      p.setXYZ(i, x + x / rl * k * 0.5, y + k * 0.35, z - k);
    }
    p.needsUpdate = true; c.geom.computeVertexNormals();
  }

  // pets: small figures, origin at their feet
  function buildPet(T, kit, id) {
    const { M, geo, add } = kit;
    const g = new T.Group(), body = new T.Group(); g.add(body);
    const parts = { g, body, id };
    if (id === 'babydino') {
      const c = '#7cc8ff', bm = M(c);
      add(body, geo(new T.SphereGeometry(0.2, 20, 14)), bm, [0, 0.21, 0], { scale: [1, 0.95, 1.05] });
      add(body, geo(new T.SphereGeometry(0.13, 14, 10)), M('#fff3c4'), [0, 0.19, 0.12], { scale: [1, 1.05, 0.5], outline: false });
      const head = new T.Group(); head.position.set(0, 0.46, 0.05); body.add(head); parts.head = head;
      add(head, geo(new T.SphereGeometry(0.18, 20, 14)), bm, [0, 0, 0], { scale: [1.08, 0.95, 1] });
      add(head, geo(new T.SphereGeometry(0.1, 14, 10)), bm, [0, -0.05, 0.13], { scale: [1.1, 0.75, 0.8] });
      eyes(T, kit, head, 0.075, 0.03, 0.155, 0.035, { blush: true });
      add(head, geo(new T.TorusGeometry(0.04, 0.01, 4, 10, PI)), kit.M(OUT), [0, -0.06, 0.2], { rot: [0, 0, PI], outline: false });
      const sg = geo(new T.ConeGeometry(0.045, 0.1, 8));
      for (let i = 0; i < 3; i++) { const e = 0.6 + i * 0.55; add(head, sg, M('#ffd23f'), [0, Math.cos(e) * 0.17, -Math.sin(e) * 0.17], { rot: [-e, 0, 0] }); }
      for (let i = 0; i < 2; i++) add(body, sg, M('#ffd23f'), [0, 0.38 - i * 0.12, -0.15 - i * 0.04], { rot: [-0.9 - i * 0.3, 0, 0] });
      const tail = new T.Group(); tail.position.set(0, 0.16, -0.17); body.add(tail); parts.tail = tail;
      add(tail, geo(new T.ConeGeometry(0.09, 0.26, 10)), bm, [0, 0, -0.1], { rot: [-PI / 2 - 0.4, 0, 0] });
      for (const s of [-1, 1]) { add(body, geo(new T.SphereGeometry(0.065, 10, 8)), bm, [s * 0.1, 0.04, 0.05], { scale: [1, 0.7, 1.2] }); add(body, geo(new T.SphereGeometry(0.04, 8, 6)), bm, [s * 0.18, 0.26, 0.1]); }
      parts.h = 0.66;
    } else if (id === 'cloudpup') {
      const w = M('#ffffff'), bl = M('#a9dcff');
      const sg = geo(new T.SphereGeometry(0.12, 14, 10));
      [[0, 0.2, 0, 1.3], [-0.13, 0.18, -0.02, 1], [0.13, 0.18, -0.02, 1], [0, 0.2, -0.13, 1.05], [-0.08, 0.28, -0.08, 0.9], [0.08, 0.28, -0.08, 0.9]].forEach(q => add(body, sg, w, [q[0], q[1], q[2]], { scale: q[3] }));
      const head = new T.Group(); head.position.set(0, 0.42, 0.08); body.add(head); parts.head = head;
      add(head, geo(new T.SphereGeometry(0.16, 20, 14)), w);
      add(head, geo(new T.SphereGeometry(0.07, 12, 8)), w, [0, -0.05, 0.12], { scale: [1.2, 0.8, 0.9] });
      add(head, geo(new T.SphereGeometry(0.03, 8, 6)), M(OUT), [0, -0.02, 0.19], { outline: false });
      add(head, geo(new T.SphereGeometry(0.03, 8, 6)), M('#ff7aa2'), [0, -0.1, 0.16], { scale: [1, 1.3, 0.6], outline: false });
      eyes(T, kit, head, 0.07, 0.04, 0.13, 0.03, { blush: true });
      parts.ears = [];
      for (const s of [-1, 1]) { const e = new T.Group(); e.position.set(s * 0.13, 0.06, 0); head.add(e); add(e, geo(new T.SphereGeometry(1, 12, 8)), bl, [s * 0.03, -0.09, 0], { scale: [0.06, 0.12, 0.05], rot: [0, 0, s * 0.35] }); parts.ears.push(e); }
      const tail = new T.Group(); tail.position.set(0, 0.26, -0.2); body.add(tail); parts.tail = tail;
      add(tail, geo(new T.SphereGeometry(0.06, 10, 8)), bl, [0, 0.03, -0.02]);
      // small cloud puffs under feet
      for (const s of [-1, 0, 1]) add(body, geo(new T.SphereGeometry(0.07, 10, 8)), M('#e3f4ff'), [s * 0.11, 0.06, 0.02 - Math.abs(s) * 0.03], { scale: [1, 0.7, 1] });
      parts.float = true; parts.h = 0.62;
    } else if (id === 'starbird') {
      star3(T, kit, body, 0.21, '#ffd23f', [0, 0.25, 0], { depth: 0.12 });
      eyes(T, kit, body, 0.06, 0.28, 0.12, 0.03, { blush: true });
      add(body, geo(new T.ConeGeometry(0.035, 0.08, 8)), M('#ff9f43'), [0, 0.23, 0.15], { rot: [PI / 2, 0, 0], th: 0.012 });
      parts.wings = [];
      for (const s of [-1, 1]) { const wg = new T.Group(); wg.position.set(s * 0.1, 0.25, -0.05); body.add(wg); add(wg, geo(new T.SphereGeometry(1, 12, 8)), M('#ff7aa2'), [s * 0.1, 0.03, -0.02], { scale: [0.11, 0.05, 0.08], rot: [0, 0, s * 0.4] }); parts.wings.push(wg); }
      for (const s of [-1, 0, 1]) add(body, geo(new T.SphereGeometry(0.03, 8, 6)), M('#ff7aa2'), [s * 0.03, 0.47 + (s ? 0 : 0.02), -0.02]);
      parts.fly = true; parts.h = 0.55;
    } else { // bunny
      const w = M('#ffffff'), pk = M('#ffb3c9');
      add(body, geo(new T.SphereGeometry(0.17, 18, 12)), w, [0, 0.18, 0], { scale: [1, 1.05, 1] });
      const head = new T.Group(); head.position.set(0, 0.42, 0.03); body.add(head); parts.head = head;
      add(head, geo(new T.SphereGeometry(0.16, 20, 14)), w, [0, 0, 0], { scale: [1.08, 0.95, 1] });
      eyes(T, kit, head, 0.07, 0.02, 0.135, 0.032, { blush: true });
      add(head, geo(new T.SphereGeometry(0.025, 8, 6)), pk, [0, -0.04, 0.16], { outline: false });
      parts.ears = [];
      for (const s of [-1, 1]) {
        const e = new T.Group(); e.position.set(s * 0.07, 0.12, -0.02); e.rotation.z = -s * 0.15; head.add(e);
        add(e, geo(new T.CapsuleGeometry(0.045, 0.2, 4, 10)), w, [0, 0.13, 0], { scale: [1, 1, 0.6] });
        add(e, geo(new T.CapsuleGeometry(0.022, 0.16, 4, 8)), pk, [0, 0.13, 0.022], { scale: [1, 1, 0.4], outline: false });
        parts.ears.push(e);
      }
      for (const s of [-1, 1]) add(body, geo(new T.SphereGeometry(0.06, 10, 8)), w, [s * 0.09, 0.04, 0.08], { scale: [1, 0.65, 1.3] });
      add(body, geo(new T.SphereGeometry(0.07, 10, 8)), w, [0, 0.14, -0.17]);
      parts.h = 0.74;
    }
    return parts;
  }
  function animPet(p, t, anim) {
    const ex = anim === 'cheer' ? 1.8 : 1;
    if (p.fly) {
      p.body.position.y = 0.9 + Math.sin(t * 3) * 0.06 + (anim === 'cheer' ? Math.abs(Math.sin(t * 6)) * 0.15 : 0);
      p.wings.forEach((w, i) => { w.rotation.z = (i ? -1 : 1) * (0.2 + Math.sin(t * 22) * 0.6); });
      p.body.rotation.z = Math.sin(t * 1.7) * 0.15; p.body.rotation.y = Math.sin(t * 1.1) * 0.3;
    } else if (p.float) {
      p.body.position.y = 0.08 + Math.sin(t * 2.5) * 0.05 + (anim === 'cheer' ? Math.abs(Math.sin(t * 6)) * 0.18 : 0);
      p.ears.forEach((e, i) => { e.rotation.z = (i ? -1 : 1) * Math.sin(t * 5) * 0.2; });
      if (p.tail) p.tail.rotation.y = Math.sin(t * 12) * 0.6;
      p.body.rotation.z = Math.sin(t * 1.6) * 0.06;
    } else {
      const sp = p.id === 'bunny' ? 4.2 : 3.4, ph = (t * sp) % (PI * 2), up = Math.max(0, Math.sin(ph));
      p.body.position.y = up * 0.12 * ex; const sq = up < 0.15 ? 0.9 + up * 0.6 : 1 + up * 0.06;
      p.body.scale.set(1 / Math.sqrt(sq), sq, 1 / Math.sqrt(sq));
      if (p.ears) p.ears.forEach((e, i) => { e.rotation.x = -up * 0.3; });
      if (p.tail) p.tail.rotation.y = Math.sin(t * 5) * 0.4;
      if (p.head) p.head.rotation.z = Math.sin(t * 1.3) * 0.12;
    }
  }

  // auras: sparkle stars orbiting / bubbles rising
  function buildAura(T, kit, id) {
    const g = new T.Group(), items = [];
    if (id === 'sparkle') {
      const cols = ['#ffd23f', '#ffffff', '#ff9fd0', '#ffe680', '#9fe8ff'];
      for (let i = 0; i < 12; i++) {
        const m = star3(T, kit, g, 0.055 + (i % 3) * 0.018, cols[i % cols.length], null, { basic: true, depth: 0.02, outline: i % 2 === 0 });
        items.push({ m, a: i / 12 * PI * 2, y: 0.2 + (i * 0.37 % 1) * 1.9, r: 0.78 + (i % 4) * 0.06, s: 0.6 + (i % 5) * 0.12 });
      }
      const ring = new T.Mesh(kit.geo(new T.RingGeometry(0.3, 0.75, 40)), kit.B('#fff3a0', { transparent: true, opacity: 0.45, depthWrite: false }));
      ring.rotation.x = -PI / 2; ring.position.y = 0.01; g.add(ring); g.userData.ring = ring;
    } else {
      const bm = kit.M('#bfeaff', { transparent: true, opacity: 0.5, depthWrite: false }), hm = kit.B('#ffffff');
      const bg = kit.geo(new T.SphereGeometry(1, 16, 12)), hg = kit.geo(new T.SphereGeometry(0.25, 8, 6));
      const rim = new T.MeshBasicMaterial({ color: new T.Color('#5bb8f0'), side: T.BackSide, transparent: true, opacity: 0.8 }); kit.disposables.push(rim);
      for (let i = 0; i < 11; i++) {
        const m = new T.Mesh(bg, bm); const o = new T.Mesh(bg, rim); o.scale.setScalar(1.07); m.add(o);
        const h = new T.Mesh(hg, hm); h.position.set(-0.4, 0.4, 0.6); m.add(h); g.add(m);
        items.push({ m, a: i * 2.39, y: (i / 11) * 2.4, r: 0.6 + (i % 3) * 0.18, s: 0.06 + (i % 4) * 0.025 });
      }
    }
    return { g, items, id };
  }
  function animAura(A, t) {
    if (A.id === 'sparkle') {
      A.items.forEach((q, i) => {
        const a = q.a + t * 0.9 * (i % 2 ? 1 : -0.7);
        q.m.position.set(Math.sin(a) * q.r, q.y + Math.sin(t * 2 + i) * 0.08, Math.cos(a) * q.r);
        const tw = 0.55 + 0.45 * Math.abs(Math.sin(t * 3 * q.s + i)); q.m.scale.setScalar(tw); q.m.rotation.z = t * 2 + i; q.m.rotation.y = t * 1.3;
      });
      const r = A.g.userData.ring; if (r) r.material.opacity = 0.3 + 0.15 * Math.sin(t * 3);
    } else {
      A.items.forEach((q, i) => {
        const y = (q.y + t * (0.28 + (i % 3) * 0.07)) % 2.5;
        const a = q.a + Math.sin(t * 0.8 + i) * 0.4;
        q.m.position.set(Math.sin(a) * q.r, y, Math.cos(a) * q.r * 0.8 + 0.1);
        const s = q.s * (y > 2.3 ? Math.max(0.01, (2.5 - y) / 0.2) : Math.min(1, y / 0.2 + 0.2)); q.m.scale.setScalar(s);
      });
    }
  }

  // ---------- builder ----------
  function makeKit(T) {
    const disposables = [];
    const grad = (() => {
      const d = new Uint8Array([165, 165, 165, 255, 215, 215, 215, 255, 255, 255, 255, 255]);
      const t = new T.DataTexture(d, 3, 1, T.RGBAFormat); t.minFilter = t.magFilter = T.NearestFilter; t.generateMipmaps = false; t.needsUpdate = true; disposables.push(t); return t;
    })();
    const mats = new Map();
    const M = (color, extra) => {
      const key = color + (extra ? JSON.stringify(Object.keys(extra)) + (extra.map ? extra.map.uuid : '') + (extra.side || '') + (extra.transparent || '') : '');
      if (mats.has(key)) return mats.get(key);
      const m = new T.MeshToonMaterial(Object.assign({ color: new T.Color(color), gradientMap: grad }, extra || {}));
      mats.set(key, m); disposables.push(m); return m;
    };
    const outlineMat = new T.ShaderMaterial({
      uniforms: { color: { value: new T.Color(OUT) }, th: { value: 0.022 } },
      vertexShader: 'uniform float th; void main(){ vec3 p = position + normal * th; gl_Position = projectionMatrix * modelViewMatrix * vec4(p,1.0); }',
      fragmentShader: 'uniform vec3 color; void main(){ gl_FragColor = vec4(color,1.0);\n#include <colorspace_fragment>\n}',
      side: T.BackSide,
    });
    disposables.push(outlineMat);
    const tex = (canvas, repeat) => {
      const t = new T.CanvasTexture(canvas); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4;
      if (repeat) { t.wrapS = t.wrapT = T.RepeatWrapping; }
      disposables.push(t); return t;
    };
    const geo = g => { disposables.push(g); return g; };
    function add(parent, g, mat, pos, opt) {
      opt = opt || {};
      const m = new T.Mesh(g, mat);
      if (pos) m.position.set(pos[0], pos[1], pos[2]);
      if (opt.rot) m.rotation.set(opt.rot[0], opt.rot[1], opt.rot[2]);
      if (opt.scale) { if (typeof opt.scale === 'number') m.scale.setScalar(opt.scale); else m.scale.set(opt.scale[0], opt.scale[1], opt.scale[2]); }
      if (opt.outline !== false) {
        const o = new T.Mesh(g, outlineMat);
        if (opt.th) { o.material = outlineMat.clone(); o.material.uniforms.th.value = opt.th; disposables.push(o.material); }
        m.add(o);
      }
      parent.add(m); return m;
    }
    const basics = new Map();
    const B = (color, extra) => {
      const key = color + (extra ? JSON.stringify(extra) : '');
      if (basics.has(key)) return basics.get(key);
      const m = new T.MeshBasicMaterial(Object.assign({ color: new T.Color(color) }, extra || {})); basics.set(key, m); disposables.push(m); return m;
    };
    const hullMat = new T.MeshBasicMaterial({ color: new T.Color(OUT), side: T.BackSide }); disposables.push(hullMat);
    return { grad, M, B, hullMat, outlineMat, tex, geo, add, disposables };
  }

  const SPH = {};
  function build(T, kit, kind, L, faceCanvas) {
    const { M, tex, geo, add } = kit;
    const root = new T.Group();
    const rig = { root };
    const sib = kind === 'sibling', fr = kind === 'friend';
    const skin = sib ? DEF_OPT.skins[0] : fr ? FRIEND.skin : L.skin;
    const sph = (r, w = 28, h = 20) => geo(new T.SphereGeometry(r, w, h));
    const cap = (r, l, s = 6, rs = 12) => geo(new T.CapsuleGeometry(r, l, s, rs));
    const sk = M(skin);

    if (kind === 'dino') return buildDino(T, kit, faceCanvas, rig);

    // ---- proportions ----
    const P = sib
      ? { R: 0.6, headY: 1.42, hip: 0.4, legL: 0.2, shoulderY: 0.86, shoulderX: 0.31, torsoB: 0.38, torsoT: 0.9, torsoR: 0.31, armL: 0.26 }
      : { R: 0.58, headY: 1.62, hip: 0.5, legL: 0.32, shoulderY: 1.0, shoulderX: 0.34, torsoB: 0.44, torsoT: 1.04, torsoR: 0.33, armL: 0.32 };
    const R = P.R;
    const out = sib ? 'sib' : fr ? 'friend' : L.outfit;
    const main = fr ? FRIEND.dress : L.main;

    // ---- legs + shoes ----
    const legCol = out === 'knight' ? '#9aa3b5' : (out === 'ninja' || out === 'hero') ? main : skin;
    const shoeKind = out === 'bum' ? 'clog' : out === 'sib' ? 'sandal' : out === 'friend' ? 'mary' : 'boot';
    const capeCol = out === 'hero' ? (main === '#3f7cff' ? '#ff4d5e' : '#ffd23f') : dark(main, 0.15);
    const bootCol = out === 'knight' ? '#8a5a2b' : out === 'hero' ? capeCol : out === 'ninja' ? '#3b3350' : dark(main, 0.15);
    const clogTex = shoeKind === 'clog' ? tex(dotsCanvas('#eef3f6', ['#ff6b6b', '#3fa9f5', '#ffd23f', '#5cc54a', '#ff7aa2'], 34, 9)) : null;
    const shoeMat = shoeKind === 'clog' ? M('#ffffff', { map: clogTex }) : shoeKind === 'sandal' ? M('#7fd3ff') : shoeKind === 'mary' ? M('#ff4d5e') : M(bootCol);
    const shoeG = sph(1, 20, 14);
    for (const s of [-1, 1]) {
      const leg = new T.Group(); leg.position.set(s * 0.14 * (sib ? 0.95 : 1), P.hip, 0); root.add(leg);
      add(leg, cap(sib ? 0.09 : 0.095, P.legL, 4, 10), M(legCol), [0, -P.legL / 2 - 0.02, 0]);
      add(leg, shoeG, shoeMat, [0, -P.hip + 0.075, 0.06], { scale: [0.135, 0.085, 0.2] });
      if (shoeKind === 'clog') add(leg, geo(new T.TorusGeometry(0.1, 0.022, 6, 16, PI)), M('#ff7aa2'), [0, -P.hip + 0.12, -0.02], { rot: [0, PI / 2, 0], outline: false });
      if (shoeKind === 'mary') { // white socks + strap
        add(leg, cap(0.102, 0.12, 4, 10), M('#ffffff'), [0, -P.hip + 0.19, 0], { th: 0.014 });
        add(leg, geo(new T.TorusGeometry(0.1, 0.018, 6, 14, PI)), M('#c92f42'), [0, -P.hip + 0.13, 0.03], { rot: [0, PI / 2, 0], outline: false });
      }
      rig[s < 0 ? 'legR' : 'legL'] = leg;
    }

    // ---- torso ----
    const body = new T.Group(); root.add(body); rig.body = body;
    const tb = P.torsoB, tt = P.torsoT, tr = P.torsoR;
    const prof = y => { // radius of torso at height y
      const u = (y - tb) / (tt - tb);
      return tr * (0.98 + 0.06 * Math.sin(u * PI * 0.9)) * (u > 0.72 ? Math.sqrt(Math.max(0.02, 1 - Math.pow((u - 0.72) / 0.28, 2))) * 0.85 + 0.15 * (1 - (u - 0.72) / 0.28) : 1);
    };
    const lathePts = (y0, y1, n, k = 1, close) => {
      const pts = [];
      if (close) pts.push(new T.Vector2(0.001, y0 - 0.02));
      for (let i = 0; i <= n; i++) { const y = y0 + (y1 - y0) * i / n; pts.push(new T.Vector2(Math.max(0.03, prof(y)) * k, y)); }
      return pts;
    };
    const shirtCol = out === 'sib' ? skin : out === 'knight' ? main : main;
    const torso = add(body, geo(new T.LatheGeometry(lathePts(tb, tt + 0.02, 14, 1, true), 28)), M(shirtCol));
    // shorts / pants
    const shortsCol = out === 'bum' ? '#6e8a79' : out === 'sib' ? '#25305a' : out === 'dino' ? dark(main, 0.18) : out === 'knight' ? dark(main, 0.25) : main;
    const shorts = [];
    const sy0 = sib ? 0.25 : 0.36;
    for (let i = 0; i <= 8; i++) { const y = sy0 + (tb + 0.07 - sy0) * i / 8; shorts.push(new T.Vector2(tr * (1.01 - 0.08 * (i / 8)) * (i === 0 ? 0.92 : 1), y)); }
    shorts.unshift(new T.Vector2(0.001, sy0));
    if (fr) { // dress skirt (flared, star pattern) instead of shorts
      const sk = [new T.Vector2(0.001, tb - 0.17), new T.Vector2(tr * 1.5, tb - 0.21)];
      for (let i = 8; i >= 0; i--) { const u = i / 8, y = tb + 0.16 - u * 0.36; sk.push(new T.Vector2(tr * (0.98 + 0.62 * Math.pow(u, 1.3)), y)); }
      const sc = cv(256, 128), sx = sc.getContext('2d'); sx.fillStyle = FRIEND.dress; sx.fillRect(0, 0, 256, 128);
      for (let i = 0; i < 14; i++) { star(sx, 10 + (i * 37) % 246, 22 + ((i * 53) % 86), 9, 4); sx.fillStyle = i % 3 ? '#ffffff' : '#fff3a0'; sx.fill(); }
      const st = tex(sc, true); st.repeat.set(3, 1);
      add(body, geo(new T.LatheGeometry(sk, 30)), M('#ffffff', { map: st }));
      add(body, geo(new T.TorusGeometry(tr * 1.6, 0.035, 6, 32)), M('#ffffff'), [0, tb - 0.2, 0], { rot: [PI / 2, 0, 0] });
    } else add(body, geo(new T.LatheGeometry(shorts, 24)), M(shortsCol));
    // leg holes of shorts: two short cylinders
    if (!fr) for (const s of [-1, 1]) add(body, geo(new T.CylinderGeometry(0.12, 0.13, 0.12, 14)), M(shortsCol), [s * 0.14, sy0 + 0.0, 0]);
    // decal on chest helper
    const chestDecal = (canvas, y0, y1, w) => {
      const g = geo(new T.LatheGeometry(lathePts(y0, y1, 8, 1.012), 12, -w / 2, w));
      add(body, g, M('#ffffff', { map: tex(canvas), transparent: true, alphaTest: 0.05 }), null, { outline: false });
    };

    // ---- arms ----
    const sleeveLong = out === 'dino' || out === 'hero' || out === 'ninja' || out === 'knight';
    const armCol = sleeveLong ? (out === 'knight' ? '#9aa3b5' : main) : skin;
    const handCol = out === 'hero' ? capeCol : skin;
    for (const s of [-1, 1]) {
      const arm = new T.Group(); arm.position.set(s * P.shoulderX, P.shoulderY - 0.05, 0); body.add(arm);
      add(arm, cap(0.075, P.armL, 4, 10), M(armCol), [0, -P.armL / 2 - 0.02, 0]);
      add(arm, sph(0.095, 16, 12), M(handCol), [0, -P.armL - 0.07, 0]);
      if (!sleeveLong && out !== 'sib') add(arm, cap(0.11, 0.08, 4, 12), M(main), [0, -0.06, 0]);
      if (out === 'knight') add(arm, sph(0.14, 16, 12), M('#c9d1dd'), [0, 0.0, 0], { scale: [1, 0.8, 1] });
      rig[s < 0 ? 'armR' : 'armL'] = arm;
    }

    // ---- outfits ----
    if (out === 'bum') {
      chestDecal(crabCanvas(), tb + 0.1, tb + 0.48, 1.5);
      add(body, geo(new T.TorusGeometry(0.13, 0.025, 6, 20)), M(light(main, 0.2)), [0, tt - 0.01, 0.02], { rot: [PI / 2 - 0.15, 0, 0], outline: false });
    } else if (out === 'sib') {
      // tank top with giraffes
      const gt = tex(giraffeCanvas(), true); gt.repeat.set(2, 1);
      add(body, geo(new T.LatheGeometry(lathePts(tb - 0.01, tt - 0.12, 10, 1.03), 28)), M('#ffffff', { map: gt }));
      for (const s of [-1, 1]) add(body, cap(0.05, 0.16, 4, 8), M('#e8b52e'), [s * 0.16, tt - 0.07, 0], { rot: [PI / 2, 0, 0], scale: [1, 1.5, 1.0] });
    } else if (out === 'dino') {
      chestDecal(bellyCanvas(true), tb + 0.06, tb + 0.46, 1.6);
      add(body, cap(0.012, 0.12, 2, 6), M('#ffffff'), [-0.07, tt - 0.12, 0.27], { outline: false });
      add(body, cap(0.012, 0.12, 2, 6), M('#ffffff'), [0.07, tt - 0.12, 0.27], { outline: false });
      // tail
      const tail = new T.Group(); tail.position.set(0, tb + 0.12, -tr + 0.04); body.add(tail); rig.tail = tail;
      add(tail, geo(new T.ConeGeometry(0.17, 0.6, 14, 4)), M(main), [0, -0.02, -0.26], { rot: [-PI / 2 - 0.35, 0, 0] });
      for (let i = 0; i < 3; i++) add(tail, geo(new T.ConeGeometry(0.05, 0.12, 6)), M('#ffd23f'), [0, 0.1 - i * 0.04, -0.12 - i * 0.14], { rot: [-0.4, 0, 0] });
      for (let i = 0; i < 3; i++) add(body, geo(new T.ConeGeometry(0.05, 0.12, 6)), M('#ffd23f'), [0, tt - 0.12 - i * 0.16, -prof(tt - 0.12 - i * 0.16) - 0.02], { rot: [-PI / 2 + 0.2, 0, 0] });
    } else if (out === 'knight') {
      const plate = geo(new T.LatheGeometry(lathePts(tb + 0.06, tt - 0.07, 10, 1.05), 16, -1.0, 2.0));
      add(body, plate, M('#dfe5ee', { side: T.DoubleSide }), null, { outline: false });
      add(body, geo(new T.TorusGeometry(tr * 1.0, 0.04, 8, 28)), M('#8a5a2b'), [0, tb + 0.04, 0], { rot: [PI / 2, 0, 0] });
      add(body, geo(new T.OctahedronGeometry(0.07, 0)), M('#ffd23f'), [0, tt - 0.2, tr * 1.04], { scale: [0.8, 1.2, 0.5] });
    } else if (out === 'hero') {
      chestDecal(starCanvas(), tb + 0.18, tb + 0.48, 1.0);
      add(body, geo(new T.TorusGeometry(tr * 1.0, 0.04, 8, 28)), M('#ffd23f'), [0, tb + 0.04, 0], { rot: [PI / 2, 0, 0] });
    } else if (out === 'friend') {
      add(body, geo(new T.TorusGeometry(0.15, 0.035, 6, 20)), M('#ffffff'), [0, tt - 0.02, 0.02], { rot: [PI / 2 - 0.15, 0, 0] });
      for (const s of [-1, 1]) add(body, sph(0.07, 12, 8), M('#ffffff'), [s * 0.07, tt - 0.07, prof(tt - 0.07) * 0.98], { scale: [1, 0.6, 0.45], rot: [0, 0, s * 0.5] });
      add(body, sph(0.04, 10, 8), M('#ffd23f'), [0, tb + 0.38, prof(tb + 0.38) + 0.01], { scale: [1, 1, 0.5] });
      add(body, sph(0.035, 10, 8), M('#ffd23f'), [0, tb + 0.24, prof(tb + 0.24) + 0.01], { scale: [1, 1, 0.5] });
    } else if (out === 'ninja') {
      const v = geo(new T.LatheGeometry(lathePts(tb + 0.3, tt - 0.02, 6, 1.012), 8, -0.45, 0.9));
      add(body, v, M(light(main, 0.22)), null, { outline: false });
      add(body, geo(new T.TorusGeometry(tr * 1.0, 0.045, 8, 28)), M('#ff4d5e'), [0, tb + 0.06, 0], { rot: [PI / 2, 0, 0] });
      add(body, cap(0.035, 0.14, 2, 8), M('#ff4d5e'), [0.18, tb - 0.04, tr * 0.85], { rot: [0, 0, 0.4] });
    }
    if (L.cape) {
      rig.accCape = buildCape(T, kit, body, L.cape, tt - 0.05, tr);
    } else if (out === 'knight' || out === 'hero') {
      const cape = new T.Group(); cape.position.set(0, tt - 0.06, 0); body.add(cape); rig.cape = cape;
      const cg = geo(new T.CylinderGeometry(tr * 0.85, tr * 1.6, 0.78, 16, 6, true, PI - 1.25, 2.5));
      add(cape, cg, M(capeCol, { side: T.DoubleSide }), [0, -0.38, -0.05], { outline: false });
      add(cape, geo(new T.TorusGeometry(0.17, 0.035, 6, 18)), M(capeCol), [0, 0.02, 0.0], { rot: [PI / 2, 0, 0] });
    }
    if (out === 'knight') { // wooden sword in right hand
      const sw = new T.Group(); sw.position.set(0, -P.armL - 0.07, 0.02); sw.rotation.set(0.35, 0, 0.55); rig.armR.add(sw);
      add(sw, cap(0.045, 0.5, 2, 8), M('#e0a96d'), [0, 0.36, 0], { scale: [1, 1, 0.45] });
      add(sw, cap(0.035, 0.18, 2, 8), M('#8a5a2b'), [0, 0.08, 0], { rot: [0, 0, PI / 2] });
      add(sw, cap(0.03, 0.08, 2, 8), M('#6b4220'), [0, 0.0, 0]);
    }

    // ---- head ----
    const neck = add(body, geo(new T.CylinderGeometry(0.1, 0.11, 0.16, 12)), sk, [0, tt + 0.02, 0], { outline: false });
    const head = new T.Group(); head.position.set(0, P.headY, 0); root.add(head); rig.head = head;
    const hs = new T.Group(); hs.scale.set(1.02, 0.95, 0.96); head.add(hs);
    add(hs, sph(R, 32, 24), sk);
    // face decal
    const fg = geo(new T.SphereGeometry(R * 1.004, 36, 24, PI / 2 - FW / 2, FW, T0, TH));
    const faceTex = tex(faceCanvas);
    const fmat = new T.MeshBasicMaterial({ map: faceTex, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
    kit.disposables.push(fmat);
    add(hs, fg, fmat, null, { outline: false });
    rig.faceTex = faceTex;
    // ears
    if (out !== 'dino') for (const s of [-1, 1]) {
      const e = add(hs, sph(1, 14, 10), sk, [s * R * 0.98, -R * 0.08, -0.02], { scale: [0.07, 0.13, 0.1], th: 0.025 });
      e.rotation.y = s * 0.3;
    }
    // hair
    const hairCol = sib || fr ? DEF_OPT.hairColors[0] : L.hairColor;
    const hairStyle = sib ? 'sib' : fr ? 'pigtails' : (['bum', 'spiky', 'curly', 'side'][L.hair] || 'bum');
    const hatOn = !!L.hat;
    buildHair(T, kit, hs, R, hairStyle, hairCol, skin, hatOn);

    // headwear
    if (out === 'dino') {
      const hood = shellGeo(T, R, 36, 26, (x, y, z) => {
        const f = (y * -0.25 + z * 0.97);
        const r = 1.2 + 0.04 * Math.max(0, y);
        const k = Math.max(smooth(0.66, 0.74, f), smooth(-0.5, -0.6, y));
        return r + (0.9 - r) * k;
      });
      geo(hood);
      add(hs, hood, M(main));
      const spk = geo(new T.ConeGeometry(0.09, 0.24, 8));
      for (let i = 0; i < 7; i++) {
        if (hatOn && i > 0 && i < 6) continue;
        const a = -1.26 + i * 0.42, rr = R * (1.2 + 0.04 * Math.cos(a)) + 0.06;
        add(hs, spk, M('#ffd23f'), [Math.sin(a) * rr, Math.cos(a) * rr, -0.06], { rot: [0, 0, -a], scale: i === 3 ? 1.1 : 0.9 });
      }
      for (let i = 0; i < 3; i++) { const a = 0.5 + i * 0.45, rr = R * 1.24 + 0.05; add(hs, spk, M('#ffd23f'), [0, Math.cos(a) * rr, -Math.sin(a) * rr], { rot: [-a, 0, 0], scale: 0.8 }); }
      for (const s of [-1, 1]) {
        const ex = s * 0.2, ey = R * 1.0, ez = R * 0.62;
        add(hs, sph(0.085, 14, 10), M('#ffffff'), [ex, ey, ez]);
        add(hs, sph(0.042, 10, 8), M(OUT), [ex, ey + 0.01, ez + 0.06], { outline: false });
      }
    }
    if (out === 'ninja') {
      add(hs, geo(new T.TorusGeometry(R * 1.04, 0.055, 8, 40)), M('#ff4d5e'), [0, R * 0.36, 0], { rot: [PI / 2 + 0.12, 0, 0], scale: [1, 1, 1] });
      add(hs, sph(0.04, 8, 6), M('#ffffff'), [0, R * 0.42, R * 0.98], { outline: false });
      for (const s of [-1, 1]) add(hs, cap(0.045, 0.24, 2, 8), M('#ff4d5e'), [0.18 + s * 0.06, R * 0.2, -R * 1.02], { rot: [0.5, 0, 0.5 + s * 0.35], scale: [1, 1, 0.5] });
    }
    if (fr) { // two bouncy pigtails with pink bows
      rig.pigtails = [];
      for (const s of [-1, 1]) {
        const pg = new T.Group(); pg.position.set(s * R * 1.0, R * 0.38, -R * 0.25); hs.add(pg); rig.pigtails.push(pg);
        add(pg, sph(0.15, 16, 12), M(hairCol), [s * 0.17, -0.14, -0.02], { scale: [0.95, 1.25, 0.95] });
        add(pg, sph(0.1, 12, 10), M(hairCol), [s * 0.23, -0.36, -0.02], { scale: [0.85, 1.2, 0.85] });
        const bw = new T.Group(); bw.position.set(s * 0.02, 0.02, 0.02); pg.add(bw);
        for (const k of [-1, 1]) add(bw, geo(new T.ConeGeometry(0.075, 0.15, 10)), M('#ff7aa2'), [k * 0.07, 0, 0], { rot: [0, 0, k * PI / 2], scale: [1, 1, 0.55], th: 0.014 });
        add(bw, sph(0.04, 10, 8), M('#ff4d8a'), [0, 0, 0.01], { th: 0.012 });
      }
    }
    rig.neck = neck;
    rig.dims = { height: sib ? 2.0 : 2.25, center: sib ? 0.98 : 1.1, width: (out === 'knight' || out === 'dino') ? 1.75 : fr ? 1.98 : 1.55 };
    {
      if (L.hat) {
        const hg = buildHat(T, kit, hs, L.hat);
        const k = out === 'dino' ? 1.14 : hairStyle === 'curly' ? 1.08 : hairStyle === 'spiky' ? 1.04 : sib ? 1.06 : 1;
        hg.scale.multiplyScalar(k); hg.position.y *= k; if (out === 'dino') hg.position.y += 0.03;
        const extra = L.hat === 'wizard' ? 0.5 : L.hat === 'crown' ? 0.3 : 0.2;
        rig.dims.height += extra; rig.dims.center += extra * 0.45;
      }
      if (L.pet || L.aura) { rig.extra = new T.Group(); }
      if (L.pet) {
        const pv = new T.Group(); rig.extra.add(pv); rig.petPivot = pv;
        const pet = buildPet(T, kit, L.pet); pet.g.position.set(0.62, 0, 0.5); pet.g.rotation.y = -0.45; pet.g.scale.setScalar(0.9); pv.add(pet.g); rig.pet = pet;
        rig.dims.width = Math.max(rig.dims.width, 2.0);
      }
      if (L.aura) { rig.aura = buildAura(T, kit, L.aura); rig.extra.add(rig.aura.g); rig.dims.width = Math.max(rig.dims.width, 1.85); }
    }
    weldRig(T, kit, rig);
    return rig;
  }

  function shellGeo(T, R, w, h, rf) {
    const g = new T.SphereGeometry(1, w, h);
    g.rotateY(-PI / 2); // seam to back
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      const r = rf(x, y, z) * R;
      p.setXYZ(i, x * r, y * r, z * r);
    }
    g.computeVertexNormals();
    return g;
  }

  // sphere shell whose lower edge follows the hairline c(a) exactly (no stair steps)
  function hairShell(T, R, w, h, cutFn, rOut, rIn) {
    const g = new T.SphereGeometry(1, w, h);
    g.rotateY(-PI / 2);
    const p = g.attributes.position;
    for (let ix = 0; ix <= w; ix++) {
      let below = 0;
      for (let iy = 0; iy <= h; iy++) {
        const i = iy * (w + 1) + ix;
        let x = p.getX(i), y = p.getY(i), z = p.getZ(i);
        const a = Math.atan2(x, z), c = cutFn(a);
        let r;
        if (y >= c) r = rOut(x, y, z, a);
        else {
          const q = Math.sqrt(Math.max(0, 1 - c * c)), hl = Math.hypot(x, z) > 1e-6 ? 1 / Math.hypot(x, z) : 0;
          const nx = hl ? x * hl : Math.sin(a), nz = hl ? z * hl : Math.cos(a);
          x = nx * q; z = nz * q; y = c;
          r = below === 0 ? rOut(x, y, z, a) : rIn;
          below++;
        }
        p.setXYZ(i, x * r * R, y * r * R, z * r * R);
      }
    }
    g.computeVertexNormals();
    return g;
  }

  function buildHair(T, kit, hs, R, style, col, skin, hatOn) {
    const { M, geo, add } = kit;
    const hm = M(col);
    const tri = v => 1 - Math.abs((((v % 1) + 1) % 1) - 0.5) * 2; // 0..1 sawtooth
    // cut(a): hairline height (unit sphere y) by azimuth a (0 front, ±PI back)
    let cut, puff = 0.07, base = 1.07;
    if (style === 'bum') {
      cut = (a, x) => { const A = Math.abs(a); const f = 0.36 - 0.025 * tri(a * 9); return A < 0.95 ? f : A < 1.45 ? f + (0.1 - f) * smooth(0.95, 1.45, A) : 0.1 + (-0.2 - 0.1) * smooth(1.45, PI, A); };
      base = 1.06; puff = 0.08;
    } else if (style === 'sib') {
      cut = (a) => { const A = Math.abs(a); const f = 0.33 - 0.1 * Math.pow(tri(a * 4.5 + 0.3), 2.2) - 0.03 * Math.sin(a * 13); return A < 1.0 ? f : A < 1.5 ? f + (0.0 - f) * smooth(1.0, 1.5, A) : 0.0 + (-0.45) * smooth(1.5, PI, A); };
      base = 1.07; puff = 0.09;
    } else if (style === 'pigtails') {
      cut = (a) => { const A = Math.abs(a); const f = 0.3 - 0.07 * Math.pow(tri(a * 5 + 0.5), 1.5); return A < 1.0 ? f : A < 1.5 ? f + (-0.1 - f) * smooth(1.0, 1.5, A) : -0.1 + (-0.45) * smooth(1.5, PI, A); };
      base = 1.07; puff = 0.08;
    } else if (style === 'spiky') {
      cut = (a) => { const A = Math.abs(a); return A < 1.4 ? 0.4 - 0.12 * tri(a * 6) : 0.4 + (-0.25 - 0.4) * smooth(1.4, PI, A); };
    } else if (style === 'side') {
      cut = (a) => { const A = Math.abs(a); const f = a > 0 ? 0.42 - 0.12 * smooth(0, 0.9, a) : 0.46; return A < 1.4 ? f : f + (-0.3 - f) * smooth(1.4, PI, A); };
    } else { // curly
      cut = (a) => { const A = Math.abs(a); return A < 1.3 ? 0.36 - 0.06 * tri(a * 7) : 0.36 + (-0.3 - 0.36) * smooth(1.3, PI, A); };
      puff = 0.12; base = 1.1;
    }
    const g = hairShell(T, R, 56, 30, a => cut(a), (x, y, z, a) => {
      let r = base + puff * Math.max(0, y);
      if (style === 'curly') r += 0.05 * Math.sin(a * 9) * Math.sin(y * 9);
      if (style === 'sib') r += 0.02 * Math.sin(a * 11 + y * 6);
      return r;
    }, 0.94);
    add(hs, geo(g), hm);
    if (style !== 'curly') { // anime-style shine arc on the front-top of the hair
      const sh = M(mix(col, '#ffffff', col === '#1e1a28' ? 0.3 : 0.35));
      for (const [y0, len, w] of [[0.62, 1.0, 0.016], [0.72, 0.6, 0.013]]) {
        const tg = geo(new T.TorusGeometry(1, w, 4, 18, len)); tg.rotateZ(PI / 2 - len / 2); tg.rotateX(PI / 2);
        const rh = (base + puff * y0 + 0.012) * Math.sqrt(1 - y0 * y0);
        add(hs, tg, sh, [0, R * y0 * (base + puff * y0 + 0.012), 0], { scale: [R * rh, R * rh, R * rh], outline: false });
      }
    }
    if (hatOn) style = style === 'bum' ? 'bumflat' : style + 'flat';
    if (style === 'bumflat') { const g2 = hairShell(T, R, 48, 24, a => { a = Math.abs(a); return a < 1.15 ? 0.6 : a < 1.4 ? 0.6 + (-0.02 - 0.6) * smooth(1.15, 1.4, a) : a < 1.6 ? -0.02 : -0.02 + (-0.62 + 0.02) * smooth(1.6, PI, a); }, () => 1.025, 0.95); add(hs, geo(g2), M(mix(col, skin, 0.25)), null, { th: 0.016 }); }
    if (style === 'bum') { // short buzzed sides & back, a bit lighter
      const g2 = hairShell(T, R, 48, 24, a => { a = Math.abs(a); return a < 1.15 ? 0.6 : a < 1.4 ? 0.6 + (-0.02 - 0.6) * smooth(1.15, 1.4, a) : a < 1.6 ? -0.02 : -0.02 + (-0.62 + 0.02) * smooth(1.6, PI, a); }, () => 1.025, 0.95);
      add(hs, geo(g2), M(mix(col, skin, 0.25)), null, { th: 0.016 });
      // small tuft on the crown
      for (const [x, z, rz, rx, s] of [[-0.06, -0.1, 0.35, -0.3, 1], [0.04, -0.14, -0.25, -0.4, 0.9], [0.0, -0.02, 0.05, -0.15, 1.1]]) {
        add(hs, geo(new T.ConeGeometry(0.055 * s, 0.2 * s, 8)), hm, [x, R * 1.12 + 0.04 * s, z], { rot: [rx, 0, rz] });
      }
    } else if (style === 'sib') {
      const t1 = add(hs, geo(new T.ConeGeometry(0.06, 0.24, 8)), hm, [0.05, R * 1.17, 0.0], { rot: [0.25, 0, -0.45] });
      add(hs, geo(new T.ConeGeometry(0.045, 0.16, 8)), hm, [-0.06, R * 1.14, -0.05], { rot: [-0.2, 0, 0.5] });
    } else if (style === 'spiky') {
      for (let i = 0; i < 7; i++) { const a = -0.9 + i * 0.3; add(hs, geo(new T.ConeGeometry(0.09, 0.32, 8)), hm, [Math.sin(a) * R * 0.75, R * 1.0, Math.cos(a) * R * 0.1 - 0.05], { rot: [-0.2, 0, -a * 0.9] }); }
    } else if (style === 'curly') {
      for (let i = 0; i < 9; i++) { const a = i / 9 * PI * 2; add(hs, geo(new T.SphereGeometry(0.15, 12, 8)), hm, [Math.sin(a) * R * 0.62, R * 0.95, Math.cos(a) * R * 0.5]); }
    }
  }

  function buildDino(T, kit, faceCanvas, rig) {
    const { M, tex, geo, add } = kit;
    const root = rig.root;
    const g = '#6fcf5a', sp = '#ffd23f';
    const skinTex = tex(dotsCanvas(g, [sp], 22, 4.5));
    const gm = M('#ffffff', { map: skinTex }), gpl = M(g);
    const body = new T.Group(); root.add(body); rig.body = body;
    add(body, geo(new T.SphereGeometry(0.5, 32, 22)), gm, [0, 0.62, 0], { scale: [1, 1.05, 0.92] });
    const bg = geo(new T.SphereGeometry(0.505, 16, 12, PI / 2 - 0.75, 1.5, 0.35 * PI, 0.5 * PI));
    add(body, bg, M('#ffffff', { map: tex(bellyCanvas(true)), transparent: true, alphaTest: 0.05 }), [0, 0.62, 0], { scale: [1, 1.05, 0.92], outline: false });
    for (const s of [-1, 1]) {
      const leg = new T.Group(); leg.position.set(s * 0.2, 0.2, 0.02); root.add(leg);
      add(leg, geo(new T.CapsuleGeometry(0.12, 0.12, 4, 12)), gpl, [0, -0.06, 0]);
      add(leg, geo(new T.SphereGeometry(1, 16, 10)), gpl, [0, -0.15, 0.06], { scale: [0.15, 0.08, 0.2] });
      for (const c of [-1, 0, 1]) add(leg, geo(new T.SphereGeometry(0.03, 8, 6)), M('#ffffff'), [c * 0.06, -0.15, 0.25], { outline: false });
      rig[s < 0 ? 'legR' : 'legL'] = leg;
      const arm = new T.Group(); arm.position.set(s * 0.46, 0.82, 0.12); body.add(arm);
      add(arm, geo(new T.CapsuleGeometry(0.07, 0.16, 4, 10)), gpl, [0, -0.1, 0]);
      rig[s < 0 ? 'armR' : 'armL'] = arm;
    }
    const tail = new T.Group(); tail.position.set(0, 0.42, -0.36); body.add(tail); rig.tail = tail;
    add(tail, geo(new T.ConeGeometry(0.2, 0.7, 14, 4)), gpl, [0.0, 0.0, -0.3], { rot: [-PI / 2 - 0.4, 0, 0] });
    for (let i = 0; i < 3; i++) add(tail, geo(new T.ConeGeometry(0.05, 0.12, 6)), M(sp), [0, 0.12 - i * 0.05, -0.14 - i * 0.16], { rot: [-0.4, 0, 0] });
    const head = new T.Group(); head.position.set(0, 1.38, 0); root.add(head); rig.head = head;
    const hs = new T.Group(); hs.scale.set(1.1, 0.92, 0.95); head.add(hs);
    const R = 0.56;
    const headTex = tex(dotsCanvas(g, [sp], 9, 4.5, 10, 40)); add(hs, geo(new T.SphereGeometry(R, 32, 24)), M('#ffffff', { map: headTex }));
    const fg = geo(new T.SphereGeometry(R * 1.004, 36, 24, PI / 2 - FW / 2, FW, T0, TH));
    const faceTex = tex(faceCanvas); rig.faceTex = faceTex;
    const fm = new T.MeshBasicMaterial({ map: faceTex, transparent: true, depthWrite: false }); kit.disposables.push(fm);
    add(hs, fg, fm, null, { outline: false });
    const spk = geo(new T.ConeGeometry(0.075, 0.2, 8));
    for (let i = 0; i < 5; i++) { const a = -0.84 + i * 0.42; add(hs, spk, M(sp), [Math.sin(a) * R * 1.02, Math.cos(a) * R * 1.02, -0.08], { rot: [0, 0, -a] }); }
    for (let i = 0; i < 3; i++) { const a = 0.6 + i * 0.45; add(hs, spk, M(sp), [0, Math.cos(a) * R * 1.02, -Math.sin(a) * R * 1.02], { rot: [-a, 0, 0], scale: 0.85 }); }
    for (let i = 0; i < 3; i++) add(body, geo(new T.ConeGeometry(0.06, 0.15, 6)), M(sp), [0, 0.9 - i * 0.2, -0.44 + i * 0.02], { rot: [-PI / 2 + 0.5, 0, 0] });
    rig.dims = { height: 1.95, center: 0.92, width: 1.8 };
    weldRig(T, kit, rig);
    return rig;
  }

  // ---------- gộp hình ----------
  // Mỗi khớp động (đầu, tay, chân, đuôi...) gộp các mảnh đứng yên thành một hình da màu (màu ghi vào đỉnh) và một hình viền.
  // Hình vẽ ra giống hệt lúc chưa gộp, mà số draw call còn chừng một phần ba. Mảnh có ảnh dán hoặc trong suốt thì để riêng.
  function weld(T, kit, joints) {
    const J = new Set(joints.filter(Boolean)), v = new T.Vector3(), nm = new T.Matrix3();
    const flat = (type, side, glow) => {
      const k = 'weld' + type + side + (glow ? 'glow' : ''); if (kit[k]) return kit[k];
      const m = type === 'toon' ? new T.MeshToonMaterial({ vertexColors: true, gradientMap: kit.grad, side }) : new T.MeshBasicMaterial({ vertexColors: true, side });
      if (glow) { m.emissive.set('#ffffff'); m.emissiveIntensity = 0; kit.glow = m; }      // userData.glow: phần chớp sáng khi trúng đòn (Quái Mây)
      kit.disposables.push(m); return (kit[k] = m);
    };
    for (const joint of J) {
      const B = new Map(), gone = [];
      const walk = (o, mx) => {
        for (const c of o.children) {
          if (J.has(c)) continue;
          c.updateMatrix(); const m = new T.Matrix4().multiplyMatrices(mx, c.matrix);
          const a = c.isMesh && c.material;
          if (a && c.visible && !a.map && !a.transparent && (a.isShaderMaterial || a.isMeshToonMaterial || a.isMeshBasicMaterial)) {
            const hull = a.isShaderMaterial || a === kit.hullMat, key = hull ? 'hull' : (a.isMeshToonMaterial ? 'toon' : 'basic') + a.side + !!a.userData.glow;
            if (!B.has(key)) B.set(key, { mat: hull ? kit.hullMat : flat(a.isMeshToonMaterial ? 'toon' : 'basic', a.side, a.userData.glow), hull, list: [] });
            B.get(key).list.push([c, m, a.isShaderMaterial ? a.uniforms.th.value : 0]); gone.push(c);
          }
          walk(c, m);
        }
      };
      walk(joint, new T.Matrix4());
      for (const b of B.values()) {
        let nv = 0, ni = 0;
        for (const [c] of b.list) { const g = c.geometry; nv += g.attributes.position.count; ni += g.index ? g.index.count : g.attributes.position.count; }
        const P = new Float32Array(nv * 3), N = b.hull ? null : new Float32Array(nv * 3), C = b.hull ? null : new Float32Array(nv * 3), I = nv > 65535 ? new Uint32Array(ni) : new Uint16Array(ni);
        let q = 0, qi = 0;
        for (const [c, m, th] of b.list) {
          const g = c.geometry, p = g.attributes.position, n = g.attributes.normal, col = c.material.color, at = q;
          nm.getNormalMatrix(m);
          for (let i = 0; i < p.count; i++, q++) {
            v.set(p.getX(i) + (th ? n.getX(i) * th : 0), p.getY(i) + (th ? n.getY(i) * th : 0), p.getZ(i) + (th ? n.getZ(i) * th : 0)).applyMatrix4(m).toArray(P, q * 3);
            if (N) { v.fromBufferAttribute(n, i).applyMatrix3(nm).normalize().toArray(N, q * 3); col.toArray(C, q * 3); }
          }
          if (g.index) for (let i = 0; i < g.index.count; i++) I[qi++] = at + g.index.getX(i); else for (let i = 0; i < p.count; i++) I[qi++] = at + i;
        }
        const g = kit.geo(new T.BufferGeometry());
        g.setAttribute('position', new T.BufferAttribute(P, 3)); if (N) { g.setAttribute('normal', new T.BufferAttribute(N, 3)); g.setAttribute('color', new T.BufferAttribute(C, 3)); }
        g.setIndex(new T.BufferAttribute(I, 1));
        const w = new T.Mesh(g, b.mat); w.userData.weld = true; joint.add(w);
      }
      // mảnh đã gộp mà còn mang mảnh khác (có ảnh dán) thì chỉ thôi vẽ nó, không gỡ
      for (const c of gone) { let keep = false; c.traverse(o => { if (o !== c && (J.has(o) || (o.isMesh && !gone.includes(o)))) keep = true; }); if (keep) c.layers.disableAll(); else c.parent && c.parent.remove(c); }
    }
  }
  function weldRig(T, kit, r) {
    weld(T, kit, [r.root, r.legL, r.legR, r.armL, r.armR, r.head, r.tail, r.cape, r.accCape && r.accCape.g, ...(r.pigtails || [])]);
    if (r.pet) weld(T, kit, petJoints(r.pet));
  }
  const petJoints = p => [p.g, p.body, p.head, p.tail, ...(p.ears || []), ...(p.wings || [])];

  // ---------- kho WebGL ----------
  // Tablet chỉ giữ được vài WebGL context và dịch shader rất chậm: nhân vật bị ẩn hoặc bị huỷ thì trả renderer vào kho, nhân vật sau lấy dùng lại,
  // shader đã dịch vẫn còn (vật liệu cũ chỉ bị huỷ sau khi hình mới vẽ khung đầu).
  const pool = [], mounts = new Set(), POOL_MAX = 3; let seq = 0;
  function kill(s) { (s.old || []).forEach(d => d.dispose()); s.r.dispose(); try { s.r.forceContextLoss(); } catch (e) { } }
  function takeGL() {
    const T = window.THREE;
    if (!pool.length) for (const m of mounts) m.yieldGL();          // nhân vật ở màn đang ẩn nhường chỗ
    while (pool.length) { const s = pool.pop(); if (!s.r.getContext().isContextLost()) return s; kill(s); }
    const r = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' }); r.debug.checkShaderErrors = false; // khỏi đợi card đồ hoạ báo lỗi từng shader
    return { r, old: [] };
  }
  // disposables: mọi thứ của hình vừa dùng; ảnh và hình bỏ ngay, vật liệu giữ lại để shader còn đó
  function giveGL(s, disposables) {
    const cv = s.r.domElement; if (cv.parentNode) cv.parentNode.removeChild(cv);
    s.old = s.old.concat(shed(disposables));
    s.r.renderLists.dispose(); s.r.setPixelRatio(1); s.r.setSize(1, 1, false);
    if (pool.length >= POOL_MAX || s.r.getContext().isContextLost()) kill(s); else pool.push(s);
  }
  function shed(list) { const mats = []; for (const d of list || []) if (d && d.dispose) { if (d.isMaterial) mats.push(d); else d.dispose(); } return mats; }
  function settle(s) { if (s.old.length) { s.old.forEach(d => d.dispose()); s.old = []; } }   // gọi sau khung vẽ đầu của hình mới

  // ---------- mount ----------
  function mount(container, opts) {
    opts = Object.assign({ kind: 'hero', mood: 'happy', anim: 'idle', spin: false, transparent: true }, opts || {});
    // Bean đang chơi thì nhân vật chính là Bean, người giúp là Bum. raw: giữ nguyên kind
    if (!opts.raw && window.G && G.KID === 'bean') opts.kind = { hero: 'sibling', sibling: 'hero' }[opts.kind] || opts.kind;
    opts.raw = true;
    const api = { setLook() { }, setMood() { }, play() { }, dispose() { }, _pending: [] };
    const T = window.THREE;
    if (!T) { // queue until THREE arrives
      let dead = false;
      const st = { look: opts.look, mood: opts.mood, anim: opts.anim };
      api.setLook = l => { st.look = l; }; api.setMood = m => { st.mood = m; }; api.play = a => { st.anim = a; };
      api.dispose = () => { dead = true; };
      const t = setInterval(() => {
        if (dead) return clearInterval(t);
        if (window.THREE) { clearInterval(t); const real = mount(container, Object.assign({}, opts, st)); Object.assign(api, real); }
      }, 50);
      return api;
    }
    let kind = opts.kind === 'sibling' || opts.kind === 'dino' || opts.kind === 'friend' ? opts.kind : 'hero';
    let look = resolveLook(opts.look), mood = opts.mood, anim = opts.anim;
    if (getComputedStyle(container).position === 'static') container.style.position = 'relative';
    let gl = null, res = 1, prNow = 0;                              // gl: renderer đang mượn của kho, null khi màn bị ẩn
    const scene = new T.Scene();
    const camera = new T.PerspectiveCamera(26, 1, 0.1, 50);
    scene.add(new T.HemisphereLight(0xffffff, 0xb8a6d9, 1.5));
    const dl = new T.DirectionalLight(0xffffff, 1.9); dl.position.set(2.5, 4, 5); scene.add(dl);
    const fill = new T.DirectionalLight(0xffe8d0, 0.5); fill.position.set(-4, 1, 2); scene.add(fill);

    let kit = null, rig = null, img = null;
    const faceCanvas = cv(FCW, FCH), fctx = faceCanvas.getContext('2d');
    let blink = false;
    function redrawFace() {
      drawFace(fctx, { mood, blink, kind, skin: kind === 'sibling' ? DEF_OPT.skins[0] : kind === 'friend' ? FRIEND.skin : look.skin, img: kind === 'hero' ? img : null });
      if (rig && rig.faceTex) rig.faceTex.needsUpdate = true;
    }
    function rebuild() {
      if (rig) { scene.remove(rig.root); if (rig.extra) scene.remove(rig.extra); }
      if (kit) { const mats = shed(kit.disposables); if (gl) gl.old.push(...mats); else mats.forEach(d => d.dispose()); }
      kit = makeKit(T);
      if (kind === 'hero' && look.faceImg) {
        if (!img || img._src !== look.faceImg) { img = new Image(); img._src = look.faceImg; img.onload = () => redrawFace(); img.src = look.faceImg; }
      } else img = null;
      redrawFace();
      const lk = opts.acc === false ? Object.assign({}, look, { hat: null, cape: null, pet: null, aura: null }) : look;
      rig = build(T, kit, kind, lk, faceCanvas);
      scene.add(rig.root); if (rig.extra) scene.add(rig.extra);
      lively = !!(rig.extra || rig.tail || rig.cape || rig.accCape || rig.pigtails);
      fit(); wake();
    }
    function fit() {
      const w = container.clientWidth || 300, h = container.clientHeight || 300;
      if (gl) { prNow = Math.min(2, window.devicePixelRatio || 1) * res; gl.r.setPixelRatio(prNow); gl.r.setSize(w, h, false); }
      camera.aspect = w / h;
      const H = (rig ? rig.dims.height : 2.2) * 1.08, W = rig ? rig.dims.width : 1.6;
      const vf = 2 * Math.tan(camera.fov * PI / 360);
      const d = Math.max(H / vf, W / (vf * camera.aspect)) * (+opts.zoom || 1);
      const cy = rig ? rig.dims.center : 1.1;
      camera.position.set(0, cy + 0.25, d); camera.lookAt(0, cy, 0);
      camera.updateProjectionMatrix();
    }

    // drag to rotate
    let drag = null, yaw = 0, turn = 0, face = +opts.face || 0, faceCur = face;
    const onDown = e => { drag = { x: e.clientX, y0: yaw }; wake(); try { e.currentTarget.setPointerCapture(e.pointerId); } catch (e2) { } };
    const onMove = e => { if (drag) yaw = drag.y0 + (e.clientX - drag.x) * 0.012; };
    const onUp = () => { drag = null; };
    const EV = [['pointerdown', onDown], ['pointermove', onMove], ['pointerup', onUp], ['pointercancel', onUp]];
    function openGL() {
      gl = takeGL(); const cvs = gl.r.domElement;
      gl.r.setClearColor(opts.transparent === false ? 0xfffaf0 : 0x000000, opts.transparent === false ? 1 : 0);
      cvs.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;display:block;touch-action:none'; cvs.className = '';
      EV.forEach(([k, f]) => cvs.addEventListener(k, f));
      container.appendChild(cvs); if (rig) fit();
    }
    function closeGL() {
      if (!gl) return;
      const s = gl; gl = null; drag = null; EV.forEach(([k, f]) => s.r.domElement.removeEventListener(k, f));
      giveGL(s, kit && kit.disposables);                            // hình vẫn còn trong máy, lúc hiện lại three tự đưa lên card
    }

    let t0 = performance.now(), last = t0, animStart = 0, nextBlink = 1.5 + Math.random() * 2, blinkEnd = 0, raf = 0, alive = true;
    let lively = false, paused = false, awakeT = 0, awakeN = 0, drawn = 0, calm = false; const slot = seq++ % 3;
    function pose(t, dt) {
      const r = rig; if (!r) return;
      const ta = t - animStart;
      let y = 0, rotY = 0, aL = 0.22, aR = 0.22, aLx = 0, aRx = 0, lL = 0, lR = 0, hT = 0, hN = 0, sq = 1;
      const isDino = kind === 'dino';
      if (anim === 'wave') {
        y = Math.abs(Math.sin(t * 2.2)) * 0.02;
        aL = 2.5 + Math.sin(t * 9) * 0.35; aLx = -0.2; aR = 0.2 + Math.sin(t * 2) * 0.05;
        hT = 0.12 + Math.sin(t * 4.5) * 0.04;
      } else if (anim === 'cheer') {
        const ph = (ta % 0.9) / 0.9, jump = Math.max(0, Math.sin(ph * PI * 1.25));
        y = jump * 0.32; sq = ph > 0.8 ? 1 - 0.07 * Math.sin((ph - 0.8) / 0.2 * PI) : 1;
        aL = aR = 2.6 + Math.sin(t * 14) * 0.15; lL = lR = -jump * 0.35; hN = -0.1;
      } else if (anim === 'walk') {
        const s = Math.sin(t * 7);
        y = Math.abs(Math.cos(t * 7)) * 0.05; lL = s * 0.55; lR = -s * 0.55; aLx = -s * 0.6; aRx = s * 0.6; aL = aR = 0.15; hT = s * 0.04;
      } else if (anim === 'yawn') {
        const ph = (ta % 3.2) / 3.2, k = Math.sin(Math.min(1, ph / 0.7) * PI);
        y = k * 0.04; sq = 1 + k * 0.05; aL = aR = 0.25 + k * 2.4; aLx = aRx = -k * 0.3; hN = -k * 0.22; hT = Math.sin(t * 0.8) * 0.05;
      } else if (anim === 'spin') {
        const dur = 1.2, cyc = 2.6, ph = ta % cyc;
        const k = Math.min(1, ph / dur), e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        rotY = e * PI * 2; y = Math.sin(k * PI) * 0.18; aL = aR = 0.22 + Math.sin(k * PI) * 1.4;
      } else { // idle
        y = Math.sin(t * 2.4) * 0.015 + 0.015; sq = 1 + Math.sin(t * 2.4) * 0.012;
        aL = 0.22 + Math.sin(t * 1.6) * 0.06; aR = 0.22 + Math.sin(t * 1.6 + 1) * 0.06; hT = Math.sin(t * 0.9) * 0.06;
      }
      if (isDino) { aL *= 0.7; aR *= 0.7; }
      r.root.position.y = y;
      r.root.scale.set(1 / Math.sqrt(sq), sq, 1 / Math.sqrt(sq));
      if (r.armL) { r.armL.rotation.z = aL; r.armL.rotation.x = aLx; }
      if (r.armR) { r.armR.rotation.z = -aR; r.armR.rotation.x = aRx; }
      if (r.legL) r.legL.rotation.x = lL; if (r.legR) r.legR.rotation.x = lR;
      if (r.head) { r.head.rotation.z = hT; r.head.rotation.x = hN; }
      if (r.tail) r.tail.rotation.y = Math.sin(t * 3) * 0.3;
      if (r.pigtails) { const bo = anim === 'cheer' || anim === 'walk' || anim === 'spin' ? 0.35 : 0.1; r.pigtails.forEach((p, i) => { p.rotation.z = (i ? 1 : -1) * (0.08 + Math.sin(t * (bo > 0.2 ? 9 : 2.6) + i) * bo); p.rotation.x = Math.sin(t * 2 + i) * 0.05; }); }
      if (r.cape) r.cape.rotation.x = -0.05 - (anim === 'cheer' || anim === 'walk' || anim === 'spin' ? 0.25 + Math.sin(t * 8) * 0.06 : Math.sin(t * 1.5) * 0.03);
      if (opts.spin && !drag) turn += dt * 0.7;
      else if (!drag) { yaw *= Math.pow(0.04, dt); turn = turn % (PI * 2); turn += ((turn > PI ? PI * 2 : 0) - turn) * (1 - Math.pow(0.05, dt)); }
      faceCur += (face - faceCur) * (1 - Math.pow(0.02, dt));
      r.root.rotation.y = rotY + yaw + turn + faceCur;
      // accessories
      const moving = anim === 'cheer' || anim === 'walk' || anim === 'spin';
      if (r.accCape) { r.accCape.g.rotation.x = moving ? 0.32 + Math.sin(t * 8) * 0.07 : 0.05 + Math.sin(t * 1.5) * 0.03; flutterCape(r.accCape, t, moving ? 0.1 : 0.035); }
      if (r.petPivot) { r.petPivot.rotation.y = yaw + turn + faceCur; animPet(r.pet, t, anim); }
      if (r.aura) animAura(r.aura, t);
      // blink
      if (t > nextBlink && !blink) { blink = true; blinkEnd = t + 0.12; redrawFace(); }
      if (blink && t > blinkEnd) { blink = false; nextBlink = t + 2 + Math.random() * 3; redrawFace(); }
    }
    const shown = () => container.isConnected && container.getClientRects().length > 0;
    function run() { if (alive && !paused && !raf) raf = requestAnimationFrame(loop); }
    function wake() { awakeT = performance.now() + 500; awakeN = 8; run(); }          // vừa đổi mặt, đổi đồ, đổi động tác: vẽ đủ nhịp một lúc
    // đứng thở thì 20 khung/giây là đủ (có thú cưng, đuôi, áo choàng thì 30), đang cử động thì vẽ hết nhịp
    function pace(now) {
      if (now < awakeT || awakeN > 0 || drag || opts.spin || Math.abs(yaw) + Math.abs(turn) + Math.abs(face - faceCur) > 0.004) return 0;
      return anim === 'idle' ? (lively ? 33.3 : 50) : anim === 'wave' || anim === 'yawn' ? 33.3 : 0;
    }
    function draw(now) {
      const dt = Math.min(0.06, (now - last) / 1000); last = drawn = now;
      pose((now - t0) / 1000, dt);
      if (Math.abs(Math.min(2, window.devicePixelRatio || 1) * res - prNow) > 0.01) fit();
      gl.r.render(scene, camera); settle(gl);
    }
    function loop(now) {
      raf = 0; if (!alive || paused) return;
      if (!shown()) { last = now; return; }                         // màn bị ẩn: ngừng hẳn, ResizeObserver gọi lại lúc màn hiện ra
      raf = requestAnimationFrame(loop);
      if (document.hidden) return;
      if (!gl) openGL();
      const p = pace(now); if (awakeN > 0) awakeN--;
      if (p) { if (!calm) { calm = true; drawn += slot * 16.7; } if (now - drawn < p - 5) return; } else calm = false;   // mỗi nhân vật lệch nhau một khung cho đều tải
      draw(now);
    }
    openGL(); rebuild();
    const ro = new ResizeObserver(() => { if (!alive || !shown()) return; if (!gl) openGL(); else fit(); run(); if (drawn) draw(performance.now()); }); ro.observe(container);   // đổi cỡ là canvas bị xoá trắng: vẽ lại ngay
    run();

    const self = {
      setLook(l) { const n = resolveLook(l); if (JSON.stringify(n) === JSON.stringify(look)) return; look = n; rebuild(); },
      setMood(m) { mood = m || 'happy'; redrawFace(); wake(); },
      play(a) { wake(); anim = a || 'idle'; animStart = (performance.now() - t0) / 1000; },
      setKind(k) { kind = k; rebuild(); },
      turnTo(a) { face = +a || 0; wake(); },
      sleep(v) { paused = !!v; if (!paused) { last = performance.now(); run(); } },   // bị che: đứng yên ở khung vừa vẽ
      setRes(k) { res = k; },                                       // bản đồ thu nhỏ hình bằng CSS: vẽ vừa đủ số điểm ảnh
      yieldGL() { if (gl && !shown()) closeGL(); },
      get renderer() { return gl && gl.r; },
      triangles() { let n = 0; rig.root.traverse(o => { if (o.isMesh) { const g = o.geometry; n += (g.index ? g.index.count : g.attributes.position.count) / 3; } }); return n; },
      dispose() {
        if (!alive) return;
        alive = false; cancelAnimationFrame(raf); ro.disconnect(); mounts.delete(self);
        if (gl) closeGL(); else if (kit) kit.disposables.forEach(d => d && d.dispose && d.dispose());
      },
    };
    mounts.add(self);
    return self;
  }

  // Nhân vật để đặt vào một cảnh 3D khác (thành phố): { root, pose(anim, giây), setMood, dispose }. anim: idle walk run cheer sit carry wave
  function actor(o) {
    const T = window.THREE, kit = makeKit(T), kind = o.kind, look = resolveLook(o.look), face = cv(FCW, FCH), fctx = face.getContext('2d');
    let mood = 'happy', blink = false, next = 2, rig = null, img = null;
    const redraw = () => { drawFace(fctx, { mood, blink, kind, skin: kind === 'sibling' ? DEF_OPT.skins[0] : kind === 'friend' ? FRIEND.skin : look.skin, img }); if (rig && rig.faceTex) rig.faceTex.needsUpdate = true; };
    if (kind === 'hero' && look.faceImg) { const im = new Image(); im.onload = () => { img = im; redraw(); }; im.src = look.faceImg; }
    redraw(); rig = build(T, kit, kind, look, face);
    const root = new T.Group(); root.add(rig.root); if (rig.extra) root.add(rig.extra);
    return { root, rig, height: rig.dims.height,
      setMood(m) { if (m !== mood) { mood = m; redraw(); } },
      dispose() { kit.disposables.forEach(d => d && d.dispose && d.dispose()); },
      pose(anim, t) {
        const r = rig, w = anim === 'walk' || anim === 'run' || anim === 'carry', f = anim === 'run' ? 11 : 8, s = Math.sin(t * f);
        let y = Math.sin(t * 2.4) * .015 + .015, aL = .22 + Math.sin(t * 1.6) * .06, aR = aL, aLx = 0, aRx = 0, lL = 0, lR = 0, hT = Math.sin(t * .9) * .05;
        if (w) { y = Math.abs(Math.cos(t * f)) * .07; lL = s * .65; lR = -lL; aLx = -s * .7; aRx = s * .7; aL = aR = .15; hT = s * .04; }
        if (anim === 'carry' || anim === 'hold') { aLx = aRx = -2.7; aL = aR = .1; }
        if (anim === 'cheer') { y = Math.abs(Math.sin(t * 6)) * .45; aL = aR = 2.6 + Math.sin(t * 14) * .15; }
        if (anim === 'wave') aL = 2.5 + Math.sin(t * 9) * .35;
        if (anim === 'sit') { lL = lR = -1.35; aLx = aRx = -1.1; aL = aR = .12; }
        r.root.position.y = y; r.armL.rotation.z = aL; r.armL.rotation.x = aLx; r.armR.rotation.z = -aR; r.armR.rotation.x = aRx; r.legL.rotation.x = lL; r.legR.rotation.x = lR; r.head.rotation.z = hT;
        if (r.tail) r.tail.rotation.y = Math.sin(t * 3) * .3; if (r.cape) r.cape.rotation.x = w ? -.3 : -.05;
        if (r.accCape) { r.accCape.g.rotation.x = w ? .32 + Math.sin(t * 8) * .07 : .05; flutterCape(r.accCape, t, w ? .1 : .035); }
        if (r.pet) animPet(r.pet, t, w ? 'walk' : 'idle'); if (r.aura) animAura(r.aura, t);
        if (t > next) { blink = !blink; next = t + (blink ? .12 : 2 + Math.random() * 3); redraw(); }
      } };
  }

  function whenReady() { return new Promise(res => { const c = () => window.THREE ? res(window.THREE) : setTimeout(c, 30); c(); }); }
  // render accessory thumbnails (one shared renderer) -> Promise<{ 'slot:id': dataURL }>
  // nghỉ giữa các món để không khựng hình
  async function thumbs(list, size = 200) {
    const T = await whenReady(), out = {};
    let gl;
    try { gl = takeGL(); } catch (e) { return out; }
    const r = gl.r; r.setPixelRatio(1); r.setSize(size, size, false); r.setClearColor(0x000000, 0);
    const cam = new T.PerspectiveCamera(30, 1, 0.05, 50);
    for (const it of list) {
      await new Promise(res => setTimeout(res, 16));
      const scene = new T.Scene();
      scene.add(new T.HemisphereLight(0xffffff, 0xb8a6d9, 1.5));
      const dl = new T.DirectionalLight(0xffffff, 1.9); dl.position.set(2.5, 4, 5); scene.add(dl);
      const kit = makeKit(T), grp = new T.Group(); scene.add(grp);
      let elev = 0.25;
      try {
        if (it.slot === 'hat') { buildHat(T, kit, grp, it.id); grp.rotation.y = -0.35; elev = 0.45; }
        else if (it.slot === 'cape') { const c = buildCape(T, kit, grp, it.id, 0, 0.33); flutterCape(c, 1.2, 0.13); c.g.rotation.x = 0.3; c.g.rotation.z = 0.12; grp.rotation.y = PI - 0.75; elev = 0.35; }
        else if (it.slot === 'pet') { const p = buildPet(T, kit, it.id); animPet(p, 0.4, 'idle'); grp.add(p.g); grp.rotation.y = -0.35; elev = 0.2; }
        else if (it.slot === 'aura') {
          const A = buildAura(T, kit, it.id), P = [[0, 0, 0, 1], [0.55, 0.42, -0.1, 0.62], [-0.5, 0.5, 0.05, 0.5], [0.42, -0.5, 0.1, 0.45], [-0.45, -0.38, 0, 0.7], [0.05, 0.75, -0.2, 0.36], [-0.05, -0.8, 0, 0.3]];
          if (A.g.userData.ring) A.g.userData.ring.visible = false;
          A.g.children.forEach(c => { if (c !== A.g.userData.ring) c.visible = false; });
          A.items.slice(0, P.length).forEach((q, i) => { const p = P[i]; q.m.visible = true; q.m.position.set(p[0], p[1], p[2]); q.m.scale.setScalar(it.id === 'sparkle' ? p[3] * 3.2 : p[3] * 0.32); q.m.rotation.set(0, 0, i * 0.4); });
          grp.add(A.g);
        }
        grp.updateMatrixWorld(true);
        const box = new T.Box3().setFromObject(grp), c = box.getCenter(new T.Vector3()), sz = box.getSize(new T.Vector3());
        const rad = Math.max(sz.x, sz.y, sz.z) * 0.62, d = rad / Math.tan(cam.fov * PI / 360);
        cam.position.set(c.x, c.y + Math.sin(elev) * d, c.z + Math.cos(elev) * d); cam.lookAt(c); cam.updateProjectionMatrix();
        r.render(scene, cam); settle(gl);
        out[it.slot + ':' + it.id] = r.domElement.toDataURL('image/png');
      } catch (e) { console.warn('thumb', it, e); }
      gl.old.push(...shed(kit.disposables));                        // vật liệu để tới món sau, khỏi dịch lại shader
    }
    giveGL(gl);
    return out;
  }
  window.KID3D = { mount, actor, whenReady, thumbs, ACC, version: 2, weld, gl: { take: takeGL, give: giveGL, settle } };
})();
