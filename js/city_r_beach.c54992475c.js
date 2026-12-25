// ===== Trong nhà: Chòi Cứu Hộ ở Bãi Biển, kiêm phòng vỏ sò. Ống nhòm ngắm biển, trai khổng lồ, hồ chạm, cờ báo sóng, phao cứu bạn thú bông, chuông gió =====
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, sin = Math.sin, cos = Math.cos, EN = C.EN;
  const RED = '#f4574f', WHITE = '#fffaf0', WOOD = '#d99c5c', WOOD2 = '#b97a42', SUN = '#ffd23f', AQUA = '#3fc1c9', SKY = '#3fa9f5', PINK = '#ff8fab', INK = '#2b2140', SAND = '#f3d08e', LILAC = '#b48cff', ORG = '#ff9f43', LEAF = '#5fc27a';
  const bean = () => G.KID === 'bean', note = (...a) => { if (C.on && G.BK && G.BK.note) G.BK.note(...a); }, pick = a => a[Math.floor(Math.random() * a.length)];
  // trạng thái của phòng, giữ nguyên sau khi chơi xong
  const S = { flag: 0, hoist: 1, open: 0, lid: 0, pearl: 0, swing: [0, 0, 0, 0, 0], sea: 'dolphin', pool: Math.floor(Math.random() * 3), rough: .35 };
  const FLAGS = ['#4fc36a', '#ffcf2e', '#f0483f'], PEARL = ['#ffffff', '#ffb9d6', '#a9e4ff', '#ffe58a', '#cdb4ff'];

  // ---------- hình riêng
  // hộp vát cạnh nhẹ (44 mặt), pháp tuyến theo mặt nên cạnh vẫn mềm
  const chamfer = (w, h, d, b) => mem('vat' + [w, h, d, b].map(v => v.toFixed(2)).join('_'), T => {
    const P = [], N = [], I = [], s3 = [-1, 1], H = [w / 2, h / 2, d / 2], id = (s, a) => ((s[0] > 0 ? 4 : 0) + (s[1] > 0 ? 2 : 0) + (s[2] > 0 ? 1 : 0)) * 3 + a;
    for (const x of s3) for (const y of s3) for (const z of s3) for (let a = 0; a < 3; a++) { const s = [x, y, z]; s.forEach((v, k) => P.push(v * (H[k] - (k === a ? 0 : b)) + (k === 1 ? h / 2 : 0))); s.forEach((v, k) => N.push(k === a ? v : 0)); }
    const tri = (a, c, e) => { const g = i => [P[i * 3], P[i * 3 + 1] - h / 2, P[i * 3 + 2]], [A, B, E] = [a, c, e].map(g), u = B.map((v, k) => v - A[k]), v = E.map((q, k) => q - A[k]), n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], m = [a, c, e].reduce((t, i) => t + n[0] * N[i * 3] + n[1] * N[i * 3 + 1] + n[2] * N[i * 3 + 2], 0); I.push(a, ...(m > 0 ? [c, e] : [e, c])); };
    const S = (o) => { const s = [0, 0, 0]; for (const k in o) s[k] = o[k]; return s; };
    for (let a = 0; a < 3; a++) { const [u, v] = [0, 1, 2].filter(k => k !== a); for (const e of s3) { const c = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([p, q]) => id(S({ [a]: e, [u]: p, [v]: q }), a)); tri(c[0], c[1], c[2]); tri(c[0], c[2], c[3]); } for (const p of s3) for (const q of s3) { const k = e => S({ [a]: e, [u]: p, [v]: q }), A = id(k(-1), u), B = id(k(1), u), C2 = id(k(1), v), D = id(k(-1), v); tri(A, B, C2); tri(A, C2, D); } }
    for (const x of s3) for (const y of s3) for (const z of s3) tri(id([x, y, z], 0), id([x, y, z], 1), id([x, y, z], 2));
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setIndex(I); return g;
  });
  // phòng nhìn từ phía nam: bớt mặt tròn của vật bé, bỏ mặt quay lưng (bắc) và mặt úp xuống sàn mà không góc máy nào thấy
  const lite = (p, still = true) => {
    const { raw, ball, cyl } = p, big = q => { const e = q.M.elements; return Math.hypot(e[0], e[1], e[2]); };
    if (still) p.raw = function (g, x, y, z, a, b, c, col, o = {}) { const n = this.I.length; raw.call(this, g, x, y, z, a, b, c, col, o); const t = this.I.splice(n), N = this.N, all = (i, f) => f(t[i] * 3) && f(t[i + 1] * 3) && f(t[i + 2] * 3); for (let i = 0; i < t.length; i += 3) if (!all(i, k => N[k + 2] < -.74) && !(Math.abs(this.P[t[i] * 3]) > 10.9 && Math.abs(this.P[t[i] * 3 + 2]) < 6 && all(i, k => N[k] * Math.sign(this.P[k]) > .5)) && !all(i, k => N[k + 1] < -.8)) this.I.push(t[i], t[i + 1], t[i + 2]); return this; };
    p.soft = function (x, y, z, w, h, d, c, o = {}) { if (o.solid) this.solid(x, z, w, d); return this.raw(chamfer(w, h, d, Math.min(o.b || .25, w / 2.2, h / 2.2, d / 2.2)), x, y, z, 1, 1, 1, c, o); };
    p.disc = function (x, z, r, c, y = .06, o = {}) { const n = Math.min(o.seg || 24, 24); return this.raw(mem('tron' + n, T => new T.CircleGeometry(1, n).rotateX(-PI / 2)), x, y, z, r, 1, r, c, { flat: 1 }); };
    p.ball = function (x, y, z, r, c, o = {}) { const k = r * big(this); return k < .27 ? this.raw(mem('hat' + (k < .13 ? 0 : 1), T => { const g = k < .13 ? new T.IcosahedronGeometry(1, 0) : new T.OctahedronGeometry(1, 1); g.setAttribute('normal', g.attributes.position.clone()); return g; }), x, y, z, r * 1.06, r * (o.sy || 1) * 1.06, r * (o.sz || 1) * 1.06, c, o) : ball.call(this, x, y, z, r, c, { ...o, seg: Math.min(o.seg || 12, k < .3 ? 6 : k < .56 ? 7 : k < .8 ? 9 : 12) }); };
    p.cyl = function (x, y, z, r, h, c, o = {}) { const k = r * big(this); return cyl.call(this, x, y, z, r, h, c, { ...o, open: o.open || (k < .05 ? 1 : 0), seg: Math.min(o.seg || 14, k < .08 ? 4 : k < .2 ? 5 : k < .5 ? 8 : 20) }); };
    return p;
  };
  const geo = {}, mem = (k, f) => geo[k] || (geo[k] = f(window.THREE));
  // vỏ sò quạt có gân: gốc ở (0,0), xoè lên +y, phồng về +z. side 1: mặt ngoài, -1: mặt trong
  const fan = (side, nu, nv) => mem(`fan${side}_${nu}_${nv}`, T => {
    const P = [], I = [], A = 1.32; for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) { const a = (i / nu * 2 - 1) * A, r = .06 + .94 * j / nv, k = i % 2 ? 1 : 0, R = r * (1 - .1 * Math.abs(a / A) ** 3 + (j === nv && k ? .06 : 0)); P.push(sin(a) * R, cos(a) * R, (sin(Math.min(1, r * 1.02) * PI * .86) * .8 + k * .11 * r) * (1 - .35 * (a / A) ** 2) * .55); }
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = i * (nv + 1) + j, b = a + nv + 1, t = [a, b, b + 1, a, b + 1, a + 1]; I.push(...(side > 0 ? t : t.reverse())); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g;
  });
  const scallop = (p, x, y, z, s, c, o = {}) => { const { inn = '#fff1e2', n = 8, m = 2, ...r } = o; p.raw(fan(1, n, m), x, y, z, s, s, s, c, { top: r.top || '#fff3e6', ...r }); if (o.both) p.raw(fan(-1, n, m), x, y, z, s, s, s, inn, r); p.raw(mem('oct', T => new T.OctahedronGeometry(1, 0)), x, y, z, s * .2, s * .12, s * .12, c, r); };
  // ốc xoắn: các vòng tròn nhỏ dần
  const conch = (p, x, y, z, s, c, c2, ry = 0, o = {}) => p.at(x, y, z, ry, q => {
    for (let i = 0; i < (o.lo ? 5 : 6); i++) q.ball(-.1 - i * .27, .5 - i * .015, 0, .5 - i * .078, i % 2 ? c2 : c, { seg: o.seg || 9, sz: 1, sy: 1 }); q.cone(-1.5, .43, 0, .13, .36, c, { rz: PI / 2, seg: 7 });
    if (!o.lo) for (let i = 0; i < 4; i++) q.cone(.05 + cos(i * .8 + .4) * .1, .5 + sin(i * .8 + .35) * .38, -.1 + i * .06, .11, .3, c2, { seg: 5, rz: -.5 + i * .3 });
    if (!o.lo) q.ball(.3, .4, .16, .36, '#ffc7b0', { seg: 9, sy: 1.05, sz: .8, rz: -.4 }); q.ball(.37, .39, .3, .24, '#ff9f8a', { seg: 8, sy: 1.15, sz: .6, rz: -.4 });
  }, s);
  const starGeo = () => mem('star', T => { const s = new T.Shape(), n = 5, q = []; for (let i = 0; i < n * 2; i++) { const a = i * PI / n, r = i % 2 ? .42 : 1; q.push([sin(a) * r, cos(a) * r]); } const P = [0, 0, .34], I = []; q.forEach(([x, y]) => P.push(x, y, 0)); for (let i = 0; i < 10; i++) I.push(0, 1 + (i + 1) % 10, 1 + i); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); const f = g.toNonIndexed(); f.computeVertexNormals(); return f; });
  const star = (p, x, y, z, s, c, o = {}) => p.raw(starGeo(), x, y, z, s, s, s, c, { flat: 1, ...o });
  const coral = (p, x, y, z, s, c) => p.at(x, y, z, 0, q => { for (const [a, h, d] of [[0, 1.2, 0], [.55, .95, .12], [-.5, 1.05, -.08], [.9, .6, .2]]) { q.cyl(0, 0, d, .13, h, c, { r2: .09, seg: 6, rz: -a }); q.ball(sin(a) * h, cos(a) * h, d, .15, c, { seg: 6 }); } }, s);
  const buoy = (p, x, y, z, r, o = {}) => { for (let i = 0; i < 8; i++) p.raw(mem('arc' + i + (o.lo || ''), T => new T.TorusGeometry(1, .3, o.lo ? 5 : 7, o.lo ? 2 : 3, PI / 4).rotateZ(i * PI / 4)), x, y, z, r, r, r, i % 2 ? WHITE : o.c || RED, { flat: 1, rx: o.rx, ry: o.ry }); };
  const eyes = (p, x, y, z, d, r, ax = 'x') => { for (const s of [-1, 1]) { const a = ax === 'x' ? [x + s * d, y, z] : [x, y, z + s * d]; p.ball(...a, r, INK, { seg: 7 }); p.ball(a[0] + r * .4, a[1] + r * .45, a[2] + (ax === 'x' ? r * .7 : s * r * .7), r * .36, '#ffffff', { seg: 5 }); } };
  // con vật dưới biển
  const dolphin = (q, c = '#5a9be0') => { q.ball(0, 0, 0, .95, c, { seg: 14, sy: .42, sz: .42 }); q.ball(.05, -.1, 0, .82, '#e6f4ff', { seg: 12, sy: .4, sz: .42 }); q.ball(.72, .06, 0, .34, c, { seg: 11, sz: .95 }); q.ball(1.08, -.03, 0, .22, c, { seg: 8, sy: .45, sz: .6 }); q.cone(-.1, .3, 0, .22, .5, c, { seg: 5, rz: .55, sz: .5 }); for (const s of [-1, 1]) { q.ball(-1.12, .06, s * .2, .3, c, { seg: 8, sy: .25, sz: .8, ry: s * .7 }); q.ball(.25, -.25, s * .38, .26, c, { seg: 7, sy: .3, sz: .9, rx: s * .6 }); } q.cyl(-.7, 0, 0, .2, .45, c, { seg: 7, r2: .08, rz: PI / 2 }); eyes(q, .82, .12, 0, .28, .06, 'z'); q.ball(.68, 0, .3, .07, PINK, { seg: 6, sz: .4 }); };
  const whale = q => { q.ball(0, 0, 0, 1.25, '#3f7fd0', { seg: 16, sy: .72, sz: .5 }); q.ball(.12, -.22, .02, 1.12, '#eaf6ff', { seg: 14, sy: .6, sz: .5 }); q.ball(-1.2, .35, 0, .5, '#3f7fd0', { seg: 9, sy: .55, sz: .5, rz: -.7 }); for (const s of [-1, 1]) q.ball(-1.6, .75, s * .16, .34, '#3f7fd0', { seg: 8, sy: .45, rz: s * .5 - .2 }); eyes(q, .72, .12, 0, .47, .1, 'z'); q.ball(.45, -.12, .56, .13, PINK, { seg: 6, sz: .3 }); };
  const flyfish = q => { q.ball(0, 0, 0, .55, '#3557b8', { seg: 11, sy: .4, sz: .3 }); q.ball(.03, -.09, .02, .47, '#ffffff', { seg: 9, sy: .34, sz: .31 }); for (const s of [-1, 1]) for (let i = 0; i < 3; i++) q.ball(-.2 - i * .1, .3 - i * .07, s * .16, .4 - i * .04, i % 2 ? '#dff3ff' : '#ffffff', { seg: 7, sy: .22, sz: .14, rz: -.95 + i * .3 }); for (const r of [.7, -.7]) q.ball(-.68, r * .2, 0, .24, '#3557b8', { seg: 6, sy: .4, sz: .3, rz: -r }); eyes(q, .34, .08, 0, .14, .07, 'z'); };
  const crab = (q, c = '#ff7046') => { q.ball(0, .42, 0, .55, c, { seg: 12, sy: .66, sz: .8 }); q.box(0, .3, .43, .22, .05, .05, '#a8342b'); for (const s of [-1, 1]) { q.cyl(s * .17, .62, .2, .045, .32, c, { seg: 5 }); q.ball(s * .17, 1, .22, .14, '#ffffff', { seg: 8 }); q.ball(s * .17, 1.01, .33, .07, INK, { seg: 6 }); q.ball(s * .3, .42, .4, .09, '#ffb09a', { seg: 6, sz: .4 }); q.ball(s * .8, .66, .28, .26, '#ff8a5c', { seg: 8, sy: .85, sz: .6 }); q.cone(s * .7, .78, .28, .12, .36, '#ff8a5c', { seg: 5, rz: s * .25 }); q.cone(s * .95, .76, .28, .12, .34, '#ff8a5c', { seg: 5, rz: -s * .35 }); for (let i = 0; i < 3; i++) q.box(s * .6, .04, -.24 + i * .2, .46, .09, .1, '#e85a36', { rz: -s * .5 }); } };
  const turtle = q => { q.ball(0, .28, 0, .72, '#4aa86a', { seg: 13, sy: .58, sz: 1.12 }); q.ball(0, .16, 0, .74, '#f4e3a8', { seg: 12, sy: .28, sz: 1.12 }); for (const [x, z] of [[0, 0], [.34, .3], [-.34, .3], [.34, -.32], [-.34, -.32], [0, .56], [0, -.58]]) q.ball(x, .62 - (x * x + z * z) * .52, z, .17, '#8edb7a', { seg: 6, sy: .35 }); q.ball(0, .34, 1.02, .31, '#8fd98a', { seg: 11 }); eyes(q, 0, .42, 1.25, .15, .06); for (const s of [-1, 1]) { q.ball(s * .82, .16, .42, .5, '#8fd98a', { seg: 8, sy: .16, sz: .42, ry: s * .5 }); q.ball(s * .58, .14, -.72, .28, '#8fd98a', { seg: 7, sy: .2, sz: .6, ry: -s * .6 }); q.ball(s * .2, .3, 1.24, .07, PINK, { seg: 5, sz: .4 }); } };
  const starfish = q => { star(q, 0, .12, 0, .95, '#ff9f43', { rx: -PI / 2, ry: 0 }); for (let i = 0; i < 5; i++) { const a = i * PI * 2 / 5; for (const r of [.32, .55]) q.ball(sin(a) * r, .37 - r * .24, -cos(a) * r, .06, '#ffe0a8', { seg: 5 }); } q.ball(-.13, .46, .1, .08, INK, { seg: 6 }); q.ball(.13, .46, .1, .08, INK, { seg: 6 }); };
  // bạn thú bông cần cứu
  const plush = [
    q => { q.ball(0, .35, 0, .55, '#ffd84d', { seg: 12, sy: .75, sz: 1.2 }); q.ball(0, .98, .32, .4, '#ffd84d', { seg: 12 }); q.ball(0, .9, .74, .17, ORG, { seg: 8, sy: .5, sz: 1.2 }); eyes(q, 0, 1.08, .66, .17, .065); for (const s of [-1, 1]) q.ball(s * .52, .45, -.05, .3, '#ffc02e', { seg: 8, sx: .5, sz: 1.3, sy: .7 }); },
    q => { q.ball(0, .35, 0, .52, '#b07a4a', { seg: 11 }); q.ball(0, .3, .28, .34, '#ffe6c4', { seg: 9 }); q.ball(0, 1.02, .05, .46, '#b07a4a', { seg: 12 }); for (const s of [-1, 1]) { q.ball(s * .34, 1.4, 0, .17, '#b07a4a', { seg: 8 }); q.ball(s * .55, .55, .12, .18, '#b07a4a', { seg: 7, sy: 1.4, rz: s * .9 }); } q.ball(0, .92, .42, .18, '#ffe6c4', { seg: 8, sy: .75 }); q.ball(0, .99, .58, .06, INK, { seg: 6 }); eyes(q, 0, 1.12, .45, .17, .06); },
    q => { q.ball(0, .45, 0, .52, '#3d4f7c', { seg: 12, sy: 1.15 }); q.ball(0, .42, .2, .4, '#ffffff', { seg: 10, sy: 1.1 }); q.ball(0, 1.12, .03, .4, '#3d4f7c', { seg: 12 }); q.ball(0, 1.06, .2, .28, '#ffffff', { seg: 10 }); q.cone(0, 1.04, .44, .1, .24, ORG, { seg: 6, rx: PI / 2 }); eyes(q, 0, 1.18, .45, .14, .055); for (const s of [-1, 1]) q.ball(s * .56, .55, 0, .16, '#3d4f7c', { seg: 7, sy: 2, rz: s * .5 }); },
  ];

  // ---------- vị trí
  const W = [0, 1.95, 7.2, 3.7], CLAM = [-8.7, .95, -6.35], POOL = [-8.1, 2.5, 2.35], POLE = [8.2, -6.3], CH = [5.75, -6.2], SEA = [6.4, 4.7];
  const NOTE = [523, 587, 659, 784, 880], SHELLC = ['#ff8fab', '#ffd23f', '#7ed3ee', '#b48cff', '#ff9f6b'], SX = i => (i - 2) * .47, SY = i => 1.25 + (i % 2) * .5 + (i === 2 ? .3 : 0);

  function build(p) {
    lite(p);
    // ---- tường: ván xanh dưới, viền sóng, cờ dây
    p.box(0, .5, -7.44, 24, 1.25, .1, '#8fdde6'); p.box(0, 1.7, -7.42, 24, .16, .2, WHITE); for (let i = 0; i < 24; i++) p.box(-11.5 + i, .5, -7.38, .06, 1.2, .05, '#6fc9d6', { flat: 1 });
    for (const s of [-1, 1]) { p.box(s * 11.94, 0, 0, .1, 1.75, 15, '#8fdde6'); p.box(s * 11.92, 1.7, 0, .2, .16, 15, WHITE); }
    const fl = [RED, SUN, AQUA, ORG, LILAC, LEAF]; for (let i = 0; i < 23; i++) { const u = i / 22, x = -11.4 + u * 22.8, y = 6.35 - Math.abs(sin(u * PI * 3)) * .55; p.cone(x, y, -7.15, .3, .55, fl[i % 6], { rx: PI, seg: 3, ry: PI / 6, open: 1 }); }
    // ---- thảm cát hình vỏ sò
    p.disc(0, .4, 3.7, '#ffe9bd', .06, { seg: 30 }); p.disc(0, .4, 3.35, '#ffb9a6', .08, { seg: 30 }); p.disc(0, .4, 3.1, '#ffd9c9', .1, { seg: 30 }); for (let i = 0; i < 7; i++) { const a = (i - 3) * .36; p.box(sin(a) * 1.35, .1, 1.9 - cos(a) * 1.75, .13, .03, 3.1, '#ff9c8b', { ry: -a, flat: 1 }); } p.disc(0, 2.3, .55, '#ff9c8b', .13, { seg: 14 });

    // ---- cửa sổ biển lớn: trời, mặt trời, đảo dừa (sóng và thuyền là phần cử động), bệ tủ bên dưới
    const [wx, wy, ww, wh] = W, zb = -7.4;
    p.box(wx, wy, zb, ww, wh, .06, '#8fdcff', { top: '#e3f7ff', flat: 1 }); p.cyl(wx - 2.2, wy + 2.75, zb + .04, .52, .05, '#ffd84d', { rx: PI / 2, seg: 18, flat: 1 }); p.cyl(wx - 2.2, wy + 2.75, zb + .03, .7, .04, '#fff0a8', { rx: PI / 2, seg: 18, flat: 1 });
    for (const [x, y, s] of [[.3, 3, .42], [2.6, 2.6, .34]]) for (const [d, r] of [[-1, .7], [0, 1], [1.05, .75]]) p.ball(wx + x + d * s, wy + y, zb + .06, s * r, '#ffffff', { seg: 8, sz: .2, flat: 1 });
    p.ball(wx + 2.35, wy + 1.05, zb + .1, .95, '#f6d58c', { seg: 10, sy: .5, sz: .15 }); p.cyl(wx + 2.35, wy + 1.4, zb + .16, .07, .95, WOOD2, { seg: 5, rz: -.15 }); for (let i = 0; i < 5; i++) p.ball(wx + 2.5 + cos(i * 1.05 - .5) * .3, wy + 2.32 + sin(i * 1.05 - .5) * .14, zb + .18, .32, LEAF, { seg: 6, sy: .3, sz: .3, rz: (i * 1.05 - .5) * .6 });
    for (const s of [-1, 1]) p.soft(wx + s * (ww / 2 + .12), wy - .15, -7.05, .34, wh + .5, .85, WHITE, { b: .1 }); p.soft(wx, wy + wh, -7.05, ww + .75, .36, .85, WHITE, { b: .1 }); 
    p.soft(wx, 0, -6.95, ww + .9, 1.85, 1.1, WOOD, { b: .12, solid: true }); p.soft(wx, 1.82, -6.9, ww + 1.1, .2, 1.25, WHITE, { b: .08 });
    for (let i = 0; i < 5; i++) { const x = (i - 2) * 1.52; p.soft(x, .25, -6.42, 1.32, 1.3, .16, ['#ffe9c4', '#ffd9c9', '#d8f3f6', '#ffe9c4', '#e7dcff'][i], { b: .06 }); if (i !== 2) star(p, x, .95, -6.32, .3, [RED, AQUA, 0, ORG, LILAC][i]); }
    conch(p, -2.9, 2, -6.6, .42, '#ffb98a', '#ffe0c0', .5, { seg: 7 }); scallop(p, 2.4, 2.02, -6.6, .5, '#ff8fab', { rx: -.35, both: 1 }); p.soft(3.15, 2, -6.65, .5, .34, .4, '#3a4668', { b: .08 }); for (const s of [-1, 1]) p.cyl(3.15 + s * .13, 2.12, -6.5, .11, .3, INK, { rx: PI / 2, seg: 8 });
    p.sign(0, 5.98, -6.55, 'TRẠM CỨU HỘ', { w: 4.8, h: .95, bg: RED, fg: '#ffffff', frame: WHITE });
    // biển động: hai lớp sóng, thuyền buồm
    p.part(0, wy, -7.12, q => {
      lite(q);
      const T = q.T, wave = (z, h, c, c2, n) => { const s = new T.Shape(); s.moveTo(-ww / 2 - .15, -.25); s.lineTo(ww / 2 + .15, -.25); for (let i = n; i >= 0; i--) s.lineTo(-ww / 2 - .15 + (ww + .3) * i / n, h + sin(i * PI / 2.5 + z * 9) * .13); q.raw(new T.ShapeGeometry(s), 0, 0, z, 1, 1, 1, c, { top: c2, flat: 1 }); };
      wave(-.12, 1.15, '#36a9e0', '#7fd6f2', 30); wave(.44, .68, '#2391cf', '#5cc4ec', 26);
      q.at(-1.1, 1.05, -.05, 0, e => { e.soft(0, 0, 0, 1, .26, .14, RED, { b: .06 }); e.cyl(0, .2, 0, .03, 1.1, WOOD2, { seg: 5 }); e.roof(.26, .32, 0, .5, .85, .04, WHITE); e.roof(-.22, .32, 0, .38, .62, .04, SUN); });
    }, (g, t) => { const k = [.18, .55, 1][S.flag]; S.rough += (k - S.rough) * .02; g.position.x = sin(t * (.5 + S.rough * .9)) * .09; g.position.y = 1.95 + sin(t * (1 + S.rough * 2)) * .17 * S.rough; g.rotation.z = sin(t * (.8 + S.rough * 1.7)) * .045 * S.rough; });

    // ---- ống kính viễn vọng ba chân
    p.at(0, 0, -5.15, 0, q => { for (const a of [.52, 2.62, 4.71]) q.cyl(cos(a) * .72, 0, -sin(a) * .5, .07, 1.7, WOOD2, { seg: 6, rz: cos(a) * .42, rx: sin(a) * .3 }); q.ball(0, 1.62, 0, .2, SUN, { seg: 9 }); q.cyl(0, 1.62, .75, .17, .55, '#2c4f9e', { rx: -PI / 2 + .3, seg: 12 }); q.cyl(0, 1.76, .3, .23, .7, SKY, { rx: -PI / 2 + .3, seg: 14 }); q.cyl(0, 1.95, -.34, .3, .62, '#2c4f9e', { rx: -PI / 2 + .3, seg: 14 }); q.cyl(0, 1.93, -.27, .33, .12, SUN, { rx: -PI / 2 + .3, seg: 14 }); q.cyl(0, 2.12, -.9, .34, .12, SUN, { rx: -PI / 2 + .3, seg: 14 }); q.post(0, 0, .6); });

    // ---- trai khổng lồ trên bệ cát, san hô
    const [cx, cy, cz] = CLAM; p.cyl(cx, 0, cz + 1, 2.45, .5, '#eebf74', { r2: 2.3, seg: 22 }); p.cyl(cx, .5, cz + 1, 2.05, .4, SAND, { r2: 1.6, seg: 20 }); p.solid(cx, cz + .9, 4.6, 4.2);
    p.raw(fan(-1, 14, 4), cx, cy + .3, cz, 2.12, 2.02, 1, '#ffd3e2', { rx: PI / 2, top: '#fff3f7' }); p.ball(cx, cy + .22, cz + 1.05, 1.35, '#ff9fbd', { seg: 14, sy: .2, sz: .72 });
    coral(p, cx - 2, .4, cz + .2, 1.15, RED); coral(p, cx + 2.05, .4, cz + .3, .95, ORG); star(p, cx + 1.7, .56, cz + 2.1, .42, SUN, { rx: -PI / 2 }); star(p, cx - .9, .53, cz + 3, .33, RED, { rx: -PI / 2, rz: .4 }); 
    p.part(cx, cy + .34, cz, q => { lite(q, false); q.raw(fan(1, 14, 4), 0, 0, 0, 2.15, 2.05, -1.05, '#b48cff', { top: '#ffd0e6' }); q.raw(fan(-1, 14, 4), 0, 0, 0, 2.12, 2.02, -1, '#ffe1ec', { top: '#fff8fb' }); q.ball(0, 0, 0, .3, '#9a72e6', { seg: 8, sy: .6 }); for (const s of [-1, 1]) { q.ball(s * .62, 1.55, -.62, .3, '#ffffff', { seg: 10 }); q.ball(s * .62, 1.72, -.82, .16, INK, { seg: 8 }); } }, g => { S.lid += (S.open - S.lid) * .07; g.rotation.x = PI / 2 - .12 - S.lid * 1.13; });
    p.part(cx, cy + .82, cz + 1.05, q => { q.ball(0, 0, 0, .5, '#ffffff', { seg: 12, flat: 1 }); }, (g, t) => { const c = g.children[0].geometry.attributes.color; if (g.userData.p !== S.pearl) { g.userData.p = S.pearl; const k = new p.T.Color(PEARL[S.pearl]); for (let i = 0; i < c.count; i++) c.setXYZ(i, k.r, k.g, k.b); c.needsUpdate = true; } g.visible = S.lid > .12; g.scale.setScalar(.35 + .65 * Math.min(1, S.lid) + sin(t * 3) * .04); g.position.y = cy + .5 + .42 * S.lid; });
    p.sign(cx, 4.3, -7.3, 'NGỌC TRAI', { w: 4.6, h: .95, bg: '#8f6fd8', fg: '#ffffff', frame: WHITE });
    for (const s of [-1, 1]) { scallop(p, cx + s * 2.75, 4.35, -7.25, .62, s > 0 ? PINK : SUN); }

    // ---- kệ vỏ ốc bên tường trái, lưới cá
    for (let j = 0; j < 2; j++) { p.soft(-11.5, 2 + j * 1.35, .8, .95, .14, 6.2, WOOD, { b: .05 }); for (let i = 0; i < 4; i++) { const z = -1.5 + i * 1.5, k = (i + j * 2) % 4, c = [PINK, SUN, '#7ed3ee', LILAC, ORG][(i + j) % 5]; if (k === 0) conch(p, -11.35, 2.14 + j * 1.35, z, .5, c, '#fff0d8', -PI / 4, { lo: 1 }); else if (k === 1) scallop(p, -11.55, 2.16 + j * 1.35, z, .72, c, { ry: PI / 2, rz: 0, n: 8 }); else if (k === 2) { p.cyl(-11.45, 2.14 + j * 1.35, z, .32, .62, '#d3f2fb', { seg: 10 }); p.cyl(-11.45, 2.14 + j * 1.35, z, .325, .22, SAND, { seg: 10 }); p.cyl(-11.45, 2.76 + j * 1.35, z, .24, .13, WOOD2, { seg: 9 }); } else star(p, -11.5, 2.62 + j * 1.35, z, .46, c, { ry: PI / 2 }); } }
    // ---- hồ chạm
    const [px, pz, pr] = POOL; p.cyl(px, 0, pz, pr, .72, '#ffb98a', { r2: pr + .12, seg: 24, open: 1 }); p.raw(mem('vanh', T => new T.TorusGeometry(1, .08, 5, 22)), px, .74, pz, pr, pr, pr, '#fff0d8', { rx: PI / 2 }); p.disc(px, pz, pr - .1, '#59cdee', .66, { seg: 20 }); p.disc(px, pz, pr - .75, '#86e3f5', .69, { seg: 16 }); p.post(px, pz, pr + .15);
    for (let i = 0; i < 10; i++) { const a = i * .628; if (cos(a) > -.35) scallop(p, px + sin(a) * (pr + .12), .12, pz + cos(a) * (pr + .12), .46, SHELLC[i % 5], { ry: a, n: 6, m: 2 }); }
    for (const [a, r, s, c] of [[2.4, 1.75, .42, '#c5cad8'], [2.75, 1.7, .3, '#a7aec0'], [5.4, 1.75, .36, '#c5cad8']]) p.ball(px + cos(a) * r, .76, pz - sin(a) * r, s, c, { seg: 7, sy: .7 }); coral(p, px - 1.35, .66, pz - 1.1, .5, PINK);
    p.at(px - 1.3, .72, pz + 1, 0, q => star(q, 0, 0, 0, .42, ORG, { rx: -PI / 2 })); p.at(px + 1.2, .62, pz - 1.05, -.4, q => crab(q), .5);
    p.part(px, .55, pz, q => { lite(q, false); q.at(1.12, 0, 0, 0, e => turtle(e), .58); for (const [a, c] of [[2.1, SUN], [2.9, RED], [3.7, LILAC]]) q.at(cos(a) * 1.05, .22, -sin(a) * 1.05, a, e => { e.ball(0, 0, 0, .2, c, { seg: 8, sx: .5, sy: .8, sz: 1.1 }); e.cone(0, 0, -.38, .14, .22, c, { seg: 4, rx: PI / 2 }); }); }, (g, t) => { g.rotation.y = -t * .42; g.position.y = .55 + sin(t * 2) * .03; });

    // ---- giá chuông gió vỏ sò
    const [hx, hz] = CH; for (const s of [-1, 1]) { p.cyl(hx + s * 1.3, 0, hz, .12, 4.7, WOOD, { seg: 8 }); p.cyl(hx + s * 1.3, 0, hz, .42, .22, WOOD2, { seg: 10 }); p.ball(hx + s * 1.3, 4.95, hz, .2, SUN, { seg: 8 }); } p.solid(hx, hz, 3.1, .9); p.cyl(hx - 1.55, 4.55, hz, .13, 3.1, WOOD, { rz: -PI / 2, seg: 8 }); star(p, hx, 4.65, hz + .16, .42, RED);
    p.part(hx, 4.5, hz, q => { lite(q); q.o.ends = []; for (let i = 0; i < 5; i++) { const x = SX(i), L = SY(i); q.cyl(x, -L, 0, .025, L, '#ffffff', { seg: 4 }); for (const [f, c] of [[.35, '#fff3e0'], [.62, SHELLC[(i + 2) % 5]]]) q.ball(x, -L * f, 0, .1, c, { seg: 6 }); scallop(q, x, -L + .08, 0, .5, SHELLC[i], { rz: PI, n: 8 }); q.ball(x, -L - .55, .05, .08, SUN, { seg: 6 }); q.o.ends.push(q.P.length / 3); } p.o.chime = q.o.ends; }, (g, t) => {
      const P = g.children[0].geometry.attributes.position, B = g.userData.b || (g.userData.b = P.array.slice()), E = p.o.chime; let v = 0;
      for (let i = 0; i < 5; i++) { S.swing[i] *= .975; const w = sin(t * 1.4 + i * .7) * .05 + sin(t * 9 + i) * S.swing[i] * .32, c = cos(w), s = sin(w), x0 = SX(i); for (; v < E[i]; v++) { const x = B[v * 3] - x0, y = B[v * 3 + 1], z = B[v * 3 + 2]; P.array[v * 3] = x0 + x - y * s * .25; P.array[v * 3 + 1] = y * c - z * s; P.array[v * 3 + 2] = y * s + z * c; } } P.needsUpdate = true;
    });

    // ---- cột cờ báo sóng và bảng nghĩa của ba lá cờ
    const [fx, fz] = POLE; p.cyl(fx, 0, fz, .55, .35, '#c3cad6', { seg: 14 }); p.cyl(fx, .3, fz, .1, 5.7, WHITE, { seg: 8 }); p.ball(fx, 6.1, fz, .2, SUN, { seg: 9 }); p.post(fx, fz, .6); p.box(fx - .22, .35, fz + .1, .03, 5.4, .03, WOOD2); 
    p.part(fx + .1, 4.1, fz, q => { const g = new q.T.PlaneGeometry(2.4, 1.5, 9, 2).translate(1.2, .75, 0), I = [...g.index.array]; g.setIndex([...I, ...I.slice().reverse()]); q.raw(g, 0, 0, 0, 1, 1, 1, '#ffffff', { flat: 1 }); }, (g, t) => { const a = g.children[0].geometry.attributes, P = a.position; if (g.userData.f !== S.flag) { g.userData.f = S.flag; const k = new p.T.Color(FLAGS[S.flag]); for (let i = 0; i < P.count; i++) { const d = .86 + .14 * (i % 10 % 2); a.color.setXYZ(i, k.r * d, k.g * d, k.b * d); } a.color.needsUpdate = true; } for (let i = 0; i < P.count; i++) { const x = P.getX(i); P.setZ(i, sin(x * 2.6 - t * (3 + S.rough * 5)) * .13 * x); } P.needsUpdate = true; g.position.y = 1 + 3.35 * S.hoist; });
    p.soft(10.35, 1.05, -7.35, 2.7, 2.3, .16, WHITE, { b: .07 }); ['😊', '✋', '🚫'].forEach((e, i) => { const y = 2.65 - i * .72; p.box(9.55, y - .06, -7.22, .06, .62, .06, WOOD2); p.box(9.95, y + .14, -7.22, .75, .42, .06, FLAGS[i], { flat: 1 }); p.sign(10.95, y - .05, -7.2, e, { w: .62, h: .62, bg: 'none', board: false }); });

    // ---- giá phao, áo phao, ván lướt bên tường phải
    p.soft(11.6, 3.7, .6, .4, .3, 5.6, WOOD2, { b: .08 }); for (const [z, c] of [[-1.3, RED], [.4, SKY], [2.1, ORG]]) buoy(p, 11.4, 2.9, z, .62, { ry: PI / 2, c, lo: 1 }); 
    for (const [z, c, d] of [[-.45, ORG, SUN], [1.25, SUN, RED]]) { p.soft(11.45, .75, z, .5, 1.05, .95, c, { b: .16 }); for (const y of [1, 1.35]) p.box(11.18, y, z, .06, .1, .96, d); p.box(11.18, .8, z, .06, .9, .06, INK); } p.soft(11.45, .4, .4, .7, .28, 3.4, WOOD, { b: .08 }); p.solid(11.4, .4, 1.1, 4.8);
    for (const [z, a, b] of [[4.1, PINK, WHITE], [5.2, AQUA, SUN]]) { p.ball(11.5, 1.75, z, .5, a, { seg: 12, sy: 3.4, sz: 1, ry: 0, rz: .1 }); p.ball(11.36, 1.75, z, .42, b, { seg: 10, sy: 3.6, sz: .3, rz: .1 }); } p.solid(11.5, 4.65, 1, 2.2);
    // ---- thảm biển để tập cứu
    const [sx, sz] = SEA; p.disc(sx, sz, 2.55, '#e9fbff', .06, { seg: 24 }); p.disc(sx, sz, 2.35, '#4fc4ec', .08, { seg: 24 }); p.disc(sx + .2, sz - .1, 1.55, '#7ad8f4', .1, { seg: 20 }); for (let i = 0; i < 6; i++) { const a = i * 1.05; p.raw(mem('gon', T => new T.TorusGeometry(1, .2, 3, 5, PI)), sx + cos(a) * 1.75, .06, sz + sin(a) * 1.75, .26, .26, .26, '#ffffff'); }
    // ---- cua nhỏ, bóng, xô xẻng, lâu đài cát thấp ở góc
    p.at(10.2, 0, 6.5, 0, q => { q.cyl(0, 0, 0, .95, .25, '#eebf74', { seg: 14 }); q.box(0, .2, 0, .85, .5, .6, SAND); for (const s of [-1, 1]) { q.cyl(s * .5, .2, 0, .24, .68, SAND, { seg: 9, r2: .2 }); q.cone(s * .5, .86, 0, .27, .3, ORG, { seg: 9 }); } q.box(0, .2, .32, .26, .32, .04, WOOD2); q.post(0, 0, .95); });
    for (let i = 0; i < 6; i++) p.raw(mem('goi' + i, T => new T.SphereGeometry(1, 2, 8, i * PI / 3, PI / 3)), -3.9, .6, -3.1, .58, .58, .58, [RED, WHITE, SUN, WHITE, SKY, WHITE][i], { rz: .5, rx: .3, flat: 1 }); p.post(-3.9, -3.1, .6);
    p.cyl(-11, 0, 6, .4, .7, SKY, { r2: .52, seg: 12 }); p.ball(-11, .7, 6, .47, SAND, { seg: 9, sy: .5 }); p.cyl(-10.8, .6, 6, .05, .75, RED, { seg: 5, rz: -.4 }); p.post(-11, 6, .55); star(p, -10.1, .1, 6.6, .4, PINK, { rx: -PI / 2 }); conch(p, -5.2, 0, 6.6, .5, '#ffcf9a', '#fff0d8', .4, { seg: 7 }); 
    // đèn phao treo trần
    for (const x of [-5.2]) { p.cyl(x, 5.6, -4.4, .03, 1.4, WOOD2, { seg: 4 }); p.ball(x, 5.3, -4.4, .42, '#fff3b0', { seg: 11, flat: 1 }); p.ring(x, 5.3, -4.4, .46, .07, WOOD2, { rx: PI / 2, seg: 9 }); p.mark('lamp', x, 5.3, -4.4); }
  }

  // ---------- tiện ích khi chơi
  const face = y => { C.player.yaw = y; };
  const every = (m, f) => { C.W.ticks.add(f); m.clean(() => C.W.ticks.delete(f)); return () => C.W.ticks.delete(f); };
  const drops = (m, x, y, z, n = 7, c = '#c8f1ff', r = 1) => { G.sfx('pop'); for (let i = 0; i < n; i++) { const a = i / n * 2 * PI, d = m.prop(p => p.ball(0, 0, 0, .13 + (i % 3) * .04, c, { seg: 6, flat: 1 }), x, y, z, { shadow: false }); d.move(x + cos(a) * r, y - .5, z + sin(a) * r * .6, 650, 1.1).then(() => d.remove()).catch(() => {}); } };
  const wave = () => { note(180, 1.1, 'sine', .08, 420); note(420, 1.3, 'triangle', .03, 160); };

  // lời: [Bum, Bean]
  const L = {
    dolphin: ['Cá heo nhảy kìa!', EN('Look! Dolphins! Jump, jump!')], whale: ['Cá voi phun nước kìa!', EN('Look! A big whale!')], fly: ['Cá chuồn bay trên mặt nước!', EN('Look! Flying fish!')],
    listen: ['Áp tai vào, nghe rì rào như sóng!', EN('Listen! It sounds like the sea!')], pearl: ['Trai mở vỏ rồi. Có ngọc trai!', EN('Wow! A shiny pearl!')],
    soft: ['Mình chạm thật nhẹ thôi nhé!', EN('Touch gently!')], star: ['Sao biển này có năm cánh!', EN('A starfish! Five arms!')], crab: ['Bạn cua thích bò ngang!', EN('A crab! It walks sideways!')], turtle: ['Rùa biển bơi bằng chân chèo!', EN('A sea turtle! Swim, swim!')],
    f0: ['Cờ xanh: biển êm rồi!', EN('Green flag! The sea is calm.')], f1: ['Cờ vàng: có sóng, phải cẩn thận!', EN('Yellow flag! Be careful!')], f2: ['Cờ đỏ: không được xuống nước!', EN('Red flag! No swimming!')],
    help: ['Bạn thú bông cần giúp! Ném phao nào!', EN('Help! Throw the ring!')], safe: ['Kéo vào bờ. Cứu được bạn rồi!', EN('Pull! You are safe now!')],
    chime: ['Mỗi vỏ sò hát một nốt nhạc!', EN('Ding, ding! The shells sing!')],
  }, t = k => L[k][bean() ? 1 : 0], all = (...ks) => () => ks.flatMap(k => L[k]);

  const TUNES = [[0, 1, 2, 3, 4, 3, 2, 0], [0, 2, 4, 2, 0, 2, 4, 4], [4, 3, 2, 1, 0, 0, 2, 4], [0, 0, 3, 3, 4, 4, 3, 2]];

  C.room({
    id: 'r_beach', block: 'beach', door: [1.2, -2.3], icon: '🛟', name: 'Chòi Cứu Hộ', size: [24, 15], wall: '#e4f6fb', floor: '#f4dcae', plank: '#e3c088', bg: '#a9e4ff', high: 7,
    build,
    people: [
      { at: [-5.3, -5.4], face: -.3, look: { kind: 'rabbit', top: '#b48cff', bottom: '#8f6fd8', apron: '#fff3df', glasses: true, hat: 'straw', hatColor: '#ff8fab', extraBody(p) { p.at(.72, .5, .32, 0, q => { q.cyl(0, 0, 0, .26, .3, '#c98a4b', { r2: .34, seg: 10 }); q.ring(0, .34, 0, .3, .035, '#a86a35', { seg: 12 }); q.ball(-.1, .33, .05, .14, '#ff8fab', { seg: 7 }); q.ball(.12, .33, -.02, .13, '#ffd23f', { seg: 7 }); }); } } },
      { at: [11, -2.7], face: -.9, look: { kind: 'frog', top: '#f4574f', bottom: '#fffaf0', belly: '#eaffd0', shoes: '#ffd23f', hat: 'cap', hatColor: '#ffd23f', extraBody(p) { p.ring(0, 1.36, .05, .37, .03, '#3f6fd8', { rx: PI / 2 + .35, seg: 14 }); p.ball(0, 1.14, .5, .1, '#ffd23f', { seg: 8 }); p.box(0, .86, .47, .3, .1, .05, '#ffffff'); p.box(0, .76, .47, .1, .3, .05, '#ffffff'); } } },
    ],
    spots: [
      { // ngắm biển: mỗi lần một loài
        id: 'kinh', at: [0, -3.5], icon: '🔭', name: 'Ngắm biển', h: 4.1, lines: all('dolphin', 'whale', 'fly'),
        async run(m, y) {
          const k = S.sea, X = C.in.x, Z = C.in.z - 7.2; S.sea = { dolphin: 'whale', whale: 'fly', fly: 'dolphin' }[k];
          m.freeze(true); C.pal.spot = { x: X - 2.3, z: C.in.z - 4.3 }; await m.walk(X + .1, C.in.z - 3.9); face(PI); m.shot({ x: X, z: C.in.z - 5.6, y: 3.1, yaw: 0, dist: 7.6, pitch: .14 }); G.sfx('pop'); await m.tween(700, () => { });
          const talk = m.say(t(k)); talk.catch(() => {});
          if (k === 'whale') {
            const w = m.prop(p => whale(p), X - .3, .9, Z, { shadow: false, s: .8 }); wave(); await m.tween(1500, u => { w.g.position.y = .9 + u * 2.15; w.g.rotation.z = .25 - u * .2; });
            for (let r = 0; r < 2; r++) { note(300, .7, 'sine', .1, 900); const j = Array.from({ length: 9 }, (_, i) => m.prop(p => p.ball(0, 0, 0, .13, '#ffffff', { seg: 6, flat: 1 }), X - .2, 3.7, Z, { shadow: false })); await m.tween(1300, u => j.forEach((d, i) => { const a = (i % 3 - 1) * .55, v = Math.max(0, u * 1.25 - i * .03); d.g.position.set(X - .2 + a * v * 1.4, 3.7 + sin(Math.min(1, v) * PI) * 1.35, Z + .05); })); j.forEach(d => d.remove()); }
            await m.tween(1400, u => { w.g.position.y = 3.05 - u * 2.3; w.g.position.x = X - .3 + u * .8; w.g.rotation.z = -u * .3; });
          } else {
            const n = k === 'fly' ? 5 : 2 + Math.floor(Math.random() * 3), A = Array.from({ length: n }, () => m.prop(p => (k === 'fly' ? flyfish(p) : dolphin(p)), X, .4, Z, { shadow: false, s: k === 'fly' ? 1.05 : .78 })), hi = k === 'fly' ? 2.1 : 2.25, gap = .27;
            for (let r = 0; r < 2; r++) { const d = r ? -1 : 1; let heard = -1; A.forEach(a => { a.g.rotation.y = d > 0 ? 0 : PI; }); await m.tween(3100, u => A.forEach((a, i) => { const v = Math.max(0, Math.min(1, (u * (1 + gap * (n - 1)) - i * gap))); if (v > .1 && heard < i) { heard = i; note(1300 + i * 120, .12, 'sine', .07, 2100); } a.g.position.set(X + d * (-2.5 + v * 5), 1.15 + sin(v * PI) * hi, Z); a.g.rotation.z = cos(v * PI) * (k === 'fly' ? .5 : .85); })); }
          }
          await talk; m.shot(null); await m.play('cheer', 900);
        },
      },
      { // vỏ ốc và trai ngọc
        id: 'ngoc', at: [-8.6, -2.3], icon: '🐚', name: 'Nghe vỏ ốc', h: 4.3, lines: all('listen', 'pearl'),
        async run(m, y) {
          const cx = C.in.x + CLAM[0], cz = C.in.z + CLAM[2]; m.freeze(true); C.pal.spot = { x: y.x + 2.4, z: y.z + .3 }; await m.walk(y.x - .3, y.z); face(.5); m.shot({ x: cx + .4, z: cz + 2.6, y: 1.9, yaw: .15, dist: 10, pitch: .26 }); S.open = 0;
          const P = C.player, o = m.prop(p => conch(p, .35, -.5, 0, 1, '#ff9f8a', '#ffe2c4', 0, { seg: 10 }), P.x + 1.5, .5, P.z, { shadow: false, s: .7 }); await m.tween(800, u => { o.g.position.set(P.x + 1.5 - u * .55, .64 + u * 1.15, P.z + .1); });
          const talk = m.say(t('listen')); talk.catch(() => {}); for (let i = 0; i < 2; i++) { wave(); const r = m.prop(p => { for (let k = 0; k < 3; k++) p.ring(0, 0, 0, .5 + k * .32, .045, ['#8fdcff', '#c8f1ff', '#ffffff'][k], { seg: 18, flat: 1 }); }, P.x + 1, 1.7, P.z + .3, { shadow: false }); await m.tween(1200, u => { r.g.scale.setScalar(.2 + u * 1.15); r.g.position.y = 1.84 + u * .5; o.g.rotation.z = sin(u * PI * 4) * .08; }); r.remove(); }
          await talk; await m.tween(500, u => { o.g.scale.setScalar(.7 * (1.001 - u)); }); face(PI);
          S.pearl = (S.pearl + 1 + Math.floor(Math.random() * 3)) % PEARL.length; S.open = 1; [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => note(f, .5, 'triangle', .1), i * 160));
          const tw = Array.from({ length: 8 }, (_, i) => m.prop(p => star(p, 0, 0, 0, .2, i % 2 ? SUN : '#ffffff'), cx, 2, cz + 1.4, { shadow: false })); const said = m.say(t('pearl')); said.catch(() => {}); await m.tween(1900, u => tw.forEach((s, i) => { const a = i / 8 * 2 * PI + u * 2; s.g.position.set(cx + cos(a) * (.4 + u * 1.7), 2 + u * 1.2 + sin(a) * u * 1.1, cz + 2); s.g.scale.setScalar(.001 + sin(u * PI)); s.g.rotation.z = u * 5; })); await said; await m.play('cheer', 900);
        },
      },
      { // hồ chạm
        id: 'ho', at: [-4.5, 3.1], icon: '🦀', name: 'Hồ chạm', h: 3, lines: all('soft', 'star', 'crab', 'turtle'),
        async run(m, y) {
          const k = ['star', 'crab', 'turtle'][S.pool++ % 3], cx = C.in.x + POOL[0], cz = C.in.z + POOL[1]; m.freeze(true); C.pal.spot = { x: y.x + .1, z: y.z - 1.9 }; await m.walk(y.x - .35, y.z); face(-PI / 2); m.shot({ x: cx + 1.4, z: cz + .2, y: 1.2, yaw: .2, dist: 8.5, pitch: .48 }); drops(m, cx + .9, .8, cz + .3); await m.say(t('soft'));
          const a = m.prop(p => (k === 'star' ? starfish(p) : k === 'crab' ? crab(p) : turtle(p)), cx + .7, 0, cz + .5, { s: k === 'turtle' ? .95 : 1, shadow: false }); a.g.rotation.y = .5; drops(m, cx + .7, .9, cz + .5, 9); await m.tween(900, u => { a.g.position.y = .14 + u * .72; });
          const talk = m.say(t(k)); talk.catch(() => {}); 
          if (k === 'star') { for (let r = 0; r < 5; r++) { note(NOTE[r], .3, 'triangle', .1); const b = m.prop(p => star(p, 0, 0, 0, .22, SUN), cx + .7, 1.2, cz + .5, { shadow: false }); const q = r / 5 * 2 * PI; b.move(cx + .7 + sin(q) * 1.25, 1.75, cz + .5 - cos(q) * 1.05, 500, .4).catch(() => {}); await m.tween(480, u => { a.g.rotation.y = .5 + (r + u) * .5; a.g.position.y = .86 + sin(u * PI) * .16; }); } await m.tween(700, u => { a.g.rotation.x = u * .7; a.g.position.y = .86 + u * .35; }); }
          if (k === 'crab') for (let r = 0; r < 4; r++) { note(900, .05, 'square', .05); setTimeout(() => note(900, .05, 'square', .05), 130); const s = r % 2 ? -1 : 1; await m.tween(750, u => { const v = s > 0 ? u : 1 - u; a.g.position.x = cx + .7 - v * 1.7; a.g.position.y = .8 + Math.abs(sin(u * PI * 4)) * .1; a.g.rotation.z = sin(u * PI * 6) * .08; }); }
          if (k === 'turtle') { wave(); await m.tween(3600, u => { const b = u * 2 * PI; a.g.position.set(cx + .1 + cos(b) * .75, .84 + sin(u * PI * 6) * .05, cz + .3 + sin(b) * .8); a.g.rotation.y = -b; a.g.rotation.z = sin(u * PI * 8) * .1; }); }
          await talk; await m.tween(700, u => { a.g.position.y = .86 - u * .9; a.g.scale.setScalar(1.001 - u * .7); }); drops(m, a.g.position.x, .8, a.g.position.z, 6); a.remove(); await m.play('cheer', 800);
        },
      },
      { // kéo cờ: sóng trong cửa sổ đổi theo cờ
        id: 'co', at: [9.3, -3.7], icon: '🚩', name: 'Kéo cờ', h: 3.8, lines: all('f0', 'f1', 'f2'),
        async run(m, y) {
          const nx = (S.flag + 1 + Math.floor(Math.random() * 2)) % 3, fx = C.in.x + POLE[0], fz = C.in.z + POLE[1]; m.clean(() => { S.hoist = 1; }); m.freeze(true); C.pal.spot = { x: fx - 1.7, z: fz + 2.8 }; await m.walk(fx + .2, fz + 1.75); face(PI); m.shot({ x: fx - 2.4, z: fz + .5, y: 3, yaw: -.1, dist: 11, pitch: .2 });
          let c = 0; const crank = u => { if (u * 7 > c) { c++; note(260 + c * 25, .08, 'square', .05); } C.hero.a.root.position.y += Math.abs(sin(u * PI * 7)) * .12; }; 
          let U = -1; const off = every(m, () => { if (U >= 0) crank(U); }); await m.tween(1300, u => { U = u; S.hoist = 1 - u; }); S.flag = nx; c = 0; G.sfx('star'); await m.tween(2300, u => { U = u; S.hoist = u; }); off(); wave(); await m.say(t('f' + nx)); if (nx === 0) await m.play('cheer', 1000); else await m.tween(900, () => { });
        },
      },
      { // ném phao cứu bạn thú bông
        id: 'phao', at: [7.4, .9], icon: '🛟', name: 'Ném phao', h: 3.2, lines: all('help', 'safe'),
        async run(m, y) {
          const sx = C.in.x + SEA[0] + (Math.random() - .5) * 1.4, sz = C.in.z + SEA[1] + .4, P = C.player, T = window.THREE; m.freeze(true); C.pal.spot = { x: y.x + 2.2, z: y.z + .2 }; await m.walk(y.x - .7, y.z); face(.0); m.shot({ x: y.x - .6, z: y.z + 1.8, y: 1.2, yaw: -.28, dist: 11.5, pitch: .46 });
          const q = Math.floor(Math.random() * 3), d = m.prop(plush[q], sx, -.2, sz, { s: .95 }); let pull = 0; every(m, t => { d.g.position.y = (pull > .8 ? .14 : .02) + sin(t * 4) * .07 * (1 - pull); d.g.rotation.z = sin(t * 3) * .16 * (1 - pull); }); drops(m, sx, .5, sz); for (const x of [0, 300]) setTimeout(() => note(2300, .22, 'square', .05, 2500), x);
          const talk = m.say(t('help')); talk.catch(() => {}); const hx = P.x, hz = P.z + .35, b = m.prop(p => buoy(p, 0, 0, 0, .78, { rx: PI / 2 }), hx, 1.6, hz, { shadow: false }), rope = m.prop(p => p.box(0, -.03, .5, .07, .07, 1, '#fff3df', { flat: 1 }), hx, 1.1, hz, { shadow: false }), aim = new T.Vector3(); every(m, () => { rope.g.position.set(hx, 1.15, hz); aim.copy(b.g.position); rope.g.scale.z = Math.max(.01, aim.distanceTo(rope.g.position)); rope.g.lookAt(aim); });
          await m.tween(500, u => { b.g.position.y = 1.74 + u * 1; b.g.rotation.x = -u * .4; }); note(420, .5, 'sine', .1, 900); await m.tween(1100, u => { b.g.position.set(hx + (sx - hx) * u, 2.74 - u * 2.1 + sin(u * PI) * 1.9, hz + (sz - hz) * u); b.g.rotation.x = -.4 + u * .4; b.g.rotation.y = u * 6.28; }); drops(m, sx, .5, sz, 9, '#c8f1ff', 1.4); await talk;
          const said = m.say(t('safe')); said.catch(() => {}); const ex = hx + .2, ez = hz + 1.5; for (let r = 0; r < 3; r++) { note(330 + r * 90, .3, 'triangle', .1, 440 + r * 90); await m.tween(620, u => { const v = (r + u) / 3; pull = v; d.g.position.x = b.g.position.x = sx + (ex - sx) * v; d.g.position.z = b.g.position.z = sz + (ez - sz) * v; b.g.position.y = .64; }); }
          G.sfx('win'); await Promise.all([said, m.tween(1500, u => { d.g.position.y = .14 + Math.abs(sin(u * PI * 3)) * .6; d.g.rotation.y = u * 6.28; b.g.scale.setScalar(1.001 - Math.min(1, u * 2)); rope.g.visible = false; }), m.play('cheer', 1500)]);
        },
      },
      { // chuông gió: mỗi lần một điệu
        id: 'chuong', at: [5.6, -4.1], icon: '🎐', name: 'Chuông gió vỏ sò', h: 5.4, lines: all('chime'),
        async run(m, y) {
          const hx = C.in.x + CH[0], hz = C.in.z + CH[1], tune = pick(TUNES); m.freeze(true); C.pal.spot = { x: hx - 2.1, z: hz + 2.4 }; await m.walk(hx, hz + 1.9); face(PI); m.shot({ x: hx, z: hz + .6, y: 2.7, yaw: .12, dist: 9.2, pitch: .22 }); await m.tween(500, () => { });
          const ding = i => { S.swing[i] = 1; note(NOTE[i], .9, 'sine', .16); note(NOTE[i] * 2, .5, 'triangle', .05); const n = m.prop(p => { p.ball(0, 0, 0, .17, SHELLC[i], { seg: 8, sy: .8, flat: 1 }); p.box(.14, 0, 0, .05, .6, .05, SHELLC[i], { flat: 1 }); p.box(.25, .48, 0, .26, .12, .05, SHELLC[i], { flat: 1 }); }, hx + SX(i), 4.3 - SY(i), hz + .5, { shadow: false }); n.move(hx + SX(i) * 1.9, 5.2, hz + .9, 1300, .3).then(() => n.remove()).catch(() => {}); };
          const talk = m.say(t('chime')); talk.catch(() => {}); for (const i of tune) { ding(i); await m.tween(430, () => { }); } await talk; [0, 1, 2, 3, 4].forEach(i => setTimeout(() => { S.swing[i] = 1; note(NOTE[i], .8, 'sine', .12); }, i * 90)); await m.play('cheer', 1200);
        },
      },
    ],
  });
})();


// ===== Trong nhà: "Nhà mẫu đang xây" ở Công Trường Khối Màu. Nửa trái đã xong (giấy dán tường, cửa sổ, đèn chùm), nửa phải còn khung gỗ, gạch, giàn giáo, mái chưa lợp thấy trời =====
// Sáu việc thật: xây tường so le, bàn bản vẽ, máy trộn đúc thú, pha màu lăn sơn, nối mạch đèn, ròng rọc. Thứ bé làm ra được giữ lại trong phòng (biến S).
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, EN = C.EN, sin = Math.sin, cos = Math.cos, bean = () => G.KID === 'bean';
  const SUN = '#ffcb45', CREAM = '#fff3dc', CORAL = '#ff7a6b', TEAL = '#45b5c4', LEAF = '#7bcf6a', GRAPE = '#a98bf0', SKY = '#6db8f5', PEACH = '#ff9f55', INK = '#2b3560', STEEL = '#b9c6d6', WOOD = '#dba263', WOOD2 = '#c98a4b', DARK = '#8a5a34', AIR = '#bfe8ff', CEM = '#c9c4ba';
  const flat = { rx: PI / 2, flat: 1 }, rnd = n => Math.floor(Math.random() * n);
  const last = {}, pick = (k, n, used = []) => { const all = Array.from({ length: n }, (_, i) => i).filter(i => i !== last[k]), l = all.filter(i => !used.includes(i)), q = l.length ? l : all; return (last[k] = q[rnd(q.length)]); };      // ngẫu nhiên, không lặp lần liền trước, tránh món còn đang bày

  // ---------- khối vát cạnh gọn (44 tam giác), dùng cho gạch
  const geo = {};
  const blk = (q, x, y, z, w, h, d, c, o = {}) => {
    const b = Math.min(o.b || .07, w / 3, h / 3, d / 3), key = [w, h, d, b].map(v => v.toFixed(3)).join();
    if (!geo[key]) {
      const P = [], N = [], I = [], H = [w / 2, h / 2, d / 2], id = {}, sg = [-1, 1];
      for (let a = 0; a < 3; a++) for (const s of sg) for (const u of sg) for (const v of sg) { const k = [0, 0, 0], n = [0, 0, 0], e = [(a + 1) % 3, (a + 2) % 3], c3 = [0, 0, 0]; k[a] = s * H[a]; k[e[0]] = u * (H[e[0]] - b); k[e[1]] = v * (H[e[1]] - b); n[a] = s; c3[a] = s; c3[e[0]] = u; c3[e[1]] = v; id[a + ':' + c3] = P.length / 3; P.push(k[0], k[1] + h / 2, k[2]); N.push(...n); }
      const tri = (i, j, k, out) => { const p = m => [P[m * 3], P[m * 3 + 1], P[m * 3 + 2]], A = p(i), B = p(j), D = p(k), e = B.map((v, m) => v - A[m]), g = D.map((v, m) => v - A[m]); const dot = (e[1] * g[2] - e[2] * g[1]) * out[0] + (e[2] * g[0] - e[0] * g[2]) * out[1] + (e[0] * g[1] - e[1] * g[0]) * out[2]; I.push(...(dot > 0 ? [i, j, k] : [i, k, j])); };
      const quad = (i, j, k, l, out) => { tri(i, j, k, out); tri(j, l, k, out); }, V = (a, c3) => id[a + ':' + c3];
      for (let a = 0; a < 3; a++) { const e = (a + 1) % 3, g = (a + 2) % 3, mk = (x1, x2, x3) => { const m = [0, 0, 0]; m[a] = x1; m[e] = x2; m[g] = x3; return m; };
        for (const s of sg) { quad(V(a, mk(s, -1, -1)), V(a, mk(s, 1, -1)), V(a, mk(s, -1, 1)), V(a, mk(s, 1, 1)), mk(s, 0, 0)); for (const u of sg) quad(V(a, mk(s, u, -1)), V(e, mk(s, u, -1)), V(a, mk(s, u, 1)), V(e, mk(s, u, 1)), mk(s, u, 0)); } }
      for (const i of sg) for (const j of sg) for (const k of sg) tri(V(0, [i, j, k]), V(1, [i, j, k]), V(2, [i, j, k]), [i, j, k]);
      const T = window.THREE, g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setIndex(I); geo[key] = g;
    }
    return q.raw(geo[key], x, y, z, 1, 1, 1, c, o);
  };
  // hình rẻ tiền: chấm tròn 20 tam giác, đồng xu và tấm phẳng (mặt quay về nam; nằm ngửa thì rx: -PI / 2)
  const cheap = {}, G3 = (k, f) => cheap[k] || (cheap[k] = f(window.THREE)), face = { rx: -PI / 2, flat: 1 };
  const dot = (q, x, y, z, r, c, o = {}) => q.raw(G3('dot', T => { const g = new T.IcosahedronGeometry(1, 0); g.setAttribute('normal', g.attributes.position.clone()); return g; }), x, y, z, r, r * (o.sy || 1), r * (o.sz || 1), c, o);
  const coin = (q, x, y, z, r, c, n = 10, o) => q.raw(G3('coin' + n, T => new T.CircleGeometry(1, n)), x, y, z, r, r, r, c, { flat: 1, ...o });
  const quad = (q, x, y, z, w, h, c, o) => q.raw(G3('quad', T => new T.PlaneGeometry(1, 1)), x, y, z, w, h, 1, c, { flat: 1, ...o });
  // như quad nhưng pháp tuyến hướng lên trời, để mặt khuất nắng (tường trái, mặt dưới mái) vẫn sáng
  const lit = (q, x, y, z, w, h, c, o) => q.raw(G3('lit', T => { const g = new T.PlaneGeometry(1, 1), n = g.attributes.normal; for (let i = 0; i < n.count; i++) n.setXYZ(i, 0, .8, .6); return g; }), x, y, z, w, h, 1, c, { flat: 1, ...o });
  // hình phẳng cắt giấy: sao, tim, lá, mây, cá… quay mặt về nam
  const shapeG = {}; const cut = (q, kind, x, y, z, s, c, rz = 0) => {
    const T = window.THREE; if (!shapeG[kind]) {
      const h = new T.Shape();
      if (kind === 'sao') for (let i = 0; i < 10; i++) { const r = i % 2 ? .45 : 1, a = i * PI / 5; h[i ? 'lineTo' : 'moveTo'](sin(a) * r, cos(a) * r); }
      if (kind === 'tim') { h.moveTo(0, -.9); h.bezierCurveTo(-1.5, .2, -.8, 1.2, 0, .5); h.bezierCurveTo(.8, 1.2, 1.5, .2, 0, -.9); }
      if (kind === 'la') { h.moveTo(0, -1); h.quadraticCurveTo(-1, .1, 0, 1); h.quadraticCurveTo(1, .1, 0, -1); }
      if (kind === 'ca') { h.moveTo(-1, .55); h.lineTo(-.5, .05); h.quadraticCurveTo(.3, .9, 1, 0); h.quadraticCurveTo(.3, -.9, -.5, -.05); h.lineTo(-1, -.55); }
      if (kind === 'may') { h.moveTo(-1, -.4); h.quadraticCurveTo(-1.3, .25, -.6, .2); h.quadraticCurveTo(-.4, .85, .15, .45); h.quadraticCurveTo(.75, .7, .75, .1); h.quadraticCurveTo(1.25, -.1, .9, -.4); }
      if (kind === 'trang') { h.moveTo(.3, 1); h.quadraticCurveTo(-1.1, .8, -.9, -.2); h.quadraticCurveTo(-.6, -1.2, .6, -.9); h.quadraticCurveTo(-.7, -.1, .3, 1); }
      shapeG[kind] = new T.ShapeGeometry(h, 5);
    }
    return q.raw(shapeG[kind], x, y, z, s, s, s, c, { rz, flat: 1 });
  };

  // ---------- hình vẽ trong biển (tự vẽ)
  const ic = s => `<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="#fffaf0" stroke="#2b3560" stroke-width="4"/>${s}</svg>`;
  const IC = {
    xay: ic('<g fill="#ff7a6b" stroke="#2b3560" stroke-width="2.5"><path d="M20 16h24v10H20zM10 27h21v10H10zM33 27h21v10H33zM20 38h24v10H20z"/></g>'),
    ve: ic('<rect x="13" y="16" width="38" height="32" rx="3" fill="#3f7fd0"/><path d="M20 42V31l12-9 12 9v11z M29 42v-7h6v7" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>'),
    tron: ic('<path d="M15 25l22-11 12 21-19 14z" fill="#6db8f5" stroke="#2b3560" stroke-width="3" stroke-linejoin="round"/><path d="M26 19l12 22" stroke="#ffcb45" stroke-width="5"/><path d="M24 52l6-8 8 8" fill="none" stroke="#2b3560" stroke-width="4"/>'),
    son: ic('<rect x="14" y="14" width="32" height="13" rx="4" fill="#ff7a6b" stroke="#2b3560" stroke-width="3"/><path d="M46 20h6v13H33v7" fill="none" stroke="#2b3560" stroke-width="3.5"/><rect x="29" y="40" width="8" height="14" rx="3" fill="#ffcb45" stroke="#2b3560" stroke-width="2.5"/>'),
    dien: ic('<path d="M32 11a15 15 0 0 1 8 28v6H24v-6a15 15 0 0 1 8-28z" fill="#ffd94d" stroke="#2b3560" stroke-width="3"/><path d="M25 50h14" stroke="#2b3560" stroke-width="5" stroke-linecap="round"/><path d="M27 27l5 5 5-5" fill="none" stroke="#e8752d" stroke-width="3"/>'),
    rong: ic('<circle cx="32" cy="21" r="10" fill="#ffcb45" stroke="#2b3560" stroke-width="3"/><path d="M22 21v26M42 21v14" stroke="#8a5a34" stroke-width="3.5"/><rect x="35" y="35" width="15" height="14" fill="#ff9f55" stroke="#2b3560" stroke-width="3"/>'),
  };
  const PLAN = `<svg viewBox="0 0 150 100"><rect width="150" height="100" rx="3" fill="#2f6fc4"/><g stroke="#5e97de" stroke-width=".8">${Array.from({ length: 14 }, (_, i) => `<path d="M${(i + 1) * 10} 0V100"/>`).join('')}${Array.from({ length: 9 }, (_, i) => `<path d="M0 ${(i + 1) * 10}H150"/>`).join('')}</g><g fill="none" stroke="#fff" stroke-width="2.6" stroke-linejoin="round"><path d="M12 82V46L38 22L64 46V82Z M30 82V62H44V82 M20 52h10v9H20z M46 52h10v9H46z"/><path d="M84 20H138V82H84Z M84 50H112 M112 20V40 M112 60V82"/><path d="M112 40A20 20 0 0 1 126 50" stroke-dasharray="3 2"/></g><path d="M12 91H64M12 88v6M64 88v6" stroke="#ffe07a" stroke-width="2"/></svg>`;
  const scene2 = W => `<svg viewBox="0 0 ${W} 100" preserveAspectRatio="none"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${AIR}"/><stop offset="1" stop-color="#e9f8ff"/></linearGradient></defs><rect width="${W}" height="100" fill="url(#g)"/><g fill="#fff"><path d="M14 30q2-9 11-7q5-9 13-2q9-1 8 9z"/><path d="M${W - 42} 20q2-7 9-6q4-7 11-1q8-1 7 7z"/><path d="M${W * .52} 44q1-6 7-5q4-6 9-1q6 0 6 6z"/></g><circle cx="${W - 16}" cy="38" r="8" fill="#ffe07a"/><g fill="#a9d3ea"><path d="M8 80V56h13v24zM24 80V46h11v34zM${W * .6} 80V52h14v28zM${W * .74} 80V60h10v20z"/></g><g stroke="#ffb84d" stroke-width="2.4" fill="none"><path d="M52 82V36M44 40H84M52 36l24 4M76 40v12"/></g><rect x="71" y="52" width="10" height="9" fill="#a98bf0"/><path d="M0 82Q${W * .25} 62 ${W * .5} 78T${W} 72V100H0z" fill="#a5dd8a"/><path d="M0 92Q${W * .3} 80 ${W * .62} 90T${W} 86V100H0z" fill="#7fcb6c"/></svg>`;

  // ---------- trạng thái giữ lại của phòng, và các nhóm hình dựng lúc bé vào lần đầu
  const S = { on: false, wall: { n: 3, pal: 0 }, models: [], cast: [], paint: { c: '#ffd9a0', k: 'sao', s: '#ffffff' }, lit: -1, loft: [], spin: .5, tilt: .78, wheel: 0, lever: 0, joy: 0 };
  const M = {};                                                                  // nhóm THREE đang có trong phòng
  const add = f => { const p = new C.Paint(); f(p); const g = p.mesh(); M.H.add(g); return g; };
  const drop = g => { if (!g) return null; if (g.parent) g.parent.remove(g); g.traverse(k => k.geometry && !k.isInstancedMesh && k.geometry.dispose()); return null; };

  // ===== 1. TƯỜNG GẠCH: 7 hàng, hàng chẵn hàng lẻ so le; hàng 2 tới 5 chừa ô cửa sổ
  const WX = 5.4, WZ = -7.75, BH = .5, ROWS = 7, WPAL = [['#e8705c', '#f3907a', '#d95f4e'], ['#5fb0ee', '#8ac9f7', '#4a9be0'], ['#7bcf6a', '#a0e08e', '#62bb55'], ['#a98bf0', '#c6b0f8', '#957ae0'], ['#ffc94d', '#ffdd85', '#f5b32e']];
  const row = j => (j >= 2 && j <= 5 ? (j % 2 ? [[-2.7, .6], [-1.8, 1.2], [1.8, 1.2], [2.7, .6]] : [[-2.4, 1.2], [-1.5, .6], [1.5, .6], [2.4, 1.2]]) : j % 2 ? [[-2.7, .6], [-1.8, 1.2], [-.6, 1.2], [.6, 1.2], [1.8, 1.2], [2.7, .6]] : [-2.4, -1.2, 0, 1.2, 2.4].map(x => [x, 1.2]));
  const brick = (p, x, y, w, c) => blk(p, x, y + .03, 0, w - .07, BH - .06, .72, c);
  const wallPaint = (p, n, pal) => { for (let j = 0; j < n; j++) { const hole = j >= 2 && j <= 5; if (hole) for (const s of [-1, 1]) p.box(s * 2.1, j * BH, 0, 1.78, BH, .6, '#f6ead2', { flat: 1 }); else p.box(0, j * BH, 0, 5.98, BH, .6, '#f6ead2', { flat: 1 }); row(j).forEach(([x, w], i) => brick(p, x, j * BH, w, WPAL[pal][(i * 2 + j) % 3])); } };
  const winPaint = (p, full) => {
    for (const s of [-1, 1]) p.box(s * 1.1, 1, 0, .2, 2, .8, '#ffffff'); p.box(0, 2.82, 0, 2.4, .2, .84, '#ffffff'); p.box(0, 1, 0, 2.4, .16, .9, '#ffffff'); p.box(0, 1.16, 0, .1, 1.7, .14, '#ffffff'); p.box(0, 1.95, 0, 2, .1, .14, '#ffffff'); p.box(0, 1.16, -.12, 2, 1.7, .05, '#a5defa', { top: '#e2f6ff' });
    if (full) { p.box(0, .98, .62, 2.1, .36, .4, WOOD2); for (let i = 0; i < 5; i++) { p.cyl(-.8 + i * .4, 1.3, .62, .03, .3, '#4aa84e', { seg: 4 }); p.ball(-.8 + i * .4, 1.68, .62, .15, ['#ff7aa2', '#ffd23f', '#ffffff', '#ff9f43', '#b48cff'][i], { seg: 6 }); } p.at(1.75, ROWS * BH, 0, -.4, q => { q.ball(0, .3, 0, .3, '#5fc9f3', { seg: 8, sz: 1.2 }); q.ball(0, .62, .18, .22, '#5fc9f3', { seg: 8 }); q.cone(0, .6, .36, .08, .2, '#ff9f43', { seg: 5, rx: PI / 2 }); for (const s of [-1, 1]) q.ball(s * .12, .68, .35, .04, INK, { seg: 5 }); q.box(0, .36, -.5, .22, .06, .4, '#3fa9e0', { rx: .3 }); }); }
  };
  const drawWall = () => { drop(M.wall); M.wall = add(p => { wallPaint(p, S.wall.n, S.wall.pal); if (S.wall.n >= ROWS) winPaint(p, true); }); M.wall.position.set(WX, .05, WZ); };

  // ===== 2. NHÀ MẪU trên giấy: mỗi kiểu là vài lớp, vẽ quanh gốc, cỡ chừng 1,5
  const HOUSES = [
    { v: 'Nhà sàn có chân cao, sàn nhà chẳng bị ướt.', e: EN('This house stands on legs!'), parts: [
      p => { p.box(0, 0, 0, 1.7, .05, 1.3, '#9adf86'); for (const x of [-.55, 0, .55]) for (const z of [-.35, .35]) p.cyl(x, .05, z, .05, .5, DARK, { seg: 5 }); },
      p => { p.box(0, .52, 0, 1.45, .08, 1.1, WOOD); p.box(0, .6, -.05, 1.15, .55, .75, '#f3c587'); },
      p => { p.box(0, .6, .34, .26, .42, .04, DARK); for (const s of [-1, 1]) p.box(s * .36, .76, .34, .22, .22, .04, '#8fd9ff'); for (let i = 0; i < 4; i++) p.box(0, .1 + i * .12, .85 - i * .09, .32, .05, .1, WOOD2); },
      p => p.roof(0, 1.13, -.02, 1.3, .62, 1.6, '#c98a3a', { ry: PI / 2, top: '#e8b45c' }), p => { p.cyl(-.75, .05, .45, .03, .5, DARK, { seg: 4 }); p.ball(-.75, .68, .45, .22, '#57b84a', { seg: 6 }); }] },
    { v: 'Nhà ống hẹp mà cao, ở phố có nhiều lắm.', e: EN('A tall, thin house!'), parts: [
      p => { p.box(0, 0, 0, 1.3, .05, 1.2, '#d9d3c7'); p.box(0, .05, 0, .8, .5, .9, '#ff9f8a'); }, p => p.box(0, .55, 0, .8, .48, .86, '#ffe07a'), p => p.box(0, 1.03, 0, .8, .48, .82, '#8fd6e0'),
      p => { p.box(0, .05, .46, .4, .38, .03, DARK); for (const y of [.62, 1.1]) { p.box(0, y, .5, .7, .05, .22, '#fffaf0'); p.box(0, y + .14, .6, .7, .04, .03, '#fffaf0'); p.box(0, y + .05, .43, .3, .3, .03, '#7cc4f5'); } },
      p => { p.box(0, 1.51, 0, .88, .06, .92, '#fffaf0'); p.cyl(.18, 1.57, -.15, .14, .26, STEEL, { seg: 8 }); p.box(-.2, 1.57, .1, .2, .1, .2, WOOD2); p.ball(-.2, 1.74, .1, .12, '#57b84a', { seg: 6 }); }] },
    { v: 'Nhà tuyết xếp bằng khối tuyết, bên trong ấm hơn ngoài.', e: EN('A house made of snow!'), parts: [
      p => p.cyl(0, 0, 0, .95, .06, '#eef8ff', { seg: 14 }), p => p.cyl(0, .06, 0, .72, .34, '#cfeafb', { seg: 12, r2: .66 }), p => p.cyl(0, .4, 0, .66, .32, '#e6f5ff', { seg: 12, r2: .46 }), p => p.cyl(0, .72, 0, .46, .22, '#cfeafb', { seg: 12, r2: .12 }),
      p => { p.cyl(0, .3, .5, .32, .5, '#ffffff', { ...flat, seg: 10 }); p.cyl(0, .3, .82, .2, .2, '#4b78a8', { ...flat, seg: 10 }); p.ball(.78, .16, .35, .16, INK, { seg: 7 }); p.ball(.78, .16, .43, .13, '#fff', { seg: 6 }); p.ball(.78, .38, .37, .12, INK, { seg: 6 }); p.cone(.78, .37, .48, .04, .1, PEACH, { seg: 4, rx: PI / 2 }); }] },
    { v: 'Hải đăng thật cao để tàu ở xa nhìn thấy đèn.', e: EN('The lighthouse helps the boats!'), parts: [
      p => { p.cyl(0, 0, 0, .85, .06, '#6fc3f0', { seg: 14 }); p.cyl(0, .05, 0, .55, .18, '#b9a58c', { seg: 8, r2: .42 }); }, p => p.cyl(0, .22, 0, .34, .4, '#ffffff', { seg: 10, r2: .31 }), p => p.cyl(0, .62, 0, .31, .35, CORAL, { seg: 10, r2: .28 }), p => p.cyl(0, .97, 0, .28, .35, '#ffffff', { seg: 10, r2: .25 }),
      p => { p.cyl(0, 1.32, 0, .36, .05, INK, { seg: 10 }); p.cyl(0, 1.37, 0, .19, .24, '#ffe66b', { seg: 8 }); p.cone(0, 1.6, 0, .27, .22, CORAL, { seg: 10 }); p.box(0, .22, .33, .16, .26, .05, DARK); p.box(.62, .07, .3, .3, .1, .16, WOOD2); p.cone(.62, .17, .3, .1, .3, '#fff', { seg: 3 }); }] },
    { v: 'Nhà trên cây nép giữa vòm lá, có thang để trèo.', e: EN('A house up in a tree!'), parts: [
      p => { p.cyl(0, 0, 0, .8, .05, '#9adf86', { seg: 12 }); p.cyl(0, .05, 0, .2, .7, '#8a5a34', { seg: 7, r2: .14 }); }, p => p.box(0, .72, .06, 1.1, .07, .95, WOOD), p => { p.box(.05, .79, .05, .68, .46, .56, '#ffb566'); p.box(.05, .79, .34, .2, .32, .03, DARK); p.roof(.05, 1.25, .05, .85, .36, .78, CORAL); },
      p => { for (const s of [-1, 1]) p.box(-.42 + s * .08, .05, .56, .03, .74, .03, WOOD2); for (let i = 0; i < 5; i++) p.box(-.42, .14 + i * .14, .56, .16, .03, .03, WOOD2); }, p => { for (const [x, y, z, r] of [[-.45, 1.2, -.25, .36], [.55, 1.15, -.3, .34], [0, 1.6, -.35, .36]]) p.ball(x, y, z, r, '#57b84a', { seg: 7 }); }] },
    { v: 'Nhà nổi nằm trên nước, sóng tới thì bập bềnh.', e: EN('This house floats on water!'), parts: [
      p => p.cyl(0, 0, 0, .95, .07, '#5fb8ee', { seg: 14 }), p => { p.box(0, .06, 0, 1.4, .16, .8, WOOD2); for (const s of [-1, 1]) for (let i = 0; i < 3; i++) p.cyl(-.45 + i * .45, .1, s * .42, .09, .02, SUN, { seg: 6, rx: PI / 2 }); }, p => p.box(-.08, .22, 0, .85, .48, .55, '#8fe0c4'),
      p => { p.box(-.25, .22, .28, .2, .34, .03, CORAL); p.box(.12, .36, .28, .22, .2, .03, '#fffaf0'); }, p => { p.box(-.08, .7, 0, 1, .07, .7, CORAL); p.cyl(.58, .22, 0, .025, .75, INK, { seg: 4 }); p.box(.72, .8, 0, .28, .17, .02, SUN); p.cyl(-.3, .77, -.1, .06, .24, INK, { seg: 5 }); }] },
  ];
  const blue = f => { const p = new C.Paint(), raw = C.Paint.prototype.raw; let i = 0; p.raw = function (g, x, y, z, a, b, c, col, o = {}) { return raw.call(this, g, x, y, z, a, b, c, i++ % 2 ? '#8fc6ff' : '#5c9fea', { ...o, top: null }); }; f(p); return p; };
  const drawModels = () => { drop(M.models); M.models = add(p => S.models.forEach((k, i) => p.at(-1.4 + i * 1.4, 0, 0, 0, q => HOUSES[k].parts.forEach(f => f(q)), .72))); M.models.position.set(0, 3.06, -8.4); };

  // ===== 3. THÚ XI MĂNG đúc khuôn
  const eye = (p, x, y, z) => { for (const s of [-1, 1]) p.ball(s * x, y, z, .045, INK, { seg: 5 }); };
  const BEASTS = [
    (p, c) => { p.cyl(0, .16, 0, .46, .08, c, { seg: 10 }); p.ball(0, .24, -.02, .42, '#8d9a7e', { seg: 9, sy: .82 }); for (let i = 0; i < 5; i++) dot(p, cos(i * 1.257) * .24, .47, -.02 + sin(i * 1.257) * .24, .1, c, { sy: .5 }); dot(p, 0, .58, -.02, .11, c, { sy: .5 }); p.ball(0, .34, .5, .2, c, { seg: 7 }); for (const x of [-.3, .3]) for (const z of [-.22, .25]) p.ball(x, .1, z, .13, c, { seg: 5 }); eye(p, .09, .4, .67); },                                                       // rùa
    (p, c) => { p.ball(0, .3, 0, .32, c, { seg: 8 }); p.ball(0, .62, .1, .24, c, { seg: 8 }); for (const s of [-1, 1]) { p.ball(s * .1, .96, .06, .08, c, { seg: 5, sy: 2.4 }); p.ball(s * .18, .08, .22, .12, c, { seg: 5 }); } eye(p, .09, .66, .32); },                                  // thỏ
    (p, c) => { p.ball(-.08, .4, 0, .36, c, { seg: 9, sz: .7 }); p.ring(-.08, .4, .2, .17, .05, '#ffffff', { seg: 9 }); p.ball(.1, .12, .05, .14, c, { seg: 6, sz: 1.3 }); p.ball(.38, .3, .08, .15, c, { seg: 6, sy: 1.5 }); for (const z of [0, .14]) { p.cyl(.42, .48, z, .03, .22, c, { seg: 4 }); p.ball(.42, .74, z, .06, INK, { seg: 5 }); } },     // ốc sên
    (p, c) => { p.ball(0, .36, 0, .36, c, { seg: 8, sz: 1.15 }); p.ball(0, .52, .36, .27, c, { seg: 8 }); for (const s of [-1, 1]) { p.ball(s * .32, .56, .3, .2, c, { seg: 6, sz: .35 }); for (const z of [-.2, .2]) p.cyl(s * .18, 0, z, .11, .25, c, { seg: 6 }); } for (let i = 0; i < 3; i++) p.ball(0, .44 - i * .13, .64 + i * .04, .09, c, { seg: 5 }); eye(p, .12, .62, .6); },   // voi
    (p, c) => { p.ball(0, .3, 0, .33, c, { seg: 8, sz: 1.25 }); p.ball(0, .64, .24, .22, c, { seg: 8 }); p.box(0, .56, .46, .2, .07, .18, PEACH); p.cone(0, .36, -.36, .14, .28, c, { seg: 5, rx: -.9 }); eye(p, .1, .7, .42); },                                                             // vịt
    (p, c) => { p.ball(0, .3, 0, .32, c, { seg: 8 }); p.ball(0, .66, .08, .26, c, { seg: 8 }); for (const s of [-1, 1]) { p.cone(s * .17, .8, .06, .1, .2, c, { seg: 4 }); p.ball(s * .16, .08, .22, .11, c, { seg: 5 }); } p.ball(.36, .3, -.2, .08, c, { seg: 5, sy: 3 }); eye(p, .09, .7, .32); },   // mèo
  ];
  const TINT = ['#d8d2c6', '#f2b8b0', '#a9cfe8', '#bfe0a8', '#e8d58e', '#cdbdf0'], CX = i => 7.6 + i * 1.12, CZ = 6.6;
  const drawCast = () => { drop(M.cast); M.cast = add(p => S.cast.forEach(([k, c], i) => p.at(CX(i), .36, CZ, 0, q => BEASTS[k](q, TINT[c]), .85))); };

  // ===== 4. MẢNG TƯỜNG SƠN: năm vệt lăn, rồi in hình
  const PX = -9.8, PY = .55, PH = 4.1, PZ = -8.86;
  const MIX = [
    { a: '#ff5548', b: '#ffd23f', c: '#ff9c3f', s: '#ffe9b8', v: 'Màu đỏ trộn với màu vàng, ra màu cam đó con!', e: EN('Red and yellow make orange!') },
    { a: '#ffd23f', b: '#3f86f0', c: '#6cc95a', s: '#e9ffd0', v: 'Màu vàng trộn với xanh dương, ra xanh lá đó con!', e: EN('Yellow and blue make green!') },
    { a: '#ff5548', b: '#3f86f0', c: '#a479e6', s: '#f3e4ff', v: 'Màu đỏ trộn với xanh dương, ra màu tím đó con!', e: EN('Red and blue make purple!') },
    { a: '#ff5548', b: '#ffffff', c: '#ff9db0', s: '#fff4f6', v: 'Màu đỏ trộn với màu trắng, ra màu hồng đó con!', e: EN('Red and white make pink!') },
    { a: '#3f86f0', b: '#ffffff', c: '#86bcfa', s: '#ffffff', v: 'Xanh dương trộn với trắng, ra xanh da trời đó con!', e: EN('Blue and white make light blue!') },
  ], TR = -6.1, STAMP = ['sao', 'tim', 'la', 'ca', 'may', 'trang'];
  const stamps = (p, i, k, c) => { for (let j = 0; j < 3; j++) cut(p, k, i - 2, PH * (.2 + j * .3) + (i % 2 ? .45 : 0), .07, .27, c, (i + j) % 2 ? .18 : -.18); };
  const drawPaint = () => { drop(M.paint); M.paint = add(p => { p.box(0, 0, 0, 5, PH, .1, S.paint.c, { flat: 1 }); for (let i = 0; i < 5; i++) stamps(p, i, S.paint.k, S.paint.s); }); M.paint.position.set(PX, PY, PZ); };
  const LX0 = -7.55, setLift = (x, h) => { M.lift.position.x = x; M.liftX.scale.y = Math.max(.12, h); M.liftT.position.y = .34 + h; };     // xe nâng người

  // ===== 5. ĐÈN: năm chùm, sáng lần lượt theo đường dây
  const strX = i => -12.4 + i * 1.32, strY = i => 6.75 - sin((i % 3 + .5) / 3 * PI) * .32;
  const LAMPS = [
    [[-12.2, 3.05, -1.55, .34]],                                                                                            // đèn đứng
    [[-6.95, 3.62, -8.45, .24], [-2.45, 3.62, -8.45, .24]],                                                                   // hai đèn tường
    Array.from({ length: 6 }, (_, i) => [-6.6 + cos(i * PI / 3) * 1.25, 5.15, -4.3 + sin(i * PI / 3) * 1.25, .22]),           // đèn chùm
    Array.from({ length: 9 }, (_, i) => [strX(i), strY(i), -8.62, .15]),                                                      // dây đèn
    Array.from({ length: 14 }, (_, i) => (i < 5 ? [-1.5 + i * .75, 6.42, -8.45, .12] : i < 10 ? [-1.5 + (i - 5) * .75, 4.88, -8.45, .12] : [i % 2 ? 1.98 : -1.98, i < 12 ? 5.95 : 5.4, -8.45, .12])),       // bóng quanh biển nhà mẫu
  ];
  const THEMES = [['#ffd84a', '#ffbf2e'], ['#ff5d55', '#ffc41f', '#63d64f', '#3fa8ff', '#b06bff'], ['#ff6fbe', '#ff9bd6', '#c77dff'], ['#33c3ff', '#3fe0c0', '#6f8dff'], ['#ff8f2b', '#ffd23f', '#ff6a4a']];
  let glow = null, haloM = null;
  const mats = () => { if (glow) return; const T = window.THREE; glow = new T.MeshBasicMaterial({ vertexColors: true }); const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 2, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.32, 'rgba(255,255,255,.42)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); haloM = new T.MeshBasicMaterial({ map: new T.CanvasTexture(c), vertexColors: true, transparent: true, opacity: .4, depthWrite: false }); };
  const drawLit = (i, th) => {                                                     // một chùm đèn đang sáng: bóng sáng và quầng sáng
    const T = window.THREE, cs = THEMES[th], p = new C.Paint(), P = [], U = [], K = [], I = [], c = new T.Color();
    LAMPS[i].forEach(([x, y, z, r], k) => { const col = cs[k % cs.length]; if (r < .2) dot(p, x, y, z, r * 1.12, col, { flat: 1 }); else p.ball(x, y, z, r * 1.1, col, { seg: r > .3 ? 8 : 6, flat: 1 }); c.set(col); const R = r * 5, b = P.length / 3; for (const [a, d] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { P.push(x + a * R, y + d * R, z + r + .06); U.push((a + 1) / 2, (d + 1) / 2); K.push(c.r, c.g, c.b); } I.push(b, b + 1, b + 2, b, b + 2, b + 3); });
    const g = p.mesh(); g.children[0].material = glow; const h = new T.BufferGeometry(); h.setAttribute('position', new T.Float32BufferAttribute(P, 3)); h.setAttribute('uv', new T.Float32BufferAttribute(U, 2)); h.setAttribute('color', new T.Float32BufferAttribute(K, 3)); h.setIndex(I); const q = new T.Mesh(h, haloM); q.renderOrder = 5; g.add(q); M.H.add(g); return g;
  };
  const lights = th => { M.lit = (M.lit || []).map(drop); M.lit = th < 0 ? [] : LAMPS.map((_, i) => drawLit(i, th)); };
  const EX = -4.7, EZ = -8.72, link = v => { M.link.visible = v; }, lever = u => { S.lever = u; M.lever.rotation.z = .95 * (1 - u); };

  // ===== 6. ĐỒ TRÊN GÁC, đưa lên bằng ròng rọc
  const GOODS = [
    { v: 'Trong thùng là một chậu hoa hướng dương!', e: EN('A sunflower!'), f: p => { p.cyl(0, 0, 0, .22, .35, CORAL, { seg: 8, r2: .28 }); p.cyl(0, .35, 0, .035, .6, '#4aa84e', { seg: 5 }); for (let i = 0; i < 8; i++) p.ball(cos(i * PI / 4) * .23, 1 + sin(i * PI / 4) * .23, 0, .11, SUN, { seg: 5, sz: .5 }); p.ball(0, 1, .03, .17, DARK, { seg: 7, sz: .6 }); } },
    { v: 'Trong thùng là một bạn gấu bông!', e: EN('A teddy bear!'), f: p => { p.ball(0, .3, 0, .3, '#c98a5a', { seg: 8 }); p.ball(0, .72, .04, .25, '#c98a5a', { seg: 8 }); for (const s of [-1, 1]) { p.ball(s * .19, .93, .02, .09, '#c98a5a', { seg: 5 }); p.ball(s * .17, .08, .24, .12, '#e8c39a', { seg: 5 }); p.ball(s * .3, .36, .12, .1, '#c98a5a', { seg: 5 }); } p.ball(0, .67, .24, .1, '#f3dcbc', { seg: 6 }); eye(p, .1, .78, .25); } },
    { v: 'Trong thùng là một quả địa cầu!', e: EN('A globe!'), f: p => { p.cyl(0, 0, 0, .24, .08, WOOD2, { seg: 10 }); p.cyl(0, .08, 0, .04, .2, WOOD2, { seg: 5 }); p.ball(0, .62, 0, .33, '#4db0ee', { seg: 10 }); for (const [a, y, r] of [[.3, .72, .15], [-.4, .55, .13], [2.4, .65, .16], [.7, .45, .1]]) p.ball(sin(a) * .23, y, cos(a) * .23, r, '#7bcf6a', { seg: 6 }); p.ring(0, .62, 0, .4, .025, SUN, { seg: 14 }); } },
    { v: 'Trong thùng là một chồng sách!', e: EN('So many books!'), f: p => { ['#ff7a6b', '#6db8f5', '#ffcb45', '#7bcf6a'].forEach((c, i) => { p.box((i % 2) * .05, i * .16, 0, .72 - i * .05, .15, .5, c, { ry: i * .12 - .15 }); p.box((i % 2) * .05 + .02, i * .16 + .03, .02, .7 - i * .05, .09, .5, '#fffaf0', { ry: i * .12 - .15 }); }); } },
    { v: 'Trong thùng là một chiếc chong chóng!', e: EN('A pinwheel!'), f: p => { p.cyl(0, 0, 0, .2, .2, TEAL, { seg: 8 }); p.cyl(0, .2, 0, .03, .7, WOOD2, { seg: 5 }); for (let i = 0; i < 4; i++) p.ball(cos(i * PI / 2 + .4) * .24, .92 + sin(i * PI / 2 + .4) * .24, .06, .2, [CORAL, SUN, SKY, LEAF][i], { seg: 6, sy: .5, sz: .25, rz: i * PI / 2 + .4 }); p.ball(0, .92, .1, .07, '#fff', { seg: 5 }); } },
    { v: 'Trong thùng là một cây xương rồng nở hoa!', e: EN('A cactus with a flower!'), f: p => { p.cyl(0, 0, 0, .22, .3, GRAPE, { seg: 8, r2: .27 }); p.ball(0, .66, 0, .2, '#4fb36a', { seg: 7, sy: 2 }); for (const s of [-1, 1]) { p.ball(s * .24, .6 + s * .08, 0, .09, '#4fb36a', { seg: 5, sz: 1 }); p.ball(s * .3, .74 + s * .08, 0, .09, '#4fb36a', { seg: 5, sy: 1.6 }); } p.ball(0, 1.08, 0, .12, '#ff7aa2', { seg: 6, sy: .7 }); } },
  ];
  const LY = 3.4, GX = i => 10.45 + i * .72, GZ = -6.25, PWX = 11.3, PWY = 6.55, PWZ = -4.75;                 // sàn gác, chỗ để đồ, bánh xe ròng rọc
  const drawLoft = () => { drop(M.loft); M.loft = add(p => S.loft.forEach((k, i) => p.at(GX(i), LY + .12, GZ, 0, GOODS[k].f, .9))); };
  // dây: một lượt vẽ, n đốt nối từ A tới B, võng xuống sag
  const rope = (n, r, col) => { const T = window.THREE, p = new C.Paint(); p.cyl(0, 0, 0, r, 1, col, { seg: 5, flat: 1 }); const g = p.mesh().children[0].geometry, k = new T.InstancedMesh(g, C.mat(), n), a = new T.Vector3(), b = new T.Vector3(), d = new T.Vector3(), q = new T.Quaternion(), s = new T.Vector3(1, 1, 1), up = new T.Vector3(0, 1, 0), m = new T.Matrix4(); k.frustumCulled = false; M.H.add(k);
    k.put = (x0, y0, z0, x1, y1, z1, sag = 0) => { const y = u => Math.max(.08, y0 + (y1 - y0) * u - sin(u * PI) * sag); for (let i = 0; i < n; i++) { const u = i / n, w = (i + 1) / n; a.set(x0 + (x1 - x0) * u, y(u), z0 + (z1 - z0) * u); b.set(x0 + (x1 - x0) * w, y(w), z0 + (z1 - z0) * w); d.subVectors(b, a); const L = d.length() || .001; q.setFromUnitVectors(up, d.multiplyScalar(1 / L)); s.set(1, L * 1.03, 1); k.setMatrixAt(i, m.compose(a, q, s)); } k.instanceMatrix.needsUpdate = true; }; return k; };
  const crate0 = p => { p.box(0, 0, 0, 1, .12, 1, WOOD2); for (const s of [-1, 1]) { p.box(s * .46, .1, 0, .1, .75, 1, WOOD); p.box(0, .1, s * .46, 1, .75, .1, '#e8b878'); p.box(0, .62, s * .52, 1.06, .14, .05, CORAL); p.cyl(s * .42, .8, 0, .03, .62, '#e9dcc0', { seg: 4, rz: s * .74 }); } p.ball(0, 1.28, 0, .1, INK, { seg: 6 }); };
  const hang = (x, y, z) => { M.crate.position.set(x, y, z); }, CR = [11.75, .05, -4.75];
  const ropes = (hx, hy, hz) => { const c = M.crate.position; M.rA.put(PWX + .42, PWY, PWZ, c.x, c.y + 1.3, c.z); M.rB.put(PWX - .42, PWY, PWZ, hx, hy, hz); }, REST = [10.35, 1.3, -5.45];     // đầu dây buộc vào cọc

  function init(H) {
    M.H = H; M.lit = []; mats(); S.on = true; S.wall.pal = rnd(WPAL.length); S.models = [pick('nha', HOUSES.length)]; S.cast = [[pick('thu', BEASTS.length), rnd(6)]]; S.loft = [pick('do', GOODS.length)]; { const x = MIX[pick('mau', MIX.length)]; S.paint = { c: x.c, k: STAMP[pick('hinh', STAMP.length)], s: x.s }; }
    drawWall(); drawModels(); drawCast(); drawPaint(); drawLoft();
    M.lift = new window.THREE.Group(); H.add(M.lift); const part = f => { const g = add(f); M.lift.add(g); return g; };
    part(p => { blk(p, 0, .12, 0, 1.3, .24, 1, SUN); for (const s of [-1, 1]) for (const z of [-.4, .4]) p.cyl(s * .45, .14, z - .08, .14, .16, INK, { ...flat, seg: 8 }); });
    M.liftX = part(p => { for (const s of [-1, 1]) for (const k of [0, 1]) p.raw(new window.THREE.BoxGeometry(1, 1, 1), 0, .5, s * .36, .09, 1.38, .08, k ? STEEL : '#8fa0b6', { rz: k ? .82 : -.82 }); }); M.liftX.position.y = .34;
    M.liftT = part(p => { p.box(0, 0, 0, 1.3, .1, 1, CORAL); for (const s of [-1, 1]) { p.box(s * .62, .1, -.05, .06, .8, .06, INK); p.box(s * .62, .85, 0, .06, .06, .95, SUN); } }); M.lift.position.z = -7.55; setLift(LX0, .15);
    M.link = add(p => { p.cyl(-.42, 0, 0, .07, .84, CORAL, { seg: 6, rz: -PI / 2, flat: 1 }); for (const s of [-1, 1]) p.ball(s * .42, 0, 0, .14, SUN, { seg: 7 }); }); M.link.position.set(EX, 1.62, EZ + .16); link(false);
    M.lever = add(p => { p.box(0, 0, 0, .12, .75, .1, STEEL); p.ball(0, .8, 0, .15, CORAL, { seg: 8 }); }); M.lever.position.set(EX + 1.05, 2.5, EZ + .2); lever(0);
    M.wire = rope(14, .055, CORAL); M.wire.visible = false; M.rA = rope(1, .045, '#e9dcc0'); M.rB = rope(1, .045, '#e9dcc0'); M.crate = add(crate0); hang(...CR); ropes(...REST);
  }

  // ---------- đồ nghề chung cho mọi trò: đi, nhấc, tư thế, nói nối tiếp; thoát giữa chừng thì trả lại hết
  function crew(m, y) {
    const P = C.player, h = C.hero.a, o = C.in, X = o.x, Z = o.z, base = h.root.scale.x, held = [], s = { base, dead: false, up: 0, size: 1, pose: null, palYaw: null, every: null, hold: f => { const p = new C.Paint(); f(p); const g = p.mesh(); held.push(g); C.hold(g); }, q: Promise.resolve(), X, Z };
    const k = (t, dt) => { h.root.position.y += s.up; if (P.held) P.held.position.y += s.up; if (s.size !== 1) h.root.scale.setScalar(base * s.size); if (s.pose) s.pose(h.rig, t); if (s.palYaw != null && C.pal.v < .3) C.pal.yaw = s.palYaw; const w = C.pal.spot; if (w) { s.late = Math.hypot(C.pal.x - w.x, C.pal.z - w.z) > 1.4 ? (s.late || 0) + dt : 0; if (s.late > 1.3) { C.pal.x = w.x; C.pal.z = w.z; s.late = 0; } } if (s.every) s.every(t, dt); };      // em bị bàn, thùng chắn lối quá lâu thì đưa thẳng tới chỗ
    C.W.ticks.add(k); m.clean(() => { s.dead = true; C.W.ticks.delete(k); P.anim = 'idle'; C.pal.anim = null; h.root.scale.setScalar(base); S.spin = .5; S.tilt = .78; S.joy = 0; held.forEach(drop); for (let i = 0; i < 3; i++) C.pushOut(P, .72); });      // thoát giữa chừng lúc đang đứng trên bàn, trên ghế: đẩy ra chỗ trống
    m.freeze(true);
    s.tw = (ms, f) => m.tween(ms, u => { if (!s.dead) f(u); });
    s.say = a => { const p = s.q.then(() => m.say(a)); s.q = p; p.catch(() => {}); return p; };
    s.go = (x, z, ms, anim = 'walk', yaw) => { const x0 = P.x, z0 = P.z, x1 = X + x, z1 = Z + z; if (Math.hypot(x1 - x0, z1 - z0) > .05 || yaw != null) P.yaw = yaw != null ? yaw : Math.atan2(x1 - x0, z1 - z0); P.anim = anim; return s.tw(ms, u => { P.x = x0 + (x1 - x0) * u; P.z = z0 + (z1 - z0) * u; }).then(() => { P.anim = 'idle'; }); };
    s.prop = (f, x, yy, z, q) => m.prop(f, X + x, yy, Z + z, { shadow: false, ...q });
    s.pal = (x, z, yaw) => { C.pal.spot = { x: X + x, z: Z + z }; s.palYaw = yaw == null ? null : yaw; };
    s.shot = (x, z, yy, dist, pitch, yaw = 0) => m.shot({ x: X + x, z: Z + z, y: yy, yaw, dist, pitch });
    s.puff = (x, yy, z, c = '#fffaf0', n = 5, k = 1) => { const g = s.prop(p => { for (let i = 0; i < n; i++) p.ball(cos(i * 6.28 / n) * .5, sin(i * 6.28 / n) * .3 + .1, .1, .16, c, { seg: 5, flat: 1 }); }, x, yy, z); m.tween(420, u => { if (!s.dead) g.g.scale.setScalar((.4 + u * 1.1) * k); }).then(() => g.remove(), () => {}); };
    s.joy = async ms => { P.yaw = 0; C.pal.anim = 'cheer'; s.palYaw = 0; await m.play('cheer', ms); C.pal.anim = null; };
    return s;
  }
  const SCALE = [262, 294, 330, 392, 440, 523, 587, 659, 784, 880], ting = (i, k = 'triangle', v = .22) => G.BK && G.BK.note(SCALE[i % 10], .32, k, v), hiss = (t, f, v) => G.BK && G.BK.noise(t, f, v);

  // ---------- 1. xây tường
  const V1 = ['Con xếp gạch so le, viên trên đè lên hai viên dưới.', 'Xếp so le thì tường mới chắc.', 'Tường cao thêm một hàng rồi!', 'Chừa một ô trống để lắp cửa sổ nhé con.', 'Tường xong rồi! Có cả cửa sổ và chim tới hót nữa.', 'Cần cẩu chở tường này đi, mình xây bức tường mới nhé.'];
  const E1 = [EN('Stack the bricks!'), EN('What a strong wall!'), EN('Higher and higher!'), EN('A window goes here!'), EN('All done! Hello, bird!'), EN('Bye-bye, wall! Build a new one!')];
  async function xay(m, y) {
    const s = crew(m, y), L = bean() ? E1 : V1, w = S.wall; m.clean(drawWall);
    s.shot(5.3, -7, 2.1, 9.8, .24); s.pal(1.75, -6.2, PI / 2); await m.walk(y.x, y.z); if (Math.hypot(C.pal.x - s.X - 1.75, C.pal.z - s.Z + 6.2) > 1.2) { C.pal.x = s.X + 1.75; C.pal.z = s.Z - 6.2; }      // bàn và pallet chắn lối của em
    if (w.n >= ROWS) {                                                             // tường cũ được cẩu đi qua mái chưa lợp
      s.say(L[5]); await s.go(8.1, -5, 450); C.player.yaw = PI * 1.15; const hk = s.prop(p => { p.cyl(0, .2, 0, .05, 14, INK, { seg: 5 }); p.ball(0, .2, 0, .24, SUN, { seg: 8 }); for (const e of [-1, 1]) p.cyl(0, .1, 0, .04, 2.75, INK, { seg: 4, rz: e * 1.9 }); }, WX, 11, WZ); G.BK && G.BK.note(180, 1, 'sawtooth', .06, 260);
      await s.tw(1000, u => { hk.g.position.y = 11 - 6.55 * u; }); G.sfx('pop'); const old = M.wall; await s.tw(1700, u => { hk.g.position.y = 4.45 + 9 * u; old.position.y = .05 + 9 * u; old.rotation.z = sin(u * 9) * .03; }); hk.remove();
      w.n = 2; w.pal = pick('gach', WPAL.length); drawWall(); await s.tw(420, u => { M.wall.position.y = 5 * (1 - u) + .05; }); hiss(.2, 300, .2); s.puff(WX - 2, .3, WZ + .8); s.puff(WX + 2, .3, WZ + .8);
    } else { const j = w.n; s.say(L[j === 2 || j === 3 ? 3 : 0]); }
    const j = w.n, top = j >= 4, list = row(j), dir = rnd(2) ? 1 : -1, seq = dir > 0 ? list : list.slice().reverse(), kz = WZ + 1.35;
    if (top) { s.prop(p => { for (const x of [-2.6, 0, 2.6]) for (const z of [-.3, .3]) p.box(x, 0, z, .12, .75, .12, WOOD2, { rx: z > 0 ? -.12 : .12 }); p.box(0, .74, 0, 6.6, .1, .95, WOOD); }, WX, 0, kz); await s.go(WX - dir * 3.4, kz, 350); await s.tw(300, u => { s.up = .84 * u + sin(u * PI) * .5; C.player.x = s.X + WX - dir * (3.4 - .5 * u); }); }
    if (j === 6) {                                                                  // hàng cuối nằm trên khung cửa sổ, nên lắp cửa trước
      const f = s.prop(p => winPaint(p, false), WX, 6, WZ); await f.move(s.X + WX, 0, s.Z + WZ, 700); G.sfx('pop'); ting(5);
    }
    for (let i = 0; i < seq.length; i++) {
      const [bx, bw] = seq[i], col = WPAL[w.pal][(list.indexOf(seq[i]) * 2 + j) % 3], b = s.prop(p => brick(p, 0, 0, bw, col), 2.75, .95, -4.3), H = 2.45 + s.up;
      s.pose = (r, t) => { r.armL.rotation.x = r.armR.rotation.x = -2.75; }; C.pal.anim = 'wave';
      const t = b.move(s.X + WX + bx, H, s.Z + kz, 430, 1); s.go(WX + bx, kz, 400, 'walk', dir * PI / 2).catch(() => {}); await t; C.player.yaw = PI; await m.nap(70);
      m.jump(); await b.move(s.X + WX + bx, j * BH, s.Z + WZ, 330, .7); ting(i + (j % 3)); hiss(.08, 420, .25); s.puff(WX + bx, j * BH + .1, WZ + .55); s.pose = r => { r.armL.rotation.x = r.armR.rotation.x = -1.7; };
      b.g.scale.set(1.06, .86, 1.06); await s.tw(110, u => b.g.scale.set(1.06 - .06 * u, .86 + .14 * u, 1.06 - .06 * u));
    }
    s.pose = null; C.pal.anim = null; w.n = j + 1; drawWall(); if (j === 6) G.sfx('win'); else G.sfx('star'); if (j !== 6) s.say(L[1]); s.say(L[j === 6 ? 4 : 2]);
    if (top) { const z0 = C.player.z; await s.tw(320, u => { s.up = .84 * (1 - u) + sin(u * PI) * .4; C.player.z = z0 + 1.25 * u; }); }
    await s.go(WX, -5.2, 420); await s.joy(1300); await s.q;
  }

  // ---------- 2. bàn bản vẽ
  const V2 = ['Trải bản vẽ ra, xem ngôi nhà nào mọc lên nhé!', 'Con hoá tí hon rồi, đi dạo quanh nhà nào!'], E2 = [EN('Open the plan! What is it?'), EN('Look! You are tiny!')], TY = 1.1, TZ = -4.2, BIG = 1.2;
  async function ve(m, y) {
    const s = crew(m, y), P = C.player, L = bean() ? E2 : V2, k = pick('nha', HOUSES.length, S.models.slice(-2)), hs = HOUSES[k]; s.shot(.1, -4, 1.9, 8, .4); s.pal(-2.9, -4.3, PI / 2); await m.walk(y.x, y.z); P.yaw = PI; s.say(L[0]);
    const pap = s.prop(p => p.sign(1.45, 0, .97, PLAN, { w: 2.91, h: 1.94, rx: -PI / 2 }), -1.45, TY + .05, TZ), roll = s.prop(p => p.cyl(0, 0, -.98, .17, 1.96, '#dbeeff', { rx: PI / 2, seg: 9 }), -1.45, TY + .2, TZ);
    s.pose = (r, t) => { r.armL.rotation.x = -1.5 + sin(t * 9) * .3; r.armR.rotation.x = -1.5 - sin(t * 9) * .3; }; hiss(.8, 2600, .12); await s.go(2.15, -2.75, 420); P.yaw = PI * 1.2;
    await s.tw(1100, u => { pap.g.scale.x = .02 + .98 * u; roll.g.position.x = s.X - 1.45 + 2.9 * u; roll.g.rotation.z = -u * 9; roll.g.scale.set(1 - .5 * u, 1 - .5 * u, 1); }); s.pose = null;
    const gh = blue(p => hs.parts.forEach(f => f(p))), g = gh.mesh(); g.position.set(s.X, TY + .2, s.Z + TZ); g.scale.set(BIG, .01, BIG); C.scene.add(g); m.clean(() => drop(g));
    P.anim = 'cheer'; G.BK && G.BK.note(260, 1.2, 'sine', .18, 880); await s.tw(1300, u => { g.scale.y = .01 + BIG * u; g.rotation.y = (1 - u) * 2.4; }); P.anim = 'idle'; g.scale.setScalar(BIG * .96);
    const done = []; for (let i = 0; i < hs.parts.length; i++) { const q = s.prop(hs.parts[i], 0, TY + .06, TZ); done.push(q); ting(i * 2); s.puff(0, TY + .3 + i * .3, TZ + .8, '#fff3b0', 5, .5); await s.tw(230, u => q.g.scale.set(BIG * (1.25 - .25 * u), BIG * (.02 + .98 * u), BIG * (1.25 - .25 * u))); await m.nap(110); }
    drop(g); G.sfx('star'); s.say(bean() ? hs.e : hs.v);
    s.shot(0, -4, 1.85, 6, .28);                                                  // bé hoá tí hon, nhảy lên bàn thăm nhà
    const x0 = P.x, z0 = P.z, leap = (x, z, up, sz) => { const ax = P.x, az = P.z, u0 = s.up, z1 = s.size; G.BK && G.BK.note(sz < 1 ? 880 : 330, .5, 'sine', .2, sz < 1 ? 330 : 880); return s.tw(720, u => { P.x = ax + (s.X + x - ax) * u; P.z = az + (s.Z + z - az) * u; s.up = u0 + (up - u0) * u + sin(u * PI) * 1.1; s.size = z1 + (sz - z1) * u; }); };
    await leap(1.3, TZ + .85, TY - .02, .36); s.say(L[1]); await s.go(-1.25, TZ + .9, 1500); P.yaw = 0; done.forEach(q => { q.g.rotation.y = 0; }); await m.play('cheer', 900); await leap(-.9, -2.1, 0, 1); s.size = 1; s.up = 0; C.hero.a.root.scale.setScalar(s.base);
    s.shot(0, -5, 2.6, 10, .3); const all = S.models.slice(-2); if (S.models.length > 2) { s.puff(-1.4, 3.5, -7.9); S.models = all; drawModels(); } const slot = all.length;
    await Promise.all(done.map(q => q.move(s.X - 1.4 + slot * 1.4, 3.06, s.Z - 8.4, 900, .8).then(() => {}).catch(e => { if (e !== 'quit') throw e; }))); await s.tw(200, u => done.forEach(q => q.g.scale.setScalar(BIG - (BIG - .72) * u))); S.models = [...all, k]; drawModels(); done.forEach(q => q.remove()); G.sfx('correct'); P.yaw = PI; await s.joy(1000); await s.q;
  }

  // ---------- 3. máy trộn, đúc thú
  const V3 = ['Mình đổ cát, xi măng và nước vào máy trộn nhé.', 'Thùng quay cho mọi thứ trộn thật đều.', 'Xi măng gặp nước, để lâu sẽ cứng như đá.'], E3 = [EN('Pour it in! Mix, mix, mix!'), EN('Round and round!'), EN('Cement gets as hard as stone!')];
  const STUFF = [
    { at: [6.35, 1.9], f: p => { p.cyl(0, 0, 0, .3, .5, CORAL, { seg: 10, r2: .38 }); p.ball(0, .5, 0, .36, '#f0c878', { seg: 8, sy: .5 }); }, c: '#f0c878', n: 420 },
    { at: [6.6, 4], f: p => { p.soft(0, 0, 0, .8, .45, .55, '#e9e2d4', { b: .15 }); p.box(0, .12, .28, .5, .2, .02, TEAL); }, c: '#d5d0c6', n: 700 },
    { at: [10.9, 3], f: p => { p.cyl(0, 0, 0, .3, .5, SKY, { seg: 10, r2: .38 }); p.cyl(0, .44, 0, .34, .05, '#c4ecff', { seg: 10 }); }, c: '#8fd9ff', n: 1500 }];
  async function tron(m, y) {
    const s = crew(m, y), P = C.player, L = bean() ? E3 : V3, k = pick('thu', BEASTS.length, S.cast.slice(-4).map(a => a[0])), c = pick('bot', TINT.length); s.shot(9.1, .8, 1.7, 10.2, .32); s.pal(5.9, -.6, PI / 2); await m.walk(y.x, y.z); s.say(L[0]);
    const ord = [0, 1, 2].sort(() => Math.random() - .5);
    for (const i of ord) {
      const u = STUFF[i]; await s.go(...u.at, 520); s.hold(u.f); G.sfx('pop'); await s.go(9.05, .75, 620, 'carry'); P.yaw = PI * .6; P.anim = 'hold';
      hiss(.5, u.n, .22); const drops = s.prop(p => { for (let e = 0; e < 9; e++) p.ball(((e * 37) % 10 - 5) * .035, e * .09, ((e * 53) % 10 - 5) * .035, .1, u.c, { seg: 5, flat: 1 }); }, 9.3, 2.5, .75);
      P.held.rotation.order = 'YXZ'; s.every = () => { if (P.held) P.held.rotation.x = 1.1; }; await s.tw(560, v => { drops.g.position.set(s.X + 9.3 + 1.05 * v, 2.75 + sin(v * PI) * .4 - .15 * v, s.Z + .75 - .5 * v); drops.g.scale.setScalar(1 - .55 * v); }); s.every = null; drops.remove(); C.hold(null); P.anim = 'idle'; S.spin += 1.6; ting(ord.indexOf(i) * 2);
    }
    s.say(L[1]); await s.go(7.75, 1.3, 380); P.yaw = PI * .55; s.shot(9.4, .4, 1.6, 8.4, .3); S.spin = 9; s.pose = (r, t) => { r.armL.rotation.x = -1.4 + sin(t * 10) * .8; r.armR.rotation.x = -1.4 + sin(t * 10 + PI) * .8; r.root.rotation.z = sin(t * 10) * .05; }; m.clean(() => { C.hero.a.rig.root.rotation.z = 0; });
    for (let i = 0; i < 4; i++) { ting(i, 'sine', .14); hiss(.35, 300, .16); await m.nap(420); } s.pose = null; C.hero.a.rig.root.rotation.z = 0;
    const mould = s.prop(p => { for (const e of [-1, 1]) { p.box(e * .62, 0, 0, .12, .75, 1.3, WOOD2); p.box(0, 0, e * .6, 1.3, .75, .12, WOOD); } p.box(0, .2, .68, .5, .34, .05, SUN); }, 9.8, .02, .5), wet = s.prop(p => p.box(0, 0, 0, 1.1, .6, 1.08, TINT[c]), 9.8, .04, .5); wet.g.scale.y = .02;
    S.spin = 3; const t0 = S.tilt; await s.tw(480, u => { S.tilt = t0 + (1.95 - t0) * u; }); const pour = s.prop(p => p.cyl(0, -1, 0, .16, 1, TINT[c], { seg: 8, r2: .2 }), 10.15, 1.5, .4); pour.g.rotation.z = -.28; hiss(.8, 500, .2);
    await s.tw(950, u => { wet.g.scale.y = .02 + .98 * u; pour.g.scale.set(1, 1.3, 1); }); pour.remove(); s.tw(500, u => { S.tilt = 1.95 + (.78 - 1.95) * u; }).catch(() => {}); S.spin = .5;
    P.yaw = PI * .55; m.jump(); await m.nap(320); G.sfx('pop'); const an = s.prop(p => BEASTS[k](p, TINT[c]), 9.8, .05, .5); wet.remove(); s.puff(9.8, .5, 1.1); mould.move(s.X + 9.8, 4.6, s.Z + .5, 700).then(() => mould.remove()).catch(() => {});
    await s.tw(380, u => { const q = 1 + sin(u * PI) * .35; an.g.scale.set(2 - q, q, 2 - q); }); G.sfx('star'); s.say(L[2]); P.anim = 'cheer'; await m.nap(700); P.anim = 'idle';
    if (S.cast.length > 4) { S.cast.shift(); drawCast(); s.puff(CX(4), .5, CZ); } const i = S.cast.length; await an.move(P.x, 2.45, P.z, 380, .5); an.remove(); s.hold(p => BEASTS[k](p, TINT[c])); s.shot(9, 3.6, 1.2, 10.5, .36); s.pal(6.9, 5.2, 0);
    await s.go(CX(i), CZ - 1.35, 1100, 'carry'); P.yaw = 0; C.hold(null); const an2 = s.prop(p => BEASTS[k](p, TINT[c]), CX(i), 2.4, CZ - 1.2); await an2.move(s.X + CX(i), .36, s.Z + CZ, 420, .4); an2.remove(); S.cast.push([k, c]); drawCast(); hiss(.1, 260, .3); G.sfx('correct'); await s.joy(1100); await s.q;
  }

  // ---------- 4. pha màu, lăn sơn
  const V4 = ['Mình pha hai màu rồi lăn tường nhé!', 'Lăn từ trên xuống, sơn nhỏ giọt thì mình lăn lại.'], E4 = [EN('Mix two colors! Paint the wall!'), EN('Roll from top to bottom!')];
  async function son(m, y) {
    const s = crew(m, y), P = C.player, L = bean() ? E4 : V4, x = MIX[pick('mau', MIX.length)], k = STAMP[pick('hinh', STAMP.length)], O = P; s.shot(-9.7, -6.4, 1.5, 8.6, .3); s.pal(-6.5, -5.4, -PI * .6); s.say(L[0]); await m.walk(y.x, y.z); await s.go(-9.8, -8, 650); P.yaw = 0;
    m.clean(() => { setLift(LX0, .15); drawPaint(); });
    // hai xô nghiêng vào khay, hai màu xoáy vào nhau
    const pail = (c, q) => p => { p.cyl(0, -.3, 0, .28, .55, STEEL, { seg: 10, r2: .34 }); p.cyl(0, .22, 0, .31, .05, c, { seg: 10, flat: 1 }); }, tray = s.prop(p => { p.cyl(0, 0, 0, .85, .16, '#eef2f7', { seg: 14, r2: .95 }); }, -9.8, .08, TR);
    const A = s.prop(pail(x.a), -11.1, 1.3, TR), B = s.prop(pail(x.b), -8.5, 1.3, TR), swirl = (c, a) => s.prop(p => { for (let i = 0; i < 6; i++) p.ball(cos(a + i * .3) * (.3 + i * .06), .1, sin(a + i * .3) * (.3 + i * .06), .2, c, { seg: 6, sy: .4, flat: 1 }); }, -9.8, .14, TR), sa = swirl(x.a, 0), sb = swirl(x.b, PI), done = s.prop(p => p.cyl(0, .12, 0, .84, .08, x.c, { seg: 14, flat: 1 }), -9.8, .08, TR);
    sa.g.scale.setScalar(.01); sb.g.scale.setScalar(.01); done.g.scale.setScalar(.01); await s.tw(650, u => { A.g.rotation.z = -1.5 * u; B.g.rotation.z = 1.5 * u; A.g.position.x = s.X - 11.1 + .55 * u; B.g.position.x = s.X - 8.5 - .55 * u; }); hiss(.6, 900, .18);
    s.pose = (r, t) => { r.armL.rotation.x = r.armR.rotation.x = -1.2; r.armL.rotation.z = sin(t * 8) * .5; r.armR.rotation.z = sin(t * 8) * .5; };
    await s.tw(600, u => { sa.g.scale.setScalar(.01 + u); sb.g.scale.setScalar(.01 + u); }); A.remove(); B.remove(); await s.tw(1200, u => { sa.g.rotation.y = sb.g.rotation.y = u * 13; const q = Math.max(.01, u * 1.6 - .6); done.g.scale.set(q, 1, q); sa.g.scale.y = sb.g.scale.y = 1 - u * .5; }); s.pose = null; ting(4); ting(7); s.say(bean() ? x.e : x.v);
    sa.remove(); sb.remove(); await m.nap(650);
    // bước lên xe nâng, lăn năm vệt từ trên xuống
    s.shot(-9.7, -8, 2.7, 10.4, .16); const dir = rnd(2) ? 1 : -1, sx = i => PX + dir * (i - 2), pl = (xx, h) => { setLift(xx, h); P.x = s.X + xx; P.z = s.Z - 7.55; s.up = h + .44; };
    P.yaw = PI; { const lx = sx(0), x0 = P.x, z0 = P.z, a0 = M.lift.position.x; await s.tw(520, u => { setLift(a0 + (lx - a0) * u, .15); P.x = x0 + (s.X + lx - x0) * u; P.z = z0 + (s.Z - 7.55 - z0) * u; s.up = .59 * u + sin(u * PI) * .6; }); } tray.remove(); done.remove();
    const rl = s.prop(p => { p.cyl(-.46, 0, 0, .2, .92, x.c, { rz: -PI / 2, seg: 10 }); p.box(0, -.75, .3, .07, .6, .07, SUN, { rx: .5 }); p.box(.0, -.2, .12, .06, .06, .3, STEEL); }, sx(0), 2.6, -8.5), body = [], arm = r => { r.armL.rotation.x = r.armR.rotation.x = -2.6; r.armL.rotation.z = .05; r.armR.rotation.z = -.05; }; s.pose = arm;
    const at = h => { rl.g.position.set(P.x, .14 + h + .44 + 2.35, s.Z - 8.5); }; let hh = .15, talk = false;
    for (let i = 0; i < 5; i++) {
      const xf = sx(Math.max(0, i - 1)), xt = sx(i), h0 = hh; await s.tw(i ? 420 : 520, u => { pl(xf + (xt - xf) * u, h0 + (1.72 - h0) * u); at(h0 + (1.72 - h0) * u); rl.g.position.z = s.Z - 8.5 + sin(u * PI) * .3; }); if (!talk) { talk = true; s.say(L[1]); }
      const st = s.prop(p => p.box(0, -PH, 0, 1.01, PH, .22, x.c, { flat: 1 }), xt, PY + PH, PZ); body.push(st); hiss(.55, 1800 - i * 120, .1); ting(i + 2, 'sine', .15);
      await s.tw(680, u => { const h = 1.72 - 1.57 * u; pl(xt, h); at(h); rl.g.position.x = s.X + xt; st.g.scale.y = Math.max(.02, (PY + PH + .14 - (rl.g.position.y - (u > .9 ? (u - .9) * 21 : 0))) / PH); }); st.g.scale.y = 1; hh = .15;
    }
    rl.remove(); S.paint = { c: x.c, k, s: x.s }; for (let i = 0; i < 5; i++) { const q = s.prop(p => { p.at(2 - i, 0, .06, 0, z => stamps(z, i, k, x.s)); }, PX + i - 2, PY, PZ); body.push(q); ting(i + 3); await s.tw(170, u => q.g.scale.set(.3 + .7 * u, 1, 1)); }
    s.pose = null; drawPaint(); body.forEach(q => q.remove()); G.sfx('star'); { const x0 = P.x, z0 = P.z, u0 = s.up; await s.tw(420, u => { s.up = u0 * (1 - u) + sin(u * PI) * .5; P.x = x0 + (s.X - 9.8 - x0) * u; P.z = z0 + (s.Z - 5.6 - z0) * u; }); } s.up = 0; const lx = M.lift.position.x; s.tw(600, u => setLift(lx + (LX0 - lx) * u, .15)).catch(() => {}); await s.joy(1300); await s.q;
  }

  // ---------- 5. nối mạch cho đèn sáng
  const V5 = ['Trời tối rồi! Mạch này chạy bằng pin, con nối dây nhé.', 'Dây nối liền thành vòng thì đèn mới sáng.', 'Ổ điện và dây điện trong nhà thì con đừng chạm nhé.'], E5 = [EN('This is a battery. Connect the wire!'), EN('Lights on! So bright!'), EN('Never touch real plugs or wires!')];
  async function dien(m, y) {
    const s = crew(m, y), P = C.player, L = bean() ? E5 : V5, th = pick('den', THEMES.length), T = window.THREE, sc = C.scene, li = C.lights, am = C.atlas.mat(), k0 = { h: li.hemi.intensity, s: li.sun.intensity, bg: sc.background.clone(), a: am.color.clone(), o: .4 }, night = new T.Color('#33457f'), dimA = new T.Color('#6f7fae');
    const dim = u => { li.hemi.intensity = k0.h * (1 - .62 * u); li.sun.intensity = k0.s * (1 - .82 * u); sc.background.copy(k0.bg).lerp(night, u); am.color.copy(k0.a).lerp(dimA, u); haloM.opacity = k0.o + (1 - k0.o) * u; };
    m.clean(() => { li.hemi.intensity = k0.h; li.sun.intensity = k0.s; sc.background.copy(k0.bg); am.color.copy(k0.a); haloM.opacity = k0.o; M.wire.visible = false; lights(S.lit); link(S.lit >= 0); lever(S.lit >= 0 ? 1 : 0); });
    s.shot(-5.2, -6, 2.5, 13, .26); s.pal(-2.6, -4.6, PI); await m.walk(y.x, y.z); if (S.lit >= 0) { lever(0); G.sfx('pop'); } await s.tw(900, u => { dim(u); if (u > .3 && M.lit.length) lights(-1); }); link(false); s.say(L[0]);
    // cầm đầu dây chạy từ cuộn dây tới bảng
    await s.go(-7.2, -3.7, 650); G.sfx('pop'); const plug = s.prop(p => { p.cyl(-.42, 0, 0, .07, .84, CORAL, { seg: 6, rz: -PI / 2, flat: 1 }); for (const e of [-1, 1]) p.ball(e * .42, 0, 0, .15, SUN, { seg: 7 }); }, -7, 1.4, -3.7); M.wire.visible = true;
    s.pose = r => { r.armR.rotation.x = -1.5; r.armL.rotation.x = -1.5; }; let hold = true; s.every = () => { if (hold) { plug.g.position.set(P.x + sin(P.yaw) * .75, 1.5, P.z + cos(P.yaw) * .75); plug.g.rotation.y = P.yaw; } const q = plug.g.position; M.wire.put(-7.9, .75, -3.3, q.x - s.X, q.y - .14, q.z - s.Z, .9); };
    await s.go(-6.2, -5.6, 650, 'run'); await s.go(EX, -6.9, 750, 'run'); P.yaw = PI; hold = false; plug.x = plug.g.position.x; plug.z = plug.g.position.z; plug.y0 = plug.g.position.y; plug.g.rotation.y = 0; await plug.move(s.X + EX, 1.62, s.Z + EZ + .16, 420, .2); G.sfx('correct'); s.puff(EX, 1.62, EZ + .5, '#fff3b0'); s.every = null; plug.remove(); link(true); M.wire.visible = false; s.pose = null;
    await s.go(EX + .95, -7, 280); P.yaw = PI; m.jump(); s.pose = r => { r.armR.rotation.x = r.armL.rotation.x = -2.6; }; await s.tw(420, lever); G.BK && G.BK.note(140, .3, 'square', .1); s.pose = null; s.say(L[1]);
    // đốm sáng chạy theo dây tới từng chùm đèn
    const spark = s.prop(p => { p.ball(0, 0, 0, .17, '#fff7c2', { seg: 8, flat: 1 }); p.ball(0, 0, -.02, .28, '#ffe066', { seg: 8, flat: 1, sz: .2 }); }, EX, 2, EZ + .3); spark.g.children[0].material = glow; s.shot(-5.8, -6, 3, 14.5, .2); await s.go(-4.6, -4.4, 420); P.yaw = PI;
    const ord = [0, 1, 2, 3, 4]; if (rnd(2)) ord.reverse(); else ord.sort(() => Math.random() - .5); S.lit = th; lights(-1);
    for (let i = 0; i < 5; i++) { const q = LAMPS[ord[i]][0]; await spark.move(s.X + q[0], q[1], s.Z + q[2] + .35, 480, .4); const g = drawLit(ord[i], th); M.lit.push(g); ting(i * 2); ting(i * 2 + 2, 'sine', .12); s.tw(500, u => dim(1 - .05 * (i + u))).catch(() => {}); P.anim = 'cheer'; await m.nap(170); P.anim = 'idle'; }
    spark.remove(); G.sfx('win'); await s.joy(1500); s.say(L[2]); await m.nap(500); await s.tw(1300, u => dim(.75 * (1 - u))); await s.q;
  }

  // ---------- 6. ròng rọc
  const V6 = ['Hai anh em cùng kéo dây nào!', 'Nhờ bánh xe ròng rọc, kéo dây xuống thì thùng đi lên.'], E6 = [EN('Pull the rope down!'), EN('Up, up, up it goes!')];
  async function rong(m, y) {
    const s = crew(m, y), P = C.player, L = bean() ? E6 : V6, k = pick('do', GOODS.length, S.loft.slice(-3)), it = GOODS[k]; s.shot(9.7, -4.8, 3, 12, .2, -.42); s.pal(7.2, -4.1, PI / 2);
    const rest = () => { hang(...CR); ropes(...REST); M.crate.rotation.z = 0; S.wheel = 0; }; m.clean(rest); await m.walk(y.x, y.z); await s.go(9.7, -3.3, 250); P.yaw = PI / 2; s.say(L[0]);
    let hy = 2; const hand = () => { P.yaw = PI / 2; ropes(P.x - s.X + .55, hy, -3.3); }; const inn = s.prop(p => it.f(p), CR[0], 0, CR[2]), stick = () => { const c = M.crate.position; inn.g.position.set(s.X + c.x, c.y + .3, s.Z + c.z); }; stick();
    s.every = (t) => { hand(); stick(); }; const N = 4, px = i => 9.7 - i * .72, cy = i => CR[1] + (LY + .55 - CR[1]) * i / N;
    s.pose = (r, t) => { const a = sin(t * 9); r.armL.rotation.x = -1.9 + a * .5; r.armR.rotation.x = -1.9 - a * .5; r.root.rotation.x = -.16; }; m.clean(() => { C.hero.a.rig.root.rotation.x = 0; }); C.pal.anim = 'carry';
    for (let i = 0; i < N; i++) {
      hy = 2.35; hiss(.3, 500, .1); G.BK && G.BK.note(170 + i * 45, .45, 'triangle', .2, 230 + i * 60); C.pal.spot.x = s.X + px(i + 1) - 2.2;
      await s.tw(700, u => { P.x = s.X + px(i) - .72 * u; hy = 2.35 - .85 * u; hang(CR[0], cy(i) + (cy(i + 1) - cy(i)) * u, CR[2]); M.crate.rotation.z = sin(u * PI) * .07; S.wheel = -(i + u) * 2; }); if (i === 1) s.say(L[1]); hy = 2; S.joy = i > 1 ? 1 : 0; await m.nap(130);
    }
    s.pose = r => { r.armL.rotation.x = r.armR.rotation.x = -1.5; r.root.rotation.x = 0; }; C.pal.anim = null; await s.tw(550, u => { hang(CR[0], LY + .55 - .4 * u, CR[2] - .55 * u); }); G.sfx('pop'); s.shot(9.7, -5.2, 2.9, 10.8, .16, -.36);
    if (S.loft.length > 3) { S.loft.shift(); drawLoft(); s.puff(GX(3), LY + .5, GZ + .4); } const i = S.loft.length; s.every = hand; inn.x = inn.g.position.x; inn.z = inn.g.position.z; inn.y0 = inn.g.position.y; S.joy = 1; await inn.move(s.X + GX(i), LY + .12, s.Z + GZ, 800, 1.1); inn.remove(); S.loft.push(k); drawLoft(); s.puff(GX(i), LY + .5, GZ + .5, '#fff3b0'); G.sfx('star'); await s.say(bean() ? it.e : it.v);
    s.shot(9.7, -4.6, 2.7, 12, .22, -.42); await s.tw(350, u => hang(CR[0], LY + .15 + .4 * u, CR[2] - .55 * (1 - u))); s.pose = (r, t) => { r.armL.rotation.x = -1.9 + sin(t * 8) * .4; r.armR.rotation.x = -1.9 - sin(t * 8) * .4; }; G.BK && G.BK.note(420, 1, 'sine', .14, 170);
    const xe = P.x; await s.tw(1100, u => { P.x = xe + (s.X + 9.7 - xe) * u; hang(CR[0], LY + .55 - (LY + .5) * u, CR[2]); S.wheel = -8 * (1 - u); }); hiss(.12, 240, .3); s.every = null; s.pose = null; ropes(...REST); await s.joy(1100); await s.q;
  }

  // ---------- hai bé đội mũ cứng khi vào công trường, ra ngoài thì cất
  // mũ mua ở cửa hàng đã gộp liền vào đầu, không ẩn riêng được: bé nào đang đội thì trong phòng thay bằng bản không mũ, ra ngoài trả lại bản cũ
  const swaps = [], put = (h, a) => { const o = h.a.root; C.scene.remove(o); C.unshadow(o); a.root.position.copy(o.position); a.root.rotation.y = o.rotation.y; h.a = a; C.scene.add(a.root); C.shadow(a.root, .95); };
  const unhat = v => { swaps.splice(0).forEach(([h, old, a]) => { if (h.a === a) put(h, old); a.dispose(); }); if (v) [[C.hero, bean() ? 'sibling' : 'hero', G.state.look], [C.pal, bean() ? 'hero' : 'sibling', bean() ? G.state.sibLook : null]].forEach(([h, kind, look]) => { if (!h.a || !look || !look.hat) return; const old = h.a, a = window.KID3D.actor({ kind, look: { ...look, hat: null } }); put(h, a); swaps.push([h, old, a]); }); };
  const hats = []; const wear = v => { hats.splice(0).forEach(h => { h.parent && h.parent.remove(h); h.traverse(k => k.geometry && k.geometry.dispose()); }); unhat(v); if (v) [[C.hero.a, SUN], [C.pal.a, '#ffffff']].forEach(([a, c]) => { if (!a || !a.rig || !a.rig.head) return; const p = new C.Paint(); const y = .3, dome = G3('dome', T => new T.SphereGeometry(1, 18, 7, 0, 2 * PI, 0, PI / 2)); p.raw(dome, 0, y, -.04, .72, .56, .72, c); p.cyl(0, y - .04, -.03, .79, .07, c, { seg: 20 }); p.soft(0, y - .04, .66, .72, .07, .34, c, { b: .03 }); p.raw(dome, 0, y + .01, -.04, .11, .61, .75, c === SUN ? '#fff0b5' : SKY); const h = p.mesh(); if (a.rig.tail) h.scale.setScalar(1.3); a.rig.head.add(h); hats.push(h); }); };
  document.addEventListener('city:room', e => wear(e.detail && e.detail.id === 'r_build'));

  // ===== PHÒNG
  const studs = (p, L, n, H) => { for (let i = 0; i <= n; i++) p.box(-L / 2 + .1 + (L - .2) * i / n, .3, .16, .2, H - .55, .24, i % 2 ? WOOD : '#e6b377'); p.box(0, .02, .16, L, .28, .3, WOOD2); p.box(0, H - .28, .16, L, .3, .32, WOOD2); for (let i = 0; i < n; i++) p.box(-L / 2 + (L) * (i + .5) / n, H * (i % 2 ? .62 : .54), .16, L / n - .2, .18, .2, WOOD); };
  const tool = {
    cone: (p, x, z, s = 1) => { p.box(x, .04, z, .7 * s, .08, .7 * s, CORAL); p.cyl(x, .12, z, .26 * s, .8 * s, '#ff8a4c', { seg: 7, r2: .06 * s, open: true }); p.cyl(x, .38 * s, z, .205 * s, .2 * s, '#fffaf0', { seg: 7, r2: .16 * s, open: true }); },
    helm: (p, x, y, z, c) => { p.ball(x, y, z, .3, c, { seg: 7, sy: .8 }); p.cyl(x, y - .02, z, .37, .05, c, { seg: 8, open: true }); },
    paper: (p, x, y, z, L, c, ry) => { p.cyl(x, y, z, .09, L, c, { seg: 7, rz: PI / 2, ry }); },
  };
  C.room({
    id: 'r_build', block: 'build', door: [-6.2, -3.7], icon: '🏠', name: 'Nhà Mẫu Đang Xây', size: [26, 18], high: 7.5, wall: '#fbe3c4', floor: '#e9bd84', plank: '#cf9c62', bg: AIR,
    build(p) {
      const B = -8.98;
      p.box(0, -.75, 0, 330, .14, 330, '#a5dd8a', { flat: 1 });      // bãi cỏ quanh nhà, che mép biển của khung
      // ---- NỬA PHẢI: bầu trời sau khung gỗ, sàn bê tông, đà mái trần
      p.sign(7.6, 0, B + .02, scene2(144), { w: 10.8, h: 7.5 }); p.sign(12.98, 0, 0, scene2(240), { w: 18, h: 7.5, ry: -PI / 2 });
      p.at(7.6, 0, B, 0, q => studs(q, 10.8, 8, 7.5)); p.at(13, 0, 0, -PI / 2, q => studs(q, 18, 12, 7.5)); p.box(7.5, 7.48, B - .25, 11.4, .1, .75, WOOD); p.box(13.25, 7.48, 0, .75, .1, 18.4, WOOD);
      p.box(3.1, 3.6, B + .15, .16, 4.6, .16, WOOD2, { rz: -.55 }); p.box(9.3, 4.5, B + .15, .16, 3.4, .16, WOOD2, { rz: .6 });
      p.slab(6.8, 0, 12.4, 18, '#d3cec4', .06); for (const [x, z, r] of [[4, 1, 1.5], [9, 4.4, 1.1], [6.5, -2.5, 1.3], [11, 7.6, .9]]) coin(p, x, .07, z, r, '#c7c1b5', 9, face); p.slab(8.7, -4, 7.6, .06, '#6db8f5', .075); p.slab(4.9, 2, .06, 9, '#6db8f5', .075);
      for (let i = 0; i < 18; i++) { const L = .5 + ((i * 7) % 5) * .42; quad(p, .55 + L / 2 - .4, .1, -8.5 + i, L + .8, .92, i % 2 ? '#e9bd84' : '#f1cb96', face); quad(p, .55 + L, .075, -8.5 + i, .92, .05, '#b98448', { ry: PI / 2 }); }         // sàn gỗ lát dở, đầu so le
      p.box(2.5, .1, .8, 1.9, .06, .9, '#f1cb96', { ry: .5 }); p.box(2.6, .16, .7, 1.9, .06, .9, '#e9bd84', { ry: .2 });
      for (let i = 0; i < 6; i++) p.box(1.4 + i * 2.25, 7.35, -6.9, .2, .26, 5.2, i % 2 ? WOOD : '#e6b377', { rx: -.42 }); for (const z of [-7.9, -6.2]) p.box(7, 7.62 + (z + 9) * .44, z, 12, .1, .16, WOOD2);        // kèo mái chưa lợp
      // ---- NỬA TRÁI: giấy dán tường sọc, chân tường trắng, gờ trần, mái đã lợp
      for (let i = 0; i < 13; i++) quad(p, -12.5 + i, 4.3, B + .05, 1, 6.4, i % 2 ? '#ffe7c8' : '#ffd8a8'); p.box(-6.5, .05, B + .03, 13, 1.05, .1, '#ffffff'); p.box(-6.5, 1.06, B + .08, 13, .1, .16, '#fff3dc'); p.box(-6.5, 7.15, B + .1, 13, .35, .3, '#ffffff');
      p.at(-13, 0, 0, PI / 2, q => { for (let i = 0; i < 12; i++) lit(q, -8.25 + i * 1.5, 4.3, .04, 1.5, 6.4, i % 2 ? '#ffd8a8' : '#ffe7c8'); lit(q, 0, .58, .06, 18, 1.05, '#ffffff'); q.box(0, 1.06, .08, 18, .1, .14, '#fff3dc'); q.box(0, 7.15, .1, 18, .35, .25, '#ffffff'); });
      p.box(-6.35, 7.34, -6.9, 13.2, .1, 4.8, CORAL, { rx: -.42 }); lit(p, -6.35, 7.3, -6.85, 13.1, 4.75, '#fff3df', { rx: PI / 2 - .42 }); for (let i = 0; i < 6; i++) p.box(-12 + i * 2.3, 7.14, -6.82, .22, .16, 4.7, WOOD2, { rx: -.42 });
      p.box(-6.35, 8.2, -4.68, 13.3, .3, .14, '#fffaf0'); for (let i = 0; i < 17; i++) p.cyl(-12.56 + i * .775, 8.5, -4.72, .37, .3, i % 2 ? '#ff9a88' : CORAL, { seg: 6, r2: .3, open: true });       // hàng ngói đầu mái
      // mép giữa: tấm thạch cao còn vết trát, giấy dán tường dở cuộn mép
      p.box(1.05, 0, B, 2.3, 7.45, .1, '#e6e0d3', { flat: 1 }); p.box(1.05, 3.75, B + .06, 2.3, .12, .03, '#fffaf0', { flat: 1 }); for (let i = 0; i < 8; i++) for (const x of [.2, 2.05]) coin(p, x, .8 + i * .85, B + .06, .07, '#fffaf0', 5); p.box(.35, 4.6, B + .08, .75, 2.6, .05, '#ffd8a8', { flat: 1 }); p.cyl(-.02, 4.55, B + .22, .16, .76, '#fff0d8', { seg: 8, rz: -PI / 2 }); p.box(2.25, 0, B + .1, .22, 7.4, .2, WOOD);

      p.slab(0, 7.8, 4, 1.8, '#ff9f80', .125); p.slab(0, 7.8, 3.4, 1.3, '#ffd9a8', .14);                                  // thảm cửa nằm trên ván
      // ---- 1. góc xây tường: móng, pallet gạch, thùng vữa, dây rọi, biển
      p.box(WX, .02, WZ, 6.4, .08, 1.1, '#b9b2a4', { solid: true }); p.sign(3.4, 5.1, B + .42, IC.xay, { w: 1.25, h: 1.25 });
      for (const s of [-1, 1]) { p.box(WX + s * 3.2, .05, WZ + .3, .1, 4.1, .1, SUN); } p.box(WX, 4.1, WZ + .3, 6.5, .05, .05, '#ff5d5d', { flat: 1 }); p.cyl(WX + 3.05, 2.3, WZ + .35, .02, 1.8, INK, { seg: 4 }); p.cone(WX + 3.05, 2.3, WZ + .35, .12, .3, STEEL, { seg: 6, rx: PI });
      p.at(2.75, 0, -4.4, .1, q => { q.box(0, .05, 0, 1.5, .16, 1.1, WOOD2); for (let j = 0; j < 3; j++) for (let i = 0; i < 2; i++) q.box(-.36 + i * .72 + (j % 2 ? .06 : 0), .22 + j * .26, (j % 2) * .06, .66, .24, .85, WPAL[(i + j * 2) % 5][0], { top: WPAL[(i + j * 2) % 5][1] }); q.solid(0, 0, 1.5, 1.1); });
      // ---- 2. bàn bản vẽ ở giữa, kệ nhà mẫu, tủ ống giấy, biển có bóng đèn
      coin(p, 0, .115, -3.9, 3.1, '#8ac9f7', 26, face); coin(p, 0, .13, -3.9, 2.7, '#dff2ff', 26, face);
      for (const x of [-1.45, 1.45]) for (const z of [-.8, .8]) p.box(x, .1, TZ + z, .16, .85, .16, WOOD2); blk(p, 0, .92, TZ, 3.5, .18, 2.4, '#fffaf0', { b: .06 }); p.box(0, .82, TZ, 3.3, .1, 2.2, WOOD); p.solid(0, TZ, 3.4, 2.3); p.sign(0, 1.115, TZ + .9, PLAN, { w: 2.7, h: 1.8, rx: -PI / 2 });
      p.cyl(1.5, 1.1, -5.05, .14, .3, CORAL, { seg: 8 }); [SUN, SKY, LEAF].forEach((c, i) => p.cyl(1.44 + i * .06, 1.2, -5.05 + (i % 2) * .06, .03, .5, c, { seg: 5, rz: .2 - i * .2 })); p.box(-1.58, 1.1, -4.2, .12, .03, 1.5, SUN); tool.paper(p, -.6, 1.2, -5.15, 1.1, '#cfe6ff', .1);
      p.box(0, .05, -8.5, 3.9, 1.6, .85, WOOD, { solid: true }); p.box(0, 1.62, -8.48, 4.1, .12, .95, '#fffaf0'); for (let j = 0; j < 2; j++) for (let i = 0; i < 6; i++) { p.box(-1.55 + i * .62, .2 + j * .72, -8.07, .54, .62, .03, DARK, { flat: 1 }); if ((i * 3 + j) % 4) coin(p, -1.55 + i * .62, .5 + j * .72, -8.03, .18, ['#cfe6ff', '#fff3dc', '#ffd2c8', '#d8f0cc'][(i + j * 2) % 4], 9), coin(p, -1.55 + i * .62, .5 + j * .72, -8.02, .07, '#7f9ab8', 6); }
      p.box(0, 2.88, -8.42, 4.3, .16, 1.05, WOOD2); for (const s of [-1, 1]) p.box(s * 1.8, 2.3, -8.7, .14, .6, .5, WOOD); p.sign(1.2, 1.75, -8.35, IC.ve, { w: 1.05, h: 1.05 }); blk(p, -1.3, 1.74, -8.4, .7, .5, .4, SUN, { b: .1 }); p.box(-1.3, 1.9, -8.18, .45, .22, .03, '#5fd08a'); tool.helm(p, -.2, 1.85, -8.4, CORAL);
      p.sign(0, 5.02, B + .3, 'NHÀ MẪU', { w: 3.6, h: 1.25, bg: CORAL, fg: '#ffffff', frame: CREAM }); LAMPS[4].forEach(([x, y, z, r]) => dot(p, x, y, z, r, '#efe6d2'));
      // ---- 3. máy trộn, vật liệu, ghế bày thú xi măng
      p.at(11.2, 0, .2, 0, q => { for (const z of [-1.05, 1.05]) { q.box(0, .06, z, 1.5, .14, .2, CORAL); q.box(0, .15, z, .22, 1.7, .18, CORAL); q.cyl(0, 1.8, z - .12, .24, .24, SUN, { ...flat, seg: 8 }); } blk(q, 1.05, .1, 0, .7, 1.1, 1.3, INK, { b: .12 }); for (let i = 0; i < 3; i++) q.box(1.05, .35 + i * .22, .66, .45, .08, .03, STEEL); q.cyl(1.05, 1.2, -.3, .08, .5, STEEL, { seg: 6 }); for (const z of [-.8, .8]) q.cyl(.9, .28, z - .08, .28, .16, INK, { ...flat, seg: 10 }); q.solid(.2, 0, 2.2, 2.5); });
      p.sign(12.86, 4.3, .4, IC.tron, { w: 1.4, h: 1.4, ry: -PI / 2 });
      p.cone(5.2, 0, 1.9, 1.05, .85, '#f0c878', { seg: 11 }); p.post(5.2, 1.9, .75); p.cyl(5.5, .35, 1.7, .04, .95, WOOD2, { seg: 5, rz: -.45 }); p.box(5.93, 1.17, 1.7, .3, .09, .09, CORAL, { rz: -.45 });
      p.at(5.4, 0, 4.2, .15, q => { for (const [x, y, z, r] of [[-.45, .05, 0, 0], [.45, .05, .05, .1], [0, .42, 0, -.1]]) { blk(q, x, y, z, .95, .4, .7, '#e9e2d4', { b: .13, ry: r }); q.box(x, y + .1, z + .35, .55, .2, .03, TEAL, { ry: r }); } q.solid(0, 0, 1.8, .9); });
      p.cyl(12.2, .05, 3.2, .55, .95, SKY, { seg: 11, solid: true }); for (const y of [.2, .75]) p.cyl(12.2, y, 3.2, .57, .08, INK, { seg: 11, open: true }); coin(p, 12.2, 1.015, 3.2, .48, '#c4ecff', 11, face);
      p.box(9.85, .05, CZ, 5.9, .12, 1.1, WOOD2); p.box(9.85, .17, CZ, 6.1, .18, 1.3, '#f3c587', { solid: true }); for (let i = 0; i < 5; i++) coin(p, CX(i), .37, CZ, .46, i % 2 ? '#fffaf0' : '#ffd98a', 12, face);
      // ---- 4. góc sơn: khung tường, bạt lót, các xô màu, cọ, xe nâng nằm ở phần động
      for (const s of [-1, 1]) p.box(PX + s * 2.6, PY - .1, PZ + .03, .16, PH + .2, .2, '#ffffff'); for (const y of [PY - .14, PY + PH]) p.box(PX, y, PZ + .03, 5.36, .16, .22, '#ffffff'); p.slab(-9.8, -6.6, 5.9, 3.4, '#f4efe4', .07); p.slab(-9.8, -6.6, 5.5, 3, '#e3ecf2', .08); for (const [x, z, r, c] of [[-11.8, -7.2, .3, CORAL], [-8.2, -6, .24, SKY], [-10.7, -5.5, .2, SUN], [-7.7, -7.3, .22, LEAF]]) coin(p, x, .1, z, r, c, 8, face);
      [['#ff5548', -12.35, -6.1], ['#ffd23f', -12.35, -5.35], ['#3f86f0', -12.4, -4.6], ['#ffffff', -11.65, -5.7]].forEach(([c, x, z]) => { p.cyl(x, .08, z, .26, .46, STEEL, { seg: 9, r2: .31, open: true }); coin(p, x, .52, z, .29, c, 9, face); p.box(x, .2, z + .28, .3, .18, .05, c); }); p.solid(-12.3, -5.4, 1.2, 2.2); p.sign(-12.2, 5.25, B + .25, IC.son, { w: 1.2, h: 1.2 });
      // tranh, đồng hồ, cửa sổ tròn phía trên
      p.at(-10.1, 5.15, B + .12, 0, q => { q.box(0, 0, 0, 2.1, 1.35, .1, WOOD2); q.box(0, .1, .05, 1.85, 1.15, .05, '#a8e0ff', { flat: 1 }); q.box(0, .1, .09, 1.85, .42, .03, LEAF, { flat: 1 }); q.cyl(.55, .9, .08, .18, .04, SUN, { ...flat, seg: 10 }); q.box(-.3, .3, .11, .45, .35, .03, CORAL, { flat: 1 }); q.roof(-.3, .65, .12, .62, .28, .03, DARK, { flat: 1 }); });
      p.at(-7.9, 5.15, B + .12, 0, q => { q.box(0, 0, 0, 1.2, 1.35, .1, SUN); q.box(0, .1, .05, .98, 1.15, .05, '#fffaf0', { flat: 1 }); cut(q, 'tim', 0, .68, .12, .32, CORAL); });
      p.cyl(-3.2, 5.75, B + .08, .62, .12, INK, { ...flat, seg: 14 }); coin(p, -3.2, 5.75, B + .25, .52, '#fffaf0', 14); p.box(-3.2, 5.73, B + .27, .07, .36, .03, INK); p.box(-3.08, 5.73, B + .27, .3, .07, .03, CORAL); for (let i = 0; i < 4; i++) p.box(-3.2 + sin(i * PI / 2) * .42, 5.71 + cos(i * PI / 2) * .42, B + .26, .06, .08, .03, INK);
      // ---- 5. bảng mạch đồ chơi: cục pin to, dây đỏ xanh thành vòng còn hở một đoạn, cần gạt; cuộn dây
      p.at(EX, 1.35, EZ, 0, q => { q.box(0, -.18, -.12, 3.7, 2.75, .1, WOOD2); q.box(0, -.04, -.08, 3.44, 2.46, .1, '#e8f6ea', { flat: 1 }); q.cyl(-1, 1.55, .1, .32, .95, SUN, { seg: 10, rz: -PI / 2 }); q.cyl(-.08, 1.55, .1, .32, .3, INK, { seg: 10, rz: -PI / 2 }); q.cyl(.22, 1.55, .1, .12, .12, STEEL, { seg: 7, rz: -PI / 2 }); q.box(-.55, 1.46, .43, .32, .08, .03, INK); q.box(.07, 1.35, .43, .07, .28, .03, '#fff'); q.box(.07, 1.45, .43, .24, .07, .03, '#fff');
        const W = (x, y, w, h, c) => q.box(x, y, .03, w, h, .09, c, { flat: 1 }); W(.62, 1.52, .75, .09, CORAL); W(1.05, 1.1, .09, .1, CORAL); W(1.42, .22, .09, 1, CORAL); W(1.24, 1.14, .4, .09, CORAL); W(.93, .22, 1.02, .09, CORAL); W(-.96, .22, 1.08, .09, '#4d8fe0'); W(-1.48, .22, .09, 1.38, '#4d8fe0'); W(-1.24, 1.52, .5, .09, '#4d8fe0'); for (const s of [-1, 1]) q.cyl(s * .42, .27, .05, .13, .06, STEEL, { ...flat, seg: 8 }); q.cyl(1.05, 1.15, .06, .24, .08, INK, { ...flat, seg: 10 }); q.box(0, .62, .02, .7, .06, .03, '#bfe0c4', { flat: 1 }); });
      p.box(EX, 4.05, B + .1, .1, 3.1, .08, INK); p.box(-6.6, 7.02, B + .32, 12.4, .08, .08, INK); p.sign(-5.75, 4.5, B + .25, IC.dien, { w: 1.2, h: 1.2 });
      for (const [x, y, z, r] of LAMPS[1]) { p.box(x, y - .45, B + .12, .3, .5, .1, WOOD2); p.cyl(x, y - .32, z, .15, .14, SUN, { seg: 6 }); dot(p, x, y, z, r, '#efe6d2'); }
      for (let i = 0; i < 9; i++) dot(p, strX(i), strY(i), -8.62, .15, '#efe6d2'); for (let i = 0; i < 8; i++) { const x = strX(i), y = strY(i), a = strX(i + 1), b = strY(i + 1), L = Math.hypot(a - x, b - y); p.cyl(x, y + .16, -8.66, .025, L, INK, { seg: 4, rz: Math.atan2(b - y, a - x) - PI / 2 }); }
      p.at(-7.9, 0, -3.3, 0, q => { for (const z of [-.42, .42]) q.cyl(0, .6, z - .05, .58, .1, WOOD, { ...flat, seg: 12 }); q.cyl(0, .6, -.4, .4, .8, CORAL, { ...flat, seg: 9, open: true }); q.cyl(0, .6, .5, .12, .03, DARK, { ...flat, seg: 8 }); q.post(0, 0, .55); });
      // ---- 6. gác gỗ, giàn giáo, cần treo ròng rọc, bàn thợ dưới gác
      for (const x of [10.15, 12.75]) for (const z of [-8.6, -5.85]) p.box(x, .05, z, .18, z < -8 ? 7 : LY, .18, SUN); p.box(11.5, LY - .1, -7.2, 3, .2, 3.3, WOOD); for (let i = 0; i < 5; i++) p.box(11.5, LY + .1, -8.55 + i * .67, 3, .02, .06, WOOD2, { flat: 1 }); p.box(11.45, LY + 1.05, -8.7, 2.7, .1, .1, CORAL); p.box(10.15, LY + .8, -7.2, .1, .1, 2.8, CORAL);
      p.box(11.45, 1.7, -5.85, 2.6, .12, .1, CORAL, { rz: .5 }); p.box(PWX, 6.95, -6.6, .24, .24, 4.4, CORAL); p.box(PWX, 6.1, -6.9, .16, 1.4, .16, CORAL, { rx: .9 }); p.box(PWX, 6.5, PWZ, .12, .5, .5, INK); p.solid(11.5, -7.3, 2.8, 3.2); p.post(CR[0], CR[2], .62); p.cyl(REST[0], .05, REST[2], .1, 1.3, WOOD2, { seg: 6 });
      p.box(11.5, 1.05, -8.1, 2.4, .12, 1, WOOD2); for (const x of [10.5, 12.5]) p.box(x, .05, -7.75, .14, 1, .14, WOOD); [SUN, '#ffffff', TEAL].forEach((c, i) => tool.helm(p, 10.8 + i * .72, 1.3, -7.95, c)); p.box(11.5, .05, -7.6, 1, .5, .6, CORAL); p.box(11.5, .55, -7.6, 1.04, .08, .64, INK); p.sign(9.35, 5.35, B + .45, IC.rong, { w: 1.25, h: 1.25 });

      // ---- phòng khách đã xong: cửa sổ có rèm, ghế dài, thảm, bàn trà, đèn đứng, mèo ngủ, thùng chuyển nhà
      p.window(-12.9, 2, -5.6, 3, 2.7, PI / 2); p.at(-12.8, 1.9, -5.6, PI / 2, q => { q.cyl(-2.1, 3.15, .1, .07, 4.2, WOOD2, { seg: 6, rz: -PI / 2 }); for (const s of [-1, 1]) for (let i = 0; i < 3; i++) q.cyl(s * (1.95 - i * .28), 0, .1, .17, 3.1, i % 2 ? '#8fdcd0' : '#6fcabd', { seg: 6 }); }); p.window(-12.9, 2.6, 3.2, 2.2, 2, PI / 2);
      [[2.9, '#ffb9a6'], [2.45, '#fff3dc'], [1.5, '#ffd98a']].forEach(([r, c], i) => coin(p, -8.7, .1 + i * .015, 1.6, r, c, 26, face));
      p.at(-11.7, 0, 1.6, PI / 2, q => { blk(q, 0, .12, 0, 3.6, .55, 1.4, TEAL, { b: .15 }); blk(q, 0, .5, -.6, 3.6, 1.05, .45, '#59c6d4', { b: .15 }); for (const s of [-1, 1]) { blk(q, s * 1.7, .3, 0, .42, .75, 1.4, '#59c6d4', { b: .14 }); blk(q, s * .72, .62, .08, 1.35, .24, 1.05, '#7ad6e2', { b: .1 }); } blk(q, -1, .85, -.2, .62, .55, .24, SUN, { b: .1 }); blk(q, 1, .85, -.2, .62, .55, .24, CORAL, { b: .1 }); q.solid(0, 0, 3.8, 1.6); });
      p.cyl(-8.7, .5, 1.6, .8, .12, '#fffaf0', { seg: 14 }); p.cyl(-8.7, .1, 1.6, .16, .42, WOOD2, { seg: 8 }); p.post(-8.7, 1.6, .75); p.cyl(-9, .62, 1.45, .1, .16, CORAL, { seg: 8 }); p.cyl(-8.4, .62, 1.4, .1, .16, SKY, { seg: 8 }); p.cyl(-8.65, .62, 1.95, .24, .05, SUN, { seg: 10 }); for (let i = 0; i < 3; i++) dot(p, -8.75 + i * .1, .72, 1.95, .09, '#c98a4b');
      p.cyl(-12.2, .05, -1.55, .36, .08, INK, { seg: 10 }); p.cyl(-12.2, .1, -1.55, .05, 2.7, INK, { seg: 6 }); p.ball(-12.2, 3.05, -1.55, .34, '#efe6d2', { seg: 8 }); p.cyl(-12.2, 3.1, -1.55, .62, .55, '#ffd98a', { seg: 12, r2: .36, open: true }); p.post(-12.2, -1.55, .4);
      p.at(-6.4, .1, 3.6, .7, q => { q.cyl(0, 0, 0, .62, .1, GRAPE, { seg: 10 }); q.ball(0, .26, 0, .38, '#ffb566', { seg: 7, sy: .62, sz: 1.2 }); q.ball(.2, .34, .36, .22, '#ffb566', { seg: 7 }); for (const s of [-1, 1]) { q.cone(.2 + s * .13, .48, .34, .08, .14, '#ffb566', { seg: 4 }); q.box(.2 + s * .08, .36, .575, .08, .02, .02, INK); } q.ball(-.3, .18, .2, .1, '#fff3df', { seg: 6, sz: 2.6, ry: .9 }); });
      p.at(-11.6, 0, 6.2, .12, q => { q.box(0, .05, 0, 1.5, .95, 1.1, '#d9a566', { solid: true }); q.box(0, .06, .56, .3, .94, .02, '#f3dcae', { flat: 1 }); q.box(0, 1, 0, .3, .02, 1.12, '#f3dcae', { flat: 1 }); q.box(1.5, .05, .3, 1, .7, .8, '#e8b878', { solid: true }); q.box(1.5, .06, .71, .22, .69, .02, '#fff3dc', { flat: 1 }); q.box(1.5, .3, .72, .36, .28, .02, CORAL); });
      p.cyl(-12.1, .05, 4.1, .3, .4, CORAL, { seg: 9, r2: .38 }); for (let i = 0; i < 6; i++) dot(p, -12.1 + cos(i * 1.05) * .3, .8, 4.1 + sin(i * 1.05) * .3, .38, i % 2 ? '#4aa84e' : '#6cc95a', { sy: .9, sz: .4, ry: -i * 1.05 }); p.post(-12.1, 4.1, .5);
      // đồ nghề rải bên phần đang xây: giá cưa, hộp đồ, cọc tiêu, thước thuỷ, mùn cưa
      p.at(4.2, 0, 6.9, .1, q => { for (const s of [-1, 1]) { for (const z of [-.3, .3]) q.box(s * .7, .05, z, .1, .72, .1, WOOD2, { rx: z > 0 ? -.35 : .35 }); q.box(s * .7, .7, 0, .16, .12, .7, WOOD); } q.box(0, .82, 0, 2.3, .08, .5, '#f3c587'); q.box(.45, .9, .05, .7, .05, .22, STEEL, { ry: .3 }); q.box(.92, .88, -.08, .26, .1, .26, CORAL, { ry: .3 }); q.solid(0, 0, 2.2, .9); }); p.disc(4.5, 7.4, .6, '#f6dca6', .09, { seg: 8 });
      for (const [x, z] of [[12.3, 8.2], [2.9, 8.1], [12.3, -2.4]]) tool.cone(p, x, z); p.box(8.6, .1, -.9, 1.4, .16, .16, SUN); p.box(8.6, .16, -.81, .25, .1, .02, '#b6f0a0');
      for (let i = 0; i < 9; i++) p.cone(3 + i * .8, 7.02 - sin((i + .5) / 9 * PI) * .35, B + .5, .2, .4, [CORAL, SUN, TEAL, LEAF, GRAPE][i % 5], { seg: 3, rx: PI });

      // ---- phần cử động
      p.part(0, 0, 0, () => {}, (g, t) => { if (!S.on) init(g); });
      p.part(11.2, 1.92, .2, q => { q.cyl(0, -.95, 0, .55, .45, SKY, { seg: 12, r2: .92 }); q.cyl(0, -.5, 0, .92, .6, SKY, { seg: 12 }); q.cyl(0, .1, 0, .92, .8, SKY, { seg: 12, r2: .5 }); q.cyl(0, .88, 0, .56, .12, CREAM, { seg: 12 }); q.cyl(0, .97, 0, .44, .05, '#8b8578', { seg: 10 }); q.cyl(0, -.28, 0, .97, .14, INK, { seg: 12 }); for (let i = 0; i < 6; i++) { const a = i * PI / 3; q.box(sin(a) * .74, .15, cos(a) * .74, .24, .62, .07, i % 2 ? SUN : CREAM, { ry: a, rx: -.5 }); } }, (g, t) => { g.rotation.order = 'ZYX'; const dt = Math.min(.05, t - (g._t || t)); g._t = t; g.rotation.y += dt * S.spin; g.rotation.z = S.tilt; });
      p.part(-6.6, 8.4, -4.75, q => { q.box(0, -3.1, .45, .07, 3.1, .07, INK); dot(q, 0, -3.1, .45, .26, SUN); for (let i = 0; i < 6; i++) { const a = i * PI / 3; q.box(cos(a) * .62, -3.15, .45 + sin(a) * .62, 1.25, .08, .08, SUN, { ry: -a }); q.cyl(cos(a) * 1.25, -3.48, .45 + sin(a) * 1.25, .16, .1, SUN, { seg: 6 }); dot(q, cos(a) * 1.25, -3.25, .45 + sin(a) * 1.25, .22, '#efe6d2'); } q.ring(0, -3.14, .45, 1.25, .05, SUN, { rx: PI / 2, seg: 12 }); });
      p.part(PWX, PWY, PWZ, q => { q.ring(0, 0, 0, .42, .09, SUN, { seg: 12 }); q.cyl(0, 0, -.06, .14, .3, INK, { ...flat, seg: 8 }); for (let i = 0; i < 3; i++) q.box(0, -.4, 0, .07, .8, .07, WOOD2, { rz: i * PI / 3 }); }, g => { g.rotation.z = S.wheel; });
      p.part(12.1, LY + .1, -7.3, q => { for (const e of [-1, 1]) { q.box(e * .16, 0, .06, .22, .18, .32, '#b9764a'); q.cone(e * .3, 1.4, 0, .14, .36, '#b9764a', { seg: 4, rz: -e * .25 }); dot(q, e * .16, 1.13, .37, .065, INK); q.box(e * .42, .68, 0, .13, .6, .13, '#b9764a', { rz: -e * .75 }); } q.cyl(0, .12, 0, .36, .66, PEACH, { seg: 7, r2: .27 }); q.box(0, .4, 0, .62, .1, .62, '#fff6b8'); q.ball(0, 1.05, 0, .43, '#b9764a', { seg: 8 }); dot(q, 0, .95, .34, .17, CREAM); dot(q, 0, 1.02, .5, .06, INK); q.ball(0, 1.26, 0, .43, SUN, { seg: 8, sy: .75 }); q.cyl(0, 1.24, .04, .53, .06, SUN, { seg: 9, open: true }); q.ball(0, .75, -.5, .24, '#d99a68', { seg: 6, sy: 2.2 }); q.ball(0, 1.2, -.72, .22, '#d99a68', { seg: 5 }); }, (g, t) => { g.position.y = LY + .1 + (S.joy ? Math.abs(sin(t * 7)) * .4 : 0); g.rotation.y = -.5 + sin(t * 1.4) * .3; g.rotation.z = S.joy ? sin(t * 9) * .08 : 0; });      // bạn sóc coi gác
      p.part(6.2, 5.9, B + .04, q => { cut(q, 'may', .6, 0, 0, .95, '#ffffff'); }, (g, t) => { g.position.x = 2.9 + (t * .22) % 8.2; g.scale.setScalar(.35 + .65 * Math.min(1, ((t * .22) % 8.2) / 1.2, (8.2 - (t * .22) % 8.2) / 1.2)); });       // mây trôi qua khung nhà
    },
    people: [
      { look: { kind: 'bear', top: '#4c7fd6', hat: 'hard', hatColor: '#ffffff', extraBody(p) { p.cyl(0, .86, 0, .55, .66, PEACH, { seg: 14, r2: .41 }); for (const y of [.94, 1.18]) p.cyl(0, y, 0, .55 - (y - .86) * .2, .08, '#f6ff9c', { seg: 14, flat: 1 }); p.cyl(0, .76, 0, .6, .12, DARK, { seg: 14 }); p.box(.46, .5, .42, .08, .34, .06, WOOD2); p.box(.46, .82, .42, .28, .12, .1, STEEL); p.cyl(-.62, .62, .3, .05, .3, WOOD2, { seg: 5, rx: PI / 2 }); p.cone(-.62, .62, .55, .2, .4, STEEL, { seg: 3, rx: PI / 2 }); } }, at: [9.05, -6.75], face: -.5 },
      { look: { kind: 'rabbit', top: '#ffffff', bottom: '#7cc4f5', extraHead(p) { p.box(0, .98, 0, .8, .18, .8, '#fff3dc', { ry: .3 }); p.box(0, 1.1, 0, .55, .14, .55, '#ffe9b0', { ry: .3 }); }, extraBody(p) { p.soft(0, .5, .36, .74, .85, .2, SKY, { b: .08 }); p.ball(.15, .9, .47, .08, CORAL, { seg: 6 }); p.ball(-.14, .72, .48, .07, SUN, { seg: 6 }); p.cyl(.62, .55, .3, .045, .8, WOOD2, { seg: 5 }); p.box(.62, 1.32, .3, .3, .22, .1, GRAPE); } }, at: [-2.45, -7.35], face: 0 },
    ],
    spots: [
      { id: 'xay', at: [5.4, -5.4], icon: '🧱', name: 'Xây tường gạch', h: 5, run: xay, lines: () => [...V1, ...E1] },
      { id: 've', at: [0, -1.7], icon: '📐', name: 'Bàn bản vẽ', h: 2.6, run: ve, lines: () => [...V2, ...E2, ...HOUSES.flatMap(h => [h.v, h.e])] },
      { id: 'tron', at: [8.4, 1.5], icon: '🐢', name: 'Máy trộn đúc thú', h: 3, run: tron, lines: () => [...V3, ...E3] },
      { id: 'son', at: [-9.8, -5.3], icon: '🎨', name: 'Pha màu lăn sơn', h: 4, run: son, lines: () => [...V4, ...E4, ...MIX.flatMap(x => [x.v, x.e])] },
      { id: 'dien', at: [-4.6, -4.7], icon: '💡', name: 'Nối dây thắp đèn', h: 4.4, run: dien, lines: () => [...V5, ...E5] },
      { id: 'rong', at: [9.6, -3.2], icon: '📦', name: 'Kéo ròng rọc', h: 3.6, run: rong, lines: () => [...V6, ...E6, ...GOODS.flatMap(g => [g.v, g.e])] },
    ],
  });
})();

