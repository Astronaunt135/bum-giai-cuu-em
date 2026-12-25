// ===== Trong nhà: Xưởng Kem. Ông máy làm kem khổng lồ biết cười, ba bồn màu, băng chuyền ốc quế, góc xứ lạnh có cánh cụt, tủ kem que =====
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, EN = C.EN, sin = Math.sin, cos = Math.cos, rnd = Math.random, both = (v, e) => (G.KID === 'bean' ? EN(e) : v);
  const PINK = '#ff8fb0', HONG = '#ff6f9c', CREAM = '#fff6e6', CHOCO = '#7d4a2f', MINT = '#7fdcc0', GOLD = '#ffd23f', RED = '#f2384f', VANI = '#ffe08a', LILAC = '#b9a2f2', SKY = '#7ec8ff', WAFER = '#e8ae5f', WAFER2 = '#c07a35', INK = '#3a2438', BAC = '#c9d6e4';
  const CANDY = [PINK, GOLD, MINT, LILAC, SKY], pick = a => a[Math.floor(rnd() * a.length)], nua = u => (u < .5 ? 2 * u * u : 1 - (2 - 2 * u) ** 2 / 2);

  // ---------- cọ vẽ riêng
  const geo = {}, own = (k, f) => geo[k] || (geo[k] = f(window.THREE));
  const cau = (p, x, y, z, r, c, o = {}) => { const n = o.seg || 10; return p.raw(own('cau' + n, T => new T.SphereGeometry(1, n, Math.max(4, Math.round(n * .6)))), x, y, z, r, r * (o.sy || 1), r * (o.sz || 1), c, o); };
  const vom = (p, x, y, z, r, c, n = 9, sy = 1) => p.raw(own('vom' + n, T => new T.SphereGeometry(1, n, n > 10 ? 5 : n > 7 ? 3 : 2, 0, 2 * PI, 0, PI / 2)), x, y, z, r, r * sy, r, c);   // nửa quả cầu úp
  const vong = (p, x, y, z, r, k, c, o = {}) => p.raw(own(['vong', (k / r).toFixed(2), o.seg || 14].join(), T => new T.TorusGeometry(1, k / r, 4, o.seg || 14)), x, y, z, r, r, r, c, { flat: 1, ...o });
  const dot = (p, x, y, z, r, c, sy = 1) => p.raw(own('dot', T => new T.SphereGeometry(1, 6, 4)), x, y, z, r, r * sy, r, c);
  const flat = (p, x, y, z, rx, rz, c, n = 18, o) => p.raw(own('flat' + n, T => new T.CircleGeometry(1, n).rotateX(-PI / 2)), x, y, z, rx, 1, rz, c, { flat: 1, ...o });
  const face = (p, x, y, z, r, c, n = 12, o) => p.raw(own('face' + n, T => new T.CircleGeometry(1, n)), x, y, z, r, r, r, c, { flat: 1, ...o });
  const quad = (p, x, y, z, w, h, c, o) => p.raw(own('quad', T => new T.PlaneGeometry(1, 1)), x, y, z, w, h, 1, c, { flat: 1, ...o });
  const smile = (p, x, y, z, w, h, c = INK) => p.raw(own('cuoi', T => new T.RingGeometry(.82, 1.14, 6, 1, 0, PI)), x, y, z, w, h, w, c, { rz: PI, flat: 1 });
  const lathe = (n, rows, at) => T => {
    const P = [], I = []; for (let j = 0; j <= rows; j++) for (let i = 0; i < n; i++) { const a = i / n * 2 * PI, [r, y] = at(j, a); P.push(sin(a) * r, y, cos(a) * r); }
    for (let j = 0; j < rows; j++) for (let i = 0; i < n; i++) { const a = j * n + i, b = j * n + (i + 1) % n; I.push(a, a + n, b, b, a + n, b + n); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g;
  };
  // viên kem có váy gợn sóng (n múi)
  const scoop = (p, x, y, z, r, c, n = 5, o) => p.raw(own('sc' + n, lathe(n * 2, n > 5 ? 5 : 4, (j, a) => [[.001, 1], [.55, .83], [.92, .38], [1, 0], [1.13 + cos(a * n) * .1, -.46 - cos(a * n) * .08], [.7, -.62]][n > 5 || j < 3 ? j : j + 1])), x, y, z, r, r, r, c, { flat: 1, ...o });
  // ốc quế: đáy nhọn ở y, miệng ở y + h
  const oc = (p, x, y, z, r, h, seg = 8) => { p.cyl(x, y + h, z, r, h, WAFER, { seg, rx: PI, r2: r * .12, open: 1 }); p.cyl(x, y + h * .84, z, r * 1.04, h * .18, WAFER2, { seg, r2: r * 1.14 }); };
  // kem xoắn: ống cuộn nhỏ dần, vẽ lần lượt từ dưới lên nên cắt ngắn được; c2: vị thứ hai xoắn cùng
  const path = (u, R, H, k) => { const a = u * k * 2 * PI, r = R * (1 - u) ** .75; return [sin(a) * r, H * u ** 1.05, cos(a) * r]; };
  const coil = (p, x, y, z, R, H, r, k, N, M, c, c2) => {
    const v0 = p.P.length / 3, g = own(['coil', R, H, r, k, N, M].join(), T => {
      const P = [], I = []; for (let j = 0; j <= N; j++) { const u = j / N, [a, b, d] = path(u, R, H, k), w = u * k * 2 * PI, q = r * (1 - .5 * u) * (u > .93 ? (1 - u) / .07 + .02 : 1) * Math.min(1, .15 + u * k * 2); for (let i = 0; i < M; i++) { const e = i / M * 2 * PI + u * 5; P.push(a + sin(w) * cos(e) * q, b + r + sin(e) * q, d + cos(w) * cos(e) * q); } }
      for (let j = 0; j < N; j++) for (let i = 0; i < M; i++) { const a = j * M + i, b = j * M + (i + 1) % M; I.push(a, a + M, b, b, a + M, b + M); }
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g;
    });
    p.raw(g, x, y, z, 1, 1, 1, c, { flat: 1 }); if (c2) { const q = new p.T.Color(c2); for (let j = 0; j <= N; j++) for (let i = Math.floor(M / 2); i < M; i++) { const v = (v0 + j * M + i) * 3; p.K[v] = q.r; p.K[v + 1] = q.g; p.K[v + 2] = q.b; } }
  };
  // que kem: que ở dưới, gốc ở chân kem
  const gPop = () => own('pop', T => { const h = new T.Shape(); h.moveTo(-.34, 0); h.lineTo(.34, 0); h.lineTo(.34, .8); h.absarc(0, .8, .34, 0, PI, false); return new T.ExtrudeGeometry(h, { depth: .3, bevelEnabled: true, bevelSize: .05, bevelThickness: .05, bevelSegments: 1, curveSegments: 4 }).translate(0, 0, -.15); });
  const que = p => p.box(0, -.55, 0, .16, .6, .1, '#e3bd85'), than = (p, c, re) => p.raw(re ? own('popre', T => { const h = new T.Shape(); h.moveTo(-.38, 0); h.lineTo(.38, 0); h.lineTo(.38, .8); h.absarc(0, .8, .38, 0, PI, false); return new T.ExtrudeGeometry(h, { depth: .3, bevelEnabled: false, curveSegments: 3 }).translate(0, 0, -.1); }) : gPop(), 0, 0, 0, 1, 1, 1, c, { flat: 1 });
  const vach = p => { for (const s of [-1, 1]) quad(p, s * .14, .5, .215, .07, .6, '#ffffff'); };
  const star = (p, x, y, z, r, c, o) => p.raw(own('tuyet', T => { const h = new T.Shape(); for (let i = 0; i < 12; i++) { const a = i * PI / 6, q = i % 2 ? .3 : 1; h[i ? 'lineTo' : 'moveTo'](sin(a) * q, cos(a) * q); } return new T.ShapeGeometry(h); }), x, y, z, r, r, r, c, { flat: 1, ...o });
  const hat = (p, x, y, z, r, c = '#ffffff') => p.raw(own('okta', T => new T.OctahedronGeometry(1)), x, y, z, r, r, r, c, { flat: 1 });
  // kem chảy viền trần: dải dài L, chạy theo trục x
  const drip = (p, x, y, z, L, c, k = 1, ry = 0) => p.at(x, y, z, ry, q => { const T = q.T, P = [], I = [], n = Math.round(L * 1); for (let i = 0; i <= n; i++) { const a = -L / 2 + i / n * L, d = k * (.45 + .5 * Math.abs(sin(i * 1.45)) * (.5 + .5 * sin(i * .37 + 2))); P.push(a, 0, .1, a, -d * .6, .16, a, -d, .06); if (i < n) for (let j = 0; j < 2; j++) { const e = i * 3 + j; I.push(e, e + 1, e + 3, e + 1, e + 4, e + 3); } } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); q.raw(g, 0, 0, 0, 1, 1, 1, c, { flat: 1 }); });
  // chim cánh cụt, cao chừng 1.5
  const chim = (p, x, y, z, ry, s, khan = RED) => p.at(x, y, z, ry, q => {
    cau(q, 0, .72, 0, .5, '#41579a', { seg: 7, sy: 1.35 }); q.raw(own('bung', T => new T.SphereGeometry(1, 6, 4, 0, PI)), 0, .64, .14, .42, .5, .42, '#ffffff', { flat: 1 }); for (const e of [-1, 1]) { face(q, e * .15, 1.12, .475, .08, INK, 6, { rx: -.25 }); q.raw(own('okta', T => new T.OctahedronGeometry(1)), e * .54, .76, .02, .13, .38, .16, '#41579a', { rz: e * .6 }); q.box(e * .2, 0, .16, .26, .1, .42, '#ffab2e'); }
    q.cone(0, .98, .44, .09, .24, '#ffab2e', { seg: 4, rx: PI / 2 }); q.cyl(0, .82, .02, .54, .14, khan, { seg: 8, r2: .5, open: 1 }); q.box(.24, .46, .48, .17, .38, .07, khan, { rz: .12 });
  }, s);
  const berry = (p, x, y, z, s) => { p.cone(x, y + .22 * s, z, .2 * s, .42 * s, RED, { seg: 6, rx: PI, open: 1 }); p.cone(x, y + .2 * s, z, .21 * s, .13 * s, '#4caf50', { seg: 5, open: 1 }); };

  // bỏ mặt không bao giờ thấy: MAY là các góc của khối chứa mọi chỗ đặt máy quay trong phòng (máy đi bộ và máy của từng trò); đổi m.shot ra ngoài khối này thì thêm góc vào đây
  const MAY = [[-7, 13, 23], [7, 13, 23], [-7, 13, 18], [7, 13, 18], [4.2, 3, 1.5], [-3.6, 3, 2], [11, 3, 10], [8.4, 3, .6], [0, 3, 8.5], [-8.6, 7, 12], [-8.6, 11.5, 6], [-3.7, 5, 2.2], [8.4, 4, .9], [0, 15.2, 22.5], [-7, 13.5, 13]];
  const got = (p, tu = 0) => { const P = p.P, I = p.I, J = I.slice(0, tu), v = (i, k) => P[i * 3 + k]; for (let t = tu; t < I.length; t += 3) { const a = I[t], b = I[t + 1], c = I[t + 2], ux = v(b, 0) - v(a, 0), uy = v(b, 1) - v(a, 1), uz = v(b, 2) - v(a, 2), wx = v(c, 0) - v(a, 0), wy = v(c, 1) - v(a, 1), wz = v(c, 2) - v(a, 2), nx = uy * wz - uz * wy, ny = uz * wx - ux * wz, nz = ux * wy - uy * wx; if (Math.hypot(nx, ny, nz) > 1e-7 && MAY.some(m => (m[0] - v(a, 0)) * nx + (m[1] - v(a, 1)) * ny + (m[2] - v(a, 2)) * nz > 0)) J.push(a, b, c); } p.I = J; };
  // hộp vát cạnh nhẹ (p.soft của khung tốn gấp hai lần rưỡi)
  const vat = (p, x, y, z, w, h, d, c, o = {}) => { const b = Math.min(o.b || .15, w / 3, h / 3, d / 3); if (o.solid) p.solid(x, z, w, d); return p.raw(own(['vat', w, h, d, b].join(), T => {
    const P = [], N = [], I = [], X = w / 2, Z = d / 2, tang = [[0, X - b, Z - b], [b, X, Z], [h - b, X, Z], [h, X - b, Z - b]], goc = [[1, 1], [-1, 1], [-1, -1], [1, -1]], k = b * .45;
    const mat = (...q) => { const [a, e, f] = q, n = new T.Vector3().subVectors(new T.Vector3(...e), new T.Vector3(...a)).cross(new T.Vector3().subVectors(new T.Vector3(...f), new T.Vector3(...a))).normalize(), v = P.length / 3; q.forEach(t => { P.push(...t); N.push(n.x, n.y, n.z); }); for (let i = 2; i < q.length; i++) I.push(v, v + i - 1, v + i); };
    const V = tang.map(([y, X, Z]) => goc.flatMap(([s, t], i) => { const A = [s * X, y, t * (Z - k)], B = [s * (X - k), y, t * Z]; return i % 2 ? [B, A] : [A, B]; }));
    for (let j = 0; j < 3; j++) for (let i = 0; i < 8; i++) { const e = (i + 1) % 8; mat(V[j][e], V[j][i], V[j + 1][i], V[j + 1][e]); } mat(...V[3].slice().reverse());
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setIndex(I); return g;
  }), x, y, z, 1, 1, 1, c, o); };

  // ---------- nhóm đỉnh: ẩn, hiện, đổi màu từng món trong MỘT phần cử động, để đồ còn lại sau khi chơi
  const Nhom = () => {
    const L = {}, dat = {}; let g = null, I0, K0; const ap = k => { const e = L[k], d = dat[k], T = window.THREE; if (d.on != null) { const I = g.index.array; for (let i = e.i0; i < e.i1; i++) I[i] = d.on ? I0[i] : e.v0; g.index.needsUpdate = true; } if (d.c) { const c = new T.Color(d.c), A = g.attributes.color; for (let i = e.v0; i < e.v1; i++) A.setXYZ(i, c.r * K0[i * 3], c.g * K0[i * 3 + 1], c.b * K0[i * 3 + 2]); A.needsUpdate = true; } };
    const set = (k, o) => { dat[k] = { ...dat[k], ...o }; if (g) ap(k); };
    return { ve(q, k, f) { const i0 = q.I.length, v0 = q.P.length / 3; f(); got(q, i0); L[k] = { i0, i1: q.I.length, v0, v1: q.P.length / 3 }; }, nap(m) { if (g) return; g = m.children[0].geometry; I0 = g.index.array.slice(); K0 = g.attributes.color.array.slice(); Object.keys(dat).forEach(ap); }, hien: (k, on) => set(k, { on }), to: (k, c) => set(k, { c, on: true }), chep(k, h, x, y, z) { const e = L[k], A = g.attributes.position, V = h.attributes.position; for (let i = 0; i < V.count; i++) A.setXYZ(e.v0 + i, V.getX(i) + x, V.getY(i) + y, V.getZ(i) + z); A.needsUpdate = true; set(k, { on: true }); } };
  };
  const K = Nhom(), B = Nhom();                                           // K: đồ để lại; B: băng chuyền
  let kinh = null; const thuytinh = () => kinh || (kinh = new window.THREE.MeshLambertMaterial({ vertexColors: true, transparent: true, opacity: .3, depthWrite: false }));

  // ---------- trạng thái phòng
  const S = { ph: 0, stop: false, mat: -1, nx: 0, ne: 0, nq: 0, mix: {}, pen: null, vui: 0, thap: { n: 3, mau: [PINK, VANI, MINT] }, rac: [0], a: null, co: 0 };
  const M = { x: 4.2, z: -5.5 }, BO = { x: -3.6, z: -6.85, y: 1.42, h: 1.45 }, TH = { x: 10.5, z: -.3, y: 1.5, d: .7, r: .62 }, TO = { x: 0, z: -.5 }, KQ = { x: 9.9, z: -5.7, y: 1.1 }, SB = { x: -8.5, z: 1.3, rx: 4, rz: 3.5 };
  const DO = '#ef3e4a', VANG = '#ffd52e', XANH = '#2f8cf0', TRON = [['đỏ', 'vàng', 'cam', DO, VANG, '#ff9130', 'Red', 'yellow', 'orange'], ['vàng', 'xanh dương', 'xanh lá', VANG, XANH, '#4cc04a', 'Yellow', 'blue', 'green'], ['đỏ', 'xanh dương', 'tím', DO, XANH, '#9250dc', 'Red', 'blue', 'purple']], BON = { [DO]: -5.8, [VANG]: -3.6, [XANH]: -1.4 };
  // hình vẽ trên băng
  const HINH = [
    ['trái tim', 'a heart', a => [2.75 * sin(a) ** 3, -(13 * cos(a) - 5 * cos(2 * a) - 2 * cos(3 * a) - cos(4 * a)) * .17 - .15]],
    ['số tám', 'a number eight', a => [1.6 * sin(2 * a), 2.6 * cos(a)]],
    ['bông hoa', 'a flower', a => { const r = 2.05 + .72 * cos(5 * a); return [sin(a) * r, -cos(a) * r]; }]];
  HINH.forEach(h => {                                                         // chia đều theo độ dài, để cả đoàn trượt cách đều nhau, không chồng lên nhau ở chỗ nhọn
    const f = h[2], n = 400, L = [0]; let p = f(0); for (let i = 1; i <= n; i++) { const q = f(i / n * 2 * PI); L.push(L[i - 1] + Math.hypot(q[0] - p[0], q[1] - p[1])); p = q; }
    h[2] = a => { const s = ((a / 2 / PI) % 1 + 1) % 1 * L[n]; let lo = 0, hi = n; while (hi - lo > 1) { const c = (lo + hi) >> 1; if (L[c] <= s) lo = c; else hi = c; } return f((lo + (s - L[lo]) / (L[hi] - L[lo])) / n * 2 * PI); };
  });
  const vet = (p, k, x, z, y) => p.raw(own('vet' + k, T => { const f = HINH[k][2], P = [], N = [], I = [], n = 84; for (let i = 0; i <= n; i++) { const a = i / n * 2 * PI, [u, v] = f(a), [s, t] = f(a + .02), d = Math.hypot(s - u, t - v) || 1, nx = -(t - v) / d * .1, nz = (s - u) / d * .1; P.push(u + nx, 0, v + nz, u - nx, 0, v - nz); N.push(0, 1, 0, 0, 1, 0); if (i < n) { const b = i * 2; I.push(b, b + 2, b + 1, b + 1, b + 2, b + 3); } } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setIndex(I); return g; }), x, y, z, 1, 1, 1, '#3f9fe0', { flat: 1 });
  // chỗ topping rơi xuống trên ba viên kem lớn: [x, y, z]
  const VIEN = [[-.78, 1.12, .28, .95, '#ff9dbb'], [.8, 1.12, .3, .95, '#fff0b8'], [0, 1.95, -.15, .98, '#a86d4a']];
  const RAC = [0, 1, 2].map(k => Array.from({ length: 10 }, (_, i) => { const v = VIEN[(i + k) % 3], a = i * 2.4 + k * .8, f = .25 + ((i * 7 + k * 3) % 10) / 10 * .85, top = (i + k) % 3 === 2, az = top ? a : (cos(a) < -.2 ? a + PI : a), R = v[3] * 1.02; return [v[0] + sin(az) * sin(f) * R, v[1] + cos(f) * R, v[2] + cos(az) * sin(f) * R]; }));
  const topping = (p, k, i, x, y, z) => { if (k === 0) p.box(x, y - .04, z, .3, .1, .1, ['#ff4f82', '#4db8f0', '#7ed957', '#ffd23f', '#ffffff'][i % 5], { ry: i * 1.7, rz: i % 3 * .3, flat: 1 }); else if (k === 1) berry(p, x, y - .06, z, 1); else p.box(x, y - .07, z, .21, .19, .21, '#4a2a1a', { ry: i * 1.1, rz: .4 }); };
  // chỗ để cây kem xoắn đã làm xong và que kem trong tủ
  const KE = [[6.95, 2.72, -5.5], [7.5, 2.72, -5.5], [8.05, 2.72, -5.5], [.95, 2.72, -5.5]], TU = Array.from({ length: 6 }, (_, i) => [9.55 + (i % 3) * 1.05, 3.05 - Math.floor(i / 3) * 1.55, -7.2]);

  const spots = [], spot = s => spots.push(s); let R = null;                  // R: phòng, gán ở cuối file
  // cần kéo: vẽ quanh chân cần
  function can(at, q) { q.at(2.75, .3, -4.35, 0, w => { w.cyl(0, 0, 0, .09, 1.35, BAC, { seg: 6, rz: .45 }); dot(w, -.6, 1.25, 0, .24, RED); }); }

  // ---------- giúp việc cho các chỗ chơi
  // vào vị trí: bé đứng (kx, kz), em đứng (px, pz), toạ độ trong phòng; yk, yp: hướng mặt
  const vao = async (m, [kx, kz, yk], [px, pz, yp], shot) => { const P = C.player, X = R.x; m.freeze(true); m.shot({ yaw: 0, ...shot, x: X + shot.x }); C.pal.spot = { x: X + px, z: pz }; await m.walk(X + kx, kz); P.yaw = yk; for (let i = 0; i < 16 && Math.hypot(C.pal.x - X - px, C.pal.z - pz) > 1.45; i++) await m.nap(120); const x0 = C.pal.x, z0 = C.pal.z; await m.tween(300, u => { C.pal.x = x0 + (X + px - x0) * u; C.pal.z = z0 + (pz - z0) * u; }); C.pal.v = 0; C.pal.yaw = yp; m.clean(() => { C.pal.anim = null; P.anim = 'idle'; }); };
  const vui = (m, i) => { const f = R.folk[i]; f.anim = 'cheer'; m.clean(() => { f.anim = null; }); }, mung = async (m, ms = 1300) => { C.pal.anim = 'cheer'; await m.play('cheer', ms); C.pal.anim = null; };
  const nhac = (...a) => a.forEach((f, i) => setTimeout(() => G.BK.note(f, .22, 'triangle', .22), i * 110));
  const moc = (m, f) => { C.W.ticks.add(f); const bo = () => C.W.ticks.delete(f); m.clean(bo); return bo; };
  const mesh = pr => pr.g.children[0], cat = (pr, u) => { const g = mesh(pr).geometry; g.setDrawRange(0, Math.floor(g.index.count / 3 * u) * 3); };
  const sao = (m, x, y, z, n = 7) => { for (let i = 0; i < n; i++) { const a = i / n * 2 * PI, s = m.prop(p => hat(p, 0, 0, 0, .13, CANDY[i % 5]), R.x + x, y, z, { shadow: false }); s.move(R.x + x + cos(a) * 1.5, y + sin(a) * 1.2 + .3, z + .4, 650).then(() => s.remove()).catch(() => {}); } };

  // ================= 1. kéo cần làm kem xoắn
  const VI = [['dâu', 'Strawberry', '#ff86a8', '#ffc2d2'], ['vani', 'Vanilla', '#ffe9a6', '#fff7dc'], ['sô cô la', 'Chocolate', '#7a4630', '#a5694a'], ['bạc hà', 'Mint', '#5fd1ae', '#b9f0de'], ['khoai môn', 'Taro', '#a68be8', '#d6c8fa']];
  const X1 = [['Con kéo cần xuống nào!', 'Pull the lever!'], v => [`Kem ${v[0]} xoắn vòng vòng!`, `${v[1]} ice cream!`], ['Cây kem xoắn xong rồi!', 'All done! Yummy!']]; let viTruoc = -1;
  spot({
    id: 'xoan', at: [4.2, -3.2], icon: '🍦', name: 'Làm kem xoắn', h: 3.4, lines: () => [X1[0], ...VI.map(X1[1]), X1[2]].map(a => both(...a)),
    async run(m) {
      const X = R.x; let v; do v = Math.floor(rnd() * 5); while (v === viTruoc); viTruoc = v; const [, , c1, c2] = VI[v], hai = rnd() < .6 ? c2 : null;
      m.clean(() => { S.stop = false; S.vui = 0; K.hien('can', true); }); S.stop = true; await vao(m, [1.85, -3.75, 1.2], [6.5, -3.7, -1], { x: M.x, z: -5, y: 2.75, dist: 6.9, pitch: .12 });
      for (let i = 0; i < 40 && S.ph < 1; i++) await m.nap(100); const noi = m.say(both(...X1[0]));
      K.hien('can', false); const c = m.prop(p => { p.cyl(0, 0, 0, .09, 1.35, BAC, { seg: 6 }); cau(p, 0, 1.4, 0, .24, RED, { seg: 10 }); }, X + 2.75, .3, -4.35, { shadow: false }); c.g.rotation.z = .45; await noi;
      P_(m, 'wave'); G.BK.note(300, .4, 'square', .08, 120); await m.tween(700, u => { c.g.rotation.z = .45 - u * 1.25; }); G.sfx('tap'); S.vui = 1; C.player.anim = 'idle';
      const kem = m.prop(p => coil(p, 0, 0, 0, .33, .92, .2, 3.7, 90, 8, c1, hai), X + M.x, 1.98, M.z, { shadow: false }), dong = m.prop(p => { p.cyl(0, 0, 0, .13, 1, c1, { seg: 7, flat: 1 }); }, X + M.x, 3.3, M.z, { shadow: false }); cat(kem, 0);
      let k = 0; await Promise.all([m.say(both(...X1[1](VI[v]))), m.tween(4600, () => {}), (async () => { const t0 = C.now, D = C.auto ? .06 : 4.4; let xong; const p = new Promise(r => { xong = r; }), bo = moc(m, t => { const u = Math.min(1, (t - t0) / D), [a, b, d] = path(u, .33, .92, 3.7); cat(kem, u); const y = 2.12 + b + .1; dong.g.position.set(X + M.x + a * .8, y, M.z + d * .8); dong.g.scale.set(1, Math.max(.05, 3.5 - y), 1); if (Math.floor(u * 9) > k) { k++; G.BK.note(260 + k * 45, .16, 'sine', .16, 300 + k * 50); } if (u >= 1) { bo(); xong(); } }); await m.guard(p); dong.remove(); })()]);
      S.vui = 0; G.sfx('star'); sao(m, M.x, 3, M.z); C.pal.anim = 'cheer'; await m.tween(450, u => { c.g.rotation.z = -.8 + u * 1.25; });
      // cây kem nhấc lên khỏi băng chuyền, băng chuyền chạy tiếp với một chỗ trống
      const cay = m.prop(p => { oc(p, 0, 0, 0, .4, 1.02, 10); coil(p, 0, .86, 0, .33, .92, .2, 3.7, 90, 8, c1, hai); }, X + M.x, 1.12, M.z, { shadow: false }); kem.remove(); if (S.mat >= 0) B.hien('c' + S.mat, true); S.ph = 0; S.mat = 2; B.hien('c2', false);
      await Promise.all([m.say(both(...X1[2])), cay.move(X + M.x, 1.9, -4.3, 800, .5).then(() => m.tween(900, u => { cay.g.rotation.y = u * 2 * PI; }))]); S.stop = false; await m.play('cheer', 700); C.pal.anim = null;
      if (S.nx >= KE.length) { S.nx = 0; for (let i = 0; i < KE.length; i++) { K.hien('x' + i, false); K.hien('k' + i, false); } } const [x, y, z] = KE[S.nx]; cay.move(X + x, y, z, 800, 1.2).catch(() => {}); await m.tween(800, u => { cay.g.scale.setScalar(1 - u * .5); }); cay.remove(); K.hien('x' + S.nx, true); K.to('k' + S.nx, c1); S.nx++; G.sfx('pop'); await m.nap(500);
    },
  });
  function P_(m, a) { C.player.anim = a; }

  // ================= 2. pha hai màu ra màu thứ ba
  const hoa = s => s[0].toUpperCase() + s.slice(1), X2 = (e, d) => { const a = d ? [e[1], e[0], e[7], e[6]] : [e[0], e[1], e[6], e[7]]; return [[`${hoa(a[0])} trước, rồi tới ${a[1]}.`, `${hoa(a[2].toLowerCase())}! Then ${a[3].toLowerCase()}!`], ['Khuấy đều lên nào!', 'Mix, mix, mix!'], [`${hoa(a[0])} với ${a[1]} thành ${e[2]}!`, `${hoa(a[2].toLowerCase())} and ${a[3].toLowerCase()} make ${e[8]}!`]]; }; let luot = [];
  spot({
    id: 'phamau', at: [-3.6, -3.2], icon: '🎨', name: 'Pha màu kem', h: 3.4, lines: () => TRON.flatMap(e => [...X2(e, 0), ...X2(e, 1)]).map(a => both(...a)),
    async run(m) {
      const X = R.x; if (!luot.length) luot = G.shuffle([0, 1, 2]); const i = luot.pop(), e = TRON[i], d = rnd() < .5, L = X2(e, d), A = d ? e[4] : e[3], Bb = d ? e[3] : e[4], T = window.THREE, ca = new T.Color(A), cb = new T.Color(Bb), ce = new T.Color(e[5]), cc = new T.Color();
      m.clean(() => { S.vui = 0; K.hien('to', true); }); await vao(m, [-6.1, -4.7, 1.15], [-1.75, -4.75, -1.1], { x: BO.x - .1, z: -6.5, y: 3.35, dist: 8.7, pitch: .12 });
      if (S.mix.n >= 3) { S.mix = {}; for (let k = 0; k < 3; k++) K.to('m' + k, '#eef2f7'); } K.hien('to', false); G.sfx('pop');
      // kem trong bình: một khối trụ nhiều đỉnh, màu từng đỉnh thay đổi theo lúc đổ, lúc khuấy
      const b = m.prop(p => p.raw(own('luoi', T => new T.CylinderGeometry(1, 1, 1, 24, 14).translate(0, .5, 0)), 0, 0, 0, .86, BO.h, .86, '#ffffff', { flat: 1 }), X + BO.x, BO.y, BO.z, { shadow: false }), g = mesh(b).geometry, V = g.attributes.position, Q = g.attributes.color; b.g.scale.y = .001; b.g.visible = false;
      const st = { h: 0, a: 0, s: 0, q: 0 }, son = () => { b.g.scale.y = Math.max(.001, st.h); b.g.visible = st.h > .01; for (let k = 0; k < V.count; k++) { const y = V.getY(k) / BO.h * st.h, n = Math.atan2(V.getX(k), V.getZ(k)), w = Math.min(1, Math.max(0, (y + st.a * (sin(n * 2 + st.q + y * 9) * .42) - .4) * (9 - st.s * 6) + .5)); cc.copy(ca).lerp(cb, w).lerp(ce, st.s); Q.setXYZ(k, cc.r, cc.g, cc.b); } Q.needsUpdate = true; }; moc(m, son);
      const rot = async (c, tu, den) => { const x = X + BON[c], cu = Array.from({ length: 6 }, () => m.prop(p => dot(p, 0, 0, 0, .2, c), x, 3.05, -6.8, { shadow: false })), dg = m.prop(p => p.cyl(0, 0, 0, .15, 1, c, { seg: 8, flat: 1 }), X + BO.x, BO.y, BO.z, { shadow: false }); let k = 0; dg.g.visible = false; G.BK.note(500, .5, 'sine', .15, 250);
        const phan = u => { cu.forEach((q, j) => { const v = Math.min(1, Math.max(0, u * 2.2 - j * .2)); q.g.visible = v > 0 && v < 1; q.g.position.x = x + (X + BO.x - x) * v; q.g.position.y = 3.2 + sin(v * PI) * .12; }); const f = Math.max(0, (u - .3) / .7); st.h = tu + (den - tu) * f; dg.g.visible = u > .25 && u < .98; const y = BO.y + .14 + BO.h * st.h; dg.g.position.y = y; dg.g.scale.y = Math.max(.05, 3.2 - y); if (Math.floor(u * 10) > k) { k++; if (k > 3) G.BK.note(240 + k * 30, .09, 'sine', .12, 340 + k * 30); } };
        await m.tween(1900, phan); dg.remove(); cu.forEach(q => q.remove()); };
      await Promise.all([m.say(both(...L[0])), (async () => { await rot(A, 0, .4); await rot(Bb, .4, .82); })()]); await m.nap(350);
      // khuấy
      const danh = m.prop(p => { p.cyl(0, .9, 0, .06, 1.5, '#ffffff', { seg: 6 }); p.box(0, 2.3, 0, .9, .14, .14, WAFER2); for (let k = 0; k < 3; k++) vong(p, 0, .5, 0, .36, .035, BAC, { ry: k * PI / 3, seg: 12 }); }, X + BO.x, 3.2, BO.z, { shadow: false }); await danh.move(X + BO.x, BO.y + .55, BO.z, 450); C.player.anim = C.pal.anim = 'wave'; S.vui = 1; let k = 0;
      await Promise.all([m.say(both(...L[1])), m.tween(4300, () => {}), (async () => { const t0 = C.now, D = C.auto ? .06 : 4.2; let xong; const p = new Promise(r => { xong = r; }), bo = moc(m, t => { const u = Math.min(1, (t - t0) / D); st.a = Math.min(1, u * 2.6); st.q = u * 26; st.s = nua(Math.max(0, (u - .38) / .62)); danh.g.rotation.y = u * 30; danh.g.position.x = X + BO.x + sin(u * 26) * .14; if (Math.floor(u * 12) > k) { k++; G.BK.noise(.12, 700 + k * 60, .12); } if (u >= 1) { bo(); xong(); } }); await m.guard(p); })()]);
      S.vui = 0; C.player.anim = 'idle'; C.pal.anim = null; await danh.move(X + BO.x, 4.4, BO.z + .8, 450); danh.remove(); vui(m, 0); G.sfx('win'); sao(m, BO.x, 2.9, BO.z + 1);
      const [gx, gy, gz] = [[-4.7, 4.15, -6.75], [-2.5, 4.15, -6.75], [-3.6, 6.4, -7.2]][i], bi = m.prop(p => cau(p, 0, 0, 0, .4, e[5], { seg: 10, flat: 1 }), X + BO.x, 2.4, BO.z + .7, { shadow: false }); bi.g.scale.setScalar(.6);
      await Promise.all([m.say(both(...L[2])), bi.move(X + gx, gy, gz, 1200, .8).then(() => { K.to('m' + i, e[5]); bi.remove(); G.sfx('star'); }), mung(m, 1600)]);
      K.to('to', e[5]); if (!S.mix[i]) { S.mix[i] = 1; S.mix.n = (S.mix.n || 0) + 1; } await m.nap(500);
    },
  });

  // ================= 3. chồng tháp kem lắc lư
  const SO = { 4: ['Bốn', 'Four'], 5: ['Năm', 'Five'], 6: ['Sáu', 'Six'] }, X3 = [['Chồng kem thật cao nhé!', 'Stack them up!'], ['Ôi, tháp kem lắc lư kìa!', 'Wobble, wobble!'], n => [`${SO[n][0]} viên kem, cao hơn cả con!`, `${SO[n][1]} scoops! So tall!`]]; let nTruoc = 0;
  const dungThap = () => { const { n, mau } = S.thap; for (let i = 0; i < 6; i++) if (i < n) K.to('t' + i, mau[i]); else K.hien('t' + i, false); for (let i = 3; i < 7; i++) K.hien('ch' + i, i === n); };   // tháp để lại; thoát giữa chừng thì tháp cũ hiện lại
  spot({
    id: 'thap', at: [9.2, 2], icon: '🍨', name: 'Chồng tháp kem', h: 3.2, lines: () => [X3[0], X3[1], X3[2](4), X3[2](5), X3[2](6)].map(a => both(...a)),
    async run(m) {
      const X = R.x, P = C.player; let n; do n = 4 + Math.floor(rnd() * 3); while (n === nTruoc); nTruoc = n; const mau = G.shuffle(['#ff86a8', '#ffe08a', '#6fd9b8', '#a86d4a', '#b79cf0', '#7ec8ff', '#ffab6b']), vs = [];
      await vao(m, [8.15, .75, 1.05], [12.15, .3, -1.1], { x: TH.x - .2, z: -.3, y: 3, dist: 10, pitch: .2, yaw: -.22 });
      m.clean(dungThap); for (let i = 0; i < 6; i++) K.hien('t' + i, false); for (let i = 3; i < 7; i++) K.hien('ch' + i, false); G.sfx('pop'); const lac = { a: 0 };
      moc(m, t => vs.forEach((v, i) => { if (!v.dat) return; const h = i + 1, o = lac.a * sin(t * 3 - i * .16) * h ** 1.45 * .05, sq = Math.max(0, 1 - (t - v.dat) * 3), ep = 1 - .28 * sq * cos((t - v.dat) * 14); v.g.position.set(X + TH.x + o, TH.y + .46 + i * TH.d - (v.ch ? .05 : 0) - Math.abs(o) * .12, TH.z); v.g.rotation.z = -o * .35; if (!v.ch) v.g.scale.set(2 - ep, ep, 2 - ep); }));
      const them = async (i, ve, tay) => { const q = tay ? C.pal : P, sx = q === P ? P.x + .5 : C.pal.x - .5, v = m.prop(ve, sx, 2.1, TH.z + .9, { shadow: false }), tx = X + TH.x, ty = TH.y + .32 + i * TH.d; v.g.scale.setScalar(.6); if (q === P) P.anim = 'wave'; else C.pal.anim = 'wave'; G.BK.note(300, .25, 'sine', .12, 700); await m.tween(620, u => { v.g.position.set(sx + (tx - sx) * u, 2.24 + (ty - 2.1) * u + sin(u * PI) * 1.1, TH.z + .9 * (1 - u)); v.g.scale.setScalar(.6 + .4 * u); }); P.anim = 'idle'; C.pal.anim = null; v.dat = C.now; vs[i] = v; G.BK.note(200 + i * 70, .2, 'triangle', .28); G.sfx('pop'); lac.a = .15 + i * .13; return v; };
      const noi = m.say(both(...X3[0])); noi.catch(() => {}); for (let i = 0; i < n; i++) { await them(i, p => scoop(p, 0, 0, 0, TH.r, mau[i], 7), i % 2); await m.nap(180); } await noi;
      // lắc mạnh, hai bé đưa tay đỡ rồi tháp đứng yên
      G.BK.note(420, 1, 'sine', .14, 260); C.pal.anim = 'wave'; P.anim = 'wave'; await Promise.all([m.say(both(...X3[1])), m.tween(2600, u => { lac.a = .8 + sin(u * PI) * 1; })]); await m.tween(900, u => { lac.a = .8 - u * .62; }); P.anim = 'idle'; C.pal.anim = null;
      const ch = await them(n, p => { dot(p, 0, 0, 0, .2, RED); p.cyl(0, .1, 0, .03, .35, '#4a8f3c', { seg: 4, rz: -.3 }); }, 0); ch.ch = 1; ch.g.scale.setScalar(1); nhac(523, 659, 784, 1047); sao(m, TH.x, TH.y + n * TH.d, TH.z + .5, 9);
      await Promise.all([m.say(both(...X3[2](n))), mung(m, 1700), m.tween(1500, u => { lac.a = .18 * (1 - u); })]);
      S.thap = { n, mau }; dungThap(); vs.forEach(v => v.remove()); vs.length = 0; await m.nap(300);
    },
  });

  // ================= 4. mưa topping
  const MUA = [['kẹo cốm', 'sprinkles'], ['dâu tây', 'strawberries'], ['sô cô la', 'chocolate']], X4 = [['Mây kẹo bay tới rồi!', 'A candy cloud!'], k => [`Mưa ${MUA[k][0]} rơi lộp độp!`, `It is raining ${MUA[k][1]}!`]];
  spot({
    id: 'topping', at: [0, 2.5], icon: '🍓', name: 'Mưa topping', h: 3, lines: () => [X4[0], X4[1](0), X4[1](1), X4[1](2)].map(a => both(...a)),
    async run(m) {
      const X = R.x, l = G.shuffle([0, 1, 2]).slice(0, 2); await vao(m, [-2.75, .9, .75], [2.75, .9, -.75], { x: 0, z: -.4, y: 2.3, dist: 9, pitch: .3 });
      m.clean(() => { for (let k = 0; k < 3; k++) K.hien('r' + k, S.rac.includes(k)); }); for (let k = 0; k < 3; k++) K.hien('r' + k, false); G.sfx('pop');
      const may = m.prop(p => { for (const [x, y, r, c] of [[0, .1, .8, '#ffd3e4'], [-.85, 0, .6, '#ffffff'], [.85, 0, .62, '#ffffff'], [-.4, .45, .55, '#ffffff'], [.42, .42, .58, '#ffe6ef'], [-1.4, -.1, .38, '#ffd3e4'], [1.4, -.1, .38, '#ffd3e4']]) cau(p, x, y, 0, r, c, { seg: 10, sy: .8, flat: 1 }); for (const s of [-1, 1]) { dot(p, s * .25, .12, .76, .09, INK, 1.3); face(p, s * .5, -.06, .7, .11, '#ff8fb0', 8); } smile(p, 0, .02, .78, .13, .12); }, X - 7, 4.2, TO.z, { sr: 1.6 });
      let rung = 0; moc(m, t => { may.g.rotation.z = sin(t * 16) * .06 * rung; may.g.scale.y = 1 + sin(t * 3) * .04; });
      G.BK.noise(.9, 900, .12); await Promise.all([m.say(both(...X4[0])), may.move(X, 4.2, TO.z, 1600, .5)]); 
      for (const k of l) {
        rung = 1; C.player.anim = C.pal.anim = 'cheer'; const r = RAC[k], roi = async (i) => { await m.nap(i * 150 + rnd() * 90); const [x, y, z] = r[i], q = m.prop(p => topping(p, k, i, 0, 0, 0), X + x * .8, 3.9, TO.z + z * .7, { shadow: false }); await m.tween(480, u => { const f = u * u; q.g.position.set(X + x * (.8 + .2 * u), 4.04 + (y - 3.9) * f, TO.z + z * (.7 + .3 * u)); q.g.rotation.x = u * 6.283; }); G.BK.note([900, 420, 260][k] + rnd() * 200, .09, k === 2 ? 'square' : 'triangle', k === 2 ? .07 : .2); await m.tween(260, u => { q.g.position.y = y + .14 + sin(u * PI) * .3; }); return q; };
        const q = await Promise.all([m.say(both(...X4[1](k))), ...r.map((_, i) => roi(i))]); rung = 0; K.hien('r' + k, true); q.slice(1).forEach(o => o.remove()); C.player.anim = 'idle'; C.pal.anim = null; await m.nap(350);
      }
      S.rac = l; nhac(659, 784, 988); G.sfx('win'); sao(m, 0, 2.8, .4); may.move(X + 9, 5, TO.z, 1500, .4).catch(() => {}); m.jump(); await mung(m, 1500);
    },
  });

  // ================= 5. nước trái cây gặp lạnh thành kem que
  const TRAI = [['dâu', 'Strawberry', '#ff4f70', '#ff9db0', 'A'], ['cam', 'Orange', '#ff9420', '#ffc27d', 'An'], ['nho', 'Grape', '#8a4fd8', '#bfa0f0', 'A'], ['dứa', 'Pineapple', '#ffcf1f', '#ffe888', 'A']], X5 = [v => [`Nước ${v[0]} còn lỏng, lắc lư này!`, `${v[1]} juice! It is liquid.`], ['Lạnh quá, nước đang đông thành đá!', 'So cold! It turns to ice!'], v => [`Kéo lên, kem que ${v[0]} đây!`, `Pull! ${v[4]} ${v[1].toLowerCase()} popsicle!`]]; let traiTruoc = -1;
  spot({
    id: 'kemque', at: [9.9, -3.3], icon: '🧊', name: 'Làm kem que', h: 3.4, lines: () => [...TRAI.map(X5[0]), X5[1], ...TRAI.map(X5[2])].map(a => both(...a)),
    async run(m) {
      const X = R.x, T = window.THREE; let i; do i = Math.floor(rnd() * 4); while (i === traiTruoc); traiTruoc = i; const v = TRAI[i], long = new T.Color(v[2]), da = new T.Color(v[3]), cc = new T.Color(), DX = [-.85, 0, .85];
      await vao(m, [7.4, -4.1, 1], [12.1, -4.1, -1.2], { x: KQ.x, z: KQ.z, y: 2.15, dist: 6.9, pitch: .2, yaw: -.23 });
      const X0 = X + KQ.x, Z0 = KQ.z + .1, Y0 = KQ.y;
      // khuôn kính, chất lỏng bên trong (que kem lộn ngược), nhiệt kế
      const khuon = m.prop(p => { for (const x of DX) { p.box(x, 0, 0, .84, 1.42, .56, '#cdeeff', { flat: 1 }); } }, X0, Y0, Z0, { shadow: false }), km = thuytinh().clone(); km.opacity = .16; mesh(khuon).material = km; mesh(khuon).renderOrder = 3; m.clean(() => km.dispose()); const vien = m.prop(p => { for (const x of DX) for (const s of [-1, 1]) p.box(x + s * .42, 0, .28, .05, 1.42, .05, '#ffffff'); p.box(0, -.02, 0, 2.65, .09, .7, BAC); p.box(0, 1.38, .29, 2.6, .07, .06, '#ffffff'); }, X0, Y0, Z0, { shadow: false });
      const nuoc = DX.map(x => { const w = m.prop(p => p.raw(own('popN', () => gPop().clone().rotateZ(PI).translate(0, 1.19, 0)), 0, 0, 0, 1, 1, 1, '#ffffff', { flat: 1 }), X0 + x, Y0 + .08, Z0, { shadow: false }), g = mesh(w).geometry; w.y = g.attributes.position.array.slice(); w.h = 0; return w; }), st = { cung: 0 };
      moc(m, t => nuoc.forEach((w, j) => { if (w.ra) return; const g = mesh(w).geometry, A = g.attributes.position, Q = g.attributes.color, song = (1 - st.cung) * .1; w.g.visible = w.h > .02; cc.copy(long).lerp(da, st.cung); for (let k = 0; k < A.count; k++) { const x = w.y[k * 3], y = w.y[k * 3 + 1], mat = Math.min(1.12, w.h * 1.15); A.setY(k, Math.min(y, mat) + (y >= mat - .02 ? sin(t * 5 + j) * x * song * 3 : 0)); const f = y > .7 && st.cung > .5 ? (st.cung - .5) * .9 : 0; Q.setXYZ(k, cc.r + (1 - cc.r) * f, cc.g + (1 - cc.g) * f, cc.b + (1 - cc.b) * f); } A.needsUpdate = Q.needsUpdate = true; }));
      const nk = m.prop(p => { vat(p, 0, 0, 0, .42, 1.9, .16, '#ffffff', { b: .07 }); cau(p, 0, .28, .1, .16, '#ffffff', { seg: 8 }); for (let k = 0; k < 5; k++) p.box(.11, .55 + k * .26, .09, .1, .03, .02, INK); }, X0 - 1.62, 1.7, KQ.z + .2, { shadow: false }), cot = m.prop(p => { p.cyl(0, 0, 0, .065, 1.25, '#ffffff', { seg: 7, flat: 1 }); cau(p, 0, -.1, 0, .13, '#ffffff', { seg: 8, flat: 1 }); }, X0 - 1.62, 2.02, KQ.z + .32, { shadow: false }), mc = q => { const A = mesh(cot).geometry.attributes.color; cc.set('#f2384f').lerp(new T.Color('#2f8cf0'), q); for (let k = 0; k < A.count; k++) A.setXYZ(k, cc.r, cc.g, cc.b); A.needsUpdate = true; cot.g.scale.y = 1 - q * .72; }; mc(0);
      // rót nước
      const binh = m.prop(p => { p.cyl(0, 0, 0, .34, .8, v[2], { seg: 12, r2: .38, flat: 1 }); p.cyl(0, .8, 0, .4, .14, '#ffffff', { seg: 12 }); vong(p, .48, .45, 0, .24, .05, '#ffffff', { seg: 10 }); p.box(-.38, .74, 0, .22, .14, .2, '#ffffff'); }, X0 - 1.5, 3, Z0 + .3, { shadow: false }), dg = m.prop(p => p.cyl(0, 0, 0, .07, 1, v[2], { seg: 6, flat: 1 }), X0, Y0, Z0, { shadow: false }); dg.g.visible = false; C.player.anim = 'hold';
      for (let j = 0; j < 3; j++) { await binh.move(X0 + DX[j] + .62, Y0 + 1.6, Z0 + .1, 350, .1); await m.tween(180, u => { binh.g.rotation.z = u * .95; }); let k = 0; await m.tween(700, u => { nuoc[j].h = u * .93; dg.g.visible = u > .02 && u < .97; const y = Y0 + .22 + u * 1.05; dg.g.position.set(X0 + DX[j] - .13, y, Z0 + .1); dg.g.scale.y = Math.max(.05, Y0 + 1.98 - y); if (Math.floor(u * 5) > k) { k++; G.BK.note(320 + k * 90, .1, 'sine', .16, 420 + k * 90); } }); dg.g.visible = false; binh.g.rotation.z = 0; }
      C.player.anim = 'idle'; binh.move(X0 - 2.6, 4.6, Z0, 500).then(() => binh.remove()).catch(() => {}); await m.say(both(...X5[0](v)));
      for (const x of DX) { const q = m.prop(p => p.box(0, 0, 0, .16, .72, .1, '#e3bd85'), X0 + x, 2.9, Z0, { shadow: false }); (nuoc.que = nuoc.que || []).push(q); await q.move(X0 + x, Y0 + 1.05, Z0, 260); G.sfx('tap'); }
      // thổi hơi lạnh: tuyết rơi, nhiệt kế tụt, nước thôi lắc lư
      vui(m, 1); G.BK.noise(2.6, 2600, .16); const tu = Array.from({ length: 16 }, (_, k) => m.prop(p => star(p, 0, 0, 0, .15, k % 2 ? '#ffffff' : '#9fdcff'), X0, 3.2, Z0 + .4, { shadow: false })), bo = moc(m, t => tu.forEach((q, k) => { const u = (t * .75 + k / 16) % 1; q.g.position.set(X0 + sin(k * 2.4) * 1.35 * u ** .6, 3.25 - u * 2, Z0 + .3 + cos(k * 1.7) * .2 + u * .15); q.g.rotation.z = t * 2 + k; })); C.pal.anim = 'wave';
      await Promise.all([m.say(both(...X5[1])), m.tween(3200, u => { st.cung = u; mc(u); km.opacity = .16 + u * .1; })]); bo(); tu.forEach(q => q.remove()); C.pal.anim = null; for (const f of [1568, 2093]) G.BK.note(f, .5, 'sine', .14); await m.nap(250);
      // kéo ra, lật lại cho que ở dưới
      const noi = m.say(both(...X5[2](v))); noi.catch(() => {}); C.player.anim = 'cheer'; const ra = await Promise.all(DX.map(async (x, j) => { const w = nuoc[j]; w.ra = 1; w.remove(); nuoc.que[j].remove(); const q = m.prop(p => { que(p); than(p, v[3]); vach(p); }, X0 + x, Y0 + 1.27, Z0, { shadow: false }); q.g.rotation.z = PI; await m.nap(j * 260); G.BK.note(500 + j * 120, .3, 'sine', .2, 900 + j * 120); await q.move(X0 + x, Y0 + 2.45, Z0 + .8, 600); await m.tween(420, u => { q.g.rotation.z = PI * (1 - u); q.g.position.y = Y0 + .14 + 2.45 - .55 * u; }); return q; })); km.opacity = .16; G.sfx('win'); sao(m, KQ.x, 3, KQ.z + .8); C.player.anim = 'idle'; await noi;
      if (S.nq >= 6) { S.nq = 0; for (let k = 0; k < 6; k++) for (const e of ['p', 'pq', 'pv']) K.hien(e + k, false); } const [tx, ty, tz] = TU[S.nq], P = C.player; ra[1].y0 = ra[1].g.position.y;
      const dua = (q, x, y, z, s) => { const a = q.g.position.clone(); return m.tween(750, u => { q.g.position.set(a.x + (x - a.x) * u, a.y + (y - a.y) * u + sin(u * PI) * .4, a.z + (z - a.z) * u); q.g.scale.setScalar(1 - (1 - s) * u); }); };
      await Promise.all([dua(ra[0], P.x + .92, 1.25, P.z + .4, .6), dua(ra[2], C.pal.x - .95, 1.25, C.pal.z + .5, .6), dua(ra[1], X + tx, ty - .28, tz, .8)]); ra[1].remove(); K.to('p' + S.nq, v[3]); K.hien('pq' + S.nq, true); K.hien('pv' + S.nq, true); S.nq++; G.sfx('star'); C.pal.anim = 'wave'; await m.play('wave', 1300); C.pal.anim = null;
    },
  });

  // ================= 6. trượt băng theo cánh cụt, vệt trượt thành hình
  const X6 = [['Trượt theo bạn cánh cụt nào!', 'Follow the penguin!'], ['Vèo vèo, trượt vui quá!', 'Whee! We are skating!'], h => [`Vệt trượt thành hình ${h[0]}!`, `We made ${h[1]}!`]]; let hinh = [];
  spot({
    id: 'truot', at: [-8.3, 3.4], icon: '⛸️', name: 'Trượt băng', h: 3, lines: () => [X6[0], X6[1], ...HINH.map(X6[2])].map(a => both(...a)),
    async run(m) {
      const X = R.x, P = C.player, pal = C.pal; if (!hinh.length) hinh = G.shuffle([0, 1, 2]); const k = hinh.pop(), f = HINH[k][2], at = u => { const [a, b] = f(u * 2 * PI); return [SB.x + a, SB.z + b]; }, a0 = C.hero.a.root, a1 = pal.a.root;
      const bay = { u: 0, on: 0 }, LAG = [0, .12, .24]; m.clean(() => { S.pen = null; for (const r of [a0, a1]) { r.rotation.x = 0; r.rotation.z = 0; } });
      await vao(m, [-9.6, 5.1, PI], [-7.3, 5.1, PI], { x: SB.x, z: SB.z, y: 1, dist: 12.5, pitch: .62 }); K.hien('vet', false);
      const vt = m.prop(p => vet(p, k, 0, 0, 0), X + SB.x, .105, SB.z, { shadow: false }); cat(vt, 0); const d0 = { x: P.x, z: P.z }, d1 = { x: pal.x, z: pal.z }, c0 = { x: X - 7.1, z: 5.4 }, c1 = { x: X - 9.9, z: 5.3 }, den = { u: 0 };
      // vị trí và hướng của người thứ j trong đoàn: cánh cụt, bé, em
      const cho = (j, u) => { const v = Math.max(0, u - LAG[j]), [x, z] = at(v), [x2, z2] = at(v + .01), [x3, z3] = at(v + .05); let r = Math.atan2(x3 - x2, z3 - z2) - Math.atan2(x2 - x, z2 - z); r = Math.atan2(sin(r), cos(r)); return [x, z, Math.atan2(x2 - x, z2 - z), Math.max(-.28, Math.min(.28, -r * .5))]; };
      const [px, pz, py] = cho(0, 0); S.pen = { x: px, z: pz, yaw: py }; G.BK.note(700, .15, 'square', .06, 500);
      moc(m, t => {
        if (!bay.on) return; const u = bay.u, c = cho(0, u); S.pen = { x: c[0], z: c[1], yaw: c[2] + (u >= 1 ? den.u * 6 : 0) }; [[a0, d0], [a1, d1]].forEach(([r, d], j) => { const q = cho(j + 1, u), v = Math.min(1, Math.max(0, (u - LAG[j + 1]) / .07 + .3)) * (1 - den.u), e = den.u; const k1 = e > 0 ? [c0, c1][j] : d, x0 = k1.x, z0 = k1.z; r.position.x = x0 + (X + q[0] - x0) * v; r.position.z = z0 + (q[1] - z0) * v; r.position.y = .2; r.rotation.y = e > .6 ? 0 : q[2]; r.rotation.z = q[3] * (e ? 1 - e : 1); r.rotation.x = .12 * (1 - e); });
        cat(vt, Math.min(1, u));
      });
      await m.say(both(...X6[0])); bay.on = 1; P.anim = pal.anim = 'wave'; let tieng = 0;
      const dai = m.tween(8200, u => { bay.u = u * 1.27; if (Math.floor(u * 14) > tieng) { tieng++; G.BK.noise(.35, 3200 + (tieng % 3) * 500, .1); } }); await Promise.all([dai, m.nap(2700).then(() => m.say(both(...X6[1])))]);
      m.shot({ x: X + SB.x, z: SB.z + .6, y: .5, yaw: 0, dist: 11.5, pitch: 1 }); await m.tween(1100, u => { den.u = u; }); P.anim = pal.anim = null; P.anim = 'idle'; P.yaw = pal.yaw = 0; P.x = c0.x; P.z = c0.z; pal.x = c1.x; pal.z = c1.z; pal.spot = c1; bay.on = 0; S.pen = { x: SB.x + (k === 1 ? 3 : 3.1), z: SB.z + 1.6, yaw: -.4 }; for (const r of [a0, a1]) { r.rotation.x = 0; r.rotation.z = 0; }
      K.chep('vet', geo['vet' + k], SB.x, .1, SB.z); vt.remove(); nhac(523, 659, 784, 1047); G.sfx('win'); for (let i = 0; i < 8; i++) { const [x, z] = at(i / 8); sao(m, x, .5, z, 2); } await Promise.all([m.say(both(...X6[2](HINH[k]))), mung(m, 1900)]); await m.nap(500);
    },
  });

  // bé hoặc em có đứng gần điểm a trên vòng trượt của cánh cụt không
  const gan = (a, r) => { const x = R.x + SB.x + sin(a) * 2.9, z = SB.z + cos(a) * 2.45; return Math.hypot(C.player.x - x, C.player.z - z) < r || Math.hypot(C.pal.x - x, C.pal.z - z) < r; };

  // ================= căn phòng
  C.room({
    id: 'r_icecream', block: 'icecream', door: [-4.6, -5.4], icon: '🍦', name: 'Xưởng Kem', size: [26, 18], high: 8.2, wall: '#ffe1ea', floor: '#fff4e6', plank: '#fff4e6', bg: '#ffd3e0',
    build(p) {
      // ---- sàn ca rô, vệt kem, cốm rắc
      for (let i = 0; i < 13; i++) for (let j = 0; j < 9; j++) if ((i + j) % 2 && !(i > 0 && i < 4 && j > 2 && j < 6)) quad(p, -12 + i * 2, .04, -8 + j * 2, 2, 2, '#ffd9e4', { rx: -PI / 2 });
      flat(p, TO.x, .055, TO.z, 3.5, 3.3, '#ffffff', 24); flat(p, TO.x, .067, TO.z, 3.25, 3.05, PINK, 24); flat(p, TO.x, .079, TO.z, 2.5, 2.35, '#ffd1df', 20);
      for (let i = 0; i < 18; i++) { const a = i * .349; quad(p, TO.x + sin(a) * 2.88, .085, TO.z + cos(a) * 2.7, .42, .13, i % 2 ? '#ffffff' : GOLD, { rx: -PI / 2, rz: i * 1.3 }); }
      for (const [x, z, r, c] of [[4.6, 3.4, .8, '#c5f2e2'], [-3.3, 6.6, .6, '#ffc3d5'], [5.6, 7.3, .7, '#fff0b0']]) { flat(p, x, .055, z, r, r * .7, c, 10); flat(p, x + r, .055, z + .4, r * .35, r * .3, c, 8); }
      for (let i = 0; i < 26; i++) quad(p, ((i * 37) % 23) - 4 - (i % 3) * 2, .06, 3 + ((i * 53) % 55) / 10, .36, .12, CANDY[i % 5], { rx: -PI / 2, rz: i * 2.1 });
      // ---- tường: chân tường sọc, kem chảy trên trần
      for (let i = 0; i < 20; i++) quad(p, -6.7 + i, .95, -8.94, .5, 1.5, '#ffc4d5'); p.box(3, 1.7, -8.92, 20, .16, .14, '#ffffff');
      drip(p, 0, 8.2, -8.95, 26, HONG, 1.2); drip(p, -12.95, 8.2, 0, 18, '#ffffff', 1.3, PI / 2); drip(p, 12.95, 8.2, 0, 18, HONG, 1.2, -PI / 2);

      // ================= ông máy làm kem
      vat(p, -3.6, 0, -7.6, 7, 1.35, 2.7, HONG, { b: .25, solid: true }); vat(p, 4.1, 0, -7.6, 7.6, 1.35, 2.7, HONG, { b: .25 }); p.solid(4.1, -6.9, 7.8, 4.1); p.box(.2, 1.3, -7.6, 14.6, .12, 2.75, '#ffffff');
      for (let i = 0; i < 4; i++) face(p, -6.2 + i * 1.7, .66, -6.23, .34, CANDY[i], 12);
      // bên trái: giá ba bồn màu
      p.box(-3.6, 1.4, -8.4, 6.8, 2, .5, '#ffc9d9'); vat(p, -3.6, 3.2, -7.8, 7, .35, 2, '#ffffff', { b: .12 }); for (const s of [-1, 1]) p.cyl(-3.6 + s * 3.2, 1.4, -7.1, .12, 1.85, BAC, { seg: 6 });
      for (const c of [DO, VANG, XANH]) {
        const x = BON[c]; p.cyl(x, 3.55, -7.75, .92, .2, BAC, { seg: 10, open: 1 }); p.cyl(x, 3.55, -7.75, .74, 1.72, c, { seg: 10 }); p.cyl(x, 5.6, -7.75, .92, .16, BAC, { seg: 10, open: 1 }); vom(p, x, 5.72, -7.75, .94, '#ffffff', 9, .45);
        const h = Math.hypot(x - BO.x, .001); if (h > 1) p.cyl(x, 3.02, -7, .11, h, c, { seg: 6, rz: x < BO.x ? -PI / 2 : PI / 2, open: 1 }); p.cyl(x, 3, -7, .15, .3, BAC, { seg: 5, open: 1 });   // ống dẫn màu về phễu
        smile(p, x, 4.42, -7, .16, .14, '#ffffff'); for (const s of [-1, 1]) face(p, x + s * .2, 4.62, -7, .08, '#ffffff', 6);
      }
      p.cyl(BO.x, 2.98, -6.85, .16, .42, BAC, { seg: 8, r2: .26 }); p.cyl(BO.x, 1.36, BO.z, 1.1, .1, BAC, { seg: 18 }); p.cyl(BO.x, BO.y + BO.h + .08, BO.z, 1, .1, '#ffffff', { seg: 18, open: 1, flat: 1 });
      p.sign(BO.x, 7, -7.5, 'XƯỞNG KEM', { w: 6.2, h: 1.1, bg: '#ff6f9c', fg: '#ffffff', frame: '#ffffff' }); for (const s of [-1, 1]) p.cyl(BO.x + s * 2.95, 3.5, -7.75, .09, 3.6, '#ffffff', { seg: 6 });
      p.sign(BO.x, .28, -6.2, 'PHA MÀU', { w: 2.4, h: .72, bg: '#ffffff', fg: '#d63f73', frame: GOLD });
      // bên phải: thân máy có mặt cười, vòi kem là cái miệng
      p.soft(M.x, 1.35, -7.7, 5.7, 5, 2.4, '#ff9dbd', { b: .7 }); vat(p, M.x, 2, -6.62, 4.7, 3.9, .5, '#ffc6d8', { b: .22 }); p.box(M.x, 6.25, -7.7, 3.4, .3, 1.8, '#ffffff');
      for (const s of [-1, 1]) { face(p, M.x + s * 1.05, 5.12, -6.33, .62, BAC, 14); face(p, M.x + s * 1.05, 5.12, -6.31, .54, '#ffffff', 14); face(p, M.x + s * 1, 5.08, -6.29, .26, INK, 10); face(p, M.x + s * 1 + .09, 5.19, -6.27, .09, '#ffffff', 7); face(p, M.x + s * 1.85, 4.5, -6.34, .28, '#ff7da4', 10); p.box(M.x + s * 1.05, 5.82, -6.35, .75, .1, .08, INK, { rz: -s * .15 }); }
      smile(p, M.x, 4.72, -6.3, .42, .3); vat(p, M.x, 3.72, -5.95, 1.5, .62, 1.6, '#ffffff', { b: .18 }); p.cyl(M.x, 3.32, M.z, .22, .42, BAC, { seg: 9, r2: .42 });
      for (let i = 0; i < 3; i++) face(p, M.x - .4 + i * .4, 4, -5.14, .13, [RED, GOLD, '#58c96b'][i], 9);
      coil(p, M.x, 6.5, -7.7, .62, 1.15, .34, 2.8, 17, 5, '#fff3dc'); dot(p, M.x, 8, -7.7, .24, RED);
      for (const s of [-1, 1]) { p.cyl(M.x + s * 2.25, 6.2, -7.7, .16, .9, BAC, { seg: 7 }); p.cone(M.x + s * 2.25, 6.95, -7.7, .32, .3, GOLD, { seg: 8 }); }
      // băng chuyền ốc quế: lò bánh quế bên trái, hộp nhận bên phải
      p.box(4.2, 0, -5.5, 7.7, .95, 1, '#8f7bd6'); p.box(4.2, .95, -5.5, 7.7, .16, 1.06, '#4d4a63'); for (let i = 0; i < 7; i++) face(p, 1.2 + i, .55, -4.985, .24, i % 2 ? '#ffffff' : GOLD, 8);
      vat(p, .95, 1.1, -5.5, 1.5, 1.5, 1.35, WAFER, { b: .15 }); for (let i = 0; i < 3; i++) { p.box(.5 + i * .45, 1.15, -4.81, .05, 1.4, .03, WAFER2); p.box(.95, 1.4 + i * .4, -4.81, 1.4, .05, .03, WAFER2); }
      vat(p, 7.45, 1.1, -5.5, 1.5, 1.5, 1.35, MINT, { b: .15 }); star(p, 7.45, 1.85, -4.8, .42, '#ffffff'); p.sign(3.9, .16, -4.96, 'KEM XOẮN', { w: 2.4, h: .72, bg: '#ffffff', fg: '#6a4fc0', frame: GOLD });
      p.cyl(2.75, 0, -4.35, .42, .3, '#5b6478', { seg: 10 });   // chân cần kéo

      // ================= góc phải sau: tủ kem que, bàn khuôn
      p.box(10.6, 0, -8.05, 4.4, 4.75, 1.7, '#5ec3ea', { solid: true }); p.box(10.6, .55, -7.27, 3.9, 3.85, .16, '#24528f'); for (const y of [.5, 2.05, 3.9]) p.box(10.6, y + .02, -7.1, 4.1, .12, .5, '#e8f7ff'); for (const s of [-1, 1]) p.box(10.6 + s * 2.05, .5, -7.1, .16, 3.95, .5, '#e8f7ff');
      p.box(10.6, .1, -7.15, 4.1, .32, .1, '#ffffff'); for (let i = 0; i < 6; i++) p.cone(8.9 + i * .68, 4.42, -6.9, .13, .3 + (i % 3) * .14, '#ffffff', { seg: 5, rx: PI });
      p.sign(10.6, 4.85, -7.3, 'KEM QUE', { w: 3.6, h: .95, bg: '#2f7fd0', fg: '#ffffff', frame: '#ffffff' });
      p.box(KQ.x, 0, KQ.z, 2.7, 1.02, 1.3, '#ffffff', { solid: true }); p.box(KQ.x, .95, KQ.z, 2.95, .15, 1.45, '#9bdcf5'); for (let i = 0; i < 3; i++) star(p, KQ.x - .85 + i * .85, .5, KQ.z + .67, .27, '#6cc4ee');
      for (const s of [-1, 1]) p.cyl(KQ.x + s * 1.6, 0, KQ.z - .35, .12, 3.75, BAC, { seg: 7 }); vat(p, KQ.x, 3.6, KQ.z - .35, 3.7, .6, .9, '#4aa9e0', { b: .18 }); p.cyl(KQ.x, 3.2, KQ.z, .55, .55, BAC, { seg: 10, r2: .25 }); star(p, KQ.x - 1.25, 3.9, KQ.z + .12, .26, '#ffffff'); star(p, KQ.x + 1.25, 3.9, KQ.z + .12, .26, '#ffffff'); p.box(KQ.x, 3.45, KQ.z - .2, .9, .4, .9, BAC);

      // ================= góc trái: xứ lạnh
      quad(p, -10.2, 4.1, -8.97, 5.6, 8.2, '#bfe6fb'); quad(p, -12.97, 4.1, -2.2, 13.6, 8.2, '#bfe6fb', { ry: PI / 2 });
      for (let i = 0; i < 10; i++) p.cone(-12.6 + i * .56, 7.75, -8.6, .2, .7 + (i * 7 % 5) * .28, '#ffffff', { seg: 4, rx: PI, top: '#8fd4f5', open: 1 }); for (let i = 0; i < 12; i++) p.cone(-12.65, 7.75, -7.9 + i * 1.05, .2, .6 + (i * 3 % 5) * .3, '#ffffff', { seg: 4, rx: PI, top: '#8fd4f5', open: 1 });
      for (const [x, y, r] of [[-11.9, 5.6, .4], [-8.4, 6.2, .5], [-9.4, 4.8, .3]]) star(p, x, y, -8.93, r, '#ffffff');
      // nhà băng, có bạn nhỏ ló đầu ra
      vom(p, -10.9, 0, -6.7, 2, '#eaf8ff', 12); p.post(-10.9, -6.7, 2); for (const [y, r] of [[.62, 1.92], [1.2, 1.62]]) p.cyl(-10.9, y, -6.7, r + .02, .06, '#a9d9ef', { seg: 14, r2: r, open: 1 }); for (let i = 0; i < 6; i++) p.box(-10.9 + sin(i * .9 - 2.2) * 1.78, .66, -6.7 + cos(i * .9 - 2.2) * 1.78, .06, .56, .06, '#a9d9ef', { ry: i * .9, rx: -.32 });
      p.cyl(-10.5, .15, -5.2, .98, 1.2, '#d3effb', { seg: 14, rx: PI / 2 }); face(p, -10.5, .15, -3.97, .72, '#2f4a78', 14); chim(p, -10.5, .02, -3.85, .15, .62, GOLD);
      // khối băng, đụn tuyết, người tuyết
      for (const [x, z, w, h, r] of [[-8, -8.2, 1.2, 2.5, .2], [-7.6, -7.2, .9, 1.4, -.3], [-12.2, -3.4, 1, 1.7, .4], [-12.3, -2.4, .8, 1, -.2]]) { p.box(x, 0, z, w, h, w, '#8fd6f7', { top: '#e6f8ff', ry: r }); p.solid(x, z, w, w); }
      for (const [x, z, r, s] of [[-12.6, -8.3, 1.3, .8], [-9, -8.5, 1.2, .5], [-12.7, 1.2, .9, .6], [-12.6, 4.6, 1.1, .6], [-11.4, 5.4, .7, .6]]) vom(p, x, 0, z, r, '#ffffff', 8, s);
      for (const [y, r] of [[.42, .55], [1.08, .4], [1.6, .3]]) cau(p, -12.1, y, -.6, r, '#ffffff', { seg: 7 }); p.post(-12.1, -.6, .6); p.cone(-11.82, 1.62, -.5, .07, .34, '#ff8a2a', { seg: 5, rx: PI / 2, ry: 1 }); hat(p, -11.94, 1.72, -.32, .05, INK); hat(p, -11.8, 1.72, -.62, .05, INK); p.cyl(-12.1, 1.26, -.6, .38, .16, GOLD, { seg: 8, open: 1 }); p.cyl(-12.1, 1.82, -.6, .36, .06, INK, { seg: 8 }); p.cyl(-12.1, 1.86, -.6, .22, .34, INK, { seg: 7 });
      // sân băng
      flat(p, SB.x, .055, SB.z, SB.rx + .35, SB.rz + .35, '#ffffff', 26); flat(p, SB.x, .068, SB.z, SB.rx, SB.rz, '#bdeafd', 26); flat(p, SB.x - .3, .08, SB.z - .2, SB.rx - .7, SB.rz - .7, '#d6f4ff', 22);
      for (const [x, z, r] of [[-10.6, 2.6, .6], [-6.2, .2, .5], [-9.4, -.9, .7]]) quad(p, x, .09, z, r * 2, .09, '#ffffff', { rx: -PI / 2, rz: .6 });
      for (let i = 0; i < 9; i++) { const a = -1.3 + i * .36; if (i !== 4 && i !== 7) vom(p, SB.x + sin(a + PI / 2) * (SB.rx + .3), .02, SB.z + cos(a + PI / 2) * (SB.rz + .3), .3 + (i % 3) * .08, '#ffffff', 6, .6); }
      p.sign(-10.2, 4.05, -8.8, 'XỨ LẠNH', { w: 3, h: .85, bg: '#3f8fd0', fg: '#ffffff', frame: '#ffffff' });
      // xe trượt, xô cá, đống bóng tuyết ở góc trước
      p.at(-9.4, 0, 7.1, .35, q => { q.solid(0, 0, 2.4, 1.2); for (const s of [-1, 1]) { q.box(0, .08, s * .42, 2.3, .1, .12, RED); q.box(1.25, .1, s * .42, .4, .1, .12, RED, { rz: .7 }); q.box(1.42, .3, s * .42, .1, .4, .12, RED); for (const x of [-.7, .5]) q.box(x, .15, s * .42, .1, .34, .1, '#a86a3a'); } for (let i = 0; i < 4; i++) q.box(0, .48, -.42 + i * .28, 2, .1, .22, i % 2 ? '#d9924a' : '#c07a35'); vat(q, -.4, .58, 0, .9, .4, .8, '#5b7fd0', { b: .12 }); });
      p.cyl(-6.9, 0, 6.9, .4, .65, '#8aa2bd', { seg: 9, r2: .5 }); for (let i = 0; i < 3; i++) p.raw(own('okta', T => new T.OctahedronGeometry(1)), -7.08 + i * .2, .74, 6.9 - (i % 2) * .15, .13, .34, .1, i % 2 ? '#ff9a6b' : '#5fa0e0', { rz: -.4 + i * .4 }); for (const [x, y, z] of [[-11.95, .28, 7.4], [-11.35, .28, 7.5], [-11.65, .72, 7.45]]) dot(p, x, y, z, .3, '#ffffff');
      // tường trái: cửa sổ nhìn ra núi tuyết, móc khăn và giày trượt
      p.at(-12.9, 2.6, -4.7, PI / 2, q => { q.box(0, -.12, 0, 3.4, 2.7, .12, '#ffffff'); quad(q, 0, 1.23, .07, 3.1, 2.4, '#4d7fc4'); face(q, .9, 1.9, .08, .26, '#fff6c8', 10); for (const [x, w, h] of [[-.7, 1.7, 1.5], [.7, 1.5, 1.1]]) { q.raw(own('tam', T => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([-.5, 0, 0, .5, 0, 0, 0, 1, 0], 3)); g.setAttribute('normal', new T.Float32BufferAttribute([0, 0, 1, 0, 0, 1, 0, 0, 1], 3)); return g; }), x, .04, .09, w, h, 1, '#eef9ff', { flat: 1 }); } q.box(0, .02, .1, .1, 2.4, .06, '#ffffff'); q.box(0, 1.2, .1, 3.1, .1, .06, '#ffffff'); cau(q, 0, 0, .15, 1.6, '#ffffff', { seg: 8, sy: .12, sz: .16 }); });
      p.at(-12.9, 2.9, .9, PI / 2, q => { q.box(0, 1.1, 0, 4.4, .24, .16, '#c07a35'); [RED, '#ffffff', MINT, GOLD].forEach((c, i) => { const x = -1.65 + i * 1.1; hat(q, x, 1.2, .14, .1, '#ffffff'); if (i % 2) { q.box(x, .1, .14, .34, .85, .22, c); q.box(x + .12, .02, .16, .6, .26, .24, c); q.box(x + .1, -.12, .16, .66, .09, .05, BAC); } else { q.box(x - .12, 0, .13, .2, 1.1, .1, c); q.box(x + .14, .25, .15, .2, .85, .1, c); quad(q, x + .14, .4, .205, .2, .12, '#ffffff'); quad(q, x - .12, .16, .185, .2, .12, '#ffffff'); } }); });

      // ================= giữa phòng: tô kem khổng lồ
      p.cyl(TO.x, 0, TO.z, 1.25, .22, MINT, { seg: 16, r2: .9 }); p.cyl(TO.x, .2, TO.z, 1.1, .75, '#8fe3ca', { seg: 18, r2: 2 }); p.cyl(TO.x, .9, TO.z, 2.02, .13, '#ffffff', { seg: 18, r2: 2.08, open: 1 }); p.post(TO.x, TO.z, 1.95); flat(p, TO.x, .93, TO.z, 1.9, 1.9, '#fff3dc', 18);
      for (const v of VIEN) scoop(p, TO.x + v[0], v[1], TO.z + v[2], v[3], v[4], 6); for (const s of [-1, 1]) dot(p, TO.x + s * .3, 2.02, TO.z + .74, .1, INK, 1.25); smile(p, TO.x, 1.85, TO.z + .97, .15, .13);
      p.cyl(TO.x - .75, 1.5, TO.z - .8, .15, 1.75, '#d9924a', { seg: 7, rz: .2 }); p.box(TO.x + 1.1, 1.35, TO.z - .7, .9, 1.4, .12, WAFER, { rz: -.35 }); for (let i = 0; i < 2; i++) p.box(TO.x + 1.28 + i * .15, 1.8 + i * .42, TO.z - .7, .92, .07, .15, WAFER2, { rz: -.35 });

      // ================= bên phải: tháp kem, quầy topping, tủ kem viên
      p.cyl(TH.x, 0, TH.z, 1.05, .3, LILAC, { seg: 16, r2: .95 }); p.cyl(TH.x, .3, TH.z, .7, .22, '#ffffff', { seg: 14 }); oc(p, TH.x, .32, TH.z, .56, 1.12, 12); p.post(TH.x, TH.z, 1);
      p.sign(TH.x, .02, TH.z + 1.08, 'THÁP KEM', { w: 1.9, h: .5, bg: '#ffffff', fg: '#6a4fc0', frame: LILAC });
      for (let i = 0; i < 6; i++) p.box(12.93, .5 + i * 1, -2.5, .06, .06, .34 + (i % 2) * .3, '#a86a3a');
      p.box(12.93, .3, -2.5, .05, 6, .1, '#a86a3a');                             // thước đo tháp
      p.box(12.3, 0, 5, 1.3, 1, 3.6, '#ffffff', { solid: true }); p.box(12.3, .97, 5, 1.45, .12, 3.75, MINT); for (let i = 0; i < 3; i++) face(p, 11.64, .5, 4 + i, .3, CANDY[i], 10, { ry: -PI / 2 });
      p.at(12.9, 2.2, 4.6, -PI / 2, q => {                                       // hai tầng kệ hũ topping
        for (let j = 0; j < 2; j++) { q.box(0, j * 1.45, .4, 5.6, .13, .8, '#ffffff'); for (const s of [-1, 1]) q.box(s * 2.4, j * 1.45 - .35, .15, .1, .35, .3, WAFER2); for (let i = 0; i < 4; i++) { const x = -2.1 + i * 1.4, c = [['#ff4f82', '#5a3220', '#ffd23f', '#7ed957'], [LILAC, RED, '#ff9f43', '#4db8f0']][j][i]; q.cyl(x, j * 1.45 + .13, .4, .4, .72, c, { seg: 7, open: 1 }); q.cyl(x, j * 1.45 + .85, .4, .42, .14, '#ffffff', { seg: 7 }); hat(q, x, j * 1.45 + 1.03, .4, .1, GOLD); quad(q, x, j * 1.45 + .48, .81, .4, .3, '#ffffff'); } }
      });
      for (let i = 0; i < 3; i++) { p.cyl(12.3, 1.09, 4 + i * .95, .3, .16, BAC, { seg: 8, r2: .4, open: i }); if (i === 0) for (let k = 0; k < 3; k++) berry(p, 12.15 + k * .16, 1.3, 3.92 + (k % 2) * .16, .9); else vom(p, 12.3, 1.22, 4 + i * .95, .3, i === 1 ? '#5a3220' : '#ffd23f', 7, .5); }
      p.at(12.9, 2.9, -1.1, -PI / 2, q => { q.box(0, 0, 0, 2.2, 2.9, .12, WAFER2); quad(q, 0, 1.45, .07, 1.95, 2.65, '#fff8e8'); oc(q, 0, .35, .15, .42, 1.1, 6); cau(q, 0, 1.65, .16, .46, PINK, { seg: 8, sz: .5 }); cau(q, 0, 2.15, .16, .38, MINT, { seg: 8, sz: .5 }); });
      p.box(9.2, 0, 7.3, 4.6, .8, 1.5, '#ffffff', { solid: true }); p.box(9.2, .78, 7.3, 4.75, .12, 1.6, HONG); for (let i = 0; i < 4; i++) { const x = 7.55 + i * 1.1; p.cyl(x, .88, 7.3, .5, .12, BAC, { seg: 9, open: 1, r2: .54 }); vom(p, x, .98, 7.3, .4, [VANI, '#a86d4a', '#8fe3ca', LILAC][i], 8, .95); quad(p, x, .42, 8.06, .7, .3, CANDY[i]); }
      // cờ dây và đèn ốc quế
      for (const [x, z] of [[-7.2, -5], [11.4, -3.4]]) { p.cyl(x, 6.9, z, .03, 1.4, '#ffffff', { seg: 4 }); p.cyl(x, 6.1, z, .55, .85, WAFER, { seg: 8, r2: .12, open: 1 }); dot(p, x, 6.1, z, .38, '#fff6c2'); }

      // ---------- phần cử động
      p.part(.35, 3.9, -6.75, q => {                                             // bánh răng
        const gear = (r, n, c, z, d) => q.raw(own('rang' + n, T => { const h = new T.Shape(); for (let i = 0; i < n * 4; i++) { const a = (i - .5 + (i % 4 === 1 ? -.25 : i % 4 === 2 ? .25 : 0)) / n / 2 * PI, k = i % 4 === 1 || i % 4 === 2 ? 1.24 : .98; h[i ? 'lineTo' : 'moveTo'](sin(a) * k, cos(a) * k); } return d ? new T.ExtrudeGeometry(h, { depth: d, bevelEnabled: false }) : new T.ShapeGeometry(h); }), 0, 0, z, r, r, 1, c, { flat: 1 }); gear(1, 10, '#f5b81f', -.3, .28); face(q, 0, 0, 0, .7, '#ffe88f', 14); gear(.44, 6, '#ff9f43', .02, 0); face(q, 0, 0, .04, .2, '#ffffff', 8); for (let i = 0; i < 5; i++) face(q, sin(i * 1.257) * .84, cos(i * 1.257) * .84, 0, .07, '#ffffff', 6);
      }, (g, t) => { g.rotation.z = -t * (S.vui ? 3 : .7); });
      p.part(0, 0, 0, q => {                                                      // ốc quế trên băng chuyền, kem chạy trong ống trên cao
        for (let k = 0; k < 4; k++) B.ve(q, 'c' + k, () => { oc(q, 1 + k * 1.6, 1.12, M.z, .4, 1.02, 8); });
        for (let k = 0; k < 4; k++) dot(q, 6.2 + k * 1.6, 5.75, -8.35, .3, CANDY[k], .85); for (let k = 0; k < 3; k++) dot(q, 7 + k * 1.6, 5.75, -8.35, .24, CANDY[(k + 2) % 5]);
      }, (g, t, dt = .016) => { B.nap(g); let n = S.ph + Math.min(.05, dt || .016) * (S.stop ? 1.1 : .42); if (n >= 1) { n = S.stop ? 1 : n - 1; if (!S.stop && S.mat >= 0) { B.hien('c' + S.mat, true); S.mat = S.mat < 3 ? S.mat + 1 : -1; if (S.mat >= 0) B.hien('c' + S.mat, false); } } S.ph = n; g.position.x = n * 1.6; });
      p.part(0, 0, 0, q => { flat(q, 0, .1, .1, .55, .5, '#8cc4de', 10); chim(q, 0, .06, 0, 0, 1.05, RED); chim(q, -1, .06, -.45, .2, .6, GOLD); q.I = q.I.filter((_, i, I) => { const [a, b, c] = I.slice(i - i % 3, i - i % 3 + 3); return q.N[a * 3 + 1] + q.N[b * 3 + 1] + q.N[c * 3 + 1] > -2.2; }); }, (g, t, dt = .016) => {   // cánh cụt trượt băng: gặp bé phía trước thì đứng đợi, bé ở sau thì trượt nhanh lên; đổi chỗ thì trượt tới chứ không nhảy
        const o = g.position, d = Math.min(.05, Math.max(0, dt)); let x, z, y; if (!S.co) S.a = 0; if (S.pen) { ({ x, z, yaw: y } = S.pen); S.a = null; } else { if (S.a == null) S.a = Math.atan2((o.x - SB.x) / 2.9, (o.z - SB.z) / 2.45); S.a += d * .42 * (gan(S.a + .35, 1.8) ? 0 : gan(S.a - .4, 1.5) ? 2.2 : 1); x = SB.x + sin(S.a) * 2.9; z = SB.z + cos(S.a) * 2.45; y = S.a + PI / 2; }
        const ex = x - o.x, ez = z - o.z, L = Math.hypot(ex, ez), k = S.co && L > 1e-4 ? Math.min(1, 11 * d / L) : 1; S.co = 1; if (L > .7) y = Math.atan2(ex, ez); o.x += ex * k; o.z += ez * k; const e = y - g.rotation.y; g.rotation.y += Math.atan2(sin(e), cos(e)) * Math.min(1, d * 14); g.rotation.z = S.pen ? 0 : sin(t * 2.2) * .05;
      });
      p.part(0, 0, 0, q => { for (let i = 0; i < 21; i++) hat(q, -12.7 + (i * 47 % 60) / 10, .2 + (i % 7) * .385 + Math.floor(i / 7) * 2.7, -8.6 + (i * 31 % 90) / 10, .06 + (i % 3) * .015); }, (g, t) => { g.position.y = -(t * .7) % 2.7; g.position.x = sin(t * .7) * .25; });   // tuyết rơi
      p.part(0, 0, 0, q => {                                                      // đồ để lại sau khi chơi
        const W = '#ffffff'; K.ve(q, 'to', () => q.cyl(BO.x, BO.y, BO.z, .86, BO.h * .8, W, { seg: 16, flat: 1 }));
        TRON.forEach((e, i) => { const [x, y, z] = [[-4.7, 4.15, -6.75], [-2.5, 4.15, -6.75], [-3.6, 6.4, -7.2]][i]; q.cyl(x, i === 2 ? 5.9 : 3.5, z, .2, .3, BAC, { seg: 7 }); K.ve(q, 'm' + i, () => cau(q, x, y, z, .42, W, { seg: 7 })); });
        KE.forEach(([x, y, z], i) => { q.cyl(x, 2.6, z, .2, .16, BAC, { seg: 6, open: 1 }); K.ve(q, 'x' + i, () => { q.cyl(x, y + .5, z, .2, .5, WAFER, { seg: 6, rx: PI, r2: .03 }); }); K.ve(q, 'k' + i, () => coil(q, x, y + .46, z, .17, .4, .12, 2, 9, 4, W)); });
        for (let i = 0; i < 6; i++) K.ve(q, 't' + i, () => scoop(q, TH.x, TH.y + .32 + i * TH.d, TH.z, TH.r, W, 5)); for (let n = 3; n < 7; n++) K.ve(q, 'ch' + n, () => cau(q, TH.x, TH.y + .32 + n * TH.d - .05, TH.z, .2, RED, { seg: 5 }));
        RAC.forEach((l, k) => K.ve(q, 'r' + k, () => l.forEach(([x, y, z], i) => topping(q, k, i, TO.x + x, y, TO.z + z))));
        TU.forEach(([x, y, z], i) => q.at(x, y - .42, z, 0, w => { K.ve(q, 'pq' + i, () => que(w)); K.ve(q, 'p' + i, () => than(w, W, 1)); K.ve(q, 'pv' + i, () => vach(w)); }, .8));
        K.ve(q, 'vet', () => vet(q, 0, SB.x, SB.z, .1));
        K.ve(q, 'can', () => can(q.at.bind(q), q));
      }, g => K.nap(g));
      p.part(0, 0, 0, q => {                                                      // mọi thứ bằng thuỷ tinh
        for (const c of [DO, VANG, XANH]) q.cyl(BON[c], 3.7, -7.75, .88, 1.9, '#ffffff', { seg: 14, open: 1, flat: 1 }); q.cyl(BO.x, BO.y - .02, BO.z, .96, BO.h + .15, '#ffffff', { seg: 18, open: 1, flat: 1 });
        q.cyl(12.9, 5.75, -8.35, .42, 6.2, '#e6f6ff', { seg: 10, rz: PI / 2, open: 1, flat: 1 }); quad(q, 10.6, 2.45, -6.82, 3.95, 3.85, '#e6f8ff'); for (const x of [9.6, 11.3]) quad(q, x, 2.45, -6.8, .28, 4.1, '#ffffff', { rz: -.25 });
      }, g => { g.children[0].material = thuytinh(); g.children[0].renderOrder = 3; });
      for (const x of [7, 8.9, 10.8, 12.7]) p.cyl(x - .05, 5.75, -8.35, .48, .1, BAC, { seg: 10, rz: -PI / 2, open: 1, flat: 1 });
      // cảnh ban đầu
      for (let i = 0; i < KE.length; i++) { K.hien('x' + i, i < 2); K.to('k' + i, i ? '#a86d4a' : PINK); K.hien('k' + i, i < 2); } for (let i = 0; i < 6; i++) { const on = i < 2; K.to('p' + i, ['#ff5d7a', '#ff9f2e'][i] || '#ffffff'); for (const k of ['p', 'pq', 'pv']) K.hien(k + i, on); }
      dungThap(); for (let k = 0; k < 3; k++) { K.hien('r' + k, k === 0); K.to('m' + k, '#eef2f7'); } K.to('to', '#fff3dc'); K.hien('vet', false); S.nx = S.nq = 2; got(p);
    },
    people: [
      { look: { kind: 'cow', top: '#ffffff', bottom: HONG, sleeve: '#ffffff', apron: MINT, hat: 'chef', shoes: '#5a4048', extraHead(p) { p.ball(-.3, .8, .3, .27, '#4a3a48', { seg: 8, sz: .8 }); for (const s of [-1, 1]) p.cone(s * .42, .98, .05, .09, .3, '#f0d9a8', { seg: 6, rz: -s * .5 }); } }, at: [-.2, -4.5], face: .1 },
      { look: { kind: 'duck', color: '#41579a', top: '#41579a', bottom: '#41579a', sleeve: '#41579a', belly: '#ffffff', shoes: '#ffab2e', extraBody(p) { p.ball(0, 1, .16, .42, '#ffffff', { seg: 10, sy: 1.15 }); p.ring(0, 1.45, 0, .42, .12, RED, { rx: PI / 2, seg: 14 }); p.box(.22, .95, .52, .2, .5, .08, RED); }, extraHead(p) { for (const s of [-1, 1]) { p.ball(s * .2, .56, .27, .335, '#ffffff', { seg: 10 }); p.ball(s * .63, .58, 0, .2, '#ff6f9c', { seg: 8, sz: 1, sy: 1.1 }); } p.ring(0, .6, 0, .64, .05, '#ff6f9c', { seg: 16 }); } }, at: [12.25, -5.9], face: -.6 },
    ],
    spots,
  });
  R = C.rooms.r_icecream;
})();


// ===== Trong nhà: Phòng Đọc của Thư Viện. Kệ sách kín tường với thang trượt, gác xép ngắm sao, sách nổi khổng lồ, rạp bóng, quầy đóng dấu, mọt sách =====
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, EN = C.EN, L = (v, e) => (G.KID === 'bean' ? EN(e) : v), rnd = n => Math.floor(Math.random() * n);
  const WOOD = '#b9793f', DARK = '#7d4a2b', PALE = '#dca669', CREAM = '#fff4d8', RED = '#e8604c', TEAL = '#2b8c98', GOLD = '#ffc23f', VIO = '#7a68dc', GREEN = '#58b368', PINK = '#ff8fab', SKY = '#54b6e8', INK = '#2b2140';
  const BK = [RED, TEAL, GOLD, VIO, GREEN, PINK, SKY, CREAM, '#ff9f43'];
  // kệ: 6 ngăn dọc, 5 tầng
  const SX = -5.7, BW = 3.05, ROW = 1.3, RY = .5, SZ = -8.05, bay = i => SX + BW * (i + .5), shelfY = r => RY + r * ROW;
  const DECK = 3.4, PG = { x: 0, y: .65, z: -2.4 }, HOLE = [[3, 1], [4, 2], [3, 3]].map(([b, r]) => ({ x: bay(b) + .75, y: shelfY(r) + .06 }));
  // đồ trong phòng tự cử động được (các hình con của phần 'động'), và trạng thái giữ tới khi bé ra ngoài
  const S = { q: null, book: null, lad: -4.6, slot: null, inn: false, awake: false, marks: 0, look: 0, song: 0, last: {} };
  const kid = i => S.q.parts[i].g, FLY = 1, WORM = 9, STAMP = 10, MARK = 11;                              // thứ tự hình con: 0 thang, 1-8 sách bay, 9 mọt, 10 con dấu, 11-16 dấu trên bảng
  const SLOT = [[0, 2], [1, 3], [1, 1], [2, 2]].flatMap(([b, r]) => [.62, 1.08].map(dx => ({ x: bay(b) + dx, y: shelfY(r) + .06 })));
  const PILE = i => ({ x: (i < 4 ? -2.4 : 1.1) + (i % 2) * .12, y: .72 + (i % 4) * .36 });
  const pick = (k, n) => { let v = rnd(n); if (v === S.last[k]) v = (v + 1 + rnd(n - 1)) % n; return (S.last[k] = v); };   // không lặp lại lần vừa rồi

  // ---------- hình rẻ: hộp chỉ có vài mặt (sách trên kệ chỉ thấy gáy và nóc)
  const cheap = {}; const faces = k => cheap[k] || (cheap[k] = (() => {
    const T = window.THREE, b = new T.BoxGeometry(1, 1, 1).translate(0, .5, 0), g = new T.BufferGeometry(), P = [], N = [], I = [];
    for (const f of k) { const a = +f * 4, n = P.length / 3; for (let i = a; i < a + 4; i++) { P.push(b.attributes.position.getX(i), b.attributes.position.getY(i), b.attributes.position.getZ(i)); N.push(b.attributes.normal.getX(i), b.attributes.normal.getY(i), b.attributes.normal.getZ(i)); } I.push(n, n + 2, n + 1, n + 2, n + 3, n + 1); }
    g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setIndex(I); return g;
  })());
  const lite = (p, k, x, y, z, w, h, d, c, o) => p.raw(faces(k), x, y, z, w, h, d, c, o);                     // mặt: 0 phải, 1 trái, 2 trên, 4 trước
  const own = (k, f) => cheap[k] || (cheap[k] = f(window.THREE));
  const gem = (p, x, y, z, r, c, o = {}) => p.raw(own('gem', T => new T.OctahedronGeometry(1)), x, y, z, r, r * (o.sy || 1), r * (o.sz || 1), c, { ry: .4, ...o });   // hạt nhỏ, 8 tam giác
  const coin = (p, x, y, z, r, c, o = {}) => p.raw(own('coin' + (o.seg || 9), T => new T.CircleGeometry(1, o.seg || 9)), x, y, z, r, r * (o.sy || 1), r, c, { flat: 1, ...o });   // mặt tròn quay về nam
  const rug = (p, x, z, r, c, y, seg = 24) => coin(p, x, y, z, r, c, { seg, rx: -PI / 2 });                 // tấm tròn phẳng trên sàn
  const hoop = (p, x, y, z, r, k, c, o = {}) => p.raw(own(`hoop${(k / r).toFixed(2)}_${o.seg || 12}`, T => new T.RingGeometry(1 - k / r, 1 + k / r, o.seg || 12)), x, y, z, r, r, r, c, { flat: 1, ...o });
  // cọ tiết kiệm cho đồ đứng yên: hộp bỏ mặt lưng và mặt đáy, trụ bỏ đáy (máy quay không bao giờ thấy)
  const thrift = p => {
    p.box = (x, y, z, w, h, d, c, o = {}) => { if (o.solid) p.solid(x, z, w, d); return lite(p, '0142', x, y, z, w, h, d, c, o); };
    const cyl = C.Paint.prototype.cyl; p.cyl = (x, y, z, r, h, c, o = {}) => { if (o.rx || o.rz || o.open || h < 0) return cyl.call(p, x, y, z, r, h, c, o); const k = o.r2 == null ? 1 : o.r2 / r, n = o.seg || 14; return p.raw(own(`pot${k.toFixed(2)}_${n}`, T => { const g = new T.CylinderGeometry(k, 1, 1, n, 1).translate(0, .5, 0); g.setIndex([...g.index.array].slice(0, -3 * n)); return g; }), x, y, z, r, h, r, c, o); };
    return p;
  };
  const tilt = (p, x, y, z, rx, fn) => { const T = window.THREE, old = p.M; p.M = old.clone().multiply(new T.Matrix4().makeTranslation(x, y, z)).multiply(new T.Matrix4().makeRotationX(rx)); fn(p); p.M = old; };
  // vật tự sáng: vẫn rực khi phòng tối
  let GM = null; const lit = g => { GM = GM || new window.THREE.MeshBasicMaterial({ vertexColors: true, side: window.THREE.DoubleSide }); g.traverse(o => { if (o.isMesh && o.material === C.mat()) o.material = GM; }); return g; };

  // ---------- vài hình dùng nhiều lần
  const openBook = (p, x, y, z, ry, c, s = 1) => p.at(x, y, z, ry, q => { q.box(0, 0, 0, 1.3, .05, .9, c); for (const e of [-1, 1]) { q.box(e * .31, .05, 0, .58, .08, .8, CREAM, { rz: e * .08 }); for (let i = 0; i < 3; i++) lite(q, '2', e * .31, .115 + .02, -.22 + i * .2, .4, .02, .06, i ? '#b9ad98' : c); } }, s);
  const stack = (p, x, y, z, n, k = 0, s = 1) => { for (let i = 0; i < n; i++) p.at(x, y + i * .24 * s, z, ((i * 37 + k * 11) % 9 - 4) * .07, q => { lite(q, '0142', 0, 0, 0, 1.1, .23, .78, BK[(i * 2 + k) % 9]); lite(q, '4', 0, .05, .012, 1, .13, .78, CREAM); }, s); };
  const SH = ['star', 'heart', 'flower', 'cat', 'fish'], SHC = ['#ffb800', '#ff5d7a', '#9b6bea', '#ff8a3d', '#2fa6e0'];
  function shape(p, k, s = 1, c = SHC[k], thin) {                                                                   // hình con dấu, dẹt, mặt quay về nam, tâm ở gốc
    const b = (x, y, r, o = {}) => thin ? coin(p, x * s, y * s, (o.sz || o.c ? .05 : .02) + (x > 0 ? .004 : 0), r * s, o.c || c, { sy: o.sy, seg: r < .1 ? 6 : 10 }) : p.ball(x * s, y * s, 0, r * s, o.c || c, { seg: 9, sz: .22, ...o }), n = SH[k];
    if (n === 'star') { for (let i = 0; i < 5; i++) { const a = i * 1.2566; p.cone(Math.sin(a) * .16 * s, Math.cos(a) * .16 * s, 0, .2 * s, .38 * s, c, { seg: 4, rz: -a, ry: 0 }); } b(0, 0, .25); }
    if (n === 'heart') { b(-.2, .14, .26); b(.2, .14, .26); p.cone(0, .06 * s, 0, .41 * s, .56 * s, c, { seg: 4, rx: PI }); }
    if (n === 'flower') { for (let i = 0; i < 5; i++) b(Math.sin(i * 1.2566) * .3, Math.cos(i * 1.2566) * .3, .2); b(0, 0, .17, { c: '#ffd84d', sz: .5 }); }
    if (n === 'cat') { b(0, 0, .4); for (const e of [-1, 1]) { p.cone(e * .25 * s, .22 * s, 0, .19 * s, .34 * s, c, { seg: 4, rz: -e * .25 }); b(e * .14, .06, .06, { c: INK, sz: 2 }); } b(0, -.07, .05, { c: PINK, sz: 2.4 }); }
    if (n === 'fish') { b(-.06, 0, .36, { sy: .68 }); p.cone(.5 * s, 0, 0, .27 * s, .4 * s, c, { seg: 4, rz: PI / 2 }); b(-.22, .06, .06, { c: INK, sz: 2 }); }
  }
  const leg = (p, x, y, z, h, c = DARK, r = .07) => p.cyl(x, y, z, r, h, c, { seg: 5 });

  // ---------- dựng phòng
  function build(p) {
    thrift(p);
    let sd = 7; const R = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
    // ==== tường sau: kệ sách kín tường
    const SW = BW * 6, mx = SX + SW / 2, top = shelfY(5);
    lite(p, '4', mx, 0, -8.93, SW, top, .1, '#8a5532'); p.solid(mx, -8, SW + .4, 1.7);
    for (let i = 0; i <= 6; i++) { lite(p, '014', SX + i * BW, .3, -8.45, .17, top - .3, 1, WOOD); p.cyl(SX + i * BW, top - .1, -7.98, .16, .3, GOLD, { seg: 6 }); }
    for (let r = 0; r <= 5; r++) lite(p, '42', mx, shelfY(r) - .1, -8.44, SW, .15, 1.02, r === 5 ? PALE : WOOD);
    p.box(mx, 0, -8.05, SW + .1, .42, 1.6, DARK); lite(p, '2', mx, .4, -8.05, SW + .1, .035, 1.6, PALE);           // bệ, có ngăn kéo
    for (let i = 0; i < 6; i++) { lite(p, '4', bay(i), .06, -7.24, BW - .4, .28, .04, WOOD); gem(p, bay(i), .2, -7.2, .08, GOLD); }
    lite(p, '0142', mx, top + .05, -8.4, SW + .3, .24, 1.25, WOOD);
    // sách: mỗi ngăn một kiểu xếp
    const half = { '0,2': .3, '1,3': .3, '1,1': .3, '2,2': .3, '3,1': -.15, '4,2': -.15, '3,3': -.15 }, deco = { '2,0': 1, '4,3': 1, '0,4': 1, '5,1': 1, '2,4': 1, '5,3': 1, '1,0': 1 };
    for (let b = 0; b < 6; b++) for (let r = 0; r < 5; r++) {
      const k = b + ',' + r, y = shelfY(r) + .05, x1 = bay(b) + (k in half ? half[k] : deco[k] ? -.1 : BW / 2 - .16); let x = bay(b) - BW / 2 + .14, last = -1;
      while (x < x1 - .22) { const w = Math.min(x1 - x, .22 + R() * .2), h = .72 + R() * .34, z = SZ - R() * .1; let c = rndc(); lite(p, '42', x + w / 2, y, z - .35, w - .025, h, .7, BK[c]); const q = R(); if (q < .62) lite(p, '4', x + w / 2, y + h * (q < .3 ? .7 : .16), z + .008, w - .025, .09, .02, c === 7 ? RED : q < .15 ? GOLD : CREAM); x += w; function rndc() { let v; do v = Math.floor(R() * 9); while (v === last); return (last = v); } }
      if (k in half || deco[k]) continue; if (R() < .35) stack(p, bay(b) + BW / 2 - .7, y, SZ - .4, 0);
    }
    const dz = SZ - .35, D = (b, r) => [bay(b) + .75, shelfY(r) + .05];
    { const [x, y] = D(2, 0); p.cyl(x, y, dz, .3, .36, RED, { seg: 8, r2: .36 }); for (let i = 0; i < 3; i++) p.ball(x - .22 + i * .22, y + .58, dz + (i % 2) * .14, .24, i % 2 ? '#6cc95a' : GREEN, { seg: 5, sy: 1.3 }); }       // chậu cây
    { const [x, y] = D(4, 3); p.cyl(x, y, dz, .36, .12, DARK, { seg: 8 }); p.cyl(x, y + .12, dz, .3, .75, '#ffe7a0', { seg: 8, r2: .3 }); for (let i = 0; i < 2; i++) p.cone(x, y + .12 + i * .75, dz, .3, i ? -.38 : .38, '#f0a63a', { seg: 8 }); p.cyl(x, y + .87, dz, .36, .12, DARK, { seg: 8 }); }          // đồng hồ cát
    { const [x, y] = D(0, 4); stack(p, x, y, dz, 3, 2); p.ball(x, y + .87, dz, .17, '#ff5d5d', { seg: 6 }); p.cone(x + .08, y + 1, dz, .07, .14, GREEN, { seg: 4, rz: -.6 }); }                             // táo trên chồng sách
    { const [x, y] = D(5, 1); p.ball(x, y + .36, dz, .36, '#a8744a', { seg: 6 }); p.ball(x, y + .78, dz + .04, .25, '#a8744a', { seg: 7 }); for (const e of [-1, 1]) { gem(p, x + e * .2, y + .98, dz, .13, '#a8744a'); gem(p, x + e * .1, y + .85, dz + .27, .045, INK); } gem(p, x, y + .72, dz + .26, .12, '#f3d3a8'); }   // gấu bông
    { const [x, y] = D(2, 4); p.box(x, y, dz, .3, .5, .3, SKY); p.cone(x, y + .5, dz, .26, .4, RED, { seg: 4, ry: PI / 4 }); p.box(x + .55, y, dz, .3, .75, .3, GOLD); p.cone(x + .55, y + .75, dz, .26, .4, VIO, { seg: 4, ry: PI / 4 }); }   // nhà gỗ
    { const [x, y] = D(5, 3); p.box(x, y, dz, .9, .16, .4, DARK); p.ball(x, y + .42, dz, .3, SKY, { seg: 8, sz: 1.2 }); p.cone(x + .24, y + .42, dz, .18, .5, SKY, { seg: 5, rz: -PI / 2 }); gem(p, x - .12, y + .58, dz + .27, .06, INK); }           // cá voi gỗ
    { const [x, y] = D(1, 0); stack(p, x, y, dz, 4, 5); }
    for (const h of HOLE) lite(p, '4', h.x, h.y, -8.8, 1.3, 1.1, .06, '#4a2c1c');                                                     // hốc của mọt sách
    // thanh ray thang, biển tên
    p.cyl(SX + .1, 5.86, -7.72, .06, BW * 3.6, '#e9b44c', { seg: 6, rz: -PI / 2 }); for (let i = 0; i < 4; i++) p.box(SX + .4 + i * BW * 1.15, 5.8, -7.82, .14, .14, .24, '#e9b44c');
    p.sign(4.9, 7.02, -7.62, 'PHÒNG ĐỌC', { w: 4.6, h: 1, bg: RED, fg: '#fff3c4', frame: '#8a3a2c' });
    stack(p, 9.4, top + .28, -8.2, 3, 1); stack(p, .3, top + .28, -8.2, 2, 4); p.cyl(11.3, top + .28, -8.2, .35, .5, TEAL, { seg: 8, r2: .45 }); for (let i = 0; i < 3; i++) p.ball(10.95 + i * .35, top + .95 + (i % 2) * .15, -8.2, .34, '#6cc95a', { seg: 5, sy: .85 });
    for (let i = 0; i < 6; i++) gem(p, 11.9 + (i % 2) * .16, top + .35 - i * .27, -7.6, .2, i % 2 ? GREEN : '#6cc95a');

    // ==== gác xép ở góc trái
    const LX = -9.55, LW = 6.9; p.solid(LX, -6.85, LW, 4.3); p.solid(-12, -2.35, 2.1, 5);
    p.box(LX, DECK - .3, -6.85, LW, .3, 4.3, PALE); lite(p, '4', LX, DECK - .34, -4.68, LW, .4, .06, WOOD); for (let i = 1; i < 7; i++) lite(p, '2', LX, DECK + .012, -9 + i * .62, LW, .01, .04, '#c08a4e');
    // mái nghiêng, cửa sổ tròn
    const T = window.THREE, wd = new T.ExtrudeGeometry(new T.Shape([[0, 0], [0, 2.7], [1.1, 2.7]].map(a => new T.Vector2(...a))), { depth: 1, bevelEnabled: false }); p.raw(wd, -13, 5.55, -8.98, 1, 1, LW, '#ffe9c4', { ry: PI / 2, flat: 1 });   // hình nêm, dựng dọc trục x
    tilt(p, -9.1, 5.55, -8.96, .387, q => { for (const x of [-3.75, 2.35]) q.box(x, 0, .06, .2, 2.9, .16, WOOD); q.box(-.4, -.06, .06, LW - .2, .18, .2, WOOD); q.box(-.4, 2.72, .06, LW, .18, .2, WOOD); hoop(q, 0, 1.42, .17, 1.1, .15, WOOD, { seg: 20 }); for (const [w, h] of [[2.1, .08], [.08, 2.1]]) q.box(0, 1.42 - h / 2, .14, w, h, .07, CREAM); });
    // đệm, gối, chăn, thảm, chồng sách, cây
    p.box(-11.2, DECK, -8.05, 3.1, .36, 1.6, '#fff1dc'); p.box(-10.75, DECK + .3, -8, 2.1, .2, 1.74, VIO); for (let i = 0; i < 5; i++) lite(p, '2', -11.5 + i * .4, DECK + .51, -8.02 + (i % 2 ? .35 : -.3), .16, .01, .16, '#ffd84d', { ry: .7 }); p.soft(-12.35, DECK + .36, -8.05, .65, .3, 1.2, PINK, { b: .13 });
    rug(p, -7.9, -6.3, 1.25, RED, DECK + .04, 14); rug(p, -7.9, -6.3, .9, GOLD, DECK + .06, 14); stack(p, -9.3, DECK, -8.3, 3, 3, .8);
    // kính thiên văn: chĩa lên cửa sổ tròn
    const tx = -8.15, ty = DECK + 1.25, tz = -7; for (let i = 0; i < 3; i++) { const a = i * 2.094 + .5; p.cyl(tx + Math.sin(a) * .55, DECK, tz + Math.cos(a) * .55, .05, 1.35, DARK, { seg: 5, rx: -Math.cos(a) * .42, rz: Math.sin(a) * .42 }); } gem(p, tx, ty, tz, .19, GOLD);
    { const d = new T.Vector3(-.5, .72, -.9).normalize(), e = new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), d)), at = (k, r, h, c, r2) => p.cyl(tx + d.x * k, ty + .1 + d.y * k, tz + d.z * k, r, h, c, { seg: 9, r2, rx: e.x, ry: e.y, rz: e.z }); at(-.85, .1, .3, INK); at(-.6, .17, .75, TEAL); at(.1, .25, .95, RED); at(.12, .28, .1, GOLD); at(1, .3, .16, GOLD); }
    // lan can
    const rail = (x0, z0, x1, z1) => { const l = Math.hypot(x1 - x0, z1 - z0), ry = -Math.atan2(z1 - z0, x1 - x0), n = Math.round(l / .62); p.at((x0 + x1) / 2, DECK, (z0 + z1) / 2, ry, q => { q.box(0, .86, 0, l + .12, .12, .16, DARK); for (let i = 0; i <= n; i++) i % n ? lite(q, '014', -l / 2 + l * i / n, 0, 0, .08, .88, .08, CREAM) : q.box(-l / 2 + l * i / n, 0, 0, .17, 1.08, .17, DARK); }); };
    rail(-10.85, -4.78, -6.18, -4.78); rail(-6.18, -4.78, -6.18, -7.3);
    // cầu thang, ngăn kéo sách dưới bậc
    for (let i = 0; i < 9; i++) { const y = DECK * (i + 1) / 10, z = .15 - (i + .5) * .54; lite(p, '40', -12, 0, z, 1.9, y - .08, .54, i % 2 ? '#fff0d0' : CREAM); lite(p, '420', -12, y - .08, z + .03, 2, .1, .6, WOOD); lite(p, '2', -12, y + .025, z + .03, .9, .01, .6, RED); }
    for (const [y, z] of [[.15, -3.9], [1.15, -3.9], [.15, -2.8]]) for (let i = 0; i < 4; i++) lite(p, '02', -11.1, y, z + .33 - i * .22, .14, .62 + (i % 3) * .07, .2, BK[(i * 2 + (y > 1 ? 1 : 0) + (z > -3 ? 4 : 0)) % 9]);
    for (const [y, z] of [[0, 0], [1.05, 1.55], [2.1, 3.1], [3.15, 4.65]]) p.box(-10.98, y, -z + .1, .14, 1.35, .14, DARK); p.box(-10.98, 2.86, -2.24, .15, .13, 5.75, DARK, { rx: .593 });
    // rạp bóng dưới gác
    const PX = -8.55; lite(p, '4', LX, 0, -4.74, LW, 3.1, .05, '#8c3f52'); p.box(PX, .28, -4.68, 4.1, .2, .3, DARK); p.box(PX, 2.72, -4.68, 4.1, .2, .3, DARK); for (const e of [-1, 1]) { p.box(PX + e * 2, .28, -4.68, .2, 2.6, .3, DARK); for (let i = 0; i < 3; i++) p.cyl(PX + e * 2.12 - i * e * .17, .1, -4.52 + (i % 2) * .05, .15, 2.72, i % 2 ? '#d94f5c' : RED, { seg: 6, r2: .11 }); }
    for (let i = 0; i < 7; i++) coin(p, PX - 1.86 + i * .62, 2.62, -4.5, .36, i % 2 ? GOLD : '#ff8f6b', { seg: 3, rz: -PI / 2 }); 
    p.cyl(-6.1, 0, -1.7, .45, .1, INK, { seg: 9 }); p.cyl(-6.1, .1, -1.7, .06, .9, INK, { seg: 5 }); p.cyl(-6, 1.05, -1.42, .2, .65, '#4b5d78', { seg: 9, r2: .36, rx: -1.45, ry: .45 }); p.post(-6.1, -1.7, .45);    // đèn chiếu

    // ==== giữa phòng: bục và thảm sách khổng lồ
    rug(p, 0, -1.6, 6.1, '#d9574a', .06, 32); rug(p, 0, -1.6, 5.7, '#ffe2ae', .08, 32); rug(p, 0, -1.6, 5, TEAL, .1, 32); rug(p, 0, -1.6, 4.75, '#4aa9a8', .12, 32);
    for (let i = 0; i < 14; i++) lite(p, '2', Math.sin(i * PI / 7) * 5.36, .09, -1.6 + Math.cos(i * PI / 7) * 5.36, .34, .01, .34, i % 2 ? RED : GOLD, { ry: i * PI / 7 + PI / 4 });
    p.box(PG.x, 0, PG.z, 7, .18, 4.2, DARK); p.box(PG.x, .18, PG.z, 6.8, .12, 4, GOLD); p.solid(PG.x, PG.z, 7, 4.2);

    // ==== góc ghế lười bên trái
    rug(p, -7.6, 4.9, 3.5, VIO, .06, 24); rug(p, -7.6, 4.9, 3.1, '#cfc4ff', .08, 24); rug(p, -7.6, 4.9, 2, '#e9e3ff', .1, 20);
    for (const [x, z, c, d, a] of [[-10.2, 4.2, SKY, '#8fd3f5', .9], [-8.4, 7, PINK, '#ffb9cb', 2.6], [-5.1, 6, GOLD, '#ffdc85', -2.2]]) p.at(x, 0, z, a, q => { q.ball(0, .42, 0, 1.02, c, { seg: 9, sy: .52 }); q.ball(0, .72, -.5, .72, c, { seg: 8, sy: .75, sz: .6 }); coin(q, 0, .945, .1, .5, d, { seg: 10, rx: -PI / 2 }); q.post(0, 0, .85); });
    p.cyl(-7.5, 0, 4.5, .3, .5, DARK, { seg: 6, open: 1 }); p.cyl(-7.5, .5, 4.5, 1.15, .13, PALE, { seg: 14 }); p.post(-7.5, 4.5, 1.1); openBook(p, -7.7, .63, 4.6, .25, TEAL, 1.05); p.cyl(-6.75, .63, 4.1, .15, .26, RED, { seg: 8 }); rug(p, -6.75, 4.1, .12, '#7a4a2f', .9, 7); stack(p, -7.6, .63, 3.75, 2, 6, .6); rug(p, -6.9, 4.95, .26, '#fff', .655, 9); for (const [a, b] of [[-.08, 0], [.09, .06]]) p.cyl(-6.9 + a, .67, 4.95 + b, .1, .05, '#d99a4e', { seg: 6 });
    openBook(p, -10, .12, 6.7, -.5, RED); stack(p, -11.9, 0, 5.4, 4, 2); p.post(-11.9, 5.4, .6);

    // ==== tường trái: cửa sổ, tranh
    p.window(-12.97, 2, 3.6, 2.7, 2.5, PI / 2, CREAM); lite(p, '02', -12.8, 1.72, 3.6, .5, .12, 3.4, WOOD); for (const e of [-1, 1]) for (let i = 0; i < 2; i++) p.cyl(-12.72, 1.95, 3.6 + e * (1.55 + i * .27), .17, 2.95, i ? '#d94f5c' : RED, { seg: 6 }); p.cyl(-12.72, 4.95, 1.55, .06, 4.1, GOLD, { seg: 5, rx: PI / 2 });
    p.sign(-12.88, 2.9, 7.3, '📚', { w: 1.6, h: 1.6, bg: CREAM, ry: PI / 2, frame: DARK });

    // ==== bên phải: quầy thủ thư
    const QX = 10.35, QZ = -4.5; p.box(QX, 0, QZ, 5, 1.05, 1.1, WOOD); p.box(QX, 1.05, QZ, 5.2, .13, 1.4, PALE); p.solid(QX, QZ, 5.2, 1.4); p.box(QX, 0, QZ + .57, 5.05, .2, .06, DARK);
    for (let i = 0; i < 4; i++) { lite(p, '4', QX - 1.86 + i * 1.24, .28, QZ + .56, 1.06, .68, .03, [TEAL, RED, GOLD, VIO][i]); lite(p, '4', QX - 1.86 + i * 1.24, .34, QZ + .575, .94, .56, .03, CREAM); coin(p, QX - 1.86 + i * 1.24, .62, QZ + .61, .17, [TEAL, RED, GOLD, VIO][i]); }
    p.box(12.1, 1.18, QZ + .05, .75, .08, .55, INK); p.box(12.1, 1.26, QZ + .05, .62, .03, .42, '#c23b5c'); stack(p, 8.35, 1.18, QZ - .05, 3, 1, .85); p.cyl(12.6, 1.18, QZ - .42, .16, .36, SKY, { seg: 7 }); for (const [e, c] of [[-.05, RED], [.06, GOLD]]) p.cyl(12.6 + e, 1.4, QZ - .42, .03, .45, c, { seg: 4, rz: e * 3 });
    p.cyl(9.3, 1.18, QZ - .38, .2, .07, GOLD, { seg: 8 }); p.cyl(9.3, 1.25, QZ - .38, .04, .7, GOLD, { seg: 5 }); p.box(9.3, 1.8, QZ - .34, .9, .24, .36, '#2f9d6c');
    // bảng dấu trên tường phải
    p.box(12.92, 2.1, -4, .1, 2.6, 3.9, DARK); p.box(12.86, 2.25, -4, .06, 2.3, 3.6, '#f1d3a0'); for (let i = 0; i < 6; i++) p.box(12.81, 2.42 + (i > 2 ? 0 : 1.08), -5.1 + (i % 3) * 1.1, .04, .9, .92, CREAM);
    // lò sưởi giả
    p.at(12.3, 0, .3, -PI / 2, q => { const B = '#c9664a', B2 = '#dd8262'; for (const e of [-1, 1]) { q.box(e * 1.25, 0, 0, .7, 2.1, 1.2, B); for (let i = 0; i < 4; i++) lite(q, '4', e * 1.25 + (i % 2 ? .1 : -.1), .2 + i * .48, .61, .44, .26, .02, B2); } q.box(0, 1.75, 0, 1.9, .5, 1.2, B); q.box(0, 0, -.5, 1.9, 1.8, .1, '#3a2430'); q.box(0, 0, .15, 3.3, .14, 1.7, '#8d7b78'); q.box(0, 2.2, .05, 3.6, .18, 1.5, DARK); q.box(0, 2.38, -.2, 2, 3.4, .8, B); for (let i = 0; i < 6; i++) lite(q, '4', -.55 + (i % 3) * .55 + (i > 2 ? .15 : 0), 4 + (i > 2 ? .75 : 0), .21, .4, .24, .02, B2); for (const [x, e] of [[-.3, .35], [.3, -.35]]) q.cyl(x, .2, .1, .13, 1, '#8a5a34', { seg: 6, rz: PI / 2 + e * .4, ry: 0 }); q.sign(0, 2.75, .22, '🦉', { w: 1.15, h: 1.15, bg: '#fff0cf', frame: GOLD }); q.cyl(-1.35, 2.38, .1, .16, .5, SKY, { seg: 7, r2: .1 }); q.ball(-1.35, 3.02, .1, .22, PINK, { seg: 6 }); for (const x of [1.15, 1.45]) q.cyl(x, 2.38, .15, .07, x > 1.3 ? .35 : .5, CREAM, { seg: 5 }); q.solid(0, .1, 3.5, 1.7); });
    p.slab(10.2, 1.7, 3.2, 2.6, '#ffcf9a', .06, {}); p.slab(10.2, 1.7, 2.8, 2.2, RED, .08, {}); p.slab(10.2, 1.7, 2.3, 1.7, '#f08a6c', .1, {}); p.solid(9.9, 1.7, 1.7, 2);

    // ==== xe đẩy sách
    p.at(7.1, 0, .3, .35, q => { for (const y of [.35, 1]) { q.box(0, y, 0, 2, .09, .8, PALE); for (let i = 0; i < 6; i++) lite(q, '0142', -.78 + i * .3, y + .09, 0, .25, .42 + (i % 3) * .06, .6, BK[(i * 2 + (y > .5 ? 3 : 0)) % 9]); } for (const e of [-1, 1]) { q.box(e * 1, .25, 0, .09, 1.4, .8, TEAL); for (const f of [-1, 1]) q.cyl(e * .82, .02, f * .3, .15, .1, INK, { seg: 6, rx: PI / 2 }); } q.solid(0, 0, 2.2, 1); });

    // ==== góc phải phía trước: kệ thấp, gối, cây
    p.at(12.35, 0, 6.1, -PI / 2, q => { q.box(0, 0, 0, 4, .12, 1, WOOD); q.box(0, 1, 0, 4.1, .1, 1.05, PALE); q.box(0, .1, -.42, 4, .9, .1, DARK); for (const x of [-2, -.67, .67, 2]) q.box(x, .1, 0, .1, .92, .95, WOOD); for (let i = 0; i < 9; i++) lite(q, '42', -1.75 + i * .43 + (i > 2 ? .07 : 0), .13, .02, .36, .58 + (i % 3) * .08, .6, BK[(i * 4) % 9]); stack(q, -1.3, 1.1, 0, 2, 7, .8); q.cyl(1.3, 1.1, 0, .22, .28, GOLD, { seg: 7, r2: .28 }); q.ball(1.3, 1.56, 0, .32, GREEN, { seg: 6 }); q.solid(0, 0, 4.1, 1.1); });
    rug(p, 8.9, 6.2, 1.9, GREEN, .06, 18); rug(p, 8.9, 6.2, 1.55, '#d3f0bf', .08, 18); for (const [x, z, c, r] of [[8.1, 6.9, SKY, .3], [9.8, 6.6, PINK, -.4]]) p.cyl(x, .05, z, .78, .3, c, { seg: 4, r2: .58, ry: r }); openBook(p, 8.9, .09, 5.7, .3, GOLD); 
    p.sign(12.88, 2.9, 5.9, '🦊', { w: 1.6, h: 1.6, bg: '#d9f0ff', ry: -PI / 2, frame: DARK });

    // ---------- PHẦN CỬ ĐỘNG
    // 1. đèn tự sáng: dây đèn, bóng đèn, màn rạp bóng, cửa sổ tròn
    p.part(0, 0, 0, q => {
      lite(q, '4', PX, .45, -4.68, 3.8, 2.3, .04, '#ffedb0', { flat: 1 });
      tilt(q, -9.1, 5.55, -8.96, .387, w => coin(w, 0, 1.42, .1, 1.05, '#9fe0ff', { seg: 18 }));
      const C5 = ['#ffd84d', '#ff9d7a', '#fff1a8', '#9fe8ff', '#ffb3d0'];
      for (let i = 0; i < 9; i++) { const u = i / 8, x = -10.8 + u * 4.55; gem(q, x, DECK + .72 - Math.sin((u * 2 % 1) * PI) * .3, -4.62, .14, C5[i % 5], { flat: 1 }); }
      for (let i = 0; i < 9; i++) { const u = i / 8; gem(q, -12.8 + u * 6.5, 7.75 - Math.sin((u * 2.001 % 1) * PI) * .5, -7.75, .15, C5[(i + 2) % 5], { flat: 1 }); }
      q.cyl(-6.13, 1.12, -1.68 - .02, .33, .03, '#fff6c8', { seg: 9, rx: -1.45, ry: .45, flat: 1 }); lite(q, '4', 9.3, 1.84, QZ - .335, .74, .1, .38, '#fff6c8', { flat: 1 });
      for (const x of [1.15, 1.45]) q.cone(12.15, x > 1.3 ? 2.73 : 2.88, .3 + x, .05, .16, '#ffcf4d', { seg: 5, flat: 1 });
    }, g => { if (!g.userData.lit) { g.userData.lit = 1; lit(g); } });
    // 2. lửa giấy trong lò sưởi
    p.part(12.15, .3, .3, q => { for (const [z, h, c, w] of [[-.5, .8, '#ff7a3d', .34], [0, 1.25, '#ff7a3d', .42], [.5, .9, '#ff7a3d', .34], [-.25, .75, '#ffc23f', .28], [.28, .7, '#ffc23f', .26], [0, .5, '#fff2a0', .2]]) q.cone(w < .3 ? -.15 : 0, 0, z, w, h, c, { seg: 6, flat: 1 }); }, (g, t) => { if (!g.userData.lit) { g.userData.lit = 1; lit(g); } g.scale.set(1, 1 + Math.sin(t * 9) * .09 + Math.sin(t * 5.3) * .1, 1 + Math.sin(t * 7) * .06); });
    // 3. đồ bé làm thay đổi: thang, sách bay, mọt sách, con dấu, dấu trên bảng
    p.part(0, 0, 0, q => {
      q.part(S.lad, 0, -6.95, l => { const a = -.155; for (const e of [-1, 1]) l.box(e * .52, 0, 0, .13, 6.05, .13, '#e0a04e', { rx: a }); for (let i = 1; i < 9; i++) lite(l, '42', 0, i * .66 - .06, -i * .66 * .1545, 1.04, .1, .16, CREAM); for (const e of [-1, 1]) { l.cyl(e * .52 - .05, .1, .02, .14, .1, RED, { seg: 8, rz: -PI / 2 }); gem(l, e * .52, 6, -.88, .17, GOLD); } });
      for (let i = 0; i < 8; i++) q.part(0, 0, 0, b => { const c = BK[[0, 2, 6, 5, 3, 4, 8, 1][i]]; b.box(0, 0, -.35, .36, .98, .66, c); lite(b, '2', 0, .975, -.37, .26, .02, .6, CREAM); for (const y of [.14, .74]) lite(b, '4', 0, y, -.01, .36, .08, .02, CREAM); });
      q.part(HOLE[0].x, HOLE[0].y, SZ, w => {
        for (let i = 0; i < 2; i++) w.ball(.06 * i, .36, -.45 + i * .3, .34, i % 2 ? '#8fd957' : '#75c545', { seg: 7 }); w.ball(0, .56, .16, .43, '#9ce364', { seg: 10 }); for (const e of [-1, 1]) coin(w, e * .27, .44, .53, .08, PINK, { seg: 6 }); w.box(0, .36, .56, .2, .045, .05, '#a8434f');
        w.part(0, 0, 0, o => { for (const e of [-1, 1]) o.box(e * .17, .6, .555, .16, .04, .05, INK); o.cone(.02, .82, .1, .37, .6, VIO, { seg: 9, rz: -.35 }); o.cyl(.02, .8, .1, .4, .11, CREAM, { seg: 10 }); gem(o, .24, 1.36, .1, .13, GOLD); });
        w.part(0, 0, 0, o => { for (const e of [-1, 1]) { o.ball(e * .17, .64, .52, .11, '#fff', { seg: 7 }); coin(o, e * .16, .64, .635, .062, INK, { seg: 7 }); hoop(o, e * .18, .64, .645, .155, .032, RED, { seg: 12 }); o.cyl(e * .16, .92, .12, .03, .28, '#4f9e30', { seg: 4, rz: -e * .35 }); gem(o, e * .26, 1.22, .12, .11, GOLD); } o.box(0, .63, .64, .08, .04, .04, RED); });
      });
      q.part(12.1, 1.3, QZ + .05, s => { s.cyl(0, 0, 0, .34, .13, INK, { seg: 10 }); s.cyl(0, .13, 0, .3, .1, RED, { seg: 10 }); s.cyl(0, .23, 0, .1, .4, RED, { seg: 7, r2: .13 }); s.ball(0, .75, 0, .2, GOLD, { seg: 7 }); });
      for (let i = 0; i < 6; i++) q.part(12.74, 2.86 + (i > 2 ? 0 : 1.08), -5.1 + (i % 3) * 1.1, b => b.at(0, 0, 0, -PI / 2, a => shape(a, i % 5, .72, undefined, 1)));
      S.q = q;
    }, (g, t) => { kid(0).position.x = S.lad; const w = kid(WORM); if (!S.busyWorm) { w.rotation.y = S.awake ? Math.sin(t * .9) * .5 : 0; w.rotation.z = S.awake ? Math.sin(t * 2.2) * .07 : 0; w.position.y = HOLE[0].y + (S.awake ? 0 : Math.sin(t * 1.5) * .02); w.scale.setScalar(S.awake ? 1 : 1 + Math.sin(t * 1.5) * .025); } });
    // 4. quyển sách khổng lồ: bìa trước xoay quanh gáy
    p.part(-1.6, .3, PG.z, q => {
      q.box(1.6, 0, 0, 3.3, .1, 3.7, RED); q.box(1.55, .1, 0, 3.05, .25, 3.45, CREAM); for (const y of [.17, .26]) q.box(1.55, y, 0, 3.08, .02, 3.48, '#e6d3a8'); for (let i = 0; i < 4; i++) lite(q, '2', 1.6, .355, -1.1 + i * .6, i % 2 ? 1.7 : 2.2, .01, .16, '#e9d6ae');
      q.part(0, .35, 0, c => { c.box(1.55, 0, 0, 3.05, .25, 3.45, CREAM); for (const y of [.07, .16]) c.box(1.55, y, 0, 3.08, .02, 3.48, '#e6d3a8'); c.box(1.6, .25, 0, 3.3, .1, 3.7, RED); for (const e of [-1, 1]) { c.box(1.6, .34, e * 1.66, 3.1, .035, .12, GOLD); c.box(1.6 + e * 1.42, .34, 0, .12, .035, 3.3, GOLD); } c.cyl(1.6, .34, .1, 1.02, .04, '#fff0cf', { seg: 14, flat: 1 }); c.sign(1.6, .4, .95, '🌈', { w: 1.7, h: 1.7, bg: 'none', board: false, rx: -PI / 2 }); });
      q.box(-.02, 0, 0, .22, .6, 3.7, '#c94a3a'); S.book = q;
    });
    // 5. chim giấy và chữ cái treo trên trần
    p.part(-1.6, 8.7, -4.6, q => { q.ring(0, 0, 0, 2.7, .06, PALE, { rx: PI / 2, seg: 14 }); q.box(0, -.03, 0, 5.4, .07, .1, PALE); q.box(0, -.03, 0, .1, .07, 5.4, PALE); for (let i = 0; i < 8; i++) { const a = i * PI / 4, x = Math.sin(a) * 2.7, z = Math.cos(a) * 2.7, l = .75 + (i % 3) * .3; q.box(x, -l, z, .03, l, .03, '#fffaf0'); if (i % 2) q.at(x, -l - .85, z, a, s => { s.box(0, 0, 0, .85, .85, .2, [RED, TEAL, GOLD, VIO][i >> 1]); for (const e of [0, 1]) s.sign(0, .05, e ? -.12 : .12, ['A', 'B', 'C', 'Đ'][i >> 1], { w: .75, h: .75, bg: 'none', fg: '#ffffff', board: false, ry: e * PI }); }); else q.at(x, -l - .15, z, a + PI / 2, s => { const c = ['#ffffff', PINK, SKY, '#ffe08a'][i >> 1]; s.cone(0, 0, -.3, .16, .8, c, { seg: 4, rx: PI / 2 }); s.cone(0, .02, .42, .1, .3, c, { seg: 4, rx: .7 }); for (const e of [-1, 1]) s.box(e * .42, .12, 0, .8, .03, .42, c, { rz: e * .45, ry: e * .3 }); }); } }, (g, t) => { g.rotation.y = t * .28; g.position.y = 8.7 + Math.sin(t * .9) * .08; });
    // 6. bác gấu ngủ gật trên ghế bập bênh
    p.part(9.9, 0, 1.7, q => thrift(q).at(0, 0, 0, -.45, b => {
      const F = '#9a6a44'; for (const e of [-1, 1]) { for (let i = 0; i < 3; i++) b.box(e * .72, .05 + Math.abs(i - 1) * .1, -.66 + i * .66, .12, .12, .72, DARK, { rx: (1 - i) * .3 }); leg(b, e * .72, .15, .5, .65); leg(b, e * .72, .15, -.5, 1.2); b.box(e * .75, 1.12, .05, .2, .1, 1.3, WOOD); } b.box(0, .72, 0, 1.5, .12, 1.3, WOOD); b.box(0, .8, -.6, 1.5, 1.75, .12, WOOD, { rx: -.16 });
      b.ball(0, 1.32, -.08, .68, '#4f8fb8', { seg: 8, sy: 1.05 }); b.ball(0, 2.2, .06, .54, F, { seg: 10 }); b.ball(0, 2.06, .5, .23, '#f3d3a8', { seg: 6, sy: .8 }); gem(b, 0, 2.14, .7, .1, INK); for (const e of [-1, 1]) { b.ball(e * .4, 2.6, -.02, .17, F, { seg: 5 }); b.box(e * .22, 2.27, .54, .17, .04, .05, INK, { rz: e * .15 }); b.ball(e * .6, 1.35, .3, .2, '#4f8fb8', { seg: 5, sz: 1.7 }); gem(b, e * .42, 1.2, .62, .2, F); b.ball(e * .3, .32, .98, .19, F, { seg: 5 }); }
      b.box(0, .48, .52, 1.3, .55, .62, GOLD); b.box(0, .62, .845, 1.2, .1, .03, RED); b.at(0, 1.32, .66, 0, o => { for (const e of [-1, 1]) { o.box(e * .27, 0, 0, .52, .06, .66, TEAL, { rz: e * .35, rx: .5 }); o.box(e * .26, .06, 0, .44, .04, .56, CREAM, { rz: e * .35, rx: .5 }); } });
    }), (g, t) => { g.rotation.x = Math.sin(t * 1.4) * .075; });
    reset();
  }

  // trả đồ trong phòng về như lúc chưa chơi (mỗi lần bé bước vào)
  function putFly(i) { const g = S.q.parts[FLY + i].g; if (!g) return; const a = S.inn ? SLOT[S.slot[i]] : PILE(i); g.position.set(a.x + (S.inn ? 0 : .49), a.y, S.inn ? SZ : -7.25); g.rotation.set(0, 0, S.inn ? 0 : PI / 2); g.scale.setScalar(1); }
  function face() { const w = S.q.parts[WORM]; if (!w.g) return; w.q.parts[0].g.visible = !S.awake; w.q.parts[1].g.visible = S.awake; w.g.visible = true; w.g.position.set(HOLE[0].x, HOLE[0].y, SZ); }
  function marks() { for (let i = 0; i < 6; i++) if (S.q.parts[MARK + i].g) kid(MARK + i).visible = i < S.marks; }
  function stampHome() { const g = kid(STAMP); g.position.set(12.1, 1.3, -4.45); g.rotation.set(0, 0, 0); g.scale.setScalar(1); g.visible = true; }
  function bookSet(u) { const g = C.rooms.r_library.parts[3].g; g.position.x = -1.6 * (1 - u); S.book.parts[0].g.rotation.z = u * PI; }
  function reset() { S.lad = -4.6; S.slot = [0, 1, 2, 3, 4, 5, 6, 7]; S.inn = false; S.awake = false; S.busyWorm = false; S.marks = 0; }
  const show = () => { for (let i = 0; i < 8; i++) putFly(i); face(); marks(); stampHome(); bookSet(0); };

  // ---------- dụng cụ khi chơi
  const X = v => C.in.x + v, Z = v => C.in.z + v;
  // cầm hình của bé: h.on thì bé đứng theo h (x, y, z trong phòng). Tự trả lại khi xong hoặc thoát
  function doll(m) {
    const r = C.hero.a.root, s0 = r.scale.x, h = { on: false, x: 0, y: 0, z: 0, yaw: PI, s: 1, rx: 0 }, f = () => { if (!h.on) return; r.position.set(X(h.x), .14 + h.y, Z(h.z)); r.rotation.y = h.yaw; r.rotation.x = h.rx; r.scale.setScalar(s0 * h.s); };
    C.W.ticks.add(f); m.clean(() => { C.W.ticks.delete(f); r.scale.setScalar(s0); r.rotation.x = 0; C.player.anim = 'idle'; C.pal.anim = null; });
    h.take = () => { h.x = C.player.x - C.in.x; h.z = C.player.z - C.in.z; h.y = 0; h.yaw = C.player.yaw; h.s = 1; h.on = true; };
    h.hop = (x, y, z, ms, arc = 1.2, s = h.s) => { const a = { ...h }; if (Math.hypot(x - a.x, z - a.z) > .3) h.yaw = Math.atan2(x - a.x, z - a.z); return m.tween(ms, u => { h.x = a.x + (x - a.x) * u; h.y = a.y + (y - a.y) * u + Math.sin(u * PI) * arc; h.z = a.z + (z - a.z) * u; h.s = a.s + (s - a.s) * u; }); };
    h.along = async (pts, ms) => { C.player.anim = 'walk'; const all = [[h.x, h.y, h.z], ...pts], d = all.slice(1).map((b, i) => Math.hypot(...b.map((v, k) => v - all[i][k]))), sum = d.reduce((a, b) => a + b, 0); await m.tween(ms, u => { let l = u * sum, i = 0; while (i < d.length - 1 && l > d[i]) l -= d[i++]; const a = all[i], b = all[i + 1], k = Math.min(1, l / (d[i] || 1)); h.x = a[0] + (b[0] - a[0]) * k; h.y = a[1] + (b[1] - a[1]) * k; h.z = a[2] + (b[2] - a[2]) * k; h.yaw = Math.atan2(b[0] - a[0], b[2] - a[2]); }); C.player.anim = 'idle'; };
    return h;
  }
  // m.tween của khung còn gọi hàm vẽ thêm một lần sau khi bé đã thoát và mọi thứ đã dọn: chặn lại để không làm lệch đồ vừa trả về chỗ
  const safe = run => m => { let dead = false; m.clean(() => { dead = true; S.song++; }); return run(Object.assign(Object.create(m), { tween: (ms, f) => m.tween(ms, u => { if (!dead) f(u); }) })); };
  const loop = (m, f) => { const t0 = C.now, k = t => f(t - t0, t); C.W.ticks.add(k); m.clean(() => C.W.ticks.delete(k)); return () => C.W.ticks.delete(k); };
  const prop = (m, f, x, y, z, o = {}) => { const r = m.prop(f, X(x), y, Z(z), { shadow: false, ...o }); if (o.lit) lit(r.g); return r; };
  // làm tối phòng: k = 1 sáng, 0 đêm
  function dimmer(m) {
    const T = window.THREE, l = C.lights, h0 = l.hemi.intensity, s0 = l.sun.intensity, bg = C.scene.background.clone(), night = new T.Color('#1d2050'); let k = 1; m.clean(() => C.sky({}));
    return (to, ms) => { const a = k; return m.tween(ms, u => { k = a + (to - a) * u; l.hemi.intensity = h0 * (.34 + .66 * k); l.sun.intensity = s0 * k; C.scene.background.copy(night).lerp(bg, k); C.scene.fog.color.copy(C.scene.background); }); };
  }
  const pal = (x, z) => { C.pal.spot = { x: X(x), z: Z(z) }; }, tune = (a, ms = 110, w = 'triangle', v = .16, id = S.song) => a.forEach((f, i) => setTimeout(() => id === S.song && C.on && C.in && G.BK.note(f, .28, w, v), i * ms));
  const boing = u => (u >= 1 ? 1 : 1 + Math.sin(u * 9.4) * (1 - u) * .28 - (1 - u) ** 3);
  function burst(m, x, y, z, n, draw, o = {}) { const a = Array.from({ length: n }, (_, i) => { const r = prop(m, p => draw(p, i), x, y, z, o), t = i / n * 2 * PI + Math.random(); return { r, vx: Math.sin(t) * (1 + Math.random()) * (o.v || 1.6), vy: 2.2 + Math.random() * 2.4, vz: Math.cos(t) * (o.v || 1.6) * .6 + .5 }; }); const t0 = C.now, k = t => { const u = t - t0; a.forEach(b => { b.r.g.position.set(X(x) + b.vx * u, y + .14 + b.vy * u - 2.6 * u * u, Z(z) + b.vz * u); b.r.g.rotation.y = u * 4; b.r.g.scale.setScalar(Math.max(.01, 1 - u / 1.7)); }); if (u > 1.7) { C.W.ticks.delete(k); a.forEach(b => b.r.remove()); } }; C.W.ticks.add(k); m.clean(() => C.W.ticks.delete(k)); }

  // ---------- 1. SÁCH NỔI: bìa mở, cảnh dựng lên từ trang, bé nhỏ xíu nhảy vào chơi
  const flag = (p, x, y, c) => { p.box(x, y, 0, .05, .5, .05, DARK); p.box(x + .2, y + .28, 0, .36, .2, .03, c); };
  const SCENES = [
    { floor: '#ff9fc0', floor2: '#ffc4d8', tune: [523, 659, 784, 1047], say: ['Lâu đài mọc lên từ trang sách kìa!', 'Look! A big castle!'],
      up: [[-.9, p => { for (const [x, h, c] of [[-2.2, 2, SKY], [2.2, 2, SKY], [-1, 2.9, PINK], [1, 2.9, PINK]]) { p.cyl(x, 0, 0, .42, h, '#fff1dc', { seg: 9 }); p.cyl(x, h, 0, .52, .16, GOLD, { seg: 9 }); p.cone(x, h + .16, 0, .56, 1, c, { seg: 9 }); flag(p, x, h + 1.05, RED); p.box(x, h - .8, .4, .2, .42, .08, VIO); } p.box(0, 0, -.1, 4.4, 1.5, .4, '#ffe2bd'); for (let i = 0; i < 7; i++) p.box(-1.95 + i * .65, 1.5, -.1, .36, .26, .4, '#ffe2bd'); p.box(0, 0, .13, 1.1, 1.05, .08, DARK); p.cyl(0, 1.05, .09, .55, .08, DARK, { seg: 12, rx: PI / 2 }); for (const x of [-1.5, 1.5]) p.ball(x, .95, .12, .16, SKY, { seg: 7, sz: .3 }); }],
        [.35, p => { for (const x of [-2.5, -1.9, 1.9, 2.5]) p.cone(x, 0, 0, .32, .95, GREEN, { seg: 6 }); for (const x of [-1.4, 1.4]) { p.ball(x, .22, 0, .3, '#6cc95a', { seg: 7 }); p.ball(x, .45, .12, .09, PINK, { seg: 5 }); } }]],
      extra(m) { const d = prop(m, p => { p.ball(0, 0, 0, .38, '#7ed0a0', { seg: 9, sz: 1.5 }); p.ball(0, .28, .72, .28, '#7ed0a0', { seg: 9 }); p.ball(0, .2, .98, .15, '#bfeccf', { seg: 7 }); for (const e of [-1, 1]) { p.ball(e * .13, .4, .92, .06, INK, { seg: 5 }); p.cone(e * .14, .5, .6, .06, .22, GOLD, { seg: 5 }); } p.cone(0, -.02, -.5, .22, .9, '#7ed0a0', { seg: 6, rx: -PI / 2 }); for (const e of [-1, 1]) p.part(e * .3, .15, 0, w => w.box(e * .5, 0, 0, 1, .05, .6, PINK, { ry: e * .3 }), (g, t) => { g.rotation.z = e * Math.sin(t * 9) * .6; }); }, 0, 4, 0); loop(m, t => { const a = t * 1.5; d.g.position.set(X(Math.sin(a) * 3.6), 3.7 + Math.sin(t * 2) * .4, Z(PG.z + Math.cos(a) * 2.4)); d.g.rotation.y = a + PI / 2; }); return d; } },          // rồng con hiền
    { floor: '#3aa6df', floor2: '#7fd3f5', tune: [392, 494, 587, 784], say: ['Biển xanh ùa ra, có cá voi kìa!', 'Look! A happy whale!'],
      up: [[-1.1, p => { p.part(0, 0, 0, q => { for (let i = 0; i < 7; i++) q.ball(-2.7 + i * .9, .2, 0, .55, '#2f8fd0', { seg: 8, sz: .25 }); }, (g, t) => { g.position.x = Math.sin(t * 1.6) * .22; }); p.ball(2.3, 2.6, -.2, .5, '#ffd84d', { seg: 10, sz: .3 }); for (const x of [-2, 1]) { p.ball(x, 2.7, -.1, .32, '#fff', { seg: 7, sz: .4 }); p.ball(x + .35, 2.6, -.1, .25, '#fff', { seg: 7, sz: .4 }); } }],
        [-.45, p => p.part(-1, .5, 0, q => { q.ball(0, .3, 0, .85, '#5b7fd6', { seg: 12, sy: .75, sz: .6 }); q.ball(.05, .08, .1, .74, '#dfeaff', { seg: 10, sy: .55, sz: .58 }); q.ball(-.42, .42, .46, .08, INK, { seg: 6 }); q.cone(.6, .4, 0, .3, .8, '#5b7fd6', { seg: 6, rz: -1 }); for (const e of [-1, 1]) q.ball(1.3, .95, e * .2, .26, '#5b7fd6', { seg: 6, sy: .35 }); for (let i = 0; i < 5; i++) q.ball((i - 2) * .16, 1.15 + (i % 2) * .2 + .12 * (2 - Math.abs(i - 2)), 0, .1, '#e8f8ff', { seg: 5 }); }, (g, t) => { g.position.y = .35 + Math.sin(t * 2.4) * .3; g.rotation.z = Math.sin(t * 2.4 + 1) * .16; })],
        [.2, p => { p.part(1.3, .3, 0, q => { q.soft(0, 0, 0, 1.3, .4, .5, RED, { b: .12 }); q.box(0, .4, 0, .07, 1.3, .07, DARK); q.box(.32, .6, 0, .55, .85, .04, CREAM); q.box(-.24, .7, 0, .4, .6, .04, GOLD); }, (g, t) => { g.rotation.z = Math.sin(t * 2) * .14; g.position.x = 1.3 + Math.sin(t * .8) * .5; }); p.part(0, 0, .25, q => { for (let i = 0; i < 8; i++) q.ball(-2.8 + i * .8, .1, 0, .46, '#6cc8f2', { seg: 8, sz: .25 }); }, (g, t) => { g.position.x = -Math.sin(t * 1.9) * .24; }); }]],
      extra(m) { const f = Array.from({ length: 6 }, (_, i) => prop(m, p => p.at(0, 0, 0, 0, q => shape(q, 4, .95, [RED, GOLD, PINK, VIO, '#ff9f43', GREEN][i])), 0, -2, 0)); loop(m, t => f.forEach((r, i) => { const u = (t * .55 + i / 6) % 1, d = i % 2 ? 1 : -1, x = (i % 3 - 1) * 4.6; r.g.position.set(X(x + (u - .5) * 2.4 * d), -.7 + Math.sin(u * PI) * 3, Z(.9 + (i % 2) * 1.6 - (i % 3 === 1 ? -1.4 : 0))); r.g.rotation.set(0, d > 0 ? PI : 0, (u - .5) * 2 * (d > 0 ? 1 : 1)); })); return f[0]; } },
    { floor: '#7fcf6b', floor2: '#b7e59a', tune: [440, 554, 659, 880], say: ['Khu rừng mọc lên, đầy bươm bướm!', 'Wow! So many butterflies!'],
      up: [[-1.1, p => { for (const [x, s] of [[-2.4, 1.2], [-1.2, .95], [0, 1.25], [1.3, 1], [2.4, 1.2]]) { p.cyl(x, 0, 0, .14, .7 * s, '#8a5a34', { seg: 5 }); for (let i = 0; i < 3; i++) p.cone(x, (.5 + i * .6) * s, 0, (.75 - i * .16) * s, .95 * s, i % 2 ? '#4aa84e' : '#3c9148', { seg: 7 }); } }],
        [-.35, p => { for (const x of [-2, 2]) { p.cyl(x, 0, 0, .13, .8, '#8a5a34', { seg: 5 }); p.ball(x, 1.15, 0, .6, '#6cc95a', { seg: 8 }); for (let i = 0; i < 3; i++) p.ball(x - .3 + i * .3, 1.1 + (i % 2) * .3, .52, .09, '#ff5d5d', { seg: 5 }); } p.ball(-.2, .5, 0, .42, '#b9793f', { seg: 8, sz: 1 }); p.ball(-.2, 1.02, .1, .32, '#b9793f', { seg: 9 }); p.ball(-.2, .94, .38, .14, '#f3d3a8', { seg: 6 }); p.ball(-.2, 1, .51, .05, INK, { seg: 5 }); for (const e of [-1, 1]) { p.ball(-.2 + e * .12, 1.1, .38, .045, INK, { seg: 5 }); p.ball(-.2 + e * .25, 1.28, .08, .12, '#b9793f', { seg: 6 }); } }],
        [.35, p => { for (const [x, c] of [[-2.6, RED], [-1.5, GOLD], [1.4, RED], [2.5, VIO]]) { p.cyl(x, 0, 0, .1, .3, CREAM, { seg: 6 }); p.ball(x, .3, 0, .28, c, { seg: 8, sy: .6 }); p.ball(x + .06, .43, .14, .05, '#fff', { seg: 5 }); } }]],
      extra(m) { const f = Array.from({ length: 9 }, (_, i) => prop(m, p => { p.ball(0, 0, 0, .06, INK, { seg: 5, sz: 3 }); for (const e of [-1, 1]) p.part(0, 0, 0, w => { w.ball(e * .27, 0, .1, .25, [PINK, GOLD, SKY, '#ff9f43', VIO][i % 5], { seg: 7, sy: .12 }); w.ball(e * .2, 0, -.16, .17, CREAM, { seg: 6, sy: .12 }); }, (g, t) => { g.rotation.z = e * (Math.sin(t * 13 + i) * .7 + .3); }); }, 0, 0, 0, { s: 1.25 })); loop(m, t => f.forEach((r, i) => { const o = Math.min(1, t / 2.2), a = t * (.6 + (i % 3) * .15) + i * .7, R = (1 + (i % 4) * 1.35) * o; r.g.position.set(X(Math.sin(a) * R * 1.3), 1 + o * (1 + (i % 3) * .75) + Math.sin(t * 3 + i) * .25, Z(PG.z + 1 + Math.cos(a) * R * .75)); r.g.rotation.y = a + PI / 2; r.g.rotation.x = -.2; })); return f[0]; } },
    { floor: '#3a3476', floor2: '#5a52a8', dark: .5, tune: [330, 494, 659, 988], say: ['Tên lửa bay vèo vèo kìa!', 'Whoosh! A flying rocket!'],
      up: [[-1.1, p => { p.ball(-2, 1.7, 0, .75, '#ff9f6b', { seg: 11 }); p.ring(-2, 1.7, 0, 1.12, .1, '#ffe08a', { seg: 18, rx: PI / 2 - .35 }); p.ball(2.1, 1.9, 0, .55, '#7fd3f5', { seg: 10 }); p.ball(2.25, 2.1, .4, .2, '#6cc95a', { seg: 6 }); p.ball(1.95, 1.75, .45, .18, '#6cc95a', { seg: 6 }); for (const [x, h] of [[-2, 1], [2.1, 1.4]]) p.box(x, 0, 0, .06, h, .06, CREAM); }],
        [-.2, p => { p.ball(0, -.55, 0, 1.7, '#d8d4e6', { seg: 12, sy: .5, sz: .5 }); for (const [x, y] of [[-.7, .15], [.2, .26], [.9, .08]]) p.ball(x, y, .55, .17, '#b5afca', { seg: 7, sz: .3 }); for (const [x, y] of [[-2.7, .7], [-1.1, 2.6], [1, 2.7], [2.7, .9]]) p.at(x, y, 0, 0, q => shape(q, 0, .5)); }]],
      extra(m) { const r = prop(m, p => p.at(0, 0, 0, 0, q => { q.cyl(0, 0, 0, .34, 1.1, '#ffffff', { seg: 9, r2: .3 }); q.cone(0, 1.1, 0, .3, .55, RED, { seg: 9 }); q.ball(0, .75, .27, .14, SKY, { seg: 7 }); for (let i = 0; i < 3; i++) q.box(Math.sin(i * 2.1) * .4, -.05, Math.cos(i * 2.1) * .4, .1, .5, .34, RED, { ry: i * 2.1 }); q.part(0, 0, 0, f => { f.cone(0, 0, 0, .24, -.8, '#ff8a3d', { seg: 7 }); f.cone(0, 0, 0, .14, -.5, '#ffe58a', { seg: 6 }); }, (g, t) => { g.scale.y = 1 + Math.sin(t * 22) * .25; }); }), 0, -3, 0, { lit: true }), V = new window.THREE.Vector3(), O = new window.THREE.Vector3(), UP = new window.THREE.Vector3(0, 1, 0); loop(m, t => { const a = Math.max(0, t - 1) * 1.5, o = Math.min(1, t / 1.6), R = Math.min(1, a / 1.5); V.set(X(Math.sin(a) * 4 * R), .9 + o * 2.6 + Math.sin(a * 1.7) * .7, Z(PG.z - .1 + (1 - Math.cos(a)) * 1.5 * R)); O.subVectors(V, r.g.position); if (O.lengthSq() > 1e-5 && O.lengthSq() < 9) r.g.quaternion.setFromUnitVectors(UP, O.normalize()); r.g.position.copy(V); }); return r; } },
  ];
  async function runBook(m) {
    m.freeze(true); const s = SCENES[pick('sach', 4)], h = doll(m), dim = dimmer(m); m.clean(() => bookSet(0)); pal(-3.9, 1.6);
    m.shot({ x: X(0), z: Z(-1.4), y: 1.8, yaw: 0, dist: 11, pitch: .4 }); await m.walk(X(.6), Z(1)); C.player.yaw = PI; h.take();
    const say = m.say(L('Con mở quyển sách khổng lồ nào!', 'Open the giant book!')); say.catch(() => {});
    await h.hop(.6, 0, .75, 260, .5); G.sfx('tap'); tune([196, 247, 294, 392], 160, 'sine'); C.player.anim = 'carry'; m.nap(350).then(() => h.hop(2.7, 0, .7, 500, .8)).then(() => { h.yaw = PI + .7; }).catch(() => {}); await m.tween(1000, bookSet); C.player.anim = 'idle'; await say; G.sfx('star'); tune(s.tune);
    // nền phòng đổi theo cảnh, từng lớp giấy dựng đứng lên
    const fl = prop(m, p => { rug(p, 0, 0, 8.4, s.floor, .05, 32); rug(p, 0, 0, 7.6, s.floor2, .07, 32); rug(p, 0, 0, 6.4, s.floor, .09, 32); }, 0, .13, -1.6); fl.g.scale.set(.01, 1, .01);
    if (s.dark) dim(s.dark, 900).catch(() => {});
    const lay = s.up.map(([z, f]) => { const r = prop(m, f, 0, PG.y, PG.z + z, { lit: !!s.dark }); r.g.rotation.x = -PI / 2; r.g.visible = false; return r; });
    const line = m.say(L(...s.say)); line.catch(() => {});
    const ex = []; m.nap(450).then(() => s.extra(Object.assign(Object.create(m), { prop: (...a) => { const o = m.prop(...a); ex.push([o.g, o.g.scale.x]); return o; } }))).catch(() => {});
    await Promise.all([m.tween(1300, u => fl.g.scale.set(.01 + u, 1, .01 + u)), ...lay.map((r, i) => m.nap(i * 260).then(() => { r.g.visible = true; G.sfx('pop'); return m.tween(800, u => { r.g.rotation.x = -PI / 2 * (1 - boing(u)); }); }))]);
    await h.hop(1.1, PG.y, -1.05, 750, 1.6, .5); h.yaw = -.2; G.sfx('pop'); m.shot({ x: X(.1), z: Z(-2.2), y: 2.3, yaw: .1, dist: 9, pitch: .27 }); C.player.anim = 'cheer'; await line; await m.nap(1700);
    await h.hop(-.9, PG.y, -.95, 520, .9); h.yaw = .3; tune([...s.tune].reverse(), 90, 'sine'); burst(m, 0, 2.6, PG.z + 1, 7, (p, i) => shape(p, i % 3 ? 0 : 1, .6), { lit: true }); C.player.anim = 'cheer'; await m.nap(2200); C.player.anim = 'idle';
    // nhảy ra, sách gập lại
    m.shot({ x: X(0), z: Z(-1.4), y: 1.8, yaw: 0, dist: 11, pitch: .4 }); await h.hop(.6, 0, 1.1, 650, 1.6, 1); if (s.dark) dim(1, 700).catch(() => {});
    h.yaw = PI; G.sfx('pop'); await m.tween(600, u => { lay.forEach(r => { r.g.rotation.x = -PI / 2 * u; r.g.scale.y = 1 - u * .9; }); fl.g.scale.set(1.01 - u, 1, 1.01 - u); ex.forEach(([g, k]) => g.scale.setScalar(k * (1.001 - u))); }); lay.forEach(r => { r.g.visible = false; }); ex.forEach(([g]) => { g.visible = false; }); C.player.anim = 'wave'; await m.tween(700, u => bookSet(1 - u)); G.BK.note(196, .3, 'sine', .25, 110); C.player.anim = 'idle'; h.on = false;
  }

  // ---------- 2. GÁC XÉP: bé leo cầu thang, ghé mắt vào kính, phòng tối và đầy sao
  const STAIR = [[-12, 0, .4], [-12, DECK, -4.9], [-11.7, DECK, -5.75], [-7.35, DECK, -5.62]];
  async function runLoft(m) {
    m.freeze(true); const h = doll(m), dim = dimmer(m), v = pick('gac', 3); pal(-9, 1.7); m.shot({ x: X(-9.4), z: Z(-4), y: 3.4, yaw: .18, dist: 12, pitch: .32 }); await m.walk(X(-12), Z(1.1)); h.take(); const say = m.say(L('Mình leo lên gác ngắm sao nhé!', 'Up we go! Star time!')); say.catch(() => {});
    [262, 294, 330, 349, 392, 440, 494, 523].forEach((f, i) => { m.nap(i * 230).then(() => G.BK.note(f, .18, 'triangle', .16)).catch(() => {}); });
    m.nap(1500).then(() => m.shot({ x: X(-8.8), z: Z(-6), y: 4.9, yaw: .3, dist: 8, pitch: .22 })).catch(() => {}); await h.along(STAIR, 3000); h.yaw = -2.55; h.rx = -.12; C.player.anim = 'hold'; await say; await m.nap(350); C.player.anim = 'idle'; h.rx = .16;
    m.shot({ x: X(-2.8), z: Z(-2.2), y: 3.9, yaw: 0, dist: 17, pitch: .24 }); await dim(0, 1300);
    // sao khắp phòng, hai lớp nháy so le; chừa chỗ mặt kính để bé đếm đúng bảy ngôi sao
    const st = [0, 1].map(k => prop(m, p => { for (let i = 0; i < 46; i++) { const a = i * 2.4 + k, r = 3 + ((i * 37) % 100) / 10, x = Math.sin(a) * Math.min(12.2, r), y = 1.3 + ((i * 53 + k * 31) % 90) / 13, z = -3 + Math.cos(a) * r * .55, d = 15.9 / (14.3 - z); if (Math.hypot(-2.8 + (x + 2.8) * d - .9, 7.94 + (y - 7.94) * d - 4.55) < 3.9) continue; p.box(x, y, z, .1 + (i % 4) * .045, .1 + (i % 4) * .045, .1 + (i % 4) * .045, ['#ffffff', '#fff2a0', '#bfe8ff'][i % 3], { rx: .8, rz: .8, flat: 1 }); } }, 0, 0, 0, { lit: true })); st.forEach(r => { r.g.visible = false; });
    m.nap(150).then(() => { st[0].g.visible = true; G.sfx('star'); return m.nap(300); }).then(() => { st[1].g.visible = true; G.sfx('star'); }).catch(() => {});
    loop(m, t => st.forEach((r, i) => { r.g.position.y = .14 + Math.sin(t * .8 + i * 2) * .12; r.g.position.x = X(Math.sin(t * .35 + i * PI) * .3); }));
    // sao băng
    let night = true; const sb = prop(m, p => { p.ball(0, 0, 0, .2, '#fffbd6', { seg: 7, flat: 1 }); p.cone(-.05, 0, 0, .16, 3, '#ffe58a', { seg: 5, rz: PI / 2 + .35, flat: 1 }); }, 0, -5, 0, { lit: true }); loop(m, t => { const u = (t % 2.3) / 1.1, k = Math.floor(t / 2.3); sb.g.visible = night && u < 1; sb.g.position.set(X(-6 + (k % 3) * 2.5 + u * 11), 8.6 - (k % 2) * .8 - u * 4, Z(-5.6)); });
    // thứ nhìn thấy trong kính, hiện thật to giữa phòng, trên nền tròn xanh đêm như nhìn qua ống kính
    const eyeG = prop(m, p => { coin(p, 0, 0, 0, 3.15, '#20265f', { seg: 36 }); hoop(p, 0, 0, .02, 3.2, .14, GOLD, { seg: 36 }); }, .9, 4.55, -1.6, { lit: true }); eyeG.g.scale.setScalar(.01);
    const big = prop(m, p => {
      if (v === 0) { p.ball(0, 0, 0, 1.75, '#fff1c4', { seg: 22, flat: 1 }); for (const [a, b, r] of [[-.35, .35, .38], [.4, .1, .28], [-.1, -.35, .3], [.15, .62, .2], [-.72, -.12, .2], [.55, -.45, .22]]) { const z = Math.sqrt(1 - a * a - b * b); p.ball(a * 1.7, b * 1.7, z * 1.7, r, '#e3cc93', { seg: 9, sz: .5, flat: 1 }); p.ball(a * 1.74, b * 1.74, z * 1.74 + .06, r * .7, '#d2b87b', { seg: 8, sz: .5, flat: 1 }); } }
      if (v === 1) { p.ball(0, 0, 0, 1.25, '#f7cf86', { seg: 20, flat: 1 }); for (const y of [-.45, .05, .5]) p.cyl(0, y - .1, 0, Math.sqrt(1.6 - y * y), .2, '#e8a95c', { seg: 20, flat: 1 }); for (const [r, c] of [[1.75, '#ffe9b8'], [2.05, '#d9a86a'], [2.35, '#fff3d0']]) p.ring(0, 0, 0, r, .1, c, { seg: 34, rx: PI / 2, flat: 1 }); }
      if (v === 2) { const s = [[-2.35, .5], [-1.45, 1], [-.55, .7], [.35, .3], [.57, -.9], [2, -1], [2.3, .4]]; s.forEach(([x, y]) => { p.at(x, y, .1, 0, q => shape(q, 0, .95, '#fff2a0')); }); const line = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); p.box((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - .035, 0, l, .07, .05, '#8fd3ff', { rz: Math.atan2(b[1] - a[1], b[0] - a[0]), flat: 1 }); }; for (let i = 0; i < 6; i++) line(s[i], s[i + 1]); line(s[6], s[3]); }
    }, .32, 5.08, .9, { lit: true }); big.g.scale.setScalar(.01); G.sfx('win'); loop(m, t => { if (v === 1) big.g.rotation.set(.35, 0, .3 + Math.sin(t) * .08); else big.g.rotation.y = Math.sin(t * .8) * .22; });
    await m.tween(1000, u => { eyeG.g.scale.setScalar(.01 + Math.min(1, u * 1.6)); big.g.scale.setScalar(.01 + boing(u) * .84); }); await m.say(L(...[['Mặt Trăng kìa! Có nhiều hố tròn quá!', 'I see the Moon!'], ['Sao Thổ có vành đai đẹp quá!', 'Saturn has pretty rings!'], ['Bảy ngôi sao xếp thành cái gáo!', 'Seven stars make a spoon!']][v])); h.yaw = .7; h.rx = 0; C.player.anim = 'cheer'; tune([523, 659, 784, 1047, 1319], 150, 'sine'); await m.nap(2300); C.player.anim = 'idle';
    await m.tween(600, u => { big.g.scale.setScalar(.85 - u * .84); eyeG.g.scale.setScalar(1.01 - u); }); big.g.visible = eyeG.g.visible = false; st.forEach(r => { r.g.visible = false; }); night = false; await dim(1, 800);
    m.shot({ x: X(-9.4), z: Z(-3.4), y: 3, yaw: .18, dist: 12, pitch: .32 }); await h.along([[-11.7, DECK, -5.75], [-12, DECK, -4.9], [-12, 0, .4], [-11.7, 0, 1.4]], 2300); C.player.x = X(-11.7); C.player.z = Z(1.4); C.player.yaw = .8; h.on = false; G.sfx('pop');
  }

  // ---------- 3. THANG TRƯỢT: bé bám thang lướt dọc kệ, sách bay về chỗ. Lần sau sách rủ nhau bay ra múa rồi đổi chỗ
  async function runLadder(m) {
    m.freeze(true); const h = doll(m), P = C.player, a = S.lad, b = a < -1 ? 2.3 : -4.6, side = b > a ? 1 : -1, first = !S.inn, old = S.slot.slice(), fly = [0, 1, 2, 3, 4, 5, 6, 7].map(i => kid(FLY + i));
    m.clean(() => { for (let i = 0; i < 8; i++) putFly(i); }); pal(4.6, -5.4); m.shot({ x: X(a + side * 1.6), z: Z(-7), y: 2.9, yaw: -side * .2, dist: 9.5, pitch: .22 }); await m.walk(X(a), Z(-6.1)); h.take(); h.yaw = PI; const say = m.say(L('Bám chắc nhé, thang trượt đây!', 'Hold on! Here we slide!')); say.catch(() => {});
    P.anim = 'walk'; [0, 1, 2].forEach(i => m.nap(i * 220).then(() => G.BK.note(330 + i * 60, .12, 'triangle', .16)).catch(() => {})); await h.hop(a, 1.66, -6.86, 800, 0); P.anim = 'wave'; h.yaw = side * 1.05; await say;
    const t0 = fly.map(g => ({ x: g.position.x, y: g.position.y, z: g.position.z, r: g.rotation.z })), turn = 1 + rnd(7), next = first ? old : old.map((_, i) => old[(i + turn) % 8]);
    let hit = -1; const ord = [0, 1, 2, 3, 4, 5, 6, 7].sort((i, j) => side * (SLOT[next[i]].x - SLOT[next[j]].x));
    const slide = m.tween(4200, u => { S.lad = a + (b - a) * u; h.x = S.lad; m.shot({ x: X(S.lad + side * .8), z: Z(-7), y: 3.1, yaw: -side * .2, dist: 9.5, pitch: .22 }); ord.forEach((i, n) => {
      const g = fly[i], s0 = first ? n * .07 : 0, k = Math.max(0, Math.min(1, (u - s0) / (first ? .5 : .55 + n * .06))), f = t0[i], e = SLOT[next[i]]; if (k <= 0) return; const q = Math.sin(k * PI), w = k * 7 + n * .8;
      g.position.set(f.x + (e.x - f.x) * k + Math.sin(w) * q * (first ? .5 : 1.3), f.y + (e.y - f.y) * k + q * (first ? .9 : .4) + Math.cos(w) * q * (first ? .2 : .8), (first ? f.z + (SZ - f.z) * k : SZ) + q * (first ? 2.4 : 2.3)); g.rotation.z = f.r * (1 - k) + Math.sin(w * 2) * q * .35; g.rotation.y = q * Math.sin(w) * 1.2;
      if (k >= 1 && n > hit) { hit = n; G.BK.note([392, 440, 494, 523, 587, 659, 740, 784][n], .22, 'triangle', .18); }
    }); });
    await slide; S.inn = true; S.slot = next; for (let i = 0; i < 8; i++) putFly(i); G.sfx('star'); burst(m, b, 4, -6.8, 6, (p, i) => shape(p, 0, .45, [GOLD, PINK, SKY][i % 3])); P.anim = 'cheer'; await m.say(L('Sách về hết chỗ của mình rồi!', 'All the books are home!')); await m.nap(500);
    P.anim = 'idle'; h.yaw = PI; await h.hop(b, 0, -5.9, 550, .7); P.x = X(b); P.z = Z(-5.9); P.yaw = 0; h.on = false; G.sfx('pop');
  }

  // ---------- 4. QUẦY: bé nhấc con dấu to, nhảy lên và ịn xuống trang sách. Dấu cuối bay lên bảng, ở lại đó
  async function runStamp(m) {
    m.freeze(true); const h = doll(m), P = C.player, g = kid(STAMP), kx = 8.7, bx = 10.6, bz = -4.3, by = 1.2; m.clean(stampHome); pal(6.7, -3.1); m.shot({ x: X(9.7), z: Z(-3.9), y: 1.9, yaw: -.42, dist: 7, pitch: .5 }); await m.walk(X(kx), Z(-2.75)); h.take(); h.yaw = PI;
    const n = 3, full = S.marks >= 6 ? 0 : S.marks, end = full % 5, ks = [(end + 1 + rnd(2)) % 5, (end + 3 + rnd(2)) % 5, end], say = m.say(L('Con đóng dấu cho bạn mượn sách nhé!', 'Stamp, stamp, stamp!')); say.catch(() => {});
    if (S.marks >= 6) { S.marks = 0; marks(); }
    const up = () => ({ x: h.x, y: h.y + 2.35, z: h.z - .1 }), to = async (ms, f, arc, s) => { const a = g.position.clone(), s0 = g.scale.x; await m.tween(ms, u => { const t = f(); g.position.set(a.x + (t.x - a.x) * u, a.y + (t.y - a.y) * u + Math.sin(u * PI) * arc, a.z + (t.z - a.z) * u); g.scale.setScalar(s0 + (s - s0) * u); }); };
    P.anim = 'hold'; await to(600, up, .5, 1.5); G.sfx('pop'); let last = null;
    for (let i = 0; i < n; i++) {
      const c = [SKY, GREEN, VIO][i], b = prop(m, p => { p.box(0, 0, 0, 1.7, .06, 1.15, c); for (const e of [-1, 1]) p.box(e * .4, .06, 0, .76, .08, 1.02, CREAM); for (let k = 0; k < 3; k++) lite(p, '2', -.4, .145, -.28 + k * .24, .5, .01, .08, '#cbbd9e'); }, bx + 3, by, bz); await b.move(X(bx), by, Z(bz), 380, .5);
      const y = Promise.all([h.hop(kx, 0, -2.75, 460, 1), m.tween(230, u => { const a = up(); g.position.set(a.x, a.y, a.z); })]); y.catch(() => {}); await m.nap(230); await to(170, () => ({ x: bx + .35, y: by + .3, z: bz }), 0, 1.5); g.scale.y = .9; G.BK.note(150, .25, 'square', .16, 60); G.sfx('tap');
      const mk = prop(m, p => tilt(p, 0, 0, 0, -PI / 2, q => shape(q, ks[i], .8)), bx + .35, by + .17, bz); burst(m, bx + .3, by + .3, bz, 5, p => shape(p, ks[i], .3), { v: 1.2 }); G.BK.note([523, 659, 784][i], .3, 'triangle', .2); await y; g.scale.setScalar(1.5); await to(260, up, 0, 1.5); await m.nap(180);
      if (i < n - 1) await Promise.all([m.tween(520, u => { b.g.scale.setScalar(1 - u * .5); mk.g.scale.setScalar(1 - u * .5); }), b.move(X(7.1), 1.55, Z(.3), 520, 1.6), mk.move(X(7.28), 1.64, Z(.3), 520, 1.6)]).then(() => { b.remove(); mk.remove(); }); else last = [b, mk];
    }
    await say; await to(420, () => ({ x: 12.1, y: 1.3, z: -4.45 }), .6, 1); P.anim = 'cheer';
    // hình của dấu cuối bay lên bảng trên tường
    m.shot({ x: X(10.9), z: Z(-3.8), y: 2.7, yaw: -.75, dist: 8.5, pitch: .3 }); const r = prop(m, p => p.at(0, 0, 0, -PI / 2, q => shape(q, end, .72)), bx + .35, by + .4, bz); G.sfx('star'); const ty = 2.86 + (full > 2 ? 0 : 1.08), tz = -5.1 + (full % 3) * 1.1; h.yaw = 1.6; await Promise.all([r.move(X(12.74), ty - .14, Z(tz), 1000, 1.4), m.tween(1000, u => { r.g.rotation.y = u * PI * 2; r.g.scale.setScalar(1 + Math.sin(u * PI) * 1.3); })]); r.remove(); S.marks = full + 1; marks(); tune([659, 784, 1047]); burst(m, 12.2, ty, tz, 6, (p, i) => shape(p, i % 2 ? 0 : end, .35)); await m.nap(1300);
    P.anim = 'idle'; await m.tween(300, u => last.forEach(k => k.g.scale.setScalar(1.001 - u))); P.x = X(kx); P.z = Z(-2.75); P.yaw = 0; h.on = false;
  }

  // ---------- 5. RẠP BÓNG: đèn chiếu, bé giơ tay, bóng con vật hiện trên màn
  const BL = '#3b2748';
  const el = (p, x, y, a, b, rz = 0) => { const T = window.THREE, old = p.M; p.M = old.clone().multiply(new T.Matrix4().makeTranslation(x, y, 0)).multiply(new T.Matrix4().makeRotationZ(rz)).multiply(new T.Matrix4().makeScale(a, b, .02)); p.ball(0, 0, 0, 1, BL, { seg: 14, flat: 1 }); p.M = old; };
  const eye = (p, x, y) => p.ball(x, y, .03, .055, '#ffedb0', { seg: 6, sz: .3, flat: 1 });
  const SHD = [
    { say: ['Bóng con thỏ vẫy tai kìa!', 'A shadow rabbit!'], draw(p) { el(p, 0, .5, .34, .3); el(p, .28, .42, .14, .1); eye(p, .1, .57); el(p, -.36, .02, .5, .36); el(p, -.84, .02, .13, .13); el(p, .02, -.26, .13, .16); el(p, -.45, -.3, .28, .1); for (const [x, k] of [[-.12, .25], [.08, -.1]]) p.part(x, .7, 0, e => el(e, 0, .34, .1, .4), (g, t) => { g.rotation.z = k + Math.sin(t * 7 + x * 9) * .22; }); }, move: t => [Math.sin(t * 1.1) * .95, Math.abs(Math.sin(t * 5)) * .32, Math.cos(t * 1.1) > 0 ? 1 : -1], note: [523, 587, 659, 523] },
    { say: ['Bóng con chim đang vỗ cánh!', 'A shadow bird!'], draw(p) { el(p, 0, .1, .42, .17); el(p, .42, .24, .17, .15); eye(p, .46, .28); p.cone(.55, .22, 0, .08, .24, BL, { seg: 4, rz: -PI / 2, flat: 1 }); el(p, -.5, .06, .24, .08, -.2); for (const e of [0, 1]) p.part(e * .06 - .05, .16, 0, w => { el(w, -.08, .36, .17, .46, .2); el(w, -.24, .5, .12, .34, .5); }, (g, t) => { g.scale.y = Math.sin(t * 8 + e * .5) * (e ? .8 : 1.05) + .1; }); }, move: t => [Math.sin(t * .95) * 1.15, .5 + Math.sin(t * 1.9) * .35, Math.cos(t * .95) > 0 ? 1 : -1], note: [784, 988, 784, 1175] },
    { say: ['Bóng con chó sủa gâu gâu kìa!', 'A shadow dog! Woof!'], draw(p) { el(p, -.1, .3, .5, .38); el(p, .44, .28, .34, .15, -.05); el(p, .76, .34, .08, .08); eye(p, .14, .42); el(p, -.32, -.25, .3, .45); p.part(.14, .14, 0, j => el(j, .28, -.05, .32, .09), (g, t) => { g.rotation.z = -.12 - Math.max(0, Math.sin(t * 6)) * .5; }); p.part(-.28, .6, 0, e => el(e, -.12, -.1, .14, .34, -.35), (g, t) => { g.rotation.z = Math.sin(t * 6) * .16; }); }, move: t => [Math.sin(t * .8) * .7, Math.max(0, Math.sin(t * 6)) * .12, Math.cos(t * .8) > 0 ? 1 : -1], note: [196, 220, 165, 196] },
  ];
  async function runShadow(m) {
    m.freeze(true); const P = C.player, dim = dimmer(m), h = doll(m), a = pick('bong', 3), b = (a + 1 + rnd(2)) % 3, px = -8.75, pz = -4.6; pal(-3.9, -5); m.shot({ x: X(-8), z: Z(-4), y: 1.75, yaw: -.3, dist: 7.6, pitch: .2 }); await m.walk(X(-6.1), Z(-3.4)); h.take(); h.yaw = -2.2; G.sfx('tap');
    await dim(.25, 700); G.BK.note(330, .5, 'sine', .2, 660);
    const mk = (s, dx, sc) => { const r = prop(m, s.draw, px, 1.5, pz, { lit: true }), stop = loop(m, t => { const [x, y, d] = s.move(t); r.g.position.set(X(px + dx() + x * (dx() ? .12 : 1)), 1.08 + y * (1 - Math.abs(dx()) * .7), Z(pz)); r.g.scale.set(d * sc() * r.k, sc() * r.k, 1); if (dx()) r.g.scale.x = (dx() < 0 ? 1 : -1) * sc() * r.k; }); r.k = .01; r.off = () => { stop(); r.remove(); }; return r; };
    let meet = 0; const one = async (s, dx) => { P.anim = 'carry'; const r = mk(s, dx, () => 1 - meet * .22); G.sfx('pop'); await m.tween(500, u => { r.k = .01 + boing(u); }); P.anim = 'wave'; s.note.forEach((f, i) => m.nap(i * 170).then(() => G.BK.note(f, .16, i % 2 ? 'sine' : 'triangle', .2)).catch(() => {})); await m.say(L(...s.say)); await m.nap(1500); return r; };
    const r1 = await one(SHD[a], () => -meet * .78); await m.tween(350, u => { r1.k = 1.01 - u; }); r1.g.visible = false; const r2 = await one(SHD[b], () => meet * .82);
    // hai bóng gặp nhau, trái tim hiện ở giữa
    r1.g.visible = true; await m.tween(600, u => { meet = u; r1.k = .01 + u; }); const ht = prop(m, p => shape(p, 1, .8, '#e0405e'), px, 2.05, pz + .05, { lit: true }); loop(m, t => ht.g.scale.setScalar(Math.min(1, t * 3) * (1 + Math.sin(t * 7) * .12))); G.sfx('star'); tune([523, 659, 784, 659, 1047], 170); P.anim = 'cheer'; h.yaw = -.5; await m.nap(2300);
    await m.tween(350, u => { r1.k = r2.k = 1.01 - u; }); r1.off(); r2.off(); ht.remove(); P.anim = 'idle'; await dim(1, 600); P.x = X(-6.6); P.z = Z(-3); P.yaw = .3; h.on = false;
  }

  // ---------- 6. MỌT SÁCH: gõ kệ, mọt ú oà ở các hốc, rồi bò ra lượn quanh bé. Xong thì thức luôn, đeo kính nhìn theo
  async function runWorm(m) {
    m.freeze(true); const P = C.player, h = doll(m), w = kid(WORM), W = S.q.parts[WORM], look = v => { W.q.parts[0].g.visible = !v; W.q.parts[1].g.visible = v; }; m.clean(() => { S.busyWorm = false; w.scale.setScalar(1); face(); }); pal(1.2, -5.3);
    m.shot({ x: X(6), z: Z(-7), y: 2.9, yaw: .1, dist: 9, pitch: .24 }); await m.walk(X(5), Z(-6)); h.take(); h.yaw = PI; const say = m.say(L('Cốc cốc! Mọt sách ơi, dậy chơi nào!', 'Knock knock! Wake up, bookworm!')); say.catch(() => {});
    P.anim = 'wave'; for (let i = 0; i < 3; i++) { G.BK.note(210, .08, 'square', .16, 120); await m.nap(240); } P.anim = 'idle'; S.busyWorm = true; w.rotation.set(0, 0, 0); w.scale.setScalar(1);
    const inout = async (u0, u1, ms) => m.tween(ms, u => { const k = u0 + (u1 - u0) * u; w.position.z = SZ - .95 + k * 1.15; w.visible = k > .02; w.rotation.z = Math.sin(k * 6) * .12; }); await inout(.83, 0, 320); G.sfx('pop'); look(true);
    // ú oà ở các hốc, thứ tự ngẫu nhiên
    const hs = rnd(2) ? [1, 2, 0] : [2, 1, 0]; for (const i of hs) { w.position.x = HOLE[i].x; w.position.y = HOLE[i].y; h.yaw = i === 1 ? PI - .7 : PI; G.BK.note(300, .22, 'sine', .22, 720); await inout(0, 1.15, 300); if (i) { await m.nap(420); G.BK.note(720, .18, 'sine', .18, 300); await inout(1.15, 0, 240); await m.nap(120); } } await say;
    // bò ra: đầu là mọt trong kệ, thân là các đốt đi theo
    const A = { x: HOLE[0].x, y: HOLE[0].y + .3, z: SZ + .2 }, seg = Array.from({ length: 8 }, (_, i) => prop(m, p => p.ball(0, 0, 0, .33 - i * .018, i % 2 ? '#75c545' : '#9ce364', { seg: 9 }), 0, -3, 0)), D = 4.6;
    const at = u => { const k = Math.max(0, Math.min(1, u)), a = k * PI * 4 + PI, e = Math.sin(Math.min(1, Math.min(k, 1 - k) * 5) * PI / 2), o = { x: 5 + Math.sin(a) * 1.85, y: 1.15 + Math.sin(k * PI * 6) * .55, z: -5.9 + Math.cos(a) * 1.5 + .4 }; return { x: A.x + (o.x - A.x) * e, y: A.y + (o.y - A.y) * e, z: A.z + (o.z - A.z) * e }; };
    m.shot({ x: X(5), z: Z(-6.2), y: 1.9, yaw: -.12, dist: 8.2, pitch: .3 }); P.anim = 'cheer'; tune([392, 440, 494, 587, 494, 587, 659, 784, 659, 784, 880, 1047], 330, 'triangle', .13); const s2 = m.say(L('Mọt sách đeo kính, mê đọc truyện lắm!', 'He loves to read!')); s2.catch(() => {});
    const body = u => { const p = at(u), q = at(u + .012); w.position.set(p.x, p.y - .35, p.z); if (Math.hypot(q.x - p.x, q.z - p.z) > .004) w.rotation.y = Math.atan2(q.x - p.x, q.z - p.z); seg.forEach((r, i) => { const v = u - (i + 1.2) * .021, b = at(v); r.g.position.set(X(b.x), b.y + .14, Z(b.z)); r.g.visible = v > .005 && v < .985; }); h.yaw = Math.atan2(p.x - h.x, p.z - h.z); }; w.rotation.z = 0;
    await m.guard(new Promise(res => { const t0 = C.now, k = t => { const u = C.auto ? 1.2 : (t - t0) / D; body(Math.min(1, u)); if (u >= 1 || !S.busyWorm) { C.W.ticks.delete(k); res(); } }; C.W.ticks.add(k); m.clean(() => { C.W.ticks.delete(k); res(); }); }));
    seg.forEach(r => r.remove()); w.position.set(HOLE[0].x, HOLE[0].y, SZ); w.rotation.y = 0; S.awake = true; look(true); await s2; G.sfx('star'); burst(m, HOLE[0].x, 2.8, -7.4, 6, (p, i) => shape(p, 1, .4, [PINK, RED, GOLD][i % 3])); h.yaw = PI; await m.nap(1000); P.anim = 'idle'; P.x = X(5); P.z = Z(-5.9); P.yaw = 0; h.on = false;
  }

  const both = a => a.flatMap(([v, e]) => [v, EN(e)]);
  const carryBooks = (p, y, z, n, k) => { for (let i = 0; i < n; i++) { p.box((i % 2) * .05, y + i * .16, z, .75, .15, .5, BK[(i * 2 + k) % 9], { ry: (i % 3 - 1) * .1 }); } };
  C.room({
    id: 'r_library', block: 'library', door: [-2.5, -2.6], icon: '📚', name: 'Phòng Đọc', size: [26, 18], wall: '#93cfc4', floor: '#cf9860', plank: '#b98049', bg: '#ffd9a0', high: 8, build, enter() { reset(); show(); },
    people: [
      { look: { kind: 'fox', top: TEAL, bottom: '#1f6a74', glasses: true, tie: GOLD }, at: [11.3, -6], face: -.3 },
      { look: { kind: 'monkey', top: GOLD, bottom: '#c9603f', hat: 'cap', hatColor: RED, extraBody: p => carryBooks(p, .82, .66, 5, 1) }, at: [5.1, 1.1], face: 1.4 },
      { look: { kind: 'frog', top: VIO, bottom: '#5646bd', extraBody: p => { for (const e of [-1, 1]) { p.box(e * .24, .95, .62, .48, .62, .05, RED, { ry: -e * .3, rx: -.25 }); p.box(e * .23, .98, .57, .42, .55, .05, CREAM, { ry: -e * .3, rx: -.25 }); } } }, at: [-4.7, 3.1], face: -.5 },
    ],
    spots: [
      { id: 'sach', at: [0, 1.5], icon: '📖', name: 'Mở sách nổi', h: 3.4, run: safe(runBook), lines: () => both([['Con mở quyển sách khổng lồ nào!', 'Open the giant book!'], ...SCENES.map(s => s.say)]) },
      { id: 'gac', at: [-11.4, 1.5], icon: '🔭', name: 'Lên gác ngắm sao', h: 3.4, run: safe(runLoft), lines: () => both([['Mình leo lên gác ngắm sao nhé!', 'Up we go! Star time!'], ['Mặt Trăng kìa! Có nhiều hố tròn quá!', 'I see the Moon!'], ['Sao Thổ có vành đai đẹp quá!', 'Saturn has pretty rings!'], ['Bảy ngôi sao xếp thành cái gáo!', 'Seven stars make a spoon!']]) },
      { id: 'bong', at: [-7.7, -2.3], icon: '🐰', name: 'Rạp bóng', h: 3, run: safe(runShadow), lines: () => both(SHD.map(s => s.say)) },
      { id: 'thang', at: [-1.6, -5.9], icon: '🪜', name: 'Thang trượt', h: 3.2, run: safe(runLadder), lines: () => both([['Bám chắc nhé, thang trượt đây!', 'Hold on! Here we slide!'], ['Sách về hết chỗ của mình rồi!', 'All the books are home!']]) },
      { id: 'mot', at: [5, -5.7], icon: '🐛', name: 'Mọt sách', h: 3.2, run: safe(runWorm), lines: () => both([['Cốc cốc! Mọt sách ơi, dậy chơi nào!', 'Knock knock! Wake up, bookworm!'], ['Mọt sách đeo kính, mê đọc truyện lắm!', 'He loves to read!']]) },
      { id: 'dau', at: [8.6, -2.6], icon: '💮', name: 'Đóng dấu', h: 3, run: safe(runStamp), lines: () => both([['Con đóng dấu cho bạn mượn sách nhé!', 'Stamp, stamp, stamp!']]) },
    ],
  });
})();


// ===== Trong nhà: Kho Trái Cây của Chợ Trái Cây. Máy ép khổng lồ, gác kho có ròng rọc, quầy cắt quả của cô Mèo, vườn ươm hạt dưa, bàn mặt cười, cân bập bênh =====
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, EN = C.EN, P = C.player, both = (v, e) => (G.KID === 'bean' ? EN(e) : v), R = Math.random, clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const RED = '#ff5a62', GR = '#3fa552', LG = '#8fd66a', CR = '#fff0cf', WD = '#d99a55', WL = '#f3c587', WB = '#a86f42', INK = '#3a2233';
  const kho = {}, last = {}, pick = (k, n) => { if (!kho[k] || !kho[k].length) { do kho[k] = Array.from({ length: n }, (_, i) => i).sort(() => R() - .5); while (n > 1 && kho[k][0] === last[k]); } return (last[k] = kho[k].shift()); };   // rút hết mọi món rồi mới lặp lại

  // ---------- cọ nhỏ: viên 20 mặt, nửa quả 15 mặt, quả dưa sọc
  let gem, dome; const bead = (p, x, y, z, r, c, o = {}) => p.raw(gem || (gem = (T => { const g = new T.IcosahedronGeometry(1, 0); g.setAttribute('normal', g.attributes.position.clone()); return g; })(p.T)), x, y, z, r, r * (o.sy || 1), r * (o.sz || 1), c, o);
  const heap = (p, x, y, z, r, c, sy = 1) => p.raw(dome || (dome = new p.T.SphereGeometry(1, 5, 2, 0, PI * 2, 0, PI / 2)), x, y, z, r, r * sy, r, c);
  const soc = {}, gore = (T, n, h, k, a = 0, b = 2 * PI) => soc[[n, h, k, a]] || (soc[[n, h, k, a]] = (() => { const g = new T.SphereGeometry(1, n, h, a, b), id = [...g.index.array], o = []; for (let i = 0; i < id.length; i += 3) { const u = Math.min(id[i] % (n + 1), id[i + 1] % (n + 1), id[i + 2] % (n + 1)); if (u % 2 === k) o.push(id[i], id[i + 1], id[i + 2]); } g.setIndex(o); return g; })());
  const melon = (p, x, y, z, r, n = 8, h = 5) => { for (const k of [0, 1]) p.raw(gore(p.T, n, h, k), x, y, z, r, r * .93, r, k ? LG : '#2f8f45'); };
  const dia = (p, x, z, r, c, y = .06, seg = 24) => p.raw(new p.T.CircleGeometry(1, seg), x, y, z, r, r, 1, c, { rx: -PI / 2, flat: 1 }), tam = (p, x, z, w, d, c, y = .05) => p.raw(new p.T.PlaneGeometry(1, 1), x, y, z, w, d, 1, c, { rx: -PI / 2, flat: 1 });   // hình tròn, tấm phẳng trên sàn
  const vong = (p, x, y, z, r, k, c, o = {}) => p.raw(new p.T.TorusGeometry(1, k / r, 4, o.seg || 12), x, y, z, r, r, r, c, o);   // vòng ít mặt
  const face = (p, x, y, z, r, c, o = {}) => p.raw(new p.T.CircleGeometry(1, o.seg || 14), x, y, z, r, r * (o.sy || 1), 1, c, { flat: 1, ...o });   // mặt tròn nhìn về nam
  // hộp bốn mặt (bỏ đáy và lưng, máy quay luôn ở phía nam nên không bao giờ thấy)
  let hopG; const hop = (p, x, y, z, w, h, d, c, o = {}) => { if (o.solid) p.solid(x, z, w, d); return p.raw(hopG || (hopG = (T => { const g = new T.BoxGeometry(1, 1, 1).translate(0, .5, 0), id = [...g.index.array]; g.setIndex([...id.slice(0, 18), ...id.slice(24, 30)]); return g; })(p.T)), x, y, z, w, h, d, c, o); };
  // một quả, tâm ở (x, y, z), cỡ s
  const LEAFS = (p, x, y, z, s) => { for (let i = 0; i < 5; i++) p.cone(x + Math.cos(i * 1.257) * .12 * s, y, z + Math.sin(i * 1.257) * .12 * s, .13 * s, .55 * s, '#3f9f4a', { seg: 4, open: 1, rz: -Math.cos(i * 1.257) * .5, rx: Math.sin(i * 1.257) * .5 }); };
  const QUA = {
    dua: (p, x, y, z, s) => { melon(p, x, y, z, .5 * s, 10, 6); p.cyl(x, y + .44 * s, z, .04 * s, .14 * s, '#4d7a35', { seg: 5 }); },
    cam: (p, x, y, z, s) => { p.ball(x, y, z, .3 * s, '#ff9a2e', { seg: 9 }); bead(p, x + .05 * s, y + .3 * s, z, .09 * s, '#4aa84e', { sy: .4 }); },
    dau: (p, x, y, z, s) => { p.cone(x, y, z, .24 * s, .42 * s, '#ff3f5e', { seg: 8, rx: PI }); p.ball(x, y, z, .24 * s, '#ff3f5e', { seg: 8, sy: .6 }); p.cone(x, y + .1 * s, z, .2 * s, .13 * s, '#4aa84e', { seg: 5 }); for (let i = 0; i < 5; i++) bead(p, x + Math.sin(i * 1.257) * .17 * s, y - .12 * s, z + Math.cos(i * 1.257) * .17 * s, .025 * s, '#ffe680'); },
    nho: (p, x, y, z, s) => { [[-.17, .16], [.17, .16], [0, .14], [-.1, -.06], [.1, -.06], [0, -.26]].forEach(([a, b], i) => bead(p, x + a * s, y + b * s, z + (i === 2 ? .15 : i % 2 ? .06 : 0) * s, .15 * s, i % 2 ? '#8a5ad1' : '#a477e8')); p.cyl(x, y + .25 * s, z, .03 * s, .2 * s, '#4d7a35', { seg: 4 }); },
    xoai: (p, x, y, z, s) => { p.ball(x, y, z, .3 * s, '#ffb21f', { seg: 9, sy: 1.25, rz: .4, top: '#ffd84d' }); bead(p, x - .16 * s, y + .36 * s, z, .06 * s, '#4d7a35'); },
    kiwi: (p, x, y, z, s) => { p.ball(x, y, z, .26 * s, '#9a7444', { seg: 8, sy: 1.15, rz: .5 }); face(p, x, y, z + .28 * s, .2 * s, '#8fd14a', { seg: 9 }); face(p, x, y, z + .29 * s, .07 * s, '#fbffe0', { seg: 7 }); },
    thom: (p, x, y, z, s) => { p.ball(x, y, z, .38 * s, '#f2a93b', { seg: 8, sy: 1.35 }); for (let i = 0; i < 9; i++) face(p, x + ((i % 3) - 1) * .17 * s, y + (Math.floor(i / 3) - 1) * .22 * s, z + (.4 - Math.abs(i % 3 - 1) * .09 - Math.abs(Math.floor(i / 3) - 1) * .05) * s, .05 * s, '#c97a24', { seg: 4 }); LEAFS(p, x, y + .44 * s, z, s); },
    chuoi: (p, x, y, z, s) => { p.raw(new p.T.TorusGeometry(.42, .11, 6, 7, 2), x, y + .3 * s, z, s, s, s, '#ffd83a', { rz: PI + .57 }); for (const k of [-1, 1]) bead(p, x + k * .355 * s, y + .08 * s, z, .07 * s, '#7a5a2a'); },
  };
  let triG; const tri = T => triG || (triG = (g => { g.setAttribute('position', new T.Float32BufferAttribute([-1, 0, 0, 0, -1, 0, 1, 0, 0], 3)); g.setAttribute('normal', new T.Float32BufferAttribute([0, 0, 1, 0, 0, 1, 0, 0, 1], 3)); return g; })(new T.BufferGeometry()));   // cờ đuôi nheo
  const tuong = (p, k, y, z, d, h, c) => p.raw(new p.T.PlaneGeometry(1, 1).translate(0, .5, 0), k * 12.96, y, z, d, h, 1, c, { ry: -k * PI / 2, flat: 1 });                                         // tấm ốp trên tường bên
  // sọt gỗ: thân và phần quả tách riêng để đổi màu quả
  const crateW = p => { hop(p, 0, 0, 0, 1.25, .46, 1, WD); p.raw(new p.T.PlaneGeometry(1, 1), 0, .34, .51, 1.25, .13, 1, WL, { flat: 1 }); p.raw(new p.T.PlaneGeometry(1, 1), 0, .12, .51, 1.25, .13, 1, WL, { flat: 1 }); }, crateF = p => { for (const [x, z] of [[-.3, -.2], [.28, -.22], [-.26, .2], [.3, .2]]) heap(p, x, .4, z, .3, '#ffffff', 1.05); };
  // sọt nghiêng trên kệ
  const bin = (p, x, y, z, c) => { p.box(x, y, z, 1.12, .34, .95, WD, { rx: .3 }); p.raw(new p.T.PlaneGeometry(1, 1), x, y + .04, z + .52, 1.12, .1, 1, WL, { rx: .3, flat: 1 }); for (const [a, b] of [[-.3, -.16], [.26, -.18], [-.24, .2], [.3, .2]]) heap(p, x + a, y + .32 - b * .3, z + .08 + b, .26, Array.isArray(c) ? c[a > 0 ? 1 : 0] : c, 1.1); };

  // ---------- túi đồ: MỘT phần cử động chứa nhiều món rời, mỗi món tự dời, xoay, co giãn, đổi màu (vẽ màu trắng rồi nhuộm)
  function bag() {
    const L = []; let g = null, pos, col, m, e, q, v, s, c;
    return {
      add(p, f) { const a = p.P.length / 3; f(p); L.push({ a, b: p.P.length / 3, P: p.P.slice(a * 3), K: p.K.slice(a * 3), old: [], tmp: [] }); return L.length - 1; },
      bind(h) { if (g === h) return; g = h; const T = window.THREE, me = h.children[0]; me.frustumCulled = false; pos = me.geometry.attributes.position; col = me.geometry.attributes.color; m = new T.Matrix4(); e = new T.Euler(); q = new T.Quaternion(); v = new T.Vector3(); s = new T.Vector3(); c = new T.Color(); },
      put(i, x, y, z, k = 1, o = {}) {                                 // k = 0 là giấu
        const t = L[i], n = t.tmp; n[0] = x; n[1] = y; n[2] = z; n[3] = k * (o.sx || 1); n[4] = k * (o.sy == null ? 1 : o.sy); n[5] = k * (o.sz || 1); n[6] = o.rx || 0; n[7] = o.ry || 0; n[8] = o.rz || 0; n[9] = o.c || ''; let j0 = 0; while (j0 < 10 && n[j0] === t.old[j0]) j0++; if (j0 > 9) return;
        if (n[9] !== t.old[9] && n[9]) { c.set(n[9]); for (let j = t.a, u = 0; j < t.b; j++, u += 3) col.setXYZ(j, t.K[u] * c.r, t.K[u + 1] * c.g, t.K[u + 2] * c.b); col.needsUpdate = true; }
        m.compose(v.set(x, y, z), q.setFromEuler(e.set(n[6], n[7], n[8])), s.set(n[3], n[4], n[5])); for (let j = t.a, u = 0; j < t.b; j++, u += 3) { v.set(t.P[u], t.P[u + 1], t.P[u + 2]).applyMatrix4(m); pos.setXYZ(j, v.x, v.y, v.z); } pos.needsUpdate = true; t.tmp = t.old; t.old = n;
      },
    };
  }

  // ---------- trạng thái còn lại sau khi chơi
  const S = {
    ep: { spin: .6, a: 0, lv: .35, c: '#ff9a2e', flow: 0, pull: 0, ly: [{ c: '#ff5a62', u: 1, k: 1 }], shake: 0 },
    kho: { gac: ['#ff9a2e', '#ff4f5e'], x: -7.3, y: 0, c: '#ffd23f', k: 1, tay: 0, gk: 1 },
    can: { a: 0, v: 0, to: 0 },
    mat: { u: 0, eye: '#8a5ad1', nose: '#ff3f5e', mouth: '#ff9a2e', hair: '#ffd83a', wink: 0 },
    hat: { g: 1 },
  };
  const LYS = Array.from({ length: 6 }, (_, i) => [-3.05 + (i % 3) * .52 + (i > 2 ? .26 : 0), i > 2 ? -5.15 : -4.62]), LY = i => LYS[i];                       // sáu chỗ để ly trên quầy
  const GAC = [[-12.1, 3.45], [-10.7, 3.45], [-9.3, 3.45], [-11.4, 4.1], [-10, 4.1]];                        // năm chỗ trên gác
  const MIENG = Array.from({ length: 7 }, (_, i) => { const a = -1.05 + i * .35; return [Math.sin(a) * .95, Math.cos(a) * .95]; }), TOC = [[-.75, -1.08], [-.38, -1.28], [0, -1.35], [.38, -1.28], [.75, -1.08]];

  const JU = [   // tên quả, màu nước, lời
    { q: 'dua', v: 'Mình thả dưa hấu vào máy nhé!', c: '#ff5a62', n: 'Nước dưa hấu màu đỏ!', e: 'Red watermelon juice!' },
    { q: 'cam', v: 'Mình thả cam vào máy nhé!', c: '#ff9a2e', n: 'Nước cam có màu cam!', e: 'Orange juice!' },
    { q: 'nho', v: 'Mình thả nho vào máy nhé!', c: '#8a5ad1', n: 'Nước nho màu tím!', e: 'Purple grape juice!' },
    { q: 'xoai', v: 'Mình thả xoài vào máy nhé!', c: '#ffc928', n: 'Nước xoài màu vàng!', e: 'Yellow mango juice!' },
    { q: 'kiwi', v: 'Mình thả kiwi vào máy nhé!', c: '#7cc93c', n: 'Nước kiwi màu xanh lá!', e: 'Green kiwi juice!' }];
  const SOT = [{ c: '#ff9a2e', v: 'Sọt cam lên tới gác rồi!', e: 'The oranges are up!' }, { c: '#ff4f5e', v: 'Sọt táo đỏ lên tới gác rồi!', e: 'The red apples are up!' }, { c: '#8fd66a', v: 'Sọt ổi xanh lên tới gác rồi!', e: 'The green guavas are up!' }, { c: '#ffd23f', v: 'Sọt xoài vàng lên tới gác rồi!', e: 'The yellow mangoes are up!' }];
  const NANG = [['dua', 'Dưa hấu', 'watermelon', 1.15], ['thom', 'Quả dứa', 'pineapple', 1.05]], NHE = [['dau', 'quả dâu', .95], ['cam', 'quả cam', .8], ['chuoi', 'quả chuối', .85]];
  const CAT = [
    { v: 'Dưa hấu có nhiều hạt đen nhỏ!', e: 'Many black seeds!' },
    { v: 'Quả bơ có một hạt thật to!', e: 'One big seed!' },
    { v: 'Cắt ngang quả táo, con thấy ngôi sao!', e: 'Look! A star inside!' },
    { v: 'Thanh long có hạt đen li ti!', e: 'Tiny black seeds!' },
    { v: 'Trong quả đu đủ có thật nhiều hạt đen!', e: 'So many seeds!' }];
  const MIE = [['#ff9a2e', 'Miệng cười bằng cam!', 'An orange smile!'], ['#ff3f5e', 'Miệng cười bằng dâu đỏ!', 'A red berry smile!'], ['#7cc93c', 'Miệng cười bằng nho xanh!', 'A green grape smile!']];
  const LON = [null, ['Hạt nảy mầm rồi!', 'Look! A baby plant!'], ['Cây mọc thêm lá xanh!', 'More green leaves!'], ['Hoa vàng nở rồi!', 'Yellow flowers!'], ['Có quả dưa con rồi!', 'Baby watermelons!']];

  // nửa quả đã cắt, mặt cắt quay về nam (+z)
  const half = (p, k, i0) => {
    const T = p.T, W = [[.62, 1], [.42, 1.4], [.5, .95], [.44, 1.35], [.44, 1.5]][k], r = W[0], b = W[1];
    if (!k) for (const j of [0, 1]) p.raw(gore(T, 11, 8, j, PI, PI), 0, 0, 0, r, r, r, j ? LG : '#2f8f45'); else p.raw(new T.SphereGeometry(1, 14, 8, PI, PI), 0, 0, 0, r, r * b, r, ['#2f8f45', '#3f6b35', '#ff4f5e', '#ff4f93', '#ff9f3a'][k]);
    const d = (f, c, z) => face(p, 0, 0, z, r * f, c, { sy: b, seg: 20 }), sd = (x, y, s, c = INK, o = {}) => bead(p, x * r, y * r * b, .04, s, c, { sz: .5, ...o });
    if (k === 0) { d(.99, LG, .01); d(.92, '#f4ffdc', .02); d(.83, RED, .03); for (let i = 0; i < 14; i++) { const a = i * 2.4, q = .22 + (i % 3) * .2; sd(Math.cos(a) * q, Math.sin(a) * q, .04, INK, { sy: 1.6, rz: a - PI / 2 }); } }
    if (k === 1) { d(.97, '#8fc04a', .01); d(.86, '#f2f0a0', .02); p.ball(0, -.12, .03, .2, '#8a5326', { seg: 10, sz: .8 }); }
    if (k === 2) { d(1, '#ff4f5e', 0); d(.95, '#fff6dc', .01); for (let i = 0; i < 5; i++) { const a = i * 1.257 + PI / 2; p.raw(new T.CircleGeometry(1, 3), Math.cos(a) * .15, Math.sin(a) * .15, .025, .19, .1, 1, '#d8a355', { rz: a, flat: 1 }); sd(Math.cos(a) * .33, Math.sin(a) * .33, .035, '#6b3d1e', { sy: 1.8, rz: a - PI / 2 }); } }
    if (k === 3) { d(1, '#ff4f93', 0); d(.88, '#ffffff', .01); for (let i = 0; i < 30; i++) { const a = i * 2.4, q = Math.sqrt(i / 30) * .74; face(p, Math.cos(a) * q * r, Math.sin(a) * q * r * b, .025, .017, INK, { seg: 5 }); } for (let i = 0; i < 4; i++) p.cone((i0 ? 1 : -1) * r * .85, -.3 + i * .22, -.12, .07, .24, '#7fc95a', { seg: 4, rz: i0 ? -1.2 : 1.2 }); }
    if (k === 4) { d(.95, '#ff8a3a', .01); face(p, 0, 0, .02, r * .5, '#ffc27a', { sy: 1.75, seg: 16 }); for (let i = 0; i < 16; i++) sd(((i % 3) - 1) * .22 + (i % 2) * .06, -.6 + i * .08, .05, '#33313f'); }
  };

  // ---------- hình cho tranh treo tường
  const svgHat = `<svg viewBox="0 0 200 100"><rect width="200" height="100" rx="8" fill="#eaf8d8"/><rect y="72" width="200" height="28" fill="#a8744a"/><ellipse cx="25" cy="80" rx="6" ry="9" fill="#3a2233"/><path d="M68 78V52" stroke="#4aa84e" stroke-width="5"/><ellipse cx="60" cy="50" rx="10" ry="6" fill="#7ed957"/><ellipse cx="77" cy="50" rx="10" ry="6" fill="#7ed957"/><path d="M118 78V30" stroke="#4aa84e" stroke-width="5"/><g fill="#5bbf50"><ellipse cx="107" cy="52" rx="12" ry="7"/><ellipse cx="130" cy="46" rx="12" ry="7"/></g><circle cx="118" cy="28" r="11" fill="#ffd23f"/><circle cx="118" cy="28" r="4" fill="#ff9f43"/><circle cx="170" cy="58" r="22" fill="#3fa552"/><path d="M170 36q-9 22 0 44M170 36q9 22 0 44" stroke="#8fd66a" stroke-width="5" fill="none"/><circle cx="24" cy="22" r="12" fill="#ffb800"/></svg>`;
  const svgDua = `<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="8" fill="#bfe8ff"/><path d="M8 38a42 42 0 0 0 84 0z" fill="#2f8f45"/><path d="M14 38a36 36 0 0 0 72 0z" fill="#f4ffdc"/><path d="M19 38a31 31 0 0 0 62 0z" fill="#ff5a62"/><g fill="#3a2233"><ellipse cx="38" cy="46" rx="3" ry="5"/><ellipse cx="62" cy="46" rx="3" ry="5"/></g><path d="M42 55q8 8 16 0" stroke="#3a2233" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`;
  const svgRua = `<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="8" fill="#fff3c9"/><circle cx="50" cy="60" r="25" fill="#ff4f5e"/><path d="M50 36q2-10 9-12" stroke="#7a5236" stroke-width="5" fill="none"/><ellipse cx="65" cy="28" rx="10" ry="6" fill="#5bbf50"/><g fill="#4db8f0"><path d="M20 20q8 12 0 16q-8-4 0-16M82 40q8 12 0 16q-8-4 0-16M18 58q8 12 0 16q-8-4 0-16"/></g><circle cx="42" cy="52" r="6" fill="#ffc4c9"/></svg>`;

  function build(p) {
    p.box = (...a) => hop(p, ...a);
    // ---- sàn: thảm miếng dưa ở giữa, chiếu từng góc, vết nước ép, lá rơi
    dia(p, 0, 1.2, 3, '#2f8f45', .07, 30); dia(p, 0, 1.2, 2.75, '#f4ffdc', .085, 30); dia(p, 0, 1.2, 2.5, '#ff8a8a', .1, 30); for (let i = 0; i < 10; i++) { const a = i * .628, r = i % 2 ? 1.9 : 1.1; p.at(Math.sin(a) * r, 0, 1.2 + Math.cos(a) * r, a, q => q.raw(new q.T.CircleGeometry(1, 6), 0, .11, 0, .1, .2, 1, INK, { rx: -PI / 2, flat: 1 })); }
    tam(p, -9.4, -5.2, 6.8, 2.6, '#d9a76a', .05); for (let i = 0; i < 4; i++) tam(p, -12.2 + i * 1.9, -4.05, .9, .22, i % 2 ? '#fffaf0' : '#ffd23f', .06);
    for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++) tam(p, 6.2 + i * 1.2, -3.9 + j * 1.2, 1.2, 1.2, (i + j) % 2 ? '#ffffff' : '#ffb3ad', .05);
    tam(p, 10.5, .9, 4.6, 3.4, '#b9e59a', .05); dia(p, -8.6, 2.3, 2.7, '#ffe08a', .05); dia(p, -8.6, 2.3, 2.4, '#fff3c9', .06); tam(p, 5.4, 3.3, 4.8, 3.2, '#bfe6ff', .05); tam(p, 5.4, 3.3, 4.3, 2.7, '#e3f5ff', .06);
    for (const [x, z, r, c] of [[-2.2, -3.4, .32, '#ff9a2e'], [-1.7, -3.1, .14, '#ff9a2e'], [2.3, -3.2, .26, '#b48cff'], [2.8, -3.5, .12, '#b48cff'], [.5, -3.6, .18, '#ff7a80']]) dia(p, x, z, r, c, .055, 9);
    for (const [x, z] of [[-4, -1.6], [4.3, -1.2], [-3.6, 2.6], [7.8, 5.6], [-6, 5.9], [3.6, 6.4]]) p.at(x, 0, z, x, q => q.raw(new q.T.CircleGeometry(1, 6), 0, .06, 0, .22, .1, 1, '#7cc95a', { rx: -PI / 2, flat: 1 }));

    // ---- máy ép khổng lồ ở giữa tường sau
    p.box(0, 0, -6.3, 6.9, 1.08, 4, GR, { solid: true }); p.box(0, 1.08, -6.3, 7.2, .14, 4.2, CR); for (let i = 0; i < 9; i++) p.box(-3.2 + i * .8, .1, -4.27, .36, .86, .06, LG, { flat: 1 });
    p.cyl(0, 1.22, -6.2, 1.4, .2, '#d9483f', { seg: 18 }); p.cyl(0, 1.4, -6.2, 1.13, 2.2, '#d5effb', { seg: 18, open: 1 }); p.cyl(0, 3.55, -6.2, 1.4, .2, '#d9483f', { seg: 18 });      // bình
    for (const s of [-1, 1]) { p.soft(s * 2.25, 1.2, -6.9, 1.3, 2.6, 1.7, '#ff7a6b', { b: .2 }); p.cyl(s * 1.55, 1.3, -5.9, .1, 2.4, '#cfd6e2', { seg: 6, open: 1 }); }
    p.soft(0, 3.65, -6.5, 5.9, 1.55, 2.5, '#ff6b5e', { b: .4 }); vong(p, 0, 4.42, -5.2, .62, .11, '#ffd23f', { seg: 16 }); face(p, 0, 4.42, -5.23, .6, '#5b3346', { seg: 16 });                                    // đầu máy có cửa sổ cánh quạt
    for (const s of [-1, 1]) { face(p, s * 1.45, 4.62, -5.23, .3, '#ffffff'); face(p, s * 1.41, 4.6, -5.21, .17, INK, { seg: 12 }); face(p, s * 1.41 + .06, 4.67, -5.19, .055, '#fff', { seg: 6 }); face(p, s * 2.1, 4.2, -5.23, .21, '#ffb3a8', { seg: 10 }); }
    p.raw(new p.T.TorusGeometry(.3, .035, 3, 6, PI), -1.45, 4.78, -5.2, 1, .7, 1, INK); p.raw(new p.T.TorusGeometry(.3, .035, 3, 6, PI), 1.45, 4.78, -5.2, 1, .7, 1, INK);
    p.cyl(0, 5.15, -6.4, .75, .95, '#ffd23f', { r2: 1.75, seg: 16, open: 1 }); dia(p, 0, -6.4, 1.62, '#b9791f', 6.06, 16); vong(p, 0, 6.1, -6.4, 1.7, .1, '#fffaf0', { rx: PI / 2, seg: 16 });                 // phễu
    p.cyl(1.05, 1.95, -5.7, .13, .95, '#cfd6e2', { rz: -PI / 2, seg: 7, open: 1 }); p.cyl(1.95, 1.95, -5.75, .13, .9, '#cfd6e2', { rx: PI / 2, seg: 7 }); p.cyl(1.95, 1.72, -4.85, .1, .3, '#aeb8c8', { seg: 7 }); p.box(1.95, 2.1, -4.9, .5, .1, .12, '#d9483f'); p.cyl(1.95, 1.22, -4.85, .36, .05, '#cfd6e2', { seg: 10 });      // vòi
    face(p, 2.25, 3.1, -6.03, .36, '#fffaf0', { seg: 12 }); p.box(2.25, 3.06, -6, .06, .28, .03, '#d9483f', { rz: -.6 }); ['#7ed957', '#ffd23f', '#4db8f0'].forEach((c, i) => bead(p, -2.6 + i * .35, 3.05, -6.02, .12, c));
    p.sign(-2.25, 2.1, -6.0, '🍉🍊🍇', { w: 1.05, h: .5, bg: '#fffaf0', board: false });
    const e = bag(), eI = {};
    p.part(0, 0, 0, q => {
      eI.fan = e.add(q, k => { for (let i = 0; i < 4; i++) k.box(Math.cos(i * PI / 2) * .27, Math.sin(i * PI / 2) * .27 - .11, 0, .46, .22, .05, i % 2 ? '#fffaf0' : '#ffd23f', { rz: i * PI / 2, flat: 1 }); bead(k, 0, 0, .05, .11, RED); });
      eI.wa = e.add(q, k => { k.cyl(0, 0, 0, 1.18, 1, '#ffffff', { seg: 18, flat: 1, open: 1 }); }); eI.top = e.add(q, k => vong(k, 0, 0, 0, 1.17, .05, '#ffffff', { rx: PI / 2, seg: 18, flat: 1 })); eI.fl = e.add(q, k => k.cyl(0, 0, 0, .07, 1, '#ffffff', { seg: 6, flat: 1 }));
      eI.sh = e.add(q, k => { for (const [x, h] of [[-.75, 1.7], [-.5, .8]]) k.box(x, 1.55, Math.sqrt(1.4 - x * x) + .02, .09, h, .02, '#ffffff', { flat: 1 }); });   // vệt sáng trên kính
      for (let i = 0; i < 6; i++) { eI['g' + i] = e.add(q, k => { k.cyl(0, 0, 0, .17, .6, '#dff3fc', { r2: .23, seg: 8, open: 1 }); k.cyl(.08, .1, 0, .03, .85, '#ff7a9c', { seg: 4, rz: -.16, open: 1 }); }); eI['j' + i] = e.add(q, k => k.cyl(0, 0, 0, .19, .52, '#ffffff', { r2: .24, seg: 8, flat: 1 })); }
    }, (g, t, dt = .016) => {
      const s = S.ep; e.bind(g); s.a += dt * s.spin; e.put(eI.fan, 0, 4.42, -5.14, 1, { rz: s.a }); const H = Math.max(.02, s.lv * 2.1), w = Math.sin(t * 9) * .02 * s.spin * .2;
      e.put(eI.wa, 0, 1.41, -6.2, 1, { sy: H, c: s.c }); e.put(eI.top, 0, 1.41 + H + w, -6.2, 1, { c: s.c }); e.put(eI.sh, 0, 0, -6.2); e.put(eI.fl, 1.95, 1.25, -4.85, s.flow ? 1 : 0, { sy: .5, c: s.c });
      for (let i = 0; i < 6; i++) { const y = s.ly[i], [a, b] = LY(i); if (!y) { e.put(eI['g' + i], a, 1.24, b, 0); e.put(eI['j' + i], a, 1.24, b, 0); continue; } const x = y.x == null ? a : y.x, z = y.z == null ? b : y.z; e.put(eI['g' + i], x, 1.24, z, y.k); e.put(eI['j' + i], x, 1.26, z, y.u > .02 ? y.k : 0, { sy: y.u, c: y.c }); }
    });
    p.sign(0, 6.35, -8.4, 'KHO TRÁI CÂY', { w: 6.6, h: 1.05, bg: '#ff5f5f', fg: '#ffffff', frame: '#fffaf0' });

    // ---- góc kho: gác gỗ, ròng rọc, sọt xếp dưới gác
    p.box(-10.55, 3.2, -7.15, 4.8, .22, 2.6, '#c98a4b'); for (let i = 0; i < 5; i++) p.box(-12.45 + i * .95, 3.42, -7.15, .85, .03, 2.6, i % 2 ? WL : '#e8b06c', { flat: 1 }); for (const x of [-12.75, -8.3]) p.box(x, 0, -5.95, .26, 3.3, .26, WB); p.post(-8.3, -5.95, .25);
    p.box(-10.55, 2.95, -5.86, 4.7, .5, .1, WB); p.sign(-10.55, 2.93, -5.72, 'GÁC KHO', { w: 2.1, h: .52, bg: '#ffd23f', fg: '#5a3a22', frame: WB });
    p.box(-9.3, 6.35, -6.9, 7.2, .3, .34, WB); p.box(-5.8, 6.4, -7.3, .3, .24, 2.4, WB); for (const x of [-12.8, -8.3]) p.box(x, 3.3, -8.2, .24, 3.1, .24, WB);
    [[-12, 0, '#ff9a2e'], [-10.6, 0, '#8fd66a'], [-9.25, 0, '#a477e8'], [-11.9, .8, '#ff4f5e'], [-10.5, .8, '#ffd23f'], [-11.3, 1.6, '#ff9a2e']].forEach(([x, y, c]) => p.at(x, y, -7.3, 0, q => { crateW(q); for (const [a, b] of [[-.38, .1], [0, .2], [.38, .1]]) heap(q, a, .42, b, .25, c, 1.05); })); p.solid(-10.55, -7.4, 4.8, 1.9); p.solid(-7.3, -6.9, 1.4, 1.1);
    const k0 = bag(), kI = {};
    p.part(0, 0, 0, q => {
      for (let i = 0; i < 6; i++) { kI['w' + i] = k0.add(q, crateW); kI['f' + i] = k0.add(q, crateF); }
      kI.hook = k0.add(q, k => { for (const s of [-1, 1]) k.box(s * .3, .45, 0, .05, .75, .05, '#8a6a4f', { rz: s * .65, flat: 1 }); bead(k, 0, 1.12, 0, .1, '#aeb8c8'); });
      for (const n of ['r1', 'r2']) kI[n] = k0.add(q, k => k.cyl(0, 0, 0, .04, 1, '#8a6a4f', { seg: 5, flat: 1 }));
      for (const n of ['b1', 'b2']) kI[n] = k0.add(q, k => { vong(k, 0, 0, 0, .32, .09, '#d9483f', { seg: 12 }); for (const a of [0, PI / 2]) k.box(Math.sin(a) * .28, -Math.cos(a) * .28, 0, .09, .56, .06, '#ffd23f', { flat: 1, rz: a }); face(k, 0, 0, .05, .11, '#fffaf0', { seg: 8 }); });
      kI.tay = k0.add(q, k => { vong(k, 0, 0, 0, .2, .05, '#d9483f', { seg: 10 }); });
    }, (g, t) => {
      const s = S.kho; k0.bind(g); GAC.forEach(([x, y], i) => { const c = s.gac[i]; k0.put(kI['w' + i], x, y, -7.1, c ? s.gk : 0); k0.put(kI['f' + i], x, y, -7.1, c ? s.gk : 0, { c: c || '#fff' }); });
      k0.put(kI.w5, s.x, s.y, -6.9, s.k); k0.put(kI.f5, s.x, s.y, -6.9, s.k, { c: s.c }); const hy = s.hy == null ? s.y : s.hy; k0.put(kI.hook, s.x, hy, -6.9, s.hk == null ? 1 : s.hk); k0.put(kI.r1, s.x, hy + 1.15, -6.9, 1, { sy: 6 - hy - 1.15 });
      const h = 1.75 + s.tay; k0.put(kI.r2, -5.8, h + .2, -6.25, 1, { sy: 5.8 - h }); k0.put(kI.tay, -5.8, h, -6.25); k0.put(kI.b1, s.x, 6.05, -6.62, 1, { rz: -s.y * 3 }); k0.put(kI.b2, -5.8, 6.05, -6.25, 1, { rz: -s.y * 3 }); });

    // ---- tường trái: kệ ba tầng sọt nghiêng, tranh
    p.at(-12.35, 0, -2.3, PI / 2, q => {
      for (const s of [-2.45, 0, 2.45]) q.box(s, 0, -.3, .16, 4, .5, WB); for (let j = 0; j < 3; j++) { q.box(0, .5 + j * 1.2, 0, 5, .1, 1.1, '#c98a4b'); }
      const M = [['#ff9a2e', '#ff4f5e', '#8fd66a', '#ffd23f'], [['#8a5ad1', '#a477e8'], '#ffb21f', '#ff4f93', '#6fbf4a'], ['#ff4f5e', '#c9e265', '#ff9a2e', ['#a9e27f', '#8fd66a']]]; M.forEach((r, j) => r.forEach((c, i) => bin(q, -1.83 + i * 1.22, .62 + j * 1.2, .02, c))); q.solid(0, 0, 5, 1.2);
      ['🍊', '🍎', '🍐', '🥭'].forEach((s, i) => q.sign(-1.83 + i * 1.22, .24, .6, s, { w: .5, h: .42, bg: '#fffaf0', board: false }));
      q.sign(0, 4.35, -.3, 'TRÁI CÂY TƯƠI', { w: 3.6, h: .8, bg: GR, fg: '#ffffff', frame: '#fffaf0' });
    });
    p.sign(-12.9, 2.4, 2.4, svgDua, { w: 2, h: 2, ry: PI / 2 }); p.box(-12.97, 2.3, 2.4, .08, 2.2, 2.2, '#fffaf0'); p.sign(-12.9, 2.4, 5.2, svgRua, { w: 2, h: 2, ry: PI / 2 }); p.box(-12.97, 2.3, 5.2, .08, 2.2, 2.2, '#ffd23f');

    // ---- quầy cô Mèo: thớt, kệ nước ép, mái sọc, bảng giá, buồng chuối
    p.box(8.6, 0, -5.3, 4.6, .98, 1.3, '#ff7a6b', { solid: true }); p.box(8.6, .98, -5.3, 4.9, .13, 1.5, CR); for (let i = 0; i < 6; i++) p.box(6.68 + i * .77, .1, -4.63, .4, .78, .05, '#fffaf0', { flat: 1 });
    p.box(8.6, 1.1, -5.2, 1.9, .1, 1.05, '#e0a45c'); p.box(8.6, 1.1, -5.2, 1.75, .11, .9, '#f0c078'); QUA.thom(p, 6.75, 1.62, -5.55, .95); QUA.dua(p, 10.6, 1.53, -5.5, .85); for (const x of [7.15, 10.1]) { heap(p, x, 1.1, -4.9, .26, '#ff9a2e', 1.4); heap(p, x + .4, 1.1, -5.05, .22, '#ff4f5e', 1.4); }
    for (const y of [2.95, 4.15]) { p.box(8.7, y, -8.15, 6.6, .12, .65, '#c98a4b'); for (let i = 0; i < 8; i++) { const c = ['#ff7a6b', '#ffb52e', '#8fd66a', '#b48cff', '#ff9ec2'][(i + (y > 4 ? 2 : 0)) % 5], x = 5.9 + i * .8; if (i % 4 === 3) { heap(p, x - .15, y + .12, -8.1, .26, c, 1.2); heap(p, x + .2, y + .12, -8.05, .2, c, 1.2); } else { p.cyl(x, y + .12, -8.12, .23, .56, c, { seg: 6, open: 1 }); p.cyl(x, y + .68, -8.12, .23, .14, '#fffaf0', { seg: 6, open: 1, r2: .02 }); } } }
    p.awning(8.7, 5.5, -8.5, 7.2, 1.3, '#ff5f5f', '#fffaf0');
    p.box(4.45, 2.0, -8.38, 1.55, 2.75, .1, WB); [['🍉', 5], ['🍊', 2], ['🍇', 3], ['🍌', 1]].forEach(([a, n], i) => p.sign(4.45, 4.05 - i * .62, -8.3, `${a} ${n} xu`, { w: 1.35, h: .55, bg: '#2f5d4a', fg: '#ffffff', board: false }));
    p.box(12.2, 0, -7.2, .2, 4.7, .2, WB); p.box(12.2, 0, -7.2, 1, .14, 1, WB); p.box(12.2, 4.5, -6.6, .18, .18, 1.9, WB); p.post(12.2, -7.2, .5);
    p.part(12.2, 4.5, -6.1, q => { q.cyl(0, -.9, 0, .06, .9, '#7a8f3a', { seg: 5 }); for (let j = 0; j < 3; j++) for (let i = 0; i < 5; i++) q.at(0, -1 - j * .5, 0, i * 1.257 + j * .6, k => k.raw(new k.T.TorusGeometry(.42, .13, 3, 3, 1.5), 0, .1, .25 + .02 * j, 1 - j * .12, 1 - j * .12, 1, i % 2 ? '#ffe14d' : '#ffd02e', { ry: PI / 2, rz: PI * 1.15 })); bead(q, 0, -2.45, 0, .16, '#8a4a6a', { sy: 1.6 }); }, (g, t) => { g.rotation.z = Math.sin(t * 1.1) * .06; g.rotation.x = Math.sin(t * .8 + 1) * .05; });

    // ---- tường phải: giàn dưa, cửa sổ, vườn ươm
    p.at(12.8, 0, -1.5, -PI / 2, q => {
      for (let i = 0; i < 6; i++) q.box(-2.5 + i, 0, 0, .1, 4.6, .1, WL); for (let j = 0; j < 4; j++) q.box(0, 1 + j * 1.1, .06, 5.3, .09, .08, WL);
      for (let i = 0; i < 34; i++) { const x = -2.5 + (i * 7 % 34) / 33 * 5, y = .5 + (i * 11 % 17) / 16 * 4.1; face(q, x, y, .14 + (i % 4) * .05, .34 + (i % 3) * .05, ['#5bbf50', '#7ed06a', '#4aa84e'][i % 3], { seg: 5, sy: .85, rz: i, rx: -.25 }); }
      for (const [x, y, r] of [[-1.7, 2.9, .48], [.1, 1.8, .55], [1.8, 3.2, .45]]) { melon(q, x, y, .5, r, 8, 5); q.cyl(x, y + r * .9, .4, .035, .5, '#4d7a35', { seg: 4 }); } for (const [x, y] of [[-.8, 3.9], [1, 2.6], [2.3, 1.5], [-2.2, 1.4]]) { face(q, x, y, .36, .2, '#ffd23f', { seg: 5, rx: -.2 }); face(q, x, y, .4, .08, '#ff9f43', { seg: 5, rx: -.2 }); }
      q.solid(0, 0, 5.2, .5);
    });
    p.window(12.92, 2.3, 3.2, 2, 2, -PI / 2, '#fffaf0'); p.sign(12.9, 2.6, 6.2, svgHat, { w: 2.8, h: 1.4, ry: -PI / 2 }); p.box(12.97, 2.5, 6.2, .08, 1.6, 3, '#7ed957');
    p.box(10.5, 0, 1.4, 3.9, .62, .95, '#c98a4b', { solid: true }); p.box(10.5, .1, 1.89, 3.9, .16, .05, WL, { flat: 1 }); p.box(10.5, .36, 1.89, 3.9, .16, .05, WL, { flat: 1 }); p.slab(10.5, 1.4, 3.7, .78, '#7a4a2c', .66); p.sign(10.5, .12, 1.95, 'VƯỜN ƯƠM', { w: 1.6, h: .42, bg: '#eaf8d8', fg: '#2f8f45', board: false });
    const h0 = bag(), hI = {};
    p.part(10.5, .66, 1.4, q => { for (let i = 0; i < 5; i++) { hI['s' + i] = h0.add(q, k => k.cyl(0, 0, 0, .04, 1, '#5bbf50', { seg: 5, open: 1 })); hI['l' + i] = h0.add(q, k => { for (const s of [-1, 1]) face(k, s * .19, .04, .02, .2, '#6fd05c', { seg: 6, sy: .62, rx: -.9, ry: s * .3 }); }); hI['m' + i] = h0.add(q, k => { for (const s of [-1, 1]) face(k, s * .22, 0, .1, .23, '#4aa84e', { seg: 6, sy: .62, rx: -.8, ry: s * .3 }); }); hI['h' + i] = h0.add(q, k => { for (let j = 0; j < 5; j++) face(k, Math.cos(j * 1.257) * .13, Math.sin(j * 1.257) * .13, 0, .11, '#ffd23f', { seg: 5 }); face(k, 0, 0, .02, .09, '#ff9f43', { seg: 6 }); }); hI['q' + i] = h0.add(q, k => melon(k, 0, 0, 0, .26, 8, 3)); } }, (g, t) => {
      h0.bind(g); for (let i = 0; i < 5; i++) { const u = clamp(S.hat.g + (S.hat.d ? S.hat.d[i] : 0), 0, 4), x = -1.5 + i * .75, sw = Math.sin(t * 1.6 + i) * .04, H = u < 1 ? u * .3 : u < 2 ? .3 + (u - 1) * .35 : .65 + (Math.min(u, 3) - 2) * .15; h0.put(hI['s' + i], x, 0, 0, H > .02 ? 1 : 0, { sy: H, rz: sw }); const xx = x - sw * H;
        h0.put(hI['l' + i], xx, H, 0, clamp(u, 0, 1) * .8 + clamp(u - 1) * .25); h0.put(hI['m' + i], xx, H * .5, 0, clamp(u - 1)); h0.put(hI['h' + i], xx, H + .16, .08, clamp((u - 2) * 1.1) * clamp((4 - u) * 2) * 1.15, { rx: -.35 }); h0.put(hI['q' + i], x + .2, .22, .22, clamp((u - 3.3) / .7)); }
    });
    p.cyl(12.4, 0, 2.8, .28, .5, '#4db8f0', { seg: 9 }); p.cyl(12.3, .28, 2.8, .06, .55, '#4db8f0', { seg: 5, rz: 1 }); vong(p, 12.6, .5, 2.8, .2, .04, '#2f8fd0', { seg: 8 });                                  // bình tưới

    // ---- bàn mặt cười: mâm tròn nghiêng
    p.cyl(-8.6, 0, 2.4, .5, .6, WB, { seg: 9 }); p.post(-8.6, 2.4, 1.5); for (const [x, c] of [[-10.9, '#ff9a2e'], [-6.3, '#8a5ad1']]) { p.cyl(x, 0, 2.7, .42, .5, '#c98a4b', { r2: .55, seg: 8, open: 1 }); for (let i = 0; i < 4; i++) heap(p, x + Math.cos(i * 1.57) * .25, .42, 2.7 + Math.sin(i * 1.57) * .25, .26, c); heap(p, x, .56, 2.7, .26, c); }
    const m0 = bag(), mI = {};
    p.part(-8.6, .82, 2.4, q => {
      mI.ban = m0.add(q, k => { k.cyl(0, -.16, 0, 1.75, .14, '#c98a4b', { seg: 24 }); dia(k, 0, 0, 1.6, '#ffffff', 0, 24); dia(k, 0, 0, 1.42, '#ffe3a3', .03, 24); });
      for (let i = 0; i < 2; i++) { mI['e' + i] = m0.add(q, k => { k.cyl(0, 0, 0, .27, .1, '#ffffff', { seg: 10 }); }); mI['p' + i] = m0.add(q, k => { dia(k, 0, 0, .13, INK, .115, 10); dia(k, .05, -.05, .045, '#ffffff', .125, 6); }); mI['c' + i] = m0.add(q, k => heap(k, 0, 0, 0, .2, '#ff9fb2', .6)); }
      mI.n = m0.add(q, k => { heap(k, 0, 0, 0, .19, '#ffffff', 1.1); bead(k, 0, .19, 0, .07, '#4aa84e', { sy: .4 }); }); for (let i = 0; i < 7; i++) mI['m' + i] = m0.add(q, k => heap(k, 0, 0, 0, .18, '#ffffff', .95)); for (let i = 0; i < 5; i++) mI['t' + i] = m0.add(q, k => { k.raw(new k.T.TorusGeometry(.32, .1, 4, 4, 1.7), 0, .06, .3, 1, 1, 1, '#ffffff', { rx: -PI / 2, rz: .7 }); });
    }, (g, t) => {
      const s = S.mat; m0.bind(g); g.rotation.x = .42; m0.put(mI.ban, 0, 0, 0); let j = 0; const N = 17, fly = (id, x, z, o) => { const u = s.u >= 1 ? 1 : clamp((s.u * (N + 2) - j) / 2), side = j++ % 2 ? 1 : -1; m0.put(id, x + (side * 2.25 - x) * (1 - u), .06 + Math.sin(u * PI) * .7, z + (.25 - z) * (1 - u), u > 0 ? 1 : 0, o); };
      const w = s.u >= 1 && s.wink > 0 && Math.sin(t * 7) > .3 ? .12 : 1; for (let i = 0; i < 2; i++) { const x = i ? .5 : -.5; fly(mI['e' + i], x, -.4, { c: s.eye, sz: i ? w : 1 }); fly(mI['p' + i], x, -.4, { sz: i ? w : 1 }); } fly(mI.n, 0, 0, { c: s.nose });
      MIENG.forEach(([x, z], i) => fly(mI['m' + i], x, z - .02, { c: s.mouth })); fly(mI.c0, -.95, .1); fly(mI.c1, .95, .1); TOC.forEach(([x, z], i) => fly(mI['t' + i], x, z + .05, { c: s.hair, ry: -x * .7 })); });

    // ---- cân bập bênh
    p.box(5.4, 0, 3.6, 1.5, .16, .9, '#d9483f'); p.cone(5.4, .14, 3.6, .55, .72, '#ff6b5e', { seg: 4, ry: PI / 4 }); p.solid(5.4, 3.6, 3.6, .9);
    const c0 = bag(), cI = {};
    p.part(5.4, .86, 3.6, q => { cI.b = c0.add(q, k => { k.box(0, -.07, 0, 3.2, .14, .24, '#ffd23f'); k.ball(0, 0, .14, .16, '#d9483f', { seg: 7, sz: .5 }); }); for (const s of ['l', 'r']) cI[s] = c0.add(q, k => { k.cyl(0, .02, 0, .1, .14, '#aeb8c8', { seg: 6 }); k.cyl(0, .12, 0, .42, .16, '#ff9f43', { r2: .74, seg: 14, open: 1 }); dia(k, 0, 0, .8, '#ff8a3a', .275, 14); dia(k, 0, 0, .69, '#fffaf0', .285, 14); }); }, (g, t, dt = .016) => { const s = S.can; c0.bind(g); s.v += ((s.to - s.a) * 60 - s.v * 5) * Math.min(dt, .033); s.a = clamp(s.a + s.v * Math.min(dt, .033), -.32, .32); const a = s.a + Math.sin(t * 1.3) * .012; c0.put(cI.b, 0, 0, 0, 1, { rz: a }); c0.put(cI.l, -Math.cos(a) * 1.5, -Math.sin(a) * 1.5, 0); c0.put(cI.r, Math.cos(a) * 1.5, Math.sin(a) * 1.5, 0); });

    // ---- trên tường: dây cờ, dây đèn, nẹp sọc, kệ mứt, rổ treo
    const CO = ['#ff5f5f', '#ffd23f', '#57bf62', '#5fb8f3'], fl = i => 7.2 - Math.sin(((i + .5) / 24 * 3) % 1 * PI) * .5;
    for (const k of [-1, 1]) p.at(k * 12.94, 0, 0, -k * PI / 2, q => { for (let i = 0; i < 24; i++) q.raw(tri(q.T), -8 + (i + .5) / 24 * 16, fl(i), 0, .3, .5, 1, CO[i % 4], { flat: 1 }); });
    for (const [a, b] of [[-12.6, -3.6], [3.7, 12.6]]) for (let i = 0; i < 11; i++) { const u = (i + .5) / 11; p.raw(tri(p.T), a + (b - a) * u, 7.3 - Math.sin(u * PI) * .5, -8.44, .3, .5, 1, CO[i % 4], { flat: 1 }); }
    for (const k of [-1, 1]) { tuong(p, k, 1.05, 8.4 / 2 + .05, 8.3, .1, '#8fd66a'); tuong(p, k, .15, 8.4 / 2 + .05, 8.3, .9, '#d8f0b8'); }

    // ---- phía trước: xe đẩy, đống dưa, bao tải (đều thấp)
    p.at(-4.6, 0, 5.3, .35, q => { q.box(0, .42, 0, 1.9, .42, 1.1, '#4db8f0'); q.box(0, .5, .56, 1.9, .12, .04, '#fffaf0', { flat: 1 }); for (const x of [-.6, .6]) for (const z of [-.6, .6]) q.cyl(x, .26, z - .05, .26, .1, '#4b5d78', { rx: PI / 2, seg: 9 }); for (let i = 0; i < 6; i++) heap(q, -.6 + (i % 3) * .6, .8, i > 2 ? .25 : -.25, .33, i % 2 ? '#ff9a2e' : '#ffd23f', .95); q.box(1.2, .75, 0, .1, .1, 1, '#4b5d78'); for (const z of [-.45, .45]) q.box(1.05, .7, z, .4, .08, .08, '#4b5d78'); q.solid(0, 0, 2.4, 1.3); });
    [[11.6, 5.4, .55], [10.5, 5.9, .5], [11.9, 6.6, .48]].forEach(([x, z, r]) => melon(p, x, r * .92, z, r, 8, 5)); p.solid(11.4, 6, 2.6, 2);
    for (const [x, z, c] of [[-11.8, 5.6, '#e6cfa0'], [-10.8, 6.4, '#f0dcb4']]) { p.ball(x, .42, z, .55, c, { seg: 8, sy: .85 }); p.cyl(x, .76, z, .3, .16, c, { r2: .42, seg: 8, open: 1 }); heap(p, x, .8, z, .33, '#a8c94a', .5); } p.solid(-11.3, 6, 2.2, 1.9);
  }

  // ---------- giúp cho các chỗ chơi: toạ độ trong phòng, đợi theo giờ của phố, đưa hai bé về đúng chỗ
  const at = (x, z) => ({ x: C.in.x + x, z: C.in.z + z }), wait = (m, ms) => m.tween(ms, () => {}), note = (f, d = .25, ty = 'triangle', v = .2, to) => G.BK.note(f, d, ty, v, to);
  const shot = (m, x, y, z, dist, pitch, yaw = 0) => m.shot({ ...at(x, z), y, yaw, dist, pitch });
  const put = (m, f, x, y, z, o) => m.prop(f, C.in.x + x, y, C.in.z + z, { shadow: false, ...o });
  async function stand(m, a, b) {
    const A = at(a[0], a[1]), B = at(b[0], b[1]), L = C.pal; L.spot = B; await m.walk(A.x, A.z); P.yaw = a[2]; for (let i = 0; i < 6 && Math.hypot(L.x - B.x, L.z - B.z) > 1.3; i++) await wait(m, 200);
    const x = P.x, z = P.z, u0 = L.x, w0 = L.z; await m.tween(260, u => { P.x = x + (A.x - x) * u; P.z = z + (A.z - z) * u; L.x = u0 + (B.x - u0) * u; L.z = w0 + (B.z - w0) * u; L.v = 0; }); P.yaw = a[2]; L.yaw = b[2];
  }
  const cheer = async m => { P.yaw = C.pal.yaw = 0; C.pal.anim = 'cheer'; G.sfx('win'); await Promise.all([m.play('cheer', 1500), wait(m, 1500)]); C.pal.anim = null; };
  const start = m => {   // khi thoát giữa chừng, khung dọn xong vẫn gọi f của tween thêm một khung: chặn lại để không ghi đè trạng thái vừa dọn
    let on = true; const tw = m.tween; m.tween = (ms, f) => tw(ms, u => { if (on) f(u); }); m.freeze(true); m.clean(() => { on = false; C.pal.anim = null; P.anim = 'idle'; });
  };

  C.room({
    id: 'r_market', block: 'market', door: [1.6, -5.4], icon: '🍉', name: 'Kho Trái Cây', size: [26, 17], high: 7.7, wall: '#fff0cf', floor: '#f0c890', plank: '#dba968', bg: '#ffe7b8', build,
    people: [
      { look: (C.npcs.nmarket && C.npcs.nmarket.look) || { kind: 'cat', color: '#ffc27a', top: GR, sleeve: LG, shoes: '#ff5f5f', apron: '#fffaf0', s: 1.12 }, at: [8.6, -6.75], face: 0 },
      { look: { kind: 'bear', top: '#4db8f0', hat: 'hard', hatColor: '#ffd23f' }, at: [-11.4, -5], face: .5 }],
    spots: [
      { // ---- 1. thả trái cây vào phễu, nước đúng màu dâng trong bình, rót hai ly để lại trên quầy
        id: 'ep', at: [0, -2.9], icon: '🥤', name: 'Ép nước trái cây', h: 3.4, lines: () => JU.flatMap(j => [j.v, j.n, EN(j.e)]).concat('Hai ly cho hai anh em mình!', EN('Fruit goes in!'), EN('Two cups for us!')),
        async run(m) {
          const j = JU[pick('ep', JU.length)], s = S.ep, L = C.pal; start(m); m.clean(() => { s.spin = .6; s.flow = 0; s.ly.forEach(y => { y.x = y.z = null; y.k = y.u = 1; }); });
          shot(m, 0, 3.3, -5.6, 11.8, .2); if (s.ly.length > 4) { const cu = s.ly; await m.tween(400, u => cu.forEach(y => { y.k = 1 - u; })); s.ly = []; } const l0 = s.lv; await Promise.all([stand(m, [-4.5, -4.1, 1.9], [4.5, -4.1, -1.9]), m.tween(900, u => { s.lv = l0 * (1 - u); })]); s.c = j.c;
          const talk = m.say(both(j.v, 'Fruit goes in!')); talk.catch(() => {});
          for (let i = 0; i < 5; i++) { const o = i % 2 ? 1 : -1, f = put(m, p => QUA[j.q](p, 0, 0, 0, 1.25), o * 4.3, 2.4, -4.2); if (o < 0) P.anim = 'hold'; else L.anim = 'hold'; await wait(m, 160); note(330 + i * 60, .3, 'sine', .2, 620 + i * 60); f.move(C.in.x + (R() - .5) * .9, 6.4, C.in.z - 6.3, 620, 1.7).then(() => f.move(C.in.x, 5.2, C.in.z - 6.4, 220)).then(() => { f.remove(); G.sfx('pop'); }).catch(() => {}); await wait(m, 260); P.anim = 'idle'; L.anim = null; }
          await Promise.all([talk, wait(m, 700)]); for (let i = 0; i < 4; i++) setTimeout(() => G.BK.noise(.6, 500 + i * 160, .12), i * 420);
          await m.tween(2300, u => { s.spin = .6 + Math.sin(Math.min(1, u * 1.6) * PI / 2) * 17; s.lv = u; }); m.tween(900, u => { s.spin = 17.6 - 17 * u; }).catch(() => {});
          const say2 = m.say(both(j.n, j.e)); say2.catch(() => {}); shot(m, 0, 2.6, -5.2, 9.2, .2);
          for (let i = 0; i < 2; i++) { const y = { c: j.c, u: 0, k: .01, x: 1.95, z: -4.85 }, n = s.ly.push(y) - 1, [a, b] = LY(n); await m.tween(250, u => { y.k = Math.max(.01, u); }); s.flow = 1; note(420, 1, 'sine', .12, 900); await m.tween(1000, u => { y.u = u; s.lv = 1 - (i + u) * .42; }); s.flow = 0; G.sfx('pop'); await m.tween(750, u => { y.x = 1.95 + (a - 1.95) * u; y.z = -4.85 + (b + 4.85) * u + Math.sin(u * PI) * .45; }); y.x = y.z = null; }
          await say2; await Promise.all([m.say(both('Hai ly cho hai anh em mình!', 'Two cups for us!')), cheer(m)]);
        },
      },
      { // ---- 2. ròng rọc kéo sọt lên gác, sọt ở lại trên gác
        id: 'rong', at: [-6.6, -4.2], icon: '🧺', name: 'Kéo sọt lên gác', h: 3.6, lines: () => SOT.flatMap(s => [s.v, EN(s.e)]).concat('Hai anh em cùng kéo dây nào!', 'Ròng rọc giúp mình kéo đồ nặng lên cao.', EN('Pull! Pull! Pull!'), EN('The wheel helps us lift!')),
        async run(m) {
          const s = S.kho, L = C.pal; start(m); m.clean(() => { Object.assign(s, { x: -7.3, y: 0, k: 1, tay: 0, hy: null, hk: 1, gk: 1 }); }); if (s.gac.length >= GAC.length) { await m.tween(400, u => { s.gk = 1 - u; }); s.gac = []; s.gk = 1; } const o = SOT.find(q => q.c === s.c) || SOT[0], n = s.gac.length, [gx, gy] = GAC[n];
          shot(m, -8, 3.5, -6, 11.6, .16); await stand(m, [-5.2, -5.95, -1.5], [-3.95, -3.75, -2.3]); const talk = m.say(both('Hai anh em cùng kéo dây nào!', 'Pull! Pull! Pull!')); talk.catch(() => {});
          for (let i = 0; i < 4; i++) { const y = s.y; P.anim = L.anim = 'hold'; await m.tween(260, u => { s.tay = u * .55; }); P.anim = L.anim = 'idle'; note(196 + i * 50, .5, 'sawtooth', .05, 262 + i * 50); await m.tween(620, u => { s.tay = .55 - u * .95; s.y = y + u * 1.22; }); await m.tween(160, u => { s.tay = -.4 + .4 * u; }); }
          await talk; const say = m.say(both('Ròng rọc giúp mình kéo đồ nặng lên cao.', 'The wheel helps us lift!')); say.catch(() => {}); await m.tween(1500, u => { s.x = -7.3 + (gx + 7.3) * u; }); const y = s.y; await m.tween(650, u => { s.y = y + (gy - y) * u; }); G.BK.noise(.2, 200, .3); G.sfx('pop');
          s.gac.push(o.c); s.k = 0; s.hy = gy; await m.tween(500, u => { s.hy = gy + (4.88 - gy) * u; }); await say; await Promise.all([m.say(both(o.v, o.e)), cheer(m)]);
          await m.tween(700, u => { s.x = gx + (-7.3 - gx) * u; s.hy = 4.88 * (1 - u); }); s.y = 0; s.hy = null; s.c = SOT[pick('sot', SOT.length)].c; await m.tween(300, u => { s.k = Math.max(.01, u); });
        },
      },
      { // ---- 3. cô Mèo cắt đôi quả, xem hạt bên trong
        id: 'cat', at: [8.5, -3.85], icon: '🔍', name: 'Xem hạt bên trong', h: 3.6, lines: () => CAT.flatMap(c => [c.v, EN(c.e)]).concat('Dao sắc, để cô Mèo cắt nhé!', 'Bên trong có gì nhỉ?', EN('Kitty cuts. We watch!'), EN('What is inside?')),
        async run(m) {
          const k = pick('cat', CAT.length), f = C.in.folk[0], pose = f.v.pose; let arm = 0; start(m); f.v.pose = (a, t) => { pose('idle', t); f.v.g.rotation.y = 0; f.v.J.armR.rotation.x = -1.15 - arm * .8; f.v.J.armL.rotation.x = -.75; }; m.clean(() => { f.v.pose = pose; f.v.J.armL.rotation.x = f.v.J.armR.rotation.x = 0; });
          shot(m, 8.6, 1.9, -5.5, 7.4, .42); await stand(m, [5.6, -4.7, 1.7], [11.7, -4.7, -1.7]);
          const H = [0, 1].map(s => put(m, p => half(p, k, s), 8.6, 1.85, -5.15)), set = (o, y) => H.forEach((h, i) => { const s = i ? 1 : -1; h.g.rotation.set(-.42 * o, -s * PI / 2 * (1 - o), 0, 'XYZ'); h.g.position.set(C.in.x + 8.6 + s * o * .66, .14 + y, C.in.z - 5.15); }), R0 = [.62, .59, .48, .6, .66][k], y0 = 1.2 + R0;
          set(0, 3.2); await m.tween(450, u => set(0, 3.2 + (y0 - 3.2) * u)); G.sfx('pop'); const talk = m.say(both('Dao sắc, để cô Mèo cắt nhé!', 'Kitty cuts. We watch!')); talk.catch(() => {});
          const D = put(m, p => { p.box(0, -.04, .55, .06, .42, 1.15, '#aebccd', { top: '#ffffff' }); p.box(0, .08, -.25, .13, .2, .5, '#7a5236'); }, 7.95, 1.75, -6, { ry: .25 }), dy = v => { D.g.position.y = .14 + v; arm = clamp((v - 1.2) / 1.6); }, dx = u => { D.g.position.x = C.in.x + 7.95 + u * .5; D.g.position.z = C.in.z - 6 + u * .3; D.g.rotation.y = .25 * (1 - u); }; dy(1.75);
          await talk; await m.say(both('Bên trong có gì nhỉ?', 'What is inside?')); await m.tween(600, u => { dx(u); dy(1.75 + u * (y0 - .4)); }); await m.tween(260, u => dy(y0 + 1.35 - u * (y0 + .15))); G.BK.noise(.12, 900, .3); note(180, .15, 'square', .08); await wait(m, 250); await m.tween(350, u => { dy(1.2 + u * 1.5); D.g.position.x = C.in.x + 8.45 - u * .75; }); D.remove(); arm = 0;
          shot(m, 8.6, 1.7, -5.2, 5.2, .5); G.sfx('star'); await m.tween(900, u => set(u, y0 + u * .06)); await m.say(both(CAT[k].v, CAT[k].e)); await wait(m, 1100); await m.tween(500, u => { H.forEach((h, i) => { h.g.rotation.z = Math.sin(u * PI * 4) * .12 * (i ? 1 : -1); }); }); shot(m, 8.6, 1.9, -5.3, 7.6, .4); await cheer(m); { const a = at(6, -3.6); await m.walk(a.x, a.z); }
        },
      },
      { // ---- 4. xếp mặt cười trên mâm, mặt cười ở lại
        id: 'mat', at: [-8.6, .1], icon: '😊', name: 'Mặt cười trái cây', h: 2.8, lines: () => MIE.flatMap(a => [a[1], EN(a[2])]).concat('Mình xếp mặt cười bằng trái cây nhé!', 'Bạn trái cây nháy mắt với con kìa!', EN('Make a fruit face!'), EN('Wink! Hello, fruit face!')),
        async run(m) {
          const s = S.mat, L = C.pal; start(m); m.clean(() => { s.u = 1; s.wink = 0; }); shot(m, -8.6, 1.1, 2, 6.6, .72); await stand(m, [-10, .35, .5], [-7.2, .35, -.5]);
          if (s.u >= 1) { G.sfx('pop'); await m.tween(700, u => { s.u = .999 * (1 - u); }); } const k = MIE[pick('mie', MIE.length)]; Object.assign(s, { u: 0, mouth: k[0], eye: ['#8a5ad1', '#7cc93c', '#4a6fd8', '#ff9a2e'][pick('eye', 4)], nose: ['#ff3f5e', '#ff9a2e', '#ffd23f'][pick('nose', 3)], hair: ['#ffd83a', '#6fbf4a', '#ff8a3a'][pick('hair', 3)] });
          const talk = m.say(both('Mình xếp mặt cười bằng trái cây nhé!', 'Make a fruit face!')); talk.catch(() => {}); let n = 0; P.anim = L.anim = 'hold';
          await guardTween(m, 6200, u => { s.u = u * .999; const i = Math.floor(u * 17); if (i > n) { n = i; note([262, 294, 330, 392, 440][i % 5] * (i > 8 ? 2 : 1), .18, 'triangle', .16); } }); s.u = 1; P.anim = 'idle'; L.anim = null; await talk;
          await m.say(both(k[1], k[2])); s.wink = 1; G.sfx('star'); await m.say(both('Bạn trái cây nháy mắt với con kìa!', 'Wink! Hello, fruit face!')); await cheer(m);
        },
      },
      { // ---- 5. cân bập bênh: quả nặng làm cân nghiêng, hai quả giống nhau thì cân nằm ngang
        id: 'can', at: [5.4, 1.9], icon: '⚖️', name: 'Cân trái cây', h: 2.6, lines: () => NANG.flatMap(a => NHE.map(b => `${a[1]} nặng hơn ${b[1]}!`).concat(EN(`The ${a[2]} is heavy!`))).concat('Con đoán xem bên nào nặng hơn?', 'Hai bên bằng nhau, cân nằm ngang!', EN('Which one is heavy?'), EN('Now they are the same!')),
        async run(m) {
          const A = NANG[pick('nang', 2)], B = NHE[pick('nhe', 3)], sd = R() < .5 ? -1 : 1, s = S.can, W = {}, wt = {}; start(m); m.clean(() => { s.to = 0; }); shot(m, 5.4, 1.5, 3, 7.8, .3); await stand(m, [2.25, 2.9, .9], [8.7, 2.9, -.9]);
          const low = { dua: .52, thom: .52, dau: .4, cam: .3, chuoi: .2 }, hop = { '-1': 0, 1: 0 }, tick = () => { for (const k of [-1, 1]) if (W[k] && W[k].on) { const a = s.a; W[k].g.position.set(C.in.x + 5.4 + k * Math.cos(a) * 1.5, .14 + .86 + .27 + k * Math.sin(a) * 1.5 + W[k].h + hop[k], C.in.z + 3.6); } }; C.W.ticks.add(tick); m.clean(() => C.W.ticks.delete(tick));
          const bal = () => { const l = wt[-1] || 0, r = wt[1] || 0; s.to = l === r ? 0 : l > r ? .29 : -.29; }, drop = async (k, f, w, z, hoi) => { const q = put(m, p => QUA[f](p, 0, 0, 0, z), 5.4 + k * 2.15, 2.6, 3); q.h = low[f] * z; if (k < 0) P.anim = 'hold'; else C.pal.anim = 'hold'; await (hoi ? hoi() : wait(m, 200)); await q.move(C.in.x + 5.4 + k * 1.45, 1.35 + k * Math.sin(s.a) * 1.5 + q.h, C.in.z + 3.6, 520, .7); P.anim = 'idle'; C.pal.anim = null; W[k] = q; q.on = 1; wt[k] = w; bal(); if (w > 100) { G.BK.noise(.25, 150, .4); note(110, .3, 'sine', .35, 60); } else G.sfx('pop'); };
          await drop(-sd, B[0], 20, B[2]); await wait(m, 300); await drop(sd, A[0], 1500, A[3], () => m.say(both('Con đoán xem bên nào nặng hơn?', 'Which one is heavy?'))); m.tween(600, u => { hop[-sd] = Math.sin(u * PI) * .55; }).catch(() => {}); await wait(m, 900);
          await m.say(both(`${A[1]} nặng hơn ${B[1]}!`, `The ${A[2]} is heavy!`)); await wait(m, 900); const q = W[-sd]; q.on = 0; wt[-sd] = 0; await q.move(C.in.x + 5.4 - sd * 1.7, 2.7, C.in.z + 2.3, 500, .5); q.remove(); G.sfx('pop');
          await drop(-sd, A[0], 1500, A[3]); await wait(m, 1300); G.sfx('star'); await m.say(both('Hai bên bằng nhau, cân nằm ngang!', 'Now they are the same!')); await cheer(m);
        },
      },
      { // ---- 6. tưới hạt: nảy mầm, ra lá, ra hoa, ra quả. Mỗi lần chơi cây lớn thêm một bước và giữ nguyên
        id: 'hat', at: [10.4, -.1], icon: '🌱', name: 'Tưới hạt dưa', h: 2.8, lines: () => LON.slice(1).flatMap(a => [a[0], EN(a[1])]).concat('Con tưới nước cho cây nhé!', 'Mình gieo hạt mới nhé!', 'Cây cần nước và ánh nắng để lớn.', EN('Water the plants!'), EN('Plants need water and sun!')),
        async run(m) {
          const s = S.hat, moi = s.g >= 4, g1 = moi ? 1 : Math.round(s.g) + 1; start(m); m.clean(() => { s.g = g1; s.d = null; }); shot(m, 10.4, 1.4, .9, 7.4, .56); await stand(m, [7.55, .1, .5], [12.1, .15, -.3]);
          if (moi) { G.sfx('pop'); await m.tween(700, u => { s.g = 4 * (1 - u); }); const H = [0, 1, 2, 3, 4].map(i => put(m, p => bead(p, 0, 0, 0, .1, INK, { sy: 1.5 }), 9 + i * .75, 2, 1.4)); H.forEach((h, i) => h.move(h.x, .72, h.z, 500 + i * 120, .3).then(() => { h.remove(); G.sfx('pop'); }).catch(() => {})); }
          const talk = m.say(both(moi ? 'Mình gieo hạt mới nhé!' : 'Con tưới nước cho cây nhé!', 'Water the plants!')); talk.catch(() => {}); await wait(m, moi ? 1100 : 100);
          const B = put(m, p => { p.cyl(0, -.3, 0, .3, .52, '#4db8f0', { seg: 10 }); p.cyl(.2, -.1, 0, .07, .6, '#4db8f0', { seg: 6, rz: -1 }); p.cone(.62, .13, 0, .17, .2, '#2f8fd0', { seg: 8, rz: 2.1 }); p.ring(-.32, 0, 0, .22, .045, '#2f8fd0', { seg: 10 }); }, 9.2, 1.95, .75), N = Array.from({ length: 5 }, () => put(m, p => { for (let i = 0; i < 4; i++) bead(p, (i % 2) * .16 - .08, i * -.22, (i % 3) * .07, .055, '#5fc4ff', { sy: 1.5 }); }, 9, -5, 1.2));
          let bx = 8.6, on = 0; const tick = t => { B.g.position.x = C.in.x + bx; B.g.rotation.z = -.5 * on; N.forEach((n, i) => { const u = (t * 1.7 + i / 5) % 1; n.g.position.set(C.in.x + bx + .72 + u * .12, on > .9 ? 1.95 - u * u * 1.15 : -5, C.in.z + 1.05 + u * .3); }); }; C.W.ticks.add(tick); m.clean(() => C.W.ticks.delete(tick));
          P.anim = 'hold'; await m.tween(400, u => { on = u; }); const go = async (a, b) => { G.BK.noise(1.5, 2400, .08); await m.tween(1700, u => { bx = a + (b - a) * u; P.x = C.in.x + clamp(bx - 1.05, 7.55, 9.8); }); }; await go(8.6, 10.85); await talk; await go(10.85, 8.6); await m.tween(300, u => { on = 1 - u; }); P.anim = 'idle'; B.remove();
          const sun = put(m, p => { p.ball(0, 0, 0, .5, '#ffd23f', { seg: 12, flat: 1 }); for (let i = 0; i < 8; i++) p.cone(Math.cos(i * PI / 4) * .62, Math.sin(i * PI / 4) * .62, 0, .14, .32, '#ffb800', { seg: 4, rz: i * PI / 4 - PI / 2, flat: 1 }); for (const k of [-1, 1]) { bead(p, k * .16, .1, .47, .055, INK); bead(p, k * .28, -.06, .42, .07, '#ff9f80'); } p.raw(new p.T.TorusGeometry(.14, .025, 4, 6, PI), 0, -.02, .47, 1, 1, 1, '#a8434f', { rz: PI }); }, 12.6, 3, -.9);
          sun.move(C.in.x + 10.3, 3.85, C.in.z - .9, 900, .3).catch(() => {}); await m.say(both('Cây cần nước và ánh nắng để lớn.', 'Plants need water and sun!')); const g0 = moi ? 0 : s.g, d = [0, 1, 2, 3, 4].map(() => R() * .35); s.g = g0; [392, 494, 587, 784].forEach((f, i) => setTimeout(() => note(f, .4, 'sine', .15), i * 330));
          await m.tween(2000, u => { s.g = g0; s.d = d.map(q => clamp((u * 1.35 - q)) * (g1 - g0)); }); s.g = g1; s.d = null; G.sfx('star'); await m.say(both(...LON[g1])); await cheer(m);
        },
      }],
  });
  // như m.tween nhưng đều tay (không nhanh chậm ở hai đầu)
  function guardTween(m, ms, f) { return m.tween(ms, v => f(v < .5 ? Math.sqrt(v / 2) : 1 - Math.sqrt((1 - v) / 2))); }
})();

