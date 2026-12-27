// ===== Trong nhà: Lều Thám Hiểm ở Khu Cắm Trại. Bật đèn dây, làm bóng con vật, ngủ túi ngủ, đàn cho đom đóm, xếp ba lô, nối chòm sao =====
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, EN = C.EN, sin = Math.sin, cos = Math.cos, both = (v, e) => (G.KID === 'bean' ? EN(e) : v), ID = 'r_camp';
  const CREAM = '#fff3d9', CORAL = '#ff8a5c', WOOD = '#a86c3a', WOOD2 = '#c98f57', INK = '#2b2140', RED = '#ee5a4a', TEAL = '#2fb8ac', SUN = '#ffd23f', NAVY = '#2b3a78', PINK = '#ff8fb4', SKY = '#4db8f0', GRN = '#63b95a', PUR = '#9a7be0';
  const W = 24, D = 16, H = 4.6, top = x => H + 5 * (1 - Math.abs(x) / 12), RAIN = ['#ff5f5f', '#ffa53a', '#ffe14d', '#6ddb62', '#4fc3ff', '#b68bff'];
  const note = (...a) => { if (C.on && G.BK && G.BK.note) G.BK.note(...a); }, ease = u => u * u * (3 - 2 * u), clamp = (v, a, b) => Math.max(a, Math.min(b, v)), pick = (n, old) => { let k; do k = Math.floor(Math.random() * n); while (n > 1 && k === old); return k; };
  // trạng thái của lều: giữ nguyên khi bé ra rồi vào lại. Mọi thứ tự trôi về đích trong tick nên bé thoát giữa chừng cũng không kẹt
  const S = { on: false, mode: 0, night: null, n: 0, free: 0, dance: null, flies: 0, pack: 0, found: [], uke: null, shadow: -1, sky: -1, song: -1, dream: -1 };

  // ---------- cọ riêng
  const geo = {}, mem = (k, f) => geo[k] || (geo[k] = f(window.THREE));
  const round = g => { g.setAttribute('normal', g.attributes.position.clone()); return g; };
  const gem = () => mem('gem', T => round(new T.IcosahedronGeometry(1, 0))), orb = () => mem('orb', T => round(new T.IcosahedronGeometry(1, 1))), bulb = () => mem('bulb', T => new T.SphereGeometry(1, 7, 3));
  // hộp bo cạnh nhẹ: 44 tam giác, pháp tuyến mượt
  const softGeo = (w, h, d, b) => mem(`s${w}_${h}_${d}_${b}`, T => {
    const P = [], N = [], I = [], id = (sx, sy, sz, a) => ((sx > 0 ? 4 : 0) + (sy > 0 ? 2 : 0) + (sz > 0 ? 1 : 0)) * 3 + a, tri = (a, b2, c) => { const v = k => new T.Vector3(P[k * 3], P[k * 3 + 1], P[k * 3 + 2]), n = new T.Vector3(N[a * 3] + N[b2 * 3] + N[c * 3], N[a * 3 + 1] + N[b2 * 3 + 1] + N[c * 3 + 1], N[a * 3 + 2] + N[b2 * 3 + 2] + N[c * 3 + 2]); v(b2).sub(v(a)).cross(v(c).sub(v(a))).dot(n) > 0 ? I.push(a, b2, c) : I.push(a, c, b2); }, four = (a, b2, c, e) => { tri(a, b2, c); tri(a, c, e); };
    for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) for (let a = 0; a < 3; a++) { const q = [x, y, z].map((v, k) => v * ([w, h, d][k] / 2 - (k === a ? 0 : b))); P.push(q[0], q[1] + h / 2, q[2]); N.push(a === 0 ? x : 0, a === 1 ? y : 0, a === 2 ? z : 0); }
    for (let a = 0; a < 3; a++) { const u = (a + 1) % 3, v = (a + 2) % 3, k = (i, j, l, ax) => { const c = []; c[a] = i; c[u] = j; c[v] = l; return id(c[0], c[1], c[2], ax); }; for (const i of [-1, 1]) { four(k(i, -1, -1, a), k(i, 1, -1, a), k(i, 1, 1, a), k(i, -1, 1, a)); for (const j of [-1, 1]) four(k(i, j, -1, a), k(i, j, 1, a), k(i, j, 1, u), k(i, j, -1, u)); } }
    for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) tri(id(x, y, z, 0), id(x, y, z, 1), id(x, y, z, 2));
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setIndex(I); return g;
  });
  // máy quay trong nhà luôn ở phía nam, nhìn xuống: bỏ những mặt quay về bắc và úp xuống, không góc nào thấy được. cut = false cho phần xoay quanh trục đứng (chỉ bỏ mặt úp xuống)
  const slim = (p, cut) => {
    const raw = p.raw; p.soft = function (x, y, z, w, h, d, c, o = {}) { if (o.solid) this.solid(x, z, w, d); return this.raw(softGeo(w, h, d, Math.min(o.b || .25, w / 2.2, h / 2.2, d / 2.2)), x, y, z, 1, 1, 1, c, o); };
    const cyl = p.cyl, ball = p.ball; p.cyl = function (x, y, z, r, h, c, o = {}) { return cyl.call(this, x, y, z, r, h, c, r < .6 && (o.seg || 14) > 8 ? { ...o, seg: 8 } : o); }; p.ball = function (x, y, z, r, c, o = {}) { return ball.call(this, x, y, z, r, c, r < .45 && (o.seg || 12) > 7 ? { ...o, seg: 7 } : o); };
    p.ring = function (x, y, z, r, k, c, o = {}) { return this.raw(mem(`r${(k / r).toFixed(2)}_${o.seg || 12}`, T => new T.TorusGeometry(1, k / r, 4, o.seg || 12)), x, y, z, r, r, r, c, o); };
    p.disc = function (x, z, r, c, y = .06, o = {}) { const n = o.seg || 24; return this.raw(mem('d' + n, T => new T.CircleGeometry(1, n).rotateX(-PI / 2)), x, y, z, r, 1, r, c, { flat: 1, ...o }); };
    p.raw = function (...a) { const n = this.I.length; raw.apply(this, a); const t = this.I.splice(n), P = this.P; for (let i = 0; i < t.length; i += 3) { const [a0, b0, c0] = [t[i] * 3, t[i + 1] * 3, t[i + 2] * 3], ux = P[b0] - P[a0], uy = P[b0 + 1] - P[a0 + 1], uz = P[b0 + 2] - P[a0 + 2], vx = P[c0] - P[a0], vy = P[c0 + 1] - P[a0 + 1], vz = P[c0 + 2] - P[a0 + 2], nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx, L = Math.hypot(nx, ny, nz); if (L > 1e-7 && (cut ? nz + .9 * Math.abs(nx) : Math.hypot(nx, nz)) + Math.max(1.7 * ny, -.12 * ny) > -.02 * L) this.I.push(t[i], t[i + 1], t[i + 2]); } return this; };
    return p;
  };
  const face = (p, x, y, z, r, c, n = 22) => p.raw(mem('f' + n, T => new T.CircleGeometry(1, n)), x, y, z, r, r, 1, c, { flat: 1 });
  const bead = (p, x, y, z, r, c, o = {}) => p.raw(r < .3 ? gem() : orb(), x, y, z, r * (o.sx || 1), r * (o.sy || 1), r * (o.sz || 1), c, o);
  const quad = (p, a, b, c, d, color, o) => { const T = p.T, g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([...a, ...b, ...c, ...d], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.computeVertexNormals(); return p.raw(g, 0, 0, 0, 1, 1, 1, color, { flat: 1, ...o }); };   // ngược chiều kim đồng hồ nhìn từ mặt trước
  const bar = (p, a, b, r, c, seg = 7) => { const T = p.T, v = new T.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), L = v.length(), e = new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), v.normalize())); return p.cyl(a[0], a[1], a[2], r, L, c, { seg, rx: e.x, ry: e.y, rz: e.z, open: r < .1 }); };
  const log = (p, x, z, r, L, ry) => p.at(x, 0, z, ry, q => { q.cyl(-L / 2, r, 0, r, L, WOOD, { rz: -PI / 2, seg: 10, open: 1 }); for (const s of [-1, 1]) { q.cyl(s * L / 2 - .02, r, 0, r * .98, .04, '#f0cf98', { rz: -PI / 2, seg: 10, flat: 1 }); q.cyl(s * (L / 2 + .02) - .02, r, 0, r * .55, .04, '#dcae6c', { rz: -PI / 2, seg: 8, flat: 1 }); } });
  const mug = (p, x, y, z, c, ry = 0) => p.at(x, y, z, ry, q => { q.cyl(0, 0, 0, .2, .38, c, { seg: 9 }); q.cyl(0, .37, 0, .165, .03, '#6b3f26', { seg: 9, flat: 1 }); q.ring(.24, .19, 0, .11, .035, c, { seg: 6 }); q.box(.02, .39, .02, .13, .08, .13, '#ffffff', { ry: .5 }); });
  const pine = (p, x, z, s, a = '#2f7f62', b = '#5fbf7e') => { p.cyl(x, -1.1, z, .35 * s, 1.6 * s, '#7a4a28', { seg: 4, open: 1 }); for (let i = 0; i < 4; i++) p.raw(mem('pine', T => new T.ConeGeometry(1, 1, 7, 1, true).translate(0, .5, 0)), x, -1.1 + (1 + i * 1.35) * s, z, (2 - i * .42) * s, 2.2 * s, (2 - i * .42) * s, a, { top: b, ry: i * .5 }); };
  const smile = (p, x, y, z, r) => { for (const s of [-1, 1]) { bead(p, x + s * r * .4, y + r * .12, z, r * .13, INK, { sz: .5 }); bead(p, x + s * r * .62, y - r * .18, z, r * .15, '#ff9fb2', { sz: .4 }); } for (let i = 0; i < 5; i++) { const a = PI * (1.22 + i * .14); bead(p, x + cos(a) * r * .3, y - r * .02 + sin(a) * r * .28, z, r * .055, INK, { sz: .5 }); } };

  // ---------- chòm sao: điểm và nét nối
  const STARS = [
    { v: 'Chòm Bắc Đẩu giống cái muôi múc canh!', e: 'It looks like a big spoon!', p: [[-3.4, 1.15], [-2.2, 1.45], [-1.1, .95], [0, .55], [.2, -.8], [1.9, -.85], [2.25, .75]], l: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 3]] },
    { v: 'Chòm Thiên Hậu giống chữ vê kép!', e: 'Look! A letter W!', p: [[-2.6, 1.1], [-1.3, -.9], [0, .35], [1.3, -1], [2.6, 1]], l: [[0, 1], [1, 2], [2, 3], [3, 4]] },
    { v: 'Chòm Thợ Săn có ba sao làm thắt lưng!', e: 'Three stars make a belt!', p: [[-1.5, 2], [1.3, 1.8], [.55, .15], [0, 0], [-.55, -.15], [1.5, -1.9], [-1.2, -2.1]], l: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0], [2, 5], [4, 6]] },
  ];

  // ---------- bóng con vật: mỗi con vẽ bằng các miếng dẹt, có một phần vẫy (tai, cánh, vòi)
  const flat = (p, c, n = 18) => (x, y, rx, ry, rz = 0) => p.raw(mem('disc' + n, T => new T.CircleGeometry(1, n)), x, y, 0, rx, ry, 1, c, { rz, flat: 1 });
  const tri = (p, c) => (x, y, r, h, rz = 0) => p.raw(mem('tri', T => new T.CircleGeometry(1, 3, PI / 2).translate(0, .5, 0).scale(1 / .866, 1 / 1.5, 1)), x, y, 0, r, h, 1, c, { rz, flat: 1 });
  const SHOW = [
    { v: 'Bóng con thỏ kìa!', e: "It's a bunny!", go: 'hop', draw: f => { f(0, -.55, .62, .5); f(.55, .1, .36, .33); f(-.62, -.45, .2, .2); f(.35, -.98, .4, .12); f(-.25, -.98, .34, .12); }, at: [.5, .35], move: f => { f(-.12, .5, .11, .5, .25); f(.16, .5, .11, .5, -.12); }, w: [.18, 9] },
    { v: 'Bóng con chim đang bay!', e: "It's a bird!", go: 'fly', draw: (f, t) => { f(0, 0, .68, .3); f(.62, .22, .27, .25); t(.84, .22, .13, .4, -PI / 2); t(-.55, 0, .32, .7, PI / 2 + .2); }, at: [-.05, .12], move: f => { f(-.18, .5, .26, .62, .35); }, w: [.55, 9] },
    { v: 'Bóng con voi kìa!', e: "It's an elephant!", go: 'walk', draw: f => { f(-.15, 0, .85, .62); f(.75, .3, .46, .45); for (const x of [-.75, -.4, .15, .45]) f(x, -.72, .15, .42); f(-1, -.05, .05, .4, -.3); }, at: [1.1, .25], move: f => { f(.06, -.25, .14, .4, .15); f(.18, -.62, .11, .3, .5); f(.36, -.83, .16, .1); }, w: [.22, 5] },
    { v: 'Bóng con rùa bò chậm ghê!', e: "It's a turtle!", go: 'walk', draw: f => { f(0, .02, .92, .58); f(0, -.32, 1, .16); f(-.55, -.55, .2, .24, .3); f(.5, -.55, .2, .24, -.3); f(-1.02, -.3, .2, .07, .3); }, at: [.85, -.1], move: f => { f(.2, .06, .34, .13, .4); f(.5, .24, .25, .22); }, w: [.13, 4] },
    { v: 'Bóng con cá đang bơi!', e: "It's a fish!", go: 'fly', draw: (f, t) => { f(0, 0, .85, .48); t(-.1, .3, .3, .42, .2); t(-.1, -.3, .25, .35, PI - .2); }, at: [-.7, 0], move: (f, t) => { t(.1, 0, .5, .75, -PI / 2 + PI); t(-.72, 0, .42, .5, -PI / 2); }, w: [.24, 8] },
  ];
  const beast = (p, a, c) => { a.draw(flat(p, c), tri(p, c)); p.part(a.at[0], a.at[1], 0, q => a.move(flat(q, c), tri(q, c)), (g, t) => { g.rotation.z = sin(t * a.w[1]) * a.w[0]; }); };

  // ---------- đồ trong ba lô: [chỗ trên thảm x, z, cách vẽ]
  const ITEMS = [
    [-10.9, 5.6, p => { p.cyl(-.45, .2, 0, .19, .75, RED, { rz: -PI / 2, seg: 10 }); p.cyl(.28, .2, 0, .19, .25, '#ffd9a0', { r2: .3, rz: -PI / 2, seg: 10 }); p.cyl(.52, .2, 0, .25, .04, '#fffbd0', { rz: -PI / 2, seg: 10, flat: 1 }); p.box(-.1, .37, 0, .2, .07, .12, SUN); }],           // đèn pin
    [-9.5, 6.2, p => { p.cyl(0, 0, 0, .26, .72, SKY, { seg: 11, top: '#a5e2ff' }); p.cyl(0, .72, 0, .26, .14, '#ffffff', { r2: .14, seg: 11 }); p.cyl(0, .84, 0, .16, .17, NAVY, { seg: 9 }); p.cyl(0, .26, 0, .268, .2, '#ffffff', { seg: 11, flat: 1 }); bead(p, 0, .36, .27, .07, SKY); }],   // bình nước
    [-8.1, 6.1, p => { p.cyl(-.62, .33, 0, .33, 1.24, GRN, { rz: -PI / 2, seg: 12 }); for (const s of [-1, 1]) { p.cyl(s * .38 - .05, .33, 0, .35, .1, '#fff3d9', { rz: -PI / 2, seg: 12 }); p.cyl(s * .625 - .01, .33, 0, .2, .03, '#a7e08f', { rz: -PI / 2, seg: 9, flat: 1 }); } }],       // chăn cuộn
    [-10.9, 1.2, p => { p.cyl(0, 0, 0, .62, .06, '#f3cd72', { seg: 16 }); p.ball(0, .06, 0, .36, '#f3cd72', { seg: 10, sy: .8 }); p.cyl(0, .06, 0, .385, .12, CORAL, { seg: 12 }); }],                                                                                                       // mũ
    [-9.4, .7, p => { p.soft(0, 0, 0, .8, .5, .5, '#ffffff', { b: .1 }); p.box(0, .16, .25, .34, .11, .03, GRN, { flat: 1 }); p.box(0, .05, .25, .11, .33, .03, GRN, { flat: 1 }); p.box(0, .5, 0, .3, .07, .08, INK); }],                                                                      // túi băng cá nhân
    [-7.9, .9, p => { p.soft(0, 0, 0, .7, .24, .55, WOOD2, { b: .06 }); for (const s of [-1, 1]) { p.cyl(s * .2, .2, -.3, .17, .62, '#3a4a86', { rx: PI / 2, r2: .13, seg: 9 }); p.cyl(s * .2, .2, .3, .19, .07, SUN, { rx: PI / 2, seg: 9 }); } p.box(0, .22, 0, .2, .09, .25, '#3a4a86'); }],   // ống nhòm
  ];
  const BAG = [-9.4, 3.4];

  C.room({
    id: ID, block: 'camp', door: [8, -3.3], icon: '⛺', name: 'Lều Thám Hiểm', size: [W, D], wall: '#ffd9a8', floor: '#e6b57c', plank: '#cf9a60', high: H, bg: '#8d78cf',
    build(p) {
      slim(p, true);
      // ---- rừng thông quanh lều, trăng
      p.slab(0, 2, 84, 60, '#6dba72', -.3); for (const [x, z, r] of [[-20, -8, 7], [19, -12, 8], [0, -17, 9]]) p.disc(x, z, r, '#80cc80', -.27, { seg: 12 });
      [[-17, -13, 1.5], [-13.5, -16, 2], [-9.5, -14, 1.55], [6, -17, 2], [10, -14, 1.6], [14, -16, 2.1], [18, -12, 1.5], [-17.5, -5, 1.2], [17.8, -4.5, 1.25], [-20, 1, 1.4], [20.5, 2, 1.3]].forEach(([x, z, s], i) => pine(p, x, z, s, i % 2 ? '#2c7a68' : '#358a5e', i % 2 ? '#55b389' : '#74c97c'));
      // ---- vách vải sọc, mái hiên, viền sóng
      const n = 16, w = W / n, zb = -D / 2 + .06, zf = -6.3;
      for (let i = 0; i < n; i++) {
        const a = -W / 2 + i * w, b = a + w, c = i % 2 ? CREAM : CORAL, c2 = i % 2 ? '#fffaf0' : '#ffb07f';
        quad(p, [a, 0, zb], [b, 0, zb], [b, top(b), zb], [a, top(a), zb], c, { top: c2 });
        quad(p, [a, top(a) + .1, zf], [b, top(b) + .1, zf], [b, top(b) + .1, zb - .5], [a, top(a) + .1, zb - .5], i % 2 ? '#ffffff' : '#ff7d4f');
        p.raw(mem('half', T => new T.CircleGeometry(1, 7, PI, PI)), (a + b) / 2, (top(a) + top(b)) / 2 + .12, zf + .02, w / 2, .62, 1, i % 2 ? '#ffffff' : '#ff7d4f', { flat: 1, rz: Math.atan2(top(b) - top(a), w) });
      }
      for (const s of [-1, 1]) for (let i = 0; i < 11; i++) { const L = D / 11, z = -D / 2 + (i + .5) * L, x = s * (W / 2 - .03); quad(p, [x, 0, z - s * L / 2], [x, 0, z + s * L / 2], [x, H, z + s * L / 2], [x, H, z - s * L / 2], i % 2 ? CREAM : CORAL, { top: i % 2 ? '#fffaf0' : '#ffb07f' }); p.raw(mem('half2', T => new T.CircleGeometry(1, 7, PI, PI)), s * (W / 2 - .3), H + .05, z, L / 2, .5, 1, i % 2 ? '#ffffff' : '#ff7d4f', { flat: 1, ry: -s * PI / 2 }); }
      // khung gỗ
      for (const s of [-1, 1]) { bar(p, [s * 12.1, H + .02, zf - .1], [0, 9.72, zf - .1], .16, WOOD, 8); p.cyl(s * 11.75, 0, zf - .1, .2, H + .2, WOOD, { seg: 8, open: 1 }); p.cyl(s * 11.75, 0, 7.6, .2, H + .4, WOOD, { seg: 8, open: 1 }); p.ball(s * 11.75, H + .5, 7.6, .27, SUN, { seg: 8 }); p.cyl(s * 12.02, H, -D / 2, .24, D, '#f7c98f', { rx: PI / 2, seg: 8 }); }
      p.ball(0, 9.8, zf - .1, .34, SUN, { seg: 9 });
      p.sign(0, 7.05, zb + .16, 'LỀU THÁM HIỂM', { w: 4.6, h: 1.05, bg: '#3f8f63', fg: '#fff7dc', frame: WOOD });
      // huy hiệu bầu trời: chưa tìm thì sao mờ, tìm được bằng kính thiên văn thì sáng vàng
      STARS.forEach((s, k) => { const x = (k - 1) * 4.6, y = k === 1 ? 5.95 : 5.6; face(p, x, y, zb + .06, 1.04, SUN, 26); face(p, x, y, zb + .1, .93, NAVY, 26); s.p.forEach(([a, b]) => face(p, x + a * .24, y + b * .24, zb + .13, .05, '#8b97d8', 5)); });

      // ---- màn chiếu bóng ở giữa
      p.box(0, .75, zb + .06, 5.7, 3.75, .1, WOOD); p.box(0, .95, zb + .1, 5.3, 3.35, .1, '#fff8e2', { flat: 1 }); p.cyl(-3, 4.5, zb + .16, .14, 6, WOOD, { rz: -PI / 2, seg: 8 }); for (const s of [-1, 1]) p.ball(s * 3.05, 4.5, zb + .16, .22, SUN, { seg: 8 });
      p.at(2.5, 0, -6.75, 0, q => { q.box(0, 0, 0, 1.3, .7, .8, WOOD2, { solid: true }); for (const y of [.12, .42]) q.box(0, y, .41, 1.34, .14, .06, WOOD); [[-.4, .1, 0], [0, -.05, 1], [.4, .1, 3]].forEach(([x, z, k]) => { q.cyl(x, .5, z, .03, .75, '#f0cf98', { seg: 5 }); q.at(x, 1.45, z, 0, e => SHOW[k].draw(flat(e, [PUR, TEAL, RED][k % 3], 9), tri(e, [PUR, TEAL, RED][k % 3])), .3); }); });   // thùng con rối que
      p.at(1.9, 0, -2.3, 0, q => { q.cyl(0, 0, 0, .42, .8, WOOD, { seg: 10 }); q.cyl(0, .8, 0, .44, .05, '#f0cf98', { seg: 10, flat: 1 }); q.at(0, 1.1, 0, .3, e => { e.cyl(0, 0, .5, .2, .75, TEAL, { rx: -PI / 2, seg: 10 }); e.cyl(0, 0, -.2, .2, .28, SUN, { rx: -PI / 2, r2: .34, seg: 12 }); e.cyl(0, 0, -.48, .3, .03, '#fffbd0', { rx: -PI / 2, seg: 12, flat: 1 }); }); q.post(0, 0, .45); });   // đèn pin trên gốc cây

      // ---- cần gạt đèn dây
      p.at(-4.3, 0, -6.9, 0, q => { q.cyl(0, 0, 0, .7, .22, WOOD, { seg: 12 }); q.soft(0, .2, 0, .95, 1.75, .6, TEAL, { b: .14 }); q.soft(0, 1.02, .3, .62, .62, .1, CREAM, { b: .04 }); q.sign(0, 1.04, .37, '💡', { w: .54, h: .54, bg: 'none', board: false }); for (let i = 0; i < 3; i++) bead(q, -.22 + i * .22, .7, .32, .075, RAIN[i * 2]); q.box(0, .35, .3, .5, .16, .05, NAVY); bar(q, [0, 1.9, -.1], [0, 4.4, -.75], .05, INK, 5); q.post(0, 0, .75); });

      // ---- góc ngủ: hai túi ngủ, gối, gấu bông, dép
      p.soft(-8.3, 0, -5.4, 6.6, .12, 5, '#8fd0c4', { b: .05 }); p.soft(-8.3, .03, -5.4, 6, .12, 4.4, '#c6eee3', { b: .05 });
      [[-9.8, SKY, '#a5dcff', '#ffffff'], [-6.8, '#ff9f43', '#ffd08a', '#ffffff']].forEach(([x, a, b]) => {
        p.soft(x, .1, -5.3, 1.95, .42, 4.2, a, { b: .2 }); p.soft(x, .45, -4.55, 1.75, .3, 2.6, b, { b: .14 }); p.soft(x, .5, -5.75, 1.85, .32, .5, '#ffffff', { b: .14 }); p.soft(x, .42, -6.75, 1.5, .4, .85, '#fff8ea', { b: .18 }); for (let i = 0; i < 4; i++) p.disc(x + (i % 2 ? .4 : -.4), -5.05 + i * .48, .14, i % 2 ? '#ffffff' : a, .765, { seg: 8 }); p.box(x + .98, .27, -5, .05, .1, 3.2, SUN);
      });
      p.solid(-8.3, -5.4, 5, 4.4); p.at(-8.3, .15, -6.4, .1, q => { q.ball(0, .38, 0, .4, '#c98a52', { seg: 9 }); q.ball(0, .98, .03, .36, '#c98a52', { seg: 9 }); for (const s of [-1, 1]) { bead(q, s * .28, 1.28, 0, .14, '#c98a52'); bead(q, s * .13, 1.04, .35, .05, INK); bead(q, s * .4, .5, .18, .15, '#c98a52'); bead(q, s * .22, .1, .32, .17, '#c98a52', { sz: 1.4 }); } bead(q, 0, .92, .34, .14, '#fff3df', { sy: .8 }); bead(q, 0, .98, .47, .05, INK); bead(q, 0, .38, .28, .22, '#fff3df', { sz: .6 }); });
      for (const [x, c] of [[-5.3, RED], [-11.25, NAVY]]) for (const s of [-1, 1]) p.at(x + s * .19, 0, -2.6, s * .12, q => { q.soft(0, 0, 0, .3, .1, .68, c, { b: .04 }); q.box(0, .1, .14, .3, .12, .16, '#ffffff'); });
      // cửa sổ lưới nhìn ra rừng
      for (const s of [-1, 1]) p.at(s * 8.4, 1.9, zb + .02, 0, q => { q.box(0, 0, 0, 3.1, 2.1, .1, WOOD); q.box(0, .12, .04, 2.85, 1.86, .1, '#5a63b8', { flat: 1, top: '#f7b0b8' }); q.box(0, .12, .06, 2.85, .34, .1, '#3d8a60', { flat: 1 }); for (let i = 0; i < 4; i++) q.at(0, 0, .15, 0, e => tri(e, i % 2 ? '#2f7f62' : '#3d9a6a')(-1.05 + i * .7, .3, .36, .85 + (i % 2) * .35)); if (s > 0) q.ball(.85, 1.55, .1, .22, '#fff6c4', { seg: 9, sz: .2, flat: 1 }); for (let i = 1; i < 4; i++) q.box(-1.42 + i * .71, .12, .14, .05, 1.86, .04, CREAM); q.box(0, 1, .14, 2.85, .05, .04, CREAM); q.cyl(-1.6, 2.2, .16, .2, 3.2, '#ffd08a', { rz: -PI / 2, seg: 9 }); for (const k of [-1, 1]) q.box(k * 1, 1.92, .33, .1, .5, .07, RED); });

      // ---- góc đàn: khúc gỗ, giá đàn, lọ đom đóm
      p.disc(7.7, -4.2, 2.7, '#7a5fc4', .07, { seg: 22 }); p.disc(7.7, -4.2, 2.3, '#a98cf0', .09, { seg: 22 }); p.disc(7.7, -4.2, 1.2, '#ffe08a', .11, { seg: 16 });
      log(p, 7.4, -6.6, .45, 3.2, 0); p.solid(7.4, -6.6, 3.2, .9);
      p.at(10.4, 0, -5.9, 0, q => { q.cyl(0, 0, 0, .75, .95, WOOD, { seg: 11 }); q.cyl(0, .95, 0, .77, .05, '#f0cf98', { seg: 11, flat: 1 }); q.cyl(0, .96, 0, .42, .06, '#dcae6c', { seg: 9, flat: 1 }); q.cyl(0, 1, 0, .5, .1, '#bfe9f5', { seg: 12 }); for (let i = 0; i < 6; i++) q.cyl(cos(i * 1.047) * .47, 1.05, sin(i * 1.047) * .47, .035, .95, '#d8f5fc', { seg: 3, open: 1, flat: 1 }); q.ring(0, 2, 0, .47, .06, '#d8f5fc', { rx: PI / 2, seg: 12 }); for (let i = 0; i < 3; i++) bead(q, -.2 + i * .2, 1.16, .1 - i * .1, .15, '#6cc95a', { sy: .8 }); q.post(0, 0, .8); });

      // ---- bàn ca cao bên phải
      p.at(10.7, 0, -1.6, -PI / 2, q => { q.box(0, 1.05, 0, 2.7, .12, 1.3, WOOD2); for (const s of [-1, 1]) for (const k of [-1, 1]) bar(q, [s * 1.2, 0, k * .5], [s * 1, 1.06, -k * .5], .07, WOOD, 6); for (let i = 0; i < 5; i++) q.box(-1.08 + i * .54, 1.16, 0, .27, .025, 1.34, '#ff8f83', { flat: 1 }); q.cyl(-.75, 1.17, -.1, .3, .85, RED, { seg: 12 }); q.cyl(-.75, 2, -.1, .3, .16, CREAM, { r2: .2, seg: 12 }); q.cyl(-.75, 2.14, -.1, .2, .2, INK, { seg: 9 }); q.ring(-.4, 1.6, -.1, .2, .05, INK, { seg: 9 }); mug(q, 0, 1.17, .15, SKY, -.4); mug(q, .5, 1.17, -.2, SUN, .3); mug(q, .85, 1.17, .3, PINK, -.8); q.solid(0, 0, 2.8, 1.4); });
      // thùng giữ lạnh, ghế gấp
      p.at(-11, 0, -.9, PI / 2, q => { q.soft(0, 0, 0, 1.5, .8, .95, SKY, { b: .12 }); q.soft(0, .78, 0, 1.6, .26, 1.05, '#ffffff', { b: .1 }); q.sign(0, .16, .49, '🍉', { w: .5, h: .5, bg: 'none', board: false }); q.solid(0, 0, 1.6, 1.1); });

      // ---- thảm xếp ba lô
      p.soft(-9.4, 0, 3.4, 4.5, .06, 6.6, '#4f9fd8', { b: .025 }); p.soft(-9.4, .02, 3.4, 4.05, .06, 6.15, '#fdf0cf', { b: .025 }); for (let i = 0; i < 5; i++) for (const s of [-1, 1]) p.box(-9.4 + s * 1.72, .07, .7 + i * 1.35, .22, .02, .8, i % 2 ? SUN : CORAL, { flat: 1 });
      p.at(BAG[0], .08, BAG[1], .35, q => { q.soft(0, 0, 0, 1.5, 1.12, .95, RED, { b: .2 }); q.cyl(0, 1.02, 0, .52, .12, '#7d2b25', { seg: 12, flat: 1 }); q.soft(0, .12, .52, .95, .55, .3, '#ff8a5c', { b: .1 }); q.box(0, .5, .7, .5, .05, .04, SUN); for (const s of [-1, 1]) { q.soft(s * .85, .1, .05, .34, .62, .55, '#d3463a', { b: .1 }); q.box(s * .4, .15, -.5, .16, .95, .1, SUN); } smile(q, 0, .86, .5, .42); q.post(0, 0, .85); });

      // ---- kính thiên văn, ghế, sổ vẽ sao
      p.disc(9.3, 2.2, 2, '#3b4a94', .07, { seg: 22 }); p.disc(9.3, 2.2, 1.75, '#5263b8', .09, { seg: 22 }); for (let i = 0; i < 7; i++) p.disc(9.3 + cos(i * .9 + .4) * 1.35, 2.2 + sin(i * .9 + .4) * 1.35, .1, '#ffe58a', .11, { seg: 6 });
      p.at(9.3, 0, 1.6, 0, q => { for (let i = 0; i < 3; i++) { const a = i * 2.094 + PI / 2; bar(q, [cos(a) * .75, 0, sin(a) * .75], [0, 1.35, 0], .06, WOOD, 6); } q.ball(0, 1.38, 0, .17, SUN, { seg: 8 }); const u = [0, .62, -.785]; q.at(0, 1.55, 0, 0, e => { const P = k => [0, u[1] * k, u[2] * k]; bar(e, P(-.95), P(-.5), .13, INK, 9); bar(e, P(-.55), P(.35), .2, '#ffffff', 11); bar(e, P(-.1), P(.05), .22, SUN, 11); bar(e, P(.3), P(1.15), .27, TEAL, 12); bar(e, P(1.1), P(1.24), .31, SUN, 12); }); q.post(0, 0, .75); });
      p.at(11.2, 0, 4.4, -.5, q => { q.box(0, 0, 0, .95, .5, .75, WOOD2); q.box(0, .5, 0, .8, .1, .62, PUR); q.box(0, .6, 0, .72, .03, .55, '#fffdf4', { flat: 1 }); q.post(0, 0, .6); });
      // ---- quà rừng rải quanh: quả thông, nấm, đèn bão, đệm ngồi, nhím con
      for (const [x, z, c, c2] of [[-3.6, 1.2, '#ff8fb4', '#ffd0df'], [3.8, 1.2, '#6cc95a', '#c5efaf'], [-3.4, 5.6, SUN, '#fff0b0'], [3.9, 5.2, SKY, '#c5eaff']]) { p.soft(x, 0, z, 1.5, .34, 1.5, c, { b: .16 }); p.disc(x, z, .2, c2, .345, { seg: 8 }); }
      p.disc(0, .4, 3, '#f7c56b', .06, { seg: 26 }); p.disc(0, .4, 2.7, '#fff0cc', .08, { seg: 26 }); for (let i = 0; i < 8; i++) p.raw(mem('leaf', T => new T.CircleGeometry(1, 4).rotateX(-PI / 2)), cos(i * PI / 4) * 1.95, .1, .4 + sin(i * PI / 4) * 1.95, .52, 1, .24, i % 2 ? GRN : CORAL, { flat: 1, ry: -i * PI / 4 }); p.disc(0, .4, .75, CORAL, .1, { seg: 16 }); p.disc(0, .4, .45, SUN, .12, { seg: 12 });
      p.at(5.6, 0, 6.2, -.4, q => { q.ball(0, .34, 0, .42, '#8a5a3c', { seg: 9, sy: .85 }); for (let i = 0; i < 16; i++) { const a = i * 2.4, h = .25 + (i % 4) * .17, r = Math.sqrt(1 - ((h - .3) / .6) ** 2) * .36; q.cone(cos(a) * r, h, sin(a) * r - .06, .08, .24, '#6b4229', { seg: 4, rx: sin(a) * 1, rz: -cos(a) * 1 }); } bead(q, 0, .27, .36, .23, '#ffe2bd'); bead(q, 0, .29, .6, .07, INK); for (const s of [-1, 1]) bead(q, s * .12, .37, .54, .045, INK); q.ball(.12, .85, 0, .16, RED, { seg: 7 }); q.cyl(.12, .98, 0, .02, .12, '#5a3a22', { seg: 4 }); });      // nhím đội táo
      for (const [x, z] of [[-4.6, 7], [-2.2, -7.2]]) p.at(x, 0, z, x, q => { for (let i = 0; i < 4; i++) q.cone(0, i * .13, 0, .24 - i * .045, .24, i % 2 ? '#a86c3a' : '#8a5530', { seg: 7 }); });
      for (const [x, z, s] of [[11.3, 7, 1], [-11.4, 7.3, .9]]) { p.cyl(x, 0, z, .13 * s, .42 * s, '#fff3df', { seg: 7 }); p.ball(x, .42 * s, z, .36 * s, '#ff6a5c', { seg: 9, sy: .7 }); for (let i = 0; i < 3; i++) bead(p, x + cos(i * 2 + .8) * .22 * s, .57 * s, z + sin(i * 2 + .8) * .22 * s, .07 * s, '#ffffff'); }

      // ---- 1. đèn dây: tắt thì xám mờ, bật thì sáng rực, có ba kiểu nháy
      p.part(0, 0, 0, q => {
        slim(q, true); const B = []; for (const s of [-1, 1]) { for (let i = 0; i < 8; i++) { const x = s * (2.95 + i * 1.22); B.push([x, top(x) - .62 - (i % 2) * .16, zf + .16]); } for (let i = 0; i < 8; i++) B.push([s * 11.5, H - .62 - (i % 2) * .22, -5.2 + i * 1.7]); }
        q.B = B.length; B.forEach(([x, y, z], i) => q.raw(bulb(), x, y, z, .24, .3, .24, RAIN[i % 6], { flat: 1 })); q.B1 = q.P.length / 3 / B.length; S.bulbs = q;
        B.forEach(([x, y, z]) => q.cyl(x, y + .24, z, .09, .16, '#4a4060', { seg: 4, flat: 1, open: 1 }));
      }, (g, t) => {
        const T = window.THREE, m = g.children[0], c = m.geometry.attributes.color, q = S.bulbs, U = g.userData; if (!U.c) { U.c = c.array.slice(); m.material = new T.MeshBasicMaterial({ vertexColors: true }); U.k = []; }
        for (let b = 0; b < q.B; b++) {
          const k = !S.on ? .34 : S.mode === 0 ? 1 : S.mode === 1 ? .55 + .5 * Math.max(0, sin(t * 4 + b * 2.4)) : .45 + .6 * Math.max(0, cos(t * 5 - b * .7)); if (U.k[b] === k) continue; U.k[b] = k;
          for (let i = b * q.B1 * 3, e = i + q.B1 * 3; i < e; i++) c.array[i] = S.on ? U.c[i] * k + Math.max(0, k - .8) * .5 : U.c[i] * .35 + .2; c.needsUpdate = true;
        }
        // tối dần, sáng dần cho cả lều
        const want = S.night != null ? S.night : S.on ? .34 : 0, L = C.lights; S.n += (want - S.n) * Math.min(1, (t - (U.t || t)) * 3.4); U.t = t; const u = S.n; if (U.a) { L.hemi.intensity = 2.7 - 1.75 * u; L.sun.intensity = 1.9 - 1.6 * u; L.hemi.color.copy(U.a).lerp(U.b, u); C.scene.background.copy(U.d).lerp(U.e, u); C.scene.fog.color.copy(C.scene.background); } else { U.a = new T.Color('#ffffff'); U.b = new T.Color('#8f98ee'); U.d = new T.Color('#8d78cf'); U.e = new T.Color('#141a48'); }
      });
      // ---- 2. đom đóm: ngủ trong lọ, nghe đàn thì bay ra nhảy theo vòng
      p.part(0, 0, 0, q => { for (let i = 0; i < 12; i++) q.raw(gem(), 0, 0, 0, .13, .13, .13, i % 3 ? '#fff27a' : '#c9ff7a', { flat: 1 }); }, (g, t) => {
        const T = window.THREE, m = g.children[0], a = m.geometry.attributes.position, U = g.userData, n = a.count / 12; if (!U.b) { U.b = a.array.slice(); U.p = Array.from({ length: 12 }, () => [10.4, 1.5, -5.9]); m.material = new T.MeshBasicMaterial({ vertexColors: true }); m.frustumCulled = false; U.t = t; }
        const dt = Math.min(.1, t - U.t), f = Math.min(1, dt * 2.6); U.t = t; const d = S.dance;
        for (let i = 0; i < 12; i++) {
          const w = i * .5236, q = U.p[i], r = 1.9 + .5 * sin(t * 2 + i), to = d ? [d.x + cos(w + t * 1.5) * r, 2.6 + sin(t * 3 + i * 1.7) * .9, d.z + sin(w + t * 1.5) * r * .8] : S.free ? [sin(t * .23 + i * 2.1) * 9.6, 3.3 + sin(t * .8 + i) * .8, -3 + cos(t * .19 + i * 1.3) * 3.4] : [10.4 + cos(w + t * .4) * .27, 1.5 + sin(t * .9 + i * 2) * .3, -5.9 + sin(w + t * .4) * .27];
          for (let k = 0; k < 3; k++) q[k] += (to[k] - q[k]) * f; const s = (.75 + .4 * sin(t * 3.4 + i * 1.9)) * (d || S.free ? 1.25 : .7);
          for (let v = i * n * 3, e = v + n * 3; v < e; v += 3) { a.array[v] = q[0] + U.b[v] * s; a.array[v + 1] = q[1] + U.b[v + 1] * s; a.array[v + 2] = q[2] + U.b[v + 2] * s; }
        } a.needsUpdate = true;
      });
      // ---- 3. đàn ukulele: dựng trên khúc gỗ, lúc chơi bay vào tay bé
      p.part(7.4, .92, -6.45, q => { slim(q); q.raw(orb(), 0, .38, 0, .5, .44, .15, '#e08a3a', { top: '#f7b25c' }); q.raw(orb(), 0, .92, 0, .38, .35, .14, '#f7b25c'); face(q, 0, .72, .147, .2, CREAM, 14); face(q, 0, .72, .155, .15, '#5a3219', 14); q.box(0, 1.1, .08, .17, 1.05, .1, '#6b4229'); q.soft(0, 2.1, .07, .3, .42, .12, '#e08a3a', { b: .04 }); for (const y of [2.2, 2.38]) q.box(0, y, .03, .5, .07, .07, CREAM); q.box(0, .28, .13, .32, .08, .08, '#5a3219'); for (let i = 0; i < 4; i++) q.box(-.06 + i * .04, .3, .185, .012, 1.85, .01, '#ffffff', { flat: 1 }); }, (g, t) => {
        const U = g.userData, r = C.in; if (!U.t) U.t = t; const f = Math.min(1, (t - U.t) * 7); U.t = t; const k = S.uke, to = k && r ? [k.x - r.x + .12, .92, k.z - r.z + .62] : [7.4, .92, -6.45]; g.position.x += (to[0] - g.position.x) * f; g.position.y += (to[1] - g.position.y) * f; g.position.z += (to[2] - g.position.z) * f; g.rotation.z += ((k ? -1.05 : -.12) - g.rotation.z) * f; g.rotation.x += ((k ? 0 : -.12) - g.rotation.x) * f; const z = k ? .8 : 1; g.scale.setScalar(g.scale.x + (z - g.scale.x) * f);
      });
      // ---- 4. đồ đi rừng: nằm trên thảm hoặc chui vào ba lô
      p.part(0, 0, 0, q => {
        ITEMS.forEach(([x, z, f]) => q.part(x, .08, z, e => f(slim(e)))); q.part(BAG[0] - .14, 1.16, BAG[1] - .4, e => slim(e).at(0, 0, 0, .35, k => { k.soft(0, -.06, .42, 1.3, .22, 1.05, '#ff7468', { b: .1 }); k.box(0, -.3, .93, .22, .42, .06, SUN); bead(k, 0, -.18, .98, .09, '#ffffff'); })); S.kit = q;
      }, (g, t) => {
        const U = g.userData, P = S.kit.parts; if (!U.u) { U.u = ITEMS.map(() => S.pack); U.t = t; U.o = [0, 1, 2, 3, 4, 5]; U.lid = S.pack; } const dt = Math.min(.1, t - U.t); U.t = t;
        if (U.want !== S.pack) { U.want = S.pack; U.o = G.shuffle([0, 1, 2, 3, 4, 5]); U.at = t; }
        let all = true; U.o.forEach((i, k) => { const old = U.u[i]; if (t - U.at > .35 + k * .55) U.u[i] = clamp(old + (S.pack ? 1 : -1) * dt * 1.35, 0, 1); if (U.u[i] !== S.pack) all = false; const u = ease(U.u[i]), o = P[i].g, [x, z] = ITEMS[i]; if (old !== U.u[i] && U.u[i] === S.pack) { G.sfx('pop'); note(392 * Math.pow(1.122, k), .16, 'triangle', .16); } o.position.set(x + (BAG[0] - x) * u, .08 + .75 * u + sin(u * PI) * 1.9, z + (BAG[1] - z) * u); o.rotation.y = u * 5; o.scale.setScalar(1 - .45 * u); o.visible = u < .995; });
        S.packed = all; const shut = all && S.pack ? 1 : 0; U.lid += (shut - U.lid) * Math.min(1, dt * 7); P[6].g.rotation.x = -(1 - U.lid) * 1.5;
      });
      // ---- 5. chòm sao sáng lên trong huy hiệu
      p.part(0, 0, zb + .15, q => { STARS.forEach((s, k) => q.part((k - 1) * 4.6, k === 1 ? 5.95 : 5.6, 0, e => { slim(e, true); s.l.forEach(([a, b]) => bar(e, [s.p[a][0] * .24, s.p[a][1] * .24, 0], [s.p[b][0] * .24, s.p[b][1] * .24, 0], .016, '#fff6c4', 4)); s.p.forEach(([a, b]) => face(e, a * .24, b * .24, .04, .1, '#ffe14d', 8)); })); S.badge = q; }, (g, t) => { S.badge.parts.forEach((a, k) => { a.g.visible = !!S.found[k]; a.g.scale.setScalar(1 + sin(t * 2.4 + k) * .05); }); });
      // ---- 6. chuông gió lá và quả thông treo trên xà
      p.part(-9.2, 5.35, zf + .3, q => { slim(q); q.ring(0, -.45, 0, .55, .05, WOOD, { rx: PI / 2, seg: 9 }); q.cyl(0, -.45, 0, .02, .6, INK, { seg: 4, open: 1 }); for (let i = 0; i < 5; i++) { const a = i * 1.257, x = cos(a) * .52, z = sin(a) * .52, L = .5 + (i % 3) * .22; q.cyl(x, -.45 - L, z, .015, L, CREAM, { seg: 3, open: 1 }); bead(q, x, -.55 - L, z, .17, RAIN[i], { sy: 1.3, sz: .35 }); } }, (g, t) => { g.rotation.z = sin(t * 1.4) * .12; g.rotation.y = t * .3; });
    },
    people: [
      { look: { kind: 'bear', color: '#b07a4a', top: '#3f8f63', bottom: '#d9b27a', hat: 'straw', hatColor: RED, apron: '#ffe2a8', s: 1.18, extraBody: p => { p.ring(0, 1.42, .04, .38, .08, RED, { rx: PI / 2, seg: 12 }); mug(p, .52, .62, .32, SKY, -.6); bead(p, .22, 1.22, .42, .08, SUN); } }, at: [4.9, -6.2], face: .1 },
      { look: { kind: 'rabbit', color: '#f6ece2', top: SUN, bottom: TEAL, hat: '', s: .92, extraBody: p => { p.cyl(0, 1.32, 0, .42, .14, PUR, { seg: 12 }); p.cone(0, 1.34, .36, .18, .34, PUR, { seg: 4, rx: PI }); p.soft(0, .7, -.55, .7, .75, .4, SKY, { b: .12 }); }, extraHead: p => { p.cyl(0, .84, -.04, .52, .14, GRN, { seg: 14 }); bead(p, 0, .92, .5, .1, SUN); } }, at: [11, 1], face: -.9 },
    ],
    spots: [
      { // ---------- bật, tắt chuỗi đèn; mỗi lần bật một kiểu nháy
        id: 'den', at: [-4.3, -4.5], icon: '💡', name: 'Đèn dây', h: 3.5, lines: () => ['Bật đèn lên nào!', 'Lều sáng như cầu vồng!', 'Tắt đèn, đỡ tốn điện nào!', EN('Lights on!'), EN('So many colors!'), EN('Lights off!')],
        async run(m, y) {
          m.freeze(true); await m.walk(y.x, y.z); C.player.yaw = PI; C.pal.spot = { x: y.x + 2.1, z: y.z + .9 }; m.shot({ x: C.in.x, z: C.in.z - 5, y: 4.4, yaw: 0, dist: 17, pitch: .22 });
          const on = !S.on; await m.say(on ? both('Bật đèn lên nào!', 'Lights on!') : both('Tắt đèn, đỡ tốn điện nào!', 'Lights off!')); note(220, .1, 'square', .1); C.player.anim = 'cheer'; m.clean(() => { C.player.anim = 'idle'; });
          if (on) S.mode = (S.mode + 1 + Math.floor(Math.random() * 2)) % 3; S.on = on; let k = -1; await m.tween(on ? 2200 : 1000, u => { const i = Math.floor(u * 7.9); if (i > k) { k = i; note((on ? 392 : 784) * Math.pow(on ? 1.122 : .891, i), .25, 'triangle', .16); } });
          C.player.anim = 'idle'; if (on) { G.sfx('win'); m.jump(); await m.say(both('Lều sáng như cầu vồng!', 'So many colors!')); } await m.tween(900, () => {});
        },
      },
      { // ---------- rối bóng: đèn pin chiếu con rối que lên màn
        id: 'bong', at: [0, -4.1], icon: '🔦', name: 'Rối bóng', h: 3.2, lines: () => ['Đèn pin sáng rồi!', 'Con rối che ánh sáng nên có bóng!', ...SHOW.map(a => a.v), EN('Light on!'), EN('Look, a shadow!'), ...SHOW.map(a => EN(a.e))],
        async run(m, y) {
          const T = window.THREE, R = C.in, x0 = R.x, z0 = R.z, zs = z0 - 7.62, P = C.player; m.freeze(true); C.pal.spot = { x: x0 - 3.3, z: z0 - 3.2 }; await m.walk(x0 - 1.1, z0 - 4.4); P.yaw = 2.6; S.night = .82; m.clean(() => { S.night = null; P.anim = 'idle'; }); m.shot({ x: x0, z: z0 - 6, y: 2.4, yaw: 0, dist: 12.5, pitch: .3 });
          await m.say(both('Đèn pin sáng rồi!', 'Light on!')); note(700, .06, 'square', .1);
          // vệt sáng và vầng sáng trên màn
          const glow = m.prop(p => p.cyl(0, 0, 0, 1.62, .02, '#fff3b8', { rx: PI / 2, seg: 30, flat: 1 }), x0, 2.5, zs - .02, { shadow: false }), lit = glow.g.children[0];
          lit.material = new T.MeshBasicMaterial({ vertexColors: true }); const cone = new T.Mesh(new T.CylinderGeometry(1.6, .26, 1, 24, 1, true), new T.MeshBasicMaterial({ color: '#fff3b0', transparent: true, opacity: .2, depthWrite: false, side: T.DoubleSide })), a = new T.Vector3(x0 + 1.75, 1.24, z0 - 2.8), b = new T.Vector3(x0, 2.62, zs), v = b.clone().sub(a);
          cone.position.copy(a).addScaledVector(v, .5); cone.scale.y = v.length(); cone.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), v.normalize()); C.scene.add(cone); m.clean(() => { C.scene.remove(cone); cone.geometry.dispose(); cone.material.dispose(); });
          P.anim = 'hold';
          for (let n = 0; n < 2; n++) {
            const k = S.shadow = pick(SHOW.length, S.shadow), an = SHOW[k], pup = m.prop(p => { p.cyl(0, -1.3, 0, .05, 1.2, '#f0cf98', { seg: 6 }); beast(p, an, [PUR, TEAL, RED, GRN, '#ff9f43'][k]); }, x0 - .25, 1.95, z0 - 4.75, { shadow: false, s: .34 }), sh = m.prop(p => beast(p, an, '#5b4a5e'), x0, 2.5, zs + .06, { shadow: false, s: .2 }); sh.g.traverse(o => { if (o.isMesh) o.material = lit.material; });
            const mv = u => { const c = u * PI * 2, fly = an.go === 'fly', dx = sin(c) * .42, dy = an.go === 'hop' ? Math.abs(sin(c * 2)) * .35 : fly ? sin(c * 2) * .25 : 0; sh.g.position.x = x0 + dx; sh.g.position.y = 2.6 + dy; pup.g.position.x = x0 - .25 + dx * .5; pup.g.position.y = 2.09 + dy * .5; };
            G.sfx('pop'); await m.tween(700, u => sh.g.scale.setScalar(.2 + .72 * u)); const talk = m.say(both(an.v, an.e)); talk.catch(() => {}); await m.tween(2400, mv); await talk;
            if (!n) { await m.say(both('Con rối che ánh sáng nên có bóng!', 'Look, a shadow!')); } await m.tween(500, u => { sh.g.scale.setScalar(.92 * (1.001 - u)); pup.g.scale.setScalar(.34 * (1.001 - u)); }); sh.remove(); pup.remove();
          }
          P.anim = 'idle'; S.night = null; glow.remove(); cone.visible = false; await m.tween(700, () => {});
        },
      },
      { // ---------- chui túi ngủ, ngáy khò khò, mơ, chim hót thì dậy
        id: 'ngu', at: [-8.3, -1.9], icon: '😴', name: 'Túi ngủ', h: 2.6, lines: () => ['Chui vào túi ngủ thôi!', 'Khò… khò…', 'Trời sáng rồi, dậy thôi!', EN('Good night!'), EN('Good morning!')],
        async run(m, y) {
          const P = C.player, R = C.in, A = [[C.hero.a.root, R.x - 9.8, y.x - .6], [C.pal.a.root, R.x - 6.8, y.x + 1.6]], f = { u: 0 }; m.freeze(true); await m.walk(y.x - .6, y.z); P.yaw = 0; C.pal.spot = { x: y.x + 1.6, z: y.z + .4 }; m.shot({ x: R.x - 7.6, z: R.z - 4.8, y: 1.6, yaw: 0, dist: 13, pitch: .62 }); await m.say(both('Chui vào túi ngủ thôi!', 'Good night!'));
          const lie = () => { const u = f.u; if (u <= 0) return; A.forEach(([r, x, sx]) => { r.position.set(sx + (x - sx) * u, .14 + .78 * u + sin(u * PI) * 1.4, y.z + (R.z - 5.3 - y.z) * u); r.rotation.set(-PI / 2 * u, 0, 0); }); }; C.W.ticks.add(lie); m.clean(() => { C.W.ticks.delete(lie); A.forEach(([r]) => { r.rotation.x = 0; }); S.night = null; });
          // ticks của khung chạy sau khi đặt vị trí hai bé
          G.sfx('pop'); await m.tween(1000, u => { f.u = u; }); S.night = 1;
          const cover = A.map(([, x], i) => m.prop(p => { p.soft(0, 0, 0, 1.95, 1.05, 2.15, i ? '#ffb45e' : '#6cc4f7', { b: .42 }); p.soft(0, .68, -.95, 2, .46, .5, '#ffffff', { b: .2 }); for (let k = 0; k < 6; k++) bead(p, k % 2 ? .45 : -.45, 1.05, -.45 + k * .24, .13, i ? '#ffe2b0' : '#d6f0ff', { sy: .3 }); }, x, .4, R.z - 4.3, { shadow: false, s: .01 })), mask = A.map(([, x], i) => m.prop(p => { p.ball(0, 0, 0, .5, i ? PINK : PUR, { seg: 12, sy: .3, sz: .3 }); for (const s of [-1, 1]) p.ring(s * .2, .12, .02, .11, .03, '#ffffff', { rx: -PI / 2, seg: 8 }); }, x, 1.62, R.z - 6.12, { shadow: false, s: .01 }));
          await m.tween(500, u => { cover.forEach(c => c.g.scale.setScalar(.01 + .99 * u)); mask.forEach(c => c.g.scale.setScalar(.01 + .8 * u)); });
          const k = S.dream = pick(6, S.dream), D2 = ['🍦', '🤖', '🦕', '🚀', '🎂', '🐳'], dream = m.prop(p => { for (const [a, b, r] of [[0, 0, 1], [-.95, -.1, .7], [.95, -.1, .7], [-.5, .5, .7], [.5, .5, .75], [-.5, -.5, .62], [.5, -.5, .62]]) p.ball(a, b, 0, r, '#ffffff', { seg: 11, sz: .3, flat: 1 }); p.ball(-1.3, -1.25, 0, .26, '#ffffff', { seg: 8, sz: .5, flat: 1 }); p.ball(-1.75, -1.7, 0, .15, '#ffffff', { seg: 7, sz: .5, flat: 1 }); p.sign(0, -.75, .36, D2[k], { w: 1.6, h: 1.6, bg: 'none', board: false }); }, R.x - 8.1, 3.75, R.z - 5.3, { shadow: false, s: .01 }); dream.g.children[0].material = new window.THREE.MeshBasicMaterial({ vertexColors: true });
          const snore = m.say(both('Khò… khò…', 'Good night!')); snore.catch(() => {});
          for (let i = 0; i < 3; i++) { note(95, .7, 'sawtooth', .05, 150); const zz = A.map(([, x], j) => m.prop(p => p.sign(0, 0, 0, 'Z', { w: 1.2, h: 1.2, bg: 'none', fg: '#ffffff', board: false }), x + .5, 1.8, R.z - 6.3, { shadow: false })); await m.tween(1300, u => { if (!i) dream.g.scale.setScalar(.01 + .95 * u); cover.forEach((c, j) => { c.g.scale.y = 1 + sin(u * PI) * .12; }); zz.forEach((z, j) => { z.g.position.set(z.x + sin(u * 6 + j) * .25, 1.9 + u * 2, R.z - 6.3); z.g.scale.setScalar(.5 + u * .8); }); }); if (i === 1) note(160, .5, 'sine', .06, 90); zz.forEach(z => z.remove()); }
          await snore; S.night = null; for (let i = 0; i < 4; i++) { note(1700 + (i % 2) * 300, .12, 'sine', .1, 2300); await m.tween(230, u => dream.g.scale.setScalar(.96 * (1 - (i + u) / 4) + .001)); } dream.remove(); mask.forEach(c => c.remove()); await m.tween(350, u => cover.forEach(c => c.g.scale.setScalar(1.001 - u))); cover.forEach(c => c.remove()); await m.tween(800, u => { f.u = 1 - u; }); f.u = 0; await m.say(both('Trời sáng rồi, dậy thôi!', 'Good morning!')); m.jump(); await m.play('cheer', 900);
        },
      },
      { // ---------- đàn ukulele cho đom đóm nhảy
        id: 'dan', at: [7.6, -3.7], icon: '🎵', name: 'Đàn ukulele', h: 3.2, lines: () => ['Mình đàn cho đom đóm nghe nhé!', 'Đom đóm bay ra nhảy kìa!', 'Đom đóm về lọ ngủ rồi!', EN("Let's play a song!"), EN('Dance, fireflies!'), EN('Good night, fireflies!')],
        async run(m, y) {
          const P = C.player, R = C.in, TUNE = [[0, 2, 4, 2, 0, 4, 5, 4, 2, 0], [4, 4, 5, 7, 7, 5, 4, 2, 0, 0], [0, 4, 7, 4, 5, 9, 7, 4, 2, 0]], k = S.song = pick(3, S.song); m.freeze(true); await m.walk(y.x, y.z); P.yaw = 0; C.pal.spot = { x: y.x - 2.7, z: y.z + .7 }; m.shot({ x: y.x - .3, z: y.z - 1, y: 2.2, yaw: 0, dist: 9.2, pitch: .3 }); S.uke = { x: y.x, z: y.z }; P.anim = 'hold'; m.clean(() => { S.uke = null; S.dance = null; S.night = null; P.anim = 'idle'; C.pal.anim = null; });
          await m.say(both('Mình đàn cho đom đóm nghe nhé!', "Let's play a song!")); S.night = .6; S.dance = { x: y.x - R.x, z: y.z - R.z - .3 }; let talk = null;
          for (let i = 0; i < 10; i++) { const f = 392 * Math.pow(2, TUNE[k][i] / 12); note(f, .55, 'triangle', .26); note(f / 2, .4, 'sine', .12); if (i === 2) { talk = m.say(both('Đom đóm bay ra nhảy kìa!', 'Dance, fireflies!')); talk.catch(() => {}); } if (i === 4) C.pal.anim = 'cheer'; const s = m.prop(p => p.sign(0, 0, 0, i % 3 ? '♪' : '♫', { w: .85, h: .85, bg: 'none', fg: RAIN[i % 6], board: false }), y.x + .6, 1.7, y.z + .7, { shadow: false }); s.move(y.x + (i % 2 ? 1 : -1) * (.9 + i % 4 * .45), 4.2, y.z + .2, 1300).then(() => s.remove(), () => {}); await m.tween(i % 5 === 4 ? 640 : 400, () => {}); }
          await talk; G.sfx('win'); S.free = S.free ? 0 : 1; S.dance = null; S.uke = null; S.night = null; C.pal.anim = null; P.anim = 'cheer'; if (!S.free) await m.say(both('Đom đóm về lọ ngủ rồi!', 'Good night, fireflies!')); await m.tween(900, () => {}); P.anim = 'idle';
        },
      },
      { // ---------- xếp đồ vào ba lô, lần sau thì bày ra
        id: 'balo', at: [-6.2, 3.6], icon: '🎒', name: 'Xếp ba lô', h: 2.4, lines: () => ['Xếp đồ vào ba lô nào!', 'Gọn gàng rồi, đi rừng thôi!', 'Lấy đồ ra bày nào!', EN("Let's pack the bag!"), EN('All packed!'), EN('Take it all out!')],
        async run(m, y) {
          const R = C.in; m.freeze(true); await m.walk(y.x, y.z); C.player.yaw = -PI / 2 + .5; C.pal.spot = { x: y.x + .6, z: y.z - 2.2 }; m.shot({ x: R.x - 8.6, z: R.z + 3.2, y: 1, yaw: 0, dist: 11.5, pitch: .62 }); const to = S.pack ? 0 : 1;
          await m.say(to ? both('Xếp đồ vào ba lô nào!', "Let's pack the bag!") : both('Lấy đồ ra bày nào!', 'Take it all out!')); S.pack = to; S.packed = false; const t0 = C.now; while (!(S.packed && C.now - t0 > 1) && C.now - t0 < 9) await m.tween(200, () => {});
          if (to) { await m.tween(500, () => {}); G.sfx('star'); await m.say(both('Gọn gàng rồi, đi rừng thôi!', 'All packed!')); } m.jump(); await m.play('cheer', 900); await m.tween(300, () => {});
        },
      },
      { // ---------- kính thiên văn: nối sao thành hình, huy hiệu trên vách sáng lên
        id: 'sao', at: [9.2, 3.9], icon: '🔭', name: 'Ngắm sao', h: 3.4, lines: () => ['Con nhìn lên trời xem nào!', ...STARS.map(s => s.v), EN('Look at the stars!'), ...STARS.map(s => EN(s.e))],
        async run(m, y) {
          const R = C.in, T = window.THREE; m.freeze(true); C.pal.spot = { x: y.x - 2.1, z: y.z - .4 }; await m.walk(R.x + 9.3, R.z + 3); C.player.yaw = PI; await m.say(both('Con nhìn lên trời xem nào!', 'Look at the stars!'));
          S.night = 1; m.clean(() => { S.night = null; }); const left = STARS.map((_, i) => i).filter(i => !S.found[i]), k = left.length ? left[Math.floor(Math.random() * left.length)] : pick(3, S.sky), s = STARS[k], cx = R.x, cy = 14, cz = R.z - 7, z = 1.35; S.sky = k; m.shot({ x: cx, z: cz, y: 11.6, yaw: 0, dist: 15, pitch: .02 }); const lit = new T.MeshBasicMaterial({ vertexColors: true }), glow = o => { o.g.children[0].material = lit; return o; };
          const sky = glow(m.prop(p => { for (let i = 0; i < 46; i++) p.raw(gem(), ((i * 73) % 100 / 100 - .5) * 34, ((i * 37) % 100 / 100 - .5) * 13 + 2, -4, .05 + (i % 4) * .025, .05 + (i % 4) * .025, .05, i % 5 ? '#dfe6ff' : '#ffe9b0', { flat: 1 }); p.ball(8.6, 3.4, -5, 1.35, '#fff4c2', { seg: 18, sz: .3, flat: 1 }); for (const [a, b, r] of [[8.2, 3.8, .25], [9.1, 3.1, .32], [8.4, 2.8, .16]]) p.ball(a, b, -4.62, r, '#f0dd9a', { seg: 9, sz: .2, flat: 1 }); }, cx, cy - 1, cz, { shadow: false })); await m.tween(900, u => sky.g.scale.setScalar(.6 + .4 * u));
          const st = []; for (let i = 0; i < s.p.length; i++) { const o = glow(m.prop(p => { p.raw(mem('sao', T2 => { const h = new T2.Shape(); for (let j = 0; j < 10; j++) { const a = PI / 2 + j * PI / 5, r = j % 2 ? .48 : 1; h[j ? 'lineTo' : 'moveTo'](cos(a) * r, sin(a) * r); } return new T2.ShapeGeometry(h); }), 0, 0, 0, .42, .42, .42, '#ffe14d', { flat: 1 }); }, cx + s.p[i][0] * z, cy + s.p[i][1] * z, cz + .1, { shadow: false, s: .01 })); st.push(o); note(523 * Math.pow(1.122, i), .3, 'sine', .18); await m.tween(260, u => { o.g.scale.setScalar(.01 + u * 1.15); o.g.rotation.z = (1 - u) * 2; }); }
          for (const [a, b] of s.l) { const A = s.p[a], B = s.p[b], dx = (B[0] - A[0]) * z, dy = (B[1] - A[1]) * z, o = glow(m.prop(p => p.box(0, 0, 0, .1, Math.hypot(dx, dy), .04, '#fff6d0', { flat: 1 }), cx + A[0] * z, cy + A[1] * z, cz, { shadow: false })); o.g.rotation.z = Math.atan2(-dx, dy); st.push(o); note(880, .12, 'triangle', .1, 1200); await m.tween(280, u => { o.g.scale.y = .01 + u * .99; }); }
          G.sfx('star'); const tw = t => st.slice(0, s.p.length).forEach((o, i) => o.g.scale.setScalar(1.1 + sin(t * 5 + i * 1.3) * .18)); C.W.ticks.add(tw); m.clean(() => C.W.ticks.delete(tw)); const talk = m.say(both(s.v, s.e)); talk.catch(() => {}); await m.tween(1800, () => {}); await talk; C.W.ticks.delete(tw); S.found[k] = true;
          await m.tween(900, u => { const bx = R.x + (k - 1) * 4.6, by = (k === 1 ? 5.95 : 5.6) + .14, q = 1 - .82 * u; st.forEach((o, i) => { const [px, py] = i < s.p.length ? s.p[i] : s.p[s.l[i - s.p.length][0]]; o.g.position.set(cx + (bx - cx) * u + px * z * q, cy + .14 + (by - cy - .14) * u + py * z * q, cz + .1 - .7 * u); if (i < s.p.length) o.g.scale.setScalar(1.1 * q); else o.g.scale.set(q, q, q); }); }); st.forEach(o => o.remove()); G.sfx('correct'); S.night = null; await m.tween(600, () => {}); sky.remove();
        },
      },
    ],
  });
})();


// ===== Khu Đua Xe: cổng ở quảng trường, bên trong là sân chờ có ba chiếc xe đua, chỗ sơn xe và bục trao cúp. Đường đua ở city_d_dua.js =====
(function () {
  const G = window.G, C = G.CITY, D = C.dua, PI = Math.PI, H = PI / 2, EN = C.EN, K = '#2b2140', both = (v, e) => (G.KID === 'bean' ? EN(e) : v);
  const DOOR = [-14.2, 7.5], CHO = { moto: [-8.2, -2.6], oto: [0, -2.6], nuoc: [8.2, -2.6] }, TEN = { moto: ['Đua xe máy', '🏍️'], oto: ['Đua ô tô', '🏎️'], nuoc: ['Đua mô tô nước', '🌊'] };
  const MAU = ['#ff5a4d', '#3f9bff', '#4cc441', '#ff9f43', '#ff6fb5', '#935cff', '#2fc4b2'];

  // cổng ca rô ở mép tây quảng trường, mặt cổng quay vào giữa quảng trường
  const plaza = C.blocks.plaza, ve0 = plaza.build; plaza.build = function (p) {
    ve0.call(this, p); p.at(-15.7, 0, DOOR[1], H, q => {
      for (const s of [-1, 1]) { for (let i = 0; i < 6; i++) q.cyl(s * 2.3, i * .62, 0, .34, .62, i % 2 ? '#fffaf0' : '#ff5a4d', { seg: 9 }); q.post(s * 2.3, 0, .5); q.cyl(s * 2.3, 0, .5, .5, .3, K, { seg: 10 }); q.cyl(s * 2.3, .3, .5, .5, .3, '#ffd23f', { seg: 10 }); q.box(s * 2.3, 3.7, 0, .06, 1.7, .06, '#8a93a8'); q.box(s * 2.3 + .5, 4.8, 0, .95, .6, .05, s > 0 ? '#63c95a' : '#3fb4f0'); }
      q.box(0, 3.7, 0, 5.4, .5, .5, '#fffaf0'); for (let i = 0; i < 12; i++) q.box(-2.47 + i * .45, 3.7 + (i % 2) * .25, .26, .45, .25, .03, K, { flat: 1 }); q.sign(0, 4.25, .1, 'ĐUA XE', { w: 3.6, h: 1.1, bg: '#ff5a4d', fg: '#ffffff', board: true });
      q.box(0, 0, -.2, 4.2, 3.3, .14, '#7ed0f5'); q.box(0, 0, -.12, 4.2, 1.1, .06, '#8fd977'); for (let i = 0; i < 3; i++) q.box(0, .1 + i * .34, -.07, 1.9 - i * .5, .3, .04, '#70798c', { flat: 1 }); q.ball(1.2, 2.5, -.1, .4, '#ffd23f', { seg: 9, sz: .3 });
    });
  };

  let bay = null, g0 = null;                                              // ba chiếc xe đang trưng, vẽ lại khi đổi màu
  const trung = () => { const r = C.rooms.dua; if (!r.g) return; if (g0 !== r.g) { bay = {}; g0 = r.g; } for (const k of D.LOAI) { const mau = D.mauXe(k); if (bay[k] && bay[k].mau === mau) continue; if (bay[k]) { r.g.remove(bay[k].c.g); C.free3(bay[k].c.g); } const c = D.dungXe(k, mau); c.g.position.set(CHO[k][0], .5, CHO[k][1]); c.g.rotation.y = .5; r.g.add(c.g); bay[k] = { c, mau }; } };

  C.room({
    id: 'dua', block: 'plaza', door: DOOR, icon: '🏁', name: 'Khu Đua Xe', size: [26, 17], wall: '#bfe8ff', floor: '#8b93a6', plank: '#99a1b3', high: 7, bg: '#bfe8ff',
    enter: trung,
    build(p) {
      for (let i = 0; i < 26; i++) for (let j = 0; j < 2; j++) p.slab(-12.5 + i, 4.1 + j, 1, 1, (i + j) % 2 ? '#fffaf0' : K, .05);                                   // vạch ca rô ngang sân
      D.LOAI.forEach((k, i) => { const [x, z] = CHO[k], c = ['#ff5a4d', '#3f9bff', '#2fc4b2'][i];
        p.cyl(x, 0, z, 2.75, .4, '#fffaf0', { seg: 22, solid: true }); p.cyl(x, .3, z, 2.8, .14, c, { seg: 22 }); p.box(x, 4.7, -8.1, 7.2, 1.5, .24, c); p.sign(x, 4.8, -7.9, D.DUA[k].ten.replace('ĐUA ', ''), { w: 5.6, h: 1.2, bg: c, fg: '#ffffff', board: false });
        p.box(x, .5, -8.15, 7, 4.1, .1, ['#a5da78', '#cfe9b8', '#8fdcf7'][i]); if (i === 0) { for (const [a, r] of [[-2, 1.7], [.6, 2.3], [2.4, 1.3]]) p.ball(x + a, .5, -8.1, r, '#c98d5a', { seg: 11, sz: .1 }); } else if (i === 1) { for (let j = 0; j < 4; j++) p.box(x, .5 + j * .75, -8.05, 5.4 - j * 1.3, .75, .06, '#70798c', { flat: 1 }); for (let j = 0; j < 4; j++) p.box(x, .62 + j * .75, -8, .2, .42, .04, '#fff6cf', { flat: 1 }); } else for (let j = 0; j < 7; j++) p.ball(x - 3 + j, .9 + (j % 2) * .5, -8.08, .8, j % 2 ? '#3fb9ec' : '#ffffff', { seg: 9, sz: .1 });
        p.ball(x + 2.6, 3.8, -8.05, .5, '#ffd23f', { seg: 9, sz: .2 }); });
      for (const x of [-12.4, -4.1, 4.1, 12.4]) p.box(x, 0, -8, .5, 6.6, .6, '#fffaf0'); for (let i = 0; i < 25; i++) p.cone(-12.4 + i * 1.03, 6.35, -7.7, .34, .7, ['#ff5a4d', '#ffd23f', '#63c95a', '#3fb4f0', '#935cff'][i % 5], { rx: PI, seg: 3 });
      // chồng lốp, thùng đồ nghề
      for (const [x, z] of [[-4.2, -6.4], [4.2, -6.4]]) { for (let i = 0; i < 3; i++) p.cyl(x, i * .5, z, .85, .46, [K, '#fffaf0', '#ff5a4d'][i], { seg: 12 }); p.post(x, z, .9); }
      p.soft(12, 0, -1, 1.4, 1.5, 2.6, '#ff5a4d', { solid: true }); for (let i = 0; i < 3; i++) p.box(11.26, .2 + i * .43, -1, .06, .32, 2.2, '#ffd9d3'); p.box(12, 1.5, -1.5, .5, .5, .5, '#ffd23f'); p.cyl(12, 1.5, -.4, .26, .5, '#3fb4f0', { seg: 8 });
      // xưởng sơn: giá thùng sơn, súng sơn
      p.box(-12, 0, 2, 1.5, 1, 4.4, '#c98a4b', { solid: true }); MAU.slice(0, 5).forEach((c, i) => { p.cyl(-12, 1, .4 + i * .8, .33, .55, '#e8ecf4', { seg: 9 }); p.cyl(-12, 1.55, .4 + i * .8, .29, .05, c, { seg: 9, flat: 1 }); }); p.sign(-12.8, 2.6, 2, 'SƠN XE', { w: 3, h: 1, ry: H, bg: '#935cff', fg: '#ffffff' });
      // bục trao cúp
      p.at(11.6, 0, 3.4, -H, q => { for (const [x, h, c, t] of [[0, 1.1, '#ffd23f', '1'], [-1.5, .75, '#cfd8e4', '2'], [1.5, .5, '#e0955a', '3']]) { q.box(x, 0, 0, 1.45, h, 1.5, c, { solid: true }); q.sign(x, .06, .77, t, { w: .7, h: Math.min(.7, h - .08), bg: c, fg: K, board: false }); } cup(q, 0, 1.1, 0, 1); });
    },
    people: [{ look: { kind: 'dog', top: '#ffd23f', hat: 'hard', hatColor: '#ff5a4d' }, at: [-4.4, .6], face: .3 }],
    spots: [
      ...D.LOAI.map(k => ({ id: k, at: [CHO[k][0], 1.7], icon: TEN[k][1], name: TEN[k][0], h: 4.6, r: 2.9, lines: () => D.loi(k), async run(m) { await D.chay(m, k); } })),
      { id: 'son', at: [-9.9, 6.6], icon: '🎨', name: 'Sơn xe', h: 2.4, r: 2.4, lines: () => ['Xe có màu mới rồi, đẹp quá!', EN('Wow! A new color!')],
        async run(m) {
          const r = C.in, s = D.so(), i = MAU.indexOf(D.mauXe('moto')); m.freeze(true); m.shot({ x: r.x, z: r.z - 1, y: 1.6, yaw: 0, dist: 21, pitch: .36 }); await m.nap(500);
          for (const [j, k] of D.LOAI.entries()) { const [x, z] = CHO[k], c = MAU[(i + 1 + j * 2 + MAU.length) % MAU.length]; G.sfx('pop'); if (G.BK) G.BK.noise(.5, 3000, .08); const may = [0, 1, 2, 3, 4, 5].map(a => m.prop(p => p.ball(0, 0, 0, .75, c, { seg: 9 }), r.x + x + Math.cos(a * 1.05) * 1.7, 1.1 + (a % 3) * .6, r.z + z + Math.sin(a * 1.05) * 1.7, { shadow: false })); await m.tween(520, u => may.forEach(b => b.g.scale.setScalar(.3 + Math.sin(u * PI / 2) * 1.1))); s.mau[k] = c; G.LS.set('city_dua', s); trung(); await m.tween(420, u => may.forEach(b => b.g.scale.setScalar(Math.max(.01, 1.4 * (1 - u))))); may.forEach(b => b.remove()); }
          G.sfx('star'); await m.say(both('Xe có màu mới rồi, đẹp quá!', 'Wow! A new color!')); await m.play('cheer', 1100);
        } },
      { id: 'cup', at: [9.4, 6.4], icon: '🏆', name: 'Bục trao cúp', h: 3, r: 2.4, lines: () => ['Cúp của con đây, giơ cao lên nào!', EN('Look at your trophies!')],
        async run(m) {
          const r = C.in, s = D.so(), n = Math.max(1, Math.min(9, D.LOAI.reduce((a, k) => a + (s.cup[k] || 0), 0))), P = C.player; m.freeze(true); await m.walk(r.x + 8.6, r.z + 3.4); P.yaw = 0; m.shot({ x: r.x + 8.6, z: r.z + 3, y: 2, yaw: 0, dist: 10.5, pitch: .24 });
          const t = m.say(both('Cúp của con đây, giơ cao lên nào!', 'Look at your trophies!')); t.catch(() => {});
          for (let i = 0; i < n; i++) { const a = (i - (n - 1) / 2) * .34, c = m.prop(p => cup(p, 0, 0, 0, .8), r.x + 8.6, 2.4, r.z + 3.4, { shadow: false }); c.move(r.x + 8.6 + Math.sin(a) * 3.1, 2.3 + Math.cos(a) * 1.5, r.z + 3.4, 420); G.sfx('star'); await m.nap(230); } await t; await m.play('cheer', 1500);
        } },
    ],
  });
  function cup(q, x, y, z, s) { q.cyl(x, y, z, .3 * s, .14 * s, '#7a4b2f', { seg: 10 }); q.cyl(x, y + .14 * s, z, .09 * s, .3 * s, '#ffc31f', { seg: 7 }); q.cyl(x, y + .4 * s, z, .2 * s, .5 * s, '#ffd23f', { r2: .38 * s, seg: 12 }); for (const e of [-1, 1]) q.ring(x + e * .4 * s, y + .66 * s, z, .15 * s, .045 * s, '#ffc31f', { seg: 9 }); }
})();


// ===== Trong nhà: Chuồng Thú Trong Nhà Kho (khu Nông Trại). Vắt sữa, gà nở, cắt lông cừu, trượt rơm, tắm heo, cưỡi ngựa =====
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, EN = C.EN, sin = Math.sin, cos = Math.cos, rnd = Math.random, pick = a => a[Math.floor(rnd() * a.length)];
  const INK = '#2b2140', WHITE = '#fffaf0', WOOD = '#b9783f', WOOD2 = '#8f5a30', DARK = '#6a3d24', RED = '#b8503c', RED2 = '#96402f', HAY = '#f6d36b', HAY2 = '#dfb047', TIN = '#c9d3e0', PINK = '#ffb0c0', LEAF = '#5bb04c';
  // lời nói: [Bum], [Bean]
  const L = {
    sua: [['Mình vắt sữa cho cô bò nhé!', 'Bò ăn cỏ, rồi làm ra sữa đó con.', 'Sữa tươi ngon quá!'], ['Let\'s milk the cow!', 'Squeeze, squeeze!', 'Yummy milk!']],
    trung: [['Soi đèn xem, có gà con trong trứng!', 'Gà mẹ ấp hai mươi mốt ngày thì trứng nở.', 'Gà con đi theo mình kìa!'], ['A chick is inside!', 'Tap, tap! It is hatching!', 'Hello, baby chick!']],
    long: [['Cắt lông không đau, giống con cắt tóc.', 'Lông cừu xe thành len, đan khăn ấm.', 'Cừu mát mẻ rồi, đẹp quá!'], ['Haircut time, sheep!', 'So much soft wool!', 'You look great!']],
    rom: [['Leo lên gác rơm nào!', 'Rơm là thân lúa phơi khô, êm lắm!'], ['Up, up, up!', 'Wheee! Soft hay!']],
    heo: [['Heo ơi, vào chậu tắm nào!', 'Heo lăn bùn để cho mát da đó con.', 'Heo hồng thơm phức rồi!'], ['Bath time, piggy!', 'Scrub, scrub, scrub!', 'Clean and pink!']],
    ngua: [['Chải lông cho ngựa thật mượt nào!', 'Ngựa đứng mà vẫn ngủ được đó con.', 'Nhong nhong, ngựa chạy nào!'], ['Brush, brush, brush!', 'A carrot for you!', 'Giddy up, horse!']],
  };
  const say = k => (G.KID === 'bean' ? L[k][1].map(EN) : L[k][0]), lines = k => () => [...L[k][0], ...L[k][1].map(EN)];
  // trạng thái của phòng: còn lại sau khi chơi, ra vào vẫn đúng. (bò, ngựa, heo, gà mẹ: vị trí trong phòng)
  const S = { bottles: 1, chicks: 2, follow: 0, wool: 1, shorn: 0, yarn: 1, mud: 1, saddle: 0, ribbon: 0, pile: 1, cowTurn: 0, cowEat: 1, sheepLook: 0, baa: 0, cut: 0, wet: 0, fx: null };
  const HORSE = { x: -.35, y: 0, z: -6.2, ry: 0, trot: 0, eat: 0 }, PIGMUD = { x: -11.4, y: .05, z: .9, ry: .5, rz: 0 }, TUB = { x: -9.35, z: 1.5 }, HEN = { x: -9.1, y: .42, z: -6, ry: .2 };
  S.horse = { ...HORSE }; S.pig = { ...PIGMUD }; S.hen = { ...HEN };
  const P = C.player, W = C.W;

  // ---------- cọ tiết kiệm: vật càng nhỏ càng ít mặt
  const geo = {}, sph = (T, a, b) => geo[a + '_' + b] || (geo[a + '_' + b] = new T.SphereGeometry(1, a, b)), chip = T => geo.chip || (geo.chip = new T.PlaneGeometry(1, 1).rotateX(-PI / 2));
  const lite = p => {
    if (p._lite) return p; p._lite = 1; const part = p.part, raw = p.raw, box = p.box; p.In = [];
    // nhớ khối nào chiếm chỗ nào, để lúc xong bỏ mặt nằm lọt trong khối khác
    const keep = (ball, f, kr = 0) => { let m = null; p.raw = (g, x, y, z, a, b, c, col, o = {}) => { m = new p.T.Matrix4().compose(new p.T.Vector3(x, y, z), new p.T.Quaternion().setFromEuler(new p.T.Euler(o.rx || 0, o.ry || 0, o.rz || 0)), new p.T.Vector3(a, b, c)).premultiply(p.M); return raw.call(p, g, x, y, z, a, b, c, col, o); }; const i0 = p.I.length; f(); delete p.raw; if (m && Math.abs(m.determinant()) > 1e-9) p.In.push({ ball, kr, i0, i1: p.I.length, e: m.invert().elements }); return p; };
    p.box = (...a) => keep(false, () => box.apply(p, a));
    p.ball = (x, y, z, r, c, o = {}) => { const [a, b] = o.q || (r < .16 ? [4, 3] : r < .25 ? [5, 4] : r < .4 ? [6, 4] : r < .7 ? [7, 5] : [10, 6]); return keep(true, () => p.raw(sph(p.T, a, b), x, y, z, r * (o.sx || 1), r * (o.sy || 1), r * (o.sz || 1), c, o), (cos(PI / a) * cos(PI / 2 / b)) ** 2 * .95); };     // kr: quả cầu ít mặt thì phần chắc chắn kín bên trong nhỏ hơn
    p.cyl = (x, y, z, r, h, c, o = {}) => {                               // trụ không có đáy (không ai nhìn thấy)
      const n = Math.min(o.seg || 12, r < .12 ? 4 : r < .3 ? 6 : r < .6 ? 8 : 14), k = o.r2 == null ? 1 : o.r2 / r, open = o.open || (r < .08 && o.r2 == null), id = `c${k.toFixed(2)}_${n}_${open ? 1 : 0}`; if (o.solid) p.post(x, z, r);
      if (!geo[id]) { const g = new p.T.CylinderGeometry(k, 1, 1, n, 1, !!open).translate(0, .5, 0); if (g.groups.length > 1) { const b = g.groups[g.groups.length - 1]; g.setIndex([...g.index.array].slice(0, b.start)); } geo[id] = g; } return p.raw(geo[id], x, y, z, r, h, r, c, o);
    };
    p.ring = (x, y, z, r, k, c, o = {}) => { const n = Math.min(o.seg || 12, 14), id = `t${(k / r).toFixed(2)}_${n}`; return p.raw(geo[id] || (geo[id] = new p.T.TorusGeometry(1, k / r, 3, n)), x, y, z, r, r, r, c, o); };
    p.disc = (x, z, r, c, y = .06, o = {}) => { const id = 'd' + (o.seg || 14); return p.raw(geo[id] || (geo[id] = new p.T.CircleGeometry(1, o.seg || 14).rotateX(-PI / 2)), x, y, z, r, 1, r, c, { flat: 1 }); };
    p.face = (x, y, z, w, h, c, ry = 0) => p.raw(geo.face || (geo.face = new p.T.PlaneGeometry(1, 1).translate(0, .5, 0)), x, y, z, w, h, 1, c, { ry, flat: 1 });     // tấm phẳng dán tường
    p.part = (x, y, z, d, t) => part.call(p, x, y, z, q => d(lite(q)), t); return p;
  };
  // góc quay của từng trò: [x, z, cao, xa, dốc, xoay], toạ độ trong phòng
  const V = {
    sua: [-4.1, -5.6, 1.6, 7.6, .36, .06], trung: [-8.4, -5.8, 1.1, 7.2, .42], long: [5.6, 1.4, 1.5, 9.2, .36], thang: [8, -3.6, 3, 14.5, .3, -.12], heo: [-9.2, 1.4, 1.3, 9.8, .42], chai: [.4, -5.4, 1.8, 9, .34, .12],
    uong: [-3.7, -4.6, 1.8, 6.6, .22, .12], no: [-8.6, -5.9, 1, 6, .42], dan: [-7.4, -3.6, 1.2, 11, .5], gac: [9.6, -3.4, 3.4, 11.5, .3, -.2], truot: [10, .2, 1.8, 11, .34, -.28], ro: [10.3, 2.4, 1.3, 7.6, .32, -.15],
    em: [9.8, 1, 1.8, 11, .36, -.25], sach: [-9, 1.6, 1.3, 7.4, .34], an: [0, -4.5, 1.7, 7.6, .3, .1], yen: [-.4, -2.6, 2, 13, .36], cuoi: [-.6, .2, 1.8, 14.5, .42], xuong: [.5, -4.4, 1.8, 9.5, .34],
  };
  // bỏ các mặt không máy quay nào nhìn thấy (quay lưng, hoặc lọt trong khối khác), nên cùng số tam giác mà nhiều đồ hơn
  const CAM = [[-6, 12.4, 18], [6, 12.4, 18], [-6, 12.4, 21.3], [6, 12.4, 21.3], [0, 14.1, 22.9], ...Object.values(V).map(([x, z, h, d, k, w = 0]) => [x + sin(w) * cos(k) * d, h + sin(k) * d, z + cos(w) * cos(k) * d])];
  const lost = (p, V, i, a, b, c) => p.In.some(k => { if (i >= k.i0 && i < k.i1) return false; const e = k.e; for (const v of [a, b, c]) { const x = V[v], y = V[v + 1], z = V[v + 2], X = e[0] * x + e[4] * y + e[8] * z + e[12], Y = e[1] * x + e[5] * y + e[9] * z + e[13], Z = e[2] * x + e[6] * y + e[10] * z + e[14]; if (k.ball ? X * X + Y * Y + Z * Z > k.kr : Math.abs(X) > .49 || Math.abs(Z) > .49 || Y < .01 || Y > .99) return false; } return true; });
  const cull = (p, at, yaws = [0], same, d = [0, 0, 0]) => {                // d: chỗ của phần con trong con vật; at: chỗ đặt phần này; yaws: các góc nó sẽ xoay tới ([góc, nhấc cao] khi nhảy hoặc ngẩng đầu), null là mọi hướng; same: giữ số mặt bằng nhau
    const V = p.P, I = [], n = p.I.length, cams = yaws && yaws.flatMap(v => CAM.map(([x, y, z]) => { const [w, up] = v.length ? v : [v, 0]; y -= up; x -= at ? at[0] : 0; z -= at ? at[2] : 0; return [x * cos(w) - z * sin(w) - d[0], y - (at ? at[1] : 0) - d[1], x * sin(w) + z * cos(w) - d[2]]; })); for (let i = 0; i < n; i += 3) {
      const a = p.I[i] * 3, b = p.I[i + 1] * 3, c = p.I[i + 2] * 3, x1 = V[b] - V[a], y1 = V[b + 1] - V[a + 1], z1 = V[b + 2] - V[a + 2], x2 = V[c] - V[a], y2 = V[c + 1] - V[a + 1], z2 = V[c + 2] - V[a + 2], nx = y1 * z2 - z1 * y2, ny = z1 * x2 - x1 * z2, nz = x1 * y2 - y1 * x2, l = Math.hypot(nx, ny, nz);
      if (l > 1e-7 && (!cams || cams.some(e => e[2] > V[a + 2] - .5 && nx * (e[0] - V[a]) + ny * (e[1] - V[a + 1]) + nz * (e[2] - V[a + 2]) > 0)) && (same || !lost(p, V, i, a, b, c))) I.push(p.I[i], p.I[i + 1], p.I[i + 2]);
    } p.I = I; return p;
  };
  const plus = (o, a) => [o[0] + a.x, o[1] + a.y, o[2] + a.z];
  // thanh gỗ nối hai điểm trên mặt x-y
  const bar = (p, x1, y1, x2, y2, z, th, d, c, o = {}) => p.box((x1 + x2) / 2 + sin(Math.atan2(y2 - y1, x2 - x1)) * th / 2, (y1 + y2) / 2 - cos(Math.atan2(y2 - y1, x2 - x1)) * th / 2, z, Math.hypot(x2 - x1, y2 - y1), th, d, c, { rz: Math.atan2(y2 - y1, x2 - x1), flat: 1, ...o });
  const eyes = (p, y, z, dx, r) => { for (const s of [-1, 1]) { p.ball(s * dx, y, z, r, INK, { q: [5, 4] }); p.ball(s * dx + r * .3, y + r * .4, z + r * .8, r * .36, '#ffffff', { q: [3, 2] }); } };
  // phần nằm trong một phần cử động khác: lấy nhóm số i của phần cha
  const sub = (Q, i) => Q.parts[i].g;

  // ---------- con vật, mặt quay về +z, vẽ quanh gốc
  function cow(q) {
    const B = '#7a4a34'; for (const s of [-1, 1]) for (const z of [-.95, .8]) { q.cyl(s * .48, 0, z, .24, .25, '#5d4033', { seg: 6 }); q.cyl(s * .48, .24, z, .2, .85, '#ffffff', { seg: 6, open: true }); }
    q.ball(0, 1.5, -.05, .92, '#ffffff', { q: [11, 7], sy: .9, sz: 1.5 }); for (const [x, y, z, r] of [[-.5, 1.85, -.5, .5], [.56, 1.7, .2, .45], [.42, 1.95, -.95, .42], [-.6, 1.5, .55, .4]]) q.ball(x, y, z, r, B, { q: [6, 4] });
    q.ball(.12, .74, -.55, .36, PINK, { sy: .8 }); for (const [x, z] of [[-.05, -.7], [.3, -.7], [-.05, -.4], [.3, -.4]]) q.cone(x, .52, z, .07, -.2, '#ff8fa6', { seg: 5, r2: .05 });
    q.part(0, 2.15, 1.15, h => {                                          // đầu
      h.ball(0, .1, .12, .64, '#ffffff', { q: [10, 7] }); h.ball(.3, .34, .32, .38, B); h.ball(0, -.2, .62, .43, '#ffb7c4', { q: [9, 6], sy: .72 }); for (const s of [-1, 1]) { h.ball(s * .17, -.12, 1.01, .06, '#b4516b'); h.ball(s * .78, .3, .05, .27, s > 0 ? B : '#ffffff', { q: [5, 4], sy: .5, sz: .5, rz: s * .25 }); h.cone(s * .34, .58, .05, .12, .4, '#f3dca6', { seg: 6, rz: -s * .35 }); }
      eyes(h, .2, .7, .28, .11); h.box(0, -.43, .9, .26, .04, .06, '#a8434f'); h.ball(0, -.72, .25, .2, '#ffc93c'); h.ring(0, -.45, .02, .47, .05, '#d8484a', { rx: PI / 2 - .3, seg: 10 }); h.ball(.02, .7, .2, .12, '#ff7aa2', { sy: .7 });
    });
    q.part(0, 1.95, -1.4, h => { h.cyl(0, -1, 0, .05, 1, '#ffffff'); h.ball(0, -1.05, 0, .15, B, { sy: 1.6 }); });
  }
  function horse(q) {
    const H = '#b8733f', M = '#fbe7bd', K = '#5d4033';
    q.ball(0, 1.5, 0, .72, H, { q: [10, 6], sz: 1.75 }); q.ball(0, 1.62, .75, .56, H, { q: [7, 5] }); q.ball(0, 1.58, -.8, .62, H, { q: [7, 5] });
    q.part(0, 1.85, .95, h => {                                           // cổ và đầu
      h.cyl(0, -.35, -.12, .42, 1.3, H, { seg: 9, r2: .27, rx: .42 }); h.ball(0, .98, .42, .36, H, { q: [8, 6] }); h.ball(0, .74, .78, .27, '#f7d3a8', { q: [7, 5], sz: 1.25 }); h.ball(0, 1.05, .74, .11, '#ffffff', { sy: 1.8, sz: .5 });
      for (const s of [-1, 1]) { h.cone(s * .19, 1.24, .32, .11, .34, H, { seg: 5, rz: -s * .15 }); h.ball(s * .1, .78, 1.09, .045, K); } eyes(h, 1.07, .67, .25, .085); h.box(0, .6, 1.02, .2, .035, .06, '#a8434f');
      for (let i = 0; i < 6; i++) h.ball(0, 1.28 - i * .24, .2 - i * .13, .2, M, { q: [4, 3], sx: .75, sy: 1.2 }); h.ball(0, 1.28, .5, .15, M, { sz: 1.3 });
    });
    for (const [x, z] of [[-.36, .85], [.36, -.85], [.36, .85], [-.36, -.85]]) q.part(x, 1.2, z, h => { h.cyl(0, -.98, 0, .14, 1.1, H, { seg: 6, r2: .2 }); h.cyl(0, -1.2, .02, .19, .24, K, { seg: 7, r2: .16 }); });
    q.part(0, 1.8, -1.35, h => { for (let i = 0; i < 4; i++) h.ball(0, -.12 - i * .27, -.12 - i * .06, .22 - i * .02, M, { q: [5, 3], sy: 1.4 }); });
    q.part(0, 2.05, 0, h => { h.ball(0, .02, 0, .56, '#4f86e0', { q: [8, 4], sy: .35, sz: 1.1 }); saddle(h, .14); for (const s of [-1, 1]) { h.box(s * .66, -.72, .05, .07, .8, .1, DARK); h.box(s * .68, -.9, .05, .1, .08, .3, TIN); } });
    q.part(0, 1.85, .95, h => { for (let i = 0; i < 4; i++) for (const s of [-1, 1]) h.ball(s * .17, 1.18 - i * .28, .1 - i * .14, .1, ['#ff7aa2', '#ffd23f', '#8fd3ff', '#c79bff'][i], { q: [4, 2] }); });     // hoa kết bờm sau khi chải
  }
  const saddle = (h, y) => { h.ball(0, y, 0, .44, '#9a5528', { q: [8, 4], sy: .32, sz: 1.2 }); h.ball(0, y + .16, .42, .2, '#7a4020', { q: [5, 3], sy: 1.1, sz: .5 }); h.ball(0, y + .13, -.45, .34, '#7a4020', { q: [6, 3], sy: .6, sz: .4 }); };
  const TUFT = [[-.62, 1.35, .45], [.62, 1.35, .45], [-.7, 1.3, -.3], [.7, 1.3, -.3], [0, 1.75, .35], [0, 1.78, -.4], [-.38, 1.4, -.95], [.38, 1.4, -.95], [-.36, .92, .3], [.36, .92, -.5]];
  const tuft = (q, i) => { q.ball(0, 0, 0, .54, i % 2 ? '#fffdf6' : '#f6eee0', { q: [6, 5] }); };
  function sheep(q) {
    const F = '#f0cda8', K = '#6d5148'; q.ball(0, 1.28, -.15, .66, '#fbe6d2', { q: [9, 6], sz: 1.35 }); for (const s of [-1, 1]) for (const z of [-.7, .45]) { q.cyl(s * .34, 0, z, .15, .22, K); q.cyl(s * .34, .2, z, .12, .75, F, { open: true }); }
    q.part(0, 0, 0, h => TUFT.forEach(([x, y, z], i) => h.at(x, y, z, 0, k => tuft(k, i))));
    q.part(0, 1.72, .85, h => { h.ball(0, .1, .1, .46, F, { q: [9, 6], sz: 1.05 }); h.ball(0, -.08, .46, .27, '#fbe3c8', { sy: .8 }); h.ball(0, .0, .72, .08, '#e88b98', { sy: .7 }); for (const s of [-1, 1]) h.ball(s * .55, .12, 0, .22, F, { q: [5, 4], sy: .5, rz: s * -.35 }); eyes(h, .17, .5, .19, .085); h.box(0, -.17, .69, .18, .035, .05, '#a8434f'); for (const [x, y] of [[-.22, .48], [.22, .48], [0, .6]]) h.ball(x, y, 0, .27, '#fffdf6', { q: [5, 4] }); });
    q.part(0, 1.4, .72, h => { h.ring(0, 0, 0, .42, .14, '#ff7aa2', { rx: PI / 2 - .5, seg: 9 }); h.box(.28, -.62, .36, .24, .6, .1, '#ff7aa2'); h.box(.28, -.62, .37, .25, .14, .1, WHITE); h.box(.28, -.34, .37, .25, .1, .1, WHITE); });   // khăn len
  }
  const MUD = [[.5, 1.15, .25], [-.5, 1.2, .1], [0, 1.45, -.2], [.42, .95, -.65], [-.4, 1, -.6], [.05, 1.25, .62]];
  const mud = q => { q.ball(0, 0, 0, .39, '#8a5b3a', { q: [6, 4], sy: .85, rz: .4 }); };
  function pig(q) {
    q.ball(0, .92, -.1, .74, PINK, { q: [10, 7], sy: .92, sz: 1.32 }); for (const s of [-1, 1]) for (const z of [-.65, .45]) { q.cyl(s * .36, 0, z, .17, .42, '#ff9db1', { seg: 7 }); q.cyl(s * .36, 0, z, .18, .12, '#c9637c', { seg: 7 }); }
    q.ring(0, 1.08, -1.08, .12, .045, '#ff8fa6', { seg: 7, ry: .8 });
    q.part(0, 1.12, .72, h => { h.ball(0, .06, .05, .55, PINK, { q: [10, 7] }); h.cyl(0, -.04, .5, .24, .2, '#ff8fa6', { rx: PI / 2, seg: 9 }); for (const s of [-1, 1]) { h.ball(s * .09, -.03, .71, .05, '#b4516b'); h.cone(s * .33, .42, 0, .19, .3, '#ff8fa6', { seg: 4, rz: -s * .4, rx: .35 }); h.ball(s * .38, -.08, .4, .1, '#ff7f9c', { sz: .5 }); } eyes(h, .2, .5, .23, .09); h.box(0, -.32, .5, .26, .04, .06, '#a8434f'); });
    q.part(0, 0, 0, h => { MUD.forEach(([x, y, z]) => h.at(x, y, z, 0, mud)); h.ball(.28, 1.5, .85, .17, '#8a5b3a'); });
  }
  function hen(q, c = '#fff6ea', c2 = '#f0d3a6', far) {
    q.ball(0, .42, 0, .5, c, { q: far ? [6, 4] : [8, 6], sy: .86, sz: 1.15 }); if (!far) for (let i = -1; i < 2; i++) q.ball(i * .14, .78, -.52, .18, i ? c2 : c, { q: [4, 3], sy: 1.7, rx: -.5 }); q.ball(0, .95, .38, .29, c, { q: far ? [6, 4] : [7, 5], sy: 1.15 });
    if (far) q.ball(0, 1.28, .36, .12, '#e0453c', { q: [4, 3], sz: 1.9 }); else for (let i = 0; i < 3; i++) q.ball(0, 1.29 - Math.abs(i - 1) * .04, .5 - i * .13, .1, '#e0453c', { q: [4, 3] }); q.cone(0, .92, .6, .09, .24, '#ff9f43', { seg: 4, rx: PI / 2 }); q.ball(0, .78, .64, .08, '#e0453c', { q: [4, 2] }); for (const s of [-1, 1]) { q.ball(s * .13, 1.02, .6, .055, INK, { q: [4, 3] }); q.ball(s * .45, .46, -.04, .27, c2, { q: [5, 3], sx: .45, sy: .75, sz: 1.3 }); }
  }
  const CH = ['#ffe05a', '#ffd23f', '#c98a55', '#ffe88a', '#6d5a58', '#ffcf4a'], MAX = CH.length;
  function chick(q, c) { q.ball(0, .24, 0, .23, c, { q: [6, 4], sz: 1.15 }); q.ball(0, .52, .1, .18, c, { q: [6, 4] }); q.cone(0, .5, .25, .06, .14, '#ff9f43', { seg: 3, rx: PI / 2 }); for (const s of [-1, 1]) q.ball(s * .1, .57, .24, .04, INK, { q: [4, 2] }); }

  // ---------- đồ trong kho
  const bale = (p, x, y, z, ry = 0, s = 1, solid) => p.at(x, y, z, ry, q => { q.box(0, 0, 0, 1.7, .85, .95, HAY2, { top: HAY }); for (const k of [-.45, .45]) { q.face(k, 0, .485, .09, .85, '#c4683a'); q.raw(chip(q.T), k, .86, 0, .09, 1, .95, '#c4683a', { flat: 1 }); } q.raw(chip(q.T), 0, .858, .05, 1.35, 1, .6, '#ffe493', { flat: 1 }); for (const k of [-.2, .15]) q.face(k, .2 + k, .487, .5, .05, '#fff0ad'); if (solid) q.solid(0, 0, 1.6, .9); }, s);
  const sack = (p, x, y, z, c, e, ry = 0) => p.at(x, y, z, ry, q => { q.ball(0, .52, 0, .5, c, { q: [6, 4], sy: 1.15, sz: .85 }); q.cone(0, .95, 0, .2, .3, '#a34d3a', { seg: 6, r2: .3 }); q.ball(0, 1.22, 0, .25, e, { q: [6, 3], sy: .4 }); });
  const lantern = (p, x, y, z, top) => { p.cyl(x, y + .75, z, .025, top - y - .75, INK, { seg: 4 }); p.cyl(x, y, z, .24, .14, '#c0453a', { seg: 8 }); p.cyl(x, y + .14, z, .17, .4, '#ffe9a0', { seg: 8, r2: .2 }); p.cone(x, y + .54, z, .25, .22, '#c0453a', { seg: 8, r2: .07 }); };
  const bucket = (p, x, y, z, c = TIN) => { p.cyl(x, y, z, .3, .55, c, { seg: 10, r2: .4, open: true }); p.cyl(x, y + .02, z, .29, .04, '#8b97a8', { seg: 10 }); p.ring(x, y + .55, z, .4, .035, '#8b97a8', { rx: PI / 2, seg: 10 }); };
  const rail = (p, x1, z1, x2, z2, h = .95, c = WOOD) => { const n = Math.hypot(x2 - x1, z2 - z1), ry = -Math.atan2(z2 - z1, x2 - x1); p.at((x1 + x2) / 2, 0, (z1 + z2) / 2, ry, q => { for (const y of [h * .35, h * .75]) q.box(0, y, 0, n, .15, .1, c); for (const s of [-1, 0, 1]) q.box(s * n / 2, 0, 0, .2, h + .1, .2, WOOD2); q.solid(0, 0, n, .3); }); };

  function shell(p) {                                                    // tường ván, mái, xà, sàn
    p.box(0, 0, -8.46, 26, 8.45, .06, RED, { flat: 1 }); for (const s of [-1, 1]) p.box(s * 12.96, 0, 0, .06, 8.45, 17, '#a94836', { flat: 1 });
    for (let i = 0; i < 20; i++) { const x = -12.35 + i * 1.3, sun = i % 3 === 1; p.face(x, .5, -8.41, sun ? .1 : .07, sun ? 5.4 : 7.6, sun ? '#ffe9a6' : RED2); }
    for (const s of [-1, 1]) for (let i = 0; i < 11; i++) p.face(s * 12.91, .3, -7.6 + i * 1.55, i % 4 === 2 ? .1 : .07, 7.9, i % 4 === 2 ? '#ffe9a6' : '#8a3a2b', -s * PI / 2);
    p.box(0, .02, -8.3, 26, .5, .16, DARK); for (const s of [-1, 1]) p.box(s * 12.85, .02, 0, .16, .5, 17, DARK);
    // đầu hồi: khoảng tối dưới mái, viền xà
    const T = p.T, tri = a => new T.ExtrudeGeometry(new T.Shape(a.map(v => new T.Vector2(...v))), { depth: .06, bevelEnabled: false });
    for (const s of [-1, 1]) { const a = [[s * 13, 5.2], [s * 13, 8.5], [0, 8.5], [s * 8, 7.5]]; p.raw(tri(s > 0 ? a : a.slice().reverse()), 0, 0, -8.36, 1, 1, 1, '#5a3222', { flat: 1 }); bar(p, s * 13, 5.35, s * 8, 7.6, -8.2, .34, .3, WOOD2); bar(p, s * 8, 7.6, 0, 8.55, -8.2, .34, .3, WOOD2); }
    for (const x of [-12.7, -6.7, -2.2, 2.3, 12.7]) p.box(x, 0, -8.2, .36, x * x < 100 ? 7.7 : 5.5, .32, WOOD2, { top: WOOD });
    p.box(0, 4.75, -8.15, 26, .3, .3, WOOD2); for (const z of [-5.6]) { p.box(-4.2, 7.1, z, 17.4, .34, .34, WOOD2); for (const x of [-9, -2, 3]) bar(p, x - 1, 7.1, x, 8.3, z, .2, .2, WOOD); } for (const x of [-8, 0, 8]) p.box(x, 7.5 + (x ? 0 : .7), -5.4, .3, .3, 6, WOOD);
    // sàn: đất nện, thảm rơm, cọng rơm
    for (const [x, z, r, c] of [[-9.6, -5.4, 3, '#e9c877'], [-4.4, -5.6, 2.6, '#e9c877'], [.2, -5.6, 2.5, '#efd287'], [6.4, 1.3, 2.4, '#efd287'], [10.8, 2.6, 2.3, '#e9c877'], [-10, 1.5, 3.2, '#c99a62'], [-.6, 1, 4.1, '#d9b173'], [-.6, 1, 2.1, '#c79a5e']]) p.disc(x, z, r, c, .07 + (r === 2.1 ? .01 : 0), { seg: 12 });
    for (let i = 0; i < 40; i++) p.raw(chip(T), sin(i * 7.31) * 12.4, .1, cos(i * 4.17 + i * i * .13) * 8, .5 + (i % 3) * .15, 1, .07, i % 3 ? HAY : '#fff0ad', { ry: i * 1.7, flat: 1 });
  }

  function coop(p) {                                                     // tủ ổ gà nhiều ngăn, cầu thang nhỏ
    p.box(-9.75, .75, -7.8, 5.5, 3.4, 1.1, WOOD, { solid: true }); p.at(-9.75, 0, 0, 0, q => { bar(q, -3.05, 4.1, 0, 5.1, -7.7, .2, 1.6, '#3f9e97'); bar(q, 0, 5.1, 3.05, 4.1, -7.7, .2, 1.6, '#3f9e97'); });
    p.box(-9.75, 4.1, -7.4, 4, .5, .2, WOOD); for (const s of [-1, 1]) p.box(-9.75 + s * 2.5, 0, -7.6, .25, .8, .8, WOOD2);
    for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) {
      const x = -11.5 + c * 1.75, y = 1 + r * 1.58; p.face(x, y, -7.2, 1.5, 1.35, '#4c2c1e'); p.box(x, y - .05, -7.12, 1.56, .3, .32, WOOD2); p.ball(x, y + .28, -7.15, .62, HAY, { q: [6, 3], sy: .3, sz: .5 });
      if ((r + c) % 2) for (const s of [-1, 0, 1]) p.ball(x + s * .27, y + .48, -7.02, .16, s ? '#fff1de' : '#e9b98c', { q: [4, 3], sy: 1.35 }); else p.at(x, y + .28, -7.05, (c - 1) * -.4, q => hen(q, ['#fff6ea', '#d98a4e', '#8c6a5c'][(r + c) / 2 | 0], ['#f0d3a6', '#b96a35', '#6d4f45'][(r + c) / 2 | 0], 1), .78);
    }
    p.sign(-9.75, 4.2, -7.02, 'Ổ GÀ', { w: 1.7, h: .62, bg: WHITE, fg: '#b5382f' });
    // ổ to của gà mẹ
    p.cyl(HEN.x, 0, HEN.z, .95, .42, '#b98248', { seg: 14, r2: 1.12 }); p.ring(HEN.x, .44, HEN.z, 1.02, .16, HAY2, { rx: PI / 2, seg: 14 }); p.cyl(HEN.x, .3, HEN.z, .95, .12, HAY, { seg: 12 }); p.post(HEN.x, HEN.z, 1.05); for (let i = 0; i < 9; i += 2) p.box(HEN.x + cos(i * .7) * 1.05, .4, HEN.z + sin(i * .7) * 1.05, .5, .05, .05, HAY, { ry: i * 1.9, rz: .4 });
    p.cyl(-11.8, .02, -4.7, .55, .16, '#d8484a', { seg: 10 }); p.cyl(-11.8, .16, -4.7, .47, .05, '#ffd76a', { seg: 10 });          // khay thóc
  }

  function stalls(p) {                                                   // ngăn bò, ngăn ngựa
    for (const x of [-6.7, -2.2, 2.3]) { for (let i = 0; i < 3; i++) p.box(x, .15 + i * .56, -6.5, .14, .46, 3.5, i % 2 ? WOOD : '#c78748'); p.box(x, 0, -4.75, .3, 2.15, .3, WOOD2); p.box(x, 2.15, -4.75, .4, .12, .4, '#ffc93c'); p.solid(x, -6.4, .4, 3.7); }
    p.sign(-5.6, 3.95, -8.28, 'BÒ', { w: 1.2, h: .62, bg: WHITE, fg: '#7a4a34' }); p.sign(.05, 3.95, -8.28, 'NGỰA', { w: 1.7, h: .62, bg: WHITE, fg: '#7a4a34' });
    p.box(-3.4, 2.7, -8.1, 2, .12, .5, WOOD2);                             // kệ bình sữa
    // máng cỏ, bình sữa to
    p.box(-5.5, .1, -3.1, 1.9, .5, .75, WOOD2, { solid: true }); p.ball(-5.5, .6, -3.1, .85, '#8fcf62', { q: [9, 5], sy: .34, sz: .42 }); p.ball(-5.2, .72, -3, .4, LEAF, { q: [6, 4], sy: .5 });
    for (const [x, z] of [[-2.9, -7.6], [-3.5, -7.8]]) { p.cyl(x, 0, z, .32, .8, TIN, { seg: 9 }); p.cyl(x, .8, z, .32, .22, TIN, { seg: 9, r2: .18 }); p.cyl(x, 1.02, z, .22, .1, '#8b97a8', { seg: 9 }); }
    // đồ của ngựa: móng ngựa, xô cà rốt, dây cương
    for (const [x, a] of [[1.4, .3], [-1.45, -.3]]) { p.raw(new p.T.TorusGeometry(.3, .07, 3, 7, PI * 1.45), x, 4.1, -8.3, 1, 1, 1, '#9aa6b8', { rz: PI * 1.78 + a }); }
    bucket(p, 1.85, 0, -7.3, '#4f9fe0'); for (let i = 0; i < 5; i++) p.cone(1.85 + cos(i * 1.3) * .16, .8, -7.3 + sin(i * 1.3) * .16, .09, -.5, '#ff8420', { seg: 5, rz: cos(i) * .2 }); p.ball(1.85, .9, -7.3, .24, LEAF, { q: [5, 4] });
    // chĩa, xẻng, cào treo tường cao
    for (const [x, k] of [[-5.1, 0], [-4.2, 1], [-3.3, 2]]) {
      p.box(x, 5.2, -8.1, .1, 1.9, .1, '#d79b5a'); if (k === 0) { p.box(x, 5.15, -8.1, .62, .08, .08, TIN); for (const s of [-1, 0, 1]) p.box(x + s * .27, 4.55, -8.1, .07, .65, .07, TIN); } else if (k === 1) p.ball(x, 4.95, -8.1, .32, TIN, { sy: 1.35, sz: .25 }); else { p.box(x, 5.1, -8.1, .85, .09, .09, '#d8484a'); for (let i = 0; i < 4; i++) p.box(x - .34 + i * .227, 4.85, -8.05, .05, .28, .05, '#d8484a'); }
    }
    p.box(-4.2, 6.6, -8.15, 2.6, .14, .14, DARK);
    p.ring(-10.9, 6, -8.25, .42, .1, '#e2b66a', { seg: 10 });           // cuộn dây thừng
  }

  function loft(p) {                                                     // gác rơm, thang, cầu trượt
    p.box(8.85, 3.35, -6.55, 8.2, .3, 3.8, WOOD, { top: '#d79b5a' }); p.box(8.85, 3.2, -4.7, 8.2, .42, .2, WOOD2); for (let i = 0; i < 6; i++) p.raw(chip(p.T), 5.6 + i * 1.35, 3.665, -6.55, .05, 1, 3.8, WOOD2, { flat: 1 });
    for (const x of [4.95, 9.3, 12.7]) { p.box(x, 0, -4.75, .34, 3.3, .34, WOOD2, { solid: true }); if (x < 12) bar(p, x, 2.5, x + .85, 3.25, -4.75, .16, .16, WOOD); }
    for (const [a, b] of [[4.8, 5.3], [6.75, 9.95], [11.7, 12.9]]) { for (const y of [4.05, 4.4]) p.box((a + b) / 2, y, -4.75, b - a, .1, .1, WOOD2); for (const x of [a, b]) p.box(x, 3.6, -4.75, .15, .98, .15, WOOD); }
    p.solid(8.9, -7, 8, 2.9);
    bale(p, 5.9, 3.65, -7.75); bale(p, 7.75, 3.65, -7.75); bale(p, 6.8, 4.5, -7.75); bale(p, 9.6, 3.65, -7.75, .1); bale(p, 8.7, 4.5, -7.8, -.1); bale(p, 7.7, 5.35, -7.8, .05); p.ball(11.9, 3.7, -7.5, 1.05, HAY, { q: [9, 5], sy: .85 });
    // thang
    for (const s of [-1, 1]) p.box(6.02 + s * .5, 0, -3.75, .14, 4.75, .14, '#d79b5a', { rx: -.23 }); for (let i = 0; i < 9; i++) p.box(6.02, .3 + i * .46, -3.75 - (.3 + i * .46) * .234, 1, .11, .13, WOOD2);
    // cầu trượt
    p.at(10.8, 0, 0, 0, q => { const n = Math.hypot(5.9, 2.95), a = Math.atan2(2.95, 5.9), o = { rx: a, flat: 1 }; q.box(0, 2.02, -1.72, 1.5, .12, n, '#ffb347', o); for (const s of [-1, 1]) q.box(s * .78, 2.02, -1.72, .14, .42, n, '#e2574c', o); q.box(0, 0, -.6, 1.3, 1.3, .16, WOOD2); q.solid(0, -1.8, 1.7, 5.6); q.solid(0, 2.4, 3, 2.9); });
    // dưới gác: bao thóc, thùng, xe cút kít
    [[5.7, '#e6c79a', '#ffd76a'], [6.75, '#d9b27f', '#f5e3b8'], [7.8, '#e6c79a', '#e98f3e']].forEach(([x, c, e], i) => sack(p, x, 0, -6.6 + (i % 2) * .25, c, e, i - 1)); sack(p, 6.25, 1, -7, '#eed4ab', '#ffd76a'); 
    p.at(9.1, 0, -6.2, .25, q => { q.box(0, 0, 0, 1.3, .9, 1, '#c98a4b'); for (const y of [.1, .52]) q.box(0, y, .5, 1.4, .3, .08, WOOD2); for (let i = 0; i < 6; i++) q.ball(-.45 + (i % 4) * .3, .95 + (i > 3 ? .2 : 0), .2 - (i % 2) * .35, .2, i % 3 ? '#ff5148' : '#9ad84f', { q: [5, 3] }); });
    p.at(11.9, 0, -5.9, -.5, q => { q.cyl(-.09, .32, .85, .32, .18, INK, { rz: -PI / 2, seg: 10 }); q.box(0, .45, 0, 1, .5, 1.3, '#3fa08f', { top: '#58c7b2' }); q.ball(0, .95, 0, .55, HAY, { q: [7, 4], sy: .5, sz: 1.1 }); for (const s of [-1, 1]) q.box(s * .42, .5, -1.1, .09, .09, 1.1, WOOD2); });
    p.sign(7.4, 2.35, -8.34, 'KHO THÓC', { w: 2.6, h: .66, bg: '#fff3cf', fg: '#b5382f' });
  }

  function pens(p) {                                                     // chuồng heo, chỗ cừu, đồ thấp phía nam
    rail(p, -12.8, -.75, -7.6, -.75); rail(p, -12.8, 4.5, -8.4, 4.5, .8);
    p.disc(PIGMUD.x, PIGMUD.z, 1.4, '#7b5033', .1, { seg: 14 }); p.disc(PIGMUD.x - .9, PIGMUD.z + 1.1, .8, '#7b5033', .095, { seg: 10 }); p.disc(PIGMUD.x + .2, PIGMUD.z - .1, .9, '#93633f', .115, { seg: 11 }); p.post(PIGMUD.x, PIGMUD.z, 1.2);
    p.at(TUB.x, 0, TUB.z, 0, q => { q.cyl(0, 0, 0, 1.5, .52, '#c98a4b', { seg: 14, r2: 1.6, open: true }); q.ring(0, .52, 0, 1.58, .07, WOOD2, { rx: PI / 2, seg: 14 }); q.cyl(0, .3, 0, 1.5, .08, '#8fdcf6', { seg: 14 }); q.post(0, 0, 1.6); });
    p.box(-12.2, 0, 3.4, .7, .5, 1.5, WOOD2, { solid: true }); p.box(-12.2, .42, 3.4, .5, .1, 1.3, '#f0a94e'); for (const z of [3, 3.6]) p.ball(-12.2, .58, z, .2, '#ff8420', { q: [4, 3] });
    p.sign(-10.4, .2, -.62, 'HEO', { w: 1.3, h: .6, bg: WHITE, fg: '#c9637c' });
    // cừu: hàng rào thấp phía sau, máng nước, rổ len
    rail(p, 5.1, -.7, 8, -.7, .95, '#fffaf0'); p.sign(6.5, .25, -.55, 'CỪU', { w: 1.3, h: .6, bg: WHITE, fg: '#5a7bbf' }); p.solid(6.5, 1.2, 1.9, 2.8);
    p.cyl(8.5, 0, .3, .5, .55, '#d9a05b', { seg: 10, r2: .62, open: true }); p.cyl(8.5, .28, .3, .52, .05, WOOD2, { seg: 10 }); p.ring(8.5, .55, .3, .62, .06, WOOD2, { rx: PI / 2, seg: 9 }); p.post(8.5, .3, .6);
    // góc nam: cuộn rơm thấp, bí ngô, ủng, giỏ trứng
    bale(p, -11.6, 0, 6.9, .25, 1, true); bale(p, -9.4, 0, 7.4, -.15, 1, true); bale(p, 11.6, 0, 7.1, -.2, 1, true); bale(p, 11.8, 0, 5.8, .1, .8, true);
    for (const [x, z, r] of [[8.9, 7.3, .5], [9.9, 7.5, .38]]) { for (let i = 0; i < 5; i++) p.ball(x + cos(i * 1.257) * r * .45, r * .75, z + sin(i * 1.257) * r * .45, r * .62, i % 2 ? '#ff9838' : '#ff8420', { q: [5, 3], sy: 1.15 }); p.cyl(x, r * 1.3, z, .06, .22, LEAF); p.post(x, z, r); }
    for (const s of [0, .42]) { p.cyl(-5.9 + s, 0, 7.5, .16, .6, '#ffc93c', { seg: 7 }); p.box(-5.9 + s, 0, 7.7, .3, .22, .4, '#ffc93c'); } p.post(-5.7, 7.5, .5);
    p.cyl(7.2, 0, 7.4, .42, .4, '#c98a4b', { seg: 9, r2: .5 }); for (let i = 0; i < 5; i++) p.ball(7.2 + cos(i * 1.4) * .24, .45, 7.4 + sin(i * 1.4) * .24, .17, i % 2 ? '#fff1de' : '#e9b98c', { q: [4, 3], sy: 1.25 }); p.post(7.2, 7.4, .5);
  }

  function walls(p) {                                                    // tranh, cờ, huân chương, cửa sổ, đèn bão, cú
    p.sign(0, 5.5, -7.98, 'CHUỒNG THÚ', { w: 4.6, h: 1.05, bg: '#fff3cf', fg: '#b5382f' });
    for (const [z, y] of [[-3.3, 2.4], [2.6, 2.4]]) { p.window(-12.88, y, z, 1.7, 1.7, PI / 2); p.window(12.88, y, z + 1.4, 1.7, 1.7, -PI / 2); }
    const G0 = '#ffd23f'; p.sign(3.55, 3.1, -8.32, `<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="8" fill="#fff6dc"/><ellipse cx="22" cy="58" rx="13" ry="17" fill="#fff" stroke="#c98a55" stroke-width="3"/><path d="M38 58h10m-4-4 5 4-5 4M70 58h6" stroke="#b5382f" stroke-width="3" fill="none"/><path d="M50 60l5-6 5 6 5-6 5 6v8a10 9 0 0 1-20 0z" fill="#fff" stroke="#c98a55" stroke-width="2"/><circle cx="60" cy="50" r="8" fill="${G0}"/><circle cx="86" cy="62" r="10" fill="${G0}"/><circle cx="84" cy="48" r="7" fill="${G0}"/><circle cx="82" cy="47" r="1.6" fill="#2b2140"/><path d="M76 49l-5 2 5 2z" fill="#ff9f43"/><path d="M10 84h80" stroke="#8fcf62" stroke-width="6"/><circle cx="50" cy="20" r="9" fill="#ffb347"/></svg>`, { w: 1.7, h: 1.7 });
    p.box(3.55, 3.02, -8.38, 1.9, 1.86, .06, WOOD2); for (const [x, c] of [[-7.6, '#4f86e0']]) { p.cyl(x + .4, 5.55, -8.2, .34, .08, c, { rx: PI / 2, seg: 10 }); p.cyl(x + .4, 5.55, -8.14, .2, .08, G0, { rx: PI / 2, seg: 8 }); for (const s of [-1, 1]) p.box(x + .4 + s * .13, 4.9, -8.2, .16, .5, .05, c, { rz: s * .2 }); }
    for (let i = 0; i < 10; i++) { const k = i < 5 ? i : i + 4; p.cone(-11.6 + k * 1.1 + (i > 4 ? 4.1 : 0), 6.95 - sin((i % 5 + .5) / 5 * PI) * .3, -5.4, .3, -.55, ['#ff7a6b', G0, '#7ed957', '#5fc9f3', '#c79bff'][i % 5], { seg: 3, flat: 1 }); }     // dây cờ
    lantern(p, -6.7, 4.9, -5.6, 7.1); lantern(p, 2.3, 4.9, -5.6, 7.1); lantern(p, 4.95, 2.1, -4.4, 3.2);
    p.at(-9.9, 7.44, -5.55, .2, q => { q.ball(0, .42, 0, .4, '#a9764d', { q: [6, 4], sy: 1.15 }); q.ball(0, .38, .16, .3, '#f1dcb8'); q.ball(0, .9, .05, .36, '#a9764d'); for (const s of [-1, 1]) { q.ball(s * .15, .92, .3, .15, '#fff3dc', { sz: .5 }); q.box(s * .15, .91, .38, .17, .035, .03, INK); q.cone(s * .22, 1.16, .05, .1, .22, '#a9764d', { seg: 4 }); } q.cone(0, .84, .38, .05, -.12, '#ff9f43', { seg: 4 }); });     // cú ngủ trên xà
  }

  // ---------- phần cử động của phòng (6 phần), đọc trạng thái S
  let fl = null;                                                         // đàn gà con, toạ độ trong phòng
  const flock = () => fl || (fl = CH.map((c, i) => ({ x: -10.6 + cos(i) * .8, z: -3.9 + sin(i) * .6, ry: i, hop: i, v: 0 })));
  const range = (g, k, n) => { const e = g.children[0].geometry; e.setDrawRange(0, Math.round(e.index.count * k / n)); };
  function live(p) {
    let Qc, Qh, Qs, Qp, Qg, Qm;
    p.part(-5.25, 0, -6.1, q => { Qc = q; cow(q); const o = [-5.25, 0, -6.1]; cull(q, o); q.parts.forEach(a => cull(a.q, plus(o, a), [0, .5, 1.1])); }, (g, t) => { const h = sub(Qc, 0), e = S.cowEat; h.rotation.x += ((e ? .28 + sin(t * 5) * .1 : sin(t * 1.7) * .05) - h.rotation.x) * .1; h.rotation.y += (S.cowTurn - h.rotation.y) * .08; sub(Qc, 1).rotation.z = sin(t * 2.1) * .35; });
    p.part(HORSE.x, 0, HORSE.z, q => { Qh = q; horse(q); cull(q, 0, null); q.parts.forEach(a => cull(a.q, 0, null)); }, (g, t) => {
      const s = S.horse, w = sin(t * 11) * .55 * s.trot; g.position.set(s.x, s.y + Math.abs(cos(t * 11)) * .1 * s.trot, s.z); g.rotation.y = s.ry; const h = sub(Qh, 0).rotation; h.x += ((s.eat ? .75 + sin(t * 12) * .06 : sin(t * 1.4) * .06) - h.x) * .12; sub(Qh, 7).rotation.x = h.x;
      for (let i = 1; i < 5; i++) sub(Qh, i).rotation.x = i < 3 ? w : -w; sub(Qh, 5).rotation.z = sin(t * 2.6) * .3; sub(Qh, 5).rotation.x = -.5 * s.trot; sub(Qh, 6).visible = !!S.saddle; sub(Qh, 7).visible = !!S.ribbon;
    });
    p.part(6.5, 0, 1.1, q => { Qs = q; sheep(q); const o = [6.5, 0, 1.1]; cull(q, o); q.parts.forEach((a, i) => cull(a.q, plus(o, a), i === 1 ? [0, -.4, -.75, [0, 3], [-.75, 3]] : [0])); }, (g, t, dt) => { if (!C.busy && S.wool < 1) S.wool = Math.min(1, S.wool + (dt || .016) / 80); const w = sub(Qs, 0), k = .55 + S.wool * .45; w.visible = !S.shorn && S.wool > .08; w.scale.set(k, k + .06, k); w.position.y = (1 - k) * 1.25; const h = sub(Qs, 1).rotation; h.y += (S.sheepLook - h.y) * .1; h.x = S.baa ? -.3 : sin(t * 1.6) * .07; sub(Qs, 2).visible = S.wool < .75 && !S.shorn; });
    p.part(PIGMUD.x, 0, PIGMUD.z, q => { Qp = q; pig(q); const o = [-10.4, 0, 1.2], w = [.1, .5, .9, [.1, 1.3], [.5, 1.3], [.9, 1.3]]; cull(q, o, w); q.parts.forEach(a => cull(a.q, o, w, 0, [a.x, a.y, a.z])); }, (g, t) => { const s = S.pig; g.position.set(s.x, s.y, s.z); g.rotation.y = s.ry; g.rotation.z = s.rz; sub(Qp, 0).rotation.x = sin(t * 2.3) * .08; sub(Qp, 0).rotation.z = sin(t * 1.3) * .1; sub(Qp, 1).visible = S.mud === 1; });
    // gà mẹ và đàn gà con: đi theo bé khi bé ở gần, không thì quanh khay thóc
    p.part(0, 0, 0, q => { Qg = q; q.part(HEN.x, HEN.y, HEN.z, h => hen(h, '#e79a55', '#c9743a')); CH.forEach((c, i) => q.part(0, 0, 0, h => chick(h, c))); q.parts.forEach((a, i) => cull(a.q, [HEN.x, HEN.y, HEN.z], i ? null : [.2, .7, 1.2])); }, (g, t, dt = .016) => {
      const h = sub(Qg, 0), n = S.hen, F = flock(), px = C.in ? P.x - C.in.x : 0, pz = C.in ? P.z - C.in.z : 0; h.position.set(n.x, n.y, n.z); h.rotation.y = n.ry; h.rotation.x = Math.max(0, sin(t * 1.9) - .7) * .5; const go = S.follow || (!C.busy && Math.hypot(px + 9.6, pz + 4.2) < 6.5);
      for (let i = 0; i < F.length; i++) {
        const c = F[i], m = sub(Qg, i + 1); m.visible = i < S.chicks; if (!m.visible) continue; const b = i ? F[i - 1] : null, tx = go ? (b ? b.x : px) : -10.9 + cos(t * .5 + i * .8) * 1.1, tz = go ? (b ? b.z : pz) : -3.6 + sin(t * .5 + i * .8) * .75, dx = tx - c.x, dz = tz - c.z, d = Math.hypot(dx, dz), gap = go ? (b ? .62 : 1.35) : .12;
        const v = d > gap ? Math.min(go ? 6.5 : 1.6, (d - gap) * 5) : 0; c.v += (v - c.v) * .2; if (d > .01) { c.x += dx / d * c.v * dt; c.z += dz / d * c.v * dt; } if (v > .2) { let a = Math.atan2(dx, dz) - c.ry; a = Math.atan2(sin(a), cos(a)); c.ry += a * .2; }
        if (C.in && !(i % 4 - Math.floor(t * 60) % 4)) { PT.x = c.x + C.in.x; PT.z = c.z + C.in.z; C.pushOut(PT, .22); c.x = PT.x - C.in.x; c.z = PT.z - C.in.z; }
        m.position.set(c.x, .06 + Math.abs(sin(t * 12 + i)) * .14 * Math.min(1, c.v), c.z); m.rotation.y = c.ry; m.rotation.x = c.v < .4 ? Math.max(0, sin(t * 3 + i * 2)) * .4 : 0;
      }
    });
    // đồ nhỏ: mèo ngủ, chuột ló đầu, bình sữa trên kệ, len trong rổ, đống rơm, yên treo tường
    p.part(0, 0, 0, q => {
      Qm = q;
      q.part(8.3, 5.35, -7.3, h => { h.ball(0, .28, 0, .42, '#ff9f4a', { q: [9, 6], sy: .72, sz: .8, sx: 1.25 }); for (let i = -1; i < 2; i++) h.box(i * .22, .5, 0, .09, .1, .42, '#e57f2e'); h.ball(.5, .27, .2, .27, '#ff9f4a', { q: [8, 6] }); for (const s of [-1, 1]) { h.cone(.5 + s * .16, .46, .2, .09, .18, '#ff9f4a', { seg: 4 }); h.box(.5 + s * .1, .29, .46, .1, .025, .03, INK); } h.ball(.5, .2, .46, .07, '#fff3df'); h.ball(-.3, .12, .34, .11, '#ff9f4a', { sx: 3.2 }); });
      q.part(7.3, .95, -6.75, h => { h.ball(0, .2, 0, .24, '#b9b0c4', { sy: 1.2 }); for (const s of [-1, 1]) { h.ball(s * .2, .48, -.02, .17, '#b9b0c4', { sz: .4 }); h.ball(s * .2, .48, .04, .1, '#ffb7c4', { q: [4, 2], sz: .4 }); } for (const s of [-1, 1]) h.ball(s * .09, .29, .21, .045, INK, { q: [4, 2] }); h.ball(0, .2, .26, .05, '#ff7f9c', { q: [4, 2] }); });
      q.part(-3.4, 2.82, -8.05, h => { for (let i = 0; i < 5; i++) { const x = -.76 + i * .38; h.cyl(x, 0, 0, .15, .5, '#ffffff', { seg: 7 }); h.cone(x, .5, 0, .15, .16, '#ffffff', { seg: 6, r2: .08 }); h.box(x, .62, 0, .17, .12, .17, '#4f86e0'); } });
      q.part(8.5, .35, .3, h => { ['#ff7aa2', '#5fc9f3', '#ffd23f', '#7ed957', '#c79bff'].forEach((c, i) => h.ball([-.24, .26, 0, -.2, .2][i], [.12, .14, .2, .5, .48][i], [-.12, .1, .3, .14, -.18][i], .3, c, { q: [7, 5], rz: .5, rx: i })); });
      q.part(10.8, 0, 2.5, h => { h.ball(0, 0, 0, 1.75, HAY2, { q: [12, 6], sy: .55 }); h.ball(.5, .3, .5, 1, HAY, { q: [7, 5], sy: .6 }); h.ball(-.6, .3, .1, 1, '#ffe07e', { q: [7, 5], sy: .65 }); for (let i = 0; i < 6; i++) h.box(cos(i * 2.4) * (1.5 - i * .06), .28 + i * .045, sin(i * 2.4) * (1.5 - i * .06), .6, .05, .06, i % 2 ? '#fff0ad' : HAY2, { ry: i * 1.3, rz: .5 }); });
      q.part(3.3, 2.15, -8.05, h => { h.at(0, 0, 0, PI / 2, k => saddle(k, .1), .95); h.box(0, -.12, -.1, .22, .12, .7, WOOD2); }); q.parts.forEach((a, i) => cull(a.q, [a.x, a.y, a.z], [0], i === 2 || i === 3));
    }, (g, t) => {
      const c = sub(Qm, 0); c.scale.y = 1 + sin(t * 1.6) * .06; const u = (t * .16) % 1, m = sub(Qm, 1); m.position.y = .55 + Math.max(0, Math.min(1, sin(u * PI) * 4 - 2.6)) * .62; m.rotation.y = sin(t * 2.2) * .5; range(sub(Qm, 2), S.bottles, 5); range(sub(Qm, 3), S.yarn, 5);
      const h = sub(Qm, 4).scale; h.y += (S.pile - h.y) * .16; h.x = h.z = 1 + (1 - h.y) * .16; sub(Qm, 5).visible = !S.saddle; if (S.fx) S.fx.position.y = sin(t * .4) * .25;
    });
  }
  const PT = { x: 0, z: 0 };
  const yarn = (h, x, y, z, r, c) => { h.ball(x, y, z, r, c, { q: [6, 5] }); h.ring(x, y, z, r * .92, .035, WHITE, { seg: 6, rx: .9, ry: .4 }); };

  // ---------- nắng rọi qua khe ván và bụi vàng (dựng một lần)
  function sun() {
    if (S.fx || !C.in) return; const T = window.THREE, V = [], K = [], I = [], c = new T.Color('#ffd98a'), add = (x, w, y0, dx, dz) => { const b = V.length / 3; V.push(x, y0, -8.2, x + w, y0, -8.2, x + dx + w * 2.2, .16, -8.2 + dz, x + dx, .16, -8.2 + dz); for (const k of [.8, .8, .05, .05]) K.push(c.r * k, c.g * k, c.b * k); I.push(b, b + 1, b + 2, b, b + 2, b + 3); };
    add(-12.4, .7, 6.4, 1.2, 8); add(-6.6, .5, 6.8, 3.2, 7.4); add(-1.6, 1.1, 7.4, 3.4, 9); add(2.6, .6, 6.8, 3.2, 8);
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(V, 3)); g.setAttribute('color', new T.Float32BufferAttribute(K, 3)); g.setIndex(I);
    C.in.g.add(new T.Mesh(g, new T.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: .22, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide })));
    const q = [], d = new T.BufferGeometry(); for (let i = 0; i < 60; i++) q.push(-11 + (i * 5.7) % 17, 1 + (i * 2.3) % 5, -7 + (i * 3.1) % 7); d.setAttribute('position', new T.Float32BufferAttribute(q, 3)); S.fx = new T.Points(d, new T.PointsMaterial({ color: '#fff0b8', size: .09, transparent: true, opacity: .8, depthWrite: false })); C.in.g.add(S.fx);
  }

  // ---------- tiếng
  const nt = (...a) => G.BK && G.BK.note(...a), ns = (...a) => G.BK && G.BK.noise(...a);
  const snd = { moo: () => nt(165, .9, 'sawtooth', .1, 112), baa: () => { for (let i = 0; i < 4; i++) setTimeout(() => nt(420 - i * 12, .13, 'sawtooth', .06, 380), i * 110); }, oink: () => { nt(210, .13, 'sawtooth', .1, 120); setTimeout(() => nt(240, .16, 'sawtooth', .1, 130), 170); }, cluck: () => { nt(520, .1, 'square', .05, 700); setTimeout(() => nt(620, .2, 'square', .05, 420), 160); }, peep: () => { nt(1700, .09, 'sine', .1, 2300); setTimeout(() => nt(1800, .1, 'sine', .1, 2400), 130); }, neigh: () => { nt(900, .7, 'sawtooth', .06, 420); setTimeout(() => ns(.25, 700, .08), 650); } };

  // ---------- mở đầu chung: khoá, góc quay, dáng của hai bé; dọn sạch khi xong hoặc khi thoát giữa chừng
  const O = () => C.in || C.rooms.r_farm, X = v => O().x + v, Z = v => O().z + v;
  // trả trạng thái về như cũ. Thoát giữa chừng thì m.tween còn chạy thêm một nhịp sau khi dọn, nên dọn lại ở hai hình kế tiếp
  const undo = (m, f) => m.clean(() => { f(); if (m.xong) return; let n = 0; const k = () => { if (C.in && !C.busy) f(); if (++n > 1) W.ticks.delete(k); }; W.ticks.add(k); });
  // bọc m.tween: đã dọn rồi thì nhịp cuối không được đụng vào bé hay đồ trong phòng nữa
  const full = f => async (m, y) => { let het = 0; const tw = m.tween; m.tween = (ms, g) => tw(ms, u => { if (!het) g(u); }); m.clean(() => { het = 1; }); await f(m, y); m.xong = true; };
  function begin(m, y, shot, pal) {
    const a = C.hero.a, H = { y: 0, rx: 0, arm: null, leg: null, pal: null }; m.freeze(true); look(m, shot); if (pal) C.pal.spot = { x: X(pal[0]), z: Z(pal[1]) };
    const k = t => {
      const r = a.root, g = a.rig; r.position.y += H.y; r.rotation.x = H.rx; if (H.arm) { g.armL.rotation.x = H.arm[0]; g.armR.rotation.x = H.arm[1]; g.armL.rotation.z = H.arm[2] == null ? .1 : H.arm[2]; g.armR.rotation.z = -g.armL.rotation.z; } if (H.leg) { g.legL.rotation.x = g.legR.rotation.x = H.leg[0]; g.legL.rotation.z = H.leg[1]; g.legR.rotation.z = -H.leg[1]; }
      const q = H.pal; if (q) { const b = C.pal.a.root; C.pal.x = X(q.x); C.pal.z = Z(q.z); C.pal.v = 0; C.pal.yaw = q.ry; b.position.set(C.pal.x, .14 + q.y, C.pal.z); b.rotation.y = q.ry; } else if (C.pal.v < .5) { const d = Math.atan2(P.x - C.pal.x, P.z - C.pal.z) - C.pal.yaw; C.pal.yaw += Math.atan2(sin(d), cos(d)) * .08; }     // bé kia luôn nhìn theo
    }; W.ticks.add(k);
    H.off = () => { W.ticks.delete(k); a.root.rotation.x = 0; a.rig.legL.rotation.z = a.rig.legR.rotation.z = 0; }; undo(m, () => { H.off(); P.anim = 'idle'; C.pal.anim = null; if (!m.xong) { P.x = y.x; P.z = y.z; } }); return H;
  }
  const look = (m, [x, z, h, dist, pitch, yaw = 0]) => m.shot({ x: X(x), z: Z(z), y: h, yaw, dist, pitch });
  // đưa bé tới một chỗ hẹp (đường đi thẳng, không tìm đường)
  const glide = async (m, x, z, ms = 700, face) => { const x0 = P.x, z0 = P.z, x1 = X(x), z1 = Z(z); if (Math.hypot(x1 - x0, z1 - z0) > .1) { P.yaw = Math.atan2(x1 - x0, z1 - z0); P.anim = 'walk'; await m.tween(ms, u => { P.x = x0 + (x1 - x0) * u; P.z = z0 + (z1 - z0) * u; }); P.anim = 'idle'; } if (face != null) P.yaw = face; };
  const go = async (m, x, z, face) => { await m.walk(X(x), Z(z)); if (face != null) P.yaw = face; };
  const to = (m, o, v, ms, arc = 0) => { const a = {}; for (const k in v) a[k] = o[k]; const y0 = o.y || 0, y1 = v.y == null ? y0 : v.y; return m.tween(ms, u => { for (const k in v) o[k] = a[k] + (v[k] - a[k]) * u; if (arc) o.y = y0 + (y1 - y0) * u + sin(u * PI) * arc; }); };
  // chùm hạt bay (rơm, bọt, bụi): MỘT lượt vẽ cho mọi hạt. o: { n, x, y, z, w, up, out, fall, life, size:[x,y,z], colors, alpha, ball }
  function bits(m, o) {
    const T = window.THREE, n = o.n || 24, g = o.ball ? new T.SphereGeometry(.5, 8, 6) : new T.BoxGeometry(1, 1, 1), M = new T.InstancedMesh(g, new T.MeshBasicMaterial({ transparent: !!o.alpha, opacity: o.alpha || 1, depthWrite: !o.alpha }), n), col = new T.Color(), A = [], mt = new T.Matrix4(), q = new T.Quaternion(), e = new T.Euler(), v = new T.Vector3(), s = new T.Vector3(), z = o.size || [.4, .06, .06], t0 = C.now, life = o.life || 1.4; M.frustumCulled = false;
    for (let i = 0; i < n; i++) { const a = rnd() * PI * 2, k = rnd(); A.push([(rnd() - .5) * (o.w || .6), (rnd() - .5) * (o.w || .6), cos(a) * (o.out || 2) * k, (o.up || 4) * (.45 + rnd() * .55), sin(a) * (o.out || 2) * k, rnd() * 6, (o.lag || .15) * rnd(), .6 + rnd() * .7]); M.setColorAt(i, col.set(pick(o.colors || [HAY, HAY2, '#fff0ad']))); }
    const k = t => { let alive = 0; for (let i = 0; i < n; i++) { const b = A[i], u = Math.max(0, t - t0 - b[6]), w = u >= life ? 0 : b[7] * (u ? Math.min(1, (life - u) * 3) : 0); alive += u < life ? 1 : 0; v.set(X(o.x + b[0] + b[2] * u), Math.max(.2, o.y + b[3] * u - (o.fall == null ? 6 : o.fall) * u * u), Z(o.z + b[1] + b[4] * u)); q.setFromEuler(e.set(b[5] + (o.ball ? 0 : u * 5), b[5], u * 3)); s.set(z[0] * w, z[1] * w, z[2] * w); M.setMatrixAt(i, mt.compose(v, q, s)); } M.instanceMatrix.needsUpdate = true; if (!alive) off(); };
    let on = 1; const off = () => { if (!on) return; on = 0; W.ticks.delete(k); C.scene.remove(M); g.dispose(); M.material.dispose(); M.dispose(); }; k(t0); C.scene.add(M); W.ticks.add(k); m.clean(off);
  }
  const heart = (m, x, y, z, n = 3) => { for (let i = 0; i < n; i++) { const a = x + (i - (n - 1) / 2) * .6, h = m.prop(p => { lite(p); for (const s of [-1, 1]) p.ball(s * .13, 0, 0, .19, '#ff5d7a'); p.cone(0, -.03, 0, .29, -.42, '#ff5d7a', { seg: 7 }); }, X(a), y, Z(z), { shadow: false }); h.move(X(a + (i - (n - 1) / 2) * .4), y + 1.5 + i % 2 * .3, Z(z), 1300).then(() => h.remove()).catch(() => {}); } };
  const prop = (m, f, x, y, z, o) => m.prop(p => f(lite(p)), X(x), y, Z(z), { shadow: false, ...o });
  // vật gắn vào tay phải của bé: đi theo mỗi hình
  const inHand = (m, pr, f = .75, h = 1.05) => { const k = () => { const s = sin(P.yaw), c = cos(P.yaw); pr.g.position.set(P.x + s * f, .14 + h + (pr.up || 0), P.z + c * f); pr.g.rotation.y = P.yaw; }; W.ticks.add(k); m.clean(() => W.ticks.delete(k)); return () => { W.ticks.delete(k); pr.remove(); }; };

  // ---------- 1. vắt sữa: ghế nhỏ, mỗi dòng sữa là một nốt nhạc, sữa dâng đầy xô, rồi uống một cốc
  const TUNES = [[392, 440, 494, 587, 494, 440, 392, 587], [330, 392, 440, 392, 523, 494, 440, 523], [523, 392, 440, 330, 392, 440, 494, 523]];
  async function milk(m, y) {
    const s = say('sua'), H = begin(m, y, V.sua, [-1.2, -4.3]), kx = -3.45, kz = -6.5; undo(m, () => { S.cowTurn = 0; S.cowEat = 1; }); S.cowEat = 0;
    const stool = prop(m, p => { p.cyl(0, .42, 0, .42, .12, '#d79b5a', { seg: 10 }); for (let i = 0; i < 3; i++) p.cyl(cos(i * 2.1) * .27, 0, sin(i * 2.1) * .27, .06, .44, WOOD2); }, kx, 0, kz), pail = prop(m, p => bucket(p, 0, 0, 0), -4.42, 0, -6.55);
    const full = prop(m, p => p.cyl(0, 0, 0, .33, .05, '#ffffff', { seg: 12 }), -4.42, .06, -6.55), ear = m.say(s[0]); ear.catch(() => {});
    await go(m, -3.5, -4.2); await glide(m, kx, kz, 750, -PI / 2); P.anim = 'sit'; H.y = .38; S.cowTurn = .75; await ear; const T = pick(TUNES), sq = [0, 0]; H.arm = [-1.1, -1.1];
    const arms = t => { sq[0] *= .88; sq[1] *= .88; H.arm[0] = -1.15 + sq[0] * .5; H.arm[1] = -1.15 + sq[1] * .5; }; W.ticks.add(arms); m.clean(() => W.ticks.delete(arms));
    const drops = Array.from({ length: 4 }, () => prop(m, p => p.cyl(0, 0, 0, .045, .42, '#ffffff', { seg: 6 }), -4.5, -2, -6.6)), fact = m.nap(900).then(() => m.say(s[1])); fact.catch(() => {});
    for (let i = 0; i < 12; i++) {
      const d = drops[i % 4], side = i % 2, z = -6.6 + (side ? .12 : -.1); sq[side] = 1; nt(T[i % 8], .3, 'triangle', .2); ns(.16, 2600, .06); d.g.visible = true;
      m.tween(230, u => { d.g.position.set(X(-4.75 + u * .3), .14 + .72 - u * .5, Z(z)); }).then(() => { d.g.visible = false; const k = (i + 1) / 12; full.g.position.y = .2 + k * .4; full.g.scale.set(.92 + k * .26, 1, .92 + k * .26); }).catch(() => {}); await m.nap(i < 6 ? 420 : 300);
    }
    await fact; snd.moo(); S.cowTurn = 1.05; bits(m, { n: 10, x: -4.42, y: .75, z: -6.55, w: .3, up: 2.6, out: .8, ball: true, size: [.12, .12, .12], colors: ['#ffffff'], life: .8 });
    // cốc sữa: uống cạn, bọt sữa trên môi
    W.ticks.delete(arms); H.arm = null; P.anim = 'idle'; H.y = 0; stool.remove(); await glide(m, -3.4, -4.4, 600, .15); look(m, V.uong); let lv = 1; const cup = prop(m, p => { p.cyl(0, 0, 0, .2, .05, '#bfe6fa', { seg: 10 }); p.ring(0, .5, 0, .24, .02, '#e8f7ff', { rx: PI / 2, seg: 12 }); p.part(0, .05, 0, q => q.cyl(0, 0, 0, .19, .42, '#ffffff', { seg: 10, r2: .22 }), g => { g.scale.y = Math.max(.02, lv); }); }, -3.4, 1, -3.7), T3 = window.THREE;
    const glass = new T3.Mesh(new T3.CylinderGeometry(.25, .21, .52, 12, 1, true).translate(0, .26, 0), new T3.MeshBasicMaterial({ color: '#c9ecff', transparent: true, opacity: .4, depthWrite: false })); cup.g.add(glass); m.clean(() => glass.material.dispose());
    cup.up = 0; inHand(m, cup, .66, .72); H.arm = [-1.1, -1.1, .05]; await m.nap(350); await m.tween(450, u => { cup.up = u * .34; H.arm[0] = H.arm[1] = -1.1 - u * .5; }); for (let i = 0; i < 3; i++) { nt(300 + i * 40, .12, 'sine', .2, 200); await m.tween(300, u => { lv = 1 - (i + u) / 3; }); await m.nap(110); }
    const rig = C.hero.a.rig, ms = lips(m, rig); await m.tween(300, u => { cup.up = .34 - u * .4; H.arm[0] = H.arm[1] = -1.6 + u * .7; }); cup.g.visible = false; if (S.bottles < 5) S.bottles++; heart(m, -3.4, 2.6, -4.2); H.arm = null; await Promise.all([m.say(s[2]), m.play('cheer', 1200)]); ms(); await glide(m, -3.6, -3.4, 350, 0);
  }
  // ria sữa trắng trên môi bé
  function lips(m, rig) { const p = lite(new C.Paint()); for (const s of [-1, 1]) p.ball(s * .1, 0, 0, .1, '#ffffff', { q: [6, 4], sy: .55, sz: .5, rz: s * -.3 }); const g = p.mesh(); (rig.head || C.hero.a.root).add(g); g.position.set(0, -.2, .57); const off = () => { if (g.parent) { g.parent.remove(g); g.children[0].geometry.dispose(); } }; m.clean(off); g.name = 'ria'; return off; }

  // ---------- 2. trứng nở: soi đèn thấy bóng gà con, trứng rung, nứt, gà con ló đầu rồi chạy theo bé
  const EGG = [[-.42, .12], [.42, .16], [0, -.38]];
  async function hatch(m, y) {
    const s = say('trung'), T = window.THREE, H = begin(m, y, V.trung, [-4, -2.2]), n = 1 + Math.floor(rnd() * 3), cl = ['#f3cfa4', '#fff1de', '#e2ab7c']; undo(m, () => { S.follow = 0; Object.assign(S.hen, HEN); });
    if (S.chicks + n > MAX) S.chicks = MAX - n;
    await go(m, -7.45, -4.4); await glide(m, -7.35, -5.75, 500, -PI / 2 - .1); snd.cluck();
    const E = EGG.map(([dx, dz], i) => { const g = half => prop(m, p => { const q = new T.SphereGeometry(1, 11, 5, 0, PI * 2, half ? 0 : PI / 2, PI / 2); p.raw(q, 0, 0, 0, .3, half ? .42 : .33, .3, cl[i]); if (i < n) for (let k = 0; k < 7; k++) { const a = k * PI * 2 / 7; p.cone(cos(a) * .27, half ? .04 : -.04, sin(a) * .27, .1, half ? -.14 : .14, cl[i], { seg: 3 }); } }, HEN.x + dx, .74, HEN.z + dz); return { x: HEN.x + dx, z: HEN.z + dz, lo: g(false), hi: g(true) }; });
    await to(m, S.hen, { x: -10.95, y: .02, z: -5.6, ry: 1.2 }, 650, 1);
    // đèn soi: quả trứng sáng lên, có bóng gà con bên trong
    const A = E[0], glow = new T.Mesh(new T.SphereGeometry(1, 14, 10), new T.MeshBasicMaterial({ color: '#ffa030', transparent: true, opacity: 0, depthWrite: false })), beam = new T.Mesh(new T.ConeGeometry(.42, 1.1, 14, 1, true), new T.MeshBasicMaterial({ color: '#fff2a8', transparent: true, opacity: .55, depthWrite: false, side: T.DoubleSide })), sh = prop(m, p => { p.ball(0, 0, 0, .15, '#8a4a22', { sy: 1.1, sz: .4 }); p.ball(.05, .19, 0, .1, '#8a4a22', { sz: .4 }); p.cone(.14, .19, 0, .04, .1, '#8a4a22', { seg: 4, rz: -PI / 2 }); }, A.x, .72, A.z + .33), torch = prop(m, p => { p.cyl(0, 0, -.2, .1, .42, '#4f86e0', { rx: PI / 2, seg: 8 }); p.cyl(0, 0, .2, .12, .16, '#ffd23f', { rx: PI / 2, r2: .18, seg: 8 }); }, -7.9, 1, -5.8);
    const drop = o => { if (o.parent) { C.scene.remove(o); o.geometry.dispose(); o.material.dispose(); } }; for (const o of [glow, beam]) { C.scene.add(o); m.clean(() => drop(o)); } glow.scale.set(.33, .45, .33); glow.position.set(X(A.x), .88, Z(A.z)); sh.g.visible = false; H.arm = [-1.45, -1.2]; const tw = inHand(m, torch, .72, .98); beam.position.set(X(-8.62), .98, Z(-5.85)); beam.rotation.z = -PI / 2;
    G.sfx('tap'); sh.g.visible = true; const wig = t => { sh.g.rotation.z = sin(t * 6) * .25; glow.material.opacity = Math.min(.82, glow.material.opacity + .04); }; W.ticks.add(wig); m.clean(() => W.ticks.delete(wig)); await m.say(s[0]); await m.nap(300); W.ticks.delete(wig); drop(glow); drop(beam); sh.remove(); tw(); H.arm = null; P.anim = 'idle';
    // rung, gõ, nứt, bung vỏ
    const talk = m.say(s[1]); talk.catch(() => {}); look(m, V.no); let base = S.chicks;
    for (let i = 0; i < n; i++) {
      const e = E[i], id = base + i, lift = v => { for (const h of [e.lo, e.hi]) h.g.rotation.z = v; };
      for (let k = 0; k < (i ? 2 : 3); k++) { nt(900 + k * 140, .05, 'square', .12); await m.tween(300, u => lift(sin(u * PI * 4) * .2)); await m.nap(130); } lift(0);
      const cr = prop(m, p => { for (let k = 0; k < 6; k++) p.box(-.22 + k * .088, k % 2 ? .02 : -.03, .3 - Math.abs(k - 2.5) * .045, .12, .025, .03, '#8a5b3a', { rz: k % 2 ? .7 : -.7 }); }, e.x, .76, e.z); ns(.12, 3200, .2); await m.nap(320); cr.remove();
      const c = prop(m, p => chick(p, CH[id]), e.x, .42, e.z), f = flock()[id]; G.sfx('pop'); e.hi.move(X(e.x + .3), 1.55, Z(e.z - .7), 420).then(() => e.hi.remove()).catch(() => {}); await m.tween(420, u => { c.g.position.y = .14 + .42 + u * .34; c.g.rotation.y = .3 + sin(u * 9) * .4; }); snd.peep(); await m.nap(380); e.lo.remove();
      const tx = -8.05 - i * .12, tz = -4.55 + i * .2; await c.move(X(tx), .02, Z(tz), 480, .8); c.remove(); f.x = tx; f.z = tz; f.ry = 1; S.chicks = id + 1;
    }
    await talk; const back = to(m, S.hen, { x: HEN.x, y: HEN.y, z: HEN.z, ry: HEN.ry }, 700, .9); back.catch(() => {}); E.forEach((e, i) => { if (i >= n) { e.lo.g.position.y -= .3; e.hi.g.position.y -= .3; } }); S.follow = 1;
    // bé đi một vòng, cả đàn chạy theo sau
    look(m, V.dan); const third = m.nap(500).then(() => m.say(s[2])); third.catch(() => {}); const pi = setInterval(snd.peep, 650); m.clean(() => clearInterval(pi)); await glide(m, -7.4, -4.2, 350); await go(m, -3.9, -1.8); await go(m, -7.6, -2.2); await go(m, -9.2, -3.4, .3); await third; await m.play('cheer', 900);
  }

  // ---------- 3. cắt lông cừu: từng búi bông bay ra cuộn len, cuộn len thành khăn cho cừu
  async function shear(m, y) {
    const s = say('long'), c = pick(['#ff7aa2', '#5fc9f3', '#ffd23f', '#c79bff']), H = begin(m, y, V.long, [3, .5]); undo(m, () => { S.shorn = 0; S.sheepLook = 0; S.baa = 0; if (S.cut) { S.cut = 0; S.wool = 0; } }); await go(m, 4.7, 1.6, PI / 2); S.sheepLook = -.7;
    if (S.wool < 1) { G.sfx('star'); await to(m, S, { wool: 1 }, 700); } await m.say(s[0]);
    S.shorn = 1; const tf = TUFT.map((a, i) => prop(m, p => tuft(p, i), 6.5 + a[0], a[1], 1.1 + a[2])), cut = prop(m, p => { p.soft(0, 0, 0, .24, .2, .5, '#4f86e0', { b: .06 }); p.box(0, .04, .3, .3, .1, .14, TIN); }, 5, 1, 1.6), drop = inHand(m, cut, .8, 1.05), ball = prop(m, p => yarn(p, 0, 0, 0, .62, c), 7, .6, 3.7); ball.g.scale.setScalar(.12); let sp = 0;
    const roll = t => { ball.g.rotation.x += sp; ball.g.rotation.z += sp * .4; sp *= .96; H.arm[0] = -1.3 + sin(t * 9) * .25; H.arm[1] = -1.3 + sin(t * 9) * .25; }; H.arm = [-1.3, -1.3]; W.ticks.add(roll); m.clean(() => W.ticks.delete(roll));
    const talk = m.nap(700).then(() => m.say(s[1])), stand = [[5.1, .5], [5.2, .05], [5.1, .4], [5.05, .2]], order = [0, 8, 2, 6, 4, 5, 1, 9, 3, 7]; talk.catch(() => {}); S.cut = 1;
    for (let i = 0; i < 10; i++) {                                         // bước ngang, mặt luôn hướng về cừu
      if (i % 3 === 0) { const [x, z] = stand[i / 3], x0 = P.x, z0 = P.z; await m.tween(380, u => { P.x = x0 + (X(x) - x0) * u; P.z = z0 + (Z(z) - z0) * u; P.yaw = Math.atan2(X(6.5) - P.x, Z(1.5) - P.z); }); } const t = tf[order[i]]; ns(.24, 3400, .09); nt(440 + i * 35, .16, 'sine', .1); bits(m, { n: 6, x: t.x - C.in.x, y: 1.6, z: t.z - C.in.z, w: .5, up: 1.6, out: 1, fall: 1.2, ball: true, size: [.16, .16, .16], colors: ['#ffffff', '#f6eee0'], life: 1.1 });
      Promise.all([t.move(X(7), .6, Z(3.7), 620, 1.3), m.tween(620, u => t.g.scale.setScalar(1 - u * .75))]).then(() => { t.remove(); sp = .3; ball.g.scale.setScalar(.2 + (i + 1) * .085); G.sfx('pop'); }).catch(() => {}); await m.nap(330);
    }
    await m.nap(560); await talk; drop(); W.ticks.delete(roll); H.arm = null; P.anim = 'idle'; S.wool = 0; S.cut = 0; S.shorn = 0; S.baa = 1; snd.baa(); G.sfx('star'); bits(m, { n: 16, x: 6.5, y: 2, z: 1.5, w: 1.2, up: 2.6, out: 1.6, fall: 3, ball: true, size: [.13, .13, .13], colors: ['#ffd23f', '#fff3b0'], life: 1 });
    m.tween(800, u => ball.g.scale.setScalar(1.05 - u * .55)).catch(() => {}); ball.move(X(8.5), .8, Z(.3), 800, 2.2).then(() => { ball.remove(); if (S.yarn < 5) S.yarn++; G.sfx('pop'); }).catch(() => {}); heart(m, 6.5, 2.9, 1.5); P.yaw = .9; await Promise.all([m.say(s[2]), m.play('cheer', 1300)]); S.baa = 0; await glide(m, 4.4, 2.2, 400, .4);
  }

  // ---------- 4. trượt rơm: leo thang, ngồi trượt, chui tọt vào đống rơm rồi ló đầu ra; em trượt theo sau
  async function slide(m, y) {
    const s = say('rom'), H = begin(m, y, V.thang, [7.9, -3]), up = 3.62, lx = 6.02, sx = 10.8; undo(m, () => { S.pile = 1; }); await go(m, lx, -2.7, PI); const talk = m.say(s[0]); talk.catch(() => {});
    const Q = H.pal = { x: C.pal.x - C.in.x, z: C.pal.z - C.in.z, y: 0, ry: PI }; let st = 0;
    const climb = (o, f) => m.tween(2100, u => { f(-3.35 - u * 1.35, up * u); const k = Math.floor(u * 8); if (o && k !== st) { st = k; nt(262 * 2 ** ([0, 2, 4, 5, 7, 9, 11, 12, 12][k] / 12), .22, 'triangle', .2); } });
    const kick = t => { H.arm = [-2.4 + sin(t * 9) * .4, -2.4 - sin(t * 9) * .4]; C.hero.a.rig.legL.rotation.x = sin(t * 9) * .5; C.hero.a.rig.legR.rotation.x = -sin(t * 9) * .5; }; W.ticks.add(kick); m.clean(() => W.ticks.delete(kick));
    await glide(m, lx, -3.35, 200, PI); await climb(1, (z, h) => { P.z = Z(z); H.y = h; }); W.ticks.delete(kick); H.arm = null; await talk; P.anim = 'idle';
    // đi trên gác tới miệng cầu trượt, em leo lên sau
    look(m, V.gac); C.pal.anim = 'walk'; m.tween(300, u => { Q.x += (lx - Q.x) * u; Q.z += (-3.3 - Q.z) * u; }).then(() => climb(0, (z, h) => { Q.z = z; Q.y = h; })).then(() => { Q.ry = PI / 2; return m.tween(900, u => { Q.x = lx + u * 2.7; Q.z = -4.7 - u * .9; }); }).then(() => { C.pal.anim = null; }).catch(() => {});
    await glide(m, lx, -5.5, 350); await glide(m, sx, -5.5, 1100); await glide(m, sx, -4.75, 250, 0); const joy = rnd() < .5; P.anim = 'sit'; H.y = up + .05; if (joy) H.arm = [-.2, -.2, 2.7]; await m.nap(450);
    const down = async (f, me) => { nt(780, .9, 'sine', .16, 260); ns(.8, 1500, .06); await m.tween(me ? 1150 : 1000, u => { const k = u * u; f(-4.75 + k * 6.6, up + .05 - k * 3.05); }); S.pile = .55; ns(.4, 900, .25); G.sfx('pop'); bits(m, { n: 60, x: sx, y: .9, z: 2.3, w: 1.6, up: 6.5, out: 3.2, fall: 5.5, size: [.5, .06, .08], life: 1.9 }); setTimeout(() => { S.pile = 1; }, 260); };
    look(m, V.truot); const wee = m.nap(700).then(() => m.say(s[1])); wee.catch(() => {}); await down((z, h) => { P.z = Z(z); H.y = h; }, 1); P.anim = 'idle'; H.arm = null; P.z = Z(2.6); H.y = -.82; look(m, V.ro);
    // chỉ thấy mỗi cái đầu, rơm trên tóc, rồi nhảy phắt ra
    const hat = prop(m, p => { for (let i = 0; i < 7; i++) p.box(cos(i) * .16, i * .025, sin(i) * .16, .62, .05, .06, i % 2 ? HAY : '#fff0ad', { ry: i * 1.1, rz: sin(i * 3) * .35 }); }, sx, 1, 2.6); const hatk = () => { hat.g.position.set(P.x, C.hero.a.root.position.y + C.hero.a.height * .97, P.z); }; W.ticks.add(hatk); m.clean(() => W.ticks.delete(hatk));
    for (let i = 0; i < 2; i++) await m.tween(420, u => { P.yaw = (i ? -.7 : .7) * sin(u * PI); H.y = -.82 + sin(u * PI) * .16; }); await wee; G.sfx('pop'); bits(m, { n: 22, x: sx, y: 1, z: 2.6, w: 1, up: 4, out: 2, size: [.4, .06, .07] });
    const x0 = P.x, z0 = P.z; P.yaw = -.6; await m.tween(650, u => { P.x = x0 + (X(8.35) - x0) * u; P.z = z0 + (Z(4.2) - z0) * u; H.y = -.82 * (1 - u) + sin(u * PI) * 1.3; }); H.y = 0; W.ticks.delete(hatk); hat.move(X(8.9), .1, Z(4.9), 500, .5).catch(() => {});
    // tới lượt em
    look(m, V.em); P.yaw = 2.3; Object.assign(Q, { x: sx, z: -4.75, y: up + .05, ry: 0 }); C.pal.anim = 'sit'; await m.nap(350); await down((z, h) => { Q.z = z; Q.y = h; }); C.pal.anim = null; Q.z = 2.6; Q.y = -.75; await m.nap(300); await m.tween(600, u => { Q.x = sx - u * 1.5; Q.z = 2.6 + u * 2.9; Q.y = -.75 * (1 - u) + sin(u * PI) * 1.2; }); Q.ry = -.4; C.pal.anim = 'cheer'; G.sfx('win'); P.yaw = 0; await m.play('cheer', 1200); C.pal.anim = null; H.pal = null;
  }

  // ---------- 5. tắm heo: vào chậu, chà xà phòng cho bong từng vết bùn, dội nước, heo hồng rũ nước
  async function wash(m, y) {
    const s = say('heo'), g = S.pig, H = begin(m, y, V.heo, [-6, .1]), dip = async v => { await to(m, g, v, 520, 1.1); }; undo(m, () => { g.rz = 0; g.y = Math.max(.05, Math.min(g.y, .2)); if (Math.hypot(g.x - TUB.x, g.z - TUB.z) < .8) { g.x = TUB.x; g.z = TUB.z; g.y = .2; } else Object.assign(g, PIGMUD); if (S.mud === 2) { S.mud = S.wet ? 0 : 1; S.wet = 0; } });
    await go(m, -7.25, 1.7, -PI / 2);
    if (S.mud !== 1) { snd.oink(); await dip({ x: PIGMUD.x, y: .05, z: PIGMUD.z, ry: .5 }); for (let i = 0; i < 2; i++) { await m.tween(420, u => { g.rz = sin(u * PI * 2) * .9; }); bits(m, { n: 16, x: g.x, y: .3, z: g.z, w: 1.2, up: 3.6, out: 2, ball: true, size: [.2, .2, .2], colors: ['#8a5b3a', '#744a2e'] }); ns(.2, 400, .2); if (!i) S.mud = 1; } g.rz = 0; }
    const talk = m.say(s[0]); talk.catch(() => {}); await m.nap(500); snd.oink(); await dip({ x: TUB.x, y: .2, z: TUB.z, ry: .55 }); ns(.4, 900, .25); bits(m, { n: 30, x: TUB.x, y: .5, z: TUB.z, w: 1.6, up: 4, out: 2.4, ball: true, size: [.16, .16, .16], colors: ['#8fdcf6', '#d9f5ff'] }); await talk;
    // vết bùn thật của phòng ẩn đi, thay bằng từng vết rời
    S.mud = 2; S.wet = 0; const c0 = cos(g.ry), s0 = sin(g.ry), at = ([x, yy, z]) => [g.x + x * c0 + z * s0, yy + .2, g.z - x * s0 + z * c0], spots = MUD.map(a => { const [x, yy, z] = at(a); return { x, y: yy, z, p: prop(m, mud, x, yy, z, { ry: g.ry }) }; }), foam = [];
    const br = prop(m, p => { p.soft(0, .04, 0, .3, .16, .55, '#d79b5a', { b: .05 }); p.box(0, -.1, 0, .27, .15, .5, '#fff3b0'); }, -7.9, 1, 1.6), off = inHand(m, br, .85, 1.02); H.arm = [-1.3, -1.3]; const scr = t => { H.arm[0] = H.arm[1] = -1.3 + sin(t * 14) * .22; br.up = sin(t * 14) * .12; }; W.ticks.add(scr); m.clean(() => W.ticks.delete(scr));
    const fact = m.nap(400).then(() => m.say(s[1])); fact.catch(() => {}); const ps = [[-7.4, 1.9], [-7.4, 1], [-7.35, 1.5]];
    for (let i = 0; i < 6; i++) {
      if (i % 2 === 0) { await glide(m, ...ps[i / 2], 320); P.yaw = Math.atan2(TUB.x - ps[i / 2][0], TUB.z - ps[i / 2][1]); } const q = spots[i]; ns(.3, 2600, .1); nt([392, 440, 523, 587, 659, 784][i], .3, 'triangle', .16);
      const f = prop(m, p => { for (let k = 0; k < 5; k++) p.ball(cos(k * 2.5) * .22, sin(k * 1.9) * .14, sin(k * 2.5) * .22, .24 - k * .02, k % 2 ? '#ffffff' : '#e6f7ff', { q: [7, 5] }); }, q.x, q.y + .06, q.z); foam.push(f); m.tween(520, u => { q.p.g.scale.setScalar(1.001 - u); f.g.scale.setScalar(.05 + u); }).then(() => q.p.remove()).catch(() => {});
      bits(m, { n: 7, x: q.x, y: q.y + .3, z: q.z, w: .7, up: 1.5, out: .7, fall: -.1, ball: true, size: [.26, .26, .26], colors: ['#ffffff', '#cfefff', '#ffe0f0'], alpha: .5, life: 2.2, lag: .5 }); await m.nap(500);
    }
    await fact; W.ticks.delete(scr); off();
    // dội một xô nước: bọt trôi hết
    const b = prop(m, p => { bucket(p, 0, -.3, 0, '#ffd23f'); p.cyl(0, .12, 0, .36, .05, '#8fdcf6', { seg: 10 }); }, -8, 2.1, 1.7); H.arm = [-2.5, -2.5]; await b.move(X(-8.45), 2.75, Z(1.6), 420); await m.tween(260, u => { b.g.rotation.z = u * 1.9; }); ns(.8, 1300, .3); S.wet = 1; bits(m, { n: 50, x: -9.1, y: 2.6, z: 1.55, w: 1, up: .8, out: 1.5, fall: 5, ball: true, size: [.16, .26, .16], colors: ['#8fdcf6', '#d9f5ff', '#5fc9f3'], lag: .5, life: 1.2 }); await m.tween(620, u => foam.forEach((f, i) => { f.g.position.y -= u * .05; f.g.scale.setScalar(1.001 - u); })); foam.forEach(f => f.remove()); b.remove(); H.arm = null; S.mud = 0;
    // rũ nước, lấp lánh
    look(m, V.sach); snd.oink(); const r0 = g.ry; await m.tween(800, u => { g.ry = r0 + sin(u * PI * 8) * .28 * (1 - u); }); bits(m, { n: 26, x: g.x, y: 1.2, z: g.z, w: 1, up: 3, out: 3, ball: true, size: [.1, .1, .1], colors: ['#d9f5ff', '#ffffff', '#ffd23f'] }); G.sfx('star'); heart(m, g.x, 2.2, g.z + .4); P.yaw = -1.1; await Promise.all([m.say(s[2]), m.play('cheer', 1300)]); g.ry = r0; await glide(m, -6.7, 2.2, 350, -.3);
  }

  // ---------- 6. ngựa: chải lông, cho ăn, đặt yên rồi cưỡi một vòng quanh kho
  async function ride(m, y) {
    const s = say('ngua'), h = S.horse, H = begin(m, y, V.chai, [-2.6, -3.7]); undo(m, () => { Object.assign(h, HORSE); S.saddle = 0; }); await go(m, 1.35, -4.2); await glide(m, 1.3, -6, 550, -PI / 2);
    const br = prop(m, p => { p.soft(0, .02, 0, .34, .14, .6, '#c0453a', { b: .05 }); p.box(0, -.1, 0, .3, .14, .54, '#f6dfae'); }, .7, 1.5, -6), off = inHand(m, br, .72, 1.3), talk = m.say(s[0]); talk.catch(() => {}); H.arm = [-1.6, -1.6];
    for (let i = 0; i < 3; i++) { const z = i % 2 ? -5.5 : -6.6; P.x = X(1.3); await glide(m, 1.3, z, 260, -PI / 2); ns(.4, 2200, .1); nt([523, 587, 659, 784][i], .3, 'sine', .14); bits(m, { n: 8, x: .3, y: 1.9, z: z, w: .6, up: 1.4, out: .8, fall: 1, ball: true, size: [.12, .12, .12], colors: ['#ffe9b0', '#ffffff', '#ffd23f'], life: .9 }); await m.tween(420, u => { H.arm[0] = H.arm[1] = -1.75 + u * .6; br.up = .3 - u * .5; }); }
    await talk; off(); H.arm = null; S.ribbon = 1; G.sfx('star'); h.ry = 0;
    // cà rốt hoặc táo
    await glide(m, 1.15, -4, 450, -PI / 2 - .35); look(m, V.an); const apple = rnd() < .5 && G.KID !== 'bean', food = prop(m, p => { if (apple) { p.ball(0, 0, 0, .24, '#ff4d4d'); p.cyl(0, .2, 0, .03, .14, DARK); } else { p.cone(0, 0, .1, .13, -.6, '#ff8420', { seg: 7, rx: PI / 2 + .1 }); for (const k of [-1, 0, 1]) p.ball(k * .08, .02, -.2, .1, LEAF, { sz: 1.6 }); } }, .6, 1.2, -4.1); inHand(m, food, .7, 1.15); H.arm = [-1.45, -1.45]; h.eat = 1; const fact = m.say(s[1]); fact.catch(() => {}); await m.nap(600);
    for (let i = 0; i < 3; i++) { ns(.12, 1400, .25); await m.tween(330, u => food.g.scale.setScalar(1 - (i + u) * .3)); bits(m, { n: 5, x: .3, y: 1.4, z: -4.1, w: .2, up: 1.5, out: .8, ball: true, size: [.09, .09, .09], colors: [apple ? '#fff0c8' : '#ff8420'] }); await m.nap(200); } food.g.visible = false; H.arm = null; h.eat = 0; heart(m, -.3, 3.3, -4.6, 2); await fact;
    // yên bay từ giá treo tường xuống lưng ngựa, bé leo lên
    S.saddle = 1; ns(.2, 500, .15); G.sfx('pop'); look(m, V.yen); await glide(m, 1, -5.9, 420, 0); const x0 = P.x, z0 = P.z; H.leg = [-.75, .5]; await m.tween(550, u => { P.x = x0 + (X(h.x) - x0) * u; P.z = z0 + (Z(h.z) - z0) * u; H.y = 1.5 * u + sin(u * PI) * .9; }); snd.neigh(); P.anim = 'sit'; H.arm = [-1, -1]; look(m, V.cuoi);
    const yip = m.say(s[2]); yip.catch(() => {}); let nx = 0, wave = 0; const seat = t => { P.x = X(h.x); P.z = Z(h.z); P.yaw = h.ry; H.y = 1.5 + Math.abs(cos(t * 11)) * .16 * h.trot; if (wave) H.arm = [-1, -2.8 + sin(t * 9) * .2]; if (h.trot > .5 && t > nx) { nx = t + .285; nt(nx * 7 % 2 > 1 ? 620 : 480, .06, 'square', .07); } }; W.ticks.add(seat); m.clean(() => W.ticks.delete(seat));
    // đường đi: thẳng ra khỏi ngăn, hai vòng tròn quanh sân rơm, rồi về
    const R = 2.5, cx = -.6, cz = 1, dir = rnd() < .5 ? 1 : -1; await to(m, h, { trot: 1 }, 200); await m.tween(900, u => { h.z = HORSE.z + u * 3.2; h.x = HORSE.x + (cx - HORSE.x) * u; }); const ang = a => { h.x = cx + sin(a) * R * dir; h.z = cz - cos(a) * R; h.ry = dir * (a + PI / 2); };
    const xa = h.x, za = h.z; await m.tween(420, u => { h.x = xa; h.z = za + (cz - R - za) * u; h.ry = dir * PI / 2 * u; }); const t0 = C.now, D = C.auto ? .06 : 6; await m.guard(new Promise(res => { const k = t => { const u = Math.min(1, (t - t0) / D); ang(u * PI * 4); wave = u > .5; if (u >= 1 || !C.busy) { W.ticks.delete(k); res(); } }; W.ticks.add(k); m.clean(() => { W.ticks.delete(k); res(); }); })); await yip; wave = 0; H.arm = [-1, -1];
    const r1 = h.ry, z1 = h.z, x1 = h.x, turn = Math.atan2(sin(PI - r1), cos(PI - r1)); await m.tween(420, u => { h.ry = r1 + turn * u; }); await m.tween(850, u => { h.z = z1 + (-6 - z1) * u; h.x = x1 + (HORSE.x - x1) * u; }); h.ry = PI; await to(m, h, { trot: 0 }, 150);
    // xuống ngựa, ngựa quay mặt ra chào
    W.ticks.delete(seat); snd.neigh(); P.yaw = .6; look(m, V.xuong); const x2 = P.x, z2 = P.z; await m.tween(600, u => { P.x = x2 + (X(1.45) - x2) * u; P.z = z2 + (Z(-3.6) - z2) * u; H.y = 1.5 * (1 - u) + sin(u * PI) * .9; }); H.y = 0; H.arm = H.leg = null; C.hero.a.rig.legL.rotation.z = C.hero.a.rig.legR.rotation.z = 0; P.anim = 'idle'; S.saddle = 0; await m.tween(700, u => { h.ry = PI * (1 - u); h.z = -6 + (HORSE.z + 6) * u; }); heart(m, h.x, 3.4, -5); await m.play('cheer', 800);
  }

  C.room({
    id: 'r_farm', block: 'farm', door: [-3.5, -4.4], icon: '🐄', name: 'Chuồng Thú Trong Nhà Kho', size: [26, 17], high: 8.5, wall: '#a94836', floor: '#c9975c', plank: '#b98750', bg: '#ffdca6',
    build(p) { lite(p); shell(p); coop(p); stalls(p); loft(p); pens(p); walls(p); cull(p); live(p); },
    enter() { sun(); },
    people: [
      { look: { kind: 'woman', top: '#5aa84f', bottom: '#4377c9', apron: '#ffe3a0', hat: 'straw', hatColor: '#ff7aa2', hair: '#7a4a2a', shoes: '#ffc93c', seed: 1 }, at: [3.7, -6.7], face: 0 },
      { look: { kind: 'dog', color: '#e0b07a', top: '#d8484a', belly: '#fff3df', extraBody(p) { p.ring(0, 1.42, 0, .42, .07, '#4f86e0', { rx: PI / 2, seg: 10 }); p.cone(0, 1.36, .42, .2, -.36, '#4f86e0', { seg: 3 }); } }, at: [-12, -2], face: .9 }],
    spots: [
      { id: 'trung', at: [-9, -3.6], icon: '🐣', name: 'Trứng gà nở', h: 3, lines: lines('trung'), run: full(hatch) },
      { id: 'sua', at: [-3.6, -3.4], icon: '🥛', name: 'Vắt sữa bò', h: 3.4, r: 2.6, lines: lines('sua'), run: full(milk) },
      { id: 'ngua', at: [1.2, -3.4], icon: '🐴', name: 'Cưỡi ngựa nâu', h: 3.8, r: 2.4, lines: lines('ngua'), run: full(ride) },
      { id: 'rom', at: [6, -2.4], icon: '🪜', name: 'Cầu trượt rơm', h: 3.4, r: 2.6, lines: lines('rom'), run: full(slide) },
      { id: 'long', at: [4.2, 2.2], icon: '🐑', name: 'Cắt lông cừu', h: 3, r: 2.6, lines: lines('long'), run: full(shear) },
      { id: 'heo', at: [-6.5, 2.2], icon: '🐷', name: 'Tắm cho heo', h: 3, lines: lines('heo'), run: full(wash) },
    ],
  });
})();


// ===== Trong nhà: Trạm Cứu Hỏa. Gác ngủ có giường tầng và cột tụt, tủ mũ áo, bàn trực 114, xe ló đầu vào, nhà bìa tập xịt nước, thảm tập thoát khói =====
// Toạ độ vẽ tính từ giữa phòng 26x18. Gác cao 3,5 ở phía sau bên trái (x -13..2,2; z -9..-5); đứng dưới sàn vẫn nhìn thấy đồ dưới gác cao tới chừng 2,6.
// S là trạng thái chung: run của chỗ chơi ghi vào, tick của p.part đọc ra và cho đồ vật đổi từ từ. N giữ các mảnh con (part lồng trong part) để bật tắt riêng.
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, EN = C.EN, W = 26, D = 18, H = 8.8, GAC = 3.5;
  const RED = '#e8392f', DO2 = '#c92a24', CREAM = '#fff3dc', GOLD = '#ffc93d', INK = '#2b2140', STEEL = '#c7d2e0', NAVY = '#33426b', GO = '#c98a4b', CAM = '#ff7a2f', BAC = '#fffbe0';
  const rnd = n => Math.floor(Math.random() * n), kep = (v, a, b) => Math.max(a, Math.min(b, v));
  const S = { chuong: 0, reo: 0, den: 0, sang: [1, 0, 0, 0, 0, 0, 0, 0], nhay: -1, bun: [1, 1, 1, 1, 1], quay: 0, lua: [1, 1, 1, 1], cua: 0, vui: 0, mac: false }, N = {};

  // ---------- hình riêng: ngọn lửa (giọt nước khi tô xanh), chỏm mũ, ô phẳng
  const geo = {}, make = (k, f) => geo[k] || (geo[k] = f(window.THREE));
  const drop = () => make('drop', T => { const s = new T.Shape(); s.moveTo(0, 1); s.bezierCurveTo(.08, .72, .4, .6, .38, .33); s.bezierCurveTo(.36, .1, .18, 0, 0, 0); s.bezierCurveTo(-.18, 0, -.36, .1, -.38, .33); s.bezierCurveTo(-.4, .6, -.08, .72, 0, 1); return new T.ShapeGeometry(s, 4); });
  const chom = () => make('chom', T => new T.SphereGeometry(1, 14, 5, 0, PI * 2, 0, PI / 2));
  const o = (p, x, y, z, w, h, c, q) => p.raw(make('o', T => new T.PlaneGeometry(1, 1).translate(0, .5, 0)), x, y, z, w, h, 1, c, { flat: 1, ...q });
  // cọ tiết kiệm cho đồ trong phòng: máy quay luôn ở phía nam nhìn xuống nên bỏ mặt đáy và mặt lưng của hộp, đáy của trụ; bi bé dùng khối 20 mặt
  const bot = (T, g, giu) => { const q = g.index.array, k = []; for (const r of g.groups) if (giu.includes(r.materialIndex)) for (let i = r.start; i < r.start + r.count; i++) k.push(q[i]); g.setIndex(k); return g; };
  const PR = () => C.Paint.prototype, re = p => {
    p.box = (x, y, z, w, h, d, c, q = {}) => { if (q.solid) p.solid(x, z, w, d); return p.raw(make('hop', T => bot(T, new T.BoxGeometry(1, 1, 1).translate(0, .5, 0), [0, 1, 2, 4])), x, y, z, w, h, d, c, q); };
    p.cyl = (x, y, z, r, h, c, q = {}) => { if (q.solid) p.post(x, z, r); const k = q.r2 == null ? 1 : q.r2 / r, n = q.seg || 12, ho = q.open || !k; return p.raw(make(`tru${k.toFixed(2)}_${n}_${ho ? 1 : 0}`, T => bot(T, new T.CylinderGeometry(k, 1, 1, n, 1, false).translate(0, .5, 0), ho ? [0] : [0, 1])), x, y, z, r, h, r, c, q); };
    p.ball = (x, y, z, r, c, q = {}) => {                             // bi to: chỉ giữ phần vỏ quay về máy quay (nếu không bị xoay)
      const n = q.seg || 12, thang = Math.abs(p.M.elements[8]) < .4 && p.M.elements[10] > 0 && !q.rx && !q.ry && !q.rz; if (n > 6 && !thang) return PR().ball.call(p, x, y, z, r, c, { ...q, seg: Math.min(n, 8) });
      if (n > 6) return p.raw(make('vo' + n, T => new T.SphereGeometry(1, n, Math.round(n * .42), 0, PI * 2, 0, PI * .64).rotateX(PI / 2 - .45)), x, y, z, r, q.ry2 || r * (q.sy || 1), r * (q.sz || 1), c, q);
      return p.raw(make('bi', T => { const g = new T.IcosahedronGeometry(1, 0); g.setAttribute('normal', g.attributes.position.clone()); return g; }), x, y, z, r, q.ry2 || r * (q.sy || 1), r * (q.sz || 1), c, q);
    };
    p.ring = (x, y, z, r, k, c, q = {}) => p.raw(make(`vong${(k / r).toFixed(2)}`, T => new T.TorusGeometry(1, k / r, 4, 14)), x, y, z, r, r, r, c, q);
    p.disc = (x, z, r, c, y = .06, q = {}) => p.raw(make('dia', T => new T.CircleGeometry(1, 24).rotateX(-PI / 2)), x, y, z, r, 1, r, c, { flat: 1, ...q });
    p.slab = (x, z, w, d, c, y = .05, q = {}) => p.raw(make('tam', T => new T.PlaneGeometry(1, 1).rotateX(-PI / 2)), x, y, z, w, 1, d, c, { flat: 1, ...q });
    p.soft = (x, y, z, w, h, d, c, q = {}) => {                       // hộp vát 5 mặt nhìn thấy: mỗi góc một tam giác, mỗi cạnh một dải
      if (q.solid) p.solid(x, z, w, d); const b = Math.min(q.b || .25, w / 2.2, h / 2.2, d / 2.2), k = [w, h, d, b].map(v => v.toFixed(2)).join('_');
      return p.raw(make('vat' + k, T => {
        const P = [], N = [], I = [], a = [w / 2, h / 2, d / 2], id = {}, v = (sx, sy, sz, t) => { const key = [sx, sy, sz, t].join(); if (id[key] != null) return id[key]; const s = [sx, sy, sz]; s.forEach((e, i) => { P.push(e * (i === t ? a[i] : a[i] - b)); N.push(e * (i === t ? .9 : .3)); }); return (id[key] = P.length / 3 - 1); };
        const f = (...q) => { const c = q.map(i => new T.Vector3(P[i * 3], P[i * 3 + 1], P[i * 3 + 2])), n = c[1].clone().sub(c[0]).cross(c[2].clone().sub(c[0])); if (n.dot(c[0].clone().add(c[1]).add(c[2])) < 0) q.reverse(); for (let i = 1; i < q.length - 1; i++) I.push(q[0], q[i], q[i + 1]); };
        const S2 = [[-1, -1], [1, -1], [1, 1], [-1, 1]]; for (const [t, e] of [[0, 1], [0, -1], [1, 1], [2, 1]]) f(...S2.map(([m, n]) => { const s = [m, n]; s.splice(t, 0, e); return v(...s, t); }));
        for (let t = 0; t < 3; t++) for (const [m, n] of S2) { const [i, j] = [0, 1, 2].filter(k => k !== t), s = [0, 0, 0]; s[i] = m; s[j] = n; if ((s[1] < 0) || (s[2] < 0 && s[0] === 0)) continue; const A = [...s], B = [...s]; A[t] = -1; B[t] = 1; f(v(...A, i), v(...B, i), v(...B, j), v(...A, j)); }
        for (const x of [-1, 1]) for (const z of [-1, 1]) f(v(x, 1, z, 0), v(x, 1, z, 1), v(x, 1, z, 2));
        const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setIndex(I); return g.translate(0, h / 2, 0);
      }), x, y, z, 1, 1, 1, c, q);
    };
    p.part = (x, y, z, ve, tick) => PR().part.call(p, x, y, z, q => { re(q); ve(q); }, tick); return p;
  };
  const tron = (p, x, y, z, r, c, q) => p.raw(make('tron', T => new T.CircleGeometry(1, 9)), x, y, z, r, r, 1, c, { flat: 1, ...q }), chom2 = () => make('chom2', T => new T.SphereGeometry(1, 8, 3, 0, PI * 2, 0, PI / 2));
  const lua = (p, x, y, z, s, q) => { p.raw(drop(), x, y, z, s, s, 1, CAM, { flat: 1, ...q }); p.raw(drop(), x, y + s * .04, z + .04, s * .62, s * .66, 1, '#ffc93d', { flat: 1, ...q }); p.raw(drop(), x, y + s * .06, z + .08, s * .3, s * .36, 1, '#fff3b0', { flat: 1, ...q }); };

  // ---------- đồ cứu hoả: mũ (tâm là tâm đầu), áo, ủng. Dùng cho tủ đồ và để mặc lên người bé
  const mu = (p, c, r = .72) => {
    if (r < .5) { p.raw(chom2(), 0, .06, 0, r, r * .9, r, c); tron(p, 0, .06, 0, r * 1.27, c, { rx: -PI / 2 }); p.box(0, .06, 0, .07, r * .97, r * .8, GOLD); tron(p, 0, .17, r * 1.03, .11, '#ffffff'); return; }
    p.raw(chom(), 0, .1, 0, r, r * .86, r * 1.02, c); p.cyl(0, .06, -.06, r * 1.24, .07, c, { seg: 18 }); p.cyl(0, .13, 0, r * 1.03, .1, GOLD, { seg: 16, r2: r });
    p.raw(chom(), 0, .1, 0, .08, r * .94, r * 1.07, GOLD); p.cyl(0, .36, r * .82, .2, .07, '#ffffff', { seg: 12, rx: PI / 2 - .35 }); p.raw(drop(), 0, .2, r * .98, .27, .27, 1, CAM, { rx: -.35, flat: 1 });
  };
  const ao = (p, y0, y1, r0, r1, c) => { const h = y1 - y0; p.cyl(0, y0, 0, r0, h, c, { r2: r1, seg: 16 }); for (const u of [.12, .56]) { const r = r0 + (r1 - r0) * u + .012; p.cyl(0, y0 + h * u, 0, r, h * .16, CAM, { seg: 16, r2: r - .01 }); p.cyl(0, y0 + h * (u + .045), 0, r + .008, h * .075, BAC, { seg: 16, r2: r, flat: 1 }); } p.box(0, y0 + .02, (r0 + r1) / 2, .05, h * .86, .06, '#b8651f'); };
  // gắn một hình vào một khớp của bé (đầu, thân, tay, chân) nên tự đi theo mọi dáng; trả hàm tháo
  const deo = (node, ve) => { const p = new C.Paint(); ve(p); const g = p.mesh(); node.add(g); return () => { node.remove(g); g.traverse(k => k.geometry && k.geometry.dispose()); }; };
  const dangMac = [];
  const coi = () => { dangMac.splice(0).forEach(f => f()); S.mac = false; };
  const MAC = {                                                       // mỗi món: a là nhân vật, c là màu
    ung: a => { const k = to(a) ? .5 : .4; for (const n of ['legL', 'legR']) dangMac.push(deo(a.rig[n], p => { p.cyl(0, -k + .02, 0, .15, k * .62, '#38405a', { seg: 9, r2: .155 }); p.soft(0, -k, .07, .27, .17, .42, '#38405a', { b: .07 }); p.cyl(0, -k * .42, 0, .168, .05, GOLD, { seg: 9 }); })); },
    ao: (a, c) => { const b = to(a); dangMac.push(deo(a.rig.body, p => ao(p, b ? .4 : .33, b ? 1.05 : .91, .44, .37, c))); for (const n of ['armL', 'armR']) dangMac.push(deo(a.rig[n], p => { const l = b ? .32 : .26; p.cyl(0, -l - .02, 0, .125, l + .06, c, { seg: 9, r2: .135 }); p.ball(0, .01, 0, .137, c, { seg: 8 }); p.cyl(0, -l + .04, 0, .132, .07, BAC, { seg: 9, flat: 1 }); })); },
    mu: (a, c) => { dangMac.push(deo(a.rig.head, p => p.at(0, .06, 0, 0, q => mu(q, c, to(a) ? .7 : .72)))); },
  };
  const to = a => (a === C.hero.a) === (G.KID === 'bum');             // hình của Bum (cao hơn) hay của Bean
  document.addEventListener('city:room', e => { if (!e.detail.id) coi(); });     // ra khỏi trạm thì đồ tự về tủ

  // ---------- con rối: đặt hai bé ở đâu, dáng nào cũng được, chạy sau khung. r[0] là bé đang chơi, r[1] là em (hoặc anh)
  const roi = m => {
    const L = [C.hero.a, C.pal.a].map(a => ({ a, on: false, x: 0, y: 0, z: 0, yaw: 0, nam: 0, cui: 0, xoay: 0, dang: null })), P = C.player;
    const f = t => L.forEach(q => { if (!q.on) return; const r = q.a.root, g = q.a.rig; r.position.set(C.in.x + q.x, .14 + q.y, C.in.z + q.z); r.rotation.set(0, q.nam ? 0 : q.yaw, q.nam); g.root.rotation.set(q.cui, q.xoay, 0); g.head.rotation.x = g.head.rotation.y = 0; if (q.dang) q.dang(g, t); });
    C.W.ticks.add(f);
    const tha = () => L.forEach(q => { q.on = false; q.a.root.rotation.set(0, 0, 0); q.a.rig.root.rotation.set(0, 0, 0); q.a.rig.head.rotation.x = q.a.rig.head.rotation.y = 0; });
    m.clean(() => { C.W.ticks.delete(f); tha(); P.anim = 'idle'; C.pal.anim = null; for (const k of C.rooms.r_fire.folk) k.anim = null; });
    // bắt đầu điều khiển từ đúng chỗ bé đang đứng
    L.nam = i => { const q = L[i]; if (!q.on) { q.x = q.a.root.position.x - C.in.x; q.y = 0; q.z = q.a.root.position.z - C.in.z; q.yaw = q.a.root.rotation.y; q.on = true; } return q; };
    L.anim = (i, v) => { if (i) C.pal.anim = v === 'idle' ? null : v; else P.anim = v; };
    // đi theo các điểm [x, y, z] trong phòng, mặt quay theo hướng đi
    L.di = async (i, pts, v = 5, anim = 'run') => {
      const q = L.nam(i), all = [[q.x, q.y, q.z], ...pts], d = [0]; for (let k = 1; k < all.length; k++) d.push(d[k - 1] + Math.hypot(...all[k].map((c, j) => c - all[k - 1][j]))); const len = d[d.length - 1] || .01;
      if (anim) L.anim(i, anim); await m.tween(len / v * 1000, u => { const s = u * len; let k = 1; while (k < all.length - 1 && d[k] < s) k++; const A = all[k - 1], B = all[k], w = kep((s - d[k - 1]) / (d[k] - d[k - 1] || 1), 0, 1); q.x = A[0] + (B[0] - A[0]) * w; q.y = A[1] + (B[1] - A[1]) * w; q.z = A[2] + (B[2] - A[2]) * w; if (Math.hypot(B[0] - A[0], B[2] - A[2]) > .05) q.yaw = Math.atan2(B[0] - A[0], B[2] - A[2]); }); if (anim) L.anim(i, 'idle');
    };
    L.xong = () => { for (const [i, k] of [[0, P], [1, C.pal]]) { const q = L[i]; if (q.on) { k.x = C.in.x + q.x; k.z = C.in.z + q.z; k.yaw = q.yaw; } } tha(); };
    return L;
  };
  const V = (vi, en) => (G.KID === 'bean' ? EN(en) : vi), cau = L => () => L.flatMap(([v, e]) => [v, EN(e)]);
  const san = (x, z) => [C.in.x + x, C.in.z + z], goc = (m, x, y, z, dist, pitch, yaw = 0) => m.shot({ x: C.in.x + x, y, z: C.in.z + z, dist, pitch, yaw });
  const nhom = v => { for (const k of C.in.folk) k.anim = v; };
  const sao = (m, x, y, z, n = 6) => { for (let i = 0; i < n; i++) { const a = i / n * PI * 2, h = m.prop(p => { p.cone(0, 0, 0, .13, .26, GOLD, { seg: 4 }); p.cone(0, 0, 0, .13, .26, GOLD, { seg: 4, rx: PI }); }, C.in.x + x, y, C.in.z + z, { shadow: false }); h.move(C.in.x + x + Math.cos(a) * 1.7, y + Math.sin(a) * 1.3, C.in.z + z + .3, 700).then(() => h.remove()).catch(() => {}); } };
  const vui = m => { S.vui = 1; nhom('cheer'); C.pal.anim = 'cheer'; return m.play('cheer', 1500).then(() => { C.pal.anim = null; nhom(null); }); };

  // ---------- xe cứu hoả ló đầu vào từ tường phải: gốc ở trục bánh trước, đầu xe hướng tây hơi chếch nam. xe(lx, lz) đổi sang toạ độ phòng
  const XY = -PI / 2 + .3, XX = 9.3, XZ = -4.1, xe = (a, b) => [XX + a * Math.cos(XY) + b * Math.sin(XY), XZ - a * Math.sin(XY) + b * Math.cos(XY)];
  const veXe = p => {
    p.box(0, .5, -1.9, 2.5, .4, 6.6, '#4b5568'); p.soft(0, .75, .1, 2.8, 2.6, 2.9, RED, { b: .32 }); p.soft(0, .75, -4, 2.8, 2.2, 5.1, RED, { b: .14 }); p.box(0, 1.3, -1.9, 2.87, .2, 6.75, '#ffffff'); p.box(0, 1.56, -1.9, 2.86, .07, 6.72, GOLD);
    p.box(0, 1.95, 1.5, 2.3, .98, .12, '#a9e4ff', { top: '#e6f9ff' }); p.box(0, 1.95, 1.56, .07, .98, .05, RED); for (const s of [-1, 1]) p.box(s * .55, 1.95, 1.58, .05, .5, .04, INK, { rz: s * .5 });
    p.box(0, .98, 1.56, 1.1, .5, .08, '#3b4256'); for (let i = 0; i < 4; i++) p.box(-.39 + i * .26, 1, 1.62, .08, .46, .05, STEEL);
    p.box(0, .42, 1.62, 2.95, .46, .42, '#ffffff'); for (let i = 0; i < 5; i++) o(p, -1.12 + i * .56, .5, 1.85, .24, .28, RED, { rz: .4 });
    for (const s of [-1, 1]) { p.cyl(s * 1, 1.22, 1.5, .34, .13, STEEL, { seg: 12, rx: PI / 2 }); p.ball(s * 1, 1.22, 1.6, .25, '#fff6c4', { seg: 8 }); p.box(s * 1.62, 1.95, 1.2, .2, .55, .12, INK); }
    p.box(1.4, 1.9, .35, .09, .98, 1.25, '#a9e4ff', { top: '#e6f9ff' }); p.box(1.42, 1.45, -.2, .08, .1, .32, GOLD); p.box(1.41, 1.85, .35, .05, .06, 1.35, RED);
    p.cyl(1.2, .7, 0, .98, .24, DO2, { seg: 16, rz: -PI / 2 }); p.cyl(1.24, .7, 0, .86, .22, '#2f3650', { seg: 16, rz: -PI / 2 });                                    // hốc bánh
    p.box(1.42, 1.72, -2.4, .06, 1.05, 1.35, STEEL); for (let i = 0; i < 4; i++) p.box(1.45, 1.8 + i * .24, -2.4, .04, .08, 1.22, '#8795ab'); p.box(1.47, 1.78, -2.4, .06, .08, .34, INK);
    p.box(0, 3.33, .1, 1.9, .13, .6, '#4b5568'); p.cone(0, 3.6, -.1, .2, .5, GOLD, { seg: 9, rx: PI / 2 });
    for (const s of [-1, 1]) p.box(s * .55, 3.05, -4, .12, .16, 4.8, '#ffffff'); for (let i = 0; i < 6; i++) p.box(0, 3.07, -1.9 - i * .7, 1.05, .1, .12, STEEL);
  };
  const DEN = [[-2.45, .55], [-.85, .55], [.85, .55], [2.45, .55], [-2.45, 2.05], [-.85, 2.05], [.85, 2.05], [2.45, 2.05]], BX = 7.2, BY = 2.75;       // tám khu trên bản đồ
  const LUA = [[-.95, .1, 1.05], [.95, .1, 1.05], [0, .1, 1.35], [0, 1.45, .8]], NX = -10.9, NZ = 2.5, NR = .85, nha = (a, b) => [NX + a * Math.cos(NR) + b * Math.sin(NR), NZ - a * Math.sin(NR) + b * Math.cos(NR)];   // nhà bìa
  const COT = [1.1, -4.25];

  // ống nghe điện thoại; dung = 1 là cầm đứng bên tai
  const ongNghe = (p, dung) => p.at(0, 0, 0, 0, q => { const v = dung ? [[.02, -.36, .05], [.02, .28, .05]] : [[-.36, 0, 0], [.36, 0, 0]]; if (dung) q.box(-.08, -.3, .05, .12, .66, .16, RED); else q.box(0, .08, 0, .8, .13, .18, RED); for (const [x, y, z] of v) q.ball(x, y, z, .16, DO2, { seg: 8 }); });
  const huong = (d, L) => ({ rz: -Math.asin(d[0] / L), rx: Math.atan2(d[2], d[1]) });      // xoay cọ cyl cho nằm dọc theo hướng d

  // ---------- lời: mỗi cặp là [Bum nghe tiếng Việt, Bean nghe tiếng Anh]
  const L_MAC0 = ['Ủng trước, áo sau, mũ cuối cùng!', 'Boots, coat, then helmet!'], L_MAC1 = ['Áo có sọc sáng để ai cũng nhìn thấy mình.', 'Shiny stripes help people see us.'], L_MAC2 = ['Hai lính cứu hỏa nhí đã sẵn sàng!', 'Ready to help!'];
  const L_COT0 = ['Có cô đội trưởng trông, mình mới tụt cột nhé.', 'Up the stairs we go!'], L_COT1 = ['Con ôm chặt cột, hai chân kẹp vào nhé!', 'Hold on tight!'], L_COT2 = ['Vèo! Tụt cột nhanh hơn đi cầu thang.', 'Whee! Down we slide!'];
  const GOI = [['Alô, 114 ơi! Mèo kẹt trên cây ở công viên!', 'A kitty is stuck in the tree!'], ['Alô, 114 ơi! Có khói ở tiệm bánh!', 'Smoke at the bakery! Please come!'], ['Alô, 114 ơi! Cửa bị kẹt ở thư viện!', 'The library door is stuck!'], ['Alô, 114 ơi! Cây đổ chắn đường ra bến cảng!', 'A tree fell on the road!']];
  const L_GOI1 = ['Gọi 114, con nhớ nói rõ địa chỉ nhé.', 'Call 114. Say where you are!'], L_GOI2 = ['Biết địa chỉ rồi, cả đội chuẩn bị lên đường!', 'The light is on! Go, go, go!'];
  const L_XE0 = ['Xe vừa đi mưa về, bánh lấm bùn quá!', 'Oh no, a muddy wheel!'], L_XE1 = ['Mình chà tròn tròn cho bọt cuốn bùn đi.', 'Scrub, scrub, scrub!'], L_XE2 = ['Lốp sạch bám đường chắc hơn đó con!', 'All clean! Round and round!'];
  const L_VOI0 = ['Đây là lửa bìa để tập. Mình xịt nước nhé!', 'Paper fire! Let us spray!'], L_VOI1 = ['Con xịt vào gốc lửa thì lửa mau tắt.', 'Aim low, at the bottom!'], L_VOI2 = ['Lửa thật thì con ra ngoài, gọi 114.', 'Real fire? Get out, get help!'];
  const KHOI = [['Khói bay lên cao, mình bò thấp nhé.', 'Smoke goes up. We stay low!'], ['Con áp mu bàn tay vào cửa. Mát mới mở nhé!', 'Cool door. We can open it!'], ['Ra ngoài rồi thì không quay lại nhé.', 'We are out! We stay out!']];
  const LAN = [['Lửa giấy dính áo rồi. Dừng lại!', 'Stop!'], ['Nằm xuống, hai tay che mặt!', 'Drop! Cover your face!'], ['Lăn qua, lăn lại. Lửa giấy tắt rồi!', 'Roll, roll, roll! All gone!']];
  // bãi cỏ tập trung ngoài cửa thoát hiểm (gốc cách tường 3), chỉ hiện lúc hai bé đã bò ra
  const sanCo = p => { p.box(0, -.5, 0, 5, .5, 6, '#8fdc7a'); p.box(.1, 0, -2.75, 4.8, 3.9, .5, '#4aa84e', { top: '#6cc95a' }); p.box(.1, 0, -2.47, 4.8, .5, .08, '#ffffff'); p.box(-2.46, 0, 0, .12, 3.5, 2.5, '#ffffff'); p.box(-2.4, 0, 0, .12, 3.2, 2, '#fff0a8'); p.slab(-1.3, 0, 2.2, 1.6, '#f3d9a4', .02); p.cyl(1.6, 0, -1.9, .2, 1.3, '#8a5a34', { seg: 7 }); p.ball(1.6, 2, -1.9, 1, '#57b84a', { seg: 9 }); p.ball(1, 1.6, -1.7, .6, '#6cc95a', { seg: 8 }); for (let i = 0; i < 5; i++) p.ball(-1.9 + i * .55, .12, -2.4 + (i % 2) * .3, .13, ['#ff7aa2', '#ffd23f', '#ffffff'][i % 3], { seg: 6 }); };
  let luot = Math.random() < .5 ? 0 : 1;                              // bài tập thoát hiểm lần tới: bò dưới khói hay lăn tròn

  C.room({
    id: 'r_fire', block: 'fire', door: [-10.6, -6], icon: '🚒', name: 'Trạm Cứu Hỏa', size: [W, D], wall: '#ffedcf', floor: '#f0d9b8', plank: '#dfc19a', bg: '#ffdcae', high: H,
    build(p) {
      re(p);
      const con = (q, ten, x, y, z, ve) => { q.part(x, y, z, ve); N[ten] = q.parts[q.parts.length - 1]; };
      // ---- tường: chân gạch đỏ viền trắng, thảm huy hiệu
      p.box(0, 0, -8.9, W, 1.35, .14, '#e2604c'); p.box(0, 1.31, -8.87, W, .16, .22, '#ffffff'); for (const s of [-1, 1]) { p.box(s * 12.94, 0, 0, .1, 1.35, D, '#e2604c'); p.box(s * 12.91, 1.31, 0, .18, .16, D, '#ffffff'); }
      for (let i = 0; i < 9; i++) { const z = -8 + ((i * 47) % 160) / 10; for (const s of [-1, 1]) o(p, s * 12.88, .2 + (i % 3) * .38, z, .8, .24, i % 2 ? '#f07a62' : '#cf4f3e', { ry: -s * PI / 2 }); }
      p.disc(1, 1.4, 2.7, RED, .07, { seg: 24 }); p.disc(1, 1.4, 2.45, '#ffffff', .085, { seg: 24 }); p.disc(1, 1.4, 2.25, '#ffc27a', .1, { seg: 24 }); p.raw(drop(), 1, .115, 3.2, 3.5, 3.5, 1, CAM, { rx: -PI / 2, flat: 1 }); p.raw(drop(), 1, .13, 2.95, 2.1, 2.2, 1, '#ffe08a', { rx: -PI / 2, flat: 1 });

      // ---- gác ngủ: sàn, cột đỡ, lan can có chừa lối ra cột tụt
      const G1 = 2.2, gw = G1 + 13, gx = (G1 - 13) / 2; p.box(gx, GAC - .3, -7, gw, .3, 4, '#d99a5b', { top: '#e9b476' }); p.box(gx, GAC - .36, -4.96, gw, .4, .1, RED); p.box(gx, GAC - .2, -4.9, gw, .1, .06, GOLD); for (let i = 1; i < 8; i++) p.slab(gx, -9 + i * .5, gw, .04, '#c98a4b', GAC + .02);
      for (const x of [-10.6, -3.75, 2]) { p.box(x, 0, -5.15, .26, GAC - .3, .26, '#ffffff'); p.box(x, 0, -5.15, .36, .3, .36, RED); p.post(x, -5.15, .2); }
      const rao = (x1, x2) => { const n = Math.max(1, Math.round((x2 - x1) / .75)); p.box((x1 + x2) / 2, GAC + 1, -5.05, x2 - x1 + .1, .13, .16, GOLD); p.box((x1 + x2) / 2, GAC + .5, -5.05, x2 - x1, .07, .07, '#ffffff'); for (let i = 0; i <= n; i++) p.box(x1 + (x2 - x1) * i / n, GAC, -5.05, .09, 1.02, .09, '#ffffff'); };
      rao(-10.85, .25); p.box(2, GAC, -5.05, .13, 1.1, .13, '#ffffff'); p.box(2.1, GAC + 1, -7, .16, .13, 3.95, GOLD); p.box(2.1, GAC + .5, -7, .07, .07, 3.9, '#ffffff'); for (let i = 0; i < 5; i++) p.box(2.1, GAC, -5.8 - i * .72, .09, 1.02, .09, '#ffffff');
      // cầu thang sát tường trái
      for (let i = 0; i < 9; i++) p.box(-11.9, GAC * (i + 1) / 9 - .14, -.75 - i * .48, 1.8, .14, .52, i % 2 ? '#e9b476' : '#f3c78c'); for (const s of [-1, 1]) { const L = Math.hypot(GAC, 4.35); p.box(-11.9 + s * .93, GAC / 2 - .32, -2.72, .1, .3, L, RED, { rx: Math.atan2(GAC, 4.35) }); }
      p.box(-10.95, GAC / 2 + .82, -2.72, .1, .1, 5.5, GOLD, { rx: Math.atan2(GAC, 4.35) }); for (let i = 0; i < 5; i++) p.box(-10.95, .1 + i * .85, -.7 - i * 1.03, .08, 1, .08, '#ffffff'); p.solid(-11.9, -2.7, 2, 4.4);

      // ---- giường tầng trên gác, tủ đầu giường, đèn ngủ, gấu
      [[-8.1, '#4db8f0', '#ff8fab'], [-3.1, '#7ed957', '#ffb547']].forEach(([x, c1, c2], k) => p.at(x, GAC, -8.05, 0, q => {
        for (const a of [-1, 1]) for (const b of [-1, 1]) q.box(a * 1.85, 0, b * .72, .16, 2.75, .16, GO);
        [[.45, c1], [1.75, c2]].forEach(([y, c], j) => { q.box(0, y - .2, 0, 3.7, .2, 1.5, GO); q.soft(0, y, 0, 3.5, .28, 1.36, '#ffffff', { b: .1 }); q.soft(.45, y + .06, .03, 2.6, .32, 1.42, c, { b: .12 }); q.box(-.78, y + .33, .03, .3, .06, 1.42, '#ffffff'); q.soft(-1.35, y + .22, 0, .65, .24, .95, '#fff6d8', { b: .1 }); if (j) q.box(.3, y + .5, .74, 2.6, .1, .08, GO); });
        for (const a of [-1, 1]) q.box(1.45 + a * .22, 0, .86, .07, 2.2, .07, '#ffffff'); for (let i = 0; i < 5; i++) q.box(1.45, .3 + i * .4, .86, .42, .07, .08, '#ffffff');
      }));
      p.at(-5.6, GAC, -8.3, 0, q => { q.box(0, 0, 0, .9, .8, .8, '#ffffff'); q.box(0, .42, .41, .74, .28, .04, '#ffd9a8'); q.ball(0, .56, .46, .05, RED, { seg: 6 }); q.cyl(0, .8, 0, .16, .1, GO, { seg: 8 }); q.cyl(0, .9, 0, .05, .3, GO, { seg: 6 }); q.cyl(0, 1.15, 0, .34, .4, '#ffe066', { seg: 10, r2: .2 }); });
      p.at(-9.2, GAC + 2.05, -8, .2, q => { const B = '#a8744a'; q.ball(0, .28, 0, .26, B, { seg: 7 }); q.ball(0, .68, .02, .23, B, { seg: 8 }); for (const s of [-1, 1]) { q.ball(s * .17, .86, 0, .09, B, { seg: 6 }); q.ball(s * .08, .72, .22, .03, INK, { seg: 5 }); } q.ball(0, .63, .2, .08, '#f0d0a8', { seg: 6 }); });
      p.at(.35, GAC, -8.2, 0, q => { q.box(0, 0, 0, 1.7, 1.5, .8, '#3f7fc4'); for (const s of [-1, 1]) { q.box(s * .42, .1, .41, .76, 1.3, .04, '#5fa0e0'); q.ball(s * .1, .75, .46, .05, GOLD, { seg: 6 }); } q.cyl(-.4, 1.5, 0, .2, .3, CAM, { seg: 9, r2: .24 }); q.ball(-.4, 2.02, 0, .34, '#57b84a', { seg: 8 }); q.box(.4, 1.5, 0, .5, .12, .4, RED); q.box(.42, 1.62, 0, .46, .1, .36, GOLD); });
      p.window(-5.6, 5.4, -8.94, 1.5, 1.5); p.window(-10.9, 5.4, -8.94, 1.5, 1.5); p.window(.35, 5.8, -8.94, 1.5, 1.4);
      p.sign(-3.1, 7.4, -8.8, 'TRẠM CỨU HỎA', { w: 6.4, h: 1.15, bg: GOLD, fg: '#a81f22', frame: '#ffffff' });

      // ---- cột tụt: từ sàn lên quá lan can, có tay đỡ về tường và đệm tròn dưới chân
      const [cx, cz] = COT; p.cyl(cx, 0, cz, .1, 7.9, GOLD, { seg: 10, top: '#ffe58a' }); p.ball(cx, 7.95, cz, .2, RED, { seg: 8 }); p.box(cx, 7.55, (cz - 9) / 2, .14, .14, 9 + cz, '#ffffff'); p.cyl(cx, 7.45, cz, .18, .34, RED, { seg: 10 }); p.post(cx, cz, .3);
      p.cyl(cx, .02, cz, 1.3, .16, '#3f7fc4', { seg: 20 }); p.disc(cx, cz, 1.04, '#8edcff', .2); p.disc(cx, cz, .5, '#ffffff', .215);

      // ---- tủ mũ áo dưới gác: sáu ngăn; hai ngăn giữa là đồ của hai bé (tạm biến mất khi bé đang mặc)
      const TX = -7.2, TZ = -6.6; p.box(TX, 0, TZ - .5, 6.1, 2.72, .1, '#a93430'); p.box(TX, 2.62, TZ, 6.3, .12, 1.15, RED); p.box(TX, 0, TZ, 6.2, .16, 1.1, RED); p.box(TX, 2.02, TZ - .1, 6.1, .07, .85, '#ffffff'); for (let i = 0; i < 7; i++) p.box(TX - 3.05 + i * 1.016, .1, TZ, .09, 2.6, 1.1, i % 6 ? '#ffffff' : RED); p.solid(TX, TZ, 6.3, 1.2);
      const doDung = (q, x, c, cm) => { q.at(x, 1.98, TZ - .02, 0, k => k.at(0, .05, 0, 0, h => mu(h, cm, .3), 1)); q.soft(x, .82, TZ - .05, .7, 1.05, .34, c, { b: .12 }); for (const y of [1.0, 1.4]) { o(q, x, y, TZ + .13, .7, .14, CAM); o(q, x, y + .035, TZ + .14, .7, .07, BAC); } for (const s of [-1, 1]) { q.box(x + s * .37, 1.05, TZ - .02, .14, .72, .26, c, { rz: s * .12 }); q.box(x + s * .17, .18, TZ + .08, .2, .42, .24, '#38405a'); q.box(x + s * .17, .18, TZ + .3, .2, .14, .2, '#38405a'); o(q, x + s * .17, .5, TZ + .21, .2, .09, GOLD); } };
      [0, 1, 4, 5].forEach(i => doDung(p, TX - 2.54 + i * 1.016, i % 2 ? '#ffb52e' : '#ffc85c', [RED, '#3f7fc4', RED, 0, '#ffffff', GOLD][i] || RED));
      // ---- bếp của trạm
      p.at(-1.55, 0, -6.7, 0, q => {
        q.box(.35, 0, 0, 2.7, 1.05, 1.1, '#ffffff', { solid: true }); q.box(.35, 1.05, 0, 2.8, .1, 1.2, GO); for (let i = 0; i < 2; i++) { q.box(-.55 + i * .8, .14, .56, .7, .8, .04, '#8fd3c8'); q.ball(-.3 + i * .8, .8, .6, .05, GOLD, { seg: 6 }); } q.box(1.2, .14, .56, .78, .8, .04, '#4b5568'); q.box(1.2, .3, .59, .56, .36, .03, '#ffb547'); q.box(1.2, .8, .62, .56, .06, .06, STEEL);
        q.cyl(1.2, 1.15, 0, .4, .42, RED, { seg: 12 }); q.cyl(1.2, 1.55, 0, .43, .06, '#ffffff', { seg: 12 }); for (const s of [-1, 1]) q.box(1.2 + s * .48, 1.38, 0, .16, .08, .16, INK);
        q.cyl(-.6, 1.15, .1, .42, .16, '#8fd3ff', { seg: 12, r2: .5 }); for (const [a, b, c] of [[-.75, .1, '#ff5d5d'], [-.5, .25, '#ff9f43'], [-.5, -.05, '#7ed957'], [-.6, .12, '#ffd23f']]) q.ball(a, c === '#ffd23f' ? 1.55 : 1.38, b, .17, c, { seg: 7 });
        for (let i = 0; i < 3; i++) q.cyl(.1 + i * .27, 1.15, -.25, .1, .24, ['#ff8fab', '#ffd23f', '#4db8f0'][i], { seg: 8 });
        q.soft(-1.65, 0, -.05, 1.05, 2.45, 1.05, '#8edcff', { b: .16, solid: true }); q.box(-1.65, 1.45, .48, 1, .05, .03, '#5fb8ee'); q.box(-1.3, 1.65, .52, .08, .45, .08, '#ffffff'); q.box(-1.3, .8, .52, .08, .5, .08, '#ffffff'); o(q, -1.85, 1.75, .5, .3, .34, '#ffffff'); o(q, -1.8, 1.0, .5, .24, .24, '#ffd23f');
      });
      // bàn ăn nhỏ với bánh mì và sữa
      p.at(-3.4, 0, -.9, 0, q => { q.cyl(0, 0, 0, .5, .1, '#8a5a34', { seg: 9 }); q.cyl(0, .1, 0, .14, .7, '#8a5a34', { seg: 6, open: 1 }); q.cyl(0, .8, 0, 1.25, .12, '#ffffff', { seg: 20 }); q.disc(0, 0, 1.12, '#ffe9c4', .93); q.post(0, 0, 1.2); for (let i = 0; i < 4; i++) { const a = i * PI / 2 + .75, x = Math.cos(a) * 1.75, z = Math.sin(a) * 1.75; q.cyl(x, 0, z, .3, .46, '#ffffff', { seg: 8, r2: .24, open: 1 }); q.cyl(x, .45, z, .38, .14, i % 2 ? RED : GOLD, { seg: 11 }); tron(q, Math.cos(a) * .8, .95, Math.sin(a) * .8, .24, '#ffffff', { rx: -PI / 2 }); q.cyl(Math.cos(a + .5) * .85, .93, Math.sin(a + .5) * .85, .08, .2, i % 2 ? '#4db8f0' : '#ff8fab', { seg: 6 }); } q.ball(-.12, 1.02, 0, .17, '#e0a04f', { seg: 6, sz: 2.2, ry: .6 }); q.ball(.16, 1.02, .05, .17, '#d9923f', { seg: 6, sz: 2.2, ry: .9 }); });

      // ---- góc trực: bản đồ thành phố trên tường, bàn điện thoại
      p.box(BX, BY - .15, -8.9, 6.7, 4.1, .12, '#7a5236'); p.box(BX, BY, -8.86, 6.4, 3.8, .12, '#bfe9b0'); for (const x of [-1.65, 0, 1.65]) p.box(BX + x, BY, -8.8, .3, 3.8, .04, '#ffffff'); for (const y of [1.55, 3.05]) p.box(BX, BY + y, -8.8, 6.4, .26, .04, '#ffffff'); p.box(BX, BY + 3.31, -8.775, 6.4, .49, .04, '#7fd0ff');
      for (let i = 0; i < 5; i++) tron(p, BX - 2.6 + i * 1.3, BY + 3.52, -8.73, .09, '#ffffff'); p.raw(drop(), BX, BY + 3.33, -8.73, .4, .44, 1, RED, { flat: 1 });
      DEN.forEach(([x, y], i) => { const c = ['#ff8fab', '#ffd97a', '#8fd3ff', '#cdb4ff', '#ffb98a', '#9ff0e0', '#ffc4c4', '#ffe066'][i]; o(p, BX + x, BY + y - .32, -8.71, .72, .5, c); p.roof(BX + x, BY + y + .18, -8.72, .9, .36, .14, [RED, '#3f7fc4', CAM, '#7a5bc0'][i % 4]); o(p, BX + x, BY + y - .32, -8.7, .18, .28, '#7a5236'); for (const s of [-1, 1]) o(p, BX + x + s * .22, BY + y - .15, -8.7, .14, .16, '#fffaf0'); });
      p.at(5.1, 0, -7.85, 0, q => { q.box(0, .95, 0, 3, .14, 1.3, GO); q.solid(0, 0, 3, 1.4); for (const s of [-1, 1]) q.box(s * 1.15, 0, 0, .6, .95, 1.1, '#ffffff'); for (const s of [-1, 1]) for (const y of [.15, .55]) { q.box(s * 1.15, y, .56, .5, .32, .04, '#ffd9a8'); q.ball(s * 1.15, y + .16, .6, .045, RED, { seg: 5 }); } q.box(-.9, 1.09, -.1, .75, .05, .55, '#ffffff'); q.box(-.9, 1.12, -.1, .6, .04, .06, '#8795ab'); q.box(-.66, 1.15, .1, .06, .05, .5, RED, { ry: .5 }); q.cyl(1.2, 1.09, -.2, .15, .3, '#4db8f0', { seg: 8 }); for (let i = 0; i < 3; i++) q.box(1.14 + i * .06, 1.3, -.2, .04, .35, .04, [RED, GOLD, '#57b84a'][i], { rz: (i - 1) * .2 }); });
      p.sign(11.75, 5.7, -8.86, '114', { w: 1.9, h: 1, bg: '#ffffff', fg: '#d92b2b', frame: RED });

      // ---- cửa cuốn bên phải và xe
      p.at(12.95, 0, -5.4, -PI / 2, q => { q.box(0, 0, 0, 4.7, 4.9, .12, '#ffffff'); q.box(0, 0, .05, 4.1, 4.4, .12, '#43345c', { top: '#5d4a7d' }); q.box(0, 3.75, .1, 4.1, .7, .16, RED); for (let i = 0; i < 3; i++) q.box(0, 3.8 + i * .22, .2, 4.1, .08, .03, '#ff6a55'); q.box(0, 4.95, .12, 4.9, .3, .3, GOLD); });
      p.at(XX, .02, XZ, XY, veXe);
      for (const t of [.55, -.8, -2.2, -3.6]) { const [x, z] = xe(0, t); p.post(x, z, 1.45); }
      { const [x, z] = xe(1.45, -1.12); p.sign(x, 1.75, z, '114', { w: .95, h: .5, bg: '#ffffff', fg: '#d92b2b', board: false, ry: XY + PI / 2 }); }
      p.at(11.9, 0, -1.35, .3, q => { q.cyl(0, 0, 0, .34, .55, '#4db8f0', { seg: 11, r2: .42 }); q.cyl(0, .5, 0, .37, .07, '#ffffff', { seg: 11 }); for (const [a, b] of [[-.15, .1], [.15, -.05], [.02, .16], [-.05, -.15]]) q.ball(a, .6, b, .15, '#ffffff', { seg: 6 }); q.post(0, 0, .4); });

      // ---- góc tập xịt nước: khay nước, nhà bìa, trụ nước với cuộn vòi
      p.at(NX, 0, NZ, NR, q => {
        q.slab(0, .5, 4, 3, '#5fb8ee', .08); q.slab(0, .5, 3.7, 2.7, '#a9e4ff', .1); q.box(0, 0, -.45, 3.1, 2.15, .35, '#e0b27c', { top: '#ecc795' }); q.roof(0, 2.15, -.45, 3.7, 1.15, .45, '#c9804a'); q.box(0, 2.35, -.2, .5, .5, .04, '#fff3dc'); q.box(.95, 2.45, -.5, .4, .95, .3, '#d99a5b');
        for (const s of [-1, 1]) { q.box(s * .95, 1.0, -.27, .85, .8, .05, '#fff3dc'); q.box(s * .95, 1.05, -.25, .72, .7, .05, '#8a5a34'); } q.box(0, .02, -.27, .8, 1.35, .05, '#c9804a'); q.ball(.26, .7, -.2, .06, GOLD, { seg: 6 }); for (const [x, y] of [[-1.42, 1.95], [1.42, 1.95], [-1.42, .2], [1.42, .2]]) q.box(x, y - .1, -.26, .3, .1, .04, '#f6dcb0', { rz: .7 }); q.solid(0, -.45, 3.1, .5);
      });
      p.at(-9.3, 0, 7.2, 0, q => { q.cyl(0, 0, 0, .42, .14, GOLD, { seg: 10 }); q.cyl(0, .14, 0, .3, .7, RED, { seg: 10 }); q.raw(chom2(), 0, .84, 0, .3, .26, .3, RED); q.cyl(0, 1.06, 0, .08, .1, GOLD, { seg: 6 }); for (const s of [-1, 1]) q.cyl(s * .26, .55, 0, .14, .16, GOLD, { seg: 8, rz: -s * PI / 2 }); q.post(0, 0, .5); q.at(1.25, 0, .15, 0, k => { for (let i = 0; i < 2; i++) k.ring(0, .11 + i * .17, 0, .55 - i * .07, .12, i % 2 ? '#fff3dc' : '#ffb52e', { rx: PI / 2, seg: 14 }); k.post(0, 0, .6); }); });
      // tường trái: vòi cuộn, bình chữa cháy, ảnh đội
      p.at(-12.86, 0, 5.2, PI / 2, q => { q.cyl(0, 3, .05, .95, .14, DO2, { seg: 16, rx: PI / 2, open: 1 }); [[.86, GOLD], [.7, '#d99a1c'], [.62, '#ffffff'], [.46, '#d9cbb8'], [.38, GOLD], [.18, RED]].forEach(([r, c], i) => q.raw(make('dung', T => new T.CircleGeometry(1, 16)), 0, 3, .2 + i * .015, r, r, 1, c, { flat: 1 })); for (const s of [-1, 1]) { q.box(s * 1.75, 1.75, .06, .75, 1.75, .08, '#ffffff'); q.cyl(s * 1.75, 1.9, .3, .22, .95, RED, { seg: 8, open: 1 }); q.raw(chom2(), s * 1.75, 2.85, .3, .22, .16, .22, RED); q.box(s * 1.75, 2.98, .3, .1, .2, .1, INK); q.box(s * 1.75 + .1, 3.13, .33, .34, .08, .1, INK); q.box(s * 1.75, 2.2, .5, .26, .34, .05, '#ffffff'); } });
      p.at(-12.86, 4.6, 1.4, PI / 2, q => { q.box(0, 0, 0, 2.7, 1.8, .1, GO); q.box(0, .14, .04, 2.42, 1.52, .1, '#bfe9ff'); q.box(0, .14, .07, 2.42, .45, .1, '#a9dd8a'); [[-.75, '#fff'], [0, RED], [.75, GOLD]].forEach(([x, c]) => { o(q, x, .3, .13, .46, .45, '#ffb52e'); o(q, x, .42, .14, .46, .08, BAC); tron(q, x, .93, .15, .23, '#f2c8a0'); for (const s of [-1, 1]) tron(q, x + s * .08, .93, .17, .03, INK); q.raw(make('nua', T => new T.CircleGeometry(1, 8, 0, PI)), x, 1, .18, .27, .25, 1, c, { flat: 1 }); o(q, x, .97, .19, .64, .06, c); }); });

      // ---- thảm tập thoát khói và cửa thoát hiểm bên phải
      p.slab(7.6, 6, 7.6, 2.7, '#2f9e6e', .06); p.slab(7.6, 6, 7.3, 2.4, '#8fe0b4', .1); for (let i = 0; i < 4; i++) for (const s of [-1, 1]) p.slab(5.1 + i * 1.65, 6 + s * .26, .75, .2, '#ffffff', .12, { ry: s * .7 });
      for (const x of [4.2, 11]) for (const s of [-1, 1]) if (x < 5 || s > 0) { p.box(x, 0, 6 + s * 1.7, .55, .08, .55, '#3b4256'); p.cone(x, .08, 6 + s * 1.7, .24, .8, CAM, { seg: 8 }); p.cyl(x, .34, 6 + s * 1.7, .17, .16, '#ffffff', { seg: 8, r2: .125 }); }
      p.at(12.92, 0, 6, -PI / 2, q => { q.box(0, 0, 0, 2.5, 3.5, .14, '#ffffff'); q.box(0, 0, .04, 2, 3.2, .1, '#fff0a8', { top: '#9fe3ff' }); q.box(0, 0, .1, 2, .7, .04, '#8fdc7a'); q.ball(.5, 2.5, .08, .3, '#ffd23f', { seg: 10, sz: .2 }); });
      p.sign(12.72, 3.75, 6, 'LỐI RA', { w: 2.3, h: .8, bg: '#1f9d5b', fg: '#ffffff', frame: '#ffffff', ry: -PI / 2 });
      p.at(12.86, 2, 1.6, -PI / 2, q => { q.box(0, 0, 0, 2.5, 2.7, .08, GO); q.box(0, .12, .03, 2.26, 2.46, .08, '#fffaf0'); });
      p.sign(12.7, 2.2, 1.6, '<svg viewBox="0 0 100 110"><rect width="100" height="110" rx="6" fill="#fffaf0"/><path d="M0 0h100v34q-14 12-28 2q-12 12-26 0q-14 12-26 0q-10 8-20 0z" fill="#aeb6c6"/><path d="M8 96h84" stroke="#2f9e6e" stroke-width="7" stroke-linecap="round"/><circle cx="66" cy="60" r="13" fill="#f2c8a0"/><path d="M54 57q2-16 17-13q8 3 8 12q-12-5-25 1z" fill="#e8392f"/><path d="M54 70L27 73" stroke="#ffb52e" stroke-width="17" stroke-linecap="round"/><path d="M50 75l5 16M30 76l-6 14l-9 1" stroke="#33426b" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M78 80h12m-5-5l6 5l-6 5" stroke="#2f9e6e" stroke-width="4" fill="none"/></svg>', { w: 2.1, h: 2.3, ry: -PI / 2 });      // tranh: khói ở trên, bé bò ở dưới
      // ổ chó, bát và bóng
      p.at(-5.6, 0, 7.6, 0, q => { q.cyl(0, 0, 0, 1, .28, RED, { seg: 14, r2: 1.05, open: 1 }); q.ring(0, .3, 0, .95, .16, '#ff7a6b', { rx: PI / 2, seg: 18 }); q.disc(0, 0, .85, '#fff3dc', .32); q.post(0, 0, 1.05); q.cyl(1.6, 0, .35, .32, .2, '#3f7fc4', { seg: 10, r2: .26 }); q.cyl(1.6, .15, .35, .22, .07, '#c98a4b', { seg: 9 }); q.ball(1.5, .22, -.6, .22, '#7ed957', { seg: 6 }); });

      // ================= phần cử động
      // 1. chuông đồng cạnh bản đồ: lắc khi S.chuong > 0
      p.box(3.05, 6.35, -8.45, .16, .16, 1.1, INK); p.box(3.05, 6, -8.93, .4, .8, .1, RED);
      p.part(3.05, 6.3, -8, q => { q.ball(0, -.1, 0, .14, INK, { seg: 6 }); q.cyl(0, -.62, 0, .46, .5, GOLD, { seg: 14, r2: .24, top: '#ffe58a' }); q.cyl(0, -.78, 0, .6, .18, '#ffb81f', { seg: 14, r2: .47 }); q.ball(0, -.84, 0, .15, '#8a5a34', { seg: 7 }); q.box(0, -1.9, 0, .05, 1.05, .05, '#ffffff'); q.ball(0, -1.95, 0, .12, RED, { seg: 7 }); }, (g, t) => { S.chuong = Math.max(0, S.chuong - .008); g.rotation.z = Math.sin(t * 13) * .5 * Math.min(1, S.chuong); });
      // 2. đèn bản đồ (sáng thêm mỗi lần nghe điện thoại) và chiếc điện thoại đỏ biết rung
      p.part(0, 0, 0, q => {
        DEN.forEach(([x, y], i) => con(q, 'den' + i, BX + x, BY + y, -8.73, k => { tron(k, 0, 0, 0, .58, '#fff27a'); for (let j = 0; j < 6; j++) o(k, Math.sin(j * PI / 3 + .5) * .68, Math.cos(j * PI / 3 + .5) * .68 - .07, 0, .1, .14, '#ff9f43'); }));
        con(q, 'may', 5.1, 1.09, -7.6, k => { k.soft(0, 0, 0, .85, .3, .62, RED, { b: .1 }); k.cyl(0, .26, .08, .2, .05, '#ffffff', { seg: 12, rx: .2 }); for (const s of [-1, 1]) k.box(s * .25, .28, -.15, .1, .12, .16, DO2); }); con(q, 'nghe', 5.1, 1.42, -7.75, k => ongNghe(k));
      }, (g, t) => { DEN.forEach((_, i) => { const n = N['den' + i].g, on = S.sang[i] && !(S.nhay === i && Math.sin(t * 9) < -.2); n.visible = !!on; n.scale.setScalar(S.nhay === i ? 1.05 + Math.sin(t * 9) * .15 : .8 + Math.sin(t * 2 + i) * .05); }); const r = S.reo ? Math.sin(t * 42) * .09 : 0; N.nghe.g.rotation.z = r; N.nghe.g.position.y = 1.42 + Math.abs(r) * 1.4; N.may.g.rotation.z = -r * .3; N.nghe.g.visible = !S.nhac; });
      // 3. xe: bánh trước quay được, năm vết bùn, đèn ưu tiên trên nóc và đèn pha
      p.part(0, 0, 0, q => {
        const [bx, bz] = xe(1.42, 0); con(q, 'banh', bx, .74, bz, k => { k.cyl(-.2, 0, 0, .74, .36, '#38405a', { seg: 16, rz: -PI / 2 }); k.cyl(.12, 0, 0, .46, .08, '#ffffff', { seg: 14, rz: -PI / 2 }); k.cyl(.17, 0, 0, .17, .08, GOLD, { seg: 9, rz: -PI / 2 }); for (let i = 0; i < 6; i++) { const a = i * PI / 3; k.box(.19, Math.sin(a) * .31 - .04, Math.cos(a) * .31, .05, .08, .08, '#8795ab'); k.box(-.02, Math.sin(a) * .7 - .04, Math.cos(a) * .7, .37, .08, .1, '#59648a', { rx: -a }); } });
        [[.45, .3], [-.42, .38], [.1, -.55], [-.5, -.25], [.52, -.3]].forEach(([y, z], i) => con(q, 'bun' + i, ...((a) => [a[0], .74 + y, a[1]])(xe(1.64, z)), k => { k.ball(0, 0, 0, .25, '#8a5a34', { seg: 6, sz: 1.1, sy: .9 }); k.ball(.06, -.18, .16, .13, '#7a4c2a', { seg: 6 }); }));
        for (const [i, c] of [[0, '#3fa9f5'], [1, '#ff5d5d']]) { const [x, z] = xe(i ? .6 : -.6, .1); con(q, 'coi' + i, x, 3.48, z, k => { k.cyl(0, 0, 0, .27, .4, c, { seg: 10, r2: .22 }); }); }
        for (const s of [-1, 1]) { const [x, z] = xe(s, 1.86); con(q, 'pha' + s, x, 1.24, z, k => { k.at(0, 0, 0, XY, h => { h.cyl(0, 0, 0, .3, .05, '#fffbd0', { seg: 12, rx: PI / 2, flat: 1 }); for (let j = 0; j < 8; j++) o(h, Math.sin(j * PI / 4) * .45, Math.cos(j * PI / 4) * .45 - .05, .04, .07, .1, '#ffe066'); }); }); }
      }, (g, t) => { const b = N.banh.g; b.rotation.order = 'YXZ'; b.rotation.y = XY; b.rotation.x = S.goc = (S.goc || 0) + S.quay * .12; S.bun.forEach((v, i) => { const n = N['bun' + i].g; n.visible = v > .02; n.scale.setScalar(Math.max(.02, v)); }); for (const i of [0, 1]) N['coi' + i].g.scale.setScalar(S.den ? 1.05 + Math.max(0, Math.sin(t * 9 + i * PI)) * .6 : 1); for (const s of [-1, 1]) N['pha' + s].g.visible = !!S.den && Math.sin(t * 7) > -.5; });
      // 4. lửa bằng bìa: S.lua[i] về 0 thì nằm xuống, tắt hết thì hoa nở trong cửa sổ
      p.part(0, 0, 0, q => {
        LUA.forEach(([x, y, s], i) => { const [a, b] = nha(x, i === 3 ? -.12 : .25 + (i === 2 ? .35 : 0)); con(q, 'lua' + i, a, y, b, k => lua(k, 0, 0, 0, s * 1.15)); });
        for (const s of [-1, 1]) { const [a, b] = nha(s * .95, -.12); con(q, 'hoa' + s, a, 1.0, b, k => { k.box(0, 0, 0, .85, .2, .2, '#ffffff'); for (let i = 0; i < 3; i++) { k.box(-.26 + i * .26, .18, 0, .05, .25, .05, '#4aa84e'); k.ball(-.26 + i * .26, .52, .02, .15, ['#ff7aa2', '#ffd23f', '#b48cff'][i], { seg: 6, sz: .6 }); tron(k, -.26 + i * .26, .52, .13, .06, '#ffffff'); } }); }
      }, (g, t) => { let con0 = 0; LUA.forEach((_, i) => { const n = N['lua' + i].g, v = S.lua[i]; con0 += v; n.visible = v > .03; n.rotation.y = NR; n.rotation.z = Math.sin(t * 5 + i * 1.9) * .07; n.scale.set(.6 + .4 * v, Math.max(.02, v) * (1 + Math.sin(t * 7 + i * 2.3) * .06), 1); }); S.hoa = (S.hoa || 0) + ((con0 < .05 ? 1 : 0) - (S.hoa || 0)) * .08; for (const s of [-1, 1]) { const n = N['hoa' + s].g; n.rotation.y = NR; n.visible = S.hoa > .03; n.scale.setScalar(S.hoa || .01); } });
      // 5. chó con cứu hoả trong ổ: vẫy đuôi, nghiêng đầu, mừng khi bé chơi xong
      p.part(-5.6, .3, 7.6, q => {
        const Y = '#eab066', K2 = '#fff3df'; q.ball(0, .42, -.05, .42, Y, { seg: 10, sy: 1.05 }); q.ball(0, .42, .17, .28, K2, { seg: 8 }); for (const s of [-1, 1]) { q.ball(s * .22, .12, .32, .15, K2, { seg: 7, sz: 1.3 }); q.cyl(s * .16, .1, .26, .09, .42, Y, { seg: 7 }); } q.cyl(0, .72, .03, .3, .12, RED, { seg: 10 }); q.ball(0, .7, .34, .08, GOLD, { seg: 6 });
        con(q, 'dau', 0, .95, .08, k => { k.ball(0, .12, 0, .4, Y, { seg: 11, sy: .92 }); k.ball(0, .02, .32, .2, K2, { seg: 8, sy: .75 }); k.ball(0, .1, .5, .07, INK, { seg: 6 }); for (const s of [-1, 1]) { k.ball(s * .16, .19, .34, .06, INK, { seg: 6 }); k.ball(s * .39, .08, 0, .13, '#b97b3a', { seg: 6, sy: 1.9, rz: s * .25 }); } k.ball(.02, -.12, .42, .06, '#ff7a8a', { seg: 6, sy: 1.4 }); k.at(0, .27, -.03, 0, h => mu(h, RED, .37)); });
        con(q, 'duoi', 0, .3, -.4, k => k.ball(0, .2, -.14, .1, Y, { seg: 7, sy: 2.6, rx: -.5 }));
      }, (g, t) => { S.vui = Math.max(0, S.vui - .004); const v = S.vui > 0; N.duoi.g.rotation.z = Math.sin(t * (v ? 18 : 6)) * .6; N.dau.g.rotation.z = Math.sin(t * 1.4) * .16; N.dau.g.rotation.y = Math.sin(t * .7) * .35; g.position.y = .3 + (v ? Math.abs(Math.sin(t * 8)) * .35 : 0); });
      // 6. cửa thoát hiểm mở ra, hơi nồi súp, đồ của hai bé trong tủ
      p.part(0, 0, 0, q => {
        con(q, 'cua', 12.75, 0, 7, k => { k.box(0, 0, -1, .12, 3.15, 2, '#2fb673'); k.box(-.08, .3, -1, .04, 1.05, 1.5, '#26a064'); k.box(-.08, 1.75, -1, .04, 1.05, 1.5, '#d7fbe6'); k.box(-.14, 1.42, -1, .1, .16, 1.7, STEEL); });
        for (let i = 0; i < 3; i++) con(q, 'hoi' + i, -.35, 1.7, -6.7, k => k.ball(0, 0, 0, .17, '#ffffff', { seg: 6 }));
        con(q, 'domoi', 0, 0, 0, k => { doDung(k, TX - 2.54 + 2 * 1.016, '#ffb52e', RED); doDung(k, TX - 2.54 + 3 * 1.016, '#ffc85c', '#3f7fc4'); });
      }, (g, t) => { S.mo = (S.mo || 0) + (S.cua - (S.mo || 0)) * .07; N.cua.g.rotation.y = -S.mo * 1.75; for (let i = 0; i < 3; i++) { const n = N['hoi' + i].g, u = (t * .32 + i / 3) % 1; n.position.set(-.35 + Math.sin(t * 2 + i * 2) * .12, 1.7 + u * 1.1, -6.6 + u * .5); n.scale.setScalar(.25 + Math.sin(u * PI) * .9); } N.domoi.g.visible = !S.mac; });
    },
    people: [
      { at: [3.05, -6.9], face: .3, look: { kind: 'woman', seed: 1, hair: '#3a2a3a', top: '#33426b', sleeve: '#33426b', bottom: '#33426b', shoes: '#38405a', extraHead: p => p.at(0, .74, 0, 0, q => mu(q, '#ffffff', .68)), extraBody: p => { p.cyl(0, .98, 0, .49, .09, GOLD, { seg: 14, r2: .47 }); p.ball(.2, 1.28, .37, .08, GOLD, { seg: 7 }); p.box(-.2, 1.2, .4, .22, .12, .05, RED); } } },               // cô đội trưởng
      { at: [-1.7, -5], face: .1, look: { kind: 'man', seed: 2, top: RED, bottom: NAVY, apron: '#fff3dc', hat: 'chef', beard: '#5a3a22', shoes: '#38405a', extraBody: p => { p.box(0, .72, .5, .3, .22, .04, GOLD); p.cyl(.62, .55, .22, .05, .6, GO, { seg: 6, rx: .4 }); p.ball(.62, 1.15, .46, .13, GO, { seg: 7, sy: .5 }); } } },                                                                           // chú nấu bếp
    ],
    spots: [
      // ---------------- mặc đồ: ủng, áo, mũ bay từ tủ lên người, mặc luôn tới khi ra khỏi trạm
      {
        id: 'mac', at: [-7.2, -4], icon: '🧥', name: 'Mặc đồ cứu hỏa', h: 3.1, r: 2.6, lines: cau([L_MAC0, L_MAC1, L_MAC2]),
        async run(m) {
          m.freeze(true); coi(); S.mac = false; goc(m, -7.6, 1.35, -4.3, 8, .2); C.pal.spot = { x: C.in.x - 5.9, z: C.in.z - 3.9 }; await m.walk(...san(-8.2, -3.9)); C.player.yaw = 0;
          const r = roi(m), P = r.nam(0), Q = r.nam(1); P.yaw = .15; Q.yaw = -.15; Object.assign(P, { x: -8.1, z: -3.9 }); Object.assign(Q, { x: -6.2, z: -3.9 });
          const mau = [[RED, '#3f7fc4'], [GOLD, RED], ['#3f7fc4', '#ffffff'], ['#7ed957', CAM]][rnd(4)], aoM = ['#ffb52e', '#ffc85c'], loi = m.say(V(...L_MAC0)); loi.catch(() => {}); S.mac = true; let du = 0; m.clean(() => { if (!du) coi(); });     // bỏ dở giữa chừng thì cất hết, không để mặc nửa bộ
         
          const bay = (ve, y, cong = 1) => Promise.all([P, Q].map((q, i) => { const h = m.prop(p => ve(p, i), C.in.x - 7.7 + i * 1.02, y + .3, C.in.z - 6, { shadow: false }); return h.move(C.in.x + q.x, y, C.in.z + q.z + .1, 800, cong).then(() => h.remove()); }));
          const nhay = () => { G.sfx('pop'); r.anim(0, 'cheer'); r.anim(1, 'cheer'); return m.nap(420).then(() => { r.anim(0, 'idle'); r.anim(1, 'idle'); }); };
          await bay(p => { for (const s of [-1, 1]) p.soft(s * .18, 0, 0, .26, .45, .3, '#38405a', { b: .08 }); }, .15); MAC.ung(P.a); MAC.ung(Q.a); await nhay();
          await bay((p, i) => ao(p, 0, .65, .44, .34, aoM[i]), .55); [P, Q].forEach((q, i) => MAC.ao(q.a, aoM[i])); await nhay();
          await bay((p, i) => mu(p, mau[i]), 2.1, .15); [P, Q].forEach((q, i) => MAC.mu(q.a, mau[i])); du = 1; G.sfx('star'); sao(m, -8.1, 1.4, -3.4); sao(m, -6.2, 1.2, -3.4); await loi;
          // hai bé xoay một vòng khoe áo
          await Promise.all([m.say(V(...L_MAC1)), m.tween(2200, u => { P.yaw = .15 + u * PI * 2; Q.yaw = -.15 - u * PI * 2; })]);
          G.sfx('win'); r.anim(0, 'wave'); r.anim(1, 'cheer'); S.vui = 1; await Promise.all([m.say(V(...L_MAC2)), m.nap(1300)]); r.anim(0, 'idle'); r.anim(1, 'idle'); r.xong();
        },
      },
      // ---------------- cột tụt: chạy lên cầu thang, dọc gác, rồi ôm cột trượt xuống đệm
      {
        id: 'cot', at: [1.1, -2], icon: '🧗', name: 'Tụt cột cứu hỏa', h: 3.1, r: 2.4, lines: cau([L_COT0, L_COT1, L_COT2]),
        async run(m) {
          m.freeze(true); goc(m, -6, 3.2, -4, 18, .34); const loi = m.say(V(...L_COT0)); loi.catch(() => {}); C.pal.spot = { x: C.in.x - 9.6, z: C.in.z + .5 }; await m.walk(...san(-11.4, .5));
          const r = roi(m), [cx, cz] = COT, doi = cx - 1.5, vong = (Math.random() < .5 ? 1 : -1) * (1 + rnd(2)), P = r.nam(0), Q = r.nam(1);
          const len = [[-11.9, 0, -.3], [-11.9, GAC, -4.9], [-11.6, GAC, -6.05]];
          await Promise.all([r.di(0, [...len, [doi + 1.1, GAC, -6.05]], 6), m.nap(700).then(() => r.di(1, [...len, [doi - .6, GAC, -6.05]], 6.2)), m.nap(2100).then(() => goc(m, -3, 4, -5, 14, .26)), loi]);
          goc(m, cx - .4, 2.9, cz, 10.5, .16); P.yaw = 0; Q.yaw = .3; r.anim(0, 'wave'); await m.say(V(...L_COT1)); r.anim(0, 'idle');
          // một lượt trượt: ôm cột từ phía sau rồi vừa tụt vừa xoay quanh cột
          const om = (g, t) => { g.armL.rotation.set(-1.75, 0, -.32); g.armR.rotation.set(-1.75, 0, .32); g.legL.rotation.x = g.legR.rotation.x = -.75; };
          const tut = async i => {
            const q = r[i]; await r.di(i, [[cx, GAC, -5.35]], 4.5, 'walk'); q.yaw = .6; await m.tween(420, u => { q.x = cx - .25 * u; q.z = -5.35 + (cz - .36 + 5.35) * u; q.y = GAC + Math.sin(u * PI) * .22; }); q.dang = om; G.BK && G.BK.note(880, 1.1, 'sine', .22, 220);
            await m.tween(1350, u => { const a = PI + .6 + vong * u * PI * 2; q.x = cx + Math.sin(a) * .44; q.z = cz + Math.cos(a) * .44; q.yaw = a + PI; q.y = GAC + (.24 - GAC) * u; }); q.dang = null; G.sfx('pop');
            for (let k = 0; k < 4; k++) { const h = m.prop(p => p.ball(0, 0, 0, .2, '#ffffff', { seg: 6 }), C.in.x + cx, .3, C.in.z + cz, { shadow: false }), a = k * PI / 2 + .6; h.move(C.in.x + cx + Math.cos(a) * 1.6, .5, C.in.z + cz + Math.sin(a) * 1.2, 380).then(() => h.remove()).catch(() => {}); }
            await r.di(i, [[i ? 2.35 : -.1, 0, -2.5]], 4.5, 'walk'); q.yaw = 0;
          };
          await tut(0); r.anim(0, 'wave'); await Promise.all([tut(1), m.nap(300).then(() => m.say(V(...L_COT2)))]);
          r.anim(0, 'idle'); r.xong(); C.pal.spot = { x: C.in.x + 2.35, z: C.in.z - 2.5 }; G.sfx('win'); sao(m, cx, 2, cz + .6, 8); await vui(m);
        },
      },
      // ---------------- trực điện thoại 114: nghe máy, đèn trên bản đồ sáng, chuông reo, xe nháy đèn
      {
        id: 'goi', at: [5.1, -5.6], icon: '📞', name: 'Nghe điện thoại 114', h: 2.9, r: 2.5, lines: cau([...GOI, L_GOI1, L_GOI2]),
        async run(m) {
          m.freeze(true); goc(m, 5.6, 2.9, -7, 11.5, .17); m.clean(() => { S.reo = 0; S.nhac = 0; S.nhay = -1; S.den = 0; }); S.reo = 1; C.pal.spot = { x: C.in.x + 4.4, z: C.in.z - 5.8 };
          for (let i = 0; i < 2; i++) for (const f of [1050, 1320]) G.BK && setTimeout(() => S.reo && G.BK.note(f, .22, 'triangle', .2), i * 700 + (f > 1100 ? 160 : 0)); await Promise.all([m.walk(...san(6, -6.1)), m.nap(1100)]);
          const r = roi(m), P = r.nam(0), Q = r.nam(1); Object.assign(P, { x: 6.2, z: -6.3, yaw: -.1 }); Object.assign(Q, { x: 4.7, z: -5.8, yaw: .3 }); S.reo = 0; S.nhac = 1; G.sfx('tap');
          const bo = deo(P.a.rig.head, k => k.at(-.66, .02, .12, 0, h => ongNghe(h, 1))); m.clean(bo); P.dang = g => { g.armR.rotation.set(-.35, 0, -2.45); };
          if (S.sang.every(v => v)) S.sang.fill(0); const cho = S.sang.map((v, i) => (v ? -1 : i)).filter(i => i >= 0), k = cho[rnd(cho.length)]; await m.say(V(...GOI[rnd(GOI.length)]));
          S.sang[k] = 1; S.nhay = k; G.sfx('correct'); goc(m, 6, 3.3, -7.6, 11, .13); Q.yaw = 2.7; P.yaw = -.3; r.anim(1, 'cheer'); await m.say(V(...L_GOI1)); r.anim(1, 'idle'); P.dang = null; bo(); S.nhac = 0; P.yaw = 0; Q.yaw = 0;
          S.chuong = 2.2; S.den = 1; nhom('cheer'); goc(m, 6.4, 3.2, -5.5, 15, .24); const keng = () => G.BK && G.BK.note(1568, .5, 'triangle', .22); keng(); const nua = m.nap(450).then(keng).then(() => m.nap(450)).then(keng); await Promise.all([nua, m.say(V(...L_GOI2)), m.nap(2000)]);
          nhom(null); r.xong(); await vui(m);
        },
      },
      // ---------------- rửa bánh xe: năm vết bùn trôi dần dưới bọt xà phòng, bánh quay tít, xe nháy đèn cảm ơn
      {
        id: 'xe', at: [9.4, -.9], icon: '🧽', name: 'Rửa xe cứu hỏa', h: 3.2, r: 2.6, lines: cau([L_XE0, L_XE1, L_XE2]),
        async run(m) {
          const [bx, bz] = xe(1.65, 0); m.freeze(true); goc(m, bx - .1, 1.4, bz + .3, 9, .2, -.12); m.clean(() => { S.quay = 0; S.den = 0; }); C.pal.spot = { x: C.in.x + bx - 1.75, z: C.in.z + bz + 1.05 }; await m.walk(...san(bx + 1.6, bz + 1));
          S.bun = S.bun.map(() => .7 + Math.random() * .5); const r = roi(m), P = r.nam(0), Q = r.nam(1); Object.assign(P, { x: bx + 1.45, z: bz + .75, yaw: -1.35 }); Object.assign(Q, { x: bx - 1.45, z: bz + .85, yaw: 1.3 }); await m.say(V(...L_XE0));
          const co = f => (g, t) => { g.armL.rotation.set(-1.45 + Math.sin(t * 9 + f) * .3, 0, Math.cos(t * 9 + f) * .3); g.armR.rotation.set(-1.45 + Math.sin(t * 9 + f + 1) * .3, 0, Math.cos(t * 9 + f) * .3); }; P.dang = co(0); Q.dang = co(2);
          for (const a of [P.a, Q.a]) m.clean(deo(a.rig.armR, k => k.at(0, to(a) ? -.44 : -.38, .1, 0, h => h.soft(0, -.1, 0, .34, .2, .26, '#ffe066', { b: .07 })))); 
          const bot = [], loi = m.say(V(...L_XE1)); loi.catch(() => {});
          for (const i of [0, 1, 2, 3, 4].sort(() => Math.random() - .5)) {
            const n = N['bun' + i].g.position; for (let k = 0; k < 3; k++) { const s = .16 + Math.random() * .15, h = m.prop(p => p.ball(0, 0, 0, s, k ? '#ffffff' : '#dff3ff', { seg: 7 }), C.in.x + n.x - .1 + Math.random() * .3, n.y - .25 + Math.random() * .4, C.in.z + n.z + .15 + Math.random() * .15, { shadow: false }); bot.push(h); }
            G.BK && G.BK.noise(.3, 2200, .12); G.sfx('pop'); const v0 = S.bun[i]; await m.tween(560, u => { S.bun[i] = v0 * (1 - u); });
          }
          await loi; P.dang = Q.dang = null;
          // xả nước: giọt rơi, bọt trôi đi
          const giot = m.prop(p => { for (let i = 0; i < 16; i++) p.ball(Math.sin(i * 2.4) * .8, (i % 6) * .4, Math.cos(i * 1.7) * .15, .1, i % 2 ? '#7fd0ff' : '#dff6ff', { seg: 6 }); }, C.in.x + bx + .1, 1.4, C.in.z + bz + .25, { shadow: false, ry: XY + PI / 2 }); G.BK && G.BK.noise(1, 1500, .2);
          await m.tween(1000, u => { giot.g.position.y = 1.7 - u * 2.3; bot.forEach((h, i) => { h.g.position.y = Math.max(.12, h.y0 - u * (1 + (i % 3) * .5)); h.g.scale.setScalar(1.01 - u); }); }); giot.remove(); bot.forEach(h => h.remove());
          S.quay = 2.2; S.den = 1; G.BK && (G.BK.note(392, .3, 'square', .12), setTimeout(() => G.BK.note(494, .4, 'square', .12), 320)); sao(m, bx, .9, bz + .4, 8); goc(m, bx - 1.2, 1.9, bz, 11.5, .22, -.25); P.yaw = -.35; Q.yaw = .25; r.anim(1, 'cheer'); r.anim(0, 'cheer');
          await Promise.all([m.say(V(...L_XE2)), m.nap(1900)]); r.anim(0, 'idle'); r.anim(1, 'idle'); r.xong();
        },
      },
      // ---------------- xịt vòi vào lửa bìa: nhắm gốc lửa, từng ngọn nằm xuống, hoa nở, cầu vồng
      {
        id: 'voi', at: [-6.2, 4.6], icon: '💦', name: 'Tập xịt vòi nước', h: 2.9, r: 2.5, lines: cau([L_VOI0, L_VOI1, L_VOI2]),
        async run(m) {
          m.freeze(true); goc(m, -8.6, 1.5, 2.8, 10.5, .24); C.pal.spot = { x: C.in.x - 5.4, z: C.in.z + 3.6 }; await m.walk(...san(-6.8, 3.3)); if (S.lua.some(v => v < .9)) { G.sfx('pop'); await m.tween(500, u => { S.lua = S.lua.map(v => Math.max(v, u)); }); }
          const r = roi(m), P = r.nam(0), Q = r.nam(1); Object.assign(P, { x: -7, z: 3, yaw: -1.6 }); Object.assign(Q, { x: -5.6, z: 3.5, yaw: -1.5 }); await m.say(V(...L_VOI0));
          const cam = (g, t) => { g.head.rotation.y = .6; g.armL.rotation.set(-1.25, 0, -.35); g.armR.rotation.set(-1.25, 0, .35); }; P.dang = cam; Q.dang = cam; m.clean(deo(P.a.rig.body, k => { const y = to(P.a) ? .88 : .74; k.cyl(0, y, .3, .1, .55, RED, { seg: 9, rx: PI / 2, r2: .08 }); k.cyl(0, y, .85, .09, .22, GOLD, { seg: 9, rx: PI / 2, r2: .15 }); k.box(0, y - .2, .5, .08, .22, .1, INK); }));
          // vòi dài từ trụ nước tới tay bé
          m.prop(p => { const A = [[-8.05, .35, 6.75], [-7.6, .1, 6], [-6.9, .1, 5.2], [-6.35, .1, 4.4], [-6.3, .35, 3.6], [-6.75, .74, 3.12]]; for (let i = 0; i < A.length - 1; i++) { const [a, b] = [A[i], A[i + 1]], d = b.map((v, j) => v - a[j]), L = Math.hypot(...d); p.cyl(a[0], a[1], a[2], .1, L + .04, '#ffb52e', { seg: 7, ...huong(d, L) }); p.ball(...a, .1, '#ffb52e', { seg: 6 }); } }, C.in.x, 0, C.in.z, { shadow: false });
          const nuoc = m.prop(p => p.ball(0, 0, 0, .15, '#7fd0ff', { seg: 6 }), 0, -30, 0, { shadow: false }), giot = []; for (let i = 0; i < 26; i++) { const d = i ? nuoc.g.children[0].clone() : nuoc.g.children[0]; if (i) nuoc.g.add(d); giot.push(d); } nuoc.g.position.set(0, 0, 0);
          let dich = null, bat = 0; const f = t => { giot.forEach((d, i) => { const u = (t * 1.9 + i / 26) % 1; d.visible = !!dich && bat > u; if (!dich) return; const ax = P.x + Math.sin(P.yaw) * 1.1, az = P.z + Math.cos(P.yaw) * 1.1, ay = to(P.a) ? 1.02 : .88, j = Math.sin(i * 7.3) * .16 * u; d.position.set(C.in.x + ax + (dich[0] - ax) * u + j, ay + (dich[1] - ay) * u + Math.sin(u * PI) * .75 + j * .6, C.in.z + az + (dich[2] - az) * u + j); d.scale.setScalar(.75 + u * .75); }); }; C.W.ticks.add(f); m.clean(() => C.W.ticks.delete(f));
          const loi = m.say(V(...L_VOI1)); loi.catch(() => {});
          for (const i of [0, 1, 2, 3].sort(() => Math.random() - .5)) {
            const [a, b] = nha(LUA[i][0], i === 3 ? -.1 : .5), y = LUA[i][1] + .15, y0 = P.yaw, y1 = Math.atan2(a - P.x, b - P.z); G.BK && G.BK.noise(1.3, 1400, .22); await m.tween(260, u => { P.yaw = y0 + (y1 - y0) * u; Q.yaw = P.yaw; }); dich = [a, y + .14, b]; if (!bat) await m.tween(350, u => { bat = u; }); bat = 1; await m.nap(320);
            await m.tween(650, u => { S.lua[i] = 1 - u; }); G.sfx('pop'); const h = m.prop(p => { p.ball(0, 0, 0, .28, '#ffffff', { seg: 7 }); p.ball(.28, .1, 0, .2, '#eef6ff', { seg: 7 }); p.ball(-.25, .08, 0, .2, '#eef6ff', { seg: 7 }); }, C.in.x + a, y + .5, C.in.z + b, { shadow: false }); h.move(C.in.x + a, y + 2.2, C.in.z + b, 900).then(() => h.remove()).catch(() => {});
          }
          await loi; await m.tween(300, u => { bat = 1 - u; }); dich = null; P.dang = Q.dang = null; P.yaw = -.35; Q.yaw = -.2; G.sfx('win');
          const cv = m.prop(p => ['#ff6b6b', '#ff9f43', '#ffd23f', '#6cc95a', '#4db8f0', '#9b7bea'].forEach((c, i) => p.ring(0, 0, 0, 2.7 - i * .2, .11, c, { seg: 30, flat: 1 })), C.in.x + NX + .5, -2.9, C.in.z + NZ - .9, { shadow: false, ry: .45 }); await m.tween(900, u => { cv.g.position.y = -2.9 + u * 3.4; });
          r.anim(1, 'cheer'); await m.say(V(...L_VOI2)); r.anim(1, 'idle'); r.xong(); await vui(m);
        },
      },
      // ---------------- tập thoát hiểm trên thảm xanh, hai bài thay phiên: bò thấp dưới khói rồi ra cửa; lửa bén áo thì dừng, nằm, lăn
      {
        id: 'khoi', at: [4.3, 6], icon: '🏃', name: 'Tập thoát hiểm', h: 2.7, r: 2.4, lines: cau([...KHOI, ...LAN]),
        async run(m) {
          m.freeze(true); m.clean(() => { S.cua = 0; }); luot++; const r = roi(m);
          if (luot % 2) {
            goc(m, 7.7, 1.5, 6, 11, .24); C.pal.spot = { x: C.in.x + 3.2, z: C.in.z + 6 }; await m.walk(...san(5.1, 6)); const P = r.nam(0), Q = r.nam(1); Object.assign(P, { x: 5.1, z: 6, yaw: PI / 2 }); Object.assign(Q, { x: 3, z: 6, yaw: PI / 2 });
            // khói bông: ở trên cao, dưới thấp trong veo
            const kh = Array.from({ length: 5 }, (_, i) => m.prop(p => { for (let k = 0; k < 6; k++) p.ball(Math.sin(k * 2.1 + i) * .75, Math.cos(k * 1.7) * .25, Math.cos(k * 2.6 + i) * .55, .42 + (k % 3) * .1, ['#c6ccd8', '#d9dde6', '#eceff4'][k % 3], { seg: 8 }); }, C.in.x + 4.6 + i * 1.4, 6, C.in.z + 5.7, { shadow: false })), t0 = C.now; let day = 0;
            const co = m.prop(p => sanCo(p), C.in.x + 16, 0, C.in.z + 6, { shadow: false }); co.g.visible = false;
            const f = t => kh.forEach((h, i) => { h.g.position.y = 2.75 + Math.sin(t * 1.3 + i) * .1 + (1 - day) * 4; h.g.rotation.y = Math.sin(t * .5 + i) * .4; h.g.scale.setScalar(.25 + day * .75); }); C.W.ticks.add(f); m.clean(() => C.W.ticks.delete(f));
            const loi = m.say(V(...KHOI[0])); loi.catch(() => {}); await m.tween(1000, u => { day = u; });
            const bo = pha => (g, t) => { const s = Math.sin(t * 7 + pha) * .45; g.head.rotation.set(-1.1, -.75, 0); g.armL.rotation.set(-1.2 + s, 0, .1); g.armR.rotation.set(-1.2 - s, 0, -.1); g.legL.rotation.x = -.62 - s * .5; g.legR.rotation.x = -.62 + s * .5; };
            const cui = q => m.tween(450, u => { q.cui = u * 1.2; q.y = u * .2; }); P.dang = bo(0); Q.dang = bo(2); await Promise.all([cui(P), cui(Q)]);
            await Promise.all([m.tween(4200, u => { P.x = 5.1 + u * 5.2; Q.x = 3 + u * 5.1; }), loi, ...[600, 1700, 2800].map(ms => m.nap(ms).then(() => G.BK && G.BK.noise(.15, 500, .1)))]); G.sfx('tap');
            // tới cửa: quỳ thấp, mặt quay về máy quay, áp tay thử; mát thì mới mở
            goc(m, 9.9, 1.5, 6, 8.4, .2, -.1); await m.tween(450, u => { P.cui = 1.2 * (1 - u); P.y = .2 - u * .5; P.x = 10.3 + u * 1.62; P.yaw = PI / 2 - u * 1.3; });
            P.dang = g => { g.head.rotation.set(0, .45, 0); g.armL.rotation.set(0, 0, 1.6); g.armR.rotation.set(0, 0, -.2); g.legL.rotation.x = g.legR.rotation.x = 1.45; }; G.sfx('tap'); await m.say(V(...KHOI[1]));
            S.cua = 1; G.sfx('correct'); G.BK && G.BK.note(330, .4, 'sine', .15, 520); await m.tween(450, u => { P.cui = 1.2 * u; P.y = u * .5 - .3; P.yaw = PI / 2 - (1 - u) * 1.3; if (u > .5) P.dang = bo(0); });
            // bò hẳn ra bãi cỏ ngoài cửa rồi mới đứng dậy
            co.g.visible = true; goc(m, 15.2, 1.5, 6, 9.5, .3, .5); await m.tween(2300, u => { P.x = 11.92 + u * 4.5; Q.x = 8.1 + u * 6.5; }); P.dang = Q.dang = null; await m.tween(400, u => { P.cui = Q.cui = 1.2 * (1 - u); P.y = Q.y = .2 * (1 - u); P.yaw = PI / 2 * (1 - u) + .3 * u; Q.yaw = PI / 2 * (1 - u) + .6 * u; });
            r.anim(0, 'wave'); r.anim(1, 'cheer'); S.vui = 1; sao(m, 16.4, 2, 6); await Promise.all([m.say(V(...KHOI[2])), m.nap(1500)]); r.anim(0, 'idle'); r.anim(1, 'idle');
            // hết bài tập: màn mờ một nhịp rồi hai bé về lại thảm
            const man = G.el('div', 'CT-fade'); C.el.appendChild(man); m.clean(() => { man.classList.add('out'); setTimeout(() => man.remove(), 420); }); await m.nap(280); Object.assign(P, { x: 8.6, yaw: 0 }); Object.assign(Q, { x: 6.8, yaw: 0 }); r.xong(); S.cua = 0; co.g.visible = false; m.shot(null); await m.nap(900);
          } else {
            goc(m, 7.6, 1.2, 6, 9.8, .42); C.pal.spot = { x: C.in.x + 4, z: C.in.z + 6.4 }; await m.walk(...san(7.6, 6)); const P = r.nam(0), Q = r.nam(1); Object.assign(P, { x: 7.6, z: 6, yaw: 0 }); Object.assign(Q, { x: 4.3, z: 6.3, yaw: .7 });
            const y = to(P.a) ? .62 : .5, dan = [-.17, .17].map((x, i) => { const bo = deo(P.a.rig.body, p => lua(p, x, y - i * .06, .42, .3)); m.clean(bo); return bo; }); G.sfx('pop'); P.dang = g => { g.armL.rotation.set(0, 0, 1.45); g.armR.rotation.set(0, 0, -1.45); }; await Promise.all([m.say(V(...LAN[0])), m.nap(900)]);     // dừng: dang tay đứng im
            const che = g => { g.armL.rotation.set(-2.15, 0, -.55); g.armR.rotation.set(-2.15, 0, .55); }; P.dang = che; await m.tween(700, u => { P.nam = u * PI / 2; P.x = 7.6 + u * 1.05; P.y = Math.sin(u * PI / 2) * .47; }); G.sfx('pop'); await m.say(V(...LAN[1]));
            goc(m, 7.6, .9, 6, 9, .5); const lan = (a, b, ms) => { const x0 = P.xoay; return m.tween(ms, u => { P.z = a + (b - a) * u; P.xoay = x0 + (b - a) / Math.abs(b - a) * PI * 2 * u; }); }, loi = m.nap(500).then(() => m.say(V(...LAN[2]))); loi.catch(() => {}); G.BK && G.BK.noise(.8, 400, .15);
            await lan(6, 6.85, 1000); dan[0](); G.sfx('pop'); await lan(6.85, 5.15, 1500); dan[1](); G.sfx('pop'); await lan(5.15, 6, 1000); await loi; await m.tween(600, u => { P.nam = (1 - u) * PI / 2 || .0001; P.x = 8.65 - u * 1.05; P.y = Math.sin((1 - u) * PI / 2) * .47; }); P.nam = 0; P.dang = null; P.yaw = 0; G.sfx('win'); sao(m, 7.6, 1.5, 6.3, 8); r.xong(); await vui(m);
          }
        },
      },
    ],
  });
})();


// ===== Trong nhà: Xưởng Sửa Xe ở Gara Xe. Bàn nâng, giàn rửa xe, thay lốp xe đua, buồng sơn, nắp máy xe leo núi, đường đua tí hon =====
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, EN = C.EN, sin = Math.sin, cos = Math.cos, mix = (a, b, u) => a + (b - a) * u, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), rnd = n => Math.floor(Math.random() * n), both = (v, e) => (G.KID === 'bean' ? EN(e) : v);
  const BLUE = '#4a94ea', DEEP = '#2f6fc4', CREAM = '#fff3dc', SUN = '#ffcb45', CORAL = '#ff6f61', INK = '#2b3560', STEEL = '#d5deea', DARK = '#8fa0ba', TYRE = '#3b3a55', MINT = '#6fd3bd', GLASS = '#a9e4ff', WOOD = '#c98a4b', VIO = '#a78bfa', PINK = '#ff8fb3', LEAF = '#6cc95a';
  const LX = -9.7, WX = -3.35, PX = 3.35, EX = 9.7, CZ = -5.3, RX = -8.5, RZ = 3.1, TX = 8.1, TZ = 3, SIX = [CORAL, SUN, MINT, VIO, PINK, BLUE];
  const S = {};                                                         // các nhóm hình và trạng thái giữ lại trong xưởng
  const other = (n, last) => { let k = rnd(n); if (n > 1 && k === last) k = (k + 1 + rnd(n - 1)) % n; return k; };   // ngẫu nhiên, không trùng lần liền trước

  // ---------- cọ nhẹ: hộp vát 44 tam giác, tấm lát 2 tam giác, đĩa một mặt (khung dùng 108, 12 và 4 lần số cạnh)
  const cache = {}, once = (k, f) => cache[k] || (cache[k] = f());
  function chamfer(T, w, h, d, b) {
    const V = [w / 2, h / 2, d / 2], P = [], N = [], S3 = [-1, 1], pt = (sx, sy, sz, k) => { const s = [sx, sy, sz]; for (let i = 0; i < 3; i++) P.push(s[i] * (i === k ? V[i] : V[i] - b) + (i === 1 ? h / 2 : 0)); const n = [sx * .5, sy * .5, sz * .5]; n[k] = s[k]; const l = Math.hypot(...n); N.push(n[0] / l, n[1] / l, n[2] / l); };
    const tri = (a, c, e) => { const n = P.length; pt(...a); pt(...c); pt(...e); const u = [P[n + 3] - P[n], P[n + 4] - P[n + 1], P[n + 5] - P[n + 2]], v = [P[n + 6] - P[n], P[n + 7] - P[n + 1], P[n + 8] - P[n + 2]], x = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; if (x[0] * N[n] + x[1] * N[n + 1] + x[2] * N[n + 2] < 0) for (const L of [P, N]) for (let i = 0; i < 3; i++) { const t = L[n + 3 + i]; L[n + 3 + i] = L[n + 6 + i]; L[n + 6 + i] = t; } };
    const at = (k, s, i, a, j, c) => { const o = [0, 0, 0, k]; o[k] = s; o[i] = a; o[j] = c; return o; };
    for (let k = 0; k < 3; k++) { const i = (k + 1) % 3, j = (k + 2) % 3; for (const s of S3) { tri(at(k, s, i, -1, j, -1), at(k, s, i, 1, j, -1), at(k, s, i, 1, j, 1)); tri(at(k, s, i, -1, j, -1), at(k, s, i, 1, j, 1), at(k, s, i, -1, j, 1)); } for (const s of S3) for (const t of S3) { const e = (ax, w2) => { const o = [0, 0, 0, ax]; o[k] = w2; o[i] = s; o[j] = t; return o; }; tri(e(i, -1), e(i, 1), e(j, 1)); tri(e(i, -1), e(j, 1), e(j, -1)); } }
    for (const a of S3) for (const b2 of S3) for (const c of S3) tri([a, b2, c, 0], [a, b2, c, 1], [a, b2, c, 2]);
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); return g;
  }
  // đĩa phẳng: chia từ một đỉnh ở mép thay vì từ tâm, bớt 2 tam giác mỗi đĩa mà hình y hệt
  const fan = (T, n) => { const g = new T.CircleGeometry(1, n), I = []; for (let i = 2; i < n; i++) I.push(1, i, i + 1); g.setIndex(I); return g; };
  const lite = q => {
    const T = q.T; q.soft = (x, y, z, w, h, d, c, o = {}) => { if (o.solid) q.solid(x, z, w, d); const b = Math.min(o.b || .25, w / 2.2, h / 2.2, d / 2.2) * .8; if (b < .066) return q.box(x, y, z, w, h, d, c, o); return q.raw(once('ch' + [w, h, d, b].map(v => v.toFixed(3)), () => chamfer(T, w, h, d, b)), x, y, z, 1, 1, 1, c, o); };
    q.slab = (x, z, w, d, c, y = .05, o = {}) => q.raw(once('slab', () => new T.PlaneGeometry(1, 1).rotateX(-PI / 2)), x, y, z, w, 1, d, c, { flat: 1, ...o }); q.disc = (x, z, r, c, y = .06, o = {}) => q.raw(once('disc' + (o.seg || 24), () => fan(T, o.seg || 24).rotateX(-PI / 2)), x, y, z, r, 1, r, c, { flat: 1, ...o });
    q.dot = (x, y, z, r, c, seg = 10, o = {}) => q.raw(once('dot' + seg, () => fan(T, seg)), x, y, z, r, r, 1, c, { flat: 1, ...o });   // đĩa một mặt, hướng nam
    q.wall = (x, y, z, w, h, c, o = {}) => q.raw(once('wall', () => new T.PlaneGeometry(1, 1).translate(0, .5, 0)), x, y, z, w, h, 1, c, { flat: 1, ...o });
    const ball = q.ball; q.ball = (x, y, z, r, c, o = {}) => (o.seg && o.seg < 8 ? q.raw(once('ico', () => { const g = new T.IcosahedronGeometry(1, 0); g.setAttribute('normal', g.attributes.position.clone()); return g; }), x, y, z, r * 1.06, r * 1.06 * (o.sy || 1), r * 1.06 * (o.sz || 1), c, o) : ball.call(q, x, y, z, r, c, o));   // quả cầu bé: 20 tam giác
    q.eye = (x, y, z, r, k, c, seg = 7) => q.raw(once('eye' + seg + (k / r).toFixed(1), () => new T.RingGeometry(1 - k / r, 1 + k / r, seg)), x, y, z, r, r, 1, c, { flat: 1 });   // vòng dẹt treo tường
    q.can = (x, y, z, r, h, c, seg = 8, top) => { q.cyl(x, y, z, r, h, c, { seg, open: true }); return q.disc(x, z, r, top || c, y + h, { seg }); }; return q;
  };
  // mọi vị trí máy quay trong phòng: mặt nào quay lưng với tất cả thì bỏ hẳn, khỏi vẽ
  const CAMS = [], cam = (x, z, y, yaw, dist, pitch) => { const c = cos(pitch) * dist; CAMS.push([x + sin(yaw) * c, y + sin(pitch) * dist, z + cos(yaw) * c]); }; for (const x of [-6, 6]) for (const z of [-1.5, 1.5]) for (const w of [-.45, 0, .45]) cam(x, z, 1.6, w, 23.5, .5);
  function prune(q, x, y, z, moves = [[0, 0, 0]]) {
    const P = q.P, I = q.I, keep = []; for (let t = 0; t < I.length; t += 3) { const a = I[t] * 3, b = I[t + 1] * 3, c = I[t + 2] * 3, ux = P[b] - P[a], uy = P[b + 1] - P[a + 1], uz = P[b + 2] - P[a + 2], vx = P[c] - P[a], vy = P[c + 1] - P[a + 1], vz = P[c + 2] - P[a + 2], nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx, l = Math.hypot(nx, ny, nz); if (l < 1e-7) continue; let see = false; for (const m of moves) for (const e of CAMS) { const dx = e[0] - x - m[0] - P[a], dy = e[1] - y - m[1] - P[a + 1], dz = e[2] - z - m[2] - P[a + 2]; if (dx * nx + dy * ny + dz * nz > -.04 * l * Math.hypot(dx, dy, dz)) { see = true; break; } } if (see) keep.push(I[t], I[t + 1], I[t + 2]); }
    return pack(q, keep);
  }
  const noFloor = q => { const P = q.P, I = q.I, keep = []; for (let t = 0; t < I.length; t += 3) { const a = I[t] * 3, b = I[t + 1] * 3, c = I[t + 2] * 3, ux = P[b] - P[a], uz = P[b + 2] - P[a + 2], vx = P[c] - P[a], vz = P[c + 2] - P[a + 2], ny = uz * vx - ux * vz, l = Math.hypot((P[b + 1] - P[a + 1]) * vz - uz * (P[c + 1] - P[a + 1]), ny, ux * (P[c + 1] - P[a + 1]) - (P[b + 1] - P[a + 1]) * vx); if (l > 1e-7 && ny > -.75 * l) keep.push(I[t], I[t + 1], I[t + 2]); } return pack(q, keep); };   // vật xoay tròn: chỉ bỏ mặt úp xuống
  function pack(q, I) { const map = new Map(), P = [], N = [], K = []; q.I = I.map(i => { let j = map.get(i); if (j == null) { j = map.size; map.set(i, j); for (let k = i * 3; k < i * 3 + 3; k++) { P.push(q.P[k]); N.push(q.N[k]); K.push(q.K[k]); } } return j; }); q.P = P; q.N = N; q.K = K; return q; }

  // ---------- thân xe: vẽ hình nghiêng (z, y, bo góc) rồi kéo dày theo x; pháp tuyến làm mượt cho bóng
  function smooth(g) {
    const P = g.attributes.position, N = g.attributes.normal, map = new Map(), key = i => `${Math.round(P.getX(i) * 500)},${Math.round(P.getY(i) * 500)},${Math.round(P.getZ(i) * 500)}`; g.computeVertexNormals();
    const src = N.array.slice(), ks = []; for (let i = 0; i < P.count; i++) { const k = key(i); ks.push(k); map.has(k) || map.set(k, []); map.get(k).push(i); }
    for (let i = 0; i < P.count; i++) { let x = 0, y = 0, z = 0; const a = src[i * 3], b = src[i * 3 + 1], c = src[i * 3 + 2]; for (const j of map.get(ks[i])) { const d = src[j * 3], e = src[j * 3 + 1], f = src[j * 3 + 2]; if (a * d + b * e + c * f > .62) { x += d; y += e; z += f; } } const l = Math.hypot(x, y, z) || 1; N.setXYZ(i, x / l, y / l, z / l); }
    return g;
  }
  function shell(q, name, pts, w, color, o = {}) {
    const T = q.T, k = name + w, b = o.b == null ? .1 : o.b;
    if (!cache[k]) {
      const s = new T.Shape(), n = pts.length, A = a => (a.w != null ? [a.w + a.r, a.y] : a), B = a => (a.w != null ? [a.w - a.r, a.y] : a);
      pts.forEach((a, i) => {
        if (a.w != null) { s.lineTo(a.w - a.r, a.y); s.absarc(a.w, a.y, a.r, PI, 0, true); return; }
        const p = A(pts[(i + n - 1) % n]), t = B(pts[(i + 1) % n]), r = a[2] || 0, d1 = Math.hypot(p[0] - a[0], p[1] - a[1]) || 1, d2 = Math.hypot(t[0] - a[0], t[1] - a[1]) || 1, r1 = Math.min(r, d1 / 2.1), r2 = Math.min(r, d2 / 2.1);
        const x = a[0] + (p[0] - a[0]) / d1 * r1, y = a[1] + (p[1] - a[1]) / d1 * r1; i ? s.lineTo(x, y) : s.moveTo(x, y); if (r) s.quadraticCurveTo(a[0], a[1], a[0] + (t[0] - a[0]) / d2 * r2, a[1] + (t[1] - a[1]) / d2 * r2);
      });
      cache[k] = smooth(new T.ExtrudeGeometry(s, { depth: w - b * 2, bevelEnabled: b > .025, bevelThickness: b, bevelSize: b, bevelOffset: -b, bevelSegments: 1, curveSegments: 2 }).translate(0, 0, -(w - b * 2) / 2).rotateY(-PI / 2));
    }
    return q.raw(cache[k], o.x || 0, o.y || 0, o.z || 0, o.sx || 1, o.sy || 1, o.sz || 1, color, o);
  }
  // bánh xe trục ngang x; s: phía ngoài
  const wheel = (q, x, y, z, r, s, rim = '#ffffff', w = .34) => { const o = { rz: -s * PI / 2, seg: 10, open: true }, f = x + s * w / 2; q.cyl(x - s * w / 2, y, z, r, w * .8, TYRE, o); q.cyl(f - s * w * .2, y, z, r, w * .2, '#4a4967', { ...o, r2: r * .8 }); for (const [k, c, n, e] of [[.8, TYRE, 10, 0], [.6, rim, 8, .015], [.24, INK, 5, .03]]) q.dot(f + s * e, y, z, r * k, c, n, { ry: s * PI / 2 }); };
  const smile = (q, y, z, k = 1) => { for (let i = -2; i <= 2; i++) q.wall(i * .16 * k, y + i * i * .024 * k, z + .05, .19 * k, .085, INK, { rz: i * .24 }); };
  const eyes = (q, dx, y, z, r = .27) => { for (const s of [-1, 1]) { q.cyl(s * dx, y, z - .1, r * 1.16, .14, STEEL, { rx: PI / 2, seg: 11, open: true }); q.dot(s * dx, y, z + .04, r * 1.16, STEEL, 11); q.dot(s * dx, y, z + .07, r * .92, '#ffffff', 11); q.dot(s * dx * .94, y - .02, z + .1, r * .5, INK, 9); q.dot(s * dx * .94 + .05, y + .06, z + .11, r * .17, '#ffffff', 5); } };
  const pillar = (q, x, z0, y0, z1, y1, c, k = .1) => { const L = Math.hypot(z1 - z0, y1 - y0); for (const s of [-1, 1]) q.box(s * x, y0, z0, .07, L, k, c, { rx: Math.atan2(z1 - z0, y1 - y0) }); };

  // xe con tròn như quả táo (trên bàn nâng)
  function beetle(q, c = CORAL) {
    shell(q, 'be', [[-1.95, .34, .12], { w: -1.22, r: .56, y: .34 }, { w: 1.22, r: .56, y: .34 }, [1.98, .34, .12], [2.12, .74, .16], [1.86, 1.1, .4], [.85, 1.2, .2], [-.95, 1.24, .2], [-1.88, 1.06, .45], [-2.1, .7, .16]], 2.05, c, { b: .16, top: '#ff9486' });
    shell(q, 'beg', [[-1.42, 1.08], [1, 1.08], [.52, 1.9, .3], [-.82, 1.94, .45]], 1.62, GLASS, { b: .01, top: '#e4f8ff' }); shell(q, 'ber', [[-1.02, 1.76, .05], [.66, 1.76, .05], [.44, 1.98, .2], [-.72, 2.02, .3]], 1.7, c, { b: .02, top: '#ff9486' });
    pillar(q, .8, .98, 1.1, .58, 1.82, c); pillar(q, .8, -1.36, 1.1, -.92, 1.82, c, .16); for (const s of [-1, 1]) { q.box(s * .8, 1.1, -.16, .07, .72, .12, c); q.box(s * 1.015, .5, -.16, .03, .6, .03, '#d9564a'); q.box(s * 1.03, .92, -.42, .05, .06, .24, STEEL); q.ball(s * 1.08, 1.24, .72, .12, c, { seg: 7 }); for (const z of [-1.22, 1.22]) wheel(q, s * .94, .46, z, .46, s, CREAM); }
    q.soft(0, .36, 2.06, 1.7, .2, .2, STEEL, { b: .08 }); eyes(q, .64, .86, 1.98); smile(q, .6, 2.14);
    // gầm xe
    q.box(0, .28, 0, 1.6, .1, 3.5, INK); q.box(0, .1, 1.1, .8, .28, .8, '#ffb84d'); q.box(0, .16, -.35, .2, .16, 2.2, DARK); q.cyl(-.5, .22, -1.9, .09, 2.7, STEEL, { rx: PI / 2, seg: 6, open: true }); q.cyl(-.5, .2, -1.5, .19, .8, '#b7c4d6', { rx: PI / 2, seg: 8 }); for (const z of [-1.22, 1.22]) q.cyl(-.8, .24, z, .09, 1.6, DARK, { rz: -PI / 2, seg: 6, open: true }); q.ball(0, .24, -1.22, .24, MINT, { seg: 7 });
  }
  // xe đến rửa: xe tải nhỏ, xe thùng, xe buýt nhỏ
  const LOW = (y, h) => [[-2.05, .36, .08], { w: -1.3, r: .58, y: .36 }, { w: 1.3, r: .58, y: .36 }, [2.05, .36, .08], [2.12, .72, .12], [2.08, h, .14], [-2.1, h, y]];
  const WASH = [
    q => { const c = '#22b8b4'; shell(q, 'pk', LOW(.06, 1.02), 2.05, c, { b: .1, top: '#5fdcd2' }); shell(q, 'pkg', [[-.35, 1], [1.42, 1], [.98, 1.86, .22], [-.32, 1.86, .12]], 1.72, GLASS, { b: .01, top: '#e4f8ff' }); shell(q, 'pkr', [[-.42, 1.74, .04], [1.1, 1.74, .04], [.96, 1.98, .14], [-.4, 1.98, .1]], 1.8, '#fffaf0', { b: .02 }); pillar(q, .85, 1.4, 1, 1.04, 1.8, c); for (const s of [-1, 1]) { q.box(s * .85, 1, -.3, .07, .8, .16, c); q.box(s * .98, 1, -1.28, .12, .36, 1.6, c); q.box(s * 1.02, .62, 0, .06, .14, 3.9, '#fffaf0'); } q.box(0, 1, -2.02, 2.04, .36, .12, c); q.box(0, 1, -.52, 1.9, .5, .1, c); q.box(0, 1, -1.28, 1.8, .04, 1.5, '#1a8f8d');
      for (const [x, z, k] of [[-.45, -.95, SUN], [.45, -1, '#ff9f43'], [0, -1.6, LEAF]]) { q.soft(x, 1.04, z, .74, .5, .56, WOOD, { b: .05 }); for (const d of [-.17, .17]) q.ball(x + d, 1.58, z, .22, k, { seg: 7 }); } eyes(q, .68, .84, 2.08); smile(q, .5, 2.1); },
    q => { const c = SUN; shell(q, 'vn', [[-2.05, .36, .08], { w: -1.3, r: .58, y: .36 }, { w: 1.3, r: .58, y: .36 }, [2.05, .36, .08], [2.14, .8, .16], [2, 1.16, .2], [1.35, 2.02, .4], [-1.95, 2.08, .25], [-2.1, 1.2, .1]], 2.05, c, { b: .14, top: '#ffe08a' }); shell(q, 'vn2', [[-2.12, .72], [2.14, .72], [2.1, .96], [-2.12, .96]], 2.09, '#ffffff', { b: .02 }); q.box(0, 1.2, 1.94, 1.66, .82, .08, GLASS, { rx: -.62, flat: 1 }); for (const s of [-1, 1]) { q.box(s * 1.02, 1.2, .82, .05, .56, .82, GLASS, { flat: 1 }); q.box(s * 1.02, 1.2, -.35, .05, .56, 1.1, GLASS, { flat: 1 }); for (const [y, z] of [[.6, 0], [1.55, 0]]) q.ball(s * 1.05, y * .6 + .82, -1.35 + z, .2, '#ff7a9c', { seg: 8, sz: 1, sy: 1 }); q.box(s * 1.06, 1.36, -1.35, .06, .3, .3, '#ffffff', { rx: PI / 4 }); } eyes(q, .68, .72, 2.1); smile(q, .44, 2.12); q.box(0, 2.04, -.6, 1.5, .1, 1.8, CREAM); for (const s of [-1, 1]) q.box(s * .6, 2.12, -.6, .08, .1, 2, INK); q.soft(0, 2.14, -.6, 1, .26, 1.2, CORAL, { b: .1 }); },
    q => { const c = '#ff8a3d'; shell(q, 'bs', [[-2.08, .36, .08], { w: -1.3, r: .58, y: .36 }, { w: 1.3, r: .58, y: .36 }, [2.1, .36, .08], [2.16, 1.1, .1], [2.06, 2.08, .35], [-2, 2.12, .35], [-2.12, 1.1, .1]], 2.05, c, { b: .16, top: '#ffb066' }); shell(q, 'bs2', [[-2.13, .92], [2.17, .92], [2.17, 1.02], [-2.13, 1.02]], 2.09, '#ffffff', { b: .02 }); q.box(0, 1.2, 2.12, 1.66, .66, .08, GLASS, { flat: 1, rx: -.08 }); for (const s of [-1, 1]) for (let i = 0; i < 4; i++) q.box(s * 1.02, 1.2, 1.35 - i * .88, .05, .56, .66, GLASS, { flat: 1 }); for (const s of [-1, 1]) q.ball(s * .7, 2.12, 1.8, .11, SUN, { seg: 6 }); eyes(q, .7, .72, 2.14); smile(q, .44, 2.16); q.soft(0, 2.08, -.2, 1.3, .14, 2.4, CREAM, { b: .06 }); },
  ];
  const drawWash = (q, k) => { WASH[k](q); for (const s of [-1, 1]) for (const z of [-1.3, 1.3]) wheel(q, s * .92, .48, z, .48, s, [CREAM, '#ffffff', SUN][k]); q.box(0, .3, 0, 1.7, .1, 3.8, INK); };
  const dirty = (q, k) => { lite(q); drawWash(q, k); const mv = [[0, 0, 0], [0, 0, -7]]; prune(q, WX, .03, CZ, mv); for (const h of [0, 1]) q.part(0, 0, 0, r => { lite(r); mud(r, h); prune(r, WX, .03, CZ, mv); }); return q; };
  // xe đua mũi nhọn, bánh rời (đầu xe hướng +z)
  function racer(q) {
    const c = BLUE;
    shell(q, 'rc', [[-1.9, .22, .05], [2.2, .2, .05], [2.24, .34, .08], [1, .68, .3], [.42, .74, .1], [.3, .56, .1], [-.42, .56, .1], [-.5, 1.08, .16], [-.86, 1.1, .2], [-1.95, .66, .15]], .92, c, { b: .12, top: '#8cc4ff' }); shell(q, 'rcs', [[1, .5], [2.2, .22], [2.26, .36, .08], [1, .7, .3], [.44, .76, .1], [.44, .6]], .3, '#ffffff', { b: .02 });
    for (const s of [-1, 1]) { q.soft(s * .66, .22, -.5, .56, .46, 1.7, DEEP, { b: .14 }); q.box(s * .67, .3, .34, .4, .28, .06, INK); q.box(s * 1.14, .16, 2.05, .06, .3, .56, SUN); q.box(s * .98, .72, -1.95, .06, .52, .56, SUN); for (const z of [-1.35, 1.35]) q.cyl(-.0 + (s > 0 ? .35 : -.85), .46, z, .06, .5, DARK, { rz: -PI / 2, seg: 5, open: true }); }
    q.box(0, .2, 2.05, 2.3, .07, .52, CORAL); q.box(0, 1.14, -1.95, 1.98, .07, .56, CORAL); q.box(0, 1.02, -2.18, 1.98, .1, .06, SUN); for (const s of [-1, 1]) q.box(s * .3, .6, -1.9, .07, .56, .3, INK);
    q.disc(0, -.05, .34, INK, .66, { seg: 9 }); q.cyl(0, .95, -1.02, .12, .5, INK, { rx: -PI / 2, seg: 7 });
    for (const s of [-1, 1]) { q.dot(s * .97, .46, -.5, .22, '#ffffff', 12, { ry: s * PI / 2 }); q.wall(s * .985, .54, -.5, .2, .06, INK, { ry: s * PI / 2 }); q.wall(s * .985, .32, -.5, .06, .26, INK, { ry: s * PI / 2, rz: -.3 }); }
  }
  // bánh xe đua: trục z, mặt ngoài hướng nam
  const raceWheel = (q, rim, side = 1) => { q.cyl(0, 0, -.16, .5, .32, TYRE, { rx: PI / 2, seg: 12, open: true }); for (const f of [1, -1]) { q.cyl(0, 0, f * .16, .5, .06, '#4a4967', { rx: f * PI / 2, r2: .42, seg: 12, open: true }); q.dot(0, 0, f * .22, .42, '#ffffff', 12, { ry: f > 0 ? 0 : PI }); q.dot(0, 0, f * .228, .37, TYRE, 12, { ry: f > 0 ? 0 : PI }); q.dot(0, 0, f * .236, .3, rim, 10, { ry: f > 0 ? 0 : PI }); if (f === side) for (let i = 0; i < 5; i++) q.wall(cos(i * 1.257) * .16, sin(i * 1.257) * .16 - .03, f * .245, .2, .06, '#ffffff', { rz: f * i * 1.257, ry: f > 0 ? 0 : PI }); q.dot(0, 0, f * .25, .08, INK, 6, { ry: f > 0 ? 0 : PI }); } };
  // xe thể thao ở buồng sơn: c là màu thân
  const PB = [[-2.05, .3, .1], { w: -1.3, r: .58, y: .3 }, { w: 1.3, r: .58, y: .3 }, [2.12, .3, .1], [2.2, .58, .14], [1.95, .84, .3], [.8, 1.02, .3], [-1.05, 1.08, .2], [-2.05, 1.04, .14], [-2.16, .6, .1]], PR = [[-1.02, 1.5, .04], [.3, 1.5, .04], [.12, 1.68, .16], [-.78, 1.72, .22]];
  function coupe(q, c) {
    shell(q, 'cp', PB, 2.05, c, { b: .16 }); shell(q, 'cpg', [[-1.72, .98], [1, .98], [.2, 1.62, .3], [-.86, 1.66, .4]], 1.6, GLASS, { b: .01, top: '#e4f8ff' }); shell(q, 'cpr', PR, 1.68, c, { b: .02 }); pillar(q, .79, .98, 1, .26, 1.58, c); pillar(q, .79, -1.62, 1, -.98, 1.6, c, .2); q.soft(0, 1.24, -1.98, 1.95, .1, .42, c, { b: .04 });
    for (const s of [-1, 1]) { q.box(s * .79, 1, -.35, .07, .6, .1, c); q.box(s * .6, 1.02, -1.98, .08, .24, .2, INK); q.ball(s * 1.07, 1.1, .62, .12, c, { seg: 7 }); q.box(s * .68, .68, -2.13, .44, .14, .08, '#ff3d52'); q.box(s * 1.03, .8, -.55, .04, .05, .24, STEEL); q.box(s * 1.02, .3, 0, .06, .1, 1.4, INK); for (const z of [-1.3, 1.3]) wheel(q, s * .92, .47, z, .47, s, STEEL); }
    q.box(0, .26, 0, 1.7, .1, 3.8, INK); q.soft(0, .34, 2.14, 1.2, .16, .12, INK, { b: .05 }); eyes(q, .72, .66, 2.12, .22);
  }
  const star5 = (q, x, y, z, r, c, o) => { const T = q.T, s = cache['st' + r] || (cache['st' + r] = (() => { const h = new T.Shape(); for (let i = 0; i < 10; i++) { const a = PI / 2 + i * PI / 5, k = i % 2 ? r * .46 : r; h[i ? 'lineTo' : 'moveTo'](cos(a) * k, sin(a) * k); } return new T.ExtrudeGeometry(h, { depth: .04, bevelEnabled: false }); })()); return q.raw(s, x, y, z, 1, 1, 1, c, { flat: 1, ...o }); };
  const DECOR = [
    { v: 'Thêm hai sọc trắng, xe như xe đua!', e: 'Two white stripes!', b: q => { for (const s of [-1, 1]) { shell(q, 'cp', PB, .22, '#ffffff', { b: .02, x: s * .25, sy: 1.012, sz: 1.006 }); shell(q, 'cpr', PR, .22, '#ffffff', { b: .02, x: s * .25, y: .02 }); q.box(s * 1.03, .52, -.1, .03, .1, 1.2, '#ffffff', { flat: 1 }); } } },
    { v: 'Dán mấy ngôi sao lên nữa, đẹp chưa!', e: 'Stars on the car!', b: (q, k) => { const c = k === 2 || k === 5 ? '#ffffff' : SUN; for (const s of [-1, 1]) for (const [z, y, r] of [[.42, .74, .26], [-.15, .66, .2], [-.62, .62, .15]]) star5(q, s * 1.03, y, z, r, c, { ry: s * PI / 2 }); star5(q, 0, .985, 1.35, .4, c, { rx: -PI / 2 + .16 }); star5(q, 0, 1.735, -.4, .4, c, { rx: -PI / 2 - .03 }); } },
    { v: 'Chấm bi tròn xoe, xe như bọ rùa!', e: 'Dots, like a ladybug!', b: q => { for (const s of [-1, 1]) { for (const [z, y, r] of [[.42, .68, .2], [-.2, .78, .16], [-.55, .56, .18]]) q.cyl(s * 1.02, y, z, r, .03, '#ffffff', { rz: -s * PI / 2, seg: 12, flat: 1 }); q.cyl(s * .42, 1.0, 1.1, .2, .03, '#ffffff', { seg: 12, flat: 1, rx: .17 }); q.cyl(s * .36, 1.7, -.4 + s * .16, .2, .04, '#ffffff', { seg: 12, flat: 1 }); } q.cyl(0, .9, 1.6, .17, .03, '#ffffff', { seg: 12, flat: 1, rx: .3 }); } },
    { v: 'Vẽ thêm bông hoa, xe cười tươi quá!', e: 'Flowers on the car!', b: q => { const f = (x, y, z, r, o) => { for (let i = 0; i < 5; i++) { const a = i * 1.257, u = cos(a) * r, v = sin(a) * r; if (o.top) q.cyl(x + u, y, z + v, r * .62, .03, '#ffffff', { seg: 8, flat: 1, rx: .16 }); else q.cyl(x, y + v, z + u, r * .62, .03, '#ffffff', { seg: 8, flat: 1, rz: -o.s * PI / 2 }); } if (o.top) q.cyl(x, y + .01, z, r * .5, .05, SUN, { seg: 8, flat: 1, rx: .16 }); else q.cyl(x, y, z, r * .5, .05, SUN, { seg: 8, flat: 1, rz: -o.s * PI / 2 }); }; for (const s of [-1, 1]) { f(s * 1.025, .7, .35, .17, { s }); f(s * 1.025, .66, -.38, .14, { s }); } f(0, 1.0, 1.25, .24, { top: 1 }); f(0, 1.72, -.4, .24, { top: 1 }); } },
  ];
  const PAINT = ['#ff5d6e', '#3f8cf0', '#ffc62e', '#4cc46a', '#9b6cf0', '#ff8a3d', '#ff7fb6'];
  // xe leo núi mở nắp (vẽ tĩnh); khoang máy ở z .75 tới 1.9
  function jeep(q) {
    const c = '#5fae57', c2 = '#4a9447';
    q.box(0, .4, -.55, 1.7, .7, 2.6, c2); q.box(0, .46, 1.3, 1.24, .2, 1.3, INK); for (const s of [-1, 1]) { q.soft(s * .82, .5, 1.25, .5, .66, 1.5, c, { b: .12 }); q.soft(s * 1, .98, 1.4, .56, .13, 1.25, INK, { b: .05 }); q.soft(s * .93, .5, -.55, .22, .85, 2.7, c, { b: .08 }); q.soft(s * 1, .98, -1.35, .5, .13, 1.2, INK, { b: .05 }); q.box(s * .95, .36, 0, .46, .12, 1.2, INK); for (const z of [-1.35, 1.4]) wheel(q, s * .98, .52, z, .54, s, SUN, .4); q.box(s * .82, 1.3, -1.7, .1, .92, .1, INK); q.box(s * .82, 1.3, .42, .1, .92, .1, c); q.box(s * .4, .98, -.72, .62, .24, .62, WOOD); q.box(s * .4, 1.1, -1.02, .62, .78, .18, WOOD); q.ball(s * 1.12, 1.52, .5, .15, c, { seg: 7 }); }
    q.soft(0, .44, 1.96, 1.9, .62, .2, c, { b: .08 }); for (let i = -2; i <= 2; i++) q.box(i * .15, .56, 2.07, .07, .36, .04, INK, { flat: 1 }); q.soft(0, .28, 2.1, 2.1, .2, .22, STEEL, { b: .08 });
    for (const s of [-1, 1]) { q.dot(s * .7, .78, 2.09, .26, STEEL, 14); q.dot(s * .7, .78, 2.11, .2, '#ffffff', 12); q.dot(s * .67, .77, 2.13, .11, INK, 8); }
    q.box(0, 1.24, .46, 1.6, .06, .12, c); q.box(0, 1.3, .44, 1.5, .78, .06, GLASS, { flat: 1 }); q.box(0, 2.08, .44, 1.75, .1, .12, c); q.box(0, 2.2, -.64, 1.84, .1, 2.3, CREAM); q.eye(-.4, 1.4, .3, .22, .04, INK);
    q.cyl(0, 1.12, -2.1, .46, .3, TYRE, { rx: PI / 2, seg: 12 }); q.cyl(0, 1.12, -2.14, .26, .06, SUN, { rx: -PI / 2, seg: 10 });
    // nắp máy dựng lên, thanh chống
    q.soft(0, 1.16, .74, 1.36, 1.2, .1, c, { b: .05, rx: -.2, top: '#8ad27f' }); q.box(0, 1.3, .78, 1.1, .9, .04, INK, { rx: -.2, flat: 1 }); q.box(.56, 1, 1.28, .05, 1.16, .05, STEEL, { rx: -.5 });
    // máy nhiều màu
    q.soft(.12, .6, 1.12, .8, .42, .66, DARK, { b: .08 }); q.soft(.12, .96, 1.1, .5, .2, .56, CORAL, { b: .06 }); for (const z of [.92, 1.12, 1.32]) { q.box(.42, .9, z, .13, .2, .13, SUN); q.box(-.17, .9, z, .13, .2, .13, SUN); } q.cyl(.12, .92, 1.42, .05, .2, STEEL, { rx: PI / 2, seg: 6 }); q.box(-.42, .62, 1.25, .36, .08, .5, SUN);
  }
  const battery = (q, c) => { q.soft(0, 0, 0, .44, .36, .56, c, { b: .05 }); q.box(0, .34, 0, .4, .06, .52, INK); q.can(0, .4, -.15, .06, .1, '#ff3d52', 6); q.can(0, .4, .15, .06, .1, STEEL, 6); };
  const tabled = (q, hole) => S.tab.forEach((c, i) => i !== hole && q.at(0, 0, -.62 + i * .62, 0, r => battery(r, SIX[c])));      // ắc quy trên bàn
  const toyCar = (q, c, d) => { q.soft(0, .06, 0, .34, .15, .66, c, { b: .06 }); q.soft(0, .19, -.05, .26, .13, .3, INK, { b: .05 }); q.slab(0, -.05, .2, .2, d, .33); q.box(0, .27, -.32, .38, .03, .1, d); for (const s of [-1, 1]) for (const z of [-.2, .2]) { q.cyl(s * .15, .08, z, .09, .07, TYRE, { rz: -s * PI / 2, seg: 7, open: true }); q.dot(s * .22, .08, z, .09, '#ffffff', 7, { ry: s * PI / 2 }); } };
  const cup = (q, c) => { q.cyl(0, 0, 0, .2, .1, INK, { seg: 8 }); q.cyl(0, .1, 0, .06, .16, c, { seg: 6 }); q.cyl(0, .24, 0, .12, .34, c, { r2: .24, seg: 10 }); for (const s of [-1, 1]) q.ring(s * .24, .42, 0, .1, .03, c, { seg: 8 }); star5(q, 0, .42, .2, .11, '#ffffff', { rx: -.3 }); };

  // ---------- đường đua trên bàn: thẳng, cua, thẳng có vòng lộn, cua. s là quãng đường, trả vào K
  const A = 1.5, B = .98, RL = .6, ARC = PI * B, LOOP = 2 * PI * RL, LEN = 4 * A + 2 * ARC + LOOP, K = { x: 0, y: 0, z: 0, yaw: 0, up: 0, bend: 0 };
  function track(s, lane) {
    s = ((s % LEN) + LEN) % LEN; const b = B + lane; K.y = 0; K.up = 0; K.bend = 0;
    if (s < 2 * A) { K.x = -A + s; K.z = b; K.yaw = PI / 2; return K; } s -= 2 * A;
    if (s < ARC) { const a = s / B; K.x = A + sin(a) * b; K.z = cos(a) * b; K.yaw = PI / 2 + a; K.bend = 1; return K; } s -= ARC;
    if (s < A) { K.x = A - s; K.z = -b; K.yaw = PI * 1.5; return K; } s -= A;
    if (s < LOOP) { const a = s / RL; K.x = -sin(a) * RL; K.y = (1 - cos(a)) * RL; K.z = -b - .1 + .2 * a / (2 * PI); K.yaw = PI * 1.5; K.up = a; return K; } s -= LOOP;
    if (s < A) { K.x = -s; K.z = -b; K.yaw = PI * 1.5; return K; } s -= A;
    const a = s / B; K.x = -A - sin(a) * b; K.z = -cos(a) * b; K.yaw = PI * 1.5 + a; K.bend = 1; return K;
  }
  const ride = (g, s, lane) => { const k = track(s, lane); g.position.set(TX + k.x, .87 + k.y, TZ + k.z); g.rotation.set(-k.up, k.yaw, 0, 'YXZ'); g.scale.setScalar(1.25); return k; };

  // ---------- biển hình cho từng gian
  const svg = s => `<svg viewBox="0 0 100 100"><g stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" fill="none">${s}</g></svg>`;
  const carI = (y, c = CORAL) => `<path d="M16 ${y + 22}v-12l14-3 8-13h26l9 13 12 4v11z" fill="${c}"/><circle cx="32" cy="${y + 23}" r="7" fill="#fff"/><circle cx="69" cy="${y + 23}" r="7" fill="#fff"/>`;
  const ICON = {
    lift: svg(carI(24) + '<path d="M12 64h76M50 64v22M34 88h32"/><path d="M8 40V22m-7 8 7-9 7 9" stroke-width="4" transform="translate(4 4)"/>'),
    wash: svg(carI(56, '#7fd0ff') + '<path d="M50 6c10 13 13 18 13 24a13 13 0 0 1-26 0c0-6 3-11 13-24z" fill="#4db8f0"/><circle cx="20" cy="38" r="8" fill="#fff"/><circle cx="80" cy="34" r="10" fill="#fff"/><circle cx="74" cy="12" r="5" fill="#fff"/>'),
    tyre: svg(`<circle cx="50" cy="50" r="42" fill="${TYRE}"/><circle cx="50" cy="50" r="25" fill="#fff"/><circle cx="50" cy="50" r="7" fill="${CORAL}"/><path d="M50 27v14M72 43l-14 4M64 69l-9-12M36 69l9-12M28 43l14 4"/>`),
    paint: svg(`<path d="M30 40h30v48H30z" fill="${CORAL}"/><path d="M36 40V26h18v14M54 30h10" fill="${STEEL}"/><circle cx="78" cy="22" r="8" fill="${SUN}"/><circle cx="82" cy="44" r="6" fill="${MINT}"/><circle cx="66" cy="12" r="5" fill="${VIO}"/>`),
    power: svg(`<path d="M12 32h76v52H12z" fill="${MINT}"/><path d="M22 32V20h14v12M64 32V20h14v12" fill="#fff"/><path d="M54 38 38 60h12l-5 18 18-24H51z" fill="${SUN}"/>`),
    race: svg('<path d="M20 8v84"/><path d="M20 12h62v44H20z" fill="#fff"/><path d="M20 12h16v15H20zM51 12h15v15H51zM36 27h15v14H36zM66 27h16v14H66zM20 41h16v15H20zM51 41h15v15H51z" fill="#2b3560" stroke="none"/><path d="M20 12h62v44H20z"/>'),
  };
  const plate = (p, x, y, z, c, ic, ry = 0) => p.at(x, y, z, ry, q => { q.dot(0, 0, .02, .98, INK, 18); q.dot(0, 0, .04, .87, c, 18); q.sign(0, -.58, .08, ICON[ic], { w: 1.16, h: 1.16 }); });
  const flatT = (p, x, y, z, r) => { p.cyl(x, y, z, r * .88, .19, TYRE, { r2: r, seg: 11, open: true }); p.cyl(x, y + .19, z, r, .19, '#4a4967', { r2: r * .86, seg: 11, open: true }); p.disc(x, z, r * .86, TYRE, y + .38, { seg: 11 }); p.disc(x, z, r * .5, '#22223a', y + .39, { seg: 9 }); };
  const bay = (p, x, a, b) => { p.slab(x, CZ + .1, 5.5, 5.5, INK, .045); p.slab(x, CZ + .1, 5.2, 5.2, b, .058); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) if ((i + j) % 2) p.slab(x - 1.95 + i * 1.3, CZ - 1.85 + j * 1.3, 1.3, 1.3, a, .068); for (let i = 0; i < 8; i++) p.slab(x - 2.4 + i * .686, CZ + 3.05, .4, .3, i % 2 ? INK : SUN, .06); };

  // các góc quay của từng trò (cùng số với các lệnh shot bên dưới)
  for (const a of [[LX + .3, -3.6, 2.2, .42, 12, .2], [LX + .1, CZ + .5, 2.45, -.16, 7.4, -.1], [LX + .3, -3.6, 2, .42, 11.5, .2], [WX + .2, -4, 1.7, .36, 11.5, .3], [WX, -4.4, 1.9, .3, 11.5, .26], [WX, -4, 1.5, .3, 9.5, .22], ...[1.35, -1.35].flatMap(h => [[RX + h + .5, RZ + .7, 1, h > 0 ? -.24 : -.06, 8.4, .34], [RX + h + 1.4, RZ + .4, 1.1, -.1, 10.5, .4], [RX + h + .5, RZ + .7, 1, h > 0 ? -.24 : -.06, 8, .32]]), [PX, -4.6, 1.6, -.36, 10.5, .3], [EX + .1, -4, 1.5, -.42, 9, .42], [TX, TZ - .1, .9, -.1, 11, .6], [10.4, TZ - .2, 2.1, -.62, 11, .24]]) cam(...a);
  function build(p) {
    lite(p); p.slab(0, 0, 330, 330, '#f3c79c', -.62);                      // nền ngoài phòng một màu, che mép nền của phố
    // ---- sàn từng gian, lối đi giữa xưởng
    bay(p, LX, '#f7d9a8', '#ffeccb'); bay(p, WX, '#bfe6f7', '#e2f6ff'); bay(p, PX, '#e3d5ff', '#f4ecff'); bay(p, EX, '#c8ecd0', '#e8f9e6');
    for (const s of [-1, 1]) for (let i = 0; i < 4; i++) p.slab(s * 2.15, 7.9 - i * 1.5, .16, .9, '#ffffff', .05); p.disc(0, 1.2, 2.3, INK, .05, { seg: 20 }); p.disc(0, 1.2, 2.06, SUN, .07, { seg: 20 });
    for (let i = 0; i < 8; i++) p.slab(sin(i * PI / 4) * 1.1, 1.2 + cos(i * PI / 4) * 1.1, .42, .5, CORAL, .09, { ry: i * PI / 4 }); p.disc(0, 1.2, 1.05, CORAL, .1, { seg: 20 }); p.disc(0, 1.2, .45, CREAM, .12, { seg: 14 });
    p.slab(RX - .2, RZ + .7, 7.4, 5, INK, .045); p.slab(RX - .2, RZ + .7, 7, 4.6, '#7e88a6', .06); for (let i = 0; i < 9; i++) p.slab(RX - 3.3 + i * .78, RZ + 2.78, .4, .3, i % 2 ? CORAL : '#ffffff', .08); p.slab(RX, RZ, 5.4, .14, '#ffffff', .08);
    p.disc(TX, TZ, 4.75, '#f4a259', .045, { seg: 24 }); p.disc(TX, TZ, 4.45, '#ffe0b0', .06, { seg: 24 });

    // ---- tường sau: chân tường ca rô, ống, dây cờ
    p.wall(0, 0, -8.92, 26, 2.5, '#6aa9e8', { top: '#8cc2f4' }); p.wall(0, 2.5, -8.88, 26, .56, '#ffffff'); for (const s of [-1, 1]) { p.wall(s * 12.96, 0, 0, 18, 1.5, '#6aa9e8', { ry: -s * PI / 2, top: '#8cc2f4' }); p.wall(s * 12.95, 1.5, 0, 18, .4, '#ffffff', { ry: -s * PI / 2 }); for (let j = 0; j < 2; j++) for (let i = 0; i < 18; i++) if ((i + j) % 2) p.wall(s * 12.94, 1.5 + j * .2, -8.5 + i, 1, .2, INK, { ry: -s * PI / 2 }); } for (let j = 0; j < 2; j++) for (let i = 0; i < 26; i++) if ((i + j) % 2) p.wall(-12.5 + i, 2.5 + j * .28, -8.85, 1, .28, INK);
    p.cyl(-13, 7.12, -8.75, .13, 26, MINT, { rz: -PI / 2, seg: 6, open: true }); p.cyl(-13, 6.82, -8.8, .08, 26, CORAL, { rz: -PI / 2, seg: 6, open: true }); for (const x of [-12.2, -6.4, 0, 6.4, 12.2]) p.box(x, 6.7, -8.8, .16, .62, .3, STEEL);
    for (const s of [-1, 1]) for (let i = 0; i < 9; i++) p.dot(s * (3.4 + i * 1.08), 6.5 - sin((i + .5) / 9 * PI) * .42, -8.5, .36, SIX[i % 6], 3, { rz: -PI / 2 });
    for (const x of [-6.5, 6.5]) { p.box(x, 6.2, -7.2, .05, 1.3, .05, INK); p.cyl(x, 5.66, -7.2, .66, .6, CORAL, { r2: .16, seg: 12, open: true }); p.ball(x, 5.64, -7.2, .3, '#fff3b0', { seg: 7, flat: 1 }); }
    for (const s of [-1, 1]) for (let i = 0; i < 13; i++) p.dot(s * 12.9, 6.55 - sin((i + .5) / 13 * PI) * .5, -7.6 + i * 1.2, .38, SIX[(i + 2) % 6], 3, { ry: -s * PI / 2, rz: -PI / 2 });
    // giữa: biển tên, bảng đồ nghề, tủ ngăn kéo, đồng hồ bánh răng
    p.sign(0, 5.45, -8.8, 'XƯỞNG SỬA XE', { w: 5.4, h: 1.1, bg: SUN, fg: INK, frame: CREAM });
    p.box(0, 3.25, -8.85, 2.9, 1.95, .12, WOOD, { top: '#dca468' }); for (let i = 0; i < 5; i++) { const x = -1.12 + i * .56; if (i % 2) { p.box(x, 3.5, -8.74, .1, .8, .08, STEEL); p.box(x, 4.3, -8.74, .42, .2, .14, INK); p.box(x, 3.45, -8.72, .15, .4, .12, CORAL); } else { p.box(x, 3.7, -8.74, .13, .8, .07, STEEL); p.eye(x, 4.62, -8.72, .17, .07, STEEL); p.eye(x, 3.62, -8.72, .16, .07, STEEL); } }
    p.soft(0, .1, -8.2, 2.7, 1.5, 1.2, CORAL, { b: .08, solid: true }); for (let j = 0; j < 4; j++) { p.box(0, .24 + j * .33, -7.58, 2.45, .27, .06, '#ff9486'); p.box(0, .38 + j * .33, -7.53, .8, .06, .06, CREAM); } p.box(0, 1.6, -8.2, 2.9, .1, 1.35, WOOD); p.box(-.9, 1.7, -8.1, .5, .32, .4, DEEP); p.box(-.9, 2.02, -8.1, .6, .12, .16, STEEL); for (let i = 0; i < 3; i++) p.can(.2 + i * .4, 1.7, -8.2, .15, .4, SIX[i + 2], 7);
    // ---- gian 1: bàn nâng, giá đồ, tranh
    for (const s of [-1, 1]) { p.box(LX + s * 1.78, .05, CZ, .9, .14, 1.3, INK); p.box(LX + s * 1.78, .1, CZ, .42, 5.3, .5, SUN, { solid: true }); for (let i = 0; i < 4; i++) p.box(LX + s * 1.78, .5 + i * 1.25, CZ + .02, .44, .3, .52, INK); p.box(LX + s * 1.78, 5.4, CZ, .7, .2, .8, CORAL); } p.solid(LX, CZ, 2.3, 4.3);
    p.at(LX - 2.45, 0, -2.4, .2, q => { q.cyl(0, 0, 0, .3, .1, INK, { seg: 10 }); q.box(0, .1, 0, .14, .9, .14, DARK); q.soft(0, .95, 0, .56, .5, .26, SUN, { b: .06 }); q.cyl(-.12, 1.26, .14, .08, .07, LEAF, { rx: PI / 2, seg: 8, flat: 1 }); q.cyl(.12, 1.26, .14, .08, .07, '#ff4d5e', { rx: PI / 2, seg: 8, flat: 1 }); q.post(0, 0, .25); });
    plate(p, LX, 4.55, -8.75, '#ffe3ad', 'lift'); for (const s of [-1, 1]) { p.box(LX + s * 2, 3.55, -8.7, 1.5, .1, .5, WOOD); for (let i = 0; i < 3; i++) p.box(LX + s * 2 - .45 + i * .45, 3.65, -8.7, .34, .34 + (i % 2) * .16, .34, SIX[(i + (s > 0 ? 3 : 0)) % 6]); p.dot(LX + s * 2, 4.75, -8.8, .55, TYRE, 12); p.dot(LX + s * 2, 4.75, -8.75, .3, SIX[s + 2], 8); }
    // ---- gian 2: giàn rửa xe, cửa cuốn thông ra sân sau
    p.box(WX, 0, -8.86, 3.5, 3.2, .14, CREAM); p.box(WX, 0, -8.82, 3, 2.9, .12, '#26304f', { flat: 1 }); plate(p, WX, 4.55, -8.75, '#c4ecff', 'wash');
    for (const s of [-1, 1]) { p.box(WX + s * 1.72, .05, CZ, .2, .08, 5.4, DARK); p.solid(WX + s * 1.72, CZ, .4, 5.4); p.box(WX + s * 2.1, 3.62, -8.7, 1, .1, .46, '#ffffff'); for (let i = 0; i < 2; i++) { p.can(WX + s * 2.1 - .22 + i * .44, 3.72, -8.7, .15, .4, [PINK, MINT, SUN, VIO][i + (s > 0 ? 2 : 0)], 7); p.box(WX + s * 2.1 - .22 + i * .44, 4.12, -8.7, .1, .14, .1, '#ffffff'); } } p.solid(WX, CZ, 2.3, 4.3); p.disc(WX, CZ + 2.6, .4, DARK, .08, { seg: 12 });
    p.cyl(WX + 2.4, 0, -2.75, .34, .5, BLUE, { r2: .4, seg: 10 }); p.ball(WX + 2.4, .5, -2.75, .3, '#ffffff', { seg: 7, sy: .6 }); p.ball(WX + 2.55, .62, -2.65, .16, '#ffffff', { seg: 6 });
    // ---- gian 3: buồng sơn, bàn xoay, kệ sơn cầu vồng
    p.box(PX, 0, -8.8, 5, 3.3, .1, '#fffaf0'); for (const [x, y, r, c] of [[-2, 2.6, .5, CORAL], [-1.15, 2.05, .32, SUN], [2, 2.4, .55, BLUE], [1.15, 2.2, .3, MINT], [0, 2.75, .42, VIO]]) { p.dot(PX + x, y, -8.7, r, c, 9); for (let i = 0; i < 3; i++) p.dot(PX + x + cos(i * 2.1 + x) * r * 1.15, y + sin(i * 2.1 + x) * r * 1.15, -8.7, r * .24, c, 4); p.wall(PX + x, y - r * 1.6, -8.7, r * .22, r, c); }
    for (const s of [-1, 1]) { p.box(PX + s * 2.6, 0, -7.9, .2, 3.4, .2, INK); p.box(PX + s * 2.48, .5, -7.85, .08, 2.6, .12, '#fff6c9', { flat: 1 }); p.post(PX + s * 2.6, -7.9, .2); } p.box(PX, 3.3, -7.9, 5.4, .2, .24, INK); p.box(PX, 3.24, -7.88, 4.6, .08, .16, '#fff6c9', { flat: 1 });
    p.can(PX, 0, CZ, 2.45, .18, INK, 22); p.disc(PX, CZ, 2.28, '#c9b8f5', .2, { seg: 22 }); p.solid(PX, CZ, 2.3, 4.4); plate(p, PX, 4.55, -8.75, '#e6d8ff', 'paint');
    for (const s of [-1, 1]) for (const y of [3.75, 4.6]) { p.box(PX + s * 2.05, y, -8.72, 1.6, .08, .46, WOOD); for (let i = 0; i < 2 + (y > 4 ? 1 : 0); i++) { const c = PAINT[(i + (s > 0 ? 3 : 0) + (y > 4 ? 2 : 0)) % 7]; p.can(PX + s * 2.05 - (y > 4 ? .5 : .3) + i * (y > 4 ? .5 : .6), y + .08, -8.7, .2, .4, c, 6, '#ffffff'); } }
    // ---- gian 4: xe leo núi mở nắp, kệ ắc quy, cửa sổ, bục cho bé
    p.at(EX, 0, CZ, 0, q => { jeep(q); q.solid(0, 0, 2.4, 4.4); }); plate(p, EX, 4.55, -8.75, '#c9f3df', 'power'); p.soft(EX - 1.75, 0, -3.35, .95, .42, .9, SUN, { b: .06, solid: true }); p.box(EX - 1.75, .4, -3.35, .8, .04, .75, INK);
    for (const s of [-1, 1]) p.window(EX + s * 2.05, 3.6, -8.86, 1.4, 1.7); p.at(12.3, 0, -3.2, 0, q => { q.box(0, 0, 0, 1.1, .8, 2, WOOD); q.box(0, .8, 0, 1.2, .1, 2.1, CREAM); q.solid(0, 0, 1.2, 2.1);  });
    // ---- tường trái: giá lốp, tranh ô tô
    p.box(-12.55, .3, 2.6, .8, .12, 4.6, DARK); p.box(-12.55, 1.75, 2.6, .8, .12, 4.6, DARK); for (const z of [.35, 4.85]) p.box(-12.55, 0, z, .8, 3, .14, INK); p.solid(-12.55, 2.6, .9, 4.8); for (let j = 0; j < 2; j++) for (let i = 0; i < 3; i++) { wheel(p, -12.58, .97 + j * 1.45, 1.25 + i * 1.35, .55, 1, SIX[(i + j * 2) % 6], .44); }
    plate(p, -12.88, 4.6, 2.6, '#ffd9d2', 'tyre', PI / 2);
    p.sign(-12.9, 3, -3.2, svg(`<rect x="2" y="2" width="96" height="96" rx="6" fill="#fffaf0"/>${carI(22)}<path d="M8 66h84" /><path d="M20 76h14M46 76h14M72 76h14" stroke="${SUN}" stroke-width="7"/><circle cx="80" cy="18" r="8" fill="${SUN}"/><path d="M14 22c4-9 14-9 17 0z" fill="#fff"/>`), { w: 2.4, h: 2.4, ry: PI / 2 }); p.box(-12.96, 2.85, -3.2, .08, 2.7, 2.7, WOOD);
    // ---- tường phải: cửa sổ, kệ cúp, cờ đua
    p.window(12.94, 3, -4.6, 2.2, 2.1, -PI / 2); p.box(12.7, 2.55, TZ, .56, .12, 4.9, WOOD); for (const z of [-1.8, 1.8]) p.box(12.78, 2.2, TZ + z, .3, .36, .12, INK); p.wall(12.92, 3.9, TZ, 4.8, .6, '#ffffff', { ry: -PI / 2 }); plate(p, 12.88, 5.6, TZ, '#fff1c4', 'race', -PI / 2);
    for (let i = 0; i < 8; i++) for (let j = 0; j < 2; j++) (i + j) % 2 && p.wall(12.9, 3.9 + j * .3, TZ - 2.1 + i * .6, .6, .3, INK, { ry: -PI / 2 });
    // kệ mũ đua bên phải, cuộn dây hơi bên trái
    p.box(12.7, 2.55, -1.35, .56, .12, 2.5, WOOD); [CORAL, SUN, BLUE].forEach((c, i) => p.at(12.62, 2.67, -2.12 + i * .77, -PI / 2, q => { q.ball(0, .27, 0, .33, c, { seg: 8 }); q.box(0, .2, .2, .44, .17, .14, INK); q.box(0, .56, -.02, .1, .05, .4, '#ffffff'); }));
    p.at(-12.9, 3.3, 6.5, PI / 2, q => { q.dot(0, 0, 0, .8, INK, 14); for (const r of [.68, .52, .36]) q.eye(0, 0, .03, r, .055, CORAL, 14); q.dot(0, 0, .05, .2, SUN, 8); q.box(.62, -1.3, .03, .09, 1.3, .09, CORAL); q.box(.62, -1.55, .03, .15, .28, .15, STEEL); });
    // ---- bàn đường đua: mặt cỏ, làn đường, vòng lộn, khán đài tí hon
    p.soft(TX, .42, TZ, 5.7, .34, 3.1, WOOD, { b: .12 }); p.soft(TX, .66, TZ, 5.5, .12, 2.94, '#7ed06c', { b: .05 }); for (const s of [-1, 1]) for (const t of [-1, 1]) p.box(TX + s * 2.3, 0, TZ + t * 1.05, .26, .5, .26, INK); p.solid(TX, TZ, 5.6, 3.1);
    const T = p.T, oval = (r, w, c, y) => { const h = new T.Shape(), k = new T.Path(); h.absarc(A, 0, r + w, -PI / 2, PI / 2, false); h.absarc(-A, 0, r + w, PI / 2, PI * 1.5, false); k.absarc(A, 0, r - w, -PI / 2, PI / 2, false); k.absarc(-A, 0, r - w, PI / 2, PI * 1.5, false); h.holes.push(k); p.raw(new T.ShapeGeometry(h, 5).rotateX(-PI / 2), TX, y, TZ, 1, 1, 1, c, { flat: 1 }); }; oval(B, .4, '#ffffff', .79); oval(B, .35, '#5b6786', .8);
    { const n = 14, P = [], N = [], I = []; for (let i = 0; i <= n; i++) { const a = i / n * 2 * PI, z = -.1 + .2 * i / n; for (const s of [-1, 1]) { P.push(-sin(a) * (RL + .03), (1 - cos(a)) * (RL + .03) - .03, z + s * .36); N.push(sin(a), cos(a), 0); } if (i < n) { const b = i * 2; I.push(b, b + 1, b + 2, b + 1, b + 3, b + 2, b, b + 2, b + 1, b + 1, b + 2, b + 3); } } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setIndex(I); p.raw(g, TX, .83, TZ - B, 1, 1, 1, CORAL, { flat: 1 }); }
    for (const [x, z, c] of [[-.9, .1, CORAL], [-.4, -.15, SUN], [.1, .12, BLUE], [.6, -.1, VIO]]) { p.cyl(TX + x, .78, TZ + z, .1, .18, c, { r2: .07, seg: 5, open: true }); p.ball(TX + x, 1.04, TZ + z, .1, '#ffdcb8', { seg: 5 }); } p.cone(TX + 1.3, .78, TZ, .22, .6, '#3fa35a', { seg: 7 }); p.cone(TX - 1.5, .78, TZ + .1, .18, .5, '#3fa35a', { seg: 7 });
    for (let i = 0; i < 4; i++) p.slab(TX - .4 + (i % 2) * .16, TZ + B - .26 + i * .17, .15, .16, '#ffffff', .825);
    // ---- đồ thấp phía trước
    for (const [x, z] of [[-3.5, 7.7], [12.2, 7.4]]) { p.box(x, .02, z, .62, .08, .62, INK); p.cone(x, .08, z, .25, .86, '#ff8a3d', { seg: 7 }); p.cyl(x, .34, z, .185, .18, '#ffffff', { r2: .135, seg: 7, open: true }); p.post(x, z, .28); }
    p.at(4.6, 0, 7.6, .25, q => { q.soft(0, 0, 0, 1.5, .62, .8, CORAL, { b: .1 }); q.box(0, .58, 0, 1.55, .1, .85, INK); for (const s of [-1, 1]) q.box(s * .42, .68, 0, .1, .24, .1, INK); q.box(0, .9, 0, .96, .1, .14, STEEL); q.box(0, .32, .41, .24, .24, .05, SUN); q.solid(0, 0, 1.5, .9); });
    p.at(9.6, 0, 7.95, 0, q => { q.box(0, .42, 0, 2.6, .14, .7, BLUE); for (const s of [-1, 1]) { q.box(s * 1.05, 0, 0, .14, .44, .6, INK); q.box(s * .7, .54, 0, .9, .1, .6, SUN); } q.solid(0, 0, 2.6, .8); }); p.post(-11.9, 6.9, .7); flatT(p, -11.9, 0, 6.9, .62);

    // ---- phần cử động
    p.part(LX, .06, CZ, q => { lite(q); S.lift = q; for (const s of [-1, 1]) { q.box(s * 1.42, .14, 0, .5, .16, .5, INK); q.box(s * 1.05, .16, .75, .2, .12, 1.6, SUN); q.box(s * 1.05, .16, -.75, .2, .12, 1.6, SUN); } q.at(0, .04, 0, 0, r => beetle(r)); prune(q, LX, .06, CZ, [[0, 0, 0], [0, 2.95, 0]]); }, g => { S.liftG = g; g.position.y = .06 + (S.up || 0); });
    p.part(WX, .03, CZ, q => { S.kind = 0; S.car = dirty(q, 0); }, g => { S.carG = g; });
    p.part(WX, 0, CZ - 2.75, q => {
      lite(q);
      for (const s of [-1, 1]) { q.box(s * 1.72, .06, 0, .36, 2.86, .62, BLUE); q.box(s * 1.72, .4, .33, .24, 2.1, .04, '#ffffff'); q.box(s * 1.72, 0, 0, .5, .2, .9, INK); } q.soft(0, 2.85, 0, 3.9, .5, .75, BLUE, { b: .1, top: '#8cc4ff' }); for (let i = 0; i < 5; i++) q.dot(-1.2 + i * .6, 3.1, .39, .13, SIX[i], 8); prune(q, WX, 0, CZ - 2.75, [[0, 0, 0], [0, 0, 4.9]]);
      const br = (r, L) => { for (let i = 0; i < 6; i++) r.cyl(0, .02 + i * L / 6, 0, .28, L / 6, i % 2 ? '#ffffff' : [CORAL, SUN, PINK][i / 2], { r2: .36, seg: 6, open: true, flat: 1 }); }; for (const s of [-1, 1]) q.part(s * 1.3, .3, 0, r => br(r, 2.1)); q.part(-1.1, 2.5, 0, r => r.at(0, 0, 0, 0, w => { for (let i = 0; i < 6; i++) w.cyl(i * .366, 0, 0, .28, .366, i % 2 ? '#ffffff' : [MINT, SUN, VIO][i / 2], { rz: -PI / 2, r2: .35, seg: 6, open: true, flat: 1 }); })); S.gate = q;
    }, (g, t, dt) => { S.gateG = g; g.position.z = CZ - 2.75 + (S.gz || 0); S.spin = (S.spin || 0) + dt * (S.fast ? 11 : .7); const b = S.gate.parts; b[0].g.rotation.y = S.spin; b[1].g.rotation.y = -S.spin; b[2].g.rotation.x = S.spin; });
    p.part(RX, 0, RZ, q => { lite(q); S.rims = [CREAM, CREAM, CREAM, CREAM]; q.at(0, 0, 0, PI / 2, r => racer(r)); prune(q, RX, 0, RZ, [[0, 0, 0], [0, .4, 0]]); for (const [x, z] of HUB) q.part(x, .5, z, r => { lite(r); raceWheel(r, CREAM, z > 0 ? 1 : -1); prune(r, RX + x, .5, RZ + z); }); S.race = q; }, g => { S.raceG = g; });
    p.part(PX, .2, CZ, q => { S.col = 1; lite(q); coupe(q, PAINT[1]); noFloor(q); }, g => { S.paintG = g; g.rotation.y = S.turn || 0; });
    p.part(0, 0, 0, q => {
      S.misc = q; q.part(WX, 2.9, -8.72, r => { lite(r); for (let i = 0; i < 9; i++) r.wall(0, -2.88 + i * .32, 0, 3, .32, i % 2 ? '#ffffff' : MINT); r.box(0, -2.88, .08, .7, .1, .08, INK); });
      q.part(EX + .12, .98, CZ + 1.68, r => { lite(r); for (let i = 0; i < 5; i++) r.at(0, 0, 0, 0, w => w.wall(cos(i * 1.257) * .24, sin(i * 1.257) * .24, 0, .24, .22, i % 2 ? '#ffffff' : SUN, { rz: i * 1.257, flat: 1 })); r.dot(0, 0, .02, .1, INK, 6); });
      q.part(EX + 1.3, 2.55, CZ + 1.6, r => { lite(r); for (let i = 0; i < 6; i++) { r.dot(cos(i * PI / 3) * .36, sin(i * PI / 3) * .36, .02 * (i % 2), .4, SIX[i], 3, { rz: i * PI / 3 + PI }); r.dot(cos(i * PI / 3 + .3) * .36, sin(i * PI / 3 + .3) * .36, .03, .2, '#ffffff', 3, { rz: i * PI / 3 + PI + .3 }); } r.dot(0, 0, .06, .13, '#ffffff', 8); });
      q.part(TX, .87, TZ + B, r => noFloor((toyCar(lite(r), '#ff4d5e', SUN), r))); q.part(TX, .87, TZ + B, r => noFloor((toyCar(lite(r), '#3f8cf0', '#ffffff'), r))); q.part(EX - .42, .7, CZ + 1.25, r => battery(lite(r), CORAL)); S.tab = [1, 5, 3]; q.part(12.2, .9, -3.2, r => tabled(lite(r)));
    }, (g, t, dt) => {
      const n = S.misc.parts; S.fanV = (S.fanV || 0) + ((S.on ? (S.blow ? 16 : 5) : .25) - (S.fanV || 0)) * Math.min(1, dt * 1.5); n[1].g.rotation.z -= S.fanV * dt; n[2].g.rotation.z -= S.fanV * dt * .7; if (!S.playing) { S.s1 = (S.s1 == null ? 1 : S.s1) + dt * 1.5 * (K.bend ? .8 : 1); ride(n[4].g, S.s1 - 1.6, -.19); ride(n[3].g, S.s1, .19); }
    });
    p.box(EX + 1.3, 1.05, CZ + 1.5, .06, 1.5, .06, INK); prune(p, 0, 0, 0);
  }
  const HUB = [[1.35, 1], [-1.35, 1], [1.35, -1], [-1.35, -1]];
  function mud(q, half) { const c = ['#8a5a34', '#7a4d2b', '#9b6a40']; for (let i = 0; i < 8; i++) { const s = i % 2 ? 1 : -1, z = (half ? -1 : 1) * (.15 + ((i * 41) % 9) / 9 * 1.85); q.ball(s * 1.02, .5 + ((i * 29) % 13) / 13 * .75, z, .19 + (i % 4) * .05, c[i % 3], { seg: 6, sz: 1.15, sy: .9 }); } if (!half) for (const [x, y, r] of [[-.35, .75, .16], [.3, .95, .2], [0, .62, .13], [.92, .6, .2], [-.95, .9, .17]]) q.dot(x, y, 2.2, r, c[1], 7); for (const s of [-1, 1]) q.ball(s * 1.06, .48, half ? -1.3 : 1.3, .42, c[0], { seg: 7 }); }

  // ---------- đồ dùng chung khi chơi
  const drop = g => { g.traverse(o => o.geometry && o.geometry.dispose()); if (g.parent) g.parent.remove(g); };
  const redo = (g, f) => { while (g.children.length) drop(g.children[0]); const q = lite(new C.Paint()); f(q); const m = q.mesh(); while (m.children.length) g.add(m.children[0]); return q; };
  let glowM = null; const glow = f => { const q = lite(new C.Paint()); f(q); const g = q.mesh(); glowM = glowM || new window.THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: .42, depthWrite: false, side: 2 }); g.children[0].material = glowM; return g; };
  const X = () => C.rooms.r_garage.x, wait = (m, ms) => m.tween(ms, () => {}), talk = (m, v, e) => { const p = m.say(both(v, e)); p.catch(() => {}); return p; }, all = Promise.all.bind(Promise);
  const shot = (m, x, z, y, yaw, dist, pitch) => m.shot({ x: X() + x, z: C.rooms.r_garage.z + z, y, yaw, dist, pitch });
  const tone = (l, m) => l.forEach(([ms, ...a]) => { const id = setTimeout(() => G.BK.note(...a), ms); m.clean(() => clearTimeout(id)); });
  const zip = () => { G.BK.note(170, .3, 'sawtooth', .07, 420); G.BK.noise(.25, 2600, .07); };
  // trả đồ về chỗ cũ khi thoát: m.tween còn chạy thêm một hình sau khi thoát, nên trả lại lần nữa ở cuối hình kế tiếp
  const tidy = (m, f) => m.clean(() => { f(); const k = () => { C.W.ticks.delete(k); f(); }; C.W.ticks.add(k); });
  // con rối: điều khiển hình của bé trong cảnh (toạ độ trong phòng); thoát giữa chừng thì tự trả lại
  function puppet(m, a, x, z, yaw) {
    const o = ox => ox - X(), d = { x: o(x), y: 0, z: z - C.rooms.r_garage.z, yaw, anim: 'idle', arm: null, lean: 0 }; let cur = yaw; const root = a.root, bits = [];
    const tick = (t, dt) => { let e = (d.yaw - cur) % (2 * PI); if (e > PI) e -= 2 * PI; if (e < -PI) e += 2 * PI; cur += e * Math.min(1, dt * 12); root.position.set(X() + d.x, .14 + d.y, C.rooms.r_garage.z + d.z); root.rotation.set(d.lean, cur, 0); a.pose(d.anim, t); if (d.arm) d.arm(a.rig, t); };
    d.off = () => { C.W.ticks.delete(tick); root.rotation.set(0, 0, 0); bits.forEach(drop); bits.length = 0; }; C.W.ticks.add(tick); m.clean(d.off);
    d.hold = f => { bits.splice(0).forEach(drop); if (!f) return; const q = lite(new C.Paint()); f(q); const g = q.mesh(); g.position.set(0, -.62, .08); a.rig.armR.add(g); bits.push(g); };
    d.to = async (tx, tz, ms, o2 = {}) => { const x0 = d.x, z0 = d.z, L = Math.hypot(tx - x0, tz - z0), was = d.anim; if (o2.yaw == null && L > .05) d.yaw = Math.atan2(tx - x0, tz - z0); else if (o2.yaw != null) d.yaw = o2.yaw; d.anim = o2.anim || (ms && L / ms > .0055 ? 'run' : 'walk'); await m.tween(ms || Math.max(250, L * 190), u => { d.x = mix(x0, tx, u); d.z = mix(z0, tz, u); }); d.anim = o2.anim ? was : 'idle'; };
    d.hop = async (tx, ty, tz, ms = 500, h = 1) => { const x0 = d.x, y0 = d.y, z0 = d.z; G.sfx('pop'); await m.tween(ms, u => { d.x = mix(x0, tx, u); d.z = mix(z0, tz, u); d.y = mix(y0, ty, u) + sin(u * PI) * h; }); };
    return d;
  }
  // mở màn: bé đi tới chỗ, khoá, đặt em đứng xem
  async function start(m, y, pal) { m.freeze(true); if (pal) C.pal.spot = { x: X() + pal[0], z: C.rooms.r_garage.z + pal[1] }; await m.walk(y.x, y.z); m.clean(() => { C.pal.anim = null; C.rooms.r_garage.folk.forEach(f => { f.anim = null; }); }); return puppet(m, C.hero.a, C.player.x, C.player.z, C.player.yaw); }
  const joy = (m, d, ms = 1300) => { d.anim = 'cheer'; C.pal.anim = 'cheer'; C.rooms.r_garage.folk.forEach(f => { f.anim = 'cheer'; }); return m.tween(ms, () => {}).then(() => { d.anim = 'idle'; C.pal.anim = null; C.rooms.r_garage.folk.forEach(f => { f.anim = null; }); }); };
  const back = async (y, d) => { d.arm = null; d.hold(null); await d.to(y.x - X(), y.z - C.rooms.r_garage.z, 0); C.player.yaw = d.yaw; };
  const prop = (m, f, x, y, z, o) => { const r = m.prop(q => f(lite(q)), X() + x, y, C.rooms.r_garage.z + z, { shadow: false, ...o }), go = r.move; r.move = (a, b, c, ...k) => go(X() + a, b, C.rooms.r_garage.z + c, ...k); return r; };   // toạ độ trong phòng, kể cả khi move
  // bầy hạt: n vật nhỏ, step(g, i, giây) mỗi hình
  const swarm = (m, n, f, step) => { const L = Array.from({ length: n }, (_, i) => prop(m, q => f(q, i), 0, -5, 0)), t0 = C.now, tick = t => { for (let i = 0; i < n; i++) step(L[i].g, i, t - t0); }; C.W.ticks.add(tick); const end = () => { C.W.ticks.delete(tick); L.forEach(r => r.remove()); }; m.clean(() => C.W.ticks.delete(tick)); return end; };
  const wrench = q => { q.box(0, -.1, .3, .1, .1, .7, CORAL); q.box(0, -.1, .72, .1, .1, .3, STEEL); q.ring(0, -.05, .95, .12, .05, STEEL, { seg: 8, rx: PI / 2 }); };
  const work = (r, t) => { r.armR.rotation.x = -1.7 + sin(t * 13) * .35; r.armL.rotation.x = -1.2; };
  const L = { V: {}, E: {} }, line = (id, v, e) => { L.V[id] = v; L.E[id] = e.map(EN); return () => [...L.V[id], ...L.E[id]]; };

  C.room({
    id: 'r_garage', block: 'garage', door: [6.7, -3.4], icon: '🔧', name: 'Xưởng sửa xe', size: [26, 18], high: 7.5, wall: '#ffeccb', floor: '#c3cbd9', plank: '#b3bccd', bg: '#ffe0b8', build,
    people: [
      { at: [-6.55, -3.1], face: .3, look: { kind: 'bear', color: '#b07a4c', top: '#ff9f43', bottom: DEEP, hat: 'cap', hatColor: CORAL, belly: '#ffe6c4', s: 1.1, extraBody(p) { p.soft(0, .5, .3, .8, .55, .36, DEEP, { b: .1 }); for (const s of [-1, 1]) p.box(s * .26, 1, .4, .12, .5, .08, DEEP, { rx: -.3 }); p.box(0, .72, .5, .3, .2, .06, '#6d9fec'); p.box(.05, .84, .52, .07, .3, .05, STEEL); p.box(.05, 1.1, .52, .2, .1, .07, INK); } } },
      { at: [6.55, -3.7], face: -.3, look: { kind: 'cat', color: '#f4ece6', top: VIO, bottom: '#7a5cf0', hat: 'cap', hatColor: MINT, s: .98, apron: '#fffaf0', extraBody(p) { for (const [x, y, c] of [[-.2, .7, CORAL], [.15, .85, SUN], [.05, .62, BLUE], [-.1, 1.05, LEAF]]) p.ball(x, y, .49, .07, c, { seg: 6, sz: .4 }); p.at(.62, .72, .1, 0, q => { q.cyl(0, 0, 0, .17, .3, STEEL, { seg: 9 }); q.cyl(0, .24, 0, .175, .1, CORAL, { seg: 9 }); }); } } },
    ],
    spots: [
      // 1) bàn nâng: xe lên cao, bé xuống dưới vặn ốc, đèn gầm sáng và sáng mãi
      { id: 'nang', at: [LX, -1.7], icon: '🔩', name: 'Bàn nâng xe', h: 3.4, lines: line('nang', ['Bác gấu cùng con nâng xe, khoá chắc rồi mới vào nhé!', 'Vặn theo chiều kim đồng hồ thì ốc chặt lại.', 'Đèn gầm sáng rồi, đẹp chưa kìa!'], ['Wait! Bear locks it first.', 'Turn the bolts tight!', 'Look! Pretty lights!']),
        async run(m, y) {
          const d = await start(m, y, [LX + 2.2, -1.9]), v = L.V.nang, e = L.E.nang; S.up = 0; tidy(m, () => { S.up = 0; if (S.neonG) S.neonG.visible = S.stripG.visible = true; }); shot(m, LX + .3, -3.6, 2.2, .42, 12, .2);
          await d.to(LX - 1.95, -1.75, 700); d.yaw = -2.4; d.arm = r => { r.armR.rotation.x = -1.5; }; await wait(m, 350); G.sfx('tap'); d.arm = null; const pd = puppet(m, C.pal.a, C.pal.x, C.pal.z, PI); m.clean(() => { C.pal.x = X() + LX + 2.2; C.pal.z = C.rooms.r_garage.z - 1.9; });
          const bear = C.rooms.r_garage.folk[0]; bear.anim = 'cheer'; const t1 = talk(m, v[0], 'Wait! Bear locks it first.'); for (let i = 0; i < 5; i++) tone([[i * 480, 90 + i * 14, .5, 'sawtooth', .05, 110 + i * 14]], m); await m.tween(2600, u => { S.up = u * 2.95; }); bear.anim = null;
          // xe dừng hẳn: hai chân đỡ dựng dưới gầm, khoá "cạch" rồi hai bé mới vào
          const legs = [-1, 1].map(s => prop(m, q => { q.cyl(0, 0, 0, .34, .1, INK, { seg: 8 }); q.cyl(0, .1, 0, .13, 1.5, CORAL, { seg: 7, open: true }); q.cyl(0, 1.5, 0, .085, 1.55, STEEL, { seg: 6, open: true }); q.box(0, 1.42, 0, .36, .16, .3, SUN); q.box(0, 3.04, 0, .46, .12, .46, INK); q.dot(0, 1.5, .16, .07, LEAF, 7); }, LX + s * .95, 0, CZ - 1.3)); await m.tween(600, u => legs.forEach(q => q.g.scale.set(1, .001 + u * .999, 1))); tone([[0, 260, .1, 'square', .08], [140, 390, .16, 'square', .08]], m); await t1;
          const n = 3 + rnd(2), order = [[-.62, 1], [.62, .35], [-.62, -.45], [.62, -1]].sort(() => Math.random() - .5).slice(0, n), NE = ['#3fe0c0', '#a06bff', '#ff6fb0', '#3f9bff', '#6fe04a'], c = NE[S.neon = other(5, S.neon)];
          const bolts = order.map(([x, z]) => prop(m, q => { q.cyl(0, 0, 0, .22, .16, SUN, { seg: 6, flat: 1 }); q.cyl(0, .14, 0, .09, .42, STEEL, { seg: 7 }); q.box(0, -.02, 0, .3, .03, .07, INK); }, LX + x, 2.6, CZ + z));
          shot(m, LX + .1, CZ + .5, 2.45, -.16, 7.4, -.1); pd.to(LX + 1.02, -4, 900).then(() => { pd.yaw = -.5; pd.anim = 'cheer'; }).catch(() => {}); d.hold(q => { q.box(0, -.1, .1, .09, .5, .09, CORAL); q.box(0, -.55, .1, .1, .5, .1, STEEL); q.cyl(0, -.7, .1, .14, .2, INK, { seg: 6 }); }); const t2 = talk(m, v[1], 'Turn the bolts tight!');
          for (let i = 0; i < n; i++) {
            const [x, z] = order[i], b = bolts[i]; await d.to(LX + x + (x < 0 ? .5 : -.5), CZ + z + .1, 520); d.yaw = -.16; d.arm = (r, t) => { r.armR.rotation.x = -2.95; r.armR.rotation.z = -.55 + sin(t * 16) * .16; r.armL.rotation.x = -2.6; r.armL.rotation.z = .4; };
            zip(); await m.tween(750, u => { b.g.rotation.y = u * 9; b.g.position.y = 2.74 + u * .34; }); G.BK.note(880 + i * 120, .12, 'square', .07); d.arm = null;
          }
          await t2; d.hold(null); await d.to(LX - .4, -2.9, 600); d.yaw = -.16;
          if (S.neonG) drop(S.neonG); S.neonG = glow(q => { q.slab(LX, CZ, 2.7, 4.6, c, .1); q.slab(LX, CZ, 3.3, 5.3, c, .085); }); if (S.stripG) drop(S.stripG); { const q = new C.Paint(); for (const s of [-1, 1]) q.box(s * .86, .06, 0, .16, .16, 3.2, c, { flat: 1 }); for (const z of [1.62, .55, -.55, -1.62]) q.box(0, .06, z, 1.88, .16, .16, c, { flat: 1 }); S.stripG = q.mesh(); } S.liftG.add(S.stripG); C.rooms.r_garage.g.add(S.neonG); bolts.forEach(b => b.remove());
          G.sfx('star'); const t3 = talk(m, v[2], 'Look! Pretty lights!'); await m.tween(900, u => { const k = Math.floor(u * 6) % 2 === 0 && u < .95; S.neonG.visible = S.stripG.visible = !k; }); S.neonG.visible = S.stripG.visible = true; await joy(m, d, 1200); await t3;
          shot(m, LX + .3, -3.6, 2, .42, 11.5, .2); pd.anim = 'idle'; await all([pd.to(LX + 2.2, -1.9, 800), d.to(LX - .6, -1.5, 500)]); pd.yaw = -2.6; d.yaw = PI; await m.tween(300, u => legs.forEach(q => q.g.scale.set(1, 1.001 - u, 1))); legs.forEach(q => q.remove()); await m.tween(1700, u => { S.up = (1 - u) * 2.95; }); G.BK.note(120, .25, 'sine', .2, 70); tone([[0, 440, .14, 'square', .07], [180, 440, .24, 'square', .07]], m); await wait(m, 250); pd.off(); await back(y, d);
        } },
      // 2) rửa xe: cọ xà phòng, giàn chổi quay chạy qua, xe sạch bóng; lần sau xe khác lấm bùn vào
      { id: 'rua', at: [WX, -1.7], icon: '🧽', name: 'Rửa xe', h: 3.4, lines: line('rua', ['Xe lấm bùn hết rồi, mình tắm cho xe nhé!', 'Xà phòng làm bùn trôi ra dễ hơn đấy.', 'Sạch bóng loáng, soi gương được luôn!'], ['This car is so muddy!', 'Scrub, scrub, scrub!', 'So clean and shiny!']),
        async run(m, y) {
          const d = await start(m, y, [WX - 2.75, -1.5]), v = L.V.rua, e = L.E.rua, door = S.misc.parts[0].g, cg = S.carG; tidy(m, () => { door.scale.y = 1; cg.position.z = CZ; cg.position.y = .03; S.gz = 0; S.fast = false; }); shot(m, WX + .2, -4, 1.7, .36, 11.5, .3); d.yaw = PI;
          if (S.clean) {                                                // xe sạch lùi ra cửa sau, xe khác vào
            G.BK.noise(.7, 300, .15); await m.tween(700, u => { door.scale.y = 1 - u * .93; }); tone([[0, 620, .12, 'square', .05], [260, 620, .12, 'square', .05]], m); await m.tween(1200, u => { cg.position.z = CZ - u * 7; });
            S.kind = other(3, S.kind); S.car = redo(cg, q => dirty(q, S.kind)); S.clean = false; await m.tween(1200, u => { cg.position.z = CZ - 7 + u * 7; cg.position.y = .03 + Math.abs(sin(u * 14)) * .05; }); G.BK.noise(.6, 300, .15); await m.tween(500, u => { door.scale.y = .07 + u * .93; });
          }
          S.car.parts.forEach(a => { a.g.visible = true; a.g.scale.setScalar(1); }); const M = S.car.parts.map(a => a.g), W3 = [2.0, 2.05, 2.1][S.kind], c = ['#ffffff', '#ffe3f0', '#dff4ff', '#fff6d0'][S.foam = other(4, S.foam)], t1 = talk(m, v[0], 'This car is so muddy!');
          // bọt: sáu cụm, mọc dần theo tay bé cọ
          const foam = Array.from({ length: 6 }, (_, k) => prop(m, q => { for (let i = 0; i < 13; i++) { const a = (i * 7 % 13) / 13, s = i % 2 ? 1 : -1; q.ball(s * (i % 3 ? 1.02 : .3 + a * .5), i % 3 ? .35 + a * 1.1 : (k < 2 ? 1.05 : W3 - .05), (a - .5) * .72, .17 + (i % 4) * .055, i % 4 === 1 ? '#ffffff' : c, { seg: 7, flat: 1 }); } if (!k) for (let i = 0; i < 6; i++) q.ball(-.75 + i * .3, .5 + (i % 3) * .22, .42, .2, c, { seg: 7, flat: 1 }); }, WX, .03, CZ + 1.75 - k * .7)); foam.forEach(f => f.g.scale.setScalar(.001));
          d.hold(q => { q.soft(0, -.12, .12, .4, .22, .3, SUN, { b: .06 }); q.ball(.1, .1, .15, .12, '#ffffff', { seg: 6 }); q.ball(-.1, .12, .1, .1, '#ffffff', { seg: 6 }); }); d.arm = (r, t) => { r.armR.rotation.x = -1.6 + sin(t * 11) * .5; r.armR.rotation.z = -.2 + cos(t * 11) * .4; r.armL.rotation.x = -.9; };
          await d.to(WX + .75, -2.75, 450); d.yaw = PI; const grow = k => m.tween(480, u => foam[k].g.scale.setScalar(.001 + u + sin(u * PI) * .18));
          for (let k = 0; k < 6; k++) { G.BK.noise(.16, 1500 + k * 200, .1); G.BK.note(420 + k * 60, .09, 'sine', .07, 640 + k * 60); const g1 = grow(k); if (k === 0) await g1; else if (k < 3) await all([g1, d.to(WX + (k === 1 ? 1.95 : 2.05), -2.75 - (k - 1) * 1.1, 520, { anim: 'walk' }).then(() => { d.yaw = -PI / 2; })]); else await all([g1, d.to(WX + 2.05, -3.95 - (k - 2) * .62, 420).then(() => { d.yaw = -PI / 2; })]); if (k === 2) talk(m, v[1], 'Scrub, scrub, scrub!'); }
          await t1; d.hold(null); d.arm = null; await d.to(WX + 2.45, -1.9, 800); d.yaw = -2.4; shot(m, WX, -4.4, 1.9, .3, 11.5, .26);
          const wet = swarm(m, 22, (q, i) => { q.ball(0, 0, 0, .09 + (i % 3) * .03, i % 2 ? '#7fd0ff' : '#dff6ff', { seg: 5, sy: 1.6, flat: 1 }); }, (g, i, t) => { const u = (t * 1.5 + i * .37) % 1; g.position.set(X() + WX - 1.25 + ((i * 7) % 22) / 21 * 2.5, 2.7 - u * u * 2.6, C.rooms.r_garage.z + CZ - 2.75 + S.gz + ((i % 5) - 2) * .12); });
          S.fast = true; for (let i = 0; i < 3; i++) tone([[i * 900, 130, .9, 'triangle', .07, 160]], m); G.BK.noise(2.4, 900, .16); d.anim = 'cheer';
          await m.tween(2600, u => { S.gz = u * 4.9; const f = -2.75 + S.gz; foam.forEach((q, k) => q.g.scale.setScalar(Math.max(.001, f > 1.75 - k * .7 ? 1 - Math.min(1, (f - 1.75 + k * .7) / .5) * .72 : 1))); M[1].scale.setScalar(f > -1.2 ? Math.max(.001, .999 - Math.min(1, (f + 1.2) / 1.2)) : 1); });
          M[1].visible = false; d.anim = 'idle'; G.BK.noise(2, 2200, .14); await m.tween(2200, u => { S.gz = (1 - u) * 4.9; foam.forEach(q => q.g.scale.setScalar(Math.max(.001, .28 * (1 - u * 2.2)))); M[0].scale.setScalar(Math.max(.001, 1 - u * 2)); }); M[0].visible = false; S.fast = false; wet(); S.clean = true;
          // lấp lánh
          swarm(m, 7, q => { star5(q, 0, 0, 0, .3, '#fffbe0'); star5(q, 0, 0, .03, .18, SUN); }, (g, i, t) => { const u = (t * .9 + i * .21) % 1; g.position.set(X() + WX + [-.95, .8, .1, -.6, 1.05, .5, -1.1][i], .8 + ((i * 5) % 7) * .24, C.rooms.r_garage.z + CZ + [2.2, 2.2, 2.25, 1.6, .9, 1.7, .4][i]); g.scale.setScalar(.001 + sin(u * PI)); g.rotation.z = t; });
          G.sfx('win'); shot(m, WX, -4, 1.5, .3, 9.5, .22); const t3 = talk(m, v[2], 'So clean and shiny!'); d.yaw = .3; await all([t3, joy(m, d, 1300), m.tween(900, u => { cg.position.y = .03 + Math.abs(sin(u * PI * 3)) * .18 * (1 - u); })]); cg.position.y = .03; await back(y, d);
        } },
      // 3) thay lốp xe đua: tháo bánh xẹp, lăn bánh mới, nhảy lên bơm; mâm màu giữ lại
      { id: 'lop', at: [-4.7, 4.3], icon: '🏎️', name: 'Thay lốp xe đua', h: 3, lines: line('lop', ['Lốp này xì hơi rồi, mình thay lốp mới nhé!', 'Trong lốp toàn là không khí, bơm căng lên nào!', 'Xe nhún tưng tưng, êm quá!'], ['This tire is flat.', 'Pump, pump, pump!', 'Bouncy! A new tire!']),
        async run(m, y) {
          const d = await start(m, y, S.hub === 0 ? [-5.5, 1.2] : [-2.4, 1.4]), v = L.V.lop, e = L.E.lop, k = S.hub = S.hub == null ? 0 : 1 - S.hub, g = S.raceG, w = S.race.parts[k].g, [hx, hz] = HUB[k], wx = RX + hx, wz = RZ + hz, sd = hx > 0 ? 1 : -1, c = SIX[S.rim = other(6, S.rim)];
          const rest = () => { g.position.set(RX, 0, RZ); g.rotation.set(0, 0, 0); w.position.set(hx, .5, hz); w.scale.set(1, 1, 1); w.rotation.z = 0; w.visible = true; }; tidy(m, rest); shot(m, wx + .5, wz - .3, 1, sd > 0 ? -.24 : -.06, 8.4, .34);
          const t1 = talk(m, v[0], 'This tire is flat.'); G.BK.noise(1.1, 3200, .12); const flat = d.to(wx + 1.15, wz + 1, 900); await m.tween(1100, u => { w.scale.y = 1 - u * .42; w.scale.x = 1 + u * .14; w.position.y = .5 - u * .2; g.rotation.x = u * .05; g.rotation.z = -sd * u * .035; }); await flat; d.yaw = -2.4;
          // kích xe
          const jack = prop(m, q => { q.box(0, 0, 0, .7, .1, .5, INK); q.box(0, .1, 0, .16, .3, .16, SUN); q.box(0, .36, 0, .5, .08, .3, CORAL); }, wx - sd * .85, 0, wz - .35); for (let i = 0; i < 3; i++) tone([[i * 260, 240 + i * 60, .14, 'square', .06]], m); await m.tween(800, u => { g.position.y = u * .3; g.rotation.x = .05 * (1 - u) - u * .06; g.rotation.z = -sd * .035 * (1 - u); jack.g.scale.y = 1 + u * .5; }); await t1;
          d.hold(wrench); d.arm = work; await d.to(wx + .8, wz + .85, 250, { yaw: -2.4 }); zip(); await wait(m, 550); zip(); await wait(m, 500); d.hold(null); d.arm = null;
          // bánh cũ lăn ra chồng lốp
          const old = prop(m, q => raceWheel(q, S.rims[k]), wx, .4, wz + .2); old.g.scale.set(1.1, .62, 1); w.visible = false; d.arm = r => { r.armR.rotation.x = r.armL.rotation.x = -1.5; }; G.sfx('pop'); await old.move(wx, .3, wz + .95, 350, .1); d.arm = null; const roll = all([old.move(-11.9, .75, 6.9, 1000, .9), m.tween(1000, u => { old.g.rotation.z = u * 9; })]); d.yaw = -1.2; await roll; old.remove();
          // bánh mới: bác gấu lăn tới, bé đẩy vào
          const nw = prop(m, q => raceWheel(q, c), -5.4, .32, -1.6), f = C.rooms.r_garage.folk[0]; f.anim = 'cheer'; nw.g.scale.setScalar(.8); G.BK.note(300, .5, 'sine', .1, 200); shot(m, wx + 1.4, wz - .6, 1.1, -.1, 10.5, .4);
          const turn = u => { nw.g.rotation.y = .5; nw.g.rotation.z = -u * 12; }; await all([m.tween(1100, turn), nw.move(-3.6, .32, 4.9, 1100, .3), d.to(-2.75, 4.95, 1100)]); f.anim = null; d.yaw = -PI / 2; d.arm = r => { r.armR.rotation.x = r.armL.rotation.x = -1.45; }; nw.g.rotation.y = 0;
          const run = Math.max(900, (d.x - wx) * 230), x1 = nw.g.position.x - X(); await all([d.to(wx + .95, wz + .95, run), nw.move(wx, .32, wz + .85, run), m.tween(run, u => { nw.g.rotation.z = u * (x1 - wx) / .45; })]); d.yaw = -2.3; shot(m, wx + .5, wz - .3, 1, sd > 0 ? -.24 : -.06, 8, .32);
          S.rims[k] = c; S.race.parts[k].q = redo(w, q => raceWheel(q, c)); w.scale.setScalar(.8); w.rotation.z = 0; await nw.move(wx, .5, wz + .1, 380, .15); nw.remove(); w.visible = true; w.position.set(hx, .46, hz); d.hold(wrench); d.arm = work; zip(); await wait(m, 600); zip(); await wait(m, 450); d.hold(null); d.arm = null;
          // bơm: bé nhảy lên bơm chân, mỗi cú nhảy lốp to thêm
          const px = wx + 1.35, pz = wz + 1.15, pump = prop(m, q => { q.box(0, 0, 0, .8, .1, .6, INK); q.soft(0, .1, 0, .6, .4, .45, SUN, { b: .1 }); q.box(0, .46, 0, .7, .1, .55, CORAL); }, px, 0, pz), hose = prop(m, q => { for (let i = 0; i < 8; i++) { const u = i / 7; q.ball(mix(px - .3, wx + .1, u), .12 + u * u * .3, mix(pz - .1, wz + .2, u), .06, INK, { seg: 5 }); } }, 0, 0, 0); const t2 = talk(m, v[1], 'Pump, pump, pump!'); await d.hop(px, .56, pz, 420, .8); d.yaw = -2.2;
          for (let i = 0; i < 4; i++) { await m.tween(330, u => { d.y = .56 + sin(u * PI) * .75; pump.g.scale.y = 1; }); G.BK.noise(.3, 1100 + i * 260, .16); G.BK.note(200 + i * 70, .22, 'sine', .12, 260 + i * 90); await m.tween(210, u => { const q = sin(u * PI); pump.g.scale.y = 1 - q * .4; d.y = .56 - q * .2; w.scale.setScalar(.8 + (i + u) * .05 + q * .04); }); } w.scale.setScalar(1); await t2; hose.remove(); await d.hop(px + .1, 0, pz + .1, 350, .5); pump.remove();
          G.BK.note(330, .3, 'sine', .12, 150); await m.tween(420, u => { g.position.y = .3 * (1 - u); g.rotation.x = -.06 * (1 - u); w.position.y = mix(.46, .5, u); }); jack.remove(); const t3 = talk(m, v[2], 'Bouncy! A new tire!'); G.sfx('star'); d.yaw = -.2; d.anim = 'cheer'; C.pal.anim = 'cheer';
          await m.tween(1700, u => { const q = Math.abs(sin(u * u * PI * 5)) * .42 * (1 - u); g.position.y = q; g.rotation.z = sin(u * 16) * .05 * (1 - u); }); d.anim = 'idle'; C.pal.anim = null; await t3; await back(y, d);
        } },
      // 4) sơn xe: màu lan theo tay bé, dán hình, bàn xoay một vòng; màu và hình giữ lại
      { id: 'son', at: [PX, -1.7], icon: '🎨', name: 'Sơn xe', h: 3.4, lines: () => { const v = ['Con phun sơn thật đều tay nhé!', 'Lớp sơn giữ cho xe khỏi bị gỉ đấy.']; return [...v, ...DECOR.map(a => a.v), EN('Spray the paint!'), EN('What a new color!'), ...DECOR.map(a => EN(a.e))]; },
        async run(m, y) {
          const d = await start(m, y, [PX - 3.2, -3.5]), g = S.paintG, c = S.col = other(7, S.col), dk = S.dec = other(4, S.dec), col = PAINT[c]; S.turn = 0; tidy(m, () => { S.turn = 0; g.position.y = .2; }); if (S.decG) { drop(S.decG); S.decG = null; } shot(m, PX, -4.6, 1.6, -.36, 10.5, .3);
          const at = g.children[0].geometry.attributes, C0 = at.color, Z = at.position, from = C0.array.slice(), q2 = new C.Paint(); lite(q2); coupe(q2, col); noFloor(q2); const to = q2.K, set = f => { const a = C0.array; for (let i = 0, n = Z.count; i < n; i++) { const w = clamp((Z.getZ(i) - f) / .45, 0, 1); for (let j = i * 3; j < i * 3 + 3; j++) a[j] = from[j] + (to[j] - from[j]) * w; } C0.needsUpdate = true; }; tidy(m, () => set(-9));
          d.hold(q => { q.cyl(0, -.12, .1, .1, .3, col, { seg: 8 }); q.box(0, -.02, .28, .12, .12, .46, STEEL); q.cyl(0, .04, .5, .07, .12, INK, { rx: PI / 2, seg: 7 }); q.cyl(0, .08, .2, .13, .24, col, { seg: 8 }); }); d.arm = (r, t) => { r.armR.rotation.x = -1.5 + sin(t * 7) * .3; r.armR.rotation.z = -.1 + sin(t * 4.6) * .3; };
          let on = true; const cx = X() + PX, stop = swarm(m, 26, (q, i) => q.ball(0, 0, 0, .13 + (i % 4) * .05, i % 5 ? col : '#ffffff', { seg: 6, flat: 1 }), (p, i, t) => { const u = (t * 1.7 + i / 26 * 3) % 1, a = d.yaw + ((i * 13) % 26 / 26 - .5) * 1; if (!on) { p.scale.setScalar(.001); return; } p.position.set(X() + d.x + sin(a) * (.8 + u * 1.15) + cos(d.yaw) * -.35, .95 + ((i * 7) % 9 / 9 - .3) * u * 1.4, C.rooms.r_garage.z + d.z + cos(a) * (.8 + u * 1.15) + sin(d.yaw) * .35); p.scale.setScalar(.4 + sin(u * PI) * 1.2); });
          const t1 = talk(m, 'Con phun sơn thật đều tay nhé!', 'Spray the paint!'), hiss = n => { for (let i = 0; i < n; i++) { const id = setTimeout(() => G.BK.noise(.55, 3600 + (i % 2) * 700, .09), i * 480); m.clean(() => clearTimeout(id)); } }; hiss(12);
          await d.to(PX - .9, -2.35, 420); d.yaw = PI; await all([d.to(PX + .9, -2.35, 1500, { yaw: PI }), m.tween(1500, u => set(2.4 - u * .9))]); await t1; const t2 = talk(m, 'Lớp sơn giữ cho xe khỏi bị gỉ đấy.', 'What a new color!');
          await d.to(PX + 2.1, -3.2, 450); d.yaw = -PI / 2; await all([d.to(PX + 2.15, -6.9, 2700, { yaw: -PI / 2 }), m.tween(2700, u => set(1.5 - u * 4.3))]); set(-9); on = false; stop(); d.hold(null); d.arm = null; await t2;
          await d.to(PX + 1.9, -2.15, 900); d.yaw = -2.6; { const q = lite(new C.Paint()); DECOR[dk].b(q, c); S.decG = q.mesh(); g.add(S.decG); } G.sfx('star'); const t3 = talk(m, DECOR[dk].v, DECOR[dk].e); S.decG.scale.setScalar(1);
          d.yaw = -.36; C.pal.anim = 'cheer'; d.anim = 'cheer'; G.BK.note(220, 1.4, 'triangle', .06, 440); await m.tween(3000, u => { S.turn = u * 2 * PI; g.position.y = .2 + (u < .15 ? sin(u / .15 * PI) * .25 : 0); }); S.turn = 0; G.sfx('win'); await t3; d.anim = 'idle'; C.pal.anim = null; await back(y, d);
        } },
      // 5) nắp máy: lắp ắc quy, đèn sáng, quạt và chong chóng quay, còi mỗi lần một tiếng
      { id: 'may', at: [EX + .1, -1.6], icon: '🔋', name: 'Lắp ắc quy', h: 3.4, lines: line('may', ['Ắc quy cho xe điện để đèn sáng lên.', 'Quạt quay vù vù cho máy đỡ nóng.', 'Con bấm thử xem còi kêu thế nào!'], ['Put in the battery.', 'The fan goes round!', 'Push the horn!']),
        async run(m, y) {
          const d = await start(m, y, [EX + 2.35, -1.5]), v = L.V.may, e = L.E.may, n = S.misc.parts, slot = n[5].g, bx = EX - .42, by = .7, bz = CZ + 1.25, tk0 = S.bat = other(3, S.bat), tz0 = -3.82 + tk0 * .62, c = SIX[S.tab[tk0]], was = S.bc || 0, table = h => redo(n[6].g, q => tabled(q, h)); m.clean(() => table()); tidy(m, () => { slot.visible = true; S.on = true; lamp(true); S.blow = false; }); shot(m, EX + .1, -4, 1.5, -.42, 9, .42);
          const lamp = o => { if (!S.beam) { S.beam = glow(q => { for (const s of [-1, 1]) { q.cyl(EX + s * .7, .78, CZ + 2.18, .2, 2, '#ffe98a', { rx: PI / 2 + .1, r2: .62, seg: 12, open: true, flat: 1 }); q.cyl(EX + s * .7, .78, CZ + 2.16, .27, .03, '#fff3a0', { rx: PI / 2, seg: 14, flat: 1 }); } }); C.rooms.r_garage.g.add(S.beam); } S.beam.visible = o; };
          lamp(false); S.on = false; const t1 = talk(m, v[0], 'Put in the battery.'); slot.visible = false; const old = prop(m, q => battery(q, SIX[was]), bx, by - .14, bz);
          // lấy ắc quy mới ở bàn, đội về
          const nw = prop(m, q => battery(q, c), 12.2, .78, tz0); table(tk0); nw.g.scale.setScalar(1.25); G.sfx('pop'); await d.to(EX + .75, -1.7, 700); d.yaw = 2.2; d.arm = r => { r.armR.rotation.x = r.armL.rotation.x = -2.7; };
          const load = u => { nw.g.position.set(X() + d.x, .14 + d.y + top, C.rooms.r_garage.z + d.z); }, top = C.hero.a.height + .08; await nw.move(d.x, top, d.z, 550, 1.2); old.move(12.2, .76, tz0, 900, 2).catch(() => {}); let hold = true; const tk = () => { if (hold) load(); }; C.W.ticks.add(tk); m.clean(() => C.W.ticks.delete(tk));
          await d.to(EX - 1.75, -2.2, 1100); await d.hop(EX - 1.75, .44, -3.35, 450, .7); d.yaw = 1.9; await t1; hold = false; nw.x = nw.g.position.x; nw.z = nw.g.position.z; nw.y0 = nw.g.position.y; d.arm = r => { r.armR.rotation.x = r.armL.rotation.x = -1.5; }; await all([nw.move(bx, by - .14, bz, 700, .9), m.tween(700, u => nw.g.scale.setScalar(1.25 - u * .25))]); G.BK.note(140, .2, 'square', .1, 90); zip(); S.bc = SIX.indexOf(c); S.tab[tk0] = was; redo(slot, q => battery(q, c)); slot.visible = true; nw.remove();
          const spark = swarm(m, 6, q => star5(q, 0, 0, 0, .16, SUN), (g, i, t) => { const u = Math.min(1, t * 1.3); g.position.set(X() + bx + cos(i * 1.05) * u * .7, by + .7 + sin(i * 1.05) * u * .5, C.rooms.r_garage.z + bz + .2); g.scale.setScalar(.001 + sin(u * PI)); });
          await wait(m, 350); lamp(true); G.sfx('star'); S.on = S.blow = true; const t2 = talk(m, v[1], 'The fan goes round!'); G.BK.noise(1.6, 500, .16); G.BK.note(90, 1.6, 'sawtooth', .05, 200); d.arm = r => { r.armR.rotation.z = -1.5; r.armL.rotation.z = 1.5; };   // gió thổi, bé dang tay
          const wind = swarm(m, 9, (q, i) => q.box(0, 0, 0, .05, .05, .7, i % 2 ? '#ffffff' : '#c9f0ff', { flat: 1 }), (g, i, t) => { const u = (t * 1.3 + i * .29) % 1; g.position.set(X() + EX + .1 - .7 + (i % 5) * .32, 1 + (i * 5 % 9) * .13 + u * .3, C.rooms.r_garage.z + CZ + 2 + u * 2); g.scale.setScalar(.001 + sin(u * PI)); }); await t2; await wait(m, 400); spark();
          // còi: mỗi lần một tiếng, xe nhún, nốt nhạc bay lên
          const h = S.horn = other(HORN.length, S.horn), H = HORN[h], t3 = talk(m, v[2], 'Push the horn!'); d.arm = r => { r.armR.rotation.x = -1.9; }; await t3; for (let k = 0; k < 2; k++) { d.arm = (r, t) => { r.armR.rotation.x = -1.2 + sin(t * 12) * .4; }; tone(H, m); const nt = Array.from({ length: 4 }, (_, i) => prop(m, q => { const cc = SIX[(i + h) % 6]; q.ball(0, 0, 0, .2, cc, { seg: 8, sy: .8 }); q.box(.17, .02, 0, .06, .72, .06, cc); if (i % 2) { q.ball(.55, 0, 0, .2, cc, { seg: 8, sy: .8 }); q.box(.72, .02, 0, .06, .72, .06, cc); q.box(.445, .66, 0, .6, .13, .06, cc); } else q.box(.3, .56, 0, .3, .12, .06, cc, { rz: -.6 }); }, EX - .8 + i * .55, 1.4, CZ + 2.1)); nt.forEach((q, i) => q.move(EX - 1.7 + i * 1.15, 3 + (i % 2) * .55, CZ + 2.5, 1000 + i * 90, .3).catch(() => {})); await m.tween(1150, u => { d.y = .44 + Math.abs(sin(u * PI * 3)) * .22; }); nt.forEach(q => q.remove()); }
          wind(); S.blow = false; d.arm = null; d.yaw = -.4; await joy(m, d, 900); await d.hop(EX - 1.75, 0, -2.1, 420, .6); await back(y, d);
        } },
      // 6) đua xe tí hon: hai bé chạy quanh bàn cùng xe, xe lộn vòng, cúp lên kệ
      { id: 'dua', at: [3.75, 3.3], icon: '🏁', name: 'Đường đua tí hon', h: 3, lines: line('dua', ['Xe tí hon chạy rồi, mình chạy theo nào!', 'Xe chạy đủ nhanh thì lộn vòng không rơi.', 'Vào khúc cua, xe phải đi chậm lại.', 'Đua vui quá! Cất cúp lên kệ nhé.'], ['Go, little cars, go!', 'Around and around!', 'A cup for the shelf!']),
        async run(m, y) {
          const d = await start(m, y, [3.6, 1]), v = L.V.dua, e = L.E.dua, n = S.misc.parts, a1 = n[3].g, a2 = n[4].g, fact = S.fact = 1 - (S.fact || 0); shot(m, TX, TZ - .1, .9, -.1, 11, .6);
          const pd = puppet(m, C.pal.a, C.pal.x, C.pal.z, C.pal.yaw), rx = 4.05, rz = 2.85, spot = (o, a) => { o.x = TX + cos(a) * rx; o.z = TZ + sin(a) * rz; }; m.clean(() => { S.playing = false; C.pal.x = X() + 4.4; C.pal.z = C.rooms.r_garage.z + 1.2; });
          S.playing = true; let s1 = 0, s2 = 0; ride(a1, 0, .19); ride(a2, 0, -.19); await all([d.to(TX + cos(PI) * rx, TZ, 300), pd.to(TX + cos(PI + .55) * rx, TZ + sin(PI + .55) * rz, 600)]); d.yaw = 0; const flag = prop(m, q => { q.cyl(0, 0, 0, .05, 1.7, INK, { seg: 5 }); for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) q.box(.14 + i * .22, 1 + j * .22, 0, .22, .22, .04, (i + j) % 2 ? INK : '#ffffff', { flat: 1 }); }, TX - 1.9, .75, TZ + 1.15); await m.tween(700, u => { flag.g.rotation.z = sin(u * 12) * .35; }); const t1 = talk(m, v[0], 'Go, little cars, go!'); G.BK.note(110, 1.2, 'sawtooth', .06, 330);
          // xe và bé cùng chạy: bé chạy theo góc của xe đỏ
          const laps = 3, end = laps * LEN; let hum = 0, k0 = 0; const boost = [1, 1, 1].map(() => .94 + Math.random() * .12); d.anim = pd.anim = 'run'; flag.move(TX - 1.9, 4.5, TZ + 1.15, 700).then(() => flag.remove()).catch(() => {}); let said = null, ang = PI;
          await m.guard(new Promise(res => { let dead = false; m.clean(() => { dead = true; C.W.ticks.delete(tk); res(); }); const tk = (t, dt) => { if (dead) return; let k = ride(a1, s1, .19); s1 += dt * (k.bend ? 2.9 : k.up ? 5 : 5.2) * boost[Math.min(2, Math.floor(s1 / LEN))]; k = ride(a2, s2, -.19); s2 += dt * (k.bend ? 2.95 : k.up ? 5 : 5.1) * (s2 > s1 + 1.2 ? .8 : s2 < s1 - 1.6 ? 1.18 : 1);
            const tg = PI - Math.min(1, s1 / end) * laps * 2 * PI; ang += (tg - ang) * Math.min(1, dt * 6); spot(d, ang); d.yaw = Math.atan2(rx * sin(ang), -rz * cos(ang)); spot(pd, ang + .62); pd.yaw = Math.atan2(rx * sin(ang + .62), -rz * cos(ang + .62)); if (t > hum) { hum = t + .55; G.BK.note(150 + (k0++ % 3) * 30, .4, 'sawtooth', .025, 210); }
            if (!said && s1 > LEN * 1.1) said = talk(m, v[1 + fact], 'Around and around!'); if (s1 >= end) { C.W.ticks.delete(tk); res(); } }; C.W.ticks.add(tk); }));
          d.anim = pd.anim = 'idle'; await t1; if (said) await said; G.sfx('win'); d.yaw = pd.yaw = .3;
          // cúp bay lên kệ, tối đa 7, đầy thì thay chiếc cũ nhất
          S.cups = S.cups || []; tidy(m, () => S.cups.forEach(g => g.scale.setScalar(1.5))); S.cupN = (S.cupN || 0); const i = S.cupN % 7, cc = [SUN, PINK, MINT, VIO, '#ff9f43', BLUE][other(6, S.cupC)]; S.cupC = [SUN, PINK, MINT, VIO, '#ff9f43', BLUE].indexOf(cc); const cz = TZ - 2 + i * .66, cu = prop(m, q => cup(q, cc), TX - .3, .8, TZ + .1); d.anim = pd.anim = 'cheer'; G.sfx('star'); await m.tween(900, u => { cu.g.scale.setScalar(.1 + u * 1.5); cu.g.rotation.y = u * 2 * PI; cu.g.position.y = .94 + u * .9; }); cu.y0 = cu.g.position.y;
          const t3 = talk(m, v[3], 'A cup for the shelf!'); shot(m, 10.4, TZ - .2, 2.1, -.62, 11, .24); await all([cu.move(12.62, 2.53, cz, 1300, 1.3), m.tween(1300, u => { cu.g.scale.setScalar(1.6 - u * .1); if (S.cups[i]) S.cups[i].scale.setScalar(Math.max(.001, 1.5 - u * 2)); cu.g.rotation.y = -u * PI / 2; })]); cu.remove(); if (S.cups[i]) drop(S.cups[i]); { const q = lite(new C.Paint()); cup(q, cc); const g = S.cups[i] = q.mesh(); g.position.set(12.62, 2.67, cz); g.rotation.y = -PI / 2; g.scale.setScalar(1.5); C.rooms.r_garage.g.add(g); } S.cupN++; G.BK.note(1320, .4, 'triangle', .15); await t3; await wait(m, 300); d.anim = pd.anim = 'idle'; S.s1 = s1; pd.off(); await back(y, d);
        } },
    ],
  });
  // còi: [đợi ms, Hz, giây, kiểu, to, trượt tới]
  const HORN = [
    [[0, 349, .5, 'square', .06], [0, 440, .5, 'square', .06], [600, 349, .4, 'square', .06], [600, 440, .4, 'square', .06]], [[0, 420, .22, 'sawtooth', .08, 240], [300, 420, .22, 'sawtooth', .08, 240], [600, 430, .3, 'sawtooth', .08, 220]],
    [[0, 523, .16, 'square', .07], [170, 659, .16, 'square', .07], [340, 784, .16, 'square', .07], [510, 1047, .4, 'square', .07]], [[0, 150, .9, 'sawtooth', .1], [0, 226, .9, 'sawtooth', .06]], [[0, 200, .3, 'sine', .22, 900], [380, 900, .4, 'sine', .22, 200]],
  ];
})();

