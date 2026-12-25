// Vùng Rừng Cổ Thụ (tây bắc), 132 x 132, 3 x 3 mảnh 44. Toạ độ tính từ TÂM vùng, x sang đông, z xuống nam.
// MẶT BẰNG (đường vành đai hình chữ L: từ tâm sang đông và từ tâm xuống nam, chừa trống)
//   (0,0) Cây Cụ [-46,-46]: cây khổng lồ có cửa sổ, cầu thang xoắn, giỏ kéo      (1,0) Cây Canh Gác [2,-47], cầu treo từ Cây Cụ sang, kính viễn vọng      (2,0) Tổ chim khổng lồ [46,-48], cáp treo, vỏ trứng, lông chim
//   (0,1) Hang gấu ngủ [-55,-9], hũ mật; phía đông là sân đón                       (1,1) Cổng rừng [-22,-12], đường mòn lá đỏ, biển chỉ đường              (2,1) Đường lá đỏ, nhà nhím; phía nam đường: nhà hạt dẻ của sóc
//   (0,2) Hồ đom đóm [-33,35], vòng đá [-51,54], thân cây rỗng [-35,51]             (1,2) Cối xay nước [-13,31], cầu gỗ; bên kia đường: bọ rùa ăn trưa       (2,2) Làng nấm [46,34], bạn ốc sên
// LỐI ĐI: sân đón [-22,0] ra bắc (cổng, Cây Cụ), đông bắc (lá đỏ, Cây Canh Gác, tổ chim), tây (hang gấu), nam (cầu, vòng đá); qua đường sang làng nấm
// CHỖ TRỐNG cho nhiệm vụ, phẳng, 18 x 12 (tâm): [24,-35] giữa Cây Canh Gác và tổ chim; [-20,54] bờ nam suối; [24,17] trước làng nấm; [-47,14] trước hang gấu
(function () {
  const C = G.CITY, PI = Math.PI, sin = Math.sin, cos = Math.cos, hyp = Math.hypot, abs = Math.abs;
  const CHO = C.VUNG['rung'].cho = [[24, -35], [-20, 54], [24, 17], [-47, 14]];
  const BARK = '#7d553c', BARK2 = '#a87d58', WOOD = '#b9834f', WOOD2 = '#d8a86c', CREAM = '#fff3df', GLOW = '#ffe27a', INK = '#2b2140', ROPE = '#e6cf9c', MOSS = '#7ccb5c';
  const LA = { sau: ['#2f8a52', '#74cc68'], bien: ['#2a8574', '#6fd0a0'], non: ['#5cab3f', '#bfe56c'], do: ['#c93f38', '#ff8450'], cam: ['#dc7428', '#ffc857'], hong: ['#d6557e', '#ffa9b8'] };
  const geo = {}, mem = (k, f) => geo[k] || (geo[k] = f(window.THREE));

  // ---------- khối tự nặn
  const weld = (T, g) => { const P = g.attributes.position, m = {}, v = [], I = []; for (let i = 0; i < P.count; i++) { const a = [P.getX(i), P.getY(i), P.getZ(i)], k = a.map(x => Math.round(x * 1e3)).join(); if (m[k] == null) { m[k] = v.length / 3; v.push(...a); } I.push(m[k]); } const r = new T.BufferGeometry(); r.setAttribute('position', new T.Float32BufferAttribute(v, 3)); r.setIndex(I); return r; };
  const nan = (P, v, k) => { for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), n = 1 + k * (sin(x * 3.1 + v * 1.7) * .6 + sin(y * 4.3 + v * 2.3) * .5 + sin(z * 3.7 + v) * .6 + sin((x - z) * 5.1 + v * 3) * .35); P.setXYZ(i, x * n, y * n, z * n); } };
  const tan = (v, d = 1) => mem('tan' + v + d, T => { const g = weld(T, new T.IcosahedronGeometry(1, d)); nan(g.attributes.position, v, .1); g.computeVertexNormals(); return g; });         // tán lá mềm
  const da = (v, d = 1) => mem('da' + v + d, T => { const g = new T.IcosahedronGeometry(1, d); nan(g.attributes.position, v, .13); g.computeVertexNormals(); return g; });                 // đá có cạnh
  const dot = k => mem('dot' + k, T => new T.OctahedronGeometry(1, k));
  const la = (p, x, y, z, r, k, o = {}) => p.raw(tan(o.v || 0, o.d || 1), x, y, z, r * (o.sx || 1), r * (o.sy || .82), r * (o.sz || 1), k[0], { top: k[1], ry: o.ry || 0 });
  const rock = (p, x, y, z, sx, sy, sz, c, o = {}) => p.raw(da(o.v || 0, o.d == null ? 1 : o.d), x, y, z, sx, sy, sz, c, { top: o.top, ry: o.ry || 0 });
  const orb = (p, x, y, z, r, c, o = {}) => p.raw(dot(o.k == null ? (r < .241 ? 0 : r < 1 ? 1 : 2) : o.k), x, y, z, r * (o.sx || 1), r * (o.sy || 1), r * (o.sz || 1), c, o);
  const flat = (p, x, z, r, c, y, n = 14, rz) => p.raw(mem('flat' + n, T => new T.CircleGeometry(1, n).rotateX(-PI / 2)), x, y, z, r, 1, rz || r, c, { flat: 1 });
  const luoi = (T, n, m, f) => { const P = [], I = [], nho = i => hyp(P[i * m * 3] - P[(i * m + 1) * 3], P[i * m * 3 + 2] - P[(i * m + 1) * 3 + 2]) < .03 && abs(P[i * m * 3]) < .03; for (let i = 0; i <= n; i++) for (let j = 0; j < m; j++) P.push(...f(i / n, j / m * 2 * PI)); for (let i = 0; i <= n; i++) if (nho(i)) for (let j = 0; j < m; j++) P[(i * m + j) * 3] = P[(i * m + j) * 3 + 2] = 0; for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = i * m + j, b = a + m, k = (j + 1) % m, c = i * m + k, d = c + m; if (!nho(i)) I.push(a, b, c); if (!nho(i + 1)) I.push(c, b, d); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g; };
  const tien = (k, pf, m) => mem('tien' + k + '_' + m, T => luoi(T, pf.length - 1, m, (u, a) => { const [r, y] = pf[Math.round(u * (pf.length - 1))]; return [cos(a) * r, y, sin(a) * r]; }));      // tiện tròn theo [bán kính, cao]
  const limb = (p, a, b, r1, r2, c, seg = 5, top) => { const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = hyp(...d) || 1; return p.cyl(a[0], a[1], a[2], r1, L, c, { r2, seg, open: true, rz: -Math.asin(d[0] / L), rx: Math.atan2(d[2], d[1]), top }); };
  const hoop = (p, x, y, z, r, k, c, n, o) => p.raw(mem(`hoop${r}_${k}_${n}`, T => new T.TorusGeometry(r, k, 3, n)), x, y, z, 1, 1, 1, c, o);
  const vom = (w, h, d) => mem(`vom${w}_${h}_${d}`, T => { const s = new T.Shape(), r = w / 2; s.moveTo(-r, 0); s.lineTo(r, 0); s.lineTo(r, h - r); s.absarc(0, h - r, r, 0, PI, false); s.lineTo(-r, 0); return new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: false, curveSegments: 5 }); });

  // ---------- đồ dùng chung
  // tấm phẳng đứng, mặt hướng +z; đốm trắng úp trên mũ nấm
  const tam = (p, x, y, z, w, h, c, o = {}) => p.raw(mem('tam', T => new T.PlaneGeometry(1, 1).translate(0, .5, 0)), x, y, z, w, h, 1, c, { flat: 1, ...o });
  const manh = (r0, r1, r2, d) => mem(`manh${r0}_${r1}_${r2}_${d}`, T => { const n = 9, m = [[r0, 0], [r0, d], [r1, d]]; const g = luoi(T, 2, n, (u, a) => { const [r, z] = m[Math.round(u * 2)]; return [cos(-a) * r, sin(-a) * r, z]; }); const k = g.toNonIndexed(); k.computeVertexNormals(); return k; });
  const cuaVom = (p, x, y, z, ry, w, h, c) => p.at(x, y, z, ry, q => { q.raw(vom(w + .5, h + .3, .3), 0, 0, -.1, 1, 1, 1, '#f0d9ac'); q.raw(mem(`canh${w}_${h}`, T => { const e = new T.Shape(), k = w / 2; e.moveTo(-k, 0); e.lineTo(k, 0); e.lineTo(k, h - k); e.absarc(0, h - k, k, 0, PI, false); return new T.ShapeGeometry(e, 6); }), 0, 0, .23, 1, 1, 1, c); for (const s of [-1, 0, 1]) tam(q, s * w * .24, .1, .245, .05, h * .78, '#7a3f2c'); for (const k of [.24, .62]) tam(q, 0, h * k, .255, w * .86, .13, '#5b6478'); orb(q, w * .32, h * .45, .32, .13, '#ffd23f'); q.cyl(0, 0, .75, w * .75, .16, '#cfc6b8', { seg: 7 }); });
  const cuaTron = (p, x, y, z, ry, r, hoa, fr = '#f0d9ac') => p.at(x, y, z, ry, q => { q.raw(manh(1.25, .96, .22, .32), 0, 0, -.12, r, r, 1, fr); q.raw(mem('kinh', T => new T.CircleGeometry(1, 9)), 0, 0, .19, r, r, 1, GLOW, { flat: 1 }); tam(q, 0, -r, .205, .1, r * 2, fr); tam(q, 0, -.05, .205, r * 2, .1, fr); if (hoa) { q.box(0, -r - .5, .3, r * 2.1, .32, .5, WOOD); for (let i = 0; i < 3; i++) orb(q, (i - 1) * r * .62, -r - .08, .35, .22, ['#ff7aa2', '#ffffff', '#ffd23f', '#ff9f43'][(i + hoa) % 4]); } });
  const denLong = (p, x, y, z, s = 1) => { p.cyl(x, y, z, .22 * s, .44 * s, GLOW, { seg: 5, flat: 1, open: true }); p.cyl(x, y + .42 * s, z, .34 * s, .28 * s, '#c9483b', { r2: 0, seg: 5, open: true }); p.cyl(x, y - .07 * s, z, .27 * s, .09 * s, '#c9483b', { seg: 5 }); };
  const cotDen = (p, x, z, k = 1) => { limb(p, [x, 0, z], [x + .15, 2.7, z], .16, .11, BARK); limb(p, [x + .15, 2.6, z], [x + .85 * k, 2.95, z], .1, .06, BARK); denLong(p, x + .8 * k, 2.2, z, 1.15); p.post(x, z, .3); };
  const nam = (p, x, z, s, c = '#ff5d5d', y = 0, n = 3) => { p.cyl(x, y, z, .17 * s, .55 * s, CREAM, { seg: 6, r2: .12 * s, open: true }); p.raw(tien('mun', [[.92, -.03], [1, .12], [.72, .72], [.01, 1]], 8), x, y + .42 * s, z, .5 * s, .4 * s, .5 * s, c); for (let i = 0; i < n; i++) orb(p, x + cos(i * 2.1 + x) * .28 * s, y + .73 * s, z + sin(i * 2.1 + x) * .28 * s, .08 * s, '#ffffff', { k: 0 }); };
  const MU = [[.2, .06], [.93, -.04], [1, .1], [.9, .48], [.6, .8], [.28, .96], [.01, 1]];
  const muY = r => { let i = 2; while (i < MU.length - 2 && MU[i + 1][0] > r) i++; const [a, b] = [MU[i], MU[i + 1]], u = (a[0] - r) / (a[0] - b[0]); return a[1] + (b[1] - a[1]) * u; };
  const co = (p, x, z, s, c) => { for (let i = 0; i < 4; i++) { const a = i * 1.7 + x; p.cyl(x + cos(a) * .16 * s, 0, z + sin(a) * .16 * s, .09 * s, (.6 + (i % 3) * .22) * s, c, { r2: 0, seg: 3, open: true, rz: -cos(a) * .35, rx: sin(a) * .35, top: '#bfe56c' }); } };
  const duongxi = (p, x, z, s, c = LA.sau) => p.raw(mem('duongxi', T => { const P = [], I = []; for (let i = 0; i < 6; i++) { const a = i * 2 * PI / 6, ca = cos(a), sa = sin(a), w = [.05, .3, .2, .01], R = [.05, .6, 1.15, 1.5], H = [.05, .75, .85, .45], b = P.length / 3; for (let k = 0; k < 4; k++) for (const s of [-1, 1]) P.push(ca * R[k] - sa * w[k] * s, H[k], sa * R[k] + ca * w[k] * s); for (let k = 0; k < 3; k++) { const q = b + k * 2; I.push(q, q + 1, q + 2, q + 2, q + 1, q + 3, q, q + 2, q + 1, q + 2, q + 3, q + 1); } } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); const N = P.map((v, i) => (i % 3 === 1 ? 1 : 0)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setIndex(I); return g; }), x, 0, z, s, s, s, c[0], { top: c[1], ry: x });
  const hoa = (p, x, z, n, R) => { for (let i = 0; i < n; i++) { const a = i * 2.4 + x, r = R * Math.sqrt((i + .5) / n), u = x + cos(a) * r, v = z + sin(a) * r, h = .4 + (i % 3) * .12; p.cyl(u, 0, v, .045, h, '#4aa84e', { seg: 3, open: true }); orb(p, u, h + .05, v, .2, ['#ffffff', '#ffd23f', '#b48cff', '#ff9ec4', '#8fd0ff'][(i + abs(Math.round(x))) % 5], { k: 0, sy: .6 }); } };
  const bui = (p, x, z, s, k) => { orb(p, x, .5 * s, z, s, k[0], { top: k[1], sy: .82, k: 1 }); orb(p, x + .85 * s, .32 * s, z + .25 * s, .62 * s, k[0], { top: k[1], sy: .85, k: 1 }); };
  const go = (p, x, z, s) => { p.cyl(x, 0, z, .75 * s, .8 * s, BARK, { seg: 8, r2: .62 * s, open: true }); flat(p, x, z, .62 * s, WOOD2, .8 * s, 8); flat(p, x, z, .36 * s, '#c08a55', .81 * s, 8); p.post(x, z, .7 * s); };
  // cây rừng: thân loe rễ, vài cụm tán lệch nhau. k: màu lá, cao h
  const cay = (p, x, z, h, k, sd = 0, it) => {
    const a = x * 1.3 + z * .7 + sd, dx = sin(a) * h * .06, dz = cos(a) * h * .05, r = .055 * h + .12; p.post(x, z, r * 1.25);
    p.cyl(x, 0, z, r * 1.9, h * .1, BARK, { r2: r, seg: 6, open: true }); limb(p, [x, h * .09, z], [x + dx, h * .72, z + dz], r, r * .55, BARK, 6, BARK2);
    const R = h * .27, n = it ? 2 : 3; la(p, x + dx, h * .8, z + dz, R * 1.1, k, { v: (sd + 1) % 4, ry: a }); for (let i = 1; i < n; i++) { const b = a + i * 2.2; la(p, x + dx + cos(b) * R * .85, h * (.6 + .07 * (i % 2)), z + dz + sin(b) * R * .8, R * (.8 - i * .06), k, { v: i, ry: b }); }
  };
  const thong = (p, x, z, h, c = 0) => { const k = [['#23744f', '#5cc072'], ['#1f7a68', '#62c79a'], ['#37914a', '#93d765']][c % 3]; p.post(x, z, .06 * h + .1); p.cyl(x, 0, z, .05 * h, h * .25, BARK, { seg: 5, open: true }); for (let i = 0; i < 4; i++) p.cyl(x, h * (.16 + i * .19), z, h * (.24 - i * .045), h * .3, k[0], { r2: .01, seg: 7, open: true, top: k[1], ry: i * .5 + x }); };
  const mat = (p, x, y, z, s, r = .12) => { for (const k of [-1, 1]) { orb(p, x + k * s, y, z, r, INK, { k: 1 }); orb(p, x + k * s + r * .3, y + r * .45, z + r * .75, r * .32, '#ffffff', { k: 0 }); } };

  // đàn vật nhỏ bay, rơi, trôi: một hình duy nhất, mỗi con dời theo fn(i, t, o) với o = {x, y, z, r: góc quanh y, k: góc quanh x, s: cỡ}
  let sang = null; const anhSang = () => sang || (sang = new window.THREE.MeshBasicMaterial({ vertexColors: true }));
  const dan = (p, x, y, z, n, ve, fn, glow) => {
    let B, S; const o = { x: 0, y: 0, z: 0, r: 0, k: 0, s: 1 };
    const dat = (A, t) => { for (let i = 0; i < n; i++) { o.r = o.k = 0; o.s = 1; fn(i, t, o); const cr = cos(o.r), sr = sin(o.r), ck = cos(o.k), sk = sin(o.k); for (let j = S[i]; j < S[i + 1]; j += 3) { const a = B[j] * o.s, b = B[j + 1] * o.s, c = B[j + 2] * o.s, b2 = b * ck - c * sk, c2 = b * sk + c * ck; A[j] = o.x + a * cr + c2 * sr; A[j + 1] = o.y + b2; A[j + 2] = o.z - a * sr + c2 * cr; } } };
    p.part(x, y, z, q => { S = [0]; for (let i = 0; i < n; i++) { ve(q, i); S.push(q.P.length); } B = Float32Array.from(q.P); dat(q.P, 0); }, (g, t) => { const m = g.children[0], a = m.geometry.attributes.position; if (glow && m.material !== sang) m.material = anhSang(); m.frustumCulled = false; dat(a.array, t); a.needsUpdate = true; });
  };
  const domDom = (p, x, z, n, R, h = 3) => dan(p, x, 0, z, n, (q, i) => { orb(q, 0, 0, 0, .13, i % 3 ? '#fff59a' : '#d8ff8a', { k: 0, flat: 1 }); }, (i, t, o) => { const a = i * 2.4 + t * (.12 + (i % 4) * .04), r = R * Math.sqrt((i + .6) / n); o.x = cos(a) * r + sin(t * .7 + i) * .6; o.z = sin(a) * r + cos(t * .6 + i * 2) * .6; o.y = .9 + (i % 5) / 5 * h + sin(t * 1.1 + i * 1.9) * .4; o.s = .55 + .75 * Math.max(0, sin(t * 2 + i * 2.7)); }, true);
  const laGeo = () => mem('la', T => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([0, 0, -.5, .34, .04, 0, 0, 0, .5, -.34, .04, 0], 3)); g.setAttribute('normal', new T.Float32BufferAttribute([0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0], 3)); g.setIndex([0, 2, 1, 0, 3, 2, 0, 1, 2, 0, 2, 3]); return g; });
  const laDat = () => mem('ladat', T => { const g = laGeo().clone(); g.setIndex([0, 2, 1, 0, 3, 2]); return g; });
  const DO = ['#e2453c', '#ff7a3d', '#ffb52e', '#c9302f', '#ff9a4d'];
  const laRoi = (p, x, z, n, w, d) => dan(p, x, 0, z, n, (q, i) => q.raw(laGeo(), 0, 0, 0, .55, .55, .55, DO[i % 5], { flat: 1 }), (i, t, o) => { const T = 7 + i % 4, u = (t / T + i * .37) % 1; o.x = ((i * 37 % 100) / 100 - .5) * w + sin(t * 1.3 + i) * .9; o.z = ((i * 61 % 100) / 100 - .5) * d + cos(t + i * 2) * .5; o.y = .1 + (1 - u) * 7; o.r = t * .8 + i; o.k = sin(t * 2.2 + i) * .9; o.s = Math.min(1, (1 - u) * 8, u * 8); });

  // ---------- đường mòn và suối: đường cong đi qua các điểm, mỗi mảnh chỉ vẽ đoạn của mình
  const cong = (a, step = 1.5) => { const S = [], n = a.length - 1, g = k => a[Math.max(0, Math.min(n, k))]; for (let i = 0; i < n; i++) { const m = Math.max(1, Math.round(hyp(a[i + 1][0] - a[i][0], a[i + 1][1] - a[i][1]) / step)); for (let k = 0; k < m; k++) { const t = k / m, h = j => { const [p, q, r, s] = [g(i - 1)[j], g(i)[j], g(i + 1)[j], g(i + 2)[j]]; return .5 * (2 * q + (r - p) * t + (2 * p - 5 * q + 4 * r - s) * t * t + (3 * q - p - 3 * r + s) * t * t * t); }; S.push([h(0), h(1)]); } } S.push(a[n].slice()); return S; };
  const M = v => Math.max(0, Math.min(2, Math.floor((v + 66) / 44)));
  const band = (p, S, w, y, c, i, j, lech = .13) => {
    const T = p.T, P = [], I = [], e = k => { const a = S[Math.max(0, k - 1)], b = S[Math.min(S.length - 1, k + 1)], L = hyp(b[0] - a[0], b[1] - a[1]) || 1, x = -(b[1] - a[1]) / L, z = (b[0] - a[0]) / L, f = 1 + lech * sin(k * 1.9), g = 1 + lech * sin(k * 1.3 + 2); return [[S[k][0] + x * w * f, S[k][1] + z * w * f], [S[k][0] - x * w * g, S[k][1] - z * w * g]]; };
    for (let k = 0; k < S.length - 1; k++) { if (M(S[k][0]) !== i || M(S[k][1]) !== j) continue; const b = P.length / 3; for (const v of [...e(k), ...e(k + 1)]) P.push(v[0], y, v[1]); I.push(b, b + 2, b + 1, b + 1, b + 2, b + 3); }
    if (!P.length) return; const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(P.map((v, k) => (k % 3 === 1 ? 1 : 0)), 3));
    const [a, b, d] = [I[0], I[1], I[2]].map(k => [P[k * 3], P[k * 3 + 2]]); if ((b[1] - a[1]) * (d[0] - a[0]) - (b[0] - a[0]) * (d[1] - a[1]) < 0) for (let k = 0; k < I.length; k += 3) [I[k + 1], I[k + 2]] = [I[k + 2], I[k + 1]]; g.setIndex(I); p.raw(g, 0, 0, 0, 1, 1, 1, c, { flat: 1 });
  };
  const DUONG = [
    { S: cong([[-22, -14.5], [-22, -18], [-27, -26], [-37, -32], [-45, -35]]), w: 2.7 },
    { S: cong([[-22, -17], [-12, -20], [-2, -15.5], [9, -14.5], [20, -20], [32, -31], [44, -36.5]]), w: 2.6, do: 1 },
    { S: cong([[20, -20], [32, -16], [45, -14], [57, -14.5], [66, -14]]), w: 2.4, do: 1 },
    { S: cong([[-4, -16], [-1, -24], [2, -37]]), w: 2.4 },
    { S: cong([[-37, 1.2], [-43, 3], [-54, 3.5]]), w: 2.6 },
    { S: cong([[-22, 11], [-22, 18], [-19.5, 28], [-19.5, 46], [-22, 51], [-35, 51.5], [-46.5, 52.8]]), w: 2.6 },
    { S: cong([[-22, 17], [-34, 22.5], [-48, 23], [-55, 27], [-55, 40], [-54.4, 45], [-53, 49.5]]), w: 2.4 },
    { S: cong([[8, 14], [22, 17], [33, 23], [40, 38], [46, 43], [54, 48], [57, 57], [57, 66]]), w: 2.7 },
    { S: cong([[46, 44], [36, 51], [25, 53], [14, 54], [8, 55]]), w: 2.4 },
    { S: cong([[43, -36], [49, -35], [55, -34.5]]), w: 2.2, do: 1 },
    { S: cong([[42, -36], [36, -41], [33.5, -47]]), w: 2.2, do: 1 },
  ];
  const HO = [-33, 35, 8.2], S1 = cong([[-66, 31], [-58, 33.5], [-49, 32], [-40, 34], [-33, 35.5], [-25, 37], [-16, 37.6], [-8.6, 38]]), S2 = cong([[8.6, 38], [15, 40.5], [21, 46], [25.5, 54], [27, 66]]), SW = 2;
  const CAU = [[-19.5, 37.4, 0], [-55, 33.3, 0], [25.2, 53, 1]];                                                             // cầu: x, z, 1 = đi theo đông tây
  const NE = [];                                                                                                               // chỗ đã có đồ lớn: [x, z, bán kính]
  const rao = (x, z, m = 0) => {                                                                                               // chỗ này có trống cho cây cỏ không
    if (abs(x) > 65.4 || abs(z) > 65.4) return false; if (x > -9 - m && z > -9 - m && (x < 9 + m || z < 9 + m)) return false; if (x > -35 - m && x < -8 && abs(z) < 10 + m) return false;
    for (const [a, b] of CHO) if (abs(x - a) < 9.4 + m && abs(z - b) < 6.4 + m) return false; for (const [a, b, r] of NE) if (hyp(x - a, z - b) < r + m) return false;
    for (const d of DUONG) for (const s of d.S) if (hyp(x - s[0], z - s[1]) < d.w + .5 + m) return false; for (const S of [S1, S2]) for (const s of S) if (hyp(x - s[0], z - s[1]) < 2.9 + m) return false; return true;
  };
  const DS = {}, dat = (x, z, r, f) => { if (r) NE.push([x, z, r]); const k = M(x) + ',' + M(z); (DS[k] = DS[k] || []).push(f); };
  const may = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

  // nền chung một mảnh: vạt cỏ, đường mòn, suối, rồi cây cỏ rải theo rừng thưa dần về phía sân đón
  // o: { cay: số cây lớn, mau: [bộ màu], thap: số cụm nhỏ, xa: chỉ trồng cây cao ở mép ngoài }
  const nen = (p, i, j, o) => {
    const R = may(i * 71 + j * 397 + 5), X = -66 + i * 44, Z = -66 + j * 44, pick = a => a[Math.floor(R() * a.length)], G2 = ['#8ccf68', '#6bb455', '#83c862', '#70b95a'];
    for (let k = 0, n = 0; k < 60 && n < 9; k++) { const x = X + R() * 44, z = Z + R() * 44, r = 2.5 + R() * 4; if ((x > -9 - r && z > -9 - r && (x < 9 + r || z < 9 + r)) || abs(x) > 65 - r || abs(z) > 65 - r || hyp(x + 24, z + 2) < 15 + r) continue; flat(p, x, z, r, G2[n % 4], .012 + n * .0022, 13, r * (.6 + R() * .4)); n++; }
    CHO.forEach(([a, b]) => { if (M(a) === i && M(b) === j) { flat(p, a, b, 9.7, '#9ad873', .036, 22, 7.2); flat(p, a, b, 8.6, '#a8e07d', .04, 22, 6.2); } });
    DUONG.forEach((d, k) => { band(p, d.S, d.w, .046 + k * .002, d.do ? '#c98d5c' : '#cda873', i, j); band(p, d.S, d.w * .78, .066 + k * .002, d.do ? '#e0a56c' : '#e6c792', i, j, .1); for (const [x, z] of [d.S[0], d.S[d.S.length - 1]]) if (M(x) === i && M(z) === j && abs(x) < 63 && abs(z) < 63 && Math.min(x, z) < 8) { flat(p, x, z, d.w, d.do ? '#c98d5c' : '#cda873', .0455 + k * .002, 14); flat(p, x, z, d.w * .78, d.do ? '#e0a56c' : '#e6c792', .0655 + k * .002, 14); } });
    DUONG.forEach(d => { const N = d.S.length; for (let q = 0; q < N; q++) for (let m = 0; m < (d.do ? 3 : 1); m++) { const a = R() * 7, r = R() * (d.w + (d.do ? 1.6 : 0)), [x, z] = d.S[q], u = x + cos(a) * r, v = z + sin(a) * r, k = R(); if (M(x) !== i || M(z) !== j || (u > -8 && v > -8 && (u < 8 || v < 8))) continue; if (d.do) p.raw(laDat(), u, .11 + k * .03, v, .7 + k * .4, 1, .7 + k * .4, pick(DO), { flat: 1, ry: a }); else if (k < .4) flat(p, u, v, .28 + k * .5, k < .2 ? '#d8b57e' : '#f3dcae', .092, 6); } });
    for (const S of [S1, S2]) { band(p, S, SW + .75, .052, '#c7b48a', i, j, .16); band(p, S, SW + .1, .09, '#3fa9d8', i, j, .12); band(p, S, SW * .55, .1, '#6fcdf0', i, j, .2); S.forEach(([x, z], k) => { if (M(x) !== i || M(z) !== j) return; if (abs(x) > 10.4 && !CAU.some(c => (c[2] ? abs(z - c[1]) : abs(x - c[0])) < 4.4 && hyp(x - c[0], z - c[1]) < 9)) p.post(x, z, SW - .15); if (k % 2) return; if (k % 4) return; const s = R() < .5 ? -1 : 1, a = S[Math.max(0, k - 1)], b = S[Math.min(S.length - 1, k + 1)], L = hyp(b[0] - a[0], b[1] - a[1]), u = x - (b[1] - a[1]) / L * s * 2.4, v = z + (b[0] - a[0]) / L * s * 2.4; if (CAU.some(c => hyp(u - c[0], v - c[1]) < 4.6) || hyp(u - HO[0], v - HO[1]) < 9) return; rock(p, u, .15, v, .4 + R() * .4, .3 + R() * .25, .4 + R() * .3, pick(['#a7aec0', '#c5cad8', '#8f97ad']), { d: 0, ry: R() * 6, top: '#d6dae5' }); }); }
    for (let k = 0, n = 0; k < 400 && n < o.cay; k++) { const x = X + 1 + R() * 42, z = Z + 1 + R() * 42, ngoai = Math.max(-x, -z) > 57; if (!rao(x, z, 1.5) || abs(x) > 62.5 || abs(z) > 62.5 || (o.xa && !ngoai && R() < .85)) continue; NE.push([x, z, 2.4]); const h = ngoai ? 11 + R() * 6 : 5.5 + R() * 3; if (R() < (ngoai ? .4 : .22)) thong(p, x, z, h * 1.05, n); else cay(p, x, z, h, LA[pick(o.mau)], n, ngoai); n++; }
    for (let k = 0, n = 0; k < 500 && n < o.thap; k++) { const x = X + .6 + R() * 42.8, z = Z + .6 + R() * 42.8, q = R(); if (!rao(x, z, .3)) continue; n++; NE.push([x, z, .9]); if (q < .4) co(p, x, z, 1 + R() * .5, pick(['#4a9d47', '#3f8f52'])); else if (q < .58) duongxi(p, x, z, .8 + R() * .6, pick([LA.sau, LA.non, LA.bien])); else if (q < .74) hoa(p, x, z, 4, 1); else if (q < .84) { const c = pick(['#ff6a5a', '#ffb347', '#b48cff', '#ffd7a0']); nam(p, x, z, 1 + R() * .6, c); nam(p, x + .7, z + .35, .7, c, 0, 0); } else if (q < .92) bui(p, x, z, .8 + R() * .4, LA[pick(o.mau)]); else rock(p, x, .3, z, .6 + R() * .5, .5 + R() * .3, .6 + R() * .3, '#98a0b4', { ry: R() * 6, top: MOSS, d: 0 }); }
  };

  // ---------- thân cổ thụ: loe rễ, có gân, hơi vặn
  const than = (k, h, r0, r1, re, n, tw) => ({ h, R: (y, a) => { const u = y / h, l = Math.pow(1 - Math.min(1, u / .24), 2.4); return (r0 + (r1 - r0) * Math.pow(u, .7)) * (1 + .045 * sin(a * 9 + u * 5)) + l * r0 * re * Math.pow(.5 + .5 * cos(n * (a + u * tw)), 2); }, geo: function () { return mem('than' + k, T => luoi(T, 9, n * 3, (u, a) => { const y = Math.pow(u, 1.35) * h, r = this.R(y, a); return [cos(a) * r, y, sin(a) * r]; })); } });
  const CU = than('cu', 24, 5.4, 3.1, .85, 7, .5), GAC = than('gac', 23, 2.9, 1.7, .9, 6, .8), TO = than('to', 12.5, 4, 3.4, .8, 6, .4);
  const tren = (T, y, a, d = 0) => { const r = T.R(y, a) + d; return [cos(a) * r, sin(a) * r, Math.atan2(cos(a), sin(a))]; };
  const sanTron = (p, y, R, n, r0) => { p.cyl(0, y, 0, R, .32, WOOD, { seg: n }); p.cyl(0, y - .12, 0, R + .12, .14, BARK, { seg: n, open: true }); for (let i = 0; i < 6; i++) { const a = i * PI / 3 + .3; limb(p, [cos(a) * r0, y - 2.6, sin(a) * r0], [cos(a) * (R - .5), y - .05, sin(a) * (R - .5)], .2, .16, BARK); } };
  const lanCan = (p, y, R, n, mo) => { for (let i = 0; i < n; i++) { const a = i * 2 * PI / n; if (mo(a)) continue; p.cyl(cos(a) * R, y, sin(a) * R, .1, 1.2, WOOD2, { seg: 4, open: true }); const b = a + 2 * PI / n; if (!mo(b)) for (const h of [.6, 1.1]) limb(p, [cos(a) * R, y + h, sin(a) * R], [cos(b) * R, y + h, sin(b) * R], .06, .06, ROPE, 3); } };
  const cauTreo = (p, x1, x2, z, y, xe) => {                                                                                   // cầu treo dọc theo x, võng ở giữa
    const L = x2 - x1, n = Math.round(L / .95), Y = u => y - sin(u * PI) * xe; for (let i = 0; i < n; i++) { const u = (i + .5) / n; p.box(x1 + L * u, Y(u), z, .74, .14, 2.3, i % 3 ? WOOD2 : WOOD, { rz: -cos(u * PI) * PI * xe / L }); }
    const m = 7; for (const s of [-1, 1]) for (let i = 0; i < m; i++) { const a = i / m, b = (i + 1) / m, A = [x1 + L * a, Y(a), z + s * 1.1], B = [x1 + L * b, Y(b), z + s * 1.1]; limb(p, [A[0], A[1] + 1.25, A[2]], [B[0], B[1] + 1.25, B[2]], .08, .08, ROPE, 4); limb(p, A, [B[0], B[1] + 1.25, B[2]], .04, .04, ROPE, 3); limb(p, B, [B[0], B[1] + 1.25, B[2]], .05, .05, ROPE, 3); }
  };
  const nhaTreo = (p, x, y, z, s, c) => p.at(x, y, z, 0, q => { limb(q, [0, 2.2, 0], [0, 5, 0], .09, .09, ROPE, 4); q.raw(tien('to', [[.01, -1.5], [.7, -1.3], [1.35, -.5], [1.5, .3], [1.25, 1]], 10), 0, 0, 0, 1, 1, 1, WOOD, { top: WOOD2 }); q.raw(tien('noc', [[1.75, .95], [1.2, 1.7], [.01, 2.5]], 10), 0, 0, 0, 1, 1, 1, c[0], { top: c[1] }); cuaTron(q, 0, .1, 1.42, 0, .6, 0); }, s);

  // ===== (0,0) Cây Cụ
  dat(-46, -46, 11, p => p.at(-46, 0, -46, 0, q => {
    q.raw(CU.geo(), 0, 0, 0, 1, 1, 1, BARK, { top: BARK2 }); q.post(0, 0, 6.4); q.solid(0, 0, 9, 9); for (let i = 0; i < 7; i++) { const a = i * 2 * PI / 7; q.post(cos(a) * 7.4, sin(a) * 7.4, 1.5); }
    // cành và tán
    for (const [a, y, L, h] of [[.4, 19, 8, 5], [2.3, 18, 9, 5], [3.7, 20, 8, 5], [5.2, 19, 8, 6], [1.45, 21, 6, 5]]) limb(q, [cos(a) * 2, y, sin(a) * 2], [cos(a) * L, y + h, sin(a) * L], 1.3, .55, BARK, 7, BARK2);
    for (const [x, y, z, r, v, d, k] of [[0, 30.5, -1, 9.2, 0, 2, 'sau'], [9.5, 25.5, 2, 7, 1, 1, 'non'], [-9.6, 26, 2.5, 7.2, 2, 1, 'sau'], [1, 26.5, 7.5, 6.2, 3, 1, 'non'], [-6, 25, -9, 7, 1, 1, 'bien'], [7, 26, -8.5, 7.2, 0, 1, 'sau'], [-12.6, 22.6, -3, 4.6, 3, 1, 'non'], [13.6, 22, -3.5, 4.4, 2, 1, 'sau'], [-5.6, 22.4, 9.4, 3.8, 1, 1, 'non'], [7.6, 22, 8, 3.6, 0, 1, 'sau']]) la(q, x, y, z, r, LA[k], { v, d, sy: .72, ry: x });
    // cửa chính, cửa sổ
    const [dx, dz] = tren(CU, 1.2, PI / 2, -.4); cuaVom(q, dx, 0, dz + .3, 0, 2.6, 4.2, '#c9603f'); q.raw(tien('mai', [[2.5, 0], [2, .5], [.9, .85], [.01, 1]], 12), 0, 4.5, dz, 1, 1, .8, '#c9483b', { top: '#ff8a5a' });
    for (const [y, a, r, h] of [[7.4, 1.95, .85, 1], [7.8, 1.15, .75, 2], [5.2, .45, .6, 0], [14.6, 1.6, 1.05, 3], [15.6, .75, .7, 1], [15.4, 2.5, .7, 2]]) { const [x, z, ry] = tren(CU, y, a, -.05); cuaTron(q, x, y, z, ry, r, h); }
    // cầu thang xoắn từ bên phải vòng ra sau tới sân trên cao
    for (let i = 0; i < 25; i++) { const a = .55 - i * .185, y = .5 + i * .43, r = CU.R(y, a) + .75; q.box(cos(a) * r, y, sin(a) * r, 2.1, .18, 1.05, i % 2 ? WOOD2 : WOOD, { ry: -a }); if (i % 2 === 0) { const R = r + .95; q.cyl(cos(a) * R, y, sin(a) * R, .07, 1.3, ROPE, { seg: 3, open: true }); const b = a - .37, y2 = y + .86, R2 = CU.R(y2, b) + 1.7; limb(q, [cos(a) * R, y + 1.2, sin(a) * R], [cos(b) * R2, y2 + 1.2, sin(b) * R2], .05, .05, ROPE, 3); } if (y < 2.6) q.post(cos(a) * r, sin(a) * r, 1.1); }
    sanTron(q, 11, 7.3, 16, 4.2); lanCan(q, 11.3, 7.05, 14, a => abs(((a + PI) % (2 * PI)) - PI) < .25);
    for (const [y, a] of [[9.4, 3.05], [13, .25], [3.2, 2.5], [3.9, 2.3]]) { const [x, z] = tren(CU, y, a); q.cyl(x, y, z, 1.05, .32, '#ffb347', { seg: 8, r2: .7, top: '#ffd98f' }); }                          // nấm mọc trên thân
    for (const [x, z] of [[-4.4, 5.7], [0, 7.05], [4.4, 5.7]]) denLong(q, x, 10.2, z);
    nhaTreo(q, -10.4, 15.8, 4.6, 1, LA.do); nhaTreo(q, 10.6, 17, 5.2, .85, LA.bien);
    q.sign(0, 5.75, dz + .55, 'CÂY CỤ', { w: 3.2, h: .95, bg: '#fff3df', fg: '#8a4a2a', frame: '#7a5236' });
    // giỏ kéo quà lên sân
    limb(q, [4.6, 14.3, 4.6], [6.6, 15.4, 6.6], .16, .12, BARK); q.cyl(6.6, 15, 6.6, .4, .25, '#ffd23f', { seg: 8 }); q.part(6.6, 0, 6.6, s => { s.cyl(0, 0, 0, .75, .8, '#d9a35c', { seg: 9, r2: .95 }); hoop(s, 0, .8, 0, .95, .09, WOOD, 10, { rx: PI / 2 }); for (const k of [-1, 1]) limb(s, [k * .9, .8, 0], [0, 2.3, 0], .04, .04, ROPE, 3); s.cyl(0, 2.3, 0, .04, 1.4, ROPE, { seg: 3, open: true }); for (const [x, z, c] of [[-.35, .2, '#ff5d5d'], [.3, .3, '#ff9f43'], [0, -.35, '#ff5d5d'], [.4, -.2, '#7ed957']]) orb(s, x, .9, z, .34, c); }, (g, t) => { g.position.y = 1 + (1 - cos(t * .35)) * 4.8; g.rotation.y = sin(t * .8) * .4; }); limb(q, [6.6, 11.5, 6.6], [6.6, 15, 6.6], .035, .035, ROPE, 3); q.post(6.6, 6.6, 1.1);
    // sóc thò ra khỏi cửa sổ nhỏ rồi thụt vào
    const [sx, sz, sr] = tren(CU, 14.6, 1.6, .1); q.part(sx, 14.2, sz, s => s.at(0, 0, 0, sr, u => { orb(u, 0, 0, 0, .5, '#e2803c', { k: 2 }); for (const k of [-1, 1]) u.cone(k * .28, .35, 0, .15, .42, '#e2803c', { seg: 5, rz: -k * .2 }); orb(u, 0, -.12, .4, .24, CREAM, { sy: .8 }); orb(u, 0, -.02, .62, .08, INK); mat(u, 0, .12, .42, .2, .085); }), (g, t) => { const u = Math.max(0, Math.min(1, sin(t * .7) * 2.5)); g.position.y = 13.7 + u * .75; g.rotation.z = sin(t * 3) * .1; });
  }));
  dat(-38.8, -50, 0, p => cauTreo(p, -39.2, -22.3, -46, 11.25, 1.6));
  dat(-61, -30, 3.4, p => { const x = -61, z = -30; go(p, x, z, 2.2); for (let i = 0; i < 3; i++) { const a = i * 2.1 + .5; go(p, x + cos(a) * 2.7, z + sin(a) * 2.7, .75); } p.cyl(x - .3, 1.76, z, .4, .5, '#ff7a6b', { seg: 8, r2: .5 }); for (const [a, b] of [[.7, .4], [.5, -.7], [-1, .7]]) p.cyl(x + a, 1.76, z + b, .16, .28, '#fffaf0', { seg: 6, r2: .2 }); nam(p, x + 3.6, z - 2, 2, '#ff6a5a'); });

  // ===== (1,0) cây đỡ cầu, Cây Canh Gác
  dat(-19.8, -46, 4, p => { const x = -19.8, z = -46; p.raw(mem('thando', T => luoi(T, 5, 14, (u, a) => { const r = 1.5 - u * .55 + Math.pow(1 - u, 6) * 1.3 * (.6 + .4 * cos(a * 5)); return [cos(a) * r, u * 17, sin(a) * r]; })), x, 0, z, 1, 1, 1, BARK, { top: BARK2 }); p.post(x, z, 2.1); p.at(x, 0, z, 0, q => { sanTron(q, 11, 2.7, 12, 1.1); }); for (const [a, y, r, v] of [[0, 19, 4.6, 0], [2.2, 16.8, 3.2, 1], [4.3, 17.2, 3.3, 2]]) la(p, x + (y < 19 ? cos(a) * 3 : 0), y, z + (y < 19 ? sin(a) * 3 : 0), r, LA.cam, { v }); });
  dat(-10, -46, 0, p => cauTreo(p, -17.1, -2.4, -46.5, 11.25, 1.3));
  dat(2, -47, 7, p => p.at(2, 0, -47, 0, q => {
    q.raw(GAC.geo(), 0, 0, 0, 1, 1, 1, '#8b6a4c', { top: '#c29a6d' }); q.post(0, 0, 3.6); q.solid(0, 0, 5, 5); for (let i = 0; i < 6; i++) q.post(cos(i * PI / 3) * 4.4, sin(i * PI / 3) * 4.4, .9);
    for (const [x, y, z, r, v, d] of [[0, 17.4, -6, 4.6, 1, 1], [-7, 18.2, -2, 4.4, 2, 1], [7, 18.4, -2.4, 4.4, 3, 1], [-4.6, 19, 4.4, 3, 0, 1], [5, 19, 4.4, 3.1, 1, 1]]) { limb(q, [0, y - 3.6, 0], [x * .9, y - .6, z * .9], .6, .3, '#8b6a4c'); la(q, x, y, z, r, LA.bien, { v, d, sy: .5 }); }
    // nhà tròn trên sân thấp
    sanTron(q, 11, 5.4, 16, 2.3); lanCan(q, 11.3, 5.2, 16, a => abs(a - PI) < .3); q.cyl(0, 11.3, 0, 3.5, 3.4, '#ffe2b0', { seg: 14, open: true }); for (let i = 0; i < 7; i++) { const a = i * .9 + .1; q.box(cos(a) * 3.5, 11.3, sin(a) * 3.5, .2, 3.4, .2, WOOD, { ry: -a }); }
    q.raw(tien('nocla', [[4.7, 14.2], [4.3, 14.9], [2.9, 16], [1.6, 16.8]], 14), 0, 0, 0, 1, 1, 1, '#c9603f', { top: '#ffb35c' }); cuaVom(q, 0, 11.3, 3.4, 0, 1.4, 2.4, '#3f9a8a'); for (const s of [-1, 1]) cuaTron(q, s * 2.25, 12.9, 2.72, s * .69, .55, 1); denLong(q, -4.6, 12.9, 2.4); denLong(q, 4.6, 12.9, 2.4);
    // đài ngắm sao trên ngọn
    sanTron(q, 23, 3.6, 12, 1.4); lanCan(q, 23.3, 3.4, 12, () => false); q.cyl(0, 23.3, 0, .16, 4.4, WOOD, { seg: 5, open: true }); q.raw(tien('ovom', [[2.9, 0], [2.6, .5], [1.5, 1.1], [.01, 1.5]], 10), 0, 27.2, 0, 1, 1, 1, '#e2574a', { top: '#ffb35c' });
    for (let i = 0; i < 18; i++) { const y = .5 + i * .61; q.box(0, y, GAC.R(y, PI / 2) + .16, 1.1, .13, .2, WOOD2); }   // thang gỗ bên ngoài
    q.sign(0, 9.1, 3.05, '🔭', { w: 1.5, h: 1.3, bg: '#fff3df', frame: WOOD });
    q.part(1.4, 24.5, 2, s => { for (let i = 0; i < 3; i++) limb(s, [0, 0, 0], [cos(i * 2.1) * .6, -1.2, sin(i * 2.1) * .6], .06, .06, WOOD, 3); s.cyl(0, .15, -1, .24, 1.5, '#5a7fd0', { rx: PI / 2 - .35, seg: 8 }); s.cyl(0, .65, .4, .36, .8, '#ffd23f', { rx: PI / 2 - .35, seg: 8 }); }, (g, t) => { g.rotation.y = sin(t * .4) * 1.1; });
    // cờ đuôi nheo
    q.part(0, 28.6, 0, s => { s.cyl(0, 0, 0, .07, 2.4, '#fffaf0', { seg: 4 }); for (let i = 0; i < 5; i++) s.box(.3 + i * .45, 1.9 - (5 - i) * .1, 0, .47, (5 - i) * .24, .06, i % 2 ? '#fffaf0' : '#ff7a6b'); }, (g, t) => { g.rotation.y = sin(t * .9) * .5 - .3; });
  }));
  // chuột nhỏ đeo ba lô đi qua đi lại trên cầu treo
  dat(-10, -47, 0, p => p.part(-10, 11.3, -46.5, s => { orb(s, 0, .62, 0, .48, '#c9c3d6', { k: 2, sy: 1.15 }); orb(s, 0, 1.4, .06, .42, '#c9c3d6', { k: 2 }); for (const k of [-1, 1]) { orb(s, k * .38, 1.78, 0, .26, '#ffb3c4', { sz: .45 }); orb(s, k * .2, .12, .08, .17, '#8a5a34', { sz: 1.5 }); } orb(s, 0, 1.33, .48, .09, '#ff7a9c'); mat(s, 0, 1.5, .4, .16, .07); s.box(0, .45, -.5, .7, .8, .4, '#ff7a6b'); }, (g, t) => { const u = (t * .07) % 2, k = u < 1 ? u : 2 - u; g.position.x = -16.6 + k * 13.6; g.position.y = 11.42 - sin((g.position.x + 17.1) / 14.7 * PI) * 1.3 + abs(sin(t * 7)) * .12; g.rotation.y = u < 1 ? PI / 2 : -PI / 2; }));
  dat(-9, -30, 3, p => { p.at(-9, 0, -30, 0, q => { for (const [x, z, s, c] of [[0, 0, 5.4, '#ff6a5a'], [2.2, 1, 3.4, '#ffb347'], [-1.7, 1.2, 2.6, '#ff8f7d']]) nam(q, x, z, s, c); q.post(0, 0, 1); q.post(2.2, 1, .7); q.post(-1.7, 1.2, .6); }); });

  dat(-19, -29.5, 3.6, p => p.at(-19, 0, -29.5, .35, q => {
    q.cyl(0, .45, -.8, .5, 1.6, BARK, { rx: PI / 2, seg: 7 }); q.post(-1.5, 0, .8); q.post(0, 0, .8); q.post(1.5, 0, .8); limb(q, [-2.9, .55, 0], [2.9, 1.65, 0], .22, .22, WOOD2, 6);
    q.at(-2.4, .85, 0, .5, s => { orb(s, 0, .55, 0, .6, '#f4efe6', { k: 1 }); orb(s, 0, 1.4, .1, .46, '#f4efe6', { k: 1 }); for (const k of [-1, 1]) { orb(s, k * .2, 2.15, 0, .17, '#ffc2cf', { sy: 2.8, k: 0 }); orb(s, k * .17, 1.48, .5, .07, INK, { k: 0 }); } orb(s, 0, 1.32, .56, .08, '#ff7a9c', { k: 0 }); });
    q.at(2.4, 1.75, 0, -.5, s => { orb(s, 0, .5, -.05, .62, '#8a5f4a', { k: 1, top: '#c79a70' }); orb(s, 0, .55, .42, .36, '#f0d2a8', { k: 1 }); for (const k of [-1, 1]) orb(s, k * .15, .68, .74, .07, INK, { k: 0 }); orb(s, 0, .55, .8, .09, INK, { k: 0 }); });
    nam(q, .4, -2, 1.3, '#ffb347'); hoa(q, -1, 2.2, 4, .8);
  }));

  // ===== (2,0) tổ chim khổng lồ
  dat(46, -48, 8, p => p.at(46, 0, -48, 0, q => {
    q.raw(TO.geo(), 0, 0, 0, 1, 1, 1, BARK, { top: BARK2 }); q.post(0, 0, 4.8); q.solid(0, 0, 6.8, 6.8); for (let i = 0; i < 6; i++) q.post(cos(i * PI / 3) * 5.6, sin(i * PI / 3) * 5.6, 1.2);
    for (let i = 0; i < 6; i++) { const a = i * PI / 3, L = 6.8 + (i % 2); limb(q, [cos(a) * 2.6, 9.5, sin(a) * 2.6], [cos(a) * L, 14.4 + (i % 3) * .8, sin(a) * L], 1, .5, BARK, 6, BARK2); }
    for (const [a, r] of [[3.6, 3.2], [5.6, 3], [4.6, 3.4]]) { limb(q, [cos(a) * 6.5, 14, sin(a) * 6.5], [cos(a) * 9.4, 19.4, sin(a) * 9.4], .55, .3, BARK); la(q, cos(a) * 9.6, 20.4, sin(a) * 9.6, r, LA.non, { v: Math.round(a) % 4 }); }
    q.raw(tien('to2', [[2.5, 12], [5.4, 12.9], [7.1, 14.4], [7.5, 15.8], [6.9, 16.4], [6, 15.6], [4, 14.2], [.01, 13.8]], 20), 0, 0, 0, 1, 1, 1, '#a9794a', { top: '#d9ab6a' });
    const R = may(11); for (let i = 0; i < 58; i++) { const a = R() * 2 * PI, y = 13.2 + R() * 3.4, r = 4.9 + Math.min(1, (y - 12.8) / 2.6) * 2.5, b = a + .32 + R() * .3; limb(q, [cos(a) * r, y, sin(a) * r], [cos(b) * r * 1.03, y + (R() - .4) * 1.2, sin(b) * r * 1.03], .17, .09, ['#8a5a34', '#c99355', '#e0b878', '#6f4a32'][i % 4], 3); }
    for (let i = 0; i < 6; i++) { const a = i * 1.05 + .5; q.raw(laGeo(), cos(a) * 7.1, 16.5, sin(a) * 7.1, 2, 1, 2, i % 2 ? '#7ccb5c' : '#ffd23f', { ry: a }); }
    for (const [x, z, c, d] of [[3.4, 2, '#fff3df', '#ff9f80'], [-3.7, 1.8, '#c9ecff', '#5fb8f3']]) { q.ball(x, 15.9, z, 1.7, c, { sy: 1.3, seg: 10 }); for (let i = 0; i < 7; i++) { const a = i * 2.3, y = -.6 + i * .27; orb(q, x + cos(a) * 1.62 * Math.sqrt(1 - y * y * .5), 16.1 + y * 1.35, z + sin(a) * 1.62 * Math.sqrt(1 - y * y * .5), .24, d, { k: 0 }); } }
    q.raw(tien('votrung', [[.01, -1.4], [1, -1.05], [1.55, -.2], [1.62, .35], [1.42, .3], [.9, -.4]], 10), .2, 15.6, 4.2, 1, 1, 1, '#ffe9b8');
    // chim mẹ
    q.part(-.2, 16.4, -1.8, s => {
      s.ball(0, 1.5, 0, 3.1, '#2fa3b5', { seg: 14, sy: .95 }); s.ball(0, 1.2, 1.1, 2.3, '#ffe0a0', { seg: 14, sy: .95 }); s.ball(0, 5, .5, 1.95, '#2fa3b5', { seg: 12 }); s.ball(0, 4.75, 1.05, 1.6, CREAM, { seg: 13, sy: .85 });
      for (const k of [-1, 1]) { la(s, k * 2.9, 1.8, -.1, 1.9, ['#1f7f95', '#58c6cf'], { sx: .4, sy: 1.05, v: 1 }); for (let i = 0; i < 3; i++) s.raw(tan(2), k * (3 - i * .15), .1 - i * .1, -.8 - i * .7, .28, .55, 1.1, ['#ff9f43', '#ffd23f', '#58c6cf'][i]); s.ball(k * .72, 5.3, 2.3, .42, '#ffffff', { seg: 7 }); orb(s, k * .7, 5.3, 2.6, .24, INK, { k: 1 }); orb(s, k * .7 + .08, 5.42, 2.8, .08, '#ffffff', { k: 0 }); orb(s, k * 1.35, 4.65, 2.05, .32, '#ff9fb2', { k: 1, sz: .5 }); }
      s.cone(0, 4.75, 2.4, .5, 1.3, '#ff9f43', { rx: PI / 2 + .15, seg: 8 }); for (let i = 0; i < 3; i++) limb(s, [0, 6.6, .3], [(i - 1) * .7, 8.2 - abs(i - 1) * .4, -.2], .16, .3, ['#ffd23f', '#ff7a6b', '#ffd23f'][i], 5);
      for (let i = 0; i < 3; i++) limb(s, [(i - 1) * .4, 1.4, -2.4], [(i - 1) * 1.8, 3, -5.4], .35, .7, ['#ff9f43', '#58c6cf', '#ffd23f'][i], 5);
    }, (g, t) => { g.position.y = 16.4 + sin(t * 1.4) * .16; g.rotation.y = sin(t * .5) * .3; g.rotation.z = sin(t * 1.4) * .025; });
    // chim con vừa nở
    q.part(.2, 15.6, 4.2, s => { s.ball(0, .6, 0, 1.05, '#ffd84d', { seg: 11 }); for (const k of [-1, 1]) orb(s, k * .95, .4, 0, .45, '#ffc02e', { sx: .5 }); s.cone(0, .55, .9, .22, .5, '#ff8a2b', { rx: PI / 2, seg: 6 }); mat(s, 0, .85, .88, .36, .14); for (const k of [-1, 0, 1]) limb(s, [0, 1.5, 0], [k * .3, 2.05, 0], .06, .12, '#ff9f43', 3); s.raw(tien('muvo', [[.8, 0], [.62, .4], [.01, .65]], 8), 0, 1.35, 0, 1, 1, 1, '#ffe9b8'); }, (g, t) => { g.position.y = 15.4 + Math.max(0, sin(t * 2.2)) * .7; g.rotation.z = sin(t * 4.4) * .1; });
    for (let i = 0; i < 20; i++) { const y = .5 + i * .6; q.box(-.2, y, TO.R(Math.min(12.4, y), PI / 2) + .2, 1.5, .15, .24, WOOD2); }
  }));
  // cáp treo từ Cây Canh Gác sang tổ chim, giỏ hạt dẻ chạy trên dây
  const cap = x => 13.6 - sin((x - 6) / 34 * PI) * 1.7; dat(14, -47, 0, p => { for (let i = 0; i < 5; i++) { const a = 6 + i * 3.4, b = a + 3.4; limb(p, [a, cap(a), -46], [b, cap(b), -46], .07, .07, ROPE, 4); } });
  dat(24, -47, 0, p => { for (let i = 5; i < 10; i++) { const a = 6 + i * 3.4, b = a + 3.4; limb(p, [a, cap(a), -46], [b, cap(b), -46], .07, .07, ROPE, 4); } p.part(27, 0, -46, s => { s.cyl(0, 0, 0, .12, .5, '#5b6478', { rx: PI / 2, seg: 6 }); for (const k of [-1, 1]) limb(s, [k * .7, -1.5, 0], [0, 0, 0], .05, .05, ROPE, 3); s.cyl(0, -2.4, 0, .7, .9, '#ff7a6b', { seg: 9, r2: .95 }); for (const [x, z] of [[-.35, .1], [.35, .2], [0, -.3]]) { orb(s, x, -1.5, z, .34, '#b9743c'); orb(s, x, -1.28, z, .3, '#7a4a2c', { sy: .5 }); } }, (g, t) => { const x = 27 + sin(t * .25) * 9.5; g.position.x = x; g.position.y = cap(x); g.rotation.z = cos(t * .25) * .12; }); });
  // vỏ trứng vỡ để chui vào ngó, lông chim khổng lồ, cây kim ngân
  dat(33, -52, 3.4, p => p.at(33, 0, -52, 0, q => { q.raw(tien('vo1', [[1.4, .1], [2.2, .9], [2.35, 1.9], [2.05, 2.7], [1.9, 2.6], [2.1, 1.9], [1.9, 1], [.01, .5]], 14), 0, 0, 0, 1, 1, 1, '#c9ecff', { top: '#e8f8ff' }); for (let i = 0; i < 9; i++) { const a = i * .7; q.cone(cos(a) * 2, 2.55, sin(a) * 2, .5, .7 + (i % 3) * .25, '#dcf3ff', { seg: 3, ry: a }); } for (let i = 0; i < 8; i++) { const a = i * .9 + .4, y = .9 + (i % 3) * .55; orb(q, cos(a) * 2.26, y, sin(a) * 2.26, .25, '#5fb8f3', { k: 0 }); } q.post(0, 0, 2.4); }));
  dat(58, -31, 4, p => p.at(58, 0, -31, .6, q => { limb(q, [-3.6, .5, 0], [3.4, 1, 0], .1, .18, '#fffaf0', 5); q.raw(mem('long', T => { const P = [], I = [], n = 12; for (let i = 0; i <= n; i++) { const u = i / n, w = sin(Math.pow(u, .8) * PI) * 1.35 * (i % 3 === 2 ? .82 : 1); for (const s of [-1, 0, 1]) P.push(-2.7 + u * 6, .62 + u * .35 + abs(s) * w * .42, s * w); } for (let i = 0; i < n; i++) for (let j = 0; j < 2; j++) { const a = i * 3 + j; I.push(a, a + 1, a + 3, a + 3, a + 1, a + 4, a, a + 3, a + 1, a + 3, a + 4, a + 1); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(P.map((v, i) => (i % 3 === 1 ? 1 : 0)), 3)); g.setIndex(I); return g; }), 0, 0, 0, 1, 1, 1, '#2fa3b5', { top: '#8fe3df' }); for (let i = 0; i < 5; i++) q.post(-2.6 + i * 1.4, 0, .8); q.box(0, 0, 0, .5, .7, .5, '#a7aec0'); }));

  // ===== (0,1) hang gấu ngủ
  dat(-55, -10, 11, p => p.at(-55, 0, -10, 0, q => {
    const A = '#8d8a9c', B = '#a5a2b3', D = '#777387', t = MOSS;
    // lòng hang: vòm tối ấm nhìn từ phía nam
    q.raw(mem('hang', T => { const P = [], I = [], n = 5, m = 10; for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) { const a = j / m * PI, k = i === n ? .02 : 1 - i / n * .25; P.push(cos(a) * 5.4 * k, sin(a) * 6 * k + (i === n ? 2 : 0), 3.6 - i / n * 7.6); } for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = i * (m + 1) + j, b = a + m + 1; I.push(a, a + 1, b, a + 1, b + 1, b); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g; }), 0, 0, 0, 1, 1, 1, '#6b4f5e', { top: '#8a6a6c', flat: 1 });
    q.at(0, 0, 0, 0, s => { flat(s, 0, 0, 5.3, '#9a7458', .05, 18, 4.6); flat(s, .2, .2, 4.2, '#d9b06a', .1, 14, 3); });
    // vách đá quanh vòm
    for (const [x, y, z, sx, sy, sz, c, v, d] of [[-7.4, 2.2, 0, 3, 4.6, 4.4, A, 0, 1], [7.4, 2.1, -.4, 3, 4.4, 4.2, B, 1, 1], [0, 6.2, -6.2, 9, 6.6, 3.5, D, 2, 1], [-3.4, 8.2, 0, 4.4, 2.6, 4.2, B, 3, 1], [3, 8.5, -.4, 4.6, 2.8, 4.2, A, 1, 1], [0, 11.4, -4.6, 5.4, 3.6, 4, B, 0, 1], [-8.4, 1.4, 4, 1.6, 2, 1.5, B, 2, 1], [8.6, 1.3, 3.8, 1.8, 1.9, 1.5, A, 3, 1], [-6, 6.4, 1.6, 2, 2.4, 2.4, D, 1, 1], [6, 6.5, 1.4, 2.1, 2.4, 2.4, D, 0, 1]]) rock(q, x, y, z, sx, sy, sz, c, { v, d, top: y > 5 ? '#b9c79a' : '#c3bfd0', ry: sx > 8 ? .1 : v });
    for (const [x, y, z, r] of [[-3, 10.4, .6, 2.6], [3.6, 10.8, .4, 2.4], [0, 14.4, -4, 3.2], [-7.2, 6.4, .6, 1.7], [7.4, 6.2, .3, 1.6]]) la(q, x, y, z, r, [t, '#b6e57e'], { sy: .32, v: 1 });
    q.at(0, 14.2, -5, 0, s => { s.cyl(0, 0, 0, .3, 1.4, BARK, { seg: 5, open: true }); for (let i = 0; i < 3; i++) s.cyl(0, .9 + i * 1.2, 0, 1.7 - i * .4, 1.9, LA.sau[0], { r2: 0, seg: 7, open: true, top: LA.sau[1] }); });
    for (const s of [-1, 1]) q.solid(s * 7, -.6, 3.6, 10); q.solid(0, -6.6, 18, 6.6); q.solid(0, -.6, 8.4, 5);
    for (let i = 0; i < 9; i++) { const a = -.75 + i * .19; q.raw(laGeo(), sin(a) * 5.4, 5.9 * cos(a) - .4 - (i % 2) * .5, 3.95, .8, 1, 1.6, i % 2 ? '#5cab3f' : '#7ccb5c', { rx: PI / 2 }); }   // dây lá rủ ở miệng hang
    // sau lưng hang: chân vách và cửa nhà chuột
    for (const [x, sx, sy, sz, c, v] of [[-5.6, 3.2, 3.4, 1.9, A, 1], [0, 3.6, 3.9, 2.1, B, 2], [5.6, 3.2, 3, 1.8, A, 3]]) rock(q, x, .9, -8.3, sx, sy, sz, c, { v, top: '#b9c79a' });
    q.at(0, 0, -10.1, PI, s => { cuaVom(s, 0, 0, .1, 0, 1.3, 2, '#ff7a6b'); limb(s, [1.5, 2.35, -1.2], [1.5, 2.2, .3], .07, .06, BARK, 4); denLong(s, 1.5, 1.7, .3, .8); limb(s, [0, 3.1, -1.4], [0, 3.1, .35], .09, .09, BARK, 4); s.sign(0, 2.75, .35, '🐭', { w: 1.3, h: .8, bg: '#fff3df', frame: WOOD }); nam(s, -2, .5, 1.3, '#ffb347'); nam(s, -2.7, .2, .8, '#ff6a5a', 0, 0); hoa(s, 2.6, .6, 4, .7); });
    // gối, chăn, đèn ngủ
    q.soft(-2.5, .1, .6, 2.6, .8, 2, '#fffaf0', { b: .35 }); denLong(q, 4.1, 2.9, 1.9, 1.4); limb(q, [4.1, 3.6, 1.9], [4.1, 4.9, 1.7], .04, .04, ROPE, 3);
    for (const [x, z, s] of [[5.5, 5, 1], [6.8, 5.6, .75], [-6, 5.4, .9]]) { q.raw(tien('hu', [[.5, 0], [.8, .3], [.85, .85], [.55, 1.2], [.65, 1.4], [.01, 1.42]], 10), x, 0, z, s, s, s, '#e8a02e', { top: '#ffcf5a' }); orb(q, x + .3 * s, 1.35 * s, z + .5 * s, .22 * s, '#ffb800', { sy: 1.8 }); q.cyl(x, 1.4 * s, z, .62 * s, .12, '#fffaf0', { seg: 8 }); q.post(x, z, .8 * s); }
    q.at(8.6, 0, 6.4, -.25, s => { s.cyl(0, 0, 0, .13, 1.5, BARK, { seg: 5 }); s.sign(0, 1.3, .16, '🤫 💤', { w: 2.2, h: 1.1, bg: '#fff3df', frame: WOOD }); s.post(0, 0, .4); });
    // gấu ngủ: thở phập phồng
    const N = '#a06a42', N2 = '#c98f5f';
    q.part(0, .15, .2, s => {
      s.ball(.9, 1.3, -.2, 2.3, N, { seg: 9, sy: .72, sz: .8 }); s.raw(tan(1, 2), 1.3, 1.45, -.1, 2.3, 1.72, 2.05, '#5a8fd6', { top: '#9cc7ff' }); for (let i = 0; i < 7; i++) orb(s, 1 + cos(i * 1.7) * 1.5, 2 + sin(i * 2.3) * .55 + (i % 2) * .35, 1.25 - (i % 3) * .15, .2, '#ffe27a', { k: 0 });
      orb(s, 3.2, .5, 1, .62, N); orb(s, 3.5, .5, 1.45, .32, N2, { sz: .5 });
      s.ball(-2.3, 1.5, .7, 1.35, N, { seg: 12, sy: .9 }); s.ball(-2.3, 1.15, 1.65, 0.72, N2, { seg: 9, sy: .75, sz: .8 }); s.ball(-2.3, 1.45, 2.2, .24, INK, { seg: 8, sy: .75 });
      for (const k of [-1, 1]) { s.ball(-2.3 + k * 1.02, 2.45, .4, .44, N, { seg: 7 }); orb(s, -2.3 + k * 1.02, 2.46, .72, .26, N2, { sz: .5 }); for (let i = 0; i < 4; i++) s.box(-2.3 + k * .6 + (i - 1.5) * .13, 1.72 - sin((i + .5) / 4 * PI) * .1, 1.88, .15, .07, .06, INK, { rz: (i - 1.5) * .35 }); orb(s, -2.3 + k * 1, 1.2, 1.55, .26, '#ff9f8f', { sz: .5 }); }
      s.box(-2.3, .86, 2.18, .5, .06, .05, '#8a4a3a'); s.raw(tien('munguu', [[1.05, 0], [.9, .5], [.5, 1.2], [.2, 1.9], [.01, 2]], 10), -2.3, 2.35, .3, 1, 1, 1, '#ff7a6b', { rz: .45, top: '#ff9f8a' }); hoop(s, -2.3, 2.45, .3, 1.02, .2, '#fffaf0', 12, { rx: PI / 2 }); orb(s, -3.25, 4.15, .3, .32, '#fffaf0'); s.ball(-.7, .55, 1.7, .5, N, { seg: 7, sz: 1.4 });
    }, (g, t) => { const u = sin(t * 1.5); g.scale.set(1 + u * .012, 1 + u * .045, 1 + u * .02); });
    dan(q, -2.3, 3.6, 2.2, 3, s => { for (const [x, y, w, r] of [[0, .7, .9, 0], [0, 0, 1.05, .78], [0, -.7, .9, 0]]) s.box(x, y - .1, 0, w * (r ? 1.25 : 1), .2, .2, '#ffffff', { rz: r, flat: 1 }); }, (i, t, o) => { const u = (t * .16 + i / 3) % 1; o.x = 1 + u * 3.4 + sin(t + i * 2) * .3; o.y = u * 3.6; o.z = 1 + u * 1.4; o.s = Math.sin(u * PI) * (.5 + u * .7); }, true);
  }));
  // tổ ong trên cây, ong bay vòng
  dat(-37.5, -14, 3.4, p => { cay(p, -37.5, -14, 9, LA.non, 2); limb(p, [-37.5, 5, -14], [-34.8, 5.3, -13.2], .3, .16, BARK); p.raw(tien('ong', [[.01, -.9], [.7, -.6], [1, 0], [.95, .5], [.6, 1], [.01, 1.25]], 10), -34.9, 4, -13.2, 1, 1, 1, '#e8a02e', { top: '#ffd06a' }); for (const y of [-.35, .15, .6]) hoop(p, -34.9, 4 + y, -13.2, y > .5 ? .92 : .98, .07, '#c67c1e', 10, { rx: PI / 2 }); orb(p, -34.9, 3.95, -12.3, .24, INK, { sz: .5 });
    dan(p, -34.9, 4, -13.2, 5, s => { orb(s, 0, 0, 0, .24, '#ffd23f', { k: 1, sz: 1.4 }); s.box(0, -.2, -.04, .46, .42, .12, INK); for (const k of [-1, 1]) orb(s, k * .22, .25, 0, .2, '#ffffff', { k: 0, sy: .3 }); }, (i, t, o) => { const a = t * (1 + i * .13) + i * 1.3; o.x = cos(a) * (1.8 + i * .22); o.z = sin(a) * (1.8 + i * .22); o.y = sin(t * 2 + i) * .6; o.r = -a; }); });
  NE.push([-60, 25.5, 3.4], [-36, 59, 4.5], [-13, 21, 6], [27, 64, 2.5]);                                                              // chừa trước mặt đá rêu và thân cây rỗng
  dat(-62, 21, 2.6, p => { p.at(-62, 0, 20, .7, q => { q.ball(0, 1.6, 0, 2.3, '#98a0b4', { seg: 11, sy: .84, sz: .9, top: MOSS }); la(q, 0, 2.9, -.2, 1.9, [MOSS, '#b6e57e'], { sy: .4 }); for (const k of [-1, 1]) for (let i = 0; i < 4; i++) q.box(k * .8 + (i - 1.5) * .16, 1.95 + sin((i + .5) / 4 * PI) * .16, 2.02 - abs(k * .8) * .2, .19, .1, .1, INK, { rz: -(i - 1.5) * .4 }); for (let i = 0; i < 7; i++) q.box((i - 3) * .18, 1.25 - sin((i + .5) / 7 * PI) * .3, 2.02, .2, .1, .1, INK, { rz: (i - 3) * .24 }); for (const k of [-1, 1]) orb(q, k * 1.35, 1.4, 1.62, .28, '#ffb3a8', { sz: .4 }); hoa(q, 0, -.2, 0, 1); q.at(-.3, 3.45, 0, 0, s => hoa(s, 0, 0, 4, .8)); q.post(0, 0, 2.3); }); });   // đá rêu mỉm cười

  // ===== (1,1) cổng rừng, đường mòn lá đỏ, biển chỉ đường
  dat(-21.9, -12.6, 0, p => p.at(-22, 0, -12.4, 0, q => {
    for (const s of [-1, 1]) { const x = s * 5.2; q.post(x, 0, 1.2); NE.push([-22 + x, -12.4, 2]); q.cyl(x, 0, 0, 1.5, 1, BARK, { r2: .85, seg: 8, open: true }); limb(q, [x, .8, 0], [x * 1.05, 4, 0], .85, .65, BARK, 8, BARK2); limb(q, [x * 1.05, 3.8, 0], [x * .8, 6.8, 0], .66, .5, BARK, 7, BARK2); limb(q, [x * .8, 6.6, 0], [0, 8.3, 0], .5, .4, BARK2, 7); la(q, x * 1.12, 7.4, 0, 2.05, s < 0 ? LA.do : LA.cam, { v: 1 }); la(q, x * .6, 8.7, -.1, 1.8, s < 0 ? LA.cam : LA.do, { v: 2 }); nam(q, x + s * 1.7, .8, 1.5, '#ff6a5a'); limb(q, [s * 2.6, 7.5, .2], [s * 2.6, 6.55, .3], .05, .05, ROPE, 3); denLong(q, x * .88, 4.6, .9, 1.2); limb(q, [x * .95, 5.6, .3], [x * .88, 5.3, .9], .05, .05, ROPE, 3); }
    q.sign(0, 5.2, .4, 'RỪNG CỔ THỤ', { w: 7, h: 1.4, bg: '#fff3df', fg: '#3b7a45', frame: '#7a5236' }); q.at(0, 0, 0, PI, u => u.sign(0, 5.2, -.1, '🌳 👋 🌳', { w: 6.6, h: 1.3, bg: '#fff3df', frame: '#7a5236' }));
    q.at(0, 8.5, .1, 0, s => { s.ball(0, .9, 0, .85, '#a8744a', { seg: 10, sy: 1.15 }); s.ball(0, .8, .35, .62, '#f0d2a0', { seg: 9 }); for (const k of [-1, 1]) { s.cyl(k * .34, 1.3, .62, .34, .12, '#fffaf0', { rx: PI / 2, seg: 10 }); orb(s, k * .3, 1.3, .8, .16, INK, { k: 1 }); s.cone(k * .5, 1.7, 0, .22, .5, '#a8744a', { seg: 5, rz: -k * .3 }); orb(s, k * .85, .8, 0, .4, '#7a5236', { sx: .5, sy: 1.5 }); } s.cone(0, 1.02, .75, .14, .3, '#ff9f43', { rx: PI / 2 + .4, seg: 5 }); });
  }));
  dat(-13.4, -12.5, 2, p => p.at(-12.6, 0, -11.9, 0, q => { limb(q, [0, 0, 0], [.1, 4.2, 0], .2, .14, BARK, 6); q.post(0, 0, .4); for (const [y, w, k, c] of [[3.2, '🌳', -1, '#ffd98f'], [2.4, '🪺', 1, '#bfe3ff'], [1.6, '🐻', -1, '#ffd0b8']]) { q.sign(k * .7, y, .24, w, { w: 1.5, h: .62, bg: c, frame: WOOD }); q.cone(k * 1.5, y + .3, .15, .4, .55, WOOD, { seg: 3, rz: -k * PI / 2 }); } }));
  for (const [x, z, h, k] of [[-6, -21.5, 8, 'do'], [5, -20, 7.4, 'cam'], [14, -11, 6.4, 'do'], [-9, -11.8, 5.6, 'cam'], [21.5, -12.2, 6.8, 'do'], [30, -21, 8, 'cam'], [38, -20.5, 7.4, 'do'], [47, -20, 8.6, 'do'], [53.5, -9.9, 5.4, 'do'], [38.5, -10.4, 5.4, 'cam'], [27, -10.6, 5.6, 'hong']]) dat(x, z, 2.2, p => cay(p, x, z, h, LA[k], 1));
  dat(4, -15, 0, p => laRoi(p, 2, -16, 26, 34, 9)); dat(44, -15, 0, p => laRoi(p, 43, -15, 26, 36, 9));
  dat(11.5, -21.8, 2.4, p => { la(p, 11.5, .35, -20.2, 1.9, LA.do, { sy: .5, v: 1 }); la(p, 12.6, .2, -19.6, 1.3, LA.cam, { sy: .5, v: 2 }); const R = may(3); for (let i = 0; i < 30; i++) { const a = i * 2.4, r = Math.sqrt(i / 30) * 2.2; p.raw(laGeo(), 11.7 + cos(a) * r, 1.25 - r * .45, -20 + sin(a) * r * .8, .9, 1, .9, DO[i % 5], { ry: R() * 6, flat: 1 }); } limb(p, [13.4, 0, -20.6], [14.2, 2.7, -21.4], .08, .08, WOOD2, 4); p.cyl(13.35, .02, -20.55, .5, .7, '#ffd23f', { r2: .1, seg: 5 }); });   // đống lá và cây cào
  dat(-15, 14.5, 2.4, p => { p.at(-14, 0, 14.5, -.5, q => { q.cyl(-1.5, .75, 0, .62, 3, BARK, { rz: -PI / 2, seg: 9 }); for (const s of [-1, 1]) q.cyl(s * 1.5 - .03, .75, 0, .52, .08, WOOD2, { rz: -PI / 2, seg: 9 }); la(q, .3, 1.32, -.1, .75, [MOSS, '#b6e57e'], { sy: .25 }); for (const s of [-1, 1]) q.box(s, 0, 0, .3, .35, 1.1, BARK); q.solid(0, 0, 3, 1.2); }); cotDen(p, -11, 11.6, -1); });

  // ===== (2,1) nhà nhím dưới lá đỏ; phía nam: nhà hạt dẻ của sóc
  dat(61, -20, 0, p => { p.at(63, 0, -19.4, -.3, q => { q.raw(tan(1), 0, .4, 0, 2.6, 2.3, 2.2, '#c9702e', { top: '#ffb04d' }); cuaVom(q, 0, 0, 1.95, 0, 1.1, 1.6, '#8a5a34'); cuaTron(q, 1.35, 1.35, 1.72, .5, .36, 0); q.cyl(-1, 2.1, -.3, .24, 1.2, '#b9b4c4', { seg: 6 }); q.post(0, 0, 2.5); }); NE.push([63, -19.4, 3]); });
  dat(52, -10, 0, p => p.part(50, 0, -14, s => { for (let i = 0; i < 3; i++) { const z = -i * 1.9, k = i ? .62 : 1; s.at(0, 0, z, 0, q => { q.raw(da(2), 0, .75, -.1, .85, .72, 1.05, '#6f4f3f', { top: '#a5795a' }); for (let j = 0; j < 10; j++) { const a = j * 2.4, r = .75 * Math.sqrt(j / 10); q.cyl(cos(a) * r, 1.15 - r * .5, -.2 + sin(a) * r * 1.1, .13, .5, '#d9b48a', { r2: .01, open: true, seg: 3, rz: -cos(a) * .7, rx: sin(a) * .7 - .3 }); } orb(q, 0, .6, .85, .46, '#f0d2a8', { k: 1, sz: 1.2 }); orb(q, 0, .66, 1.4, .13, INK, { k: 0 }); mat(q, 0, .82, 1.18, .2, .08); if (!i) orb(q, 0, 1.62, -.2, .42, '#ff5d5d', { k: 1 }); else q.raw(laGeo(), 0, 1.5, -.2, 1.1, 1, 1.1, DO[i], {}); }, k); } }, (g, t) => { const u = (t * .05) % 2, k = u < 1 ? u : 2 - u; g.position.x = 34 + k * 24; g.position.z = -15.6 + sin(k * 6) * .5; g.rotation.y = u < 1 ? PI / 2 : -PI / 2; g.position.y = abs(sin(t * 6)) * .07; }));
  dat(50, 14.5, 6.4, p => p.at(50, 0, 14, 0, q => {
    q.raw(tien('de', [[1.2, .1], [2.9, .9], [3.5, 2.4], [3.4, 4], [3, 5.2]], 16), 0, 0, 0, 1, 1, 1, '#c07a3c', { top: '#e8a860' }); q.raw(tien('mude', [[2.9, 4.8], [3.95, 5], [3.9, 5.7], [3, 6.8], [1.5, 7.6], [.35, 7.9], [.3, 8.8], [.01, 8.9]], 16), 0, 0, 0, 1, 1, 1, '#7a4a2c', { top: '#a8744a' });
    for (let r = 0; r < 3; r++) for (let i = 0; i < 10 - r * 3; i++) { const a = (i + r * .5) / (10 - r * 3) * 2 * PI, R = [3.95, 3.35, 2.2][r]; orb(q, cos(a) * R, [5.45, 6.5, 7.25][r], sin(a) * R, .38, r % 2 ? '#8f5a36' : '#9c6840', { k: 0, sy: .8 }); }
    cuaVom(q, 0, 0, 2.95, 0, 1.8, 2.8, '#3f9a8a'); cuaTron(q, -2.35, 3.2, 2.5, -.75, .6, 1); cuaTron(q, 2.35, 3.2, 2.5, .75, .6, 2); cuaTron(q, 0, 4.15, 3.3, 0, .42, 0); q.post(0, 0, 3.6); q.solid(0, 0, 5, 5);
    for (const [x, z, s] of [[5, 1.6, .7], [5.8, .4, .55], [5.2, -.6, .6]]) { orb(q, x, .55 * s * 1.6, z, s, '#c98243', { k: 2, sy: 1.15 }); orb(q, x, 1.35 * s * 1.2, z, s * .95, '#7a4a2c', { k: 1, sy: .55 }); q.post(x, z, s); }
    limb(q, [-4.4, 0, 1], [-5.4, 4.6, -.4], .14, .1, WOOD2, 5); q.at(-5.2, 0, 2, .3, s => { s.box(0, .7, 0, 1.8, .14, .8, WOOD); for (const k of [-1, 1]) s.box(k * .7, 0, 0, .14, .7, .6, BARK); s.solid(0, 0, 1.8, .8); });
    q.part(-3.4, 0, 4.2, s => { orb(s, 0, .75, 0, .6, '#e2803c', { k: 2, sy: 1.2 }); orb(s, 0, .7, .3, .42, CREAM, { k: 1, sy: 1.2 }); s.ball(0, 1.75, .1, .58, '#e2803c', { seg: 8 }); orb(s, 0, 1.6, .55, .26, CREAM); orb(s, 0, 1.7, .8, .08, INK); mat(s, 0, 1.88, .6, .23, .09); for (const k of [-1, 1]) { s.cone(k * .33, 2.15, 0, .16, .5, '#e2803c', { seg: 5, rz: -k * .2 }); orb(s, k * .3, .15, .25, .22, '#c9682c', { sz: 1.5 }); limb(s, [k * .5, 1.1, .1], [k * .25, .95, .7], .14, .12, '#e2803c'); } la(s, 0, 1.3, -.85, .7, ['#e2803c', '#ffb96a'], { sy: 1.5, sz: .7 }); la(s, 0, 2.3, -1.15, .5, ['#ffb96a', '#ffe0b0'], {}); orb(s, 0, 1, .82, .27, '#b9743c'); orb(s, 0, 1.2, .82, .24, '#7a4a2c', { sy: .5 }); }, (g, t) => { const u = (t * .9) % 3; g.position.y = u < 1 ? sin(u * PI) * .8 : 0; g.rotation.y = sin(t * .5) * .5; });
    q.post(-3.4, 4.2, .8);
  }));
  dat(61, 15, 3, p => { cay(p, 61, 14, 8.5, LA.cam, 3); hoa(p, 58, 19.5, 7, 1.4); bui(p, 63, 19.5, 1.2, LA.non); });

  // ===== (0,2) hồ đom đóm, vòng đá, thân cây rỗng
  dat(HO[0], HO[1], 10, p => p.at(HO[0], 0, HO[1], 0, q => {
    const o = (r, c, y) => q.raw(mem('ho', T => { const g = new T.CircleGeometry(1, 26), P = g.attributes.position; for (let i = 1; i < P.count; i++) { const a = Math.atan2(P.getY(i), P.getX(i)), k = 1 + .07 * sin(a * 3 + 1) + .05 * sin(a * 5); P.setXYZ(i, cos(a) * k, sin(a) * k, 0); } return g.rotateX(-PI / 2); }), 0, y, 0, r, 1, r * .82, c, { flat: 1 });
    o(9, '#c7b48a', .06); o(8.2, '#3fa9d8', .105); o(6.4, '#58bde6', .115); o(4, '#7ad2f0', .125); for (const [x, z, r] of [[0, 0, 6.2], [4.4, 0, 3.6], [-4.4, 0, 3.6]]) q.post(x, z, r);
    for (const [x, z, s] of [[-4.6, 1.8, 1], [-3.2, 3.6, .8], [3.6, -2.8, 1.1], [5, 1.4, .8], [.6, 4.2, .9], [-1.4, -4, .9], [-5.6, -1, .7]]) { q.raw(mem('sen', T => new T.CircleGeometry(1, 10, .3, 5.7).rotateX(-PI / 2)), x, .16, z, s, 1, s, '#4fae55', { flat: 1, ry: x }); if (s > .85) { for (let i = 0; i < 5; i++) orb(q, x + cos(i * 1.26) * .26, .38, z + sin(i * 1.26) * .26, .2, '#ffa9cf', { k: 0, sy: 1.4 }); orb(q, x, .45, z, .16, '#ffd23f', { k: 0 }); } }
    for (const [x, z] of [[-7.6, 2.8], [-7.9, 1.9], [7.6, -3.6], [6.6, -5.2], [-4.9, -6], [3.4, 6.7]]) for (let i = 0; i < 3; i++) { const h = 1.6 + (i % 3) * .5, u = x + (i - 1.5) * .3, v = z + (i % 2) * .4; limb(q, [u, 0, v], [u + .1, h, v], .06, .04, '#4aa84e', 3); orb(q, u + .1, h + .1, v, .15, '#8a5a34', { sy: 2.6 }); }
    for (let i = 0; i < 13; i++) { const a = i * .483 + .2; if (abs(cos(a)) > .93 || (sin(a) < 0 && abs(cos(a) * 8.5 + 1) < 3.4)) continue; rock(q, cos(a) * 8.5, .2, sin(a) * 7.1, .7 + (i % 3) * .2, .45 + (i % 2) * .2, .6, ['#a7aec0', '#c5cad8', '#8f97ad'][i % 3], { d: 0, ry: i, top: '#d6dae5' }); }
    // bến gỗ nhìn ra hồ
    q.box(-1, .1, -7.3, 4.6, .16, 2.6, WOOD2); for (let i = 0; i < 5; i++) q.box(-3 + i, .27, -7.3, .06, .02, 2.6, BARK); for (const s of [-1, 1]) { q.cyl(-1 + s * 2.1, 0, -6.1, .16, 1.1, BARK, { seg: 5 }); denLong(q, -1 + s * 2.1, 1.2, -6.1, 1.1); }
    domDom(q, 0, 0, 34, 10, 3.6);
    q.part(3.6, .2, -2.8, s => { orb(s, 0, .35, 0, .55, '#7ed957', { k: 2, sy: .75, sz: 1.1 }); orb(s, 0, .3, .35, .35, '#e8ffc9', { sy: .8 }); for (const k of [-1, 1]) { orb(s, k * .28, .85, .2, .2, '#7ed957'); orb(s, k * .28, .9, .36, .1, INK, { k: 0 }); orb(s, k * .55, .15, -.1, .28, '#5fbf45', { sz: 1.4 }); } }, (g, t) => { const u = (t * .22) % 2, h = Math.max(0, u % 1 - .75) * 4, f = u < 1 ? h : 1 - h; g.position.set(3.6 - 3 * f, .2 + sin(h * PI) * 2.2, -2.8 + 7 * f); g.rotation.y = u < 1 ? -.4 : 2.7; }); q.raw(mem('sen'), .6, .165, 4.2, 1.15, 1, 1.15, '#5cbb5f', { flat: 1 });
  }));
  dat(-51, 54, 10.5, p => p.at(-51, 0, 54, 0, q => {
    flat(q, 0, 0, 9.4, '#a3cf84', .03, 24); flat(q, 0, 0, 5.4, '#cfcbd9', .075, 22); flat(q, 0, 0, 4.9, '#b9b4c8', .08, 22); for (let i = 0; i < 30; i++) { const a = i * .42, r = .4 + i * .135; q.raw(mem('o', T => new T.PlaneGeometry(1, 1).rotateX(-PI / 2)), cos(a) * r, .1, sin(a) * r, .55, 1, .3, '#fff3c4', { ry: -a + PI / 2, flat: 1 }); }
    const H = [5.4, 4.2, 4.4, 5.9, 4.4, 3.6, 5.9, 5.9, 4]; for (let i = 0; i < 8; i++) { const a = i * 2 * PI / 9 - PI / 2 + .35, x = cos(a) * 8, z = sin(a) * 8, h = H[i] * (z > 3 ? .52 : 1), c = ['#a5a2b3', '#98a0b4', '#b3afc0'][i % 3]; q.raw(da(i % 4), x, h * .46, z, 1.3, h * .58, .85, c, { ry: -a + PI / 2, top: '#cfd0dc' }); q.post(x, z, 1.15); if (i % 2 === 0) orb(q, x, h * .98, z, .85, MOSS, { k: 1, sy: .3 });
      const ry = Math.atan2(-x, -z); if (z < 3) { const u = 8 - 1.05; q.at(cos(a) * u, h * .45, sin(a) * u, ry, s => { hoop(s, 0, .5, 0, .62, .07, '#ffe27a', 14); if (i % 3 === 0) for (let m = 0; m < 6; m++) tam(s, cos(m * 1.047) * .3, .45 + sin(m * 1.047) * .3, .05, .12, .12, '#ffe27a'); else if (i % 3 === 1) orb(s, 0, .5, 0, .28, '#ffe27a', { sz: .3 }); else for (let m = 0; m < 3; m++) tam(s, 0, .2 + m * .25, .05, .5, .1, '#ffe27a', { rz: m % 2 ? .4 : -.4 }); }); } }
    for (const i of [6]) { const a = (i + .5) * 2 * PI / 9 - PI / 2 + .35; q.raw(da(3), cos(a) * 7.7, 6.6, sin(a) * 7.7, 3.7, .75, 1, '#b3afc0', { ry: -a + PI / 2, top: '#cfd0dc' }); la(q, cos(a) * 7.6, 7.2, sin(a) * 7.6, 1.5, [MOSS, '#b6e57e'], { sy: .25 }); }
    // viên ngọc sáng lơ lửng giữa vòng đá
    q.cyl(0, 0, 0, 1.1, .8, '#a5a2b3', { seg: 8, r2: .8 }); q.post(0, 0, 1.1); q.part(0, 2.3, 0, s => { s.raw(dot(0), 0, 0, 0, .75, 1.1, .75, '#7ae0c8', { top: '#e4fff2' }); for (let i = 0; i < 5; i++) { const a = i * 1.257; orb(s, cos(a) * 1.5, sin(i * 2) * .3, sin(a) * 1.5, .17, '#ffe27a', { k: 0, flat: 1 }); } }, (g, t) => { g.rotation.y = t * .7; g.position.y = 2.4 + sin(t * 1.3) * .25; });
  }));
  dat(-35, 51.5, 5.4, p => {                                                                                                   // thân cây rỗng: mái vòm hở phía nam, đi xuyên qua dọc theo x
    const vo = (R, k, A0, A1) => mem('vo' + k, T => { const P = [], I = [], n = 8, m = 7; for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) { const e = i === 0 || i === n ? .22 * sin(j * 2.6 + i) : 0, a = A0 + (A1 - A0 + (j === m ? .07 * sin(i * 2.1) + .05 * sin(i * 4.7) : 0)) * j / m, r = R * (1 + .025 * sin(a * 9 + i * .6)); P.push(-4.4 + 8.8 * i / n + e, sin(a) * r, -cos(a) * r); } for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = i * (m + 1) + j, b = a + m + 1; if (k === 'n') I.push(a, b, a + 1, a + 1, b, b + 1); else I.push(a, a + 1, b, a + 1, b + 1, b); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g; });
    p.at(-35, 0, 51.6, 0, q => { q.raw(vo(4.4, 'n', -.05, 1.8), 0, 0, 0, 1, 1, 1, '#8a6246', { top: '#b98d63' }); q.raw(vo(3.7, 't', -.05, 1.8), 0, 0, 0, 1, 1, 1, '#e0b27a', { top: '#c4935f' }); q.solid(0, -4, 8.6, .8); for (const s of [-1, 1]) for (let i = 0; i < 8; i++) { const a = -.05 + i * .3, b = a + .3; limb(q, [s * 4.35, sin(a) * 4.05, -cos(a) * 4.05], [s * 4.35, sin(b) * 4.05, -cos(b) * 4.05], .4, .4, '#efcb95', 5); }
      la(q, -1.4, 4.35, -.4, 1.7, [MOSS, '#b6e57e'], { sy: .3 }); la(q, 2.4, 4.1, -1.2, 1.3, [MOSS, '#b6e57e'], { sy: .3, v: 2 }); nam(q, 0, -1, 1.6, '#ff6a5a', 4.4); nam(q, 1, -.7, 1.1, '#ff8f7d', 4.4); for (const x of [-2.4, 0, 2.4]) { limb(q, [x, 3.7, .2], [x, 2.95, .2], .04, .04, ROPE, 3); denLong(q, x, 2.5, .2); } limb(q, [3, 3.4, -2.6], [5, 5.8, -4], .4, .2, BARK, 5); la(q, 5.1, 6.2, -4.1, .9, LA.non, {}); });
  });
  // vệt sáng trôi trên suối
  const troi = (p, S, a, b, n) => dan(p, 0, .15, 0, n, q => q.raw(laGeo(), 0, 0, 0, .35, 1, 1.5, '#e8fbff', { flat: 1 }), (i, t, o) => { const L = b - a, u = a + (i * L / n + t * 1.3) % L, k = Math.min(S.length - 2, u | 0), f = u - k, A = S[k], B = S[k + 1], w = (i * 37 % 10 / 10 - .45) * 2.4; o.x = A[0] + (B[0] - A[0]) * f; o.z = A[1] + (B[1] - A[1]) * f + w; o.r = Math.atan2(B[0] - A[0], B[1] - A[1]); o.s = Math.min(1, (u - a) * 1.5, (b - u) * 1.5); });
  const buoc = (S, c) => { let a = S.findIndex(s => c(s)), b = S.length - 1; while (b > 0 && !c(S[b])) b--; return [a, b]; };
  // (hồ đã có đủ ba phần cử động: đom đóm, ếch, viên ngọc)

  // ===== (1,2) cối xay nước, cầu gỗ, bữa trưa của bọ rùa
  const cau = ([x, z, k], n) => dat(x, z, 4.6, p => p.at(x, 0, z, k ? PI / 2 : 0, q => { if (n === 1) { for (const [a, b, r] of [[-1.3, -2.6, 1.1], [1.2, -1.5, 1.15], [-1, -.1, 1.2], [1.3, 1.2, 1.1], [-1.1, 2.5, 1.15]]) { q.cyl(a, 0, b, r, .2, '#a7aec0', { seg: 9, r2: r * .9, top: '#d6dae5' }); } return; }
    for (let i = 0; i < 9; i++) q.box(0, .1, -3.2 + i * .8, 5.4, .12, .72, i % 3 ? WOOD2 : WOOD); for (const s of [-1, 1]) { for (let i = 0; i < 4; i++) q.cyl(s * 2.95, 0, -3.3 + i * 2.2, .16, 1.35, BARK, { seg: 5 }); for (let i = 0; i < 3; i++) limb(q, [s * 2.95, 1.2, -3.3 + i * 2.2], [s * 2.95, 1.2, -1.1 + i * 2.2], .09, .09, WOOD2, 4); q.solid(s * 2.95, 0, .3, 4); } denLong(q, -2.95, 1.45, 3.3); denLong(q, 2.95, 1.45, -3.3); })); CAU.forEach(cau);
  dat(-13.2, 30, 3.6, p => p.at(-13.2, 0, 30.2, 0, q => {
    q.cyl(0, 0, 0, 2.7, .7, '#a7aec0', { seg: 14 }); q.cyl(0, .6, 0, 2.4, 4.2, CREAM, { seg: 14, r2: 2, open: true }); mu(q, 0, 4.6, 0, 3.9, 3, '#3f9a8a', '#7fd9b8', 8); cuaVom(q, 0, .3, 2.25, 0, 1.4, 2.4, '#c9603f'); cuaTron(q, -1.6, 3, 1.55, -.8, .45, 0); q.post(0, 0, 2.8); q.solid(0, 0, 3.8, 3.8);
    q.cyl(1.4, 1.9, 3.2, .12, 3, '#5b6478', { rx: PI / 2, seg: 6 }); q.sign(0, 3.4, 2.4, '🌾', { w: 1, h: .9, bg: '#fff3df', frame: WOOD });
    for (const z of [4.6, 6.3]) { limb(q, [.3, 0, z], [1.4, 2, z], .16, .13, WOOD, 4); limb(q, [2.5, 0, z], [1.4, 2, z], .16, .13, WOOD, 4); }
    q.part(1.4, 1.9, 6.9, s => { for (const z of [-.5, .5]) hoop(s, 0, 0, z, 1.7, .1, BARK, 14); for (let i = 0; i < 8; i++) { const a = i * PI / 4; s.box(cos(a) * 1.55, sin(a) * 1.55, 0, .14, .62, 1.1, WOOD2, { rz: a + PI / 2 }); if (i < 4) s.box(-cos(a) * 1.6, -sin(a) * 1.6, -.5, .14, 3.2, .1, WOOD, { rz: a - PI / 2 }); } }, (g, t) => { g.rotation.z = -t * .9; });
    for (const [x, z] of [[2.9, .4], [3, -.8]]) { q.raw(tien('bao', [[.5, 0], [.62, .5], [.45, 1], [.2, 1.1], [.34, 1.35]], 8), x, 0, z, 1, 1, 1, '#f0dcae'); q.post(x, z, .55); }
  }));
  dat(-10, 40, 0, p => { for (const [x, s] of [[-9.2, 1]]) cong1(p, x, 38); const [a, b] = buoc(S1, s => s[0] > -16.5); troi(p, S1, a, b, 8); });
  dat(10, 40, 0, p => cong1(p, 9.4, 38));
  function cong1(p, x, z) { p.at(x, 0, z, 0, q => { for (let i = 0; i < 5; i++) rock(q, 0, i % 2 ? .75 : .5, -2.9 + i * 1.45, .5, i % 2 ? .75 : .6, .85, ['#a7aec0', '#c5cad8', '#98a0b4'][i % 3], { d: 0, ry: i, top: '#d6dae5' }); q.solid(x < 0 ? -.1 : .1, 0, .7, 6); }); }
  dat(15, 61, 4.6, p => p.at(15, 0, 60.6, 0, q => {
    nam(q, 0, 0, 3.4, '#ff6a5a'); q.post(0, 0, 1.4); q.cyl(-1.6, 0, 2, .3, .8, CREAM, { seg: 6 }); q.cyl(-1.6, .75, 2, 2, .2, '#ffd7a0', { seg: 14, r2: 1.8 }); q.post(-1.6, 2, 1.8); for (const [x, z, c] of [[-2.2, 1.6, '#ff5d5d'], [-1.2, 2.5, '#7ed957'], [-1.1, 1.5, '#ffd23f']]) { q.cyl(x, .95, z, .4, .07, '#ffffff', { seg: 8 }); orb(q, x, 1.15, z, .22, c); }
    for (let i = 0; i < 3; i++) { const a = [.35, 2.7, 4.2][i], x = -1.6 + cos(a) * 2.8, z = 2 + sin(a) * 2.8; q.at(x, 0, z, Math.atan2(-cos(a), -sin(a)), s => { s.ball(0, .7, -.1, .85, ['#ff4d4d', '#ff9f43', '#ff4d4d'][i], { seg: 10, sy: .8 }); s.box(0, .75, -.1, .07, .64, 1.6, INK); orb(s, 0, .75, .75, .42, INK, { k: 1 }); for (const k of [-1, 1]) { orb(s, k * .18, .85, 1.08, .12, '#ffffff'); orb(s, k * .18, .85, 1.19, .06, INK); limb(s, [k * .15, 1.05, .8], [k * .35, 1.55, 1], .035, .035, INK, 3); orb(s, k * .45, 1.15, .1, .15, INK, { k: 0 }); orb(s, k * .6, .85, -.4, .15, INK, { k: 0 }); } s.post(0, 0, .8); }); }
  }));
  dat(14, 46, 0, p => domDom(p, 16, 47, 16, 6, 2.6));

  // ===== (2,2) làng nấm
  function mu(p, x, y, z, R, H, c, top, n, seg = 13, sp = '#fff8e8') {
    p.raw(tien('mu', MU, seg), x, y, z, R, H, R, c, { top }); p.raw(tien('phien', [[.3, -.3], [.94, .02]], seg), x, y, z, R, H * .9, R, '#f4d9b0');
    const om = mem('om', T => luoi(T, 2, 6, (u, a) => [cos(a) * [1, .72, .01][u * 2], [-.35, .32, .5][u * 2], sin(a) * [1, .72, .01][u * 2]]));
    for (let i = 0; i < n; i++) { const a = i * 2.4 + x, r = [.86, .58, .76, .3, .68][i % 5], k = R * [.17, .13, .11, .15, .09][i % 5], e = (muY(r - .06) - muY(r + .06)) / .12 * H / R, L = hyp(1, e), nx = cos(a) * e / L, ny = 1 / L, nz = sin(a) * e / L; p.raw(om, x + cos(a) * r * R, y + muY(r) * H, z + sin(a) * r * R, k, k * .6, k, sp, { rz: -Math.asin(nx), rx: Math.atan2(nz, ny) }); }
  }
  const nhaNam = (x, z, s, h, R, c, top, cua, o = {}) => dat(x, z, R * .62 + 1.2, p => p.at(x, 0, z, 0, q => {
    const r = R * .42; q.raw(tien('chan' + h + '_' + R, [[r * 1.35, 0], [r * 1.12, h * .16], [r * .94, h * .5], [r, h * .86], [r * 1.1, h]], h > 6 ? 14 : 10), 0, 0, 0, 1, 1, 1, '#ffe9c9', { top: '#fffaf0' }); if (h > 6) hoop(q, 0, h * .72, 0, r * 1.02, .16, '#f4d9b0', 12, { rx: PI / 2 }); q.post(0, 0, r * 1.3); q.solid(0, 0, Math.max(3.1, r * 1.8), Math.max(3.1, r * 1.8));
    mu(q, 0, h * .9, 0, R, R * .78, c, top, o.n || 8, h > 6 ? 15 : 12); cuaVom(q, 0, .1, r * 1.22, 0, 1.3 * s, 2.3 * s, cua); const w = .42 * s + .1; for (const k of h > 6 || x > 58 ? [-1, 1] : [x < 20 ? 1 : -1]) cuaTron(q, sin(k * .95) * r * 1.1, h * .4, cos(.95) * r * 1.1, k * .95, w, k + 2); if (h > 6) { cuaTron(q, 0, h * .66, r * 1.0, 0, w, 3); for (const k of [-1, 1]) cuaTron(q, k * R * .4, h * .9 + R * .34, R * .74, k * .5, w * .95, 0, '#fffaf0'); }
    if (o.khoi) { q.cyl(R * .5, h * .9 + R * .4, -R * .1, .38 * s, R * .5, '#c9b2a0', { seg: 6 }); q.cyl(R * .5, h * .9 + R * .88, -R * .1, .5 * s, .2, '#a8877a', { seg: 7 }); }
    denLong(q, r * .85, 2.2 * s, r * 1.25, .9 * s);
  }));
  nhaNam(46, 33, 1.7, 9.4, 8.2, '#e2453c', '#ff8a63', '#3f9a8a', { n: 11, khoi: 1 }); nhaNam(61.2, 41.4, 1, 4.5, 4.1, '#8a62d9', '#c9a8ff', '#c9603f', { khoi: 1 }); nhaNam(14, 47.6, .95, 4.4, 4, '#f08a2c', '#ffcf6a', '#5a7fd0'); nhaNam(48.5, 59, 1, 4.8, 4.3, '#2f9d8c', '#86e0c0', '#ff7a6b'); nhaNam(60.5, 27, .9, 4, 3.7, '#e8619a', '#ffb3cc', '#8a5a34');
  dat(45, 47, 0, p => {
    for (const [x, z, k] of [[41.6, 41.5, 1], [51, 44, -1], [53.4, 53, 1]]) { cotDen(p, x, z, k); NE.push([x, z, 1]); }
    dan(p, 50.1, 11.5, 32.2, 5, s => orb(s, 0, 0, 0, .8, '#fffaf0', { k: 1 }), (i, t, o) => { const u = (t * .12 + i / 5) % 1; o.x = u * u * 2.4; o.y = u * 6; o.z = sin(u * 5 + i) * .4; o.s = .4 + u * 1.1 - Math.max(0, u - .8) * 6; });
    // vườn rau, dây phơi
    p.at(61.5, 0, 49.6, 0, q => { NE.push([61.5, 49.6, 4]); q.slab(0, 0, 5, 4, '#9a6a45', .1); for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { const x = -1.6 + j * 1.6, z = -1.2 + i * 1.2; if (i === 1) { q.cone(x, .05, z, .2, .3, '#ff9f43', { seg: 5, rx: 0 }); q.cone(x, .3, z, .22, .55, '#5cab3f', { seg: 4 }); } else orb(q, x, .28, z, .45, i ? '#8a62c9' : '#7cc24f', { sy: .8, k: 1 }); } q.fence(-2.7, 2.2, 2.7, 2.2, WOOD2); });
    for (const x of [52.6, 57.2]) { p.cyl(x, 0, 34.6, .12, 2.7, BARK, { seg: 5 }); p.post(x, 34.6, .3); } NE.push([55, 34.6, 3]); limb(p, [52.6, 2.6, 34.6], [57.2, 2.6, 34.6], .035, .035, ROPE, 3); for (let i = 0; i < 4; i++) { p.box(53.4 + i * 1.05, 1.5 + (i % 2) * .3, 34.6, .75, 1.13 - (i % 2) * .3, .06, ['#ff9ec4', '#8fd0ff', '#ffe27a', '#b6e57e'][i]); }
    p.at(47, 0, 48.8, 0, q => { NE.push([47, 48.8, 2.6]); go(q, 0, 0, 1.3); for (let i = 0; i < 4; i++) { const a = i * 1.57 + .8; nam(q, cos(a) * 2, sin(a) * 2, 1.35, ['#ff6a5a', '#ffb347', '#b48cff', '#5fc9b0'][i], 0, 2); q.post(cos(a) * 2, sin(a) * 2, .5); } q.cyl(0, 1.04, 0, .35, .5, '#5fb8f3', { seg: 8, r2: .42 }); q.cone(0, 1.5, 0, .4, .25, '#5fb8f3', { seg: 8 }); });
  });
  dat(33, 61, 0, p => p.part(33, 0, 59.6, s => {                                                                                 // bạn ốc sên chở nhà nấm đi dạo
    s.raw(tan(1), 0, .4, .2, .75, .45, 2, '#f0c08a', { top: '#ffe0b0' }); limb(s, [0, .4, 1.6], [0, 1.5, 2.1], .42, .36, '#f0c08a', 7); s.ball(0, 1.75, 2.2, .55, '#ffe0b0', { seg: 10 }); mat(s, 0, 1.85, 2.62, .22, .09); for (const k of [-1, 1]) { limb(s, [k * .2, 2.1, 2.2], [k * .4, 2.9, 2.35], .06, .05, '#f0c08a', 4); orb(s, k * .4, 2.95, 2.35, .15, '#ff9f43', { k: 0 }); orb(s, k * .4, 1.65, 2.5, .11, '#ff9fb2', { k: 0 }); }
    for (const [r, k, c] of [[1.3, .55, '#ff8f7d'], [.85, .55, '#ffb35c'], [.4, .5, '#ffe27a']]) s.raw(dot(2), 0, 1.75, -.3, k + (1.3 - r) * .35, r, r, c);
  }, (g, t) => { const u = (t * .03) % 2, k = u < 1 ? u : 2 - u; g.position.x = 33 + k * 7; g.position.z = 59.6; g.rotation.y = u < 1 ? PI / 2 : -PI / 2; g.scale.z = 1 + sin(t * 2) * .06; }));
  dat(27, 64, 0, p => { for (let i = 0; i < 4; i++) rock(p, 24.6 + i * 1.6, .5, 65.3, .95, i % 2 ? .8 : .6, .55, ['#a7aec0', '#c5cad8', '#98a0b4'][i % 3], { d: 0, ry: i, top: '#d6dae5' }); p.solid(27, 65.3, 6, .6); });
  dat(62, 61.5, 2.4, p => { cay(p, 62, 61.5, 9, LA.sau, 1, 1); }); dat(31.5, 41, 2.6, p => { cay(p, 31, 40, 7.5, LA.hong, 1); });

  // ===== số cây cỏ mỗi mảnh
  const RUNG = { '0,0': { cay: 4, mau: ['sau', 'non', 'bien'], thap: 16, xa: 1 }, '1,0': { cay: 5, mau: ['sau', 'bien', 'cam'], thap: 13, xa: 1 }, '2,0': { cay: 5, mau: ['non', 'sau', 'cam'], thap: 18, xa: 1 }, '0,1': { cay: 4, mau: ['sau', 'non'], thap: 14, xa: 1 }, '1,1': { cay: 0, mau: ['do', 'cam'], thap: 24 }, '2,1': { cay: 0, mau: ['cam', 'do'], thap: 18 }, '0,2': { cay: 4, mau: ['sau', 'bien', 'non'], thap: 8 }, '1,2': { cay: 4, mau: ['non', 'sau', 'cam'], thap: 20 }, '2,2': { cay: 0, mau: ['non', 'sau'], thap: 4 } };
  C.vung({ id: 'rung', manh: Object.entries(RUNG).map(([k, o]) => { const [i, j] = k.split(',').map(Number); return [i, j, p => { for (const f of DS[k] || []) f(p); nen(p, i, j, o); }]; }) });
})();


// ===== Vùng ngoài phố: Hồ và Thác Nước (tây). Toạ độ tính từ tâm vùng, x -66..66, z -126..126 =====
// Mặt bằng (bắc ở trên, đường vành đai x -7..7, hai đường nối về phố ở z -72 và 72, nửa đông):
//   [0,0] lưng núi, lối rừng thông, đá rùa    | [1,0] rừng bạch dương, vòng nấm       | [2,0] đồng cỏ khinh khí cầu (CHỖ TRỐNG A)
//   [0,1] THÁC BA TẦNG cao 34, cầu vồng       | [1,1] lều cắm trại ven hồ, tháp chim  | [2,1] ao vịt, đồi oải hương, tổ ong
//   [0,2] hồ lớn, đảo có đình, cầu gỗ         | [1,2] nhà thuyền THIÊN NGA, bến thuyền | [2,2] CỐI XAY GIÓ khổng lồ
//   [0,3] cầu đá cong, guồng nước (TRỐNG C)   | [1,3] quán nước dưa hấu, đồng hồ hoa  | [2,3] bãi cắm hoa tu líp, chong chóng
//   [0,4] ao và đập hải ly, cầu thân cây      | [1,4] nhà trên cây, suối phun ếch     | [2,4] BÌNH TƯỚI khổng lồ và hoa khổng lồ
//   [0,5] đầm sen, lối ván, hoa sen lớn       | [1,5] liễu rủ, xích đu, anh đào       | [2,5] đồi thả diều, giỏ dã ngoại (CHỖ TRỐNG B)
// Sân đón: quanh (-22, 0). Chỗ trống phẳng 18 x 12 để đặt nhiệm vụ (tâm): A (44, -106), B (41, 106), C (-30, 33).
(function () {
  const C = window.G.CITY, V = C.VUNG.thac, PI = Math.PI, sin = Math.sin, cos = Math.cos, hyp = Math.hypot, abs = Math.abs, mn = Math.min, mx = Math.max;
  const clamp = (v, a, b) => mx(a, mn(b, v)), sm = (a, b, v) => { v = clamp((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); }, T3 = () => window.THREE;
  V.cho = [[44, -106], [41, 106], [-30, 33]];
  const CORAL = '#ff7a6b', SUN = '#ffcb45', CREAM = '#fff6e2', MINT = '#5fd0b5', SKY = '#5fb8f3', LILAC = '#b48cff', PINK = '#ff9ec4', INK = '#2b2140', WOOD = '#b9774a', WOOD2 = '#d9a066', DARK = '#8a5a34', LEAF = '#57b84a', RAIN = [CORAL, '#ff9f43', SUN, '#7ed957', MINT, SKY, LILAC];

  // ---------- hình nhớ sẵn, cọ riêng
  const geo = {}, mem = (k, f) => geo[k] || (geo[k] = f(T3()));
  const dot = k => mem('dot' + k, T => new T.OctahedronGeometry(1, k)), rockG = () => mem('rock', T => new T.IcosahedronGeometry(1, 0));
  // nụ hoa tám mặt nhưng bóng tròn nhờ pháp tuyến hướng ra
  const nu = () => mem('nu', T => { const g = new T.OctahedronGeometry(1, 0), P = g.attributes.position; g.setAttribute('normal', new T.Float32BufferAttribute(Array.from(P.array), 3)); return g; });
  const orb = (p, x, y, z, r, c, o = {}) => p.raw(dot(o.k == null ? (r < .16 ? 0 : r < .5 ? 1 : 2) : o.k), x, y, z, r * (o.sx || 1), r * (o.sy || 1), r * (o.sz || 1), c, o);
  const rock = (p, x, y, z, a, b, c, col, ry = 0, top) => p.raw(rockG(), x, y, z, a, b, c, col, { ry, top });
  const flat = (p, x, z, rx, rz, c, y, n = 16, o = {}) => p.raw(mem('flat' + n, T => new T.CircleGeometry(1, n).rotateX(-PI / 2)), x, y, z, rx, 1, rz, c, { flat: 1, ...o });
  const cone = (p, x, y, z, r, h, c, o = {}) => p.raw(mem('cone' + (o.seg || 8), T => new T.ConeGeometry(1, 1, o.seg || 8, 1, true).translate(0, .5, 0)), x, y, z, r, h, r, c, o);
  const pole = (p, x, y, z, r, h, c, o = {}) => p.cyl(x, y, z, r, h, c, { seg: 6, open: true, ...o });
  const col = {}, rgb = c => col[c] || (col[c] = (k => [k.r, k.g, k.b])(new (T3().Color)(c))), mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  // tam giác, đa giác tự do: ghi thẳng vào cọ (toạ độ vùng)
  const face = (p, L, n, K) => { const b = p.P.length / 3; L.forEach((v, i) => { p.P.push(v[0], v[1], v[2]); p.N.push(n[0], n[1], n[2]); const k = K[i] || K[0]; p.K.push(k[0], k[1], k[2]); }); for (let i = 1; i < L.length - 1; i++) p.I.push(b, b + i, b + i + 1); };
  // mặt cong f(u, v) → [x, y, z]; pháp tuyến hướng du × dv
  const skin = (p, f, nu, nv, c, o = {}) => { const T = T3(), P = [], I = [], W = nv + 1, g = new T.BufferGeometry(); for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) P.push(...f(i / nu, j / nv)); for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = i * W + j; I.push(a, a + W, a + 1, a + 1, a + W, a + W + 1); } g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return p.raw(g, 0, 0, 0, 1, 1, 1, c, o); };
  // ống cong qua các điểm, bán kính đổi từ r0 tới r1
  const tube = (p, pts, r0, r1, c, nu = 10, nv = 7, o = {}) => {
    const T = T3(), k = new T.CatmullRomCurve3(pts.map(a => new T.Vector3(...a))), A = [];
    for (let i = 0; i <= nu; i++) { const u = i / nu, q = k.getPoint(u), t = k.getTangent(u), s = new T.Vector3().crossVectors(t, abs(t.y) > .9 || o.up ? new T.Vector3(0, 0, 1) : new T.Vector3(0, 1, 0)).normalize(); A.push([q, s, new T.Vector3().crossVectors(s, t), r0 + (r1 - r0) * u]); }
    return skin(p, (u, v) => { const [q, s, w, r] = A[Math.round(u * nu)], a = v * 2 * PI; return [q.x + r * (cos(a) * s.x + sin(a) * w.x), q.y + r * (cos(a) * s.y + sin(a) * w.y), q.z + r * (cos(a) * s.z + sin(a) * w.z)]; }, nu, nv, c, o);
  };
  // phần cử động trong suốt nhẹ (cầu vồng, bụi nước)
  const mats = {}, trong = (q, k) => { q.mesh = function () { const g = C.Paint.prototype.mesh.call(this); g.children[0].material = mats[k] || (mats[k] = new (T3().MeshBasicMaterial)({ vertexColors: true, transparent: true, opacity: k, depthWrite: false, side: T3().DoubleSide })); return g; }; };

  // ---------- bản đồ: khoảng cách có dấu tới nước, lối đi, đường (âm là ở trong)
  const curve = (L, n = 7) => { const g = i => L[clamp(i, 0, L.length - 1)], R = []; for (let i = 0; i < L.length - 1; i++) for (let k = 0; k < n; k++) { const t = k / n, [a, b, c, d] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; R.push([0, 1].map(j => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t))); } R.push(L[L.length - 1]); return R; };
  const near = (L, x, z) => { let m = 1e9; for (let i = 0; i < L.length - 1; i++) { const [ax, az] = L[i], dx = L[i + 1][0] - ax, dz = L[i + 1][1] - az, t = clamp(((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1), 0, 1); m = mn(m, hyp(x - ax - dx * t, z - az - dz * t)); } return m; };
  const ell = (x, z, cx, cz, a, b, w = 1) => { const u = (x - cx) / a, v = (z - cz) / b, g = Math.atan2(v, u); return (hyp(u, v) - 1) * mn(a, b) + w * (sin(g * 3 + 1) * .9 + sin(g * 5 + 2) * .5); };
  const RIV = [curve([[-52, -20], [-54, -4], [-51.5, 8], [-51.5, 23], [-55, 34], [-52, 46], [-49, 54]]), curve([[-49, 60], [-52, 69], [-54, 78], [-52, 88], [-47, 98]])];
  const water = (x, z) => mn(ell(x, z, -39, -36, 23, 23, 1), near(RIV[0], x, z) - 3.5, near(RIV[1], x, z) - 3.2, ell(x, z, -48.5, 56, 10.5, 8, .6), ell(x, z, -45, 104, 17, 13, .9), ell(x, z, 51, -54, 8.5, 6.5, .5));
  const ISL = [-36, -35], isle = (x, z) => ell(x, z, ISL[0], ISL[1], 8.4, 7.8, .35);
  // ván đi trên mặt nước [x0, x1, z0, z1]
  const DECK = [[-38.8, -33.2, -29.5, -9.5], [-32.2, -17, -27.7, -22.3], [-32.2, -28, -32.6, -27.7], [-58.5, -44.5, 13.2, 18.8], [-61, -46.5, 73.4, 78.6], [-64, -26, 101.3, 106.7]];
  const onDeck = (x, z, k = 0) => DECK.some(d => x > d[0] - k && x < d[1] + k && z > d[2] - k && z < d[3] + k);
  // đồi nền của khung lấn vào mép tây [x, z, bán kính chân đồi]: chặn lại để bé không chui vào lòng đồi, máy quay cũng né
  const DOI = [[-75, 60.9, 17.8], [-75, 0, 14.8], [-79, -20.3, 17.8]];
  const chanDoi = (p, j) => { for (const [x, z, R] of DOI) for (let a = Math.ceil((z - R) / 3) * 3; a < z + R; a += 3) if (a >= Z0(j) && a < Z0(j) + 42) { const e = x + Math.sqrt(mx(0, R * R - mn((a - z) ** 2, (a + 3 - z) ** 2))); if (e > -66) p.solid((x + e) / 2, a + 1.5, e - x, 3); } };
  const LOI = [
    [[-24, 10], [-27, 24], [-29, 44], [-29, 60], [-30, 76], [-29, 92], [-27, 104], [-14, 108], [-5, 108]], [[-32, 2], [-40, 14], [-46, 16]], [[-57, 16], [-61, 22], [-62, 32], [-60.5, 43]], [[-56, 76], [-61.5, 80], [-62, 90], [-63, 104]],
    [[-36, -2], [-36, -12]], [[-22, -8], [-19, -18], [-17, -25]], [[-5, -23], [-17, -25]], [[-5, -50], [-14, -62], [-14, -90], [-15, -116], [-40, -119.5], [-58, -119.5]], [[-30, 76], [-46, 76]],
    [[5, 0], [24, 0], [34, -4], [44, 3], [44, 33], [34, 38], [20, 38], [5, 38]], [[33, -4], [40, -16], [45.6, -21], [46, -24.6]], [[22, 0], [23, -28], [24, -53], [40.6, -52.6]], [[24, -53], [5, -54]],
    [[5, -106], [28, -107], [58, -106], [66, -106]], [[43, 33], [40, 47], [32, 57], [20, 60], [5, 60]], [[5, 104], [28, 105], [58, 106], [66, 106]]
  ].map(L => curve(L));
  const road = (x, z) => mn(abs(x) - 7, mx(abs(abs(z) - 72) - 6, -x));
  const path = (x, z) => mx(mn(...LOI.map(L => near(L, x, z))) - 2.3 + .25 * sin(x * .7 + z * .4), -road(x, z), 14.6 - hyp(x + 24, z));

  // tô một mảnh đất theo hàm s(x, z) < 0, viền mượt, màu theo K(x, z, s)
  const X0 = i => -66 + i * 44, Z0 = j => -126 + j * 42;
  function paint(p, i, j, s, y, K, skip) {
    const n = [0, 1, 0], S = {}, at = (x, z) => S[x + ',' + z] ?? (S[x + ',' + z] = s(x, z));
    const cell = (x, z, d) => {
      const Q = [[x, z], [x, z + d], [x + d, z + d], [x + d, z]].map(([a, b]) => [a, b, at(a, b)]); if (Q.every(q => q[2] >= 0) || (skip && Q.every(q => skip(q[0], q[1])))) return;
      const R = []; for (let k = 0; k < 4; k++) { const a = Q[k], b = Q[(k + 1) % 4]; if (a[2] < 0) R.push(a); if ((a[2] < 0) !== (b[2] < 0)) { const t = a[2] / (a[2] - b[2]); R.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, 0]); } }
      if (R.length > 2) face(p, R.map(r => [r[0], y, r[1]]), n, R.map(r => K(r[0], r[1], r[2])));
    };
    for (let a = 0; a < 22; a += 2) for (let b = 0; b < 21; b += 2) {           // ô 4 x 4 nếu nằm sâu bên trong, không thì chia nhỏ
      const x = X0(i) + a * 2, z = Z0(j) + b * 2; if (b < 20 && [0, 2, 4].every(u => [0, 2, 4].every(w => at(x + u, z + w) < -2.6))) { cell(x, z, 4); continue; }
      for (const u of [0, 2]) for (const w of [0, 2]) if (b * 2 + w < 42) cell(x + u, z + w, 2);
    }
  }
  const waterK = (x, z, s) => { const A = rgb('#d3f6ef'), B = rgb('#7bdcea'), D = rgb('#3fb4e2'), E = rgb('#2a93cf'), f = sm(18, 4, hyp((x + 42) * .8, z + 58)), k = s > -1.2 ? mix(A, B, -s / 1.2) : s > -5 ? mix(B, D, (-s - 1.2) / 3.8) : mix(D, E, clamp((-s - 5) / 9, 0, 1)); return mix(mix(k, rgb('#5cc6ea'), .16 * sin(x * .8 + z * .3) * sin(z * .55 - x * .2) + .1), rgb('#e9fcff'), f * .75); };
  // nền một mảnh: loang cỏ, lối mòn, cát, nước; và vật cản của vùng nước sâu
  function land(p, i, j) {
    const x0 = X0(i), z0 = Z0(j); let q = 0;
    for (let k = 0; k < 11; k++) { const x = x0 + 5 + (k * 17.3 + i * 7 + j * 5) % 34, z = z0 + 5 + (k * 11.7 + j * 9 + i * 3) % 32, r = 2.4 + k % 4 * .8; if (water(x, z) > r * 1.4 && road(x, z) > r * 1.5 && hyp(x + 24, z) > 15 + r * 1.5) flat(p, x, z, r * 1.5, r, k % 3 ? '#a5e294' : '#84cd78', .008 + k * .0015, 14); }
    paint(p, i, j, path, .045, (x, z, s) => mix(rgb('#d9bd84'), rgb('#f2deb2'), clamp(-s / 1.4, 0, 1)));
    paint(p, i, j, (x, z) => mx(water(x, z) - 2 - .5 * sin(x * .5) * sin(z * .6), -road(x, z)), .032, (x, z, s) => mix(rgb('#cfdc9a'), rgb('#f7e6b8'), clamp(-s, 0, 1)), (x, z) => water(x, z) < -1.6);
    paint(p, i, j, water, .062, waterK, (x, z) => isle(x, z) < -1.2);
    paint(p, i, j, isle, .085, (x, z, s) => mix(rgb('#f7e6b8'), rgb('#8fd97e'), sm(-.8, -1.8, s)));
    const W = 44, D = 42, B = new Uint8Array(W * D), bad = (x, z) => water(x, z) < -.5 && isle(x, z) > -.6 && !onDeck(x, z, .3);
    for (let b = 0; b < D; b++) for (let a = 0; a < W; a++) B[b * W + a] = bad(x0 + a + .5, z0 + b + .5) ? 1 : 0;
    for (let b = 0; b < D; b++) for (let a = 0; a < W; a++) if (B[b * W + a]) { let w = 1, h = 1; while (a + w < W && B[b * W + a + w]) w++; o: while (b + h < D) { for (let k = 0; k < w; k++) if (!B[(b + h) * W + a + k]) break o; h++; } for (let v = 0; v < h; v++) for (let k = 0; k < w; k++) B[(b + v) * W + a + k] = 0; p.solid(x0 + a + w / 2, z0 + b + h / 2, w, h); q++; }
    if (i === 0) chanDoi(p, j);
    if (i === 0 && j === 2 || i === 0 && j === 1) for (let k = 0; k < 9; k++) { const x = -59 + (k * 13.7) % 38, z = z0 + 6 + (k * 8.9) % 32; if (water(x, z) < -3 && isle(x, z) > 2 && !onDeck(x, z, 1)) { flat(p, x, z, 1.5, .1, '#d6f5fb', .07, 8); flat(p, x + .9, z + .5, .9, .08, '#d6f5fb', .07, 8); } }
  }

  // ---------- cây cỏ
  const round = (p, x, z, s, c = LEAF, d = '#93dd70', y = 0) => { pole(p, x, y, z, .3 * s, 1.9 * s, DARK, { r2: .2 * s, seg: 5 }); if (!y) p.post(x, z, .5 * s); p.raw(dot(2), x, y + 2.95 * s, z, 1.5 * s, 1.45 * s, 1.45 * s, c, { top: d }); p.raw(dot(1), x + .95 * s, y + 2.3 * s, z + .35 * s, 1.02 * s, .92 * s, s, c, { top: d }); p.raw(dot(1), x - .9 * s, y + 2.4 * s, z + .1 * s, 1.05 * s, s, s, c, { top: d }); };
  const pine = (p, x, z, s, k = 0, y = 0) => { const [a, b] = [['#2f8f56', '#6fcb6a'], ['#23805a', '#58bd74'], ['#3f9a4a', '#8fd765']][abs(k) % 3]; pole(p, x, y, z, .28 * s, 1.5 * s, DARK, { seg: 5 }); if (!y) p.post(x, z, .55 * s); for (let i = 0; i < 4; i++) cone(p, x, y + (.95 + i * .95) * s, z, (1.6 - i * .34) * s, 1.7 * s, a, { seg: 7, top: b, ry: i * .5 }); };
  const birch = (p, x, z, s) => { pole(p, x, 0, z, .2 * s, 3.6 * s, '#f6f1e6', { r2: .13 * s }); for (let i = 0; i < 4; i++) p.box(x + (i % 2 ? .06 : -.06) * s, (.6 + i * .7) * s, z + .13 * s, .2 * s, .1 * s, .14 * s, '#6b6470'); p.post(x, z, .45 * s); for (const [a, b, c, r] of [[0, 4.5, 0, 1.15], [.7, 3.6, .2, .85], [-.65, 3.8, -.1, .8]]) p.raw(dot(a ? 1 : 2), x + a * s, b * s, z + c * s, r * s, r * 1.25 * s, r * s, '#a9d84f', { top: '#e3ee7d' }); };
  const cherry = (p, x, z, s) => round(p, x, z, s, '#ff9ec4', '#ffd9e8');
  const poplar = (p, x, z, s) => { pole(p, x, 0, z, .2 * s, 1.2 * s, DARK); p.post(x, z, .5 * s); p.raw(dot(2), x, 3.6 * s, z, .76 * s, 2.9 * s, .76 * s, '#3f9f58', { top: '#8edb6a' }); };
  const willow = (p, x, z, s) => { tube(p, [[x, 0, z], [x + .3 * s, 1.8 * s, z], [x, 3.6 * s, z]], .5 * s, .28 * s, DARK, 4, 6, { up: 1 }); p.post(x, z, .6 * s); p.raw(dot(2), x, 4.5 * s, z, 2.3 * s, 1.25 * s, 2.1 * s, '#7cc653', { top: '#c2ea7d' }); for (let i = 0; i < 15; i++) { const a = i * 2 * PI / 15, r = (1.75 + i % 3 * .3) * s, h = (2 + i * 7 % 5 * .32) * s; p.raw(dot(0), x + cos(a) * r, 4.4 * s - h * .55, z + sin(a) * r, .34 * s, h * .62, .34 * s, i % 2 ? '#8fd35d' : '#79c150', { top: '#b5e676' }); } };
  const bush = (p, x, z, s = 1, c = '#5bbf50', d = '#a0e078', y = 0) => { p.raw(dot(1), x, y + .4 * s, z, .82 * s, .74 * s, .78 * s, c, { top: d }); p.raw(dot(1), x + .7 * s, y + .3 * s, z + .15 * s, .55 * s, .5 * s, .52 * s, c, { top: d }); };
  const bloom = (p, x, z, c, s = 1) => { pole(p, x, 0, z, .05, .5 * s, '#4aa84e', { seg: 3 }); p.raw(dot(0), x, .58 * s, z, .26 * s, .14 * s, .26 * s, c, { ry: x }); p.raw(dot(0), x, .7 * s, z, .11 * s, .09 * s, .11 * s, c === SUN ? '#ff9f43' : SUN); };
  const tuft = (p, x, z, s = 1, c = '#62bd55') => { for (const [a, r] of [[-.22, .35], [0, -.05], [.2, -.4]]) p.raw(dot(0), x + a * s, .3 * s, z + a * .5, .07 * s, .42 * s, .07 * s, c, { rz: r, top: '#a7e384' }); };
  const reed = (p, x, z, s = 1) => { for (let i = 0; i < 3; i++) { const h = (1.4 + i * .35) * s; pole(p, x + (i - 1) * .24, 0, z + (i % 2) * .25, .05, h, '#4aa84e', { seg: 3 }); pole(p, x + (i - 1) * .24, h - .15, z + (i % 2) * .25, .12, .5, DARK, { seg: 5 }); } };
  const lily = (p, x, z, s = 1, fl) => { p.raw(mem('pad', T => new T.CircleGeometry(1, 11, .35, 5.6).rotateX(-PI / 2)), x, .1, z, s, 1, s, '#4fb457', { flat: 1, ry: x * 3 }); p.raw(mem('pad', 0), x, .115, z, s * .7, 1, s * .7, '#76cf6c', { flat: 1, ry: x * 3 }); if (fl) lotus(p, x, .1, z, .42 * s, fl); };
  const lotus = (p, x, y, z, s, c = PINK) => { const N = s > 2 ? 9 : s > 1 ? 7 : 5; for (let k = 0; k < 2; k++) for (let i = 0; i < N - k * 2; i++) { const a = i * 2 * PI / (N - k * 2) + k * .4, r = (.78 - k * .4) * s; p.raw(dot(s > 1 ? 1 : 0), x + cos(a) * r, y + (.5 + k * .3) * s, z + sin(a) * r, .2 * s, .78 * s, .42 * s, k ? '#ffd3e4' : c, { ry: -a, rz: -.62 + k * .35, top: k ? '#fff4f8' : '#ffd9e8' }); } orb(p, x, y + .6 * s, z, .3 * s, SUN); };
  const capG = () => mem('cap', T => new T.SphereGeometry(1, 9, 4, 0, 2 * PI, 0, PI / 2));      // mảnh nào dựng trước cũng tạo được
  const shroom = (p, x, z, s, c = '#ff5d5d') => { pole(p, x, 0, z, .17 * s, .55 * s, '#fff3df', { seg: 6 }); p.raw(capG(), x, .48 * s, z, .5 * s, .42 * s, .5 * s, c); for (let i = 0; i < 4; i++) orb(p, x + cos(i * 1.7) * .3 * s, .78 * s, z + sin(i * 1.7) * .3 * s, .08 * s, '#ffffff', { k: 0 }); };
  const G2 = ['#8f97ad', '#a7aec0', '#9b98a6'];
  const stones = (p, x, z, n, r = 1) => { for (let i = 0; i < n; i++) { const a = i * 2.4 + x, s = (.34 + i * 7 % 4 * .12) * r; if (s > .5) p.post(x + cos(a) * r * i * .32, z + sin(a) * r * i * .3, s * .8); rock(p, x + cos(a) * r * i * .32, s * .4, z + sin(a) * r * i * .3, s * 1.2, s * .8, s, G2[i % 3], a, '#d6dae5'); } };

  // rải cây cỏ có chọn chỗ: tránh nước, lối, đường, sân đón, chỗ nhiệm vụ và các công trình GIU [x, z, r]
  const GIU = [[46, -31, 8], [46, -19, 6], [33.5, 36, 5], [-15, 33, 6.5], [-13, 65, 4], [-13, -35, 6.5], [-24, -25, 9], [50, 53, 13], [-15, 25, 6], [15, 22.5, 8.6], [-45, 33, 7], [-49, 66, 11], [-36, 56, 5], [15, 53, 6], [-15, 58, 6], [56, 92, 6], [55, -116, 7.5], [-15, -54, 7.5], [15, -56, 5], [-15, 97, 5.5], [15, 97, 0], [58, 34, 5], [-52, -112, 5], [-15, -104, 5], [30, -61, 0], [61, -44, 4], [18, -28, 5], [35, -30, 4], [57, -24, 5], [-42, -83, 0], [-15, 118, 5], [14, 118, 5], [58, 118, 5], [27, 92, 4], [-15, 10, 5], [-36, 18, 3], [15, 32.5, 5], [-61, 15, 4.5], [40, -43, 5], [46, -11, 5], [-21, 97, 4], [-60, 43, 4], [-14, -45, 6], [31, -40, 6], [-10, 50, 5]];
  const ok = (x, z, r) => water(x, z) > r + 1.6 && path(x, z) > r + .2 && road(x, z) > r + 1.2 && !DOI.some(d => hyp(x - d[0], z - d[1]) < d[2] + r) && hyp(x + 24, z) > 15.5 + r && !(abs(x + 22) < 12.5 + r && abs(z) < 9.5 + r) && !GIU.some(g => g[2] && hyp(x - g[0], z - g[1]) < g[2] + r) && !V.cho.some(c => abs(x - c[0]) < 10 + r && abs(z - c[1]) < 7 + r) && !(x < -22 && z < -44 && z > -115 + r) && !(x > 25 && x < 63 && z > 6 && z < 31) && !onDeck(x, z, r + 1);
  let tran = 5780;                                                     // mảnh nhiều công trình thì rải ít cây hơn
  const rnd = s => { s = sin(s * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };
  function rai(p, i, j, n, gap, rr, f, seed = 1) { const L = []; for (let k = 0; k < 260 && L.length < n && p.tris < tran && p.all < 7250; k++) { const x = X0(i) + 1.5 + rnd(seed + k * 2.13 + i * 31 + j * 57) * 41, z = Z0(j) + 1.5 + rnd(seed * 3 + k * 3.71 + i * 17 + j * 23) * 39; const r = rr.call ? rr(L.length) : rr; if (ok(x, z, r) && L.every(q => hyp(q[0] - x, q[1] - z) > gap)) { L.push([x, z]); f(p, x, z, L.length - 1, rnd(k + seed)); } } }
  const FL = [PINK, SUN, '#ffffff', LILAC, '#ff9f43', CORAL];
  function green(p, i, j, trees, nt = 7, nf = 16, max = 5780) {
    tran = max;
    rai(p, i, j, nt, 6, k => (trees[k % trees.length] === willow ? 3 : 2), (p, x, z, k, v) => trees[k % trees.length](p, x, z, .95 + v * .6), 1);
    rai(p, i, j, 5, 4, .8, (p, x, z, k, v) => bush(p, x, z, .8 + v * .5, k % 2 ? '#5bbf50' : '#48ad58'), 5);
    rai(p, i, j, mx(4, nf / 4 | 0), 5, .8, (p, x, z, k) => { for (let a = 0; a < 4; a++) bloom(p, x + cos(a * 1.57 + k) * (.3 + a % 2 * .5), z + sin(a * 1.57 + k) * (.3 + a % 3 * .3), FL[(k + (a > 2)) % 6], .85 + a % 3 * .2); }, 9);
    rai(p, i, j, 10, 3, .4, (p, x, z, k, v) => tuft(p, x, z, .9 + v * .6), 14); rai(p, i, j, 3, 7, .8, (p, x, z, k) => stones(p, x, z, 2 + k % 2), 21);
  }

  // ---------- đồ dùng chung
  const tile = () => mem('tile', T => new T.PlaneGeometry(1, 1).rotateX(-PI / 2));
  const plank = (p, x0, x1, z0, z1, dir, a = WOOD2, b = '#cf9358') => { const L = dir === 'x' ? x1 - x0 : z1 - z0, n = Math.round(L / 1.1); for (let i = 0; i < n; i++) { const u = (i + .5) / n; if (dir === 'x') p.raw(tile(), x0 + L * u, .15, (z0 + z1) / 2, L / n - .07, 1, z1 - z0, i % 3 ? a : b, { flat: 1 }); else p.raw(tile(), (x0 + x1) / 2, .15, z0 + L * u, x1 - x0, 1, L / n - .07, i % 3 ? a : b, { flat: 1 }); } p.box((x0 + x1) / 2, .03, (z0 + z1) / 2, x1 - x0, .09, z1 - z0, '#a8713f', { flat: 1 }); };
  const rail = (p, x0, z0, x1, z1, c = '#fff3da', arch = 0, h = .95) => { const L = hyp(x1 - x0, z1 - z0), n = Math.round(L / 2.7), at = u => [x0 + (x1 - x0) * u, h + arch * sin(u * PI), z0 + (z1 - z0) * u]; for (let i = 0; i <= n; i++) { const [x, y, z] = at(i / n); p.box(x, 0, z, .2, y + .12, .2, c); p.raw(dot(0), x, y + .22, z, .17, .17, .17, SUN); p.post(x, z, .16); } for (const d of [.05, .5]) tube(p, [0, .25, .5, .75, 1].map(u => { const q = at(u); q[1] -= d; return q; }), .07, .07, c, arch ? 8 : 1, 4); p.solid((x0 + x1) / 2, (z0 + z1) / 2, mx(.2, abs(x1 - x0)), mx(.2, abs(z1 - z0))); };
  const bien = (p, x, z, s, w = 3.4, ry = 0, c = WOOD) => p.at(x, 0, z, ry, q => { for (const k of [-1, 1]) q.box(k * w * .36, 0, -.12, .2, 1.5, .2, DARK); q.sign(0, 1.25, 0, s, { w, h: 1.05, frame: c }); q.sign(0, 1.25, -.235, s, { w, h: 1.05, ry: PI, board: false }); q.box(0, 2.35, -.08, w + .5, .14, .4, c); q.solid(0, -.1, w * .9, .4); });
  const lantern = (p, x, z, c = '#ffe27a') => { pole(p, x, 0, z, .12, 2.5, DARK, { seg: 5 }); p.box(x, 2.45, z, .5, .1, .5, DARK); p.box(x, 2.55, z, .4, .55, .4, c, { flat: 1 }); cone(p, x, 3.1, z, .48, .35, CORAL, { seg: 4, ry: PI / 4 }); p.mark('lamp', x, 2.8, z); p.post(x, z, .25); };
  const eyes = (p, x, y, z, d, r) => { for (const s of [-1, 1]) { p.raw(dot(r > .1 ? 1 : 0), x + s * d, y, z, r, r * 1.15, r, INK); p.raw(dot(0), x + s * d + r * .3, y + r * .4, z + r * .8, r * .35, r * .35, r * .35, '#ffffff'); } };
  // đàn bay (bướm, chuồn chuồn, én): mỗi con thân thoi và hai cánh vỗ. fly(k, t) → [x, y, z, hướng]
  const dan = (p, cx, cy, cz, n, o) => p.part(cx, cy, cz, q => { for (let k = 0; k < n; k++) { const c = rgb(o.c[k % o.c.length]); for (const s of [-1, 1]) for (const v of [1, -1]) face(q, [[k, 0, 0], [k + s, 0, v], [k + s, 0, -v], [k, 0, .1]], [0, v, 0], [c, c, mix(c, [1, 1, 1], .45), c]); q.raw(dot(0), k, 0, 0, .1, .1, .1, o.body || INK); } mats.db = mats.db || new (T3().MeshLambertMaterial)({ vertexColors: true, side: T3().DoubleSide }); q.mesh = function () { const g = C.Paint.prototype.mesh.call(this); g.children[0].material = mats.db; g.children[0].frustumCulled = false; g._o = o; step(g, 0); return g; }; }, (g, t) => step(g, t));
  const OCT = () => { const a = dot(0).attributes.position; return Array.from({ length: a.count }, (_, i) => [a.getX(i), a.getY(i), a.getZ(i)]); }; let oct = null;
  function step(g, t) { const o = g._o; if (!o) return; const a = g.children[0].geometry.attributes.position, W = 16 + (oct = oct || OCT()).length; for (let k = 0; k * W < a.count; k++) { const [x, y, z, h] = o.fly(k, t), f = sin(t * o.sp + k * 2) * .9, s = o.s, S = sin(h), Q = cos(h), put = (i, u, v, w) => a.setXYZ(i, x + u * Q + w * S, y + v, z - u * S + w * Q); let i = k * W; for (const e of [-1, 1]) for (const v of [1, -1]) { put(i++, 0, 0, s * .12); put(i++, e * s * cos(f), s * sin(f), v * s * .55 - s * .1); put(i++, e * s * cos(f), s * sin(f), -v * s * .55 - s * .1); put(i++, 0, 0, -s * .3); } for (const [u, v, w] of oct) put(i++, u * s * .13, v * s * .13, w * s * (o.long || .6)); } a.needsUpdate = true; }
  const luon = (R, h, v = .5) => (k, t) => { const a = t * v * (k % 2 ? 1 : -1) + k * 2.1, r = R * (.45 + .5 * rnd(k + 3)); return [cos(a) * r + sin(t * .9 + k) * .5, h * sin(t * 1.3 + k * 1.7), sin(a * 1.3) * r * .7, a + (k % 2 ? 0 : PI)]; };

  // ---------- núi và thác
  const FRONT = [[-57.5, 0], [-58.5, 3.5], [-59.4, 8], [-60.5, 9.2], [-64, 9.6], [-64.8, 14], [-65.7, 20], [-67, 21], [-71, 21.4], [-71.9, 27], [-72.9, 33], [-75, 34], [-80, 34.6], [-84, 35]], BACK = [[-84, 35], [-89, 34], [-94, 28], [-98, 21], [-102, 14], [-106.5, 7], [-110.5, 0]];
  const COLS = [[-68, 0], [-65, .55], [-62.5, .86], [-60, 1.08], [-57.5, 1.26], [-55, 1.32], [-52.5, 1.2], [-50.4, 1.1], [-49.2, 1], [-46, 1], [-42, 1], [-38, 1], [-34.8, 1], [-33.6, 1.08], [-31.5, 1.16], [-29, 1.02], [-26.8, .74], [-24.6, .42], [-22.4, .16], [-20.6, 0]];
  function peak(c, R, r) { const [x, e] = COLS[c], [z, y] = R[r], ch = c > 7 && c < 13, d = abs(x + 42), k = c * 7.3 + z * 3.1, am = z > -84 ? 5.5 * sm(8, 21, d) * (z + 84) / 26.5 : 0, low = y === 0 || e === 0; return [x + (ch || low ? 0 : (rnd(k) - .5) * 1.5), low ? -.1 : y * e + (ch ? -.5 : (rnd(k + 9) - .5) * 2.2), z + am + (ch || z === -84 ? 0 : (rnd(k + 5) - .5) * 1.7)]; }
  function mount(p, R) {
    const T = T3(), a = new T.Vector3(), b = new T.Vector3(), n = new T.Vector3(), G1 = rgb('#7fcb62'), G3 = rgb('#a3dd76'), S = ['#8b8fa6', '#a79fa8', '#989cb2', '#b8adae', '#a5a8bb', '#c3bab8'].map(rgb);
    const tri = (A, B, D, k) => { a.set(B[0] - A[0], B[1] - A[1], B[2] - A[2]); b.set(D[0] - A[0], D[1] - A[1], D[2] - A[2]); n.crossVectors(a, b).normalize(); const y = (A[1] + B[1] + D[1]) / 3, g = n.y > .66 && y > .5; const c = g ? mix(G1, G3, rnd(k)) : mix(S[((y / 3.4) | 0) % 6], S[(k * 7) % 6 | 0], .3 + .25 * rnd(k + 2)); face(p, [A, B, D], [n.x, n.y, n.z], [c, c, c]); };
    for (let c = 0; c < COLS.length - 1; c++) for (let r = 0; r < R.length - 1; r++) { const A = peak(c, R, r), B = peak(c + 1, R, r), D = peak(c, R, r + 1), E = peak(c + 1, R, r + 1), k = c * 13 + r; if ((c + r) % 2) { tri(A, B, D, k); tri(B, E, D, k + .5); } else { tri(A, B, E, k); tri(A, E, D, k + .5); } }
  }
  const FALL = [[34.9, -84], [34.7, -75], [33.8, -72.2], [27, -71], [22, -70.4], [21.6, -67], [20.7, -65.1], [14, -64], [10.2, -63.3], [9.8, -60.6], [8.7, -58.7], [3.5, -57.2], [.2, -56.4]], FN = 12, FM = 46;
  const fallG = () => mem('fall', T => { const g = new T.PlaneGeometry(1, 1, FN, FM), P = g.attributes.position, L = FALL.slice(1).map((q, i) => hyp(q[0] - FALL[i][0], q[1] - FALL[i][1])), sum = L.reduce((a, b) => a + b); for (let i = 0; i < P.count; i++) { let d = (.5 - P.getY(i)) * sum, k = 0; while (k < L.length - 1 && d > L[k]) d -= L[k++]; const u = mn(1, d / L[k]), a = FALL[k], b = FALL[k + 1], x = P.getX(i), y = a[0] + (b[0] - a[0]) * u; P.setXYZ(i, x * (14.6 + 3 * sm(9, 0, y)), y, a[1] + (b[1] - a[1]) * u + (.25 - x * x) * 1.1); } g.computeVertexNormals(); return g; });
  function flow(c, t) { for (let i = 0; i < c.count; i++) { const r = i / (FN + 1) | 0, k = i % (FN + 1), a = sin(r * .7 - t * 5.5 + k * 2.1), b = sin(r * .33 - t * 3.4 + k * 4.3), w = (k * 5 % 4 === 0 ? .26 : 0) + ((r > 10 && r < 13) || (r > 22 && r < 26) || (r > 35 && r < 38) ? .34 : 0) + (r > 43 ? .55 : 0) + (k === 0 || k === FN ? .25 : 0), v = clamp(a * .42 + b * .4 + w, 0, 1); c.setXYZ(i, .15 + .8 * v, .6 + .37 * v, .9 + .1 * v); } c.needsUpdate = true; }

  // ---------- thiên nga: thuyền đạp nước
  function swan(q, c, rider) {
    p1(q); function p1(p) {
      p.raw(dot(2), 0, .35, 0, 1.25, .75, 2, '#ffffff', { top: '#fff' }); p.cyl(0, .55, -.1, .85, .3, c, { seg: 10 }); p.box(0, .8, -.85, 1.4, .9, .18, c);
      tube(p, [[0, .6, 1.5], [0, 1.4, 2.05], [0, 2.3, 1.75], [0, 2.9, 1.95]], .36, .22, '#ffffff', 8, 7); orb(p, 0, 3.02, 2.08, .36, '#ffffff', { sz: 1.15 }); cone(p, 0, 2.95, 2.35, .16, .5, '#ff9f43', { seg: 5, rx: PI / 2 }); for (const s of [-1, 1]) { orb(p, s * .25, 3.12, 2.3, .07, INK); p.raw(dot(1), s * 1.12, .85, -.25, .28, .6, 1.35, '#ffffff', { rz: -s * .25, rx: -.18 }); p.raw(dot(1), s * 1.2, 1.05, -.8, .2, .42, .9, '#eaf4ff', { rz: -s * .3, rx: -.35 }); }
      p.raw(dot(1), 0, .95, -1.9, .5, .25, .7, '#ffffff', { rx: -.6 }); p.raw(dot(0), 0, 3.42, 2.05, .2, .18, .2, SUN);
      if (rider) { orb(p, 0, 1.45, -.2, .42, rider); orb(p, 0, 2.05, -.1, .4, rider); eyes(p, 0, 2.12, .28, .15, .06); for (const s of [-1, 1]) orb(p, s * .28, 2.4, -.1, .15, rider, { k: 1 }); orb(p, 0, 1.98, .3, .1, '#fff3df', { k: 1 }); }
    }
  }
  const beaver = (p, x, y, z, s, hat) => p.at(x, y, z, 0, q => {
    q.raw(dot(2), 0, .75, 0, .62, .78, .58, '#a06a3e', { top: '#b8804e' }); q.raw(dot(1), 0, .7, .34, .4, .52, .32, '#e2b98a'); q.raw(dot(2), 0, 1.68, .06, .52, .48, .5, '#a06a3e', { top: '#b8804e' });
    for (const k of [-1, 1]) { orb(q, k * .4, 2.05, 0, .15, '#8a5630', { k: 1 }); orb(q, k * .2, 1.58, .46, .19, '#e2b98a', { k: 1 }); q.box(k * .065, 1.28, .56, .11, .2, .06, '#ffffff'); orb(q, k * .5, .95, .3, .17, '#8a5630', { k: 1, sy: 1.6, rx: -.6 }); orb(q, k * .3, .12, .3, .22, '#8a5630', { k: 1, sy: .5, sz: 1.5 }); }
    eyes(q, 0, 1.8, .48, .2, .075); orb(q, 0, 1.68, .6, .1, INK, { k: 1 }); if (hat) { q.raw(capG(), 0, 1.98, .02, .5, .4, .5, SUN); q.cyl(0, 1.96, .05, .62, .06, SUN, { seg: 10 }); }
  }, s);
  const duck = (p, x, y, z, s, c = '#ffffff') => { p.raw(dot(1), x, y + .32 * s, z, .3 * s, .27 * s, .46 * s, c, { rx: -.12 }); orb(p, x, y + .78 * s, z + .3 * s, .23 * s, c, { k: 1 }); p.raw(dot(0), x, y + .74 * s, z + .58 * s, .12 * s, .06 * s, .17 * s, '#ff9f43'); for (const k of [-1, 1]) p.raw(dot(0), x + k * .13 * s, y + .86 * s, z + .46 * s, .045 * s, .05 * s, .045 * s, INK); p.raw(dot(0), x, y + .5 * s, z - .45 * s, .13 * s, .1 * s, .22 * s, c, { rx: .7 }); };
  const frog = (p, x, y, z, s) => { p.raw(dot(2), x, y + .3 * s, z, .42 * s, .32 * s, .44 * s, '#6fcf54', { top: '#a5e87c' }); for (const k of [-1, 1]) { orb(p, x + k * .2 * s, y + .6 * s, z + .16 * s, .15 * s, '#6fcf54', { k: 1 }); p.raw(dot(0), x + k * .2 * s, y + .64 * s, z + .28 * s, .08 * s, .09 * s, .06 * s, INK); orb(p, x + k * .42 * s, y + .14 * s, z - .1 * s, .2 * s, '#5bbb45', { k: 1, sz: 1.6 }); } p.box(x, y + .3 * s, z + .42 * s, .3 * s, .04 * s, .04 * s, '#3b7d3a'); };
  const bunny = (p, x, y, z, s, c) => { p.raw(dot(1), x, y + .4 * s, z, .36 * s, .38 * s, .48 * s, c); orb(p, x, y + .85 * s, z + .35 * s, .3 * s, c, { k: 1 }); for (const k of [-1, 1]) { p.raw(dot(0), x + k * .13 * s, y + 1.3 * s, z + .28 * s, .09 * s, .36 * s, .08 * s, c, { rz: -k * .15 }); p.raw(dot(0), x + k * .13 * s, y + .92 * s, z + .6 * s, .05 * s, .06 * s, .04 * s, INK); } orb(p, x, y + .5 * s, z - .5 * s, .15 * s, '#ffffff', { k: 0 }); };
  const TU = ['#ff5f57', '#ffc72e', '#ff86b8', '#ffffff', '#a678f0', '#ff9330', '#f0488a'];
  const tulips = (p, x0, x1, z, c, gap = .86) => { flat(p, (x0 + x1) / 2, z, (x1 - x0) / 2 + .8, 1, '#8fcf72', .037, 10); p.box((x0 + x1) / 2, 0, z, x1 - x0, .42, .5, '#3f9f4c', { top: '#5cbb55' }); for (let x = x0 + .35, k = 0; x < x1 - .1; x += gap, k++) { const h = .66 + rnd(x + z * 3) * .16; p.raw(nu(), x + (rnd(x + z) - .5) * .2, h, z + (k % 2 ? .24 : -.24) + (rnd(x * 2 + z) - .5) * .16, .33, .44, .33, c, { ry: x * 5 }); } };

  const M = (i, j, f) => [i, j, p => { land(p, i, j); f(p); }], manh = [];

  // mái che: phần riêng, trong dần khi chen giữa máy quay và bé
  const mo = (q, k) => { q.mesh = function () { const g = C.Paint.prototype.mesh.call(this); g.children[0].material = mats[k] || (mats[k] = new (T3().MeshLambertMaterial)({ vertexColors: true, transparent: true })); return g; }; };
  const ne = (g, dt, x, z, y0, y1, R, sl) => {
    const v = C.view, c = cos(v.pitch) * v.dist, sx = sin(v.yaw), sz = cos(v.yaw), X = V.x + x, Z = V.z + z; let che = 0;
    for (let i = 1; i < 14; i++) { const u = i / 14, y = v.y + sin(v.pitch) * v.dist * u; if (y > y0 && y < y1 && hyp(v.x + sx * c * u - X, v.z + sz * c * u - Z) < R - (y - y0) * sl) che = 1; }
    const m = g.children[0].material; m.opacity += ((che ? .14 : 1) - m.opacity) * mn(1, (dt || .016) * 7); if (m.opacity > .995) m.opacity = 1;
  };

  // ===== [0,0] lưng núi, lối rừng thông, đá rùa khổng lồ, ống nhòm
  manh.push(M(0, 0, p => {
    mount(p, BACK); p.solid(-44, -97, 45, 25.4);
    [[-61, -88, 1.5, 36], [-54, -91, 1.7, 39], [-47, -90, 1.3, 32], [-36, -88, 1.5, 35], [-31, -92, 1.3, 32], [-57, -97, 1.4, 25], [-40, -98, 1.4, 19.5], [-50, -101, 1.2, 14.5], [-33, -100, 1.3, 16], [-27, -93, 1.2, 18]].forEach(([x, z, s, y], k) => pine(p, x, z, s, k, y));
    // chú rùa đá
    p.at(-52, 0, -112.6, .35, q => { q.raw(dot(2), 0, 1.5, 0, 3.1, 2.1, 2.5, '#8fa28f', { top: '#a9dd76' }); for (const [a, b] of [[-1.3, .7], [0, 1.6], [1.4, .5], [.2, -.8]]) q.raw(mem('hex', T => new T.CylinderGeometry(.75, 1, .2, 6)), a, 1.5 + 2 * Math.sqrt(1 - (a / 3.1) ** 2 - (b / 2.5) ** 2), b, .72, 1, .72, '#6f8f73', { rx: b * .35, rz: -a * .3 }); orb(q, 3.2, 1.5, .9, 1.05, '#a7b79c'); eyes(q, 3.45, 1.85, 1.78, .4, .15); q.box(3.5, 1.2, 1.86, .55, .08, .08, '#5f7360'); for (const [a, b] of [[-2.1, 1.7], [1.8, 1.9]]) rock(q, a, .4, b, .85, .6, .85, '#a7b79c', a); shroom(q, -.6, .1, .01); });
    p.solid(-51.6, -112.3, 7.8, 4.6); bien(p, -44, -114.4, '🐢 Đá Rùa', 3.2);
    [[-63, -124], [-55, -124.6], [-46, -124], [-37, -124.8], [-28, -124], [-32, -113.4], [-38, -113], [-62, -113.6]].forEach(([x, z], k) => pine(p, x, z, 1.1 + k % 3 * .25, k)); for (let k = 0; k < 9; k++) shroom(p, -60 + k * 4.1, -122.6 + k % 3 * .4, .9 + k % 2 * .5, k % 2 ? CORAL : SUN);
    for (let k = 0; k < 14; k++) (k % 2 ? tuft : (p, x, z) => bloom(p, x, z, FL[k % 6]))(p, -63 + k * 2.9, -115.6 - k % 3 * .5); p.at(-61.6, 0, -119.4, PI / 2 - .25, q => {                          // nhà nấm ở cuối lối rừng
      shroom(q, 0, 0, 5, CORAL); q.box(0, 0, .8, .95, 1.5, .16, WOOD); q.box(0, 1.5, .82, 1.15, .14, .24, DARK); orb(q, .28, .75, .92, .08, SUN); for (const s of [-1, 1]) { q.raw(mem('lo', T => new T.CircleGeometry(1, 10)), s * 1.05, 3.1, 1.82, .34, .34, 1, '#ffe27a', { flat: 1, rx: -.55, ry: s * .35 }); bush(q, s * 1.7, .6, .55, '#ff8fbc', '#ffd3e4'); } q.post(0, 0, 1.25);
    }); p.bench(-29, -115.2, 0); lantern(p, -25, -122.6); lantern(p, -57, -116.2);
    dan(p, -42, 2.2, -118, 7, { c: [LILAC, SUN, PINK, SKY], sp: 14, s: .36, fly: luon(9, .7) });
  }));

  // ===== [1,0] rừng bạch dương, vòng nấm, thỏ nhảy, cổng gỗ
  manh.push(M(1, 0, p => {
    for (let k = 0; k < 7; k++) { shroom(p, -14 + (k % 2 ? 3.6 : -3.9) + sin(k * 2) * .7, -108 + k * 1.6, 1 + k % 3 * .4, [CORAL, LILAC, SUN][k % 3]); }
    [[-19.5, -123], [-11, -124], [-20, -99], [-20.2, -90], [-9.6, -95], [-9.4, -87]].forEach(([x, z], k) => birch(p, x, z, 1.15 + k % 3 * .22));
    [[10.5, -122], [20, -123], [15, -117], [11, -112.5], [19.5, -98], [20, -88.5], [12.5, -87]].forEach(([x, z], k) => (k % 3 === 2 ? poplar : birch)(p, x, z, 1.15 + k % 3 * .2));
    green(p, 1, 0, [birch], 2, 20); bien(p, 10.4, -101.4, '💦 Thác Nước', 3.6); stones(p, 16, -92, 5, 1.6);
    // tổ chim khổng lồ có ba quả trứng
    p.at(16.5, 0, -109, 0, q => { for (let k = 0; k < 3; k++) q.ring(0, .35 + k * .35, 0, 1.5 + k * .16, .3, k % 2 ? '#c08a52' : '#a5713f', { rx: PI / 2, seg: 13 }); for (const [a, b, c] of [[-.6, .2, '#bfe8ff'], [.6, .35, '#ffe1ec'], [0, -.6, '#fff3c4']]) orb(q, a, 1.15, b, .55, c, { sy: 1.35, k: 2 }); q.post(0, 0, 2); });
    p.part(15, 0, -101, q => { bunny(q, 0, 0, 0, 1, '#f4ece6'); bunny(q, -1.6, 0, -.8, .75, '#c9a27e'); bunny(q, 1.3, 0, -1.1, .7, '#ffffff'); }, (g, t) => { const a = t * .28; g.position.set(15 + cos(a) * 3.4, abs(sin(t * 4)) * .5, -93 + sin(a) * 3); g.rotation.y = -a; });
  }));

  // ===== [2,0] đồng cỏ khinh khí cầu, chỗ trống A
  manh.push(M(2, 0, p => {
    green(p, 2, 0, [cherry, round, poplar], 9, 28);
    // bệ và neo của khinh khí cầu
    p.cyl(55, 0, -117, 3.6, .08, '#e9d9b8', { seg: 18 }); p.ring(55, .06, -117, 3.3, .12, CORAL, { rx: PI / 2, seg: 20 }); for (let k = 0; k < 4; k++) { const a = k * PI / 2 + .78; p.box(55 + cos(a) * 3.1, 0, -117 + sin(a) * 3.1, .4, .8, .4, WOOD); p.post(55 + cos(a) * 3.1, -117 + sin(a) * 3.1, .3); }
    p.part(55, 5, -117, q => {
      const R = 6; skin(q, (u, v) => { const a = u * 2 * PI, h = PI * (.13 + .87 * v), r = R * sin(h); return [sin(a) * r, 9 - R * 1.12 * cos(h), cos(a) * r]; }, 21, 10, '#ffffff', { flat: 1 });
      const c = q.K, P = q.P; for (let i = 0; i < P.length / 3; i++) { const col = i / 11 | 0, y = P[i * 3 + 1], k = y > 8.2 && y < 10.2 ? rgb('#ffffff') : rgb([CORAL, SUN, CREAM][Math.floor(col / 3.5) % 3]); c[i * 3] = k[0]; c[i * 3 + 1] = k[1]; c[i * 3 + 2] = k[2]; }
      q.cyl(0, -.2, 0, .95, 1.4, '#c98a4b', { seg: 10, r2: 1.15 }); q.ring(0, 1.2, 0, 1.15, .13, DARK, { rx: PI / 2, seg: 12 }); for (let k = 0; k < 4; k++) { const a = k * PI / 2 + .78; pole(q, cos(a), 1.2, sin(a), .05, 2.1, '#7a5236', { seg: 3 }); }
      orb(q, -.35, 1.75, .3, .42, '#d9a066'); orb(q, .45, 1.7, .2, .4, '#ffffff'); eyes(q, -.35, 1.85, .68, .14, .06); eyes(q, .45, 1.8, .57, .14, .06); for (const s of [-1, 1]) { orb(q, -.35 + s * .3, 2.1, .3, .14, '#d9a066'); p2(q, .45 + s * .13); }
      function p2(q, x) { q.raw(dot(0), x, 2.35, .2, .09, .38, .08, '#ffffff'); }
    }, (g, t) => { g.position.set(55 + sin(t * .3) * .7, 5 + sin(t * .55) * 1.6, -117 + cos(t * .23) * .5); g.rotation.y = sin(t * .12) * .8; });
    for (const s of [-1, 1]) tube(p, [[55 + s * 2.2, .5, -114.8], [55 + s * 1.5, 2.6, -115.8], [55 + s * .8, 5, -116.6]], .05, .05, '#f3e3c0', 3, 4);
    bien(p, 47, -118.6, '🎈 Khinh Khí Cầu', 4.4); p.bench(30, -112, .5); p.bench(33, -95.6, PI); lantern(p, 60.5, -101); lantern(p, 28, -101.6);
    // cừu bông gặm cỏ
    for (const [x, z, a] of [[29, -90, .6], [34, -87.6, -1], [58, -90, 2]]) p.at(x, 0, z, a, q => { q.raw(dot(2), 0, .95, 0, .8, .7, 1.05, '#fff8ee'); orb(q, 0, 1.4, 1, .42, '#5b5468', { sy: 1.15 }); orb(q, 0, 1.75, .95, .3, '#fff8ee'); eyes(q, 0, 1.45, 1.4, .15, .05); for (const [a, b] of [[-.4, .5], [.4, .5], [-.4, -.5], [.4, -.5]]) pole(q, a, 0, b, .1, .5, '#5b5468', { seg: 4 }); q.post(0, 0, 1); });
    dan(p, 44, 1.8, -96, 7, { c: [SUN, '#ffffff', CORAL], sp: 13, s: .36, fly: luon(8, .6) });
  }));

  // ===== [0,1] thác ba tầng, cầu vồng, bụi nước
  manh.push(M(0, 1, p => {
    mount(p, FRONT); p.solid(-58, -68, 17, 33); p.solid(-42, -72, 48, 25); p.solid(-28, -68.5, 12, 32);
    // tảng đá giữa dòng, bậc đá, rêu và cây trên vách
    [[-45.5, 10.2, -61.6, 1.2, 1.3, 1], [-38, 10, -61.4, .9, 1, .9], [-47, 22, -68.4, 1, 1.2, 1], [-40, 22, -68.8, 1.3, 1.2, 1], [-44, 35, -76, 1.2, 1, 1.1], [-37, 35, -78, 1, .9, 1]].forEach(([x, y, z, a, b, c], k) => rock(p, x, y, z, a, b, c, G2[k % 3], k, '#d6dae5'));
    [[-52.5, 1.2, -54.6, 2.4, 2.6, 2], [-55.8, .8, -52.4, 1.8, 1.7, 1.7], [-32, 1.1, -54.8, 2.2, 2.4, 1.8], [-29, .8, -52.6, 1.7, 1.6, 1.5], [-49.4, .4, -53.6, 1.1, 1, 1], [-34.6, .4, -53.4, 1, .9, .9], [-59, .8, -51, 1.7, 2, 1.6], [-26, .7, -51.8, 1.4, 1.5, 1.3]].forEach(([x, y, z, a, b, c], k) => rock(p, x, y, z, a, b, c, G2[k % 3], k * 1.3, '#d6dae5'));
    [[-60, 38, -77, 1.6], [-56, 45, -79, 1.7], [-52.6, 41, -77, 1.3], [-31, 39.5, -77.5, 1.6], [-28, 34, -78, 1.3], [-63, 30, -75, 1.3], [-58.5, 25, -68, 1.2], [-54, 27.5, -68.6, 1.1], [-30.5, 24, -67.6, 1.2], [-27, 15.5, -68, 1.1], [-61, 9.8, -58.6, 1.1], [-55, 12, -60, 1.1], [-31, 10.4, -60.4, 1.1], [-26.6, 6.6, -58, 1]].forEach(([x, y, z, s], k) => (k % 4 === 3 ? cherry : k % 4 === 1 ? (p, x, z, s, a, y) => round(p, x, z, s, LEAF, '#93dd70', y) : pine)(p, x, z, s, k, k % 4 === 3 ? undefined : y - .6));
    for (const [x, y, z, s] of [[-51.8, 9.6, -60.4, 1.5], [-32.6, 9.6, -60.8, 1.4], [-51.6, 22.6, -67.2, 1.4], [-32.4, 22.6, -67.8, 1.5], [-51.6, 37, -74, 1.4], [-32.4, 36.6, -74, 1.4], [-57, 11, -58.4, 1.3], [-28.6, 9.4, -59, 1.2]]) bush(p, x, z, s, '#5fbf52', '#b2e87a', y);
    for (const [x, y, z, h] of [[-52, 8.6, -58.7, 5], [-54.6, 9.4, -57.8, 4], [-31.4, 8.8, -58.6, 5], [-52.2, 21, -65, 5.4], [-32, 21.4, -65.6, 5]]) for (let i = 0; i < 4; i++) p.raw(dot(0), x + i * .55 - .8, y - h * (.3 + i % 3 * .1), z + .5, .22, h * (.3 + i % 3 * .1), .2, i % 2 ? '#6cc95a' : '#4eae50', { top: '#a5e272' });
    for (let k = 0; k < 13; k++) orb(p, -50.4 + k * 1.4, .3, -56 + sin(k * 2) * .7, .85 + k % 3 * .22, '#ffffff', { sy: .65, k: 1 });
    p.part(0, 0, 0, q => { q.raw(fallG(), -42, 0, 0, 1, 1, 1, '#ffffff', { flat: 1 }); q.mesh = function () { const g = C.Paint.prototype.mesh.call(this); flow(g.children[0].geometry.attributes.color, 0); return g; }; }, (g, t) => flow(g.children[0].geometry.attributes.color, t));
    p.part(-42, 0, -54.6, q => { trong(q, .42); for (let k = 0; k < 15; k++) { const a = k * 2.4; orb(q, -7.6 + k * 1.09, .9 + k * 5 % 4 * .75, sin(a) * 1.5, 1.2 + k % 3 * .4, '#ffffff', { k: 2, sy: .85 }); } }, (g, t) => { g.position.y = sin(t * 1.1) * .35; g.scale.set(1 + sin(t * .8) * .05, 1 + sin(t * 1.7) * .16, 1 + cos(t * 1.3) * .12); });
    p.part(-42, -1, -50, q => { trong(q, .6); RAIN.forEach((c, k) => q.raw(mem('vong' + k, T => new T.RingGeometry(20.6 - k * .85, 21.5 - k * .85, 44, 1, 0, PI)), 0, 0, 0, 1, 1, 1, c, { flat: 1 })); }, (g, t) => { g.scale.setScalar(1 + sin(t * .5) * .012); });
    for (const [x, z] of [[-30, -45.6], [-27.6, -47], [-49, -44.6]]) lily(p, x, z, 1.1, PINK);
  }));

  // ===== [1,1] lều cắm trại ven hồ, tháp nhà chim
  manh.push(M(1, 1, p => {
    // lều
    p.at(-15, 0, -57, .35, q => { const f = (s, c) => skin(q, (u, v) => { const a = (v - .5) * 2, z = (u - .5) * 5.2; return [s * (2.5 * (1 - v)), 3.1 * Math.pow(v, .8), z * (1 - .1 * v)]; }, 6, 5, c, { flat: 1 }); q.raw(mem('leu', T => { const s = new T.Shape([[-2.5, 0], [2.5, 0], [.12, 3.15], [-.12, 3.15]].map(a => new T.Vector2(...a))); return new T.ExtrudeGeometry(s, { depth: 5, bevelEnabled: false }).translate(0, 0, -2.5); }), 0, 0, 0, 1, 1, 1, CORAL); for (let k = 0; k < 5; k += 2) q.raw(mem('leu', 0), 0, .02, -2 + k, 1.015, 1.012, .16, CREAM); q.raw(mem('cua', T => new T.ShapeGeometry(new T.Shape([[-1.1, 0], [1.1, 0], [0, 2.5]].map(a => new T.Vector2(...a))))), 0, .02, 2.53, 1, 1, 1, '#7a3f4a', { flat: 1 }); for (const s of [-1, 1]) q.raw(mem('vat' + s, T => new T.ShapeGeometry(new T.Shape((s > 0 ? [[1.15, 0], [1.6, 0], [.05, 2.6], [0, 2.5]] : [[-1.6, 0], [-1.15, 0], [0, 2.5], [-.05, 2.6]]).map(a => new T.Vector2(...a))))), 0, .02, 2.56, 1, 1, 1, SUN, { flat: 1 }); q.box(0, 3.1, 2.5, .1, .9, .1, DARK); q.box(.4, 3.6, 2.5, .8, .4, .05, SUN); q.solid(0, 0, 4.6, 5); });
    for (let k = 0; k < 8; k++) rock(p, -17.4 + cos(k * .785) * 1, .15, -49.4 + sin(k * .785), .32, .3, .3, G2[k % 3], k); p.post(-17.4, -49.4, 1.2); for (let k = 0; k < 3; k++) p.cyl(-17.4 - .7, .28, -49.4, .13, 1.4, DARK, { seg: 5, rz: -PI / 2, ry: 0 });
    p.part(-17.4, .3, -49.4, q => { for (const [a, h, c] of [[0, 1.5, '#ff9f43'], [.35, 1, '#ffcb45'], [-.35, 1.1, '#ff7a4b']]) cone(q, a, 0, a * .5, .36, h, c, { seg: 5, top: '#fff0a0' }); }, (g, t) => { g.scale.set(1 + sin(t * 9) * .1, 1 + sin(t * 7.3) * .2, 1 + cos(t * 8) * .1); g.rotation.y = sin(t * 3) * .4; });
    for (const [x, z, a] of [[-14.4, -48.4, 1.35], [-17.6, -46.6, 0]]) p.at(x, 0, z, a, q => { q.cyl(-1.2, .42, 0, .4, 2.4, '#9a6538', { seg: 8, rz: -PI / 2 }); q.cyl(1.19, .42, 0, .34, .04, '#f0cf98', { seg: 8, rz: -PI / 2 }); q.solid(0, 0, 2.4, .8); });
    // tháp nhà chim nhiều màu
    pole(p, 15, 0, -58, .3, 9, '#e9d9b8', { seg: 7 }); p.post(15, -58, .9); [[0, 2.4, SKY], [1, 4, CORAL], [2, 5.6, SUN], [0, 7.2, LILAC]].forEach(([k, y, c], n) => { const s = n % 2 ? 1 : -1; p.box(15 + s * .8, y, -57.9, 1.4, 1.3, 1.2, c); p.roof(15 + s * .8, y + 1.3, -57.9, 1.8, .8, 1.6, '#8a4b3c'); p.raw(mem('lo', T => new T.CircleGeometry(1, 10)), 15 + s * .8, y + .7, -57.28, .3, .3, 1, INK, { flat: 1 }); p.box(15 + s * .8, y + .2, -57.1, .1, .1, .5, DARK); }); p.roof(15, 9, -58, 1.6, 1, 1.4, CORAL); for (const [x, y] of [[14.2, 3.9], [16, 8.7]]) duck(p, x, y, -57.7, .8, '#8fd0ff');
    // sào phơi khăn, thuyền lật
    pole(p, -20.5, 0, -61.5, .1, 2.4, DARK); pole(p, -20.5, 0, -66, .1, 2.4, DARK); tube(p, [[-20.5, 2.3, -61.5], [-20.5, 2, -63.8], [-20.5, 2.3, -66]], .03, .03, '#fff', 4, 3); [CORAL, SUN, SKY].forEach((c, k) => p.box(-20.5, .95, -62.6 - k * 1.2, .06, 1.15, .85, c));
    p.at(-19.6, 0, -53, 0, () => 0);
    green(p, 1, 1, [pine, round, poplar], 8, 22); bien(p, 10.2, -49.6, '⛺ Bãi Trại', 3.2); lantern(p, -9, -46); lantern(p, 9.6, -59.6); for (let k = 0; k < 5; k++) reed(p, -18.4 + k % 2 * .7, -44.6 - k * 1.1);
  }));

  // ===== [2,1] ao vịt, đồi oải hương, tổ ong
  manh.push(M(2, 1, p => {
    for (let r = 0; r < 4; r++) { const z = -63.6 + r * 1.75; p.box(34.6, 0, z, 15, .5, .7, '#6fa565', { top: '#8fbf78' }); for (let k = 0; k < 26; k++) p.raw(nu(), 27.3 + k * .59, .78 + rnd(k + r) * .16, z + (k % 2 ? .22 : -.22), .2, .56, .2, ['#8d5fe0', '#a77bea', '#9a6be6'][(k + r) % 3], { rz: (k % 3 - 1) * .14 }); }
    for (const [x, z, c] of [[60.5, -46, SUN], [63, -44.6, CORAL], [62.6, -48.4, MINT]]) { for (let k = 0; k < 3; k++) p.box(x, .4 + k * .62, z, 1.35 - k * .02, .62, 1.2 - k * .02, k % 2 ? CREAM : c); p.box(x, 2.25, z, 1.6, .16, 1.45, '#8a93a8'); for (const [a, b] of [[-.5, -.4], [.5, -.4], [-.5, .4], [.5, .4]]) p.box(x + a, 0, z + b, .14, .42, .14, DARK); p.box(x, .5, z + .62, .6, .12, .05, INK); p.post(x, z, 1); }
    for (const [x, z, s] of [[46, -51.6, 1], [55.4, -57, 1.2], [47.6, -57.4, .8], [56, -51.6, .9]]) lily(p, x, z, s, s > .85 ? PINK : 0); for (const [x, z] of [[42, -57.6], [59.8, -57.8], [58.6, -48.4], [43.4, -49]]) reed(p, x, z, 1.1); stones(p, 51, -45.4, 5, 1.6);
    p.part(51, .05, -54, q => { duck(q, 3.6, 0, 0, 1.5); for (let k = 1; k < 5; k++) { const a = -k * .42; duck(q, cos(a) * 3.6, 0, -sin(a) * -3.6, .8, SUN); } }, (g, t) => { g.rotation.y = -t * .3; g.position.y = .05 + sin(t * 3) * .04; });
    // chòi nghỉ mái lá
    p.at(33, 0, -47, 0, q => { for (const [a, b] of [[-1.8, -1.4], [1.8, -1.4], [-1.8, 1.4], [1.8, 1.4]]) { pole(q, a, 0, b, .15, 2.7, WOOD); q.post(a, b, .3); } q.box(0, .5, -.6, 2.6, .14, .7, WOOD2); for (const a of [-1, 1]) q.box(a, 0, -.6, .2, .5, .55, WOOD); q.solid(0, -.6, 2.6, .8); });
    p.part(33, 2.45, -47, q => { q.cyl(0, .15, 0, 3.4, 2.2, '#e2b75c', { seg: 8, r2: .15 }); q.cyl(0, 0, 0, 3.6, .22, '#c99a45', { seg: 8 }); mo(q, 'choi'); }, (g, t, dt) => ne(g, dt, 33, -47, 2, 5, 4.4, 1.1));
    green(p, 2, 1, [poplar, round, cherry], 7, 20); bien(p, 44, -62.8, '🦆 Ao Vịt', 3); lantern(p, 28, -49.4);
    const o1 = luon(7, .4, .9), o2 = luon(2.6, .5, 1.3); dan(p, 36, 1.5, -61, 12, { c: [SUN], sp: 26, s: .2, long: .9, fly: (k, t) => { if (k < 7) return o1(k, t); const q = o2(k, t); q[0] += 24; q[1] += .9; q[2] += 14.5; return q; } });
  }));

  // ===== [0,2] hồ lớn, đảo có đình, cầu gỗ
  const mai = (p, x, y, z, R, h, c, d) => { for (let k = 0; k < 6; k++) skin(p, (u, v) => { const a1 = k * PI / 3, a0 = a1 + PI / 3, w = 1 - v * .9, e = (1 - v) * (1 - v), l = pow(abs(u - .5) * 2, 3) * .9 * e, t = 1 - u, ax = cos(a0) * t + cos(a1) * u, az = sin(a0) * t + sin(a1) * u, r = R * (w * w * .55 + w * .45); return [x + ax * r, y + h * (1 - pow(1 - v, 1.35)) * 1 + l, z + az * r]; }, 6, 5, k % 2 ? c : d); for (let k = 0; k < 6; k++) { const a = k * PI / 3; tube(p, [0, .35, .7, 1].map(v => { const w = 1 - v * .9, r = R * (w * w * .55 + w * .45) + .05; return [x + cos(a) * r, y + h * (1 - pow(1 - v, 1.35)) + .9 * (1 - v) * (1 - v) + .06, z + sin(a) * r]; }), .15, .1, SUN, 5, 4); } }; const pow = Math.pow;
  manh.push(M(0, 2, p => {
    const [ix, iz] = ISL; plank(p, -38.8, -33.2, -29.4, -9.6, 'z'); for (const s of [-1, 1]) rail(p, -36 + s * 2.95, -28.6, -36 + s * 2.95, -11.4, '#e8604c', .35);
    for (const s of [-1, 1]) lantern(p, -36 + s * 3.6, -9.6);
    plank(p, -32.2, -28, -32.6, -22.3, 'z');                              // nhánh ván từ bến thuyền sang đảo
    // đình sáu cột hai tầng mái
    p.cyl(ix, .02, iz - 1.2, 4.7, .16, '#ead9c0', { seg: 6, ry: PI / 6 }); p.cyl(ix, .1, iz - 1.2, 4.2, .1, '#d9c3a2', { seg: 6, ry: PI / 6 });
    for (let k = 0; k < 6; k++) { const a = k * PI / 3, x = ix + cos(a) * 3.8, z = iz - 1.2 + sin(a) * 3.8; pole(p, x, 0, z, .24, 4.2, '#d9483b', { seg: 8 }); p.cyl(x, 0, z, .36, .35, '#f3e6cf', { seg: 8 }); p.post(x, z, .28); if (k !== 1) { const b = a + PI / 3, x2 = ix + cos(b) * 3.8, z2 = iz - 1.2 + sin(b) * 3.8; tube(p, [[x, 3.6, z], [x2, 3.6, z2]], .1, .1, '#2f9e8a', 1, 4); if (k === 3 || k === 5) { for (let i = 1; i < 6; i++) p.post(x + (x2 - x) * i / 6, z + (z2 - z) * i / 6, .15); tube(p, [[x, .9, z], [x2, .9, z2]], .09, .09, '#d9483b', 1, 4); tube(p, [[x, .5, z], [x2, .5, z2]], .07, .07, '#d9483b', 1, 4); } } orb(p, ix + cos(a) * 5.05, 4.0, iz - 1.2 + sin(a) * 5.05, .3, '#ff6a5a', { sy: 1.2, k: 1 }); p.raw(dot(0), ix + cos(a) * 5.05, 3.5, iz - 1.2 + sin(a) * 5.05, .08, .3, .08, SUN); }
    p.part(ix, 4.1, iz - 1.2, q => {
      mai(q, 0, 0, 0, 5.7, 2.3, '#e8604c', '#f27a5e'); pole(q, 0, 1.8, 0, 1.9, 1.2, CREAM, { seg: 6, ry: PI / 6 }); mai(q, 0, 2.8, 0, 3.3, 2, '#e8604c', '#f27a5e'); orb(q, 0, 5.1, 0, .42, SUN, { k: 2 }); cone(q, 0, 5.4, 0, .2, .8, SUN, { seg: 6 });
      mo(q, 'mai');
    }, (g, t, dt) => ne(g, dt, ix, iz - 1.2, 3.6, 10.5, 6.6, .6));
    p.cyl(ix - 1.4, .1, iz - .7, .75, .75, '#cfc6b8', { seg: 10, r2: .88 }); p.post(ix - 1.4, iz - .7, .9); orb(p, ix - 1.65, 1.05, iz - .7, .26, '#ffffff', { k: 1 }); p.cyl(ix - 1, .85, iz - .5, .12, .16, SKY, { seg: 7 });
    round(p, -42, -36.4, .9, '#ff9ec4', '#ffd9e8'); round(p, -30.4, -38, 1, '#7cc653', '#c2ea7d'); bush(p, -41.4, -31.4, .9); bush(p, -29.7, -35.4, .8, '#ff8fbc', '#ffd3e4'); stones(p, -41, -40.4, 5, 1.2); for (let k = 0; k < 8; k++) bloom(p, -40.6 + k % 4 * .7, -29.9 + (k / 4 | 0) * .7, FL[k % 6]);
    // bờ tây: đá, thông thấp
    [[-64.6, -39], [-64.8, -32], [-64.5, -25], [-65, -18], [-64, -11.6]].forEach(([x, z], k) => { pine(p, x, z, 1 + k % 2 * .3, k); rock(p, x + 1, .5, z + 3.2, 1, 1.1, 1, G2[k % 3], k, '#a9dd76'); });
    for (const [x, z, s, f] of [[-26, -16.8, 1, PINK], [-31.3, -17.2, .8], [-45, -16.4, 1.1, '#ffffff'], [-47.2, -17.6, .9, PINK], [-43, -17.8, .7], [-58, -26, 1, PINK], [-59, -28, .8]]) lily(p, x, z, s, f); for (const [x, z] of [[-46.8, -13.2], [-43.8, -12.4], [-30.4, -13], [-60, -20], [-48.6, -8]]) reed(p, x, z, 1.1);
    stones(p, -45, -9, 5, 1.6); rock(p, -57.4, .3, -14, 1.5, 1.1, 1.2, G2[1], 1, '#a9dd76'); p.bench(-42, -5.4, PI);
    p.part(-52, .15, -30, q => swan(q, CORAL, '#d9a066'), (g, t) => { const a = t * .16; g.position.set(-51.5 + cos(a) * 4.4, .1 + sin(t * 1.7) * .06, -33 + sin(a) * 9); g.rotation.set(sin(t * 1.4) * .03, Math.atan2(-sin(a) * 4.4, cos(a) * 9), sin(t * 1.1) * .04); });
    p.part(-24, .15, -36, q => swan(q, SKY, '#ffffff'), (g, t) => { const a = -t * .2 + 1; g.position.set(-23.6 + cos(a) * 2.5, .1 + sin(t * 1.6 + 1) * .06, -38.5 + sin(a) * 6); g.rotation.set(sin(t * 1.3) * .03, Math.atan2(sin(a) * 2.5, -cos(a) * 6), sin(t) * .04); });
  }));

  // ===== [1,2] nhà thuyền thiên nga khổng lồ, bến thuyền, vườn ven đường
  manh.push(M(1, 2, p => {
    plank(p, -22, -17, -27.7, -22.3, 'x'); plank(p, -28, -22, -27.7, -22.3, 'x');
    // thiên nga: nhìn sang tây, thân là phòng vé
    const x = -14, z = -35, W = '#ffffff', W2 = '#eaf3ff'; p.cyl(x, 0, z, 5, .5, '#8fd0ff', { seg: 20, r2: 4.7 });  p.post(x, z, 5); p.solid(x + .3, z, 8.4, 6.2);
    p.ball(x + .2, 3.2, z, 4.4, W, { seg: 18, sy: .68, sz: .82 }); p.ball(x + 3.6, 4.4, z, 1.7, W, { seg: 10, sy: .7, sz: .7, rz: .7 }); cone(p, x + 3.8, 4.6, z, 1.1, 1.7, W2, { seg: 7, rz: -.9 });
    for (const s of [-1, 1]) for (let k = 0; k < 5; k++) p.raw(dot(2), x + .3 + k * .75, 4 + k * .32, z + s * (3.05 - k * .12), 2 - k * .2, .85 - k * .08, .5, k % 2 ? W2 : W, { rz: .38 + k * .06, rx: -s * .3 });
    tube(p, [[x - 2.6, 3.6, z], [x - 4.7, 5.4, z], [x - 5, 7.6, z], [x - 3.4, 9.4, z], [x - 3.2, 11, z], [x - 4.4, 11.9, z]], 1.6, .85, W, 14, 10, { up: 1 }); p.ball(x - 4.6, 12, z, 1.35, W, { seg: 14, sy: .92, sz: .9 });
    cone(p, x - 5.6, 11.8, z, .55, 2.1, '#ff9f43', { seg: 8, rz: PI / 2 + .15 }); p.ball(x - 5.7, 12.1, z, .42, INK, { seg: 8, sz: 1.3 }); for (const s of [-1, 1]) { p.ball(x - 5.1, 12.5, z + s * 1.02, .22, INK, { seg: 8 }); p.raw(dot(0), x - 5.2, 12.6, z + s * 1.2, .08, .08, .06, W); orb(p, x - 4.5, 11.8, z + s * 1.12, .24, '#ffb3c8', { sz: .4 }); }
    p.cyl(x - 4.4, 13, z, .75, .3, SUN, { seg: 10 }); for (let k = 0; k < 5; k++) cone(p, x - 4.4 + cos(k * 1.257) * .6, 13.25, z + sin(k * 1.257) * .6, .22, .6, SUN, { seg: 4 }); p.ring(x - 4.95, 6.6, z, 1.38, .2, CORAL, { rx: PI / 2, seg: 14 }); for (const s of [-1, 1]) p.raw(dot(1), x - 5, 6.4, z + 1.5, .5, .3, .2, CORAL, { rz: s * .5 });
    p.box(x + .4, .5, z + 3.1, 2.6, 2.6, 1, SKY); p.box(x + .4, 1.3, z + 3.62, 1.9, 1.2, .06, '#fff3c4', { flat: 1 }); p.box(x + .4, 1.15, z + 3.75, 2.3, .14, .5, WOOD2); p.awning(x + .4, 3.1, z + 3.2, 3.2, 1.3, CORAL, CREAM); p.sign(x + .4, 3.85, z + 3.72, '🦢 Bến Thiên Nga', { w: 4.6, h: 1.05, frame: SKY });
    // phao, mái chèo, đèn
    p.ring(-18, .75, -29.4, .62, .2, CORAL, { seg: 10 }); p.post(-18, -29.4, .5); lantern(p, -20.8, -21.4); lantern(p, -20.8, -28.7); for (let k = 0; k < 3; k++) p.box(-9.2 + k * .35, 0, -29.2, .1, 2.6, .1, [CORAL, SUN, MINT][k], { rz: .12 });
    // bên đông: vườn hoa bốn mùa quanh cây kẹo gió
    p.cyl(18, 0, -28, 3.6, .4, '#cfc6b8', { seg: 18 }); p.cyl(18, .2, -28, 3.3, .24, '#8a6242', { seg: 18 }); for (let r = 0; r < 3; r++) for (let k = 0; k < 8 + r * 5; k++) { const a = k * 2 * PI / (8 + r * 5), R = 1.1 + r * .9; p.raw(nu(), 18 + cos(a) * R, .66, -28 + sin(a) * R, .3, .28, .3, TU[(r * 2 + k % 2) % 7], { ry: a }); } p.post(18, -28, 3.6); pole(p, 18, .4, -28, .16, 4, CREAM); for (let k = 0; k < 4; k++) p.box(18 + (k % 2 ? .75 : -.75), 1.9 + k * .55, -28, 1.7, .42, .1, [CORAL, SKY, SUN, MINT][k], { rz: k % 2 ? -.06 : .06 }); orb(p, 18, 4.6, -28, .4, SUN);
    tulips(p, 9.4, 16.4, -10, CORAL); tulips(p, 9.4, 16.4, -11.6, SUN); tulips(p, 9.4, 16.4, -13.2, PINK); green(p, 1, 2, [cherry, round], 5, 24, 5450); p.bench(-10, -15, -PI / 2); bien(p, -11.6, -12.4, '🏞️ Hồ Thiên Nga', 4); lantern(p, 9.2, -5.4); for (let k = 0; k < 3; k++) reed(p, -20.1 + k % 2 * .5, -30.4 - k * 1.4, .9);
    p.part(14, 0, -18, q => { duck(q, 0, 0, 0, 1.6); for (let k = 1; k < 5; k++) duck(q, sin(k * 1.4) * .25, 0, -k * 1.05 - .3, .85, SUN); }, (g, t) => { const u = sin(t * .22), a = t * .3; g.position.set(13 + cos(a) * 2.6, abs(sin(t * 6)) * .09, -19 + sin(a) * 2.6); g.rotation.y = -a; g.rotation.z = sin(t * 6) * .05; });
    p.part(-29.2, 0, -19, q => { q.raw(dot(2), 0, 0, 0, .34, .5, .95, '#ff9f43', { top: '#ffd27a' }); for (const s of [-1, 1]) { q.raw(dot(0), s * .28, .15, .55, .1, .13, .13, INK); q.raw(dot(0), s * .35, -.1, .1, .3, .06, .25, CORAL, { rz: s * .5 }); } q.raw(dot(0), 0, .05, -1.15, .08, .55, .4, CORAL); q.raw(dot(0), 0, .55, 0, .06, .3, .4, CORAL); }, (g, t) => { const u = t * .55 % 2, w = mn(u, 1); g.position.set(-29.2, u < 1 ? sin(u * PI) * 2.6 - .5 : -1.4, -17.9 - w * 3); g.rotation.x = (w - .5) * 2.2; g.rotation.y = PI; });
    p.part(-25, .1, -30.6, q => swan(q, SUN), (g, t) => { g.position.set(-24.8, .08 + sin(t * 1.5) * .07, -20.4); g.rotation.set(sin(t * 1.2) * .03, PI / 2 + sin(t * .4) * .06, sin(t * 1.7) * .05); });
  }));

  // ===== [2,2] cối xay gió khổng lồ
  manh.push(M(2, 2, p => {
    const x = 46, z = -32; p.cyl(x, 0, z, 6.8, .5, '#cfc6b8', { seg: 20 }); p.cyl(x, .4, z, 5.9, 4, '#e8d3b0', { seg: 12, r2: 5.3 }); p.post(x, z, 7); p.solid(x, z, 9.8, 9.8);
    for (let r = 0; r < 4; r++) for (let k = 0; k < 9; k++) { const a = .35 + k * .3 + r % 2 * .15, R = 5.92 - r * .14; if (abs(a - PI / 2) > .22 || r > 3) p.box(x + cos(a) * R, .7 + r * .92, z + sin(a) * R, 1.2, .55, .12, ['#d9bf95', '#f2e2c4', '#cfae80'][(r + k) % 3], { ry: PI / 2 - a }); }
    p.cyl(x, 4.4, z, 5.2, 12.6, CREAM, { seg: 12, r2: 3.5 }); for (const [y, c] of [[8, CORAL], [12.4, CORAL]]) p.cyl(x, y, z, 5.32 - (y - 4.4) * .135, .5, c, { seg: 12 });
    p.cyl(x, 4.3, z, 7.3, .3, WOOD, { seg: 16 }); for (let k = 0; k < 16; k++) { const a = k * PI / 8, b = a + PI / 8; p.box(x + cos(a) * 7, 4.6, z + sin(a) * 7, .16, 1, .16, '#ffffff'); tube(p, [[x + cos(a) * 7, 5.5, z + sin(a) * 7], [x + cos(b) * 7, 5.5, z + sin(b) * 7]], .08, .08, '#ffffff', 1, 4); } for (let k = 0; k < 8; k++) { const a = k * PI / 4 + .2; tube(p, [[x + cos(a) * 5.6, 2.6, z + sin(a) * 5.6], [x + cos(a) * 7, 4.3, z + sin(a) * 7]], .14, .14, DARK, 1, 4); }
    p.cyl(x, 17, z, 4, .5, '#8a4b3c', { seg: 12 }); p.ball(x, 17.4, z, 3.9, '#d9483b', { seg: 14, sy: .85, sz: 1.1 }); orb(p, x, 20.8, z, .4, SUN); pole(p, x, 20.8, z, .08, 1.6, '#5b6478'); p.box(x + .6, 21.8, z, 1.4, .5, .07, SUN);
    p.door(x, .5, z + 5.9, 2, 3, '#4a93d9'); for (const [a, y] of [[-1.7, 6], [1.7, 6], [0, 9.6], [0, 13.4]]) p.window(x + a, y, z + 5.05 - (y - 4.4) * .13, 1.2, 1.5, a * .12); bien(p, 40.4, -19, '🌬️ Cối Xay Gió', 4.2, .15);
    p.cyl(x, 17.6, z + 3.6, .5, 1.7, DARK, { seg: 8, rx: PI / 2 });
    p.part(x, 17.6, z + 5.4, q => { q.ball(0, 0, .1, .9, SUN, { seg: 10 }); for (let k = 0; k < 4; k++) { const a = k * PI / 2 + .4, S = sin(a), Q = cos(a), at = (u, v, w, h, d, c, e = 0) => q.box(S * v + Q * u - S * h / 2 * 0, Q * v - S * u, e, w, h, d, c, { rz: -a }); at(0, .4, .34, 12, .26, WOOD); for (let i = 0; i < 9; i++) at(1.05, 2.6 + i * 1.1, 1.9, .1, .12, WOOD2); for (const u of [.25, 1.1, 1.95]) at(u, 2.6, .1, 8.9, .12, WOOD2); at(1.1, 2.7, 1.75, 8.7, .05, [CORAL, '#fff6e2', SUN, '#fff6e2'][k], -.1); } }, (g, t) => { g.rotation.z = -t * .55; });
    // guốc gỗ khổng lồ, bao bột, xe đẩy
    for (const s of [-1, 1]) { p.at(57 + s * 1.15, 0, -24, .15 * s, q => { q.raw(dot(2), 0, .7, .4, .9, .85, 1.9, SUN); q.raw(dot(2), 0, 1.15, -.55, .72, .6, 1, DARK); orb(q, 0, .95, 2, .42, SUN, { rx: -.5, sz: 1.3 }); q.raw(dot(1), 0, 1.3, 1, .35, .15, .35, CORAL); }); } p.solid(57, -23.6, 4.4, 4.2);
    for (const [a, b, y] of [[35.2, -30, 0], [36.8, -29.4, 0], [35.9, -30.4, 1.1]]) { orb(p, a, y + .65, b, .8, '#f0dcb4', { sy: .85, k: 2 }); cone(p, a, y + 1.2, b, .3, .4, '#e2c48e', { seg: 6 }); p.box(a, y + 1.25, b, .3, .12, .3, CORAL); } p.post(36, -29.8, 1.6);
    [CORAL, SUN, PINK, '#ffffff', LILAC].forEach((c, k) => { tulips(p, 50, 63.5, -13.4 + k * 1.7, c); }); [LILAC, '#ff9f43'].forEach((c, k) => tulips(p, 26, 34, -12.6 + k * 1.7, c)); for (const [a, b] of [[63, -36], [28, -38]]) poplar(p, a, b, 1.5);
    green(p, 2, 2, [poplar, cherry], 5, 20); p.bench(39.6, -24, .6); lantern(p, 50.4, -20); lantern(p, 38, -10.6); dan(p, 56, 1.6, -11, 7, { c: [SKY, '#ffffff', PINK], sp: 13, s: .38, fly: luon(7, .5) });
  }));

  // ===== [0,3] cầu đá cong, guồng nước, chỗ trống C
  manh.push(M(0, 3, p => {
    // cầu: mặt cầu phẳng sát đất, hai thành đá uốn cong, vòm in xuống nước
    const x0 = -59, x1 = -44, cx = (x0 + x1) / 2, L = x1 - x0; p.box(cx, .03, 16, L, .09, 5.6, '#97919a', { flat: 1 }); for (let k = 0; k < 13; k++) for (let r = 0; r < 4; r++) p.raw(tile(), x0 + L * (k + .5) / 13, .15, 13.9 + r * 1.4, L / 13 - .06, 1, 1.34, ['#cdc7c4', '#bdb8ba', '#d9d2c9'][(k * 2 + r) % 3], { flat: 1 });
    for (const [s, hz, h] of [[1, 19.05, .75], [-1, 12.95, 1.25]]) { const top = u => .55 + h * sin(u * PI);
      for (let k = 0; k < 15; k++) { const u = (k + .5) / 15, x = x0 + L * u, y = top(u), sl = Math.atan(h * PI / L * cos(u * PI)); p.box(x, 0, hz, L / 15 + .02, y, .7, ['#b9b3b6', '#c9c2bd', '#aaa6b0'][k % 3]); p.box(x, y - .06, hz, L / 15 + .08, .22, 1, '#e3dacb', { rz: sl }); }
      for (const v of [.26, .74]) { const x = x0 + L * v; p.box(x, 0, hz, .9, top(v) + .75, 1.05, '#d3cabd'); cone(p, x, top(v) + .75, hz, .75, .5, CORAL, { seg: 4, ry: PI / 4 }); }
      p.raw(mem('vom', T => new T.CircleGeometry(1, 14, 0, PI)), cx, .06, hz + .37, 2.7, 1.05 + (s < 0 ? .3 : 0), 1, '#35698f', { flat: 1 }); for (let k = 0; k < 9; k++) { const a = PI * (k + .5) / 9; p.box(cx + cos(a) * 2.85, .06 + sin(a) * 1.08 - .16, hz + .4, .7, .34, .12, k % 2 ? '#efe5d3' : '#d6c9b4', { rz: a - PI / 2 }); } p.solid(cx, hz, L, .9); }
    flat(p, cx, 20.6, 2.6, .9, '#2f7fae', .068, 12); for (const x of [x0 - .2, x1 + .2]) for (const z of [12.6, 19.4]) lantern(p, x, z); bien(p, -40.5, 21, '🌉 Cầu Đá', 3, .2);
    // nhà guồng nước
    p.at(-45, 0, 33, 0, q => { q.box(0, 0, 0, 5.6, .5, 6, '#a9a4ae'); q.box(0, 0, 0, 5.2, 4.2, 5.6, '#ffe8c2'); q.solid(.2, 0, 6.2, 6.6); for (const a of [-2.5, 0, 2.5]) q.box(a, .4, 2.82, .24, 3.8, .12, WOOD); q.box(0, 2.5, 2.83, 5.2, .22, .12, WOOD); q.roof(0, 4.1, 0, 7, 2.8, 6.8, '#4a93d9'); q.door(1.2, .3, 2.84, 1.5, 2.3, CORAL); q.window(-1.3, .95, 2.84, 1.2, 1.1); q.raw(mem('lo', T => new T.CircleGeometry(1, 10)), 0, 5.2, 3.43, .55, .55, 1, '#8fd9ff', { flat: 1 }); q.box(1.8, 4.6, -1.4, .9, 2.6, .9, '#c98a7a'); q.solid(-3.7, 0, 2.6, 6); });
    p.part(-49.4, 2.1, 33, q => { for (const s of [-1, 1]) for (let k = 0; k < 12; k++) { const a = k * PI / 6; q.box(s * .7, sin(a) * 2.6 - .13, cos(a) * 2.6, .16, .28, 1.5, WOOD, { rx: PI / 2 - a }); if (k < 6) q.box(s * .7, -sin(a) * 0, 0, .14, .01, .01, WOOD); } for (let k = 0; k < 6; k++) { const a = k * PI / 3; for (const s of [-1, 1]) tube(q, [[s * .7, 0, 0], [s * .7, sin(a) * 2.6, cos(a) * 2.6]], .1, .1, WOOD2, 1, 4); } for (let k = 0; k < 12; k++) { const a = k * PI / 6; q.box(0, sin(a) * 2.75 - .4, cos(a) * 2.75, 1.5, .8, .12, WOOD2, { rx: PI / 2 - a + PI / 2 }); } q.cyl(-1.1, 0, 0, .22, 2.2, DARK, { seg: 6, rz: -PI / 2 }); }, (g, t) => { g.rotation.x = t * .7; });
    // rái cá nằm ngửa ôm vỏ sò
    p.part(-52, .15, 7, q => { q.raw(dot(2), 0, .1, 0, .55, .42, 1.35, '#8a5f3e'); q.raw(dot(1), 0, .36, .1, .36, .25, .9, '#e2c29a'); orb(q, 0, .45, 1.45, .48, '#8a5f3e'); orb(q, 0, .72, 1.6, .24, '#e2c29a', { sy: .7 }); for (const s of [-1, 1]) { orb(q, s * .42, .55, 1.4, .13, '#8a5f3e', { k: 1 }); q.raw(dot(0), s * .2, .86, 1.36, .07, .06, .07, INK); orb(q, s * .3, .5, .5, .16, '#8a5f3e', { k: 1, sz: 1.5 }); orb(q, s * .3, .35, -1.25, .2, '#8a5f3e', { k: 1 }); } orb(q, 0, .9, 1.66, .08, INK); orb(q, 0, .72, .55, .26, PINK, { sy: .6 }); }, (g, t) => { g.position.set(-52.3 + sin(t * .3) * .8, .1 + sin(t * 1.6) * .06, 6 + sin(t * .21) * 2.4); g.rotation.y = sin(t * .25) * .6; g.rotation.z = sin(t * 1.3) * .1; });
    for (const [x, z] of [[-47.4, 4], [-56.8, 26], [-47.6, 24.4], [-57.6, 4], [-51.6, 40]]) reed(p, x, z, 1.05); stones(p, -46.6, 9, 4, 1.4); [[-63.6, 3], [-64, 10], [-61.4, -.6 + 1.6]].forEach(([x, z], k) => pine(p, x, z, 1.2, k)); green(p, 0, 3, [willow, round, cherry], 5, 24); p.bench(-38, 23.4, .4); lantern(p, -35, 20.4); lantern(p, -64.4, 38);
  }));

  // ===== [1,3] quán nước dưa hấu, đồng hồ hoa
  manh.push(M(1, 3, p => {
    // quán: nửa quả dưa hấu
    p.at(-15, 0, 26, 0, q => { q.raw(mem('dua', T => new T.SphereGeometry(1, 18, 7, 0, 2 * PI, 0, PI / 2)), 0, 1.9, -.4, 3.6, 3, 3, '#4fae4f', { top: '#8ed85f' }); for (let k = 0; k < 7; k++) { const a = .1 + k * .5; tube(q, [0, .25, .5, .75, 1].map(v => { const h = v * PI / 2 * .96; return [cos(a) * cos(h) * 3.63, 1.9 + sin(h) * 3.04, -.4 + sin(a) * cos(h) * 3.03]; }), .16, .08, '#2f8a43', 6, 4); } q.cyl(0, 0, -.4, 3.1, 1.95, CREAM, { seg: 18 }); q.cyl(0, 1.75, -.4, 3.75, .22, '#ff6f7d', { seg: 18 }); q.box(0, .9, 2.5, 3.4, .16, .9, WOOD2); q.box(0, 0, 2.35, 3, .9, .5, '#ff8d97'); q.box(0, 1.05, 2.2, 2.8, .72, .8, '#5b3a44', { flat: 1 }); for (const [a, c] of [[-1, SUN], [0, CORAL], [1, MINT]]) { q.cyl(a, 1.05, 2.6, .17, .45, c, { seg: 7, r2: .22 }); q.box(a + .08, 1.45, 2.6, .05, .4, .05, '#ffffff', { rz: -.3 }); } tube(q, [[0, 4.8, -.4], [.2, 5.5, -.4], [.8, 5.8, -.4]], .18, .1, '#4a8f3f', 4, 5); q.solid(0, 0, 7, 6); });
    p.sign(-15, 3.3, 28.5, '🍉 Nước Mát', { w: 3.6, h: .95, frame: '#2f8a43', rx: 0 });
    for (const [x, z, c] of [[-19, 34.4, CORAL], [-11.4, 34.8, SKY]]) { pole(p, x, 0, z, .1, 3, CREAM); p.cyl(x, 2.7, z, 1.55, .7, c, { seg: 8, r2: .1 }); p.cyl(x, .85, z, .85, .12, WOOD2, { seg: 10 }); p.post(x, z, .95); for (let k = 0; k < 3; k++) { const a = k * 2.1 + .5; p.cyl(x + cos(a) * 1.4, 0, z + sin(a) * 1.4, .32, .5, SUN, { seg: 7 }); } }
    // đồng hồ hoa nghiêng về nam
    const cx = 15, cz = 24, tilt = .72, R = 5.2, at = (r, a, h = 0) => { const u = r * sin(a), v = r * cos(a); return [cx + u, 3.1 + v * sin(tilt) + h * cos(tilt), cz - v * cos(tilt) + h * sin(tilt)]; };
    p.raw(mem('matdh', T => new T.CylinderGeometry(1, 1, .5, 28)), ...at(0, 0, -.35), R + .5, 1, R + .5, '#cfc6b8', { rx: tilt }); p.raw(mem('matdh', 0), ...at(0, 0, -.2), R, 1, R, '#6dbf58', { rx: tilt }); p.raw(mem('matdh', 0), ...at(0, 0, -.15), 3.1, 1, 3.1, '#9adf7c', { rx: tilt });
    for (let k = 0; k < 40; k++) { const q = at(R - .25, k * PI / 20, .2); p.raw(dot(0), ...q, .3, .26, .3, TU[k % 2 ? 3 : 2], { ry: k }); } for (let k = 0; k < 12; k++) { const a = k * PI / 6; for (let i = 0; i < 5; i++) { const q = at(4.15, a, .2); p.raw(dot(0), q[0] + cos(i * 1.257) * .32, q[1] + sin(i * 1.257) * .24, q[2] - sin(i * 1.257) * .24, .23, .23, .23, k % 3 ? SUN : CORAL); } p.raw(dot(0), ...at(4.15, a, .35), .18, .18, .18, k % 3 ? '#ff9f43' : '#ffffff'); }
    p.raw(dot(2), cx, -.2, cz - 4.1, 5.9, 6, 3.3, '#74c561', { top: '#a5e07f' }); p.box(cx, 0, cz - 1, 8, 2, 2.6, '#6dbf58'); p.solid(cx, cz - 1.6, 10.6, 10.6); for (const [a, b] of [[-3, -6.6], [0, -7.2], [3, -6.6]]) bush(p, cx + a, cz + b, .9, '#ff8fbc', '#ffd3e4'); for (let k = 0; k < 9; k++) bush(p, cx - 4.8 + k * 1.2, cz + 4.4, .62, k % 2 ? '#ff8fbc' : '#5bbf50', k % 2 ? '#ffd3e4' : '#a0e078');
    const kim = (r, w, c, sp, h) => { const q0 = at(0, 0, h); p.part(...q0, q => { q.raw(dot(1), 0, 0, 0, .4, .2, .4, SUN, { rx: tilt }); const T = q.T, M4 = q.M; q.M = new T.Matrix4().makeRotationX(tilt - PI / 2 + PI / 2); q.box(0, -.06, -r / 2, w, .14, r, c); q.raw(dot(0), 0, 0, -r, w * 1.3, .12, .6, c); q.M = M4; }, (g, t) => { const T = T3(), ax = g._ax || (g._ax = new T.Vector3(0, cos(tilt), sin(tilt))); g.quaternion.setFromAxisAngle(ax, -t * sp); }); }; kim(3.4, .34, INK, .35, .3); kim(2.2, .5, CORAL, .04, .2);
    // bảng bản đồ hồ
    p.at(-15, 0, 10, 0, q => { for (const s of [-1, 1]) q.box(s * 1.9, 0, 0, .26, 3.2, .26, WOOD); q.box(0, .9, 0, 3.7, 2, .16, CREAM); q.roof(0, 3.1, 0, 1.3, .8, 4.6, CORAL, { ry: PI / 2 }); q.raw(mem('lo2', T => new T.CircleGeometry(1, 16)), -.4, 2, .1, 1, .65, 1, SKY, { flat: 1 }); q.raw(mem('lo2', 0), -.35, 1.95, .12, .25, .2, 1, '#7ed36a', { flat: 1 }); q.box(-.6, 2.5, .1, .3, .3, .03, '#ffffff'); q.box(1.2, 1.5, .1, .16, .7, .03, CORAL); q.box(1.2, 1.9, .11, .8, .1, .03, SUN); q.solid(0, 0, 4.2, .6); });
    green(p, 1, 3, [round, cherry, poplar], 5, 24); lantern(p, -9, 18); lantern(p, 9.2, 33.6);
  }));

  // ===== [2,3] bãi cắm hoa tu líp, chong chóng khổng lồ
  manh.push(M(2, 3, p => {
    for (let r = 0; r < 10; r++) { const z = 9.4 + r * 2.1, w = 1.5 * sin(r * .6); tulips(p, 25.5 + abs(w), 40.6, z, TU[r % 7]); tulips(p, 47.4, 62.5 - abs(w), z, TU[(r + 3) % 7]); }
    // cổng hoa trên lối
    for (const s of [-1, 1]) { pole(p, 44 + s * 3, 0, 7, .16, 3, '#ffffff'); p.post(44 + s * 3, 7, .3); } for (let k = 0; k <= 12; k++) { const a = PI * k / 12; orb(p, 44 + cos(a) * 3, 3 + sin(a) * 2.2, 7, .5, k % 3 === 1 ? '#ffffff' : k % 3 ? PINK : '#5bbf50', { k: 1 }); }
    // xe hoa
    p.at(33.5, 0, 34, .15, q => { q.box(0, .8, 0, 3.4, .7, 1.7, SKY); for (const s of [-1, 1]) { q.ring(s * .9, .62, .95, .55, .1, DARK, { seg: 12 }); q.box(s * 1.6, 1.4, 0, .1, 1.7, .1, CREAM); } q.awning(0, 3.05, -.9, 3.8, 1.9, CORAL, CREAM); for (let k = 0; k < 14; k++) q.raw(dot(1), -1.4 + k % 7 * .47, 1.75 + k % 3 * .12, -.4 + (k / 7 | 0) * .75, .3, .3, .3, TU[k % 7]); q.solid(0, 0, 3.6, 2); });
    // chong chóng
    pole(p, 58, 0, 34, .22, 7.2, CREAM, { seg: 8 }); p.post(58, 34, .5); for (let k = 0; k < 6; k++) p.cyl(58, .4 + k * 1.1, 34, .24, .35, CORAL, { seg: 8 });
    p.part(58, 7.4, 34.5, q => { mats.db2 = mats.db2 || new (T3().MeshLambertMaterial)({ vertexColors: true, side: 2 }); for (let k = 0; k < 8; k++) { const a = k * PI / 4, c = RAIN[k % 7]; skin(q, (u, v) => { const r = 3.6 * u, b = a + v * .78 * (1 - .15 * u); return [cos(b) * r, sin(b) * r, .7 * sin(v * PI * .5) * sin(u * PI) + .05]; }, 4, 3, c, { flat: 1 }); } q.ball(0, 0, .35, .42, SUN, { seg: 8 }); q.mesh = function () { const g = C.Paint.prototype.mesh.call(this); g.children[0].material = mats.db2; return g; }; }, (g, t) => { g.rotation.z = -t * 1.1; });
    p.bench(39, 34.2, PI * .9); bien(p, 29, 5.6 - 1.2, '🌷 Bãi Hoa', 3.2); lantern(p, 48, 36.6); lantern(p, 25, 34.6); green(p, 2, 3, [cherry, poplar], 5, 16);
    dan(p, 33, 1.9, 19, 8, { c: [SUN, SKY, '#ffffff', LILAC], sp: 13, s: .4, fly: luon(8, .5) }); dan(p, 55, 1.9, 19, 8, { c: [PINK, CORAL, '#ffffff'], sp: 13, s: .4, fly: luon(8, .5) });
  }));

  // ===== [0,4] ao và đập hải ly, cầu thân cây
  const log = (p, x, y, z, r, L, ry, rz = 0, c = '#9a6538') => { p.at(x, y, z, ry, q => { q.cyl(-L / 2 * cos(rz), -L / 2 * sin(rz), 0, r, L, c, { rz: rz - PI / 2, seg: 6, open: true }); if (r > .15) for (const e of [-1, 1]) q.raw(mem('cap6', T => new T.CircleGeometry(1, 6).rotateX(-PI / 2)), e * L / 2 * cos(rz), e * L / 2 * sin(rz), 0, r, 1, r, '#f0cf98', { rz: rz - e * PI / 2, flat: 1 }); }); };
  manh.push(M(0, 4, p => {
    // đập: đống thân cây đan nhau, cao dần ở giữa
    for (let k = 0; k < 30; k++) { const u = (k + .5) / 30, x = -57.5 + u * 16, h = .35 + 1.5 * sin(u * PI) * (.55 + rnd(k) * .5); log(p, x, h * (.4 + rnd(k + 4) * .6), 65 + (rnd(k + 2) - .5) * 1.8, .2 + rnd(k + 7) * .16, 2.6 + rnd(k + 1) * 1.6, (rnd(k + 5) - .5) * 1.1, (rnd(k + 6) - .5) * .5, ['#9a6538', '#b07a48', '#85552f'][k % 3]); } for (let k = 0; k < 7; k++) p.raw(dot(1), -56 + k * 2.2, .3, 65.4, 1.1, .7, .9, '#8f7350'); for (let k = 0; k < 6; k++) { const x = -55 + k * 2.4; p.raw(dot(0), x, .55 + 1.15 * sin((x + 57.5) / 16 * PI), 65.3, .12, .5, .3, LEAF, { rz: k - 2 }); } p.solid(-49.5, 65, 17, 2.4);
    for (let k = 0; k < 5; k++) flat(p, -53 + k * 1.2, 67 + k % 2 * .4, .7, .35, '#ffffff', .075, 8);
    // nhà vòm bằng cành cây giữa ao, có cửa tròn và ống khói nhỏ
    p.raw(dot(2), -52, .2, 54.4, 3.5, 3, 3.1, '#8a6240', { top: '#a87b50' }); for (let k = 0; k < 26; k++) { const a = k * 2.4, h = .15 + (k % 5) * .28, r = cos(h) * 3.3; log(p, -52 + cos(a) * r, .2 + sin(h) * 2.9, 54.4 + sin(a) * r * .9, .13, 2.2, -a + PI / 2 + .3, .5, ['#b07a48', '#9a6538', '#c49560'][k % 3]); } p.raw(mem('lo2', T => new T.CircleGeometry(1, 16)), -52, 1.1, 57.62, .95, .95, 1, '#4a3226', { flat: 1 }); p.cyl(-52, 1.1, 55.8, 1.05, 1.8, '#9a6e46', { seg: 10, open: true, rx: PI / 2 }); p.ring(-52, 1.1, 57.6, 1, .15, SUN, { seg: 12 }); pole(p, -51, 2.6, 53.8, .3, 1.2, CORAL, { seg: 7 }); p.box(-53.4, 2.9, 54.4, .08, 1.4, .08, DARK); p.box(-53, 3.8, 54.4, .8, .45, .05, SUN);
    // đài ngắm: sàn gỗ, biển, ống nhòm
    plank(p, -38.6, -32.6, 53, 58.6, 'x'); bien(p, -36.6, 51.6, '🦫 Đập Hải Ly', 4); pole(p, -38, 0, 57.6, .14, 1.3, '#5b6478'); p.cyl(-37.4, 1.28, 57.6, .22, 1.3, CORAL, { rz: 1.35, seg: 8, r2: .3 }); p.post(-38, 57.6, .35);
    // gốc cây gặm nhọn, khúc gỗ xếp
    for (const [x, z] of [[-37, 63], [-34.6, 66], [-38.4, 48.4], [-24.6, 66.5]]) { p.cyl(x, 0, z, .5, .55, '#9a6538', { seg: 8, r2: .42 }); cone(p, x, .55, z, .42, .55, '#f0cf98', { seg: 8 }); p.post(x, z, .5); } for (const [a, y] of [[0, .35], [.75, .35], [.38, .98]]) log(p, -25, y, 47 + a, .36, 3, .2); p.post(-25, 47.4, 1.4);
    // cầu thân cây
    plank(p, -61, -46.4, 73.4, 78.6, 'x', '#c08a52', '#a5713f'); for (const z of [73.2, 78.8]) { log(p, -52.9, .35, z, .34, 13.2, 0, 0); p.solid(-52.9, z, 13, .5); for (const x of [-59, -47.2]) { pole(p, x, 0, z, .22, 1.7, DARK); orb(p, x, 1.8, z, .3, SUN, { k: 1 }); } }
    p.bench(-61.7, 46.9, .7); pole(p, -58.6, 0, 45.4, .14, 1.3, '#5b6478'); p.cyl(-58.9, 1.28, 45, .22, 1.3, SKY, { rx: 1.35, ry: .7, seg: 8, r2: .3 }); p.post(-58.6, 45.4, .35);      // chỗ ngắm nhà hải ly, cuối lối bờ tây
    beaver(p, -43.4, 0, 61.4, 1, 0); p.post(-43.4, 61.4, .7);
    p.part(-46.5, .05, 57, q => { q.raw(dot(1), 0, .25, 0, .5, .34, .9, '#a06a3e'); orb(q, 0, .55, .95, .42, '#a06a3e', { k: 2 }); eyes(q, 0, .68, 1.3, .16, .06); orb(q, 0, .55, 1.36, .09, INK, { k: 0 }); for (const s of [-1, 1]) orb(q, s * .3, .88, .85, .12, '#8a5630', { k: 1 }); q.cyl(-1, .42, 1.42, .12, 2, '#c49560', { rz: -PI / 2, seg: 5 }); q.raw(dot(0), 1.1, .5, 1.42, .3, .15, .25, LEAF); q.raw(dot(1), 0, .16, -1.25, .36, .08, .62, '#6b4a35'); }, (g, t) => { const a = t * .32; g.position.set(-44.4 + cos(a) * 2.4, .05 + sin(t * 2) * .05, 56 + sin(a) * 4); g.rotation.y = -a; });
    p.part(-49.4, 1.75, 65, q => { beaver(q, 0, 0, 0, 1, 1); q.cyl(.55, .95, .45, .1, 1.5, '#c49560', { seg: 5, rz: -.5 }); q.raw(dot(1), 0, .3, -.95, .4, .1, .75, '#6b4a35', { rx: .3 }); }, (g, t) => { const b = mx(0, sin(t * 2.2)); g.position.y = 1.75 + b * .3; g.rotation.y = sin(t * .5) * .5; g.rotation.z = sin(t * 4.4) * .04; });
    for (const [x, z] of [[-39.6, 60.6], [-56.4, 48.6], [-46.8, 47.4], [-57.8, 82], [-47.4, 82]]) reed(p, x, z, 1.1); lily(p, -45, 50.6, .9, PINK); lily(p, -43, 52.4, .7); [[-65, 43]].forEach(([x, z], k) => pine(p, x, z, .95, k)); green(p, 0, 4, [pine, willow, round], 7, 18);
  }));

  // ===== [1,4] nhà trên cây, suối phun chú ếch
  manh.push(M(1, 4, p => {
    // nhà trên cây
    const x = -15, z = 58; tube(p, [[x, 0, z], [x + .3, 2.4, z], [x - .1, 4.6, z], [x, 7.4, z]], 1.25, .7, '#9a6538', 7, 9, { up: 1 }); for (let k = 0; k < 5; k++) { const a = k * 1.257 + .3; tube(p, [[x + cos(a) * .7, .9, z + sin(a) * .7], [x + cos(a) * 1.6, .2, z + sin(a) * 1.6], [x + cos(a) * 2.3, -.1, z + sin(a) * 2.3]], .42, .12, '#9a6538', 3, 5); } p.post(x, z, 1.9); p.solid(x, z, 3.2, 3);
    p.cyl(x, 4.2, z, 3, .28, WOOD2, { seg: 10 }); for (let k = 0; k < 10; k++) { const a = k * PI / 5; p.box(x + cos(a) * 2.8, 4.4, z + sin(a) * 2.8, .13, .8, .13, CREAM); } p.ring(x, 5.2, z, 2.8, .07, CREAM, { rx: PI / 2, seg: 10 });
    p.box(x + .3, 4.45, z + .5, 3, 2.3, 2.4, SKY); p.roof(x + .3, 6.7, z + .5, 3.9, 1.7, 3.3, CORAL); p.window(x - .4, 5, z + 1.72, .9, 1); p.door(x + 1, 4.5, z + 1.7, .8, 1.6, SUN); for (const [a, b, c, r] of [[0, 9.4, -.6, 2.7], [2, 8.3, -1.2, 2], [-2.1, 8.5, -.9, 2.1], [0, 8, -2.4, 2], [-2.8, 6.6, -1.4, 1.4], [2.8, 6.4, -1.5, 1.3]]) p.raw(dot(2), x + a, b, z + c, r, r * .85, r, '#57b84a', { top: '#a3e57a' });
    for (const s of [-.4, .4]) tube(p, [[x + 1.6 + s, 0, z + 4.2], [x + 1.6 + s, 4.4, z + 2.9]], .08, .08, DARK, 1, 4); for (let k = 0; k < 7; k++) p.box(x + 1.6, .4 + k * .6, z + 4.1 - k * .18, .9, .1, .12, WOOD2);
    tube(p, [[x - 2.6, 4.6, z + .8], [x - 3.6, 3.6, z + 1.6], [x - 3.6, 1.8, z + 3], [x - 3.6, .6, z + 4.6], [x - 3.6, .35, z + 5.6]], .55, .55, SUN, 8, 6); p.solid(x - 3.4, z + 3.4, 1.4, 4.6);
    p.part(x + 4.2, 6.6, z - 1, q => { for (const s of [-.6, .6]) pole(q, s, -5.4, 0, .04, 5.4, '#f3e3c0', { seg: 3 }); q.ring(0, -5.6, 0, .68, .22, INK, { seg: 10, rx: PI / 2 }); q.ring(0, -5.5, 0, .68, .1, SUN, { seg: 10, rx: PI / 2 }); }, (g, t) => { g.rotation.x = sin(t * 1.4) * .28; }); tube(p, [[x + .4, 6.4, z - 1.2], [x + 2.6, 6.9, z - 1.1], [x + 5, 6.6, z - 1]], .34, .2, '#9a6538', 4, 6);
    // đài phun nước chú ếch
    const a = 15, b = 53; p.cyl(a, 0, b, 4, .8, '#d9d2c9', { seg: 20 }); p.cyl(a, .5, b, 3.6, .34, '#5fcbe8', { seg: 20, flat: 1 }); p.ring(a, .8, b, 3.8, .24, '#efe6d6', { rx: PI / 2, seg: 20 }); p.post(a, b, 4.1); p.cyl(a, .8, b, 1.5, .7, '#a7aec0', { seg: 9, r2: 1.2 }); frog(p, a, 1.4, b, 3.1); p.cyl(a, 3.3, b, .7, .3, SUN, { seg: 8, r2: .85 }); for (let k = 0; k < 5; k++) { const c = k * 1.257 + .5; lily(p, a + cos(c) * 2.6, b + sin(c) * 2.6, .01); p.raw(mem('pad', T => new T.CircleGeometry(1, 11, .35, 5.6).rotateX(-PI / 2)), a + cos(c) * 2.7, .88, b + sin(c) * 2.7, .55, 1, .55, '#4fb457', { flat: 1 }); lotus(p, a + cos(c) * 2.7, .86, b + sin(c) * 2.7, .3, PINK); }
    p.part(a, 3.4, b, q => { for (let k = 0; k < 8; k++) { const c = k * PI / 4; for (let i = 0; i < 7; i++) { const u = i / 6, r = .3 + u * 2.2, y = 2.2 * 4 * u * (.62 - u * .78) + .4; q.raw(nu(), cos(c) * r, y, sin(c) * r, .17, .24, .17, u > .7 ? '#ffffff' : '#a5e6fa'); } } orb(q, 0, 1.2, 0, .4, '#d8f6ff', { k: 1, sy: 1.8 }); }, (g, t) => { g.scale.set(1 + sin(t * 3) * .05, 1 + sin(t * 4.2) * .14, 1 + sin(t * 3) * .05); g.rotation.y = t * .8; });
    p.bench(19.6, 60.4 - 14, 0); p.bench(10.6, 47, .5); green(p, 1, 4, [round, cherry, willow], 7, 26); lantern(p, -9, 50); lantern(p, 9.4, 63); bien(p, -10.4, 66.4, '🌳 Nhà Trên Cây', 4);
  }));

  // ===== [2,4] bình tưới khổng lồ và hoa khổng lồ
  manh.push(M(2, 4, p => {
    const x = 55, z = 52, B = '#4fb3d9'; p.cyl(x, 0, z, 4.6, .4, '#cfc6b8', { seg: 20 }); p.cyl(x, .3, z, 3.9, 6.6, B, { seg: 18, r2: 3.3, top: '#8fd8ef' }); for (const y of [.5, 3.3, 6.5]) p.cyl(x, y, z, 4.02 - y * .09, .42, SUN, { seg: 18 }); p.cyl(x, 6.8, z, 3.2, .2, '#2d7fa6', { seg: 18, flat: 1 }); p.post(x, z, 4.7); p.solid(x, z, 6.4, 6.4);
    tube(p, [[x - 2.4, 1.8, z], [x - 5.4, 4.2, z], [x - 7.6, 7.4, z]], .95, .55, B, 8, 9, { up: 1 }); p.cyl(x - 7.4, 7.1, z, .6, 1.3, SUN, { seg: 12, r2: 1.7, rz: .95 }); p.raw(mem('lo2', T => new T.CircleGeometry(1, 16)), x - 8.5, 7.9, z, 1.6, 1.6, 1, '#fff0b8', { flat: 1, ry: -PI / 2 - .0, rx: 0 });
    tube(p, [[x + 3, 1.6, z], [x + 5.8, 3.4, z], [x + 5.4, 6.6, z], [x + 2.9, 6.4, z]], .42, .42, CORAL, 10, 7, { up: 1 }); tube(p, [[x - 2.8, 6.8, z], [x - 1.4, 9.4, z], [x + 1.4, 9.4, z], [x + 2.8, 6.8, z]], .38, .38, CORAL, 10, 7, { up: 1 }); p.at(x, 3.5, z, 0, q => { for (const s of [-1, 1]) { q.ball(s * 1.05, 1.1, 3.4, .42, INK, { seg: 9 }); q.raw(dot(0), s * 1.05 + .14, 1.28, 3.8, .13, .13, .1, '#ffffff'); orb(q, s * 1.9, .35, 3.2, .4, '#ff9fb2', { sz: .35 }); } for (let k = 0; k < 7; k++) { const a = PI * (1.2 + k * .1); q.box(cos(a) * .7, .75 + sin(a) * .6, 3.62, .22, .12, .1, INK, { rz: a + PI / 2 }); } });
    // luống hoa khổng lồ dưới vòi
    const FX = [[42.4, 50, 5.4, PINK, 6], [45.8, 48.4, 6.6, SUN, 9], [43.6, 55, 4, '#ffffff', 7], [47.6, 56, 3.2, LILAC, 6]]; p.raw(dot(2), 45.2, 0, 52, 5.2, .5, 6, '#a77a4f'); p.solid(45.2, 52, 8, 9.4); GI(); function GI() { for (const [a, b, h, c, n] of FX) { tube(p, [[a, 0, b], [a + .4, h * .5, b], [a, h, b]], .22, .15, '#4aa84e', 5, 6, { up: 1 }); for (const s of [-1, 1]) p.raw(dot(1), a + s * .9, h * .35, b, 1, .2, .42, '#5bbf50', { rz: s * .5, top: '#9adf7c' }); for (let k = 0; k < n; k++) { const t = k * 2 * PI / n; p.raw(dot(1), a + cos(t) * 1, h + sin(t) * .95, b + .1, .78, .42, .22, c, { rz: t }); } p.raw(dot(2), a, h, b + .2, .62, .62, .37, c === SUN ? '#ff9f43' : SUN); eyes(p, a, h + .1, b + .56, .2, .075); for (let i = 0; i < 3; i++) p.box(a + (i - 1) * .13, h - .22 + abs(i - 1) * .05, b + .56, .12, .05, .05, INK); } }
    for (let k = 0; k < 8; k++) bloom(p, 41.6 + rnd(k) * 7.4, 47.6 + rnd(k + 30) * 9.4, FL[k % 6], 1.7);
    p.part(x - 8.6, 7.2, z, q => { for (let k = 0; k < 7; k++) for (let i = 0; i < 7; i++) q.raw(dot(0), -i * .36 - .1, -i * .85 - rnd(k) * .8, (k - 3) * .42, .13, .3, .13, k % 2 ? '#dff8ff' : '#7bd3f2', { rz: -.35 }); }, (g, t) => { const u = t * 1.8 % 1; g.position.set(x - 8.6 - u * .36, 7.6 - u * .85, z); });
    bien(p, 36.4, 45, '🌼 Vườn Khổng Lồ', 4.6, .2); [[62, 61], [27, 46]].forEach(([a, b], k) => cherry(p, a, b, 1.3)); green(p, 2, 4, [round, poplar, cherry], 5, 26, 5000); p.bench(35.4, 61.6, PI); lantern(p, 37.6, 58.4); stones(p, 62, 46.4, 5, 1.6);
    // ốc sên to
    p.at(27, 0, 62, .5, q => { q.raw(dot(2), .2, .35, 0, .5, .4, 1.6, '#f4c98f'); orb(q, .2, .95, 1.4, .5, '#f4c98f', { sy: 1.2 }); q.cyl(-.2, 1.4, -.35, 1.15, .7, CORAL, { seg: 14, rz: -PI / 2 }); q.ring(.55, 1.4, -.35, .8, .13, CREAM, { ry: PI / 2, seg: 12 }); q.ring(.58, 1.4, -.35, .4, .12, SUN, { ry: PI / 2, seg: 10 }); eyes(q, .2, 1.05, 1.85, .2, .07); for (const s of [-1, 1]) { pole(q, .2 + s * .2, 1.4, 1.4, .05, .5, '#f4c98f', { seg: 4 }); orb(q, .2 + s * .2, 1.95, 1.4, .12, '#f4c98f', { k: 1 }); } q.post(0, 0, 1.4); });
    dan(p, 45, 6.4, 52, 6, { c: [SUN, CORAL, SKY], sp: 11, s: .5, fly: luon(5, .8) });
  }));

  // ===== [0,5] đầm sen, lối ván, hoa sen lớn
  manh.push(M(0, 5, p => {
    plank(p, -64, -26, 101.3, 106.7, 'x'); for (const z of [101.1, 106.9]) for (const [a, b] of [[-61, -52.6], [-49.4, -40.6], [-37.4, -29.4]]) rail(p, a, z, b, z, '#fff3da', 0, .75);
    // hoa sen khổng lồ và lá to
    lotus(p, -45, .3, 95.4, 3.3, '#ff8fbc'); p.raw(mem('pad', T => new T.CircleGeometry(1, 11, .35, 5.6).rotateX(-PI / 2)), -45, .12, 95.6, 4.6, 1, 3.8, '#3fa551', { flat: 1, ry: .6 }); lotus(p, -36.4, .2, 111.4, 1.9, '#ffffff'); lotus(p, -53.6, .2, 111, 1.7, PINK);
    for (let k = 0; k < 26; k++) { const x = -60 + rnd(k + 2) * 31, z = 91.6 + rnd(k * 3 + 1) * 25; if (water(x, z) < -1.4 && !onDeck(x, z, 1.4) && hyp(x + 45, z - 95.5) > 5.4) lily(p, x, z, .7 + rnd(k) * .6, k % 3 ? 0 : k % 2 ? PINK : '#ffffff'); }
    // lá sen dù cao trên cọng
    for (const [x, z, h, s] of [[-56.5, 98, 2.6, 1.5], [-33.6, 97.4, 2.3, 1.4], [-40.4, 113.4, 1.7, 1.2], [-49.6, 113.8, 1.9, 1.3]]) { tube(p, [[x, 0, z], [x + .25, h * .5, z], [x, h, z]], .1, .07, '#4aa84e', 3, 4, { up: 1 }); p.cyl(x, h - .1, z, .15, .45, '#5fc060', { seg: 11, r2: s }); p.cyl(x, h + .32, z, s * .98, .04, '#8edb84', { seg: 11, flat: 1 }); }
    frog(p, -50.6, .12, 108.8, 1.4); frog(p, -39.6, .5, 98.4, 1.1); rock(p, -39.6, .2, 98.4, .9, .5, .8, G2[0], 1);
    p.part(-42, .1, 109.6, q => { frog(q, 0, 0, 0, 1.5); q.cyl(0, 1.05, .1, .3, .22, SUN, { seg: 7 }); }, (g, t) => { const u = t * .4 % 2, d = u < 1 ? u : 2 - u, h = sm(.25, .75, d); g.position.set(-45.6 + h * 5, .12 + sin(h * PI) * 1.8, 110); const q = u < .5 ? u + 2 : u; g.rotation.y = 1.2 * (q < 1.5 ? 1 - 2 * sm(.8, 1.2, q) : 2 * sm(1.8, 2.2, q) - 1); }); lily(p, -45.6, 110, 1.3); lily(p, -40.6, 110, 1.3);
    // chuồn chuồn; cò trắng
    dan(p, -45, 2.4, 101, 8, { c: ['#bfeaff', '#d8ffe9', '#ffe1ec'], body: CORAL, sp: 24, s: .5, long: 1.7, fly: luon(12, .7, .35) });
    p.part(-33.6, 0, 113, q => { for (const s of [-.14, .14]) pole(q, s, 0, 0, .06, 1.6, '#ff9f43', { seg: 4 }); q.raw(dot(2), 0, 2, -.1, .5, .5, .95, '#ffffff', { rx: -.2 }); tube(q, [[0, 2.2, .6], [0, 2.8, 1], [0, 3.3, .75], [0, 3.8, .95]], .2, .13, '#ffffff', 6, 5); orb(q, 0, 3.9, 1.05, .24, '#ffffff', { k: 1 }); cone(q, 0, 3.86, 1.2, .09, .85, '#ff9f43', { seg: 4, rx: PI / 2 + .1 }); for (const s of [-1, 1]) q.raw(dot(0), s * .2, 3.95, 1.15, .05, .06, .05, INK); q.raw(dot(1), 0, 2, -.95, .3, .16, .5, '#5b6478', { rx: .3 }); }, (g, t) => { g.rotation.y = -.6 + sin(t * .4) * .7; g.rotation.x = mx(0, sin(t * .7)) * .22; });
    bien(p, -22.4, 97, '🪷 Đầm Sen', 3.2, .1); for (const [x, z] of [[-60.6, 95], [-61, 111], [-29, 93.6], [-44, 119], [-47, 89.8], [-57, 88.8]]) reed(p, x, z, 1.25);
    [[-64, 121], [-54, 123], [-31, 121.6], [-39.6, 87.6]].forEach(([x, z], k) => (k % 2 ? willow : round)(p, x, z, 1.15 + k % 3 * .15)); green(p, 0, 5, [willow, cherry], 3, 16);
  }));

  // ===== [1,5] liễu rủ, xích đu, vườn anh đào
  manh.push(M(1, 5, p => {
    // xích đu hoa
    p.at(-15, 0, 97, 0, q => { for (const s of [-1, 1]) { for (const b of [-1, 1]) tube(q, [[s * 2.4, 0, b * 1.1], [s * 2.2, 4.2, 0]], .15, .13, '#ffffff', 1, 5); q.post(s * 2.4, 0, 1.2); } tube(q, [[-2.7, 4.2, 0], [2.7, 4.2, 0]], .16, .16, '#ffffff', 1, 6); for (let k = 0; k < 11; k++) orb(q, -2.6 + k * .52, 4.35 + k % 2 * .14, 0, .34, [PINK, '#5bbf50', '#ffffff'][k % 3], { k: 1 }); });
    p.part(-15, 4.1, 97, q => { for (const s of [-1, 1]) pole(q, s * .95, -3.3, 0, .04, 3.3, '#c98a4b', { seg: 3 }); q.box(0, -3.4, 0, 2.2, .14, .8, WOOD2); q.box(0, -3.2, -.4, 2.2, .7, .1, WOOD2); orb(q, -.45, -2.85, 0, .4, '#c9a27e', { k: 2 }); orb(q, -.45, -2.25, .02, .36, '#c9a27e', { k: 2 }); eyes(q, -.45, -2.2, .34, .13, .05); for (const s of [-1, 1]) orb(q, -.45 + s * .27, -1.95, 0, .13, '#c9a27e', { k: 1 }); orb(q, -.45, -2.32, .34, .1, '#fff3df', { k: 1 }); }, (g, t) => { g.rotation.x = sin(t * 1.5) * .35; });
    willow(p, -14, 118.6, 1.35); willow(p, -19.6, 88, 1.15); p.bench(-10.4, 113.6, -.9); [[11, 88], [19.6, 91], [12, 97], [20, 98.6], [20.8, 111], [19, 116], [12, 122.6], [20.4, 124]].forEach(([x, z], k) => cherry(p, x, z, 1.05 + k % 3 * .18)); for (let k = 0; k < 26; k++) { const x = 9.4 + rnd(k) * 12, z = 86 + rnd(k + 50) * 38; if (path(x, z) > .3) p.raw(dot(0), x, .06, z, .22, .02, .16, k % 2 ? '#ffc4dc' : '#ffe6f0', { ry: k }); }
    // giếng ước
    p.at(15.4, 0, 119.5 - .5, 0, q => { for (let r = 0; r < 3; r++) for (let k = 0; k < 9; k++) { const a = (k + r % 2 * .5) * PI / 4.5; q.box(cos(a) * 1.15, r * .4, sin(a) * 1.15, .82, .37, .4, G2[(k + r) % 3], { ry: PI / 2 - a }); } q.cyl(0, .7, 0, 1, .1, SKY, { seg: 10, flat: 1 }); for (const s of [-1, 1]) q.box(s * 1.3, 0, 0, .2, 3, .2, WOOD); q.roof(0, 2.9, 0, 2.4, 1.2, 3.4, CORAL, { ry: PI / 2 }); tube(q, [[-1.3, 2.4, 0], [1.3, 2.4, 0]], .1, .1, DARK, 1, 5); q.cyl(0, 1.3, 0, .28, .5, SUN, { seg: 7, r2: .34 }); pole(q, 0, 1.75, 0, .04, .65, CREAM, { seg: 4 }); q.post(0, 0, 1.7); });
    bien(p, 10.4, 110.6 - 1.2, '🌸 Vườn Anh Đào', 4.2); lantern(p, -9, 103.6); lantern(p, 9.4, 100); lantern(p, -9, 122); green(p, 1, 5, [cherry], 2, 26);
    dan(p, 15, 2, 105, 6, { c: [PINK, '#ffffff', LILAC], sp: 13, s: .36, fly: luon(5, .6) });
  }));

  // ===== [2,5] đồi thả diều, giỏ dã ngoại khổng lồ, chỗ trống B
  const dieu = (p, x, y, z, c, d, gx, gz, k) => { tube(p, [[gx, .6, gz], [gx + (x - gx) * .55, y * .42, gz + (z - gz) * .5], [x, y - 2, z]], .035, .035, '#ffffff', 6, 3); p.part(x, y, z, q => { const F = (a, b, e, col) => { const n = [0, 0, 1]; face(q, [a, b, e], n, [rgb(col)]); face(q, [a, e, b], [0, 0, -1], [rgb(col)]); }; F([0, 2.4, 0], [-1.8, .4, 0], [0, .4, .25], c); F([0, 2.4, 0], [0, .4, .25], [1.8, .4, 0], d); F([-1.8, .4, 0], [0, -2.2, 0], [0, .4, .25], d); F([0, .4, .25], [0, -2.2, 0], [1.8, .4, 0], c); for (const s of [-1, 1]) q.raw(dot(0), s * .45, .75, .22, .14, .2, .06, INK); for (let i = 0; i < 6; i++) { const u = sin(i * 1.1) * .5; q.raw(dot(0), u, -2.7 - i * .7, 0, .1, .4, .06, '#ffffff'); for (const s of [-1, 1]) q.raw(dot(0), u + s * .26, -2.9 - i * .7, 0, .26, .17, .06, RAIN[(i + k) % 7], { rz: s * .3 }); } }, (g, t) => { g.position.set(x + sin(t * .7 + k) * 1.1, y + sin(t * 1.1 + k * 2) * .8, z + cos(t * .5 + k) * .4); g.rotation.z = sin(t * .9 + k) * .22; g.rotation.y = sin(t * .6 + k) * .3; }); };
  manh.push(M(2, 5, p => {
    // giỏ dã ngoại
    p.at(56, 0, 91, 0, q => { for (let r = 0; r < 5; r++) for (let k = 0; k < 12; k++) { const a = (k + r % 2 * .5) * PI / 6; q.box(cos(a) * (2.75 + r * .12), .06 + r * .7, sin(a) * (2.55 + r * .1), 1.42, .62, .4 + (k + r) % 2 * .22, (k + r) % 2 ? '#d9a35c' : '#c48a45', { ry: PI / 2 - a }); } q.cyl(0, 0, 0, 2.7, 3.4, '#b57c3c', { seg: 12 }); tube(q, [0, 1, 2, 3, 4, 5, 6].map(k => { const a = PI * k / 6; return [cos(a) * 3.2, 3.6 + sin(a) * 3.6, 0]; }), .3, .3, '#c48a45', 12, 7); q.raw(dot(1), 0, 7.3, .3, .9, .45, .3, CORAL); for (const s of [-1, 1]) q.raw(dot(1), s * 1, 7.3, .25, .75, .55, .25, CORAL, { rz: s * .4 }); q.ball(-1.5, 4.2, .4, 1.15, CORAL, { seg: 11 }); tube(q, [[-1.5, 5.2, .4], [-1.3, 5.9, .4]], .1, .07, DARK, 2, 4); q.raw(dot(1), -1, 5.6, .4, .45, .12, .25, LEAF, { rz: .4 }); tube(q, [[.2, 4.1, .9], [1.3, 4.7, .9], [2.3, 5.8, .7]], .5, .2, SUN, 6, 7); q.cyl(1, 3.4, -.8, .75, 3, '#e8b368', { seg: 9, r2: .6, rz: -.3 }); q.ball(.1, 4, -.6, 1, '#8e5fd0', { seg: 9 }); for (let k = 0; k < 9; k++) q.raw(dot(0), 2.9 * cos(.35 + k * .3), 3.4 - k % 2 * .3, 2.55 * sin(.35 + k * .3), .55, .7, .12, k % 2 ? '#ffffff' : CORAL, { ry: PI / 2 - .35 - k * .3 }); q.solid(0, 0, 7, 5.4); });
    // khăn trải, bánh
    p.at(33, 0, 93.6, .3, q => { for (let a = 0; a < 5; a++) for (let b = 0; b < 4; b++) q.box(-2 + a, .0, -1.5 + b, 1, .06, 1, (a + b) % 2 ? CORAL : '#ffffff', { flat: 1 }); q.cyl(-.8, .06, -.4, .5, .3, '#e8b368', { seg: 9 }); q.ball(-.8, .5, -.4, .18, CORAL, { seg: 6 }); q.raw(mem('dua', T => new T.SphereGeometry(1, 18, 7, 0, 2 * PI, 0, PI / 2)), .8, .06, .4, .5, .4, .35, '#ff6f7d'); q.cyl(1.2, .06, -.8, .16, .4, SKY, { seg: 6 }); });
    // hai bạn nhỏ thả diều (gấu và mèo)
    for (const [x, z, c, d, e] of [[27, 97.4, '#a8744a', SKY, 0], [29.6, 116.4, '#ffb566', PINK, 1]]) p.at(x, 0, z, .5, q => { q.cyl(0, .25, 0, .5, .95, d, { seg: 9, r2: .34 }); orb(q, 0, 1.6, 0, .55, c, { k: 2 }); eyes(q, 0, 1.68, .48, .2, .075); orb(q, 0, 1.45, .48, .17, '#fff3df', { k: 1 }); for (const s of [-1, 1]) { if (e) cone(q, s * .32, 1.95, 0, .2, .4, c, { seg: 4, rz: -s * .2 }); else orb(q, s * .4, 2.02, 0, .18, c, { k: 1 }); orb(q, s * .2, .15, .1, .2, c, { k: 1, sy: .8 }); orb(q, s * .5, 1.2, .25, .15, c, { k: 1, sy: 1.7, rx: -1, rz: s * .3 }); } q.post(0, 0, .7); });
    dieu(p, 36, 12.5, 90, CORAL, SUN, 27.4, 97.9, 0); dieu(p, 42, 14.5, 119, SKY, LILAC, 30, 116.9, 2);
    // gò cỏ nhỏ viền hoa ở mép nam, hàng dương
    for (const [x, z, a, h, b] of [[60, 119, 5, 2.4, 4], [50, 122.4, 4.6, 1.7, 2.8]]) { p.raw(dot(2), x, -.2, z, a, h, b, '#84cd78', { top: '#b8ea94' }); p.solid(x, z, a * 1.6, b * 1.6); } round(p, 60.4, 118.6, 1.2, LEAF, '#93dd70', 1.9);
    [[25, 122.6], [33, 123.4], [40.6, 123], [63.4, 98], [63.6, 111.6], [40, 87]].forEach(([x, z], k) => (k % 2 ? cherry : poplar)(p, x, z, 1.2)); bien(p, 27.4, 110.8, '🪁 Đồi Diều', 3.2); p.bench(47.6, 95.4 - 1, PI); lantern(p, 62, 102.4); lantern(p, 24.6, 101); green(p, 2, 5, [round, cherry], 4, 24);
    dan(p, 41, 1.7, 98, 6, { c: ['#ffffff', SUN, SKY], sp: 13, s: .36, fly: luon(8, .5) });
  }));

  C.vung({ id: 'thac', manh });
})();


// Vùng Thảo Nguyên (tây nam phố): cỏ vàng, cây tán dù, thú khổng lồ hiền, khinh khí cầu, trại ngắm thú
//
// MẶT BẰNG (toạ độ tính từ tâm vùng; x sang đông, z xuống nam; đường: x ±7 từ bắc xuống tâm, z ±7 từ tâm sang đông; sân đón ở [-22, 0])
//   (0,0) Tảng đá sư tử, nhà sư tử ngủ trưa, vách đá vẽ tay | (1,0) Cổng hươu bắt cầu qua đường, làng chồn đất, đá thăng bằng, báo ngủ | (2,0) Ngựa vằn khổng lồ, cối gió bơm nước, tổ đà điểu
//   (0,1) Hố nước, voi khổng lồ phun nước, hà mã, hồng hạc  | (1,1) Quán nước mái tranh, cụ rùa, cột chỉ đường               | (2,1) Thành phố mối, cây bao báp có khỉ đu, dàn trống, cổng gỗ
//   (0,2) Hươu cao cổ khổng lồ ăn lá, hươu con, đàn lợn bướu | (1,2) Bãi khinh khí cầu, ống gió, cầu nằm chờ bơm           | (2,2) Trại ngắm thú: lều, chòi cao, lửa trại, xe, võng
// CHỖ TRỐNG PHẲNG cho nhiệm vụ, mỗi chỗ 18 x 12 (tâm): [-33, -31]  [50, -30]  [-36, 29]  [9, 32]  [36, 30.4]
(function () {
  const C = window.G.CITY, PI = Math.PI, sin = Math.sin, cos = Math.cos, hyp = Math.hypot, max = Math.max, min = Math.min;
  const CHO = [[-33, -31], [50, -30], [-36, 29], [9, 32], [36, 30.4]]; C.VUNG.thaonguyen.cho = CHO;
  const INK = '#33284a', CREAM = '#fff3d6', WOOD = '#a8703f', WOOD2 = '#8a5a34', STRAW = '#e0b45c', STRAW2 = '#f2d287', RED = '#e8604c', SUN = '#ffc84a', TEAL = '#3fb0a0', ORANGE = '#f59545';
  const S1 = '#c98a55', S2 = '#dba56b', S3 = '#b87647', S4 = '#ecc188', GREY = '#93a6c4', PINK = '#ff9fb2';
  const rnd = (a, b = 0) => { const s = sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
  const geo = {}, mem = (k, f) => geo[k] || (geo[k] = f(window.THREE));

  // ---------- cọ riêng
  const dot = k => mem('dot' + k, T => new T.OctahedronGeometry(1, k));
  let QL = 1; const lod = (q, f) => { const o = QL; QL = q; f(); QL = o; };                                   // vật nhỏ, xa: ít mặt lưới hơn
  const orb = (p, x, y, z, r, c, o = {}) => p.raw(o.k === 3 ? mem('b3' + (QL < .7), T => new T.SphereGeometry(1, QL < .7 ? 9 : 13, QL < .7 ? 6 : 8)) : dot(max(0, (o.k == null ? 1 : o.k) - (QL < .7 ? 1 : 0))), x, y, z, r * (o.sx || 1), r * (o.sy || 1), r * (o.sz || 1), c, o);
  const flatGeo = (T, P, I) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); const n = g.toNonIndexed(); n.computeVertexNormals(); return n; };
  // tảng đá có mặt vát
  const rock = (p, x, y, z, a, b, c, col, seed = 0, o = {}) => p.raw(mem('rock' + seed % 5 + (QL < .7), T => { const g = new T.IcosahedronGeometry(1, QL < .7 ? 0 : 1), P = g.attributes.position; for (let i = 0; i < P.count; i++) { const X = P.getX(i), Y = P.getY(i), Z = P.getZ(i), k = .84 + .3 * rnd(Math.round(X * 50) + seed % 5 * 7, Math.round(Y * 50) + Math.round(Z * 50) * 3); P.setXYZ(i, X * k, Y * k, Z * k); } const n = g.index ? g.toNonIndexed() : g; n.computeVertexNormals(); return n; }), x, y, z, a, b, c, col, { ry: seed * 1.3, ...o });
  // phiến đá bẹt đỉnh, nhiều cạnh
  const mesa = (p, x, y, z, a, h, b, col, seed = 0, o = {}) => p.raw(mem('mesa' + seed % 6 + (QL < .7), T => {
    const L = QL < .7 ? [[0, 1], [.8, .96], [1, .82]] : [[0, 1], [.35, 1.02], [.45, .95], [.86, .94], [1, .84]], h = L.length - 1, n = QL < .7 ? 9 : 11, P = [], I = []; L.forEach(([Y, k], q) => { for (let i = 0; i < n; i++) { const A = i / n * 2 * PI, r = k * (.86 + .2 * rnd(i, seed % 6)) * (1 + .03 * rnd(q, i)); P.push(cos(A) * r, Y, sin(A) * r); } });
    for (let q = 0; q < h; q++) for (let i = 0; i < n; i++) { const u = q * n + i, v = q * n + (i + 1) % n; I.push(u, u + n, v, v, u + n, v + n); } P.push(0, 1.01, 0); for (let i = 0; i < n; i++) I.push(h * n + i, h * n + n, h * n + (i + 1) % n); return flatGeo(T, P, I);
  }), x, y, z, a, h, b, col, o);
  // vệt phẳng méo tự nhiên
  const blob = (p, x, z, a, b, col, y = .03, seed = 0, n = 18) => p.raw(mem(`blob${seed % 7}_${n}`, T => { const P = [0, 0, 0], N = [0, 1, 0], I = []; for (let i = 0; i < n; i++) { const A = i / n * 2 * PI, r = 1 + .1 * sin(A * 2 + seed) + .07 * sin(A * 3 + seed * 2.3) + .04 * sin(A * 5 + seed); P.push(cos(A) * r, 0, sin(A) * r); N.push(0, 1, 0); I.push(0, 1 + (i + 1) % n, 1 + i); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setIndex(I); return g; }), x, y, z, a, 1, b, col, { flat: 1 });

  // ống cong đổi cỡ đi qua các điểm [x, y, z, bán kính ngang, bán kính đứng]. col: màu hoặc hàm (khúc, cạnh, t). Trả về hàm lấy điểm trên mặt
  const spline = (pts, t) => { const n = pts.length - 1, f = min(.99999, max(0, t)) * n, i = f | 0, u = f - i, g = k => pts[max(0, min(n, k))], a = g(i - 1), b = g(i), c = g(i + 1), d = g(i + 2), r = []; for (let j = 0; j < 5; j++) r.push(.5 * (2 * b[j] + (c[j] - a[j]) * u + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * u * u + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * u * u * u)); r[3] = max(.004, r[3]); r[4] = max(.004, r[4]); return r; };
  function loft(p, pts, o = {}) {
    const T = p.T, n = max(pts.length - 1, Math.round((o.n || pts.length * 2) * (o.n > 1 ? QL : 1))), m = max(4, Math.round((o.seg || 8) * (o.seg > 4 ? QL : 1))) - (o.seg === 3 ? 1 : 0), a0 = pts[0], a1 = pts[pts.length - 1], dx = Math.abs(a1[0] - a0[0]), dl = hyp(a1[0] - a0[0], a1[1] - a0[1], a1[2] - a0[2]); pts = pts.map(a => (a[4] == null ? [a[0], a[1], a[2], a[3], a[3]] : a));
    const sd = o.side || (dx > dl * .75 ? [0, 0, 1] : [1, 0, 0]);
    const F = t => { const c = spline(pts, t), e = .012, A = spline(pts, t - e), B = spline(pts, t + e); let X = B[0] - A[0], Y = B[1] - A[1], Z = B[2] - A[2]; const L = hyp(X, Y, Z) || 1; X /= L; Y /= L; Z /= L; const k = sd[0] * X + sd[1] * Y + sd[2] * Z; let a = sd[0] - k * X, b = sd[1] - k * Y, d = sd[2] - k * Z; const q = hyp(a, b, d) || 1; a /= q; b /= q; d /= q; return { c, S: [a, b, d], B: [Y * d - Z * b, Z * a - X * d, X * b - Y * a], T: [X, Y, Z], dr: max(-3, min(3, (B[3] + B[4] - A[3] - A[4]) / 2 / L)) }; };
    const at = (f, a, off = 1) => { const u = cos(a), v = sin(a), { c, S, B } = f, r = c[3] * off, s = c[4] * off, N = [], P = []; for (let j = 0; j < 3; j++) { P.push(c[j] + S[j] * u * r + B[j] * v * s); N.push(S[j] * u * c[4] + B[j] * v * c[3]); } const l = hyp(...N) || 1; for (let j = 0; j < 3; j++) N[j] = N[j] / l - f.T[j] * f.dr; return [P, N]; };
    const P = [], N = [], I = [], K = [], fn = typeof o.col === 'function', fr = []; for (let i = 0; i <= n; i++) fr.push(F(i / n)); const put = (i, j, c) => { const [a, b] = at(fr[i], j / m * 2 * PI); P.push(...a); N.push(...b); K.push(c); };
    if (fn) for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const c = o.col(i, j, (i + .5) / n, sin((j + .5) / m * 2 * PI)), b = P.length / 3; put(i, j, c); put(i, j + 1, c); put(i + 1, j, c); put(i + 1, j + 1, c); I.push(b, b + 1, b + 2, b + 1, b + 3, b + 2); }
    else { for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) put(i, j, null); for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const b = i * (m + 1) + j, d = b + m + 1; I.push(b, b + 1, d, b + 1, d + 1, d); } }
    if (o.cap) { const b = P.length / 3, f = fr[n]; P.push(f.c[0], f.c[1], f.c[2]); N.push(...f.T); K.push(fn ? o.col(n - 1, 0, 1) : null); for (let j = 0; j < m; j++) { const [a] = at(f, j / m * 2 * PI); P.push(...a); N.push(...f.T); K.push(K[b]); } for (let j = 0; j < m; j++) I.push(b, b + 1 + j, b + 1 + (j + 1) % m); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setIndex(I);
    const k0 = p.K.length; p.raw(g, 0, 0, 0, 1, 1, 1, fn ? '#ffffff' : o.col || '#ffffff', { flat: 1, top: o.top });
    const cc = {}; for (let i = 0; i < K.length; i++) { const s = 1 - .2 * max(0, -p.N[k0 + i * 3 + 1]); if (fn) { const c = cc[K[i]] || (cc[K[i]] = new T.Color(K[i])); p.K[k0 + i * 3] = c.r * s; p.K[k0 + i * 3 + 1] = c.g * s; p.K[k0 + i * 3 + 2] = c.b * s; } else for (let j = 0; j < 3; j++) p.K[k0 + i * 3 + j] *= s; }
    return (t, a, off) => at(F(t), a, off);
  }
  const bar = (p, a, b, r, c, seg = 5) => loft(p, [[...a, r], [...b, r]], { n: 1, seg, col: c });
  // đốm ôm mặt ống
  function spots(p, surf, nu, nv, col, o = {}) {
    const T = p.T, P = [], N = [], I = [], n = QL < .7 ? 5 : 6, off = o.off || 1.05; for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = (j + .5 * (i % 2) + .25 * (rnd(i, j) - .5)) / nv * 2 * PI, t = (o.t0 || .06) + (i + .5) / nu * ((o.t1 || .94) - (o.t0 || .06)); if (sin(a) < (o.bel == null ? -.55 : o.bel)) continue; const b = P.length / 3, [c, e] = surf(t, a, off + .015); P.push(...c); N.push(...e);
      for (let k = 0; k < n; k++) { const q = k / n * 2 * PI, r = .4 + .13 * rnd(i * 7 + k, j), [u, v] = surf(t + sin(q) * r / nu * ((o.t1 || .94) - (o.t0 || .06)), a + cos(q) * r / nv * 2 * PI, off); P.push(...u); N.push(...v); I.push(b, b + 1 + k, b + 1 + (k + 1) % n); } }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setIndex(I); p.raw(g, 0, 0, 0, 1, 1, 1, col, { flat: 1 });
  }
  const arc = (p, x, y, z, r, k, c, up, o = {}) => p.raw(mem('arc' + (k / r).toFixed(2) + (QL < .7), T => new T.TorusGeometry(1, k / r, QL < .7 ? 3 : 4, QL < .7 ? 4 : 7, PI)), x, y, z, r, r * (o.sy || 1), r, c, { rz: up ? 0 : PI, ...o });       // cung cười (up: mắt nhắm)
  const eye = (p, x, y, z, r, ry = 0) => { orb(p, x, y, z, r, INK, { sy: 1.2 }); orb(p, x + r * .3 * cos(ry) + r * .7 * sin(ry), y + r * .45, z + r * .7 * cos(ry), r * .36, '#ffffff', { k: 0 }); };

  // cụm cỏ, hoa cỏ, bụi
  const tuftGeo = () => mem('tuft', T => { const P = [], I = [], N = []; for (let i = 0; i < 4; i++) { const a = i * 1.6 + .2, r = i ? .22 : 0, x = cos(a) * r, z = sin(a) * r, h = .7 + .3 * rnd(i, 3), l = i ? .42 : .05, b = P.length / 3; for (let k = 0; k < 3; k++) { P.push(x + cos(a + k * 2.09) * .1, 0, z + sin(a + k * 2.09) * .1); N.push(cos(a + k * 2.09) * .4, .9, sin(a + k * 2.09) * .4); } P.push(x + cos(a) * l, h, z + sin(a) * l); N.push(cos(a) * .3, .95, sin(a) * .3); I.push(b, b + 3, b + 1, b + 1, b + 3, b + 2, b + 2, b + 3, b); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setIndex(I); return g; });
  const GR = [['#cf9f3e', '#f6e08c'], ['#c79335', '#efce6c'], ['#b9a044', '#e6df86'], ['#d6a94a', '#ffeaa0']];
  const tuft = (p, x, z, s, k = 0, y = 0) => p.raw(tuftGeo(), x, y, z, s, s * 1.15, s, GR[k % 4][0], { top: GR[k % 4][1], ry: x * 3 + z });
  const bloom = (p, x, z, c, s = 1) => { p.cyl(x, 0, z, .045 * s, .6 * s, '#8fa845', { seg: 3, open: true }); orb(p, x, .68 * s, z, .2 * s, c, { k: 0, sy: .7 }); orb(p, x, .8 * s, z, .09 * s, '#ffe27a', { k: 0 }); };
  const bush = (p, x, z, s, c = '#93a845', d = '#c9d272') => { orb(p, x, .4 * s, z, .85 * s, c, { sy: .85, top: d }); orb(p, x + .7 * s, .3 * s, z + .2 * s, .58 * s, c, { top: d }); };
  // lô hội hoa đỏ
  const aloe = (p, x, z, s) => { for (let i = 0; i < 8; i++) { const a = i * .8 + x, r = i < 6 ? 1 : .5; p.raw(mem('leaf', T => new T.ConeGeometry(1, 1, 4, 1, true).translate(0, .5, 0)), x + cos(a) * .12 * s, 0, z + sin(a) * .12 * s, .17 * s, (i < 6 ? 1.15 : 1.35) * s, .1 * s, '#5f9f6a', { top: '#a9cf7e', rz: -cos(a) * r * .8, rx: sin(a) * r * .8 }); } for (const k of [-.12, .14]) { p.cyl(x + k * s, 0, z, .05 * s, 1.6 * s, '#8fa845', { seg: 3, open: true }); p.cone(x + k * s, 1.45 * s, z, .17 * s, .8 * s, '#ff6a4d', { seg: 5, top: '#ffb347' }); } };

  // tán dù: đỉnh hơi vồng, bụng phẳng
  const canopy = (p, x, y, z, a, h, b, seed, c = '#7d9c3b', d = '#bccb58') => p.raw(mem('can' + seed % 5, T => { const n = 9, P = [], I = []; [[.84, 0], [1, .3], [.82, .68], [.45, .95]].forEach(([r, Y], q) => { for (let i = 0; i < n; i++) { const A = i / n * 2 * PI, w = 1 + .08 * sin(A * 3 + seed) + .06 * sin(A * 5 + seed * 2); P.push(cos(A) * r * w, Y + .05 * (rnd(i, q + seed) - .5), sin(A) * r * w); } }); for (let q = 0; q < 3; q++) for (let i = 0; i < n; i++) { const u = q * n + i, v = q * n + (i + 1) % n; I.push(u, u + n, v, v, u + n, v + n); } P.push(0, 1, 0, 0, -.05, 0); for (let i = 0; i < n; i++) { I.push(3 * n + i, 4 * n, 3 * n + (i + 1) % n); I.push(i, (i + 1) % n, 4 * n + 1); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g; }), x, y, z, a, h, b, c, { top: d, ry: seed * .9 });
  function acacia(p, x, z, s, o = {}) {                                 // cây tán dù cao chừng 7 x s
    const k = o.seed || Math.abs(Math.round(x * 3 + z)), w = o.w || 1, B = [[-1.9, 4.9, .3], [1.9, 5.3, -.4], [.2, 5.9, .9]].slice(0, o.nhe ? 2 : 3), bark = '#8d6242';
    p.at(x, 0, z, k * .7, q => {
      loft(q, [[0, -.1, 0, .55], [.05, .5, 0, .34], [.18, 1.6, .05, .27], [.05, 2.7, 0, .28]], { n: 3, seg: 6, col: bark });
      for (const [a, h, b] of B) loft(q, [[.08, 2.4, 0, .22], [a * .45, 3.7, b * .4, .17], [a, h, b, .1]], { n: 2, seg: 4, col: bark });
      for (const [i, [a, h, b]] of B.entries()) canopy(q, a * 1.05 * w, h, b * 1.4, (2.5 + .3 * (i % 2)) * w, 1.05, 2.3 * w, k + i, i % 2 ? '#86a440' : '#768f3a');
    }, s); p.post(x, z, max(.45, .42 * s));
  }

  // cây cọ: thân cong, lá gập hai mặt
  const palm = (p, x, z, s) => { loft(p, [[x, -.1, z, .3 * s], [x + .25 * s, 2 * s, z, .2 * s], [x + .7 * s, 4 * s, z, .16 * s]], { n: 4, seg: 6, col: i => (i % 2 ? '#a9794c' : '#b98a5a') }); const g = mem('laco', T => { const V = [[0, 0, .1], [0, 0, -.1], [.5, .22, .24], [.5, .22, -.24], [1, -.3, 0]], F = [[0, 2, 1], [1, 2, 3], [2, 4, 3]], P = [], I = []; for (const v of V) P.push(...v); for (const v of V) P.push(...v); for (const [a, b, c] of F) I.push(a, b, c, a + 5, c + 5, b + 5); const e = new T.BufferGeometry(); e.setAttribute('position', new T.Float32BufferAttribute(P, 3)); e.setIndex(I); e.computeVertexNormals(); return e; }); for (let i = 0; i < 10; i++) p.raw(g, x + .7 * s, 3.95 * s, z, (2 - (i % 2) * .4) * s, (1.1 + (i % 3) * .25) * s, 1.7 * s, i % 2 ? '#8fbf55' : '#76a946', { ry: i * .63 }); for (let i = 0; i < 3; i++) orb(p, x + .7 * s + cos(i * 2.1) * .25 * s, 3.75 * s, z + sin(i * 2.1) * .25 * s, .2 * s, '#a8703f', { k: 0 }); p.post(x, z, .45 * s); };

  // cọ gọn: bỏ mặt đáy không ai thấy, vòng ít mặt
  const ngang = o => o.rx || o.rz; function nhe(p) {
    const cyl = p.cyl, part = p.part;
    p.box = function (x, y, z, w, h, d, c, o = {}) { if (o.solid) this.solid(x, z, w, d); return this.raw(mem('hop', T => { const g = new T.BoxGeometry(1, 1, 1).translate(0, .5, 0), I = [...g.index.array]; I.splice(18, 6); g.setIndex(I); return g; }), x, y, z, w, h, d, c, o); };
    p.cyl = function (x, y, z, r, h, c, o = {}) { if (o.open || o.r2 === 0 || ngang(o) || y > 2) return cyl.call(this, x, y, z, r, h, c, o); if (o.solid) this.post(x, z, r); const n = o.seg || 14, k = o.r2 == null ? 1 : o.r2 / r; return this.raw(mem(`tru${n}_${k.toFixed(2)}`, T => { const g = new T.CylinderGeometry(k, 1, 1, n, 1).translate(0, .5, 0), I = [...g.index.array]; I.length -= n * 3; g.setIndex(I); return g; }), x, y, z, r, h, r, c, o); };
    p.ring = function (x, y, z, r, k, c, o = {}) { return this.raw(mem(`vong${(k / r).toFixed(2)}_${o.seg || 14}`, T => new T.TorusGeometry(1, k / r, 4, o.seg || 14)), x, y, z, r, r, r, c, o); };
    p.part = function (x, y, z, draw, tick) { return part.call(this, x, y, z, q => { nhe(q); draw(q); }, tick); }; return p;
  }

  // ---------- thú (mặt hướng +z)
  const HIDE = '#f7d383', SPOT = '#bb7136', HOOF = '#6b4a3a';
  function giraffeBody(p, o = {}) {                                     // cao 5,4 đơn vị
    const S = loft(p, [[0, 2.55, -1.3, .1, .12], [0, 2.6, -1.12, .4, .44], [0, 2.62, -.5, .55, .58], [0, 2.75, .3, .57, .68], [0, 2.92, .8, .46, .62], [0, 3, 1.12, .16, .24]], { n: 12, seg: 12, col: HIDE, cap: 1 }); spots(p, S, 7, 9, SPOT, { t0: .08, t1: .86 });
    for (const s of [-1, 1]) for (const z of [-.9, .72]) { const L = loft(p, [[s * .3, 2.75, z, .2, .32], [s * .33, 2.05, z + .02, .19, .24], [s * .33, 1.25, z + .05, .12, .13], [s * .33, .3, z, .1, .1], [s * .33, .16, z + .02, .14, .15]], { n: 8, seg: 7, col: (i, j, t) => (t > .62 ? '#fff0c9' : HIDE) }); spots(p, L, QL < .7 ? 2 : 3, QL < .7 ? 3 : 4, SPOT, { t0: .14, t1: .6, bel: -2, off: 1.07 }); p.cyl(s * .33, 0, z + .03, .18, .2, HOOF, { r2: .15, seg: 7 }); }
    loft(p, [[0, 2.75, -1.22, .07], [0, 2.4, -1.5, .05], [.04, 1.8, -1.52, .04]], { n: 4, seg: 4, col: HIDE }); orb(p, .05, 1.68, -1.52, .13, HOOF, { sy: 1.8 });
  }
  function giraffeNeck(p, o = {}) {                                     // gốc cổ ở (0, 2.85, .7), vẽ theo gốc đó
    const f = p, bx = -2.85, bz = -.7, Y = (y => y + bx), Z = z => z + bz, sm = o.baby ? .72 : 1, N = [[0, 2.75, .62, .4, .56], [0, 3.3, .98, .3, .38], [0, 4.1, 1.32, .22, .27], [0, 4.9, 1.58, .2, .23], [0, 5.25, 1.68, .2, .22]].map(a => [0, Y(2.75) + (a[1] - 2.75) * sm, Z(a[2]), a[3], a[4]]), S = loft(f, N, { n: 10, seg: 10, col: HIDE }); spots(f, S, 7, 6, SPOT, { t0: .08, t1: .95, bel: -.6 });
    const mn = QL < .7 ? 8 : 12; for (let i = 0; i < mn; i++) { const [a] = S(.06 + i * .96 / mn, PI / 2, 1.05); f.box(0, a[1] - .1, a[2] - .06, .07 + .04 * (i % 2), 3.1 / mn, .2, i % 2 ? '#a65f2d' : '#8c4e25', { rx: -.9 }); }
    const hy = N[4][1] - 5.25, k = o.baby ? 1.12 : 1; f.at(0, 5.25 + hy, .98, 0, q => {
      loft(q, [[0, .05, -.2, .1, .1], [0, .07, -.06, .25, .24], [0, .04, .2, .27, .26], [0, -.1, .55, .19, .18], [0, -.2, .82, .2, .17], [0, -.24, 1.0, .07, .07]], { n: 11, seg: 10, cap: 1, col: (i, j, t) => (t > .62 ? '#fff0c9' : HIDE) });
      for (const s of [-1, 1]) { eye(q, s * .235, .13, .28, .095, s * .9); q.cyl(s * .1, .22, -.02, .04, .3, HIDE, { seg: 5, open: true }); orb(q, s * .1, .56, -.02, .08, '#8c4e25'); orb(q, s * .4, .2, -.08, .21, HIDE, { sy: .42, sz: .3, rz: s * .35 }); orb(q, s * .42, .2, -.045, .13, PINK, { k: 1, sy: .4, sz: .25, rz: s * .35 }); orb(q, s * .08, -.13, .95, .028, '#8c5a45', { k: 0 }); orb(q, s * .22, -.06, .46, .07, '#ffb29a', { sx: .4 }); }
      arc(q, 0, -.24, .955, .1, .018, '#9a5a48', 0, { rx: .35 }); if (o.la) for (let i = 0; i < 4; i++) orb(q, (i - 1.5) * .1, -.3 - (i % 2) * .08, .98, .13, '#8fb048', { k: 0, sy: .5, sz: 1.3, ry: i });
    }, k);
  }
  const giraffe = (p, x, z, s, ry, o = {}) => lod(o.q || 1, () => p.at(x, 0, z, ry, q => { giraffeBody(q, o); chan(q, s, -.88, .74); if (!o.co) q.at(0, 2.85, .7, 0, r => giraffeNeck(r, o)); }, s));
  const chan = (q, s, a, b) => { q.post(0, a, .54 * s); q.post(0, b, .54 * s); if (s < 3) q.post(0, (a + b) / 2, .4 * s); };         // con to thì bé chui qua dưới bụng được
  // gật, lắc quanh trục ngang của con vật đã xoay ry; b: lắc sang bên
  let _q1, _q2, _v; const nod = (g, ry, a, b = 0) => { if (!_q1) { const T = window.THREE; _q1 = new T.Quaternion(); _q2 = new T.Quaternion(); _v = new T.Vector3(); } _q1.setFromAxisAngle(_v.set(cos(ry), 0, -sin(ry)), a); _q2.setFromAxisAngle(_v.set(0, 1, 0), b); g.quaternion.copy(_q2.multiply(_q1)); };

  function elephant(p, x, z, s, ry, o = {}) {                           // cao 3,9 đơn vị
    const c = o.c || GREY, d = '#b3c1da'; p.at(x, 0, z, ry, q => {
      loft(q, [[0, 2.25, -2.1, .2, .25], [0, 2.3, -1.85, .85, .95], [0, 2.4, -.9, 1.28, 1.32], [0, 2.38, .25, 1.35, 1.38], [0, 2.55, 1.15, 1.1, 1.2], [0, 2.7, 1.7, .7, .8]], { n: 13, seg: 14, col: c, top: '#a7b8d3', cap: 1 });
      for (const a of [-1, 1]) for (const b of [-1.2, .95]) { loft(q, [[a * .7, 2.3, b, .5, .62], [a * .76, 1.2, b, .43, .46], [a * .78, .35, b + .02, .42, .43], [a * .78, 0, b + .04, .5, .52]], { n: 6, seg: 9, col: c }); for (const e of [-.55, 0, .55]) orb(q, a * .78 + sin(e) * .46, .14, b + .06 + cos(e) * .46, .13, CREAM, { k: 0, sy: 1.1, sz: .6 }); }
      orb(q, 0, 3.3, 1.95, 1.08, c, { k: 3, sy: 1.02, sz: .98, top: d }); for (const a of [-1, 1]) orb(q, a * .36, 4.05, 1.85, .52, c, { k: 2, top: d });
      const up = [[0, 3.1, 2.55, .52, .55], [0, 2.35, 3.15, .42, .42], [0, 1.95, 3.75, .34, .34], [0, 2.35, 4.35, .29, .29], [0, 3.2, 4.5, .25, .25], [0, 3.85, 4.75, .27, .27]], dn = [[0, 3.1, 2.55, .52, .55], [0, 2.3, 3.1, .42, .42], [0, 1.3, 3.25, .33, .33], [0, .6, 3.4, .27, .27], [0, .45, 3.85, .25, .25]];
      const L = loft(q, o.dn ? dn : up, { n: 14, seg: 9, col: (i, j, t) => (i % 2 ? c : '#8b9ebd'), cap: 1 }); { const [a] = L(1, 0, 0); if (!o.dn) orb(q, a[0], a[1] + .02, a[2] + .02, .2, '#6d80a3', { sy: .4 }); }
      for (const a of [-1, 1]) {
        q.raw(mem('ear' + a, T => { const n = 12, P = [], I = [], R = [1.1, 1.18, 1.2, 1.12, 1, .95, 1.02, 1.12, 1.02, .82, .8, .95]; for (const [k, z0] of [[1, 0], [.84, .13]]) for (let i = 0; i < n; i++) { const A = PI / 2 - i / n * 2 * PI; P.push(a * (cos(A) * R[i] * .95 * k + .55), sin(A) * R[i] * 1.2 * k, z0 - .12 * cos(A)); } P.push(a * .5, 0, .16, a * .55, 0, -.12); for (let i = 0; i < n; i++) { const j = (i + 1) % n, f = (u, v, w) => (a > 0 ? I.push(u, v, w) : I.push(u, w, v)); f(i, n + i, j); f(j, n + i, n + j); f(n + i, 2 * n, n + j); f(j, 2 * n + 1, i); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g; }), a * .72, 3.25, 1.6, 1, 1, 1, c, { ry: -a * .42, top: d });
        orb(q, a * 1.42, 3.2, 1.98, .62, PINK, { k: 2, sz: .1, sy: 1.25, ry: -a * .42 }); eye(q, a * .5, 3.42, 2.83, .15, a * .3); arc(q, a * .5, 3.66, 2.8, .17, .035, '#6d80a3', 1); orb(q, a * .74, 3.02, 2.62, .2, '#ffa9b5', { sz: .4, ry: a * .7 });
        if (!o.baby) loft(q, [[a * .42, 2.85, 2.6, .15], [a * .52, 2.35, 3.05, .13], [a * .5, 2.3, 3.5, .05]], { n: 4, seg: 6, col: CREAM, cap: 1 });
      }
      loft(q, [[0, 2.8, -1.95, .1], [0, 2.1, -2.4, .07], [.1, 1.5, -2.35, .05]], { n: 4, seg: 5, col: c }); orb(q, .1, 1.38, -2.35, .15, '#5f6c8a', { sy: 1.6 });
      if (o.hoa) for (let i = 0; i < 7; i++) { const A = PI * (.12 + i * .127); orb(q, cos(A) * .98, 3.5 + sin(A) * .85, 2.05, .24, ['#ff7aa2', SUN, '#ffffff', ORANGE][i % 4], { k: 0, sz: .7 }); }
      for (const b of [-1, .85]) q.post(0, b, 1.32 * s);
    }, s); if (s > 2) p.solid(x, z, 4, 4);
  }
  const ZW = '#fff8ea', ZB = '#40364f';
  function zebraHead(q, o = {}) {                                       // gốc cổ (0, 2, .75), vẽ theo gốc đó
    loft(q, [[0, -.15, -.1, .36, .52], [0, .45, .38, .29, .42], [0, 1, .68, .25, .32], [0, 1.4, .82, .24, .27]], { n: 9, seg: 10, col: i => (i % 2 ? ZB : ZW) });
    for (let i = 0; i < 9; i++) { const u = i / 8; q.box(0, .28 + u * 1.28, -.18 + u * .72 - u * u * .12, .11 + .035 * (i % 2), .34, .24, i % 2 ? ZB : ZW, { rx: -.75 + u * .4 }); }
    loft(q, [[0, 1.52, .5, .1, .1], [0, 1.54, .64, .26, .27], [0, 1.47, .95, .27, .28], [0, 1.27, 1.35, .2, .21], [0, 1.15, 1.65, .22, .2], [0, 1.1, 1.86, .08, .08]], { n: 12, seg: 10, cap: 1, col: (i, j, t) => (t > .66 ? '#5a4d6a' : i % 2 ? ZB : ZW) });
    for (const s of [-1, 1]) { orb(q, s * .245, 1.58, 1.0, .135, '#fffdf5', { sx: .5 }); eye(q, s * .265, 1.58, 1.04, .095, s * .9); orb(q, s * .19, 1.94, .6, .15, ZW, { sy: 1.9, sz: .55, rz: -s * .3 }); orb(q, s * .19, 1.94, .66, .09, PINK, { sy: 1.8, sz: .5, rz: -s * .3 }); orb(q, s * .1, 1.2, 1.82, .035, '#fff3e6', { k: 0 }); }
    arc(q, 0, 1.13, 1.83, .1, .018, '#ffd9cf', 0);
  }
  function zebraBody(q) {
    loft(q, [[0, 1.85, -1.42, .1, .12], [0, 1.9, -1.24, .44, .48], [0, 1.88, -.6, .58, .62], [0, 1.82, .25, .6, .64], [0, 1.95, .88, .48, .6], [0, 2.02, 1.2, .14, .22]], { n: 20, seg: 12, cap: 1, col: (i, j, t, v) => (i % 2 && v > -.6 ? ZB : ZW) });
    for (const s of [-1, 1]) for (const z of [-1, .72]) { loft(q, [[s * .3, 1.95, z, .22, .34], [s * .33, 1.3, z + .02, .19, .22], [s * .33, .75, z + .03, .12, .13], [s * .33, .25, z, .1, .1], [s * .33, .14, z + .02, .14, .15]], { n: 11, seg: 7, col: i => (i % 2 ? ZB : ZW) }); q.cyl(s * .33, 0, z + .03, .18, .17, ZB, { r2: .15, seg: 7 }); }
    loft(q, [[0, 2.1, -1.36, .07], [0, 1.7, -1.62, .05], [.05, 1.25, -1.6, .05]], { n: 5, seg: 4, col: i => (i % 2 ? ZB : ZW) }); orb(q, .05, 1.08, -1.6, .13, ZB, { sy: 2 })
  }
  const zebra = (p, x, z, s, ry, o = {}) => lod(o.q || .5, () => p.at(x, 0, z, ry, q => { zebraBody(q); chan(q, s, -1, .74); if (!o.co) q.at(0, 2, .75, 0, r => zebraHead(r)); }, s));
  function lion(q, o = {}) {                                            // sư tử nằm, cao chừng 1,7; mane: có bờm; ngu: mắt nhắm
    const c = '#eebb62', m = '#b9652f'; loft(q, [[0, .55, -1.35, .1, .1], [0, .58, -1.1, .5, .5], [0, .58, -.3, .46, .5], [0, .62, .4, .42, .52], [0, .8, .75, .2, .25]], { n: 9, seg: 9, col: c });
    for (const s of [-1, 1]) { orb(q, s * .42, .42, -.85, .4, c, { sz: 1.2 }); loft(q, [[s * .3, .35, .35, .2], [s * .32, .2, .9, .16], [s * .32, .18, 1.35, .18], [s * .32, .16, 1.5, .06]], { n: 5, seg: 6, col: c }); }
    q.at(0, 1.15, .75, 0, e => { if (o.mane) { for (let i = 0; i < 12; i++) { const a = i * PI / 6; orb(e, cos(a) * .58, sin(a) * .58, -.1, .3, i % 2 ? m : '#cf7b3a', { sz: .8 }); } } orb(e, 0, 0, .05, .54, c, { k: 2 }); for (const s of [-1, 1]) { orb(e, s * .42, .48, -.02, .18, c); orb(e, s * .42, .48, .1, .1, '#8c4e25', { k: 0 }); if (o.ngu) arc(e, s * .2, .08, .53, .09, .022, INK, 0); else eye(e, s * .2, .12, .53, .075); orb(e, s * .11, -.14, .5, .15, CREAM); orb(e, s * .33, -.06, .46, .08, '#ffb29a', { k: 0, sz: .4 }); } orb(e, 0, -.02, .63, .08, '#8c4e25', { k: 0, sx: 1.3 }); });
    loft(q, [[0, .6, -1.3, .07], [.5, .25, -1.7, .06], [1, .2, -1.3, .05]], { n: 5, seg: 4, col: c }); orb(q, 1.1, .22, -1.2, .16, m);
  }
  const cat = (q, c = '#eebb62', w = 1) => { orb(q, 0, .42, -.1, .38, c, { sz: 1.35 }); orb(q, 0, .82, .42, .36, c, { k: 2 }); for (const s of [-1, 1]) { orb(q, s * .27, 1.12, .38, .13, c, { k: 0 }); orb(q, s * .13, .88, .75, .05, INK, { k: 0 }); for (const z of [-.45, .25]) q.cyl(s * .2, 0, z, .12, .35, c, { seg: 5, open: true }); } orb(q, 0, .74, .73, .13, CREAM, { k: 0 }); orb(q, 0, .8, .85, .04, '#8c4e25', { k: 0 }); };
  const monkey = (q, o = {}) => { const f = '#a06a40', k = '#f6d4a8'; orb(q, 0, .6, 0, .42, f, { sy: 1.2 }); orb(q, 0, .56, .2, .28, k, { sy: 1.1 }); orb(q, 0, 1.35, .04, .45, f, { k: 2 }); orb(q, 0, 1.26, .27, .29, k, { sy: .8 }); for (const s of [-1, 1]) { orb(q, s * .47, 1.38, 0, .17, k); orb(q, s * .15, 1.48, .4, .06, INK, { k: 0 }); bar(q, [s * .3, .8, 0], o.len ? [s * .42, 1.9, .05] : [s * .55, .4, .25], .09, f, 4); bar(q, [s * .2, .3, 0], [s * .3, .05, .4], .1, f, 4); } arc(q, 0, 1.24, .53, .1, .02, '#8c4e25', 0); };

  // cả đàn cử động trong MỘT phần: vẽ từng con quanh gốc, pose(o, i, t) đặt chỗ mỗi con
  const O = {}; function dan(p, x, y, z, n, draw, pose) {
    let base, run; const put = (A, t) => { for (let i = 0; i < n; i++) { O.x = O.y = O.z = O.ry = O.rx = O.rz = 0; O.s = O.sy = 1; pose(O, i, t); const cy = cos(O.ry), sy = sin(O.ry), cx = cos(O.rx), sx = sin(O.rx), cz = cos(O.rz), sz = sin(O.rz); for (let k = run[i] * 3; k < run[i + 1] * 3; k += 3) { const a = base[k] * O.s, b = base[k + 1] * O.s * O.sy, c = base[k + 2] * O.s, a1 = a * cz - b * sz, b1 = a * sz + b * cz, b2 = b1 * cx - c * sx, c2 = b1 * sx + c * cx; A[k] = O.x + a1 * cy + c2 * sy; A[k + 1] = O.y + b2; A[k + 2] = O.z - a1 * sy + c2 * cy; } } };
    const ql = QL; p.part(x, y, z, q => { QL = .55; run = [0]; for (let i = 0; i < n; i++) { draw(q, i); run.push(q.P.length / 3); } base = Float32Array.from(q.P); put(q.P, 0); QL = ql; }, (g, t) => { const e = g.children[0].geometry, a = e.attributes.position; if (!g.userData.to) { g.userData.to = 1; e.boundingSphere.radius += 14; } put(a.array, t); a.needsUpdate = true; });
  }
  const wing = (q, x, y, z, w, d, c) => { const g = mem('wing', T => { const e = new T.BufferGeometry(); e.setAttribute('position', new T.Float32BufferAttribute([0, 0, .5, 1, .25, .1, 0, 0, -.5, 0, 0, .5, 1, .25, .1, 0, 0, -.5], 3)); e.setAttribute('normal', new T.Float32BufferAttribute([0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0], 3)); e.setIndex([0, 1, 2, 3, 5, 4]); return e; }); q.raw(g, x, y, z, w, Math.abs(w), d, c, { flat: 1 }); q.raw(g, x, y, z, -w, Math.abs(w), d, c, { flat: 1 }); };
  const butterflies = (p, x, z, n, R, K = ['#ff7aa2', '#ffffff', ORANGE, '#8fd4ff']) => dan(p, x, 0, z, n, (q, i) => { q.box(0, -.03, 0, .06, .06, .4, INK); wing(q, 0, 0, 0, .42, .6, K[i % K.length]); }, (o, i, t) => { const a = t * (.35 + i * .05) + i * 2.1; o.x = cos(a) * (R * .4 + i % 3 * R * .25); o.z = sin(a * 1.3) * R * .6; o.y = 1.5 + sin(a * 3) * .5 + i % 3 * .4; o.ry = -a; o.sy = 1.2 + sin(t * 11 + i) * 1.8; });

  // ---------- đồ vật
  const bien = (p, x, y, z, s, o) => { const a = o.ry || 0; p.sign(x, y, z, s, o); p.sign(x - sin(a) * .17, y, z - cos(a) * .17, s, { ...o, ry: a + PI, board: false }); };                 // biển có chữ cả hai mặt
  const thatch = (p, x, y, z, r, h) => { for (let i = 0; i < 3; i++) p.cyl(x, y + i * h * .3, z, r * (1 - i * .28), h * .42, i % 2 ? '#cf9f48' : STRAW, { r2: r * (.66 - i * .28), seg: 14, open: i < 2, top: STRAW2 }); p.cyl(x, y - .12, z, r * 1.03, .22, '#b98838', { seg: 14 }); orb(p, x, y + h * 1.03, z, .3, WOOD2); };
  const lantern = (p, x, z) => { p.cyl(x, 0, z, .13, 2.7, WOOD2, { seg: 5, open: true }); bar(p, [x, 2.55, z], [x + .75, 2.65, z], .07, WOOD2, 4); p.cyl(x + .7, 1.8, z, .22, .5, '#ffe27a', { seg: 6 }); p.cone(x + .7, 2.28, z, .32, .25, RED, { seg: 6 }); p.cyl(x + .7, 1.7, z, .27, .1, RED, { seg: 6 }); p.mark('lamp', x + .7, 2.05, z); p.post(x, z, .25); };
  const flagline = (p, a, b, sag, n) => { const K = [RED, SUN, TEAL, CREAM, ORANGE]; let u0 = a; for (let i = 1; i <= n; i++) { const u = i / n, c = [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u - sin(u * PI) * sag, a[2] + (b[2] - a[2]) * u]; bar(p, u0, c, .03, '#7a5236', 3); if (i < n) p.raw(mem('co', T => new T.ConeGeometry(.5, 1, 3, 1).rotateX(PI)), c[0], c[1] - .3, c[2], .62, .62, .16, K[i % 5], { ry: -Math.atan2(b[2] - a[2], b[0] - a[0]) }); u0 = c; } };
  const crate = (p, x, y, z, s, ry = 0, c = '#c98f57') => p.at(x, y, z, ry, q => { q.box(0, 0, 0, s, s * .77, s, c); for (const k of [-1, 1]) { q.box(0, k > 0 ? s * .68 : 0, 0, s * 1.06, s * .12, s * 1.06, WOOD2); } });
  function jeep(p, x, z, ry, c = '#d9b36a', soc) {
    p.at(x, 0, z, ry, q => {
      if (soc) loft(q, [[0, 1.1, -2.15, .95, .48], [0, 1.1, 2.15, .95, .48]], { n: 13, seg: 8, cap: 1, col: i => (i % 2 ? ZB : ZW) }); else loft(q, [[0, 1.1, -2.15, .95, .48], [0, 1.1, 2.15, .95, .48]], { n: 1, seg: 8, cap: 1, col: c });
      q.box(0, 1.35, 1.35, 1.75, .4, 1.55, soc ? ZW : c); q.box(0, 1.5, -.75, 1.7, .25, 2.4, '#7a5236'); for (const z of [-.1, -1.35]) { q.box(0, 1.6, z, 1.6, .3, .6, '#a5563f'); q.box(0, 1.8, z - .32, 1.6, .65, .16, '#b8654a'); }
      q.box(0, 1.65, .62, 1.75, .75, .07, '#bfeaff'); for (const s of [-1, 1]) { for (const z of [.6, -1.85]) q.cyl(s * .88, 1.5, z, .06, 1.75, INK, { seg: 4, open: true }); for (const z of [-1.4, 1.4]) { q.cyl(s * 1.02 - .2, .55, z, .56, .4, '#40384f', { rz: -PI / 2, seg: 10 }); q.cyl(s * 1.02 - .22, .55, z, .26, .44, CREAM, { rz: -PI / 2, seg: 7 }); } orb(q, s * .65, 1.2, 2.18, .2, '#fff3b0', { sz: .5 }); }
      q.box(0, 3.2, -.6, 2.05, .13, 2.8, soc ? RED : TEAL); q.box(-.4, 3.33, -.9, .9, .4, 1.1, ORANGE); q.cyl(.5, 3.33, -.4, .3, .5, '#8fb048', { seg: 7 }); q.box(0, .55, 2.2, 1.9, .25, .2, INK); q.ring(0, 1.25, -2.28, .42, .16, '#40384f', { seg: 10 }); q.solid(0, 0, 2.2, 4.5);
    });
  }

  // ---------- nền: lối mòn, vạt cỏ, cỏ mọc theo mảnh
  const LOI = [
    [4.6, [[-30, -8], [-35, -17], [-45, -23], [-48, -33], [-49, -42]]], [4.4, [[-22, -9], [-19, -19], [-14, -27], [-13, -46]]], [4.4, [[-32, 2], [-39, 3]]],
    [4.6, [[-26, 8], [-25, 20], [-23, 34], [-30, 43], [-42, 44]]], [4.6, [[-18, 9], [-12, 18], [-7, 30], [-6, 42], [1, 47]]], [4.4, [[-12, 14], [-2, 19], [16, 20.5], [27, 21], [40, 21]]],
    [4.4, [[7.5, -32], [20, -34], [32, -41], [44, -42]]], [4.4, [[32, -41], [29, -48]]], [4.4, [[30, 7], [36, 15], [46, 22], [49, 34], [46, 46], [36, 50]]], [4.2, [[37, -7], [38, -11]]], [4.2, [[27, 21], [22, 34], [24, 46], [36, 50]]], [4.2, [[1, 47], [12, 48], [24, 46]]],
  ].map(([w, pts]) => { const P = pts.map(a => [a[0], 0, a[1], 0, 0]), q = [], n = pts.length * 6; for (let i = 0; i <= n; i++) { const c = spline(P, i / n); q.push([c[0], c[2]]); } return { w, q }; });
  const onR = (x, z, m = 0) => (Math.abs(x) < 7 + m && z < 7 + m) || (Math.abs(z) < 7 + m && x > -7 - m), inHub = (x, z, m = 0) => Math.abs(x + 22) < 11 + m && Math.abs(z) < 8 + m;
  // chỗ đã có đồ lớn, cỏ không mọc: [x, z, r]
  const KIN = [[-50, -55, 13], [-52, 1, 12], [52, -55, 7], [14, 54, 8], [48, 13, 5], [36, -16, 7], [56, 40, 6], [40, 44, 5], [34, 57, 5], [-54, 45, 5], [2, 14, 4], [26, 13, 3], [-15, -36, 5], [-12, 57, 7], [28, -57, 4]];
  function nen(p, i, j, o = {}) {
    const x0 = -66 + i * 44, z0 = -66 + j * 44, trong = (x, z) => x >= x0 && x < x0 + 44 && z >= z0 && z < z0 + 44, C2 = ['#d9bf62', '#eedb92', '#d2c46a', '#e8cb74', '#c9c270'];
    for (let k = 0; k < 9; k++) { const x = x0 + 7 + rnd(k, i + j * 3) * 30, z = z0 + 7 + rnd(k + 9, i * 5 + j) * 30, r = 3.5 + rnd(k, 7) * 4; if (onR(x, z, r * 1.25) || inHub(x, z, r)) continue; blob(p, x, z, r * 1.2, r * .9, C2[(k + i + j) % 5], .004 + k * .0045, k); }
    for (const [k, [x, z]] of CHO.entries()) if (trong(x, z)) { blob(p, x, z, 10.6, 7.6, '#f1dfa6', .045, k + 2, 22); blob(p, x, z, 8.8, 5.9, '#f6e8b8', .055, k + 3, 22); }
    for (const { w, q } of LOI) for (const [k, col, y] of [[w, '#d6b271', .07], [w - .9, '#efd6a2', .085]]) {
      const T = p.T, P = [], N = [], I = []; for (let a = 0; a < q.length - 1; a++) { const A = q[a], B = q[a + 1], mx = (A[0] + B[0]) / 2, mz = (A[1] + B[1]) / 2; if (!trong(mx, mz) || onR(mx, mz, .3) || hyp(mx + 24, mz - 2) < 14.2) continue; const e = (u, v) => { const l = hyp(v[0] - u[0], v[1] - u[1]) || 1; return [-(v[1] - u[1]) / l, (v[0] - u[0]) / l]; }, n1 = e(q[max(0, a - 1)], B), n2 = e(A, q[min(q.length - 1, a + 2)]), b = P.length / 3, h1 = k / 2 * (1 + .06 * sin(a * 1.9)), h2 = k / 2 * (1 + .06 * sin(a * 1.9 + 1.9)); P.push(A[0] + n1[0] * h1, 0, A[1] + n1[1] * h1, A[0] - n1[0] * h1, 0, A[1] - n1[1] * h1, B[0] + n2[0] * h2, 0, B[1] + n2[1] * h2, B[0] - n2[0] * h2, 0, B[1] - n2[1] * h2); for (let s = 0; s < 4; s++) N.push(0, 1, 0); I.push(b, b + 2, b + 1, b + 1, b + 2, b + 3); }
      if (P.length) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setIndex(I); p.raw(g, 0, y, 0, 1, 1, 1, col, { flat: 1 }); }
      const E = q[q.length - 1]; if (trong(E[0], E[1]) && !onR(E[0], E[1], 2)) blob(p, E[0], E[1], k * .72, k * .66, col, y + .004, 1, 14);
    }
    const st = o.st || 4.2; for (let a = x0 + 1; a < x0 + 43; a += st) for (let b = z0 + 1; b < z0 + 43; b += st) {
      const x = a + rnd(a, b) * st, z = b + rnd(b, a) * st, d = sin(x * .21 + 1) + sin(z * .19 + x * .07) + rnd(a + 3, b) * 1.5; if (d < .25 || onR(x, z, 1.4) || inHub(x, z, 2.2)) continue; if (CHO.some(c => Math.abs(x - c[0]) < 10 && Math.abs(z - c[1]) < 7)) continue; if (KIN.some(c => hyp(x - c[0], z - c[1]) < c[2])) continue; if (LOI.some(l => l.q.some(c => hyp(x - c[0], z - c[1]) < l.w / 2 + 1.2))) continue;
      const mep = max(Math.abs(x), Math.abs(z)) > 58 ? 1.35 : 1, s = (.75 + .6 * rnd(b, a + 1)) * mep; tuft(p, x, z, s, (Math.abs(a * 3 + b) | 0) % 4); if (rnd(a, b + 5) > .82) bloom(p, x + .7, z + .3, ['#ff8f6b', '#ffffff', '#c79bff', '#ff7aa2'][(Math.abs(a + b) | 0) % 4], 1.1);
    }
  }
  const kopje = (p, x, z, s, k = 0) => { lod(.5, () => { mesa(p, x, 0, z, 2.6 * s, 1.5 * s, 2 * s, S3, k, { top: S2 }); mesa(p, x - .5 * s, 1.35 * s, z - .2 * s, 1.8 * s, 1.2 * s, 1.4 * s, S1, k + 1, { top: S4 }); rock(p, x + .6 * s, 2.8 * s, z, .85 * s, .7 * s, .8 * s, S2, k, { top: S4 }); }); p.post(x, z, 2 * s); };
  const manh = (i, j, f, o) => [i, j, p => { nhe(p); nen(p, i, j, o); f(p); }];

  // ===== (0,0) TẢNG ĐÁ SƯ TỬ =====
  const daSuTu = p => {
    p.at(-50, 0, -55, 0, q => {
      mesa(q, 1.5, 0, -3, 12.5, 4.2, 6.6, S3, 0, { top: S1 }); mesa(q, 4, 3.8, -3.4, 8.8, 3.6, 5.4, S1, 1, { top: S2 }); lod(.5, () => { mesa(q, 5.6, 7, -3.6, 5.4, 2.6, 4.2, S2, 2, { top: S4 }); mesa(q, -3, 3.6, -2.4, 5.4, 5.4, 4.4, S1, 3, { top: S2 }); });
      rock(q, 11.4, 1.6, 1.2, 3, 3, 3, S1, 1, { top: S2 }); rock(q, -11, 1, -2, 2.4, 2, 2.6, S2, 2, { top: S4 });
      // bờm: những phiến đá xoè quanh mặt
      for (let i = 0; i < 15; i++) { const a = i / 15 * 2 * PI + .2, r = 4.35 + .3 * (i % 2); q.raw(mem('bom', T => { const n = 7, P = [], I = []; [[-1, .5], [-.3, 1], [.4, .85]].forEach(([Y, k], m) => { for (let e = 0; e < n; e++) { const A = e / n * 2 * PI, w = k * (.9 + .2 * rnd(e, m)); P.push(cos(A) * w, Y, sin(A) * w); } }); P.push(0, 1, 0); for (let m = 0; m < 2; m++) for (let e = 0; e < n; e++) { const u = m * n + e, v = m * n + (e + 1) % n; I.push(u, u + n, v, v, u + n, v + n); } for (let e = 0; e < n; e++) I.push(2 * n + e, 3 * n, 2 * n + (e + 1) % n); return flatGeo(T, P, I); }), -3 + cos(a) * r, 8.7 + sin(a) * r * .95, .9 - .3 * (i % 2), 1.3, 2.2, 1.2, i % 3 ? (i % 2 ? '#a95a30' : '#c26d38') : '#d5853f', { rz: a - PI / 2, top: '#dd9450' }); }
      // mặt
      orb(q, -3, 8.7, 1.4, 3.9, '#e3ae6c', { k: 3, sz: .72, top: '#f3cd8d' }); for (const s of [-1, 1]) {
        orb(q, -3 + s * 3, 12, 1.2, 1.15, '#d9994f', { sz: .6 }); orb(q, -3 + s * 3, 11.95, 1.75, .7, '#a95a30', { sz: .4 }); arc(q, -3 + s * 1.5, 9.35, 4.02, .72, .13, '#7a4226', 0, { ry: s * .3 }); for (let i = -1; i < 2; i++) bar(q, [-3 + s * (1.5 + i * .55), 8.72 + i * i * .16, 4.12 - i * i * .02], [-3 + s * (1.5 + i * .72), 8.42 + i * i * .16, 4.2], .06, '#7a4226', 4);
        orb(q, -3 + s * .78, 7.45, 4.1, 1.05, '#f8e0b2', { k: 1, sz: .7 }); for (let i = 0; i < 3; i++) orb(q, -3 + s * (.75 + i * .28), 7.45 + (i % 2) * .3, 4.8 - i * .06, .09, '#a9764a', { k: 0 }); orb(q, -3 + s * 2.35, 7.9, 3.35, .55, '#f0a07a', { sz: .4, ry: s * .5 }); arc(q, -3 + s * .5, 6.95, 4.82, .5, .09, '#7a4226', 0);
      }
      orb(q, -3, 6.55, 3.7, .75, '#f0cf98', { k: 2 }); orb(q, -3, 8.3, 4.5, .62, '#8c4e25', { k: 2, sx: 1.35, sy: .8 }); orb(q, -3.2, 8.5, 4.95, .16, '#d98f6a', { k: 0 });
      // hai chân trước dài như bậc đá
      for (const s of [-1, 1]) { q.at(-3 + s * 3.7, 0, 4.6, 0, e => { loft(e, [[0, 1.5, -5, 1.7, 1.7], [0, 1.25, -1, 1.45, 1.35], [0, 1.1, 2.8, 1.55, 1.25], [0, 1, 4, 1.2, .9], [0, .9, 4.6, .3, .3]], { n: 6, seg: 8, col: '#dba462', top: '#efc887' }); for (const k of [-1, 0, 1]) { orb(e, k * .85, .75, 4 - Math.abs(k) * .3, .72, '#eec688'); } e.solid(0, 0, 3.4, 8.6); }); }
      // đuôi vòng ra trước, chùm đuôi là bụi cỏ
      loft(q, [[11, 3.2, -1, .9], [15, 1.3, 1, .75], [14.6, .7, 5, .62], [11, .6, 7.4, .5]], { n: 10, seg: 6, col: i => (i % 3 ? '#dba462' : '#cf9350'), side: [0, 1, 0] }); for (let i = 0; i < 6; i++) tuft(q, 10.4 - (i % 3) * .5, 7 + (i % 2) * .7, 1.9, 1); q.post(14.8, 1.8, 1); q.post(12.8, 6.4, .9);
      q.solid(1.5, -3.2, 23, 10); for (const [x, y, z, s] of [[7, 9.5, -3, 1.5], [3.5, 9.4, -5, 1.4], [10.5, 7.2, -1.4, 1.3], [9.5, 4.1, 1.6, 1.4], [-9, 4, 0, 1.4], [6, 7.2, .8, 1.2]]) tuft(q, x, z, s, 2, y);
      q.at(5.6, 9.2, -4.4, 0, e => { loft(e, [[0, 0, 0, .3], [.4, 2, 0, .2]], { n: 2, seg: 5, col: '#8d6242' }); canopy(e, -.6, 2.6, 0, 2.6, 1, 2, 1); canopy(e, 1.6, 1.9, .3, 2.2, .9, 1.7, 3); });
    });
    // nhà sư tử ngủ trưa giữa hai chân đá
    blob(p, -53, -47.5, 2.6, 4, '#e2bd77', .1, 1); lod(.6, () => p.at(-53.2, .05, -49, .15, q => lion(q, { mane: 1, ngu: 1 }), 1.35)); p.post(-53.2, -49, 1.4); p.solid(-53, -51.2, 4.2, 3.4);
    p.at(-41.6, 0, -43.8, -.5, q => { mesa(q, 0, 0, 0, 2.6, .8, 2, S2, 4, { top: S4 }); lod(.6, () => q.at(0, .78, 0, 0, e => lion(e, {}), 1.15)); q.post(0, 0, 2.3); });
    dan(p, -46.8, .1, -43.4, 3, (q, i) => { if (i < 2) cat(q, i ? '#f3c878' : '#e8b05a'); else { q.box(0, 0, 0, .07, .07, .45, INK); wing(q, 0, 0, 0, .5, .7, '#7cc8f7'); } }, (o, i, t) => { const a = t * .9; if (i === 2) { o.x = cos(a) * 2; o.z = sin(a) * 1.4; o.y = 1.9 + sin(t * 2.3) * .4; o.ry = -a; o.sy = 1.2 + sin(t * 12) * 1.8; } else { const b = a - .55 - i * .5; o.x = cos(b) * 2; o.z = sin(b) * 1.4; o.y = Math.abs(sin(t * 4 + i)) * .45; o.ry = -b; o.rx = -sin(t * 8 + i * 2) * .14; } });
    // vách đá có tranh vẽ tay
    p.at(-62, 0, -34, .75, q => { mesa(q, 0, 0, -.9, 3.9, 5, 1.8, S1, 5, { top: S4 }); q.box(0, .25, -.1, 5, 3.65, 1.8, '#e9c18a'); q.solid(0, -.4, 7, 3);
      const f = .84, R2 = '#a8432f', K = '#5b3427'; for (const [x, y] of [[-1.7, 2.9], [-.7, 1.4]]) { q.box(x, y, f, .9, .35, .05, R2); for (const k of [-.35, -.15, .2, .38]) q.box(x + k, y - .4, f, .09, .45, .05, R2); q.box(x + .5, y + .2, f, .13, .7, .05, R2, { rz: -.35 }); q.box(x + .72, y + .8, f, .3, .14, .05, R2); }
      q.ring(1.6, 3, f, .38, .07, '#e8912f', { seg: 10 }); for (let i = 0; i < 8; i++) q.box(1.6 + cos(i * PI / 4) * .62, 2.95 + sin(i * PI / 4) * .62, f, .1, .12, .05, '#e8912f'); for (const [x, y, c] of [[.6, 1.1, K], [2.1, .95, '#e8912f']]) { orb(q, x, y, f, .2, c, { sz: .2 }); for (let i = 0; i < 5; i++) q.box(x + (i - 2) * .11, y + .12, f, .07, .3 - Math.abs(i - 2) * .04, .05, c, { rz: -(i - 2) * .22 }); } });
    // cây xương rồng nến, bụi, mép tây
    for (const [x, z, s] of [[-63.4, -44, 1.25]]) p.at(x, 0, z, 1, q => { loft(q, [[0, 0, 0, .4], [0, 2, 0, .32]], { n: 1, seg: 6, col: WOOD2 }); for (let i = 0; i < 6; i++) { const a = i * 1.26, r = i ? 1.25 : 0; loft(q, [[0, 1.8, 0, .25], [cos(a) * r, 2.7, sin(a) * r, .3], [cos(a) * r * 1.1, 4.4 + i % 3 * .5, sin(a) * r * 1.1, .24], [cos(a) * r * 1.1, 4.8 + i % 3 * .5, sin(a) * r * 1.1, .06]], { n: 3, seg: 4, col: '#5c8f55', top: '#9dc56c', side: [.7, 0, .7] }); } q.post(0, 0, 1); }, s);
    acacia(p, -29, -52, 1.45, { nhe: 1 }); kopje(p, -27, -44.5, .75, 1); aloe(p, -38.5, -40.5, 1.3); bush(p, -24.8, -48, 1.2); bush(p, -57, -29.5, 1.1);
    // khúc cây khô, tắc kè hoa
    p.at(-55.5, 0, -25.6, .35, q => { loft(q, [[-2.4, .45, 0, .5], [0, .5, .1, .44], [2.3, .42, -.1, .34]], { n: 5, seg: 8, col: '#b98d63', cap: 1 }); bar(q, [.6, .6, 0], [1.5, 1.7, .4], .14, '#b98d63'); q.solid(0, 0, 4.8, .9); lod(.65, () => q.at(-.7, .95, 0, 1.2, e => { loft(e, [[0, .15, -.9, .04], [0, .2, -.45, .14], [0, .24, 0, .2, .24], [0, .3, .42, .2, .2], [0, .28, .68, .04]], { n: 9, seg: 7, col: i => ['#59c08a', '#ffd45e', '#59c08a', '#ff8f6b'][i % 4] }); for (const s of [-1, 1]) { orb(e, s * .19, .42, .42, .11, '#8fe0b0'); orb(e, s * .25, .42, .47, .05, INK, { k: 0 }); } e.ring(0, .3, -.98, .16, .05, '#59c08a', { seg: 7, ry: PI / 2 }); }, 1.3)); });
  };

  // ===== (1,0) CỔNG HƯƠU, LÀNG CHỒN ĐẤT =====
  const congHuou = p => {
    for (const s of [-1, 1]) { giraffe(p, s * 11.9, -57, 2.45, -s * PI / 2, { q: .52 }); }
    p.sign(0, 8.4, -56.8, 'THẢO NGUYÊN', { w: 8.4, h: 2, bg: '#ffe3a0', fg: '#8a4a24', frame: WOOD2 }); p.sign(0, 8.4, -57.25, 'THẢO NGUYÊN', { w: 8.4, h: 2, bg: '#ffe3a0', fg: '#8a4a24', frame: WOOD2, ry: PI });
    for (const s of [-1, 1]) { bar(p, [s * 3.8, 10.4, -57], [s * 5, 12.1, -57], .09, WOOD2, 4); for (let i = 0; i < 6; i++) orb(p, s * (4.35 - i * .62), 10.6 + (i % 2) * .12, -56.9, .34, ['#ff7aa2', SUN, '#ffffff'][i % 3], { k: 0 }); for (let i = 0; i < 4; i++) bloom(p, s * (9.6 + i * .7), -51 + (i % 2) * .8, [RED, SUN, '#ffffff', ORANGE][i], 1.3); }
    p.raw(mem('tim', T => { const s = new T.Shape(); s.moveTo(0, -.9); s.bezierCurveTo(-1.6, .2, -.9, 1.2, 0, .5); s.bezierCurveTo(.9, 1.2, 1.6, .2, 0, -.9); return new T.ExtrudeGeometry(s, { depth: .3, bevelEnabled: false, curveSegments: 5 }).translate(0, 0, -.15); }), 0, 12.3, -57, 1.1, 1.1, 1.1, '#ff6f7d');
    // làng chồn đất: ụ cát nhiều cửa
    p.at(-16, 0, -37, 0, q => { blob(q, 0, 0, 5, 4, '#e7c27c', .06, 2); for (const [x, z, a, h] of [[0, -1, 2.6, 1.5], [-2.6, .9, 1.7, 1], [2.2, 1.3, 1.6, .9]]) lod(.5, () => orb(q, x, 0, z, a, '#dcaf67', { k: 3, sy: h / a, top: '#efd08e' })); for (const [x, y, z] of [[0, .75, 1.05], [-2.6, .45, 2.1], [2.2, .4, 2.6]]) { orb(q, x, y, z, .5, '#7a5236', { k: 2, sz: .5 }); arc(q, x, y, z + .12, .52, .11, '#b98838', 1); } q.post(0, -1, 2.3); q.post(-2.6, .9, 1.3); q.post(2.2, 1.3, 1.2); q.box(-1.2, 1.2, -.6, .07, 1.2, .07, WOOD2); q.box(-.95, 2.1, -.6, .5, .3, .05, RED); });
    dan(p, -16, 0, -37, 6, (q, i) => { const c = i % 2 ? '#dcae78' : '#c99763'; loft(q, [[0, 0, 0, .24, .22], [0, .5, 0, .25, .24], [0, 1, .02, .15, .15], [0, 1.2, .04, .23, .22], [0, 1.42, .04, .18, .18], [0, 1.5, .04, .03, .03]], { n: 9, seg: 7, col: c }); orb(q, 0, .5, .14, .18, '#f6dfb6', { sy: 1.6, sz: .7 }); orb(q, 0, 1.16, .25, .1, '#f6dfb6', { k: 0, sz: 1.4 }); orb(q, 0, 1.2, .4, .04, INK, { k: 0 }); for (const s of [-1, 1]) { orb(q, s * .1, 1.29, .22, .075, '#6b4632', { k: 0 }); orb(q, s * .1, 1.3, .28, .035, INK, { k: 0 }); orb(q, s * .2, 1.38, 0, .07, '#6b4632', { k: 0 }); bar(q, [s * .2, .85, .05], [s * .08, .6, .3], .05, c, 3); } if (i === 0) { q.cyl(0, 1.38, .04, .22, .12, RED, { seg: 7 }); q.cone(0, 1.48, .04, .14, .2, RED, { seg: 6 }); } }, (o, i, t) => {
      const V = [[0, 1.45, -1], [-2.6, .95, .8], [2.2, .85, 1.3], [-4.6, 0, 1.6], [4.4, 0, .2], [.3, 0, 3.6]][i]; o.x = V[0]; o.z = V[2]; const h = i < 3 ? 0 : max(-1.7, min(0, sin(t * .8 + i * 2.1) * 3 + .6)); o.y = V[1] + h; o.ry = sin(t * .7 + i * 1.7) * 1.1; o.s = i ? 1.15 : 1.5; o.sy = 1 + sin(t * 2 + i) * .03; });
    // đá thăng bằng
    p.at(15.5, 0, -45.5, 0, q => { mesa(q, 0, 0, 0, 3, 1.8, 2.4, S3, 1, { top: S1 }); rock(q, -.3, 3, 0, 1.5, 1.5, 1.4, S2, 2); mesa(q, .3, 4.1, 0, 2.8, 1.2, 2.1, S1, 2, { top: S4 }); rock(q, .1, 6.1, 0, 1, .95, 1, S2, 3, { top: S4 }); orb(q, .3, 7.2, 0, .5, S4, { sy: .7 }); q.post(0, 0, 2.7); });
    // cây tán dù lớn, báo ngủ trên cành
    acacia(p, 16.6, -30, 1.75, { seed: 1 }); p.at(12, 3.6, -28.3, 0, q => { loft(q, [[4.6, .6, -1.5, .4], [2, .1, -.2, .32], [-1.8, .3, .3, .2]], { n: 5, seg: 6, col: '#8d6242' }); lod(.65, () => q.at(.4, .38, .1, -PI / 2 + .1, e => { const S = loft(e, [[0, .3, -1.3, .05, .05], [0, .35, -1, .36, .34], [0, .36, 0, .36, .36], [0, .4, .7, .26, .3], [0, .42, .9, .1, .1]], { n: 8, seg: 8, col: '#f0be63' }); spots(e, S, 6, 6, '#7a4a2c', { off: 1.06 }); orb(e, 0, .5, 1.05, .37, '#f0be63', { k: 2 }); for (const s of [-1, 1]) { orb(e, s * .26, .8, 1, .12, '#c98a45', { k: 0 }); arc(e, s * .14, .52, 1.4, .08, .02, INK, 0); bar(e, [s * .3, .3, .4], [s * .52, -.7, .5], .1, '#f0be63', 5); bar(e, [s * .3, .3, -.8], [s * .5, -.6, -.8], .1, '#f0be63', 5); } orb(e, 0, .4, 1.4, .13, CREAM); loft(e, [[0, .3, -1.2, .08], [.1, -.4, -1.5, .07], [.2, -1.2, -1.3, .07]], { n: 5, seg: 4, col: i => (i % 2 ? '#7a4a2c' : '#f0be63') }); })); });
    dan(p, 0, 0, -44, 7, (q, i) => { orb(q, 0, 0, 0, .3, '#fff8ea', { sz: 1.9, sy: .8 }); q.cone(0, 0, .5, .1, .5, ORANGE, { seg: 4, rx: PI / 2 }); wing(q, 0, .05, 0, 1.6, .8, i % 2 ? '#ffffff' : '#ffd9c9'); }, (o, i, t) => { const a = t * .28 + i * .16 * (i % 2 ? 1 : -1); o.x = cos(a) * (15 + (i >> 1)); o.z = sin(a) * (12 + (i >> 1)); o.y = 18 + sin(t + i) * .5; o.ry = -a; o.sy = .5 + sin(t * 5 + i) * 1.3; });
    acacia(p, -19, -61, 1.35); acacia(p, 19.6, -62, 1.2, { nhe: 1 }); aloe(p, -10, -27.5, 1.2); aloe(p, 10.6, -39, 1.2); bush(p, -20, -48, 1.3); bush(p, 20, -52, 1.1); lantern(p, -9.6, -40); lantern(p, 9.4, -24.5);
  };

  // ===== (2,0) NGỰA VẰN KHỔNG LỒ, CỐI GIÓ =====
  const nguaVan = p => {
    const ry = -.6; zebra(p, 52, -54, 3.9, ry, { co: 1, q: .75 }); p.at(52, 0, -54, ry, q => q.part(0, 2, .75, e => e.at(0, 0, 0, ry, r => lod(.75, () => zebraHead(r)), 3.9), (g, t) => nod(g, ry, sin(t * .7) * .07 + max(0, sin(t * .23)) * .16, sin(t * .4) * .13)), 3.9);
    zebra(p, 38, -52, 1.15, 1.9); zebra(p, 60, -41.5, .75, -1.1);
    // cối gió bơm nước
    p.at(27.5, 0, -57, 0, q => { for (const a of [-1, 1]) for (const b of [-1, 1]) bar(q, [a * 1.9, 0, b * 1.9], [a * .3, 11.6, b * .3], .15, WOOD, 5); for (let i = 0; i < 4; i++) { const y = 1.6 + i * 2.5, w = 1.9 - y * .138, w2 = 1.9 - (y + 2.3) * .138; for (const s of [-1, 1]) { bar(q, [-w, y, s * w], [w, y, s * w], .08, WOOD2, 4); bar(q, [s * w, y, -w], [s * w, y, w], .08, WOOD2, 4); bar(q, [-w, y, s * w], [w2, y + 2.3, s * w2], .06, WOOD2, 3); } } q.cyl(0, 11.4, 0, .5, .8, TEAL, { seg: 8 }); bar(q, [0, 11.9, 1.1], [0, 11.9, -3], .1, INK, 4); q.box(0, 11.2, -3.4, .12, 1.7, 1.9, RED); q.box(0, 11.8, -3.4, .14, .5, 1.92, CREAM); q.solid(0, 0, 4.4, 4.4);
      q.part(0, 11.9, 1.15, e => { e.ring(0, 0, 0, 2.5, .09, '#ffffff', { seg: 18 }); e.ring(0, 0, 0, 1.1, .07, '#ffffff', { seg: 10 }); for (let i = 0; i < 12; i++) { const a = i * PI / 6; e.box(cos(a) * .9, sin(a) * .9, 0, .62, 1.6, .07, i % 3 ? '#fff3d6' : RED, { rz: a - PI / 2, ry: .35 }); } e.cyl(0, 0, -.1, .3, .35, SUN, { rx: PI / 2, seg: 8 }); }, (g, t) => { g.rotation.z = -t * 1.1; });
      // máng nước
      bar(q, [2, .8, 1.5], [4.6, .9, 3.3], .12, '#8fa3b8', 5); q.at(6, 0, 4.6, -.3, e => { e.cyl(0, 0, 0, 2, .75, '#b9c3cf', { seg: 14, open: true }); e.ring(0, .75, 0, 2, .12, '#8fa3b8', { rx: PI / 2, seg: 14 }); e.cyl(0, .55, 0, 1.92, .05, '#6fd0f0', { seg: 14, flat: 1 }); e.cyl(.5, .6, .3, .8, .02, '#a5e6f8', { seg: 10, flat: 1 }); e.post(0, 0, 2.1); }); });
    // ổ trứng đà điểu, mẹ đà điểu ngó nghiêng
    p.at(60, 0, -47.5, 0, q => { q.ring(0, .22, 0, 1.7, .32, STRAW, { rx: PI / 2, seg: 14 }); q.cyl(0, 0, 0, 1.6, .2, '#cf9f48', { seg: 12 }); for (const [x, z] of [[-.6, -.4], [.55, -.5], [0, .6], [-.1, -.2]]) orb(q, x, .65, z, .5, '#fff5df', { k: 2, sy: 1.25 }); q.post(0, 0, 1.9); });
    dan(p, 61, 0, -50.5, 2, (q, i) => { const c = i ? '#8d7463' : '#4a3f55'; orb(q, 0, 2, 0, .85, c, { k: 2, sz: 1.25, sy: .85 }); for (const s of [-1, 1]) { orb(q, s * .62, 2, -.15, .55, c, { sx: .5, sz: 1.5 }); bar(q, [s * .25, 1.5, 0], [s * .28, .1, .1], .09, '#f2b196', 4); q.box(s * .28, 0, .22, .22, .1, .5, '#f2b196'); } for (let k = 0; k < 5; k++) orb(q, (k - 2) * .2, 2.35, -1.15, .35, '#ffffff', { k: 0, sy: 1.3, rx: -.5 }); loft(q, [[0, 2.2, .75, .22], [0, 2.9, 1.1, .11], [0, 3.8, 1.1, .1], [0, 4.1, 1.2, .1]], { n: 6, seg: 6, col: '#f2b196' }); orb(q, 0, 4.2, 1.28, .27, '#f2b196', { k: 1, sz: 1.2 }); q.cone(0, 4.15, 1.5, .13, .4, ORANGE, { seg: 4, rx: PI / 2 }); for (const s of [-1, 1]) eye(q, s * .2, 4.3, 1.4, .1, s); }, (o, i, t) => { o.x = i ? -4 : 0; o.z = i ? 2.4 : 0; o.ry = (i ? 1.1 : -.5) + sin(t * .5 + i * 2) * .5; o.rx = max(0, sin(t * .6 + i * 2.5)) * .2; o.s = i ? .9 : 1.1; o.y = Math.abs(sin(t * 2.2 + i)) * .06; });
    // hàng rào thấp, cây, đá
    p.fence(24, -24.5, 36, -23.8, '#c9955c'); acacia(p, 26.5, -28, 1.15, { nhe: 1 }); acacia(p, 63, -61, 1.7); acacia(p, 37, -63, 1.35, { nhe: 1 }); kopje(p, 63, -26.5, .9, 2); aloe(p, 39.5, -46.6, 1.2); aloe(p, 36.8, -24.8, 1); bush(p, 24.6, -44, 1.3); bush(p, 62, -36, 1.1); lantern(p, 46.6, -38.6);
    p.at(46, 0, -44.5, 0, q => { blob(q, 0, -.6, 2, 1.4, '#d8b06a', .1, 3, 12); for (let i = 0; i < 5; i++) tuft(q, -1.6 + i * .8, -1.6 + (i % 2) * .3, 1.3, i); });
  };

  // ===== (0,1) HỐ NƯỚC, VOI KHỔNG LỒ =====
  const hoNuoc = p => {
    blob(p, -52, 2, 11.4, 13, '#d9b878', .052, 3, 26); blob(p, -52, 2, 9.9, 11.4, '#c39f66', .061, 3, 26); blob(p, -52, 2, 9.4, 10.8, '#46b3d9', .1, 3, 26); blob(p, -52.4, 1.6, 7.4, 8.6, '#62c8e8', .12, 4, 22); blob(p, -53, 0, 4, 4.4, '#8adcf2', .14, 5, 16);
    for (const [x, z, r] of [[-52, -3, 7.6], [-52, 6.5, 7.6], [-51, 2, 8.6]]) p.post(x, z, r);
    for (let i = 0; i < 15; i++) { const a = i * .42 + .3; if (a > 5.9 || (a > .1 && a < .5)) continue; const x = -52 + cos(a) * 10.6, z = 2 + sin(a) * 12.2; if (i % 3 === 0) lod(.5, () => rock(p, x, .2, z, 1, .7, .9, i % 2 ? S2 : S4, i)); else if (i % 3 === 1) for (let k = 0; k < 4; k++) { const h = 1.5 + k * .35; p.cyl(x + k * .28, 0, z - k * .2, .05, h, '#87a748', { seg: 3, open: true }); p.cyl(x + k * .28, h - .3, z - k * .2, .12, .55, '#8a5a34', { seg: 5 }); } else { tuft(p, x, z, 1.4, 2); } }
    for (const [x, z, f] of [[-47, 9, 1], [-49, 10.6, 0], [-46.4, -4.4, 0], [-55, 9.5, 1]]) { p.cyl(x, .13, z, .9, .06, '#6cb65a', { seg: 9 }); if (f) { for (let k = 0; k < 5; k++) orb(p, x + cos(k * 1.26) * .25, .38, z + sin(k * 1.26) * .25, .22, '#ffb3cf', { k: 0, sy: 1.3 }); orb(p, x, .45, z, .14, SUN, { k: 0 }); } }
    // voi khổng lồ phun nước, voi con đội hoa
    const ry = .95; lod(.7, () => elephant(p, -57, -13.5, 2.75, ry, { hoa: 1 })); lod(.5, () => elephant(p, -40.6, -12.6, .85, -1.0, { baby: 1, c: '#a9bbd8' }));
    const hx = -57 + 4.75 * 2.75 * sin(ry), hz = -13.5 + 4.75 * 2.75 * cos(ry), hy = 3.95 * 2.75;
    dan(p, hx, hy, hz, 20, (q, i) => q.raw(mem('giot', T => new T.IcosahedronGeometry(1, 0)), 0, 0, 0, .13 + (i % 3) * .04, .19 + (i % 3) * .05, .13 + (i % 3) * .04, i % 2 ? '#a9e6fb' : '#ffffff', { flat: 1 }), (o, i, t) => { const u = (t * .42 + i / 20) % 1, b = (i % 5 - 2) * .16; o.x = u * 6 * sin(ry * .4 + b); o.z = u * 7 * cos(ry * .4 + b); o.y = 6.2 * u * 2.2 - 21 * u * u * 1.05 - u * 2; o.s = .55 + u * .55; if (o.y < -hy + .3) o.y = -hy + .3; });
    // hà mã ngâm mình, rùa trên lưng, sóng tròn
    dan(p, -52, 0, 3, 4, (q, i) => { const c = i % 2 ? '#a58bb0' : '#b79ac0'; if (i === 3) { q.cyl(0, .3, 0, 1.1, .3, '#a77b4f', { seg: 7, rz: .05 }); orb(q, 0, .7, 0, .5, '#6fae5a', { k: 2, sy: .7 }); orb(q, 0, .72, .58, .2, '#a9d47c'); for (const s of [-1, 1]) { orb(q, s * .09, .8, .74, .04, INK, { k: 0 }); orb(q, s * .42, .55, .3, .16, '#a9d47c', { k: 0 }); } return; } orb(q, 0, .1, -1.6, 1.3, c, { k: 2, sy: .62, sz: 1.35 }); orb(q, 0, .55, .3, .78, c, { k: 2, sy: .85 }); orb(q, 0, .42, 1.05, .78, '#cbb0d2', { k: 2, sy: .62, sz: .85 }); for (const s of [-1, 1]) { orb(q, s * .36, 1.18, .25, .2, c); eye(q, s * .36, 1.2, .4, .11); orb(q, s * .55, 1.12, -.2, .17, '#ff9fb2', { k: 0 }); orb(q, s * .25, .85, 1.45, .08, '#7a5f86', { k: 0 }); orb(q, s * .62, .62, .85, .13, '#ffa9b5', { k: 0 }); } arc(q, 0, .42, 1.72, .32, .035, '#7a5f86', 0); if (i === 1) orb(q, .2, 1.36, -.5, .16, SUN, { k: 0 }); }, (o, i, t) => { const V = [[2.6, 5, -.3], [-3.4, 3.4, .6], [-1, 7.6, .1], [3.8, -2.4, -.6]][i]; o.x = V[0] + sin(t * .2 + i) * .5; o.z = V[1]; o.ry = V[2] + sin(t * .3 + i * 2) * .3; o.y = i === 3 ? sin(t * 1.4) * .06 : -.12 - max(0, sin(t * .5 + i * 2.2) - .4) * 1; });
    // hồng hạc
    dan(p, -46, 0, 15.6, 4, (q, i) => { const c = i % 2 ? '#ff9db5' : '#ff86a6'; orb(q, 0, 2, 0, .5, c, { k: 2, sz: 1.45, sy: .85 }); q.cone(0, 2.1, -.55, .3, .7, '#ff6d92', { seg: 5, rx: -1.9 }); bar(q, [.12, 0, 0], [.12, 1.7, 0], .045, '#f07a90', 3); bar(q, [-.12, 1.7, 0], [-.1, 1.1, .35], .045, '#f07a90', 3); bar(q, [-.1, 1.1, .35], [-.06, 1.35, -.1], .045, '#f07a90', 3); loft(q, [[0, 2.1, .6, .16], [0, 2.5, 1.05, .1], [0, 3.1, .85, .09], [0, 3.6, .75, .09], [0, 3.75, 1, .1]], { n: 8, seg: 5, col: c }); orb(q, 0, 3.72, 1.08, .19, c); q.cone(0, 3.68, 1.2, .1, .42, INK, { seg: 4, rx: 2 }); for (const s of [-1, 1]) orb(q, s * .15, 3.78, 1.14, .05, INK, { k: 0 }); }, (o, i, t) => { const V = [[0, 0], [2, 1.6], [-2.4, 1.3], [4.3, -.2], [-4.8, 2.6], [.4, 3.2]][i]; o.x = V[0]; o.z = V[1]; o.ry = 2.6 + i * 1.1 + sin(t * .3 + i) * .4; o.rx = max(0, sin(t * .5 + i * 1.6) - .3) * .75; o.s = .95 + (i % 3) * .12; });
    // sàn gỗ ngắm hố nước, ống nhòm
    p.at(-40, 0, 3, 0, q => { q.box(0, 0, 0, 5, .16, 6.4, '#b98350'); for (let i = 0; i < 7; i++) q.box(0, .1, -2.75 + i * .92, 5.06, .1, .8, i % 2 ? '#d3a068' : '#c9955c'); for (let i = 0; i < 5; i++) q.box(-2.4, 0, -3 + i * 1.5, .2, 1.4, .2, WOOD2); q.box(-2.4, 1.3, 0, .24, .16, 6.4, WOOD); q.box(-2.4, .75, 0, .12, .1, 6.2, WOOD); q.solid(-2.4, 0, .5, 6.4); for (const z of [-1.4, 1.6]) { q.cyl(-1.7, .16, z, .09, 1.35, '#5b6478', { seg: 5 }); for (const s of [-1, 1]) { q.cyl(-1.25, 1.6, z + s * .17, .15, 1, TEAL, { rz: PI / 2, seg: 7 }); q.cyl(-2.2, 1.6, z + s * .17, .19, .12, SUN, { rz: PI / 2, seg: 7 }); } q.post(-1.7, z, .3); } });
    p.cyl(-38, 0, -1.6, .1, 2.6, WOOD2, { seg: 5 }); bien(p, -37.8, 2, -1.52, 'HỐ NƯỚC', { w: 3, h: .9, bg: '#8fdcff', fg: '#24506b', ry: 1.1 }); p.post(-38, -1.6, .3);
    // mép tây: cọ, đá, cây
    for (const [x, z, s] of [[-63.5, 9, 1.5], [-61.5, 16, 1.25], [-64, 20, 1.6]]) palm(p, x, z, s); acacia(p, -29, -19, 1.1, { nhe: 1 }); acacia(p, -56, 20.5, 1.2, { nhe: 1 }); bush(p, -36, 13.6, 1.2); bush(p, -35.6, -9.6, .9); aloe(p, -34.8, 10, 1.1); aloe(p, -65, -3, 1.4); lantern(p, -34.4, -4.6); lantern(p, -34.4, 7);
  };

  // ===== (1,1) QUÁN NƯỚC, CỤ RÙA =====
  const giua = p => {
    // quán nước mái tranh
    p.at(2, 0, 13.4, 0, q => { blob(q, 0, .3, 4.6, 3.6, '#e3c081', .1, 1, 16); for (let i = 0; i < 6; i++) { const a = i * PI / 3 + PI / 6; q.cyl(cos(a) * 2.9, 0, sin(a) * 2.4, .15, 3.1, WOOD2, { seg: 5 }); } thatch(q, 0, 3.1, 0, 3.9, 2.6); q.cyl(0, 0, 0, 2.3, 1.15, '#d9a05c', { seg: 12, open: true }); q.cyl(0, 1.1, 0, 2.55, .16, '#f0cd8e', { seg: 12 }); q.cyl(0, 1.15, 0, 1.2, .14, WOOD2, { seg: 10 }); for (let i = 0; i < 12; i++) q.box(cos(i * PI / 6) * 2.3, .3, sin(i * PI / 6) * 2.3, .4, .5, .06, i % 2 ? RED : TEAL, { ry: -i * PI / 6 + PI / 2 }); q.solid(0, 0, 5.4, 4.8);
      for (const [a, c] of [[1.2, '#ff8f4d'], [1.75, '#ffd23f'], [2.2, '#ff6f7d'], [.7, '#8fd45e']]) { const x = cos(a) * 1.95, z = sin(a) * 1.95; q.cyl(x, 1.26, z, .16, .5, c, { r2: .2, seg: 7 }); q.cyl(x + .06, 1.6, z, .03, .4, '#ffffff', { seg: 3 }); } for (let i = 0; i < 5; i++) orb(q, -1.5 + (i % 3) * .3, 1.42 + (i > 2 ? .26 : 0), 1.15 + (i % 2) * .16, .2, [ORANGE, RED, SUN][i % 3]); q.at(.1, 1.15, -.2, 0, e => monkey(e), .95); });
    bien(p, 2, 3.2, 17.05, 'QUÁN NƯỚC', { w: 3.6, h: .85, bg: '#fff3d6', fg: '#c0503a', frame: WOOD2 });
    for (const [x, z, c] of [[-3.2, 12.2, RED], [7, 14.2, TEAL]]) { p.cyl(x, 0, z, .3, .7, WOOD, { seg: 7 }); p.cyl(x, .7, z, .62, .16, c, { seg: 9 }); p.post(x, z, .6); }
    // cụ rùa khổng lồ, chim sáo trên mai
    p.at(15.5, 0, -14.5, -.35, q => { orb(q, 0, 1.4, 0, 2.7, '#8d7a3f', { k: 3, sy: .86, sz: 1.15, top: '#c7ad58' }); q.ring(0, 1.15, 0, 2.7, .3, '#a8924a', { rx: PI / 2, seg: 16 }); const S = (a, b) => [cos(a) * sin(b) * 2.75, 1.4 + cos(b) * 2.38, sin(a) * sin(b) * 3.15]; for (let i = 0; i < 13; i++) { const a = i < 1 ? 0 : i < 6 ? i * 1.257 : i * .898 + .3, b = i < 1 ? 0 : i < 6 ? .58 : 1.12, [x, y, z] = S(a, b); q.cyl(x, y - .05, z, i < 6 ? .72 : .66, .16, '#dcc470', { r2: .52, seg: 6, rx: sin(a) * b, rz: -cos(a) * b }); } for (const s of [-1, 1]) for (const z of [-1.7, 1.7]) { loft(q, [[s * 1.7, 1, z, .75], [s * 2.35, .5, z * 1.15, .62], [s * 2.5, .02, z * 1.2, .66]], { n: 4, seg: 7, col: '#a3b06a', side: [0, 0, 1] }); } q.post(0, -.6, 2.6); q.post(0, 1.4, 2.4); q.solid(0, .3, 3.4, 3.4);
      q.at(-.6, 3.7, -.2, .5, e => { orb(e, 0, .3, 0, .28, '#4fa3e0', { sz: 1.4 }); orb(e, 0, .65, .25, .2, '#4fa3e0'); e.cone(0, .62, .4, .07, .22, ORANGE, { seg: 4, rx: PI / 2 }); orb(e, 0, .26, .16, .2, ORANGE, { k: 0 }); for (const s of [-1, 1]) orb(e, s * .12, .7, .38, .04, INK, { k: 0 }); }); });
    p.at(15.5, 0, -14.5, -.35, q => q.part(0, 1.4, 2.5, e => e.at(0, 0, 0, -.35, r => { loft(r, [[0, -.2, -.3, .55], [0, .15, .7, .42], [0, .75, 1.3, .4]], { n: 5, seg: 8, col: '#a3b06a' }); orb(r, 0, 1.05, 1.65, .72, '#b4c078', { k: 2, sz: 1.15, sy: .9 }); for (const s of [-1, 1]) { eye(r, s * .42, 1.3, 2.12, .13, s * .5); orb(r, s * .58, .95, 1.98, .14, '#ffb29a', { k: 0 }); arc(r, s * .4, 1.52, 2.05, .19, .04, '#7d8a4c', 1); r.ring(s * .4, 1.3, 2.22, .24, .035, '#8a5a34', { seg: 9, ry: s * .35 }); } arc(r, 0, .98, 2.42, .26, .035, '#6b7540', 0); }), (g, t) => nod(g, -.35, sin(t * .6) * .1, sin(t * .37) * .28)));
    // cột chỉ đường, bảng bản đồ
    p.cyl(-9.4, 0, 11.4, .17, 4.4, WOOD2, { seg: 6 }); p.post(-9.4, 11.4, .35); [['🎈 Khí cầu', 3.5, '#ffd9a0', .12], ['🦒 Hươu', 2.65, '#ffe98f', -.12], ['⛺ Trại', 1.8, '#bfe6c8', .1]].forEach(([s, y, c, r]) => bien(p, -9.4, y, 11.62, s, { w: 2.7, h: .7, bg: c, ry: r })); orb(p, -9.4, 4.5, 11.4, .28, RED);
    p.cyl(-10.2, 0, -11.4, .17, 4.4, WOOD2, { seg: 6 }); p.post(-10.2, -11.4, .35); [['🦁 Đá sư tử', 3.5, '#ffd9a0', -.1], ['🐘 Hố nước', 2.65, '#c3ebff', .1], ['🦓 Ngựa vằn', 1.8, '#ffffff', -.08]].forEach(([s, y, c, r]) => bien(p, -10.2, y, -11.18, s, { w: 2.9, h: .7, bg: c, ry: r })); orb(p, -10.2, 4.5, -11.4, .28, TEAL);
    // xe sọc vằn chờ khách
    jeep(p, 14.5, 12.2, -1.2, null, 1); butterflies(p, -14, 14.5, 7, 4.5);
    kopje(p, 20, -19.5, .55, 1); aloe(p, 10, -20, 1.2); aloe(p, -13.6, -13.4, 1.1); aloe(p, 20.4, -9.6, 1.1); bush(p, -20.4, 13.4, 1.1); bush(p, 9.8, -10, .8); bush(p, 20.6, 10, .9); bush(p, -9.8, -19.8, 1);
    p.at(-15.4, 0, 12.8, .5, q => { q.box(0, .5, 0, 2.6, .16, .8, '#c98a4b'); for (const s of [-1, 1]) loft(q, [[s * .95, 0, 0, .28], [s * .95, .5, 0, .24]], { n: 1, seg: 6, col: WOOD2 }); q.solid(0, 0, 2.6, .8); }); lantern(p, -9.6, -8.8); lantern(p, -8.2, 8.8);
    for (let i = 0; i < 10; i++) bloom(p, 9 + i * 1.2, 8.7 + (i % 3) * .3, ['#ff8f6b', '#ffffff', SUN, '#c79bff'][i % 4], 1.1); for (let i = 0; i < 8; i++) bloom(p, 9.4 + (i % 3) * .7, -16.5 - i * .4, ['#ff7aa2', SUN][i % 2], 1.1);
  };

  // ===== (2,1) THÀNH PHỐ MỐI, BAO BÁP =====
  const moiBaobab = p => {
    const mound = (x, z, r, h, k) => p.at(x, 0, z, k, q => { loft(q, [[0, -.1, 0, r * 1.15], [.1, h * .2, 0, r * .85], [-.12 * r, h * .5, .1, r * .62], [.1, h * .78, 0, r * .36], [0, h * .95, 0, r * .17], [0, h, 0, .05]], { n: 7, seg: 8, col: (i, j) => ((i + j * 2) % 5 ? (i % 2 ? '#cf7f4c' : '#d98d57') : '#bf6f40') }); for (let i = 0; i < 3; i++) { const a = i * 2.2 + k, f = .55 + .1 * (i % 2); loft(q, [[cos(a) * r * .6, 0, sin(a) * r * .6, r * .45], [cos(a) * r * .55, h * f * .6, sin(a) * r * .55, r * .28], [cos(a) * r * .5, h * f, sin(a) * r * .5, .06]], { n: 3, seg: 5, col: '#c97846', top: '#e29a62' }); } q.post(0, 0, r * 1.05); });
    mound(37, -18.2, 2.6, 8.6, 0); mound(43, -16.6, 1.9, 6, 1); mound(31.4, -17, 1.8, 5.4, 2); mound(46.8, -19.6, 1.5, 4.4, 3);
    // cửa, cửa sổ, cờ, cầu nhỏ của nhà mối
    for (const [x, z, s] of [[37, -15.2, 1.2], [43, -14.4, .95], [31.4, -14.95, .9]]) { p.at(x, 0, z, 0, q => { q.cyl(0, .6, -1.2, .6, 1.49, '#7a4a2c', { rx: PI / 2, seg: 10 }); q.box(0, 0, -.45, 1.2, .62, 1.5, '#7a4a2c'); arc(q, 0, .6, .3, .62, .1, STRAW2, 1); orb(q, .28, .5, .4, .09, SUN, { k: 0 }); }, s); }
    for (const [x, y, z] of [[36.3, 3.6, -16.2], [37.7, 4.9, -16.7], [42.6, 2.9, -15.2], [31.7, 2.6, -15.6], [36.9, 2.4, -15.7]]) { p.cyl(x, y, z, .3, .2, '#ffe27a', { rx: PI / 2 - .25, seg: 7, flat: 1 }); p.cyl(x, y - .14, z - .6, .4, .745, WOOD2, { rx: PI / 2 - .25, seg: 7 }); }
    p.box(37, 8.4, -18.2, .06, 1.2, .06, WOOD2); p.box(37.45, 9.1, -18.2, .85, .5, .05, SUN); p.box(43, 5.8, -16.6, .06, 1, .06, WOOD2); p.box(43.4, 6.4, -16.6, .7, .42, .05, RED);
    // đàn mối tha lá thành hàng
    dan(p, 37, .1, -11.6, 8, (q, i) => { const c = i % 2 ? '#f2d2a0' : '#eec088'; orb(q, 0, .2, -.22, .2, c, { sz: 1.5 }); orb(q, 0, .25, .22, .19, '#e08a4e'); for (const s of [-1, 1]) { orb(q, s * .08, .32, .37, .045, INK, { k: 0 }); q.box(s * .2, 0, 0, .05, .2, .4, '#c97846'); } q.raw(dot(1), 0, .62, 0, .34, .07, .5, ['#8fb048', '#b8d15e', '#ff9f6b'][i % 3], { rz: .2 }); }, (o, i, t) => { const u = ((t * .035 + i / 8) % 1) * 2 * PI; o.x = cos(u) * 7.6; o.z = sin(u) * 1.5; o.ry = Math.atan2(-sin(u) * 7.6, cos(u) * 1.5); o.y = Math.abs(sin(t * 7 + i)) * .05; o.s = 1.25; o.rz = sin(t * 7 + i) * .06; });
    // cây bao báp
    p.at(48, 0, 13.5, 0, q => {
      const bk = '#b99379', S = loft(q, [[0, -.1, 0, 4], [0, .8, 0, 3.3], [0, 3.5, 0, 3.15], [0, 6.5, 0, 2.7], [0, 8.6, 0, 1.9], [0, 9.6, 0, .5]], { n: 12, seg: 14, col: (i, j) => (j % 3 ? bk : '#a98369') });
      for (let i = 0; i < 7; i++) { const a = i * .898 + .3, l = 4.4 + (i % 3) * .9, y = 11 + (i * 7 % 3) * .9; loft(q, [[cos(a) * .9, 7.4, sin(a) * .9, .95], [cos(a) * l * .55, 9.3, sin(a) * l * .55, .55], [cos(a) * l, y, sin(a) * l, .2]], { n: 3, seg: 5, col: bk, side: [-sin(a), 0, cos(a)] }); canopy(q, cos(a) * l, y - .1, sin(a) * l, 2, 1.25, 1.8, i, '#7f9f42', '#bfd062'); } canopy(q, 0, 11.6, 0, 2.6, 1.5, 2.4, 2, '#8aa947', '#c6d569');
      // cửa gỗ, cửa sổ tròn, thang dây
      q.at(0, 0, 3.22, 0, e => { e.box(0, 0, -.1, 1.9, 2.3, .3, WOOD2); e.cyl(0, 2.3, -.25, .95, .29, WOOD2, { rx: PI / 2, seg: 12 }); e.box(0, 0, .1, 1.5, 2.2, .2, '#4fb3a4'); e.cyl(0, 2.2, 0, .75, .22, '#4fb3a4', { rx: PI / 2, seg: 12 }); orb(e, .5, 1.3, .36, .12, SUN); e.box(0, 0, .55, 2.2, .18, 1, '#d8c3a0'); e.ring(0, 2.2, .33, .32, .06, CREAM, { seg: 9 }); }); for (const [a, y] of [[-.55, 4.6], [.6, 5.2]]) q.at(sin(a) * 2.98, y, cos(a) * 2.98, a, e => { e.cyl(0, 0, -.1, .55, .3, '#ffe27a', { rx: PI / 2, seg: 10, flat: 1 }); e.ring(0, 0, .22, .58, .11, WOOD2, { seg: 11 }); });
      for (const s of [-.35, .35]) bar(q, [3.6 + s * .2, 0, s + 1], [2.7, 7, s + .8], .05, WOOD2, 3); for (let i = 0; i < 8; i++) { const y = .6 + i * .82; bar(q, [3.6 - y * .13, y, .6], [3.6 - y * .13, y, 1.35], .06, WOOD, 3); } q.post(0, 0, 3.7); q.solid(0, 0, 5, 5);
      for (let i = 0; i < 4; i++) { const a = i * 1.5 + .2; q.box(cos(a) * 4.6, 9.4 - (i % 3) * .3, sin(a) * 4.6, .05, 1.4, .05, '#8fa845'); orb(q, cos(a) * 4.6, 9.2 - (i % 3) * .3, sin(a) * 4.6, .36, '#d9b56a', { sy: 1.4 }); }
    });
    // khỉ đu dây
    p.part(43.2, 9.4, 16.4, q => { for (const s of [-1, 1]) bar(q, [s * .42, 0, 0], [s * .42, -5.2, 0], .05, '#8fa845', 3); q.box(0, -5.35, 0, 1.3, .14, .5, WOOD); q.at(0, -5.4, 0, 0, e => monkey(e, { len: 1 }), 1.15); }, (g, t) => { g.rotation.x = sin(t * 1.5) * .42; });
    p.part(53, 9.6, 16, q => { bar(q, [0, 0, 0], [0, -2.8, 0], .06, '#8fa845', 3); q.at(0, -4.9, 0, .3, e => monkey(e, { len: 1 }), 1.05); }, (g, t) => { g.rotation.z = sin(t * 1.2 + 1) * .3; g.rotation.y = sin(t * .5) * .6; });
    // dàn trống
    p.at(26, 0, 12.6, 0, q => { blob(q, 0, 0, 3.7, 3, '#e3c081', .1, 2, 14); [[0, -1.2, 1.15, 1.7, RED], [-2.2, -.2, .75, 1.25, TEAL], [2.2, -.2, .8, 1.35, ORANGE], [-1.1, 1, .5, .85, SUN], [1.1, 1, .5, .95, '#8d6bc4']].forEach(([x, z, r, h, c]) => { q.cyl(x, 0, z, r * .78, h * .55, WOOD2, { r2: r * .62, seg: 10, open: true }); q.cyl(x, h * .5, z, r * .66, h * .5, WOOD, { r2: r, seg: 10, open: true }); q.cyl(x, h, z, r * 1.02, .1, '#fbe9c4', { seg: 12 }); q.cyl(x, h * .84, z, r * 1.04, h * .12, c, { open: true, seg: 10 }); for (let i = 0; i < 6; i++) { const a = i * PI / 3; q.raw(dot(0), x + cos(a) * r * .86, h * .7, z + sin(a) * r * .86, .13, .26, .13, c); } q.post(x, z, r); }); });
    // cổng gỗ phía đông
    for (const s of [-1, 1]) { for (const k of [0, 1.5]) p.cyl(60 + k, 0, s * 9.8, .38, 7.2 - k * .4, k ? WOOD : WOOD2, { seg: 7 }); p.post(60.7, s * 9.8, 1.1); lod(.5, () => rock(p, 59, .5, s * 10.6, 1.2, 1, 1.1, S2, 2)); orb(p, 60, 7.5, s * 9.8, .6, SUN, { k: 2 }); } bar(p, [60, 6.6, -10.6], [60, 6.6, 10.6], .3, WOOD2, 7); bar(p, [60, 8, -9.8], [60, 8.8, 0], .2, WOOD, 6); bar(p, [60, 8.8, 0], [60, 8, 9.8], .2, WOOD, 6);
    p.sign(60.4, 6.95, 0, 'THẢO NGUYÊN', { w: 7.6, h: 1.4, bg: '#ffe3a0', fg: '#8a4a24', frame: WOOD2, ry: PI / 2 }); p.sign(59.6, 6.95, 0, 'THẢO NGUYÊN', { w: 7.6, h: 1.4, bg: '#ffe3a0', fg: '#8a4a24', frame: WOOD2, ry: -PI / 2 }); flagline(p, [60, 6.3, -9.6], [60, 6.3, 9.6], .7, 12);
    acacia(p, 57.4, -16.5, 1.25, { nhe: 1 }); acacia(p, 62, 19, 1.3, { nhe: 1 }); aloe(p, 25, -10.4, 1.1); aloe(p, 52, -10.4, 1.1); bush(p, 33, 11, .8); bush(p, 56, 11, 1.1); bush(p, 63.5, -13.5, 1.2); lantern(p, 32.6, 9); lantern(p, 49.4, -9.2);
  };

  // ===== (0,2) HƯƠU CAO CỔ KHỔNG LỒ =====
  const huouCao = p => {
    const ry = .85, s = 3.7; giraffe(p, -55, 44, s, ry, { co: 1, q: .75 }); p.at(-55, 0, 44, ry, q => q.part(0, 2.85, .7, e => e.at(0, 0, 0, ry, r => lod(.75, () => giraffeNeck(r, { la: 1 })), s), (g, t) => nod(g, ry, .03 + sin(t * .55) * .07, sin(t * .33) * .1)), s);
    acacia(p, -44.5, 64.6, 1.3, { seed: 2 });
    lod(.5, () => p.at(-41, 0, 48.5, -.75, q => { giraffeBody(q); chan(q, 1.15, -.88, .74); q.part(0, 2.85, .7, e => e.at(0, 0, 0, -.75, r => giraffeNeck(r, { baby: 1 }), 1.15), (g, t) => nod(g, -.75, sin(t * 1.1) * .12, sin(t * .7) * .3)); }, 1.15));
    // đài cho hươu ăn
    p.at(-29.5, 0, 55, PI, q => { for (const a of [-1, 1]) for (const b of [-1, 1]) bar(q, [a * 2.1, 0, b * 1.7], [a * 1.8, 6, b * 1.5], .18, WOOD2, 6); for (const b of [-1, 1]) { bar(q, [-2, 1, b * 1.65], [1.85, 5.2, b * 1.55], .1, WOOD, 4); } for (let i = 0; i < 6; i++) q.box(-2.2 + i * .88, 6, 0, .82, .2, 4, i % 2 ? '#d3a068' : '#c08a55'); for (const [x, z, w, d] of [[0, -1.9, 4.6, .12], [-2.3, 0, .12, 3.9], [2.3, 0, .12, 3.9]]) { q.box(x, 7.1, z, w, .14, d, WOOD); q.box(x, 6.65, z, w, .1, d, WOOD); } for (const a of [-1, 1]) for (const b of [-1, 1]) q.box(a * 2.3, 6, b * 1.9, .18, 3.6, .18, WOOD2); thatch(q, 0, 9.5, 0, 3.6, 2);
      for (const a of [-.45, .45]) bar(q, [a, 0, 4.4], [a, 6.2, 1.9], .1, WOOD, 4); for (let i = 0; i < 8; i++) bar(q, [-.45, .5 + i * .72, 4.2 - i * .29], [.45, .5 + i * .72, 4.2 - i * .29], .07, WOOD2, 4); q.cyl(-1.5, 6.2, 1.2, .5, .6, STRAW, { r2: .62, seg: 8 }); for (let i = 0; i < 6; i++) orb(q, -1.5 + cos(i * 1.05) * .3, 6.95 + (i % 2) * .15, 1.2 + sin(i * 1.05) * .3, .3, '#8fb048', { k: 0 }); q.at(.9, 6.2, .6, -.6, e => cat(e, '#d9b38c'), 1.1); q.solid(0, 0, 4.6, 3.8); q.solid(0, 3, 1.4, 2.6); });
    // đàn lợn bướu chạy, đuôi dựng như ăng ten
    dan(p, -40, 0, 37.8, 3, (q, i) => { const c = i ? '#c08a68' : '#a5714f'; orb(q, 0, .75, 0, .5, c, { k: 2, sz: 1.5, sy: .95 }); orb(q, 0, .85, .9, .4, c, { k: 2, sz: 1.2 }); q.cyl(0, .72, 1.25, .2, .25, '#e2ab8c', { rx: PI / 2, seg: 7 }); for (const s of [-1, 1]) { orb(q, s * .2, 1.05, 1.15, .07, INK, { k: 0 }); q.cone(s * .25, 1.1, .75, .12, .35, c, { seg: 4, rz: -s * .5 }); bar(q, [s * .22, .75, 1.3], [s * .4, .95, 1.45], .05, CREAM, 4); for (const z of [-.45, .5]) q.cyl(s * .25, 0, z, .1, .5, '#8a5a40', { seg: 5 }); } bar(q, [0, .95, -.7], [0, 1.75, -.85], .04, '#8a5a40', 3); orb(q, 0, 1.8, -.86, .1, '#5b3427', { k: 0, sy: 1.5 }); for (let k = 0; k < 4; k++) q.cone(0, 1.1, .35 - k * .25, .1, .3, '#7a4a35', { seg: 3 }); }, (o, i, t) => { const u = t * .55 - i * .4 + (i ? -.12 : 0); o.x = cos(u) * 6; o.z = sin(u) * 1.2; o.ry = Math.atan2(-sin(u) * 6, cos(u) * 1.2); o.y = Math.abs(sin(t * 7 + i)) * .16; o.rx = sin(t * 7 + i) * .07; o.s = i ? .72 : 1.15; });
    // mép tây và nam: đá, cây
    kopje(p, -61, 61, 1.55, 0); p.post(-64, 64, 2); kopje(p, -28.5, 64, .9, 2); acacia(p, -62, 28, 1.6, { seed: 3 }); acacia(p, -61.6, 53, 1.15, { nhe: 1 }); aloe(p, -48.6, 38.6, 1.2); aloe(p, -35, 60, 1.3); bush(p, -36, 52, 1); lantern(p, -27.8, 40.2);
    // cỏ cao từng đám có chim cút ló đầu
    for (const [x, z] of [[-58, 34], [-49, 62], [-38, 63]]) for (let i = 0; i < 5; i++) tuft(p, x + cos(i * 2.4) * (i * .35), z + sin(i * 2.4) * (i * .3), 2.1 + rnd(i, x) * .5, i);
    // dấu chân dẫn tới hươu
    for (let i = 0; i < 6; i++) { const x = -34 - i * 1.6, z = 43.4 + (i % 2 ? .7 : -.7); for (const k of [-1, 1]) p.raw(mem('chan', T => new T.CircleGeometry(1, 7).rotateX(-PI / 2)), x, .1, z + k * .2, .38, 1, .16, '#c99f5f', { flat: 1 }); }
  };

  // ===== (1,2) BÃI KHINH KHÍ CẦU =====
  const GO = [RED, '#ffd45e', '#ff9d4a', '#fff3d6'], khiCau = (q, r, K, cb, seg = 20) => { loft(q, [[0, 0, 0, r * .24], [0, r * .5, 0, r * .62], [0, r * 1.15, 0, r * .97], [0, r * 1.62, 0, r * .97], [0, r * 2.08, 0, r * .66], [0, r * 2.3, 0, r * .2], [0, r * 2.33, 0, .02]], { n: 15, seg, col: cb || ((i, j) => K[(j >> 1) % K.length]) }); q.cyl(0, -.05, 0, r * .25, .12, WOOD2, { seg: 10 }); };
  const gio = (q, y, s, b) => { q.box(0, y, 0, 2.1 * s, 1.35 * s, 2.1 * s, '#c98f4e', { top: '#dba862' }); for (let i = 1; i < 4; i++) q.box(0, y + i * .33 * s, 0, 2.16 * s, .07 * s, 2.16 * s, '#a8703a'); q.box(0, y + 1.33 * s, 0, 2.3 * s, .16 * s, 2.3 * s, WOOD2); for (const a of [-1, 1]) for (const c of [-1, 1]) bar(q, [a * s, y + 1.4 * s, c * s], [a * b, y + 4.4 * s, c * b], .05 * s, '#7a5236', 3); q.cyl(0, y + 2.9 * s, 0, .32 * s, .45 * s, '#8fa3b8', { seg: 7 }); q.cone(0, y + 3.3 * s, 0, .26 * s, .9 * s, '#ffb02e', { seg: 6, top: '#fff2a0', flat: 1 }); };
  const baiCau = p => {
    // vòng hạ cánh sơn dưới đất và cầu lớn hình mặt trời mọc trên thảo nguyên
    const X = 13, Z = 55; blob(p, X, Z, 7.6, 7, '#d9b36e', .08, 6, 24); p.disc(X, Z, 5.4, '#fff3d6', .13, { seg: 28 }); p.disc(X, Z, 4.6, '#e98b4e', .15, { seg: 28 }); p.disc(X, Z, 3.6, '#fff3d6', .17, { seg: 24 }); p.post(X, Z, 1.8);
    p.part(X, 0, Z, q => { gio(q, .5, 1.25, 1.3); q.at(0, 6, 0, 0, e => khiCau(e, 6.3, GO, (i, j) => { const h = [0, 1, 2, 1][j % 4]; return i < 4 + h ? (j % 2 ? RED : '#f4785f') : i < 6 + h ? CREAM : i < 9 ? (j % 2 ? '#ff9d4a' : '#ffb65c') : i < 12 ? (j % 2 ? '#ffd45e' : '#ffe08a') : i === 12 ? CREAM : (j % 2 ? RED : '#f4785f'); }, 20)); for (let i = 0; i < 4; i++) { const a = i * PI / 2 + .78; q.box(cos(a) * 1.9, 1, sin(a) * 1.9, .4, .6, .4, i % 2 ? TEAL : RED); } }, (g, t) => { g.position.y = .15 + sin(t * .8) * .22; g.rotation.y = sin(t * .25) * .18; g.rotation.z = sin(t * .5) * .022; });
    for (let i = 0; i < 4; i++) { const a = i * PI / 2 + .3, x = X + cos(a) * 6.6, z = Z + sin(a) * 6.2; bar(p, [x, .2, z], [X + cos(a) * 1.6, 3, Z + sin(a) * 1.6], .05, '#8a6a4a', 3); p.cyl(x, 0, z, .16, .7, WOOD2, { seg: 5, rz: cos(a) * .3, rx: -sin(a) * .3 }); p.post(x, z, .3); orb(p, x + .7, .3, z, .42, '#dcc08a', { sy: .75, sx: 1.3 }); }
    p.at(X - 2.7, 0, Z + .6, 0, q => { for (let i = 0; i < 3; i++) q.box(-1.2 + i * .5, 0, 0, .5, .35 + i * .35, 1.3, i % 2 ? '#d3a068' : '#c08a55'); q.solid(-.7, 0, 1.6, 1.3); });
    // cầu thứ hai nằm chờ bơm hơi, quạt gió
    p.at(-13.5, 0, 57, 0, q => { const K = [TEAL, '#8fd4c8', CREAM, '#5fb8f3']; loft(q, [[-5.6, 1.9, 0, .1], [-5.2, 2, 0, 1.6, 1.9], [-3, 2.25, 0, 2.7, 2.35], [-.4, 2.05, 0, 2.6, 2.1], [2, 1.5, .1, 1.8, 1.5], [4, 1.1, 0, .95, 1]], { n: 13, seg: 14, col: (i, j) => K[(j >> 1) % 4] }); q.ring(4, 1.1, 0, .98, .1, WOOD2, { seg: 10, ry: PI / 2 }); q.solid(-1.4, 0, 8.6, 5); q.solid(3.4, 0, 2.4, 2.4);
      q.at(6, 0, .1, PI / 2, e => { e.box(0, 0, 0, 1.6, .2, .8, INK); e.ring(0, 1.15, 0, .95, .13, RED, { seg: 12 }); for (let i = 0; i < 4; i++) e.box(cos(i * PI / 2 + .4) * .1, 1.15 + sin(i * PI / 2 + .4) * .1, 0, .34, .8, .06, '#ffffff', { rz: i * PI / 2 + .4 - PI / 2 }); e.post(0, 0, .9); }); q.at(3.4, 0, 4, .3, e => { e.at(0, 1.05, 0, 0, r => { r.box(0, -1.05, 0, 1.9, 1.3, 1.9, '#c98f4e', { top: '#dba862' }); r.box(0, .2, 0, 2.05, .14, 2.05, WOOD2); r.box(0, .16, 0, 1.6, .2, 1.6, '#7a5236'); }); for (let i = 0; i < 3; i++) e.box(0, .25 + i * .3, 0, 1.96, .07, 1.96, '#a8703a'); e.post(0, 0, 1.4); }); });
    // cầu nhỏ lơ lửng xa xa
    p.part(-14, 17, 40, q => { gio(q, -4.6, .62, .6); q.at(0, -1.8, 0, 0, e => khiCau(e, 2.6, ['#ff8fb0', CREAM, '#b48cff', CREAM], null, 16)); }, (g, t) => { g.position.set(-14 + sin(t * .13) * 4, 17 + sin(t * .4) * .9, 42 + cos(t * .11) * 5); g.rotation.y = t * .1; });
    // ống gió
    p.cyl(-1.6, 0, 60, .13, 6.6, '#ffffff', { seg: 6, solid: true }); p.part(-1.6, 6.3, 60, q => { loft(q, [[0, 0, .1, .62], [0, -.1, 1.4, .5], [0, -.3, 2.8, .36]], { n: 5, seg: 9, col: i => (i % 2 ? CREAM : RED) }); q.at(0, 0, .02, PI, e => loft(e, [[0, -.3, -2.7, .32], [0, -.1, -1.4, .46], [0, 0, 0, .58]], { n: 2, seg: 9, col: '#c9503e' })); }, (g, t) => { g.rotation.y = 1.1 + sin(t * .7) * .35; g.rotation.x = .1 + sin(t * 2.6) * .1; });
    // biển, quầy vé, hàng rào dây cờ
    p.at(6.8, 0, 43.2, 0, q => { for (const s of [-1, 1]) { q.cyl(s * 2.7, 0, 0, .18, 4.4, WOOD2, { seg: 6, solid: true }); orb(q, s * 2.7, 4.55, 0, .3, SUN); } bien(q, 0, 2.6, .12, 'KHINH KHÍ CẦU', { w: 5.2, h: 1.3, bg: '#ffe3a0', fg: '#c0503a', frame: WOOD2 }); });
    p.at(-15, 0, 46.6, .25, q => { q.box(0, 0, 0, 2.6, 1.2, 1.4, '#d9a05c'); for (let i = 0; i < 5; i++) q.box(-1.04 + i * .52, .1, .72, .5, 1, .06, i % 2 ? CREAM : RED); q.box(0, 1.2, 0, 2.9, .14, 1.7, WOOD); for (const s of [-1, 1]) q.cyl(s * 1.25, 1.2, -.5, .08, 2, WOOD2, { seg: 4 }); q.awning(0, 3.1, -.9, 3.1, 2); q.box(-.6, 1.34, .2, .7, .35, .5, SUN); orb(q, .6, 1.6, 0, .28, '#7cc8f7'); q.solid(0, 0, 2.9, 1.7); });
    flagline(p, [4.1, 4.3, 43.2], [-3.9, 3, 45.6], .8, 7); p.cyl(-3.9, 0, 45.6, .12, 3.1, WOOD2, { seg: 5, solid: true }); crate(p, 3.4, 0, 63, 1.3, .3); crate(p, 5, 0, 62.4, 1, .8, '#d9a05c'); crate(p, 3.7, 1.04, 62.9, .9, .9, '#b98350'); p.post(4, 62.8, 1.5); for (const [x, z] of [[20.4, 60.5], [21.2, 59.4]]) { p.cyl(x, 0, z, .42, 1.6, x > 21 ? TEAL : RED, { seg: 8 }); orb(p, x, 1.6, z, .42, x > 21 ? TEAL : RED); p.post(x, z, .5); }
    acacia(p, -19, 64, 1.3, { nhe: 1 }); acacia(p, -16, 40.5, 1.15); acacia(p, 20, 65, .9, { nhe: 1 }); kopje(p, -3, 65, .8, 4); aloe(p, -3, 24, 1.2); bush(p, 20.5, 41, 1.1); bush(p, -12.5, 36.5, 1.1); bush(p, 20.6, 24.6, 1); lantern(p, -2.6, 34.5); lantern(p, -10, 49.6);
  };

  // ===== (2,2) TRẠI NGẮM THÚ =====
  const trai = p => {
    const leu = (x, z, c, ry) => p.at(x, 0, z, ry, q => { q.box(0, 0, .6, 6.54, .39, 7.4, '#b98350'); for (let i = 0; i < 8; i++) q.box(-2.9 + i * .83, .36, .6, .78, .08, 7.46, i % 2 ? '#d3a068' : '#c9955c'); q.box(0, .4, -.8, 5.2, 2.4, 4.2, '#f7e6c2'); q.roof(0, 2.75, -.1, 7.2, 2.3, 6.8, c); q.roof(0, 2.58, -.1, 7.5, 2.2, 6.4, CREAM); for (const s of [-1, 1]) { q.cyl(s * 3, .4, 3.1, .12, 2.6, WOOD2, { seg: 5 }); q.box(s * 1.05, .45, 1.34, .7, 2.2, .14, c); orb(q, s * 1.05, 1.5, 1.45, .2, SUN); q.box(s * 2, 1.4, 1.32, .75, .8, .1, '#9fdcf5'); q.box(s * 2.62, 1.1, -.8, .06, 1, 1.8, '#9fdcf5'); bar(q, [s * 3.3, 2.9, 2.6], [s * 4.3, 0, 3.6], .035, CREAM, 3); } q.box(0, .45, 1.33, 1.4, 2.1, .06, '#7a4f3d'); q.box(0, .5, 1.36, 1, .7, .06, '#ffcf7a'); q.box(0, .42, 2.3, 2.2, .06, 1.5, RED); q.box(0, .43, 2.3, 1.7, .07, 1.1, SUN); q.solid(0, -.3, 6.6, 5.8); q.box(0, 0, 4.5, 2.2, .2, .6, '#c9955c');
      q.box(2.2, .44, 2.3, .9, .5, .8, TEAL); q.box(2.2, .9, 1.95, .9, .8, .14, TEAL); q.solid(2.2, 2.4, 1.2, 1.4); q.cyl(0, 2.2, 2.8, .2, .45, '#ffe27a', { seg: 6 }); q.cone(0, 2.62, 2.8, .3, .22, WOOD2, { seg: 6 }); });
    leu(58.6, 33, '#7f9a55', -1.2); leu(59, 48.5, '#c9744a', -1.4);
    // chòi cao ngắm thú
    p.at(34, 0, 58.5, PI, q => { for (const a of [-1, 1]) for (const b of [-1, 1]) { bar(q, [a * 2.7, 0, b * 2.7], [a * 1.8, 9, b * 1.8], .22, WOOD2, 6); q.box(a * 1.95, 9, b * 1.95, .2, 3.2, .2, WOOD2); } for (let i = 0; i < 3; i++) { const y = .8 + i * 2.8, w = 2.7 - y * .1, w2 = 2.7 - (y + 2.6) * .1; for (const s of [-1, 1]) { bar(q, [-w, y, s * w], [w2, y + 2.6, s * w2], .09, WOOD, 4); bar(q, [w, y, s * w], [-w2, y + 2.6, s * w2], .09, WOOD, 4); bar(q, [s * w, y, -w], [s * w2, y + 2.6, w2], .09, WOOD, 4); } } for (let i = 0; i < 6; i++) q.box(-2 + i * .8, 9, 0, .76, .22, 4.6, i % 2 ? '#d3a068' : '#c08a55'); for (const s of [-1, 1]) for (const y of [9.6, 10.1]) { q.box(0, y, s * 2.05, 4.1, .12, .12, WOOD); q.box(s * 2.05, y, 0, .12, .12, 4.1, WOOD); } thatch(q, 0, 12.4, 0, 3.9, 2.6); for (const a of [-.45, .45]) bar(q, [a, 0, 4.6], [a, 9.3, 2.2], .1, WOOD, 4); for (let i = 0; i < 12; i++) bar(q, [-.45, .5 + i * .73, 4.45 - i * .19], [.45, .5 + i * .73, 4.45 - i * .19], .07, WOOD2, 3); q.at(.9, 9.2, -.2, -.5, e => { monkey(e); e.cyl(0, 1.95 - .2, .02, .5, .1, STRAW, { seg: 9 }); e.cyl(0, 1.75, .02, .3, .3, STRAW, { seg: 8 }); }, 1.05); q.at(-.8, 9.2, .8, .3, e => { for (let i = 0; i < 3; i++) bar(e, [cos(i * 2.1) * .5, 0, sin(i * 2.1) * .5], [0, 1.15, 0], .05, WOOD2, 3); e.cyl(0, 1.2, -.5, .16, 1.5, SUN, { rx: PI / 2 - .15, r2: .22, seg: 8 }); }); q.solid(0, 0, 5.6, 5.6); q.solid(0, 3.6, 1.4, 1.9); q.box(1.9, 12, 1.9, .06, .06, .06, RED); });
    bien(p, 34, 9.35, 56.15, 'ĐÀI NGẮM THÚ', { ry: PI, w: 3.9, h: .9, bg: '#fff3d6', fg: '#2d7466', frame: WOOD2 });
    // lửa trại, khúc gỗ ngồi
    blob(p, 41, 44, 4.6, 4.2, '#dcb674', .1, 3, 16); lod(.5, () => { for (let i = 0; i < 9; i++) rock(p, 41 + cos(i * .7) * 1.3, .2, 44 + sin(i * .7) * 1.3, .42, .34, .4, i % 2 ? '#a9a3b0' : '#c9c2c9', i); }); for (let i = 0; i < 5; i++) { const a = i * 1.257; bar(p, [41 + cos(a) * .95, .2, 44 + sin(a) * .95], [41 + cos(a) * .1, 1.15, 44 + sin(a) * .1], .14, '#7a4a28', 5); } p.post(41, 44, 1.5); p.post(39.2, 42.1, 1.1);
    p.part(41, .3, 44, q => { for (let i = 0; i < 5; i++) q.cone(cos(i * 1.257) * .36, 0, sin(i * 1.257) * .36, .4, 1.2 + (i % 2) * .4, '#ff6a2b', { seg: 6, top: '#ffb02e', flat: 1 }); q.cone(0, 0, 0, .6, 2.2, '#ff7a2b', { seg: 7, top: '#ffd23f', flat: 1 }); for (let i = 0; i < 3; i++) q.cone(cos(i * 2.1 + .5) * .4, .05, sin(i * 2.1 + .5) * .4, .28, 1.1, '#ffe45c', { seg: 5, top: '#fff7b0', flat: 1 }); for (let i = 0; i < 6; i++) orb(q, cos(i * 2.2) * .5, 2 + i * .33, sin(i * 2.2) * .5, .07, SUN, { k: 0 }); }, (g, t) => { g.rotation.y = t * 1.3; g.scale.set(1 + sin(t * 9) * .07, 1 + sin(t * 13) * .1 + sin(t * 7) * .07, 1 + sin(t * 9) * .07); });
    for (const [x, z, a] of [[41, 40.6, 0], [37.4, 43, 1.2], [43.6, 47.2, .5]]) p.at(x, 0, z, a, q => { loft(q, [[-1.4, .42, 0, .42], [1.4, .42, 0, .42]], { n: 1, seg: 8, col: '#9a6538' }); for (const s of [-1, 1]) q.cyl(s * 1.4 - .02, .42, 0, .36, .05, '#f0cf98', { rz: -PI / 2, seg: 8, flat: 1 }); q.solid(0, 0, 2.8, .9); });
    // võng đu đưa giữa hai cây
    acacia(p, 51.2, 63, .85, { nhe: 1, seed: 212 }); acacia(p, 58.6, 63.6, .9, { nhe: 1, seed: 235 }); p.part(54.9, 1.9, 63.3, q => { for (const s of [-1, 1]) bar(q, [s * 3.4, .4, s * .3], [s * 2.1, -.7, 0], .05, CREAM, 3); q.raw(mem('vong', T => { const g = new T.CylinderGeometry(1, 1, 1, 8, 10, true, PI * .55, PI * .9).rotateZ(PI / 2).rotateX(0), n = g.toNonIndexed(), e = n.clone(), Q = e.attributes.position; for (let i = 0; i < Q.count; i += 3) { const a = [Q.getX(i), Q.getY(i), Q.getZ(i)]; Q.setXYZ(i, Q.getX(i + 1), Q.getY(i + 1), Q.getZ(i + 1)); Q.setXYZ(i + 1, ...a); } const A = new Float32Array(n.attributes.position.count * 6); A.set(n.attributes.position.array); A.set(Q.array, n.attributes.position.count * 3); const r = new T.BufferGeometry(); r.setAttribute('position', new T.Float32BufferAttribute(A, 3)); r.computeVertexNormals(); return r; }), 0, -.5, 0, 4.3, .75, .8, '#ff9d6b', { flat: 1, rx: PI }); q.at(.2, -1.1, 0, PI / 2, e => { orb(e, 0, .3, -.3, .42, '#a8744a', { k: 2, sz: 1.7 }); orb(e, 0, .55, .75, .4, '#a8744a', { k: 2 }); for (const s of [-1, 1]) { orb(e, s * .3, .88, .7, .14, '#a8744a', { k: 0 }); arc(e, s * .15, .62, 1.12, .07, .02, INK, 0); } orb(e, 0, .5, 1.1, .16, CREAM); orb(e, 0, .56, 1.25, .06, INK, { k: 0 }); }); }, (g, t) => { g.rotation.x = sin(t * 1.3) * .22; }); p.solid(55.4, 64.4, 9.4, 3.4); for (let i = 0; i < 6; i++) tuft(p, 51.8 + i * 1.25, 65 + (i % 2) * .4, 1.7, i);
    jeep(p, 27.5, 41, .5, '#d6b06a'); bien(p, 46.2, 5, 24, 'TRẠI NGẮM THÚ', { w: 5, h: 1.25, bg: '#ffe3a0', fg: '#2d7466', frame: WOOD2 }); for (const s of [-1, 1]) { p.cyl(46.2 + s * 2.9, 0, 23.9, .2, 6.7, WOOD2, { seg: 6, solid: true }); orb(p, 46.2 + s * 2.9, 6.85, 23.9, .32, SUN); }
    flagline(p, [49.1, 6.4, 24], [55, 3.9, 29.5], .8, 7); 
    // bàn bản đồ, kính thiên văn, thùng đồ, bếp
    p.at(51.6, 0, 41, -.3, q => { q.box(0, .95, 0, 2.4, .12, 1.4, '#c98f57'); for (const s of [-1, 1]) q.box(s * 1, 0, 0, .14, .95, 1.1, WOOD2); q.box(0, 1.07, 0, 1.7, .03, 1, '#fbe9c4'); q.box(-.4, 1.1, .1, .5, .02, .35, '#8fd4f2'); q.box(.35, 1.1, -.2, .45, .02, .3, '#a9cf7e'); q.cyl(.9, 1.07, .4, .14, .3, RED, { seg: 7 }); q.solid(0, 0, 2.5, 1.5); }); p.at(46.6, 0, 39.4, 2.4, q => { for (let i = 0; i < 3; i++) bar(q, [cos(i * 2.1) * .75, 0, sin(i * 2.1) * .75], [0, 1.6, 0], .07, WOOD2, 4); q.cyl(0, 1.35, -.75, .2, 1.9, TEAL, { rx: PI / 2 - .5, r2: .3, seg: 9 }); q.post(0, 0, .8); });
    crate(p, 26, 0, 45.6, 1.2, .2); crate(p, 27.3, 0, 46, 1, .7, '#d9a05c'); p.post(26.6, 45.8, 1.1); kopje(p, 63.4, 63.4, 1.35, 3); kopje(p, 26, 64, .8, 1); bush(p, 46.5, 64, 1.2); aloe(p, 49, 64.6, 1.2); acacia(p, 63.5, 40.5, 1.1, { nhe: 1 }); aloe(p, 52, 26.4, 1.1); aloe(p, 41, 53, 1.2); bush(p, 63.6, 25.5, 1.2); bush(p, 48.5, 52.5, 1); lantern(p, 47, 36.5); lantern(p, 43.6, 50.6);
  };

  C.vung({ id: 'thaonguyen', ground: '#e6d07c', manh: [manh(0, 0, daSuTu, { st: 4.8 }), manh(1, 0, congHuou), manh(2, 0, nguaVan), manh(0, 1, hoNuoc, { st: 4.8 }), manh(1, 1, giua), manh(2, 1, moiBaobab, { st: 4.8 }), manh(0, 2, huouCao, { st: 4.8 }), manh(1, 2, baiCau), manh(2, 2, trai, { st: 4.8 })] });
})();


// Vùng Núi Tuyết (đông bắc). Toạ độ tính từ TÂM VÙNG, 3 x 3 mảnh, mỗi mảnh 44 x 44.
// Đường chữ L: ngang z -7..7 (x -66..7), dọc x -7..7 (z -7..66). Sân đón: tâm (22, 0), x 11..33, z -8..8.
//
//   (0,0) Làng Lều Tuyết: 6 lều   | (1,0) LÂU ĐÀI BĂNG cao 33     | (2,0) NÚI TUYẾT cao 33, dốc trượt,
//         trống A, chó kéo xe     |       tượng băng, trống B     |       cáp treo, hang pha lê, thác băng
//   ------------------------------+-------------------------------+---------------------------------------
//   (0,1) Xóm nhà gỗ khói bếp,    | (1,1) cổng ván trượt, sâu     | (2,1) sân đón, hồ băng trượt giày,
//         chợ mùa đông, thông sao |       tuyết, pháo đài, xe ủi  |       cốc cacao khổng lồ, câu cá trên băng
//   ------------------------------+-------------------------------+---------------------------------------
//   (0,2) NGƯỜI TUYẾT KHỔNG LỒ    | (1,2) cối xay gió, suối nước  | (2,2) GẤU TRẮNG KHỔNG LỒ ngủ,
//         vườn người tuyết, D     |       nóng, chuồng tuần lộc   |       rừng thông trắng, trống C
//
// Lối mòn rộng 4: sân đón -> cổng -> lâu đài -> làng lều -> xóm nhà gỗ -> vườn người tuyết -> suối nước nóng -> gấu ngủ -> sân đón; sân đón -> cáp treo.
// Chỗ trống phẳng 18 x 12 cho nhiệm vụ (tâm): A (-43, -35.6)  B (0, -28)  C (42, 57)  D (-44, 55)
(function () {
  const C = window.G.CITY, PI = Math.PI, sin = Math.sin, cos = Math.cos, hyp = Math.hypot, min = Math.min, max = Math.max;
  C.VUNG.tuyet.cho = [[-43, -35.6], [0, -28], [42, 57], [-44, 55]];
  const W1 = '#ffffff', W2 = '#cfdff3', SH = '#c8d8ee', ICE = '#a5d5f6', ICE2 = '#eaf8ff', INK = '#2b2140', CORAL = '#ff7a6b', SUN = '#ffcb45', CREAM = '#fff6e2', MINT = '#5fd0b5', SKY = '#5fb8f3', LILAC = '#b48cff', PINK = '#ff9ec4', ORG = '#ff9f43', RED = '#e8564a', WOOD = '#b9774a', WOOD2 = '#8d5836', TRAIL = '#efe2c8', GLOW = '#ffdf8a';
  const GAY = [CORAL, SUN, MINT, SKY, LILAC, PINK, ORG];
  const geo = {}, mem = (k, f) => geo[k] || (geo[k] = f(window.THREE));

  // ---------- cọ riêng của vùng
  // cầu ít mặt, đỉnh dùng chung: k 0 = 8, 1 = 32, 2 = 72, 3 = 128, 4 = 200 tam giác
  const dot = k => mem('dot' + k, T => { const a = new T.OctahedronGeometry(1, k), p = a.attributes.position, P = [], I = [], m = new Map(); for (let i = 0; i < p.count; i++) { const v = [p.getX(i), p.getY(i), p.getZ(i)], s = v.map(x => Math.round(x * 1e3)).join(); if (!m.has(s)) { m.set(s, P.length / 3); P.push(...v); } I.push(m.get(s)); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); return g; });
  const bead = (p, x, y, z, r, c, o = {}) => p.raw(dot(o.k || 0), x, y, z, r * (o.sx || 1), r * (o.sy || 1), r * (o.sz || 1), c, o);
  const orb = (p, x, y, z, r, c, o = {}) => bead(p, x, y, z, r, c, { ...o, k: o.k || (r < .16 ? 0 : r < .6 ? 1 : r < 1.6 ? 2 : r < 3 ? 3 : 4) });
  const rod = (p, x1, y1, z1, x2, y2, z2, r, c, o = {}) => { const a = x2 - x1, b = y2 - y1, d = z2 - z1, L = hyp(a, b, d); return p.cyl(x1, y1, z1, r, L, c, { seg: 5, open: true, ...o, rx: Math.atan2(d, b), rz: -Math.asin(a / L) }); };
  // khối gối: hộp thót đỉnh, đỉnh dùng chung nên bóng tròn
  const pad = (p, x, y, z, w, h, d, c, o = {}) => p.raw(mem('pad', T => { const P = [], a = [[.47, 0], [.5, .3], [.44, 1]]; for (const [k, v] of a) for (const [i, j] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) P.push(i * k, v, j * k); const I = [8, 11, 10, 8, 10, 9]; for (let r = 0; r < 2; r++) for (let i = 0; i < 4; i++) { const b = r * 4 + i, c = r * 4 + (i + 1) % 4; I.push(b, b + 4, c, c, b + 4, c + 4); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g; }), x, y, z, w, h, d, c, o);
  const flat = (p, x, z, r, r2, c, y = .03, n = 14, ry = 0) => p.raw(mem('flat' + n, T => new T.CircleGeometry(1, n).rotateX(-PI / 2)), x, y, z, r, 1, r2, c, { flat: 1, ry });
  const snowdrift = (p, x, z, r, h, o = {}) => (h >= .7 && !o.sz && p.post(x, z, r * .7), p).raw(mem('drift', T => new T.SphereGeometry(1, 9, 2, 0, 2 * PI, 0, PI / 2)), x, -.05, z, r, h, r * (o.sz || .75), o.c || W2, { top: W1, ry: o.ry || 0 });
  const cr = (a, b, c, d, t) => .5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
  const curve = (pts, u) => { const n = pts.length - 1, f = min(.99999, max(0, u)) * n, i = f | 0, t = f - i, g = k => pts[max(0, min(n, k))]; return pts[0].map((_, j) => cr(g(i - 1)[j], g(i)[j], g(i + 1)[j], g(i + 2)[j], t)); };
  // lối mòn uốn cong: viền tuyết giẫm, lòng đường màu kem
  const ribbon = (p, pts, w, c, y) => { const T = window.THREE, P = [], N = [], I = [], n = max(3, pts.length * 5); for (let i = 0; i <= n; i++) { const u = i / n, a = curve(pts, u), b = curve(pts, u + .01), e = curve(pts, u - .01), dx = b[0] - e[0], dz = b[1] - e[1], L = hyp(dx, dz) || 1, k = w / 2 * (1 + .05 * sin(i * 2.3)); P.push(a[0] - dz / L * k, 0, a[1] + dx / L * k, a[0] + dz / L * k, 0, a[1] - dx / L * k); N.push(0, 1, 0, 0, 1, 0); if (i) { const v = i * 2; I.push(v - 2, v, v - 1, v - 1, v, v + 1); } } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setIndex(I); p.raw(g, 0, y, 0, 1, 1, 1, c, { flat: 1 }); };
  const trail = (p, pts, w = 4.2, hub) => { for (const [x, z] of hub ? [pts[pts.length - 1]] : [pts[0], pts[pts.length - 1]]) { flat(p, x, z, w / 2 + .45, w / 2 + .45, '#cfdcec', .045, 12); flat(p, x, z, w / 2, w / 2, TRAIL, .07, 12); } ribbon(p, pts, w + 1, '#cfdcec', .045); ribbon(p, pts, w, TRAIL, .07); };
  // mặt đất gồ ghề: lưới cao độ h(x, z), màu theo từng đỉnh, vật cản theo chỗ cao
  const land = (p, x0, z0, x1, z1, st, h, col) => {
    const T = window.THREE, nx = Math.round((x1 - x0) / st), nz = Math.round((z1 - z0) / st), V = [], P = [], K = [], c = new T.Color(), u = new T.Vector3(), v = new T.Vector3();
    for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) { const e = i === 0 || j === 0 || i === nx || j === nz, k = e ? 0 : st * .22, x = x0 + (x1 - x0) * i / nx + sin(i * 5.3 + j * 2.7) * k, z = z0 + (z1 - z0) * j / nz + cos(i * 3.1 + j * 4.9) * k, y = e ? min(h(x, z), .3) : h(x, z); V.push([x, y > .05 ? y : -.4, z]); }
    const mat = (a, b, d) => { if (max(a[1], b[1], d[1]) <= 0) return; u.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]); v.set(d[0] - a[0], d[1] - a[1], d[2] - a[2]); u.cross(v).normalize(); col(c, (a[0] + b[0] + d[0]) / 3, (a[1] + b[1] + d[1]) / 3, (a[2] + b[2] + d[2]) / 3, u); P.push(...a, ...b, ...d); for (let i = 0; i < 3; i++) K.push(c.r, c.g, c.b); };
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const a = V[j * (nx + 1) + i], b = V[j * (nx + 1) + i + 1], d = V[(j + 1) * (nx + 1) + i], e = V[(j + 1) * (nx + 1) + i + 1]; if ((i + j) % 2) { mat(a, d, b); mat(b, d, e); } else { mat(a, d, e); mat(a, e, b); } }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.computeVertexNormals(); const k0 = p.K.length; p.raw(g, 0, 0, 0, 1, 1, 1, W1, { flat: 1 }); for (let i = 0; i < K.length; i++) p.K[k0 + i] = K[i];
    for (let z = z0 + 1; z < z1; z += 2) { let s = null; for (let x = x0; x <= x1 + 1; x++) { const on = x <= x1 && h(x, z) > .7; if (on && s == null) s = x; if (!on && s != null) { p.solid((s + x - 1) / 2, z, x - s, 2); s = null; } } }
  };
  const mixc = (c, a, b, t) => { const T = window.THREE, k = mem('c' + b, () => new T.Color(b)); return c.set(a).lerp(k, min(1, max(0, t))); };
  const bong = n => 1 - max(0, n.x * -.42 + n.y * .68 + n.z * .6);                                                  // 0: mặt đón nắng, 1: khuất nắng
  const hillCol = (c, x, y, z, n) => { mixc(c, '#fbfdff', '#8fb0de', bong(n) * 1.15 + .04 * sin(x * 7 + z * 3)); };

  // đoàn vật cử động gộp MỘT hình: L = [[q => vẽ quanh gốc, (t, o) => đặt o.x y z ry rx rz s], …]
  const crew = (p, L) => {
    const T = window.THREE, ends = [], o = {}, M = new T.Matrix4(), E = new T.Euler(0, 0, 0, 'YXZ'), Q = new T.Quaternion(), V = new T.Vector3(), S = new T.Vector3(); let BP = null, BN = null;
    const dat = (P, N, t) => { let v = 0; for (let i = 0; i < L.length; i++) { o.x = o.y = o.z = o.rx = o.ry = o.rz = 0; o.s = o.sy = 1; L[i][1](t, o); M.compose(V.set(o.x, o.y, o.z), Q.setFromEuler(E.set(o.rx, o.ry, o.rz)), S.set(o.s, o.s * o.sy, o.s)); const e = M.elements, k = 1 / (o.s || 1); for (const end = ends[i]; v < end; v += 3) { const x = BP[v], y = BP[v + 1], z = BP[v + 2], a = BN[v], b = BN[v + 1], d = BN[v + 2]; P[v] = e[0] * x + e[4] * y + e[8] * z + e[12]; P[v + 1] = e[1] * x + e[5] * y + e[9] * z + e[13]; P[v + 2] = e[2] * x + e[6] * y + e[10] * z + e[14]; N[v] = (e[0] * a + e[4] * b + e[8] * d) * k; N[v + 1] = (e[1] * a + e[5] * b + e[9] * d) * k; N[v + 2] = (e[2] * a + e[6] * b + e[10] * d) * k; } } };
    p.part(0, 0, 0, q => { for (const [ve] of L) { ve(q); ends.push(q.P.length); } BP = Float32Array.from(q.P); BN = Float32Array.from(q.N); dat(q.P, q.N, 1.7); }, (g, t) => { const m = g.children[0], a = m.geometry.attributes; m.frustumCulled = false; dat(a.position.array, a.normal.array, t); a.position.needsUpdate = a.normal.needsUpdate = true; });
  };
  // bé tới gần thì con vật né sang bên, không đi xuyên qua bé
  const ne1 = (o, r, P, V) => { if (!P) return; const x = P.x - V.x, z = P.z - V.z, a = o.x - x, b = o.z - z, d = hyp(a, b); if (d < r && d > .001) { o.x = x + a / d * r; o.z = z + b / d * r; } };
  const ne = (o, r = 1.7) => { const V = C.VUNG.tuyet; ne1(o, r * .8, C.pal, V); ne1(o, r, C.player, V); };
  const smoke = (x, y, z, c = '#f3f6fb', n = 3, r = .55) => Array.from({ length: n }, (_, i) => [q => bead(q, 0, 0, 0, r, c, { k: 1 }), (t, o) => { const u = (t * .16 + i / n + x * .13) % 1 + (t < 0 ? 1 : 0); o.x = x + u * 1.6 + sin(t + i) * .2; o.y = y + u * 4.6; o.z = z; o.s = max(.02, sin(u * PI) * (.6 + u * .9)); }]);

  // ---------- cây, đồ có tuyết
  const PC = ['#3f8f7c', '#4a9d80', '#357f78', '#5aa88c'];
  const cap = () => mem('cap', T => { const P = [0, 1, 0], I = [], n = 10; for (let i = 0; i < n; i++) { const a = i * 2 * PI / n, h = i % 2 ? .52 : .2, r = (1 - h) * 1.06; P.push(cos(a) * r, h, sin(a) * r); I.push(0, 1 + (i + 1) % n, 1 + i); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g; });
  // thông phủ tuyết. white: thông trắng sương giá; y > 0: mọc trên sườn núi (không cần vật cản)
  const pine = (p, x, z, s = 1, o = {}) => {
    const y = o.y || 0, g = o.white ? ['#a9d0e6', '#bcdcec', '#b3c9ee'][Math.abs(Math.round(x * 3 + z)) % 3] : PC[Math.abs(Math.round(x * 5 + z * 3)) % 4], n = o.n || 3, r = x * 2.1 + z;
    if (!y) { flat(p, x + .5 * s, z - .2 * s, 1.7 * s, 1.2 * s, SH, .037, 9); p.post(x, z, .85 * s); }
    p.cyl(x, y - .3, z, .26 * s, 1.5 * s, '#84583b', { seg: 5, open: true });
    for (let i = 0; i < n; i++) { const R = (1.65 - i * 1.05 / n) * s, H = (1.9 - i * .1) * s, h = y + (.95 + i * 1.15) * s; p.cyl(x, h, z, R, H, g, { r2: 0, seg: 7, ry: r + i, open: true }); p.raw(cap(), x, h + .06 * s, z, R, H, R, o.white ? '#e3f1fb' : '#dcebf8', { top: W1, ry: r + i * 2 }); }
  };
  const bush = (p, x, z, s = 1) => { p.post(x + .2 * s, z, .75 * s); orb(p, x, .3 * s, z, .7 * s, '#4f9c86', { k: 1 }); orb(p, x, .62 * s, z, .56 * s, W1, { k: 1, sy: .6 }); orb(p, x + .7 * s, .22 * s, z + .15, .46 * s, '#5aa88c', { k: 1 }); bead(p, x + .7 * s, .46 * s, z + .15, .36 * s, W1, { k: 1, sy: .6 }); for (let i = 0; i < 4; i++) bead(p, x - .4 * s + i * .32 * s, .42 * s, z + .6 * s, .1, RED); };
  const lantern = (p, x, z, c = GLOW, ry = 0) => p.at(x, 0, z, ry, q => { q.box(0, 0, 0, .22, 3.1, .22, WOOD2); q.box(.4, 2.85, 0, 1.1, .16, .16, WOOD2); q.box(.72, 2.02, 0, .52, .62, .52, c, { flat: 1 }); q.box(.72, 1.94, 0, .62, .1, .62, INK); q.cyl(.72, 2.62, 0, .46, .26, INK, { r2: .12, seg: 4, ry: PI / 4 }); bead(q, 0, 3.12, 0, .3, W1, { sy: .55 }); snowdrift(q, 0, 0, .7, .3); q.post(0, 0, .25); });
  const wall = (p, x, y, z, w, h, d, c, o) => p.box(x, y, z, w, h, d, c, o);
  const lit = (p, x, y, z, w, h, sh = CORAL) => { p.box(x, y - .1, z, w + .3, h + .22, .12, CREAM); p.box(x, y, z + .05, w, h, .1, GLOW, { top: '#fff1bd', flat: 1 }); p.box(x, y, z + .1, .08, h, .06, CREAM); for (const s of [-1, 1]) p.box(x + s * (w / 2 + .32), y - .05, z + .04, .34, h + .1, .1, sh); p.box(x, y - .22, z + .14, w + .4, .16, .3, W1); };
  // nhà gỗ: đầu hồi quay về nam, tường gỗ tròn, mái tuyết dày, ban công, ống khói (nx: vị trí ống khói)
  const chalet = (p, x, z, ry, o = {}) => p.at(x, 0, z, ry, q => {
    const w = o.w || 7.6, d = o.d || 7, h = o.h || 3.6, rh = o.rh || w * .5, c = o.wall || '#c98a55', c2 = o.wall2 || '#a9693d', rf = o.roof || CORAL, f = d / 2, a = Math.atan2(rh, w / 2), L = hyp(rh, w / 2) + 1;
    flat(q, .6, 0, w * .72, d * .75, SH, .037, 16); q.box(0, 0, 0, w + .4, .7, d + .4, '#9aa6b8', { top: '#c2ccda' }); q.box(0, .6, 0, w, h, d, c, { solid: true });
    for (let i = 0; i < 4; i++) { const y = .85 + i * h / 4; q.box(0, y, 0, w + .5, .26, d + .16, i % 2 ? c2 : '#b87848'); q.box(0, y + .02, 0, w + .16, .26, d + .5, i % 2 ? '#b87848' : c2); }
    q.roof(0, h + .6, 0, w, rh, d - .1, c);
    for (const s of [-1, 1]) { const mx = s * (w / 4 + .2), my = h + .6 + rh / 2 - .3; q.box(mx, my, 0, L, .24, d + 1.7, rf, { rz: -s * a }); pad(q, mx * .98 + s * sin(a) * .16, my + .22, 0, L * .97, .55, d + 1.5, W1, { rz: -s * a, b: .24 }); const ex = s * (w / 2 + .5 * cos(a) + .12); for (let i = 0; i < 5; i++) q.cyl(ex, h + .5 - .5 * sin(a), -d / 2 - .4 + (d + .8) * i / 4, .1, .4 + (i * 7 % 4) * .14, '#cdeafd', { r2: 0, seg: 4, open: true, rx: PI }); }
    q.box(-w * .2, .5, f + .08, 1.8, 2.55, .12, CREAM); q.box(-w * .2, .5, f + .14, 1.4, 2.3, .14, o.door || RED); bead(q, -w * .2 + .5, 1.6, f + .26, .11, SUN); q.box(-w * .2, 0, f + .9, 2, .3, 1.3, '#cfd8e4', { top: W1 }); lit(q, w * .2, 1.5, f + .1, 1.4, 1.25, rf); lit(q, 0, h + .95, f, 1.2, 1.1, rf);
    q.box(0, h + .42, f + .5, w * .8, .16, 1.1, c2); q.box(0, h + 1, f + 1, w * .8, .12, .1, c2); for (let i = 0; i < 5; i++) q.box(-w * .38 + i * w * .76 / 4, h + .5, f + 1, .1, .55, .08, c2); q.box(0, h + 1.1, f + 1, w * .8, .12, .22, W1);
    for (let i = 0; i < 9; i++) { const u = i / 4 - 1; bead(q, u * (w / 2 + .2), h + .55 + rh * (1 - Math.abs(u)) - .32, f + .88, .15, GAY[i % 7]); }
    q.box(w * .24, h + .8, -d * .2, 1, rh * .98, 1, '#a6737a'); q.box(w * .24, h + .8 + rh * .98, -d * .2, 1.3, .3, 1.3, W1); if (o.back !== false) { lit(q, -w * .2, 1.6, -f - .1, 1.3, 1.2, rf); }
    if (o.wood !== false) for (let i = 0; i < 3; i++) q.cyl(w / 2 + .9 + (i === 2 ? 0 : i - .5) * .52, .28 + (i === 2 ? .42 : 0), -.6, .27, 2.2, '#a56b41', { rx: PI / 2, seg: 6 });
  });
  const chim = (x, z, ry, w = 7.6, d = 7, h = 3.6) => { const a = w * .24, b = -d * .2; return [x + a * cos(ry) + b * sin(ry), h + 1.6 + w * .5, z - a * sin(ry) + b * cos(ry)]; };

  // ---------- thú nhỏ, mặt hướng +z, đứng ở gốc
  const eyes = (q, y, z, d, r = .06) => { for (const s of [-1, 1]) bead(q, s * d, y, z, r, INK); };
  const penguin = (q, s = 1, c = '#3d5178', sc = CORAL, hat) => q.at(0, 0, 0, 0, e => { orb(e, 0, .62, 0, .5, c, { k: 1, sy: 1.25 }); orb(e, 0, .56, .14, .42, W1, { k: 1, sy: 1.15 }); orb(e, 0, 1.32, 0, .38, c, { k: 1 }); bead(e, 0, 1.24, .2, .27, W1); bead(e, 0, 1.24, .44, .12, ORG, { sx: 1.2, sy: .6 }); eyes(e, 1.4, .36, .14); e.cyl(0, .98, 0, .42, .18, sc, { seg: 7, open: true, r2: .36 }); for (const k of [-1, 1]) { bead(e, k * .52, .7, 0, .34, c, { sx: .35, rz: k * .5 }); bead(e, k * .22, .05, .16, .2, ORG, { sy: .4, sz: 1.3 }); } if (hat) { e.cyl(0, 1.56, 0, .3, .42, hat, { r2: .1, seg: 6, open: true }); bead(e, 0, 2.02, 0, .13, W1); } }, s);
  // gấu con, cáo, thỏ… ear: round, tri, long
  const cub = (q, s, c, ear, sc, hat) => q.at(0, 0, 0, 0, e => { orb(e, 0, .68, 0, .46, sc, { k: 1, sy: 1.05 }); orb(e, 0, 1.4, 0, .46, c, { k: 1 }); bead(e, 0, 1.28, .4, .22, '#fff6e6', { sy: .8 }); bead(e, 0, 1.36, .56, .08, INK); eyes(e, 1.5, .4, .18); e.cyl(0, .98, 0, .42, .18, SUN, { seg: 7, open: true, r2: .36 }); for (const k of [-1, 1]) { if (ear === 'long') bead(e, k * .18, 2.02, -.05, .13, c, { sy: 3 }); else if (ear === 'tri') e.cyl(k * .28, 1.68, 0, .17, .36, c, { r2: 0, seg: 4 }); else bead(e, k * .34, 1.78, 0, .17, c); bead(e, k * .5, .82, .08, .22, sc, { sx: .7, sy: 1.2, rz: k * .6 }); bead(e, k * .22, .14, .08, .24, '#5b6b8c', { sy: .8, sz: 1.3 }); } if (hat) { e.cyl(0, 1.7, 0, .36, .38, hat, { r2: .14, seg: 6, open: true }); bead(e, 0, 2.14, 0, .14, W1); } }, s);
  const deer = (q, s, c = '#b57d50', sc = RED) => q.at(0, 0, 0, 0, e => { orb(e, 0, 1.35, 0, .55, c, { k: 1, sz: 1.6 }); for (const k of [-1, 1]) for (const z of [-.55, .55]) e.cyl(k * .26, 0, z, .1, 1.1, '#7d5237', { seg: 4, open: true, r2: .14 }); rod(e, 0, 1.5, .65, 0, 2.25, 1, .22, c); bead(e, 0, 1.6, .74, .32, sc, { k: 1, sy: .5 }); orb(e, 0, 2.35, 1.12, .32, c, { k: 1, sz: 1.35 }); bead(e, 0, 2.28, 1.55, .13, '#ff7b6e'); eyes(e, 2.48, 1.36, .2); bead(e, 0, 1.55, -.9, .2, W1); for (const k of [-1, 1]) { bead(e, k * .38, 2.5, .95, .16, c, { sx: 1.5, sy: .6 }); rod(e, k * .14, 2.6, 1, k * .5, 3.3, .85, .06, '#ead8b8', { seg: 4 }); rod(e, k * .36, 3, .92, k * .28, 3.45, 1.15, .05, '#ead8b8', { seg: 4 }); rod(e, k * .42, 3.1, .9, k * .85, 3.35, .8, .05, '#ead8b8', { seg: 4 }); } }, s);

  // ---------- người tuyết: k chọn kiểu mũ, đồ
  const snowman = (p, x, z, s, ry, k, col = CORAL) => {
    p.post(x, z, 1.1 * s); flat(p, x + .5 * s, z - .2 * s, 1.7 * s, 1.3 * s, SH, .037, 12);
    p.at(x, 0, z, ry, q => {
      const face = (y, zf, r) => { for (const e of [-1, 1]) { bead(q, e * r * .36, y + r * .2, zf * .93, r * .13, INK); bead(q, e * r * .62, y - r * .1, zf * .76, r * .18, '#ffb3bd', { sz: .4 }); } q.cyl(0, y, zf * .9, r * .16, r * .85, ORG, { r2: 0, seg: 6, rx: PI / 2 }); for (let i = -2; i < 3; i++) bead(q, i * r * .16, y - r * .38 + Math.abs(i) * r * .06, zf * .9, r * .055, INK); };
      if (k === 'nguoc') { orb(q, 0, .72, 0, .72, W2, { top: W1 }); orb(q, 0, 1.95, 0, .92, W2, { top: W1 }); orb(q, 0, 3.4, 0, 1.15, W2, { top: W1 }); for (const e of [-1, 1]) { bead(q, e * .25, .55, .66, .1, INK); rod(q, e * .8, 2, 0, e * 1.7, .1, .3, .07, WOOD2); q.cyl(e * .45, 4.3, 0, .2, .6, col, { seg: 6 }); pad(q, e * .45, 4.8, .15, .5, .35, .85, WOOD2, { b: .12 }); } q.cyl(0, .75, .6, .13, .7, ORG, { r2: 0, seg: 6, rx: PI / 2 }); q.cyl(0, 1.25, 0, .72, .26, col, { seg: 10 }); return; }
      if (k === 'meo' || k === 'tho') { orb(q, 0, 1, 0, 1.15, W2, { top: W1, sz: 1.1 }); orb(q, 0, 2.55, .15, .95, W2, { top: W1 }); for (const e of [-1, 1]) { if (k === 'meo') { q.cyl(e * .55, 3.15, .1, .34, .65, W1, { r2: 0, seg: 4 }); for (const u of [-.1, .12]) q.box(e * .95, 2.4 + u, .85, .7, .05, .05, '#7c8aa5', { rz: e * u * 2 }); } else { orb(q, e * .35, 4, .05, .3, W1, { sy: 2.8, k: 1 }); bead(q, e * .35, 4, .28, .16, PINK, { sy: 3.4 }); } orb(q, e * .6, .35, 1.05, .36, W1, { k: 1 }); } face(2.55, 1.1, .85); q.cyl(0, 1.75, .05, .8, .26, col, { seg: 10 }); if (k === 'meo') for (let i = 0; i < 5; i++) bead(q, .9 + sin(i * .7) * .5, .5 + i * .42, -.9, .34 - i * .02, W1); return; }
      orb(q, 0, .95, 0, 1.15, W2, { top: W1 }); orb(q, 0, 2.35, 0, .88, W2, { top: W1, k: 1 }); if (k !== 'ba') { orb(q, 0, 3.48, 0, .66, W2, { top: W1 }); face(3.46, .66, .66); } for (let i = 0; i < 3; i++) bead(q, 0, 1.95 + i * .32, .82 - Math.abs(i - 1) * .06, .1, GAY[(i * 2 + k.length) % 7]);
      q.cyl(0, 2.92, 0, .68, .26, col, { seg: 9, r2: .56, open: true }); q.box(.42, 2.05, .74, .3, .95, .12, col, { rz: .15 }); for (const e of [-1, 1]) { rod(q, e * .7, 2.5, 0, e * 1.65, k === 'chao' && e > 0 ? 3.7 : 2.9, .2, .07, WOOD2); rod(q, e * 1.4, 2.8, .15, e * 1.75, 2.75, .4, .05, WOOD2, { seg: 4 }); }
      const y = 3.98;
      if (k === 'top' || k === 'chao') { q.cyl(0, y - .1, 0, .78, .1, INK, { seg: 10 }); q.cyl(0, y, 0, .48, .75, INK, { seg: 9, r2: .52 }); q.cyl(0, y + .02, 0, .53, .18, col, { seg: 9, open: true }); }
      if (k === 'bep') { q.cyl(0, y - .12, 0, .46, .45, W1, { seg: 10 }); orb(q, 0, y + .5, 0, .6, W1, { k: 1, sy: .65 }); q.box(0, 1.2, 1.08, .95, 1, .1, '#ffe08a'); rod(q, 1.6, 2.9, .3, 1.75, 4, .4, .07, WOOD); bead(q, 1.76, 4.1, .4, .22, '#c3cddb', { sz: .5 }); }
      if (k === 'vua') { q.cyl(0, y - .15, 0, .48, .34, SUN, { seg: 10 }); for (let i = 0; i < 5; i++) { q.cyl(cos(i * 1.257) * .42, y + .15, sin(i * 1.257) * .42, .14, .34, SUN, { r2: 0, seg: 4 }); bead(q, cos(i * 1.257) * .42, y + .54, sin(i * 1.257) * .42, .09, CORAL); } q.cyl(0, .5, -.25, 1.35, 2.2, '#c94f75', { r2: .7, seg: 10, open: true }); }
      if (k === 'len') { q.cyl(0, y - .3, 0, .66, .34, W1, { seg: 10 }); q.cyl(0, y, 0, .6, .72, col, { r2: .18, seg: 8 }); orb(q, 0, y + .82, 0, .24, W1, { k: 1 }); }
      if (k === 'ba') { orb(q, 0, 3.6, -.12, .74, col, { sz: .9 }); orb(q, 0, 3.44, .1, .62, W1); face(3.46, .74, .6); q.box(1.75, 1.6, .45, .8, .5, .5, WOOD); for (let i = 0; i < 3; i++) bead(q, 1.55 + i * .2, 2.2, .45, .17, RED); }
      if (k === 'dan') { q.cyl(0, y - .1, 0, .85, .1, '#d9a35c', { seg: 10 }); orb(q, 0, y, 0, .48, '#d9a35c', { k: 1, sy: .8 }); q.box(.1, 1.75, 1.05, .8, .8, .24, ORG, { rz: .5 }); q.box(.1, 2.05, 1.08, .6, .6, .22, ORG, { rz: .5 }); rod(q, .1, 2.2, 1.12, 1.3, 3, 1, .1, WOOD2); bead(q, .06, 2.1, 1.24, .16, INK, { sz: .4 }); }
      if (k === 'xanh') { q.cyl(0, y - .24, 0, .62, .1, '#5b7de0', { seg: 10 }); orb(q, 0, y - .2, 0, .58, '#5b7de0', { k: 1, sy: .7 }); q.box(0, y - .2, .6, .7, .08, .5, '#3f5fc0'); for (const e of [-1, 1]) q.ring(e * .22, 3.62, .62, .17, .04, SUN, { seg: 8 }); }
    }, s);
  };

  // bé nằm vẫy tay chân in hình thiên thần xuống tuyết (phẳng, đi qua được)
  const angel = (p, x, z, ry, c) => p.at(x, 0, z, ry, q => { flat(q, 0, -1.25, .42, .42, c, .05, 8); flat(q, 0, 0, .5, .9, c, .052, 8); for (const s of [-1, 1]) { flat(q, s * .75, -.35, .85, .5, c, .054, 8, s * .45); flat(q, s * .45, 1.05, .45, .75, c, .056, 8, s * .3); } });

  // ---------- lều tuyết
  const dome = k => mem('dome' + k, T => { if (!k) return new T.SphereGeometry(1, 12, 4, 0, 2 * PI, 0, PI / 2); const P = [], N = [], I = [], R = [15, 14, 11, 8, 4], put = (a, e, r) => { const n = [cos(a) * cos(e), sin(e), sin(a) * cos(e)]; P.push(...n.map(v => v * r)); N.push(...n); }; R.forEach((n, i) => { const e0 = (i + .07) / 5.3 * PI / 2, e1 = (i + .93) / 5.3 * PI / 2; for (let j = 0; j < n; j++) { const w = 2 * PI / n, a0 = (j + .06 + i % 2 * .5) * w, a1 = a0 + w * .88, b = P.length / 3, am = (a0 + a1) / 2; for (const [a, e] of [[a0, e0], [am, e0], [a1, e0], [a0, e1], [am, e1], [a1, e1]]) put(a, e, k === 2 ? 1.05 : 1.03); if (k === 2) I.push(b, b + 3, b + 2, b + 2, b + 3, b + 5); else I.push(b, b + 3, b + 1, b + 1, b + 3, b + 4, b + 1, b + 4, b + 2, b + 2, b + 4, b + 5); } }); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setIndex(I); return g; });
  const igloo = (p, x, z, r, ry, c, o = {}) => {
    p.post(x, z, r * 1.03); flat(p, x + r * .2, z - r * .1, r * 1.25, r * 1.15, SH, .037, 18); const br = o.br || '#f6fbff';
    p.at(x, 0, z, ry, q => {
      q.raw(dome(0), 0, 0, 0, r, r * .92, r, '#93bde6', { top: '#b9d8f4' }); q.raw(dome(r > 5 ? 1 : 2), 0, 0, 0, r, r * .92, r, br, { flat: 1 }); orb(q, 0, r * .93, 0, r * .17, W1, { k: 1, sy: .6 });
      const w = min(1.7, r * .42), d = r * .55; q.solid(0, r + d * .3, w * 2, d);                                        // vòm cửa
      for (let i = 0; i < 7; i++) { const a = PI * (i + .5) / 7; q.box(cos(a) * w, sin(a) * w * 1.05 + .2 - .2, r * .9 + d / 2, .42, w * .5, d, i % 2 ? br : '#dcecfa', { rz: a, ry: 0 }); }
      q.raw(mem('nuatron', T => new T.CircleGeometry(1, 10, 0, PI)), 0, 0, r * .9 + d * .78, w * .92, w * .98, 1, '#4a5f94', { flat: 1 }); q.raw(geo.nuatron, 0, 0, r * .9 + d * .8, w * .68, w * .78, 1, GLOW, { flat: 1 });
      for (let i = 0; i < 5; i++) { const a = PI * (i + .5) / 5; bead(q, cos(a) * (w + .42), sin(a) * (w + .42) + .1, r * .9 + d + .12, .14, GAY[(i + (c.length || 0) + Math.round(x)) % 7 >>> 0]); }
      if (o.win) for (const s of [-1, 1]) q.at(0, 0, 0, s * .85, e => { e.cyl(0, r * .42, r * .86, r * .16, .3, '#c08a5c', { rx: PI / 2 - .4, seg: 10 }); e.cyl(0, r * .44, r * .88, r * .115, .34, GLOW, { rx: PI / 2 - .4, seg: 10, flat: 1 }); });
      if (o.flag !== false) { q.cyl(0, r * .9, 0, .07, r * .5 + .8, WOOD2, { seg: 5, open: true }); q.box(.55, r * 1.4 + .15, 0, 1.1, .6, .06, c); q.box(.55, r * 1.4 + .38, .02, 1.1, .16, .06, W1); }
      q.box(-w - .9, 0, r + d * .4, .16, 1.5, .1, c, { rz: .2 }); q.box(-w - 1.25, 0, r + d * .3, .16, 1.5, .1, c, { rz: .2 });
    });
  };
  const board = (p, x, z, txt, w = 5, y = 2.1, fg = '#2f5f9e') => { for (const s of [-1, 1]) { p.box(x + s * (w / 2 - .3), 0, z - .16, .22, y + 1.1, .2, WOOD2); p.post(x + s * (w / 2 - .3), z, .3); } p.sign(x, y - .75, z, txt, { w, h: 1.1, bg: '#fffaf0', fg, frame: WOOD }); pad(p, x, y + .38, z - .08, w + .5, .32, .55, W1, { b: .14 }); };
  const gem = (p, x, y, z, r, h, c, rz = 0, rx = 0) => p.raw(mem('gem', T => new T.CylinderGeometry(0, 1, .32, 6, 1, true).translate(0, .84, 0)), x, y, z, r, h, r, '#d8f1ff', { top: W1, rz, rx }) && p.raw(mem('gem2', T => new T.CylinderGeometry(1, .72, .68, 6, 1, true).translate(0, .34, 0)), x, y, z, r, h, r, c, { top: '#d8f1ff', rz, rx });
  const gems = (p, x, z, s, c = '#86c8f4', c2 = '#b7a8f5') => { gem(p, x, -.1, z, .55 * s, 3.4 * s, c); gem(p, x + .8 * s, -.1, z + .2 * s, .42 * s, 2.2 * s, c2, -.35); gem(p, x - .75 * s, -.1, z + .15 * s, .45 * s, 2.5 * s, '#9fe3e6', .3); gem(p, x + .1 * s, -.1, z + .7 * s, .34 * s, 1.4 * s, c, -.1, .4); p.post(x, z, 1 * s); };

  // ---------- núi: cao độ và đường trượt
  const RUN = [[52, -56, 27.5], [50, -50, 23.5], [56, -44, 18.5], [51, -38, 13], [55, -32, 7.5], [52, -26, 2.4], [51, -20.5, 0]];
  const PIC = [[49, -58, 34, 21, 15.5, .3], [30, -61, 17, 11, 12, 1.7], [66, -52, 20, 10, 17, 2.9], [65, -33, 14.5, 9.5, 12, 4.1]];
  const RS = []; for (let i = 0; i <= 60; i++) RS.push(curve(RUN, i / 60));
  const ho = (x, z) => {
    let h = 0; for (const [a, b, H, rx, rz, ph] of PIC) { const u = (x - a) / rx, v = (z - b) / (z > b ? rz * (a === 49 ? 1.75 : 1.2) : rz), t = Math.atan2(v, u), r = hyp(u, v) * (1 + .1 * sin(t * 5 + ph) + .06 * sin(t * 9 + ph * 3)); h = max(h, H * Math.pow(max(0, 1 - r), 1.12)); }
    if (h > 1) h += (sin(x * .9 + z * .5) + cos(z * 1.1 - x * .4)) * min(.9, h * .07);
    let d = 1e9, y = 0; for (const [a, b, c] of RS) { const e = hyp(a - x, b - z); if (e < d) { d = e; y = c; } }
    if (d < 8) { const k = min(1, max(0, (d - 3.1) / 4.4)), s = k * k * (3 - 2 * k); h = y * (1 - s) + h * s; ho.run = d; } else ho.run = 99; return h;
  };
  const CA = [29, 6.4, -25], CB = [41, 0, -57]; CB[1] = ho(CB[0], CB[2]) + 5.5;                                           // hai đầu cáp treo

  // ---------- hồ băng
  const LK = [51, 0, 11, 12];

  C.vung({ id: 'tuyet', ground: '#e2ecf8', manh: [
    // ===== (0,0) Làng Lều Tuyết
    [0, 0, p => {
      const T1 = (x, z) => { const a = max(0, 1 - Math.abs(z + 70) / 9.5) * (6.5 + 3 * sin(x * .32) + 1.6 * sin(x * .85 + 1)) * min(1, (x + 70) / 6); return a; };
      land(p, -66, -74, -15, -61, 1.9, T1, hillCol);
      for (const [x, z, s, w] of [[-62, -61, 1.5, 1], [-53, -64, 1.7, 0], [-35, -63.5, 1.6, 1], [-25, -62, 1.4, 0], [-63.6, -45, 1.2, 0], [-64, -27, 1.3, 1], [-24.3, -46, 1.1, 1]]) pine(p, x, z, s, { white: w });
      for (const [x, z, a, b] of [[-44, -35, 12, 8], [-58, -30, 5, 4], [-30, -48, 5, 4]]) flat(p, x, z, a, b, '#f4f9ff', .025, 20);
      trail(p, [[-17, -33.5], [-26, -34], [-34, -35], [-41, -33], [-44, -28], [-44, -21]]);
      igloo(p, -44, -53.5, 6.2, 0, CORAL, { win: 1 }); igloo(p, -57, -48, 3.9, .45, MINT); igloo(p, -31, -50.5, 4.2, -.35, LILAC); igloo(p, -60, -37, 3, .8, SUN, { br: '#fff7ec' }); igloo(p, -27.5, -41, 2.6, -.5, SKY); igloo(p, -61, -25.8, 2.4, .5, PINK, { br: '#fdf1f6' });
      board(p, -34, -28.4, 'LÀNG LỀU TUYẾT', 6.4);
      // bếp lửa giữa làng, ghế khúc gỗ
      flat(p, -53, -26, 2.6, 2.2, '#c9bfb5', .05, 16); for (let i = 0; i < 9; i++) bead(p, -53 + cos(i * .7) * 1.15, .16, -26 + sin(i * .7) * 1.05, .28, i % 2 ? '#8f9bb0' : '#a9b4c6', { sy: .75 }); for (let i = 0; i < 4; i++) rod(p, -53 + cos(i * 1.57) * .85, .1, -26 + sin(i * 1.57) * .8, -53 + cos(i * 1.57 + 3) * .15, 1.1, -26, .13, WOOD2); p.post(-53, -26, 1.2);
      for (const [x, z, ry] of [[-50.1, -25.4, .2], [-55.4, -27.9, 1.1]]) p.at(x, 0, z, ry, q => { q.cyl(0, .4, -.9, .4, 1.8, WOOD, { rx: PI / 2, seg: 7 }); q.box(0, .68, 0, .5, .16, 1.6, W1); q.solid(0, 0, .8, 1.8); });
      // xe trượt chó kéo
      p.at(-31, 0, -25, -.25, q => { for (const s of [-1, 1]) { q.box(s * .55, .12, 0, .12, .12, 3.4, RED); q.cyl(s * .55, .14, 1.66, .06, .7, RED, { seg: 4, rx: .5 }); for (const z of [-1, .8]) q.box(s * .5, .2, z, .1, .5, .1, WOOD2); } q.box(0, .68, -.1, 1.4, .14, 2.9, WOOD); q.box(0, .8, -1.45, 1.4, 1.1, .12, WOOD); pad(q, 0, .8, .1, 1.1, .5, 1.5, '#7ec4e8', { b: .18 }); pad(q, .1, 1.25, -.3, .8, .5, .7, SUN, { b: .15 }); q.solid(0, 0, 1.7, 3.6); });
      // dây phơi găng tay, cá khô
      for (const x of [-37.5, -31]) { p.cyl(x, 0, -58.2, .12, 3, WOOD2, { seg: 5 }); } rod(p, -37.5, 2.8, -58.2, -31, 2.8, -58.2, .04, '#7a6a58', { seg: 3 }); for (let i = 0; i < 6; i++) { pad(p, -36.7 + i, 2, -58.2, .5, .7, .16, GAY[i], { b: .07 }); }
      // cột gỗ thú vui: ba khuôn mặt xếp chồng
      p.at(-25.2, 0, -29, -.25, q => { const F = [['#7fc3ea', 'round'], [ORG, 'tri'], ['#f7f2e8', 'long']]; F.forEach(([c, e], i) => { const y = i * 1.7; q.cyl(0, y, 0, .85, 1.66, c, { seg: 9 }); for (const s of [-1, 1]) { bead(q, s * .32, y + 1.05, .78, .15, INK); bead(q, s * .55, y + .7, .66, .16, PINK, { sz: .5 }); if (e === 'tri') q.cyl(s * .75, y + 1.2, 0, .3, .5, c, { r2: 0, seg: 4, rz: -s * .6 }); if (e === 'round') bead(q, s * .92, y + 1.3, 0, .3, c, { k: 1 }); if (e === 'long') bead(q, s * .35, y + 2.2, 0, .22, c, { sy: 3 }); } bead(q, 0, y + .8, .88, .15, INK); }); q.post(0, 0, 1); });
      for (const [x, z, r, h] of [[-36, -44.4, 1.6, .7], [-51.6, -44, 1.4, .6], [-65, -33, 1.6, 1], [-22.6, -36.8, 1.3, .7], [-56, -56.5, 2.2, 1.2]]) snowdrift(p, x, z, r, h);
      lantern(p, -38.5, -26.5); lantern(p, -55.4, -31.6); lantern(p, -30.4, -38.6);
      snowman(p, -51.5, -58.8, .75, .4, 'len', MINT);
      // cử động: lửa, khói lều, đàn cánh cụt đi vòng, chó kéo xe vẫy đuôi
      p.post(-32.2, -21.7, .55); p.post(-31, -21.7, .55);
      const L = []; for (let i = 0; i < 4; i++) L.push([q => q.cyl(0, 0, 0, .5 - i * .08, 1.5 - i * .15, [ORG, '#ffb733', '#ffd95a', '#fff0a8'][i], { r2: 0, seg: 5 }), (t, o) => { o.x = -53 + cos(i * 2.1) * .28; o.y = .25; o.z = -26 + sin(i * 2.1) * .28 + i * .06; o.sy = .8 + .35 * sin(t * (7 + i) + i * 2); o.ry = t; }]);
      for (let i = 0; i < 5; i++) L.push([q => penguin(q, i ? .72 : 1.05, i ? '#7386a6' : '#3d5178', GAY[i], i ? 0 : RED), (t, o) => { const a = t * .16 - i * .27 + (i ? 0 : .08); o.x = -44 + cos(a) * 7.6; o.z = -46.9 + sin(a) * 1.1 + 4.6; ne(o, 1.4); o.ry = Math.atan2(-sin(a) * 7.6, cos(a) * 1.1); o.rz = sin(t * 6 + i * 2) * .13; o.y = Math.abs(sin(t * 6 + i * 2)) * .08; }]);
      for (let i = 0; i < 2; i++) L.push([q => { const c = i ? '#8b97ad' : '#a87a55'; orb(q, 0, .62, 0, .36, c, { k: 1, sz: 1.7 }); bead(q, 0, .5, .1, .3, W1, { sz: 1.6 }); orb(q, 0, 1.1, .62, .33, c, { k: 1 }); bead(q, 0, 1, .92, .18, W1); bead(q, 0, 1.04, 1.1, .07, INK); eyes(q, 1.2, .88, .14, .05); for (const s of [-1, 1]) { q.cyl(s * .2, 1.32, .58, .13, .28, c, { r2: 0, seg: 4 }); for (const z of [-.4, .4]) q.cyl(s * .2, 0, z, .08, .45, W1, { seg: 4, open: true }); } q.cyl(0, .82, .42, .27, .14, RED, { seg: 6 }); bead(q, .1, 1.15, -.7, .2, c, { sy: 1.8 }); }, (t, o) => { o.x = -32.2 + i * 1.2; o.z = -21.9; o.ry = -.25 + sin(t * 1.4 + i) * .08; o.y = max(0, sin(t * 3 + i * 1.7)) * .12; }]);
      crew(p, L.concat(smoke(-57, 4, -48.4, '#eef3fa', 2, .4)));
    }],

    // ===== (1,0) Lâu đài băng
    [1, 0, p => {
      const WL = '#9fd0f3', WT = '#e6f6ff', RF = '#7f9df0', RT = '#d9d2ff', tower = (x, z, r, h, rh, o = {}) => { p.cyl(x, 0, z, r, h, WL, { seg: 8, top: WT, r2: r * .9, open: true, solid: !!o.s }); p.cyl(x, h - .7, z, r * .92, .9, W1, { seg: 8, r2: r * 1.28 }); for (let i = 0; i < 8; i++) { const a = i * PI / 4 + .39; p.cyl(x + cos(a) * r * 1.08, h - .6, z + sin(a) * r * 1.08, .16, .6 + (i % 3) * .3, '#c4e8ff', { r2: 0, seg: 4, rx: PI, open: true }); } p.cyl(x, h + .2, z, r * 1.22, rh, o.c || RF, { r2: 0, seg: 8, top: RT, open: true }); p.raw(cap(), x, h + .2 + rh * .32, z, r * .85, rh * .7, r * .85, '#e4eeff', { top: W1 }); bead(p, x, h + .4 + rh, z, .34, SUN, { sy: 1.4 }); for (let i = 0; i < (o.n || 2); i++) { const y = h * (.42 + i * .28); p.box(x, y, z + r * .9, .85, 1.5, .3, W1); p.box(x, y + .15, z + r * .95, .5, 1.1, .3, GLOW, { flat: 1 }); p.cyl(x, y + 1.25, z + r * .95, .25, .3, GLOW, { seg: 8, rx: PI / 2 }); } };
      flat(p, 0, -28, 13, 9, '#eef6ff', .025, 24); flat(p, 0, -50, 23, 14, '#bcd9f3', .03, 24);
      trail(p, [[6, -18], [1.5, -24], [0, -30], [0, -37.4]], 4.6); trail(p, [[0, -31], [-8, -32.4], [-17, -33.6], [-24, -34]]);
      // tường thành, cổng
      for (const s of [-1, 1]) { p.box(s * 9, 0, -42.5, 12, 6, 2, WL, { top: WT }); p.box(s * 9, 5.8, -42.5, 12.2, .4, 2.5, W1); for (let i = 0; i < 5; i++) p.box(s * (4.4 + i * 2.2), 6.2, -41.6, 1.2, 1, .6, WT, { top: W1 }); for (let i = 0; i < 2; i++) { p.box(s * (6 + i * 4), 1.6, -41.45, 1.3, 2.4, .2, W1); p.box(s * (6 + i * 4), 1.8, -41.4, .85, 1.9, .2, '#6fb4ea', { top: '#c9ecff' }); } }
      p.solid(0, -53, 34, 23); p.box(0, 0, -44, 7, 8, 3.4, '#b5dcf7', { top: WT }); p.box(0, 7.8, -44, 7.8, .5, 4, W1); p.roof(0, 8.3, -44, 7.8, 3, 3.6, RF, { top: RT });
      p.box(0, 0, -42.25, 4.2, 3.6, .3, W1); p.cyl(0, 3.6, -42.25, 2.1, .3, W1, { rx: PI / 2, seg: 16 }); p.box(0, 0, -42.1, 3.3, 3.6, .3, '#4a78c8'); p.cyl(0, 3.6, -42.1, 1.65, .3, '#4a78c8', { rx: PI / 2, seg: 16 }); for (const s of [-1, 1]) { p.box(s * .8, 0, -41.92, 1.5, 3.7, .3, '#7fb6ee', { top: '#cfeaff' }); bead(p, s * .25, 1.8, -41.55, .16, SUN); for (let i = 0; i < 3; i++) p.box(s * .8, .5 + i * 1.15, -41.75, 1.1, .8, .08, '#a8d3f7'); }
      for (let i = 0; i < 4; i++) p.box(0, 0, -40.9 + i * .75, 6.4 - i * .2, .72 - i * .18, .76, i % 2 ? '#cfe6f8' : W1); p.solid(0, -39.8, 6.4, 3);
      // tháp chính ba tầng
      p.cyl(0, 0, -53, 8, 13, WL, { seg: 10, top: WT, r2: 7, open: true }); p.cyl(0, 12.4, -53, 7, 1.2, W1, { seg: 10, r2: 8.2 }); for (let i = 0; i < 10; i++) { const a = i * PI / 5 + .3; p.box(cos(a) * 7.4, 13.6, -53 + sin(a) * 7.4, 1.3, 1.1, .7, W1, { ry: PI / 2 - a }); }
      p.cyl(0, 13.4, -53, 5, 8.6, '#aed6f8', { seg: 10, top: WT, r2: 4.5, open: true }); p.cyl(0, 21.4, -53, 4.5, 1, W1, { seg: 10, r2: 5.8 }); p.cyl(0, 22.4, -53, 5.6, 9.6, RF, { r2: 0, seg: 10, top: RT, open: true }); p.raw(cap(), 0, 25, -53, 4.3, 7.3, 4.3, '#e4eeff', { top: W1 });
      for (let i = 0; i < 10; i++) { const a = i * PI / 5; p.cyl(cos(a) * 5.4, 21.7, -53 + sin(a) * 5.4, .2, 1 + (i % 3) * .5, '#c4e8ff', { r2: 0, seg: 4, rx: PI, open: true }); }
      for (const s of [-1, 0, 1]) { const a = s * .62; p.box(sin(a) * 7.2, 8.9, -53 + cos(a) * 7.2, 1.7, 2.4, .5, W1, { ry: a }); p.box(sin(a) * 7.35, 9.1, -53 + cos(a) * 7.35, 1.1, 1.9, .5, GLOW, { ry: a, flat: 1, top: '#fff3c4' }); }
      tower(-8.6, -49, 2.3, 15, 6, { c: '#9d8fee' }); tower(8.6, -49, 2.3, 17.5, 6.5, { c: '#9d8fee' }); tower(-15.5, -43, 3, 9.5, 6, { n: 2 }); tower(15.5, -43, 3, 11, 6.4, { n: 2 }); tower(-14.5, -59, 2.6, 13, 6); tower(14.5, -59, 2.6, 14, 6);
      p.sign(0, 5.6, -40.9, 'LÂU ĐÀI BĂNG', { w: 6.2, h: 1.15, bg: '#f3fbff', fg: '#3f6fc4', frame: '#7f9df0' });
      // cầu trượt băng quấn quanh tháp phải
      { const T = window.THREE, P = [], I = [], pr = [[3.25, .7], [3.35, 0], [4.5, 0], [4.75, .75], [4.95, .75], [4.85, -.35], [3.2, -.35]], n = 34; for (let i = 0; i <= n; i++) { const u = i / n, a = -1.2 + u * 9.05, y = 8.2 * (1 - u) + .4; for (const [r, h] of pr) P.push(cos(a) * r, y + h, sin(a) * r); if (i) for (let j = 0; j < 6; j++) { const c = i * 7 + j, b = c - 7; I.push(b, b + 1, c, b + 1, c + 1, c); } } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); p.raw(g, 15.5, 0, -43, 1, 1, 1, '#6cc0f2', { top: '#d5f1ff' }); p.post(15.5, -43, 5); p.cyl(11.7, 5.45, -41.5, 1.6, .22, W1, { rx: PI / 2, seg: 14 }); p.cyl(11.7, 5.45, -41.45, 1.32, .24, '#4a78c8', { rx: PI / 2, seg: 14 }); }
      // cụm pha lê, tượng băng hai bên sân
      gems(p, -20, -46, 1.5); gems(p, 20.6, -50, 1.4, '#9fd0f8'); gems(p, -5.6, -38.6, .55); gems(p, 5.6, -38.6, .55); gems(p, -20, -61, 1.7, '#8fb8f6'); gems(p, 20.4, -62, 1.6);
      const stand = (x, z, ve) => { p.cyl(x, 0, z, 1.35, .9, '#b9d9f2', { seg: 8, top: W1 }); p.post(x, z, 1.4); p.at(x, .9, z, 0, ve); }, IC = '#8dcaf3';
      stand(-14.6, -26, q => { orb(q, 0, .75, 0, .75, IC, { sz: 1.2, sx: 1.3, top: ICE2 }); [[.95, .9], [1.25, 1.5], [1.15, 2.1], [.85, 2.5]].forEach(([x, y], i) => bead(q, x, y, 0, .3 - i * .02, ICE2, { k: 1, sy: 1.3 })); bead(q, 1.2, 2.55, 0, .16, '#ffd98a', { sx: 1.8 }); bead(q, -.6, 1.4, .3, .6, ICE2, { k: 1, sy: 1.3, sz: .5, rz: .6 }); bead(q, -.6, 1.4, -.3, .6, ICE2, { k: 1, sy: 1.3, sz: .5, rz: .6 }); });
      stand(14.6, -26, q => { orb(q, 0, 1.2, 0, .8, IC, { top: ICE2, sx: 1.5, sz: .6 }); q.cyl(-1.6, .4, 0, .75, 1.6, ICE2, { r2: 0, seg: 4, rz: 0 }); bead(q, 0, 2, 0, .5, ICE2, { sx: 1, sz: .25 }); bead(q, .7, 1.4, .42, .12, INK); gem(q, -.5, 0, .2, .3, .9, IC, .3); gem(q, .5, 0, .2, .3, .8, IC, -.3); });
      stand(-14.8, -34.4, q => { orb(q, 0, .85, 0, .8, IC, { top: ICE2 }); orb(q, 0, 2, .1, .6, IC, { top: ICE2 }); for (const s of [-1, 1]) { bead(q, s * .42, 2.5, .1, .22, ICE2, { k: 1 }); bead(q, s * .75, 1.2, .3, .26, ICE2, { sy: 1.6, rz: s * .6 }); bead(q, s * .4, .25, .7, .3, ICE2, { k: 1 }); } bead(q, 0, 1.9, .66, .2, W1); eyes(q, 2.15, .62, .2, .07); });
      stand(14.8, -34.4, q => { for (let i = 0; i < 5; i++) { const a = PI / 2 + i * 2 * PI / 5; q.cyl(cos(a) * .4, 1.6 + sin(a) * .4, 0, .5, 1.1, IC, { r2: 0, seg: 4, rz: a - PI / 2, top: W1 }); } orb(q, 0, 1.6, 0, .62, ICE2, { sz: .6 }); eyes(q, 1.7, .38, .2, .08); });
      for (const [x, z, s, w] of [[-19.6, -38, 1.2, 1], [20.2, -37, 1.1, 1], [-19.5, -28.6, 1.3, 1], [19.6, -28.4, 1.4, 1], [-11, -63.6, 1.7, 1], [6, -64, 1.8, 1]]) pine(p, x, z, s, { white: w });
      lantern(p, -9.8, -36.6, '#bfeaff'); lantern(p, 9, -36.6, '#bfeaff', PI); lantern(p, -11.8, -22.8); lantern(p, 11.4, -22.8, GLOW, PI);
      // bông tuyết quay
      p.part(0, 17.2, -47.9, q => { q.cyl(0, 0, -.35, 2.75, .2, W1, { rx: PI / 2, seg: 18 }); q.cyl(0, 0, -.3, 2.45, .25, '#5b8fe0', { rx: PI / 2, seg: 18 }); for (let i = 0; i < 6; i++) { const a = i * PI / 3; q.at(0, 0, .1, 0, e => { e.box(0, 0, 0, .22, 2.2, .2, W1, { rz: a }); for (const s of [-1, 1]) e.box(-sin(a) * 1.25, cos(a) * 1.25, 0, .18, .8, .18, '#dff3ff', { rz: a + s * .85 }); }); } bead(q, 0, 0, .2, .4, SUN, { sz: .5 }); }, (g, t) => { g.rotation.z = t * .35; });
      const SL = (t, o) => { const u = t % 1, a = -1.2 + u * 9.05; o.x = 15.5 + cos(a) * 3.95; o.z = -43 + sin(a) * 3.95; o.y = 8.2 * (1 - u) + .5; o.ry = -a; o.rx = .28; o.s = min(1, u * 14, (1 - u) * 14) + .01; };
      crew(p, [
        ...[0, 1, 2].map(i => [q => penguin(q, .72, ['#3d5178', '#58719c', '#2f5a72'][i], GAY[i * 2]), (t, o) => SL(t * .11 + i / 3, o)]),
        ...[0, 1, 2, 3].map(i => [q => { q.box(.75, 0, 0, 1.5, .5, .07, [CORAL, SUN][i % 2]); q.box(1.75, .08, 0, .6, .34, .07, [CORAL, SUN][i % 2]); }, (t, o) => { const a = [[-8.6, 21.8, -49], [8.6, 24.8, -49], [-15.5, 16.2, -43], [0, 32.4, -53]][i]; o.x = a[0]; o.y = a[1]; o.z = a[2]; o.ry = sin(t * 1.6 + i) * .4; o.s = i === 3 ? 1.5 : 1; }]),
        ...Array.from({ length: 8 }, (_, i) => [q => bead(q, 0, 0, 0, .3, i % 2 ? W1 : '#fff2b8', { sx: .5, sz: .5, sy: 1.5 }), (t, o) => { const a = i * 2.4; o.x = cos(a) * (6 + i * 1.6); o.y = 6 + (i * 5 % 8) * 2.2; o.z = -42 + (i % 3) * .8; o.s = max(.02, sin(t * 1.8 + i * 1.9)); o.rz = t; }]),
        [q => { cub(q, 1, '#fbfdff', 'round', '#5b7de0'); q.cyl(.75, 0, .35, .07, 3, SUN, { seg: 5 }); bead(q, .75, 3.1, .35, .28, '#bfe9ff', { sy: 1.6 }); }, (t, o) => { o.x = -4.4; o.z = -36.3; o.rz = sin(t * 1.5) * .05; o.s = 1.15; }],
        [q => { cub(q, 1, '#fbfdff', 'round', '#5b7de0'); q.cyl(-.75, 0, .35, .07, 3, SUN, { seg: 5 }); bead(q, -.75, 3.1, .35, .28, '#bfe9ff', { sy: 1.6 }); }, (t, o) => { o.x = 4.4; o.z = -36.3; o.rz = -sin(t * 1.5) * .05; o.s = 1.15; }],
      ]); p.post(-4.4, -36.3, .8); p.post(4.4, -36.3, .8);
    }],

    // ===== (2,0) Núi tuyết, dốc trượt, cáp treo
    [2, 0, p => {
      land(p, 19, -73.8, 73.8, -18.5, 2.05, ho, (c, x, y, z, n) => { if (n.y < .56 && y > 2.6 && ho.run > 5 && sin(x * .55) + sin(z * .6 + x * .25) > -.9) mixc(c, '#8f9fbe', '#5f7199', bong(n) * 1.2 + .12 * sin(y * 3 + x)); else mixc(c, '#fbfdff', '#86a9db', bong(n) * 1.2 + .05 * sin(x * 7 + z * 3)); });
      // đường trượt là dải tuyết nén phẳng, hai mép xanh, vết ván uốn lượn
      const dai = (w0, h0, w1, h1, c, f = () => 0) => { const T = window.THREE, P = [], I = []; for (let i = 0; i <= 60; i += 2) { const a = RS[i], b = RS[min(60, i + 1)], e = RS[max(0, i - 1)], dx = b[0] - e[0], dz = b[1] - e[1], L = hyp(dx, dz), q = f(i); for (const [w, h] of [[w0 + q, h0], [w1 + q, h1]]) P.push(a[0] - dz / L * w, a[2] + h, a[1] + dx / L * w); if (i) { const v = i; I.push(v - 2, v - 1, v, v - 1, v + 1, v); } } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); p.raw(g, 0, 0, 0, 1, 1, 1, c, { flat: 1 }); };
      dai(-3.3, -1.2, -2.6, .42, '#a9c4ea'); dai(-2.6, .42, 2.6, .42, '#fbfdff'); dai(2.6, .42, 3.3, -1.2, '#a9c4ea'); for (const k of [-1, 1]) dai(k * .7 - .07, .47, k * .7 + .07, .47, '#b9d0ef', i => sin(i * .42 + k) * .9);
      flat(p, 51, -20, 6.5, 3, '#ffffff', .03, 18); trail(p, [[31, -19], [36, -18.4], [41, -18.6], [46, -18.6]], 4.2);
      // cờ dốc trượt, cổng vượt đèo
      for (let i = 5; i < 58; i += 7) { const a = RS[i], b = RS[i + 1], dx = b[0] - a[0], dz = b[1] - a[1], L = hyp(dx, dz), s = i % 2 ? 1 : -1, x = a[0] - dz / L * 2.9 * s, z = a[1] + dx / L * 2.9 * s; p.cyl(x, a[2] - .3, z, .08, 2, W1, { seg: 4 }); p.box(x + .5, a[2] + 1, z, .9, .6, .07, i % 2 ? RED : '#4c7fe0'); }
      for (const s of [-1, 1]) { p.box(51.4 + s * 3.7, 0, -23, .4, 4.6, .4, RED); p.post(51.4 + s * 3.7, -23, .4); } p.sign(51.4, 4.1, -22.8, 'DỐC TRƯỢT TUYẾT', { w: 7.6, h: 1.15, bg: '#e8564a', fg: '#ffffff', frame: W1 }); for (let i = 0; i < 8; i++) p.box(48 + i * .97, 3.55, -22.8, .5, .5, .06, i % 2 ? INK : W1);
      // nhà ga cáp treo dưới chân núi
      p.at(29, 0, -25, 0, q => { q.box(0, 0, -.6, 8, .5, 7, '#aab6c8', { top: '#d2dbe6' }); q.box(0, .5, -2.4, 7.4, 4, 3.2, '#c98a55'); for (let i = 0; i < 4; i++) q.box(0, .8 + i, -.78, 7.6, .22, .12, WOOD2); for (const s of [-1, 1]) { q.box(s * 3.4, .5, 2, .4, 5, .4, WOOD2); lit(q, s * 2.2, 1.7, -.7, 1.2, 1.3, RED); for (const k of [0, 1]) q.box(s * (1.5 + k * 1.1), .5, 2.2, .1, 1, .1, SUN); q.box(s * 2.2, 1.4, 2.2, 1.9, .14, .12, SUN); }
        q.door(0, .5, -.76, 1.6, 2.5, RED); const a = .42; for (const s of [-1, 1]) { q.box(s * 2.2, 5.9, -.6, 5.2, .24, 7.6, RED, { rz: -s * a }); pad(q, s * 2.25, 6.12, -.6, 5, .5, 7.3, W1, { rz: -s * a, b: .22 }); } q.solid(0, -.8, 8, 6.6); });
      p.sign(29, 4.55, -22.5, 'CÁP TREO', { w: 4.6, h: 1.1, bg: '#ffcb45', fg: '#4a2f1a', frame: WOOD2 }); p.cyl(CA[0], CA[1], CA[2] + .8, 1.5, .25, '#4b5d78', { seg: 12 });
      // cáp, trụ, ga trên
      for (const s of [-1.4, 1.4]) rod(p, CA[0] + s, CA[1], CA[2], CB[0] + s, CB[1], CB[2], .07, '#39465e', { seg: 4 });
      for (const u of [.32, .66]) { const x = CA[0] + (CB[0] - CA[0]) * u, y = CA[1] + (CB[1] - CA[1]) * u, z = CA[2] + (CB[2] - CA[2]) * u, g = max(0, ho(x, z)); p.cyl(x, g - .5, z, .5, y - g + .7, '#8fa0bb', { seg: 6, r2: .3 }); p.box(x, y + .1, z, 4, .3, .4, RED); for (const s of [-1.4, 1.4]) p.cyl(x + s, y - .15, z - .25, .32, .5, '#39465e', { rx: PI / 2, seg: 8 }); if (g < .7) p.post(x, z, .7); }
      p.at(CB[0], CB[1] - 5.6, CB[2] - .4, 0, q => { q.box(0, -2, 0, 7.4, 2.6, 5, '#8b9ab4'); q.box(0, .5, -1, 6, 3.8, 2.8, '#d79a62'); lit(q, -1.7, 1.6, .45, 1.2, 1.3); lit(q, 1.7, 1.6, .45, 1.2, 1.3); q.roof(0, 6.6, 0, 7.6, 2.3, 5.4, RED); for (const s of [-1, 1]) { q.box(s * 3.2, .5, 2.1, .35, 6.2, .35, WOOD2); pad(q, s * 2, 7.55, 0, 4.4, .45, 5.6, W1, { rz: -s * .54, b: .2 }); } });
      // lá cờ trên đỉnh, thông trên sườn
      { const y = ho(49, -58.4); p.cyl(49, y - .5, -58.4, .12, 5, WOOD2, { seg: 5 }); }
      for (const [x, z, s, w] of [[37, -31, 1.3, 0], [41.5, -28.6, 1.1, 1], [35.5, -36.5, 1.4, 1], [42, -36, 1.2, 0], [38.5, -42, 1.2, 1], [44, -41.5, 1, 1], [24, -53, 1.5, 0], [31, -50.5, 1.2, 1], [27, -46.5, 1.3, 0], [60.5, -46, 1.1, 1], [61, -39.5, 1.2, 0], [21.6, -44, 1.2, 1], [33, -44, 1.1, 0], [60.4, -27.8, 1, 0], [46, -47, .9, 0]]) { const y = ho(x, z); pine(p, x, z, s, { white: w, y: y > .5 ? y : 0 }); }
      // hang pha lê ở chân núi
      p.at(42.4, 0, -25.6, 0, q => { for (let i = 0; i < 8; i++) { const a = PI * i / 7; orb(q, cos(a) * 2.7, sin(a) * 2.7 + .1, .2 * (i % 2), 1.05, i % 2 ? '#8c9cba' : '#a5b4cf', { k: 1 }); if (i > 1 && i < 6) orb(q, cos(a) * 3, sin(a) * 3 + .75, 0, .85, W1, { k: 1, sy: .6 }); } q.raw(mem('nuatron', T => new T.CircleGeometry(1, 10, 0, PI)), 0, 0, .35, 2.4, 2.6, 1, '#3f4f8f', { flat: 1 }); q.raw(geo.nuatron, 0, 0, .4, 1.7, 1.8, 1, '#5d74c4', { flat: 1 }); gem(q, -1.2, 0, .8, .4, 1.8, '#ff9ec4', .2); gem(q, 1.1, 0, .9, .42, 2, '#86c8f4', -.2); gem(q, .1, 0, .7, .34, 1.4, '#b48cff'); gem(q, -.5, 0, 1.1, .24, .8, '#7fe0cf', .3); q.solid(0, 0, 7, 3); });
      for (const [x, z, k, ry] of [[25.4, -36.4, 1.2, .5], [27.4, -35.2, .8, -.2], [23.8, -34.8, .65, .9]]) { p.post(x, z, .85 * k); p.at(x, 0, z, ry, q => { orb(q, 0, .5, 0, .85, W2, { top: W1, k: 1, sz: 1.25, sy: .9 }); for (const s of [-1, 1]) { bead(q, s * .28, 1.45, .35, .2, PINK, { sy: 2.6, sz: .6, rz: -s * .15 }); bead(q, s * .34, .85, .86, .1, INK); } bead(q, 0, .62, 1.04, .1, '#ff7a6b'); }, k); }
      board(p, 38.2, -22.6, 'HANG PHA LÊ', 4.4);
      // thác băng đổ từ vách đông xuống hồ
      for (let i = 0; i < 6; i++) { const x = 56.7 + i * .72, z = -22.6 + Math.abs(i - 3) * .22, h = 6.2 - Math.abs(i - 3) * .8 + (i % 2) * .7; p.cyl(x, 0, z, .75, h, '#74bdf0', { seg: 6, r2: .5, top: '#e9f8ff', open: true }); bead(p, x, h, z - .1, .62, W1, { k: 1, sy: .6 }); if (i % 2) p.cyl(x, h * .75, z + .62, .24, h * .5, '#d3f0ff', { r2: 0, seg: 4, rx: PI, open: true }); bead(p, x, .15, z + .8, .6, W1, { k: 1, sy: .5 }); } p.solid(58.5, -22.4, 5, 2.4);
      flat(p, 58.4, -18.4, 4, 2.6, '#a9dcf7', .04, 16); flat(p, 58, -18.2, 2.4, 1.3, '#d2effc', .065, 12);
      // cabin cáp treo, người trượt tuyết, chim, cờ
      const cable = (u, o) => { u %= 1; const up = u < .5, v = up ? u * 2 : 2 - u * 2, e = min(1, min(u, 1 - u, Math.abs(u - .5)) * 26); o.x = CA[0] + (CB[0] - CA[0]) * v + (up ? 1.4 : -1.4) * e; o.y = CA[1] + (CB[1] - CA[1]) * v; o.z = CA[2] + (CB[2] - CA[2]) * v; };
      crew(p, [0, 1, 2, 3, 4, 5].map(i => [q => { const c = [CORAL, SUN, MINT, SKY, LILAC, ORG][i]; rod(q, 0, 0, 0, 0, -1, 0, .08, '#39465e', { seg: 4 }); pad(q, 0, -3, 0, 1.9, 2.1, 1.7, c, { b: .35 }); q.box(0, -2.1, .83, 1.4, .8, .08, '#d9f3ff'); q.box(0, -2.1, -.83, 1.4, .8, .08, '#d9f3ff'); q.box(.93, -2.1, 0, .08, .8, 1.1, '#d9f3ff'); q.box(-.93, -2.1, 0, .08, .8, 1.1, '#d9f3ff'); bead(q, 0, -.92, 0, .85, W1, { k: 1, sy: .28 }); bead(q, -.25, -1.8, .82, .26, [ '#c98a52', '#ffffff', '#ffb566' ][i % 3]); eyes(q, -1.74, 1.06, .09); }, (t, o) => { cable(t * .028 + i / 6, o); o.rz = sin(t * 1.2 + i) * .05; }]));
      crew(p, [
        ...[0, 1, 2, 3].map(i => [q => { if (i % 2) penguin(q, .95, '#3d5178', GAY[i], SUN); else cub(q, .95, ['#fdf3e2', '', '#ff9a4d'][i], ['round', '', 'tri'][i], [SKY, '', MINT][i], RED); for (const s of [-1, 1]) { q.box(s * .24, -.06, .2, .2, .07, 2.4, [RED, '#4c7fe0', SUN, LILAC][i]); rod(q, s * .6, .9, .25, s * .75, 0, -.3, .04, INK, { seg: 3 }); } }, (t, o) => { const u = (t * .055 + i / 4) % 1, a = curve(RUN, u), b = curve(RUN, min(.999, u + .02)); o.x = a[0] + sin(u * 26 + i) * 1.1; o.z = a[1]; o.y = max(0, a[2]) + .5; o.ry = Math.atan2(b[0] - a[0] + cos(u * 26 + i) * .5, b[1] - a[1]); o.rx = .12; o.rz = cos(u * 26 + i) * .16; o.s = min(1, u * 18, (1 - u) * 18) + .01; }]),
        [q => { q.box(1.4, 0, 0, 2.8, 1.6, .08, RED); bead(q, 1.3, .8, .06, .45, W1, { sz: .2 }); }, (t, o) => { o.x = 49; o.y = ho.top; o.z = -58.4; o.ry = sin(t * 1.4) * .35; }],
        ...[0, 1, 2].map(i => [q => { bead(q, 0, 0, 0, .3, W1, { sz: 1.9 }); for (const s of [-1, 1]) q.box(s * .65, 0, 0, 1.2, .06, .45, '#dfe9f6', { rz: s * .3 }); }, (t, o) => { const a = t * .22 + i * .5; o.x = 49 + cos(a) * 14; o.z = -46 + sin(a) * 9; o.y = 30 + sin(t * .7 + i) * 1.2 + i; o.ry = -a; o.rz = .25; }]),
      ]);
    }],

    // ===== (0,1) Xóm nhà gỗ và chợ mùa đông, hai bên đường
    [0, 1, p => {
      trail(p, [[-44, -24], [-44, -16], [-44, -9.6]]); trail(p, [[-62.8, 11.2], [-52, 11.4], [-42, 11.2], [-32, 11.4], [-22, 11.6]], 3.8); trail(p, [[-33.5, 11], [-33.6, 17], [-33, 23]], 4);
      for (const [x, z, a, b] of [[-52, -14, 9, 5], [-32, -14, 9, 4], [-56, 17, 8, 4]]) flat(p, x, z, a, b, '#f4f9ff', .025, 18);
      chalet(p, -57.5, -16.5, 0, { roof: CORAL, door: '#4c8f7c' }); chalet(p, -31.5, -16.8, 0, { w: 9.4, d: 6.8, h: 4, roof: '#4f8fd8', wall: '#d39b63', door: RED });
      // chum củi, xe trượt nhỏ dựa tường, hòm thư, người tuyết trước nhà
      p.box(-50.4, 0, -10.6, .2, 1.3, .2, WOOD2); pad(p, -50.4, 1.3, -10.6, .7, .6, 1, RED, { b: .15 }); pad(p, -50.4, 1.86, -10.6, .75, .2, 1.05, W1, { b: .09 }); p.post(-50.4, -10.6, .4);
      snowman(p, -63.6, -11.2, .8, .3, 'top', CORAL); snowman(p, -24.2, -10.8, .7, -.3, 'ba', '#c94f75');
      for (const [x, z, s, w] of [[-64, -19.6, 1.3, 0], [-49.8, -20, 1.5, 0], [-39.6, -20.2, 1.4, 1], [-23.6, -19.4, 1.2, 0], [-64, 20, 1.3, 1], [-23.6, 20.4, 1.3, 0]]) pine(p, x, z, s, { white: w });
      bush(p, -53, -11.6, .8); snowdrift(p, -46.8, -11, 1.3, .6); snowdrift(p, -61.6, 21, 2, .9); snowdrift(p, -37, 21, 1.8, .8);
      for (const x of [-47.4, -40.6]) lantern(p, x, -9.8); lantern(p, -46.8, 9.6); lantern(p, -29.6, 9.4, GLOW, PI); lantern(p, -62.5, 9.6);
      // cây thông ánh sao cao 12
      { const x = -44.5, z = 17.2; flat(p, x, z, 5.4, 4, '#d3e3f5', .035, 20); p.cyl(x, 0, z, .6, 2, WOOD2, { seg: 7 }); p.post(x, z, 2.6); for (let i = 0; i < 5; i++) { const R = 3.5 - i * .6, H = 3.1, h = 1.1 + i * 1.75; p.cyl(x, h, z, R, H, i % 2 ? '#3f9079' : '#37846f', { r2: 0, seg: 10, open: true }); p.raw(cap(), x, h + .1, z, R, H, R, '#dcebf8', { top: W1, ry: i }); for (let j = 0; j < 7 - i; j++) { const a = j * 2 * PI / (7 - i) + i; bead(p, x + cos(a) * R * .97, h + .12, z + sin(a) * R * .97, .3, GAY[(i * 2 + j) % 7]); } } for (let i = 0; i < 4; i++) pad(p, x - 2.4 + i * 1.6, 0, z + 3 + (i % 2) * .4, 1, .8 + (i % 2) * .3, .9, GAY[i + 1], { b: .1 }); for (let i = 0; i < 4; i++) { p.box(x - 2.4 + i * 1.6, .01, z + 3 + (i % 2) * .4, .2, .86 + (i % 2) * .3, .94, W1); } }
      // quầy chợ: mái sọc phủ tuyết, hàng bày hai phía
      const stall = (x, z, c, name, goods) => p.at(x, 0, z, 0, q => { flat(q, .3, 0, 3.4, 2.2, SH, .037, 14); q.box(0, 0, 0, 4.6, 1.15, 1.7, WOOD, { solid: true }); q.box(0, 1.15, 0, 4.9, .14, 2.1, '#e8c79a'); for (const a of [-1, 1]) for (const b of [-1, 1]) q.box(a * 2.3, 0, b * .95, .18, 3.1, .18, WOOD2); for (const b of [-1, 1]) for (let i = 0; i < 5; i++) q.box(-2.16 + i * 1.08, 3.35, b * .75, 1.08, .12, 1.9, i % 2 ? CREAM : c, { rx: b * .42 }); pad(q, 0, 3.68, 0, 5.2, .42, 1.7, W1, { b: .2 }); q.sign(0, .15, .95, name, { w: 3.6, h: .85, bg: c, fg: '#ffffff', board: false }); for (let i = 0; i < 6; i++) bead(q, -2.2 + i * .88, 2.95, 1.25, .13, GAY[(i + 2) % 7]); goods(q); });
      stall(-57, 16.6, CORAL, 'MŨ LEN', q => { for (let i = 0; i < 4; i++) for (const b of [-.5, .5]) { q.cyl(-1.6 + i * 1.05, 1.28, b, .36, .5, GAY[(i + (b > 0 ? 2 : 0)) % 7], { r2: .14, seg: 7 }); bead(q, -1.6 + i * 1.05, 1.86, b, .15, W1); } });
      stall(-28, 16.6, '#4a9d80', 'BÁNH QUẾ', q => { for (let i = 0; i < 4; i++) { q.cyl(-1.5 + i * 1, 1.28, .2, .42, .24, '#d9964f', { seg: 8 }); bead(q, -1.5 + i * 1, 1.56, .2, .3, i % 2 ? '#ff9ec4' : W1, { k: 1, sy: .5 }); bead(q, -1.5 + i * 1, 1.72, .2, .1, RED); } q.box(0, 1.28, -.6, 3.4, .5, .3, '#f0c078'); });
      const [x1, y1, z1] = chim(-57.5, -16.5, 0), [x2, y2, z2] = chim(-31.5, -16.8, 0, 9.4, 6.8, 4);
      // ngôi sao đỉnh cây xoay và lấp lánh
      p.part(-44.5, 12.4, 17.2, q => { for (let i = 0; i < 5; i++) { const a = PI / 2 + i * 2 * PI / 5; q.cyl(cos(a) * .5, sin(a) * .5, 0, .5, 1.2, SUN, { r2: 0, seg: 4, rz: a - PI / 2, top: '#fff2b0' }); } bead(q, 0, 0, 0, .7, '#ffe27a', { k: 1, sz: .6 }); }, (g, t) => { g.rotation.y = t * .8; g.scale.setScalar(1 + sin(t * 3) * .08); });
      crew(p, [...smoke(x1, y1, z1, '#e9eef7', 4), ...smoke(x2, y2, z2, '#e9eef7', 4),
        [q => cub(q, 1, '#c98a52', 'round', '#4a9d80', RED), (t, o) => { o.x = -28; o.z = 14.6; o.ry = sin(t * .7) * .5; o.y = Math.abs(sin(t * 2.4)) * .06; }],
        [q => { cub(q, .95, '#ff9a4d', 'tri', SKY, SUN); q.cyl(.62, .1, .5, .06, 2, WOOD2, { seg: 4, rx: .25 }); q.box(.62, 0, .85, .75, .42, .1, SUN, { rx: .4 }); }, (t, o) => { o.x = -53.6 + sin(t * .5) * .5; o.z = -9.9; o.ry = 1.2 + sin(t * 2.2) * .25; o.rx = .12 + sin(t * 2.2) * .1; }]]);
      p.post(-28, 14.6, .5); p.post(-53.6, -10, .7); p.solid(-44.5, 20.4, 6.2, 1.3);
    }],

    // ===== (1,1) Ngã rẽ: cổng ván trượt, sâu tuyết, pháo đài tuyết, xe ủi
    [1, 1, p => {
      trail(p, [[14.6, -13], [12.4, -16.7], [7, -20], [2, -25]], 4.6, 1);
      // cổng: hai cặp ván trượt bắt chéo
      p.at(14.3, 0, -14.6, .72, q => { for (const s of [-1, 1]) { for (const k of [-1, 1]) { q.box(s * 4.2 + k * .75, 0, k * .1, .62, 8.2, .16, k > 0 ? CORAL : '#4c8fe0', { rz: k * .2 }); q.cyl(s * 4.2 - k * .95, 7.95, k * .1 - .08, .31, .16, k > 0 ? CORAL : '#4c8fe0', { rx: PI / 2, seg: 8 }); q.box(s * 4.2 + k * .35, 1.8, k * .1 + .1, .4, .3, .1, SUN, { rz: k * .2 }); } q.post(s * 4.2, 0, .85); snowdrift(q, s * 4.2, 0, 1.7, .9); }
        q.box(0, 5.35, -.1, 9, .4, .4, WOOD2); q.sign(0, 5.75, .1, 'NÚI TUYẾT', { w: 7, h: 1.6, bg: '#4c8fe0', fg: '#ffffff', frame: WOOD }); pad(q, 0, 7.36, 0, 7.6, .5, .8, W1, { b: .22 }); for (let i = 0; i < 9; i++) { q.cyl(-4 + i, 5.35, 0, .11, .5 + (i * 5 % 3) * .22, '#cdeafd', { r2: 0, seg: 4, rx: PI, open: true }); } for (const s of [-1, 1]) q.ring(s * 4.2, 5.6, .35, .75, .2, '#4a9d80', { seg: 10 }); });
      // sâu tuyết dài
      for (let i = 0; i < 7; i++) { const x = -8.6 + i * 1.75, y = .85 + (i === 6 ? .5 : 0), r = i === 6 ? 1.35 : 1.05 - (i ? 0 : .15); orb(p, x, y, -13.6 + sin(i * 1.1) * .55, r, W2, { top: W1, k: 2 }); if (i < 6) { p.cyl(x + .8, .25, -13.6 + sin(i * 1.1 + .5) * .55, .8, .34, GAY[i], { seg: 9, rz: PI / 2 }); for (const s of [-1, 1]) bead(p, x, .18, -13.6 + s * .85, .28, GAY[(i + 3) % 7], { sy: .7 }); } p.post(x, -13.6, 1.1); }
      p.at(1.9, 1.35, -14, .25, q => { for (const s of [-1, 1]) { bead(q, s * .45, .3, 1.2, .19, INK); bead(q, s * .75, -.1, 1.08, .2, PINK, { sz: .5 }); rod(q, s * .4, 1.1, 0, s * .8, 2.2, .2, .07, WOOD2); bead(q, s * .85, 2.3, .2, .24, s > 0 ? SUN : CORAL, { k: 1 }); } q.cyl(0, .05, 1.2, .17, .7, ORG, { r2: 0, seg: 6, rx: PI / 2 }); for (let i = -2; i < 3; i++) bead(q, i * .17, -.38 + Math.abs(i) * .07, 1.24, .06, INK); });
      // pháo đài tuyết, đống bóng tuyết, cờ
      const wallS = (x, z, ry, w) => p.at(x, 0, z, ry, q => { q.box(0, 0, 0, w, 1.5, .9, '#c2d7ef', { top: W1, solid: true }); for (let i = 0; i < 3; i++) q.box(-w / 2 + w * (i + .5) / 3, 1.5, 0, w / 5, .6, .9, W2, { top: W1 }); for (let i = 0; i < 4; i++) q.box(-w / 2 + w * (i + .5) / 4, .35 + (i % 2) * .5, .46, w / 4.8, .42, .05, '#eef6ff'); });
      wallS(-19, -14, 0, 4.6); wallS(-13.2, -18, 0, 4.4); for (const [x, z] of [[-20, -17.4], [-12.2, -14.4]]) { for (let i = 0; i < 6; i++) orb(p, x + [-.4, .4, 0, -.2, .2, 0][i], [.3, .3, .3, .78, .78, 1.2][i], z + [.2, .2, -.4, 0, 0, 0][i], .33, W2, { top: W1, k: 1 }); p.post(x, z, .8); }
      for (const [x, z] of [[-21, -14], [-11.2, -18]]) { p.cyl(x, 0, z, .08, 3.8, WOOD2, { seg: 5 }); p.post(x, z, .2); } p.post(-18.6, -16, .55); p.post(-13.6, -15.8, .55);
      // xe ủi tuyết
      p.at(16.4, 0, 14, -.5, q => { flat(q, .3, 0, 2.6, 3.6, SH, .037, 14); for (const s of [-1, 1]) { pad(q, s * 1.15, .1, -.2, .65, 1, 3.9, '#4b5674', { b: .4 }); for (let i = 0; i < 4; i++) q.cyl(s * 1.5, .58, -1.55 + i * .95, .34, .1, '#aab6cc', { seg: 8, rz: PI / 2 }); } pad(q, 0, .8, .5, 1.9, 1, 2.6, SUN, { b: .2 }); pad(q, 0, .8, -1, 2, 2.6, 1.7, ORG, { b: .2 }); q.box(0, 2, -.12, 1.5, .95, .1, '#d6f4ff'); for (const s of [-1, 1]) { q.box(s * 1, 2, -1, .1, .95, 1.1, '#d6f4ff'); bead(q, s * .6, 1.5, 1.86, .2, '#fff4b8', { k: 1 }); rod(q, s * .7, .7, 1.6, s * .7, .6, 2.7, .1, '#4b5674'); } pad(q, 0, 3.35, -1, 2.2, .3, 1.9, W1, { b: .13 }); q.cyl(0, .1, 3.1, .95, 4, '#4c8fe0', { seg: 8, rz: PI / 2 }); q.post(0, -1.2, 1.6); q.post(0, .8, 1.5); q.post(-1.3, 3, .9); q.post(1.3, 3, .9); q.post(0, 3, .9); });
      // cột chỉ đường nhiều màu
      p.cyl(9.6, 0, -9.9, .16, 4.6, WOOD2, { seg: 6 }); p.post(9.6, -9.9, .4); bead(p, 9.6, 4.65, -9.9, .4, W1, { k: 1, sy: .6 }); [['LÂU ĐÀI', '#7f9df0', .12], ['LÀNG LỀU', MINT, -.1], ['HỒ BĂNG', CORAL, .1]].forEach(([s, c, r], i) => p.sign(9.6 + (i % 2 ? -.5 : .5), 3.45 - i * .95, -9.62, s, { w: 2.7, h: .72, bg: c, fg: '#ffffff', ry: r, frame: CREAM }));
      chalet(p, -15.6, 15.8, 0, { w: 7, d: 6, h: 3.3, roof: '#4a9d80', wall: '#d8a066', door: '#4c7fe0' });
      for (const [x, z, s, w] of [[-20.6, 20.6, 1.1, 0], [-20.4, -20.2, 1.4, 1], [-5, -19.6, 1.3, 0], [20.2, -18.6, 1.2, 1], [12, 20, 1.3, 1], [20.6, 19.4, 1.5, 0], [9.9, -20.9, .9, 1]]) pine(p, x, z, s, { white: w });
      for (const [x, z, r, h] of [[-9.6, 20, 1.4, .7], [-1, -17.6, 2, .8], [21, 11.6, 1.2, .5]]) snowdrift(p, x, z, r, h);
      snowman(p, 20.6, -12.6, .62, -.3, 'chao', RED); snowman(p, -9.4, 11.8, .6, .7, 'bep', ORG);
      lantern(p, 9.4, 9.6); lantern(p, -9.6, -9.7, GLOW, PI); lantern(p, -20.6, 9.6);
      const [x, y, z] = chim(-15.6, 15.8, 0, 7, 6, 3.3);
      const toss = (t, o, k) => { const u = (t * .45) % 2, v = u < 1 ? u : 2 - u; o.x = -17.8 + v * 3.6; o.z = -15.9 + v * .1; o.y = 1.5 + sin(v * PI) * 1.6; o.rz = t * 5; };
      crew(p, [...smoke(x, y - .1, z, '#e9eef7', 4), [q => cub(q, .95, '#ff9a4d', 'tri', MINT, CORAL), (t, o) => { o.x = -18.6; o.z = -16; o.ry = 1.5; o.y = Math.abs(sin(t * 1.41)) * .3; }], [q => cub(q, .95, '#f6f1ea', 'long', LILAC), (t, o) => { o.x = -13.6; o.z = -15.8; o.ry = -1.5; o.y = Math.abs(cos(t * 1.41)) * .3; }], [q => orb(q, 0, 0, 0, .34, W1, { k: 1 }), toss],
        ...[0, 1].map(i => [q => { q.box(.8, 0, 0, 1.6, .9, .06, i ? SKY : CORAL); bead(q, .8, .45, .05, .25, W1, { sz: .2 }); }, (t, o) => { o.x = i ? -11.2 : -21; o.y = 2.85; o.z = i ? -18 : -14; o.ry = sin(t * 2 + i) * .4; }])]);
    }],

    // ===== (2,1) Sân đón (chừa trống) và hồ băng
    [2, 1, p => {
      trail(p, [[29, -15.4], [30, -17.4], [31.4, -19]], 4.2, 1); trail(p, [[38.4, 0], [39, 0], [39.6, 0]], 5, 1); trail(p, [[25.6, 12.4], [26.4, 16.6], [28.5, 23]], 4.2, 1);
      const [lx, lz, a, b] = LK; flat(p, lx, lz, a + 1.4, b + 1.4, '#ffffff', .03, 32); flat(p, lx, lz, a + .4, b + .4, '#86c3ec', .05, 32); flat(p, lx, lz, a, b, '#b4e0f8', .065, 32); flat(p, lx - 2.5, lz - 4, 5, 3.6, '#ccebfb', .08, 16, .4); flat(p, lx + 3.5, lz + 4.6, 4.4, 3, '#ccebfb', .08, 16, -.3);
      for (let i = 0; i < 9; i++) p.box(lx - 6 + i * 1.5 % 12, .085, lz - 7 + (i * 5 % 9) * 1.7, .06, .01, 2.6, '#f4fcff', { ry: i * 1.3, flat: 1 });                  // vết giày trượt
      for (let i = 0; i < 24; i++) { const t = i * PI / 12; if (Math.abs(t - PI) < .4) continue; snowdrift(p, lx + cos(t) * (a + .9), lz + sin(t) * (b + .9), 1.2 + (i % 3) * .25, .45 + (i * 5 % 4) * .12, { sz: 1 }); }
      // thuyền gỗ mắc băng, hố câu cá
      p.at(54.8, 0, -6.2, .7, q => { q.raw(dot(3), 0, .55, 0, 1.2, .8, 2.6, '#d9674f', { rz: .12 }); q.raw(dot(2), 0, .98, 0, .95, .5, 2.2, W1); q.box(0, 1.05, 0, 2, .16, .5, WOOD); q.cyl(0, 1, .6, .1, 3.6, WOOD2, { seg: 5 }); q.box(.75, 3.2, .6, 1.4, .8, .07, SUN); for (let i = 0; i < 6; i++) bead(q, cos(i * 1.05) * 1.5, .15, sin(i * 1.05) * 2.9, .5, '#d9f1fd', { sy: .5 }); q.post(0, 0, 2); });
      flat(p, 46.4, 7, 1.5, 1.2, W1, .095, 12); flat(p, 46.4, 7, 1.05, .85, '#3d7fc0', .11, 12); p.post(46.4, 7, 1.3);
      // cốc cacao khổng lồ
      p.at(43.6, 0, 18.4, 0, q => { flat(q, .8, 0, 4, 3, SH, .037, 18); q.cyl(0, 0, 0, 2.5, .3, '#d5dde9', { seg: 16, top: W1 }); q.cyl(0, .3, 0, 2, 4, CORAL, { seg: 18, r2: 2.3 }); q.cyl(0, 1.3, 0, 2.12, 1.1, CREAM, { seg: 18, r2: 2.2 }); q.cyl(0, 4.3, 0, 2.42, .3, CREAM, { seg: 18 }); q.cyl(0, 4.5, 0, 2.1, .14, '#8a5236', { seg: 16 }); q.ring(2.55, 2.4, 0, 1.05, .3, CORAL, { seg: 12 }); for (const [x, z, s] of [[-.8, .3, .7], [.6, .7, .62], [.2, -.8, .75], [-.3, 1.1, .5]]) pad(q, x, 4.55, z, s, s * .8, s, [W1, '#ffd9e6', W1, '#fff1d0'][Math.round(s * 10) % 4], { b: .16, ry: x }); q.cyl(-1.2, 4.4, -.8, .2, 2.4, RED, { seg: 6, rz: .35, top: W1 }); for (const s of [-1, 1]) bead(q, s * .7, 3.15, 2.12, .24, INK, { k: 1, sz: .5 }); q.raw(mem('cuoi', T => new T.TorusGeometry(1, .16, 4, 10, PI)), 0, 2.85, 2.16, .4, .4, .4, INK, { rz: PI }); q.post(0, 0, 2.5); });
      p.sign(43.6, 1.4, 20.68, 'CACAO NÓNG', { w: 3.4, h: .85, bg: '#fff6e2', fg: '#a3502f', board: false });
      p.bench(36.6, 17.4, .3); pad(p, 36.6, .66, 17.4, 2, .16, .55, W1, { b: .07, ry: .3 }); p.bench(38.8, -11.6, .6); p.bench(64.4, 4, -PI / 2);
      // giá giày trượt và ván
      p.at(36.4, 0, -15.4, 0, q => { for (const s of [-1, 1]) q.box(s * 1.9, 0, 0, .2, 2.3, .3, WOOD2); q.box(0, 1.9, 0, 4, .2, .3, WOOD2); q.box(0, .5, 0, 4, .2, .5, WOOD2); for (let i = 0; i < 6; i++) { q.box(-1.5 + i * .6, .1, .2, .24, 2.7, .1, GAY[i], { rx: -.12 }); } pad(q, 0, 2.1, 0, 4.4, .3, .6, W1, { b: .13 }); q.solid(0, 0, 4.2, .9); });
      board(p, 41.6, -15.8, 'HỒ BĂNG', 4);
      for (const [x, z, s, w] of [[64.6, 10, 1.4, 0], [62.4, 15.4, 1.5, 1], [57.6, 18.6, 1.3, 0], [51, 19.4, 1.1, 1], [64, 20.4, 1.3, 0]]) pine(p, x, z, s, { white: w }); bush(p, 34.4, -11.8, .8); bush(p, 48, 16.6, .9); bush(p, 34, 13.6, .7);
      snowman(p, 53.4, 16.4, .85, -.3, 'xanh', SUN); snowman(p, 33.8, -20, .8, .2, 'dan', MINT); lantern(p, 37.6, 5.2); lantern(p, 37.6, -5.2); lantern(p, 31.4, 15.8); lantern(p, 22.6, 14.8, GLOW, PI); lantern(p, 24, -14.6, GLOW, PI);
      // người trượt băng, cánh cụt câu cá, hải cẩu tung bóng, hơi cacao
      const sk = (i, n, f) => [q => { f(q); for (const s of [-1, 1]) q.box(s * .2, -.05, .08, .07, .12, .85, '#e4ecf6'); }, (t, o) => { const u = t * .34 + i * 2 * PI / n, k = 1 + (i % 2) * .22; o.x = lx - .6 + cos(u) * 6.2 * k; o.z = lz + .6 + sin(u) * 5 * k * (i % 2 ? 1 : .85); ne(o, 1.6); o.ry = Math.atan2(-sin(u) * 6.2, cos(u) * 5) + sin(t * 2.4 + i) * .25; o.rz = sin(t * 2.4 + i) * .14; o.y = .12; }];
      crew(p, [sk(0, 5, q => cub(q, 1, '#f9f4ea', 'round', CORAL, SKY)), sk(1, 5, q => penguin(q, 1.05, '#3d5178', SUN, MINT)), sk(2, 5, q => cub(q, .95, '#ff9a4d', 'tri', '#5b7de0', SUN)), sk(3, 5, q => cub(q, .85, '#dfe3ee', 'long', PINK)), sk(4, 5, q => penguin(q, .75, '#6a80a8', LILAC))]);
      crew(p, [[q => { penguin(q, 1, '#2f4468', MINT, CORAL); rod(q, .5, .8, .3, .9, 2.4, 2, .05, WOOD2, { seg: 4 }); rod(q, .9, 2.4, 2, .9, .1, 2.1, .02, W1, { seg: 3 }); }, (t, o) => { o.x = 45.2; o.z = 9.3; o.ry = 2.75; o.rx = sin(t * 1.1) * .06; }],
        [q => { bead(q, 0, 0, 0, .34, ORG, { k: 1, sy: .65, sz: 1.6 }); q.cyl(0, 0, -.4, .3, .4, ORG, { r2: .05, seg: 4, rx: PI / 2 }); eyes(q, .08, .34, .18, .05); }, (t, o) => { const u = (t * .35) % 1; o.x = 46.4; o.z = 7 + (u - .5) * .9; o.y = -.6 + sin(min(1, u * 2) * PI) * 2.4; o.rx = -1.2 + min(1, u * 2) * 2.4; o.s = u < .5 ? 1 : .01; }],
        [q => { orb(q, 0, .7, 0, .7, '#8296b5', { k: 1, sy: 1.1 }); orb(q, 0, .42, -.7, .55, '#8296b5', { k: 1, sz: 1.5, sy: .7 }); bead(q, 0, .7, .3, .5, '#dfe8f4', { k: 1 }); orb(q, 0, 1.5, .15, .48, '#8296b5', { k: 1 }); bead(q, 0, 1.45, .6, .2, '#dfe8f4'); bead(q, 0, 1.52, .78, .08, INK); eyes(q, 1.66, .5, .2); for (const s of [-1, 1]) { bead(q, s * .75, .3, .3, .36, '#6d82a4', { sy: .3, sz: .6 }); bead(q, s * .3, .2, -1.7, .32, '#6d82a4', { sy: .3 }); } }, (t, o) => { o.x = 58; o.z = 6.4; o.ry = -.7; o.rz = sin(t * 2) * .06; o.y = .08; }],
        [q => { orb(q, 0, 0, 0, .42, CORAL, { k: 1 }); bead(q, 0, 0, .2, .3, W1); bead(q, .2, .1, 0, .3, SUN); }, (t, o) => { o.x = 57.8; o.z = 6.7; o.y = 2.5 + Math.abs(sin(t * 2)) * 1.9; o.rx = t * 3; }],
        ...smoke(43.4, 5, 18.4, '#fff8ef', 4, .5)]); p.post(58, 6.4, 1.1); p.post(45.2, 9.3, .7);
    }],

    // ===== (0,2) Người tuyết khổng lồ và vườn người tuyết
    [0, 2, p => {
      flat(p, -44, 55, 12, 8, '#f4f9ff', .025, 24); flat(p, -53.6, 33, 11, 8.6, '#cddcf0', .03, 24);
      trail(p, [[-33, 21], [-31.6, 28], [-31.4, 36], [-34, 42], [-41, 45], [-50, 45.4], [-55.4, 44]]); trail(p, [[-17, 40], [-24, 40], [-31.4, 41]]);
      const X = -55.4, Z = 34; p.post(X, Z, 6.6); p.solid(X, Z + 5.4, 4.4, 3);
      p.at(X, 0, Z, 0, q => {
        orb(q, 0, 5, 0, 6.5, W2, { top: W1, sy: .95 }); orb(q, 0, 12.6, 0, 4.8, W2, { top: W1, k: 3 }); orb(q, 0, 18.6, 0, 3.7, W2, { top: W1, k: 3 });
        for (const s of [-1, 1]) { orb(q, s * 1.3, 19.5, 3.15, .55, INK, { sy: 1.25, sz: .5, k: 1 }); bead(q, s * 1.3 + .15, 19.8, 3.4, .16, W1); orb(q, s * 2.25, 18.1, 2.7, .65, '#ffb3bd', { sz: .4, sy: .8, k: 1 }); }
        q.cyl(0, 18.7, 3.3, .62, 3.6, ORG, { r2: 0, seg: 9, rx: PI / 2 }); for (let i = 0; i < 9; i++) { const a = PI * (1.16 + i * .085); bead(q, cos(a) * 1.75, 18.5 + sin(a) * 1.3, 3.25 - Math.abs(cos(a)) * .3, .3, INK); }
        [CORAL, SUN, MINT].forEach((c, i) => { const y = 14.4 - i * 1.7; q.cyl(0, y, [4.35, 4.75, 4.6][i], .62, .3, c, { seg: 12, rx: PI / 2 }); q.cyl(0, y, [4.4, 4.8, 4.65][i], .32, .32, W1, { seg: 8, rx: PI / 2 }); });
        q.cyl(0, 15.3, 0, 3.55, 1.3, RED, { seg: 16, r2: 3.1, open: true }); for (let i = 0; i < 9; i++) q.box(cos(i * .7) * 3.5, 15.3, sin(i * .7) * 3.5, .7, 1.32, .2, CREAM, { ry: PI / 2 - i * .7 });
        q.cyl(0, 21.4, 0, 4.1, .45, '#3b4a80', { seg: 20 }); q.cyl(0, 21.8, 0, 2.6, 4, '#3b4a80', { seg: 16, r2: 2.9, open: true }); q.cyl(0, 21.85, 0, 2.68, .95, SUN, { seg: 16, r2: 2.74, open: true }); q.cyl(0, 25.8, 0, 2.75, .35, W1, { seg: 16, r2: 2 }); orb(q, 2, 23, 2.1, .7, PINK, { k: 1 }); for (let i = 0; i < 5; i++) bead(q, 2 + cos(i * 1.257) * .85, 23 + sin(i * 1.257) * .85, 2.1, .46, W1, { sz: .5 });
        // cửa vào nhà trong bụng, cửa sổ
        q.box(0, 0, 5.8, 3.6, 3, 1.4, '#d8e6f6'); q.cyl(0, 3, 5.1, 1.8, 1.4, '#d8e6f6', { rx: PI / 2, seg: 14 }); q.box(0, 0, 6.5, 2.4, 2.8, .16, '#4a9d80'); q.cyl(0, 2.8, 6.5, 1.2, .16, '#4a9d80', { rx: PI / 2, seg: 12 }); q.cyl(0, 2.7, 6.6, .55, .14, GLOW, { rx: PI / 2, seg: 10, flat: 1 }); bead(q, .75, 1.4, 6.75, .16, SUN); q.box(0, 0, 7.2, 3.4, .22, 1.4, '#cfd8e4', { top: W1 });
        for (const s of [-1, 1]) { q.at(0, 0, 0, s * .72, e => { e.cyl(0, 5.6, 5.95, 1, .35, WOOD, { rx: PI / 2, seg: 12 }); e.cyl(0, 5.6, 6.02, .76, .4, GLOW, { rx: PI / 2, seg: 12, flat: 1 }); e.box(0, 4.85, 6.3, .1, 1.5, .16, WOOD); e.box(0, 5.55, 6.3, 1.5, .1, .16, WOOD); }); }
        rod(q, -4.2, 13.6, 0, -9.6, 11.4, 1.5, .34, WOOD2, { r2: .22, seg: 6 }); rod(q, -8.6, 11.8, 1.2, -9.8, 13, 1.7, .18, WOOD2); rod(q, -8.8, 11.7, 1.3, -9.6, 10.2, 1.9, .18, WOOD2);
      });
      p.post(-44.8, 40.6, .5); board(p, -40, 42, 'VƯỜN NGƯỜI TUYẾT', 5.6);
      snowman(p, -41.6, 30, 1.05, -.2, 'vua', RED); snowman(p, -38, 37, .95, -.3, 'nguoc', MINT); snowman(p, -61.4, 48.4, 1, .4, 'bep', CORAL); snowman(p, -61.4, 57, 1, .5, 'meo', LILAC);
      snowman(p, -26, 47.4, 1, -.4, 'tho', SUN); snowman(p, -25.4, 30.4, 1, -.4, 'dan', '#4c8fe0');
      for (const [x, z, s, w] of [[-46.6, 25, 1.3, 1], [-37.4, 25.4, 1.4, 0], [-64.2, 25, 1.1, 0], [-64.6, 52.6, 1.1, 1], [-63.6, 62.8, 1.3, 0], [-23.2, 57.6, 1.2, 1]]) pine(p, x, z, s, { white: w });
      angel(p, -48, 55, .4, '#ffd3e2'); angel(p, -43.6, 57, -.3, '#cfe6ff');
      p.post(-61.6, 27.4, 2.6); for (const [x, z, r, h] of [[-61.4, 27.6, 2.6, 1.5], [-44, 64, 1.8, .8]]) snowdrift(p, x, z, r, h); lantern(p, -34.2, 47.8); lantern(p, -48.6, 41.4); lantern(p, -27.6, 36.4);
      // tay phải vẫy
      p.part(X + 4.2, 13.6, Z, q => { rod(q, 0, 0, 0, 5, 4, 1, .34, WOOD2, { r2: .22, seg: 6 }); rod(q, 4.2, 3.3, .8, 4.2, 5.4, 1.2, .18, WOOD2); rod(q, 4.4, 3.5, .9, 6.4, 3.6, 1.3, .18, WOOD2); orb(q, 4.7, 3.8, .95, .75, RED, { k: 1 }); }, (g, t) => { g.rotation.z = sin(t * 1.5) * .22; });
      crew(p, [
        [q => { q.box(0, -4.6, 0, 1.4, 4.8, .3, RED); for (let i = 0; i < 3; i++) q.box(0, -4.1 + i * 1.4, .03, 1.42, .5, .3, CREAM); for (let i = 0; i < 4; i++) q.box(-.5 + i * .34, -5.1, 0, .16, .6, .2, RED); }, (t, o) => { o.x = X + 2.6; o.y = 15.7; o.z = Z + 3.1; o.rx = -.32 + sin(t * 1.3) * .08; o.rz = .16 + sin(t * 1.1) * .06; }],
        ...[0, 1, 2, 3].map(i => [q => { bead(q, 0, 0, 0, .34, GAY[i + 1], { k: 1, sz: 1.3 }); bead(q, 0, .12, .45, .12, ORG); eyes(q, .16, .32, .16, .05); for (const s of [-1, 1]) q.box(s * .5, .05, 0, .7, .05, .4, W1, { rz: s * .3 }); }, (t, o) => { const a = t * .5 + i * 1.57; o.x = X + cos(a) * 6; o.z = Z + sin(a) * 6; o.y = 23 + sin(t * 1.6 + i * 2) * 1; o.ry = -a; o.rz = -.2 + sin(t * 9 + i) * .15; }]),
        [q => orb(q, 0, 0, 0, 1, W2, { top: W1 }), (t, o) => { const u = sin(t * .3) * 3; o.x = -47 + u; o.z = 47.4; ne(o, 1.9); o.y = .95; o.rz = -u; }],
        [q => cub(q, 1, '#ff9a4d', 'tri', SKY, RED), (t, o) => { const u = sin(t * .3) * 3, d = cos(t * .3) > 0 ? 1 : -1; o.x = -47 + u - d * 1.6; o.z = 47.4; ne(o, 1.5); o.ry = d * PI / 2; o.rx = .2; o.y = Math.abs(sin(t * 5)) * .07; }],
        // thỏ nhảy cạnh lối vào vườn
        [q => cub(q, .9, '#f4ece6', 'long', PINK), (t, o) => { o.x = -44.8; o.z = 40.6; o.ry = -.4; o.y = Math.abs(sin(t * 3)) * .4; }],
      ]);
    }],

    // ===== (1,2) Cối xay gió, chuồng tuần lộc, suối nước nóng
    [1, 2, p => {
      trail(p, [[-9.8, 40], [-14, 40], [-24, 40]]); trail(p, [[9.8, 40], [14, 39.6], [23, 38.4]]);
      for (const [x, z, a, b] of [[-15, 30, 7, 6], [15, 30, 7, 6]]) flat(p, x, z, a, b, '#f4f9ff', .025, 18);
      // cối xay gió đội tuyết
      p.at(15.4, 0, 29.4, 0, q => { flat(q, .8, -.2, 4.6, 3.6, SH, .037, 18); q.cyl(0, 0, 0, 3.5, .9, '#a6b2c4', { seg: 10, top: '#d5deea' }); q.cyl(0, .9, 0, 3, 8.2, '#fff1da', { seg: 10, r2: 2.1, open: true }); for (const y of [3.4, 6.2]) q.cyl(0, y, 0, 3 - (y - .9) * .11 + .1, .3, CORAL, { seg: 10 }); q.cyl(0, 9.1, 0, 2.7, 2.6, '#4c8fe0', { r2: .3, seg: 10 }); q.raw(cap(), 0, 9.6, 0, 2.5, 2.7, 2.5, '#dcebf8', { top: W1 }); q.door(0, .5, 2.94, 1.5, 2.4, '#4a9d80'); lit(q, 0, 4.2, 2.7, 1.1, 1.2, SKY); lit(q, 0, 6.7, 2.42, .9, 1, SKY); q.cyl(0, 9.4, 1.9, .3, 1.3, WOOD2, { rx: PI / 2, seg: 7 }); for (const s of [-1, 1]) { pad(q, s * 2.9, 0, 2.6, 1, 1.1, .7, '#e9d3a8', { b: .25 }); } q.post(0, 0, 3.6); });
      p.part(15.4, 9.4, 32.8, q => { for (let i = 0; i < 4; i++) { const a = i * PI / 2; q.box(-sin(a) * .2, cos(a) * .2, 0, .22, 5.2, .18, WOOD2, { rz: a }); q.box(-sin(a) * 1.3 + cos(a) * .55, cos(a) * 1.3 + sin(a) * .55, -.02, 1.05, 3.9, .08, i % 2 ? CREAM : CORAL, { rz: a }); for (let j = 0; j < 3; j++) q.box(-sin(a) * (1.8 + j * 1.25) + cos(a) * .55, cos(a) * (1.8 + j * 1.25) + sin(a) * .55, .04, 1.1, .1, .08, WOOD, { rz: a }); } bead(q, 0, 0, .1, .5, SUN, { k: 1 }); }, (g, t) => { g.rotation.z = -t * .55; });
      // nhà gỗ quay mặt ra đường
      chalet(p, -15.6, 29.4, PI / 2, { w: 7.8, d: 6.8, roof: '#8a7be0', wall: '#cf9560', door: SUN });
      // chuồng tuần lộc và xe trượt
      p.solid(-15.2, 52, 11.6, 11.4); for (const [a, b, c, d] of [[-21, 46.3, -9.4, 46.3], [-21, 57.7, -9.4, 57.7], [-21, 46.3, -21, 57.7], [-9.4, 46.3, -9.4, 57.7]]) { const L = hyp(c - a, d - b), n = 5; for (const y of [.6, 1.25]) p.box((a + c) / 2, y, (b + d) / 2, c - a || .14, .18, d - b || .14, WOOD); for (let i = 0; i < n; i++) { const x = a + (c - a) * i / n, z = b + (d - b) * i / n; p.box(x, 0, z, .3, 1.7, .3, WOOD2); bead(p, x, 1.74, z, .28, W1, { sy: .6 }); } }
      p.at(-18, 0, 49, 0, q => { for (const a of [-1, 1]) for (const b of [-1, 1]) q.box(a * 2, 0, b * 1.4, .22, 2.8, .22, WOOD2); q.roof(0, 2.8, 0, 5, 1.5, 3.8, RED); for (const s of [-1, 1]) pad(q, s * 1.28, 3.5, 0, 3, .34, 3.7, W1, { rz: -s * .54, b: .15 }); q.box(0, 0, -.6, 3, .9, 1.2, '#e8c36a', { top: '#f4dc92' }); });
      flat(p, -15.2, 52, 5.6, 5.4, '#eee6d6', .03, 18); board(p, -15.2, 58.6, 'TUẦN LỘC', 4.2, 1.9);
      p.at(-15.4, 0, 62.6, PI / 2, q => { for (const s of [-1, 1]) { q.box(s * .8, .15, 0, .16, .16, 4.6, SUN); q.cyl(s * .8, .18, 2.24, .08, 1.1, SUN, { seg: 5, rx: .6 }); for (const z of [-1.2, 1.1]) q.box(s * .8, .25, z, .12, .6, .12, SUN); } pad(q, 0, .8, 0, 2, .8, 3.4, RED, { b: .25 }); pad(q, 0, 1.2, -1.4, 2.1, 1.4, .6, RED, { b: .2 }); q.box(0, 1.5, .1, 1.6, .3, .8, WOOD); pad(q, 0, 1.4, .9, 1.4, .8, .9, MINT, { b: .15 }); q.box(0, 1.42, .9, .2, .84, .94, CREAM); q.solid(0, 0, 2.2, 5); });
      // suối nước nóng
      flat(p, 15.4, 51.5, 7, 6.2, '#d5cfc6', .035, 22); flat(p, 15.4, 51.5, 5, 4.2, '#5fc6cf', .06, 22); flat(p, 14.6, 51, 3.3, 2.6, '#9be6e2', .08, 16); p.post(15.4, 51.5, 5.7); for (let i = 0; i < 16; i++) { const a = i * PI / 8; orb(p, 15.4 + cos(a) * 5.4, .3, 51.5 + sin(a) * 4.6, .72 + (i * 3 % 4) * .1, i % 3 ? '#9aa7bb' : '#b4bfd0', { k: 1, sy: .8 }); if (i % 2) bead(p, 15.4 + cos(a) * 5.45, .82, 51.5 + sin(a) * 4.65, .6, W1, { k: 1, sy: .5 }); }
      for (let i = 0; i < 4; i++) orb(p, 19 - i * .5, .6 + i * .75, 46 - i * .5, 1.1 - i * .12, '#97a4ba', { k: 1 }); bead(p, 17.5, 3.6, 44.6, .8, W1, { k: 1, sy: .6 }); p.box(18, 0, 47.4, .9, 1.9, .3, '#a8ecf0', { top: '#eafcff', rx: -.2 }); p.post(18.5, 45.6, 1.6);
      board(p, 15.4, 59.4, 'SUỐI NƯỚC NÓNG', 5.6, 2); p.box(10.2, 0, 57.4, 1.6, .7, .8, WOOD, { solid: true }); for (let i = 0; i < 3; i++) p.box(10.2, .7 + i * .2, 57.4, 1.1, .18, .6, [W1, PINK, SKY][i]);
      for (const [x, z, s, w] of [[-20.4, 36.6, 1.1, 1], [-20.6, 24.4, 1.2, 0], [20.6, 24, 1.2, 1], [20.8, 34.8, 1, 0], [20.6, 62.6, 1.4, 1], [10.6, 64, 1, 0], [-20.8, 64.4, 1.1, 0], [10.2, 44.6, .9, 1]]) pine(p, x, z, s, { white: w });
      lantern(p, 9, 43); lantern(p, -9, 36.4, GLOW, PI); lantern(p, 9, 36.6); lantern(p, -9, 43.2, GLOW, PI); snowdrift(p, 10, 34.4, 1.2, .5); snowdrift(p, -10, 25, 1.4, .6); snowman(p, 11, 24.2, .7, -.4, 'len', LILAC);
      const [x, y, z] = chim(-15.6, 29.4, PI / 2, 7.8, 6.8);
      crew(p, [...smoke(x, y, z, '#e9eef7', 3), ...smoke(14, .6, 50.6, W1, 3, .7), ...smoke(17, .6, 52.4, W1, 3, .6),
        ...[0, 1, 2].map(i => [q => { orb(q, 0, 0, 0, .75, ['#b98256', '#fbf4e8', '#e9a06a'][i], { k: 1 }); bead(q, 0, -.12, .6, .32, '#fff3df', { k: 1, sy: .7 }); bead(q, 0, 0, .88, .1, INK); for (const s of [-1, 1]) { bead(q, s * .5, .6, 0, .22, ['#b98256', '#fbf4e8', '#e9a06a'][i]); q.box(s * .28, .16, .66, .2, .06, .06, INK); } pad(q, 0, .62, 0, .9, .22, .6, [W1, PINK, SKY][i], { b: .09 }); }, (t, o) => { o.x = [13, 16.2, 18][i]; o.z = [51.4, 49.6, 53][i]; o.y = .55 + sin(t * 1.2 + i * 2) * .1; o.ry = [.3, 0, -.4][i] + sin(t * .4 + i) * .2; }]),
        ...[0, 1, 2].map(i => [q => deer(q, [1, .95, .7][i], ['#b57d50', '#c9966a', '#d6a97e'][i], [RED, MINT, SUN][i]), (t, o) => { o.x = [-13, -17.4, -11.6][i]; o.z = [51, 53.8, 55][i]; o.ry = [.4, 1.2, -.8][i] + sin(t * .35 + i * 2) * .5; o.rx = max(0, sin(t * .5 + i * 2.2)) * .12; }])]);
    }],

    // ===== (2,2) Gấu trắng khổng lồ ngủ giữa rừng thông
    [2, 2, p => {
      const hh = (x, z) => max(0, 1 - Math.abs(x - 70) / 10.5) * (7 + 2.2 * sin(z * .3) + 1.2 * sin(z * .8 + 2)) * min(1, max(0, (z - 19) / 7)) * min(1, max(0, (70 - z) / 7));
      land(p, 58, 19, 74, 70, 1.9, hh, hillCol);
      flat(p, 42, 57, 12, 8, '#f4f9ff', .025, 24); flat(p, 44, 37, 15, 9, '#c6d7ed', .03, 28);
      trail(p, [[28.5, 21], [29, 30], [28, 38], [28.6, 46], [33, 52], [38, 55]]); trail(p, [[17, 39.2], [23, 38.4], [28, 38]]);
      // gấu ngủ: thân thở phập phồng (phần cử động), đầu gối lên tay ở phía đông nam
      const FUR = '#fff1d6', FT = '#fffdf6'; p.solid(43, 35.8, 15, 9.4); p.solid(36, 36.6, 6, 7.6); p.solid(51, 36.6, 3, 6); p.solid(51.4, 41.5, 8.4, 5.4); p.solid(37, 41.4, 6, 3); p.solid(46.8, 42.4, 3.2, 2.6); p.solid(56, 42.2, 2.2, 2.4);
      p.part(44, 0, 36, q => { orb(q, -1, 3, -.6, 6.5, FUR, { sx: 1.42, sy: .92, sz: .88, top: FT }); orb(q, -7, 2.4, 1, 4, FUR, { sx: 1.05, sy: 1, top: FT }); orb(q, -10.6, 2.6, -1.6, 1.4, FT); orb(q, -1.6, 3.95, -1.5, 5.9, W1, { sx: 1.25, sy: .92, sz: .76, k: 4 }); }, (g, t) => { const b = sin(t * 1.1) * .035; g.scale.set(1 - b * .3, 1 + b, 1 + b * .4); });
      p.at(51.4, 0, 40.4, -.12, q => {
        orb(q, -3.6, .95, 2.4, 1.5, FUR, { sx: 1.9, sy: .75, top: FT }); orb(q, 3.6, .9, 2, 1.45, FUR, { sx: 1.4, sy: .72, top: FT });
        orb(q, 0, 3.4, 0, 3.7, FUR, { sx: 1.08, sy: .88, sz: .95, top: FT }); for (const s of [-1, 1]) { orb(q, s * 2.9, 6, -.7, 1.15, FUR, { sz: .6 }); orb(q, s * 2.9, 6, -.2, .72, '#ffc3c9', { sz: .5 }); q.raw(mem('cuoi', T => new T.TorusGeometry(1, .16, 4, 10, PI)), s * 1.45, 3.9, 3.22, .62, .5, .6, INK, { rz: PI, ry: s * .3 }); orb(q, s * 2.3, 2.7, 2.85, .62, '#ffb3bd', { sz: .4, sy: .8 }); }
        orb(q, 0, 2.6, 3.05, 1.25, FT, { sy: .78 }); orb(q, 0, 3.15, 4.1, .46, INK, { sy: .75, sz: .6 }); q.raw(geo.cuoi, 0, 2.35, 4.2, .42, .34, .4, '#a8434f', { rz: PI });
        // mũ ngủ sọc
        q.at(-.6, 6, -.5, 0, e => { e.cyl(0, -.2, 0, 2.35, .85, W1, { seg: 14, rz: .18 }); const N = u => [-u * u * 5, .5 + sin(u * 2.5) * 2.9]; for (let i = 0; i < 7; i++) { const [a, b] = N(i / 7), [c, d] = N((i + 1.12) / 7), r = 2.15 * (1 - i / 7 * .84); rod(e, a, b, 0, c, d, 0, r, i % 2 ? CREAM : '#4c8fe0', { seg: 12, r2: .86 }); } orb(e, -5.3, 2.1, 0, .9, SUN, { k: 2 }); }); });
      orb(p, 37.4, 1.1, 41.4, 1.75, FUR, { sx: 1.35, sy: .8, top: FT }); for (let i = 0; i < 3; i++) bead(p, 36.4 + i * .95, 1.25, 43, .34, '#ffc3c9', { sz: .5 }); orb(p, 37.4, .7, 43.02, .5, '#ffc3c9', { sz: .4 });
      p.solid(43.5, 28.8, 21, 4.6); for (let i = 0; i < 6; i++) snowdrift(p, 34.6 + i * 3.6, 28.9 + (i % 2) * .4, 2.5, 1.5 + (i % 3) * .3, { sz: .95 });
      board(p, 35, 45.8, 'SUỴT! GẤU ĐANG NGỦ', 6, 1.9);
      // rừng thông, nấm tuyết, tổ cú, khúc gỗ
      for (const [x, z, s, w] of [[33, 26, 1.4, 1], [38, 26.2, 1.2, 0], [44, 26.4, 1.1, 1], [50, 25.4, 1.5, 0], [55.6, 26, 1.6, 1], [60.4, 31, 1.5, 0], [32.4, 32, 1.2, 0], [59.6, 45, 1.4, 1], [61, 51, 1.6, 0], [59, 58, 1.4, 1], [24.6, 27, 1.4, 0], [24, 33, 1.1, 1], [24.4, 46, 1.4, 1], [24, 53, 1.6, 0], [25, 60, 1.4, 1], [31, 64.2, 1, 0]]) pine(p, x, z, s, { white: w });
      for (const [x, z, s, w] of [[66, 36, 1.4, 1], [67, 44, 1.3, 0], [66.4, 55, 1.4, 1], [67, 27.6, 1.2, 0]]) pine(p, x, z, s, { white: w, y: hh(x, z) });
      for (let i = 0; i < 6; i++) { const x = 47.5 - i * 2.1, z = 50.6 + i * 1.7 + (i % 2) * 1.6; flat(p, x, z, .8, .65, '#b9cfec', .05, 8); for (let k = -1; k < 2; k++) flat(p, x - .75 + (k ? .2 : 0), z + .35 + k * .62, .24, .24, '#b9cfec', .05, 6); }
      angel(p, 45.6, 59.4, .5, '#ffd3e2'); angel(p, 49.4, 57, -.4, '#cfe6ff');
      const nam = (x, z, s, c) => { p.cyl(x, 0, z, .32 * s, .9 * s, CREAM, { seg: 7, r2: .24 * s }); p.raw(dome(0), x, .75 * s, z, .85 * s, .7 * s, .85 * s, c); for (let i = 0; i < 4; i++) bead(p, x + cos(i * 1.57 + .7) * .55 * s, 1.18 * s, z + sin(i * 1.57 + .7) * .55 * s, .14 * s, W1, { sy: .7 }); bead(p, x, 1.42 * s, z, .34 * s, W1, { k: 1, sy: .4 }); }; nam(56.4, 47.6, 1.4, RED); nam(57.7, 48.6, .9, ORG); nam(31.6, 41.8, 1.1, LILAC); p.post(56.6, 47.8, .9);
      p.at(56, 0, 62.6, .3, q => { q.cyl(-1.6, .55, 0, .55, 3.2, WOOD, { seg: 8, rz: -PI / 2 }); pad(q, 0, .92, 0, 2.8, .3, .8, W1, { b: .13 }); q.solid(0, 0, 3.2, 1.2); }); lantern(p, 32.4, 48.4); lantern(p, 24.6, 41.6); lantern(p, 53.4, 49.8, GLOW, PI);
      for (const [x, z, r, h] of [[36, 64.6, 1.8, .7], [47, 64.4, 1.9, .7], [55.8, 54, 1.4, .8], [31.8, 36.6, 1.3, .7]]) snowdrift(p, x, z, r, h);
      // Z z z bay lên, gấu con trèo lưng mẹ rồi trượt xuống, cú và thỏ
      crew(p, [
        ...[0, 1, 2].map(i => [q => { q.box(0, .8, 0, 1, .24, .2, '#5b7de0'); q.box(0, 0, 0, 1, .24, .2, '#5b7de0'); q.box(0, .06, 0, .24, 1.1, .2, '#5b7de0', { rz: -.7 }); q.box(-.02, .4, 0, .24, .56, .19, '#5b7de0', { rz: -.75 }); }, (t, o) => { const u = (t * .16 + i / 3) % 1; o.x = 54.4 + u * 3.4 + sin(t + i) * .3; o.y = 6.4 + u * 5.5; o.z = 43; o.s = .01 + sin(u * PI) * (.8 + u); o.rz = sin(t * 1.2 + i) * .2; }]),
        ...[0, 1, 2].map(i => [q => cub(q, .95, i === 1 ? '#fff6e4' : '#fffaf0', 'round', [CORAL, SKY, MINT][i], [0, SUN, 0][i]), (t, o) => { const u = (t * .075 + i / 3) % 1, a = PI * (1.02 - u * 1.04); o.x = 41.6 - i * .5 + sin(t + i) * .1; o.z = 35.4 + cos(a) * 6.2; o.y = max(.05, 2.7 + sin(a) * 6.3); o.ry = 0; o.rx = cos(a) * .75; o.s = min(1, u * 16, (1 - u) * 16) + .01; }]),
        [q => { orb(q, 0, .7, 0, .6, '#e9eef8', { k: 1, sy: 1.25 }); for (const s of [-1, 1]) { bead(q, s * .24, .98, .46, .22, SUN, { k: 1, sz: .5 }); bead(q, s * .24, .98, .58, .11, INK); bead(q, s * .55, .6, 0, .35, '#c4cfe4', { sx: .4, sy: 1.4 }); q.cyl(s * .32, 1.28, 0, .16, .3, '#e9eef8', { r2: 0, seg: 4 }); } bead(q, 0, .84, .58, .1, ORG, { sy: 1.4 }); }, (t, o) => { o.x = 56; o.z = 62.6; o.y = 1.15; o.ry = sin(t * .8) * .9; o.rz = sin(t * 1.3) * .05; }],
        [q => cub(q, .8, '#f4ece6', 'long', LILAC), (t, o) => { const a = t * .4; o.x = 28.6 + cos(a) * 1; o.z = 60.6 + sin(a) * 1.4; ne(o, 1.4); o.ry = Math.atan2(-sin(a), cos(a)); o.y = Math.abs(sin(t * 4)) * .5; }],
      ]);
    }],
  ] });
  ho.top = ho(49, -58.4) + 2.9;
})();

