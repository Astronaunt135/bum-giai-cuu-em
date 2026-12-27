// Khu Nhà Khủng Long: bạn cổ dài cao hơn nhà, cổ đong đưa; bảo tàng mái vòm, hố hoá thạch, ổ trứng có em bé khủng long ló đầu
(function () {
  const C = G.CITY, PI = Math.PI, SKIN = '#35b79b', DARK = '#1f9482', BELLY = '#d9f6bd', SPOT = '#ffc94d', BONE = '#fff6df', INK = '#2b2140', LEAF = ['#4aa84e', '#6cc95a'];
  // ---------- hình tiết kiệm tam giác, chỉ dùng trong khu này
  const unit = {}, geo = (T, P, N, I) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setIndex(I); return g; };
  // quả cầu từ khối nhiều mặt: d = 0 (20 tam giác), 1 (80), 2 (180); 'o' = 8 tam giác
  const ball = (p, x, y, z, r, color, d = 0, o = {}) => {
    const g = unit['b' + d] || (unit['b' + d] = (() => {
      const T = p.T, s = d === 'o' ? new T.OctahedronGeometry(1, 0) : new T.IcosahedronGeometry(1, d), A = s.attributes.position, P = [], I = [], seen = {};
      for (let i = 0; i < A.count; i++) { const v = [A.getX(i), A.getY(i), A.getZ(i)], k = v.map(a => Math.round(a * 1e3) + 0).join(); if (seen[k] == null) { seen[k] = P.length / 3; P.push(...v); } I.push(seen[k]); }
      return geo(T, P, P, I);
    })()); return p.raw(g, x, y, z, r * (o.sx || 1), r * (o.sy || 1), r * (o.sz || 1), color, o);
  };
  // chấm tròn hơi phồng, mặt hướng lên; rx: PI/2 để quay mặt về nam
  const dot = (p, x, y, z, r, color, o = {}) => {
    const g = unit.dot || (unit.dot = (() => { const P = [0, .3, 0], N = [0, 1, 0], I = [], n = 10; for (const [R, Y, k] of [[.7, .22, .45], [1, 0, .9]]) for (let i = 0; i < n; i++) { const a = i / n * 2 * PI; P.push(Math.sin(a) * R, Y, Math.cos(a) * R); N.push(Math.sin(a) * k, Math.sqrt(1 - k * k), Math.cos(a) * k); }
      for (let i = 0; i < n; i++) { const j = (i + 1) % n; I.push(0, 1 + i, 1 + j, 1 + i, 1 + n + i, 1 + j, 1 + j, 1 + n + i, 1 + n + j); } return geo(p.T, P, N, I); })());
    return p.raw(g, x, y, z, r, r * (o.h || 1), r * (o.sz || 1), color, { flat: 1, ...o });
  };
  // hình tròn phẳng sát đất
  const flat = (p, x, z, r, color, y, n = 9) => p.raw(unit['f' + n] || (unit['f' + n] = (() => { const P = [0, 0, 0], N = [0, 1, 0], I = []; for (let i = 0; i < n; i++) { const a = i / n * 2 * PI; P.push(Math.sin(a), 0, Math.cos(a)); N.push(0, 1, 0); I.push(0, 1 + i, 1 + (i + 1) % n); } return geo(p.T, P, N, I); })()), x, y, z, r, 1, r, color, { flat: 1 });
  // ống da trơn đi qua các điểm [x, y, z, bán kính]
  const tube = (p, pts, color, n, seg) => {
    const T = p.T, cv = new T.CatmullRomCurve3(pts.map(a => new T.Vector3(a[0], a[1], a[2]))), F = cv.computeFrenetFrames(n), P = [], N = [], I = [];
    for (let i = 0; i <= n; i++) {
      const u = i / n, c = cv.getPoint(u), f = u * (pts.length - 1), k = Math.min(pts.length - 2, Math.floor(f)), e = f - k, s = e * e * (3 - 2 * e), r = pts[k][3] * (1 - s) + pts[k + 1][3] * s;
      // khung xoay theo tham số đều của đường cong, đủ mượt với đoạn ngắn
      const t = cv.getTangent(u), d1 = F.normals[i].clone().addScaledVector(t, -F.normals[i].dot(t)).normalize(), d2 = t.clone().cross(d1);
      for (let j = 0; j < seg; j++) { const a = j / seg * 2 * PI, d = d1.clone().multiplyScalar(Math.cos(a)).addScaledVector(d2, Math.sin(a)); N.push(d.x, d.y, d.z); P.push(c.x + d.x * r, c.y + d.y * r, c.z + d.z * r); }
    }
    for (let i = 0; i < n; i++) for (let j = 0; j < seg; j++) { const a = i * seg + j, b = i * seg + (j + 1) % seg; I.push(a, b, a + seg, b, b + seg, a + seg); }
    return p.raw(geo(T, P, N, I), 0, 0, 0, 1, 1, 1, color);
  };
  const eye = (p, x, y, z, r, d = 1) => { ball(p, x, y, z, r, '#ffffff', d); dot(p, x * 1.07, y + r * .05, z + r * .84, r * .62, INK, { rx: PI / 2 - .1, h: 1.1 }); dot(p, x * 1.07 + r * .2, y + r * .3, z + r * 1.0, r * .22, '#ffffff', { rx: PI / 2 }); };
  const print = (p, x, z, ry) => p.at(x, 0, z, ry, q => { flat(q, 0, 0, .85, '#dcb67c', .085, 12); for (const t of [-1, 0, 1]) flat(q, t * .7, .98 - Math.abs(t) * .24, .36, '#dcb67c', .085, 8); });
  const palm = (p, x, z, s, ry = 0) => { p.post(x, z, .45 * s); p.at(x, 0, z, ry, q => { tube(q, [[0, 0, 0, .3], [.12, 1.9, 0, .22], [.4, 3.9, 0, .17]], '#b58350', 4, 6); for (let i = 0; i < 7; i++) { const a = i * .898, c = Math.cos(a), k = Math.sin(a); ball(q, .4 + c * .75, 3.98, k * .75, .9, LEAF[i % 2], 'o', { sy: .13, sz: .36, ry: -a, rz: .12 }); ball(q, .4 + c * 1.75, 3.62, k * 1.75, .8, LEAF[i % 2], 'o', { sy: .11, sz: .32, ry: -a, rz: -.68 }); } for (const a of [.4, 2.5]) ball(q, .4 + Math.cos(a) * .25, 3.72, Math.sin(a) * .25, .2, '#8a5a34'); }, s); };
  const fern = (p, x, z, s) => { for (let i = 0; i < 7; i++) { const a = i * .898; ball(p, x + Math.cos(a) * .6 * s, .45 * s, z + Math.sin(a) * .6 * s, .82 * s, LEAF[i % 2], 'o', { sy: .15, sz: .32, ry: -a, rz: .55 }); } };
  const flowers = (p, x, z, n, w, d) => { const c = ['#ff7aa2', '#ffffff', '#ff9f43', '#b48cff', '#ffd23f']; for (let i = 0; i < n; i++) { const a = x + ((i * 37 % 10) / 10 - .45) * w, b = z + ((i * 53 % 10) / 10 - .45) * d; p.cyl(a, 0, b, .05, .5, '#4aa84e', { seg: 4, open: true }); ball(p, a, .58, b, .21, c[i % 5], 0, { sy: .6 }); ball(p, a, .7, b, .09, '#ffb800', 'o'); } };
  const lamp = (p, x, z) => { p.cyl(x, 0, z, .13, 4, '#4b5d78', { seg: 6, open: true }); ball(p, x, 4.2, z, .42, '#fff3b0', 1); p.post(x, z, .25); };
  const BONES = '<svg viewBox="0 0 100 150"><rect width="100" height="150" rx="8" fill="#ff8a5c"/><g transform="rotate(28 50 75)" fill="#fff6df"><rect x="40" y="38" width="20" height="74"/><circle cx="37" cy="36" r="15"/><circle cx="63" cy="36" r="15"/><circle cx="37" cy="114" r="15"/><circle cx="63" cy="114" r="15"/></g></svg>';
  const EGG = '<svg viewBox="0 0 100 150"><rect width="100" height="150" rx="8" fill="#4d9de0"/><path d="M50 32c24 0 34 34 34 54a34 32 0 0 1-68 0c0-20 10-54 34-54z" fill="#fff6df"/><g fill="#ffc94d"><circle cx="38" cy="72" r="8"/><circle cx="62" cy="88" r="10"/><circle cx="42" cy="102" r="6"/><circle cx="58" cy="58" r="5"/></g></svg>';

  // cửa sổ vẽ phẳng cho mặt sau nhà (không tốn tam giác), c là màu khung
  const winSvg = c => `<svg viewBox="0 0 100 100"><rect width="100" height="84" rx="7" fill="${c}"/><rect x="9" y="9" width="82" height="66" fill="#8fd9ff"/><path d="M9 75V52L52 9H80L14 75Z" fill="#c4efff"/><path d="M50 9V75M9 42H91" stroke="${c}" stroke-width="6"/><rect x="2" y="78" width="96" height="20" rx="5" fill="#c98a4b"/>${['#ff7aa2', '#ffd23f', '#ffffff', '#ff7aa2', '#ffd23f'].map((k, i) => `<circle cx="${14 + i * 18}" cy="78" r="11" fill="#5bbf50"/><circle cx="${14 + i * 18}" cy="74" r="7" fill="${k}"/>`).join('')}</svg>`;

  C.block({ id: 'museum', at: [4, 1], name: 'Nhà Khủng Long', icon: '🦕', ground: '#f2dcae', high: 10,
    build(p) {
      // ---- nền: bãi cỏ của bạn cổ dài, lối đi, dấu chân
      flat(p, 10, -8.6, 7, '#8fd06a', .07, 24); flat(p, 10, -8.6, 5.4, '#a3dc7c', .1, 24);
      p.slab(-3.5, 6, 4.8, 19.4, '#fff1d2', .06); for (let i = 0; i < 7; i++) p.slab(-3.5, -2.3 + i * 2.75, 4.2, 2.5, i % 2 ? '#eccd95' : '#f3d9a6', .09);
      [[6.4, -.3, -.5], [8, 3.2, -.2], [6.2, 6.6, -.3], [8, 10, -.1], [6.4, 13.4, -.2]].forEach(a => print(p, ...a));

      // ---- bảo tàng
      p.at(-3.5, 0, 0, 0, q => {
        q.box(0, 0, -11.5, 15.4, .4, 8.4, '#cfc6b8'); q.box(0, 0, -11.5, 15, 5.4, 8, '#ffe3b3', { solid: true });
        q.box(0, 5.2, -11.5, 15.7, .45, 8.7, '#fffaf0'); q.box(0, 5.65, -11.5, 15.2, .4, 8.2, '#f0803c');
        // mái vòm kính
        q.cyl(0, 6, -11.8, 3.5, .75, '#fffaf0', { seg: 16 });
        q.raw(unit.dome || (unit.dome = new q.T.SphereGeometry(1, 16, 5, 0, 2 * PI, 0, PI / 2)), 0, 6.7, -11.8, 3.2, 3.1, 3.2, '#6fcaf0', { top: '#c4eeff' });
        for (let i = 0; i < 4; i++) { const a = i * PI / 4 + PI / 8, arc = []; for (let k = 0; k <= 6; k++) { const b = k * PI / 6; arc.push([Math.cos(a) * Math.cos(b) * 3.18, 6.7 + Math.sin(b) * 3.08, -11.8 + Math.sin(a) * Math.cos(b) * 3.18, .11]); } tube(q, arc, '#fffaf0', 9, 3); }
        q.cyl(0, 9.65, -11.8, .5, .35, '#f0803c', { seg: 9 }); ball(q, 0, 10.3, -11.8, .42, '#ffd23f', 1);
        // mặt sau: cửa sổ hoa, khủng long và trứng vẽ trên tường
        for (const s of [-1, 1]) { q.sign(s * 6, 1.3, -15.53, winSvg('#fffaf0'), { w: 2.4, h: 2.4, board: false, ry: PI }); q.sign(s * 3.1, 1.2, -15.53, s < 0 ? BONES : EGG, { w: 1.9, h: 2.85, board: false, ry: PI }); } q.sign(0, 1, -15.53, '🦕', { w: 3.2, h: 3.2, bg: 'none', board: false, ry: PI });
        // tiền sảnh
        q.box(0, 0, -5.9, 9.4, .25, 4, '#e2d8c6'); q.box(0, .25, -6.2, 8.8, .25, 3.2, '#f4ecdc'); q.solid(0, -5.9, 9.4, 4);
        for (const x of [-3.95, -1.6, 1.6, 3.95]) { q.cyl(x, .5, -5.2, .54, .3, '#f0803c', { r2: .44, seg: 9, open: true }); q.cyl(x, .75, -5.2, .4, 3.8, '#fffdf6', { r2: .34, seg: 9, open: true }); q.cyl(x, 4.45, -5.2, .34, .35, '#fffdf6', { r2: .56, seg: 9, open: true }); }
        q.box(0, 4.8, -6.3, 9, 1.35, 2.9, '#fffaf0'); q.roof(0, 6.15, -6.3, 9.8, 2.9, 3.3, '#f0803c'); q.roof(0, 6.35, -4.62, 7.9, 2.2, .12, '#fff1d2');
        q.sign(0, 4.88, -4.78, 'NHÀ KHỦNG LONG', { w: 8.2, h: 1.2, bg: '#17766b', fg: '#fff6df', frame: '#ffc94d' });
        // ốc hoá thạch trên trán nhà
        const sp = []; for (let i = 0; i <= 12; i++) { const a = i * 1.0, r = .1 + i * .056; sp.push([Math.cos(a) * r, 7.18 + Math.sin(a) * r, -4.42, .05 + i * .018]); } tube(q, sp, '#c98a4b', 24, 5);
        for (const s of [-1, 1]) {
          dot(q, s * 2.1, 6.75, -4.55, .3, SPOT, { rx: PI / 2 }); q.sign(s * 2.72, 1.1, -7.44, s < 0 ? BONES : EGG, { w: 1.5, h: 2.25 }); q.window(s * 6.1, 1.5, -7.48, 1.9, 2.3, 0, '#fffaf0');
          q.box(s * 6.1, 1, -7.2, 2.5, .3, .55, '#f0803c'); for (let i = -2; i < 3; i++) ball(q, s * 6.1 + i * .45, 1.42, -7.15, .26, i % 2 ? '#ff7aa2' : '#6cc95a', 'o', { sy: .9 });
        }
        q.box(0, .5, -7.46, 2.64, 3.4, .16, '#fffaf0'); q.box(0, .5, -7.4, 2.3, 3.2, .16, '#17766b'); q.box(0, .5, -7.3, .08, 3.2, .1, '#0f544c'); for (const s of [-1, 1]) { q.box(s * .28, 1.7, -7.28, .1, .6, .1, '#ffd23f'); q.box(s * .6, 2.6, -7.31, .6, .7, .08, '#8fd9ff'); }
      });

      // ---- bạn cổ dài: thân, chân
      p.at(10, 0, -8.6, -.95, q => {
        tube(q, [[0, 4.5, -3.9, .75], [0, 4.7, -2.7, 1.55], [0, 4.8, -.9, 2.12], [0, 4.85, 1, 2.08], [0, 5.15, 2.6, 1.55], [0, 5.9, 3.5, .9]], SKIN, 12, 14);
        ball(q, 0, 4.25, -.1, 1.78, BELLY, 1, { sz: 1.75 });
        for (const s of [-1, 1]) for (const z of [-1.9, 1.7]) { q.cyl(s * 1.25, .3, z, .84, 3.8, SKIN, { r2: z < 0 ? .7 : .9, seg: 10, open: true }); q.cyl(s * 1.25, 0, z, .98, .5, DARK, { r2: .84, seg: 10, open: true }); for (const t of [-1, 0, 1]) ball(q, s * 1.25 + t * .45, .22, z + .84 - Math.abs(t) * .14, .2, BONE); q.post(s * 1.25, z, 1); }
        for (const [e, z, r] of [[.42, .55, .52], [.04, -.45, .4], [.62, -1.05, .42], [.3, 1.6, .34], [.2, -1.75, .32]]) for (const s of [-1, 1]) { const R = 2.09 - Math.max(0, Math.abs(z) - .9) * .22; dot(q, s * Math.cos(e) * R, 4.82 + Math.sin(e) * R, z, r, SPOT, { rz: -s * (PI / 2 - e), h: .8 }); }
        for (let i = 0; i < 6; i++) q.cone(0, 6.4 - Math.abs(i - 2.6) * .13, 1.7 - i * .85, .42, .85 - Math.abs(i - 2) * .08, '#ff8a5c', { seg: 6, open: true });
      });
      // cổ và đầu, đong đưa
      p.part(7.6, 5.4, -6.9, q => {
        tube(q, [[1.1, -.5, -.8, 1.5], [.1, .4, 0, 1.3], [-.8, 2.2, .75, .98], [-1.2, 4.4, 1.05, .78], [-1.15, 6.5, 1.05, .68], [-1.35, 8.2, 1.4, .72]], SKIN, 13, 15);
        // yếm sáng màu trước cổ, nhạt dần về phía ngực
        { const c = new q.T.Color(BELLY), n = q.P.length / 3; for (let i = 0; i < n; i++) { const d = q.N[i * 3] * -.45 + q.N[i * 3 + 2] * .89, w = Math.max(0, Math.min(1, (d - .5) / .3)) * Math.max(0, Math.min(1, (q.P[i * 3 + 1] - .1) / 1.6)); [c.r, c.g, c.b].forEach((v, k) => { q.K[i * 3 + k] += (v - q.K[i * 3 + k]) * w; }); } }
        q.ring(-1.08, 3.5, .96, .84, .2, '#ff5d6c', { rx: PI / 2 + .12, seg: 14 });
        q.at(-1.12, 3.4, 1.98, -.35, h => { ball(h, 0, .05, 0, .3, '#ff5d6c'); h.cone(-.25, -1, .05, .32, 1.1, '#ff5d6c', { seg: 5, rz: -.25 }); h.cone(.28, -.9, .05, .3, 1, '#e8485a', { seg: 5, rz: .3 }); });
        q.at(-1.45, 8.75, 1.75, -.32, h => {
          ball(h, 0, .25, 0, 1.15, SKIN, 2, { sy: .95 }); ball(h, 0, -.12, 1.05, .98, SKIN, 2, { sy: .76, sz: 1.05 }); ball(h, 0, -.44, .98, .87, BELLY, 1, { sy: .62, sz: 1.12 });
          for (const s of [-1, 1]) { eye(h, s * .6, .72, .78, .4); ball(h, s * .3, .3, 1.9, .085, DARK, 'o'); dot(h, s * .86, -.02, 1.35, .24, '#ff9fb2', { rx: PI / 2, rz: -s * .9 }); h.cone(s * .42, 1.1, -.25, .17, .5, SPOT, { seg: 6, open: true, rz: -s * .3 }); ball(h, s * .52, 1.6, -.25, .19, '#ff8a5c'); }
          tube(h, [[-.72, -.08, 1.5, .05], [-.4, -.28, 1.93, .06], [0, -.34, 2.08, .06], [.4, -.28, 1.93, .06], [.72, -.08, 1.5, .05]], '#0f544c', 8, 3);
          tube(h, [[.35, -.3, 1.95, .06], [.95, -.45, 2.25, .06], [1.6, -.75, 2.3, .05]], '#8a5a34', 4, 3); for (const [x, y, r, a] of [[1, -.16, .38, 1], [1.2, -.85, .38, -1], [1.85, -.75, .42, -.3]]) ball(h, x, y, 2.3, r, '#5bbf50', 'o', { sz: .25, sy: .5, rz: a });
        });
      }, (g, t) => { g.rotation.z = .015 + Math.sin(t * .8) * .085; g.rotation.x = Math.sin(t * .55 + 1) * .05; g.rotation.y = Math.sin(t * .4) * .1; });
      // đuôi vẫy
      p.part(12.8, 4.55, -10.6, q => { tube(q, [[-1, .1, .7, 1], [0, 0, 0, .8], [1.3, -.5, -.6, .58], [2.6, -.8, -.4, .38], [3.5, -.3, .5, .2], [3.6, .5, 1.1, .05]], SKIN, 10, 8); for (const [x, y, z, r] of [[.9, .42, -.4, .3], [2, 0, -.55, .22], [2.9, -.15, -.05, .15]]) q.cone(x, y - .15, z, r, r * 1.9, '#ff8a5c', { seg: 5, open: true }); }, (g, t) => { g.rotation.y = Math.sin(t * 1.3) * .16; g.rotation.x = Math.sin(t * .9) * .05; });

      // ---- hố khai quật: bộ xương nửa chìm trong cát
      p.at(-12.2, 0, -3.7, .06, q => {
        q.slab(0, 0, 7, 3.6, '#d9a662', .1); q.slab(0, 0, 6.3, 2.9, '#e8bd7c', .13); q.solid(0, 0, 7, 3.4);
        for (let i = 0; i < 9; i++) { const a = i * .698; ball(q, Math.cos(a) * 3.45, .12, Math.sin(a) * 1.75, .3 + (i % 3) * .07, ['#c9b79c', '#b9a58a', '#d8c8ae'][i % 3], 0, { sy: .75, ry: i }); }
        for (let i = 0; i < 8; i++) ball(q, -.3 + i * .42, .72 - Math.max(0, i - 3) * .11, -.25 + Math.sin(i * .7) * .12, .22 - i * .012, BONE);
        for (let i = 0; i < 4; i++) { const x = .15 + i * .45, w = .78 - Math.abs(i - 1) * .1; for (const s of [-1, 1]) tube(q, [[x, .75, -.25, .09], [x, .98 - i * .06, -.25 + s * w * .6, .09], [x + .05, .55, -.25 + s * w, .08], [x + .08, .02, -.25 + s * w * .85, .06]], BONE, 5, 4); }
        q.at(-1.65, .1, 0, -.55, h => { ball(h, 0, .72, 0, .64, BONE, 1, { sy: .9 }); ball(h, 0, .5, .72, .5, BONE, 1, { sy: .55, sz: 1.3 }); h.box(0, .02, .62, .74, .16, 1.05, '#eadcba'); for (const s of [-1, 1]) { dot(h, s * .3, .84, .52, .2, INK, { rx: PI / 2 - .25 }); ball(h, s * .15, .66, 1.26, .06, INK, 'o'); for (let i = 0; i < 3; i++) h.cone(s * .3, .36, .5 + i * .3, .09, .22, '#ffffff', { seg: 4, open: true, rx: PI }); } });
        q.at(2.5, 0, 1, .5, h => { h.cyl(0, .1, 0, .3, .5, '#ff5d6c', { r2: .38, seg: 9, open: true }); flat(h, 0, 0, .37, '#d9a662', .57); h.cyl(.12, .4, 0, .045, .9, '#8a5a34', { seg: 4, rz: -.3 }); });
        for (const x of [-3.4, 3.4]) { q.cyl(x, 0, 1.7, .08, 1.1, '#8a5a34', { seg: 5 }); q.cone(x + .06, .8, 1.7, .2, .55, '#ff8a5c', { seg: 4, rz: -PI / 2 }); }
      });

      // ---- ổ trứng bên phải, em bé ló đầu
      p.at(14.4, 0, 4.2, 0, q => {
        for (let i = 0; i < 10; i++) { const a = i * PI / 5; ball(q, Math.cos(a) * 1.45, .28, Math.sin(a) * 1.45, .55, i % 2 ? '#c98a4b' : '#a86d38', 0, { sy: .75, ry: i }); } flat(q, 0, 0, 1.45, '#e8bd7c', .2, 12); q.post(0, 0, 1.75);
        ball(q, -.72, .85, -.35, .52, '#fff6df', 1, { sy: 1.35, rz: .15 }); ball(q, .75, .8, -.4, .48, '#ffd9e0', 1, { sy: 1.35, rz: -.15 });
        for (const [x, y, z, r, c] of [[-.9, 1.12, .08, .13, '#ff8a5c'], [-.62, .75, .17, .11, '#ff8a5c'], [.7, 1.05, .05, .12, '#b48cff'], [.95, .7, .02, .11, '#b48cff']]) dot(q, x, y, z, r, c, { rx: PI / 2 - .3 });
        q.cyl(0, .2, .35, .42, .62, '#d6f0ff', { r2: .62, seg: 10, open: true }); flat(q, 0, .35, .58, '#8fc6e2', .72, 10); for (let i = 0; i < 8; i++) { const a = i * PI / 4; q.cone(Math.cos(a) * .55, .8, .35 + Math.sin(a) * .55, .25, .32, '#d6f0ff', { seg: 3, open: true, ry: -a }); }
      });
      p.part(14.4, 1.35, 4.55, q => {
        q.cyl(0, -.7, 0, .26, .75, '#ff9f55', { r2: .24, seg: 8, open: true }); ball(q, 0, .25, 0, .47, '#ff9f55', 1); ball(q, 0, .12, .36, .32, '#ffd9a6', 1, { sy: .72 });
        for (const s of [-1, 1]) { eye(q, s * .22, .44, .32, .16, 0); ball(q, s * .1, .22, .67, .035, INK, 'o'); dot(q, s * .33, .14, .43, .09, '#ff7a8c', { rx: PI / 2 }); }
        for (let i = 0; i < 2; i++) q.cone(0, .5 - i * .2, -.25 - i * .15, .1, .28, '#fff1a8', { seg: 4, open: true, rx: -.7 - i * .4 }); ball(q, 0, .74, .02, .3, '#d6f0ff', 0, { sy: .45 });
      }, (g, t) => { g.position.y = 1.2 + Math.max(-.35, Math.sin(t * 1.4) * .4); g.rotation.y = -.35 + Math.sin(t * .9) * .5; });

      // ---- thằn lằn bay lượn quanh mái vòm
      p.part(-7.5, 12.2, -9.5, q => q.at(3.4, 0, 0, 0, h => {
        ball(h, 0, 0, 0, .44, '#b48cff', 1, { sz: 1.9 }); ball(h, 0, .28, 1, .4, '#b48cff'); h.cone(0, .2, 1.2, .18, .95, SPOT, { seg: 6, open: true, rx: PI / 2 }); h.cone(0, .42, .8, .16, .85, '#ff7aa2', { seg: 5, open: true, rx: -1.1 });
        for (const s of [-1, 1]) { ball(h, s * 1.15, .14, .1, 1.2, '#c9a8ff', 0, { sy: .07, sz: .6, rz: s * .16 }); ball(h, s * 2.35, .28, -.25, .95, '#a076f0', 'o', { sy: .08, sz: .5, ry: s * .4, rz: s * .1 }); ball(h, s * .27, .4, 1.22, .09, INK, 'o'); h.cone(s * .16, -.1, -.6, .08, .8, SPOT, { seg: 4, open: true, rx: -1.7 }); }
      }), (g, t) => { g.rotation.y = -t * .5; g.position.y = 12.2 + Math.sin(t * 1.1) * .5; });

      // ---- cây cỏ, đồ quanh khu
      palm(p, -14.6, -13.6, 1.35, .4); palm(p, -13.4, -8.6, 1.05, 2.2); palm(p, 15.4, -15.2, 1.25, 2.8); palm(p, 6.6, -15.2, 1.45, .3);
      lamp(p, -15.6, 14.8); lamp(p, 15.6, 14.8); lamp(p, 15.6, -2.2); p.bench(14.7, 9.6, -PI / 2); p.bench(-14.9, 9.4, PI / 2);
      for (const a of [[14.2, 12.8, 1], [-14.2, 12.6, 1.1], [4.7, -4.4, 1], [15, -4.6, 1.2], [-15.4, 6.6, .8]]) fern(p, ...a);
      flowers(p, 14, -3.6, 4, 2.6, 1.2); flowers(p, -13.8, 7, 4, 1.8, .8); flowers(p, 5.4, -3, 3, 1.8, 1);
      // thùng đồ khảo cổ có khúc xương thò ra
      p.at(-15.2, 0, .9, .3, q => { q.box(0, 0, 0, 1.5, 1, 1.2, '#c98a4b', { solid: true }); for (const y of [.18, .7]) q.box(0, y, 0, 1.56, .14, 1.26, '#8a5a34'); q.at(.2, .85, 0, .2, h => { h.cyl(0, 0, 0, .12, 1.1, BONE, { seg: 6, open: true, rz: -.35 }); for (const s of [-1, 1]) ball(h, .37 + s * .14, 1.08 - s * .04, 0, .19, BONE); }); });
    } });
})();


// Khu Nhà Hát: đàn guitar khổng lồ biết cười đứng trên cái trống, sân khấu vòm cầu vồng có thềm phím đàn, nốt nhạc bay
(function () {
  const C = G.CITY, PI = Math.PI, cos = Math.cos, sin = Math.sin;
  const CREAM = '#fff6e6', CORAL = '#ff7a6b', SUN = '#ffcf40', TEAL = '#3fc1b4', VIO = '#8a6be0', DEEP = '#4a3580', RED = '#e8405a', WINE = '#c42c49', INK = '#2b2140', HONEY = '#ffb347', AMBER = '#c8642c', WOOD = '#e7b072';
  const RAIN = ['#ff6b6b', '#ff9f43', '#ffd23f', '#5ecb6b', '#4db8f0', '#8a6be0', '#ff7fb0'];
  const geo = {}, own = (k, f) => geo[k] || (geo[k] = f(window.THREE));
  const dot = (p, x, y, z, r, c) => p.raw(own('dot', T => new T.SphereGeometry(1, 6, 3)), x, y, z, r, r, r, c, { flat: 1 });
  const bead = (p, x, y, z, r, c, o = {}) => p.raw(own('bead', T => new T.SphereGeometry(1, 8, 4)), x, y, z, r, r * (o.sy || 1), r * (o.sz || 1), c, o);
  // hộp vát một bậc: nhẹ hơn p.soft nhiều lần
  const lump = (p, x, y, z, w, h, d, c, o = {}) => { const b = o.b || .12; return p.raw(slabOf(`l${w}_${h}_${d}_${b}`, d, b, 1, T => new T.Shape([[-w / 2 + b, b], [w / 2 - b, b], [w / 2 - b, h - b], [-w / 2 + b, h - b]].map(a => new T.Vector2(...a))), 1).clone().translate(0, 0, -d / 2), x, y, z, 1, 1, 1, c, o); };
  // hình trụ bỏ mặt đáy (không ai nhìn thấy) cho nhẹ
  const tub = (p, x, y, z, r, h, c, o = {}) => { const k = o.r2 == null ? 1 : o.r2 / r, n = o.seg || 12, open = !!o.open; return p.raw(own(`tub${k.toFixed(2)}_${n}_${open}`, T => { const g = new T.CylinderGeometry(k, 1, 1, n, 1, open).translate(0, .5, 0); if (!open) g.setIndex([...g.index.array].slice(0, g.index.count - n * 3)); return g; }), x, y, z, r, h, r, c, o); };
  // nửa quả cầu phía trước (bóng đèn, diềm rèm), tấm phẳng, cây tròn, bụi cây
  const half = (p, x, y, z, r, c, n = 6, m = 3, sy = 1, sz = 1) => p.raw(own(`half${n}`, T => new T.SphereGeometry(1, n, m, 0, PI)), x, y, z, r, r * sy, r * sz, c, { flat: 1 });
  const quad = (p, x, y, z, w, h, c, o = {}) => p.raw(own('quad', T => new T.PlaneGeometry(1, 1).translate(0, .5, 0)), x, y, z, w, h, 1, c, { flat: 1, ...o });
  const shrub = (p, x, z, s) => { bead(p, x, .35 * s, z, .7 * s, '#6cc95a'); bead(p, x + .6 * s, .28 * s, z + .1, .5 * s, '#5bbf50'); };
  const tree = (p, x, z, s, c) => { tub(p, x, 0, z, .28 * s, 1.7 * s, '#8a5a34', { seg: 7, r2: .2 * s, open: 1 }); p.post(x, z, .45 * s); p.ball(x, 2.7 * s, z, 1.35 * s, c, { seg: 9 }); bead(p, x + .85 * s, 2.15 * s, z + .3 * s, .85 * s, c); bead(p, x - .8 * s, 2.3 * s, z - .2 * s, .9 * s, c); };
  // vòng dẹt, khóm hoa nhẹ
  const hoop = (p, x, y, z, r, c) => p.raw(own('hoop', T => new T.RingGeometry(.86, 1.1, 18)), x, y, z, r, r, 1, c, { flat: 1 });
  const bloom = (p, x, z, n, w, d) => { for (let i = 0; i < n; i++) { const a = x + (((i * 37) % 10) / 10 - .45) * w, b = z + (((i * 53) % 10) / 10 - .45) * d; tub(p, a, 0, b, .05, .5, '#4aa84e', { seg: 4, open: 1 }); tub(p, a, .44 + i * .02, b, .09, .2, RAIN[(i * 3 + 6) % 7], { r2: .25, seg: 6 }); p.raw(own('mid', T => new T.CircleGeometry(1, 5).rotateX(-PI / 2)), a, .66 + i * .02, b, .11, 1, .11, '#fff3b0', { flat: 1 }); } };
  // mặt tròn dẹt quay ra trước
  const face = (p, x, y, z, r, c, n = 16, sy = 1) => p.raw(own('face' + n, T => new T.CircleGeometry(1, n)), x, y, z, r, r * sy, 1, c, { flat: 1 });
  // mặt cắt đùn dày theo trục z, mặt trước ở z = d
  const slabOf = (k, d, bev, seg, make, bs = 2) => own(k, T => new T.ExtrudeGeometry(make(T), { depth: d - bev * 2, curveSegments: seg, bevelEnabled: bev > 0, bevelThickness: bev, bevelSize: bev, bevelSegments: bs, steps: 1 }).translate(0, 0, bev));
  const put = (p, g, x, y, z, s, c, o) => p.raw(g, x, y, z, s, s, s, c, o || {});
  // vòng cung nửa đường tròn (vòm sân khấu)
  const arch = (R, r, d) => slabOf(`arch${R}_${r}_${d}`, d, 0, 8, T => { const s = new T.Shape(); s.absarc(0, 0, R, 0, PI, false); s.absarc(0, 0, r, PI, 0, true); s.closePath(); return s; });
  // thân đàn: eo thon, hai bầu tròn
  const BODY = [[0, 0], [1.75, .22], [3, 1.35], [3.1, 2.75], [2.3, 4.1], [2, 4.75], [2.35, 5.7], [2.2, 6.75], [1.2, 7.4], [0, 7.5]];
  const bodyShape = k => T => { const pts = BODY.map(a => new T.Vector2(a[0] * k, (a[1] - 3.4) * k + 3.4)); for (let i = BODY.length - 2; i > 0; i--) pts.push(new T.Vector2(-BODY[i][0] * k, (BODY[i][1] - 3.4) * k + 3.4)); const c = new T.CatmullRomCurve3(pts.map(v => new T.Vector3(v.x, v.y, 0)), true); return new T.Shape(c.getPoints(36).slice(0, 36).map(v => new T.Vector2(v.x, v.y))); };
  // khoá Sol
  const CLEF = [[.05, -.35], [-.4, .02], [-.12, .58], [.55, .52], [.92, -.1], [.5, -.82], [-.3, -.95], [-1.02, -.4], [-1.05, .6], [-.5, 1.6], [.25, 2.5], [.58, 3.4], [.36, 4.25], [.02, 4], [-.12, 3.2], [.1, 1.5], [.35, -.5], [.5, -2], [.18, -2.65], [-.32, -2.55], [-.42, -2.15]];
  const clef = () => own('clef', T => new T.TubeGeometry(new T.CatmullRomCurve3(CLEF.map(a => new T.Vector3(a[0], a[1], 0))), 27, .16, 3));
  // nốt nhạc mập: k = 1 nốt đơn có móc, k = 2 hai nốt nối nhau
  const note = (p, x, y, z, s, c, k) => p.at(x, y, z, 0, q => {
    const head = a => { q.raw(own('head', T => new T.SphereGeometry(1, 8, 4)), a, 0, 0, .42, .32, .3, c, { rz: .35 }); q.box(a + .33, .06, 0, .13, 1.6, .15, c); };
    head(0); if (k === 2) { head(1.15); q.box(.905, 1.5, 0, 1.28, .32, .17, c); }
    else { q.box(.55, 1.32, 0, .5, .3, .15, c, { rz: -.6 }); q.box(.77, .92, 0, .14, .45, .13, c, { rz: -.12 }); }
  }, s);

  C.block({ id: 'music', at: [4, 3], name: 'Nhà Hát', icon: '🎵', ground: '#ffe2c4', high: 17.4,
    build(p) {
      const T = p.T, sx = -4, sy = 1.2;                                                   // tâm sân khấu, mặt sàn

      // ===== sân: khuông nhạc uốn lượn vẽ trên nền
      const wave = u => 7.4 + sin(u * 3.4 - .4) * 1.25, ribbon = (off, w, c, y) => {
        const P = [], I = [], n = 22; for (let i = 0; i <= n; i++) { const x = -11 + 22 * i / n, z = wave(i / n) + off; P.push(x, y, z - w / 2, x, y, z + w / 2); if (i < n) I.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); }
        const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); p.raw(g, 0, 0, 0, 1, 1, 1, c, { flat: 1 });
      };
      ribbon(0, 5.6, '#fff3df', .05); for (let i = -2; i <= 2; i++) ribbon(i * .95, .13, '#b79ae8', .08);
      p.raw(clef(), -9, .1, wave(.09) + .5, .82, .82, .1, VIO, { rx: -PI / 2, flat: 1 });
      [[.27, 1], [.39, 0], [.51, -1], [.63, 0], [.75, 1.5], [.88, .5]].forEach(([u, l], i) => {
        const x = -11 + 22 * u, z = wave(u) + l * .95; p.raw(own('flat', q => new q.CircleGeometry(1, 16).rotateX(-PI / 2)), x, .11, z, .74, 1, .5, RAIN[i], { ry: .35, flat: 1 }); p.slab(x + .6, z - 1.15, .16, 2.3, RAIN[i], .12);
      });

      // ===== sàn sân khấu và thềm phím đàn
      p.solid(-4, -7.9, 16.4, 12); p.box(sx, 0, -8.95, 16, sy, 9.5, DEEP); p.box(sx, sy - .04, -8.95, 16.3, .16, 9.7, WOOD); for (const s of [-1, 1]) for (const [x, z, k] of [[7, -9.2, .8], [6.7, -12.2, 1.1]]) { tub(p, sx + s * x, sy, z, .42 * k, .6 * k, CORAL, { r2: .6 * k, seg: 8 }); bead(p, sx + s * x, sy + 1.25 * k, z, .82 * k, '#6cc95a'); } for (let i = 0; i < 7; i++) quad(p, sx, sy + .13, -5 - i * .8, 13, .07, '#c98a4b', { rx: -PI / 2 });
      p.box(sx, 0, -4, 15.6, .2, 4.2, DEEP);
      const tilt = .42, L = 2.6, zt = -4.3, on = (u, h) => [sy + .12 - sin(tilt) * L * u + cos(tilt) * h, zt + cos(tilt) * L * u + sin(tilt) * h], n = 15, kw = 15.4 / n;
      p.raw(own('wedge', q => new q.ExtrudeGeometry(new q.Shape([[0, 0], [2.4, 0], [0, 1.1]].map(a => new q.Vector2(...a))), { depth: 16, bevelEnabled: false }).rotateY(-PI / 2)), 4, 0, zt, 1, 1, 1, DEEP);
      for (let i = 0; i < n; i++) {
        const x = sx - 7.7 + kw * (i + .5), a = on(.5, .02), down = i === 4 || i === 9 ? -.07 : 0;
        p.box(x, a[0] + down, a[1], kw - .07, .22, L, i % 7 === 0 ? '#fffdf6' : '#fffaf0', { rx: tilt, flat: 1 });
        const d = on(.84, .25); p.raw(own('flat', q => new q.CircleGeometry(1, 16).rotateX(-PI / 2)), x, d[0] + down, d[1], .25, 1, .25, RAIN[i % 7], { rx: tilt, flat: 1 });
        if (![2, 6].includes(i % 7) && i < n - 1) { const b = on(.3, .2); p.box(x + kw / 2, b[0], b[1], .52, .26, 1.5, INK, { rx: tilt, top: '#54487a' }); }
      }
      for (const s of [-1, 1]) { lump(p, sx + s * 8, 0, -3.1, .6, 1.5, 2.9, CORAL, { b: .2 }); bead(p, sx + s * 8, 1.72, -2.3, .34, SUN); }

      // ===== vòm cầu vồng nhiều lớp
      const BOW = [CORAL, HONEY, '#ffe08a', '#7fd8c4', '#8fb6f5'];
      BOW.forEach((c, k) => { const R = 7 - k * .8; put(p, arch(R, R - .95, 1.7), sx, sy, -6.2 - k * 1.55, 1, c, { flat: 1 }); });
      put(p, slabOf('back', .4, 0, 10, q => { const s = new q.Shape(); s.absarc(0, 0, 3.75, 0, PI, false); s.closePath(); return s; }), sx, sy, -12.9, 1, '#a58be8', { flat: 1 });
      for (let i = 0; i < 7; i++) { const a = PI * (i + .5) / 7; quad(p, sx + cos(a) * .7, sy + sin(a) * .7, -12.46, .36, 2.1, i % 2 ? '#c9b6f5' : '#ffe08a', { rz: a - PI / 2 }); }
      for (let i = 0; i <= 14; i++) { const a = PI * (i + .35) / 14.7; half(p, sx + cos(a) * 6.55, sy + sin(a) * 6.55, -4.45, .2, i % 2 ? '#fff6c9' : '#ffffff'); }   // bóng đèn
      // rèm nhung hai bên, diềm rèm trên cao
      for (const s of [-1, 1]) {
        [[5.55, 2.3], [5.05, 3.2], [4.55, 3.9]].forEach(([x, h], i) => { tub(p, sx + s * x, sy + 1.25, -5.5 - i * .1, .24, h - 1.2, i % 2 ? WINE : RED, { r2: .36, seg: 7, open: 1 }); tub(p, sx + s * (x + .06 * i), sy, -5.5 - i * .1, .4, 1.3, i % 2 ? WINE : RED, { r2: .24, seg: 7, open: 1 }); });
        tub(p, sx + s * 5.05, sy + 1.15, -5.5, .82, .2, SUN, { seg: 8 });
      }
      for (let i = 0; i < 7; i++) { const a = PI * (.23 + .54 * i / 6); p.raw(own('swag', T => new T.SphereGeometry(1, 6, 5, 0, PI)), sx + cos(a) * 5.75, sy + sin(a) * 5.75, -5.4, .74, .78, .4, i % 2 ? WINE : RED); half(p, sx + cos(a) * 5.75, sy + sin(a) * 5.75 - .75, -5.2, .13, SUN); }
      // biển tên trên đỉnh vòm
      p.sign(sx, 7.55, -4.1, 'NHÀ HÁT', { w: 6.6, h: 1.75, bg: '#7a4fd0', fg: '#fff3b0', frame: SUN }); p.sign(sx, 7.55, -4.29, 'NHÀ HÁT', { w: 6.6, h: 1.75, bg: '#7a4fd0', fg: '#fff3b0', board: false, ry: PI });
      for (let i = 0; i < 9; i++) for (const y of [7.42, 9.42]) half(p, sx - 3.3 + i * .825, y, -4.05, .13, i % 2 ? CORAL : '#fffbe0');
      note(p, sx - .5, 10, -4.3, 1, CORAL, 2); for (const s of [-1, 1]) bead(p, sx + s * 3.35, 9.72, -4.2, .3, SUN);

      // ===== nhạc cụ trên sân khấu
      p.at(sx, sy + .12, -9.8, 0, q => {                                                   // dàn trống
        tub(q, 0, 1.05, -.5, 1.05, 1.1, RED, { rx: PI / 2, seg: 16 }); hoop(q, 0, 1.05, .66, 1, SUN); tub(q, 0, 1.05, .58, .96, .06, CREAM, { rx: PI / 2, seg: 16, flat: 1 }); note(q, -.22, .72, .7, .62, VIO, 1);
        for (const s of [-1, 1]) { tub(q, s * .55, 2.1, -.1, .5, .5, TEAL, { seg: 12 }); tub(q, s * .55, 2.6, -.1, .52, .06, CREAM, { seg: 12, flat: 1 }); tub(q, s * 1.65, .5, .1, .55, .6, HONEY, { seg: 12 }); tub(q, s * 1.65, 1.1, .1, .57, .07, CREAM, { seg: 12, flat: 1 }); tub(q, s * 1.65, 0, .1, .06, .5, '#8b93a8', { seg: 5 }); tub(q, s * 1.75, 0, -.8, .05, 2.6, '#8b93a8', { seg: 5 }); tub(q, s * 1.75, 2.55, -.8, .75, .16, SUN, { r2: 0, seg: 14, rx: .25 }); }
      });
      p.at(sx + 3.1, sy + .12, -7.3, -.45, q => {                                          // đàn dương cầm hồng
        for (const [a, b] of [[-.8, .55], [.8, .55], [0, -.8]]) tub(q, a, 0, b, .1, .8, '#b84d7e', { seg: 6 }); lump(q, 0, .75, 0, 2.1, .55, 1.5, '#ff8fb8', { b: .15 }); q.ball(.15, 1.02, -.75, .85, '#ff8fb8', { seg: 12, sy: .32 });
        q.box(0, 1, .85, 1.8, .14, .5, CREAM); for (let i = 0; i < 6; i++) q.box(-.72 + i * .29, 1.13, .78, .13, .07, .32, INK); lump(q, -.35, 1.75, -.35, 2, .1, 1.8, '#ffa9ca', { rz: .62, b: .04 }); tub(q, .55, 1.2, -.35, .04, .85, SUN, { seg: 5 });
        tub(q, 0, 0, 1.75, .12, .5, '#b84d7e', { seg: 6 }); tub(q, 0, .5, 1.75, .42, .18, TEAL, { seg: 10 });
      });
      p.at(sx - 3.1, sy + .12, -7.1, .4, q => {                                            // đàn gõ cầu vồng
        for (const s of [-1, 1]) { q.box(s * .95, 0, 0, .12, .85, .9, '#a8683c'); q.box(0, .82, s * .3, 2.3, .1, .1, '#a8683c'); } for (let i = 0; i < 7; i++) q.box(-.96 + i * .32, .93, 0, .26, .1, 1.3 - i * .11, RAIN[i]);
        tub(q, .2, 1.12, .1, .035, .9, CREAM, { seg: 5, rx: PI / 2, rz: .5 }); dot(q, .2, 1.13, .1, .13, CORAL);
      });
      tub(p, sx, sy + .1, -5.15, .38, .08, INK, { seg: 12 }); tub(p, sx, sy + .1, -5.15, .05, 1.5, '#8b93a8', { seg: 6 }); tub(p, sx, sy + 1.55, -5.18, .09, .3, INK, { seg: 7, rx: .35 }); p.ball(sx, sy + 1.95, -5.03, .2, SUN, { seg: 9 });

      // ===== lưng nhà hát: khoá Sol vàng, cửa cho nghệ sĩ
      put(p, clef(), sx + .1, 3.2, -12.98, .52, SUN, { ry: PI, flat: 1 }); p.at(sx, 0, -13.72, PI, q => { q.door(-4.6, 0, 0, 1.3, 1.05, TEAL); for (let i = 0; i < 12; i++) quad(q, -7 + i * 1.27, .3, .02, .55, .55, RAIN[i % 7]); });

      // ===== loa: vỏ loa đứng yên, màng loa nhún theo nhịp
      const SP = [[-11.05, -5], [3.05, -5]]; for (const [x, z] of SP) { lump(p, x, sy + .1, z, 1.55, 1.75, 1.2, '#4b4470', { b: .15 }); lump(p, x, sy + 1.85, z, 1.3, 1.2, 1.1, VIO, { b: .15 }); hoop(p, x, sy + .98, z + .62 + .02, .58, SUN); hoop(p, x, sy + 2.46, z + .56 + .02, .4, SUN); }
      p.part(0, 0, 0, q => { for (const [x, z] of SP) { face(q, x, sy + .98, z + .63, .54, '#2f2950'); face(q, x, sy + .98, z + .65, .4, '#4b4470'); bead(q, x, sy + .98, z + .64, .23, CORAL, { sz: .6 }); face(q, x, sy + 2.46, z + .57, .36, '#2f2950'); bead(q, x, sy + 2.46, z + .575, .17, TEAL, { sz: .6 }); } }, (g, t) => { g.position.z = Math.max(0, sin(t * 7)) * .13; });

      // ===== cái trống lớn làm bệ và cây đàn guitar biết cười, lắc lư theo nhạc
      const gx = 8.5, gz = -8.3, top = 1.75; p.post(gx, gz, 3.95);
      tub(p, gx, 0, gz, 3.7, 1.7, RED, { seg: 22, open: 1 }); for (const y of [.02, 1.45]) tub(p, gx, y, gz, 3.85, .3, SUN, { seg: 22 }); tub(p, gx, 1.72, gz, 3.6, .06, CREAM, { seg: 22, flat: 1 });
      for (let i = 0; i < 20; i++) { const a = (i + .5) * PI / 10; p.at(gx + sin(a) * 3.76, .33, gz + cos(a) * 3.76, a, q => quad(q, i % 2 ? .37 : -.37, 0, 0, .13, 1.36, CREAM, { rz: i % 2 ? .57 : -.57 })); }
      p.part(gx, top, gz, q => {
        q.raw(slabOf('body', 1.6, .2, 6, bodyShape(.94), 1), 0, .2, -.8, 1, 1, 1, AMBER, { top: '#e07a35' });
        q.raw(slabOf('bind', .1, 0, 6, bodyShape(.965)), 0, .2, .74, 1, 1, 1, CREAM, { flat: 1 }); q.raw(slabOf('face', .1, 0, 6, bodyShape(.89)), 0, .2, .79, 1, 1, 1, '#ff9a3c', { top: '#ffd166', flat: 1 });
        // miệng là lỗ đàn, mắt, má hồng
        face(q, 0, 3.85, .92, 1.24, TEAL, 24); face(q, 0, 3.85, .94, 1.1, CREAM, 24); face(q, 0, 3.85, .96, .96, '#5b2333', 24); face(q, 0, 3.36, .98, .46, '#ff7f93', 16, .72);
        for (const s of [-1, 1]) { face(q, s * 1.12, 5.7, .93, .52, '#8a3f1e', 18, 1.18); face(q, s * 1.12, 5.7, .95, .48, '#ffffff', 18, 1.2); face(q, s * 1.07, 5.66, .97, .34, INK, 16, 1.2); face(q, s * 1.07 + .11, 5.85, .99, .12, '#ffffff', 8); face(q, s * 1.07 - .1, 5.5, .99, .06, '#ffffff', 8); face(q, s * 1.66, 4.85, .91, .34, '#ff8a80', 14, .65); q.box(s * .98, 6.5, .92, .36, .12, .08, '#8a3f1e', { rz: s * .4 }); q.box(s * 1.28, 6.5, .92, .36, .12, .08, '#8a3f1e', { rz: -s * .4 }); }
        lump(q, 0, 1.35, .85, 2.5, .42, .24, '#7a3f22', { b: .1 }); q.box(0, 1.72, .92, 1.9, .1, .14, CREAM); for (let i = 0; i < 5; i++) dot(q, -.72 + i * .36, 1.55, 1.1, .09, SUN);
        // cần đàn, phím, chấm tròn
        q.box(0, 6.6, .42, 1, 6.1, .52, '#7a3f22', { top: '#8f4e2b' }); for (let i = 0; i < 8; i++) q.box(0, 7.3 + i * .68, .9, 1, .07, .1, '#fff0c9'); for (const i of [1, 3, 5]) tub(q, 0, 7.68 + i * .68, .92, .14, .05, i === 3 ? CORAL : CREAM, { rx: PI / 2, seg: 10, flat: 1 });
        // đầu đàn và khoá lên dây
        lump(q, 0, 12.5, .5, 1.75, 2.1, .5, CORAL, { b: .2, rx: -.1 }); q.box(0, 12.55, .74, 1.05, .14, .24, CREAM); q.ball(0, 14.5, .28, .55, CORAL, { seg: 10, sz: .45 }); put(q, clef(), 0, 13.55, .82, .2, CREAM, { flat: 1 });
        for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { tub(q, s * .8, 12.95 + i * .55, .45, .07, .35, '#cbd2e0', { rz: -s * PI / 2, seg: 6 }); bead(q, s * 1.28, 12.95 + i * .55, .45, .23, SUN); }
        for (let i = 0; i < 4; i++) q.box(-.33 + i * .22, 1.75, 1.0, .035, 10.85, .03, '#fffbe8', { flat: 1 });
        for (const s of [-1, 1]) bead(q, s * 1.05, .14, .15, .55, INK, { sy: .5, sz: 1.5 });
      }, (g, t) => { g.rotation.z = sin(t * 2.1) * .045; g.rotation.y = sin(t * 1.05) * .1; g.position.y = top + Math.abs(sin(t * 2.1)) * .1; });

      // ===== nốt nhạc bay vòng quanh cần đàn; dải khuông nhạc lượn trên nóc vòm
      p.part(gx, 9.6, gz, q => { for (let i = 0; i < 7; i++) { const a = i * PI * 2 / 7, r = 3.7 + (i % 2) * .4; q.at(sin(a) * r, i * .62, cos(a) * r, a, w => note(w, 0, 0, 0, .95, RAIN[i], i % 3 === 1 ? 2 : 1)); } }, (g, t) => { g.rotation.y = t * .55; g.position.y = 9.6 + sin(t * 1.7) * .35; });
      p.part(sx - 2.4, 11.6, -8, q => {
        const f = u => sin(u * 5.6) * .85 + u * 1.2, w = 11;
        for (let l = -1; l <= 1; l++) for (let i = 0; i < 16; i++) { const a = i / 16, b = (i + 1) / 16, dy = f(b) - f(a), dx = w / 16; q.box((a + b) / 2 * w - w / 2, (f(a) + f(b)) / 2 + l * .55, 0, Math.hypot(dx, dy) + .05, .15, .12, l ? '#fffaf0' : '#ffd6e8', { rz: Math.atan2(dy, dx), flat: 1 }); }
        [.1, .36, .62, .88].forEach((u, i) => note(q, u * w - w / 2, f(u) + [.2, -.3, .3, -.2][i], .22, .95, RAIN[[0, 3, 1, 4][i]], i % 2 ? 2 : 1));
      }, (g, t) => { g.position.y = 11.6 + sin(t * 1.4) * .4; g.rotation.z = sin(t * 1.1) * .06; g.rotation.y = sin(t * .7) * .25; });

      // ===== hai bên: máy gõ nhịp, máy hát loa kèn, cây, đèn nốt nhạc
      p.at(-14.4, 0, -3.6, .25, q => { q.solid(0, 0, 1.9, 1.6); lump(q, 0, 0, 0, 2.1, .45, 1.7, '#8f4e2b', { b: .12 }); tub(q, 0, .4, 0, 1.2, 3.2, '#d98a4a', { r2: .5, seg: 4, ry: PI / 4 }); q.box(0, .75, .8, .82, 2.3, .06, CREAM, { rx: -.153, flat: 1 }); for (let i = 0; i < 5; i++) q.box(0, 1.05 + i * .4, .8 - i * .0616, .5, .08, .05, RAIN[i]); q.box(0, .8, .9, .1, 3, .06, INK, { rx: -.153, rz: -.26 }); lump(q, .52, 2.6, .66, .55, .45, .2, CORAL, { b: .08, rz: -.26 }); q.ball(0, 3.65, 0, .24, SUN, { seg: 8 }); });
      p.at(14, 0, -2.6, -.3, q => { q.solid(0, 0, 1.8, 1.8); lump(q, 0, 0, 0, 1.7, 1, 1.7, '#8f4e2b', { b: .12 }); lump(q, 0, .95, 0, 1.9, .16, 1.9, SUN, { b: .06 }); tub(q, 0, 1.1, .1, .78, .07, INK, { seg: 18 }); tub(q, 0, 1.15, .1, .28, .05, CORAL, { seg: 10 }); tub(q, .1, 1.1, -.78, .11, 1.3, SUN, { seg: 7 }); tub(q, .1, 2.3, -.8, .16, 1.75, TEAL, { r2: 1.15, seg: 10, rx: 1.05 }); q.raw(own('horn', w => new w.CircleGeometry(1, 10).rotateX(-PI / 2)), .1, 3.19, .75, .98, 1, .98, '#1f7f78', { rx: 1.05, flat: 1 }); q.raw(own('rim', T => new T.TorusGeometry(1, .1, 4, 12)), .1, 3.19, .75, 1.08, 1.08, 1.08, SUN, { rx: 1.05 - PI / 2 }); bead(q, .1, 3.25, .84, .24, SUN); note(q, -.25, .3, .87, .38, SUN, 1); });
      const nlamp = (x, z) => { tub(p, x, 0, z, .34, .3, DEEP, { seg: 8 }); tub(p, x, 0, z, .11, 3.3, DEEP, { seg: 6 }); tub(p, x, 3.15, z, .12, .16, SUN, { r2: .3, seg: 8 }); note(p, x, 3.62, z, 1.15, '#ffdf6b', 1); p.post(x, z, .3); };   // đèn đường hình nốt nhạc
      for (const s of [-1, 1]) { nlamp(s * 15.4, 15); p.bench(s * 14.2, 8.4, -s * PI / 2); bloom(p, s * 14.2, 11.5, 5, 2.4, 2); shrub(p, s * 14.2 - .3, 14, .9); }
      nlamp(15.4, 1.2); tree(p, -14.6, -9.2, 1.1, '#ff9fc0'); p.tree(-14.4, -14.4, { kind: 'pine' }); tree(p, 14.6, -14.4, 1.1, '#6cc95a'); bloom(p, 8, -2.9, 7, 6, 1.2); shrub(p, 12.5, -4.2, .9); bloom(p, -14.4, -6, 4, 2, 1);
    } });
})();


// Khu Công Viên: vòng quay khổng lồ mặt trời, cầu trượt chú voi, hồ vịt có thuyền vịt vàng
(function () {
  const C = G.CITY, PI = Math.PI, sin = Math.sin, cos = Math.cos;
  const CORAL = '#ff7a6b', SUN = '#ffcb45', CREAM = '#fff6e2', MINT = '#5fd0b5', SKY = '#5fb8f3', LILAC = '#b48cff', PINK = '#ff9ec4', INK = '#2b2140', ELE = '#86b4ee', ELE2 = '#6c9ce0', WOOD = '#b9774a';
  const RAIN = [CORAL, '#ff9f43', SUN, '#7ed957', MINT, SKY, LILAC, PINK];
  const geo = {}, mem = (k, f) => geo[k] || (geo[k] = f(window.THREE));
  const dot = k => mem('dot' + k, T => k === 'd' ? new T.IcosahedronGeometry(1, 0) : new T.OctahedronGeometry(1, k));
  const bead = (p, x, y, z, r, c, o = {}) => p.raw(dot(o.k || 0), x, y, z, r * (o.sx || 1), r * (o.sy || 1), r * (o.sz || 1), c, o);
  // cầu ít mặt (bóng mượt nhờ pháp tuyến tròn): nhỏ 32, vừa 72 tam giác, to thì dùng p.ball
  const orb = (p, x, y, z, r, c, o = {}) => r > 1.1 ? p.ball(x, y, z, r, c, o) : p.raw(dot(o.k || (r < .16 ? 0 : r < .5 ? 1 : 2)), x, y, z, r * (o.sx || 1), r * (o.sy || 1), r * (o.sz || 1), c, o);
  const hoop = (p, z, r, k, c, n) => p.raw(mem('hoop' + r, T => new T.TorusGeometry(r, k, 4, n)), 0, 0, z, 1, 1, 1, c);
  const tree = (p, x, z, s, c = '#57b84a', d = '#8edb6a') => { p.cyl(x, 0, z, .28 * s, 1.7 * s, '#8a5a34', { seg: 5, r2: .2 * s, open: true }); p.post(x, z, .45 * s); p.raw(dot(2), x, 2.75 * s, z, 1.42 * s, 1.35 * s, 1.35 * s, c, { top: d }); for (const [a, b, e, w] of [[.8, 2.15, .35, .98], [-.8, 2.25, .1, 1]]) orb(p, x + a * s, b * s, z + e * s, w * s, c, { top: d, k: s > 1 ? 2 : 1 }); };
  const flowers = (p, x, z, n, w, d) => { for (let i = 0; i < n; i++) { const a = x + ((i * 37 % 10) / 10 - .45) * w, b = z + ((i * 53 % 10) / 10 - .45) * d, c = [PINK, SUN, '#ff9f43', LILAC, '#ffffff'][i % 5]; p.cyl(a, 0, b, .05, .5, '#4aa84e', { seg: 3, open: true }); bead(p, a, .56, b, .25, c, { sy: .6 }); bead(p, a, .69, b, .12, i % 5 === 1 ? '#ff9f43' : SUN, { sy: .5 }); } };
  const flat = (p, x, z, rx, rz, c, y, n = 20) => p.raw(mem('flat' + n, T => new T.CircleGeometry(1, n).rotateX(-PI / 2)), x, y, z, rx, 1, rz, c, { flat: 1 });
  // thanh nối hai điểm trong mặt phẳng đứng (cùng z)
  const bar = (p, x1, y1, x2, y2, z, w, d, c) => p.box(x1, y1, z, w, Math.hypot(x2 - x1, y2 - y1), d, c, { rz: -Math.atan2(x2 - x1, y2 - y1) });
  // mặt cười: mắt, má, miệng; đặt trên mặt trước ở z
  const smile = (p, x, y, z, s) => {
    for (const k of [-1, 1]) { orb(p, x + k * .42 * s, y + .16 * s, z, .15 * s, INK, { sy: 1.3, sz: .5 }); bead(p, x + k * .42 * s + .05 * s, y + .24 * s, z + .09 * s, .05 * s, '#ffffff'); bead(p, x + k * .72 * s, y - .14 * s, z - .02 * s, .16 * s, '#ff8f7d', { k: 1, sz: .3 }); }
    for (let i = 0; i < 6; i++) { const a = PI * (1.2 + i * .12); p.box(x + cos(a) * .42 * s, y + .06 * s + sin(a) * .42 * s, z, .13 * s, .08 * s, .05, '#a8434f', { rz: a + PI / 2 }); }
  };

  // ----- cầu trượt: máng cong quét theo đường vòi voi
  const PATH = [[6.95, -10.6], [6.62, -8.9], [5.35, -7.4], [3.4, -6.2], [1.8, -5], [.95, -3.7], [.75, -2.5]];                 // [y, z]
  const at = u => { const n = PATH.length - 1, f = Math.min(.9999, Math.max(0, u)) * n, i = f | 0, t = f - i, g = k => PATH[Math.max(0, Math.min(n, k))], h = j => { const [a, b, c, d] = [g(i - 1)[j], g(i)[j], g(i + 1)[j], g(i + 2)[j]]; return .5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t); }; return [h(0), h(1)]; };
  const lean = u => { const a = at(u - .02), b = at(u + .02); return Math.atan2(a[0] - b[0], b[1] - a[1]); };
  const sweep = (k, prof) => mem(k, T => {
    const P = [], I = [], m = prof.length, n = 14;
    for (let i = 0; i <= n; i++) { const u = i / n, [y, z] = at(u), a = lean(u), w = 1 + Math.max(0, .25 - u) * .3 + Math.max(0, u - .8) * .9; for (const [x, h] of prof) P.push(x * w, y + h * cos(a), z + h * sin(a)); }
    for (let i = 0; i < n; i++) for (let j = 0; j < m - 1; j++) { const a = i * m + j, b = a + m; I.push(a, b, a + 1, a + 1, b, b + 1); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g;
  });
  const INNER = [[-.78, .55], [-.74, .12], [-.45, -.06], [.45, -.06], [.74, .12], [.78, .55]], OUTER = [[.78, .55], [.95, .62], [1.08, .45], [1.02, -.05], [.6, -.42], [-.6, -.42], [-1.02, -.05], [-1.08, .45], [-.95, .62], [-.78, .55]];

  // ----- bạn nhỏ ngồi trong cabin vòng quay: tai tròn, tai dài, tai nhọn
  const buddy = (p, x, y, z, c, ear, r = .34) => {
    orb(p, x, y, z, r, c);
    for (const s of [-1, 1]) { if (ear === 'long') bead(p, x + s * .13, y + .5, z, .11, c, { sy: 3 }); else if (ear === 'tri') bead(p, x + s * .22, y + .3, z, .15, c, { sy: 1.4 }); else bead(p, x + s * .27, y + .27, z, .16, c); bead(p, x + s * .13, y + .04, z + r * .92, .06, INK); }
    bead(p, x, y - .08, z + r * .95, .08, ear === 'duck' ? '#ff8a2b' : '#ffffff', { sx: 1.3, sy: .7 });
  };
  const duck = (p, x, y, z, s, c, ry = 0) => p.at(x, y, z, ry, q => {                                                       // vịt bơi, đầu hướng +z
    orb(q, 0, .3, 0, .5, c, { k: 1, sy: .75, sz: 1.35 }); bead(q, 0, .55, -.68, .22, c, { sy: 1.2, sz: 1.3 }); orb(q, 0, .95, .42, .38, c, { seg: 9 }); bead(q, 0, .87, .84, .16, '#ff8a2b', { sx: 1.3, sy: .5, sz: 1.3 });
    for (const k of [-1, 1]) { bead(q, k * .17, 1.04, .72, .06, INK); bead(q, k * .48, .38, -.08, .3, c === '#ffffff' ? '#e6eefb' : '#ffc02e', { sx: .5, sy: .75, sz: 1.4 }); }
  }, s);

  const WY = 11, WZ = -11.4, R = 6.7, turn = t => t * .16;                                                                 // tâm, bán kính, tốc độ vòng quay

  C.block({ id: 'park', at: [1, 3], name: 'Công Viên Lãm Làng', icon: '🎡', ground: '#a3dc78', high: 21,
    build(p) {
      // ---- nền: lối dạo màu kem, vạt cỏ sáng
      for (const [x, z, r] of [[-7.5, 5, 2.6], [7.5, 10.5, 2.8], [-6.5, 13, 1.8], [8, 3, 1.7]]) flat(p, x, z, r, r * .8, '#b8e88f', .15, 16);
      const quad = (x, z, w, d, c, y) => p.raw(mem('quad', T => new T.PlaneGeometry(1, 1).rotateX(-PI / 2)), x, y, z, w, 1, d, c, { flat: 1 });
      quad(0, 5.3, 4.6, 20.6, '#f0d6a0', .16); flat(p, 0, -4.4, 5.6, 2.3, '#f0d6a0', .165, 24); quad(0, 5.3, 3.8, 20.6, '#fbe8bf', .19); flat(p, 0, -4.4, 5.1, 1.9, '#fbe8bf', .195, 24);
      for (let i = 0; i < 6; i++) quad(i % 2 ? .8 : -.8, -1 + i * 3.1, 1.5, 1.1, i % 3 ? '#f6d99b' : '#ffd0b8', .22);

      // ---- bệ vòng quay như sân khấu, biển tên có bóng đèn
      p.soft(0, 0, WZ, 11.6, 1.7, 6.4, CORAL, { b: .3 }); p.box(0, 1.6, WZ, 11.9, .24, 6.7, CREAM); p.box(0, 0, WZ, 11.9, .3, 6.7, '#d95b50'); p.solid(0, WZ, 12, 6.8);
      p.sign(0, .38, WZ + 3.42, 'CÔNG VIÊN LÃM LÀNG', { w: 7.3, h: 1.14, bg: '#fff6e2', fg: '#e2503f', frame: SUN });
      for (const s of [-1, 1]) { for (let i = 0; i < 3; i++) p.box(s * 4.65, 0, WZ + 4.2 - i * .4, 1.7, .5 + i * .5, .4, i % 2 ? CREAM : '#ffe1a8'); p.solid(s * 4.65, WZ + 3.9, 1.8, 1.4); }
      for (let i = 0; i < 9; i++) bead(p, -3.2 + i * .8, 1.86, WZ + 3.36, .18, i % 2 ? '#fffbd0' : SUN);
      for (const s of [-1, 1]) for (const z of [-2.1, 2.1]) { bar(p, s * 4.6, 1.7, 0, WY, WZ + z, .5, .42, CREAM); p.box(s * 4.6, 1.8, WZ + z, 1.1, .34, .9, SUN); }
      for (const z of [-2.1, 2.1]) p.box(0, 5.6, WZ + z, 5.6, .32, .3, SUN);
      p.cyl(0, WY, WZ - 2.4, .42, 4.9, '#e8a92f', { rx: PI / 2, seg: 12 });
      // mặt trời cười ở trục
      for (let i = 0; i < 12; i++) { const a = i * PI / 6; p.cone(cos(a) * 1.3, WY + sin(a) * 1.3, WZ + 2.55, .42, .95, i % 2 ? '#ff9f43' : '#ffb52e', { seg: 5, open: true, rz: a - PI / 2 }); }
      p.cyl(0, WY, WZ + 2.4, 1.5, .4, SUN, { rx: PI / 2, seg: 18, r2: 1.38 }); smile(p, 0, WY + .05, WZ + 2.84, 1.25);

      p.part(0, WY, WZ, q => {
        for (const z of [-1, 1]) {
          hoop(q, z, R, .19, CREAM, 30); hoop(q, z, 3.7, .13, CORAL, 18);
          for (let i = 0; i < 8; i++) { const a = i * PI / 4; q.box(cos(a) * .3, sin(a) * .3, z, .2, R - .3, .16, RAIN[i], { rz: a - PI / 2 }); }
        }
        for (let i = 0; i < 8; i++) { const a = i * PI / 4; q.cyl(cos(a) * R, sin(a) * R, -1.15, .13, 2.3, SUN, { rx: PI / 2, seg: 5, open: true }); for (let j = 1; j < 4; j++) { const b = a + j * PI / 16; bead(q, cos(b) * R, sin(b) * R, 1.2, .24, j === 2 ? RAIN[i] : '#fffbd0'); } }
      }, (g, t) => { g.rotation.z = turn(t); });

      // tám cabin luôn đứng thẳng: dời đỉnh hình theo góc quay
      let ends = [];
      const FACE = [['#c98a52', 'round'], ['#ffffff', 'long'], ['#ffb566', 'tri'], ['#ffd84d', 'duck'], ['#b9b4c4', 'round'], ['#ffb3c4', 'tri'], ['#7ed957', 'round'], ['#ff9f43', 'tri']];
      p.part(0, WY, WZ, q => {
        ends = [];
        for (let i = 0; i < 8; i++) {
          const a = i * PI / 4, x = cos(a) * R, y = sin(a) * R, c = RAIN[i];
          q.at(x, y, 0, 0, e => {
            e.cone(0, -.32, 0, 1.15, .62, c, { seg: 8, open: true }); e.cyl(0, -.42, 0, 1.15, .12, CREAM, { seg: 8, open: true }); bead(e, 0, .38, 0, .18, SUN);
            for (const s of [-1, 1]) e.box(s * .82, -1.45, 0, .1, 1.1, .1, CREAM);
            e.cyl(0, -2.05, 0, .62, .75, c, { r2: .95, seg: 8, open: true }); e.cyl(0, -1.36, 0, 1.02, .13, CREAM, { seg: 8 });
            buddy(e, 0, -1, .16, ...FACE[i]);
          });
          ends.push([q.P.length / 3, x, y]);
        }
      }, (g, t) => {
        const P = g.children[0].geometry.attributes.position, B = g.userData.base || (g.userData.base = P.array.slice()); let v = 0;
        for (let i = 0; i < 8; i++) {
          const [end, x, y] = ends[i], a = i * PI / 4 + turn(t), w = sin(t * 1.3 + i) * .07, cw = cos(w), sw = sin(w), nx = cos(a) * R, ny = sin(a) * R;
          for (; v < end; v++) { const u = B[v * 3] - x, h = B[v * 3 + 1] - y; P.array[v * 3] = nx + u * cw - h * sw; P.array[v * 3 + 1] = ny + u * sw + h * cw; }
        }
        P.needsUpdate = true;
      });

      // ---- cầu trượt chú voi
      p.at(-11, 0, 0, 0, q => {
        flat(q, 0, -3, 2.6, 2, '#e9bd72', .17, 20); flat(q, 0, -3, 2.3, 1.7, '#ffe2a0', .19, 20);                          // hố cát
        for (const s of [-1, 1]) for (const z of [-13.6, -10.6]) { q.cyl(s * 1.35, 0, z, .85, 3, ELE2, { seg: 10, r2: .8, top: ELE, open: true }); if (z > -11) for (let i = -1; i < 2; i++) bead(q, s * 1.35 + i * .45, .2, z + .76, .24, CREAM, { sz: .6 }); }
        orb(q, 0, 4, -12.2, 2.45, ELE, { sz: 1.08 }); q.raw(dot(3), 0, 4.75, -9.7, 2.15, 1.7, 1.8, ELE);
        for (const s of [-1, 1]) {
          q.raw(dot(2), s * 2.65, 5.1, -10.1, 1.8, 2, .36, ELE2, { ry: s * .3 }); q.raw(dot(2), s * 2.68, 5.05, -9.84, 1.34, 1.52, .28, PINK, { ry: s * .3 });
          orb(q, s * 1.55, 5, -8.46, .32, INK, { sy: 1.3, sz: .6, ry: s * .7 }); bead(q, s * 1.55 + .1, 5.2, -8.22, .11, '#ffffff'); bead(q, s * 1.72, 4.22, -8.62, .3, '#ff9fb2', { k: 1, sy: .75, sz: .5, ry: s * .7 });
          for (let i = 0; i < 2; i++) q.box(s * (1.78 + i * .1), 5.3 - i * .14, -8.5 - i * .06, .28, .07, .07, INK, { rz: s * (.7 - i * .3) });
          q.cone(s * 1.35, 3.6, -8.4, .22, 1.1, '#fffdf4', { seg: 6, open: true, rx: 1.35, rz: -s * .15 });
        }
        q.raw(sweep('in', INNER), 0, 0, 0, 1, 1, 1, SUN, { flat: 1 }); q.raw(sweep('out', OUTER), 0, 0, 0, 1, 1, 1, ELE, { flat: 1 });
        const [ey, ez] = at(1); q.raw(mem('cap', T => new T.ShapeGeometry(new T.Shape([...INNER, ...OUTER.slice(1, -1)].map(a => new T.Vector2(...a))))), 0, ey, ez, 1.18, 1, 1, ELE, { flat: 1, rx: lean(1) });   // miệng máng
        q.cyl(0, 0, -4.4, .22, 1, ELE2, { seg: 6, open: true });
        // chòi trên lưng, mái sọc, cờ
        q.cyl(0, 6, -12.2, 1.95, .35, SUN, { seg: 14 }); for (const s of [-1, 1]) { q.box(s * 1.35, 6.95, -12.2, .12, .14, 2.3, CREAM); for (const z of [-12.6, -11.8]) q.box(s * 1.35, 6.3, z, .12, .7, .12, CREAM); }
        for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) q.box(a * 1.3, 6.3, -12.2 + b * 1.2, .18, 2.2, .18, CREAM);
        for (let i = 0; i < 10; i++) q.raw(mem('tent', T => new T.CylinderGeometry(0, 1, 1, 1, 1, true, 0, PI / 5).translate(0, .5, 0)), 0, 8.4, -12.2, 2.35, 1.7, 2.35, i % 2 ? CREAM : CORAL, { ry: i * PI / 5, flat: 1 });
        q.cyl(0, 8.28, -12.2, 2.36, .16, SUN, { seg: 10, open: true }); q.box(0, 9.9, -12.2, .1, 1.3, .1, WOOD); q.box(.5, 10.6, -12.2, .95, .55, .06, SKY);
        // thang leo
        for (const z of [-12.8, -11.6]) bar(q, -4.1, 0, -1.7, 6.9, z, .16, .16, CORAL); for (let i = 1; i < 9; i++) q.box(-4.1 + 2.4 * i / 9.3, 6.9 * i / 9.3, -12.2, .16, .12, 1.2, SUN);
        q.solid(0, -11.7, 5, 6); q.solid(0, -5.5, 2.3, 6.4); q.solid(-3.5, -12.2, 2, 1.6);
      });
      // thỏ con trượt vòi voi
      p.part(-11, 0, 0, q => { orb(q, 0, .42, 0, .42, '#ff7aa2', { seg: 9 }); orb(q, 0, 1.05, 0, .42, '#fffaf5', { seg: 10 }); for (const s of [-1, 1]) { orb(q, s * .17, 1.62, -.05, .12, '#fffaf5', { k: 1, sy: 2.6, rz: -s * .15 }); bead(q, s * .15, 1.1, .38, .06, INK); orb(q, s * .5, 1.05, .05, .14, '#fffaf5', { k: 1, sy: 1.8, rz: -s * .7 }); orb(q, s * .22, .18, .5, .16, '#fffaf5', { sz: 1.5 }); } bead(q, 0, 1, .42, .07, PINK, { k: 1 }); },
        (g, t) => { const k = t % 6, u = Math.min(1, Math.max(0, (k - 1) / 2.2)), e = u * u * (1.6 - .6 * u), [y, z] = at(e), out = Math.max(0, k - 3.2), hop = k > 3.4 ? Math.abs(sin((k - 3.4) * 5)) * .8 : 0, s = k < .4 ? k / .4 : k > 5.6 ? (6 - k) / .4 : 1; g.position.y = (k > 3.3 ? Math.max(.2, y - (k - 3.3) * 3) : y) + hop; g.position.z = z + Math.min(.45, out); g.rotation.x = k > 3.2 ? 0 : lean(e) * .75; g.scale.setScalar(Math.max(.01, s)); });

      // ---- hồ vịt
      const X = 10.9, Z = -8.3;
      p.cyl(X, 0, Z, 5.15, .26, '#ecd49a', { seg: 24 }); flat(p, X, Z, 4.7, 4.7, '#48bdea', .3, 28); flat(p, X, Z, 4, 4, '#69cff3', .32, 24); p.post(X, Z, 5.2);
      for (let i = 0; i < 17; i++) { const a = i * PI / 8.5; if (i === 4) continue; p.raw(dot('d'), X + cos(a) * 4.95, .22, Z + sin(a) * 4.95, .58 + (i % 3) * .1, .38 + (i % 2) * .12, .45, i % 2 ? '#c3c9d8' : '#e3e6ee', { ry: i }); }
      flat(p, X, Z, 1.45, 1.45, '#8ed468', .52, 14); p.cyl(X, .1, Z, 1.6, .4, '#d9b878', { seg: 14, r2: 1.45 });              // đảo nhỏ có nhà vịt
      p.box(X, .5, Z - .1, 1.6, 1.25, 1.4, '#ffe2b0'); p.roof(X, 1.72, Z - .1, 2.1, 1.1, 1.85, CORAL); p.cyl(X, .95, Z + .58, .42, .06, '#7a4a2c', { rx: PI / 2, seg: 10 }); p.box(X, .5, Z + .6, .84, .46, .06, '#7a4a2c'); bead(p, X, 2.1, Z + .86, .18, PINK, { k: 1, sz: .4 }); p.box(X, .5, Z + 1.05, .7, .08, .9, WOOD, { rx: .25 });
      for (const [dx, dz, c] of [[-3.9, 1.5, PINK], [-3.4, 2.4, '#ffffff'], [3.6, 2, PINK], [2.9, -3, '#ffffff'], [-2.9, -3, PINK]]) { flat(p, X + dx, Z + dz, .58, .58, '#4fb356', .36, 9); for (let i = 0; i < 5; i++) bead(p, X + dx + cos(i * 1.26) * .16, .5, Z + dz + sin(i * 1.26) * .16, .15, c, { sy: 1.3 }); bead(p, X + dx, .55, Z + dz, .1, SUN); }
      for (const [dx, dz] of [[4.6, -1.8], [4.1, -2.9], [-4.6, -1.6]]) for (let i = 0; i < 3; i++) { const h = 1.5 + i * .35; p.cyl(X + dx + i * .24, .1, Z + dz - i * .16, .06, h, '#4aa84e', { seg: 3, open: true }); p.cyl(X + dx + i * .24, h - .15, Z + dz - i * .16, .15, .55, '#9a5f38', { seg: 5 }); }
      for (let i = 0; i < 5; i++) p.box(X + .65, .3, Z + 3.65 + i * .42, 1.7, .14, .36, i % 2 ? '#d79a58' : WOOD); for (const s of [-1, 1]) p.cyl(X + .65 + s * .85, .1, Z + 3.7, .13, 1.1, '#8a5a34', { seg: 6 });   // cầu gỗ cho vịt ăn
      // thuyền vịt vàng dẫn đàn vịt con
      p.part(X, .3, Z, q => {
        q.at(3, 0, 0, 0, e => {
          e.raw(dot(3), 0, .35, 0, 1, .75, 1.45, '#ffd23f'); e.box(0, .68, -.2, 1.2, .42, 1.3, '#fff0c4'); orb(e, 0, 1.1, -1.35, .42, '#ffc02e', { sy: 1.1 }); e.cyl(0, .75, .95, .45, .8, '#ffd23f', { seg: 8, r2: .38, open: true }); e.raw(dot(3), 0, 1.95, 1.05, .74, .74, .74, '#ffd23f'); orb(e, 0, 1.8, 1.82, .36, '#ff8a2b', { sy: .4, sz: 1.15 });
          for (const s of [-1, 1]) { orb(e, s * .33, 2.15, 1.63, .12, INK, { sy: 1.3 }); bead(e, s * .33 + .04, 2.22, 1.75, .045, '#ffffff'); bead(e, s * .52, 1.86, 1.55, .13, '#ff9f8f'); orb(e, s * .98, .62, -.1, .55, '#ffc02e', { sx: .4, sy: .65, sz: 1.5, rz: s * .2 }); }
          e.cyl(0, 2.62, .98, .5, .06, CORAL, { seg: 10 }); e.cyl(0, 2.64, .98, .32, .34, CORAL, { seg: 8 });
          buddy(e, -.3, 1.32, -.2, '#c98a52', 'round', .32); buddy(e, .34, 1.3, -.2, '#ffffff', 'long', .3);
        });
        for (let i = 0; i < 4; i++) { const a = .85 + i * .48; duck(q, cos(a) * 3, 0, -sin(a) * 3, .62 - i * .03, i === 3 ? '#ffffff' : '#ffd84d', a); }
      }, (g, t) => { g.rotation.y = -t * .22; g.position.y = .3 + sin(t * 2.2) * .05; });

      // ---- xe bong bóng
      p.at(5.6, 0, -2.9, -.12, q => {
        q.box(0, .5, 0, 1.7, .9, 1, MINT, { top: '#a5ecd8' }); q.box(0, 1.36, 0, 1.85, .12, 1.15, CREAM); for (const s of [-1, 1]) { q.cyl(s * .55, .4, .55, .4, .12, INK, { rx: PI / 2, seg: 10 }); bead(q, s * .55, .4, .68, .2, SUN, { sz: .3 }); } bead(q, 0, 1, .52, .26, CREAM, { k: 1, sz: .3 });
        [[-.7, 3.5, 0], [.1, 3.9, .1], [.8, 3.4, 0], [-.35, 4.5, -.1], [.55, 4.6, 0]].forEach(([x, y, z], i) => { bar(q, 0, 1.4, x, y - .4, z, .035, .035, '#ffffff'); orb(q, x, y, z, .43, RAIN[(i * 3 + 5) % 8], { k: 2, sy: 1.18 }); bead(q, x - .13, y + .2, z + .37, .08, '#ffffff'); });
        q.post(0, 0, 1);
      });
      // ---- thỏ cắt tỉa từ bụi cây
      p.at(-6.6, 0, -3.6, .15, q => { q.cyl(0, 0, 0, .75, .6, CORAL, { r2: .9, seg: 10 }); q.cyl(0, .55, 0, .98, .16, CREAM, { seg: 10 }); orb(q, 0, 1.35, 0, .85, '#4fae55', { top: '#8edb6a' }); orb(q, 0, 2.45, .05, .62, '#4fae55', { top: '#8edb6a' }); for (const s of [-1, 1]) { orb(q, s * .27, 3.35, 0, .19, '#6cc95a', { sy: 2.9, rz: -s * .16 }); bead(q, s * .22, 2.55, .62, .08, INK); bead(q, s * .62, 1.45, .42, .24, '#6cc95a', { k: 1 }); } bead(q, 0, 2.38, .68, .11, PINK, { k: 1 }); q.post(0, 0, .95); });

      // ---- hai mép: ghế, đèn, thú nhún, bập bênh, cây
      const spring = (x, z, c, d, ry) => p.at(x, 0, z, ry, q => { q.cyl(0, 0, 0, .55, .12, '#6f7c92', { seg: 8 }); for (let i = 0; i < 3; i++) q.cyl(0, .12 + i * .18, 0, .27, .16, i % 2 ? '#8f9cb2' : '#c3cbd9', { r2: .2, seg: 7, open: true }); duck(q, 0, .6, 0, 1, c); q.cyl(-.4, 1.3, .28, .05, .8, d, { rz: -PI / 2, seg: 6 }); q.post(0, 0, .7); });
      spring(14, 6.3, '#ffd84d', CORAL, -1); spring(14.2, 9.2, '#ff9ec4', SKY, -1.2);
      p.at(-14.2, 0, 11.4, PI / 2 - .1, q => { q.cone(0, 0, 0, .5, .95, SUN, { seg: 6 }); q.box(0, .82, 0, 4.2, .16, .55, CORAL, { rz: .16 }); for (const s of [-1, 1]) { q.box(s * 1.35, .95 + s * .22, 0, .08, .5, .5, CREAM); q.box(s * 1.75, .96 + s * .29, 0, .6, .1, .6, SKY, { rz: .16 }); } q.solid(0, 0, 4.2, .7); });
      p.bench(-14.6, 6.8, PI / 2); p.bench(14.4, 1.2, -PI / 2);
      p.lamp(-13, 14.6); p.lamp(13, 14.6); p.lamp(-15.8, 1.2); p.lamp(15.8, 3.6);
      const P1 = '#ff8fbc', P2 = '#ffc4dc';
      tree(p, -15.2, -15.3, 1.3); tree(p, 15.2, -15.2, 1.35); tree(p, 8, -15.4, 1.1, P1, P2); tree(p, -7, -15.8, 1.1, P1, P2); tree(p, -15.5, -5, .95, P1, P2); tree(p, 15.6, 12.2, .7);
      flowers(p, -14.4, -1.8, 5, 2.4, 1.4); flowers(p, 14.4, -1.7, 5, 2.6, 1); flowers(p, -15.4, 8.8, 3, .8, .8);
    } });
})();


// Khu trung tâm: quảng trường đài phun nước
(function () {
  const C = G.CITY, PI = Math.PI;
  C.block({ id: 'plaza', at: [2, 2], name: 'Quảng Trường', icon: '⛲', ground: '#f3dfb8', high: 8,
    build(p) {
      p.disc(0, -7, 7.4, '#e9c98f', .16); p.cyl(0, 0, -7, 5, .8, '#f7f1e6', { solid: true, seg: 28 }); p.cyl(0, .55, -7, 4.5, .32, '#5fc9f3', { seg: 28, flat: 1 }); p.cyl(0, .5, -7, 1, 2.1, '#f7f1e6', { r2: .7 }); p.cyl(0, 2.5, -7, 2.2, .35, '#f7f1e6', { r2: 2.5, seg: 20 }); p.cyl(0, 2.8, -7, .5, 1.5, '#f7f1e6', { r2: .35 }); p.ball(0, 4.6, -7, .55, '#ffd23f');
      p.part(0, 0, -7, q => { for (let i = 0; i < 10; i++) { const a = i * PI / 5; q.ball(Math.cos(a) * 1.5, 3.5 + (i % 2) * .4, Math.sin(a) * 1.5, .24, '#c8f1ff', { seg: 6 }); q.ball(Math.cos(a) * 2.7, 1.9 + (i % 2) * .5, Math.sin(a) * 2.7, .2, '#c8f1ff', { seg: 6 }); } }, (g, t) => { g.rotation.y = t * .8; g.position.y = Math.sin(t * 5) * .18; });
      for (const s of [-1, 1]) { p.tree(s * 14, -14); p.tree(s * 14, -4, { kind: 'pine' }); p.bench(s * 8.8, -8, s * -PI / 2); p.lamp(s * 15.4, 15.4); p.lamp(s * 15.4, -9); p.flowers(s * 12, -10, 8, 3, 2); p.bush(s * 13.5, 1.5); }
      p.sign(0, 5.6, -15.2, 'ĐƯỜNG PHỐ VUI VẺ', { w: 10, h: 1.8, bg: '#ff7a6b', fg: '#ffffff' }); p.sign(0, 5.6, -15.38, 'ĐƯỜNG PHỐ VUI VẺ', { w: 10, h: 1.8, bg: '#ff7a6b', fg: '#ffffff', board: false, ry: PI }); for (const s of [-1, 1]) p.cyl(s * 4.6, 0, -15.4, .22, 5.6, '#7a5236', { solid: true, seg: 8 });
    } });
})();


// Bến Cảng: tàu chở hàng có mắt cười và cần cẩu vàng khổng lồ
(function () {
  const C = G.CITY, PI = Math.PI, RED = '#f0584c', NAVY = '#2f62b5', CREAM = '#fff8ea', YEL = '#ffc22e', TEAL = '#2fb8ac', ORG = '#ff9440', PUR = '#9a7be0', GRN = '#62bf55', INK = '#2b2140', STEEL = '#5b6b86';

  // ---- vỏ tàu: lướt theo chiều dài, u 0 (đuôi) → 1 (mũi), v 0 (đáy) → 1 (boong)
  const L = 22, deck = u => 3 + Math.pow(Math.max(0, u - .62) / .38, 2) * 1.5 + Math.pow(Math.max(0, .14 - u) / .14, 2) * .3;
  const wide = u => 2.9 * (u > .66 ? Math.sqrt(Math.max(0, 1 - Math.pow((u - .66) / .34, 2))) : u < .1 ? .8 + u * 2 : 1);
  const hull = (u, v, s) => { const bow = Math.max(0, u - .62) / .38; return [-L / 2 + u * (L - 1.6) + bow * bow * v * 1.6, deck(u) * v, s * wide(u) * (.72 + .28 * Math.pow(v, .6)) * (1 - bow * .3 * (1 - v))]; };
  function skin(T, f, nu, nv) {
    const P = [], I = [], g = new T.BufferGeometry();
    for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) P.push(...f(i / nu, j / nv));
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = i * (nv + 1) + j, b = a + nv + 1; I.push(a, b, b + 1, a, b + 1, a + 1); }
    g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g;
  }
  const put = (p, g, c, o) => p.raw(g, 0, 0, 0, 1, 1, 1, c, o || {});
  // ---- hình mỏng chỉ vẽ mặt nhìn thấy: tấm nằm, mặt kính tròn (s: 1 quay nam, -1 quay bắc), gân dọc ba mặt, nửa vòng (móc mỏ neo)
  const kho = {}, K = (k, f) => kho[k] || (kho[k] = f(window.THREE));
  const tile = (p, x, z, w, d, c, y) => p.raw(K('tile', T => new T.PlaneGeometry(1, 1).rotateX(-PI / 2)), x, y, z, w, 1, d, c, { flat: 1 });
  const glass = (p, x, y, z, r, c, s) => p.raw(K('glass', T => new T.CircleGeometry(1, 12)), x, y, z, r, r, 1, c, { flat: 1, ry: s < 0 ? PI : 0 });
  const rib = (p, x, y, z, w, h, d, c) => p.raw(K('rib', T => { const g = new T.PlaneGeometry(1, 1, 3, 1), a = g.attributes.position; for (let i = 0; i < a.count; i++) { const k = i % 4; a.setXYZ(i, k < 2 ? -.5 : .5, a.getY(i) + .5, k === 0 || k === 3 ? -.5 : .5); } const e = g.toNonIndexed(); e.computeVertexNormals(); return e; }), x, y, z, w, h, d, c, { flat: 1 });

  // ---- thùng hàng 3.6 x 1.6 x 1.7, có gân và hình món hàng
  function crate(p, x, y, z, c, icon, back) {   // back: nằm sau thùng khác, khỏi vẽ gân
    p.box(x, y, z, 3.6, 1.6, 1.7, c); p.box(x, y + 1.5, z, 3.68, .12, 1.78, c, { flat: 1 });
    if (!back) for (let i = 0; i < 6; i++) if (!icon || Math.abs(i - 2.5) > 1) rib(p, x - 1.5 + i * .6, y + .12, z + .87, .17, 1.38, .1, c);
    if (icon) { p.box(x, y + .18, z + .85, 1.3, 1.26, .07, CREAM, { flat: 1 }); p.sign(x, y + .22, z + .92, icon, { w: 1.18, h: 1.18, bg: 'none', board: false }); }
  }
  // ---- chim hải âu đậu
  const gull = (p, x, y, z, ry = 0, s = 1) => p.at(x, y, z, ry, q => { q.ball(0, .32, 0, .3, '#ffffff', { seg: 7, sz: 1.5, sy: .85 }); q.ball(0, .66, .32, .2, '#ffffff', { seg: 6 }); q.cone(0, .62, .48, .07, .26, ORG, { seg: 5, rx: PI / 2 }); for (const e of [-1, 1]) { q.box(e * .12, .69, .46, .06, .07, .06, INK); q.ball(e * .27, .36, -.08, .12, '#a9b8cc', { seg: 5, sz: 3.2, sy: 1.4 }); q.box(e * .1, 0, 0, .05, .12, .05, ORG); } }, s);
  // ---- phao cứu sinh, mặt hướng nam
  const buoy = (p, x, y, z, r) => { p.ring(x, y, z, r, r * .3, CREAM, { seg: 12 }); for (let i = 0; i < 4; i++) { const a = i * PI / 2 + PI / 4; p.box(x + Math.cos(a) * r, y + Math.sin(a) * r - r * .35, z, r * .5, r * .7, r * .68, RED, { rz: 0 }); } };

  function ship(q) {
    const T = q.T;
    for (const s of [1, -1]) for (const [a, b, c, k] of [[0, .24, RED, 1.01], [.24, .8, NAVY, 1], [.8, 1.06, CREAM, 1.02]]) put(q, skin(T, (u, v) => { const h = hull(s > 0 ? u : 1 - u, a + (b - a) * v, s); h[2] *= k; return h; }, 22, 2), c, { flat: 1 });
    put(q, skin(T, (u, v) => { const h = hull(0, v * 1.06, 1); h[2] = (u * 2 - 1) * h[2]; return h; }, 4, 3), NAVY, { flat: 1 });                       // đuôi tàu
    put(q, skin(T, (u, v) => { const h = hull(u, .98, 1); h[2] *= 1 - v * 2; return h; }, 18, 1), '#d9a066', { flat: 1 });                                // boong gỗ
    // mắt, má, miệng cười ở mũi tàu (cả hai mạn)
    for (const s of [1, -1]) {
      const on = (u, v, d = 0) => { const h = hull(u, v, s); return [h[0], h[1], h[2] + s * d]; }, e = on(.8, .66, .12), k = on(.735, .42);
      q.ball(e[0], e[1], e[2], .84, '#ffffff', { seg: 12, sz: .5, flat: 1 }); q.ball(e[0] + .16, e[1], e[2] + s * .3, .48, INK, { seg: 9, sz: .4 }); q.ball(e[0] + .32, e[1] + .2, e[2] + s * .46, .16, '#ffffff', { seg: 6, sz: .5, flat: 1 });
      const lip = a => on(.85 + a * .085, .5 - Math.sin(a * PI) * .2 + a * .05, -.05); for (let i = 0; i < 8; i++) { const h = lip(i / 8), n = lip((i + 1) / 8), dx = n[0] - h[0], dy = n[1] - h[1]; q.box(h[0], h[1], (h[2] + n[2]) / 2, .2, Math.hypot(dx, dy) + .05, .32, '#ffffff', { rz: Math.atan2(-dx, dy), flat: 1 }); } for (const a of [0, 1]) { const h = lip(a); q.ball(h[0], h[1], h[2] + s * .06, .19, '#ffffff', { seg: 6, flat: 1 }); }
      q.ball(k[0], k[1], k[2], .34, '#ff8fa8', { seg: 8, sz: .3 });
      for (let i = 0; i < 4; i++) { const h = on(.1 + i * .075, .52, 0); q.cyl(h[0], h[1], h[2] - .1, .33, .2, CREAM, { seg: 10, rx: PI / 2, flat: 1 }); glass(q, h[0], h[1], h[2] + s * .12, .22, '#8fd9ff', s); }
    }
    q.sign(-.6, 1.05, 2.94, 'TÀU VUI', { w: 4.6, h: 1.2, bg: 'none', fg: '#ffffff', board: false });
    // nhà lái ba tầng
    q.soft(-7.6, 2.9, 0, 4.6, 2.2, 4.6, CREAM, { b: .3 }); q.box(-7.4, 5, 0, 3.9, 1.9, 3.9, CREAM); q.box(-7.6, 5, 0, 4.8, .16, 4.8, RED); q.soft(-7.1, 6.8, 0, 3.6, 1.7, 4.4, CREAM, { b: .3 }); q.soft(-7.1, 8.4, 0, 4.3, .4, 5, RED, { b: .15 });
    for (const s of [1, -1]) { for (let i = 0; i < 3; i++) { q.box(-8.35 + i * 1.22, 7.25, s * 2.18, 1, .85, .1, '#8fd9ff', { top: '#d6f4ff' }); q.cyl(-8.6 + i * 1.2, 5.95, s * 1.95 - .06, .46, .12, RED, { seg: 12, rx: PI / 2, flat: 1 }); glass(q, -8.6 + i * 1.2, 5.95, s * 2.04, .33, '#8fd9ff', s); } q.box(-8.6, 2.95, s * 2.3, .95, 1.7, .1, TEAL); }
    q.box(-5.3, 7.25, 0, .1, .85, 3.4, '#8fd9ff', { top: '#d6f4ff' }); buoy(q, -6.6, 4, 2.38, .52);
    // ống khói
    q.cyl(-8.3, 8.6, -.6, .82, 2.3, RED, { r2: .72, seg: 14 }); q.cyl(-8.3, 9.4, -.6, .81, .6, CREAM, { seg: 14 }); q.cyl(-8.3, 10.9, -.6, .8, .32, INK, { seg: 14 });
    for (const [x, y, r] of [[-8.6, 11.9, .5], [-9.3, 12.7, .7], [-10.3, 13.5, .9]]) q.ball(x, y, -.6, r, '#ffffff', { seg: 8, flat: 1 });
    q.cyl(-6.1, 8.8, 0, .1, 3, '#ffffff', { seg: 6 }); q.box(-6.1, 10.2, 0, .1, .1, 2, '#ffffff'); q.ball(-6.1, 11.9, 0, .17, YEL, { seg: 7 });
    // hàng trên boong
    for (const [x, y, z, c, i] of [[-3, 3, 1.05, TEAL, '🍎'], [-3, 4.6, 1.05, YEL, ''], [-3, 6.2, 1.05, RED, '🧸'], [-3, 3, -.9, ORG, ''], [-3, 4.6, -.9, PUR, ''], [.9, 3, 1.05, ORG, ''], [.9, 4.6, 1.05, GRN, '🍌'], [.9, 3, -.9, RED, ''], [.9, 4.6, -.9, TEAL, '']]) crate(q, x, y, z, c, i, z < 0);
    // dây cờ từ cột buồm tới mũi tàu (gió thổi lệch ra sau để thùng hàng đi qua không chạm), cột mũi, chim
    q.cyl(9.2, 4.2, 0, .1, 2.6, '#ffffff', { seg: 6 }); q.ball(9.2, 6.9, 0, .17, YEL, { seg: 7 });
    const cs = [RED, YEL, TEAL, ORG, PUR]; for (let i = 1; i < 16; i++) { const a = i / 16, y = 11.7 - a * 4.95 - Math.sin(a * PI) * .75; q.cone(-6.1 + a * 15.3, y - .7, -Math.sin(a * PI) * 1.9, .34, .62, cs[i % 5], { seg: 4, rx: PI, sz: .2 }); }
    gull(q, 7.3, 4, .6, .5); gull(q, -3.2, 7.92, 1, .3);
  }

  C.block({ id: 'port', at: [1, 0], name: 'Bến Cảng', icon: '⚓', ground: '#e8d6b4', high: 15.6,
    build(p) {
      const Z = -9.6;
      // nước và bờ kè
      p.slab(-4.2, -10.4, 25, 12.6, '#46bdea', .1); p.solid(0, -10.4, 34, 13.6);
      for (let i = 0; i < 15; i++) tile(p, -15 + (i * 61 % 23), -15.6 + (i * 37 % 12), 1.2 + i % 3 * .5, .16, '#b9ecff', .13);
      for (const [x, z, w, d] of [[-4.2, -3.9, 25.4, .8], [-16.7, -10.4, .6, 13], [-4.2, -16.8, 25.4, .5]]) p.box(x, 0, z, w, .42, d, '#d8cfc0');
      for (let i = 0; i < 16; i++) p.box(-16.1 + i * 1.6, .42, -3.9, .8, .07, .8, i % 2 ? YEL : CREAM, { flat: 1 });
      p.slab(-4.2, -2.6, 25, 1.6, '#c98f58', .07); for (let i = 0; i < 17; i++) tile(p, -16 + i * 1.5, -2.6, .1, 1.6, '#a87343', .09);
      for (let i = 0; i < 4; i++) { const x = -13 + i * 6; p.cyl(x, .42, -3.9, .3, .6, STEEL, { seg: 8 }); p.cyl(x, 1, -3.9, .46, .24, STEEL, { seg: 9 }); }

      p.part(-5, -.12, Z, ship, (g, t) => { g.position.y = -.1 + Math.sin(t * 1.1) * .13; g.rotation.x = Math.sin(t * .8) * .018; g.rotation.z = Math.sin(t * .65) * .008; });

      // bến bê tông và cần cẩu cổng
      p.box(12.5, 0, -10.4, 8.4, .5, 13.2, '#d8cfc0'); for (const z of [-5, -14.4]) p.box(12.5, .5, z, 8.2, .06, .5, STEEL);
      for (let i = 0; i < 9; i++) p.box(8.75 + i * .94, .5, -4, .48, .06, .5, i % 2 ? CREAM : YEL, { flat: 1 });
      const H = 11.4;
      for (const x of [9.3, 15.7]) {
        for (const z of [-5, -14.4]) { p.box(x, .9, z, .75, H + 1.3, .75, YEL); p.box(x, .5, z, 1.5, .7, 1, STEEL); for (const s of [-1, 1]) p.cyl(x + s * .42, .78, z - .55, .28, 1.1, INK, { rx: PI / 2, seg: 6 }); p.box(x, 1.6, z, .8, .45, .8, INK); p.box(x, 2.5, z, .8, .45, .8, INK); }
        p.box(x, 6.5, -9.7, .5, .55, 9.4, YEL); p.box(x, H + 1.5, -9.7, .7, .7, 10.1, YEL);
      }
      p.box(12.5, 6.5, -5, 6.4, .55, .5, YEL); p.box(12.5, 6.5, -14.4, 6.4, .55, .5, YEL);
      for (const z of [Z - .95, Z + .95]) { p.box(6.3, H, z, 21.4, .6, .45, YEL); p.box(6.3, H + 1.3, z, 21.4, .22, .22, YEL); for (let i = 0; i < 14; i++) p.box(-4.2 + i * 1.6, H + .4, z, .15, 1.3, .15, YEL, { rz: i % 2 ? .75 : -.75 }); }
      for (const x of [-4.4, 17]) p.box(x, H, Z, .4, 1.5, 2.4, RED);
      // tháp chóp và dây văng
      for (const z of [Z - .95, Z + .95]) { p.box(9.3, H, z, .5, 4.4, .5, YEL); for (const [x, y] of [[-3.8, H + 1.5], [3, H + 1.5], [16.6, H + 1.5]]) { const dx = x - 9.3, dy = y - H - 4.2; p.box(9.3, H + 4.2, z, .14, Math.hypot(dx, dy), .14, STEEL, { rz: Math.atan2(-dx, dy) }); } }
      p.box(9.3, H + 4.2, Z, .7, .5, 2.6, RED); p.ball(9.3, H + 5, Z, .32, '#ff5d5d', { seg: 9 });
      p.soft(13.4, H + .7, Z, 3, 1.9, 2.3, CREAM, { b: .2 }); p.sign(13.4, H + 1, Z + 1.22, '⚓', { w: 1.4, h: 1.4, bg: 'none', board: false });
      // xe con, dây cáp, thùng hàng đang cẩu
      const S = u => u * u * (3 - 2 * u), cyc = t => { const k = (t / 18) % 1, m = k < .5 ? k * 2 : 2 - k * 2, go = S(Math.min(1, Math.max(0, (m - .3) / .4))); return { x: -4.1 + go * 16.4, y: go < .5 ? 6.22 + 1.35 * S(Math.min(1, m / .28)) : 3.72 + 3.85 * S(Math.min(1, (1 - m) / .28)) }; };
      p.part(0, H, Z, q => { q.box(0, -.35, 0, 2.2, .4, 2.6, RED); q.soft(1.9, -1.75, .4, 1.4, 1.5, 1.5, CREAM, { b: .2 }); q.box(1.9, -1.3, 1.16, 1.05, .75, .08, '#8fd9ff', { top: '#d6f4ff' }); q.box(1.15, -1.3, .4, .08, .75, 1, '#8fd9ff', { top: '#d6f4ff' }); }, (g, t) => { g.position.x = cyc(t).x; });
      p.part(0, H - .3, Z, q => { for (const x of [-.75, .75]) for (const z of [-.5, .5]) q.box(x, -1, z, .08, 1, .08, INK); }, (g, t) => { const c = cyc(t); g.position.x = c.x; g.scale.y = H - .3 - c.y - 2; });
      p.part(0, 8, Z, q => { crate(q, 0, 0, 0, '#ff7fa8', '🎁'); q.box(0, 1.62, 0, 3.4, .22, .5, STEEL); q.box(0, 1.8, 0, 1.9, .22, 1.3, YEL); }, (g, t) => { const c = cyc(t); g.position.set(c.x, c.y, Z); g.rotation.z = Math.sin(t * 1.7) * .02; });
      for (const [x, y, z, c, i] of [[12.3, .5, Z, TEAL, '🚲'], [12.3, 2.1, Z, YEL, '⚽'], [12.3, .5, Z - 2.1, PUR, ''], [12.3, 2.1, Z - 2.1, RED, ''], [12.3, .5, Z + 2.1, ORG, '🥕']]) crate(p, x, y, z, c, i, z < Z);

      // biển tên trên bờ kè, thuyền thúng, phao tiêu, vịt con bơi
      p.sign(-12, 1.15, -2.7, 'BẾN CẢNG', { w: 6.4, h: 1.5, bg: NAVY, fg: '#ffffff', frame: CREAM }); for (const s of [-1, 1]) { p.cyl(-12 + s * 3.3, 0, -2.75, .2, 2.95, CREAM, { seg: 8 }); p.ball(-12 + s * 3.3, 3.05, -2.75, .28, YEL, { seg: 8 }); p.post(-12 + s * 3.3, -2.75, .3); } p.solid(-12, -2.75, 6.6, .5);
      p.cyl(6.9, .1, -6.3, .75, .5, RED, { r2: .6, seg: 12 }); p.cone(6.9, .6, -6.3, .5, 1.5, CREAM, { seg: 10 }); p.ball(6.9, 2.1, -6.3, .22, YEL, { seg: 8 });
      for (const [x, s] of [[-5.5, 1], [-4.2, .62], [-3.3, .62], [-2.4, .62]]) p.at(x, .08, -5.5, -PI / 2, q => { q.ball(0, .28, 0, .42, '#ffd84d', { seg: s < 1 ? 6 : 7, sz: 1.35, sy: .75 }); q.ball(0, .78, .36, .29, '#ffd84d', { seg: s < 1 ? 6 : 7 }); if (s < 1) q.box(0, .7, .66, .2, .09, .28, ORG); else q.ball(0, .74, .66, .13, ORG, { seg: 5, sy: .45, sz: 1.3 }); q.box(0, .84, .52, .5, .09, .09, INK); q.cone(0, .35, -.5, .16, .4, '#ffd84d', { seg: 6, rx: -.9 }); }, s);

      // mỏ neo vàng lớn, thùng gỗ, dây thừng, phao, cây
      p.cyl(-14.2, 0, 9, 1.5, .5, '#d8cfc0', { solid: true, seg: 16 }); p.cyl(-14.2, .9, 9, .2, 2.7, YEL, { seg: 9 }); p.box(-14.2, 2.75, 9, 1.7, .26, .26, YEL); p.ring(-14.2, 3.85, 9, .34, .11, YEL, { seg: 14 });
      p.raw(K('hook', T => new T.TorusGeometry(1.25, .25, 7, 14, PI)), -14.2, 1.95, 9, 1, 1, 1, YEL, { rz: PI }); for (const s of [-1, 1]) p.cone(-14.2 + s * 1.25, 1.9, 9, .42, .75, YEL, { seg: 4 });
      for (const s of [-1, 1]) { p.tree(s * 14.6, 13.2, { kind: 'palm', s: .85 }); p.lamp(s * 15.6, -.6); p.flowers(s * 14, 11.4, 3, 3, 1.2); }
      p.bench(-14.4, 4.6, PI / 2); p.bush(-14.9, 1.2, .9);
      p.at(14.6, 0, 8.6, 0, q => { for (const [x, z, c] of [[-.8, 0, '#c98a4b'], [.6, .1, '#e0a45c']]) { q.box(x, 0, z, 1.2, 1.1, 1.2, c); q.box(x, .15, z + .6, 1.24, .16, .08, '#a87343'); q.box(x, .8, z + .6, 1.24, .16, .08, '#a87343'); } q.box(-.1, 1.1, 0, 1.1, 1, 1.1, '#d99a55'); q.sign(-.1, 1.15, .58, '🐟', { w: .85, h: .85, bg: 'none', board: false }); q.solid(-.1, 0, 2.7, 1.4); });
      p.cyl(15.3, 0, 1, .6, 1.25, '#3f8fd8', { seg: 12, solid: true }); for (const y of [.3, .85]) p.cyl(15.3, y - .06, 1, .65, .12, CREAM, { seg: 12, open: true }); gull(p, 15.3, 1.25, 1, -.4);
      for (let i = 0; i < 3; i++) p.ring(9.9, .18 + i * .22, -2.6, .62 - i * .06, .13, '#e9c98f', { rx: PI / 2, seg: 10 });
      p.cyl(-7.7, 0, -2.6, .12, 1.36, CREAM, { seg: 7 }); p.post(-7.7, -2.6, .3); buoy(p, -7.7, 1.9, -2.45, .62);
    } });
})();


// Khu Bưu Điện: cả toà nhà là một hòm thư đỏ khổng lồ, cánh cửa mở ra thì lá thư có cánh bay sang chuồng bồ câu
(function () {
  const C = G.CITY, PI = Math.PI, cos = Math.cos, sin = Math.sin;
  const RED = '#ee4350', DEEP = '#c92f40', CREAM = '#fff6e6', GOLD = '#ffcf45', BLUE = '#4aa9e0', NAVY = '#35548f', KRAFT = '#dda465', WOOD = '#b9774a', INNER = '#8f2436', PINK = '#ff9fb2';
  const geo = {}, own = (k, f) => geo[k] || (geo[k] = f(window.THREE));
  // vòm hòm thư: đáy phẳng ở y0, hai vách thẳng tới ys, trên là nửa vòng tròn bán kính r
  const arch = (T, r, y0, ys, S = T.Shape) => { const s = new S(); s.moveTo(-r, y0); s.lineTo(r, y0); s.lineTo(r, ys); s.absarc(0, ys, r, 0, PI, false); s.lineTo(-r, y0); return s; };
  const slabArch = (k, r, y0, ys, d, hole) => own(k, T => { const s = arch(T, r, y0, ys); if (hole) s.holes.push(arch(T, ...hole, T.Path)); return new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: false, curveSegments: r < 1 ? 4 : 11 }); });
  const shell = () => own('shell', T => new T.CylinderGeometry(1, 1, 1, 22, 1, true, 0, PI).rotateZ(PI / 2).rotateY(PI / 2));   // nửa ống nằm dọc trục z
  const tri = () => own('tri', T => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([-.5, 0, 0, 0, -1, 0, .5, 0, 0], 3)); g.computeVertexNormals(); return g; });
  const heart = () => own('heart', T => { const s = new T.Shape(); s.moveTo(0, -.55); s.bezierCurveTo(-1.05, .2, -.55, .9, 0, .4); s.bezierCurveTo(.55, .9, 1.05, .2, 0, -.55); return new T.ExtrudeGeometry(s, { depth: .2, bevelEnabled: false, curveSegments: 4 }); });
  const love = (p, x, y, z, k, color) => p.raw(own('love', T => { const s = new T.Shape(); s.moveTo(0, -.55); s.bezierCurveTo(-1.05, .2, -.55, .9, 0, .4); s.bezierCurveTo(.55, .9, 1.05, .2, 0, -.55); return new T.ShapeGeometry(s, 4); }), x, y, z, k, k, 1, color, { flat: 1 });
  const orb = (p, x, y, z, r, c, o = {}) => p.raw(own('orb', T => new T.SphereGeometry(1, 6, 4)), x, y, z, r, r * (o.sy || 1), r * (o.sz || 1), c, o);   // hạt tròn 36 tam giác
  const tilt = (p, x, y, z, rx, ry, rz, fn) => { const T = p.T, old = p.M; p.M = old.clone().multiply(new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz)), new T.Vector3(1, 1, 1))); fn(p); p.M = old; };
  // phong bì (tâm ở gốc, mặt hướng +z)
  const letter = (p, w, h, color = CREAM, flap = '#f6dfc0', seal = RED) => {
    p.box(0, -h / 2, 0, w, h, .1, color, { flat: 1 }); p.raw(tri(), 0, h / 2, .075, w, h * .62, 1, '#cfae86', { flat: 1 }); p.raw(tri(), 0, h / 2, .09, w * .94, h * .55, 1, flap, { flat: 1 });
    love(p, 0, -h * .06, .1, h * .19, seal);
  };
  const parcel = (p, x, y, z, w, h, d, color, rib, ry = 0, bow) => p.at(x, y, z, ry, q => {
    q.box(0, 0, 0, w, h, d, color); q.box(0, -.01, 0, w * .16, h + .04, d + .05, rib); q.box(0, -.01, 0, w + .05, h + .04, d * .16, rib);
    if (bow) { for (const s of [-1, 1]) orb(q, s * w * .17, h + w * .1, 0, w * .17, rib, { sy: .65, sz: .5, rz: s * .4 }); orb(q, 0, h + w * .07, 0, w * .08, rib); }
  });
  const pigeon = (p, x, y, z, ry, s, c, fly) => p.at(x, y, z, ry, q => {
    orb(q, 0, 0, 0, .3, c, { sz: 1.45, sy: .9 }); orb(q, 0, .3, .32, .2, '#7fb9b4', { seg: 7 }); orb(q, 0, .43, .38, .2, c); q.cone(0, .4, .54, .07, .2, '#ffb04a', { rx: PI / 2 });
    for (const k of [-1, 1]) q.box(k * .13, .45, .5, .09, .09, .09, '#2b2140');
    q.box(0, -.04, -.55, .34, .07, .5, NAVY, { rx: .15 });
    if (fly) { for (const k of [-1, 1]) orb(q, k * .55, .22, -.02, .5, '#ffffff', { sy: .14, sz: .55, rz: k * .42 }); q.at(0, .05, .74, 0, r => letter(r, .62, .42)); }
    else { for (const k of [-1, 1]) orb(q, k * .24, .04, -.08, .26, '#9fabc9', { sy: .65, sz: 1.5 }); for (const k of [-1, 1]) q.box(k * .1, -.36, .02, .05, .16, .05, '#ff8f6b'); }
  }, s);
  const minibox = (p, x, z, ry, color) => p.at(x, 0, z, ry, q => {
    q.box(0, 0, 0, .22, 1.35, .22, WOOD); q.raw(slabArch('mini', .5, 0, .45, 1.3), 0, 1.3, -.65, 1, 1, 1, color); q.raw(slabArch('miniD', .42, 0, .43, .06), 0, 1.36, .62, 1, 1, 1, CREAM); love(q, 0, 1.76, .7, .17, color);
    q.box(.56, 1.7, .1, .07, .85, .1, GOLD); q.box(.56, 2.25, .32, .1, .32, .47, GOLD); q.post(0, 0, .5);
  });
  const STAMP = (() => { let e = ''; for (let i = 0; i < 9; i++) { const v = 6 + i * 11; for (const [x, y] of [[v, 0], [v, 120], [0, 6 + i * 13.5], [100, 6 + i * 13.5]]) e += `<circle cx="${x}" cy="${y}" r="3.6"/>`; }
    return `<svg viewBox="0 0 100 120"><defs><mask id="m"><rect width="100" height="120" fill="#fff"/><g fill="#000">${e}</g></mask></defs><g mask="url(#m)"><rect width="100" height="120" fill="#fffaf0"/><rect x="11" y="11" width="78" height="98" rx="3" fill="#6cc4ee"/><circle cx="70" cy="32" r="11" fill="#ffd23f"/><path d="M11 92q20-20 40-6t38-8v31H11z" fill="#66c25a"/><path d="M24 62c14 16 34 16 44-2l12-5-10-5c-3-10-17-11-20-1-3 9-13 14-26 13z" fill="#fff"/><path d="M38 60c0-16-9-24-18-27 0 15 4 26 18 27z" fill="#dfe9f7"/><circle cx="64" cy="50" r="2.4" fill="#2b2140"/><path d="M50 84c-9-6-7-14-1-13l1 2 1-2c6-1 8 7-1 13z" fill="#ee4350"/></g></svg>`; })();

  const THU = '<svg viewBox="0 0 150 100"><rect width="150" height="100" rx="9" fill="#ffcf45"/><rect x="5" y="5" width="140" height="90" rx="6" fill="#fff6e6"/><path d="M6 92L60 46M144 92L90 46" stroke="#e6bd86" stroke-width="3"/><path d="M6 9L75 64 144 9z" fill="#ffe6c4" stroke="#e6bd86" stroke-width="3" stroke-linejoin="round"/><path d="M75 80C48 62 54 42 68 46q5 1 7 7 2-6 7-7c14-4 20 16-7 34z" fill="#ee4350"/></svg>';
  const hop = (x, y, w, h, c, r) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${c}"/><rect x="${x + w * .42}" y="${y}" width="${w * .16}" height="${h}" fill="${r}"/><ellipse cx="${x + w * .36}" cy="${y - 4}" rx="${w * .15}" ry="5" fill="${r}"/><ellipse cx="${x + w * .64}" cy="${y - 4}" rx="${w * .15}" ry="5" fill="${r}"/>`;
  const QUA = `<svg viewBox="0 0 200 90"><rect width="200" height="90" rx="8" fill="#4aa9e0"/><rect x="4" y="4" width="192" height="82" rx="6" fill="#d6f1ff"/><rect x="4" y="72" width="192" height="14" fill="#b9774a"/>${hop(16, 34, 46, 38, '#ff9fb2', '#fff6e6')}${hop(74, 24, 52, 48, '#ffcf45', '#ee4350')}${hop(138, 40, 44, 32, '#8fdcc4', '#ee4350')}</svg>`;
  const BOCAU = '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="47" fill="#4aa9e0"/><circle cx="50" cy="50" r="41" fill="#d6f1ff"/><path d="M22 58c10 18 36 18 44-3l14-6-11-5c-3-12-20-12-23 0-3 9-12 15-24 14z" fill="#fff"/><path d="M42 54c-2-18-12-26-24-29 0 16 6 29 24 29z" fill="#c3cbe2"/><circle cx="60" cy="42" r="2.6" fill="#2b2140"/><rect x="70" y="50" width="18" height="12" rx="1" fill="#fff6e6" stroke="#ee4350" stroke-width="2"/></svg>';
  // nhịp chung: cửa đóng, mở ra, thư bay, đóng lại (10 giây một vòng)
  const ease = u => { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); };
  const openAt = t => { const c = t % 10; return ease((c - .8) / 1.1) - ease((c - 7) / 1.2); };
  let path = null;

  C.block({ id: 'post', at: [3, 3], name: 'Bưu Điện', icon: '📮', ground: '#fbe3bd', high: 15,
    build(p) {
      const F = -6.4, BK = -15, R = 4.5, YS = 6;
      // ---- sân: tấm lát hình phong bì, viền thư máy bay đỏ xanh
      p.slab(0, -3.2, 22, 3.6, '#f3cf9b', .06);
      for (let i = 0; i < 22; i++) p.slab(-10.5 + i, -1.75, .56, .5, [RED, '#fffaf0', BLUE, '#fffaf0'][i % 4], .08);
      for (const [x, z, ry] of [[0, 1.9, .06], [-.5, 6.3, -.1], [.5, 10.7, .09]]) tilt(p, x, .06, z, -PI / 2, 0, ry, q => { q.box(0, -1.6, -.05, 4.9, 3.2, .06, '#e6bd86', { flat: 1 }); q.box(0, -1.48, -.04, 4.66, 2.96, .06, '#fffaf0', { flat: 1 }); q.raw(tri(), 0, 1.48, .03, 4.66, 1.95, 1, '#e6bd86', { flat: 1 }); q.raw(tri(), 0, 1.48, .04, 4.4, 1.72, 1, '#fff0d6', { flat: 1 }); love(q, 0, -.2, .06, .52, PINK); });

      // ---- hòm thư khổng lồ
      p.box(0, 0, (F + BK) / 2, 10.2, .5, 9.6, CREAM); p.solid(0, (F + BK) / 2, 9.8, 9.2);
      p.raw(slabArch('front', R, .4, YS, 2.1, [3.75, 4.55, YS]), 0, 0, F - 2.1, 1, 1, 1, RED);
      p.raw(slabArch('back', R, .4, YS, .1), 0, 0, BK, 1, 1, 1, DEEP); p.raw(slabArch('dark', 3.9, 4.4, YS, .1), 0, 0, F - 2.2, 1, 1, 1, INNER, { flat: 1 });
      for (const s of [-1, 1]) p.box(s * R, .4, (F + BK) / 2 - .02, .08, YS - .4, F - BK - .06, RED);
      p.raw(shell(), 0, YS, (F + BK) / 2 - .02, R + .04, R + .04, F - BK - .06, RED, { top: '#ff6f74' });
      [[BK + .3, DEEP], [-10.9, DEEP], [F - .42, GOLD]].forEach(([z, c]) => p.raw(slabArch('band', R + .24, .4, YS, .45, [R - .02, .41, YS]), 0, 0, z, 1, 1, 1, c));
      // thư xếp đầy trong hòm
      [[-2.4, 5.3, -.18, '#fff6e6'], [-1.1, 5.45, .12, '#cfe8f8'], [.4, 5.35, -.08, '#ffe1e6'], [1.7, 5.5, .16, '#fff6e6'], [2.7, 5.25, -.1, '#ffeab0'], [-1.8, 6.5, .2, '#ffeab0'], [.1, 6.7, -.14, '#fff6e6'], [1.8, 6.6, .1, '#cfe8f8'], [-.7, 7.8, .1, '#ffe1e6'], [1, 7.8, -.2, '#ffeab0']].forEach(([x, y, r, c], i) => tilt(p, x, y, F - 1.75 + (i % 3) * .16, -.12, 0, r, q => letter(q, 1.9, 1.25, c, '#f3d9b8', [RED, BLUE, GOLD][i % 3])));
      // tầng trệt: cửa ra vào giữa hai cửa sổ tròn
      p.box(0, 4.1, F + .06, 8.9, .34, .3, GOLD);
      p.door(0, .4, F + .04, 1.9, 2.75, NAVY); p.box(0, 2.1, F + .2, 1.2, .75, .06, '#bfe9fb'); p.box(0, .1, F + .75, 3.4, .3, 1.3, CREAM); p.box(0, 0, F + 1.2, 4, .2, 1.4, '#f0dcb8');
      for (const s of [-1, 1]) { p.cyl(s * 2.85, 2.35, F, .92, .16, CREAM, { rx: PI / 2, seg: 16 }); p.cyl(s * 2.85, 2.35, F + .06, .72, .16, '#aee3fb', { rx: PI / 2, seg: 16, flat: 1 }); p.box(s * 2.85, 1.65, F + .22, .09, 1.4, .05, CREAM); p.box(s * 2.85, 2.31, F + .22, 1.4, .09, .05, CREAM); p.box(s * 2.85, .95, F + .3, 1.9, .3, .5, WOOD); for (let i = 0; i < 4; i++) orb(p, s * 2.85 - .66 + i * .44, 1.36, F + .32, .22, ['#ffffff', GOLD, PINK, '#ffffff'][i]); }
      // biển tên trên đỉnh vòm
      for (const s of [-1, 1]) p.box(s * 2.4, 9.6, F - .62, .26, 1.5, .26, GOLD); p.sign(0, 10.85, F - .4, 'BƯU ĐIỆN', { w: 7.6, h: 1.7, bg: '#fff6e6', fg: '#c92f40', frame: GOLD }); p.sign(0, 10.85, F - .58, 'BƯU ĐIỆN', { w: 7.6, h: 1.7, bg: '#fff6e6', fg: '#c92f40', board: false, ry: PI });
      // mặt sau: phong bì lớn trên hòm thư, tranh hộp quà, chú bồ câu
      p.sign(0, 3, BK - .03, THU, { w: 6.6, h: 4.4, ry: PI }); p.sign(9.8, .9, -12.84, QUA, { w: 6, h: 2.7, ry: PI }); p.sign(-10.6, 4, -11.15, BOCAU, { w: 3, h: 3, ry: PI });

      // ---- (1) cánh cửa hòm thư: bản lề ở dưới, mở ra thành mái hiên
      p.part(0, 4.42, F + .06, q => {
        q.raw(slabArch('door', 4.12, 0, 1.58, .34), 0, 0, 0, 1, 1, 1, RED, { top: '#ff5f68' }); q.raw(slabArch('doorIn', 3.6, .3, 1.58, .06), 0, 0, -.05, 1, 1, 1, '#ffb3ac', { flat: 1 });
        q.raw(slabArch('doorRim', 4.16, 0, 1.58, .1, [3.78, .3, 1.58]), 0, 0, .3, 1, 1, 1, GOLD);
        q.at(0, 2.45, .42, 0, r => letter(r, 4.5, 2.9, CREAM, '#ffe6c4')); q.box(0, 4.42, .34, 1.5, .24, .34, GOLD); for (const s of [-1, 1]) q.cyl(s * 3.2, -.08, .12, .24, .9, GOLD, { rz: PI / 2, seg: 8 });
      }, (g, t) => { const o = openAt(t), c = t % 10; g.rotation.x = o * 1.28 + (c > 1.9 && c < 4 ? sin((c - 1.9) * 9) * .07 * Math.exp(-(c - 1.9) * 2) : 0); });
      // ---- (2) lá thư có cánh bay ra, lượn sang chuồng bồ câu
      p.part(0, 7, F - 1, q => { letter(q, 1.9, 1.3); for (const s of [-1, 1]) for (let i = 0; i < 3; i++) orb(q, s * (1.3 + i * .12), .35 - i * .26, -.05, .62 - i * .12, '#ffffff', { sy: .28, sz: .2, rz: s * (.5 - i * .3) }); }, (g, t) => {
        const V = window.THREE.Vector3, P = path || (path = new window.THREE.CatmullRomCurve3([[0, 6.9, F - 1], [.6, 7.6, F + 2.6], [1.2, 10, F + 4.4], [-2.5, 12, F + 4], [-7, 11.2, F + 2], [-10.5, 7.2, F + .3]].map(a => new V(...a)))), u = Math.max(0, Math.min(1, (t % 10 - 2) / 4.6));
        P.getPoint(u, g.position); const k = Math.min(1, u * 9, (1 - u) * 9); g.scale.set(k * (1 + sin(t * 13) * .09) + .001, k + .001, k + .001); g.rotation.z = sin(t * 3) * .14 + u * .2; g.rotation.y = sin(t * 2) * .25;
      });
      // ---- (3) lá cờ báo có thư: dựng lên khi cửa mở
      p.cyl(4.5, 6.1, F - 1.6, .5, .5, GOLD, { rz: -PI / 2, seg: 12 });
      p.part(5.05, 6.1, F - 1.25, q => { q.box(0, -.25, 0, .32, 3.9, .22, GOLD); q.box(.85, 2.4, 0, 1.9, 1.35, .24, GOLD); q.raw(heart(), .85, 3, .13, .5, .5, .4, RED); q.cyl(0, 0, -.1, .34, .4, DEEP, { rx: PI / 2, seg: 10 }); }, (g, t) => { g.rotation.z = -1.3 + openAt(t) * 1.25 + sin(t * 4) * .02; });

      // ---- chuồng bồ câu trên cột
      const LX = -10.6, LZ = -9.6;
      for (const a of [-1, 1]) for (const b of [-1, 1]) p.box(LX + a * 1.5, 0, LZ + b * 1.1, .28, 3.5, .28, WOOD); p.solid(LX, LZ, 3.6, 2.8);
      p.box(LX, 1.4, LZ + 1.1, 3, .2, .16, WOOD); p.box(LX, 3.4, LZ, 4.6, .3, 3.8, WOOD); p.box(LX, 3.7, LZ, 3.8, 3.7, 2.8, '#fff3da'); p.box(LX, 5.45, LZ + .1, 4.2, .18, 3.2, WOOD);
      p.roof(LX, 7.4, LZ, 5, 2, 4, BLUE); p.roof(LX, 7.36, LZ + .2, 4, 1.55, 3.2, '#fff3da'); p.box(LX, 9.25, LZ, .3, .25, 4.1, NAVY); p.raw(heart(), LX, 8.02, LZ + 1.75, .42, .42, .5, RED);
      for (const y of [3.95, 5.8]) for (const s of [-1, 1]) { p.raw(slabArch('holeF', .66, 0, .6, .08), LX + s * .95, y - .06, LZ + 1.4, 1, 1, 1, BLUE); p.raw(slabArch('hole', .5, 0, .6, .06), LX + s * .95, y, LZ + 1.45, 1, 1, 1, '#4a3558', { flat: 1 }); p.cyl(LX + s * .95, y - .12, LZ + 1.4, .06, .55, WOOD, { rx: PI / 2, seg: 5 }); }
      pigeon(p, LX - .95, 4.38, LZ + 1.75, .25, 1, '#c3cbe2'); pigeon(p, LX + .95, 6.23, LZ + 1.75, -.2, 1, '#ffffff'); pigeon(p, LX + 1.7, 4.06, LZ + 1.6, -.5, .95, '#aab5d2');
      for (const s of [-1, 1]) p.box(LX + 1.1 + s * .4, 0, LZ + 2.9, .13, 3.75, .13, '#d9975c', { rx: -.32 }); for (let i = 0; i < 6; i++) p.box(LX + 1.1, .4 + i * .54, LZ + 2.76 - i * .18, .86, .1, .12, '#d9975c');
      // ---- (4) đàn bồ câu đưa thư lượn quanh chuồng
      p.part(LX, 8.6, LZ, q => { for (let i = 0; i < 3; i++) { const a = i * 2 * PI / 3; pigeon(q, cos(a) * 3.5, (i - 1) * .55, sin(a) * 3.5, Math.atan2(sin(a), -cos(a)), 1.25, ['#ffffff', '#c3cbe2', '#ffe3ea'][i], true); } }, (g, t) => { g.rotation.y = t * .6; g.position.y = 8.6 + sin(t * 1.6) * .25; g.scale.y = 1 + sin(t * 12) * .1; });

      // ---- quầy gửi quà bên phải
      const AX = 9.8, AZ = -9.8, AF = AZ + 3;
      p.box(AX, 0, AZ, 7.5, .35, 6.5, '#e9d5b2'); p.box(AX, 0, AZ, 7, 4, 6, '#ffe9bd', { solid: true }); p.box(AX, .35, AF + .01, 6.7, .8, .1, BLUE); p.soft(AX, 3.9, AZ, 7.7, .6, 6.7, BLUE, { b: .2 }); p.box(AX, 4.42, AZ, 6.9, .12, 5.9, '#8fd0f2');
      p.box(AX, 1.3, AF + .03, 5.3, 1.75, .12, CREAM); p.box(AX, 1.42, AF + .08, 5, 1.5, .1, '#7a5236', { flat: 1 }); p.box(AX, 2.18, AF + .2, 5, .09, .2, KRAFT); p.box(AX, 1.16, AF + .45, 5.7, .18, .95, WOOD);
      for (let i = 0; i < 5; i++) { parcel(p, AX - 1.95 + i * .98, 2.27, AF + .2, .62, .4 + (i % 2) * .12, .16, [PINK, KRAFT, '#8fdcc4', GOLD, KRAFT][i], [CREAM, RED, CREAM, RED, BLUE][i]); if (i > 2) parcel(p, AX - 1.95 + i * .98, 1.34, AF + .45, .66, .55, .5, [0, 0, 0, KRAFT, '#b7a2f2'][i], [0, 0, 0, RED, CREAM][i], .1); }
      p.cyl(AX - 1.6, 1.34, AF + .5, .4, .2, RED, { r2: .28, seg: 10 }); p.cyl(AX - 1.6, 1.5, AF + .5, .08, .3, '#cfd6e2', { seg: 6 }); p.cyl(AX - 1.6, 1.76, AF + .5, .48, .07, GOLD, { seg: 12 }); parcel(p, AX - 1.6, 1.83, AF + .5, .5, .34, .36, PINK, CREAM);   // cái cân
      p.awning(AX, 3.35, AF, 6.2, 1.5, RED, CREAM); p.sign(AX, 4, AF + .52, 'GỬI QUÀ', { w: 4, h: .95, bg: '#fff6e6', fg: '#2f5fae', frame: WOOD });
      parcel(p, AX + .5, 4.5, AZ - .2, 2.7, 2.2, 2.4, '#ff8fab', CREAM, .2, true); parcel(p, AX + 2.6, 4.5, AZ + .9, 1.4, 1.3, 1.3, '#8fdcc4', RED, -.25, true);

      // ---- xe đẩy bưu kiện, bao thư
      p.at(7.6, 0, -3.2, 0, q => { q.box(0, .42, 0, 2.8, .18, 1.5, BLUE, { solid: true }); for (const s of [-1, 1]) { for (const z of [-.6, .6]) q.cyl(s * 1, .26, z - .08, .26, .16, NAVY, { rx: PI / 2, seg: 8 }); q.box(1.35, .5, s * .6, .12, 1.7, .12, GOLD, { rz: -.12 }); } q.box(1.56, 2.1, 0, .14, .14, 1.34, GOLD); parcel(q, -.65, .6, 0, 1.2, .95, 1.1, KRAFT, RED, .08); parcel(q, .55, .6, .05, .95, .7, .9, '#8fdcc4', CREAM, -.12, true); parcel(q, -.6, 1.55, 0, .8, .55, .75, '#ffd76a', BLUE, .3, true); });
      p.at(-7, 0, -3.4, 0, q => { q.cyl(0, 0, 0, .95, 1.25, '#efe0c2', { r2: .8, seg: 12, solid: true }); q.ring(0, 1.25, 0, .8, .14, '#d8c39c', { rx: PI / 2, seg: 12 }); q.raw(heart(), 0, .65, .84, .32, .32, .3, RED); [[-.4, -.2, .35, '#cfe8f8'], [.35, -.15, -.3, '#ffe1e6'], [0, .25, .05, CREAM]].forEach(([x, z, r, c]) => tilt(q, x, 1.55, z, -.1, 0, r, k => letter(k, 1, .7, c))); });
      // ---- con tem khổng lồ
      p.at(13.9, 0, -3.6, -.25, q => { for (const s of [-1, 1]) q.box(s * .85, 0, -.12, .18, 1.5, .18, WOOD); q.box(0, 1.35, -.12, 2.3, 2.8, .1, WOOD); q.sign(0, 1.05, 0, STAMP, { w: 2.85, h: 3.42, svg: 1 }); q.sign(0, 1.05, -.2, STAMP, { w: 2.85, h: 3.42, svg: 1, ry: PI }); q.solid(0, 0, 2.2, .6); });

      // ---- xe đạp đưa thư (bên phải), hàng hòm thư nhỏ (bên trái)
      p.at(13.9, 0, 6.2, -.95, q => {
        for (const z of [-.95, .95]) { q.ring(0, .58, z, .52, .08, '#3a3550', { ry: PI / 2, seg: 12 }); for (let i = 0; i < 2; i++) q.box(0, .58 - .5 * (1 - i), z, .04, i ? .04 : 1, i ? 1 : .04, '#cfd6e2'); }
        q.box(0, .55, -.42, .11, .11, 1.05, RED); q.box(0, .58, -.02, .11, 1.05, .11, RED, { rx: -.3 }); q.box(0, .6, .05, .11, 1.12, .11, RED, { rx: .72 }); q.box(0, 1.28, .2, .11, .11, 1.15, RED); q.box(0, .58, .95, .11, 1.15, .11, RED, { rx: -.16 }); q.box(0, 1.68, .76, 1, .09, .09, '#3a3550');
        orb(q, 0, 1.66, -.36, .22, WOOD, { sy: .6, sz: 1.6 }); q.box(0, 1.15, 1.2, .85, .6, .55, KRAFT); tilt(q, 0, 1.85, 1.2, -.1, 0, .15, k => letter(k, .7, .5)); q.box(0, 1.12, -1.05, .5, .08, .8, '#3a3550'); parcel(q, 0, 1.2, -1.05, .75, .55, .65, '#8fdcc4', RED, 0, true); q.solid(0, 0, 1, 3);
      });
      minibox(p, -14, 9.8, .6, BLUE); minibox(p, -14, 11.8, .6, '#ffb03a'); minibox(p, -14, 13.8, .6, '#5dbb63');
      // ---- cây, đèn, hoa
      p.tree(-14.9, -14.2, { s: 1.1 }); p.tree(-15, -4.6, { kind: 'pine' }); p.tree(15, -14.4, { kind: 'pine' }); p.tree(-6.6, -15, { s: 1.05, color: '#7ccf62' });
      for (const s of [-1, 1]) p.lamp(s * 15.6, 15.6); p.bench(14.4, 10.6, -PI / 2); for (const [fx, fz] of [[14.2, 1.4], [-14.4, -1.2]]) for (let i = 0; i < 6; i++) { const x = fx + cos(i * 1.257) * (i < 5 ? .75 : 0), z = fz + sin(i * 1.257) * (i < 5 ? .6 : 0); p.box(x, 0, z, .08, .5, .08, '#4aa84e'); orb(p, x, .6, z, .27, ['#ffffff', RED, GOLD, '#b48cff', PINK, BLUE][i], { sy: .6 }); p.box(x, .7, z, .16, .1, .16, i === 2 ? '#ff9f43' : GOLD); } p.bush(5.4, -5.4, .75); p.bush(-5.7, -5.6, .75);
    } });
})();


// Xưởng Robot: cả toà nhà là thân một chú robot khổng lồ, đầu quay qua quay lại, tay vẫy, bánh răng quay, băng chuyền biến hộp quà thành robot nhỏ
(function () {
  const C = G.CITY, PI = Math.PI, TEAL = '#45b5c4', DEEP = '#2f93a6', CREAM = '#fff3dc', SUN = '#ffcb45', CORAL = '#ff7a6b', INK = '#2b3560', STEEL = '#b9c6d6', GLOW = '#8df0ff';
  // bánh răng mặt hướng nam, tâm ở gốc; r là bán kính ăn khớp, n là số răng
  const gear = (q, r, n, color, hub) => {
    q.cyl(0, 0, -.2, r * .88, .4, color, { rx: PI / 2, seg: 24, flat: 1 });
    for (let i = 0; i < n; i++) { const a = i * 2 * PI / n; q.box(Math.cos(a) * r * .84, Math.sin(a) * r * .84, 0, r * .3, r * .3, .4, color, { rz: a - PI / 2, flat: 1 }); }
    q.cyl(0, 0, .1, r * .62, .16, CREAM, { rx: PI / 2, seg: 20, flat: 1 });
    for (let i = 0; i < 5; i++) { const a = i * 2 * PI / 5; q.cyl(Math.cos(a) * r * .4, Math.sin(a) * r * .4, .2, r * .13, .1, color, { rx: PI / 2, seg: 9, flat: 1 }); }
    q.cyl(0, 0, .2, r * .2, .22, hub, { rx: PI / 2, seg: 10, flat: 1 });
  };
  // robot đồ chơi tí hon, chân ở gốc
  const toy = (q, x, y, z, c, c2, s = 1) => q.at(x, y, z, 0, k => {
    for (const e of [-1, 1]) { k.box(e * .18, 0, 0, .2, .22, .3, INK); k.box(e * .43, .3, 0, .14, .42, .18, STEEL); k.cyl(e * .14, 1, .25, .08, .05, GLOW, { rx: PI / 2, seg: 6, flat: 1 }); }
    k.box(0, .2, 0, .7, .55, .5, c); k.box(0, .36, .26, .3, .2, .03, CREAM); k.box(0, .77, 0, .66, .5, .5, c2); k.box(0, .87, .25, .5, .26, .03, INK);
    k.box(0, 1.25, 0, .06, .2, .06, STEEL); k.ball(0, 1.5, 0, .1, CORAL, { seg: 5 });
  }, s);
  const tunnel = (p, x, w, h, c) => { p.soft(x, .1, -3.2, w, h, 1.9, c, { b: .28 }); p.box(x, h * .62, -3.2, w + .06, .22, 1.96, CREAM); };

  C.block({ id: 'robot', at: [4, 2], name: 'Xưởng Robot', icon: '🤖', ground: '#efdcb9', high: 16.5,
    build(p) {
      // ---- nền: sân gạch, bánh răng khảm phẳng giữa sân chơi
      p.slab(0, -9, 33, 15, '#d9cdb8', .05); p.slab(0, -3.35, 27, 3.3, '#c7bda9', .07);
      p.disc(0, 7.8, 5.2, '#f7c977', .05, { seg: 24 }); for (let i = 0; i < 12; i++) { const a = i * PI / 6; p.slab(Math.cos(a) * 5.4, 7.8 + Math.sin(a) * 5.4, 1.1, 1.3, '#f7c977', .05, { ry: -a }); }
      p.disc(0, 7.8, 3.5, '#fbe6bd', .08, { seg: 24 }); p.disc(0, 7.8, 1.5, '#7fd0d6', .1, { seg: 20 });

      // ---- thân nhà = thân robot
      p.box(0, 0, -9.8, 21, .5, 9.2, '#cfc6b8'); p.solid(0, -9.8, 20.4, 8.8);
      p.soft(0, .2, -9.8, 20, 7.5, 8.4, TEAL, { b: .7, top: '#62cfd8' });
      p.box(0, .5, -9.8, 20.12, .75, 8.52, DEEP); p.soft(0, 7.5, -9.8, 18.6, .55, 7.6, CREAM, { b: .2 });
      for (const x of [-9.3, 2, 9.3]) for (const y of [1.7, 3.6, 5.5]) if (x !== 2 || y < 3) p.box(x, y - .11, -5.6, .22, .22, .1, CREAM);
      // cửa cuốn lớn có mái hiên
      p.soft(-6.4, .1, -5.65, 3.9, 3.7, .5, CREAM, { b: .2 }); p.box(-6.4, .1, -5.45, 3.1, 3.2, .4, INK); for (let i = 0; i < 4; i++) p.box(-6.4, 2.1 + i * .3, -5.3, 3.16, .24, .2, i % 2 ? CORAL : '#ff9a83');
      for (let i = 0; i < 6; i++) p.box(-8.1 + i * .68, .06, -4.75, .4, .06, .5, i % 2 ? INK : SUN); p.awning(-6.4, 4, -5.5, 4.4, 1.3, CORAL, CREAM);
      // toà nhà nhìn ra bằng cửa sổ tròn
      for (const x of [-2.5, .3]) { p.cyl(x, 3.3, -5.65, 1, .3, CREAM, { rx: PI / 2, seg: 20, flat: 1 }); p.cyl(x, 3.3, -5.5, .76, .24, '#a9e6ff', { rx: PI / 2, seg: 18, flat: 1 }); p.box(x, 2.56, -5.22, .1, 1.48, .06, CREAM); p.box(x, 3.25, -5.22, 1.48, .1, .06, CREAM); }
      p.sign(-3.4, 5.3, -5.35, 'XƯỞNG ROBOT', { w: 10.6, h: 1.75, bg: CORAL, fg: '#ffffff', frame: CREAM });
      for (const s of [-1, 1]) for (const z of [-7.7, -11.5]) p.window(s * 10.02, 2.6, z, 1.9, 1.9, s * PI / 2, CREAM);

      // ---- bánh răng ăn khớp trên tường
      const X1 = 4.75, Y1 = 5.1, R1 = 1.75, R2 = R1 * 8 / 12, F = -.42, D = R1 + R2;
      p.box(6, 3.1, -5.62, 7, 4.2, .3, DEEP);
      p.part(X1, Y1, -5.1, q => gear(q, R1, 12, SUN, CORAL), (g, t) => { g.rotation.z = t * .7; });
      p.part(X1 + Math.cos(F) * D, Y1 + Math.sin(F) * D, -5.07, q => gear(q, R2, 8, CORAL, SUN), (g, t) => { g.rotation.z = 2.5 * F + 7 * PI / 8 - 1.05 * t; });

      // ---- băng chuyền: hộp quà vào máy, robot nhỏ ra
      const CX = 3.9; p.solid(CX, -3.2, 13.8, 1.9);
      p.soft(CX, .75, -3.2, 13, .3, 1.5, INK, { b: .1 }); for (const z of [-2.42, -3.98]) p.box(CX, .72, z, 13, .4, .12, SUN);
      for (let i = 0; i < 9; i++) p.cyl(CX - 5.2 + i * 1.3, .92, -2.36, .13, .1, CREAM, { rx: PI / 2, seg: 6 });
      for (const x of [-4, -1.9, 1.9, 4]) for (const z of [-2.6, -3.8]) p.box(CX + x, 0, z, .24, .75, .24, STEEL);
      tunnel(p, CX - 6.05, 1.5, 2.9, CORAL); tunnel(p, CX + 6.05, 1.5, 2.9, CORAL); tunnel(p, CX, 2.5, 3, SUN);
      for (const s of [-1, 1]) { p.ball(CX + s * .5, 2.2, -2.24, .26, CREAM, { seg: 8, sz: .5 }); p.ball(CX + s * .5, 2.2, -2.11, .13, INK, { seg: 6, sz: .5 }); }
      p.box(CX, 1.15, -2.24, 1, .3, .06, INK); for (let i = 0; i < 3; i++) p.box(CX - .38 + i * .3, 1.22, -2.2, .16, .16, .06, [CORAL, GLOW, '#7ed957'][i]);
      p.cyl(CX, 3, -3.2, .3, .3, STEEL, { seg: 10 }); p.ball(CX, 3.4, -3.2, .34, CORAL, { seg: 8 });
      p.part(CX, 1.05, -3.2, q => {
        for (let k = -3; k < 0; k++) { q.soft(k * 2, 0, 0, .95, .8, .9, '#b48cff', { b: .08 }); q.box(k * 2, 0, 0, .2, .83, .93, SUN); q.box(k * 2, .3, 0, .98, .18, .93, SUN); for (const s of [-1, 1]) q.ball(k * 2 + s * .17, .92, 0, .17, SUN, { seg: 5, sy: .6 }); }
        for (let k = 0; k < 3; k++) toy(q, k * 2, 0, 0, '#7ed957', CREAM, .86);
      }, (g, t) => { g.position.x = CX + (t * .75) % 2; });

      // ---- cổ và đầu robot khổng lồ
      for (let i = 0; i < 3; i++) p.cyl(0, 8 + i * .34, -9.6, 1.9 - (i % 2) * .3, .34, i % 2 ? INK : STEEL, { seg: 18 });
      p.part(0, 9, -9.6, q => {
        q.soft(0, 0, 0, 7.6, 5.2, 5.4, SUN, { b: 1.1, top: '#ffe07a' });
        q.soft(0, .95, 2.52, 6.1, 3.3, .6, CREAM, { b: .28 }); q.soft(0, 1.2, 2.7, 5.6, 2.8, .5, INK, { b: .22 });
        for (const s of [-1, 1]) {
          q.cyl(s * 1.35, 2.85, 3.05, .78, .24, GLOW, { rx: PI / 2, seg: 16, flat: 1 }); q.cyl(s * 1.35, 2.85, 3.2, .44, .16, '#ffffff', { rx: PI / 2, seg: 12, flat: 1 }); q.cyl(s * 1.35, 2.85, 3.3, .3, .1, INK, { rx: PI / 2, seg: 10, flat: 1 });
          q.ball(s * 2.25, 1.85, 3.2, .32, '#ff9fb2', { seg: 7, sz: .3 });
          q.cyl(s * 3.7, 2.6, 0, 1.25, .5, CREAM, { rz: -s * PI / 2, seg: 14 }); q.cyl(s * 4.1, 2.6, 0, .9, .5, CORAL, { rz: -s * PI / 2, seg: 12 }); q.ball(s * 4.65, 2.6, 0, .42, SUN, { seg: 7 });
          q.box(s * 1.35, 3.75, 3.2, 1.1, .18, .14, GLOW, { rz: -s * .16, flat: 1 });
        }
        for (let i = -3; i <= 3; i++) q.box(i * .32, 1.42 + i * i * .055, 3.2, .3, .22, .14, GLOW, { flat: 1, rz: i * .12 });
        q.soft(0, 1.3, -2.75, 3.6, 2.4, .3, CREAM, { b: .12 }); for (let i = 0; i < 4; i++) q.box(0, 1.65 + i * .48, -2.95, 2.8, .2, .1, i % 2 ? CORAL : DEEP);   // khe tản nhiệt sau gáy
        q.cyl(0, 5.1, 0, 1.1, .4, CORAL, { seg: 16, r2: .8 }); q.cyl(0, 5.4, 0, .16, 1.3, STEEL, { seg: 8 }); q.ball(0, 6.95, 0, .55, CORAL, { seg: 10, top: '#ffb09f' }); q.ring(0, 6.95, 0, .95, .08, CREAM, { rx: PI / 2 - .3, seg: 14 });
      }, (g, t) => { g.rotation.y = Math.sin(t * .55) * .55; g.rotation.z = Math.sin(t * 1.1) * .035; });

      // ---- hai cánh tay: tay trái vẫy chào, tay phải chống cờ lê khổng lồ
      const arm = (x, y, rz, n) => { const dx = -Math.sin(rz), dy = Math.cos(rz); for (let i = 0; i < n; i++) p.cyl(x + dx * i * .5, y + dy * i * .5, -8.6, i % 2 ? .52 : .66, .5, i % 2 ? INK : STEEL, { rz, seg: 8 }); return [x + dx * n * .5, y + dy * n * .5]; };
      for (const s of [-1, 1]) { p.ball(s * 10.5, 5.9, -8.6, 1.3, SUN, { seg: 10 }); p.cyl(s * 10.1, 5.9, -8.6, 1.5, .3, CREAM, { rz: -s * PI / 2, seg: 18 }); }
      const [lx, ly] = arm(-11.2, 6.4, .62, 6); p.ball(lx, ly + .3, -8.6, .85, CORAL, { seg: 8 });
      for (const [dx, rz] of [[-.65, .75], [0, .1], [.6, -.6]]) { p.cyl(lx + dx, ly + .75, -8.6, .27, 1.15, CORAL, { rz, seg: 7 }); p.ball(lx + dx - Math.sin(rz) * 1.15, ly + .75 + Math.cos(rz) * 1.15, -8.6, .3, CREAM, { seg: 5 }); }
      const [rx, ry] = arm(11.3, 5.2, -(PI - .5), 4); p.ball(rx + .2, ry - .2, -8.6, .85, CORAL, { seg: 8 });
      p.box(rx + .2, .4, -8.5, .6, 7.4, .42, STEEL); p.cyl(rx + .2, .9, -8.75, .95, .5, STEEL, { rx: PI / 2, seg: 14 }); p.cyl(rx + .2, .9, -8.4, .42, .2, INK, { rx: PI / 2, seg: 6 });
      p.cyl(rx + .2, 8, -8.75, .95, .5, STEEL, { rx: PI / 2, seg: 14 }); for (const s of [-1, 1]) p.box(rx + .2 + s * .68, 8.3, -8.52, .5, 1.3, .5, STEEL); p.post(rx + .2, -8.6, .95);

      // ---- mặt sau (nhìn từ phố phía bắc): chìa dây cót khổng lồ, cửa sổ
      p.cyl(0, 4, -13.8, 1.5, .3, CREAM, { rx: -PI / 2, seg: 14 }); p.cyl(0, 4, -14, .35, 1.3, STEEL, { rx: -PI / 2, seg: 10 }); for (const s of [-1, 1]) { p.ring(s * 1.15, 4, -15.3, .95, .28, SUN, { seg: 11 }); p.window(s * 5.8, 2.9, -14.02, 2, 2, PI, CREAM); }
      p.sign(0, 5.95, -14.1, 'XƯỞNG ROBOT', { w: 7.3, h: 1.2, bg: CORAL, fg: '#ffffff', frame: CREAM, ry: PI });

      // ---- ống khói phun mây bông
      for (const s of [-1, 1]) { p.cyl(s * 7.4, 7.9, -12, .75, 2.6, CREAM, { seg: 10, r2: .62 }); p.cyl(s * 7.4, 9.2, -12, .74, .45, CORAL, { seg: 10 }); p.cyl(s * 7.4, 10.4, -12, .8, .25, CORAL, { seg: 10 }); p.ball(s * 7.4, 11.3, -12, .62, '#ffffff', { seg: 7 }); p.ball(s * 7.95, 12, -12.1, .8, '#ffffff', { seg: 7 }); p.ball(s * 8.7, 12.9, -12.2, .55, '#ffffff', { seg: 6 }); }

      // ---- chi tiết nhỏ quanh sân
      toy(p, -9.3, .06, -3.6, '#b48cff', SUN, 1.25); p.post(-9.3, -3.6, .6); toy(p, 13.6, .06, 1.2, CORAL, '#7fd0d6', 1.3); p.post(13.6, 1.2, .6);
      // hộp đồ nghề
      p.at(-13.9, 0, -4, .25, q => { q.soft(0, 0, 0, 2.4, 1.2, 1.3, CORAL, { b: .15 }); q.box(0, 1.15, 0, 2.45, .16, 1.35, CREAM); for (const s of [-1, 1]) q.box(s * .7, 1.3, 0, .14, .5, .14, INK); q.box(0, 1.75, 0, 1.6, .16, .2, INK); q.box(0, .8, .68, .4, .4, .08, SUN); q.solid(0, 0, 2.4, 1.3); });
      // chồng thùng linh kiện
      for (const [x, y, z, c, e] of [[13.3, 0, -3.4, SUN, '⚙️'], [14.9, 0, -3.1, '#7fd0d6', '🔧'], [14, 1.4, -3.3, '#b48cff', '🔩']]) { p.box(x, y, z, 1.36, 1.36, 1.36, c); p.box(x, y + 1.2, z, 1.44, .18, 1.44, CREAM); p.sign(x, y + .25, z + .73, e, { w: .9, h: .9, bg: 'none', board: false }); } p.solid(14.1, -3.2, 3.1, 1.6);
      // ốc vít khổng lồ làm ghế, lò xo, cây, đèn, hoa
      for (const [x, z] of [[-14.2, 8], [14.2, 7.4]]) { p.cyl(x, 0, z, .42, .6, STEEL, { seg: 10 }); p.cyl(x, .6, z, .95, .42, SUN, { seg: 6, solid: true }); p.cyl(x, 1, z, .4, .05, INK, { seg: 6 }); }
      for (const s of [-1, 1]) { p.tree(s * 15, -14.6, { kind: 'pine', s: 1.15 }); p.cyl(s * 14.5, 0, 12, .22, 1.4, '#8a5a34', { seg: 6, solid: true }); p.ball(s * 14.5, 2.2, 12, 1.1, '#6cc95a', { seg: 9 }); p.ball(s * 14.5 + .55, 1.75, 12.4, .65, '#57b84a', { seg: 7 }); p.lamp(s * 15.6, 15.4); for (let i = 0; i < 3; i++) { const x = s * (13.2 + i * .75), z = 9.8 + (i % 2) * .5; p.box(x, 0, z, .09, .5, .09, '#4aa84e'); p.ball(x, .6, z, .24, ['#ff7aa2', '#ffffff', '#b48cff'][i], { seg: 5, sy: .7 }); } }
    } });
})();


// Khu Trường Vui: tháp đồng hồ có kim quay, bút chì khổng lồ, cột cờ hình sao
(function () {
  const C = G.CITY, PI = Math.PI;
  const RAIN = ['#ff5d6c', '#ff9f43', '#ffd23f', '#57c46a', '#3fa9f5', '#a477e8'];
  let sg = null;
  const starGeo = () => sg || (sg = (T => { const s = new T.Shape(); for (let i = 0; i < 10; i++) { const a = PI / 2 + i * PI / 5, r = i % 2 ? .45 : 1; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } s.closePath(); return new T.ExtrudeGeometry(s, { depth: 1, bevelEnabled: false }).translate(0, 0, -.5); })(window.THREE));
  const star = (p, x, y, z, r, d, color, o) => p.raw(starGeo(), x, y, z, r, r, d, color, { flat: 1, ...o });

  // bút chì đứng: r bán kính, h phần thân gỗ sơn, sáu cạnh có hai sắc xen kẽ
  const pencil = (p, x, z, r, h) => {
    p.cyl(x, 0, z, r * 1.35, .4, '#cfc6b8', { seg: 18 }); p.cyl(x, .4, z, r * .98, 1.3, '#ff8fab', { seg: 18, top: '#ffb3c4' });
    p.cyl(x, 1.7, z, r * 1.06, 1.3, '#b9c6d6', { seg: 18 }); for (const y of [1.95, 2.6]) p.ring(x, y, z, r * 1.07, .09, '#8b9bb0', { rx: PI / 2, seg: 14 });
    p.cyl(x, 3, z, r, h, '#ffc52e', { seg: 6, ry: PI / 6 }); for (let i = 0; i < 6; i++) { const a = i * PI / 3 + PI / 6; p.box(x + Math.sin(a) * r * .87, 3, z + Math.cos(a) * r * .87, r * .5, h - .06, .08, i % 2 ? '#ffb01f' : '#ffd95c', { ry: a, flat: 1 }); }
    p.cyl(x, 3 + h, z, r, r * 1.55, '#f6d3a0', { r2: r * .34, seg: 6, ry: PI / 6 }); p.cone(x, 3 + h + r * 1.55, z, r * .34, r * .8, '#3c3560', { seg: 6, ry: PI / 6 });
    p.post(x, z, r * 1.3);
  };
  const crayon = (p, x, z, c, h) => { p.cyl(x, 0, z, .31, h, c, { seg: 6, r2: .3 }); p.cyl(x, h * .3, z, .34, h * .4, '#fffaf0', { seg: 6, open: 1 }); p.cone(x, h, z, .25, .42, c, { seg: 6, open: 1 }); };
  const pals = {
    cat(p) { p.ball(0, .42, 0, .42, '#ffb566', { seg: 10, sz: .5 }); for (const s of [-1, 1]) { p.cone(s * .25, .7, 0, .16, .32, '#ffb566', { seg: 4 }); p.ball(s * .15, .48, .2, .055, '#2b2140', { seg: 6 }); } p.ball(0, .34, .22, .06, '#ff7a8a', { seg: 6 }); },
    bunny(p) { p.ball(0, .4, 0, .4, '#ffffff', { seg: 10, sz: .5 }); for (const s of [-1, 1]) { p.ball(s * .16, .92, 0, .12, '#ffd6e0', { seg: 6, sy: 2.6 }); p.ball(s * .15, .46, .19, .055, '#2b2140', { seg: 6 }); } p.ball(0, .33, .21, .06, '#ff7a8a', { seg: 6 }); },
  };

  // cửa sổ vẽ phẳng cho mặt sau nhà (không tốn tam giác), c là màu khung
  const winSvg = c => `<svg viewBox="0 0 100 100"><rect width="100" height="84" rx="7" fill="${c}"/><rect x="9" y="9" width="82" height="66" fill="#8fd9ff"/><path d="M9 75V52L52 9H80L14 75Z" fill="#c4efff"/><path d="M50 9V75M9 42H91" stroke="${c}" stroke-width="6"/><rect x="2" y="78" width="96" height="20" rx="5" fill="#c98a4b"/>${['#ff7aa2', '#ffd23f', '#ffffff', '#ff7aa2', '#ffd23f'].map((k, i) => `<circle cx="${14 + i * 18}" cy="78" r="11" fill="#5bbf50"/><circle cx="${14 + i * 18}" cy="74" r="7" fill="${k}"/>`).join('')}</svg>`;
  const doorSvg = (c, d) => `<svg viewBox="0 0 60 100"><rect width="60" height="100" rx="4" fill="#fffaf0"/><rect x="6" y="6" width="48" height="94" fill="${c}"/><rect x="14" y="14" width="32" height="30" rx="4" fill="#bfeaff"/><rect x="14" y="54" width="32" height="34" rx="4" fill="${d}"/><circle cx="47" cy="52" r="4" fill="#ffd23f"/></svg>`;

  C.block({ id: 'school', at: [2, 1], name: 'Trường Vui', icon: '🏫', ground: '#a9dd8a', high: 19,
    build(p) {
      const F = -7, TF = -5;                                                                         // mặt tiền hai cánh, mặt tiền tháp
      // sân gạch và lối vào hình cây thước
      p.slab(0, 7.6, 22.6, 15.6, '#fffaf0', .05); p.slab(0, 7.6, 22, 15, '#f8d3a4', .09);
      p.slab(0, -2.5, 5, 5, '#ffd95c', .09); for (let i = 0; i < 9; i++) p.slab(-2.5 + (i % 3 ? .4 : .7), -4.7 + i * .55, i % 3 ? .8 : 1.4, .13, '#6b4a35', .13); for (let i = 0; i < 3; i++) p.sign(.5, .15, -2.45 + i, String(i + 1), { w: .9, h: .9, rx: -PI / 2, bg: 'none', fg: '#6b4a35', board: false });

      // hai cánh lớp học
      for (const s of [-1, 1]) p.at(s * 6.7, 0, 0, 0, q => {
        q.box(0, 0, -11, 7.9, .5, 8.5, '#cfc6b8'); q.box(0, 0, -11, 7.4, 7.3, 8, '#ffe79a', { solid: true }); q.box(0, 3.6, -11, 7.6, .28, 8.2, '#ffffff');
        q.roof(0, 7.3, -11, 9.4, 3.3, 8.4, '#3d93dd', { ry: PI / 2 }); q.box(0, 7.1, F + .55, 8.5, .3, .3, '#ffffff'); for (const y of [1.15, 4.6]) for (const x of [-1.7, 1.7]) q.sign(x, y, -15.03, winSvg('#ffffff'), { w: 2.1, h: 2.1, board: false, ry: PI });
        for (const y of [1.2, 4.7]) for (const x of [-1.5, 1.8]) q.window(s * x, y, F + .04, 1.9, 1.6);
        for (const x of [-1.5, 1.8]) { q.box(s * x, 4.35, F + .25, 2.3, .3, .45, '#e8604c'); for (let i = 0; i < 3; i++) q.ball(s * x - .75 + i * .75, 4.75, F + .3, .22, ['#ff7aa2', '#ffffff', '#ffd23f'][i], { seg: 5 }); }
      });
      p.at(-8.15, 4.7, F + .24, 0, pals.cat, 1.15); p.at(8.87, 4.7, F + .24, 0, pals.bunny, 1.15);

      // tháp đồng hồ
      p.box(0, 0, -8.5, 6.6, .5, 7.5, '#cfc6b8'); p.box(0, 0, -8.5, 6, 13, 7, '#fff4dc', { solid: true });
      for (const s of [-1, 1]) for (let i = 0; i < 9; i++) p.box(s * 2.85, .5 + i * 1.38, TF, i % 2 ? .55 : .9, .69, .16, '#ff9a7a');
      p.box(0, 12.6, -8.5, 6.8, .5, 7.8, '#ffffff'); p.cyl(0, 13.1, -8.5, 5.4, 4.3, '#ff6b5e', { r2: .12, seg: 4, ry: PI / 4, top: '#ff8a72' }); p.cyl(0, 17.2, -8.5, .1, .8, '#ffd23f', { seg: 6 }); star(p, 0, 18.6, -8.5, .85, .3, '#ffd23f');
      p.cyl(0, 9.6, TF - .1, 2.55, .3, '#3d93dd', { rx: PI / 2, seg: 28 }); p.cyl(0, 9.6, TF, 2.2, .26, '#ffffff', { rx: PI / 2, seg: 28, flat: 1 });
      [['12', 0, 1.65], ['3', 1.65, 0], ['6', 0, -1.65], ['9', -1.65, 0]].forEach(([t, x, y]) => p.sign(x, 9.6 + y - .45, TF + .29, t, { w: .9, h: .9, bg: 'none', board: false }));
      for (let i = 0; i < 12; i++) if (i % 3) p.ball(Math.sin(i * PI / 6) * 1.75, 9.6 + Math.cos(i * PI / 6) * 1.75, TF + .28, .13, RAIN[i % 6], { seg: 6, sz: .4 });
      p.part(0, 9.6, TF + .36, q => { q.box(0, -.25, 0, .2, 1.15, .06, '#ff5d6c', { flat: 1 }); }, (g, t) => { g.rotation.z = -t * .06 - 1; });
      p.part(0, 9.6, TF + .46, q => { q.box(0, -.35, 0, .14, 1.85, .06, '#2b2140', { flat: 1 }); q.ball(0, 0, .03, .22, '#ffd23f', { seg: 10, sz: .5 }); }, (g, t) => { g.rotation.z = -t * .72; });
      p.sign(0, .5, -12.03, doorSvg('#3d93dd', '#5fb0ee'), { w: 1.9, h: 3.1, board: false, ry: PI }); p.sign(0, 4.6, -12.03, '🌈', { w: 3.6, h: 3.6, bg: 'none', board: false, ry: PI });                 // lưng tháp
      // cửa vào: hai cánh cửa, mái vòm, biển tên
      p.box(0, 0, TF, 3.7, 3.6, .3, '#ffffff'); for (const s of [-1, 1]) { p.box(s * .8, .1, TF + .1, 1.5, 3.2, .2, '#3d93dd'); p.box(s * .8, 1.7, TF + .16, 1, 1.1, .2, '#d6f4ff'); p.ball(s * .22, 1.35, TF + .36, .13, '#ffd23f', { seg: 6 }); }
      p.box(0, 0, TF + .8, 4.6, .22, 1.7, '#e6ddcf');
      p.sign(0, 4.35, TF + .5, 'TRƯỜNG VUI', { w: 6.6, h: 1.6, bg: '#ff6b5e', fg: '#ffffff', frame: '#ffffff' }); for (const s of [-1, 1]) star(p, s * 3.45, 5.75, TF + .62, .55, .25, '#ffd23f');

      // bút chì khổng lồ, cột cờ hình sao
      pencil(p, 13.4, -8.4, 1.75, 9.4);
      p.cyl(-13.6, 0, -4.4, 1.1, .5, '#cfc6b8', { seg: 14 }); p.cyl(-13.6, .5, -4.4, .85, .4, '#ffffff', { seg: 14 }); p.cyl(-13.6, .9, -4.4, .16, 11.2, '#f4f0ff', { seg: 8 }); p.post(-13.6, -4.4, 1.1); star(p, -13.6, 12.9, -4.4, 1, .32, '#ffd23f');
      p.part(-13.45, 9.2, -4.4, q => { q.box(1.75, 0, 0, 3.5, 2.3, .1, '#3fa9f5', { flat: 1 }); star(q, 1.75, 1.15, 0, .85, .22, '#ffd23f'); }, (g, t) => { g.rotation.y = -.25 + Math.sin(t * 2.1) * .28; g.rotation.z = Math.sin(t * 3) * .03; });
      // máy bay giấy bay quanh tháp
      p.part(0, 15, -8.5, q => { q.at(8, 0, 0, PI, a => { for (const s of [-1, 1]) a.raw(wing(), 0, 0, 0, s * 1.1, 1, 1.5, s > 0 ? '#ffffff' : '#e8f3ff', { flat: 1 }); }); }, (g, t) => { g.rotation.y = -t * .5; g.position.y = 14.4 + Math.sin(t * 1.4) * .7; });

      // chồng sách và quả táo
      [['#a477e8', 4, 3], ['#57c46a', 3.6, 2.8], ['#ff9f43', 3.2, 2.5]].forEach(([c, w, d], i) => p.at(-13.3, i * .95, -9.6, [.12, -.14, .2][i], q => { q.box(0, 0, 0, w, .16, d, c); q.box(0, .16, 0, w - .25, .6, d - .25, '#fffaf0'); q.box(0, .76, 0, w, .16, d, c); q.box(-w / 2, 0, 0, .2, .92, d, c); q.box(.4, .3, d / 2 - .1, w - 1.4, .06, .04, '#d8cdb8'); q.box(.4, .52, d / 2 - .1, w - 1.4, .06, .04, '#d8cdb8'); })); p.solid(-13.3, -9.6, 4, 3);
      for (const s of [-1, 1]) p.ball(-13.3 + s * .3, 3.75, -9.6, .92, '#ff4d5e', { seg: 11, sy: 1 }); p.cyl(-13.3, 4.5, -9.6, .09, .6, '#7a5236', { seg: 6, rz: -.2 }); p.ball(-12.85, 4.95, -9.6, .42, '#57c46a', { seg: 8, sy: .35, rz: .4 });
      // khối chữ A B C
      [['A', 12.6, 0, -2.9, '#ff5d6c', .12], ['B', 14.7, 0, -3.1, '#3fa9f5', -.1], ['C', 13.6, 1.8, -3, '#57c46a', .06]].forEach(([t, x, y, z, c, ry]) => p.at(x, y, z, ry, q => { q.soft(0, 0, 0, 1.8, 1.8, 1.8, c, { b: .2 }); q.sign(0, .25, .93, t, { w: 1.3, h: 1.3, bg: '#fffaf0', fg: c, board: false }); })); p.solid(13.65, -3, 4, 1.9);
      // bảng đen vẽ hình, quả địa cầu
      p.at(-7.2, 0, -4.4, .15, q => { for (const s of [-1, 1]) q.box(s * 1.35, 0, -.1, .16, 3.4, .16, '#b9783f'); q.sign(0, 1.1, .05, 'a ă â', { w: 3, h: 1.8, bg: '#2f6b57', fg: '#fffaf0', frame: '#b9783f' }); q.box(0, .9, .15, 3.2, .12, .35, '#b9783f'); q.box(-.6, 1.02, .2, .4, .1, .1, '#ffffff'); q.box(.4, 1.02, .2, .35, .1, .1, '#ff9fb2'); q.solid(0, 0, 3.2, .7); });
      p.at(7.4, 0, -4.4, 0, q => { q.cyl(0, 0, 0, .95, .25, '#b9783f', { seg: 14 }); q.cyl(0, .25, 0, .18, .7, '#b9783f', { seg: 8 }); q.ball(0, 2.1, 0, 1.12, '#4db8f0', { seg: 13 }); q.ring(0, 2.1, 0, 1.3, .08, '#ffd23f', { seg: 18, rz: .4 }); for (const [a, b, r] of [[.1, .35, .5], [.75, -.3, .42], [-.8, .1, .45], [-.35, -.6, .3], [.5, .85, .3]]) { const c = Math.cos(b); q.ball(Math.sin(a) * c * .82, 2.1 + Math.sin(b) * .82, Math.cos(a) * c * .82, r, '#6cc95a', { seg: 7 }); } q.post(0, 0, 1); });
      // hàng rào bút sáp
      for (const s of [-1, 1]) { for (let i = 0; i < 8; i++) crayon(p, s * (4.1 + i * .93), -2.1, RAIN[i % 6], 1.15 + (i % 2) * .3); p.solid(s * 7.4, -2.1, 7.2, .6); p.bush(s * 4.4, -4.4, .9); }

      // hai mép sân: ô lò cò, ghế, đèn, cây
      [[0, 0], [0, 1], [-1, 2], [1, 2], [0, 3], [-1, 4], [1, 4], [0, 5]].forEach(([k, r], i) => { const x = 13.8 + k * .75, z = 14.4 - r * 1.5; p.slab(x, z, 1.4, 1.4, '#ffffff', .07); p.slab(x, z, 1.22, 1.22, RAIN[i % 6], .11); p.sign(x, .13, z + .5, String(i + 1), { w: 1, h: 1, rx: -PI / 2, bg: 'none', fg: '#ffffff', board: false }); });
      p.tree(14.6, 2.6, { s: .9 }); p.lamp(12.4, 4.6); p.lamp(-12.4, 15); p.bench(-14.4, 9, PI / 2); p.tree(-14.6, 13, { s: .9 }); p.bush(-15.2, .6, .9, '#6cc95a'); p.flowers(-14.4, 6.9, 4, 2, .8); p.bush(15.8, 4.6, .8);
      p.tree(-15, -15, { kind: 'pine' });
    } });
  let wg = null;
  function wing() {                                                                                  // nửa cánh máy bay giấy: mũi hướng -z, hai mặt
    if (wg) return wg; const T = window.THREE, a = [0, 0, -1], b = [1, .25, .8], c = [.12, 0, .8], d = [0, -.4, .8], g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute([a, b, c, a, c, b, a, c, d, a, d, c].flat(), 3)); g.computeVertexNormals(); return (wg = g);
  }
})();


// Khu Trạm Vũ Trụ: tên lửa khổng lồ trên bệ phóng, chảo ăng ten quay, mái vòm quan sát
(function () {
  const C = G.CITY, PI = Math.PI, INK = '#2b3a78', CREAM = '#fff8ec', RED = '#ff6b5e', GOLD = '#ffc93d', TEAL = '#3fc1c0', GREY = '#8d9bb8';
  const lathe = (p, x, y, z, pts, color, o = {}) => p.raw(new p.T.LatheGeometry(pts.map(a => new p.T.Vector2(...a)), o.seg || 20), x, y, z, 1, 1, 1, color, o);
  const flat = (p, g, x, z, color, ry = 0) => p.raw(g.rotateX(-PI / 2), x, .16, z, 1, 1, 1, color, { flat: 1, ry });
  const shape = (p, pts) => new p.T.Shape(pts.map(a => new p.T.Vector2(...a)));
  const star = (p, r) => shape(p, Array.from({ length: 10 }, (_, i) => { const a = PI / 2 + i * PI / 5, k = i % 2 ? r * .5 : r; return [Math.cos(a) * k, Math.sin(a) * k]; }));
  const crater = (p, x, z, r) => { flat(p, new p.T.CircleGeometry(r * .78, 14), x, z, '#b3a6d6'); flat(p, new p.T.RingGeometry(r * .78, r, 14), x, z, '#ded6f4'); };

  const hoop = (p, x, y, z, R, k, c, n = 12, o = {}) => p.raw(new p.T.TorusGeometry(R, k, 4, n), x, y, z, 1, 1, 1, c, o);
  const posy = (p, x, z, n, w, d) => { for (let i = 0; i < n; i++) { const a = x + (((i * 37) % 10) / 10 - .45) * w, b = z + (((i * 53) % 10) / 10 - .45) * d, o = { rx: .35 }; p.cyl(a, 0, b, .05, .55, '#4aa84e', { seg: 4, open: true }); p.cyl(a, .52, b, .15, .14, ['#ff7aa2', '#ffd23f', '#ff9f43', '#ffffff'][i % 4], { ...o, seg: 6, r2: .27 }); p.cyl(a, .64, b + .05, .12, .08, i % 4 === 1 ? '#ff9f43' : '#ffb800', { ...o, seg: 6, r2: .07 }); } };

  // ô cửa tròn vẽ phẳng cho mặt sau nhà (không tốn tam giác)
  const portSvg = (c, a, b) => `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="49" fill="${c}"/><circle cx="50" cy="50" r="38" fill="${a}"/><path d="M14 62A38 38 0 0 1 62 14Z" fill="${b}"/></svg>`;

  C.block({ id: 'space', at: [4, 0], name: 'Trạm Vũ Trụ', icon: '🚀', ground: '#cabfe6', high: 14.5,
    build(p) {
      const T = p.T;
      // ---- nền: vòng đáp, ngôi sao, hố mặt trăng (đều phẳng)
      flat(p, new T.RingGeometry(6.6, 7, 32), 0, 7.6, '#f3e2b8'); flat(p, new T.ShapeGeometry(star(p, 2.6)), 0, 7.6, '#e6def8');
      for (const [x, z, r] of [[-9.4, 13.6, 1.3], [9.6, 1.8, 1.2], [-9.2, 1.6, .9], [9.8, 13.8, .9], [14.4, 12.6, 1.1], [-14.6, .4, .8]]) crater(p, x, z, r);

      // ---- bệ phóng
      p.cyl(0, 0, -9, 6, .5, GREY, { seg: 28, solid: true }); p.cyl(0, .5, -9, 5.6, .4, '#eef1fa', { seg: 24 });
      for (let i = 0; i < 20; i++) { const a = (i + .5) * PI / 10; p.box(Math.sin(a) * 6.03, .1, -9 + Math.cos(a) * 6.03, .95, .3, .1, i % 2 ? GOLD : INK, { ry: a }); }
      

      // ---- tên lửa
      const X = 0, Z = -9, R = (y0, pts, c, o) => lathe(p, X, y0, Z, pts, c, o);
      R(2.1, [[1.75, 0], [1.6, .5], [1.1, 1.1]], '#6f7c9c'); R(2.12, [[0, .5], [1.6, 0]].reverse().map(a => [a[0], a[1]]), '#ffb347');
      R(3.1, [[1.3, 0], [2.05, .35], [2.5, 1.7], [2.72, 3.6], [2.66, 5.6], [2.3, 7.6]], CREAM);
      R(4.2, [[2.4, 0], [2.6, .9]], RED); R(5.12, [[2.62, 0], [2.7, .35]], GOLD);
      R(10.45, [[2.42, 0], [2.36, .35]], GOLD); R(10.75, [[2.36, 0], [2.02, 1.3], [1.45, 2.5], [.75, 3.4], [.3, 3.75], [0, 3.8]], RED);
      p.cyl(0, 14.4, Z, .09, 1.1, GOLD, { seg: 6 }); p.ball(0, 15.6, Z, .3, GOLD, { seg: 9 });
      for (let i = 0; i < 4; i++) p.at(0, 0, Z, PI / 4 + i * PI / 2, q => {                       // bốn cánh, cũng là chân đứng
        const s = shape(q, [[1.7, 3.2], [2.35, 6.2], [2.9, 5.7], [4.6, 3], [4.9, .9], [4, .9], [3.3, 2.5]]);
        q.raw(new T.ExtrudeGeometry(s, { depth: .4, bevelEnabled: false }).translate(0, 0, -.2), 0, 0, 0, 1, 1, 1, RED, { top: '#ff8a72' }); q.cyl(4.45, .85, 0, .5, .2, GOLD, { seg: 10 });
      });
      // ô cửa tròn có bạn chuột ngồi trong
      p.cyl(0, 8.4, Z + 2.35, 1.15, .42, '#28407f', { seg: 20, rx: PI / 2 }); hoop(p, 0, 8.4, Z + 2.78, 1.15, .2, GOLD, 20);
      p.at(0, 7.95, Z + 2.7, 0, q => { q.ball(0, .25, 0, .58, '#c9c4d6', { seg: 10, sz: .6 }); for (const s of [-1, 1]) { q.ball(s * .52, .78, -.02, .27, '#c9c4d6', { seg: 7, sz: .5 }); q.ball(s * .52, .78, .1, .16, '#ffb3c4', { seg: 6, sz: .4 }); q.ball(s * .2, .34, .33, .075, '#2b2140', { seg: 5 }); q.ball(s * .33, .15, .27, .09, '#ff9fb2', { seg: 6, sz: .5 }); } q.ball(0, .16, .37, .08, '#ff7a93', { seg: 6 }); });
      p.sign(0, 5.85, Z + 2.8, '⭐', { w: 1.1, h: 1.1, bg: 'none', board: false });
      for (const s of [-1, 1]) { p.at(0, 8.4, Z, s * PI / 2, q => { q.cyl(0, 0, 2.35, .7, .36, '#8fe0ff', { seg: 14, rx: PI / 2 }); hoop(q, 0, 0, 2.7, .7, .14, GOLD); }); }

      // ---- tháp phục vụ bên trái tên lửa
      p.at(-4.55, .9, -9.2, 0, q => {
        for (const a of [-.75, .75]) for (const b of [-.75, .75]) q.box(a, 0, b, .22, 10.2, .22, '#ff9f43');
        for (let i = 0; i < 5; i++) { q.box(0, i * 2 + 1.9, 0, 1.75, .18, 1.75, i % 2 ? '#fff3df' : '#ff9f43'); q.box(0, i * 2 + .95, .75, 2.1, .13, .13, '#fff3df', { rz: i % 2 ? .8 : -.8 }); }
        q.box(1.35, 7.95, 0, 1.6, .2, .9, '#eef1fa'); q.box(1.35, 8.1, .42, 1.6, .5, .08, GOLD); q.box(1.35, 8.1, -.42, 1.6, .5, .08, GOLD);
        q.box(0, 10.1, 0, 2.1, .25, 2.1, INK); q.cyl(0, 10.3, 0, .3, .35, '#eef1fa', { seg: 8 }); q.ball(0, 10.8, 0, .36, RED, { seg: 9 });
      });
      p.sign(0, 1.15, -2.55, 'TRẠM VŨ TRỤ', { w: 7.4, h: 1.35, bg: INK, fg: '#ffe08a', frame: GOLD }); p.solid(0, -2.6, 7.9, .3); p.sign(0, 1.15, -2.73, 'TRẠM VŨ TRỤ', { w: 7.4, h: 1.35, bg: INK, fg: '#ffe08a', board: false, ry: PI }); for (const s of [-1, 1]) { p.cyl(s * 3.95, 0, -2.6, .17, 2.75, CREAM, { solid: true, seg: 8 }); p.ball(s * 3.95, 2.9, -2.6, .28, RED, { seg: 8 }); }

      // ---- nhà điều khiển, chảo ăng ten
      p.at(-11.9, 0, -10.8, 0, q => {
        q.soft(0, 0, 0, 7.4, 3.7, 6, CREAM, { b: .5, solid: true }); q.box(0, 0, 0, 7.5, .5, 6.1, GREY); q.box(0, 3.6, 0, 7.8, .5, 6.4, TEAL);
        q.box(-1.4, 1.35, 2.95, 3.9, 1.6, .3, INK); q.box(-1.4, 1.5, 3.06, 3.6, 1.3, .24, '#8fe0ff', { top: '#dcf7ff' });
        for (let i = 0; i < 5; i++) q.ball(-2.8 + i * .7, 3.25, 3.02, .13, [RED, GOLD, '#7ed957', '#ff9f43', '#b48cff'][i], { seg: 5 });
        for (const [x, c] of [[-2.2, RED], [0, GOLD], [2.2, TEAL]]) q.sign(x, 1.15, -3.03, portSvg(c, '#8fe0ff', '#dcf7ff'), { w: 1.7, h: 1.7, board: false, ry: PI });
        q.door(2.2, .1, 3.02, 1.5, 2.5, RED); q.cyl(0, 4, 0, 1.2, .5, CREAM, { r2: .8, seg: 14 }); q.cyl(0, 4.4, 0, .45, 1.3, GREY, { seg: 10 });
        q.cyl(3, 4, -2, .06, 2.4, GREY, { seg: 5 }); q.ball(3, 6.5, -2, .2, RED, { seg: 7 });
      });
      p.part(-11.9, 5.9, -10.8, q => {
        q.ball(0, 0, 0, .7, INK, { seg: 10 });
        const g = new T.LatheGeometry([[0, 0], [1.6, .28], [3.2, 1.35], [3.22, 1.5], [3.05, 1.45], [1.55, .46], [0, .16]].map(a => new T.Vector2(...a)), 18), o = { rx: .95 };
        q.raw(g, 0, .35, .3, 1, 1, 1, CREAM, { ...o, top: '#ffffff' });
        const u = [Math.cos(.95), Math.sin(.95)], P = d => [0, .35 + u[0] * d, .3 + u[1] * d];
        q.cyl(...P(.1), .09, 2.2, GREY, { ...o, seg: 6 }); q.ball(...P(2.4), .36, RED, { seg: 10 }); q.cyl(...P(.2), .75, .12, TEAL, { ...o, seg: 16 });
      }, (g, t) => { g.rotation.y = Math.sin(t * .45) * 1.25; });

      // ---- đài quan sát mái vòm
      p.at(11.7, 0, -10.6, 0, q => {
        q.cyl(0, 0, 0, 4.3, .5, GREY, { seg: 20, solid: true }); q.cyl(0, .4, 0, 4, 3.6, '#ffe9c9', { seg: 20 }); q.cyl(0, 3.8, 0, 4.25, .4, GOLD, { seg: 20 });
        for (const a of [-.8, 0, .8]) q.sign(-Math.sin(a) * 4.04, a ? 1.3 : 1.1, -Math.cos(a) * 4.04, a ? portSvg(GOLD, '#8fe0ff', '#dcf7ff') : '🪐', { w: a ? 1.6 : 2.2, h: a ? 1.6 : 2.2, bg: 'none', board: false, ry: PI + a });
        q.door(0, .15, 3.98, 1.6, 2.6, TEAL); for (const a of [-.85, .85]) q.at(Math.sin(a) * 4, 1.9, Math.cos(a) * 4, a, w => { w.cyl(0, 0, -.1, .62, .24, '#8fe0ff', { rx: PI / 2, seg: 14 }); hoop(w, 0, 0, .14, .62, .13, CREAM); });
      });
      p.part(11.7, 4.2, -10.6, q => {
        const D = (r, a, b, c, d, col, o) => q.raw(new T.SphereGeometry(r, c < 1 ? 5 : 20, 6, PI / 2 - c / 2, c, a, b), 0, 0, 0, 1, 1, 1, col, o || {});
        D(4, 0, PI / 2, 2 * PI, 0, '#5b7fe0', { top: '#8fb4ff' }); D(4.05, .12, 1.3, .5, 0, INK, { flat: 1 }); for (const s of [-1, 1]) q.raw(new T.TorusGeometry(4.04, .1, 4, 9, PI / 2), s * .98, 0, 0, 1, 1, .97, CREAM, { ry: -PI / 2 });
        const e = .92, o = { rx: e, seg: 14 }, at = d => [0, .9 + Math.cos(e) * d, Math.sin(e) * d]; q.cyl(...at(1.5), .62, 3.3, CREAM, o); q.cyl(...at(4.7), .78, .9, RED, o); q.cyl(...at(5.62), .62, .03, '#8fe0ff', o); q.cyl(...at(4.2), .7, .2, GOLD, o);
        for (const [a, b] of [[1.5, .8], [2.2, 1.1], [-1.4, .7], [-2.1, 1.15], [3.1, .8]]) q.ball(Math.sin(a) * Math.sin(b) * 3.98, Math.cos(b) * 3.98, Math.cos(a) * Math.sin(b) * 3.98, .2, '#ffe08a', { seg: 5 });
      }, (g, t) => { g.rotation.y = -.25 + Math.sin(t * .3) * .75; });

      // ---- hành tinh bay quanh mũi tên lửa, khói trắng dưới bệ
      p.part(0, 14, -9, q => {
        q.raw(new T.TorusGeometry(4.6, .05, 3, 32), 0, 0, 0, 1, 1, 1, '#ffe08a', { rx: PI / 2 + .2, flat: 1 }); const at = a => [Math.cos(a) * 4.6, -Math.sin(a) * 4.6 * Math.sin(.2) , Math.sin(a) * 4.6 * Math.cos(.2)];
        q.ball(...at(.4), .75, '#ff9f6b', { seg: 10 }); q.raw(new T.TorusGeometry(1.15, .13, 4, 14), ...at(.4), 1, 1, .5, '#ffe9c9', { rx: PI / 2 - .35, ry: .2 }); q.ball(...at(2.5), .55, '#5fc9f3', { seg: 8 }); q.ball(at(2.5)[0] + .2, at(2.5)[1] + .3, at(2.5)[2] + .1, .36, '#7ed957', { seg: 8 }); q.ball(...at(4.5), .42, '#c79bff', { seg: 7 });
      }, (g, t) => { g.rotation.y = t * .5; });
      p.part(0, 1, -9, q => { for (let i = 0; i < 11; i++) { const a = i * PI * 2 / 11, r = i % 2 ? 2.5 : 1.7; q.ball(Math.sin(a) * r, i % 2 ? .1 : .45, Math.cos(a) * r, i % 2 ? .8 : .95, '#ffffff', { seg: 7, sy: .8, top: '#ffffff' }); } }, (g, t) => { const k = 1 + Math.sin(t * 2.4) * .12; g.scale.set(k, 1 + Math.sin(t * 2.4 + 1) * .25, k); g.rotation.y = t * .25; });

      // ---- hai mép: phô mai mặt trăng cắm cờ, xe thám hiểm, kính ngắm, đèn hành tinh
      p.at(-14.3, 0, 11.9, .35, q => {
        q.raw(new T.ExtrudeGeometry(shape(q, [[-1.5, -.9], [1.5, -.9], [1.1, .9]]), { depth: 1.5, bevelEnabled: false }).rotateX(-PI / 2), 0, .1, 0, 1, 1, 1, '#ffc93d', { top: '#ffe27a' });
        for (const [x, y, r] of [[-.75, .55, .24], [.1, 1.05, .3], [.85, .6, .34], [-.2, .4, .14]]) q.cyl(x, y, .86, r, .07, '#eda52a', { rx: PI / 2, seg: 12 }); q.solid(0, 0, 2.6, 2);
        q.cyl(.7, 1.6, -.2, .06, 2.2, CREAM, { seg: 6 }); q.box(1.35, 2.9, -.2, 1.25, .8, .06, '#4a6fd8'); q.cyl(1.35, 3.3, -.18, .24, .06, '#ffe08a', { seg: 10, rx: PI / 2 });
      });
      p.at(14.3, 0, 8.4, -.45, q => {
        for (const s of [-1, 1]) for (const z of [-1, 0, 1]) { q.cyl(s * .78 + .16, .42, z, .42, .32, '#4b5578', { rz: PI / 2, seg: 9 }); q.cyl(s * .78 + .18, .42, z, .2, .36, GOLD, { rz: PI / 2, seg: 6 }); }
        q.soft(0, .6, 0, 1.5, .55, 2.5, CREAM, { b: .16 }); q.box(0, .75, 1.22, 1, .22, .1, RED); q.box(0, 1.5, -.75, 1.9, .08, 1.3, '#3f63c9', { rx: .25 }); for (const x of [-.45, 0, .45]) q.box(x, 1.56, -.75, .05, .05, 1.28, '#a9c4ff', { rx: .25 }); q.cyl(0, 1.1, -.75, .08, .45, GREY, { seg: 6 });
        q.cyl(0, 1.1, .7, .09, .85, GREY, { seg: 6 }); q.soft(0, 1.85, .75, 1, .55, .5, TEAL, { b: .16 }); for (const s of [-1, 1]) { q.ball(s * .24, 2.13, 1, .18, '#ffffff', { seg: 7 }); q.ball(s * .24, 2.12, 1.14, .1, '#2b2140', { seg: 5 }); } q.solid(0, 0, 1.6, 2.4);
      });
      p.at(14.2, 0, 3, -.5, q => { for (let i = 0; i < 3; i++) { const a = i * 2.094; q.cyl(Math.sin(a) * .5, 0, Math.cos(a) * .5, .07, 1.5, '#a5673a', { seg: 5, rx: -Math.cos(a) * .33, rz: Math.sin(a) * .33 }); } q.cyl(0, 1.2, .75, .2, 1.9, GOLD, { rx: -1, r2: .3, seg: 10 }); q.cyl(0, 2.2, -.8, .38, .22, RED, { rx: -1, seg: 12 }); q.post(0, 0, .6); });
      for (const [x, z, c, d] of [[-15.4, 15.2, '#ff9f6b', '#fff3b0'], [15.4, 15.2, '#6fd0f5', '#fff3b0'], [-15.6, 8.8, '#c79bff', '#ffe08a'], [15.6, -2.2, '#ffd35c', '#ffffff']]) { p.cyl(x, 0, z, .12, 3.2, '#5a6796', { seg: 7 }); p.ball(x, 3.7, z, .58, c, { seg: 9, flat: 1 }); p.raw(new T.TorusGeometry(.92, .09, 3, 14), x, 3.7, z, 1, 1, 1, d, { rx: PI / 2 - .4, ry: .25, flat: 1 }); p.post(x, z, .3); }
      for (const [x, z, c] of [[-6.6, -15.2, '#7fd6c2'], [6.4, -15.2, RED]]) { p.cyl(x, .3, z, 1.05, 2.4, c, { seg: 11, solid: true }); p.ball(x, 2.7, z, 1.05, c, { seg: 10, sy: .6 }); p.cyl(x, 1.3, z, 1.1, .3, CREAM, { seg: 11 }); }
      p.tree(-14.8, -4.6, { color: '#5cc9a0', s: .85 }); p.tree(14.6, -4.4, { color: '#5cc9a0', s: .8 }); p.bush(-8.2, -5.6, 1, '#6fd3a8'); p.bush(7.6, -5.2, 1, '#6fd3a8'); posy(p, -11.4, -6, 4, 3.4, 1.2); posy(p, 11.2, -4.6, 4, 3, 1); posy(p, -13.8, 7.4, 3, 2.2, 1.4);
    } });
})();


// Khu Nhà Ga: đầu tàu hơi nước đỏ khổng lồ nhả khói bên sân ga, tháp đồng hồ chạy đúng giờ thật
(function () {
  const C = G.CITY, PI = Math.PI, cos = Math.cos, sin = Math.sin;
  const RED = '#ee4b40', NAVY = '#34406b', GOLD = '#ffcf3f', CREAM = '#fff6e2', TEAL = '#2fa39f', MINT = '#8fdcc4', CORAL = '#ff8f70', WOOD = '#b9774a', STEEL = '#aebbd0', BUTTER = '#ffe6b0', SKY = '#8fd9ff', INK = '#2b2140';
  const Z = -4.4, E = { rz: -PI / 2 }, S = { rx: PI / 2 };          // Z: tim đường ray; E: trụ nằm hướng đông; S: trụ nằm hướng nam
  // hình nhẹ dùng riêng cho khu: đĩa một mặt (quay về nam, xoay bằng ry), tấm phẳng, hạt tròn nhỏ và vừa
  const geo = {}, own = (k, f) => geo[k] || (geo[k] = f(window.THREE));
  const face = (p, x, y, z, r, color, n = 12, ry = 0) => p.raw(own('dia' + n, T => new T.CircleGeometry(1, n)), x, y, z, r, r, 1, color, { flat: 1, ry });
  const arch = (p, x, y, z, r, color) => p.raw(own('vom', T => new T.CircleGeometry(1, 9, 0, PI)), x, y, z, r, r, 1, color, { flat: 1 });
  const card = (p, x, y, z, w, h, color, o = {}) => p.raw(own('the', T => new T.PlaneGeometry(1, 1).translate(0, .5, 0)), x, y, z, w, h, 1, color, { flat: 1, ...o });
  const dot = (p, x, y, z, r, color, o = {}) => p.raw(own('hat', T => new T.SphereGeometry(1, 5, 3)), x, y, z, r, r * (o.sy || 1), r * (o.sz || 1), color, o);
  const bead = (p, x, y, z, r, color, o = {}) => p.raw(own('cuom', T => new T.SphereGeometry(1, 7, 5)), x, y, z, r, r * (o.sy || 1), r * (o.sz || 1), color, o);
  const pane = (p, x, y, z, w, h, ry = 0) => p.at(x, y, z, ry, q => { q.box(0, -.14, 0, w + .28, h + .28, .12, CREAM); card(q, 0, 0, .07, w, h, '#8fd9ff', { top: '#d6f4ff' }); card(q, 0, 0, .09, .09, h, CREAM); card(q, 0, h / 2, .09, w, .09, CREAM); });
  // bánh xe có nan hoa, mặt ngoài hướng nam (k = 1) hoặc bắc (k = -1)
  const wheel = (p, x, r, k, color) => {
    const z = Z + k * 1.05, y = .3 + r, n = k > 0 ? 16 : 10;
    p.cyl(x, y, z - .13, r, .26, NAVY, { ...S, seg: n, open: 1 }); face(p, x, y, z + k * .13, r, NAVY, n, k < 0 ? PI : 0); if (k < 0) return;
    face(p, x, y, z + .15, r * .84, color, n);
    if (r > .9) for (let i = 0; i < 4; i++) card(p, x + sin(i * PI / 4) * r * .8, y - cos(i * PI / 4) * r * .8, z + .17, .14, r * 1.6, CREAM, { rz: i * PI / 4 });
    face(p, x, y, z + .2, r * .28, GOLD, 9);
  };
  const suitcase = (p, x, y, z, w, h, d, color, ry = 0) => p.at(x, y, z, ry, q => { q.box(0, 0, 0, w, h, d, color); for (const s of [-1, 1]) q.box(s * w * .28, -.01, 0, .12, h + .03, d + .05, '#7a4a2c'); q.box(0, h, 0, w * .3, .13, .1, '#7a4a2c'); });
  // thú bông: thân, đầu, mặt, tay; ears(q, s) vẽ tai từng bên
  const plush = (p, x, fur, shirt, ears) => p.at(x, 0, 0, 0, q => {
    q.cyl(0, -.5, 0, .5, .95, shirt, { r2: .34, seg: 9, open: 1 }); q.ball(0, .85, 0, .56, fur, { seg: 9 }); bead(q, 0, .72, .46, .2, '#fff3df', { sy: .75 }); dot(q, 0, .8, .64, .07, INK);
    for (const s of [-1, 1]) { dot(q, s * .2, .96, .52, .08, INK); face(q, s * .36, .74, .47, .085, '#ff9fb2', 7, s * .5); dot(q, s * .62, .55, .15, .17, fur, { sy: 1.7, rz: -s * .6 }); ears(q, s); }
  });

  const DAU = '<path d="M20 62h84V34H62v8H20z" fill="#e8483f"/><rect x="20" y="20" width="30" height="42" fill="#e8483f"/><rect x="15" y="15" width="40" height="7" rx="3" fill="#34406b"/><rect x="26" y="27" width="18" height="15" rx="2" fill="#d6f4ff"/><path d="M84 34V20h-4l-3-8h20l-3 8h-2v14z" fill="#34406b"/><path d="M104 62l12 9H104z" fill="#ffcf3f"/><rect x="18" y="60" width="86" height="6" fill="#ffcf3f"/><g fill="#34406b"><circle cx="35" cy="71" r="10"/><circle cx="62" cy="71" r="10"/><circle cx="89" cy="71" r="10"/></g><g fill="#fff6e6"><circle cx="35" cy="71" r="4"/><circle cx="62" cy="71" r="4"/><circle cx="89" cy="71" r="4"/></g>';
  const TAU = `<svg viewBox="0 0 200 100"><rect width="200" height="100" rx="8" fill="#ffcf3f"/><rect x="4" y="4" width="192" height="92" rx="6" fill="#bfe8ff"/><path d="M4 74q50-22 100-10t92-8v36q0 4-4 4H8q-4 0-4-4z" fill="#8edb78"/><rect x="4" y="81" width="192" height="5" fill="#8a5a34"/><g fill="#fff"><circle cx="152" cy="17" r="8"/><circle cx="136" cy="21" r="6"/><circle cx="170" cy="13" r="6"/></g><g transform="translate(76)">${DAU}</g><rect x="12" y="38" width="72" height="28" rx="4" fill="#2fa894"/><rect x="12" y="52" width="72" height="5" fill="#fff6e6"/><g fill="#d6f4ff"><rect x="19" y="41" width="13" height="10"/><rect x="41" y="41" width="13" height="10"/><rect x="63" y="41" width="13" height="10"/></g><g fill="#34406b"><circle cx="28" cy="72" r="9"/><circle cx="68" cy="72" r="9"/></g></svg>`;
  const HIEU = `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="49" fill="#ffcf3f"/><circle cx="50" cy="50" r="42" fill="#fff6e6"/><g transform="translate(5 14) scale(.68 .74)">${DAU}</g></svg>`;
  C.block({ id: 'train', at: [2, 4], name: 'Nhà Ga', icon: '🚂', ground: '#f8e2bd', high: 18.2,
    build(p) {
      // ---- sân: đường ray đồ chơi lát phẳng dẫn ra phố
      p.slab(0, -1.1, 25, 1.9, '#efcf9c', .06);
      for (let i = 0; i < 10; i++) card(p, 0, .06, 1.08 + i * 1.5, 3, .55, '#edcb95', { rx: -PI / 2 }); for (const s of [-1, 1]) p.slab(s * .95, 7.5, .24, 15, '#fff3d6', .085);

      // ---- đường ray thật
      p.slab(0, Z, 33, 4.3, '#cdbfae', .07);
      for (let i = 0; i < 24; i++) p.box(-15.8 + i * 1.374, 0, Z, .55, .17, 3.4, i % 2 ? '#a56a42' : WOOD);
      for (const s of [-1, 1]) { p.box(0, .15, Z + s * 1.05, 32.6, .16, .2, STEEL); }
      p.solid(.7, Z, 27, 3.8);

      // ---- ĐẦU TÀU (đầu hướng đông)
      p.box(6.8, 1.4, Z, 11.6, .55, 1.7, NAVY);
      for (const x of [2.7, 5.3, 7.9]) for (const k of [-1, 1]) wheel(p, x, 1.2, k, RED);
      for (const x of [10.3, 11.8]) for (const k of [-1, 1]) wheel(p, x, .58, k, RED);
      p.box(5.3, 1.08, Z + 1.42, 5.9, .24, .12, STEEL); for (const x of [2.7, 5.3, 7.9]) p.cyl(x, 1.2, Z + 1.36, .2, .26, GOLD, { ...S, seg: 8 }); p.box(8.9, 1.32, Z + 1.5, 3, .16, .1, STEEL);
      p.cyl(9.9, 1.75, Z + 1.35, .5, 1.7, RED, { ...E, seg: 12 }); for (const x of [9.85, 11.5]) p.cyl(x, 1.75, Z + 1.35, .56, .16, GOLD, { ...E, seg: 12 });
      p.box(6.6, 2.42, Z, 8.6, .2, 3.3, GOLD);
      p.cyl(3.4, 4, Z, 1.6, 7.5, RED, { ...E, seg: 22, flat: 1, open: 1 }); for (const x of [5, 7, 9]) p.cyl(x, 4, Z, 1.66, .2, GOLD, { ...E, seg: 22, flat: 1, open: 1 });
      p.cyl(10.7, 4, Z, 1.74, 1.9, NAVY, { ...E, seg: 22, flat: 1 }); face(p, 12.63, 4, Z, 1.56, GOLD, 22, PI / 2); face(p, 12.66, 4, Z, 1.34, CREAM, 22, PI / 2);
      p.sign(12.7, 2.95, Z, '⭐', { w: 2.1, h: 2.1, bg: 'none', board: false, ry: PI / 2 });
      p.cyl(12, 5.7, Z, .1, .35, NAVY, { seg: 6 }); p.cyl(11.8, 6.25, Z, .46, .7, GOLD, { ...E, seg: 12 }); face(p, 12.52, 6.25, Z, .37, '#fffbd6', 12, PI / 2);   // đèn pha
      // ống khói loe
p.cyl(10.7, 5.4, Z, .85, .3, GOLD, { seg: 12, r2: .7 }); p.cyl(10.7, 5.5, Z, .56, 1.7, NAVY, { seg: 12, r2: .62, open: 1 }); p.cyl(10.7, 7.1, Z, .64, 1, RED, { seg: 16, r2: 1.2, open: 1 }); p.cyl(10.7, 8.1, Z, 1.28, .26, GOLD, { seg: 16 }); p.disc(10.7, Z, .98, '#3a2f3a', 8.38, { seg: 12 });
      // bầu hơi, chuông, còi
      p.cyl(5.9, 5.35, Z, .8, .6, GOLD, { seg: 12, r2: .7, open: 1 }); p.ball(5.9, 5.95, Z, .7, GOLD, { seg: 10, sy: .8 });
      for (const s of [-1, 1]) p.box(8.1, 5.45, Z + s * .52, .16, 1.35, .14, NAVY); p.box(8.1, 6.75, Z, .2, .14, 1.25, NAVY); p.cone(8.1, 5.95, Z, .46, .85, GOLD, { seg: 12 }); dot(p, 8.1, 5.93, Z, .17, NAVY);
      // buồng lái
      p.soft(2.1, 1.9, Z, 3.1, 4.6, 3.5, RED, { b: .22 }); p.box(2.1, 3.2, Z, 3.16, .2, 3.56, GOLD);
      for (const k of [-1, 1]) { p.box(2.1, 3.85, Z + k * 1.77, 2.05, 1.95, .08, CREAM); p.box(2.1, 4.02, Z + k * 1.82, 1.7, 1.6, .06, '#5c6fa8', { top: SKY }); }
      p.soft(2.1, 6.4, Z, 4, .5, 4.3, NAVY, { b: .2 }); p.box(2.1, 6.8, Z, 2.8, .3, 3, '#4a5a92'); p.sign(2.1, 2.1, Z + 1.79, '1', { w: 1.05, h: 1.05, bg: 'none', fg: '#ffcf3f', board: false });
      p.at(2.1, 4.02, Z + 1.86, 0, q => { q.ball(0, .55, 0, .5, '#ffc890', { seg: 10, sz: .4 }); bead(q, 0, .4, .2, .18, '#fff3df', { sz: .5 }); dot(q, 0, .46, .29, .065, INK); q.cyl(0, .82, 0, .5, .26, TEAL, { seg: 8 }); q.box(0, .8, .3, .7, .07, .4, TEAL); for (const s of [-1, 1]) { dot(q, s * .18, .62, .21, .07, INK); dot(q, s * .47, .5, 0, .16, '#c98a4b', { sy: 1.8, sz: .5 }); } });   // chú chó lái tàu
      // lưới gạt đầu tàu
      p.box(12.8, 1.25, Z, .4, .75, 3.4, GOLD); for (const s of [-1, 1]) p.cyl(12.95, 1.62, Z + s * 1.2, .34, .5, NAVY, { ...E, seg: 10 }); for (let i = -3; i <= 3; i++) p.box(14.05 - Math.abs(i) * .24, .3, Z + i * .5, .2, 1.35 - Math.abs(i) * .06, .24, i % 2 ? CREAM : RED, { rz: .8 - Math.abs(i) * .09 });
      p.box(13.3, .3, Z, .7, .2, 3.1, NAVY);

      // ---- toa than
      p.box(-1.8, 1.1, Z, 4.1, .4, 1.9, NAVY); p.soft(-1.8, 1.45, Z, 3.9, 2.1, 3, RED, { b: .18 }); p.box(-1.8, 3.4, Z, 4.05, .22, 3.15, GOLD);
      for (const x of [-3, -.6]) for (const k of [-1, 1]) wheel(p, x, .66, k, RED); for (let i = 0; i < 9; i++) dot(p, -3.1 + (i % 5) * .65 + (i > 4 ? .32 : 0), 3.7 + (i > 4 ? .42 : 0), Z + (i > 4 ? .1 : i % 2 ? .75 : -.1), .62, i % 2 ? '#625c80' : '#4a4666', { rx: i, ry: i * 2 });
      p.box(.45, 1.15, Z, .9, .2, .4, STEEL); p.box(-4.3, 1.15, Z, 1.2, .2, .4, STEEL);
      // ---- toa khách mui bạt chở thú bông
      p.box(-8.6, 1.1, Z, 7.6, .4, 1.9, NAVY); for (const x of [-11, -6.2]) for (const k of [-1, 1]) wheel(p, x, .72, k, TEAL);
      p.soft(-8.6, 1.45, Z, 7.6, 1.75, 3.2, TEAL, { b: .2 }); p.box(-8.6, 2.05, Z, 7.68, .4, 3.26, CREAM); p.box(-8.6, 3.12, Z, 7.75, .2, 3.35, GOLD);
      for (const x of [-12.2, -8.6, -5]) for (const s of [-1, 1]) p.cyl(x, 3.2, Z + s * 1.45, .1, 2.6, GOLD, { seg: 6 });
      for (let i = 0; i < 10; i++) { const x = -12.06 + i * .77, c = i % 2 ? CREAM : CORAL; p.box(x, 5.75, Z, .77, .22, 3.9, c); for (const s of [-1, 1]) face(p, x, 5.78, Z + s * 1.96, .385, c, 10, s < 0 ? PI : 0); } p.soft(-8.6, 5.9, Z, 6.8, .4, 2.6, CORAL, { b: .16 });
      p.part(-8.6, 3.5, Z + .35, q => {
        plush(q, -2.3, '#f7f0ea', '#ff9fb8', (a, s) => dot(a, s * .2, 1.52, 0, .17, '#f7f0ea', { sy: 2.4, rz: -s * .2 }));
        plush(q, 0, '#b07a4c', GOLD, (a, s) => dot(a, s * .42, 1.27, 0, .22, '#b07a4c'));
        plush(q, 2.3, '#8be07a', '#7ea6ff', (a, s) => { dot(a, s * .27, 1.36, .12, .22, '#8be07a'); dot(a, s * .27, 1.4, .29, .08, INK); });
      }, (g, t) => { g.rotation.z = sin(t * 2.6) * .075; g.position.y = 3.5 + Math.abs(sin(t * 2.6)) * .12; });

      // ---- khói: sáu cụm nở dần rồi tan, nối đuôi nhau bay về phía sau tàu
      const N = 6; let base = null;
      const at = u => [-u * 5.2 - sin(u * 5) * .4, u * 5.6, sin(u * 9) * .35], big = u => Math.min(1, u * 5) * (.5 + u * 1.15) * Math.min(1, (1 - u) * 3.2);
      p.part(10.7, 8.4, Z, q => { for (let i = 0; i < N; i++) { const [x, y, z] = at((i + .5) / N); q.ball(x, y, z, 1, i % 2 ? '#ffffff' : '#f3f0fa', { seg: 7 }); } }, (g, t) => {
        const a = g.children[0].geometry.attributes.position, n = a.count / N;
        if (!base) { base = a.array.slice(); g.children[0].frustumCulled = false; }
        for (let i = 0; i < N; i++) { const [cx, cy, cz] = at((i + .5) / N), u = (t * .13 + i / N) % 1, [x, y, z] = at(u), r = big(u); for (let j = i * n; j < (i + 1) * n; j++) a.setXYZ(j, x + (base[j * 3] - cx) * r, y + (base[j * 3 + 1] - cy) * r, z + (base[j * 3 + 2] - cz) * r); }
        a.needsUpdate = true;
      });

      // ---- sân ga
      p.solid(1, -11.3, 25, 8.4); p.box(1, 0, -8.6, 25, .6, 3.4, '#e9d8bd'); p.box(1, .6, -7.2, 25, .04, .35, GOLD); p.box(1, 0, -12.8, 25, .6, 5.4, '#e9d8bd');
      // ---- nhà ga
      const X = 4.6, F = -10.2, H = 6;
      p.box(X, .6, -12.8, 15.6, .6, 5.4, CORAL); p.box(X, .6, -12.8, 15.2, H - .6, 5.2, BUTTER); p.box(X, H - .3, -12.8, 15.7, .35, 5.7, CREAM);
      p.roof(X, H, -12.8, 7, 3.1, 16.6, TEAL, { ry: PI / 2 }); p.box(X, H + 2.95, -12.8, 16.8, .28, .4, GOLD);
      for (const x of [-1.2, 1.2, 8, 10.4]) { pane(p, x, 2.2, F + .02, 1.5, 2); arch(p, x, 4.2, F + .1, .89, CREAM); arch(p, x, 4.33, F + .13, .66, '#d6f4ff'); p.box(x, 1.75, F + .3, 1.8, .3, .5, WOOD); for (let i = 0; i < 3; i++) dot(p, x - .55 + i * .55, 2.15, F + .35, .27, ['#ff7aa2', GOLD, '#ff9f43'][i]); }
      p.box(X, .6, F, 2.8, 3.35, .16, CREAM); p.box(X, .6, F + .06, 2.4, 3.1, .12, WOOD); p.box(X, .6, F + .16, .08, 3.1, .06, CREAM); for (const s of [-1, 1]) pane(p, 12.22, 2.2, -12.8 + s * 1.3, 1.3, 1.9, PI / 2);
      p.box(X, H - .2, F - .5, 7.6, 2, 1.8, BUTTER); p.roof(X, H + 1.8, F - 1.4, 8.6, 2.3, 4.2, TEAL); face(p, X, H + 2.65, F + .73, .55, CREAM, 14); p.sign(X, H + 2.25, F + .76, '⭐', { w: .85, h: .85, bg: 'none', board: false });
      p.sign(X, H + .05, F + .62, 'NHÀ GA', { w: 6.6, h: 1.6, bg: '#34406b', fg: '#ffe27a', frame: GOLD });
      // mặt sau nhà ga: cửa sổ, tranh đoàn tàu, huy hiệu trên tháp
      for (const x of [-1.2, 10.4]) { p.window(x, 2.1, -15.44, 1.8, 2.2, PI); p.box(x, 1.7, -15.6, 2.3, .28, .5, WOOD); for (let i = 0; i < 3; i++) dot(p, x - .6 + i * .6, 2.1, -15.65, .27, ['#ff7aa2', GOLD, '#ff9f43'][i]); }
      p.sign(X, 1.6, -15.44, TAU, { w: 7.2, h: 3.6, ry: PI });
      p.window(-7.9, 5.2, -14.88, 1.5, 1.9, PI); p.window(-7.9, 2, -14.88, 1.5, 1.9, PI); p.sign(-7.9, 9.75, -15.22, HIEU, { w: 2.7, h: 2.7, ry: PI });

      // ---- tháp đồng hồ
      const A = -7.9, B = -12.6, Y = 11.1, W = B + 2.75;
      p.box(A, .6, B, 5.1, .7, 5.1, CREAM); p.box(A, .6, B, 4.5, 8, 4.5, CORAL); for (const [sx, sz] of [[-1, 1], [1, 1]]) for (let i = 0; i < 6; i++) p.box(A + sx * 2.1, 1.3 + i * 1.22, B + sz * 2.1, .62 - (i % 2) * .16, .62, .62 - (i % 2) * .16, CREAM);
      pane(p, A, 5.7, B + 2.27, 1.3, 1.7); arch(p, A, 7.4, B + 2.35, .79, CREAM); arch(p, A, 7.53, B + 2.38, .56, '#d6f4ff');
      p.box(A, 8.5, B, 5.7, .4, 5.7, GOLD); p.box(A, 8.9, B, 5.2, 4.5, 5.2, CREAM); p.box(A, 13.3, B, 5.9, .4, 5.9, GOLD);
      p.cyl(A, 13.7, B, 4.3, 3.3, TEAL, { r2: .12, seg: 4, ry: PI / 4 }); p.ball(A, 17.1, B, .36, GOLD, { seg: 9 });
      for (const s of [-1, 1]) { face(p, A + s * 2.63, Y, B, 1.5, GOLD, 18, s * PI / 2); p.sign(A + s * 2.67, Y - 1.3, B, HIEU, { w: 2.6, h: 2.6, ry: s * PI / 2 }); }
      p.cyl(A, Y, B + 2.55, 2.15, .16, NAVY, { ...S, seg: 26, open: 1 }); face(p, A, Y, B + 2.71, 2.15, NAVY, 26); face(p, A, Y, B + 2.74, 1.9, '#ffffff', 26);
      for (let i = 0; i < 12; i++) if (i % 3) face(p, A + sin(i * PI / 6) * 1.62, Y + cos(i * PI / 6) * 1.62, W + .02, .1, CORAL, 7);
      for (const [s, x, y] of [['12', 0, 1.42], ['3', 1.45, 0], ['6', 0, -1.42], ['9', -1.45, 0]]) p.sign(A + x, Y + y - .42, W + .04, s, { w: .95, h: .84, bg: 'none', fg: '#34406b', board: false });
      // kim giờ, kim phút chỉ đúng giờ của máy
      const now = () => { const d = new Date(); return d.getHours() * 60 + d.getMinutes() + d.getSeconds() / 60; };
      p.part(A, Y, W + .08, q => { q.box(0, -.25, 0, .24, 1.05, .06, NAVY, { flat: 1 }); q.cone(0, .75, .03, .24, .34, NAVY, { seg: 4 }); }, g => { g.rotation.z = -now() / 720 * 2 * PI; });
      p.part(A, Y, W + .17, q => { q.box(0, -.35, 0, .14, 1.75, .06, RED, { flat: 1 }); q.cyl(0, 0, 0, .2, .12, GOLD, { ...S, seg: 10 }); }, g => { g.rotation.z = -now() / 60 * 2 * PI; });

      // ---- cuối đường ray phía tây: rào chắn sọc
      for (const s of [-1, 1]) p.box(-15.2, .1, Z + s * 1.05, .4, 1.7, .4, NAVY); for (let i = 0; i < 5; i++) p.box(-15, 1.3, Z - 1.4 + i * .7, .35, .7, .7, i % 2 ? CREAM : RED); p.solid(-15.1, Z, .8, 3.6);
      // ---- cột tín hiệu phía đông
      p.cyl(15.2, 0, -7.4, .5, .3, CREAM, { seg: 10 }); p.cyl(15.2, 0, -7.4, .15, 6.4, NAVY, { seg: 8 }); p.post(15.2, -7.4, .4); bead(p, 15.2, 6.5, -7.4, .27, GOLD);
      p.soft(15.2, 2.7, -7.2, .95, 1.75, .4, NAVY, { b: .12 }); face(p, 15.2, 4, -6.98, .3, '#8a4450', 12); face(p, 15.2, 3.2, -6.98, .33, '#6ff08a', 12);
      p.box(14.1, 5.85, -7.25, 2.3, .5, .12, RED, { rz: -.45 }); p.box(13.55, 6.12, -7.18, .35, .5, .05, CREAM, { rz: -.45 });
      // ---- hành lý chờ tàu
      p.at(-14.3, 0, -.6, .25, q => { q.box(0, .3, 0, 2.5, .16, 1.5, WOOD); for (const s of [-1, 1]) for (const k of [-1, 1]) face(q, s * .85, .24, k * .77, .26, NAVY, 10, k < 0 ? PI : 0); q.solid(0, 0, 2.5, 1.5); suitcase(q, 0, .46, 0, 2, .8, 1.1, CORAL); suitcase(q, -.15, 1.34, 0, 1.55, .65, .9, MINT, .2); bead(q, .2, 2.35, .05, .4, '#c08a5a'); bead(q, .2, 2.9, .08, .36, '#c08a5a'); dot(q, .2, 2.8, .4, .13, '#fff3df'); for (const s of [-1, 1]) { dot(q, .2 + s * .26, 3.18, .05, .14, '#c08a5a'); dot(q, .2 + s * .13, 2.96, .4, .05, INK); dot(q, .2 + s * .25, 2.05, .3, .17, '#c08a5a'); } });
      // ---- quầy vé
      p.at(14.1, 0, 8.4, -.75, q => { q.box(0, 0, 0, 2.3, 1.3, 1.3, TEAL, { solid: true }); q.box(0, 1.25, .1, 2.6, .14, 1.6, WOOD); for (const s of [-1, 1]) q.box(s * 1.05, 1.3, -.5, .14, 1.8, .14, CREAM); q.awning(0, 3.15, -.75, 2.8, 1.6, CORAL, CREAM); q.sign(0, .3, .7, 'VÉ', { w: 1.5, h: .8, bg: '#ffcf3f', fg: '#34406b', board: false }); for (let i = 0; i < 3; i++) q.box(-.6 + i * .55, 1.4, .2, .4, .3, .06, [CORAL, GOLD, MINT][i], { rx: -.4 }); });
      // ---- cây, hoa, ghế, đèn
      p.tree(-14.6, -13.6, { s: 1.15 }); p.tree(-14.4, -9, { kind: 'pine' }); p.tree(15.2, -13.4, { kind: 'pine', color: '#57b84a', s: 1.15 }); bead(p, 15.4, .45, -.9, .95, '#6cc95a', { sy: .85 }); bead(p, 14.7, .3, -.3, .6, '#7ed36c');
      for (const s of [-1, 1]) { p.lamp(s * 15.6, 15.4); for (let i = 0; i < 5; i++) { const x = s * 14.2 + cos(i * 1.26) * (i ? .8 : 0), z = 12.4 + sin(i * 1.26) * (i ? .65 : 0); p.cyl(x, 0, z, .06, .5, '#4aa84e', { seg: 4, open: 1 }); dot(p, x, .6, z, .27, ['#ffffff', '#ff7aa2', GOLD, '#b48cff', CORAL][i], { sy: .6 }); dot(p, x, .75, z, .11, '#ffb800'); } } p.bench(14.7, 3, -PI / 2);
    } });
})();


// Khu Sở Thú: cổng là bác hươu cao cổ khổng lồ, bé chui qua bụng để vào thăm voi, khỉ và chim cánh cụt
(function () {
  const C = G.CITY, PI = Math.PI, cos = Math.cos, sin = Math.sin;
  const GOLD = '#ffc84a', SPOT = '#c97431', CREAM = '#fff3d6', INK = '#2b2140', GREY = '#9fb2cf', GREY2 = '#c3d0e4', CORAL = '#ff7a6b', WOOD = '#b9774a', WATER = '#5fc9f3', NAVY = '#2f3b63', ORANGE = '#ff9f43', TEAL = '#2fa894';
  // quả cầu nhẹ: vật bé dùng ít mặt hơn
  const balls = {}, ROW = { 4: [4, 2], 5: [5, 3], 6: [6, 3], 7: [6, 4], 8: [7, 4], 9: [8, 5], 10: [9, 5], 12: [10, 6], 14: [12, 7] };
  const ball = (p, x, y, z, r, color, o = {}) => { const [a, b] = ROW[o.seg || 12] || [o.seg, Math.round(o.seg * .55)], g = balls[a + '_' + b] || (balls[a + '_' + b] = new p.T.SphereGeometry(1, a, b)); return p.raw(g, x, y, z, r, r * (o.sy || 1), r * (o.sz || 1), color, o); };
  // ống cong đi qua các điểm; mảng màu ôm sát mặt cong f(u, v)
  const tube = (p, pts, r, color, n = 8, s = 6) => { const T = p.T; return p.raw(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(a => new T.Vector3(...a))), n, r, s), 0, 0, 0, 1, 1, 1, color, { flat: 1 }); };
  const patch = (p, f, u, v, ru, rv, color, turn = 0) => {
    const T = p.T, P = [...f(u, v)], I = [], n = 6;
    for (let i = 0; i < n; i++) { const a = turn + i * 2 * PI / n; P.push(...f(u + cos(a) * ru, v + sin(a) * rv)); }
    for (let i = 0; i < n; i++) I.push(0, 1 + i, 1 + (i + 1) % n);
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return p.raw(g, 0, 0, 0, 1, 1, 1, color, { flat: 1 });
  };
  const egg = (x, y, z, a, b, c) => (u, v) => [x + a * cos(v) * sin(u), y + b * sin(v), z + c * cos(v) * cos(u)];      // u: vòng quanh từ mặt nam, v: lên xuống
  const tubeWall = (r1, r2, h) => (u, v) => { const r = (r1 + (r2 - r1) * v / h) * 1.055; return [sin(u) * r, v, cos(u) * r]; };
  const eye = (p, x, y, z, r) => { ball(p, x, y, z, r, INK, { seg: r > .17 ? 8 : 6 }); r > .075 && ball(p, x + r * .3, y + r * .35, z + r * .8, r * .4, '#ffffff', { seg: 4 }); };
  const dish = (p, x, y, z, r, color, ry = 0, sy = 1) => p.raw(new p.T.CircleGeometry(1, 9), x, y, z, r, r * sy, 1, color, { flat: 1, ry });      // hình tròn đứng, mặt hướng nam
  const pool = (p, x, z, r, sz = 1) => { p.raw(new p.T.CylinderGeometry(1, 1.06, 1, 18, 1, true), x, .12, z, r + .35, .24, (r + .35) * sz, '#e9d3a4'); p.raw(new p.T.CircleGeometry(1, 20).rotateX(-PI / 2), x, .235, z, r + .35, 1, (r + .35) * sz, '#f7e6c0', { flat: 1 }); p.raw(new p.T.CircleGeometry(1, 20).rotateX(-PI / 2), x, .27, z, r, 1, r * sz, WATER, { flat: 1 }); p.raw(new p.T.CircleGeometry(1, 14).rotateX(-PI / 2), x - r * .2, .29, z - r * .15 * sz, r * .6, 1, r * .5 * sz, '#8bdcfa', { flat: 1 }); };

  function elephant(p, baby) {
    const c = baby ? '#b9c8e4' : GREY, m = baby ? 9 : 12;
    for (const s of [-1, 1]) for (const z of [-1, 1.05]) { p.cyl(s * .85, 0, z, .52, 1.7, c, { seg: 7, r2: .56, open: 1 }); if (!baby && z > 0) p.box(s * .85, .02, z + .33, .52, .22, .38, CREAM); }
    ball(p, 0, 2.35, -.1, 1.6, c, { seg: m, sy: .95, sz: 1.22 }); ball(p, 0, 3.25, 1.75, 1.18, c, { seg: baby ? 10 : 12 });
    for (const s of [-1, 1]) { ball(p, s * 1.5, 3.35, 1.4, 1.05, c, { seg: 9, sz: .2, ry: -s * .45 }); dish(p, s * 1.57, 3.33, 1.63, .74, '#ffb9c9', -s * .45); eye(p, s * .48, 3.5, 2.76, .17); if (!baby) ball(p, s * .72, 3.08, 2.55, .2, '#ff9fb2', { seg: 5, sz: .5 }); if (!baby) p.cone(s * .5, 2.75, 2.6, .13, .75, '#fffaf0', { seg: 5, rx: 1.9, open: 1 }); }
    tube(p, baby ? [[0, 3.1, 2.7], [0, 2.3, 3.4], [0, 1.6, 3.5], [0, 1.4, 4]] : [[0, 3.1, 2.7], [0, 2.4, 3.6], [0, 2.5, 4.5], [0, 3.4, 4.9], [0, 4.2, 4.8]], .3, c, baby ? 5 : 8, 6);
    tube(p, [[0, 2.7, -1.9], [0, 2.2, -2.3], [.1, 1.5, -2.2]], .07, c, 3, 3); ball(p, .1, 1.4, -2.2, .16, '#5b6478', { seg: 4 });
  }
  function penguin(p, scarf, up) {
    ball(p, 0, .82, 0, .56, NAVY, { seg: 8, sy: 1.4 }); ball(p, 0, .72, .15, .47, '#ffffff', { seg: 8, sy: 1.35 }); ball(p, 0, 1.62, 0, .45, NAVY, { seg: 9 }); ball(p, 0, 1.6, .16, .37, '#ffffff', { seg: 7, sy: .8 });
    for (const s of [-1, 1]) { eye(p, s * .17, 1.7, .43, .075); ball(p, s * .22, .08, .2, .22, ORANGE, { seg: 4, sy: .4, sz: 1.4 }); ball(p, s * .6, up ? 1.25 : .85, 0, .16, NAVY, { seg: 5, sy: 2.7, rz: s * (up ? 2.2 : .45) }); }
    p.cone(0, 1.55, .42, .12, .3, ORANGE, { seg: 5, rx: PI / 2, open: 1 });
    if (scarf) { p.cyl(0, 1.12, 0, .53, .24, scarf, { r2: .47, seg: 9 }); p.box(.2, .7, .54, .2, .5, .08, scarf, { rx: -.12 }); }
  }
  function monkey(p) {
    const f = '#9a6238', k = '#f3cda2';
    ball(p, 0, .65, 0, .48, f, { seg: 8, sy: 1.15 }); ball(p, 0, .6, .2, .36, k, { seg: 7, sy: 1.1 }); ball(p, 0, 1.5, .05, .52, f, { seg: 9 }); ball(p, 0, 1.36, .3, .36, k, { seg: 8, sy: .8 }); ball(p, 0, 1.6, .27, .3, k, { seg: 7, sy: .8 });
    for (const s of [-1, 1]) { ball(p, s * .55, 1.55, 0, .2, k, { seg: 6, sz: .5 }); eye(p, s * .15, 1.65, .53, .08); tube(p, [[s * .25, .35, .2], [s * .42, .3, .65], [s * .42, -.3, .75]], .13, f, 3, 4); ball(p, s * .42, -.36, .85, .17, k, { seg: 5, sz: 1.3 }); }
    tube(p, [[.35, 1, 0], [.8, 1.2, .1], [.3, 1.95, .1], [0, 2.25, 0]], .12, f, 4, 4); tube(p, [[-.35, 1, 0], [-.8, 1.2, .1], [-.95, 1.75, .15]], .12, f, 3, 4); ball(p, -.95, 1.8, .15, .16, k, { seg: 5 });
    p.box(0, 1.24, .6, .22, .05, .05, '#a8434f'); tube(p, [[0, .4, -.4], [0, .2, -1], [0, .8, -1.3], [0, 1.1, -1]], .08, f, 4, 3);
  }
  // hàng rào thưa quanh chuồng, cây dừa, bụi
  const pen = (p, x0, x1, z0, z1, floor, wood) => {
    const w = x1 - x0, d = z1 - z0, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, n = 5; p.slab(cx, cz, w, d, floor, .07);
    for (const y of [.35, .8]) { for (const z of [z0, z1]) p.box(cx, y, z, w, .15, .1, wood); for (const x of [x0, x1]) p.box(x, y, cz, .1, .15, d, wood); }
    for (let i = 0; i < n; i++) { const u = i / n; for (const [x, z] of [[x0 + w * u, z0], [x1, z0 + d * u], [x1 - w * u, z1], [x0, z1 - d * u]]) p.cyl(x, 0, z, .24, 1.55, wood, { r2: .03, seg: 4, open: 1 }); }
    for (const z of [z0, z1]) p.solid(cx, z, w + .4, .5); for (const x of [x0, x1]) p.solid(x, cz, .5, d);
  };
  const palm = (p, x, z, s) => { p.cyl(x, 0, z, .26 * s, 3.8 * s, '#b58350', { seg: 6, r2: .17 * s, open: 1 }); p.post(x, z, .45 * s); for (let i = 0; i < 6; i++) ball(p, x + cos(i * 1.047) * .95 * s, 3.75 * s, z + sin(i * 1.047) * .95 * s, 1.05 * s, i % 2 ? '#57b84a' : '#6cc95a', { sy: .16, sz: .36, ry: -i * 1.047, rz: -.25, seg: 6 }); };
  const bush = (p, x, z, r, c) => ball(p, x, r * .45, z, r, c, { seg: 7 });

  C.block({ id: 'zoo', at: [0, 4], name: 'Sở Thú', icon: '🦒', ground: '#c7e39a', high: 17.5,
    build(p) {
      const flat = (x, z, r, color, y, n = 16) => p.raw(new p.T.CircleGeometry(1, n).rotateX(-PI / 2), x, y, z, r, 1, r, color, { flat: 1 });
      // ---- lối đi cát, dấu chân thú dẫn vào cổng
      p.slab(0, 1.6, 5.4, 30, '#f0d9a2', .06); flat(0, 0, 5.2, '#f0d9a2', .08, 24); flat(0, 0, 4.3, '#f9e8bd', .1, 24);
      for (let i = 0; i < 6; i++) { const x = i % 2 ? .95 : -.95, z = 14 - i * 2; flat(x, z, .4, '#dba262', .12, 9); for (let j = -1; j < 2; j++) flat(x + j * .38, z - .55 + Math.abs(j) * .14, .17, '#dba262', .12, 5); }

      // ---- bác hươu cao cổ: bốn chân là trụ cổng, bụng là vòm
      const Z = -4.4, by = 6.5, B = egg(0, by, Z, 3.75, 1.72, 1.6);
      for (const s of [-1, 1]) for (const z of [-1, 1]) {
        p.at(s * 2.75, 0, Z + z * .85, 0, q => { q.cyl(0, 0, 0, .55, .75, '#7a4a2b', { seg: 9, r2: .46, open: 1 }); q.cyl(0, .7, 0, .42, 5.2, GOLD, { seg: 9, r2: .6, open: 1 }); q.solid(0, 0, 1, 1); const w = tubeWall(.42, .6, 5.2); q.at(0, .7, 0, 0, k => { patch(k, w, 0, 1.25, .62, .4, SPOT); patch(k, w, s * .9, 3.4, .6, .42, SPOT, .5); }); });
      }

      p.raw(new p.T.SphereGeometry(1, 16, 8), 0, by, Z, 3.7, 1.68, 1.55, GOLD, { top: '#ffd76e' });
      for (const back of [0, PI]) for (const [u, v, a, b, t] of [[-1.15, .12, .2, .3, 0], [-.72, .55, .24, .24, .4], [-.62, -.08, .2, .27, .8], [-.2, .28, .19, .27, .2], [.18, -.12, .17, .22, .6], [.32, .5, .22, .22, 0], [.68, .12, .18, .27, .5], [1.1, .4, .2, .24, .2]]) patch(p, B, u + back, v, a, b, SPOT, t);
      // cổ và đầu lắc nhẹ, quàng khăn, ngậm lá, có chim đậu
      p.part(2.75, by + .5, Z, q => {
        const L = 6.6, w = tubeWall(1.05, .56, L);
        ball(q, 0, 0, 0, 1.2, GOLD, { seg: 10 }); q.cyl(0, 0, 0, 1.05, L, GOLD, { r2: .56, seg: 12, top: '#ffd76e', open: 1 });
        for (const [u, v, a, b, t] of [[-.35, 1, .5, .55, 0], [.75, 1.7, .5, .5, .4], [-.1, 2.6, .55, .5, .3], [1.05, 3.1, .45, .45, .1], [.1, 5.2, .6, .42, .5], [2.4, 1.2, .5, .5, 0], [3.4, 2.2, .5, .55, .3], [2.3, 3, .5, .45, .6], [3.1, 5.1, .6, .45, .2], [-1.3, 5.4, .5, .35, 0]]) patch(q, w, u, v, a, b, SPOT, t);
        for (let i = 0; i < 7; i++) ball(q, -1.02 + i * .075, 1 + i * .92, 0, .3, '#a65a28', { seg: 5, sy: 1.8, sz: .7 });
        q.cyl(0, 3.75, 0, .95, .75, CORAL, { r2: .88, seg: 12 }); q.cyl(0, 3.98, 0, .97, .24, CREAM, { seg: 12, open: 1 }); q.box(.35, 2.35, .92, .62, 1.55, .16, CORAL, { rx: -.05 }); q.box(.35, 2.62, .95, .64, .24, .16, CREAM, { rx: -.05 });
        q.at(.05, L + .35, 0, .5, h => {
          ball(h, 0, 0, 0, 1.02, GOLD, { seg: 12, sy: .95 }); ball(h, 0, -.32, 1.05, .74, CREAM, { seg: 12, sy: .78, sz: 1.15 });
          for (const s of [-1, 1]) {
            ball(h, s * .62, .18, .7, .27, '#ffffff', { seg: 8 }); eye(h, s * .67, .18, .84, .19); for (let i = 0; i < 2; i++) h.box(s * (.66 + i * .13), .42 - i * .04, .88 - i * .07, .05, .24, .05, INK, { rz: -s * (.15 + i * .35) });
            ball(h, s * .24, -.12, 1.83, .075, '#a65a28', { seg: 4 }); ball(h, s * .62, -.32, 1.25, .2, '#ff9fb2', { seg: 6, sy: .8 });
            h.cyl(s * .36, .75, -.1, .12, .8, GOLD, { seg: 6, rz: -s * .15, open: 1 }); ball(h, s * .48, 1.62, -.1, .25, '#7a4a2b', { seg: 6 });
            ball(h, s * 1.25, .35, -.25, .55, GOLD, { seg: 8, sy: .5, sz: .3, rz: s * .3 }); dish(h, s * 1.3, .38, -.07, .33, '#ffb9a0', 0, .5);
          }
          tube(h, [[-.42, -.52, 1.72], [0, -.7, 1.92], [.42, -.52, 1.72]], .05, '#a8434f', 4, 3);
          tube(h, [[.3, -.62, 1.75], [.85, -.75, 2], [1.35, -.55, 2.05]], .05, '#6c8f3a', 3, 3); for (let i = 0; i < 4; i++) ball(h, .7 + i * .22, -.72 + (i % 2 ? .24 : -.16) + i * .05, 2, .24, i % 2 ? '#6cc95a' : '#4aa84e', { seg: 4, sy: .5, sz: .35, rz: i % 2 ? .8 : -.6 });
          h.at(0, .92, -.1, 0, b => { ball(b, 0, .3, 0, .34, '#ff5d6e', { seg: 7 }); ball(b, 0, .24, .16, .24, '#ffd9c2', { seg: 5 }); for (const s of [-1, 1]) { ball(b, s * .13, .42, .27, .055, INK, { seg: 4 }); ball(b, s * .33, .28, -.05, .16, '#d93c55', { seg: 5, sz: 1.3, sy: 1.1 }); } b.cone(0, .33, .3, .08, .18, '#ffd23f', { seg: 5, rx: PI / 2 }); });
        });
      }, (g, t) => { g.rotation.z = -.16 + sin(t * .9) * .07; g.rotation.x = sin(t * .6) * .03; g.rotation.y = sin(t * .45) * .12; });
      tube(p, [[-3.5, by + .5, Z], [-4.2, by, Z], [-4.3, by - 1.4, Z]], .12, GOLD, 4, 4); ball(p, -4.32, by - 1.75, Z, .32, '#7a4a2b', { seg: 7, sy: 1.6 });
      // biển treo dưới bụng
      for (const s of [-1, 1]) p.cyl(s * 1.9, 3.9, Z + 1.75, .06, 1.8, WOOD, { seg: 4, open: 1 });
      p.sign(0, 2.95, Z + 1.85, 'SỞ THÚ', { w: 5, h: 1.45, bg: TEAL, fg: '#ffffff', frame: CREAM }); p.sign(0, 2.95, Z + 1.66, 'SỞ THÚ', { w: 5, h: 1.45, bg: TEAL, fg: '#ffffff', board: false, ry: PI });
      for (const s of [-1, 1]) for (let i = 0; i < 2; i++) bush(p, s * (3.8 + i * .8), Z + .75 - i * .5, .8 - i * .15, i % 2 ? '#5bbf50' : '#7ed36c');

      // ---- chuồng voi (trái): hồ nước, voi mẹ phun nước, voi con đội bóng, hà mã ngâm mình
      pen(p, -16, -5.6, -13.2, -3.6, '#f1d9a0', '#d99a5b');
      p.at(-12.4, 0, -10, .62, elephant); pool(p, -8.8, -6.6, 2.3, .8);
      p.at(-14, .05, -5.7, .5, q => { elephant(q, 1); ball(q, 0, 4.75, 1.75, .6, CORAL, { seg: 9 }); q.cyl(0, 4.68, 1.75, .62, .16, '#ffffff', { seg: 10, open: 1 }); }, .52);
      p.part(-9.55, 4.35, -6.1, q => { for (let i = 0; i < 6; i++) { const a = i * PI / 3, r = .45 + (i % 3) * .3; ball(q, cos(a) * r, 1.15 - r * .9 + (i % 2) * .35, sin(a) * r, .17, i % 2 ? '#bfeeff' : '#7fd6fa', { seg: 6 }); } for (const [y, k] of [[.1, .16], [.5, .2], [.95, .24]]) ball(q, 0, y, 0, k, '#d6f6ff', { seg: 6, sy: 1.5 }); }, (g, t) => { const u = .5 + .5 * sin(t * 4); g.scale.set(.75 + u * .45, .65 + u * .6, .75 + u * .45); g.rotation.y = t * .9; });
      p.at(-7.9, .1, -6.5, .25, q => { const h = '#a98bc4'; ball(q, 0, .25, -.3, .62, h, { seg: 8 }); ball(q, 0, .18, .35, .56, '#bfa3d6', { seg: 8, sy: .7 }); for (const s of [-1, 1]) { eye(q, s * .3, .72, .08, .1); ball(q, s * .42, .78, -.4, .15, h, { seg: 5 }); ball(q, s * .2, .45, .74, .07, '#6f5590', { seg: 4 }); } });
      // hồng hạc một chân
      p.at(-7.1, .2, -8.9, .4, q => { const k = '#ff8fb8'; q.cyl(0, 0, 0, .06, 1.5, ORANGE, { seg: 4, open: 1 }); ball(q, 0, 1.8, 0, .5, k, { seg: 8, sy: .8, sz: 1.35 }); ball(q, 0, 1.95, -.6, .3, '#ff6f9f', { seg: 7, sz: 1.3 }); tube(q, [[0, 1.9, .45], [0, 2.5, .95], [0, 3, .55], [0, 3.35, .8]], .13, k, 7, 5); ball(q, 0, 3.4, .85, .27, k, { seg: 8 }); q.cone(0, 3.32, 1.05, .12, .42, INK, { seg: 5, rx: 2, open: 1 }); for (const s of [-1, 1]) ball(q, s * .2, 3.48, 1, .06, INK, { seg: 4 }); });
      p.sign(-10.8, .22, -3.35, '🐘 VOI', { w: 2.7, h: 1, bg: '#fff3d6', fg: '#4b5d8c' });

      // ---- cây của khỉ: khỉ đu lốp xe
      const tx = -4.6, tz = -14.9;
      p.cyl(tx, 0, tz, .95, 7.6, '#9a6a40', { r2: .55, seg: 9, open: 1 }); p.post(tx, tz, 1.1); for (let i = 0; i < 3; i++) p.cone(tx + cos(i * 1.2 + .4) * .8, 0, tz + sin(i * 1.2 + .4) * .8, .45, 1.3, '#8a5a34', { seg: 5, open: 1 });
      tube(p, [[tx, 6, tz], [tx - 2, 7.3, tz], [tx - 5.2, 7.5, tz]], .32, '#9a6a40', 6, 6);
      for (const [x, y, z, r, c] of [[0, 9, 0, 2.5, '#4aa84e'], [2, 8.2, .3, 1.8, '#5bbf50'], [-2.1, 8.6, .2, 1.8, '#6cc95a'], [.3, 10.4, .2, 1.7, '#6cc95a'], [-5.3, 7.9, 0, 1.15, '#5bbf50']]) ball(p, tx + x, y, tz + z, r, c, { seg: r > 2 ? 10 : r > 1.5 ? 9 : 7, sy: .82 });
      for (let i = 0; i < 2; i++) p.at(tx - .6 + i * 1.5, 7.5 + (i % 2) * .5, tz + 2, 0, q => { for (const s of [-1, 0, 1]) ball(q, s * .13, -Math.abs(s) * -.05, 0, .11, '#ffd23f', { seg: 4, sy: 3, rz: s * .35 }); });
      p.part(tx - 3.6, 7.4, tz, q => { q.cyl(0, -2.6, 0, .07, 2.6, '#c79a5a', { seg: 5 }); q.ring(0, -3.35, 0, .72, .22, '#3d3a52', { seg: 9 }); q.at(0, -3.95, .1, 0, monkey); }, (g, t) => { g.rotation.z = sin(t * 1.7) * .36; g.rotation.y = sin(t * .8) * .25; });

      // ---- chuồng chim cánh cụt (phải): đảo băng, cầu trượt, bạn nhỏ nhảy lên nhảy xuống
      pen(p, 6, 16, -14.6, -4.4, '#dff4ff', '#8fc7ee'); pool(p, 9.3, -7.3, 2.6, .78);
      p.cyl(12.4, 0, -11.4, 3.2, 1, '#c5eaff', { seg: 8, r2: 2.9, top: '#ffffff' }); p.cyl(12.9, 1, -12, 2, 1.3, '#d4f1ff', { seg: 7, r2: 1.7, top: '#ffffff' }); p.cone(14.6, .2, -13.4, 1.2, 4.6, '#b5e3ff', { seg: 6 }); p.cone(8.2, 0, -13, 1.2, 3, '#c5eaff', { seg: 6 }); p.cone(9.6, 0, -13.5, .8, 1.9, '#d4f1ff', { seg: 5 });
      tube(p, [[11.7, 2.1, -11], [10.9, 1.5, -9.7], [10.2, .7, -8.7], [9.8, .35, -8]], .5, '#8bdcfa', 5, 6); 
      p.part(12.9, 2.3, -11.9, q => penguin(q, '#ffd23f', 1), (g, t) => { const j = Math.abs(sin(t * 2.6)); g.position.y = 2.3 + j * .9; g.rotation.y = -.3 + sin(t * 1.3) * .6; });
      p.at(13.6, .08, -6.6, -.35, q => penguin(q, CORAL), 1.05); p.at(14.7, 1, -9.9, -.5, q => penguin(q, TEAL), .85);
      p.at(8.5, .5, -7.3, .8, q => { ball(q, 0, .1, 0, .42, NAVY, { seg: 8, sz: 1.8, sy: .75 }); ball(q, 0, .3, .85, .38, NAVY, { seg: 8 }); ball(q, 0, .28, .98, .31, '#ffffff', { seg: 6, sy: .8 }); for (const s of [-1, 1]) { eye(q, s * .15, .4, 1.2, .07);  ball(q, s * .5, .05, .1, .14, NAVY, { seg: 5, sz: 2, ry: s * .7 }); } q.cone(0, .24, 1.16, .1, .26, ORANGE, { seg: 5, rx: PI / 2, open: 1 }); });
      p.sign(10.2, .22, -4.15, '🐧 CÁNH CỤT', { w: 4.6, h: 1, bg: '#ffffff', fg: '#2f6fb8', frame: '#5b9fd6' });

      // ---- quầy vé mái sọc, bóng bay
      p.at(14, 0, -1.4, -.35, q => { q.box(0, 0, 0, 2.5, 1.3, 1.7, CREAM, { solid: true }); for (let i = 0; i < 3; i++) q.box(-.75 + i * .75, .12, .87, .32, 1.06, .05, i % 2 ? GOLD : TEAL); q.box(0, 1.28, .1, 2.8, .14, 2, WOOD); for (const s of [-1, 1]) for (const z of [-.75, .75]) q.cyl(s * 1.15, 1.4, z, .07, 1.7, WOOD, { seg: 4, open: 1 }); for (let i = 0; i < 6; i++) q.box(-1.25 + i * .5, 3, 0, .5, .2, 2.3, i % 2 ? CREAM : CORAL); q.sign(0, 3.2, .95, 'VÉ', { w: 1.5, h: .8, bg: GOLD, fg: '#7a3b1d' }); q.box(-.7, 1.42, .3, .5, .55, .4, CORAL); ball(q, -.7, 1.98, .3, .3, '#fff3b0', { seg: 6, sy: .7 }); [['#ff7aa2', -.3, 5], [TEAL, .35, 5.5], [GOLD, .95, 4.9]].forEach(([c, x, y]) => { q.cyl(1.2, 2.9, -.6, .025, 2, '#ffffff', { seg: 3, open: 1, rz: -(x - 1.2) * -.4 }); ball(q, x + .6, y, -.6, .5, c, { seg: 8, sy: 1.2 }); for (const s of [-1, 1]) q.cone(x + .6 + s * .3, y + .36, -.6, .2, .42, c, { seg: 4, rz: -s * .35, open: 1 }); }); });

      // ---- rùa đá cho bé ngồi nghỉ, cây, hoa, đèn
      p.at(-14, 0, 7.6, .9, q => { const S = egg(0, .35, 0, 1.16, .98, 1.36); q.raw(new q.T.SphereGeometry(1, 12, 4, 0, 2 * PI, 0, PI / 2), 0, .35, 0, 1.12, .94, 1.32, '#5bbf50'); q.raw(new q.T.CylinderGeometry(1, 1, 1, 14, 1, true), 0, .33, 0, 1.25, .2, 1.45, '#ffd97a'); for (let i = 0; i < 6; i++) patch(q, S, i * 1.047, .55, .3, .26, '#3f9a4c', .5); ball(q, 0, 1.31, 0, .4, '#3f9a4c', { seg: 7, sy: .12 }); ball(q, 0, .85, 1.7, .5, '#a8dc7a', { seg: 9 }); for (const s of [-1, 1]) { eye(q, s * .22, .98, 2.1, .09); for (const z of [-.95, .95]) ball(q, s * 1, .2, z, .38, '#a8dc7a', { seg: 5, sy: .6 }); } q.post(0, 0, 1.4); });
      for (const s of [-1, 1]) {
        const x = s * 15.5; p.cyl(x, 0, 15.4, .14, 4, '#4b5d78', { seg: 6, open: 1 }); ball(p, x, 4.2, 15.4, .45, '#fff3b0', { seg: 6 }); p.post(x, 15.4, .25);
        for (let i = 0; i < 5; i++) { const a = i * 1.571, k = i ? .8 : 0, fx = s * 14 + cos(a) * k, fz = (s > 0 ? 8.2 : 12.4) + sin(a) * k; p.cyl(fx, 0, fz, .06, .55, '#4aa84e', { seg: 3, open: 1 }); ball(p, fx, .62, fz, .29, ['#ffffff', '#ff7aa2', '#ffd23f', '#b48cff', ORANGE, CORAL][i], { seg: 6, sy: .45 }); ball(p, fx, .78, fz, .11, '#ffb800', { seg: 4 }); }
      }
      palm(p, -13.9, 1.6, 1); palm(p, 14.6, 12.9, 1); for (const [x, z, r] of [[-14.4, 4, .9]]) bush(p, x, z, r, '#5bbf50');
    } });
})();


// ===== Khu đua xe: đường đua xe máy (đồi đất), ô tô (trường đua), mô tô nước (vịnh sóng). Phòng chờ ở city_r_dua.js gọi C.dua.chay(m, loại) =====
// Dễ cho bé: xe tự chạy, tự bám đường, không ra khỏi đường, không hỏng, không thua. Bé chỉ giữ nửa trái hoặc nửa phải màn hình để lách, ăn sao, lên dốc nhảy.
// Đường đua nằm xa ngoài thành phố (x 2600 trở đi, z 1500), dựng lúc vào đua và bỏ hẳn lúc ra. Vị trí trên đường: s (quãng đường), u (lệch ngang, dương là bên phải).
(function () {
  const G = window.G, C = G.CITY, W = C.W, P = C.player, PI = Math.PI, H = PI / 2, EN = C.EN, hyp = Math.hypot, kep = (v, a, b) => Math.max(a, Math.min(b, v)), wrap = d => Math.atan2(Math.sin(d), Math.cos(d)), K = '#2b2140';
  const mod = (a, b) => ((a % b) + b) % b;

  // ---------- hai chiếc xe chỉ có ở khu đua (xe máy dùng xe `moto` của phố)
  C.car({ id: 'xedua', name: 'Xe đua', icon: '🏎️', seat: [0, .3, .12], seat2: [0, .42, -1.02],
    build(p, wheel, mau = '#3f9bff') {
      const W2 = '#fffaf0', D = '#39324f', Y = '#ffd23f';
      p.soft(0, .3, -.1, 1.25, .5, 3.3, mau, { b: .2 }); p.box(0, .28, 0, 1.9, .14, 2.3, D); for (const s of [-1, 1]) p.soft(s * .78, .36, -.25, .5, .46, 1.7, mau, { b: .16 });
      p.soft(0, .36, 1.75, .72, .34, 1.1, mau, { b: .15 }); p.ball(0, .52, 2.24, .3, W2, { seg: 9, sy: .7 }); p.box(0, .3, 2.05, 2.2, .1, .5, Y); for (const s of [-1, 1]) p.box(s * 1.1, .28, 2.05, .08, .36, .62, mau);
      p.box(0, .78, .35, .8, .06, 2.2, '#7a4b2f'); p.box(0, .8, -.42, .84, .6, .16, D); p.box(0, .86, -1.42, .84, .62, .18, D); p.box(0, .86, .95, .76, .3, .06, '#bfefff', { rx: -.5 }); p.ring(0, 1.02, .66, .2, .045, D, { rx: -.6, seg: 10 });
      for (const s of [-1, 1]) { p.box(s * .5, .5, -1.86, .1, .95, .3, D); p.box(s * 1.02, 1.3, -1.92, .08, .42, .66, mau); p.ball(s * .3, .62, 1.62, .1, '#fffbe0', { seg: 6 }); p.cyl(s * .28, .52, -1.7, .12, .4, '#cfd8e4', { rx: -H, r2: .15, seg: 8 }); p.box(s * .28, .82, -1.98, .24, .12, .05, '#ff4d5e'); }
      p.box(0, 1.42, -1.92, 2, .12, .62, Y); p.box(0, .82, 1.72, .22, .03, .9, W2, { rx: .12 });
      for (const s of [-1, 1]) p.sign(s * 1.045, .42, -.25, '1', { w: .56, h: .36, ry: s * H, bg: W2, fg: K, board: false });
      for (const s of [-1, 1]) { wheel(s * 1.02, 1.32, .46, Y); wheel(s * 1.05, -1.32, .54, Y); }
    } });
  C.car({ id: 'motonuoc', name: 'Mô tô nước', icon: '🌊', bike: true, seat: [0, .72, -.1], seat2: [0, .78, -1.02],
    build(p, wheel, mau = '#ff8a3d') {
      const W2 = '#fffaf0', D = '#39324f', Y = '#ffd23f', T = p.T;
      // thân thuyền nhọn mũi: đáy, viền, nắp
      const than = (w, l0, l1) => { const s = new T.Shape(); s.moveTo(-w, -l0); s.lineTo(w, -l0); s.lineTo(w, l1 * .35); s.quadraticCurveTo(w * .9, l1 * .8, 0, l1); s.quadraticCurveTo(-w * .9, l1 * .8, -w, l1 * .35); s.closePath(); return s; };
      const lop = (w, a, b, y, h, c) => p.raw(new T.ExtrudeGeometry(than(w, a, b), { depth: h, bevelEnabled: false, curveSegments: 6 }).rotateX(-H).rotateY(PI), 0, y, 0, 1, 1, 1, c, { flat: 1 });
      lop(.72, 1.7, 2.05, .02, .3, W2); lop(.9, 1.8, 2.3, .3, .22, mau); lop(.8, 1.72, 2.1, .5, .1, Y);
      p.soft(0, .5, -.75, .78, .62, 1.95, mau, { b: .18 }); p.soft(0, 1.02, -.72, .62, .24, 1.9, '#7a4b2f', { b: .1 }); p.soft(0, .52, 1.02, .98, .5, 1.3, mau, { b: .22 }); p.soft(0, .92, .82, .6, .5, .5, mau, { b: .16 });
      p.box(0, 1.34, .86, .66, .4, .05, '#bfefff', { rx: -.5 }); for (const s of [-1, 1]) { p.cyl(s * .06, 1.42, .66, .05, .52, D, { rz: -s * H + s * .2, seg: 6 }); p.cyl(s * .5, 1.5, .66, .085, .24, '#ff5a4d', { rz: -s * H + s * .2, seg: 7 }); p.ball(s * .27, .84, 1.55, .13, W2, { seg: 7 }); p.ball(s * .27, .86, 1.65, .065, K, { seg: 5 }); p.box(s * .92, .36, -.5, .06, .12, 2, W2); }
      for (let i = -2; i <= 2; i++) p.box(i * .1, .64 + i * i * .02, 1.69, .11, .05, .05, K, { rz: i * .24 }); p.cyl(0, .22, -1.75, .2, .2, '#8a93a8', { rx: -H, seg: 9 });
    } });

  // ---------- ba đường đua: điểm [x, z, cao]; doc, tang, vung: [phần đường 0..1, u]; sao: [phần đường, u đầu, u cuối, số]
  const DUA = {
    moto: { xe: 'moto', ten: 'ĐUA XE MÁY', w: 12, v: [22, 14.5], nen: '#a5da78', duong: '#c98d5a', vien: '#a96f42', bg: '#c8edff', chan: 1,
      pts: [[0, 52, 0], [32, 54, 0], [60, 40, 2.6], [64, 10, 0], [42, -6, 3.4], [46, -36, .4], [18, -56, 0], [-10, -38, 3], [-36, -54, 0], [-64, -32, 2.4], [-54, 0, 0], [-28, 10, 3], [-38, 38, 0]],
      doc: [[.09, 0], [.36, -1.5], [.6, 1.5], [.87, 0]], tang: [[.2, 2.6], [.47, -2.6], [.72, 0]], vung: [[.14, -3], [.29, 0], [.53, 2.8], [.79, -2.8]], bong: [[.25, 3], [.66, -3], [.93, 2.5]], sao: [[.04, 0, 0, 4], [.17, -3, 3, 5], [.32, 3, 0, 4], [.42, -3, -3, 4], [.56, -2, 2, 5], [.68, 0, 3, 5], [.82, 3, -1, 5], [.95, 0, 0, 3]] },
    oto: { xe: 'xedua', ten: 'ĐUA Ô TÔ', w: 13, v: [27, 17], nen: '#9bd97f', duong: '#70798c', vien: '#e6dccb', bg: '#bfe8ff', chan: 0, ray: 1,
      pts: [[0, 62, 0], [42, 62, 0], [74, 44, 0], [68, 12, 0], [40, 2, 1.6], [34, -24, 2.4], [62, -46, .8], [40, -70, 0], [2, -58, 0], [-36, -70, 0], [-72, -48, 0], [-66, -12, 2], [-40, 4, 3], [-44, 32, 1], [-66, 50, 0], [-36, 64, 0]],
      doc: [[.5, 0], [.83, 0]], tang: [[.07, 0], [.27, -3], [.44, 3], [.62, 0], [.9, -3]], vung: [[.17, 3.2], [.38, -3.2], [.7, 3], [.78, -3]], bong: [[.12, -3], [.33, 2], [.57, 3.5], [.95, 3]], sao: [[.03, 0, 0, 5], [.14, -3, -3, 5], [.22, -3, 3, 6], [.35, 3, 3, 4], [.41, -2, 3, 5], [.54, 0, -3, 5], [.66, -3, -3, 5], [.74, 0, 3, 5], [.87, 3, -3, 5]] },
    nuoc: { xe: 'motonuoc', ten: 'ĐUA MÔ TÔ NƯỚC', w: 14, v: [20.5, 13.5], nen: '#3fb9ec', duong: '#6fd6f7', vien: '#d9f7ff', bg: '#c5f0ff', chan: 1, nuoc: 1,
      pts: [[0, 54, 0], [38, 50, 0], [64, 24, 0], [46, -6, 0], [62, -38, 0], [30, -58, 0], [0, -38, 0], [-28, -56, 0], [-62, -40, 0], [-64, -4, 0], [-36, 10, 0], [-42, 40, 0]],
      doc: [[.12, 2], [.34, -2], [.55, 0], [.8, 2]], tang: [[.23, -3], [.46, 3], [.7, 0]], vung: [[.18, 3.5], [.4, 0], [.62, -3.5], [.88, 3.5]], bong: [[.08, -3], [.29, 3.5], [.51, -3.5], [.75, -3], [.93, -2]], sao: [[.04, 0, 0, 4], [.15, 0, -3, 5], [.26, -3, 2, 5], [.37, -2, 3, 5], [.49, 3, 0, 5], [.59, 0, 3.5, 5], [.73, 0, 0, 4], [.84, 2, -3, 5], [.95, 0, 0, 3]] },
  };
  const LOAI = Object.keys(DUA), GOC = { moto: [2600, 1500], oto: [3000, 1500], nuoc: [3400, 1500] };
  const DOI = [{ kind: 'rabbit', top: '#ff7a9c', hat: 'hard', hatColor: '#ff5fa8' }, { kind: 'bear', top: '#5fd0b5', hat: 'hard', hatColor: '#2fa894' }, { kind: 'frog', top: '#b48cff', hat: 'hard', hatColor: '#8f5cff' }], MAUDOI = ['#ff6fb5', '#4cc441', '#935cff'];

  // ---------- đường cong: mẫu đều theo quãng đường
  function cong(d) {
    if (d.S) return d.S; const T = window.THREE, c = new T.CatmullRomCurve3(d.pts.map(([x, z, y]) => new T.Vector3(x, y, z)), true, 'centripetal'); c.arcLengthDivisions = 1200; const L = c.getLength(), N = Math.round(L / 2), A = c.getSpacedPoints(N), S = { L, N, x: [], y: [], z: [], yaw: [], doc: [] };
    for (let i = 0; i < N; i++) { const a = A[(i + N - 1) % N], b = A[(i + 1) % N]; S.x.push(A[i].x); S.y.push(A[i].y + .3); S.z.push(A[i].z); S.yaw.push(Math.atan2(b.x - a.x, b.z - a.z)); S.doc.push((b.y - a.y) / hyp(b.x - a.x, b.z - a.z)); }
    return (d.S = S);
  }
  const o1 = { x: 0, y: 0, z: 0, yaw: 0, doc: 0 };
  function tai(S, s, u = 0, o = o1) {                                     // điểm trên đường (trong hệ của đường đua)
    const f = mod(s, S.L) / S.L * S.N, i = Math.floor(f) % S.N, j = (i + 1) % S.N, k = f - Math.floor(f), yaw = S.yaw[i] + wrap(S.yaw[j] - S.yaw[i]) * k;
    o.yaw = yaw; o.doc = S.doc[i] + (S.doc[j] - S.doc[i]) * k; o.x = S.x[i] + (S.x[j] - S.x[i]) * k - Math.cos(yaw) * u; o.z = S.z[i] + (S.z[j] - S.z[i]) * k + Math.sin(yaw) * u; o.y = S.y[i] + (S.y[j] - S.y[i]) * k; return o;
  }

  // ---------- vẽ một đường đua
  const DOC_D = 5.5, DOC_H = 1.5, DOC_W = 5.4;
  function ve(p, d) {
    const T = p.T, S = cong(d), N = S.N, w = d.w / 2; let hat = 7; const rnd = () => (hat = (hat * 16807) % 2147483647) / 2147483647;
    // dải chạy dọc đường: mép a (trái) và b (phải), mỗi mép là hàm i => [u, y]
    const dai = (a, b, mau, loc) => { const V = [], I = []; for (let i = 0; i <= N; i++) { const k = i % N, cs = Math.cos(S.yaw[k]), sn = Math.sin(S.yaw[k]); for (const [u, y] of [a(k), b(k)]) V.push(S.x[k] - cs * u, y, S.z[k] + sn * u); if (i < N && (!loc || loc(i))) { const q = i * 2; I.push(q, q + 1, q + 2, q + 1, q + 3, q + 2); } } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(V, 3)); g.setIndex(I); g.computeVertexNormals(); p.raw(g, 0, 0, 0, 1, 1, 1, mau, { flat: 1 }); };
    const y = (k, e = 0) => S.y[k] + e, xa = (x, z) => { let m = 1e9; for (let i = 0; i < N; i += 2) m = Math.min(m, hyp(S.x[i] - x, S.z[i] - z)); return m; };
    const tren = (f, u, fn) => { const o = tai(S, f * S.L, u, {}); p.at(o.x, o.y, o.z, o.yaw, fn); };
    p.cyl(0, -1, 0, 230, 1, d.nen, { seg: 48, flat: 1 });
    dai(k => [-w, y(k)], k => [w, y(k)], d.duong);
    if (!d.nuoc) for (const s of [-1, 1]) { const r = k => [s * (w + 1), y(k, -.02)], v = k => [s * (w + 1 + (S.y[k] - .3) * 1.7 + .5), -.02], n = k => [s * w, y(k, .01)]; s < 0 ? (dai(r, n, d.vien), dai(v, r, d.chan ? '#8fc763' : '#86c96b')) : (dai(n, r, d.vien), dai(r, v, d.chan ? '#8fc763' : '#86c96b')); }
    if (d.ray) { for (const s of [-1, 1]) for (const [c, m] of [['#ff5a5a', 0], ['#ffffff', 1]]) { const a = k => [s * (w - .15), y(k, .04)], b = k => [s * (w + .75), y(k, .1)]; s < 0 ? dai(b, a, c, i => i % 2 === m) : dai(a, b, c, i => i % 2 === m); } dai(k => [-.13, y(k, .03)], k => [.13, y(k, .03)], '#fff6cf', i => i % 4 < 2); }
    else if (!d.nuoc) for (const u of [-3.4, -1.2, 1.4, 3.6]) dai(k => [u - .22 + Math.sin(k * .3 + u) * .3, y(k, .025)], k => [u + .22 + Math.sin(k * .3 + u) * .3, y(k, .025)], '#b87c4b', i => (i + Math.round(u * 3)) % 9 < 6);
    else { for (const s of [-1, 1]) dai(k => [s * w - .3, y(k, .02)], k => [s * w + .3, y(k, .02)], '#ffffff', i => i % 3 < 2); for (const u of [-4, -.6, 3.2]) dai(k => [u - .16, y(k, .02)], k => [u + .16, y(k, .02)], '#c9f4ff', i => (i + Math.round(u * 5)) % 8 < 2); }
    // vạch xuất phát ca rô và cổng
    tren(0, 0, q => {
      for (let i = 0; i < 12; i++) for (let j = 0; j < 2; j++) q.slab(-w + (i + .5) * d.w / 12, j * 1 - .5, d.w / 12, 1, (i + j) % 2 ? '#ffffff' : K, .07);
      for (const s of [-1, 1]) { q.cyl(s * (w + 1.4), -3, 0, .42, 13, '#ff6f61', { seg: 10 }); for (let i = 0; i < 6; i++) q.cyl(s * (w + 1.4), .2 + i * 1.7, 0, .45, .7, '#fffaf0', { seg: 10, flat: 1 }); q.ball(s * (w + 1.4), 10.4, 0, .7, '#ffd23f', { seg: 9 }); }
      q.box(0, 8.2, 0, d.w + 2.8, 1.9, .5, '#fffaf0'); for (let i = 0; i < 20; i++) for (let j = 0; j < 2; j++) if ((i + j) % 2) for (const z of [-.27, .27]) q.box(-(w + 1.2) + (i + .5) * (d.w + 2.4) / 20, 9.5 + j * .35, z, (d.w + 2.4) / 20, .35, .04, K, { flat: 1 });
      for (const r of [0, PI]) q.sign(0, 8.3, r ? -.32 : .32, d.ten, { w: d.w * .62, h: 1.15, ry: r, bg: '#fffaf0', fg: K, board: false });
    });
    // bóng đổ của dốc, dốc nhảy, ô tăng tốc, vũng nước
    for (const [f, u] of d.doc) tren(f, u, q => { const g = new T.Shape([[0, 0], [DOC_D, 0], [DOC_D, DOC_H]].map(a => new T.Vector2(...a))); q.raw(new T.ExtrudeGeometry(g, { depth: DOC_W, bevelEnabled: false }).translate(0, 0, -DOC_W / 2).rotateY(-H), 0, 0, 0, 1, 1, 1, d.nuoc ? '#ff9f43' : '#ffb347', {}); for (let i = 0; i < 3; i++) for (const s of [-1, 1]) q.box(s * .75, .16 + (i + .55) * DOC_H / 3.3, .8 + i * 1.55, 1.9, .05, .5, '#fffaf0', { rx: -Math.atan2(DOC_H, DOC_D), ry: s * .5, flat: 1 }); });
    for (const [f, u] of d.tang) tren(f, u, q => { q.slab(0, 0, 4.4, 5.4, '#2f7bff', .06); for (let i = 0; i < 3; i++) for (const s of [-1, 1]) q.slab(s * .72, -1.6 + i * 1.6, 1.9, .55, '#ffe14d', .09, { ry: s * .62 }); });
    for (const [f, u] of d.vung) tren(f, u, q => { const c = d.nuoc ? '#2f9e6a' : d.chan ? '#7a4f30' : '#6fc8ee', c2 = d.nuoc ? '#54c98b' : d.chan ? '#93643f' : '#a5e2fa'; for (const [x, z, r] of [[0, 0, 1.7], [1.2, .9, 1.1], [-1.1, -.8, 1.2], [.7, -1.2, .9]]) q.disc(x, z, r, c, .055, { seg: 14 }); for (const [x, z, r] of [[-.2, .2, 1], [1, .8, .5]]) q.disc(x, z, r, c2, .075, { seg: 12 }); if (d.nuoc) for (let i = 0; i < 5; i++) q.cone(Math.sin(i * 2.4) * 1.1, 0, Math.cos(i * 2.4) * 1, .16, .7, '#54c98b', { seg: 4 }); });
    // cổng cầu vồng giữa đường
    const RB = ['#ff5d6c', '#ff9f43', '#ffd23f', '#63c95a', '#3fb4f0', '#935cff']; for (const f of d.nuoc ? [.3, .67] : [.5 + (d.ray ? .1 : -.02)]) tren(f, 0, q => RB.forEach((c, i) => q.ring(0, -.6, 0, w + 6 - i * .46, .23, c, { seg: 30, flat: 1 })));
    // mép đường: phao, lốp, cờ
    const mep = Math.round(S.L / (d.nuoc ? 9 : 14)); for (let i = 0; i < mep; i++) for (const s of [-1, 1]) { const f = (i + .5) / mep; if (f < .045 || f > .95) continue; tren(f, s * (w + (d.nuoc ? .9 : 2.1)), q => { if (d.nuoc) { q.ball(0, .1, 0, .62, i % 2 ? '#ff5a4d' : '#fffaf0', { seg: 8 }); q.cone(0, .5, 0, .3, .7, i % 2 ? '#fffaf0' : '#ff5a4d', { seg: 7 }); } else if (d.ray) { if (i % 2) for (let k = 0; k < 2; k++) q.cyl(0, k * .5, 0, .7, .46, k ? '#fffaf0' : '#ff5a4d', { seg: 10 }); else { q.cyl(0, 0, 0, .07, 2.6, '#8a93a8', { seg: 5 }); q.box(s * .5, 1.8, 0, 1, .7, .05, RB[i % 6]); } } else if (i % 3 === 0) { q.cyl(0, 0, 0, .75, 1.1, '#e9c456', { seg: 11, top: '#f7dc83' }); q.ring(0, .55, 0, .76, .05, '#c98a2f', { rx: H, seg: 11 }); } else { q.cyl(0, 0, 0, .06, 2.3, '#8a5a34', { seg: 5 }); q.box(s * .45, 1.5, 0, .9, .65, .05, RB[i % 6]); } }); }
    // khán đài có các bạn cổ vũ, hai bên vạch xuất phát
    const khan = (f, s) => tren(f, s * (w + (d.nuoc ? 8 : 9)), q => q.at(0, d.nuoc ? 0 : -.3, 0, -s * H, r => {
      if (d.nuoc) r.box(0, -.6, 0, 15, .9, 8, '#c98a4b'); for (let i = 0; i < 3; i++) { r.box(0, 0, -1.6 * i, 13, .9 + i * .9, 1.6, ['#ffcb45', '#ff9f6b', '#ff7a8b'][i]); for (let k = 0; k < 7; k++) { const x = -5.4 + k * 1.8 + (i % 2) * .5, c = ['#ffb566', '#f4ece6', '#a8744a', '#7ed957', '#ffb3c4', '#b9b4c4'][(k * 5 + i * 3) % 6], t = .9 + i * .9; r.cyl(x, t, -1.6 * i, .42, .7, RB[(k + i * 2) % 6], { r2: .3, seg: 7 }); r.ball(x, t + 1.05, -1.6 * i, .44, c, { seg: 7 }); for (const e of [-1, 1]) { r.ball(x + e * .28, t + 1.44, -1.6 * i, .15, c, { seg: 5 }); r.box(x + e * .14, t + 1.05, -1.6 * i + .4, .08, .12, .06, K); } } }
      for (const e of [-1, 1]) r.cyl(e * 6.8, 0, -4, .16, 6.4, '#8a93a8', { seg: 6 }); for (let i = 0; i < 9; i++) r.box(-6.4 + i * 1.6, 6.1, -2, 1.6, .16, 5.6, i % 2 ? '#fffaf0' : '#ff5a4d', { rx: .12 });
    }));
    khan(.03, 1); khan(d.nuoc ? .955 : .965, -1);
    // cảnh quanh đường
    const cho = (n, m, fn, R0 = 100) => { for (let k = 0, t = 0; k < n && t < n * 30; t++) { const x = (rnd() * 2 - 1) * R0, z = (rnd() * 2 - 1) * R0; if (xa(x, z) < w + m) continue; fn(x, z, k++); } };
    const dao = (x, z, r) => { p.ball(x, -.4, z, r, '#f3dc9c', { seg: 12, sy: .3 }); p.tree(x + r * .2, z, { kind: 'palm', s: 1.5 }); p.tree(x - r * .45, z + r * .2, { kind: 'palm', s: 1.1 }); };
    if (d.nuoc) {
      cho(9, 9, (x, z, k) => dao(x, z, 4 + (k % 3))); cho(26, 3, (x, z) => p.ball(x, -.08, z, .9 + rnd(), '#a5e6fb', { seg: 7, sy: .16, sz: .5, flat: 1 }), 80);
      p.at(0, 0, 4, 0, q => { q.ball(0, -1, 0, 9, '#f3dc9c', { seg: 16, sy: .26 }); q.cyl(0, .6, 0, 2.1, 10, '#fffaf0', { r2: 1.4, seg: 14 }); for (let i = 0; i < 3; i++) q.cyl(0, 1.6 + i * 3, 0, 2.08 - i * .2, 1.4, '#ff5a4d', { r2: 1.98 - i * .2, seg: 14, flat: 1 }); q.cyl(0, 10.6, 0, 2, .3, K, { seg: 14 }); q.cyl(0, 10.9, 0, 1.1, 1.6, '#fff3b0', { seg: 10 }); q.cone(0, 12.5, 0, 1.8, 1.6, '#ff5a4d', { seg: 12 }); });
      for (let k = 0; k < 3; k++) { const o = tai(S, S.L * [.21, .58, .9][k], (k % 2 ? 1 : -1) * (w + 5), {}); p.part(o.x, 0, o.z, q => { q.ball(0, 0, 0, .75, '#5f9fe8', { seg: 9, sz: 2.3 }); q.ball(0, -.18, .1, .66, '#eaf6ff', { seg: 8, sz: 2 }); q.cone(0, .5, -.1, .3, .8, '#4b86d0', { seg: 4, rx: -.5 }); q.ball(0, -.02, 1.75, .26, '#5f9fe8', { seg: 6, sz: 1.6 }); for (const s of [-1, 1]) { q.ball(s * .5, .2, 1.05, .1, K, { seg: 5 }); q.box(s * .5, 0, -1.8, .8, .1, .5, '#4b86d0', { ry: s * .5 }); } }, (g, t) => { const a = (t * .55 + k * .4) % 1, v = a * 2 - .25; g.visible = v < 1.25; g.position.y = Math.sin(kep(v, -.2, 1.2) * PI) * 4 - .9; g.rotation.x = (v - .5) * 2.1; g.rotation.y = tai(S, S.L * [.21, .58, .9][k]).yaw; }); }
    } else {
      cho(d.ray ? 30 : 34, 6, (x, z, k) => (k % 3 ? p.tree(x, z, { kind: 'pine', s: 1.2 + rnd() * .9, color: ['#57b84a', '#4aa84e', '#6cc95a'][k % 3] }) : p.ball(x, .3, z, 1 + rnd(), '#6cc95a', { seg: 7, sy: .7 }))); cho(16, 4, (x, z) => p.flowers(x, z, 4, 3, 3), 80);
      for (let i = 0; i < 16; i++) { const a = i / 16 * 2 * PI; p.ball(Math.cos(a) * 128, -4, Math.sin(a) * 128, 22 + (i % 3) * 6, ['#8ad977', '#7fce6b', '#74c467'][i % 3], { seg: 10, sy: .75 }); }
      if (!d.ray) cho(5, 9, (x, z, k) => p.at(x, 0, z, rnd() * 6, q => { q.ring(0, 1.5, 0, 1.9, .55, '#39324f', { seg: 14 }); q.box(0, 0, 0, 1.6, .5, 1.6, RB[k]); }));
      else cho(5, 10, (x, z, k) => p.at(x, 0, z, rnd() * 6, q => { q.cyl(0, 0, 0, .15, 7, '#8a93a8', { seg: 6 }); q.box(0, 6.4, 0, 3, 1.8, .3, K); for (let i = 0; i < 3; i++) q.ball(-1 + i, 7.3, .2, .36, '#fff3b0', { seg: 6 }); void k; }));
      p.part(0, 26, 0, q => { q.ball(0, 0, 0, 5, '#ff7a6b', { seg: 14, sy: 1.12 }); for (let i = 0; i < 6; i++) q.raw(new T.SphereGeometry(5.06, 3, 12, i * PI / 3, PI / 6), 0, 0, 0, 1, 1.12, 1, '#fff3dc', { flat: 1 }); q.box(0, -9, 0, 2, 1.5, 2, '#c98a4b'); for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) q.cyl(a * .9, -7.6, b * .9, .05, 3.4, '#7a5236', { seg: 4 }); }, (g, t) => { g.position.set(Math.cos(t * .05) * 24, 26 + Math.sin(t * .6), Math.sin(t * .05) * 24); });
    }
    for (let i = 0; i < 8; i++) { const a = i * .785 + .3; for (const [e, r] of [[0, 8], [8, 5.5], [-8, 6]]) p.ball(Math.cos(a) * 105 + e, 42 + (i % 3) * 6, Math.sin(a) * 105, r, '#ffffff', { sy: .5, seg: 8, flat: 1 }); }
  }

  // ---------- lời nói
  const LOI = {
    moto: ['Mũ bảo hiểm đội xong rồi. Mình ra vạch xuất phát nhé!', EN('Helmet on! Ready to ride!')], oto: ['Dây an toàn thắt xong rồi. Mình ra vạch xuất phát nhé!', EN('Seat belt on! Ready to race!')], nuoc: ['Áo phao mặc xong rồi. Mình ra vạch xuất phát nhé!', EN('Life jacket on! Ready to splash!')],
    lai: ['Con giữ mũi tên để lách xe nhé.', EN('Hold an arrow to turn!')], xanh: ['Đèn xanh rồi, chạy thôi!', EN('Green light! Go!')], cuoi: ['Vòng cuối rồi, cố lên!', EN('Last lap! Go, go, go!')],
    nhat: ['Con về nhất rồi, giỏi quá!', EN('You win! Hooray!')], nhi: ['Con về thứ hai, chạy hay lắm!', EN('You did it! Hooray!')], ba: ['Con về tới đích rồi, hoan hô con!', EN('You did it! Hooray!')],
  };
  const noi = k => LOI[k][G.KID === 'bean' ? 1 : 0];

  // ---------- sổ của khu đua: số cúp, màu xe
  const so = () => { const s = G.LS.get('city_dua', {}) || {}; s.cup = s.cup || {}; s.mau = s.mau || {}; return s; };
  const MAU0 = { moto: '#ff5a4d', oto: '#3f9bff', nuoc: '#ff8a3d' }, mauXe = k => so().mau[k] || MAU0[k];
  const dungXe = (k, mau, x = 0, z = 0, yaw = 0) => { const def = C.cars[DUA[k].xe], c = C.Car({ ...def, build: (p, w) => def.build(p, w, mau) }, x, z, yaw); C.unshadow(c.g); return c; };

  const CSS = `
.DX{position:absolute;inset:0;z-index:26;touch-action:none}.DX b{position:absolute;bottom:34px;width:176px;height:176px;border-radius:50%;border:7px solid #2b2140;background:rgba(255,250,240,.82);display:flex;align-items:center;justify-content:center;box-shadow:0 9px 0 rgba(43,33,64,.35);pointer-events:none;transition:transform .08s}
.DX b svg{width:104px;height:104px}.DX b.on{background:#ffd23f;transform:translateY(6px) scale(1.06)}.DX b.nhac{animation:CT-p .7s infinite;background:#ffe98a}.DX-l{left:34px}.DX-r{right:34px}
.DX button{position:absolute;right:62px;bottom:236px;width:128px;height:128px;border-radius:50%;border:7px solid #2b2140;font-size:66px;padding:0;background:#fffaf0;box-shadow:0 8px 0 rgba(43,33,64,.35);filter:grayscale(1);opacity:.65}.DX button.day{filter:none;opacity:1;background:#7ed957;animation:CT-p .6s infinite}
.DX-t{position:absolute;left:50%;top:14px;transform:translateX(-50%);display:flex;gap:16px;align-items:center;background:rgba(255,250,240,.95);border:5px solid #2b2140;border-radius:44px;padding:4px 26px;font-size:42px;font-weight:900;pointer-events:none;white-space:nowrap}.DX-t i{display:inline-flex;gap:5px}.DX-t u{width:17px;height:26px;border-radius:9px;background:#ddd3c0;border:3px solid #2b2140;box-sizing:border-box}.DX-t u.on{background:#ffd23f}
.DX-m{position:absolute;right:18px;top:14px;width:170px;height:170px;border-radius:34px;border:6px solid #2b2140;background:rgba(255,250,240,.9);pointer-events:none}
@media(max-height:700px){.DX b{width:130px;height:130px;bottom:22px}.DX b svg{width:76px;height:76px}.DX button{width:100px;height:100px;bottom:168px;font-size:50px;right:36px}.DX-m{width:120px;height:120px}.DX-t{font-size:30px;padding:3px 18px}}`;
  const MUI = r => `<svg viewBox="0 0 100 100"><path d="${r ? 'M34 12L78 50L34 88Z' : 'M66 12L22 50L66 88Z'}" fill="#2b2140" stroke="#2b2140" stroke-width="12" stroke-linejoin="round"/></svg>`;

  // ---------- tiếng máy
  function may(k) {
    if (G.MUTE) return { to() { }, tat() { } }; let ac; try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return { to() { }, tat() { } }; } if (ac.state === 'suspended') ac.resume().catch(() => {});
    const a = ac.createOscillator(), b = ac.createOscillator(), f = ac.createBiquadFilter(), g = ac.createGain(); a.type = 'sawtooth'; b.type = 'triangle'; f.type = 'lowpass'; f.frequency.value = k === 'oto' ? 620 : 460; g.gain.value = 0; a.connect(f); b.connect(f); f.connect(g).connect(ac.destination); a.start(); b.start(); const n0 = { moto: 52, oto: 64, nuoc: 46 }[k];
    return { to(v, noi) { const t = ac.currentTime, h = n0 + v * 3.1; a.frequency.setTargetAtTime(h, t, .08); b.frequency.setTargetAtTime(h * .5, t, .08); g.gain.setTargetAtTime(noi ? .012 : .03 + Math.min(.025, v * .001), t, .1); }, tat() { try { ac.close().catch(() => {}); } catch (e) { } } };
  }

  // ---------- một cuộc đua. Trả về hạng của bé (1..4)
  async function chay(m, k) {
    const T = window.THREE, d = DUA[k], S = cong(d), bean = G.KID === 'bean', [OX, OZ] = GOC[k], hai = C.cars[d.xe].bike, V0 = d.v[bean ? 1 : 0], VONG = C.debug && !C.duaDu ? .2 : 2, DICH = S.L * VONG, hero = C.hero.a, pal = C.pal.a, room = C.in;
    if (!document.getElementById('DX-css')) { const s = G.el('style', '', CSS); s.id = 'DX-css'; document.head.appendChild(s); }
    const bo = [], man = G.el('div', 'CT-fade'); m.clean(() => { while (bo.length) try { bo.pop()(); } catch (e) { console.warn('CITY dua', e); } man.remove(); }); m.freeze(true); G.sfx('pop'); C.el.appendChild(man); await m.nap(280);

    // cảnh
    const p = new C.Paint(); ve(p, d); const g = p.mesh(); g.position.set(OX, 0, OZ); C.scene.add(g); bo.push(() => C.free3(g)); C.duaTris = p.all;
    if (room) { const bg = room.bg, x = room.g.visible; room.bg = d.bg; room.g.visible = false; C.sky({}); bo.push(() => { room.bg = bg; room.g.visible = x; C.sky({}); }); }
    // sao: một lưới
    const SAO = d.sao.flatMap(([f, a, b, n]) => Array.from({ length: n }, (_, i) => ({ s: mod(f * S.L + i * 3.4, S.L), u: a + (b - a) * (n > 1 ? i / (n - 1) : 0), an: 0 })));
    const sh = new T.Shape(); for (let i = 0; i < 10; i++) { const a = i * PI / 5, r = i % 2 ? .4 : .85; sh[i ? 'lineTo' : 'moveTo'](Math.sin(a) * r, Math.cos(a) * r); } sh.closePath();
    const sg = new T.ExtrudeGeometry(sh, { depth: .26, bevelEnabled: false }).translate(0, 0, -.13), saoM = new T.InstancedMesh(sg, new T.MeshLambertMaterial({ color: '#ffd21f', emissive: '#c98a00', emissiveIntensity: .55 }), SAO.length); saoM.frustumCulled = false; C.scene.add(saoM); bo.push(() => { C.scene.remove(saoM); sg.dispose(); saoM.material.dispose(); saoM.dispose(); });
    const D3 = new T.Object3D(); for (const a of SAO) { const o = tai(S, a.s, a.u); a.x = OX + o.x; a.y = o.y + 1.25; a.z = OZ + o.z; }
    // bóng lăn
    const BONG = d.bong.map(([f, u], i) => { const q = new C.Paint(); q.ball(0, 0, 0, 1, '#fffaf0', { seg: 14 }); for (let j = 0; j < 3; j++) q.raw(new T.SphereGeometry(1.015, 4, 10, j * PI * 2 / 3, PI / 3), 0, 0, 0, 1, 1, 1, ['#ff5a4d', '#3f9bff', '#ffd23f'][(i + j) % 3], { flat: 1 }); const h = q.mesh(); C.scene.add(h); bo.push(() => C.free3(h)); return { s: f * S.L, u, u0: u, h, y: 0, vy: 0, vu: 0, vs: 0, di: 0, ds: 0 }; });
    // bóng đổ dưới xe
    const bongG = new T.CircleGeometry(1, 18).rotateX(-H), bongM = new T.MeshBasicMaterial({ color: '#1e143c', transparent: true, opacity: .26, depthWrite: false }); bo.push(() => { bongG.dispose(); bongM.dispose(); });

    // xe của bé và ba bạn thú
    const lap = (mau, s, u) => { const c = dungXe(k, mau); bo.push(() => C.free3(c.g)); const b = new T.Mesh(bongG, bongM); C.scene.add(b); bo.push(() => C.scene.remove(b)); c.g.rotation.order = 'YXZ'; return { c, b, s, u, v: 0, h: 0, vh: 0, gnd: 0, lai: 0, nhanh: 0, cham: 0, xoay: 0, nghieng: 0, bay: false }; };
    const toi = lap(mauXe(k), -5.5, -1.9), ban = DOI.map((look, i) => {
      const r = lap(MAUDOI[i], [-2.6, -5.5, -2.6][i], [1.7, 4.9, -4.9][i]), v = C.villager(look), st = C.cars[d.xe].seat; v.pose('idle', 0); v.J.legL.rotation.x = v.J.legR.rotation.x = hai ? -.8 : -1.35; if (hai) { v.J.legL.rotation.z = .5; v.J.legR.rotation.z = -.5; } v.J.armL.rotation.x = v.J.armR.rotation.x = -1.15; v.J.armL.rotation.z = -.12; v.J.armR.rotation.z = .12;
      v.g.position.set(st[0], st[1] - (k === 'oto' ? .02 : .06), st[2] - .1); v.g.scale.multiplyScalar(.95); r.c.g.add(v.g); r.v3 = v; r.muc = r.u; r.doi = 0; r.pha = i * 2.1; return r;
    }), all = [toi, ...ban];
    C.mu.doi(true); C.mu.phao(k === 'nuoc'); bo.push(() => { C.mu.doi(false); C.mu.phao(false); C.mu.chan(hero, false); C.mu.chan(pal, false); hero.root.rotation.set(0, P.yaw, 0); if (pal) pal.root.rotation.set(0, C.pal.yaw, 0); });

    // đèn xuất phát treo dưới cổng
    const dq = tai(S, 0, -(d.w / 2 + 1.4), {}), den = (mau, x) => { const q = new C.Paint(); for (const z of [-.3, .3]) q.cyl(x, 4.35, z * 2, .5, .1, mau, { rx: z < 0 ? -H : H, seg: 14, flat: 1 }); const h = q.mesh(); h.traverse(o => { if (o.material) o.material = new T.MeshBasicMaterial({ vertexColors: true }); }); h.position.set(OX + dq.x, dq.y, OZ + dq.z); h.rotation.y = dq.yaw; C.scene.add(h); bo.push(() => { h.traverse(o => o.material && o.material.dispose()); C.free3(h); }); return h; };
    { const q = new C.Paint(); q.soft(0, 3.7, 0, 3.2, 1.35, 1.1, K, { b: .12 }); for (const x of [-.75, .75]) for (const z of [-.26, .26]) q.cyl(x, 4.35, z * 2, .5, .06, '#5b5570', { rx: z < 0 ? -H : H, seg: 14, flat: 1 }); const h = q.mesh(); h.position.set(OX + dq.x, dq.y, OZ + dq.z); h.rotation.y = dq.yaw; C.scene.add(h); bo.push(() => C.free3(h)); }
    const denDo = den('#ff3d4d', .75), denXanh = den('#4be36a', -.75); denXanh.visible = false;

    // bảng điều khiển: nửa trái, nửa phải màn hình
    const ui = G.el('div', 'DX', `<div class="DX-t"><span class="h">🏁</span><span class="v"></span><span>⭐ <span class="s">0</span></span><i>${'<u></u>'.repeat(5)}</i></div><b class="DX-l">${MUI(0)}</b><b class="DX-r">${MUI(1)}</b><button aria-label="Tăng tốc">🚀</button>`), $ = q => ui.querySelector(q), nutT = $('button'), L = $('.DX-l'), R = $('.DX-r'), giu = new Map(), phim = {};
    { const xs = S.x, zs = S.z, a = Math.min(...xs), b = Math.max(...xs), c = Math.min(...zs), e = Math.max(...zs), q = Math.max(b - a, e - c) + 16, X = x => ((x - (a + b) / 2) / q + .5) * 100, Z = z => ((z - (c + e) / 2) / q + .5) * 100; ui.X = X; ui.Z = Z; ui.insertAdjacentHTML('beforeend', `<svg class="DX-m" viewBox="0 0 100 100"><path d="M${xs.filter((_, i) => i % 3 === 0).map((x, i) => X(x).toFixed(1) + ' ' + Z(zs[i * 3]).toFixed(1)).join('L')}Z" fill="none" stroke="${d.nuoc ? '#4fc6ee' : d.duong}" stroke-width="8" stroke-linejoin="round"/><circle cx="${X(xs[0])}" cy="${Z(zs[0])}" r="4" fill="#fff" stroke="#2b2140" stroke-width="2"/>${MAUDOI.map(c => `<circle r="4.500" fill="${c}" stroke="#2b2140" stroke-width="2"/>`).join('')}<circle r="6.500" fill="${mauXe(k)}" stroke="#fff" stroke-width="3"/></svg>`); }
    const cham = [...ui.querySelectorAll('.DX-m circle')].slice(1); if (bean) nutT.style.display = 'none';
    let mo = false, sac = 0, an = 0, vong = 0, xong = false, hang = 4, hien = '', phao = 0, roi = 0;
    const huong = () => { let r = (phim.ArrowRight || phim.d ? 1 : 0) - (phim.ArrowLeft || phim.a ? 1 : 0); for (const x of giu.values()) r = x > innerWidth / 2 ? 1 : -1; return r; };
    const bat = () => { if (!mo || sac < 5 || xong) return; sac = 0; toi.nhanh = 1.9; G.sfx('win'); veSac(); }, veSac = () => { ui.querySelectorAll('u').forEach((e, i) => e.classList.toggle('on', i < sac)); nutT.classList.toggle('day', sac >= 5); };
    ui.addEventListener('pointerdown', e => { if (e.target === nutT) return; try { ui.setPointerCapture(e.pointerId); } catch (x) { } giu.set(e.pointerId, e.clientX); }); ui.addEventListener('pointermove', e => { if (giu.has(e.pointerId)) giu.set(e.pointerId, e.clientX); }); for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) ui.addEventListener(t, e => giu.delete(e.pointerId)); nutT.addEventListener('pointerdown', e => { e.stopPropagation(); bat(); });
    const kd = e => { const q = e.key.length === 1 ? e.key.toLowerCase() : e.key; phim[q] = e.type === 'keydown'; if (e.type === 'keydown' && (q === ' ' || q === 'ArrowUp')) { e.preventDefault(); bat(); } }, tatTay = () => { giu.clear(); for (const q in phim) phim[q] = false; }; addEventListener('keydown', kd); addEventListener('keyup', kd); addEventListener('blur', tatTay);
    C.el.appendChild(ui); C.el.querySelector('.CT-star').style.visibility = 'hidden'; const lab = C.ui.labels.style.visibility; C.ui.labels.style.visibility = 'hidden'; bo.push(() => { ui.remove(); removeEventListener('keydown', kd); removeEventListener('keyup', kd); removeEventListener('blur', tatTay); C.el.querySelector('.CT-star').style.visibility = ''; C.ui.labels.style.visibility = lab; });
    const keu = may(k); bo.push(() => keu.tat());

    // ---------- mỗi nhịp
    const cam = { yaw: null, quay: 0, xa: bean ? 14 : 12.5 }, o = {}, o2 = {}, bui = (r, n, c) => { const q = tai(S, r.s - 1.4, r.u, o2); hat(OX + q.x, q.y + .1 + r.h, OZ + q.z, c, n); };
    // hạt bụi, bọt nước: một lưới nhỏ riêng (mây bụi của phố tắt khi ở trong nhà)
    const NH = 60, hatG = new T.OctahedronGeometry(1, 1), hatM = new T.InstancedMesh(hatG, new T.MeshLambertMaterial({ emissive: '#ffffff', emissiveIntensity: .15 }), NH), HT = Array.from({ length: NH }, () => ({ x: 0, y: -99, z: 0, a: 0, b: 0, c: 0, t: 9, l: 1, k: 0 })); let hi = 0; const mc = new T.Color(); hatM.frustumCulled = false; for (let i = 0; i < NH; i++) hatM.setColorAt(i, mc.set('#ffffff')); C.scene.add(hatM); bo.push(() => { C.scene.remove(hatM); hatG.dispose(); hatM.material.dispose(); hatM.dispose(); });
    const hat = (x, y, z, c, n = 1) => { for (let i = 0; i < n; i++) { const h = HT[hi], a = Math.random() * 6.28, f = n > 1 ? 3.4 : 1.1; h.x = x; h.y = y; h.z = z; h.a = Math.cos(a) * f; h.c = Math.sin(a) * f; h.b = 1.6 + Math.random() * (n > 1 ? 4 : 1.8); h.t = 0; h.l = .5 + Math.random() * .3; h.k = .3 + Math.random() * .22; hatM.setColorAt(hi, mc.set(c)); hi = (hi + 1) % NH; } hatM.instanceColor.needsUpdate = true; };
    const BUI = d.nuoc ? '#f2fcff' : d.chan ? '#e0b68a' : '#f1efee';

    const buoc = (r, dt) => {                                             // quãng đường, dốc nhảy, ô tăng tốc, vũng
      const truoc = r.s; r.s += r.v * dt; const q = mod(r.s, S.L); let nen = 0;
      for (const [f, u] of d.doc) { const e = mod(q - f * S.L, S.L); if (e < DOC_D && Math.abs(r.u - u) < DOC_W / 2 + .3) nen = e / DOC_D * DOC_H; }
      if (r.bay) { r.vh -= 21 * dt; r.h += r.vh * dt; if (r.h <= nen) { r.h = nen; r.bay = false; bui(r, 7, BUI); if (r === toi) G.sfx('pop'); } } else if (r.gnd > DOC_H * .6 && nen < .1) { r.bay = true; r.vh = 7.4; r.h = r.gnd; if (r === toi) { G.sfx('star'); if (G.BK) G.BK.note(330, .5, 'triangle', .12, 760); } } else r.h = nen; r.gnd = nen;
      if (!r.bay) { for (const [f, u] of d.tang) if (Math.abs(r.u - u) < 2.7 && mod(q - f * S.L + 2.6, S.L) < 5.2 && r.nhanh < .8) { r.nhanh = 1.3; if (r === toi && G.BK) G.BK.note(300, .45, 'sawtooth', .07, 900); } if (r.cham <= 0 && r.nhanh <= 0) for (const [f, u] of d.vung) if (Math.abs(r.u - u) < 1.9 && mod(q - f * S.L + 1.6, S.L) < 3.2) { r.cham = .9; bui(r, 9, d.nuoc ? '#7fe0b0' : d.chan ? '#93643f' : '#a5e2fa'); if (r === toi) { G.sfx('pop'); if (G.BK) G.BK.noise(.35, 700, .16); } } }
      r.nhanh = Math.max(0, r.nhanh - dt); r.cham = Math.max(0, r.cham - dt); return truoc;
    };
    const dat = (r, now, dt) => {                                         // đặt xe lên đường
      const q = tai(S, r.s, r.u, o), song = d.nuoc ? Math.sin(now * 2.3 + r.s * .16) * .12 + Math.sin(now * 3.7 + r.u) * .05 : 0, gg = r.c.g; const tl = mod(r.s, S.L), doc = r.bay ? kep(r.vh * .035, -.22, .3) : r.gnd > 0 ? DOC_H / DOC_D : q.doc; void tl;
      r.nghieng += (r.lai * (hai ? .36 : -.07) - r.nghieng) * Math.min(1, dt * 7); r.doc = (r.doc || 0) + ((doc) - (r.doc || 0)) * Math.min(1, dt * 12); const lac = r.cham > 0 ? Math.sin(r.cham * 21) * .16 : 0;
      gg.position.set(OX + q.x, q.y + r.h + song + (d.nuoc ? -.12 : 0), OZ + q.z); gg.rotation.set(-Math.atan(r.doc) + (d.nuoc ? -.07 - Math.sin(now * 2.6 + r.s * .15) * .04 : 0) - (r.nhanh > 0 ? .05 : 0), q.yaw - r.lai * .24 + lac, r.nghieng); r.c.roll(r.v * dt); gg.updateMatrix();
      r.b.position.set(OX + q.x, q.y + (r.gnd > 0 ? r.h : 0) + .09, OZ + q.z); r.b.rotation.y = q.yaw; const e = kep(1 - r.h * .1, .5, 1); r.b.scale.set((hai ? .85 : 1.35) * e, 1, 2.2 * e);
      if (r.v > 5 && !r.bay && now > (r.bt || 0)) { r.bt = now + (r.nhanh > 0 ? .05 : d.nuoc ? .09 : d.chan ? .13 : .3); bui(r, 1, r.nhanh > 0 ? '#ffd23f' : BUI); }
    };
    const ngoi = (a, seat, dang, now) => { if (!a) return; const r = a.root, gg = toi.c.g; r.position.set(seat[0], seat[1], seat[2]).applyMatrix4(gg.matrix); r.rotation.order = 'YXZ'; r.rotation.set(gg.rotation.x, gg.rotation.y, gg.rotation.z); if (dang) { a.pose('sit', now); a.rig.armL.rotation.z = 2.5 + Math.sin(now * 12) * .2; a.rig.armR.rotation.z = -2.5 - Math.sin(now * 12) * .2; a.rig.armL.rotation.x = a.rig.armR.rotation.x = 0; } else a.pose('sit', now); C.mu.chan(a, !!hai); };

    const tick = (now, dt0) => {
      const dt = Math.min(.05, dt0 || .016);
      if (mo) {
        // bé
        const e = xong ? 0 : huong(); let muon = e; roi = e ? now : roi; if (!e && !xong && (bean || now - roi > 1.2)) {                         // bé buông tay: xe tự lách về phía sao, Bum thì nhẹ và chậm hơn
          let g0 = null, gd = 17; for (const a of SAO) if (!a.an) { const t = mod(a.s - toi.s, S.L); if (t > 1 && t < gd) { gd = t; g0 = a; } } const cd = bean ? .55 : .3; if (g0 || !bean) muon = kep(((g0 ? g0.u : 0) - toi.u) * (bean ? .35 : .2), -cd, cd); } if (xong) muon = kep(-toi.u * .3, -.5, .5);
        toi.lai += (muon - toi.lai) * Math.min(1, dt * 9); toi.u += toi.lai * (bean ? 7.5 : 9.5) * (toi.bay ? .6 : 1) * dt; const M = d.w / 2 - 1.05; if (Math.abs(toi.u) > M) { toi.u = kep(toi.u, -M, M); toi.lai *= .6; }
        const dich = xong ? Math.max(5, V0 * .4) : V0 * (toi.nhanh > 0 ? 1.5 : toi.cham > 0 ? .55 : 1); toi.v += (dich - toi.v) * (1 - Math.exp(-dt * (toi.v > dich ? 3.2 : 2.2))); buoc(toi, dt);
        L.classList.toggle('on', e < 0); R.classList.toggle('on', e > 0);
        // các bạn: chạy quanh quẩn gần bé, bé ăn nhiều sao sẽ vượt lên; không bám ngay sau lưng bé vì sẽ che máy quay
        const phan = kep(toi.s / DICH, 0, 1); ban.forEach((r, i) => {
          let them = [bean ? 2 : 7, 1, -4][i] + Math.sin(now * .5 + r.pha) * 5 - an * (bean ? .5 : .28) - phan * (bean ? 9 : 2); if (them < -2.6 && them > -14) them = them > -7 ? -2.2 : -14.5; const lech = toi.s + them - r.s, vt = kep(V0 + lech * .5, V0 * .62, V0 * 1.3); r.v += (vt * (r.cham > 0 ? .7 : 1) - r.v) * (1 - Math.exp(-dt * 2)); buoc(r, dt);
          if (now > r.doi) { r.doi = now + 1.6 + Math.random() * 2.4; r.muc = (Math.random() * 2 - 1) * (d.w / 2 - 2); } r.lai += (kep((r.muc - r.u) * .5, -.6, .6) - r.lai) * Math.min(1, dt * 5); r.u = kep(r.u + r.lai * 6 * dt, 1.1 - d.w / 2, d.w / 2 - 1.1);
        });
        for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) { const a = all[i], b = all[j], x = a.u - b.u; if (Math.abs(a.s - b.s) < 3.4 && Math.abs(x) < 1.9 && Math.abs(a.h - b.h) < 1.6) { const f = (x >= 0 ? 1 : -1) * (1.9 - Math.abs(x)) * Math.min(1, dt * 8); if (i) a.u += f; else a.u += f * .35; b.u -= f; b.muc = kep(b.u - Math.sign(f) * 2, -4, 4); } }
        // sao, bóng
        const q = mod(toi.s, S.L); if (!xong) SAO.forEach(a => { if (a.an) return; const t = mod(q - a.s + S.L / 2, S.L) - S.L / 2; if (Math.abs(t) < 1.7 && Math.abs(a.u - toi.u) < (bean ? 2.3 : 1.7) && toi.h < 2.6) { a.an = 1; an++; G.sfx('star'); hat(a.x, a.y, a.z, '#ffe14d', 4); $('.s').textContent = an; if (sac < 5) { sac++; veSac(); } if (sac >= 5 && bean) bat(); } });
        for (const b of BONG) { if (!b.di) for (const r of all) { const t = mod(r.s - b.s + S.L / 2, S.L) - S.L / 2; if (Math.abs(t) < 2.2 && Math.abs(r.u - b.u) < 1.8 && r.h < 1.6) { b.di = 1; b.vy = 8; b.vs = r.v * 1.15 + 3; b.vu = (b.u >= r.u ? 1 : -1) * 7; if (r === toi) { G.sfx('pop'); if (G.BK) G.BK.note(240, .3, 'sine', .25, 520); } break; } } if (b.di) { b.ds += b.vs * dt; b.u += b.vu * dt; b.y += b.vy * dt; b.vy -= 20 * dt; if (b.y < 0) { b.y = 0; b.vy *= -.62; } b.vs *= Math.exp(-dt * .9); b.vu *= Math.exp(-dt * .7); } }
        const vg = Math.floor(Math.max(0, toi.s) / S.L); if (vg !== vong) { vong = vg; SAO.forEach(a => { a.an = 0; }); BONG.forEach(b => { b.di = b.y = b.ds = 0; b.u = b.u0; }); if (vong === VONG - 1) { G.sfx('win'); m.say(noi('cuoi')).catch(() => {}); } }
        const hg = xong ? hang : 1 + ban.filter(r => r.s > toi.s).length, h = `${['🥇', '🥈', '🥉', '🏁'][hg - 1]}|${Math.min(VONG < 1 ? 1 : VONG, vong + 1)}/${Math.ceil(VONG)}`; if (h !== hien) { hien = h; const [a, b] = h.split('|'); $('.h').textContent = a; $('.v').textContent = b; }
        if (!xong && toi.s >= DICH) { xong = true; hang = 1 + ban.filter(r => r.s > toi.s).length; tatTay(); G.sfx('win'); C.duaXong && C.duaXong(); }
      }
      keu.to(toi.v, G.isSpeaking());
      for (const r of all) dat(r, now, dt); const def = C.cars[d.xe]; ngoi(hero, def.seat, xong, now); ngoi(pal, def.seat2, xong || toi.bay, now + .4);
      SAO.forEach((a, i) => { D3.position.set(a.x, a.y + Math.sin(now * 3 + i) * .14, a.z); D3.rotation.set(0, now * 2.4 + i * .5, 0); D3.scale.setScalar(a.an ? .001 : 1); D3.updateMatrix(); saoM.setMatrixAt(i, D3.matrix); }); saoM.instanceMatrix.needsUpdate = true;
      for (const b of BONG) { const q = tai(S, b.s + b.ds, b.u, o2); b.h.position.set(OX + q.x, q.y + 1 + b.y, OZ + q.z); b.h.rotation.x = b.ds * .5; b.h.rotation.y = now * .3; }
      HT.forEach((h, i) => { h.t += dt; const u = h.t / h.l; if (u < 1) { h.x += h.a * dt; h.y += h.b * dt; h.z += h.c * dt; h.b -= 7 * dt; } D3.position.set(h.x, h.y, h.z); D3.rotation.set(0, i, 0); D3.scale.setScalar(u < 1 ? h.k * Math.sqrt(1 - u) : .0001); D3.updateMatrix(); hatM.setMatrixAt(i, D3.matrix); }); hatM.instanceMatrix.needsUpdate = true;
      for (const a of p.parts) a.tick && a.tick(a.g, now, dt); g.children.forEach(x => { x.visible = x.visible !== false; });
      ban.forEach((r, i) => { const q = tai(S, r.s, 0, o2); cham[i].setAttribute('cx', ui.X(q.x).toFixed(1)); cham[i].setAttribute('cy', ui.Z(q.z).toFixed(1)); }); { const q = tai(S, toi.s, 0, o2); cham[3].setAttribute('cx', ui.X(q.x).toFixed(1)); cham[3].setAttribute('cy', ui.Z(q.z).toFixed(1)); }
      // máy quay đuổi theo sau xe, nhìn xa về phía trước một chút
      const a = tai(S, toi.s + 5, 0, o2).yaw, q = toi.c.g.position; if (cam.yaw == null) cam.yaw = a + PI; cam.yaw += wrap(a + PI - cam.yaw) * Math.min(1, dt * 3.6); if (xong) phao = Math.min(1, phao + dt / 2.6); const vw = C.view, yaw = cam.yaw + cam.quay + phao * 2.5, dist = cam.xa + (toi.nhanh > 0 ? 2.2 : 0) - phao * 3, n = 3.4 * (1 - phao) * (1 - Math.abs(cam.quay) / PI);
      cam.d = (cam.d || dist) + (dist - (cam.d || dist)) * Math.min(1, dt * 3); const x = q.x - Math.sin(cam.yaw) * n, z = q.z - Math.cos(cam.yaw) * n, yy = q.y - toi.h * .55 + 1.7; vw.x = x; vw.z = z; vw.y = yy; vw.yaw = yaw; vw.dist = cam.d; vw.pitch = bean ? .43 : .4; C.shot({ x, z, y: yy, yaw, dist: cam.d, pitch: vw.pitch });
    };
    W.ticks.add(tick); bo.push(() => W.ticks.delete(tick)); C.duaDang = { toi, ban, S, get xong() { return xong; }, huong: v => { giu.clear(); if (v) giu.set(-1, v > 0 ? innerWidth : 0); }, bat }; bo.push(() => { C.duaDang = null; });

    // ---------- diễn biến
    cam.quay = 2.45; await m.nap(120); man.classList.add('out'); setTimeout(() => man.remove(), 450);
    const noi1 = m.say(noi(k)); noi1.catch(() => {}); await m.nap(900); await m.tween(1900, u => { cam.quay = 2.45 * (1 - u); }); await noi1;
    if (!chay.day || chay.day !== G.KID) { chay.day = G.KID; L.classList.add('nhac'); R.classList.add('nhac'); await m.say(noi('lai')); L.classList.remove('nhac'); R.classList.remove('nhac'); }
    await m.nap(500); denDo.visible = false; denXanh.visible = true; if (G.BK) G.BK.note(880, .6, 'square', .1); mo = true; m.say(noi('xanh')).catch(() => {});
    await m.guard(new Promise(res => { const t = () => { if (xong) { W.ticks.delete(t); res(); } }; W.ticks.add(t); m.clean(() => { W.ticks.delete(t); res(); }); }));
    for (let i = 0; i < 3; i++) setTimeout(() => C.on && G.burst(innerWidth * (.3 + i * .2), innerHeight * .35), i * 350);
    await Promise.all([m.say(noi(hang === 1 ? 'nhat' : hang === 2 ? 'nhi' : 'ba')), m.nap(3000)]);
    const s = so(); s.cup[k] = (s.cup[k] || 0) + 1; if (hang === 1) s.nhat = (s.nhat || 0) + 1; G.LS.set('city_dua', s);
    const m2 = G.el('div', 'CT-fade'); C.el.appendChild(m2); m.clean(() => { m2.classList.add('out'); setTimeout(() => m2.remove(), 450); }); await m.nap(300); while (bo.length) try { bo.pop()(); } catch (e) { console.warn('CITY dua', e); } C.shot(null); await m.nap(60); m2.classList.add('out');
    return hang;
  }
  C.dua = { chay, DUA, LOAI, so, mauXe, dungXe, MAU0, loi: k => [LOI[k], ...(k ? [LOI.lai, LOI.xanh, LOI.cuoi, LOI.nhat, LOI.nhi, LOI.ba] : [])].flat().filter(Boolean), cong, tai };
})();


// Nhiệm vụ "Máy Đổi Chữ và heo khổng lồ" (amcuoi): các từ cùng đuôi (cat, hat, bat). Đổi một chữ trên máy thì con vật, đồ vật đổi theo ngay trước mắt.
// Gà Trống nghịch ngợm mổ nhầm chữ: pig thành big nên heo to bằng cái nhà, hen thành ten nên một cô gà hoá mười cô gà.
(function () {
  const C = G.CITY, EN = C.EN, PI = Math.PI, INK = '#2b2140', WHITE = '#fffaf0', any = (a, n) => G.shuffle([...a]).slice(0, n), one = a => any(a, 1)[0], quiet = x => { Promise.resolve(x).catch(() => {}); };
  const SND = { b: 'buh', c: 'kuh', d: 'duh', f: 'ffff', h: 'huh', j: 'juh', m: 'mmm', n: 'nnn', p: 'puh', r: 'rrr', t: 'tuh', v: 'vvv', w: 'wuh', e: 'eh', a: 'aa', g: 'guh', i: 'ih', o: 'aw', s: 'ssss', u: 'uh' }, S = c => EN(SND[c]);

  // ---------- hình khối của từng từ: đứng trên y = 0, cao chừng 2, mặt quay về +z
  const eyes = (p, y, z, d = .2, r = .1) => { for (const s of [-1, 1]) { p.ball(s * d, y, z, r, INK, { seg: 8 }); p.ball(s * d + r * .3, y + r * .4, z + r * .75, r * .36, '#ffffff', { seg: 5, flat: 1 }); } };
  const pet = (p, c, o = {}) => {
    for (const x of [-.3, .3]) for (const z of [-.5, .28]) p.cyl(x, 0, z, .16, .5, o.leg || c, { seg: 8 });
    p.ball(0, .78, -.12, .56, c, { sz: 1.3, seg: 14 }); p.ball(0, 1.42, .42, .58, c, { seg: 14 }); p.ball(0, 1.24, .86, .25, o.muz || '#fff3df', { sz: .7, sy: .75, seg: 10 }); p.ball(0, 1.36, 1.04, .085, o.nose || INK, { seg: 7 }); eyes(p, 1.54, .9);
    for (const s of [-1, 1]) p.ball(s * .4, 1.28, .78, .1, '#ff9fb2', { seg: 7, sz: .5 });
  };
  const tri = (p, c, h, inn = '#ff9fb8') => { for (const s of [-1, 1]) { p.cone(s * .34, 1.78, .36, .23, h, c, { seg: 5, rz: -s * .22 }); p.cone(s * .34, 1.8, .45, .12, h * .68, inn, { seg: 5, rz: -s * .22 }); } };
  const henOf = (p, c = '#ffffff', roo) => {
    const wing = roo ? '#d9542b' : '#f0dcc0';
    for (const s of [-1, 1]) { p.cyl(s * .2, 0, .02, .055, .42, '#ff9a2e', { seg: 5 }); p.box(s * .2, 0, .12, .24, .06, .34, '#ff9a2e'); p.ball(s * .58, .9, -.08, .19, wing, { seg: 9, sy: 1.6, sz: 2.5 }); }
    p.ball(0, .85, 0, .62, c, { sz: 1.2, seg: 12 }); p.ball(0, 1.28, .32, .36, c, { seg: 10, sy: 1.35 }); p.ball(0, 1.66, .4, .36, c, { seg: 12 }); p.cone(0, 1.6, .7, .13, .34, '#ff9a2e', { seg: 6, rx: PI / 2 }); p.ball(0, 1.38, .72, .1, '#f0344b', { seg: 6, sy: 1.5 }); eyes(p, 1.74, .68, .17, .075);
    for (let i = 0; i < 3; i++) p.ball(0, 2.04 - Math.abs(i - 1) * .06 + (roo ? .06 : 0), .56 - i * .18, roo ? .12 : .09, '#f0344b', { seg: 7, sy: 1.7, sz: 1.6 });
    if (roo) ['#2f7f8f', '#3fa36b', '#3f6fd8', '#ffb52e', '#d9542b'].forEach((k, i) => p.ball((i - 2) * .16, 1.28 + (2 - Math.abs(i - 2)) * .18, -.86, .17, k, { seg: 7, sy: 3.2, sz: 1.1, rx: -.55, rz: -(i - 2) * .22 })); else p.ball(0, 1.18, -.72, .3, c, { seg: 8, sy: 1.3, rx: -.5 });
  };
  const roo = p => henOf(p, '#ffb347', true);
  const plush = (p, c, w, h, band) => { p.at(0, .12, 0, 0, q => { q.box(0, 0, 0, w, h, .16, c, { rx: -.3 }); band(q); }); };
  const W = {
    cat: p => { pet(p, '#ffb04d', { nose: '#ff6f8a' }); tri(p, '#ffb04d', .52); for (const s of [-1, 1]) for (const k of [0, 1]) p.box(s * .44, 1.2 + k * .11, .88, .42, .028, .028, INK, { rz: s * (k ? .12 : -.08) }); for (let i = 0; i < 5; i++) p.ball(.1 + i * .05, .95 + i * .2, -.9 - Math.sin(i * .8) * .16, .13, i > 3 ? '#fff3df' : '#ffb04d', { seg: 7 }); for (const x of [-.14, 0, .14]) p.box(x, 1.84, .7, .07, .18, .08, '#d97a1e', { rx: -.8 }); },
    hat: p => { p.cyl(0, .15, 0, 1.25, .14, '#7a5fc0', { seg: 24 }); p.cyl(0, .26, 0, .74, 1.45, '#8f72da', { seg: 22, r2: .82 }); p.cyl(0, .3, 0, .78, .34, '#ffd23f', { seg: 22 }); p.ball(.5, .5, .66, .2, '#ff7aa2', { seg: 8 }); for (let i = 0; i < 5; i++) p.ball(.5 + Math.cos(i * 1.257) * .24, .5 + Math.sin(i * 1.257) * .24, .7, .14, '#ffffff', { seg: 6, sz: .6 }); p.ball(.5, .5, .82, .12, '#ffb52e', { seg: 7 }); },
    bat: p => { const c = '#7a68a8', d = '#5a4a86'; for (const s of [-1, 1]) { [[.62, 1.3, .52, .1], [1.1, 1.42, .5, .35], [1.5, 1.58, .36, .6]].forEach(([x, y, r, a]) => p.ball(s * x, y, -.08, r, d, { seg: 9, sy: .85, sz: .16, rz: s * a })); for (const x of [.62, 1.08, 1.5]) p.cone(s * x, .98 + (x - .6) * .3, -.08, .24, .5, d, { seg: 4, rx: PI }); p.cone(s * .3, 1.95, .1, .2, .62, c, { seg: 6, rz: -s * .2 }); p.cone(s * .3, 1.98, .19, .1, .42, '#ff9fb8', { seg: 5, rz: -s * .2 }); p.cone(s * .1, 1.16, .56, .055, .16, '#ffffff', { seg: 5, rx: PI }); p.ball(s * .18, .42, .1, .13, '#ffb3c4', { seg: 6 }); } p.ball(0, .95, 0, .5, c, { seg: 12, sy: 1.1 }); p.ball(0, .9, .22, .34, '#c9bce8', { seg: 10, sz: .8 }); p.ball(0, 1.55, .1, .52, c, { seg: 14 }); eyes(p, 1.62, .55, .2, .12); p.ball(0, 1.42, .6, .08, '#ff9fb8', { seg: 6 }); p.box(0, 1.24, .57, .3, .04, .05, INK); },
    rat: p => { pet(p, '#a4a0b6', { nose: '#ff6f8a', muz: '#dedaea' }); for (const s of [-1, 1]) { p.ball(s * .5, 1.86, .3, .34, '#a4a0b6', { sz: .32, seg: 12 }); p.ball(s * .5, 1.86, .39, .23, '#ff9fb8', { sz: .28, seg: 10 }); } p.box(0, .98, .98, .18, .17, .05, '#ffffff'); for (let i = 0; i < 9; i++) p.ball(.12 + i * .13, .6 + Math.sin(i * .75) * .24, -.85 - i * .05, .085, '#ff9fb8', { seg: 6 }); },
    mat: p => plush(p, '#4fae7d', 2.7, 1.7, q => { for (const [w, h, c, z] of [[2.35, 1.35, '#ffe08a', .06], [2.05, 1.05, '#4fae7d', .1]]) q.box(0, .17, z - .05, w, h, .1, c, { rx: -.3 }); for (const s of [-1, 1]) q.ball(s * .42, 1, -.2, .13, INK, { seg: 7 }); for (let i = -3; i <= 3; i++) q.ball(i * .13, .52 + i * i * .022, .0, .07, INK, { seg: 5 }); for (let i = 0; i < 12; i++) for (const s of [-1, 1]) q.box(s * 1.42, .1 + i * .13, .02 - i * .04, .2, .07, .07, WHITE); }),
    hen: p => henOf(p),
    pig: p => { pet(p, '#ffa9bd', { muz: '#ff86a2', nose: '#ff86a2' }); tri(p, '#ff8fab', .34, '#ffc4d2'); for (const s of [-1, 1]) p.ball(s * .09, 1.26, 1.05, .05, '#a8434f', { seg: 6 }); p.ring(0, .95, -.9, .15, .055, '#ff86a2', { seg: 10 }); },
    wig: p => { const c = ['#ff7f2e', '#ff9a3d', '#ffb052']; p.ball(0, .95, -.1, .72, c[0], { seg: 12 }); for (let i = 0; i < 22; i++) { const a = i * 2.4, y = .35 + i * .068, r = Math.sqrt(Math.max(.05, 1 - ((y - .85) / 1.1) ** 2)) * .85; if (Math.cos(a) > .55 && y < 1.15) continue; p.ball(Math.sin(a) * r, y, Math.cos(a) * r - .1, .34, c[i % 3], { seg: 8 }); } p.ball(0, 1.75, -.1, .42, c[1], { seg: 9 }); for (const s of [-1, 1]) p.cone(s * .02 + s * .3, 1.55, .72, .2, .46, '#ff5d9e', { seg: 7, rz: s * PI / 2 }); p.ball(0, 1.55, .74, .15, '#ffd23f', { seg: 7 }); },
    bug: p => { p.ball(0, .72, -.1, .85, '#f0344b', { seg: 16, sy: .78 }); p.box(0, .75, .02, .07, .67, 1.2, INK); for (const s of [-1, 1]) { for (const [x, y, z] of [[.42, 1.2, .1], [.62, .85, .35], [.34, 1.22, -.5], [.72, .82, -.25]]) p.ball(s * x, y, z, .15, INK, { seg: 7, sz: .9 }); for (const z of [-.45, 0, .4]) p.cyl(s * .75, 0, z, .07, .5, INK, { seg: 5, rz: s * .4 }); p.cyl(s * .2, 1.12, .85, .035, .5, INK, { seg: 5, rz: -s * .4 }); p.ball(s * .4, 1.62, .85, .09, INK, { seg: 6 }); p.ball(s * .2, .95, 1.12, .16, '#ffffff', { seg: 9 }); p.ball(s * .19, .96, 1.25, .08, INK, { seg: 7 }); p.ball(s * .34, .72, 1.08, .09, '#ff9fb2', { seg: 6 }); } p.ball(0, .82, .78, .46, '#3b3158', { seg: 12 }); p.ball(0, .66, 1.2, .07, '#ff9fb2', { seg: 6, sy: .6 }); },
    rug: p => plush(p, '#e8557f', 2.9, 1.9, q => { q.box(0, .16, .04, 2.5, 1.56, .1, '#ffd97a', { rx: -.3 }); q.box(0, .32, .07, 2.15, 1.2, .1, '#5a9fe8', { rx: -.3 }); for (const [x, s, c] of [[-.72, .5, '#ffffff'], [0, .72, '#ffd23f'], [.72, .5, '#ffffff']]) { q.box(x, .95 - s / 2, -.05, s, s, .1, c, { rx: -.3, rz: PI / 4 }); q.box(x, .95 - s / 4, .01, s / 2, s / 2, .1, '#e8557f', { rx: -.3, rz: PI / 4 }); } for (let i = 0; i < 13; i++) for (const s of [-1, 1]) q.ball(s * 1.52, .12 + i * .14, .03 - i * .043, .085, i % 2 ? '#ffd23f' : WHITE, { seg: 5 }); }),
    mug: p => { p.cyl(0, .08, 0, .72, 1.35, '#ff7a6b', { r2: .8, seg: 20 }); p.cyl(0, 1.42, 0, .84, .08, '#ffffff', { seg: 20 }); p.cyl(0, 1.44, 0, .68, .08, '#7a4a2b', { seg: 18, flat: 1 }); p.ring(.98, .75, 0, .4, .13, '#ff7a6b', { seg: 14 }); for (const s of [-1, 1]) p.ball(s * .15, .95, .74, .21, '#ffffff', { seg: 8, sz: .35 }); p.cone(0, .5, .74, .3, .42, '#ffffff', { seg: 4, rx: PI, sz: .3 }); p.part(0, 1.6, 0, q => { for (let i = 0; i < 3; i++) q.ball((i - 1) * .3, .2 + (i % 2) * .22, 0, .14, '#ffffff', { seg: 7, sy: 1.7 }); }, (g, t) => { g.position.y = 1.62 + Math.sin(t * 3) * .1; }); },
    jug: p => { p.cyl(0, .06, 0, .6, .7, '#6cc4f5', { r2: .86, seg: 18 }); p.cyl(0, .76, 0, .86, .62, '#6cc4f5', { r2: .5, seg: 18 }); p.cyl(0, 1.38, 0, .5, .45, '#d6f1ff', { r2: .68, seg: 18 }); p.cyl(0, 1.78, 0, .72, .1, '#ffffff', { seg: 18 }); p.cone(-.66, 1.7, 0, .3, .5, '#d6f1ff', { seg: 6, rz: PI * .68 }); p.ring(.86, 1.12, 0, .5, .12, '#3f7fd0', { seg: 14 }); for (let i = 0; i < 3; i++) p.ball((i - 1) * .4, .72, .8 - Math.abs(i - 1) * .12, .17, '#ffffff', { seg: 8, sy: 1.25, sz: .4 }); },
    dog: p => { pet(p, '#c98a4b'); for (const s of [-1, 1]) p.ball(s * .6, 1.38, .36, .22, '#7a4a2b', { sy: 2.1, seg: 9 }); p.ball(.24, 1.56, .84, .22, '#7a4a2b', { seg: 8, sz: .4 }); eyes(p, 1.56, .95, .2, .1); p.box(0, .92, 1, .18, .24, .07, '#ff6f8a'); p.ring(0, 1, .28, .42, .07, '#f0344b', { rx: PI / 2, seg: 14 }); p.ball(0, 1.12, -.9, .12, '#7a4a2b', { sy: 3, seg: 7, rx: -.4 }); },
    pan: p => p.at(0, .15, 0, 0, q => { q.cyl(0, .95, -.12, .95, .24, '#3b4356', { rx: PI / 2, seg: 24 }); q.cyl(0, .95, 0, .8, .16, '#566078', { rx: PI / 2, seg: 24, flat: 1 }); q.box(1.45, 1.55, -.02, 1.35, .24, .2, '#c9603f', { rz: .7 }); for (const [x, y, r] of [[-.12, 0, .42], [.2, .2, .3], [-.3, -.22, .3], [.18, -.24, .3]]) q.cyl(x - .02, .95 + y, .12, r, .1, '#ffffff', { rx: PI / 2, seg: 14, flat: 1 }); q.ball(-.05, .97, .24, .22, '#ffc02e', { seg: 10, sz: .55 }); }),
    fan: p => { p.cyl(0, 0, 0, .72, .16, '#3f9e97', { seg: 18 }); p.cyl(0, .14, 0, .1, .75, '#fffaf0', { seg: 8 }); p.cyl(0, 1.35, -.28, .22, .4, '#3f9e97', { rx: PI / 2, seg: 12 }); p.ring(0, 1.35, .1, .92, .07, '#3f9e97', { seg: 26 }); p.ring(0, 1.35, .3, .55, .03, '#3f9e97', { seg: 20 }); p.box(0, .45, .3, .035, 1.8, .035, '#3f9e97'); p.box(0, 1.335, .3, 1.8, .035, .035, '#3f9e97'); p.part(0, 1.35, .1, q => { for (let i = 0; i < 4; i++) { const a = i * PI / 2; q.ball(Math.cos(a) * .42, Math.sin(a) * .42, 0, .42, ['#ff7a6b', '#ffd23f', '#6cb8ff', '#ff9fc4'][i], { seg: 9, sy: .55, sz: .14, rz: a + .3 }); } q.ball(0, 0, .12, .17, WHITE, { seg: 9 }); }, (g, t) => { g.rotation.z = t * 5; }); },
    can: p => { p.cyl(0, .05, 0, .72, 1.75, '#cfd8e6', { seg: 22 }); p.cyl(0, .28, 0, .745, 1.28, '#f0344b', { seg: 22 }); for (const y of [.02, 1.72]) p.cyl(0, y, 0, .78, .12, '#a9b6c9', { seg: 22 }); p.cyl(0, 1.8, 0, .64, .06, '#e6ecf5', { seg: 20 }); p.ball(0, .9, .7, .42, '#fff3df', { seg: 12, sz: .25 }); p.ball(0, .86, .78, .3, '#ff6b3d', { seg: 10, sz: .4 }); for (const s of [-1, 0, 1]) p.ball(s * .12, 1.13, .84, .1, '#4aa84e', { seg: 5, sy: .5 }); p.ring(.2, 1.9, .1, .17, .045, '#8f9db3', { rx: 1.1, seg: 10 }); },
    van: p => p.at(0, 0, 0, .55, q => { q.soft(0, .35, -.25, 1.6, 1.5, 2.2, '#5fb8f3', { b: .18 }); q.soft(0, .35, .85, 1.6, .85, .95, '#5fb8f3', { b: .16 }); q.box(0, 1.14, .83, 1.3, .52, .1, '#d6f4ff', { rx: -.35 }); q.box(0, .62, -.2, 1.66, .16, 2.1, '#fffaf0'); for (const s of [-1, 1]) { q.box(s * .81, 1.1, -.45, .06, .45, 1, '#d6f4ff'); q.ball(s * .55, .72, 1.32, .15, '#fff6c8', { seg: 8 }); for (const z of [-.75, .8]) { q.cyl(s * .82 - .12, .36, z, .36, .24, INK, { rz: -PI / 2, seg: 14 }); q.cyl(s * .82 - .14, .36, z, .17, .28, '#ffd23f', { rz: -PI / 2, seg: 9 }); } } q.box(0, .4, 1.33, 1.2, .14, .08, '#4b5d78'); }),
    pen: p => p.at(0, .15, 0, 0, q => { const a = -.42, at = u => [Math.sin(-a) * u - .35, Math.cos(a) * u]; const c = (u, r, h, k, o = {}) => { const [x, y] = at(u); q.cyl(x, y, 0, r, h, k, { rz: a, seg: 14, ...o }); }; q.cone(-.35 + .02, .42, 0, .22, .42, '#ffd23f', { seg: 12, rz: a + PI }); c(.4, .27, 1.05, '#5a7ff0'); c(1.4, .31, .16, '#ffd23f'); c(1.55, .3, .6, '#3f5fd0'); { const [x, y] = at(1.5); q.box(x + .1, y - .35, .3, .11, .9, .08, '#ffd23f', { rz: a }); } }),
    ten: p => { for (const [x, z, k] of [[-.75, .2, 0], [0, .35, 1], [.75, .2, 0], [-.4, -.5, 1], [.4, -.5, 0]]) p.at(x, 0, z, 0, q => henOf(q, k ? '#ffe9a8' : '#ffffff'), .5); },
    huh: p => { for (const [x, y, r] of [[0, .9, .8], [-.75, .75, .5], [.75, .75, .5], [.3, 1.45, .5], [-.35, 1.4, .48]]) p.ball(x, y, -.1, r, '#dfe6f5', { seg: 10 }); p.sign(0, .3, .85, '?', { w: 1.2, h: 1.4, bg: 'none', fg: '#7a5fc0', board: false }); },
  };
  const MIN = { mat: 1, rug: 1 };

  // ---------- kho từ
  const FAM = { at: ['cat', 'hat', 'bat', 'rat', 'mat'], ug: ['bug', 'rug', 'mug', 'jug'], an: ['pan', 'fan', 'can', 'van'], en: ['hen', 'pen', 'ten'], ig: ['pig', 'wig'] }, KEY = { at: 'cat', ug: 'bug', an: 'pan', en: 'hen' }, PICT = { at: '🐱', ug: '🐞', an: '🍳', en: '🐔' }, fam = w => w.slice(1);
  // máy: [từ đúng, từ bị mổ, chữ đầu, chữ cuối]
  const FIX = {
    1: [['cat', 'hat', 'cb'], ['bug', 'mug', 'br'], ['van', 'pan', 'vc'], ['bat', 'cat', 'bh'], ['rat', 'mat', 'rc']],
    2: [['cat', 'mat', 'cbh'], ['bug', 'jug', 'bmr'], ['van', 'can', 'vfp'], ['rat', 'hat', 'rcb'], ['bat', 'rat', 'bmc'], ['pan', 'van', 'pcf']],
    3: [['fan', 'cat', 'fcp', 'nt'], ['pan', 'cat', 'pcf', 'nt'], ['bat', 'can', 'bcr', 'tn'], ['rat', 'fan', 'rcb', 'tn'], ['van', 'cat', 'vcp', 'nt']],
  };
  const GIFT = {
    1: [['hat', 'cat', 'hr'], ['rug', 'jug', 'rm'], ['fan', 'can', 'fp']],
    2: [['hat', 'bat', 'hcm'], ['rug', 'mug', 'rbj'], ['fan', 'pan', 'fvc']],
    3: [['hat', 'can', 'hcb', 'tn'], ['fan', 'bat', 'fpc', 'nt'], ['mat', 'pan', 'mcp', 'tn']],
  };
  const NEAR = { at: ['can', 'cap', 'hot', 'map', 'bag', 'van'], ug: ['bus', 'cup', 'bag', 'sun', 'mud', 'run'], an: ['cat', 'map', 'pen', 'fat', 'pin', 'cap'] };
  const MORE = ['fat', 'pat', 'ban', 'ran', 'man', 'vat'];   // từ thật bé có thể ghép ra ở mức 3, máy đọc lên nhưng không có hình
  const LETTERS = [...new Set([...Object.values(FIX), ...Object.values(GIFT)].flat().flatMap(a => [...a[2], ...(a[3] || '')])), 'p', 'w', 'd', 'h', 'e', 'n', 'a', 't', 'g', 'i', 'o', 's', 'u'];

  // ---------- lời
  const T = {
    go: 'Con chạy tới Máy Đổi Chữ nhé.', peck: 'Ò ó o! Gà Trống mổ nhầm chữ rồi!', back: 'Con đi vào chữ để đổi lại thành', back3: 'Con đổi cả chữ đầu lẫn chữ cuối, thành',
    now: 'Máy đang có từ', huh: 'Máy chưa có hình của từ này.', first: 'Mình cần âm đầu là', last: 'Mình cần âm cuối là',
    col: 'Con nhặt những thứ cùng đuôi với', col3: 'Con đọc chữ trên thùng, nhặt từ cùng đuôi với', same: 'Hai từ này cùng đuôi, nghe giống nhau ở cuối.', mine: 'Từ con chọn là', dif: 'Hai từ này khác đuôi nhau. Con nghe lại nhé.', itsLast: 'Âm cuối của nó là', itsMid: 'Âm giữa của nó là', colOk: 'Chỉ khác chữ đầu, còn đuôi giống hệt nhau!',
    big: 'Trời ơi! Heo to bằng cái nhà rồi!', small: 'Con đi vào chữ làm heo trở lại thành', small1: 'Con tìm từ làm heo trở lại thành', wig: 'Đó là bộ tóc giả. Heo vẫn còn to!', dig: 'Từ này nghĩa là đào đất. Heo vẫn còn to!', bigNo: 'Từ này nghĩa là to. Heo vẫn to như cũ!', smallOk: 'Phù! Heo nhỏ lại rồi.',
    sort: 'Con đưa từng món lên xe có cùng đuôi.', here: 'Xe này chở từ cùng đuôi với', want: 'Nó cùng đuôi với',
    school: 'Con bế cô gà mái tới trường, tặng thầy nhé.', ten: 'Ôi, một cô gà hoá thành mười cô gà!', spell: 'Con xếp lại từng chữ của từ', tenNo: 'Chữ này thì lại thành', no: 'Chữ con chọn đọc là', henOk: 'Hay quá! Chỉ còn một cô gà thôi.',
    sorry: 'Tớ xin lỗi! Tớ chỉ muốn có một món quà.', g_hat: 'Nắng làm tớ chói mắt quá!', g_rug: 'Tớ muốn có chỗ nằm thật êm!', g_mat: 'Tớ muốn có chỗ nằm thật êm!', g_fan: 'Tớ nóng quá! Tớ muốn có gió mát.', give: 'Con đổi chữ để tặng bạn', give3: 'Con đổi chữ đầu và chữ cuối thành món quà bạn cần.',
    f_hat: 'Ơ kìa, cái mũ biết đi! Gà Trống đâu rồi?', f_fan: 'Quạt mạnh quá, Gà Trống bay lên trời rồi!', f_rug: 'Ơ kìa, tấm thảm này biết bay!', f_mat: 'Ơ kìa, tấm thảm này biết bay!',
  };
  const story = h => [`${h} ơi, Gà Trống nghịch hỏng Máy Đổi Chữ rồi!`, 'Con làm thợ sửa chữ giúp bác nhé?'], end = 'Cám ơn thợ sửa chữ! Gà Trống hứa không mổ chữ nữa.';

  // ---------- nhãn: chữ đầu nền vàng, đuôi nền xanh, giống hệt ô chữ trên máy
  const word = (w, hide) => `<span style="white-space:nowrap;letter-spacing:1px"><b style="color:#e0522f">${hide ? '?' : w[0]}</b><b style="color:#2a8a4a">${w.slice(1)}</b></span>`, plain = w => `<span>${w}</span>`;

  // ---------- Máy Đổi Chữ: xe rơm có ba ô chữ, bánh răng quay, ống khói, đồ vật hiện ra trên nóc
  const TOP = 3.55, machine = p => {
    p.box(0, .55, 0, 8, .35, 2.5, '#8a5a34'); p.soft(0, .85, 0, 7.8, 2.55, 2.1, '#ef6351', { b: .22 }); p.box(0, 3.3, 0, 8.2, .25, 2.5, '#ffd23f'); p.box(0, 1, 1.03, 7.2, 2.2, .1, '#b93f33', { flat: 1 });
    for (const x of [-2.7, 2.7]) for (const z of [1.25, -1.25]) { p.cyl(x, .55, z - .12, .55, .26, '#5b4a3a', { rx: PI / 2, seg: 16 }); p.cyl(x, .55, z - .14, .26, .32, '#ffd23f', { rx: PI / 2, seg: 10 }); }
    for (const s of [-1, 1]) { p.cyl(s * 3.6, 3.5, -.6, .28, 1.3, '#566b95', { seg: 10 }); p.cyl(s * 3.6, 4.75, -.6, .42, .25, '#46b3aa', { seg: 12 }); p.part(s * 4.05, 2.1, .5, q => { q.cyl(0, 0, -.12, .62, .26, '#46b3aa', { rx: PI / 2, seg: 14 }); for (let i = 0; i < 8; i++) q.box(Math.cos(i * PI / 4) * .7, Math.sin(i * PI / 4) * .7 - .12, 0, .24, .24, .24, '#46b3aa'); q.ball(0, 0, .16, .2, '#ffd23f', { seg: 8 }); }, (g, t) => { g.rotation.z = s * t * 1.4; }); }
    p.cyl(0, 3.52, 0, 1.6, .1, '#fff3c4', { seg: 24 });
  };
  const wagon = p => { p.box(0, .55, 0, 8.6, .3, 2.4, '#c98a4b'); for (const s of [-1, 1]) { p.box(0, .85, s * 1.15, 8.6, .4, .14, '#a86f38'); p.box(s * 4.25, .85, 0, .14, .7, 2.4, '#a86f38'); for (const x of [-2.8, 2.8]) { p.cyl(x, .5, s * 1.32 - .1, .5, .2, '#5b4a3a', { rx: PI / 2, seg: 14 }); p.cyl(x, .5, s * 1.32 - .13, .22, .28, '#ffd23f', { rx: PI / 2, seg: 9 }); } } for (let i = 0; i < 9; i++) p.ball(-3.7 + i * .92, .98, (i % 2) * .5 - .25, .62, i % 2 ? '#f5cf62' : '#ffdf8a', { seg: 8, sy: .42 }); };
  const cart = c => p => p.at(0, 0, -2.9, 0, q => { q.box(0, .5, 0, 4.6, .28, 2, c); for (const s of [-1, 1]) { q.box(0, .78, s * .95, 4.6, .34, .14, WHITE); q.cyl(s * 1.4, .45, 1.02, .45, .18, '#5b4a3a', { rx: PI / 2, seg: 14 }); q.cyl(s * 1.4, .45, 1.08, .2, .18, '#ffd23f', { rx: PI / 2, seg: 9 }); } for (let i = 0; i < 5; i++) q.ball(-1.7 + i * .85, .86, 0, .55, i % 2 ? '#f5cf62' : '#ffdf8a', { seg: 7, sy: .36 }); });
  const crate = p => { for (let i = 0; i < 3; i++) p.box(0, i * .44, 0, 1.7, .4, 1.2, i % 2 ? '#c98f57' : '#dda566'); for (const s of [-1, 1]) p.box(s * .72, 0, 0, .18, 1.36, 1.3, '#8a5a34'); };

  async function steps(m, lv) {
    const F = C.place('farm'), Q = C.place('school'), P = C.player, L1 = lv === 1, scene = s => { if (!P.frozen) C.freeze(true); m.shot({ yaw: 0, pitch: .3, ...s }); }, free = () => { m.shot(null); while (P.frozen) C.freeze(false); };
    const puff = (x, y, z, n = 7) => { for (let i = 0; i < n; i++) { const a = i / n * 2 * PI, q = m.prop(p => p.ball(0, 0, 0, .34, i % 2 ? '#ffffff' : '#ffe9a8', { seg: 7 }), x, y, z, { shadow: false }); quiet((async () => { await m.tween(480, u => { q.g.position.set(x + Math.cos(a) * u * 1.7, y + .14 + Math.sin(a) * u * 1.2, z + .5); q.g.scale.setScalar(1.05 - u); }); q.remove(); })()); } };
    // máy đứng ở (x, z); set(từ) đổi ô chữ và đồ vật trên nóc
    const build = (x, z, k = 1) => {
      const body = m.prop(machine, x, 0, z, { s: k, sr: 3 }), M = { x, z, w: '', body, tiles: [], thing: null };
      M.set = (w, o = {}) => {
        for (let i = 0; i < 3; i++) if (M.w[i] !== w[i]) { if (M.tiles[i]) M.tiles[i].remove(); M.tiles[i] = m.prop(p => { p.soft(0, 0, 0, 2.1, 2.1, .2, i ? '#b7ec9c' : '#ffd97a', { b: .09 }); p.sign(0, .05, .13, w[i], { w: 1.9, h: 2.0, bg: i ? '#eaffdf' : '#fff3c9', fg: i ? '#2a8a4a' : '#e0522f', board: false }); }, M.x + (i - 1) * 2.35 * k, 1.05 * k, M.z + 1.13 * k, { s: k, shadow: false }); if (!o.still) { const t = M.tiles[i]; quiet(m.tween(420, u => { t.g.rotation.x = (1 - u) * PI * 2; })); } }
        M.w = w; if (M.thing) M.thing.remove(); M.thing = null; if (o.bare) return;
        const s = (MIN[w] ? 1.15 : 1.3) * k, t = M.thing = m.prop(W[w] || W.huh, M.x, TOP * k, M.z, { shadow: false }); t.g.scale.setScalar(o.still ? s : .05); if (!o.still) { G.sfx('pop'); puff(M.x, TOP * k + 1.2, M.z); quiet(m.tween(480, u => { t.g.scale.setScalar(s * (.05 + .95 * u)); t.g.rotation.y = (1 - u) * 5; })); }
      };
      M.to = nx => { const d = nx - M.x; M.x = nx; for (const a of [body, ...M.tiles, M.thing]) if (a) quiet(a.move(a.x + d, a.y0 - .14, a.z, 700)); };
      M.remove = () => [body, ...M.tiles, M.thing].forEach(a => a && a.remove()); return M;
    };
    // Gà Trống nhảy tới, mổ ba cái
    const bird = m.prop(roo, F.x + 9, 0, F.z - 6, { sr: 1 });
    const hop = async (x, y, z, ry = 0, ms = 750, arc = 2.2) => { bird.g.rotation.y = ry; await bird.move(x, y, z, ms, arc); };
    const peck = async () => { await m.tween(800, u => { bird.g.rotation.x = Math.abs(Math.sin(u * PI * 3)) * .75; }); bird.g.rotation.x = 0; };

    // ---- cách chơi chính: bé đi vào chữ, máy đổi từ ngay
    const swap = async (M, [target, start, first, last = ''], o) => {
      const f = G.shuffle([...first]), l = G.shuffle([...last]), n = f.length + l.length, gap = n > 4 ? 4.2 : 5.2, put = (i, c) => { const w = i ? M.w.slice(0, 2) + c : c + M.w.slice(1); if (w === M.w) return; M.set(w); if (W[w] || MORE.includes(w)) quiet(G.say(EN(w))); };
      await m.make({ key: `${o.key}-${start}-${target}`, label: `Đổi ${start} thành ${target}`, okAt: n > 4 ? [-5.1, 5.2] : [7.9, 2.9], shot: { y: 3.1, z: -1.6, dist: 22, pitch: .37 },
        build: a => { [...f.map(c => [0, c]), ...l.map(c => [1, c])].forEach(([i, c], k) => a.pad((k - (n - 1) / 2) * gap + (l.length ? (i ? .7 : -.7) : 0), .4, `<span style="font-size:74px;line-height:.95;color:${i ? '#2a8a4a' : '#e0522f'}">${c}</span>`, () => put(i, c), { color: i ? '#b7ec9c' : '#ffd97a', y: 1.35 })); },
        check: () => M.w === target || { w: M.w }, reset: () => M.set(start), wrong: () => { M.set(f.find(c => c !== target[0] && c !== start[0]) + start.slice(1)); },
        solve: async fast => { if (M.w[0] !== target[0]) { put(0, target[0]); if (!fast) await m.nap(1100); } if (M.w !== target) { put(1, target[2]); if (!fast) await m.nap(900); } },
        ask: o.ask, explain: r => m.say([...(W[r.w] || MORE.includes(r.w) ? [T.now, EN(r.w)] : [T.huh]), ...(r.w[0] !== target[0] ? [T.first, S(target[0])] : [T.last, S(target[2])])]), brief: () => m.say([EN(target), ...(start[0] !== target[0] ? [T.first, S(target[0])] : []), ...(start[2] !== target[2] ? [T.last, S(target[2])] : [])]), after: o.after });
    };

    // ================= 1. Gà Trống mổ chữ, con vật biến thành thứ khác
    const M = build(F.x, F.z - 7), q1 = one(FIX[lv]); M.set(q1[0], { still: true });
    await m.go({ x: F.x + 2, z: F.z + .5 }, { say: T.go, icon: '⚙️' });
    scene({ x: M.x, z: M.z + 1, y: 3, dist: 14.5 }); quiet(m.walk(F.x + 3.4, F.z + 1)); await hop(M.x - 2.4, TOP, M.z + .5, .5, 1000, 3); quiet(m.say(T.peck)); await peck(); M.set(q1[1]); await m.nap(1100); await m.say(EN(q1[1])); await hop(F.x - 11.5, 0, F.z - 5.4, .7);
    await swap(M, q1, { key: 'sua', ask: () => m.say([lv === 3 ? T.back3 : T.back, EN(q1[0])]), after: () => m.say(lv === 3 ? EN(q1[0]) : [EN(q1[1]), EN(q1[0]), T.same]) });

    // ================= 2. nhặt cả nhà cùng đuôi lên xe rơm
    {
      const e = fam(q1[0]) === 'at' ? one(['ug', 'an']) : 'at', key = KEY[e], good = any(FAM[e].filter(w => w !== key), L1 ? 2 : 3), others = Object.keys(FAM).filter(k => k !== e && k !== 'ig').flatMap(k => FAM[k].filter(w => w !== 'ten' && w !== 'mat')), bad = lv === 3 ? any(NEAR[e], 4) : any([...(L1 ? ['pig', 'dog', 'hen'] : [...others.filter(w => !(e === 'at' && w === 'rug')), 'pig'])], L1 ? 2 : 3);
      M.to(F.x - 7.6); const wg = m.prop(wagon, F.x + 3.2, 0, F.z - 7.5, { sr: 3 }), seat = i => [F.x + .2 + i * 2.1, 1.1, F.z - 7.5], on = [m.prop(W[key], ...seat(0), { s: .95, shadow: false })]; M.set(key);
      const spots = G.shuffle([[-9.8, 0], [-1.8, -2], [2.4, -3], [6.4, -2.5], [10, -.8], [-6.4, 2.7], [3.7, 2.6]]).map(([x, z]) => ({ x: F.x + x + Math.random() * .6 - .3, z: F.z + z + Math.random() * .5 }));
      await m.collect({ key: `duoi-${e}-${lv}`, label: `Nhặt từ cùng đuôi với ${key}`, spots, shot: { x: F.x, z: F.z - 1.6, y: 1.6, yaw: 0, dist: 23, pitch: .56 }, items: [...good.map(w => [w, true]), ...bad.map(w => [w, false])].map(([w, ok]) => ({ ok, w, build: lv === 3 ? crate : p => p.at(0, 0, 0, 0, W[w], .92), html: `<span style="font-size:46px">${L1 ? word(w) : plain(w)}</span>`, y: lv === 3 ? 1.7 : 2.4 })),
        ask: () => m.say([lv === 3 ? T.col3 : T.col, EN(key)]), explain: o => { const i = o.w[2] !== key[2] ? 2 : 1; return m.say([T.mine, EN(o.w), i > 1 ? T.itsLast : T.itsMid, S(o.w[i]), i > 1 ? T.last : T.mid, S(key[i])]); }, brief: o => m.say([EN(o.w), EN(key), T.dif]),
        found: async o => { const t = m.prop(W[o.w], P.x, 2.4, P.z, { s: .95, shadow: false }), i = on.push(t) - 1; await Promise.all([t.move(...seat(i), 750, 2.5), m.say(EN(o.w))]); }, after: T.colOk });
      wg.remove(); on.forEach(t => t.remove());
    }

    // ================= 3. pig thành big: heo to bằng cái nhà
    {
      const px = F.x + 2.2, pz = F.z - 8, BIG = 3.3; M.set('pig', { still: true, bare: true }); const pig = m.prop(W.pig, px, 0, pz, { sr: 2 });
      scene({ x: F.x - 1.6, z: pz + 1, y: 3.4, dist: 18, pitch: .22 }); quiet(m.walk(F.x + 5.6, F.z - 1)); await m.say(EN('pig')); await hop(M.x - 2.4, TOP, M.z + .5, .4, 800, 3); await peck(); M.set('big', { bare: true }); const cry = m.say(EN('big')); quiet(cry);
      G.sfx('pop'); await m.tween(1700, u => { pig.g.scale.setScalar(1 + (BIG - 1) * u + Math.sin(u * PI * 5) * .16 * (1 - u)); }); await cry; await m.say(T.big);
      const wig = []; const cs = L1 ? ['p', 'w'] : lv === 2 ? ['p', 'w', 'd'] : ['p', 'b', 'd', 'w'];
      M.set('?ig', { bare: true, still: true });
      await m.choose({ key: `heo-${lv}`, label: 'Đổi big thành pig', at: { x: F.x, z: F.z + 3.5 }, shot: { x: F.x, y: 3.4, z: F.z - 1, yaw: 0, dist: 22.5, pitch: .37 }, gap: L1 ? 8 : 0, options: cs.map(c => ({ ok: c === 'p', c, cls: 'item', y: 1.5, html: L1 ? word(c + 'ig') : `<span style="font-size:78px;line-height:1;color:#e0522f">${c}</span>` })),
        ask: () => m.say([L1 ? T.small1 : T.small, EN('pig')]),
        explain: async o => { if (o.c === 'w') { const g = m.prop(W.wig, px, 9, pz + 1.2, { s: 2.5, shadow: false }); wig.push(g); quiet(g.move(px, 5.3, pz + 1, 700)); } M.set(o.c + 'ig', { bare: true }); await m.say([T.now, EN(o.c + 'ig'), { w: T.wig, d: T.dig, b: T.bigNo }[o.c]]); M.set('?ig', { bare: true, still: true }); },
        brief: () => m.say([EN('pig'), T.first, S('p')]),
        after: async () => { M.set('pig', { bare: true }); wig.forEach(g => g.remove()); G.sfx('star'); scene({ x: F.x - 1.6, z: pz + 1, y: 3, dist: 18, pitch: .24 }); await Promise.all([m.tween(1100, u => pig.g.scale.setScalar(BIG - (BIG - 1.25) * u)), m.say(EN('pig'))]); puff(px, 1.4, pz); await m.say(T.smallOk); } });
      await hop(F.x + 11.4, 0, F.z - 6, -.6, 700, 3); pig.remove();
    }

    // ================= 4. xếp lên xe theo đuôi (mức 2, 3)
    if (lv > 1) {
      const es = lv === 2 ? ['at', 'ug', one(['an', 'en'])] : ['at', 'an', 'en'], COL = { at: '#ff8f6b', ug: '#6cb8ff', an: '#c79bff', en: '#ffd23f' }, firsts = es.map(e => one(FAM[e].filter(w => w !== KEY[e] && w !== 'mat'))), more = one(es), extra = one(FAM[more].filter(w => !firsts.includes(w) && w !== 'mat' && (more !== 'en' || w !== 'hen') && w !== KEY[more]).concat(KEY[more])), ws = [...firsts, extra], load = [];
      M.body.g.visible = false; M.tiles.forEach(t => { t.g.visible = false; }); const ride = () => { if (P.held) P.held.rotation.y = 0; load.forEach(a => { const s = C.W.pads.find(x => x.o.id === a.id && x.o.cartBin); if (s) { a.t.g.position.x = s.x + a.dx; a.t.g.position.z = s.z - 2.9; } }); }; C.W.ticks.add(ride); m.clean(() => C.W.ticks.delete(ride));
      await m.sort({ key: 'xe-' + es.join('-'), label: 'Xếp từ theo đuôi: ' + es.join(', '), gap: 7.4, shot: { x: F.x, y: 2.8, z: F.z - 2, dist: 22, pitch: .42 }, bins: es.map(e => ({ id: e, cartBin: true, build: cart(COL[e]), y: 5.1, html: lv === 2 ? `<span style="white-space:nowrap">${PICT[e]} ${word(KEY[e])}</span>` : `<span><b style="color:#b9ae9a">_</b><b style="color:#2a8a4a">${e}</b></span>` })),
        items: ws.map(w => ({ w, bin: fam(w), build: p => p.at(0, .15, 0, 0, W[w], 1.05) })), ask: () => m.say(lv === 2 ? [T.sort, ...es.map(e => EN(KEY[e]))] : T.sort), show: it => m.say(EN(it.w)), explain: (it, b) => m.say([EN(it.w), T.here, EN(KEY[b.id])]), brief: it => m.say([EN(it.w), T.want, EN(KEY[it.bin])]),
        placed: async it => { const k = load.filter(a => a.id === it.bin).length, a = { id: it.bin, dx: k ? 1.15 : -1.1, t: m.prop(W[it.w], P.x, 1, P.z, { s: .95, shadow: false }) }; load.push(a); G.sfx('pop'); await m.nap(550); } });
      load.forEach(a => a.t.remove()); C.W.ticks.delete(ride);
    }

    // ================= bế gà mái tới trường: hen thành ten
    free(); M.remove(); m.carry({ build: p => p.at(0, 0, 0, 0, W.hen, .95), html: 'hen' }); m.follow('nfarm'); await m.go('school', { say: T.school, icon: '🏫' }); m.carry(null); m.follow('nfarm', false); m.at = Q; quiet(m.npcTo('nfarm', Q.x + 12.6, Q.z - 1));
    const N = build(Q.x - 7.8, Q.z - 7.2, .82); N.set('hen', { still: true, bare: true }); const HX = Q.x + 1.6, HZ = Q.z - 6.6;
    const seats = [[0, 0], [-2.4, .5], [2.4, .5], [-1.2, -1.7], [1.2, -1.7], [3.7, -1.5], [4.9, .4], [-3.6, -1.6], [7.2, .3], [6.1, -1.6]], hens = [m.prop(W.hen, HX, 0, HZ, { s: 1.1 })]; let jump = 0;
    const dance = t => { if (jump) hens.forEach((h, i) => { if (!h.busy) { h.g.position.y = .14 + Math.abs(Math.sin(t * 6 + i * 1.7)) * .55; h.g.rotation.y = Math.sin(t * 2 + i) * .7; } }); }; C.W.ticks.add(dance); m.clean(() => C.W.ticks.delete(dance));
    scene({ x: Q.x - 1, z: HZ + 1, y: 2.4, dist: 17, pitch: .32 }); quiet(m.walk(Q.x + 7, Q.z)); bird.x = Q.x - 13; bird.z = Q.z - 2; await hop(N.x - 2, TOP * .82, N.z + .5, .4, 1000, 3); await peck(); N.set('ten', { bare: true });
    G.sfx('star'); for (let i = 1; i < 10; i++) { const h = m.prop(p => henOf(p, ['#ffffff', '#ffe9a8', '#ffcf9a'][i % 3]), HX, .2, HZ, { s: .95 }); h.busy = true; hens.push(h); quiet(h.move(HX + seats[i][0], 0, HZ + seats[i][1], 700 + i * 70, 2.5).then(() => { h.busy = false; })); }
    await m.say(EN('ten')); jump = 1; await m.say(T.ten); quiet(hop(Q.x - 10.8, 0, Q.z - 1.2, .8));

    // ================= 5. xếp chữ hen: mỗi chữ đúng, đàn gà nhập lại
    {
      const extra = L1 ? [] : lv === 2 ? ['t'] : ['t', one(['a', 'd'])], fold = async k => { while (hens.length > k) { const h = hens.pop(); h.busy = true; quiet(h.move(HX, .3, HZ, 480, 1.6).then(() => h.remove())); await m.nap(90); } };
      N.set('???', { bare: true, still: true }); await m.order({ key: `hen-${lv}`, label: 'Xếp chữ: hen', at: { x: Q.x, z: Q.z + 3.7 }, shot: { x: Q.x, y: 3, z: Q.z - .8, yaw: 0, dist: 22.5, pitch: .38 }, gap: L1 ? 6 : lv === 2 ? 5.2 : 4.5, items: [...[...'hen'].map((c, i) => ({ c, pos: i })), ...extra.map(c => ({ c }))].map(o => ({ ...o, cls: 'item', y: 1.05, html: `<span style="font-size:78px;line-height:1">${o.c}</span>` })), ask: () => m.say([T.spell, EN('hen')]),
        explain: (o, p) => m.say([...(o.c === 't' && p === 0 ? [T.tenNo, EN('ten')] : [T.no, S(o.c)]), [T.first, T.mid, T.last][p], S('hen'[p])]), brief: (o, p) => m.say([EN('hen'), [T.first, T.mid, T.last][p], S('hen'[p])]),
        placed: async (o, p) => { N.set('hen'.slice(0, p + 1) + '??'.slice(p), { bare: true }); quiet(fold([7, 4, 1][p])); await m.say(S(o.c)); }, after: async () => { await fold(1); await m.say(T.henOk); } });
      jump = 0; hens[0].g.position.y = .14; hens[0].g.rotation.y = 0;
    }

    // ================= 6. đổi chữ làm quà cho Gà Trống
    const q6 = one(GIFT[lv].filter(a => a[0] !== q1[0])), gift = q6[0]; N.remove(); hens[0].remove(); const K = build(Q.x, Q.z - 7); K.set(q6[1], { still: true });
    scene({ x: Q.x - 2.4, z: K.z + 2.4, y: 2.4, dist: 14.5, pitch: .28 }); quiet(m.walk(Q.x + 4.6, Q.z - .4)); await hop(Q.x - 6, 0, Q.z - 3.2, .5, 900, 1.6); await m.say(lv === 3 ? [T.sorry] : [T.sorry, T['g_' + gift]], 'ga'); quiet(hop(Q.x - 9.4, 0, Q.z - 4, .6));
    const hint = L1 ? m.prop(p => { p.cyl(0, 0, 0, 1.1, .5, '#cdb4ff', { seg: 20 }); p.at(0, .5, 0, 0, W[gift], .95); }, Q.x + 7.6, 0, Q.z - 5.4, { sr: 1 }) : null;
    await swap(K, q6, { key: 'qua', ask: async () => { if (lv < 3) return m.say([T.give, EN(gift)]); await m.say(T['g_' + gift], 'ga'); return m.say(T.give3); }, after: () => m.say(EN(gift)) }); if (hint) hint.remove();

    // ================= kết: món quà làm Gà Trống bất ngờ, cả nông trại tới chơi
    const gx = Q.x + 1, gz = Q.z - 2.4; K.thing.remove(); K.thing = null; scene({ x: Q.x + .4, z: gz - .6, y: 3, dist: 17, pitch: .27 }); quiet(m.walk(Q.x + 5.4, Q.z)); await hop(gx, 0, gz, 0, 900, 1.8);
    const pals = [['cat', -8.4, .5], ['pig', -5.8, 1.2], ['hen', -3.4, .4], ['dog', 8.6, -1.4]].map(([w, x, z], i) => m.prop(W[w], Q.x + x, 0, Q.z - 3 + z, { s: 1.15, ry: x < 0 ? .35 : -.35 }));
    const joy = t => pals.forEach((a, i) => { a.g.position.y = .14 + Math.abs(Math.sin(t * 5 + i)) * .5; }); C.W.ticks.add(joy); m.clean(() => C.W.ticks.delete(joy));
    const COLS = ['#ff7a6b', '#ffd23f', '#7ed957', '#6cb8ff', '#ff9fc4', '#b48cff']; for (let i = 0; i < 10; i++) { const x = Q.x - 10 + i * 2.2, b = m.prop(p => { p.ball(0, 0, 0, .55, COLS[i % 6], { seg: 10, sy: 1.15 }); p.cone(0, -.78, 0, .13, .2, COLS[i % 6], { seg: 6 }); p.cyl(0, -2, 0, .025, 1.3, '#ffffff', { seg: 4 }); }, x, 1, K.z - 1.6, { shadow: false }); quiet(b.move(x, 5.6 + (i % 3) * .9, K.z - 1.6, 1500 + i * 110)); }
    G.sfx('win'); const g = m.prop(W[gift], gx, 7.5, gz, { s: gift === 'hat' ? 1.9 : 1.35, sr: 1.5 }); const fun = T['f_' + gift];
    if (gift === 'hat') { await g.move(gx, .5, gz, 800); bird.g.visible = false; g.y0 = .14; const say = m.say(fun); quiet(say); for (const x of [2.4, -2, 0]) { await g.move(gx + x, 0, gz + .5, 750, .7); } await say; bird.g.visible = true; await Promise.all([bird.move(gx, 0, gz + .6, 60), g.move(gx, 1.72, gz + .5, 600, .8), m.tween(600, u => g.g.scale.setScalar(1.9 - u * 1.05))]); }
    else if (gift === 'fan') { await g.move(gx - 2.2, 0, gz, 800); const say = m.say(fun); quiet(say); await m.tween(2600, u => { bird.g.position.set(gx + 1 + Math.sin(u * 9) * 1.3, .14 + Math.sin(u * PI) * 4.6, gz); bird.g.rotation.z = Math.sin(u * 12) * .5; }); bird.g.rotation.z = 0; await say; }
    else { await g.move(gx, .1, gz, 800); g.g.rotation.x = -1.15; bird.g.position.y = 1; const say = m.say(fun); quiet(say); await m.tween(3000, u => { const a = u * 2 * PI, y = .6 + Math.sin(u * PI) * 3.2, x = gx + Math.sin(a) * 3.2; g.g.position.set(x, y, gz); g.g.rotation.z = Math.sin(a * 2) * .15; bird.g.position.set(x, y + .55, gz - .35); }); await say; }
    G.burst(innerWidth / 2, innerHeight * .35); await m.play('cheer', 1000);
  }
  T.mid = 'Mình cần âm giữa là';

  const lines = () => [...Object.values(T), ...LETTERS.map(S), ...[...new Set([...Object.values(FAM).flat(), ...Object.values(NEAR).flat(), ...MORE, 'dog', 'big', 'dig'])].map(EN)];
  C.mission({ id: 'amcuoi', kid: 'bum', area: 'phonics', skill: 'ph.xep', title: 'Máy Đổi Chữ và heo khổng lồ', icon: '🐓', giver: 'nfarm', levels: 3, total: [5, 6, 6], story, end, steps, lines });
})();


// Nhiệm vụ "Dê Con ăn mất danh sách": giấy đi chợ của bà chỉ còn âm đầu. Bé nghe âm, tìm món, viết lại giấy, đi lấy nồi, nấu canh, rồi biết khách quý của bà là ai
(function () {
  const C = G.CITY, PI = Math.PI, INK = '#2b2140', cap = s => s[0].toUpperCase() + s.slice(1);
  Object.assign(G.learn.SKILLS, { 'tv.am': 'Nghe âm đầu của tiếng' });
  const pick = a => a[Math.floor(Math.random() * a.length)], some = (l, n) => G.shuffle(l).slice(0, n), range = n => Array.from({ length: n }, (_, i) => i);
  const SND = { b: 'bờ', c: 'cờ', ch: 'chờ', d: 'dờ', g: 'gờ', h: 'hờ', m: 'mờ', n: 'nờ', nh: 'nhờ', ng: 'ngờ', t: 'tờ', th: 'thờ', tr: 'trờ' };

  // ---------- hình các món (gốc ở mặt đất, quay về phía máy quay, cao chừng 1.5)
  const leafs = (p, y, n, r, c = '#4fb551') => { for (let i = 0; i < n; i++) p.ball(Math.cos(i * 2 * PI / n) * r * .7, y, Math.sin(i * 2 * PI / n) * r * .7, r, c, { seg: 7, sy: .28, sz: .5, ry: -i * 2 * PI / n }); };
  const face = (p, y, z, k = 1) => { for (const s of [-1, 1]) { p.ball(s * .2 * k, y, z, .075 * k, INK, { seg: 7 }); p.ball(s * .22 * k, y + .03 * k, z + .06 * k, .026 * k, '#ffffff', { seg: 5 }); p.ball(s * .36 * k, y - .13 * k, z - .04 * k, .08 * k, '#ff9fb2', { seg: 6, sz: .5 }); } };
  const M = {
    bi(p) { for (let i = 0; i < 8; i++) p.ball(Math.cos(i * PI / 4) * .42, .62, Math.sin(i * PI / 4) * .42, .52, i % 2 ? '#ff8f2e' : '#ffa648', { seg: 10, sy: 1.12 }); p.cyl(0, 1.12, 0, .13, .42, '#5a8f3a', { r2: .09, seg: 7, rz: -.25 }); p.ball(.38, 1.24, .1, .28, '#5cc54a', { seg: 7, sy: .25 }); },
    banhmi(p) { p.ball(0, .62, 0, .5, '#e29a48', { seg: 14, sz: .85, sy: .84, rz: PI / 9 }); p.raw(new p.T.SphereGeometry(1, 16, 10), 0, .62, 0, 1.15, .46, .46, '#e9a552', { rz: .35 }); for (let i = -2; i < 3; i++) p.box(i * .36 * Math.cos(.35), .92 + i * .36 * Math.sin(.35) - Math.abs(i) * .06, .2, .1, .16, .42, '#fff0c8', { rz: .75, flat: 1 }); },
    bong(p) { p.ball(0, .8, 0, .78, '#ffffff', { seg: 18 }); for (let i = 0; i < 6; i++) p.raw(new p.T.SphereGeometry(1, 5, 12, i * PI / 3, PI / 6), 0, .8, 0, .8, .8, .8, ['#ff5f5f', '#3f9ff0', '#ffd23f'][i % 3], { rx: .5, rz: .3 }); },
    but(p) { p.at(0, .1, 0, 0, q => { const o = { rz: -.5 }, at = d => [Math.sin(.5) * d - .45, Math.cos(.5) * d]; const c = (d, r, h, col, e = {}) => { const [x, y] = at(d); q.cyl(x, y, 0, r, h, col, { ...o, seg: 8, ...e }); }; c(0, .06, .18, INK, { r2: .1 }); c(.12, .1, .3, '#f7d9a8', { r2: .24 }); c(.42, .24, 1, '#ffc933'); c(1.42, .25, .14, '#c9d2dd'); c(1.56, .23, .24, '#ff8fb0'); }); },
    carot(p) { p.cyl(-.42, .12, 0, .06, 1.25, '#ff8a2b', { r2: .4, seg: 12, rz: -.6 }); p.ball(.3, 1.18, 0, .4, '#ff8a2b', { seg: 12, sy: .7, rz: -.6 }); for (const [d, s] of [[.4, .2], [.7, .27], [1, .33]]) p.box(-.42 + Math.sin(.6) * d + .05, .12 + Math.cos(.6) * d, s, .26, .05, .04, '#d96a18', { rz: -.6, flat: 1 }); for (const a of [-.1, -.6, -1.1]) p.ball(.36 - Math.sin(a) * .42, 1.3 + Math.cos(a) * .42, 0, .14, '#4fb551', { seg: 7, sy: 3, rz: a }); },
    cam(p) { p.ball(-.12, .72, -.1, .7, '#ff9a2e', { seg: 14 }); p.cyl(-.12, 1.36, -.1, .06, .2, '#6b4a35', { seg: 5 }); p.ball(.14, 1.5, -.1, .26, '#4fb551', { seg: 7, sy: .3, rz: .3 }); p.cyl(.62, .5, .38, .48, .14, '#ff9a2e', { rx: PI / 2, seg: 16 }); p.cyl(.62, .5, .44, .41, .12, '#fff3d6', { rx: PI / 2, seg: 16, flat: 1 }); for (let i = 0; i < 7; i++) p.ball(.62 + Math.cos(i * .8976) * .22, .5 + Math.sin(i * .8976) * .22, .55, .13, '#ffb04a', { seg: 7, sz: .3 }); },
    ca(p) { p.ball(-.1, .8, 0, .62, '#4db4f5', { seg: 14, sy: .82, sz: .5 }); p.raw(new p.T.SphereGeometry(1, 14, 10), -.1, .76, 0, .85, .5, .32, '#5cc0fa'); p.ball(-.2, .6, .12, .5, '#d8f3ff', { seg: 10, sy: .5, sz: .5 }); for (const s of [-1, 1]) p.ball(.95, .8 + s * .24, 0, .36, '#ff9f43', { seg: 8, sz: .25, sy: .5, rz: s * .7 }); p.ball(-.05, 1.3, 0, .34, '#ff9f43', { seg: 8, sz: .22, sy: .6, rz: -.2 }); p.ball(.12, .7, .34, .2, '#ff9f43', { seg: 7, sz: .3, sy: .6 }); p.ball(-.52, .92, .24, .14, '#ffffff', { seg: 8 }); p.ball(-.55, .92, .35, .07, INK, { seg: 7 }); p.box(-.82, .62, .18, .16, .04, .04, INK, { flat: 1 }); },
    cua(p) { p.ball(0, .58, 0, .66, '#ff5a45', { seg: 14, sy: .66, sz: .75 }); for (const s of [-1, 1]) { for (let i = 0; i < 3; i++) p.cyl(s * (.45 + i * .02), .4, .25 - i * .25, .07, .62, '#ff7a5e', { rz: -s * (2 - i * .1), seg: 5 }); p.cyl(s * .5, .7, .2, .09, .55, '#ff7a5e', { rz: -s * .8, seg: 6 }); p.ball(s * 1, 1.18, .2, .27, '#ff5a45', { seg: 9 }); p.cone(s * .88, 1.32, .2, .13, .38, '#ff5a45', { seg: 6, rz: s * .15 }); p.cone(s * 1.16, 1.3, .2, .13, .36, '#ff5a45', { seg: 6, rz: -s * .2 }); p.cyl(s * .2, .9, .25, .05, .3, '#ff7a5e', { seg: 5 }); p.ball(s * .2, 1.26, .27, .14, '#ffffff', { seg: 8 }); p.ball(s * .2, 1.26, .38, .07, INK, { seg: 6 }); } p.box(0, .52, .49, .3, .05, .05, '#8a2a2a', { flat: 1 }); },
    chuoi(p) { for (const [k, z] of [[0, 0], [.25, .16], [-.25, -.16]]) for (let i = 0; i < 9; i++) { const a = PI * (1.05 + i * .105), e = i === 0 || i === 8; p.ball(Math.cos(a + k * .5) * .85 + .1, 1.25 + Math.sin(a + k * .5) * .85, z, e ? .13 : .27 - Math.abs(i - 4) * .02, i === 0 ? '#6b4a35' : i === 8 ? '#8fae3c' : '#ffd92e', { seg: 7 }); } p.ball(.92, 1.3, 0, .16, '#6b4a35', { seg: 6 }); },
    chanh(p) { p.ball(-.15, .7, -.1, .6, '#7ccf3f', { seg: 14, sy: .95 }); p.cone(-.15, 1.2, -.1, .16, .2, '#7ccf3f', { seg: 7 }); p.ball(.1, 1.36, -.1, .26, '#3f9f4a', { seg: 7, sy: .3, rz: .3 }); p.cyl(.55, .46, .38, .46, .12, '#6cbf35', { rx: PI / 2, seg: 16 }); p.cyl(.55, .46, .43, .4, .11, '#f6ffe0', { rx: PI / 2, seg: 16, flat: 1 }); for (let i = 0; i < 7; i++) p.ball(.55 + Math.cos(i * .8976) * .22, .46 + Math.sin(i * .8976) * .22, .54, .125, '#b5e86a', { seg: 7, sz: .3 }); },
    choi(p) { p.cyl(.45, .6, 0, .08, 1.7, '#c98a4b', { rz: .35, seg: 7 }); p.cyl(.72, 0, 0, .62, .75, '#f2c44e', { r2: .22, rz: .35, seg: 9 }); p.cyl(.53, .52, 0, .32, .16, '#ff5f5f', { r2: .27, rz: .35, seg: 10 }); for (let i = -2; i < 3; i++) p.box(.72 + i * .2, .06, .42 - Math.abs(i) * .08, .05, .5, .05, '#c99a2e', { rz: .35 + i * -.12, flat: 1 }); },
    duahau(p) { const T = p.T, half = k => new T.CircleGeometry(k, 20, PI, PI); p.at(0, 1.25, 0, 0, q => { q.raw(new T.CylinderGeometry(1, 1, .5, 20, 1, false, PI * 1.5, PI), 0, 0, 0, 1.1, 1, 1.1, '#2f8f45', { rx: PI / 2 }); for (const [k, c, e] of [[1.08, '#2f8f45', .26], [1, '#eaffd0', .27], [.9, '#ff4f5e', .28]]) q.raw(half(k), 0, 0, e, 1, 1, 1, c, { flat: 1 }); for (const [x, y] of [[-.55, -.25], [-.2, -.2], [.2, -.2], [.55, -.25], [-.35, -.52], [0, -.55], [.35, -.52]]) q.ball(x, y, .3, .065, INK, { seg: 6, sy: 1.5, sz: .4 }); q.box(0, -.02, 0, 2.1, .05, .5, '#ff6b78', { flat: 1 }); }); },
    dua(p) { p.ball(0, .72, 0, .56, '#f5ad33', { seg: 14, sy: 1.25 }); for (let j = 0; j < 4; j++) for (let i = 0; i < 8; i++) { const a = i * PI / 4 + j * PI / 8, y = .3 + j * .28, r = .57 * Math.sqrt(Math.max(.1, 1 - ((y - .72) / .72) ** 2)); p.ball(Math.cos(a) * r, y, Math.sin(a) * r, .085, '#b9701c', { seg: 5 }); } for (let i = 0; i < 7; i++) p.cone(Math.cos(i * .9) * .14, 1.3, Math.sin(i * .9) * .14, .15, .75, '#3f9f4a', { seg: 5, rz: -Math.cos(i * .9) * .55, rx: Math.sin(i * .9) * .55 }); p.cone(0, 1.35, 0, .16, .8, '#57bf62', { seg: 5 }); },
    dautay(p) { p.ball(0, .92, 0, .62, '#ff3f5e', { seg: 14, sy: .72 }); p.cyl(0, .02, 0, .1, .92, '#ff3f5e', { r2: .62, seg: 14 }); for (let i = 0; i < 16; i++) { const a = i * 2.4, y = .35 + (i % 4) * .2, r = .1 + .53 * Math.min(1, y / .92); p.ball(Math.sin(a) * r, y, Math.cos(a) * r, .05, '#ffe680', { seg: 5, sy: 1.5 }); } leafs(p, 1.36, 6, .34); p.cyl(0, 1.36, 0, .05, .26, '#4fb551', { seg: 5 }); },
    hoa(p) { p.cyl(0, 0, 0, .06, 1, '#4aa84e', { seg: 6 }); for (const s of [-1, 1]) p.ball(s * .3, .4, 0, .3, '#5cc54a', { seg: 7, sy: .3, rz: s * .6 }); for (let i = 0; i < 7; i++) p.ball(Math.cos(i * .8976) * .42, 1.2 + Math.sin(i * .8976) * .42, 0, .27, '#ff7ab0', { seg: 9, sz: .35 }); p.ball(0, 1.2, .08, .27, '#ffd23f', { seg: 10, sz: .6 }); },
    mu(p) { p.at(0, .15, 0, 1.05, q => { q.ball(0, .25, 0, .78, '#3f8ff0', { seg: 18 }); q.cyl(0, 0, 0, .8, .22, '#2f6fd0', { seg: 18 }); q.ball(0, .12, .72, .7, '#ff5f5f', { seg: 14, sy: .14, sz: .85 }); q.ball(0, 1.02, 0, .12, '#ff5f5f', { seg: 7 }); q.ball(0, .52, .66, .2, '#ffd23f', { seg: 9, sz: .4 }); }); },
    matong(p) { p.cyl(0, 0, 0, .58, .3, '#ffb52e', { r2: .7, seg: 16 }); p.cyl(0, .3, 0, .7, .55, '#ffb52e', { seg: 16 }); p.cyl(0, .85, 0, .7, .22, '#ffb52e', { r2: .5, seg: 16 }); p.cyl(0, 1.05, 0, .58, .2, '#fff0c8', { seg: 16 }); p.ball(0, 1.24, 0, .5, '#ffcf4a', { seg: 12, sy: .3 }); for (const [x, l] of [[-.3, .4], [.05, .6], [.35, .3]]) p.ball(x, 1.05 - l / 2, .56, .1, '#ff9a1f', { seg: 7, sy: l * 5 }); p.cyl(.2, 1.2, 0, .05, .6, '#c98a4b', { rz: -.4, seg: 6 }); p.at(-.72, 1.42, .3, .6, q => { q.ball(0, 0, 0, .2, '#ffd23f', { seg: 8, sx: 1.4 }); q.box(0, -.18, 0, .1, .36, .36, INK); for (const s of [-1, 1]) q.ball(s * .06, .25, s * .12, .16, '#ffffff', { seg: 7, sz: .3 }); }); },
    nam(p) { p.cyl(0, 0, 0, .3, .8, '#fff3df', { r2: .24, seg: 12 }); p.raw(new p.T.SphereGeometry(1, 18, 8, 0, 2 * PI, 0, PI / 2), 0, .7, 0, .88, .74, .88, '#f2384f'); p.cyl(0, .66, 0, .84, .08, '#ffe3c4', { seg: 18 }); for (const [a, h] of [[1.57, .34], [.6, .3], [2.6, .28], [1.1, .6], [2.2, .62], [4, .4], [5.2, .45]]) { const r = Math.sqrt(1 - (h / .74) ** 2) * .86; p.ball(Math.cos(a) * r, .7 + h, Math.sin(a) * r, .14, '#ffffff', { seg: 8, sy: .8 }); } },
    nen(p) { p.cyl(0, 0, 0, .62, .1, '#6cb8ff', { r2: .7, seg: 16 }); p.ring(.72, .14, 0, .18, .05, '#6cb8ff', { seg: 10 }); p.cyl(0, .1, 0, .26, 1, '#ffb3d1', { seg: 14 }); p.ball(.18, .95, .16, .1, '#ffd6e6', { seg: 6, sy: 2 }); p.cyl(0, 1.1, 0, .03, .14, INK, { seg: 5 }); p.ball(0, 1.38, 0, .19, '#ff9f2e', { seg: 9, sy: 1.6 }); p.ball(0, 1.33, .09, .11, '#fff3a0', { seg: 8, sy: 1.6 }); },
    no(p) { for (const s of [-1, 1]) { p.ball(s * .55, .85, 0, .5, '#ff5fa2', { seg: 12, sy: .8, sz: .45, rz: s * .25 }); p.ball(s * .56, .85, .13, .28, '#e03f86', { seg: 9, sy: .7, sz: .4, rz: s * .25 }); p.box(s * .3, .02, 0, .3, .75, .12, '#ff5fa2', { rz: s * .35 }); } p.ball(0, .85, .1, .24, '#ff8fc0', { seg: 10 }); },
    nho(p) { const c = ['#8a5ad1', '#a477e8', '#7446bd']; let k = 0; [[4, 1.12], [3, .84], [2, .56], [1, .28]].forEach(([n, y]) => { for (let i = 0; i < n; i++) for (const z of n > 1 ? [-.16, .16] : [0]) p.ball((i - (n - 1) / 2) * .4, y, z, .25, c[k++ % 3], { seg: 9 }); }); p.cyl(0, 1.3, 0, .06, .35, '#7a5236', { seg: 5 }); p.ball(.34, 1.48, 0, .34, '#5cc54a', { seg: 8, sy: .3, rz: .25 }); },
    nhan(p) { p.ring(0, .58, 0, .5, .11, '#ffc933', { seg: 26 }); p.cyl(0, 1.02, 0, .14, .14, '#ffc933', { r2: .28, seg: 8 }); p.cone(0, 1.52, 0, .4, -.42, '#5fd0f8', { seg: 8 }); p.cyl(0, 1.5, 0, .4, .16, '#a8ecff', { r2: .24, seg: 8 }); for (const [x, y] of [[-.55, 1.6], [.6, 1.45]]) { p.box(x, y - .12, 0, .05, .24, .05, '#ffffff', { flat: 1 }); p.box(x, y - .025, 0, .24, .05, .05, '#ffffff', { flat: 1 }); } },
    ngo(p) { p.ball(0, .85, 0, .4, '#ffd433', { seg: 12, sy: 1.8 }); for (let j = 0; j < 6; j++) for (let i = 0; i < 7; i++) { const a = i * PI / 6 + (j % 2) * .26, y = .45 + j * .19, r = .4 * Math.sqrt(1 - ((y - .85) / .74) ** 2); p.ball(Math.cos(a) * r, y, Math.sin(a) * r, .1, j % 2 ? '#ffe15a' : '#ffc71f', { seg: 5 }); } for (const s of [-1, 1]) p.ball(s * .36, .5, .05, .3, '#5cc54a', { seg: 9, sy: 1.9, sz: .7, rz: -s * .28 }); p.cyl(0, 0, 0, .12, .2, '#4aa84e', { seg: 7 }); },
    tao(p) { for (const s of [-1, 1]) p.ball(s * .2, .7, 0, .6, '#f23a3a', { seg: 14, sy: 1.05 }); p.ball(-.3, .95, .45, .12, '#ffb3b3', { seg: 7 }); p.cyl(0, 1.2, 0, .06, .36, '#6b4a35', { seg: 5, rz: -.15 }); p.ball(.32, 1.46, 0, .28, '#5cc54a', { seg: 8, sy: .35, rz: .35 }); },
    tom(p) { for (let i = 0; i < 8; i++) { const a = -.5 + i * .47; p.ball(Math.cos(a) * .52, .8 + Math.sin(a) * .52, 0, .34 - i * .026, i % 2 ? '#ff9d7a' : '#ff7f5c', { seg: 9, sz: .85 }); } p.at(0, 0, 0, 0, q => { for (const s of [-1, 1]) q.ball(-.62 + s * .16, .38 - .02, s * .1, .22, '#ff5f45', { seg: 7, sy: .4, rz: s * .7 }); }); p.ball(.62, .62, .22, .1, INK, { seg: 7 }); p.ball(.65, .65, .3, .035, '#ffffff', { seg: 5 }); for (const s of [-1, 1]) p.cyl(.7, .62, s * .1, .025, 1, '#ff5f45', { rz: -.5 - s * .25, seg: 4 }); for (let i = 0; i < 4; i++) p.cyl(.28 - i * .17, .62 + i * .06, .12, .035, .34, '#ff5f45', { rx: PI, rz: .3, seg: 4 }); },
    toi(p) { for (let i = 0; i < 6; i++) p.ball(Math.cos(i * PI / 3 + .5) * .3, .5, Math.sin(i * PI / 3 + .5) * .3, .42, i % 2 ? '#fff7ee' : '#f0dfe8', { seg: 10, sy: 1.1 }); p.cyl(0, .82, 0, .3, .62, '#fbeee2', { r2: .07, seg: 9 }); for (let i = 0; i < 5; i++) p.cyl(Math.cos(i * 1.257) * .1, -.02, Math.sin(i * 1.257) * .1, .03, .14, '#c9a888', { seg: 4 }); for (const x of [-.33, 0, .33]) p.box(x, .3, .7 - Math.abs(x) * .45, .035, .5, .03, '#c78fb4', { rz: x * .5, flat: 1 }); p.ball(.86, .26, .3, .28, '#fff7ee', { seg: 9, sy: .85, sz: .7, rz: .4 }); },
    thia(p) { p.at(0, .05, 0, 0, q => { q.ball(-.42, .42, 0, .46, '#c3cedb', { seg: 14, sz: .3, sy: 1.2, rz: -.6 }); q.ball(-.42, .42, .1, .34, '#eef4fa', { seg: 12, sz: .2, sy: 1.2, rz: -.6 }); q.cyl(-.15, .8, 0, .09, 1.15, '#c3cedb', { rz: -.6, seg: 8 }); q.ball(.5, 1.75, 0, .17, '#ff8fb0', { seg: 9 }); }); },
    tho(p) { p.ball(0, .42, 0, .44, '#fdf4f0', { seg: 12 }); p.ball(0, .42, .2, .28, '#ffd9e4', { seg: 9 }); p.ball(0, 1.02, 0, .42, '#fdf4f0', { seg: 14 }); for (const s of [-1, 1]) { p.ball(s * .2, 1.6, -.02, .13, '#fdf4f0', { seg: 8, sy: 3, rz: -s * .15 }); p.ball(s * .2, 1.6, .08, .07, '#ffb3c8', { seg: 7, sy: 3.6, rz: -s * .15 }); p.ball(s * .3, .08, .32, .17, '#fdf4f0', { seg: 8, sz: 1.4 }); p.ball(s * .4, .55, .2, .13, '#fdf4f0', { seg: 7 }); } face(p, 1.08, .36, .85); p.ball(0, .98, .42, .06, '#ff7aa2', { seg: 6 }); },
    thu(p) { p.box(0, .12, 0, 1.7, 1.15, .12, '#fff3dc', { rx: -.15 }); for (const s of [-1, 1]) p.box(s * .4, .88, .02, .98, .08, .12, '#c98a3c', { rz: s * .62, flat: 1, rx: -.02 }); p.ball(0, .62, .1, .2, '#ff4f5e', { seg: 9, sz: .45 }); p.box(.62, .92, .0, .26, .28, .1, '#6cb8ff', { rx: -.1, flat: 1 }); },
    trung(p) { p.cyl(0, 0, 0, .42, .4, '#6cb8ff', { r2: .52, seg: 14 }); p.ring(0, .4, 0, .5, .07, '#ffffff', { rx: PI / 2, seg: 18 }); p.ball(0, .86, 0, .52, '#fff0dc', { seg: 16, sy: 1.3 }); for (const [x, y] of [[-.2, .9], [.22, 1.1], [.05, .72]]) p.ball(x, y, .46, .06, '#e2b98a', { seg: 6, sz: .4 }); },
    trong(p) { p.cyl(0, .1, 0, .7, .85, '#ff5252', { seg: 18 }); for (const y of [.1, .85]) p.cyl(0, y, 0, .76, .12, '#ffd23f', { seg: 18 }); p.cyl(0, .96, 0, .68, .05, '#fffaf0', { seg: 18, flat: 1 }); for (let i = 0; i < 6; i++) { const a = i * PI / 3; p.box(Math.sin(a) * .71, .2, Math.cos(a) * .71, .06, .66, .04, '#ffffff', { ry: a, rz: i % 2 ? .5 : -.5, flat: 1 }); } for (const s of [-1, 1]) { p.cyl(s * .1, 1.04, .1, .05, 1, '#c98a4b', { rz: -s * 1.05, seg: 6 }); p.ball(s * .12, 1.06, .1, .11, '#c98a4b', { seg: 7 }); } },
  };
  // món dẹt đội trên đầu thì nhìn từ phía nào cũng nhận ra
  for (const k of ['cam', 'chanh', 'duahau', 'thu']) { const f = M[k]; M[k] = p => { f(p); p.at(0, 0, k === 'cam' || k === 'chanh' ? -.1 : -.04, PI, f); }; }
  // món: [âm đầu, tên]
  const W = {}; Object.entries({ bi: ['b', 'bí ngô'], banhmi: ['b', 'bánh mì'], bong: ['b', 'bóng'], but: ['b', 'bút chì'], carot: ['c', 'cà rốt'], cam: ['c', 'cam'], ca: ['c', 'cá'], cua: ['c', 'cua'], chuoi: ['ch', 'chuối'], chanh: ['ch', 'chanh'], choi: ['ch', 'chổi'], duahau: ['d', 'dưa hấu'], dua: ['d', 'dứa'], dautay: ['d', 'dâu tây'], hoa: ['h', 'hoa'], mu: ['m', 'mũ'], matong: ['m', 'mật ong'], nam: ['n', 'nấm'], nen: ['n', 'nến'], no: ['n', 'nơ'], nho: ['nh', 'nho'], nhan: ['nh', 'nhẫn'], ngo: ['ng', 'ngô'], tao: ['t', 'táo'], tom: ['t', 'tôm'], toi: ['t', 'tỏi'], thia: ['th', 'thìa'], tho: ['th', 'thỏ bông'], thu: ['th', 'thư'], trung: ['tr', 'trứng'], trong: ['tr', 'trống'] }).forEach(([k, [s, n]]) => { W[k] = { k, s, n, build: M[k] }; });
  const ALL = Object.values(W), of = s => ALL.filter(w => w.s === s), EAT = ['bi', 'carot', 'ca', 'cua', 'chanh', 'nam', 'ngo', 'tom', 'toi', 'trung'].map(k => W[k]);

  const giong = (a, b) => a !== b && 'ch tr'.split(' ').includes(a) && 'ch tr'.split(' ').includes(b);      // ch và tr nghe gần như một, không để chung một câu
  // ---------- kho câu: mỗi lần chơi lấy ngẫu nhiên một bộ
  const GOM = { 1: ['b', 'c', 'd'], 2: ['b', 'c', 'd', 't', 'n'], 3: [['t', 'th'], ['n', 'nh'], ['c', 'ch'], ['th', 't'], ['ch', 'c']] };
  const GIO = { 1: [['b', 'c'], ['m', 't'], ['c', 't'], ['d', 'b'], ['n', 'c'], ['m', 'd']], 2: [['b', 'c', 'm'], ['d', 't', 'n'], ['ch', 'b', 't'], ['c', 'd', 'm'], ['n', 'b', 'ch']], 3: [['tao', 'thia', 'trung'], ['cam', 'chuoi', 'tho'], ['nam', 'nho', 'tom'], ['cua', 'chanh', 'tho']] };
  const GIAY = { 1: [['b', 't'], ['c', 'n'], ['m', 'd'], ['t', 'c']], 2: [['b', 'n', 't'], ['c', 'd', 'ch'], ['m', 't', 'b'], ['h', 'c', 'n']], 3: [['n', 'nh', 'ng'], ['t', 'th', 'tr'], ['c', 'ch', 't'], ['nh', 'n', 'th']] };
  const CANH = { 1: [['c', 'b', 'n'], ['n', 't', 'b'], ['b', 'c', 't']], 2: [['c', 'tr', 'n'], ['ng', 'b', 't'], ['t', 'c', 'ng'], ['n', 'tr', 'b']], 3: [['n', 'ng', 'c'], ['t', 'tr', 'c'], ['c', 'ch', 'ng'], ['ng', 'n', 't']] };
  const NOI = { school: ['tr', 'Trường Vui', ['trung', 'trong']], garage: ['g', 'Gara Xe'], library: ['th', 'Thư Viện', ['thia', 'tho']], post: ['b', 'Bưu Điện', ['bong', 'banhmi']], park: ['c', 'Công Viên', ['cam', 'ca']], bakery: ['t', 'Tiệm Bánh', ['tao', 'tom']] };
  const DI = { 2: [['garage', 'library', 'post'], ['library', 'post', 'park'], ['post', 'garage', 'park'], ['garage', 'park', 'library']], 3: [['library', 'bakery', 'school'], ['school', 'library', 'bakery'], ['post', 'library', 'garage'], ['library', 'school', 'park']] };   // nơi đầu là đáp án
  const BAN = { de: ['d', 'dê'], meo: ['m', 'mèo'], tho2: ['th', 'thỏ'], gau: ['g', 'gấu'], bo: ['b', 'bò'], doi: ['d', 'dơi'] };
  const KHACH = { 1: [['de', 'meo', 'gau'], ['de', 'tho2', 'bo']], 2: [['de', 'gau', 'tho2'], ['de', 'bo', 'meo'], ['de', 'tho2', 'meo']], 3: [['de', 'doi', 'bo']] };

  // ---------- câu nói
  const seq = l => l.map(s => SND[s]).join(', ');
  const S = {
    gom: s => `Âm đầu tiên trên giấy là ${SND[s]}.`, gomB: s => `Con nhặt mọi món bắt đầu bằng âm ${SND[s]}.`, gomC: (s, t) => `Con nhặt món âm ${SND[s]}, đừng nhầm âm ${SND[t]} nhé.`,
    hit: w => `${cap(SND[w.s])}, ${w.n}!`, la: w => `${cap(w.n)} bắt đầu bằng âm ${SND[w.s]}.`, can: s => `Mình cần âm ${SND[s]}.`, ten: w => `${cap(w.n)}.`,
    gio: l => `Các giỏ là âm ${seq(l)}.`, gio3: l => `Giỏ có ${W[l[0]].n}, giỏ có ${W[l[1]].n}, giỏ có ${W[l[2]].n}.`, gioLa: s => `Còn giỏ này là âm ${SND[s]}.`,
    giay: l => `Con đổi hình cho đúng âm ${seq(l)} nhé.`, dong: s => `Dòng này cần âm ${SND[s]}.`,
    noi: s => `Nồi của bà ở nơi bắt đầu bằng âm ${SND[s]}.`, noi3: w => `Nồi của bà ở nơi cùng âm đầu với ${w.n}.`, ba: l => `${NOI[l[0]][1]}, ${NOI[l[1]][1]}, hay ${NOI[l[2]][1]}?`, day: k => `${NOI[k][1]} bắt đầu bằng âm ${SND[NOI[k][0]]}.`,
    canh: l => `Con bỏ món âm ${SND[l[0]]}, rồi ${SND[l[1]]}, rồi ${SND[l[2]]} nhé.`, giuo: s => `Bây giờ tới món âm ${SND[s]}.`,
    ban: k => `${cap(BAN[k][1])} bắt đầu bằng âm ${SND[BAN[k][0]]}.`,
  };
  const T = {
    toi: 'Con tới chỗ Dê Con lấy giấy lại nhé.', sort: 'Con nghe tên món, rồi mang tới giỏ cùng âm đầu.',
    giay: 'Mình làm lại danh sách bằng hình nhé!', dau: 'Ơ kìa! Dê Con nhảy tót lên đầu con rồi!', xe: 'Con lên xe chở cả Dê Con đi nhé.', noi: 'Nồi đây rồi! Úp luôn lên đầu Dê Con nào!', ve: 'Bà Bông đang đợi. Mình về nhà bà nhé!',
    canh: 'Bà nấu canh theo đúng thứ tự âm đầu.', o: 'Ợ! Dê Con ợ ra mảnh giấy cuối cùng!',
    khach: 'Khách quý của bà bắt đầu bằng âm dờ.', khach3: 'Khách quý có sừng, và bắt đầu bằng âm dờ.', ai: 'Con mời ai vào ăn canh đây?', kSung: 'Nhưng dơi không có sừng con ạ.',
    aha: 'Dê Con! Cháu ăn mất thiệp mời của chính mình rồi!', da: 'Lần sau bà viết lên hòn đá cho chắc!',
  };
  const story = h => [`${h} ơi, bà Bông gửi danh sách đi chợ.`, 'Mà Dê Con nhai mất, chỉ còn mỗi âm đầu thôi!'], end = 'Con đi chợ bằng tai giỏi nhất phố! Meo!';

  // ---------- Dê Con. o.paper: ngậm giấy; o.pot: nồi úp trên đầu; o.party: mũ tiệc
  const horn = (q, s) => range(4).forEach(i => q.ball(s * (.2 + i * .05), .5 + i * .13, -.04 - i * i * .035, .13 - i * .024, i % 2 ? '#d9b98a' : '#c49d68', { seg: 7 }));
  const smallPot = p => { p.cyl(0, 0, 0, .8, .75, '#ff7a4d', { seg: 18 }); p.cyl(0, 0, 0, .9, .14, '#e05a30', { seg: 18 }); p.cyl(0, .75, 0, .8, .1, '#ff9a70', { r2: .62, seg: 18 }); for (const s of [-1, 1]) p.ring(s * .92, .25, 0, .2, .07, INK, { seg: 10 }); };
  const goat = (o = {}) => p => {
    const w = '#fffdf7', g = '#efe4d2';
    p.raw(new p.T.SphereGeometry(1, 16, 12), 0, .92, -.25, .52, .5, .74, w); for (let i = 0; i < 9; i++) p.ball(Math.cos(i * 2.4) * .34, 1.12 + (i % 3) * .1, -.75 + i * .12, .24, i % 2 ? w : g, { seg: 7 });
    for (const x of [-1, 1]) for (const z of [-.68, .16]) { p.cyl(x * .28, .1, z, .11, .6, w, { seg: 7 }); p.cyl(x * .28, 0, z, .13, .16, '#6b4a35', { seg: 7 }); }
    p.ball(0, 1.25, -1, .16, w, { seg: 7, sy: 1.5, rx: -.5 }); p.cyl(0, 1.05, .3, .26, .55, w, { r2: .22, rx: .35, seg: 10 }); p.ring(0, 1.25, .4, .27, .06, '#ff5f5f', { rx: PI / 2 + .35, seg: 14 }); p.ball(0, 1.1, .68, .13, '#ffd23f', { seg: 8 });
    const head = q => {
      q.ball(0, .2, 0, .44, w, { seg: 14, sy: .95 }); q.ball(0, .04, .36, .29, '#ffe3d3', { seg: 12, sy: .8 }); for (const s of [-1, 1]) { horn(q, s); q.ball(s * .56, .26, -.02, .27, w, { seg: 8, sy: .42, sz: .55, rz: -s * .35 }); q.ball(s * .57, .25, .06, .17, '#ffb9c8', { seg: 7, sy: .4, sz: .5, rz: -s * .35 }); q.ball(s * .09, .1, .63, .035, '#a8605a', { seg: 5 }); }
      face(q, .3, .4, .95); for (let i = 0; i < 3; i++) q.ball(0, .14 - .13 * i - .2, .34, .13 - i * .03, g, { seg: 7 }); q.ball(0, .62, .08, .2, g, { seg: 8, sy: .6 });
      if (o.paper) { q.box(.05, -.34, .66, .62, .5, .04, '#fff6d8', { rz: .3, flat: 1 }); for (const k of [0, 1]) q.box(.08, -.22 + k * .17, .69, .4, .05, .03, '#8aa0c8', { rz: .3, flat: 1 }); } else q.box(0, -.06, .62, .22, .045, .05, '#a8434f');
      if (o.party) { q.cone(0, .56, 0, .3, .72, '#ff5fa2', { seg: 14 }); q.ball(0, 1.3, 0, .13, '#ffd23f', { seg: 7 }); q.ring(0, .66, 0, .27, .05, '#ffd23f', { rx: PI / 2, seg: 14 }); }
      if (o.pot) q.at(0, .58, 0, 0, smallPot, .8);
    };
    if (o.still) p.at(0, 1.62, .52, 0, head); else p.part(0, 1.62, .52, head, (n, t) => { n.rotation.x = o.paper ? Math.abs(Math.sin(t * 7)) * .16 : Math.sin(t * 2) * .05; n.rotation.z = Math.sin(t * 1.7) * .09; });
  };
  // bạn thú ngồi: để chọn khách
  const pet = (c, belly, extra) => p => { p.ball(0, .7, 0, .66, c, { seg: 14, sy: 1.05 }); p.ball(0, .66, .3, .44, belly, { seg: 11 }); p.ball(0, 1.72, 0, .6, c, { seg: 16, sy: .94 }); for (const s of [-1, 1]) { p.ball(s * .36, .14, .42, .23, c, { seg: 8, sz: 1.3 }); p.ball(s * .62, .86, .2, .2, c, { seg: 8, sy: 1.4, rz: s * .5 }); } face(p, 1.8, .53, 1.1); extra(p); };
  const snout = (p, c, n) => { p.ball(0, 1.56, .5, .24, c, { seg: 10, sy: .75, sz: .8 }); p.ball(0, 1.64, .69, .08, n, { seg: 7 }); };
  const B = {
    de: goat(), meo: pet('#ffb35c', '#fff3df', p => { snout(p, '#fff3df', '#ff7aa2'); for (const s of [-1, 1]) { p.cone(s * .36, 2.08, 0, .24, .5, '#ffb35c', { seg: 4, rz: -s * .25 }); p.cone(s * .36, 2.1, .08, .14, .34, '#ff9fb2', { seg: 4, rz: -s * .25 }); for (const k of [-1, 1]) p.box(s * .5, 1.56 + k * .06, .55, .4, .025, .025, INK, { rz: s * k * .15, flat: 1 }); } }),
    tho2: pet('#f6eeea', '#ffe0ea', p => { snout(p, '#ffffff', '#ff7aa2'); for (const s of [-1, 1]) { p.ball(s * .24, 2.6, 0, .17, '#f6eeea', { seg: 9, sy: 3.4, rz: -s * .14 }); p.ball(s * .24, 2.6, .11, .09, '#ffb3c8', { seg: 7, sy: 4.4, rz: -s * .14 }); } }),
    gau: pet('#a8744a', '#e8c79a', p => { snout(p, '#e8c79a', INK); for (const s of [-1, 1]) { p.ball(s * .44, 2.18, 0, .24, '#a8744a', { seg: 10 }); p.ball(s * .44, 2.18, .12, .14, '#e8c79a', { seg: 8 }); } }),
    bo: pet('#ffffff', '#ffe3e8', p => { p.ball(0, 1.5, .5, .33, '#ffb3c4', { seg: 11, sy: .7, sz: .7 }); for (const s of [-1, 1]) { p.ball(s * .12, 1.54, .74, .045, '#a8605a', { seg: 5 }); p.ball(s * .72, 1.86, 0, .24, '#4a3a42', { seg: 8, sy: .55, sz: .6 }); p.cone(s * .38, 2.16, 0, .14, .46, '#e8cf9a', { seg: 8, rz: -s * .5 }); } p.ball(.28, 1.92, .3, .33, '#4a3a42', { seg: 9, sz: .8 }); p.ball(.2, 1.86, .6, .075, '#ffffff', { seg: 6 }); p.ball(-.42, .95, .28, .3, '#4a3a42', { seg: 8 }); }),
    doi: pet('#7a5fb8', '#cdb9f2', p => { for (const s of [-1, 1]) { p.cone(s * .36, 2.08, 0, .3, .66, '#7a5fb8', { seg: 5, rz: -s * .3 }); p.cone(s * .37, 2.1, .1, .17, .46, '#ffb3d1', { seg: 5, rz: -s * .3 }); p.box(s * .09, 1.42, .57, .07, .14, .05, '#ffffff', { flat: 1 }); for (let i = 0; i < 3; i++) p.ball(s * (.95 + i * .4), 1.2 + i * .14, -.1, .46 - i * .06, i % 2 ? '#6b50a8' : '#5d4496', { seg: 9, sz: .16, sy: 1.25 }); } p.ball(0, 1.6, .56, .08, '#ff7aa2', { seg: 6 }); }),
  };

  // ---------- đồ trong cảnh
  const txt = (p, x, y, z, s, w) => p.sign(x, y, z, s, { w, h: w, bg: 'none', fg: '#e0385a', board: false });
  // tờ giấy bị nhai nham nhở, chỉ còn một chữ
  const torn = s => p => { p.box(0, .5, 0, 3.4, 2.7, .1, '#fff6d8', { flat: 1 }); for (let i = 0; i < 6; i++) p.cone(-1.42 + i * .57, 3.2, 0, .29, .28 + (i % 3) * .16, '#fff6d8', { seg: 4, flat: 1, sz: .2 }); for (const [x, y, l] of [[-1, 2.85, .8], [.9, 2.8, .7], [-1.05, .85, .7], [.75, .8, 1]]) p.box(x, y, .07, l, .1, .03, '#a9bddf', { flat: 1 }); txt(p, 0, .1, .09, s, 3.5); for (const k of [-1, 1]) p.cyl(k * 1.2, 0, -.12, .09, 3, '#a86f42', { seg: 6 }); };
  const COL = ['#ff9fc4', '#8fd3ff', '#ffd97a'];
  const basket = (c, w) => p => p.at(0, 0, -2.1, 0, q => { q.cyl(0, 0, 0, 1, 1.05, '#d99a55', { r2: 1.4, seg: 16, open: 1 }); q.cyl(0, .12, 0, 1.06, .12, '#d99a55', { seg: 16 }); for (const y of [.3, .65]) q.ring(0, y, 0, 1.12 + y * .33, .06, '#b87a3a', { rx: PI / 2, seg: 18 }); q.ring(0, 1.05, 0, 1.4, .14, c, { rx: PI / 2, seg: 22 }); q.cyl(0, .8, 0, 1.3, .08, '#8a5a34', { seg: 16, flat: 1 }); if (w) q.at(0, .95, 0, 0, w.build, 1.35); });
  const bigPot = p => {
    for (let i = 0; i < 5; i++) p.cyl(Math.cos(i * 1.257) * .9, .12, Math.sin(i * 1.257) * .9, .2, 1.5, '#8a5a34', { rx: PI / 2, ry: i * 1.257, seg: 7 }); for (let i = 0; i < 9; i++) p.cone(Math.cos(i * .7) * 1.5, .1, Math.sin(i * .7) * 1.5, .32, .8 + (i % 3) * .2, i % 2 ? '#ff9f2e' : '#ffd23f', { seg: 6 });
    p.cyl(0, .75, 0, 1.75, .5, '#ff7a4d', { r2: 2.1, seg: 26 }); p.cyl(0, 1.25, 0, 2.1, 1.35, '#ff7a4d', { seg: 26 }); p.ring(0, 2.6, 0, 2.1, .17, '#e05a30', { rx: PI / 2, seg: 28 }); p.cyl(0, 2.4, 0, 2.02, .12, '#ffd97a', { seg: 26, flat: 1 }); for (const s of [-1, 1]) p.ring(s * 2.3, 1.9, 0, .38, .13, INK, { seg: 14 }); for (const s of [-1, 1]) p.ball(s * .55, 1.75, 2.06, .14, INK, { seg: 8 }); p.box(0, 1.4, 2.1, .7, .1, .08, INK, { flat: 1 });
    p.part(0, 2.5, 0, q => { for (let i = 0; i < 7; i++) q.ball(Math.cos(i * 2.4) * (.4 + i * .18), 0, Math.sin(i * 2.4) * (.4 + i * .18), .16 + (i % 3) * .07, '#fff0b8', { seg: 7 }); }, (g, t) => { g.position.y = 2.46 + Math.sin(t * 5) * .08; g.rotation.y = t * .5; });
    p.part(0, 3, 0, q => { for (let i = 0; i < 3; i++) q.ball((i - 1) * .7, i * .5, 0, .32 + i * .08, '#ffffff', { seg: 8 }); }, (g, t) => { const u = (t * .4) % 1; g.position.y = 2.9 + u * 1.4; g.scale.setScalar(Math.max(.05, Math.sin(u * PI) * .8)); });
  };
  const rock = p => { p.ball(0, .8, 0, 1.3, '#aab3c2', { seg: 9, sy: .85, sz: .7 }); p.ball(.9, .4, .1, .6, '#98a2b3', { seg: 7 }); p.ball(-.9, .35, .1, .5, '#b9c1ce', { seg: 7 }); p.sign(0, .3, 1, 'b c d', { w: 2.3, h: 1.15, bg: 'none', fg: '#2b2140', board: false }); };

  async function steps(m, lv) {
    const K = C.blocks.market, H = C.blocks.home, P = C.player, L1 = lv === 1, L3 = lv === 3, x = K.x, z = K.z + 8, used = new Set(), free = () => { while (P.frozen) C.freeze(false); m.shot(null); };
    const fresh = (s, n, not = []) => { const l = of(s).filter(w => !not.includes(w)); return [...G.shuffle(l.filter(w => !used.has(w.k))), ...G.shuffle(l.filter(w => used.has(w.k)))].slice(0, n).map(w => (used.add(w.k), w)); };
    const ba = m.npc('nhome'); m.clean(() => { if (ba) { ba.x = ba.home.x; ba.z = ba.home.z; ba.yaw = ba.home.yaw; } });

    // ---- mở: tới giằng lại tờ giấy từ miệng Dê Con
    let de = m.prop(goat({ paper: true }), x - 5.5, 0, z - 2, { ry: .6, s: 1.25 }); await m.go({ x: x - 4.2, z: z + .2 }, { say: T.toi, icon: '🐐', r: 2.6 });
    const g0 = L3 ? pick(GOM[3]) : [pick(GOM[lv])], s1 = g0[0], paper = m.prop(torn(s1), x - 5, .6, z - 1.4, { s: .4, shadow: false }); C.freeze(true); G.sfx('pop');
    de.remove(); de = m.prop(goat(), x - 5.5, 0, z - 2, { ry: .6, s: 1.25 }); await Promise.all([paper.move(x, 0, z - 7.4, 900, 2.5), m.tween(900, u => paper.g.scale.setScalar(.4 + u * .75)), de.move(x - 11.4, 0, z - 5, 900, 1.2)]);

    // ---- 1. NHẶT mọi món có âm đầu còn trên giấy
    {
      const good = fresh(s1, 3), near = L3 ? fresh(g0[1], 2) : [], rest = G.shuffle(ALL.filter(w => w.s !== s1 && !giong(w.s, s1) && !near.includes(w) && (!L1 || w.s.length === 1) && !(L3 && w.s === g0[1]))), no = [...near]; for (const w of rest) if (no.length < (L1 ? 2 : 4) && !no.some(v => v.s === w.s && !near.includes(v))) no.push(w); no.forEach(w => used.add(w.k));
      await m.collect({ key: `gom-${g0.join('-')}`, label: `Nhặt món có âm đầu ${s1}` + (L3 ? `, đừng nhầm ${g0[1]}` : ''), items: [...good.map(w => [w, true]), ...no.map(w => [w, false])].map(([w, ok]) => ({ ok, w, build: p => p.at(0, 0, 0, 0, w.build, 1.25) })),
        ask: [S.gom(s1), L3 ? S.gomC(...g0) : S.gomB(s1)], explain: o => [S.la(o.w), S.can(s1)], found: o => m.say(S.hit(o.w)) });
      paper.remove();
    }

    // ---- 2. MANG từng món tới giỏ cùng âm đầu (mức 3: giỏ chỉ có hình, bé tự nghĩ ra âm)
    {
      const set = pick(L3 ? GIO[3] : GIO[lv].filter(l => !l.includes(s1)).length ? GIO[lv].filter(l => !l.includes(s1)) : GIO[lv]), ss = L3 ? set.map(k => W[k].s) : set, heads = L3 ? set.map(k => W[k]) : [], few = L1 ? 9 : pick(range(3)), items = ss.flatMap((s, i) => fresh(s, i === few ? 1 : 2, heads).map(w => ({ w, bin: s, build: p => p.at(0, 0, 0, 0, w.build, 1.1) })));
      await m.sort({ key: `gio-${ss.join('-')}` + (L3 ? '-hinh' : ''), label: (L3 ? 'Cùng âm đầu với hình: ' : 'Xếp theo âm đầu: ') + ss.join(', '), gap: L1 ? 8 : 7.4, bins: ss.map((s, i) => ({ id: s, s, y: 4.2, color: COL[i], build: basket(COL[i], L3 && heads[i]), html: L3 ? '' : `<span style="font-size:88px;line-height:.95;color:#e0385a">${s}</span>` })), items,
        ask: [T.sort, L3 ? S.gio3(set) : S.gio(ss)], show: it => m.say(S.ten(it.w)), explain: (it, b) => [S.la(it.w), S.gioLa(b.s)], brief: it => S.la(it.w) });
    }

    // ---- 3. TỰ LÀM lại tờ danh sách bằng hình
    {
      const ss = pick(GIAY[lv]), n = ss.length, gap = n === 2 ? 8 : 6.2, at = i => (i - (n - 1) / 2) * gap, all = ss.map(s => { const ok = pick(of(s)), bad = []; for (const w of G.shuffle([...(L3 ? ss.flatMap(of) : ALL)])) if (w.s !== s && !giong(w.s, s) && bad.length < (L3 ? 3 : 2) && !bad.some(v => v.s === w.s && !L3)) bad.push(w); return [bad[0], ok, ...bad.slice(1)].map(w => ({ w, ok: w === ok })); }), cur = ss.map(() => 0), pic = [], keep = [];
      if (Math.random() < .5) all.forEach(l => { l.push(l.splice(1, 1)[0]); });
      const X = i => x + at(i), Z = z - 4.6, draw = (i, drop) => { if (pic[i]) pic[i].remove(); const r = (pic[i] = m.prop(p => p.at(0, 0, 0, 0, all[i][cur[i]].w.build, 1.3), X(i) + 1.55, drop ? 3.6 : 1.72, Z + .75, { shadow: false })); if (drop) r.move(X(i) + 1.55, 1.72, Z + .75, 260).catch(() => {}); }, set = (i, k, drop) => { cur[i] = k % all[i].length; draw(i, drop); }, okAt = i => all[i].findIndex(o => o.ok);
      await m.make({ okAt: n === 2 ? [7.8, 3.2] : [8.8, 3.3], shot: { x: 0, z: -1.6, y: 2, dist: n === 2 ? 19 : 21.5, pitch: .5 }, key: `giay-${ss.join('-')}`, label: 'Chọn hình đúng âm đầu: ' + ss.join(', '),
        build: api => { keep.push(m.prop(p => { const w = n * gap + .6; p.box(0, 0, 0, w, 1.6, 2, '#e8b06c', { top: '#f3c587' }); ss.forEach((s, i) => p.box(at(i), .25, 1.01, gap - 1, 1.1, .05, COL[i], { flat: 1 })); p.box(0, 1.6, -.75, w - .4, 3.4, .14, '#fff6d8', { flat: 1 }); for (const s of [-1, 1]) p.cyl(s * (w / 2 - .1), 0, -.75, .14, 5.3, '#a86f42', { seg: 8 }); for (let i = 1; i < n; i++) p.box((i - n / 2) * gap, 1.7, -.66, .08, 3.1, .04, '#a9bddf', { flat: 1 }); ss.forEach((s, i) => txt(p, at(i) - 1.55, 1.7, -.63, s, 3.4)); }, x, 0, Z, { shadow: false })); ss.forEach((s, i) => { draw(i); api.pad(at(i), -.2, '🔄', () => { set(i, cur[i] + 1, true); return m.say(S.ten(all[i][cur[i]].w)); }, { color: COL[i], y: .75 }); }); },
        check: () => { const i = ss.findIndex((s, k) => !all[k][cur[k]].ok); return i < 0 || { s: ss[i], w: all[i][cur[i]].w }; }, reset: () => ss.forEach((s, i) => set(i, 0)), wrong: () => ss.forEach((s, i) => set(i, i ? okAt(i) : 0)), solve: async fast => { for (const i of ss.keys()) { set(i, okAt(i), true); if (!fast) await m.say(S.hit(all[i][cur[i]].w)); } },
        ask: [T.giay, S.giay(ss)], explain: r => [S.la(r.w), S.dong(r.s)] });
      [...keep, ...pic].forEach(r => r.remove());
    }

    // ---- Dê Con nhảy tót lên đầu bé
    C.freeze(true); m.shot({ x: P.x, z: P.z, y: 2.4, yaw: 0, dist: 11, pitch: .3 }); { const say = m.say(T.dau); say.catch(() => {}); await de.move(P.x - 3.4, 0, P.z, 800, 1.4); await de.move(P.x, 2.5, P.z, 650, 2); de.remove(); P.yaw = 0; m.carry({ build: p => p.at(0, 0, 0, 0, goat({ still: true }), 1.05) }); G.sfx('pop'); m.play('cheer', 700).catch(() => {}); await say; } free();
    await m.ride('buggy', { say: T.xe });

    // ---- 4. ĐI TỚI nơi có âm đầu đúng để lấy cái nồi (mức 2, 3)
    const potGoat = { build: p => p.at(0, 0, 0, 0, goat({ still: true, pot: true }), 1.05) };
    if (!L1) {
      const l = pick(DI[lv]), k0 = l[0], clue = L3 ? W[pick(NOI[k0][2])] : null, view = l.slice().sort((a, b) => NOI[a][1].localeCompare(NOI[b][1]));
      const look = async () => { C.freeze(true); await m.say(clue ? S.noi3(clue) : S.noi(NOI[k0][0])); const say = m.say(S.ba(view)); say.catch(() => {}); for (const k of view) { const b = C.blocks[k]; m.shot({ x: b.x, z: b.z + 1, y: 4, yaw: 0, dist: 36, pitch: .45 }); await m.nap(1150); } await say; m.shot(null); };
      await m.choose({ key: `noi-${k0}` + (clue ? '-' + clue.k : ''), label: clue ? `Nơi cùng âm đầu với ${clue.n}` : `Nơi bắt đầu bằng âm ${NOI[k0][0]}`, options: l.map(k => ({ ok: k === k0, k, at: k, y: 6, html: `${C.blocks[k].icon}<small>${NOI[k][1]}</small>` })), ask: look, explain: o => [S.day(o.k), clue ? S.la(clue) : S.can(NOI[k0][0])], brief: o => [S.day(o.k), S.day(k0)],
        after: async () => { const r = m.prop(smallPot, P.x, 11, P.z, { shadow: false, s: 1.1 }); m.shot({ x: P.x, z: P.z, y: 3, yaw: 0, dist: 13, pitch: .3 }); const say = m.say(T.noi); say.catch(() => {}); await r.move(P.x, 5, P.z, 900); r.remove(); m.carry(potGoat); G.sfx('star'); await say; m.shot(null); } });
    }
    free(); if (ba) { ba.x = H.x - 3.7; ba.z = H.z + 1; }
    await m.go({ x: H.x - 9, z: H.z + 19.4 }, { say: T.ve, icon: '🏡', r: 5.5 }); m.unride(); m.at = 'home';

    // ---- 5. NẤU CANH: bỏ từng món theo thứ tự âm đầu vừa nghe
    const hx = H.x, hz = H.z + .6; const pot = m.prop(bigPot, hx, 0, hz, { sr: 2.4 }); if (!L1) m.tween(1200, u => pot.g.scale.setScalar(.35 + u * .65)).catch(() => {}); m.carry(null); de = m.prop(goat(), P.x, 2.4, P.z, { s: 1.25, ry: -.5 }); de.move(hx + 5.4, 0, hz + 1, 1000, 3).catch(() => {}); await m.go({ x: H.x, z: H.z + 11 }, { icon: '🍲', r: 4 });
    {
      const ss = pick(CANH[lv]), good = ss.map(s => pick(EAT.filter(w => w.s === s))), no = some(EAT.filter(w => !ss.includes(w.s) && !ss.some(s => giong(s, w.s))), lv - 1), items = [...good.map((w, pos) => ({ w, pos })), ...no.map(w => ({ w }))].map(o => ({ ...o, build: p => p.at(0, .15, 0, 0, o.w.build, 1.2) }));
      await m.order({ key: `canh-${ss.join('-')}`, label: 'Bỏ vào nồi theo âm đầu: ' + ss.join(', '), gap: items.length > 4 ? 4.4 : 5.4, shot: { y: 2.6 }, items, ask: [T.canh, S.canh(ss)], explain: (o, k) => [S.la(o.w), S.giuo(ss[k])],
        placed: async o => { const st = C.W.pads.find(s => s.o === o); if (st) st.pad.g.visible = false; const r = m.prop(o.w.build, st ? st.x : P.x, .3, st ? st.z : P.z, { shadow: false, s: 1.2 }); const say = m.say(S.hit(o.w)); say.catch(() => {}); await r.move(hx, 2.1, hz, 800, 3.2); r.remove(); G.sfx('pop'); for (let i = 0; i < 6; i++) { const a = i * 1.047, d = m.prop(p => p.ball(0, 0, 0, .2, '#ffe08a', { seg: 7 }), hx, 2.5, hz, { shadow: false }); d.move(hx + Math.cos(a) * 2.8, .1, hz + Math.sin(a) * 2, 520, 1.6).then(() => d.remove()).catch(() => {}); } await say; } });
    }

    // ---- bất ngờ: Dê Con ợ ra mảnh giấy cuối cùng
    C.freeze(true); m.shot({ x: hx + 4.4, z: hz + 1.4, y: 1.9, yaw: 0, dist: 10.5, pitch: .24 }); const last = m.prop(torn('d'), hx + 5.4, 1.4, hz + 1.8, { s: .06, shadow: false });
    { const say = m.say(T.o); say.catch(() => {}); await m.tween(700, u => { de.g.scale.set(1.25 + u * .45, 1.25 + u * .1, 1.25 + u * .35); }); G.sfx('pop'); m.tween(260, u => { de.g.scale.set(1.7 - u * .45, 1.35 - u * .1, 1.6 - u * .35); }).catch(() => {}); for (let i = 0; i < 8; i++) { const r = m.prop(p => p.box(0, 0, 0, .3, .22, .04, i % 2 ? '#fff6d8' : '#ffe9a8', { flat: 1 }), hx + 5, 2.2, hz + 2, { shadow: false }); r.move(hx + 1.5 + i * .95, .05, hz + 2.6 + (i % 3) * .5, 700 + i * 60, 1.5).then(() => r.remove()).catch(() => {}); } await Promise.all([m.tween(800, u => last.g.scale.setScalar(.06 + u * .74)), last.move(hx + 2.2, .2, hz + 2.6, 800, 1.8)]); await say; await m.nap(300); }
    last.move(hx - 9.6, 0, hz + 3.4, 700, 1.5).catch(() => {}); de.g.visible = false;

    // ---- 6. KHÁCH QUÝ là ai?
    {
      const l = pick(KHACH[lv]); await m.choose({ key: 'khach-' + l.join('-'), label: L3 ? 'Có sừng, âm đầu d' : 'Bạn có âm đầu d', gap: 6.6, options: l.map(k => ({ ok: k === 'de', k, build: p => p.at(0, 0, -1.7, 0, B[k], k === 'de' ? 1.4 : 1.15) })), ask: [L3 ? T.khach3 : T.khach, T.ai],
        explain: o => (o.k === 'doi' ? [S.ban('doi'), T.kSung] : [S.ban(o.k), S.can('d')]), after: () => m.say(T.aha, 'nhome') });
    }

    // ---- tiệc canh: bà viết danh sách lên đá, Dê Con vẫn gặm thử
    C.freeze(true); last.remove(); de.remove(); const fx = hx, fz = hz + 5.2; de = m.prop(goat({ party: true }), fx - 1.9, 0, fz, { s: 1.35, ry: 1.1 }); m.shot({ x: fx, z: fz - 1, y: 2.1, yaw: 0, dist: 13, pitch: .28 }); await m.walk(fx + 3.6, fz + 2.2); P.yaw = -1.2;
    if (ba) { ba.x = hx - 4.6; ba.z = hz + 3.4; ba.anim = 'cheer'; } const st = m.prop(rock, fx + 1, 9, fz, { ry: -.15 }), say = m.say(T.da, 'nhome'); say.catch(() => {}); await st.move(fx + 1, 0, fz, 700); G.sfx('pop');
    const col = ['#ff8fb0', '#6cc4f5', '#ffd23f', '#7ed957', '#b48cff']; range(10).forEach(i => { m.prop(p => { p.ball(0, 0, 0, .4, col[i % 5], { seg: 10, sy: 1.2 }); p.cyl(0, -1.4, 0, .02, 1, '#ffffff', { seg: 4 }); }, fx - 8 + i * 1.8, 1, fz - 3.6, { shadow: false }).move(fx - 8 + i * 1.8, 4.6 + (i % 3) * .7, fz - 3.6, 1300 + i * 80).catch(() => {}); });
    await m.tween(1500, u => { const k = Math.abs(Math.sin(u * 12)); de.g.position.x = fx - 1.9 + k * .4; de.g.rotation.x = k * .12; st.g.rotation.z = k * .05; }); await say; C.player.yaw = -1.2; m.play('cheer', 1200).catch(() => {}); G.sfx('win');
  }

  // ---------- mọi câu có thể đọc
  const lines = () => {
    const o = Object.values(T), every = Object.keys(SND);
    every.forEach(s => o.push(S.can(s), S.gioLa(s), S.dong(s), S.giuo(s))); ALL.forEach(w => o.push(S.hit(w), S.la(w), S.ten(w)));
    [...GOM[1], ...GOM[2], ...GOM[3].map(l => l[0])].forEach(s => o.push(S.gom(s), S.gomB(s))); GOM[3].forEach(l => o.push(S.gomC(...l)));
    [...GIO[1], ...GIO[2]].forEach(l => o.push(S.gio(l))); GIO[3].forEach(l => o.push(S.gio3(l))); [1, 2, 3].forEach(v => { GIAY[v].forEach(l => o.push(S.giay(l))); CANH[v].forEach(l => o.push(S.canh(l))); });
    Object.keys(NOI).forEach(k => { o.push(S.day(k), S.noi(NOI[k][0])); (NOI[k][2] || []).forEach(w => o.push(S.noi3(W[w]))); }); [...DI[2], ...DI[3]].forEach(l => o.push(S.ba(l.slice().sort((a, b) => NOI[a][1].localeCompare(NOI[b][1]))))); Object.keys(BAN).forEach(k => o.push(S.ban(k)));
    return [...new Set(o)];
  };

  C.mission({ id: 'amdau2', kid: 'bum', area: 'tv', skill: 'tv.am', title: 'Dê Con ăn mất danh sách', icon: '🐐', giver: 'nmarket', levels: 3, total: [5, 6, 6], story, end, steps, lines });
})();

