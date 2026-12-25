// ===== Trong nhà: Phòng Phân Thư của Bưu Điện. Băng chuyền chạy thật, tay gạt đẩy thư vào ba thùng theo màu =====
// Sáu chỗ chơi: bang (băng chuyền), dau (dán tem, đóng dấu, bồ câu), can (cân gói hàng), ong (ống thư bay), hop (hộp thư có số), qua (gói quà).
// Đồ cử động của cả phòng đọc các biến chung B (băng chuyền), O (ống), H (cửa hộp thư), S (cân), D (bồ câu). run chỉ đổi biến, tick vẽ theo biến;
// đổi tạm thì trả lại bằng m.clean. Vật giống nhau (thư, con lăn, tay gạt) dùng InstancedMesh nên mỗi loại chỉ tốn một lượt vẽ.
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, sin = Math.sin, cos = Math.cos, EN = C.EN, both = (v, e) => (G.KID === 'bean' ? EN(e) : v);
  const RED = '#ee4350', DEEP = '#c92f40', CREAM = '#fff6e6', GOLD = '#ffcf45', BLUE = '#4aa9e0', NAVY = '#35548f', KRAFT = '#dda465', WOOD = '#b9774a', PINK = '#ff9fb2', MINT = '#8fdcc4', LILA = '#b7a2f2', INK = '#2b2140', STEEL = '#cfd6e2';
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), any = a => a[Math.floor(Math.random() * a.length)];
  const VN = ['', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín', 'mười', 'mười một', 'mười hai'], NE = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];

  // ---------- cọ nhỏ của phòng
  const geo = {}, own = (k, f) => geo[k] || (geo[k] = f(window.THREE));
  const quad = (p, x, y, z, w, h, c, o = {}) => p.raw(own('quad', T => new T.PlaneGeometry(1, 1)), x, y, z, w, h, 1, c, { flat: 1, ...o });
  const circ = (p, x, y, z, rx, ry, c, o = {}) => p.raw(own('circ' + (o.seg || 14), T => new T.CircleGeometry(1, o.seg || 14)), x, y, z, rx, ry, 1, c, { flat: 1, ...o });
  const tri = (p, x, y, z, w, h, c, o = {}) => p.raw(own('tri', T => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([-.5, 0, 0, 0, -1, 0, .5, 0, 0], 3)); g.computeVertexNormals(); return g; }), x, y, z, w, h, 1, c, { flat: 1, ...o });   // tam giác chúc xuống, cạnh trên ở y
  const up = (p, x, y, z, w, h, c) => p.raw(own('up', T => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([-.5, 0, 0, .5, 0, 0, 0, 1, 0], 3)); g.computeVertexNormals(); return g; }), x, y, z, w, h, 1, c, { flat: 1 });          // tam giác chỉ lên, đáy ở y
  const love = (p, x, y, z, k, c) => p.raw(own('love', T => { const s = new T.Shape(); s.moveTo(0, -.55); s.bezierCurveTo(-1.05, .2, -.55, .9, 0, .4); s.bezierCurveTo(.55, .9, 1.05, .2, 0, -.55); return new T.ShapeGeometry(s, 4); }), x, y, z, k, k, 1, c, { flat: 1 });
  // cọ tiết kiệm tam giác: bx là hộp bỏ mặt lưng và mặt đáy (máy quay luôn ở phía nam, trên cao), hoop là vòng 4 cạnh, orb là hạt tròn, cuff là đai ống không nắp
  const bx = (p, x, y, z, w, h, d, c, o = {}) => { if (o.solid) p.solid(x, z, w, d); return p.raw(own('bx', T => { const g = new T.BoxGeometry(1, 1, 1).translate(0, .5, 0), i = [...g.index.array]; g.setIndex([...i.slice(0, 18), ...i.slice(24, 30)]); return g; }), x, y, z, w, h, d, c, o); };
  const hoop = (p, x, y, z, r, k, c, o = {}) => p.raw(own(`hoop${(k / r).toFixed(2)}_${o.seg || 12}`, T => new T.TorusGeometry(1, k / r, 4, o.seg || 12)), x, y, z, r, r, r, c, o);
  const orb = (p, x, y, z, r, c, o = {}) => p.raw(own('orb', T => new T.SphereGeometry(1, 6, 4)), x, y, z, r, r * (o.sy || 1), r * (o.sz || 1), c, o);
  const cuff = (p, x, y, z, r, h, c, o = {}) => p.raw(own('cuff' + (o.seg || 10), T => new T.CylinderGeometry(1, 1, 1, o.seg || 10, 1, true)), x, y, z, r, h, r, c, { flat: 1, ...o });
  const tilt = (p, x, y, z, rx, ry, rz, fn) => { const T = p.T, old = p.M; p.M = old.clone().multiply(new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz)), new T.Vector3(1, 1, 1))); fn(p); p.M = old; };
  // chữ số ghép từ các vạch phẳng, cao 1 (nhân s)
  const SEG = ['abcdef', 'bc', 'abged', 'abgcd', 'fgbc', 'afgcd', 'afgedc', 'abc', 'abcdefg', 'abcdfg'], LINE = { a: [0, .5, 1], g: [0, 0, 1], d: [0, -.5, 1], f: [-.27, .25, 0], b: [.27, .25, 0], e: [-.27, -.25, 0], c: [.27, -.25, 0] };
  const num = (p, n, x, y, z, s, c) => { const t = String(n); [...t].forEach((k, i) => { const ox = x + (i - (t.length - 1) / 2) * .8 * s; for (const l of SEG[+k]) { const [a, b, flat] = LINE[l]; quad(p, ox + (k === '1' ? 0 : a) * s, y + b * s, z, (flat ? .7 : .17) * s, (flat ? .17 : .62) * s, c); } }); };
  const letter = (p, w, h, c = CREAM, flap = '#f3dcb8', seal = RED) => { quad(p, 0, 0, .035, w, h, c); tri(p, 0, h / 2, .045, w, h * .64, '#c9a57c'); tri(p, 0, h / 2, .055, w * .93, h * .56, flap); love(p, 0, -h * .07, .065, h * .19, seal); };
  const parcel = (p, x, y, z, w, h, d, c, rib, ry = 0) => p.at(x, y, z, ry, q => { bx(q, 0, 0, 0, w, h, d, c); quad(q, 0, h / 2, d / 2 + .012, w * .16, h, rib); quad(q, 0, h / 2, d / 2 + .02, w, h * .15, rib); quad(q, 0, h + .012, 0, w * .16, d, rib, { rx: -PI / 2 }); });
  const plant = (p, x, z, s = 1, pot = RED) => p.at(x, 0, z, 0, q => { q.cyl(0, 0, 0, .36, .6, pot, { r2: .48, seg: 10 });  for (let i = 0; i < 6; i++) orb(q, cos(i * 1.047) * .34, 1.15 + (i % 2) * .4, sin(i * 1.047) * .34, .25, ['#57b84a', '#7ccf62'][i % 2], { sy: 2.4, rz: -cos(i * 1.047) * .5, rx: sin(i * 1.047) * .5 }); q.post(0, 0, .5); }, s);

  // ---------- bốn hình tem (vẽ trong khung rộng 1, cao 1.2, tâm ở gốc)
  const PICS = [
    q => { quad(q, 0, 0, .02, .82, 1.02, '#bfe9fb'); quad(q, 0, -.4, .03, .82, .22, '#7ccf62'); quad(q, 0, -.2, .035, .05, .5, '#4aa84e'); circ(q, .13, -.25, .036, .13, .055, '#4aa84e', { rz: .5, seg: 8 }); for (let i = 0; i < 6; i++) circ(q, cos(i * 1.047) * .17, .16 + sin(i * 1.047) * .17, .04, .13, .13, '#ff7aa2', { seg: 10 }); circ(q, 0, .16, .05, .12, .12, GOLD, { seg: 10 }); },
    q => { quad(q, 0, 0, .02, .82, 1.02, '#3f9fd8'); quad(q, 0, -.42, .03, .82, .18, '#f3d79a'); circ(q, -.04, .02, .04, .26, .18, '#ff9f43'); tri(q, .32, .02, .035, .36, .22, '#ff7a3c', { rz: -PI / 2 }); quad(q, -.04, .02, .045, .07, .34, '#fffaf0'); circ(q, -.17, .07, .05, .045, .045, INK, { seg: 8 }); for (const [x, y, r] of [[-.3, .24, .04], [-.24, .36, .055], [-.33, .44, .03]]) circ(q, x, y, .04, r, r, '#dff6ff', { seg: 8 }); },
    q => { quad(q, 0, 0, .02, .82, 1.02, '#4b4a9a'); for (const [x, y] of [[-.3, .36], [.29, .2], [-.27, -.1], [.3, -.32], [.22, .42]]) circ(q, x, y, .03, .03, .03, '#fff3b0', { seg: 6 }); tri(q, 0, -.27, .03, .2, .2, '#ff9f43'); for (const s of [-1, 1]) tri(q, s * .15, -.1, .032, .2, -.2, RED, { rz: -s * .2 }); circ(q, 0, .04, .04, .15, .34, '#fffaf0'); circ(q, 0, .3, .042, .075, .09, RED, { seg: 10 }); circ(q, 0, .1, .05, .075, .075, '#6cc4ee', { seg: 10 }); },
    q => { quad(q, 0, 0, .02, .82, 1.02, '#ffe3ae'); circ(q, .18, .26, .03, .16, .16, '#ff7a5c'); up(q, .16, -.42, .034, .46, .44, '#8fcf9c'); up(q, -.12, -.42, .038, .52, .7, '#5fa87e'); up(q, -.12, .1, .042, .133, .18, '#ffffff'); quad(q, 0, -.44, .046, .82, .15, BLUE); for (const x of [-.2, .15]) quad(q, x, -.43, .05, .16, .025, '#dff6ff'); },
  ];
  const stamp = (q, k) => { quad(q, 0, 0, .008, .94, 1.14, '#fffdf6'); quad(q, 0, 0, -.008, .94, 1.14, '#e9dcc4', { ry: PI }); for (let i = 0; i < 7; i++) { for (const s of [-1, 1]) circ(q, -.42 + i * .14, s * .57, .008, .05, .05, '#fffdf6', { seg: 6 }); } for (let i = 0; i < 8; i++) for (const s of [-1, 1]) circ(q, s * .47, -.49 + i * .14, .008, .05, .05, '#fffdf6', { seg: 6 }); PICS[k](q); };
  const poster = (p, x, y, z, ry, s, k, fr) => p.at(x, y, z, ry, q => { q.box(0, -.72, -.05, 1.24, 1.44, .05, fr); q.at(0, 0, .01, 0, r => { quad(r, 0, 0, .008, 1.1, 1.3, '#fffdf6'); PICS[k](r); }); }, s);

  // ---------- đồ chơi nhỏ: dùng trong hộp thư, gói quà, ống thư
  const TOY = {
    gau: q => { q.ball(0, .34, 0, .32, '#a8744a', { seg: 9 }); q.ball(0, .3, .16, .2, '#f0d2a6', { seg: 8 }); q.ball(0, .82, 0, .28, '#a8744a', { seg: 10 }); for (const s of [-1, 1]) { q.ball(s * .2, 1.04, 0, .1, '#a8744a', { seg: 6 }); q.ball(s * .3, .42, .1, .12, '#8a5a34', { seg: 6 }); q.ball(s * .17, .1, .2, .13, '#8a5a34', { seg: 6 }); q.ball(s * .1, .87, .24, .035, INK, { seg: 5 }); } q.ball(0, .76, .24, .1, '#f0d2a6', { seg: 7 }); q.ball(0, .79, .33, .04, INK, { seg: 5 }); },
    xe: q => { q.soft(0, .16, 0, 1, .34, .56, RED, { b: .1 }); q.soft(-.04, .46, 0, .54, .32, .48, '#ff8a80', { b: .1 }); for (const s of [-1, 1]) { quad(q, -.04, .63, s * .247, .38, .2, '#cfeefd', { ry: s < 0 ? PI : 0 }); for (const x of [-.29, .29]) q.cyl(x, .17, s * .22, .16, .12, INK, { rx: s * PI / 2, seg: 9 }); } q.box(.5, .28, 0, .04, .1, .4, GOLD); },
    bong: q => { q.ball(0, .4, 0, .4, BLUE, { seg: 12 }); q.ring(0, .4, 0, .385, .05, CREAM, { seg: 16 }); q.ring(0, .4, 0, .385, .05, GOLD, { seg: 16, rx: PI / 2 }); },
    ech: q => { q.ball(0, .3, 0, .34, '#6cc95a', { seg: 10, sy: .85 }); q.ball(0, .24, .15, .23, '#d9f5b8', { seg: 8 }); for (const s of [-1, 1]) { q.ball(s * .17, .6, .1, .13, '#6cc95a', { seg: 7 }); q.ball(s * .17, .62, .2, .06, INK, { seg: 5 }); q.ball(s * .32, .12, .1, .15, '#57b84a', { seg: 6, sz: 1.5 }); } q.box(0, .36, .33, .2, .03, .03, '#2f7d3a'); },
    saoo: q => { q.raw(own('star', T => { const s = new T.Shape(); for (let i = 0; i < 10; i++) { const r = i % 2 ? .24 : .5, a = i * PI / 5; s[i ? 'lineTo' : 'moveTo'](sin(a) * r, cos(a) * r); } return new T.ExtrudeGeometry(s, { depth: .16, bevelEnabled: false }).translate(0, 0, -.08); }), 0, .48, 0, 1, 1, 1, GOLD); for (const s of [-1, 1]) circ(q, s * .1, .52, .09, .035, .05, INK, { seg: 6 }); quad(q, 0, .4, .09, .12, .03, '#d9663c'); },
    may: q => { q.raw(own('plane', T => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([0, 0, .6, -.5, .12, -.45, 0, 0, -.35, 0, 0, .6, 0, 0, -.35, .5, .12, -.45, 0, 0, .6, 0, -.24, -.4, 0, 0, -.35, 0, 0, .6, -.0, 0, -.35, 0, -.24, -.4, 0, 0, .6, 0, 0, -.35, -.5, .12, -.45, 0, 0, .6, .5, .12, -.45, 0, 0, -.35], 3)); g.computeVertexNormals(); return g; }), 0, .4, 0, 1.2, 1.2, 1.2, '#ffffff', { rx: -.5, ry: .8 }); },
    tim: q => { q.box(0, 0, 0, .95, .75, .05, '#fffdf6'); love(q, 0, .36, .035, .3, RED); for (const s of [-1, 1]) circ(q, s * .33, .58, .035, .06, .06, GOLD, { seg: 8 }); },
    banh: q => { q.cyl(0, .4, -.05, .4, .12, '#d99a52', { rx: PI / 2, seg: 16 }); for (const [x, y] of [[-.15, .55], [.15, .5], [0, .32], [-.2, .28], [.2, .25], [.02, .62]]) q.ball(x, y, .08, .055, '#6b4226', { seg: 5 }); },
  };
  const gift = (q, paper, rib) => { q.box(0, 0, 0, 1.36, 1.04, 1.16, paper); for (const [x, y] of [[-.42, .25], [.42, .3], [-.44, .78], [.4, .8], [-.18, .5]]) circ(q, x, y, .59, .07, .07, CREAM, { seg: 7 }); band(q, rib, 0); band(q, rib, 1); q.at(0, 1.05, 0, 0, r => bow(r, rib)); };
  const band = (q, c, k) => (k ? q.box(0, -.002, 0, 1.4, 1.065, .2, c) : q.box(0, -.002, 0, .2, 1.07, 1.2, c));
  const bow = (q, c) => { for (const s of [-1, 1]) { q.ring(s * .24, .16, 0, .2, .07, c, { seg: 12, rz: s * .3 }); q.box(s * .2, .0, .14, .13, .04, .42, c, { ry: s * .7 }); } q.ball(0, .12, .02, .12, c, { seg: 8 }); };

  // ---------- giúp vẽ nhiều bản sao trong một lượt: thay lưới của phần con bằng InstancedMesh
  let M4, V3, QT, EU, SC; const mats = () => { if (M4) return; const T = window.THREE; M4 = new T.Matrix4(); V3 = new T.Vector3(); QT = new T.Quaternion(); EU = new T.Euler(); SC = new T.Vector3(); };
  const many = (a, n) => { if (a.im) return a.im; mats(); const T = window.THREE, s = a.g.children[0], im = new T.InstancedMesh(s.geometry, s.material, n); im.frustumCulled = false; a.g.remove(s); a.g.add(im); return (a.im = im); };
  const put = (im, i, x, y, z, rx, ry, rz, s = 1) => im.setMatrixAt(i, M4.compose(V3.set(x, y, z), QT.setFromEuler(EU.set(rx, ry, rz)), SC.set(s, s, s)));

  // ---------- biến chung của phòng
  const BX = [-1.9, .9, 3.7], BC = [RED, GOLD, BLUE], BT = ['#ff8f95', '#ffe07a', '#8fd0f5'], BZ = -4.7, BY = 1.3;                    // ba thùng: chỗ, màu thùng, màu thư
  const B = { s: 0, v: .55, want: .55, lever: 0, count: false, fill: [2, 2, 2] }, L0 = -5.7, GAP = 1.55, N = 8, LEN = GAP * N;
  const MIX = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];                       // cứ ba lá liền nhau thì đủ ba màu, thứ tự đổi hoài
  const hash = (i, c) => { const v = sin(i * 12.99 + c * 78.23 + 3.1) * 43758.5; return v - Math.floor(v); };
  const O = { u: -1, on: 0, cap: null }, H = { a: Array(12).fill(0), last: Array(12).fill(0) }, S = { want: 0, v: 0, d: 0 }, D = { x: -12.35, y: 2.92, z: 3.3, yaw: 1.2, fly: 0, s: 1 }, HOME = { ...D };
  const W = 26, DP = 18;

  // đường ống: các điểm gãy khúc, góc bo tròn
  const PTS = [[-11.9, 1.75, -1.4], [-11.9, 6.35, -1.4], [-11.9, 6.35, -8.35], [11.9, 6.35, -8.35], [11.9, 6.35, 5.2], [11.9, 2.1, 5.2], [11.1, 1.35, 5.2]];
  let pipe = null; const road = () => {
    if (pipe) return pipe; const T = window.THREE, V = PTS.map(a => new T.Vector3(...a)), R = .8, out = new T.CurvePath(), bits = []; let from = V[0];
    for (let i = 1; i < V.length; i++) { const end = i === V.length - 1, a = V[i], r = Math.min(R, a.distanceTo(V[i - 1]) * .45, end ? 9 : a.distanceTo(V[i + 1]) * .45), k = end ? a : a.clone().add(V[i - 1].clone().sub(a).setLength(r)); const l = new T.LineCurve3(from, k); out.add(l); bits.push([l, 1]); if (!end) { const e = a.clone().add(V[i + 1].clone().sub(a).setLength(r)), c = new T.QuadraticBezierCurve3(k, a, e); out.add(c); bits.push([c, 4]); from = e; } }
    return (pipe = { path: out, bits });
  };

  C.room({
    id: 'r_post', block: 'post', door: [0, -4.1], icon: '📬', name: 'Phòng Phân Thư', size: [W, DP], wall: '#ffeccb', floor: '#f4d3a2', plank: '#e6bd86', bg: '#ffd9b0', high: 7,
    build(p) {
      const BK = -DP / 2;
      // ---- tường: ốp chân xanh, viền thư máy bay đỏ trắng xanh
      bx(p, 0, 0, BK + .06, W, 1.5, .1, '#8fd0f2'); for (const s of [-1, 1]) bx(p, s * (W / 2 - .05), 0, 0, .1, 1.5, DP, '#8fd0f2');
      bx(p, 0, 1.5, BK + .08, W, .3, .12, CREAM); for (let i = 0; i < 26; i++) quad(p, -12.5 + i, 1.65, BK + .15, .55, .22, i % 2 ? RED : NAVY);
      for (const s of [-1, 1]) { bx(p, s * (W / 2 - .07), 1.5, 0, .12, .3, DP, CREAM); for (let i = 0; i < 18; i++) quad(p, s * (W / 2 - .14), 1.65, -8.5 + i, .55, .22, i % 2 ? RED : NAVY, { ry: -s * PI / 2 }); }
      for (const s of [-1, 1]) { quad(p, s * (W / 2 - .03), 5.72, 0, 16.8, .05, NAVY, { ry: -s * PI / 2 }); for (let i = 0; i < 18; i++) tri(p, s * (W / 2 - .05), 5.72, -8.1 + i * .95, .72, .62, [RED, GOLD, BLUE, MINT, PINK][i % 5], { ry: -s * PI / 2 }); }   // dây cờ hai tường bên
      // thảm phong bì giữa phòng
      p.slab(0, 2.2, 7, 4.6, NAVY, .05); p.slab(0, 2.2, 6.6, 4.2, CREAM, .07); tri(p, 0, .082, .1, 6.6, 2.7, '#dcb98c', { rx: -PI / 2 }); tri(p, 0, .09, .1, 6.2, 2.45, '#ffeccb', { rx: -PI / 2 });
      tilt(p, 0, .1, 2.2, -PI / 2, 0, 0, q => love(q, 0, 0, 0, .75, RED));
      p.sign(0, 4.62, BK + .2, 'PHÒNG PHÂN THƯ', { w: 7, h: 1.05, bg: RED, fg: '#fffaf0', frame: GOLD });
      for (const s of [-1, 1]) { bx(p, s * 4.35, 4.75, BK + .2, .9, .62, .1, CREAM); tri(p, s * 4.35, 5.37, BK + .26, .9, .42, '#c9a57c'); tri(p, s * 4.35, 5.37, BK + .27, .82, .36, '#ffe1e6'); }

      // ---- kệ bưu kiện sau băng chuyền
      bx(p, -.6, 0, BK + .55, 11.2, 4.1, .1, '#d9975c'); for (let i = 0; i < 6; i++) bx(p, -6.1 + i * 2.2, 0, BK + .85, .14, 4.15, .7, WOOD); for (const y of [.05, 1.42, 2.72, 4.05]) bx(p, -.6, y, BK + .85, 11.3, .12, .72, WOOD);
      const PC = [KRAFT, PINK, MINT, KRAFT, GOLD, LILA, KRAFT, '#8fd0f5'], RC = [RED, CREAM, RED, BLUE, NAVY, CREAM, '#5dbb63', RED];
      for (let r = 0; r < 2; r++) for (let i = 0; i < 5; i++) { const x = -5 + i * 2.2, y = [1.54, 2.84][r], k = i * 3 + r * 5; parcel(p, x - .48, y, BK + .9, .8, .55 + (k % 3) * .16, .55, PC[k % 8], RC[k % 8]); if ((i + r) % 2) { parcel(p, x + .45, y, BK + .9, .75, .42, .5, PC[(k + 3) % 8], RC[(k + 3) % 8]); parcel(p, x + .42, y + .42, BK + .9, .5, .34, .42, PC[(k + 5) % 8], RC[(k + 5) % 8]); } else for (let j = 0; j < 5; j++) bx(p, x + .14 + j * .17, y, BK + .9, .1, .74 - (j % 3) * .08, .46, [CREAM, '#cfe8f8', '#ffe1e6', CREAM, '#ffeab0'][j], { rz: j === 4 ? .12 : 0 }); }
      p.solid(-.6, BK + .6, 11.4, 1.2);

      // ---- quầy gửi thư, bản đồ thành phố (đúng màu nền từng khu trong phố)
      p.at(-9.7, 0, -5.9, 0, q => {
        bx(q, 0, 0, 0, 4.7, 1.15, 1, BLUE, { solid: true }); bx(q, 0, 1.15, 0, 5, .16, 1.25, WOOD); bx(q, 0, 0, .52, 4.7, .2, .06, NAVY); q.sign(0, .36, .56, 'GỬI THƯ', { w: 2.5, h: .62, bg: CREAM, fg: NAVY, frame: GOLD });
        q.cyl(1.5, 1.31, .2, .26, .06, NAVY, { seg: 12 }); q.ball(1.5, 1.4, .2, .2, GOLD, { seg: 10, sy: .8 }); q.ball(1.5, 1.6, .2, .05, RED, { seg: 5 });
        for (let i = 0; i < 5; i++) bx(q, -1.55 + (i % 2) * .05, 1.31 + i * .07, .1, .9, .06, .6, [CREAM, '#cfe8f8', '#ffe1e6', CREAM, '#ffeab0'][i], { ry: (i % 3 - 1) * .1 });
        q.cyl(-.7, 1.31, -.15, .16, .4, RED, { seg: 8 }); for (let i = 0; i < 3; i++) bx(q, -.78 + i * .08, 1.6, -.15, .05, .5, .05, [GOLD, BLUE, '#5dbb63'][i], { rz: .15 - i * .15 });
        q.at(2, 1.31, -.2, 0, r => { r.cyl(0, 0, 0, .14, .24, PINK, { seg: 7, r2: .18 }); for (let i = 0; i < 3; i++) r.ball((i - 1) * .16, .42 + (i % 2) * .12, 0, .13, ['#ff7aa2', GOLD, '#ffffff'][i], { seg: 6 }); });
      });
      p.at(-9.6, 4.15, BK + .1, 0, q => {
        bx(q, 0, -1.55, 0, 4.1, 3.1, .1, WOOD); quad(q, 0, 0, .06, 3.84, 2.86, '#7d8698');
        for (const b of Object.values(C.blocks)) { const x = (b.at[0] - 2) * .75, y = (2 - b.at[1]) * .555; quad(q, x, y, .07, .6, .43, b.ground || '#9be07f'); const own2 = b.id === 'post'; quad(q, x, y - .05, .08, own2 ? .3 : .24, own2 ? .3 : .18, own2 ? RED : '#fffdf6'); up(q, x, y + (own2 ? .1 : .04), .085, own2 ? .36 : .32, .13, own2 ? GOLD : [RED, BLUE, '#5dbb63', '#ff9f43'][(b.at[0] + b.at[1] * 3) % 4]); }
        for (let i = 0; i < 4; i++) { quad(q, (i - 1.5) * .75, 0, .066, .02, 2.8, '#fffaf0'); quad(q, 0, (i - 1.5) * .555, .066, 3.8, .02, '#fffaf0'); }
      });

      // ---- băng chuyền: khung, máy đổ thư bên trái, máy cuối bên phải, máng trượt và ba thùng
      p.solid(-.25, BZ, 13.3, 2); bx(p, .3, .98, BZ, 10.6, .26, 1.36, '#5b6b80'); for (const z of [-.76, .76]) { bx(p, .3, .92, BZ + z, 10.6, .3, .14, BLUE); }
      for (const x of [-3.6, -.5, 2.3, 4.6]) for (const z of [-.6, .6]) bx(p, x, 0, BZ + z, .2, .95, .2, NAVY);
      p.at(-5.75, 0, BZ, 0, q => { q.soft(0, 0, 0, 2.1, 2.9, 2, RED, { b: .22 }); bx(q, 1.06, 1.24, 0, .06, 1, 1.3, '#8f2436', { flat: 1 }); bx(q, 1.1, 2.2, 0, .1, .16, 1.5, GOLD); bx(q, 0, .3, 1.01, 1.7, .16, .05, GOLD); q.cyl(-.1, 2.85, 0, .55, .9, GOLD, { r2: 1.05, seg: 14 }); q.cyl(-.1, 3.72, 0, .9, .04, '#c98f1c', { seg: 14, flat: 1 }); [[-.35, .3, .5, CREAM], [.25, .2, -.4, '#cfe8f8'], [0, -.2, .1, '#ffe1e6']].forEach(([x, z, r, c]) => tilt(q, x - .1, 3.98, z, -.35, 0, r, k => letter(k, .9, .62, c)));
        circ(q, 0, 1.75, 1.02, .5, .5, CREAM); hoop(q, 0, 1.75, 1.0, .5, .06, GOLD, { seg: 16 }); q.at(0, 1.75, 1.05, 0, k => { quad(k, 0, 0, 0, .62, .42, '#c9a57c'); quad(k, 0, 0, .01, .56, .36, '#fffdf6'); tri(k, 0, .18, .02, .56, .22, PINK); }); });
      p.at(5.75, 0, BZ, 0, q => { q.soft(0, 0, 0, 1.5, 2.1, 2, BLUE, { b: .2 }); bx(q, -.76, 1.24, 0, .06, .66, 1.3, NAVY, { flat: 1 }); for (let i = 0; i < 3; i++) circ(q, -.4 + i * .4, 1.5, 1.02, .14, .14, [RED, GOLD, '#7ed957'][i], { seg: 10 }); for (let i = 0; i < 4; i++) quad(q, 0, .45 + i * .18, 1.02, 1, .07, NAVY); });
      BX.forEach((x, i) => {
        bx(p, x, .86, BZ + 1.22, 1.24, .08, .95, '#8fa3c4', { rx: .42 }); for (const s of [-1, 1]) bx(p, x + s * .64, .9, BZ + 1.22, .07, .2, .98, BC[i], { rx: .42 });
        p.at(x, 0, -2.45, 0, q => { bx(q, 0, .08, 0, 1.9, .08, 1.3, NAVY); for (const s of [-1, 1]) { bx(q, s * .95, .1, 0, .1, .92, 1.4, BC[i]); bx(q, 0, .1, s * .68, 1.9, s < 0 ? .72 : .92, .1, BC[i]);  } bx(q, 0, .98, .68, 2.02, .08, .16, CREAM); circ(q, 0, .55, .74, .36, .36, CREAM); num(q, i + 1, 0, .55, .75, .42, i === 1 ? '#a86a00' : BC[i]); });
        bx(p, x, .92, BZ - 1.05, .8, .7, .5, NAVY); orb(p, x, 1.7, BZ - 1.05, .15, BC[i]);                                         // hộp đẩy phía sau
      });
      p.solid(-.2, -6.4, 13.2, 5.4); p.solid(-9.9, -7.2, 6.2, 3.6);                                                               // khu của nhân viên sau băng chuyền, sau quầy: bé đi vòng phía trước, không chui vào khe hẹp
      p.solid(-1, -2.6, 11.6, 2.2);                                                                                             // sau vạch vàng là chỗ của máy, bé không đi vào được
      for (let i = -2; i < 9; i++) { p.slab(-3 + i * .98, -1.45, .98, .26, i % 2 ? INK : GOLD, .06); }                                              // vạch an toàn, cần gạt đứng phía ngoài vạch
      p.at(-5.5, 0, -.75, 0, q => { bx(q, 0, 0, 0, .9, 1.1, .7, GOLD); bx(q, 0, 0, 0, 1.04, .14, .84, NAVY); bx(q, 0, .95, .06, .66, .1, .5, INK, { rx: .3 }); circ(q, -.2, .55, .36, .11, .11, RED, { seg: 10 }); circ(q, .2, .55, .36, .11, .11, '#7ed957', { seg: 10 }); q.solid(0, 0, .9, .7); });
      // phần cử động 1: cả hệ băng chuyền
      p.part(0, 0, 0, q => {
        const a = (B.k = {}), sub = (k, x, y, z, f) => { q.part(x, y, z, f); a[k] = q.parts[q.parts.length - 1]; };
        sub('belt', 0, 0, BZ, r => { for (let i = 0; i < 22; i++) { quad(r, -5.4 + i * .5, 1.3, 0, .5, 1.36, i % 2 ? '#4a4763' : '#5f5b80', { rx: -PI / 2 }); quad(r, -5.4 + i * .5, 1.26, .68, .5, .08, i % 2 ? '#3d3a55' : '#4a4763'); } });
        sub('roll', 0, 0, 0, r => { r.cyl(0, 0, -.06, .19, .12, STEEL, { rx: PI / 2, seg: 10 }); for (const k of [0, 1]) quad(r, 0, 0, .07, k ? .06 : .32, k ? .32 : .06, RED); });
        sub('let', 0, 0, 0, r => tilt(r, 0, .05, 0, -PI / 2, 0, 0, k => { k.box(0, -.36, 0, 1.02, .72, .08, '#ffffff', { flat: 1 }); tri(k, 0, .36, .05, 1.02, .45, '#b9b4b0'); tri(k, 0, .36, .06, .94, .39, '#f2eee8'); circ(k, 0, -.02, .07, .09, .09, '#8a8488', { seg: 8 }); }));
        sub('par', 0, 0, 0, r => { bx(r, 0, 0, 0, .78, .56, .7, '#ffffff'); quad(r, 0, .28, .356, .14, .56, '#fffdf6'); quad(r, 0, .565, 0, .14, .7, '#fffdf6', { rx: -PI / 2 }); quad(r, 0, .57, 0, .78, .12, '#fffdf6', { rx: -PI / 2 }); });
        sub('pile', 0, 0, 0, r => { r.box(0, -.3, 0, .86, .6, .07, '#ffffff', { flat: 1 }); tri(r, 0, .3, .04, .86, .38, '#b9b4b0'); tri(r, 0, .3, .05, .78, .32, '#f2eee8'); });
        sub('push', 0, 0, 0, r => { bx(r, 0, 0, -.5, .16, .16, 1, STEEL); bx(r, 0, -.16, .04, 1, .5, .16, '#ffffff'); });
        sub('lever', -5.5, 1.05, -.7, r => { r.cyl(0, 0, 0, .07, .9, STEEL, { seg: 6 }); r.ball(0, .98, 0, .2, RED, { seg: 9 }); });
        sub('lamp', -5, 3, BZ + .55, r => { r.cyl(0, -.12, 0, .3, .14, NAVY, { seg: 10 }); r.ball(0, .16, 0, .27, '#ff5d3c', { seg: 9 }); bx(r, 0, .02, 0, .16, .3, .56, '#fff3b0', { flat: 1 }); });
      }, (g, t, dt) => {
        const T = window.THREE, k = B.k; B.v += (B.want - B.v) * Math.min(1, dt * 2.2); B.s += B.v * dt; k.belt.g.position.x = (B.s % 1) - .5;
        const ro = many(k.roll, 10); for (let i = 0; i < 10; i++) put(ro, i, -4.3 + i * 1.02, 1.07, BZ + .85, 0, 0, -B.s / .19); ro.instanceMatrix.needsUpdate = true;
        const le = many(k.let, N), pa = many(k.par, N), pu = many(k.push, 3), ext = [0, 0, 0], col = B.col || (B.col = BT.map(c => new T.Color(c)));
        for (let i = 0; i < N; i++) {
          const u = B.s + i * GAP, cyc = Math.floor(u / LEN), x = L0 + u % LEN, ord = cyc * N - i + N, c = MIX[Math.floor(hash(Math.floor(ord / 3), 5) * 6)][ord % 3], box = hash(i + 40, cyc) > .62, w = x - BX[c], f = clamp(w / 1.15);
          let px = x, y = BY, z = BZ, rx = 0, s = 1; if (w > 0) { ext[c] = Math.max(ext[c], sin(f * PI)); px = BX[c]; z = BZ + f * 2.15; const d = clamp((z - BZ - .7) / 1.3); y = BY - d * .62; rx = d > 0 && d < 1 ? .42 : 0; if (f >= 1) s = .0001; if (f >= 1 && B.count && (B.seen[i] || 0) < cyc + 1) { B.seen[i] = cyc + 1; B.fill[c] = Math.min(9, B.fill[c] + 1); G.sfx('pop'); } }
          put(le, i, px, y, z, rx, (hash(i, 7) - .5) * .3, 0, box ? .0001 : s); put(pa, i, px, y, z, rx, (hash(i, 9) - .5) * .3, 0, box ? s : .0001); le.setColorAt(i, col[c]); pa.setColorAt(i, col[c]);
        }
        BX.forEach((x, i) => { put(pu, i, x, BY + .22, BZ - .82 + ext[i] * .75, 0, 0, 0); pu.setColorAt(i, (B.dk = B.dk || BC.map(c => new T.Color(c)))[i]); });
        const pi = many(k.pile, 27); for (let c = 0; c < 3; c++) for (let j = 0; j < 9; j++) { const n = c * 9 + j, r = Math.floor(j / 3); put(pi, n, BX[c] - .55 + (j % 3) * .55, .42 + r * .2 + (j % 3 === 1 ? .06 : 0), -2.72 + (j * 5 % 7) * .08, -.75, 0, (hash(n, 2) - .5) * .9, j < B.fill[c] ? 1 : .0001); pi.setColorAt(n, col[c]); }
        for (const im of [le, pa, pu, pi]) { im.instanceMatrix.needsUpdate = true; im.instanceColor.needsUpdate = true; }
        k.lever.g.rotation.z = .55 - B.lever * 1.1; k.lamp.g.rotation.y = t * (B.v > 1 ? 9 : .6); const z = B.v > 1 ? 1 + sin(t * 12) * .08 : .85; k.lamp.g.scale.set(z, z, z);
      });

      // ---- ống thư bay: máy hút bên trái, ống chạy quanh trần, giỏ nhận bên phải
      p.at(-11.9, 0, -1.4, 0, q => { q.soft(0, 0, 0, 1.6, 1.35, 1.5, RED, { b: .16 }); q.solid(0, 0, 1.6, 1.5); q.cyl(0, 1.3, 0, .56, .3, GOLD, { r2: .42, seg: 14 }); circ(q, 0, .72, .76, .42, .42, CREAM); quad(q, 0, .56, .775, .14, .3, BLUE); up(q, 0, .7, .775, .42, .28, BLUE); circ(q, .58, 1.1, .77, .09, .09, '#7ed957', { seg: 8 }); });
      p.at(10.95, 0, 5.2, 0, q => { q.cyl(0, 0, 0, .74, .72, KRAFT, { r2: .9, seg: 14, solid: true }); hoop(q, 0, .72, 0, .88, .09, WOOD, { rx: PI / 2, seg: 14 }); cuff(q, 0, .36, 0, .85, .12, RED, { seg: 14 }); orb(q, 0, .6, 0, .8, '#ffe1e6', { sy: .3 }); });
      { const rings = [[-11.9, 2.4, -1.4, PI / 2, 0], [-11.9, 4.4, -1.4, PI / 2, 0], [11.9, 4.6, 5.2, PI / 2, 0], [11.9, 2.9, 5.2, PI / 2, 0], ...[-3.4, -6.3].map(z => [-11.9, 6.35, z, 0, 0]), ...[-9, -5.4, -1.8, 1.8, 5.4, 9].map(x => [x, 6.35, -8.35, 0, PI / 2]), ...[-5.6, -2, 1.6].map(z => [11.9, 6.35, z, 0, 0])]; for (const [x, y, z, rx, ry] of rings) cuff(p, x, y, z, .42, .2, GOLD, { rx: rx ? 0 : PI / 2, rz: ry ? PI / 2 : 0 });
        for (const x of [-9, -5.4, -1.8, 1.8, 5.4, 9]) bx(p, x, 6.28, -8.75, .1, .14, .4, NAVY); for (const s of [-1, 1]) for (const z of s < 0 ? [-3.4, -6.3] : [-5.6, -2, 1.6]) bx(p, s * 12.55, 6.28, z, .7, .14, .1, NAVY); }
      p.part(0, 0, 0, q => {
        q.part(0, 0, 0, r => { const T = window.THREE; for (const [c, n] of road().bits) r.raw(new T.TubeGeometry(c, n, .36, 8), 0, 0, 0, 1, 1, 1, '#bfe9fb', { flat: 1 }); }); O.glass = q.parts[0];
        q.part(0, -9, 0, r => { r.cyl(0, 0, -.42, .27, .84, CREAM, { rx: PI / 2, seg: 10 }); for (const z of [-.42, .3]) r.cyl(0, 0, z, .3, .14, RED, { rx: PI / 2, seg: 10 }); r.cyl(0, 0, -.08, .285, .16, GOLD, { rx: PI / 2, seg: 10 }); }); O.cap = q.parts[1];
      }, (g, t) => {
        const T = window.THREE, w = O.glass.g.children[0]; if (!O.mat) O.mat = new T.MeshLambertMaterial({ color: '#a9e2fb', transparent: true, opacity: .34, depthWrite: false, side: T.DoubleSide }); if (w.material !== O.mat) { w.material = O.mat; w.renderOrder = 3; }
        O.mat.opacity = O.on ? .42 + sin(t * 14) * .08 : .34; const c = O.cap.g; c.visible = O.u >= 0; if (O.u < 0) return; const P = road().path; O.p = O.p || new T.Vector3(); P.getPoint(clamp(O.u), O.p); c.position.copy(O.p); P.getPoint(clamp(O.u + .004), V3 || (V3 = new T.Vector3())); if (O.u < .99) c.lookAt(c.parent.localToWorld(V3.clone()));
      });

      // ---- tường hộp thư có số
      const CX = 9.1, CW = 1.3, CH = 1.12, Y0 = 1.02;
      bx(p, CX, 0, BK + .55, 5.7, Y0 - .1, 1.1, NAVY, { solid: true }); for (let i = 0; i < 4; i++) { bx(p, CX - 1.95 + i * 1.3, .16, BK + 1.12, 1.12, .6, .06, BLUE); orb(p, CX - 1.95 + i * 1.3, .5, BK + 1.18, .07, GOLD); }
      bx(p, CX, Y0 - .1, BK + .1, 5.6, 3.6, .1, '#6b3f4c'); for (let i = 0; i < 5; i++) bx(p, CX + (i - 2) * CW, Y0 - .1, BK + .6, .12, 3.56, .95, GOLD); for (let i = 0; i < 4; i++) bx(p, CX, Y0 - .12 + i * CH + (i ? .02 : 0), BK + .6, 5.34, .12, .97, GOLD); bx(p, CX, 4.44, BK + .6, 5.7, .14, 1.15, WOOD);
      p.part(CX, Y0, BK + 1.06, q => {
        const list = (H.r = []); for (let i = 0; i < 12; i++) { const x = ((i % 4) - 1.5) * CW, y = (2 - Math.floor(i / 4)) * CH + .02, a = q.P.length / 3; bx(q, x, y, 0, 1.15, .96, .08, i % 2 === Math.floor(i / 4) % 2 ? RED : BLUE, { flat: 1 }); quad(q, x - .04, y + .5, .05, .72, .66, CREAM); num(q, i + 1, x - .04, y + .5, .06, .42, NAVY); bx(q, x + .47, y + .4, .07, .09, .16, .07, GOLD); quad(q, x, y + .48, -.045, 1.1, .9, '#ffe9c4', { ry: PI }); list.push([a, q.P.length / 3, x - .575]); }   // khoảng đỉnh của từng cánh cửa và bản lề, để xoay riêng từng cánh trong cùng một lưới
        H.part = null;
      }, g => {
        const w = g.children[0], at = w.geometry.attributes.position; if (H.part !== w) { H.part = w; H.base = at.array.slice(); H.last.fill(0); }
        H.a.forEach((v, i) => { if (Math.abs(v - H.last[i]) < 1e-4) return; H.last[i] = v; const [a, b, hx] = H.r[i], c = cos(v), s = sin(v); for (let k = a; k < b; k++) { const x = H.base[k * 3] - hx, z = H.base[k * 3 + 2]; at.array[k * 3] = hx + x * c - z * s; at.array[k * 3 + 2] = x * s + z * c; } at.needsUpdate = true; });
      });

      // ---- cái cân đồng hồ
      p.at(9.95, 0, -2.2, 0, q => {
        bx(q, .7, 0, 0, 3.6, .34, 2, NAVY); q.solid(.7, 0, 3.6, 2); q.at(1.85, -.62, .5, 0, q => { bx(q, 0, .9, -.75, .5, 1.6, .4, STEEL); q.cyl(0, 3.1, -.75, 1.18, .3, RED, { rx: PI / 2, seg: 24 }); circ(q, 0, 3.1, -.43, 1.03, 1.03, '#fffdf6', { seg: 24 });
        for (let i = 0; i <= 20; i++) { const a = PI * .75 - i / 20 * PI * 1.5, big = i % 4 === 0; quad(q, -sin(a) * .93, 3.1 + cos(a) * .93, -.41, big ? .055 : .03, big ? .16 : .09, i < 7 ? '#5dbb63' : i < 14 ? '#ff9f43' : RED, { rz: a }); if (big) num(q, i / 2, -sin(a) * .68, 3.1 + cos(a) * .68, -.41, .2, INK); } });
      });
      bx(p, 11.6, 0, -.7, 1.5, .2, .9, WOOD, { solid: true }); bx(p, 11.6, .2, -.7, 1.7, .1, 1.05, KRAFT);                                         // ghế chờ đặt hàng đã cân
      p.part(9.95, 0, -2.2, q => { q.part(0, 0, 0, r => { r.cyl(0, .3, .1, .2, .22, STEEL, { seg: 8 }); bx(r, 0, .5, .1, 1.85, .14, 1.5, GOLD); }); S.pan = q.parts[0]; q.part(1.85, 2.48, .11, r => { bx(r, 0, -.18, 0, .07, .98, .03, INK, { flat: 1 }); tri(r, 0, .66, .02, .2, -.24, RED); circ(r, 0, 0, .03, .12, .12, RED, { seg: 12 }); }); S.pin = q.parts[1]; },
        (g, t, dt) => { S.d += ((S.want - S.v) * 46 - S.d * 5) * dt; S.v += S.d * dt; S.pin.g.rotation.z = PI * .75 - clamp(S.v, -.15, 10.3) / 10 * PI * 1.5; S.pan.g.position.y = -clamp(S.v, 0, 10) * .014; });

      // ---- bàn tem và con dấu
      p.at(-7.5, 0, 4, 0, q => {
        bx(q, 0, .88, 0, 4.6, .16, 1.7, WOOD, { solid: true }); bx(q, 0, .5, .05, 4.3, .38, 1.4, '#ffb03a'); for (const s of [-1, 1]) for (const z of [-.6, .6]) bx(q, s * 2.05, 0, z, .2, .88, .2, WOOD); for (const s of [-1, 0, 1]) { bx(q, s * 1.42, .56, .77, 1.25, .26, .05, '#ffd76a'); q.ball(s * 1.42, .68, .82, .07, RED, { seg: 5 }); }
        tilt(q, 0, 1.22, .06, -1.22, 0, 0, r => { r.box(0, -.8, -.06, 2.6, 1.6, .08, '#8fd0f2'); r.box(0, -.84, .02, 2.6, .1, .12, NAVY); });
        bx(q, -1.85, 1.04, .2, .8, .12, .7, INK); bx(q, -1.85, 1.12, .2, .66, .06, .56, '#4a6fd0', { flat: 1 });
        bx(q, 1.85, 1.04, .1, .8, .06, 1.1, NAVY); for (let i = 0; i < 3; i++) bx(q, 1.85, 1.1 + i * .05, .1, .66, .045, .9, [CREAM, '#ffe1e6', '#cfe8f8'][i], { ry: i * .08 });
      });
      // cửa sổ mở bên trái, bệ cho bồ câu
      p.at(-W / 2 + .06, 2.5, 3.3, PI / 2, q => { bx(q, 0, -.1, 0, 2.7, 2.7, .1, CREAM); quad(q, 0, 1.25, .07, 2.4, 2.4, '#8fd9ff'); circ(q, .6, 1.95, .08, .3, .3, '#fff0a0'); for (const [x, y, r] of [[-.6, 1.5, .28], [-.3, 1.42, .2], [-.85, 1.4, .18], [.5, .9, .22], [.75, .84, .15]]) circ(q, x, y, .085, r, r * .7, '#ffffff', { seg: 10 }); circ(q, -.6, .05, .09, .7, .32, '#7ccf62'); circ(q, .7, .05, .095, .8, .24, '#94db74'); quad(q, 0, -.05, .1, 2.7, .2, CREAM); for (const s of [-1, 1]) { q.at(s * 1.35, 0, .1, -s * .5, r => { bx(r, s * .45, 0, 0, .9, 2.5, .08, BLUE); for (let i = 0; i < 5; i++) quad(r, s * .45, .35 + i * .45, .05, .66, .14, NAVY); }); } bx(q, 0, -.14, .35, 3, .14, .85, WOOD); });
      p.part(0, 0, 0, q => {
        q.part(0, 0, 0, r => { r.ball(0, .3, 0, .3, '#ffffff', { sz: 1.45, seg: 10 }); r.ball(0, .56, .32, .19, '#7fb9b4', { seg: 8 }); r.ball(0, .73, .38, .2, '#ffffff', { seg: 9 }); r.cone(0, .7, .54, .07, .2, '#ffb04a', { rx: PI / 2, seg: 6 }); for (const k of [-1, 1]) { r.ball(k * .14, .77, .5, .045, INK, { seg: 5 }); bx(r, k * .1, -.02, .04, .05, .12, .05, '#ff8f6b'); } bx(r, 0, .28, -.55, .34, .07, .5, NAVY, { rx: .15 }); r.ball(0, .9, .36, .2, NAVY, { seg: 8, sy: .5 }); bx(r, 0, .88, .54, .24, .04, .16, NAVY); }); D.body = q.parts[0];
        for (const k of [-1, 1]) { q.part(0, 0, 0, r => { orb(r, k * .42, 0, -.02, .46, '#dfe6f5', { sy: .14, sz: .6 }); orb(r, k * .66, 0, -.12, .26, NAVY, { sy: .14, sz: .7 }); }); D[k < 0 ? 'wL' : 'wR'] = q.parts[q.parts.length - 1]; }
      }, (g, t) => { const f = D.fly; g.position.set(D.x, D.y + (f ? 0 : Math.max(0, sin(t * 2.2)) * .05), D.z); g.rotation.y = D.yaw + (f ? 0 : sin(t * .7) * .35); g.scale.setScalar(D.s); const w = f ? sin(t * 22) * .75 + .2 : -1.25; for (const [n, k] of [['wL', -1], ['wR', 1]]) { D[n].g.position.set(k * .2, f ? .42 : .48, 0); D[n].g.rotation.z = k * w; D[n].g.scale.setScalar(f ? 1 : .8); } });

      // ---- bàn gói quà, giấy gói, xe đẩy quà
      p.at(6.7, 0, 4.2, 0, q => {
        bx(q, 0, .88, 0, 3.8, .16, 1.7, WOOD, { solid: true }); bx(q, 0, .5, .05, 3.5, .38, 1.4, PINK); for (const s of [-1, 1]) for (const z of [-.6, .6]) bx(q, s * 1.65, 0, z, .2, .88, .2, WOOD); for (let i = 0; i < 9; i++) tri(q, -1.6 + i * .4, .88, .86, .4, .3, i % 2 ? CREAM : RED);
        for (let i = 0; i < 3; i++) { q.cyl(-1.45, 1.13 + (i === 2 ? .15 : 0), -.35 + (i === 2 ? .1 : i * .24), .1, .8, [MINT, GOLD, LILA][i], { rz: -PI / 2, seg: 8 }); } for (let i = 0; i < 2; i++) { hoop(q, 1.55, 1.13, -.3 + i * .55, .15, .08, [RED, BLUE][i], { rx: PI / 2, seg: 10 }); }
      });
      p.at(3.35, 0, 5.3, 0, q => { bx(q, 0, .32, 0, 2.5, .14, 1.6, BLUE, { solid: true }); for (const s of [-1, 1]) { for (const z of [-.6, .6]) q.cyl(s * .9, .17, z + .06, .17, .12, INK, { rx: -PI / 2, seg: 9 }); bx(q, -1.2, .4, s * .65, .08, .85, .08, GOLD); } bx(q, -1.2, 1.2, 0, .1, .1, 1.4, GOLD); });
      // ---- tường phải: tem lớn, cuộn giấy; góc phòng: bao thư, hòm thư đỏ, cây
      poster(p, W / 2 - .05, 3.7, -5.4, -PI / 2, 1.7, 2, GOLD); poster(p, W / 2 - .05, 3.7, 2.1, -PI / 2, 1.7, 0, BLUE); poster(p, -W / 2 + .05, 3.9, -4.6, PI / 2, 1.7, 1, RED); poster(p, 5.75, 3.05, BK + .1, 0, 1.05, 3, RED);
      for (const [x, z, s, c] of [[-3.7, 5.2, 1, '#efe0c2'], [-4.7, 6.1, .85, '#e8d2a8']]) p.at(x, 0, z, 0, q => { q.cyl(0, 0, 0, .72, .9, c, { r2: .62, seg: 10, solid: true }); hoop(q, 0, .9, 0, .6, .1, '#d8c39c', { rx: PI / 2, seg: 10 }); love(q, 0, .5, .72, .26, RED); [[-.25, .1, .3, '#cfe8f8'], [.25, -.05, -.3, '#ffe1e6']].forEach(([a, b, r, k]) => tilt(q, a, 1.05, b, -.2, 0, r, u => letter(u, .7, .5, k))); }, s);
      p.at(-11.8, 0, 6.6, .5, q => { bx(q, 0, 0, 0, .9, .25, .9, NAVY); bx(q, 0, .25, 0, .8, 1.3, .8, RED, { solid: true }); q.cyl(0, 1.55, -.4, .4, .8, RED, { rx: PI / 2, seg: 14 }); bx(q, 0, 1.28, .41, .56, .1, .04, INK); bx(q, 0, .6, .41, .5, .4, .04, CREAM); love(q, 0, .8, .44, .14, RED); });
      plant(p, 12, 7.7, 1.1, BLUE); plant(p, -7, -8.2, 1.15, GOLD); plant(p, -9.6, 7.8, .9, MINT); parcel(p, 8.9, 0, 7.6, 1.1, .7, .8, KRAFT, RED, .2); parcel(p, 10, 0, 7.5, .8, .55, .7, MINT, CREAM, -.2); parcel(p, 8.95, .7, 7.6, .7, .45, .55, GOLD, NAVY, -.1); p.solid(9.4, 7.55, 2.2, 1);
    },
    people: [
      { look: { kind: 'cat', color: '#ffb566', top: BLUE, hat: 'cap', hatColor: NAVY, belly: '#fff3df', extraBody(q) { q.ring(0, 1.43, 0, .37, .08, RED, { rx: PI / 2, seg: 14 }); for (const s of [-1, 1]) q.cone(0, 1.36, .43, .1, .2, RED, { seg: 6, rz: s * PI / 2 }); q.box(.2, 1.02, .42, .2, .14, .06, GOLD); }, extraHead(q) { for (const s of [-1, 0, 1]) q.box(s * .13, 1.0 - Math.abs(s) * .03, .5, .05, .02, .02, '#e08a3a'); q.ball(0, 1.02, .56, .1, GOLD, { seg: 8, sz: .4 }); for (const s of [-1, 1]) for (const k of [0, 1]) q.box(s * .42, .4 + k * .08, .5, .26, .02, .02, '#fffaf0', { rz: s * (k ? .15 : -.05) }); } }, at: [-9.6, -7.3], face: .2 },
      { look: { kind: 'elephant', color: '#a9b8cc', top: RED, hat: 'cap', hatColor: GOLD, apron: NAVY, s: 1.12, extraBody(q) { q.box(0, 1.08, .5, .26, .18, .05, CREAM); love(q, 0, 1.17, .54, .07, RED); }, extraHead(q) { for (const s of [-1, 1]) q.ball(s * .78, .6, .06, .28, '#ffc9d3', { seg: 9, sz: .2 }); } }, at: [-3.4, -6.75], face: .25 },
    ],
    spots: spots(),
  });

  // ---------- đồ tạm theo toạ độ trong phòng, và vài việc hay dùng
  function kit(m) {
    const R = C.in, P = C.player; m.freeze(true); m.clean(() => { P.anim = 'idle'; C.pal.anim = null; });
    const k = {
      R, P, shot: (x, z, y, dist, pitch = .3, yaw = 0) => m.shot({ x: R.x + x, z: R.z + z, y, yaw, dist, pitch }), walk: (x, z, yaw = 0) => m.walk(R.x + x, R.z + z).then(() => { P.yaw = yaw; }),
      wait: ms => m.tween(ms, () => { }), each: f => { C.W.ticks.add(f); const off = () => C.W.ticks.delete(f); m.clean(off); return off; },
      prop: (f, x, y, z, o = {}) => { const a = m.prop(f, R.x + x, y, R.z + z, { shadow: false, ...o }); a.to = (x2, y2, z2, ms, arc) => a.move(R.x + x2, y2, R.z + z2, ms, arc); if (o.rx) a.g.rotation.x = o.rx; return a; },
      grow: (a, ms = 450, s = 1) => m.tween(ms, u => a.g.scale.setScalar(Math.max(.001, s * (u + sin(u * PI) * .22)))),
      pal: (x, z, yaw = 0) => { C.pal.spot = { x: R.x + x, z: R.z + z }; k.each(() => { if (C.pal.v < .3) C.pal.yaw = yaw; }); },
      arms: f => k.each(t => f(C.hero.a.rig, t)),
      confetti: (x, y, z, n = 8) => { for (let i = 0; i < n; i++) { const a = i / n * 2 * PI, c = k.prop(q => q.box(0, 0, 0, .16, .16, .05, [RED, GOLD, BLUE, '#7ed957', PINK][i % 5], { flat: 1 }), x, y, z), h = 1 + Math.random(); m.tween(1300, u => { c.g.position.set(R.x + x + cos(a) * u * 1.7, Math.max(.2, y + .14 + sin(u * PI) * h - u * u * y), R.z + z + sin(a) * u * 1.1); c.g.rotation.x = u * 9; c.g.rotation.z = u * 7; }).then(() => c.remove()).catch(() => { }); } },
    }; return k;
  }
  // vật để lại lâu dài trong phòng
  const keep = (f, x, y, z, s, ry = 0) => { const p = new C.Paint(); f(p); const g = p.mesh(); g.position.set(x, y, z); g.scale.setScalar(s); g.rotation.y = ry; C.in.g.add(g); return g; };
  const drop = g => { g.parent && g.parent.remove(g); g.traverse(o => o.geometry && o.geometry.dispose()); };

  function spots() {
    // ===== 1. băng chuyền
    const V1 = ['Con đứng sau vạch vàng rồi kéo cần gạt nhé!', 'Tay gạt đẩy thư đỏ vào thùng đỏ kìa!', 'Thư đi cùng một nơi thì chung một thùng.'], E1 = ['Stay behind the yellow line!', 'Red letters go in the red box!', 'Same color, same box!'].map(EN);
    const bang = { id: 'bang', at: [-3.9, -.5], icon: '📨', name: 'Băng chuyền phân thư', h: 2.6, r: 3, lines: () => [...V1, ...E1], async run(m) {
      const k = kit(m), L = G.KID === 'bean' ? E1 : V1; k.pal(5.6, -.4, -.5); if (B.fill.reduce((a, b) => a + b) > 18) B.fill = [1, 1, 1]; B.seen = Array.from({ length: N }, (_, i) => Math.floor((B.s + i * GAP) / LEN) + (((B.s + i * GAP) % LEN) + L0 > BX[2] + 1.2 ? 1 : 0));
      m.clean(() => { B.want = .55; B.lever = 0; B.count = false; }); k.shot(-3.2, -2, 1.7, 10, .34); await k.walk(-4.3, -.6, .1); await m.say(L[0]);
      const off = k.arms(r => { r.armL.rotation.x = -1.9 + B.lever * .9; r.armR.rotation.x = -1.9 + B.lever * .9; }); k.P.yaw = -1.1; await k.wait(250); await m.tween(500, u => { B.lever = u; }); G.BK.note(140, 1.4, 'sawtooth', .06, 260); G.sfx('correct'); B.count = true; B.want = 3.1; await k.wait(350); off(); k.P.yaw = .9;
      k.shot(.6, -2.9, 1.2, 11.8, .48); await k.wait(2200); const hum = setInterval(() => G.BK.noise(.3, 300, .03), 700); m.clean(() => clearInterval(hum)); await m.say(L[1]); await k.wait(2400); await m.say(L[2]); await k.wait(900);
      m.jump(); G.sfx('win'); k.shot(.2, -2.4, 1.6, 15, .42); C.pal.anim = 'cheer'; await m.play('cheer', 1300); await m.tween(500, u => { B.lever = 1 - u; }); await k.walk(-3.9, -.5, 0);
    } };

    // ===== 2. dán tem, đóng dấu, bồ câu đưa thư
    const V2 = ['Con chọn một con tem nhé!', 'Cộp! Dấu tròn ghi ngày con gửi thư.', 'Bồ câu ơi, đưa thư giúp mình nhé!'], E2 = ['Pick a stamp!', 'Boom! A round postmark!', 'Fly, pigeon! Take the letter!'].map(EN);
    const dau = { id: 'dau', at: [-7.5, 2.35], icon: '💌', name: 'Dán tem, đóng dấu', h: 2.2, r: 2.8, lines: () => [...V2, ...E2], async run(m) {
      const k = kit(m), L = G.KID === 'bean' ? E2 : V2, X = -7.5, Z = 4.06, TI = -1.22, c = any([CREAM, '#ffe1e6', '#d8effb', '#fff0b8']); k.pal(-5, 2.3); k.shot(X, 3.3, 2.5, 8.6, .36); await k.walk(X, 2.35);
      const on = (lx, ly, lz) => [X + lx, 1.22 + ly * cos(TI) - lz * sin(TI), Z + ly * sin(TI) + lz * cos(TI)];     // điểm trên mặt bàn nghiêng
      const mail = k.prop(q => { q.box(0, -.65, 0, 2.1, 1.3, .06, c, { flat: 1 }); for (let i = 0; i < 14; i++) for (const s of [-1, 1]) quad(q, -.975 + i * .15, s * .61, .035, .09, .07, i % 2 ? RED : BLUE); for (let i = 0; i < 3; i++) quad(q, -.35, -.02 - i * .17, .035, i === 2 ? .6 : .95, .05, '#9a8f9f'); love(q, -.78, .32, .036, .15, PINK); }, X + 3, 1.6, 6, { rx: TI }); G.sfx('pop'); await mail.to(...on(0, 0, .08), 700, .8);
      const ks = G.shuffle([0, 1, 2, 3]).slice(0, 3), st = ks.map((n, i) => { const a = k.prop(q => stamp(q, n), X - 1.55 + i * 1.55, 3.55, 4.1); a.g.scale.setScalar(.001); a.n = n; return a; });
      // ba con tem hiện lên, bé chạm để chọn; đợi 5 giây thì tự lấy một con
      let pick = -1; const sway = k.each(t => st.forEach((a, i) => { if (!a.go) { a.g.rotation.y = sin(t * 2 + i) * .22; a.g.position.y = 3.69 + sin(t * 2.6 + i) * .06; } })); await Promise.all(st.map((a, i) => k.grow(a, 350 + i * 130, 1.05)));
      const tags = st.map((a, i) => { const b = G.el('button', '', ''); b.setAttribute('aria-label', 'Tem ' + (i + 1)); b.style.cssText = 'width:150px;height:170px;border:6px dashed #ffd23f;border-radius:28px;background:none;padding:0;pointer-events:auto;cursor:pointer;touch-action:manipulation'; b.onclick = () => { if (pick < 0) { pick = i; G.sfx('tap'); } }; return m.label(b, { x: a.x, y: 2.92, z: a.z }, { min: 1, max: 1 }); });
      const talk = m.say(L[0]); talk.catch(() => { }); await m.guard(new Promise(r => { const t0 = C.now, stop = k.each(t => { if (pick >= 0 || t - t0 > 5) { stop(); r(); } }); m.clean(r); })); if (pick < 0) pick = Math.floor(Math.random() * 3); await talk; tags.forEach(t => t.remove());
      const s = st[pick]; s.go = 1; s.g.rotation.y = 0; sway(); st.forEach((a, i) => { if (i !== pick) m.tween(350, u => a.g.scale.setScalar(1.001 - u)).catch(() => { }); }); s.x = s.g.position.x; const g0 = s.g; m.tween(650, u => { g0.rotation.x = TI * u; g0.scale.setScalar(1.05 - u * .53); }).catch(() => { }); await s.to(...on(.7, .24, .12), 650, .5); G.sfx('pop'); mail.g.attach(s.g);
      // con dấu: chấm mực rồi cộp xuống phong bì
      k.shot(X, 3.7, 1.7, 6.2, .55); const seal = k.prop(q => { q.cyl(0, 0, 0, .3, .16, '#4a6fd0', { seg: 14 }); q.cyl(0, .14, 0, .33, .12, GOLD, { seg: 14 }); q.cyl(0, .24, 0, .1, .4, WOOD, { seg: 8, r2: .14 }); q.ball(0, .72, 0, .2, RED, { seg: 10 }); }, X - 1.85, 1.9, 4.2);
      const arm = k.arms(r => { r.armR.rotation.x = -1.35 - (seal.g.position.y - 1.3) * .5; r.armR.rotation.z = .25; r.armL.rotation.x = -.9; }); await k.wait(250); await seal.to(X - 1.85, 1.17, 4.2, 350); G.BK.note(180, .1, 'sine', .25, 90); await seal.to(X - .8, 2.5, 4, 450, .3); const [ax, ay, az] = on(.2, .1, .17); await seal.to(ax, 2.6, az - .3, 420); m.tween(150, u => { seal.g.rotation.x = u * (TI + PI / 2); }).catch(() => { }); await seal.to(ax, ay, az, 170); G.BK.note(95, .22, 'sine', .55, 48); G.BK.noise(.09, 500, .3);
      const day = new Date(), ink = k.prop(q => { const RG = (a, b, n) => own('rg' + a, T => new T.RingGeometry(a, b, n)); q.raw(RG(.88, 1, 26), 0, 0, 0, .34, .34, 1, NAVY, { flat: 1 }); q.raw(RG(.66, .72, 22), 0, 0, 0, .34, .34, 1, NAVY, { flat: 1 }); num(q, day.getDate(), 0, .07, 0, .13, NAVY); quad(q, 0, -.015, 0, .3, .015, NAVY); num(q, day.getMonth() + 1, 0, -.11, 0, .13, NAVY); for (let i = 0; i < 3; i++) for (let j = 0; j < 5; j++) quad(q, .39 + j * .085, .13 - i * .13, 0, .1, .025, NAVY, { rz: j % 2 ? .5 : -.5 }); }, ax, ay, az, { rx: TI }); ink.g.traverse(o => { o.renderOrder = 2; }); mail.g.attach(ink.g);
      await k.wait(180); const told = m.say(L[1]); told.catch(() => { }); await seal.to(X - 1.85, 1.17, 4.2, 700, 1); arm(); await told; await k.wait(600);   // dấu về lại khay mực, không treo lơ lửng
      // bồ câu tới lấy thư, bay ra cửa sổ
      const home = () => { Object.assign(D, HOME); }; m.clean(home); D.fly = 1; k.shot(-9, 3.4, 2.5, 9.5, .44, .5); const fly = (x, y, z, ms, h = 0) => { const a = { ...D }; const yaw = Math.atan2(x - a.x, z - a.z); return m.tween(ms, u => { D.x = a.x + (x - a.x) * u; D.y = a.y + (y - a.y) * u + sin(u * PI) * h; D.z = a.z + (z - a.z) * u; D.yaw = yaw; }); };
      G.BK.noise(.5, 900, .12); const call = m.say(L[2]); call.catch(() => { }); await fly(X - .1, 2.5, 4.1, 1300, .7); G.sfx('pop'); D.yaw = -PI / 2; const follow = k.each(() => { mail.g.position.set(k.R.x + D.x, D.y - .45 * D.s + .14, k.R.z + D.z); mail.g.rotation.set(-.2, .3, 0); mail.g.scale.setScalar(.62 * D.s); });
      k.P.yaw = -.4; C.pal.anim = 'wave'; k.P.anim = 'wave'; await fly(-9, 4, 4.6, 1000, .3); await call; await fly(-12.2, 3.9, 3.4, 1100, .3); await m.tween(700, u => { D.s = 1.001 - u; D.x = -12.2 - u * .6; }); follow(); mail.g.visible = false; G.sfx('star'); k.P.anim = 'idle'; C.pal.anim = null;
      await k.wait(300); D.s = .01; D.x = -12.8; D.y = 3.8; D.yaw = PI / 2; await m.tween(700, u => { D.s = Math.max(.01, u); D.x = -12.8 + u * .45; D.y = 3.8 - u * .88; }); k.P.yaw = 0; m.jump(); await k.wait(500);
    } };

    // ===== 3. cân gói hàng: to chưa chắc nặng
    const LIGHT = [
      ['Cái gối to đùng mà nhẹ, kim nhích chút xíu.', 'A big pillow! So light!', 1, q => { q.soft(0, 0, 0, 1.7, .75, 1.15, '#ffffff', { b: .33 }); for (const s of [-1, 1]) q.box(s * .45, .1, .56, .22, .52, .03, PINK); for (const a of [-1, 1]) for (const b of [-1, 1]) q.ball(a * .8, .37, b * .5, .13, PINK, { seg: 6 }); }],
      ['Quả bóng to mà nhẹ, vì trong ruột toàn không khí.', 'A big ball! So light!', .4, q => { q.ball(0, .75, 0, .75, '#ffffff', { seg: 16 }); [RED, GOLD, BLUE].forEach((c, i) => { q.ring(0, .75, 0, .72, .1, c, { seg: 20, ry: i * PI / 3 }); }); }],
      ['Hộp bông to mà nhẹ, kim nhích chút xíu.', 'A big box of cotton! So light!', .8, q => { q.box(0, 0, 0, 1.6, .8, 1.1, KRAFT); quad(q, 0, .4, .56, .24, .8, BLUE); for (let i = 0; i < 6; i++) q.ball(-.5 + (i % 3) * .5, .85 + (i % 2) * .1, -.22 + Math.floor(i / 3) * .44, .34, '#ffffff', { seg: 7 }); }],
    ], HEAVY = [
      ['Chồng sách nhỏ mà nặng, kim quay nhiều!', 'Small books! So heavy!', 6, q => { [RED, BLUE, '#5dbb63', GOLD, LILA].forEach((c, i) => q.at((i % 2) * .05, i * .17, 0, (i % 3 - 1) * .1, r => { r.box(0, 0, 0, .82, .15, .6, c); r.box(.02, .025, .02, .8, .1, .6, '#fffdf6'); })); }],
      ['Quả tạ sắt nhỏ xíu mà nặng, kim quay nhiều!', 'A small dumbbell! So heavy!', 8, q => { q.box(0, .27, 0, .6, .1, .1, STEEL); for (const s of [-1, 1]) { q.cyl(s * .28, .32, 0, .32, .16, INK, { rz: -s * PI / 2, seg: 12 }); q.cyl(s * .42, .32, 0, .2, .1, RED, { rz: -s * PI / 2, seg: 10 }); } }],
      ['Giỏ đá cuội nhỏ mà nặng, kim quay nhiều!', 'Small stones! So heavy!', 7, q => { q.cyl(0, 0, 0, .42, .42, '#c98a4b', { r2: .36, seg: 10 }); q.ring(0, .42, 0, .36, .05, WOOD, { rx: PI / 2, seg: 12 }); for (let i = 0; i < 6; i++) q.ball(cos(i) * .2, .46 + (i % 2) * .08, sin(i) * .2, .15, ['#8d95a5', '#b3bac7', '#767e8f'][i % 3], { seg: 6 }); }],
    ], V3e = ['To chưa chắc nặng, nhỏ chưa chắc nhẹ!', 'Big is not always heavy!'];
    const can = { id: 'can', at: [9.1, -.3], icon: '⚖️', name: 'Cân gói hàng', h: 2, r: 2.6, lines: () => [...LIGHT, ...HEAVY].flatMap(a => [a[0], EN(a[1])]).concat(V3e[0], EN(V3e[1])), async run(m) {
      const k = kit(m), X = 9.95, Z = -2.1; m.clean(() => { S.want = 0; }); k.pal(5.1, -.6, .9); k.shot(8.7, -1.6, 1.8, 8.4, .3); await k.walk(6.8, -.5, .7);
      for (const [i, a] of [any(LIGHT), any(HEAVY)].entries()) {
        const x = k.prop(a[3], 6.8, 2.1, -.5); k.P.anim = 'hold'; await k.grow(x, 420); await k.wait(350); k.P.yaw = 1.5; await x.to(X, .62, Z, 750, .9); k.P.anim = 'idle'; k.P.yaw = .7; S.want = a[2]; G.BK.note(i ? 90 : 420, .3, 'sine', i ? .5 : .15, i ? 55 : 500); if (i) { G.BK.noise(.12, 300, .25); }
        const ride = k.each(() => { x.g.position.y = .76 - clamp(S.v, 0, 10) * .014; }); await k.wait(800); await m.say(both(a[0], a[1])); await k.wait(800); ride(); if (!i) { S.want = 0; await x.to(11.6, .3, -.7, 800, 1.1); }
      }
      await m.say(both(V3e[0], V3e[1])); G.sfx('star'); C.pal.anim = 'cheer'; await m.play('cheer', 1200);
    } };

    // ===== 4. ống thư bay: anh gửi, em nhận
    const GOT = [['tim', 'Tới rồi! Trong ống có bức vẽ trái tim.', 'It is here! A red heart!'], ['banh', 'Tới rồi! Trong ống có bánh quy thơm.', 'It is here! A yummy cookie!'], ['saoo', 'Tới rồi! Trong ống có ngôi sao vàng.', 'It is here! A gold star!']], V4 = ['Con bỏ ống thư vào máy hút nhé!', 'Máy hút không khí, kéo ống thư bay vèo!'], E4 = ['Put it in the tube!', 'Whoosh! The air pulls it!'].map(EN);
    const ong = { id: 'ong', at: [-9.9, -.7], icon: '🚀', name: 'Ống thư bay', h: 3.4, r: 2.6, lines: () => [...V4, ...E4, ...GOT.flatMap(a => [a[1], EN(a[2])])], async run(m) {
      const k = kit(m), L = G.KID === 'bean' ? E4 : V4, a = any(GOT); m.clean(() => { O.u = -1; O.on = 0; }); k.shot(-10.4, -1, 2.2, 8, .3); await k.walk(-10.1, -.3, -.5); C.pal.spot = { x: k.R.x + 9.3, z: k.R.z + 5.4 };
      const cap = k.prop(q => { q.cyl(0, -.42, 0, .27, .84, CREAM, { seg: 10 }); for (const y of [-.42, .3]) q.cyl(0, y, 0, .3, .14, RED, { seg: 10 }); q.cyl(0, -.08, 0, .285, .16, GOLD, { seg: 10 }); }, -10.1, 2.95, -.3); k.P.anim = 'hold'; await k.grow(cap); await m.say(L[0]); k.P.yaw = -1.1; await cap.to(-11.9, 2.15, -1.4, 700, .5); k.P.anim = 'idle'; cap.remove(); O.u = .012;
      k.P.yaw = -.5; G.sfx('tap'); O.on = 1; G.BK.noise(5.5, 700, .22); G.BK.note(110, 5, 'sine', .14, 330); await k.wait(350); const talk = m.say(L[1]); talk.catch(() => { }); k.P.anim = 'wave';
      const cam = k.each(() => { if (O.u > .03 && O.p) k.shot(clamp(O.p.x, -10, 9.6), O.p.z < -5 ? -6 : O.p.z - .5, clamp(O.p.y - 2.3, 1.7, 3.9), O.u < .1 ? 9.5 : 11.5, .34); }); await m.tween(6200, u => { O.u = .012 + u * .988; }); cam(); await talk; O.on = 0; k.P.anim = 'idle';
      k.shot(10, 5, 1.7, 7, .36); C.pal.yaw = .7; k.each(() => { if (C.pal.v < .3) C.pal.yaw = .6; }); G.BK.note(300, .15, 'sine', .4, 180); const c2 = k.prop(q => { q.cyl(0, -.42, 0, .27, .84, CREAM, { seg: 10 }); for (const y of [-.42, .3]) q.cyl(0, y, 0, .3, .14, RED, { seg: 10 }); q.cyl(0, -.08, 0, .285, .16, GOLD, { seg: 10 }); }, 11.1, 1.35, 5.2, {}); c2.g.rotation.z = 1; O.u = -1; await c2.to(10.95, .95, 5.35, 450, .4); G.sfx('pop'); await k.wait(300);
      const got = k.prop(TOY[a[0]], 10.95, 1, 5.35), ex = C.pal.x - k.R.x, ez = C.pal.z - k.R.z; C.pal.anim = 'hold'; got.to(ex, 2, ez, 700, .4).catch(() => { }); await k.grow(got, 700); G.sfx('win'); k.confetti(ex, 2.4, ez); await m.say(both(a[1], a[2])); const spin = k.each(t => { got.g.rotation.y = sin(t * 3) * .4; }); await k.wait(1500); spin(); C.pal.anim = null; await m.tween(300, u => got.g.scale.setScalar(1.001 - u)); k.shot(-9, 0, 2, 11, .36); C.pal.spot = null; await k.wait(700);
    } };

    // ===== 5. hộp thư có số: chìa số nào mở hộp số đó
    const TK = ['ech', 'xe', 'gau', 'may', 'saoo', 'bong'], V5 = n => `Chìa khoá số ${VN[n]} mở hộp số ${VN[n]}.`, E5 = n => `Key number ${NE[n]}! Box number ${NE[n]}!`, V5e = ['Cạch! Có quà bất ngờ kìa!', 'Click! A surprise!'], shelf = [];
    const hop = { id: 'hop', at: [9.1, -5.2], icon: '🔑', name: 'Hộp thư có số', h: 5.3, r: 2.6, lines: () => [...Array.from({ length: 12 }, (_, i) => V5(i + 1)), ...Array.from({ length: 12 }, (_, i) => EN(E5(i + 1))), V5e[0], EN(V5e[1])], async run(m) {
      const k = kit(m); m.clean(() => H.a.fill(0)); k.pal(11.2, -4.9, -.3); k.shot(9.1, -6.8, 2.2, 8.3, .5); await k.walk(9.1, -4.9, 0); const ns = G.shuffle(Array.from({ length: 12 }, (_, i) => i + 1)).slice(0, 2), ts = G.shuffle(TK);
      if (shelf[0] && shelf[0].parent !== k.R.g) shelf.length = 0;
      for (const [i, n] of ns.entries()) {
        const x = 9.1 + ((n - 1) % 4 - 1.5) * 1.3, y = 1.04 + (2 - Math.floor((n - 1) / 4)) * 1.12;
        const key = k.prop(q => { q.ring(0, .3, 0, .22, .07, GOLD, { seg: 14 }); q.box(0, -.5, 0, .1, .62, .1, GOLD); q.box(.13, -.5, 0, .2, .09, .09, GOLD); q.box(.11, -.3, 0, .16, .09, .09, GOLD); q.at(-.62, .3, 0, 0, r => { r.box(.3, -.02, -.02, .3, .04, .03, STEEL); r.box(0, -.32, 0, .66, .64, .06, RED); quad(r, 0, 0, .04, .56, .54, CREAM); num(r, n, 0, 0, .05, .36, NAVY); }); }, 9.3, 2.35, -4.9);
        k.P.yaw = 0; k.P.anim = 'hold'; await k.grow(key, 420, .85); G.sfx('star'); await m.say(both(V5(n), E5(n))); await k.wait(500); k.P.yaw = x < 9.1 ? -2.2 : 2.2; k.P.anim = 'idle'; m.tween(800, u => { key.g.scale.setScalar(.85 - u * .35); }).catch(() => { }); await key.to(x + .46, y + .62, -7.55, 800, .4); await m.tween(260, u => { key.g.rotation.z = -u * 1.2; }); G.BK.note(900, .05, 'square', .12); G.BK.note(500, .08, 'square', .12);
        await m.tween(160, u => key.g.scale.setScalar(.5 - u * .499)); G.BK.note(260, .35, 'sawtooth', .04, 420); await m.tween(620, u => { H.a[n - 1] = (u + sin(u * PI) * .12) * 1.95; });
        const toy = k.prop(TOY[ts[i]], x, y + .1, -8.4); toy.g.scale.setScalar(.72); await k.wait(200); k.confetti(x, y + .6, -7.4); G.sfx('win'); k.P.yaw = 0; k.P.anim = 'hold'; await toy.to(9.1, ts[i] === 'may' ? 2.35 : 2.1, -4.9, 700, .9); C.pal.anim = 'cheer'; m.tween(1100, u => { toy.g.rotation.y = u * 2 * PI; }).catch(() => { }); if (!i) await m.say(both(V5e[0], V5e[1])); await k.wait(1000); C.pal.anim = null; k.P.anim = 'idle';
        // món quà lên nóc tủ, ở lại đó; đầy thì món cũ nhường chỗ
        const slot = (hop.n = (hop.n || 0) + 1) % 5, sx = 7 + slot * 1.05; await toy.to(sx, 4.6, -8.35, 650, .8); toy.remove(); if (shelf[slot]) drop(shelf[slot]); shelf[slot] = keep(TOY[ts[i]], sx, 4.6, -8.35, .72); G.sfx('pop'); m.tween(400, u => { H.a[n - 1] = 1.95 * (1 - u); }).catch(() => { }); if (!i) await k.wait(300);
      }
      await m.play('cheer', 900);
    } };

    // ===== 6. gói quà: đồ vào hộp, giấy, hai dải ruy băng, nơ
    const GF = [['gau', 'Con cho gấu bông vào hộp nhé!', 'Teddy goes in the box!'], ['xe', 'Con cho ô tô vào hộp nhé!', 'The car goes in the box!'], ['bong', 'Con cho quả bóng vào hộp nhé!', 'The ball goes in the box!']], V6 = ['Hai dải ruy băng bắt chéo như dấu cộng.', 'Thắt nơ thật xinh, quà sẵn sàng lên đường!'], E6 = ['Cross the ribbons, like a plus!', 'Ta-da! A pretty bow!'].map(EN), PAP = [[MINT, RED], [GOLD, NAVY], [LILA, CREAM], ['#ff8fab', CREAM], [BLUE, GOLD], ['#7ed39a', '#ff5d7a']], cart = [];
    const qua = { id: 'qua', at: [6.2, 2.55], icon: '🎁', name: 'Gói quà thắt nơ', h: 1.8, r: 2.8, lines: () => [...GF.flatMap(a => [a[1], EN(a[2])]), ...V6, ...E6], async run(m) {
      const k = kit(m), L = G.KID === 'bean' ? E6 : V6, X = 7.3, Y = 1.04, Z = 4.15, a = any(GF), [pc, rc] = PAP[(qua.n = (qua.n == null ? Math.floor(Math.random() * 6) : qua.n + 1)) % 6]; if (cart[0] && cart[0].parent !== k.R.g) cart.length = 0; if (cart.length >= 6) { cart.splice(0).forEach(drop); G.sfx('pop'); }
      k.pal(9.4, 3, -.5); k.shot(6.7, 3.5, 1.9, 7.4, .4); await k.walk(5.75, 2.6, .35); const arm = k.arms((r, t) => { if (k.busy) { r.armL.rotation.x = r.armR.rotation.x = -1.25 + sin(t * 9) * .22; r.armL.rotation.z = r.armR.rotation.z = 0; } });
      const box = k.prop(q => { q.box(0, 0, 0, 1.3, .06, 1.1, KRAFT); for (const s of [-1, 1]) { q.box(s * .62, 0, 0, .06, .95, 1.1, KRAFT); q.box(0, 0, s * .52, 1.3, .95, .06, s > 0 ? '#e6b077' : KRAFT); } }, X, Y, Z), toy = k.prop(TOY[a[0]], 5.75, 2.1, 2.6); k.P.anim = 'hold'; toy.g.scale.setScalar(.001); await k.grow(box, 380); await k.grow(toy, 420, .8); await m.say(both(a[1], a[2])); k.P.anim = 'idle'; await toy.to(X, Y + .06, Z, 750, .9); G.sfx('pop');
      const lid = k.prop(q => q.box(0, 0, 0, 1.34, .07, 1.14, '#e6b077'), X - 1.9, Y + 1.1, Z + .5); await lid.to(X, Y + .95, Z, 520, .5); G.BK.note(200, .1, 'sine', .3, 120);
      k.busy = true; const paper = k.prop(q => { q.box(0, 0, 0, 1.36, 1.04, 1.16, pc); for (const [x, y] of [[-.42, .25], [.42, .3], [-.44, .78], [.4, .8], [-.18, .5]]) circ(q, x, y, .59, .07, .07, CREAM, { seg: 7 }); }, X, Y, Z); G.BK.noise(.7, 3200, .1); await m.tween(1000, u => paper.g.scale.set(1, Math.max(.001, u), 1)); toy.remove(); lid.remove(); box.remove();
      const bands = [], say = m.say(L[0]); say.catch(() => { }); for (const i of [0, 1]) { const b = k.prop(q => band(q, rc, i), X, Y, Z); G.BK.noise(.35, 2200, .1); await m.tween(700, u => b.g.scale.set(1, Math.max(.001, u), 1)); G.sfx('tap'); bands.push(b); } await say; await k.wait(300);
      const no = k.prop(q => bow(q, rc), X, Y + 1.06, Z); m.tween(700, u => { no.g.rotation.y = (1 - u) * 5; }).catch(() => { }); await k.grow(no, 700); k.busy = false; G.sfx('win'); k.confetti(X, Y + 1.4, Z); m.jump(); C.pal.anim = 'cheer'; await m.say(L[1]); await m.play('cheer', 900); C.pal.anim = null; arm();
      const all = k.prop(q => gift(q, pc, rc), X, Y, Z); [paper, no, ...bands].forEach(b => b.remove());
      const i = cart.length, gx = 2.52 + (i % 3) * .83, gz = 4.95 + Math.floor(i / 3) * .72; k.shot(5, 4.2, 1.5, 10, .42); m.tween(900, u => all.g.scale.setScalar(1 - u * .44)).catch(() => { }); await all.to(gx, .46, gz, 900, 1.6); all.remove(); cart.push(keep(q => gift(q, pc, rc), gx, .46, gz, .56)); G.sfx('star'); await k.wait(900);
    } };
    return [bang, dau, can, ong, hop, qua];
  }
})();


// ===== Trong nhà: Xưởng Lắp Robot. Dây chuyền có cánh tay máy, tường bánh răng ăn khớp thật, sàn nhảy, bàn lập trình, robot khổng lồ sạc pin, buồng sơn pha màu =====
// Đồ cử động đọc trạng thái (GW, GR, AR, …) trong p.part; các chỗ chơi chỉ đổi trạng thái, nên thoát giữa chừng thì m.clean trả trạng thái về là xong.
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, EN = C.EN, hyp = Math.hypot, sin = Math.sin, cos = Math.cos;
  const TEAL = '#45b5c4', DEEP = '#2f93a6', CREAM = '#fff3dc', SUN = '#ffcb45', CORAL = '#ff7a6b', INK = '#2b3560', STEEL = '#b9c6d6', GLOW = '#8df0ff', LEAF = '#7ed957', PLUM = '#b48cff', PINK = '#ff9fc4', WOOD = '#c98a4b';
  const L = (v, e) => (G.KID === 'bean' ? EN(e) : v), rnd = n => Math.floor(Math.random() * n), clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u;
  const last = {}, pick = (k, n) => { let v; do v = rnd(n); while (n > 1 && v === last[k]); return (last[k] = v); };      // ngẫu nhiên, không trùng lần liền trước
  const sub = (q, x, y, z, draw) => { q.part(x, y, z, draw); return q.parts[q.parts.length - 1]; };                        // phần cử động nằm trong một phần khác: .g có sau khi dựng hình
  const face = { rx: PI / 2, flat: 1 };                                                                                   // hình trụ nằm, mặt tròn quay về nam
  // cọ nhẹ: chỉ vẽ mặt nhìn thấy, đỡ tốn tam giác. cy: hình trụ không đáy; dot: hình tròn quay về nam; lid: hình tròn nằm; tile: ô vuông nằm; pane: tấm quay về nam; orb: viên tròn nhỏ
  const geos = {}, geo = (k, f) => geos[k] || (geos[k] = f(window.THREE));
  const cy = (q, x, y, z, r, h, c, o = {}) => { const w = Math.max(r, o.r2 || 0), g = Math.min(o.seg || 14, w < .15 ? 6 : w < .3 ? 8 : w < .5 ? 10 : 14), k = o.r2 == null ? 1 : o.r2 / r; if (o.solid) q.post(x, z, r); return q.raw(geo(`c${g}_${k.toFixed(2)}_${o.open || 0}`, T => { const e = new T.CylinderGeometry(k, 1, 1, g, 1, !!o.open).translate(0, .5, 0); if (!o.open) e.setIndex(Array.from(e.index.array).slice(0, k < .01 ? g * 6 : g * 9)); return e; }), x, y, z, r, h, r, c, o); };
  const dot = (q, x, y, z, r, c, g = 10, o = {}) => q.raw(geo('d' + g, T => new T.CircleGeometry(1, g)), x, y, z, r, r, 1, c, { flat: 1, ...o }), lid = (q, x, y, z, r, c, g = 10) => dot(q, x, y, z, r, c, g, { rx: -PI / 2 });
  const tile = (q, x, z, w, d, c, y, o = {}) => q.raw(geo('t', T => new T.PlaneGeometry(1, 1).rotateX(-PI / 2)), x, y, z, w, 1, d, c, { flat: 1, ...o }), pane = (q, x, y, z, w, h, c, o = {}) => q.raw(geo('p', T => new T.PlaneGeometry(1, 1).translate(0, .5, 0)), x, y, z, w, h, 1, c, { flat: 1, ...o });
  const gem = (q, x, y, z, r, c) => q.raw(geo('oc', T => { const e = new T.OctahedronGeometry(1, 0); e.setAttribute('normal', e.attributes.position.clone()); return e; }), x, y, z, r, r, r, c, { flat: 1 });              // bóng đèn bé
  const orb = (q, x, y, z, r, c, o = {}) => q.raw(geo('o', T => { const e = new T.IcosahedronGeometry(1, 0); e.setAttribute('normal', e.attributes.position.clone()); return e; }), x, y, z, r, r * (o.sy || 1), r * (o.sz || 1), c, o);
  const cog = (q, x, y, z, n, r, d, c, o = {}) => q.raw(geo(`g${n}_${r.toFixed(2)}_${d}`, T => {                             // bánh răng liền khối, n răng, bán kính ăn khớp r, dày d
    const P = [], N = [], I = [], pt = [], w = PI / n, a = r / n * .8; for (let i = 0; i < n; i++) for (const [u, e] of [[-.56, -1.15], [-.3, .9], [.3, .9], [.56, -1.15]]) pt.push([cos((i * 2 + u) * w) * (r + e * a), sin((i * 2 + u) * w) * (r + e * a)]);
    P.push(0, 0, d / 2); N.push(0, 0, 1); pt.forEach(v => { P.push(v[0], v[1], d / 2); N.push(0, 0, 1); }); const m = pt.length; for (let i = 0; i < m; i++) I.push(0, i + 1, (i + 1) % m + 1);
    for (let i = 0; i < m; i++) { const A = pt[i], B = pt[(i + 1) % m], nx = B[1] - A[1], ny = A[0] - B[0], l = hyp(nx, ny), b = P.length / 3; for (const [v, h] of [[A, d / 2], [B, d / 2], [B, -d / 2], [A, -d / 2]]) { P.push(v[0], v[1], h); N.push(nx / l, ny / l, 0); } if (i % 4 < 3) I.push(b, b + 2, b + 1, b, b + 3, b + 2); }
    const e = new T.BufferGeometry(); e.setAttribute('position', new T.Float32BufferAttribute(P, 3)); e.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); e.setIndex(I); return e; }), x, y, z, 1, 1, 1, c, { flat: 1, ...o });
  const hoop = (q, x, y, z, r, k, c, o = {}) => q.raw(geo(`h${(k / r).toFixed(2)}_${o.seg || 10}`, T => new T.TorusGeometry(1, k / r, 3, o.seg || 10)), x, y, z, r, r, r, c, o);
  const room = () => C.rooms.r_robot, W = () => C.W;

  // ================= ROBOT NHỎ lắp từ năm khối: chân, thân, tay, đầu, ăng ten =================
  const studs = (q, y, w, c) => { for (const s of [-1, 1]) cy(q, s * w, y, 0, .1, .07, c, { seg: 8 }); };
  const D = {
    legs: [
      (q, c) => { for (const s of [-1, 1]) { q.box(s * .2, .1, 0, .24, .32, .3, c[2]); q.box(s * .2, 0, .05, .3, .13, .46, INK); } studs(q, .42, .2, c[2]); },
      (q, c) => { for (const s of [-1, 1]) { q.soft(s * .3, 0, 0, .22, .34, .74, INK, { b: .1 }); for (const z of [-.2, .2]) cy(q, s * .41, .17, z, .1, .04, c[2], { rz: -s * PI / 2, seg: 7 }); } q.box(0, .16, 0, .5, .26, .42, c[2]); studs(q, .42, .15, c[2]); },
      (q, c) => { q.ball(0, .2, 0, .24, INK, { seg: 9 }); cy(q, 0, .22, 0, .32, .2, c[2], { r2: .2, seg: 10 }); studs(q, .42, .1, c[2]); },
      (q, c) => { cy(q, 0, 0, 0, .34, .1, INK, { seg: 10 }); for (let i = 0; i < 3; i++) q.ring(0, .14 + i * .1, 0, .17, .04, STEEL, { rx: PI / 2 + .16, seg: 9 }); studs(q, .4, .12, c[2]); }],
    body: [
      (q, c) => { q.box(0, 0, 0, .82, .58, .54, c[0]); studs(q, .58, .18, c[0]); },
      (q, c) => { cy(q, 0, 0, 0, .42, .58, c[0], { seg: 14 }); cy(q, 0, .06, 0, .44, .07, c[2], { seg: 14 }); cy(q, 0, .46, 0, .44, .07, c[2], { seg: 14 }); studs(q, .58, .18, c[0]); },
      (q, c) => { cy(q, 0, 0, 0, .52, .58, c[0], { r2: .34, seg: 4, ry: PI / 4 }); q.box(0, 0, 0, .84, .1, .84, c[2]); studs(q, .58, .14, c[0]); },
      (q, c) => { q.ball(0, .29, 0, .44, c[0], { sy: .72, seg: 13 }); cy(q, 0, .5, 0, .24, .08, c[2], { seg: 10 }); studs(q, .58, .12, c[0]); }],
    head: [
      (q, c) => { q.box(0, 0, 0, .74, .54, .58, c[1]); q.box(0, .1, .29, .62, .34, .03, INK); for (const s of [-1, 1]) cy(q, s * .37, .27, 0, .13, .09, c[2], { rz: -s * PI / 2, seg: 8 }); return .54; },
      (q, c) => { cy(q, 0, 0, 0, .38, .5, c[1], { seg: 14 }); q.box(0, .1, .31, .56, .32, .12, INK); cy(q, 0, .48, 0, .41, .06, c[2], { seg: 14 }); return .54; },
      (q, c) => { cy(q, 0, 0, 0, .42, .2, c[2], { seg: 14 }); q.ball(0, .18, 0, .41, c[1], { seg: 13, sy: .92 }); q.box(0, .1, .33, .56, .28, .1, INK); return .54; },
      (q, c) => { q.box(0, 0, 0, .96, .54, .5, c[1]); q.box(0, .07, .25, .84, .4, .03, INK); for (const s of [-1, 1]) q.cone(s * .34, .52, 0, .13, .2, c[2], { seg: 4 }); return .54; }],
    arm: [
      (q, c, s) => { q.box(0, -.38, 0, .15, .42, .19, STEEL); q.box(0, -.47, 0, .22, .12, .24, c[2]); for (const e of [-1, 1]) q.box(e * .08, -.6, .03, .07, .16, .14, c[2]); },
      (q, c, s) => { q.ball(0, 0, 0, .14, c[2], { seg: 7 }); cy(q, 0, -.42, 0, .07, .42, STEEL, { seg: 6 }); q.ball(0, -.47, 0, .14, c[1], { seg: 7 }); },
      (q, c, s) => { for (let i = 0; i < 4; i++) cy(q, 0, -.1 - i * .11, 0, i % 2 ? .08 : .12, .11, i % 2 ? INK : c[2], { seg: 7 }); q.ball(0, -.5, 0, .14, c[2], { seg: 7 }); }],
    ant: [
      (q, c) => { cy(q, 0, 0, 0, .035, .24, STEEL, { seg: 5 }); q.ball(0, .3, 0, .11, c[2], { seg: 7 }); },
      (q, c) => { for (const s of [-1, 1]) { cy(q, s * .16, 0, 0, .03, .26, STEEL, { seg: 5, rz: -s * .4 }); q.ball(s * .27, .27, 0, .085, c[0], { seg: 6 }); } },
      (q, c) => { cy(q, 0, 0, 0, .04, .2, STEEL, { seg: 5 }); q.box(0, .2, 0, .72, .04, .12, c[2]); q.box(0, .2, 0, .12, .04, .72, c[0]); q.ball(0, .24, 0, .07, SUN, { seg: 6 }); },
      (q, c) => { cy(q, 0, 0, 0, .13, .08, c[2], { seg: 8 }); q.ball(0, .12, 0, .13, SUN, { seg: 8, flat: 1 }); }],
  };
  const eyes = (q, on) => { for (const s of [-1, 1]) if (on) { dot(q, s * .17, .29, .4, .1, '#ffffff', 10); dot(q, s * .17, .29, .42, .055, INK, 7); } else pane(q, s * .17, .26, .43, .17, .035, GLOW); if (on) pane(q, 0, .13, .41, .2, .04, GLOW); };
  const chest = (q, s) => {                                                                                                // hình trên ngực
    const z = s.b === 3 ? .43 : s.b === 2 ? .41 : s.b === 1 ? .42 : .28, y = s.b === 2 ? .16 : .3;
    if (s.p === 0) { q.box(0, y - .1, z, .36, .22, .03, CREAM); for (let i = 0; i < 3; i++) pane(q, -.11 + i * .11, y - .05, z + .035, .07, .07 + i * .04, [CORAL, SUN, LEAF][i]); }
    if (s.p === 1) { dot(q, 0, y, z + .02, .17, CREAM, 12); dot(q, 0, y, z + .035, .1, CORAL, 9); }
    if (s.p === 2) { for (const e of [-1, 1]) q.ball(e * .065, y + .04, z, .09, '#ff5d7a', { seg: 7, sz: .35, flat: 1 }); q.cone(0, y + .02, z, .145, .2, '#ff5d7a', { rx: PI, seg: 8, flat: 1 }); }
    if (s.p === 3) { cog(q, 0, y, z + .02, 7, .16, .04, SUN); dot(q, 0, y, z + .05, .06, INK, 7); }
  };
  const COLS = [[CORAL, CREAM, TEAL], [SUN, '#7fd0d6', CORAL], [LEAF, CREAM, PLUM], [PLUM, SUN, LEAF], ['#5fb0ff', CREAM, SUN], [PINK, '#ffe9f2', '#5fb0ff'], ['#ff9f43', '#7fd0d6', INK], [TEAL, SUN, PINK]];
  const spec = () => ({ l: pick('l', 4), b: pick('b', 4), h: pick('h', 4), a: pick('a', 3), t: pick('t', 4), p: pick('p', 4), c: COLS[pick('c', COLS.length)] });
  const Y = { body: .42, arm: .9, head: 1.02, ant: 1.56 }, armX = s => (s.b === 1 ? .52 : s.b === 2 ? .5 : .52);
  const mesh = f => { const q = new C.Paint(); f(q); return q.mesh(); };
  const drop = g => { if (g.parent) g.parent.remove(g); g.traverse(o => o.geometry && o.geometry.dispose()); };             // bỏ hình, giữ vật liệu dùng chung
  // robot hoàn chỉnh: thân một khối, hai tay riêng để vẫy. Vị trí tính trong hệ của phòng
  function makeBot(s, x, y, z, k = 1) {
    const T = window.THREE, g = new T.Group(), arms = [], main = mesh(q => {
      D.legs[s.l](q, s.c); q.at(0, Y.body, 0, 0, () => { D.body[s.b](q, s.c); chest(q, s); }); q.at(0, Y.head, 0, 0, () => { D.head[s.h](q, s.c); eyes(q, true); }); q.at(0, Y.ant, 0, 0, () => D.ant[s.t](q, s.c)); if (s.deco) s.deco(q);
    }); g.add(main);
    for (const e of [-1, 1]) { const a = mesh(q => D.arm[s.a](q, s.c, e)); a.position.set(e * armX(s), Y.arm, 0); g.add(a); arms.push(a); }
    g.scale.setScalar(k); room().g.add(g); return { s, g, main, arms, x, y, z, ry: 0, mode: 'idle', seed: Math.random() * 9 };
  }
  function poseBot(b, t) {
    const [R, Lf] = b.arms, m = b.mode, u = t + b.seed; let y = 0, rz = 0, ry = 0, sq = 1, al = .12, ar = .12, ax = 0;
    if (m === 'idle') { rz = sin(u * 1.4) * .035; ry = sin(u * .6) * .35; sq = 1 + sin(u * 2.3) * .015; al = ar = .12 + sin(u * 1.7) * .05; if (u % 9 < 1.5) al = 2.5 + sin(u * 10) * .35; }
    if (m === 'walk') { y = Math.abs(sin(t * 9)) * .1; rz = sin(t * 9) * .1; ax = sin(t * 9) * .6; }
    if (m === 'wave') { al = 2.5 + sin(t * 11) * .4; rz = sin(t * 5) * .05; }
    if (m === 'cheer') { al = ar = 2.6 + sin(t * 13) * .2; y = Math.abs(sin(t * 6)) * .3; }
    if (m === 'dance') { const k = b.beat || 0, f = k % 1, i = Math.floor(k), h = Math.abs(sin(k * PI)); y = h * .3; rz = (i % 2 ? 1 : -1) * .14 * sin(f * PI); al = i % 4 < 2 ? 2.4 : .5 + h; ar = i % 4 < 2 ? .5 + h : 2.4; ry = Math.floor(i / 8) % 2 ? k * PI / 2 : (i % 2 ? .5 : -.5) * sin(f * PI); sq = 1 - .08 * cos(k * 2 * PI); }
    b.g.position.set(b.x, b.y + y, b.z); b.g.rotation.set(0, b.ry + ry, rz); b.main.scale.y = sq; Lf.rotation.set(ax, 0, al); R.rotation.set(-ax, 0, -ar);
  }

  // ================= trạng thái =================
  // --- kệ trưng bày
  const SLOT = [[6.5, 3.02], [8.9, 3.02], [11.3, 3.02], [6.5, 5.32], [8.9, 5.32], [11.3, 5.32]], SZ = -8.35, LANE = -7.65; let bots = [], ready = false;
  const seat = (b, i) => { b.slot = i; [b.x, b.y] = SLOT[i]; b.z = SZ; b.ry = 0; b.mode = 'idle'; };
  // --- cánh tay máy ở cuối băng chuyền
  const AB = { x: 12.05, y: 1.15, z: -5.2, l1: 2.6, l2: 2.5, l3: .55 }, AR = { x: 10, y: 3.4, z: -6, idle: true, run: 0, off: 0, press: 0, lift: .16 };
  // --- tường bánh răng: [số răng, x, y, màu, màu trục, bánh kề trước]. Bán kính ăn khớp = số răng x 0,1
  const GZ = -8.42, GEARS = [[10, -11.5, 2, CORAL, SUN, -1], [18, -10.317, 4.538, SUN, CORAL, 0], [8, -8.479, 2.7, PLUM, CREAM, 1], [14, -6.844, 4.172, TEAL, SUN, 2], [10, -7.261, 6.536, LEAF, CREAM, 3], [8, -4.85, 5.102, '#ff9f43', INK, 3]];
  const GW = { a: 0, on: false, v: .55, miss: 2, raw: [], ang: [], off: GEARS.map(() => 0), pos: GEARS.map(g => [g[1], g[2], GZ]), door: 0, crit: -1, cz: -8.35, cy: 0, bulbs: 0 }, FLOOR = [-11.2, -5.1];
  const onFloor = i => { GW.pos[i] = [FLOOR[0], GEARS[i][0] * .1 + .1, FLOOR[1]]; }, onPeg = i => { GW.pos[i] = [GEARS[i][1], GEARS[i][2], GZ]; }; onFloor(2);
  const link = GEARS.map(g => (g[5] < 0 ? 0 : Math.atan2(g[2] - GEARS[g[5]][2], g[1] - GEARS[g[5]][1])));
  const turnGears = () => {                                     // răng bánh này luôn nằm đúng khe bánh kia; tốc độ tỉ lệ nghịch với số răng, chiều ngược nhau
    for (let i = 0; i < GEARS.length; i++) { const k = GEARS[i][5]; GW.raw[i] = k < 0 ? -GW.a : link[i] + PI - (PI - GEARS[k][0] * (link[i] - GW.raw[k])) / GEARS[i][0]; }
    let cut = GW.miss < 0 ? 99 : GW.miss; for (let i = 0; i < GEARS.length; i++) { let ok = true; for (let k = i; k >= 0; k = GEARS[k][5]) if (k === cut) ok = false; if (ok || GW.ang[i] == null) GW.ang[i] = GW.raw[i] + GW.off[i]; }
  };
  const rejoin = () => { GW.miss = -1; turnRaw(); for (let i = 0; i < GEARS.length; i++) GW.off[i] = GW.ang[i] - GW.raw[i]; }, turnRaw = () => { for (let i = 0; i < GEARS.length; i++) { const k = GEARS[i][5]; GW.raw[i] = k < 0 ? -GW.a : link[i] + PI - (PI - GEARS[k][0] * (link[i] - GW.raw[k])) / GEARS[i][0]; } };
  const TOOTH = 2 * PI / 10;                                    // tay quay luôn dừng đúng một răng nên lúc lắp lại vẫn ăn khớp
  // --- robot khổng lồ
  const GX = 0, GZ0 = -7.3, GR = { lvl: 1, awake: 0, bat: false, face: 0, hands: [[-2.55, 1.5, -6], [2.55, 1.5, -6]], hold: false, bob: 0, look: 0 };
  // --- sàn nhảy
  const DF = { x: 0, z: 1.9, beat: 0, live: false };
  // --- bàn lập trình: lưới 5 x 4 ô
  const NX = 5, NZ = 4, CX = i => -11.4 + i * 1.5, CZ = j => 1.35 + j * 1.5, BLOCK = [[1, 1], [3, 2]], RV = { i: 0, j: 3, x: CX(0), z: CZ(3), y: 0, ry: PI / 2, spin: 0, wheel: 0 }, STAR = { i: 4, j: 0, on: true, y: 0 }; let prog = null;
  // --- buồng sơn
  const BX = 11.15, BZ = .55, BO = { curtain: 0, shake: 0, lamp: 0 }; let painted = null;
  const MIX = [['#ffd23f', '#3f8cff', '#4fc65a', 'Màu vàng trộn với xanh dương thì ra xanh lá.', 'Yellow and blue make green!', 1, 2], ['#ff4f4f', '#ffd23f', '#ff9430', 'Màu đỏ trộn với vàng thì ra màu cam.', 'Red and yellow make orange!', 0, 1], ['#ff4f4f', '#3f8cff', '#9a63e0', 'Màu đỏ trộn với xanh dương thì ra màu tím.', 'Red and blue make purple!', 0, 2], ['#ff4f4f', '#ffffff', '#ff9cba', 'Màu đỏ trộn với trắng thì ra màu hồng.', 'Red and white make pink!', 0, 3]];
  const CANZ = [3.9, 4.9, 5.9, 6.9], CANC = ['#ff4f4f', '#ffd23f', '#3f8cff', '#ffffff'];
  const bucket = (q, c) => { cy(q, 0, 0, 0, .27, .55, STEEL, { r2: .34, seg: 10, open: 1 }); cy(q, 0, .14, 0, .325, .24, c, { seg: 10, r2: .345, open: 1 }); lid(q, 0, .53, 0, .31, c, 10); lid(q, 0, .5, 0, .37, INK, 10); };
  const DECO = [q => { for (let i = 0; i < 5; i++) cy(q, -.3 + i * .15, .49 + (i % 2) * .36, .27, .055, .03, '#ffffff', { ...face, seg: 7 }); }, q => { for (const y of [.48, .86]) q.box(0, y, 0, .85, .07, .57, '#ffffff', { flat: 1 }); }, q => { for (const s of [-1, 1]) { q.box(s * .34, .45, 0, .09, .52, .57, '#ffffff', { flat: 1 }); } }, q => { q.box(0, 1.5, 0, .2, .08, .6, '#ffffff', { flat: 1 }); q.box(0, 1.02, -.02, .2, .5, .6, '#ffffff', { flat: 1 }); }];
  const paintSpec = (c, k) => ({ l: 1, b: 0, h: 0, a: 1, t: 0, p: k % 4, c: [c, c, c === '#dfe6ee' ? STEEL : SUN], deco: DECO[k] });

  // bốn bạn thú máy nấp sau cửa bí mật, dựng khi cửa mở
  const eye = (k, x, y, z, r = .09) => { for (const s of [-1, 1]) { dot(k, s * x, y, z + .04, r, '#ffffff', 10); dot(k, s * x, y, z + .055, r * .55, INK, 7); } };
  const CRIT = [
    k => { k.box(0, .2, -.1, .6, .5, .9, PINK); k.box(0, .62, .35, .74, .6, .55, PINK); for (const s of [-1, 1]) { k.cone(s * .26, 1.2, .35, .17, .3, '#ff7fab', { seg: 4 }); for (const z of [-.4, .22]) k.box(s * .2, 0, z, .17, .24, .2, INK); for (const y of [.8, .9]) k.box(s * .42, y, .62, .3, .025, .025, INK, { rz: s * (y - .85) * 4 }); } k.box(0, .8, .63, .1, .07, .04, CORAL); eye(k, .18, 1, .61); for (let i = 0; i < 4; i++) k.ball(0, .55 + i * .16, -.6 - sin(i) * .06, .09, i % 2 ? PINK : STEEL, { seg: 6 }); },
    k => { k.ball(0, .5, -.05, .44, SUN, { seg: 11, sy: .85, sz: 1.2 }); k.ball(0, 1.05, .25, .33, SUN, { seg: 11 }); k.box(0, .92, .5, .34, .08, .34, '#ff9f43'); k.box(0, 1.02, .5, .3, .07, .28, '#ffb765'); eye(k, .15, 1.16, .5, .08); for (const s of [-1, 1]) { k.box(s * .46, .42, -.1, .08, .3, .55, STEEL, { rz: s * .15 }); k.box(s * .2, 0, .1, .26, .08, .4, '#ff9f43'); cy(k, s * .2, .05, 0, .05, .2, INK, { seg: 5 }); } cy(k, 0, 1.35, .25, .03, .2, STEEL, { seg: 5 }); k.box(0, 1.54, .25, .6, .035, .1, CORAL, { ry: .5 }); },
    k => { k.box(0, .18, -.05, .62, .55, .6, CREAM); k.box(0, .74, .05, .62, .52, .52, '#ffffff'); for (const s of [-1, 1]) { k.box(s * .17, 1.24, .02, .15, .6, .1, '#ffffff', { rz: -s * .1 }); k.box(s * .18, 1.3, .08, .07, .44, .03, PINK, { rz: -s * .1 }); k.box(s * .2, 0, .1, .2, .2, .5, STEEL); } k.box(0, .88, .32, .1, .07, .04, CORAL); k.box(0, .79, .32, .13, .09, .03, STEEL); eye(k, .16, 1.04, .3, .08); cy(k, 0, .42, .26, .15, .04, LEAF, { ...face, seg: 9 }); k.ball(0, .4, -.4, .14, '#ffffff', { seg: 7 }); },
    k => { k.box(0, .3, -.1, .6, .6, .8, LEAF); k.box(0, .82, .2, .34, .4, .36, LEAF); k.box(0, 1.12, .38, .6, .42, .72, '#93e86d'); eye(k, .19, 1.38, .74, .09); for (let i = 0; i < 4; i++) { k.box(-.21 + i * .14, 1.05, .72, .07, .08, .05, '#ffffff'); k.cone(0, 1.5 - i * .24, .2 - i * .24, .13, .22, CORAL, { seg: 4 }); } for (const s of [-1, 1]) { k.box(s * .2, 0, 0, .22, .32, .34, '#5bbf50'); k.box(s * .36, .62, .32, .1, .1, .26, '#5bbf50'); } k.box(0, .32, -.7, .34, .3, .5, LEAF); k.box(0, .34, -1, .2, .2, .3, '#93e86d'); }];
  let friend = null; const callFriend = i => { if (friend) { drop(friend); friend = null; } if (i >= 0) { friend = mesh(CRIT[i]); room().g.add(friend); } GW.crit = i; };

  function init() { ready = true; [0, 2, 4].forEach(i => { const b = makeBot(spec(), 0, 0, 0); seat(b, i); b.born = bots.length; bots.push(b); }); painted = makeBot(paintSpec('#dfe6ee', 1), BX, .1, BZ, 1.3); }
  let born = 10;

  // ================= hình lớn =================
  function gear(q, n, c, hub) {
    const r = n * .1; cog(q, 0, 0, 0, n, r, .28, c); dot(q, 0, 0, .16, r * .72, CREAM, Math.max(12, n)); const k = n > 9 ? 5 : 4; for (let i = 0; i < k; i++) dot(q, cos(i * 2 * PI / k) * r * .46, sin(i * 2 * PI / k) * r * .46, .18, r * .15, i ? c : INK, 8); dot(q, 0, 0, .2, r * .2, hub, 9);
  }
  const bolt = c => `<svg viewBox="0 0 100 100"><path d="M58 6 20 56h26l-8 38 42-54H54z" fill="${c}" stroke="#2b3560" stroke-width="6" stroke-linejoin="round"/></svg>`;
  const PRINT = '<svg viewBox="0 0 150 100"><rect width="150" height="100" rx="5" fill="#2f6fb5"/><path d="M0 20h150M0 40h150M0 60h150M0 80h150M25 0v100M50 0v100M75 0v100M100 0v100M125 0v100" stroke="#5b93cf" stroke-width="1"/><g fill="none" stroke="#fff" stroke-width="3"><rect x="50" y="14" width="34" height="24" rx="5"/><rect x="46" y="42" width="42" height="30" rx="4"/><path d="M46 48 34 62M88 48l12 14M58 72v16M76 72v16M52 88h12M70 88h12M67 14V6"/><circle cx="59" cy="26" r="4"/><circle cx="75" cy="26" r="4"/><circle cx="124" cy="68" r="13"/><circle cx="124" cy="68" r="5"/><path d="M124 50v8M124 78v8M106 68h8M134 68h8M12 14v74M8 14h8M8 88h8"/></g></svg>';
  const BLEND = '<svg viewBox="0 0 150 100"><rect width="150" height="100" rx="8" fill="#fffaf0"/><g stroke="#2b3560" stroke-width="3"><circle cx="26" cy="27" r="16" fill="#ffd23f"/><circle cx="70" cy="27" r="16" fill="#3f8cff"/><circle cx="124" cy="27" r="18" fill="#4fc65a"/><circle cx="26" cy="73" r="16" fill="#ff4f4f"/><circle cx="70" cy="73" r="16" fill="#ffd23f"/><circle cx="124" cy="73" r="18" fill="#ff9430"/></g><path d="M48 21v12M42 27h12M92 23h10M92 31h10M48 67v12M42 73h12M92 69h10M92 77h10" stroke="#2b3560" stroke-width="4"/></svg>';
  const DIR = [[0, -1, 0, CORAL], [1, 0, -PI / 2, SUN], [0, 1, PI, TEAL], [-1, 0, PI / 2, PLUM]];                            // lên, phải, xuống, trái: [di, dj, góc vẽ, màu]
  const BY = .62, BZZ = -.12, TILT = -.75, SLOTX = k => -11.15 + k * 1.1;                                                     // bảng lệnh nghiêng về phía máy quay

  C.room({
    id: 'r_robot', block: 'robot', door: [-6.4, -1.7], icon: '⚙️', name: 'Xưởng Lắp Robot', size: [26, 18], high: 8, wall: '#c3e8ea', floor: '#ecdfc6', plank: '#dccba9', bg: '#ffe2b5',
    build(p) {
      tile(p, 0, 0, 330, 330, '#e7cba8', -.6);                       // nền phẳng ngoài phòng: nền của khung chỉ tới x = 700, không có tấm này thì lộ hai màu. Màu tối hơn bg một chút vì còn được đèn chiếu
      // ---------- tường: chân tường, ống, dây đèn, biển tên
      p.box(0, 0, -8.95, 26, 1.15, .1, '#8fcfd6'); p.box(0, 1.15, -8.92, 26, .12, .16, CREAM); for (const s of [-1, 1]) { p.box(s * 12.95, 0, 0, .1, 1.15, 18, '#8fcfd6'); p.box(s * 12.92, 1.15, 0, .16, .12, 18, CREAM); }
      p.sign(0, 6.98, -8.8, 'XƯỞNG LẮP ROBOT', { w: 7, h: .86, bg: CORAL, fg: '#ffffff', frame: CREAM });
      for (const [x0, x1] of [[-12.8, -3.9], [3.9, 12.8]]) for (let i = 0; i < 12; i++) { const u = (i + .5) / 12, x = mix(x0, x1, u), y = 7.72 - sin(u * PI) * .3; pane(p, x, y + .1, -8.82, (x1 - x0) / 12 + .03, .05, INK, { rz: -cos(u * PI) * .09 }); if (x0 > 0) gem(p, x, y, -8.8, .18, [SUN, CORAL, GLOW, LEAF][i % 4]); }
      for (const s of [-1, 1]) { cy(p, s * 3.72, 0, -8.7, .16, 8, STEEL, { seg: 8, open: 1 }); for (const y of [2.4, 6.2]) cy(p, s * 3.72, y, -8.7, .23, .22, SUN, { seg: 8, open: 1 }); }

      // ---------- gian bánh răng: bảng gỗ, trục, tủ bí mật, thảm
      p.box(-8.15, 1.15, -8.93, 8.3, 6.2, .14, '#2f7f92'); for (const y of [1.1, 7.3]) pane(p, -8.15, y, -8.8, 8.5, .18, SUN); for (const x of [-12.35, -3.98]) pane(p, x, 1.1, -8.8, .18, 6.3, SUN);
      for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) if ((i + j) % 2) dot(p, -11.8 + i * 1.8, 1.9 + j * 1.5, -8.84, .08, '#1f6677', 6);
      for (const [, x, y] of GEARS) { dot(p, x, y, -8.83, .28, INK, 10); dot(p, x, y, -8.8, .13, STEEL, 7); }
      p.box(-5.6, 0, -8.85, 2.1, 2.5, .1, '#16233f'); for (const s of [-1, 1]) p.box(-5.6 + s * 1.08, 0, -8.42, .2, 2.62, .95, SUN); p.box(-5.6, 2.42, -8.42, 2.36, .22, 1, CORAL); p.box(-5.6, 0, -8.4, 2, .12, .9, PLUM); for (let i = 0; i < 5; i++) dot(p, -6.3 + i * .35, 2.53, -7.91, .07, GLOW, 7);
      p.solid(-5.6, -8.45, 2.4, 1.1); tile(p, -8.6, -5.4, 5.4, 2.5, '#f3a88e', .05); tile(p, -8.6, -5.4, 4.9, 2, '#ffd3bd', .07); for (let i = 0; i < 4; i++) lid(p, -10.4 + i * 1.2, .09, -5.4, .32, CORAL, 10);
      // bảng đồ nghề trên tường trái
      p.box(-12.9, 2.2, -5.6, .12, 2.9, 4.6, WOOD); p.at(-12.8, 2.2, -5.6, PI / 2, q => {
        q.box(-1.7, .8, 0, .16, 1.3, .1, STEEL); for (const y of [.55, 2.05]) hoop(q, -1.7, y, .02, .2, .07, STEEL, { seg: 8 }); q.box(-.8, .5, .02, .16, 1.4, .1, '#e0834a'); q.box(-.8, 1.85, .02, .7, .3, .2, INK);
        cy(q, .1, .55, .04, .13, .7, CORAL, { seg: 7 }); cy(q, .1, 1.2, .04, .05, .9, STEEL, { seg: 6 }); for (const s of [-1, 1]) { q.box(.95 + s * .14, .5, .03, .12, .85, .1, TEAL, { rz: -s * .12 }); q.box(.95 + s * .07, 1.35, .03, .12, .5, .1, STEEL, { rz: s * .2 }); } hoop(q, 1.75, 1.5, .03, .34, .09, SUN, { seg: 11 }); hoop(q, 1.75, .75, .03, .22, .07, PLUM, { seg: 9 });
      });
      // bánh răng dự trữ xếp chồng
      p.at(-12.2, 0, -2.6, 0, q => { [[.62, CORAL], [.46, SUN]].forEach(([r, c], i) => { cog(q, 0, .12 + i * .24, 0, 8 - i, r + .06, .24, c, { rx: -PI / 2 }); }); cy(q, 0, .48, 0, .1, .4, STEEL, { seg: 7 }); q.post(0, 0, .7); });

      // ---------- robot khổng lồ: bệ sạc, chân, thân
      p.box(GX, 0, GZ0, 6.4, .5, 3, INK); p.solid(GX, GZ0, 6.4, 3); for (let i = 0; i < 9; i++) pane(p, -2.8 + i * .7, .1, -5.78, .36, .24, i % 2 ? SUN : CREAM);
      for (const s of [-1, 1]) {
        p.soft(s * .95, .5, GZ0 + .15, 1.25, .5, 1.7, CORAL, { b: .16 }); cy(p, s * .95, .95, GZ0, .4, .9, STEEL, { seg: 10 }); cy(p, s * .95, 1.18, GZ0, .47, .18, INK, { seg: 10, open: 1 }); cy(p, s * .95, 1.5, GZ0, .47, .18, INK, { seg: 10, open: 1 });
        cy(p, s * 1.62, 3.42, GZ0, .62, .36, CREAM, { rz: -s * PI / 2, seg: 14 }); lid(p, s * 2.3, .52, -6.15, .42, SUN, 14); lid(p, s * 2.3, .54, -6.15, .33, '#16233f', 12);
      }
      p.soft(GX, 1.72, GZ0, 3.3, 2.3, 2, SUN, { b: .38, top: '#ffe07a' }); p.box(GX, 2.0, GZ0 + .97, 2.5, 1.65, .12, CREAM); p.box(GX, 2.5, GZ0 + 1.08, 1.9, .82, .05, INK); for (let i = 0; i < 5; i++) pane(p, -.72 + i * .36, 2.58, GZ0 + 1.12, .28, .66, '#46548a');
      for (const [i, c] of [[-1, CORAL], [0, TEAL], [1, LEAF]]) dot(p, i * .5, 2.24, GZ0 + 1.1, .12, c, 9); for (const s of [-1, 1]) for (const y of [2.05, 3.55]) dot(p, s * 1.36, y, GZ0 + 1.01, .09, INK, 6);
      cy(p, GX, 4, GZ0, .55, .34, INK, { seg: 12 }); cy(p, GX, 4.08, GZ0, .66, .1, STEEL, { seg: 12 });
      // giá pin dự trữ
      p.box(3.15, 0, -4.75, 1.5, .55, .85, DEEP, { solid: true }); [[-.42, CORAL], [.42, LEAF]].forEach(([x, c]) => p.at(3.15 + x, .55, -4.75, 0, q => battery(q, c))); p.sign(3.15, .06, -4.3, bolt(SUN), { w: .44, h: .44 });

      // ---------- dây chuyền lắp: băng chuyền, cửa lấy khối, tủ khối, kệ trưng bày
      tile(p, 8.4, -4.4, 8.6, 4.2, '#b9d9e4', .05); for (let i = 0; i < 12; i++) tile(p, 4.5 + i * .71, -2.36, .42, .26, i % 2 ? INK : SUN, .07);
      p.box(7.85, .62, -5.2, 6.1, .3, 1.5, INK); p.solid(7.85, -5.2, 6.1, 1.5); for (const z of [-4.43, -5.97]) p.box(7.85, .6, z, 6.2, .36, .1, SUN); for (let i = 0; i < 8; i++) dot(p, 5.2 + i * .76, .78, -4.37, .11, CREAM, 8); for (const x of [5.2, 7.85, 10.5]) for (const z of [-4.65]) p.box(x, 0, z, .2, .62, .2, STEEL);
      p.box(9, .3, -8.62, 7.4, 2.4, .7, WOOD); p.solid(9, -8.2, 7.6, 1.8); for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++) { const x = 6.2 + i * 1.4, y = .5 + j * 1.12, c = [CORAL, SUN, LEAF, '#5fb0ff', PLUM][(i + j * 2) % 5]; pane(p, x, y, -8.26, 1.22, .98, '#8a5a34'); pane(p, x, y, -7.9, 1.14, .46, c); tile(p, x, -8.08, 1.14, .38, c, y + .46); if (j) p.box(x - .24, y + .46, -8.14, .32, .26, .26, c, { ry: .3 }); else for (const s of [-1, 1]) cy(p, x + s * .28, y + .46, -8.12, .15, .16, c, { seg: 6 }); }
      for (const y of [2.82, 5.12]) { p.box(8.95, y, -8.15, 7.7, .2, 1.7, CREAM); pane(p, 8.95, y + .02, -7.28, 7.7, .16, TEAL); for (const x of [6.5, 8.9, 11.3]) { lid(p, x, y + .22, SZ, .56, '#a9e2e6', 14); dot(p, x, y + .1, -7.26, .07, '#fff6c4', 6); } for (const x of [5.4, 12.5]) p.box(x, y - .34, -8.7, .12, .36, .5, TEAL); }
      pane(p, 8.95, 3.02, -8.9, 7.6, 2.1, '#e2f5f2'); pane(p, 8.95, 5.32, -8.9, 7.6, 1.95, '#fff0d4');
      for (const s of [-1, 1]) p.box(4.4 + s * .66, 0, -8.75, .14, 6.6, .14, INK); p.box(4.4, 6.5, -8.7, 1.5, .24, .4, SUN); cy(p, 4.4, 6.62, -8.5, .24, .16, CORAL, { ...face, seg: 10 }); p.solid(4.4, -8.1, 1.7, 1.6);          // khung thang máy cho robot
      cy(p, AB.x, 0, AB.z, .78, .3, INK, { seg: 14 }); cy(p, AB.x, .3, AB.z, .55, .55, SUN, { seg: 14, r2: .46 }); p.post(AB.x, AB.z, .8);

      // ---------- sàn nhảy
      tile(p, DF.x, DF.z, 6.9, 6.9, INK, .05); for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) tile(p, DF.x + (i - 2) * 1.3, DF.z + (j - 2) * 1.3, 1.18, 1.18, ['#8b7bd8', '#5fa8d8', '#d88bb4'][(i + j) % 3], .08);
      // ---------- bàn lập trình: lưới ô vuông, khối gạch, bảng lệnh
      tile(p, -8.4, 3.6, 7.9, 6.4, DEEP, .05); for (let i = 0; i < NX; i++) for (let j = 0; j < NZ; j++) tile(p, CX(i), CZ(j), 1.42, 1.42, (i + j) % 2 ? '#fff6e2' : '#cfeef0', .08);
      BLOCK.forEach(([i, j], k) => { const c = [CORAL, PLUM][k], x = CX(i), z = CZ(j); p.box(x, .06, z, 1, .42, 1, c); for (const [a, b] of [[-1, 1], [1, 1], [1, -1]]) cy(p, x + a * .34, .48, z + b * .34, .12, .09, c, { seg: 7 }); p.box(x, .56, z, .5, .36, .5, SUN); cy(p, x, .92, z, .13, .07, SUN, { seg: 8 }); p.post(x, z, .45); });
      p.box(-8.4, 0, -.3, 7, .5, .7, INK); p.solid(-8.4, -.25, 7.1, .95); p.box(-8.4, .32, -.42, 7.1, .1, 1.35, SUN, { rx: -TILT }); p.box(-8.4, .4, -.36, 6.9, .1, 1.18, '#3a477c', { rx: -TILT }); for (let k = 0; k < 6; k++) { pane(p, SLOTX(k), BY - .24, BZZ + .2, .98, .98, SUN, { rx: TILT }); pane(p, SLOTX(k), BY - .19, BZZ + .19, .86, .86, '#5a6aa8', { rx: TILT }); }
      // ---------- buồng sơn
      tile(p, 10.6, 1.6, 4.6, 5.4, '#f7d3e2', .05); for (const [x, z, r, c] of [[9.1, 3.2, .42, '#ffd23f'], [10.2, 3.7, .3, '#3f8cff'], [9.5, 2.5, .24, '#ff4f4f'], [12.1, 2.9, .34, '#4fc65a']]) lid(p, x, .08, z, r, c, 11);
      p.box(9.35, 0, .5, .22, 3.3, 2.7, TEAL); p.box(11.15, 0, -.86, 3.6, 3.3, .18, '#263a6b'); p.box(12.88, 0, .5, .14, 3.3, 2.7, DEEP); p.box(11.15, 3.2, .5, 3.85, .22, 2.85, CREAM); p.box(11.15, .02, .5, 3.4, .08, 2.6, '#39518c'); p.box(11.15, 2.72, 1.8, 3.6, .55, .16, TEAL); for (const s of [-1, 1]) p.box(11.15 + s * 1.72, 0, 1.8, .24, 2.8, .2, SUN);
      for (const s of [-1, 1]) for (let i = 0; i < 4; i++) dot(p, 11.15 + s * 1.45, .55 + i * .62, -.75, .12, [PINK, SUN, GLOW, LEAF][i], 8); p.solid(11.15, .45, 3.9, 2.9);
      p.sign(11.15, 3.5, 1.86, 'BUỒNG SƠN', { w: 2.9, h: .62, bg: PLUM, fg: '#ffffff', frame: CREAM }); cy(p, 11.15, 3.42, 0, .2, .6, STEEL, { seg: 8 }); cy(p, 11.15, 3.95, 0, .3, .65, SUN, { r2: .85, seg: 14, open: 1 }); lid(p, 11.15, 4.25, 0, .5, '#c98f1f', 12); hoop(p, 11.15, 4.6, 0, .85, .07, CORAL, { rx: PI / 2, seg: 14 }); for (const s of [-1, 1]) cy(p, 11.15 + s * 1.3, 3.4, -.4, .14, .9, STEEL, { seg: 8 });
      p.box(12.45, 0, 5.4, .95, .62, 4.2, WOOD); p.box(12.45, .6, 5.4, 1.05, .1, 4.3, CREAM); p.solid(12.45, 5.4, 1.1, 4.3); CANZ.forEach((z, i) => p.at(12.4, .7, z, 0, q => bucket(q, CANC[i]))); p.sign(12.86, 2.3, 5.2, BLEND, { w: 3, h: 2, ry: -PI / 2 });
      // ---------- tường hai bên, góc nam
      p.window(-12.92, 2.1, -.6, 2.4, 2.4, PI / 2, CREAM); p.sign(-12.86, 2, 3.5, PRINT, { w: 3.9, h: 2.6, ry: PI / 2 }); p.window(12.92, 2.6, -3.1, 2.2, 2.2, -PI / 2, CREAM);
      cy(p, 12.9, 5.6, .5, .95, .14, CREAM, { rz: PI / 2, seg: 18 }); dot(p, 12.75, 5.6, .5, .8, '#ffffff', 16, { ry: -PI / 2 }); p.box(12.68, 5.6, .5, .05, .6, .08, INK); p.box(12.68, 5.58, .28, .05, .08, .45, CORAL); 
      p.at(5.4, 0, 7.1, 0, q => { lid(q, 0, .05, 0, 1.9, '#ffd9a0', 22); cy(q, 0, 0, 0, .3, .55, STEEL, { seg: 8 }); cy(q, 0, .55, 0, 1.05, .14, SUN, { seg: 18 }); q.post(0, 0, 1); q.at(-.35, .69, 0, .3, k => { D.legs[0](k, COLS[4]); k.at(0, Y.body, 0, 0, () => D.body[0](k, COLS[4])); }, .75); q.at(.42, .69, .2, -.5, k => D.head[3](k, COLS[1]), .8); q.box(.25, .69, -.5, .4, .2, .3, CORAL, { ry: .4 }); q.box(-.3, .69, .55, .5, .14, .22, LEAF, { ry: .2 }); for (const s of [-1, 1]) { cy(q, s * 1.55, 0, .3, .36, .48, s > 0 ? CORAL : TEAL, { seg: 12 }); cy(q, s * 1.55, .48, .3, .38, .1, CREAM, { seg: 12 }); } });
      p.at(-11.2, 0, 7.9, .12, q => { q.box(0, 0, 0, 1.7, .8, .95, CORAL, { solid: true }); q.box(0, .76, 0, 1.75, .12, 1, CREAM); q.box(0, 1.1, 0, 1.1, .12, .14, INK); for (const s of [-1, 1]) q.box(s * .5, .86, 0, .12, .3, .12, INK); q.box(0, .42, .5, .3, .26, .06, SUN); });
      p.at(-6.2, 0, 7.9, 0, q => { q.box(0, 0, 0, 1.9, .5, 1.05, '#5fb0ff', { solid: true }); q.box(0, .5, 0, 1.7, .03, .86, '#2f6fb5'); [CORAL, SUN, LEAF, PLUM, CREAM, '#ff9f43'].forEach((c, i) => { const x = -.6 + (i % 3) * .58, z = i < 3 ? -.2 : .22; q.box(x, .48, z, .44, .22, .3, c, { ry: i }); cy(q, x, .7, z, .08, .06, c, { seg: 6 }); }); q.box(1.4, 0, .3, .5, .24, .3, SUN, { ry: .5 }); cy(q, 1.4, .24, .3, .09, .07, SUN, { seg: 6 }); q.box(-1.45, 0, .1, .5, .24, .3, LEAF, { ry: -.6 }); });
      for (const x of [9.6]) { cy(p, x, 0, 7.9, .38, .55, CREAM, { r2: .48, seg: 10, solid: true }); for (let i = 0; i < 5; i++) orb(p, x + cos(i * 1.257) * .28, .95 + (i % 2) * .14, 7.9 + sin(i * 1.257) * .28, .42, i % 2 ? '#6cc95a' : '#57b84a', { sy: 1.1 }); }

      // ================= PHẦN CỬ ĐỘNG 1: tường bánh răng =================
      const gs = []; let door, crank, lit, litN = 0;
      p.part(0, 0, 0, q => {
        GEARS.forEach(([n, , , c, hub]) => gs.push(sub(q, 0, 0, 0, k => gear(k, n, c, hub)))); crank = gs[0]; crank.q.box(.6, -.07, .3, .16, .14, .16, STEEL); cy(crank.q, .6, 0, .3, .1, .45, INK, { ...face, seg: 8 }); crank.q.ball(.6, 0, .82, .15, CORAL, { seg: 8 });
        door = sub(q, -5.6, .12, -7.98, k => { k.box(0, 0, 0, 1.94, 2.3, .1, TEAL); for (let i = 0; i < 4; i++) pane(k, 0, .2 + i * .55, .06, 1.7, .36, i % 2 ? '#62cfd8' : DEEP); cog(k, 0, 1.15, .12, 8, .42, .1, SUN); pane(k, 0, 1.02, .19, .09, .2, INK); dot(k, 0, 1.2, .19, .1, INK, 8); });
        lit = sub(q, 0, 0, 0, k => { for (let i = 0; i < 12; i++) { const u = (i + .5) / 12, x = mix(-12.8, -3.9, u), y = 7.72 - sin(u * PI) * .3; gem(k, x, y - .04, -8.7, .27, ['#ffe14a', '#ff8f7c', '#7af0ff', '#a6f27a'][i % 4]); } litN = k.I.length / 12; });
        q.at(0, 0, 0, 0, () => { for (let i = 0; i < 12; i++) { const u = (i + .5) / 12; gem(q, mix(-12.8, -3.9, u), 7.68 - sin(u * PI) * .3, -8.76, .18, '#8a97b5'); } });
      }, (g, t, dt) => {
        if (GW.on) GW.a += GW.v * dt; turnGears(); gs.forEach((s, i) => { const o = GW.pos[i]; s.g.position.set(o[0], o[1], o[2]); s.g.rotation.z = GW.ang[i]; });
        door.g.position.y = .12 + GW.door * 2.16; door.g.scale.y = 1 - GW.door * .86; lit.g.children[0].geometry.setDrawRange(0, litN * GW.bulbs);
        if (friend) { friend.position.set(-5.6, .12 + GW.cy + Math.abs(sin(t * 3.2)) * .07, GW.cz); friend.rotation.y = sin(t * 1.3) * .3; }
      });

      // ================= PHẦN CỬ ĐỘNG 2: robot khổng lồ =================
      let head, open, shut, bulb, zz, bat, led, hands = []; const cum = [0];
      p.part(0, 0, 0, q => {
        led = sub(q, 0, 0, 0, k => {                          // bảy nấc đèn từ dưới lên
          const lv = f => { f(); cum.push(k.I.length); }, F = { flat: 1 }, z = GZ0;
          lv(() => { for (let i = 0; i < 9; i++) pane(k, -2.8 + i * .7, .1, -5.76, .36, .24, GLOW); for (const s of [-1, 1]) k.box(s * .95, .66, z + .98, .7, .14, .08, '#7dffb0', F); });
          lv(() => { for (const s of [-1, 1]) for (const y of [1.17, 1.49]) cy(k, s * .95, y, z, .5, .2, '#7dffb0', { seg: 10, flat: 1, open: 1 }); });
          for (let j = 0; j < 3; j++) lv(() => { const c = ['#ff8f5a', '#ffe14a', '#8bf56a'][j]; (j < 2 ? [j * 2, j * 2 + 1] : [4]).forEach(i => pane(k, -.72 + i * .36, 2.58, z + 1.14, .28, .66, c)); if (j === 2) for (const s of [-1, 1]) pane(k, s * 1.4, 2.3, z + 1.03, .12, 1.1, GLOW); });
          lv(() => { cy(k, 0, 4.06, z, .7, .14, GLOW, { seg: 12, flat: 1 }); for (const s of [-1, 1]) cy(k, s * 1.72, 3.42, z, .36, .32, GLOW, { rz: -s * PI / 2, seg: 12, flat: 1 }); });
        });
        head = sub(q, GX, 4.3, GZ0, k => {
          k.soft(0, 0, 0, 2.9, 1.9, 2, SUN, { b: .4, top: '#ffe58c' }); k.box(0, .24, .96, 2.44, 1.34, .08, CREAM); pane(k, 0, .34, 1.06, 2.2, 1.14, INK);
          for (const s of [-1, 1]) { cy(k, s * 1.4, .95, 0, .5, .24, CREAM, { rz: -s * PI / 2, seg: 14 }); cy(k, s * 1.6, .95, 0, .34, .2, CORAL, { rz: -s * PI / 2, seg: 12 }); dot(k, s * .86, .58, 1.08, .13, PINK, 10); }
          cy(k, 0, 1.88, 0, .4, .14, CORAL, { seg: 12 }); cy(k, 0, 2, 0, .06, .3, STEEL, { seg: 6 }); orb(k, 0, 2.4, 0, .22, '#a36a78');
          open = sub(k, 0, 0, 0, e => { for (const s of [-1, 1]) { dot(e, s * .5, 1.02, 1.09, .32, GLOW, 18); dot(e, s * .5, 1.02, 1.11, .21, '#ffffff', 14); dot(e, s * .5, 1.02, 1.13, .14, INK, 12); dot(e, s * .5 + .06, 1.08, 1.15, .05, '#ffffff', 6); } for (let i = -2; i <= 2; i++) pane(e, i * .13, .46 + i * i * .03, 1.1, .15, .09, GLOW, { rz: i * .2 }); });
          bulb = sub(k, 0, 2.4, 0, e => orb(e, 0, 0, 0, .28, '#ff6b6b', { flat: 1 }));
          shut = sub(k, 0, 0, 0, e => { for (const s of [-1, 1]) for (let i = -1; i <= 1; i++) pane(e, s * .5 + i * .15, .9 + (i ? .05 : 0), 1.1, .17, .07, '#6f86b8', { rz: i * .35 }); dot(e, 0, .52, 1.1, .09, '#6f86b8', 10); });
        });
        zz = sub(q, 0, 0, 0, k => { for (const [x, y, s] of [[0, 0, .55], [.75, .75, .8]]) { pane(k, x, y, 0, s, s * .22, '#ffffff'); pane(k, x, y + s * .8, 0, s, s * .22, '#ffffff'); pane(k, x - s * .34, y + s * .1, 0, s * .22, s * 1.12, '#ffffff', { rz: -.72 }); } });
        bat = sub(q, 0, 0, 0, k => { for (const s of [-1, 1]) k.at(s * 2.3, .5, -6.15, 0, () => battery(k, s < 0 ? CORAL : LEAF)); });
        for (const s of [-1, 1]) hands.push(sub(q, 0, 0, 0, k => { k.soft(0, 0, 0, 1.5, .26, 1.3, CORAL, { b: .11 }); for (let i = -1; i <= 1; i++) k.box(i * .5, .02, .84, .4, .22, .62, '#ff9a83'); k.box(-s * .88, .02, .12, .5, .22, .4, '#ff9a83'); cy(k, 0, .1, -.72, .36, .3, CREAM, { rx: PI / 2, seg: 10 }); }));
      }, armTick());
      // ống tay co giãn của robot khổng lồ: một InstancedMesh cho cả hai tay
      function armTick() {
        let hose = null, v, a, b, c, o, up, mat, qt, sc; const N = 7;
        return (g, t, dt) => {
          const T = window.THREE; if (!hose) { const h = mesh(q => { cy(q, 0, -.04, 0, .27, 1.08, STEEL, { seg: 9, open: 1 }); cy(q, 0, -.08, 0, .34, .5, INK, { seg: 9 }); }); hose = new T.InstancedMesh(h.children[0].geometry, C.mat(), N * 2); hose.frustumCulled = false; g.add(hose); [v, a, b, c, o, up, sc] = Array.from({ length: 7 }, () => new T.Vector3()); up.set(0, 1, 0); mat = new T.Matrix4(); qt = new T.Quaternion(); }
          const P = C.player, look = clamp((P.x - C.in.x) / 9, -1, 1) * .55 * GR.awake; GR.look += (look - GR.look) * Math.min(1, dt * 3); const s = GR.awake, beat = DF.live ? sin(DF.beat * PI) : 0;
          head.g.rotation.set(.34 * (1 - s) + sin(t * 1.5) * .02 + Math.abs(beat) * .08, GR.look, beat * .1 + sin(t * .9) * .02); head.g.position.y = 4.3 - (1 - s) * .06 + Math.abs(beat) * .08;
          open.g.visible = s > .5 && t % 4.3 > .13; shut.g.visible = !open.g.visible; bulb.g.visible = s > .5; const n = Math.floor(GR.lvl + .001); led.g.children[0].geometry.setDrawRange(0, cum[clamp(s < .5 && n < 2 && sin(t * 3) < 0 ? 0 : n, 0, 6)]);
          zz.g.visible = s < .3; const u = t * .4 % 1; zz.g.position.set(1.7 + u * .4, 5.5 + u * .7, -6.2); zz.g.scale.setScalar(.35 + sin(u * PI) * .55); bat.g.visible = GR.bat;
          for (let e = 0; e < 2; e++) {
            const h = GR.hands[e], sd = e ? 1 : -1, hx = h[0], hy = h[1] + (GR.hold && e === 0 ? 0 : beat * sd * .5 + sin(t * 1.5 + e) * .04), hz = h[2]; hands[e].g.position.set(hx, hy, hz); hands[e].g.rotation.set(GR.wave && e ? -PI / 2 : 0, 0, GR.wave && e ? sin(t * 8) * .35 : 0);
            a.set(sd * 1.85, 3.42, GZ0); b.set(sd * (2.7 + Math.abs(hx) * .28), Math.min(hy + .3, 3.2), GZ0 + .3); c.set(hx, hy + .13, hz - .85);
            for (let i = 0; i <= N; i++) { const w = i / N, z = 1 - w; v.set(z * z * a.x + 2 * z * w * b.x + w * w * c.x, z * z * a.y + 2 * z * w * b.y + w * w * c.y, z * z * a.z + 2 * z * w * b.z + w * w * c.z); if (i) { sc.copy(v).sub(o); const len = sc.length() || .01; qt.setFromUnitVectors(up, sc.multiplyScalar(1 / len)); sc.set(1, len, 1); mat.compose(o, qt, sc); hose.setMatrixAt(e * N + i - 1, mat); } o.copy(v); }
          }
          hose.instanceMatrix.needsUpdate = true;
        };
      }

      // ================= PHẦN CỬ ĐỘNG 3: dây chuyền và các robot =================
      let base, upA, foA, grip, stripes, lift, button;
      p.part(0, 0, 0, q => {
        stripes = sub(q, 0, 0, 0, k => { for (let i = 0; i < 7; i++) tile(k, 5.3 + i * .8, -5.2, .12, 1.3, '#56639a', .935); });
        lift = sub(q, 4.4, 0, -8.1, k => { k.box(0, 0, 0, 1.2, .16, 1.35, CORAL); tile(k, 0, 0, 1.05, 1.2, CREAM, .17); });
        button = sub(q, 6.4, 0, -2.95, k => { cy(k, 0, 0, 0, .8, .1, INK, { seg: 16 }); cy(k, 0, .08, 0, .66, .12, '#ff5d5d', { seg: 16, top: '#ff8a80' }); });
        base = sub(q, AB.x, .85, AB.z, b => {
          cy(b, 0, 0, 0, .52, .5, INK, { seg: 10 }); upA = sub(b, 0, AB.y - .85, 0, k => {
            cy(k, -.34, 0, 0, .4, .68, CORAL, { rz: -PI / 2, seg: 12 }); k.box(0, .1, 0, .4, AB.l1 - .2, .36, SUN); k.box(0, .5, .2, .22, AB.l1 - 1, .04, CREAM); foA = sub(k, 0, AB.l1, 0, f => {
              cy(f, -.28, 0, 0, .32, .56, CORAL, { rz: -PI / 2, seg: 12 }); f.box(0, .1, 0, .3, AB.l2 - .2, .28, SUN); for (let i = 0; i < 3; i++) f.box(0, .8 + i * .4, 0, .33, .12, .31, INK); grip = sub(f, 0, AB.l2, 0, h => { h.ball(0, 0, 0, .22, CORAL, { seg: 9 }); cy(h, 0, -.32, 0, .1, .3, STEEL, { seg: 8 }); cy(h, 0, -.44, 0, .26, .14, INK, { seg: 10 }); for (const s of [-1, 1]) h.box(s * .2, -.66, 0, .08, .24, .2, STEEL); }); }); }); });
      }, (g, t, dt) => {
        if (!ready) init(); AR.off = (AR.off + AR.run * dt) % .8; stripes.g.position.x = -AR.off; lift.g.position.y = AR.lift; button.g.position.y = -AR.press * .08;
        let { x, y, z } = AR; if (AR.idle) { x = 10.2 + sin(t * .7) * .7; y = 3 + sin(t * 1.1) * .25; z = -5.5 + cos(t * .7) * .4; AR.x += (x - AR.x) * Math.min(1, dt * 3); AR.y += (y - AR.y) * Math.min(1, dt * 3); AR.z += (z - AR.z) * Math.min(1, dt * 3); x = AR.x; y = AR.y; z = AR.z; }
        const dx = x - AB.x, dz = z - AB.z, r = hyp(dx, dz), h = y + AB.l3 - AB.y, d = clamp(hyp(r, h), .4, AB.l1 + AB.l2 - .02), a1 = Math.atan2(r, h) - Math.acos(clamp((AB.l1 ** 2 + d * d - AB.l2 ** 2) / (2 * AB.l1 * d), -1, 1)), a2 = Math.atan2(r - AB.l1 * sin(a1), h - AB.l1 * cos(a1));
        base.g.rotation.y = Math.atan2(dx, dz); upA.g.rotation.x = a1; foA.g.rotation.x = a2 - a1; grip.g.rotation.x = -a2; for (const b of bots) poseBot(b, t); poseBot(painted, t);
      });

      // ================= PHẦN CỬ ĐỘNG 4: đèn sàn nhảy =================
      const F = []; p.part(DF.x, 0, DF.z, q => { for (let k = 0; k < 2; k++) F.push(sub(q, 0, 0, 0, e => { for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) if ((i + j) % 2 === k) tile(e, (i - 2) * 1.3, (j - 2) * 1.3, 1.18, 1.18, ['#ff9de0', '#7df3ff', '#ffe866', '#a8ff8f', '#c7a6ff'][(i * 2 + j + k) % 5], .1); })); for (const s of [-1, 1]) for (const e of [-1, 1]) { cy(q, s * 3.35, 0, e * 3.35, .2, .22, SUN, { seg: 8 }); orb(q, s * 3.35, .3, e * 3.35, .19, '#fff6c4', { flat: 1 }); } },
        (g, t) => { const k = DF.live ? Math.floor(DF.beat) % 2 : Math.floor(t * .8) % 2; F[0].g.visible = !k; F[1].g.visible = !!k; });

      // ================= PHẦN CỬ ĐỘNG 5: robot lập trình, ngôi sao, rèm buồng sơn =================
      let rover, star, cur, lamp;
      p.part(0, 0, 0, q => {
        rover = sub(q, 0, 0, 0, k => { k.box(0, .16, 0, .8, .3, .92, '#5fb0ff'); k.box(0, .46, -.04, .66, .12, .76, '#7cc2ff'); for (const s of [-1, 1]) for (const z of [-.28, .28]) { cy(k, s * .36, .2, z, .2, .16, INK, { rz: -s * PI / 2, seg: 10 }); dot(k, s * .53, .2, z, .1, SUN, 7, { ry: s * PI / 2 }); } k.box(0, .58, .06, .62, .44, .5, CREAM); k.box(0, .65, .32, .54, .3, .03, INK); for (const s of [-1, 1]) { dot(k, s * .14, .81, .35, .09, '#ffffff', 9); dot(k, s * .14, .81, .365, .05, INK, 7); } cy(k, 0, 1.02, 0, .03, .24, STEEL, { seg: 5 }); orb(k, 0, 1.3, 0, .11, CORAL); cy(k, 0, .1, -.5, .08, .55, CORAL, { seg: 7 }); k.cone(0, .16, -.5, .08, .12, INK, { rx: PI, seg: 7 }); });
        star = sub(q, 0, 0, 0, k => { for (let i = 0; i < 5; i++) { const a = PI / 2 + i * 2 * PI / 5; k.roof(cos(a) * .2, sin(a) * .2, 0, .34, .4, .18, SUN, { rz: a - PI / 2, flat: 1 }); } cy(k, 0, 0, -.1, .27, .2, SUN, { rx: PI / 2, seg: 5, flat: 1 }); dot(k, 0, 0, .12, .2, '#ffe78f', 5); for (const s of [-1, 1]) dot(k, s * .08, .03, .13, .035, INK, 6); });
        cur = sub(q, 11.15, 2.76, 1.72, k => { for (let i = 0; i < 8; i++) pane(k, -1.4 + i * .4, -2.66, 0, .39, 2.66, i % 2 ? '#ffffff' : PINK); });
        lamp = sub(q, 11.15, 2.9, .3, k => { cy(k, 0, 0, 0, .3, .2, '#fff6c4', { seg: 10, flat: 1 }); });
      }, (g, t) => {
        rover.g.position.set(RV.x, .06 + RV.y + Math.abs(sin(t * 5)) * .02, RV.z); rover.g.rotation.set(0, RV.ry + (DF.live ? DF.beat * PI / 2 : 0), 0); star.g.visible = STAR.on; star.g.position.set(CX(STAR.i), .75 + STAR.y + sin(t * 2.4) * .1, CZ(STAR.j)); star.g.rotation.y = STAR.y ? t * 7 : sin(t * 1.4) * .5;
        cur.g.scale.y = .1 + BO.curtain * .9; cur.g.position.x = 11.15 + BO.shake * sin(t * 40) * .05; lamp.g.scale.setScalar(1 + BO.lamp * Math.abs(sin(t * 8)) * .5);
      });

      // ================= PHẦN CỬ ĐỘNG 6: robot bay chở khối gạch qua lại =================
      p.part(0, 0, 0, q => { q.box(0, 0, 0, .8, .34, .6, PLUM); q.box(0, .34, 0, .6, .1, .44, '#cbaeff'); pane(q, 0, .06, .31, .6, .24, INK); for (const s of [-1, 1]) { dot(q, s * .14, .22, .33, .08, GLOW, 8); q.box(s * .55, .26, 0, .4, .07, .1, STEEL); cy(q, s * .75, .3, 0, .06, .14, INK, { seg: 6 }); lid(q, s * .75, .46, 0, .42, '#d9f6ff', 14); q.box(s * .2, -.3, 0, .05, .32, .05, STEEL); } q.box(0, -.56, 0, .62, .28, .4, CORAL); for (const s of [-1, 1]) cy(q, s * .15, -.28, 0, .09, .06, CORAL, { seg: 7 }); },
        (g, t) => { const u = t * .32; g.position.set(8.7 + sin(u) * 2.6, 8.15 + sin(t * 2) * .12, -6.6 + cos(u) * .3); g.rotation.set(0, cos(u) * .4, -cos(u) * .12); });
    },
    people: [
      { look: { kind: 'woman', seed: 1, top: CORAL, bottom: INK, hat: 'hard', hatColor: SUN, glasses: true, apron: TEAL, extraBody(p) { p.box(.2, .6, .5, .08, .4, .06, STEEL); for (const s of [-1, 1]) p.box(.2 + s * .06, .97, .5, .06, .13, .07, STEEL); p.box(-.18, .66, .5, .26, .2, .05, SUN); } }, at: [4.75, 4.5], face: -.3 },
      { look: { kind: 'bear', top: '#ffffff', apron: PLUM, hat: 'cap', hatColor: PINK, extraBody(p) { p.disc(-.15, .5, .001, PINK, 0, { seg: 4 }); p.ball(.18, .95, .5, .09, '#3f8cff', { seg: 6, sz: .3 }); p.ball(-.2, .75, .5, .1, '#ffd23f', { seg: 6, sz: .3 }); p.ball(.1, .68, .5, .07, '#ff4f4f', { seg: 6, sz: .3 }); cy(p, .62, .55, .3, .05, .9, WOOD, { seg: 6 }); cy(p, .38, 1.5, .3, .16, .5, PINK, { rz: -PI / 2, seg: 9 }); } }, at: [6.6, 3.9], face: .5 }],
    spots: [
      { id: 'lap', at: [6.4, -2.95], icon: '🤖', name: 'Lắp robot', h: 3.2, run: (m, y) => safe(runBuild)(m, y), lines: () => [...Object.values(TX.lap)].flat() },
      { id: 'rang', at: [-9.9, -5.4], icon: '⚙️', name: 'Tường bánh răng', h: 3, run: (m, y) => safe(runGears)(m, y), lines: () => [...Object.values(TX.rang)].flat() },
      { id: 'pin', at: [0, -4.4], icon: '🔋', name: 'Trạm sạc pin', h: 3, run: (m, y) => safe(runCharge)(m, y), lines: () => [...Object.values(TX.pin)].flat() },
      { id: 'nhay', at: [0, 1.9], icon: '🪩', name: 'Sàn nhảy robot', h: 2.6, run: (m, y) => safe(runDance)(m, y), lines: () => [...Object.values(TX.nhay)].flat() },
      { id: 'lenh', at: [-6.1, -1.55], icon: '🕹️', name: 'Bàn lập trình', h: 3, run: (m, y) => safe(runCode)(m, y), lines: () => [...Object.values(TX.lenh)].flat() },
      { id: 'son', at: [8.4, 3], icon: '🎨', name: 'Buồng sơn robot', h: 3, run: (m, y) => safe(runPaint)(m, y), lines: () => [...Object.values(TX.son)].flat() },
    ],
  });
  function battery(q, c) { cy(q, 0, 0, 0, .3, .8, c, { seg: 9 }); cy(q, 0, .56, 0, .315, .16, CREAM, { seg: 9, open: 1 }); cy(q, 0, .8, 0, .13, .1, STEEL, { seg: 6 }); pane(q, 0, .28, .31, .24, .07, '#ffffff'); pane(q, 0, .2, .312, .07, .23, '#ffffff'); }

  // ================= lời =================
  const TX = {
    lap: [['Con nhảy lên nút đỏ, cánh tay máy sẽ lắp từng khối.', EN('Jump! Let\'s build a robot!')], ['Khối nào cũng có chỗ khớp nên gắn rất chặt.', EN('Click, click! It fits!')], ['Robot mở mắt rồi! Bạn ấy sắp lên kệ đứng đó con.', EN('Hello, little robot!')]],
    rang: [['Thiếu một bánh răng rồi. Con gắn vào giúp nhé!', EN('One gear is missing!')], ['Hai bánh răng cạnh nhau luôn quay ngược chiều nhau đó con.', EN('Round and round they go!')], ['Bánh nhỏ quay nhanh, bánh to quay chậm. Cửa mở rồi kìa!', EN('Look! A surprise friend!')]],
    pin: [['Robot hết pin nên ngủ rồi. Con lắp pin cho bạn nhé!', EN('The robot is asleep. It needs power!')], ['Điện chạy từ chân lên tới đầu kìa!', EN('Look at the lights go up!')], ['Cảm ơn con! Lên tay mình chơi nào!', EN('Thank you! Up you go!')]],
    nhay: [['Nhạc lên rồi, cả xưởng cùng nhảy nào!', EN('Let\'s dance with the robots!')], ['Robot nhảy đúng nhịp vì được lập trình sẵn đó con.', EN('Great dancing, everyone!')]],
    lenh: [['Con xếp mũi tên để chỉ đường cho robot nhé.', EN('Arrows show the robot the way!')], ['Robot làm lần lượt, từ mũi tên đầu tới mũi tên cuối.', EN('Go, little robot, go!')], ['Robot tới ngôi sao rồi!', EN('It found the star!')]],
    son: [['Hai con mỗi người mang một xô sơn nhé!', EN('Let\'s mix two colors!')], ...MIX.map(a => [a[3], EN(a[4])]), ['Robot mặc áo mới rồi, đẹp quá!', EN('Wow! What a pretty robot!')]],
  };
  const T2 = (k, i) => TX[k][i][G.KID === 'bean' ? 1 : 0];

  // ================= đồ dùng chung khi chơi =================
  const setup = (m, x, z, shot, sx, sz) => { m.freeze(true); const o = C.in; C.shot({ yaw: 0, ...shot, x: o.x + shot.x, z: o.z + shot.z }); if (sx != null) C.pal.spot = { x: o.x + sx, z: o.z + sz }; const w = m.walk(o.x + x, o.z + z); w.catch(() => {}); return w; };
  const talk = (m, s) => { const p = m.say(s); p.catch(() => {}); return p; };
  // thoát giữa chừng: khung còn gọi hàm của m.tween thêm một lần SAU khi m.clean đã trả trạng thái về, nên chặn lại ở đây
  const safe = f => (m, y) => { let gone = false; const tw = m.tween; m.tween = (ms, g) => tw(ms, u => { if (!gone) g(u); }); m.clean(() => { gone = true; }); return f(m, y); };
  const anims = m => m.clean(() => { C.player.anim = 'idle'; C.pal.anim = null; });
  const tick = (m, f) => { W().ticks.add(f); const off = () => W().ticks.delete(f); m.clean(off); return off; };
  const tone = (f, d = .16, k = 'triangle', v = .16, to) => { if (!G.isSpeaking || !G.isSpeaking()) G.BK.note(f, d, k, v, to); else G.BK.note(f, d, k, v * .45, to); }, clack = () => { tone(740, .05, 'square', .07); G.BK.noise(.06, 2400, .12); };
  const SCALE = [262, 294, 330, 349, 392, 440, 494, 523, 587, 659];
  const spark = (m, x, y, z, c = SUN, n = 7, r = 1.3) => { const o = C.in, h = m.prop(q => { for (let i = 0; i < n; i++) q.ball(cos(i * 2 * PI / n), sin(i * 2 * PI / n), 0, .1, i % 2 ? '#ffffff' : c, { seg: 5, flat: 1 }); }, o.x + x, y, o.z + z, { shadow: false }); m.tween(520, u => h.g.scale.set(.2 + u * r, .2 + u * r, 1)).then(() => h.remove(), () => {}); };

  // ---------- 1) dây chuyền lắp robot
  async function runBuild(m, y) {
    const o = C.in, P = C.player, BXX = 8.4, BYY = .93, s = spec(), S = []; let baby = null, done = false, old = null;
    anims(m); m.clean(() => { AR.idle = true; AR.run = 0; AR.press = 0; AR.lift = .16; if (old) { drop(old.g); old = null; bots = bots.filter(b => b.g.parent); } if (baby && !done) seat(baby, baby.slot); });
    await setup(m, 6.4, -2.95, { x: 8.1, z: -5, y: 2.8, yaw: -.25, dist: 9.6, pitch: .26 }, 4.4, -2.4); P.yaw = PI - .5; AR.idle = false;
    const t1 = talk(m, T2('lap', 0));
    const parts = [['l', 0, .44, q => D.legs[s.l](q, s.c)], ['b', Y.body, .62, q => { D.body[s.b](q, s.c); chest(q, s); }], ['a', Y.arm, .1, q => { for (const e of [-1, 1]) q.at(e * armX(s), 0, 0, 0, () => D.arm[s.a](q, s.c, e)); }], ['h', Y.head, .56, q => { D.head[s.h](q, s.c); eyes(q, false); }], ['t', Y.ant, .3, q => D.ant[s.t](q, s.c)]], src = [10.3, 1.5, -7.1];
    const go = (x, yy, z, ms, carry) => { const a = [AR.x, AR.y, AR.z]; return m.tween(ms, u => { AR.x = mix(a[0], x, u); AR.z = mix(a[2], z, u); AR.y = mix(a[1], yy, u) + sin(u * PI) * (carry ? .5 : .15); if (carry) carry.g.position.set(o.x + AR.x, .14 + AR.y - carry.top, o.z + AR.z); }); };
    let n = 0; for (const [, py, top, draw] of parts) {
      await go(src[0], src[1] + top, src[2], 420); const h = m.prop(draw, o.x + src[0], src[1], o.z + src[2], { shadow: false }); h.top = top; S.push(h); tone(520, .06, 'square', .05);
      await go(BXX, BYY + py + top + .75, -5.2, 640, h); if (n === 0) await t1; if (n === 2) talk(m, T2('lap', 1));
      C.jump(); await m.nap(360); await m.tween(180, u => { AR.press = u; AR.y = BYY + py + top + .75 * (1 - u); h.g.position.set(o.x + BXX, .14 + AR.y - top, o.z - 5.2); }); clack(); tone(SCALE[n * 2], .2); spark(m, BXX, BYY + py + .1, -4.6, s.c[n % 3], 8, .9);
      const all = S.slice(); await m.tween(160, u => { AR.press = 1 - u; all.forEach(k => { k.g.scale.y = 1 - sin(u * PI) * .12; }); }); n++;
    }
    AR.idle = true; await m.nap(250); S.forEach(k => k.remove());
    let slot = [0, 1, 2, 3, 4, 5].find(i => !bots.some(b => b.slot === i)); if (slot == null) { old = bots.sort((a, b) => a.born - b.born).shift(); slot = old.slot; bots.push(old); }
    baby = makeBot(s, BXX, BYY, -5.2); baby.slot = slot; baby.born = born++; baby.mode = 'wave'; bots.push(baby); if (bots.length > 6 && old) { const x0 = old.x, y0 = old.y; old.mode = 'cheer'; m.tween(1200, u => { old.x = mix(x0, 3.3, u); old.y = mix(y0, .05, u) + sin(u * PI) * 1.8; old.z = mix(SZ, -2.4, u); }).then(() => { old.mode = 'walk'; old.ry = -.25; return m.tween(1700, u => { old.x = mix(3.3, 1, u); old.z = mix(-2.4, 7.6, u); }); }).then(() => { if (old) { bots = bots.filter(b => b !== old); drop(old.g); old = null; } }, () => {}); }
    tone(880, .1, 'square', .07, 1320); await m.nap(130); tone(1320, .16, 'square', .07, 990); spark(m, BXX, BYY + 1.3, -4.6, GLOW, 10, 1.5);
    C.pal.anim = 'wave'; const t3 = talk(m, T2('lap', 2)); await m.play('wave', 1300); C.pal.anim = null;
    // đi dọc băng chuyền, nhảy vào thang máy, lên kệ
    const [tx, ty] = SLOT[slot]; C.shot({ x: o.x + 8, z: o.z - 6, y: 3.1, yaw: -.18, dist: 12, pitch: .22 }); baby.mode = 'walk'; baby.ry = -PI / 2; AR.run = 1.6; await m.tween(900, u => { baby.x = mix(BXX, 5.3, u); }); AR.run = 0;
    baby.mode = 'idle'; await m.tween(520, u => { baby.x = mix(5.3, 4.4, u); baby.z = mix(-5.2, -7.9, u); baby.y = mix(BYY, .35, u) + sin(u * PI) * 1; }); clack();
    baby.ry = .4; baby.mode = 'wave'; const ms = 500 + ty * 170; [0, 1, 2, 3].forEach(i => m.nap(i * ms / 4).then(() => tone(SCALE[i + 2], .12), () => {})); await m.tween(ms, u => { AR.lift = mix(.16, ty - .19, u); baby.y = AR.lift + .19; });
    baby.mode = 'walk'; baby.ry = PI / 2; baby.z = LANE; await m.tween(350 + (tx - 4.4) * 130, u => { baby.x = mix(4.4, tx, u); }); await m.tween(240, u => { baby.z = mix(LANE, SZ, u); baby.ry = mix(PI / 2, 0, u); }); seat(baby, slot); baby.mode = 'cheer'; done = true;
    m.clean(() => { baby.mode = 'idle'; }); G.sfx('star'); spark(m, tx, ty + .9, -7.4, s.c[0], 10, 1.6); C.pal.anim = 'cheer'; m.tween(700, u => { AR.lift = mix(ty - .19, .16, u); }).catch(() => {}); await m.play('cheer', 1300); await t3;
  }

  // ---------- 2) tường bánh răng
  let fixed = 0;
  async function runGears(m, y) {
    const o = C.in, P = C.player, H = C.hero.a; let k = GW.miss, up = 0, ride = false, ok = false, cranking = false; anims(m);
    m.clean(() => { if (ok) { GW.on = true; GW.miss = -1; k >= 0 && onPeg(k); GW.door = 1; GW.cz = -7.55; GW.cy = 0; } else if (k >= 0) { GW.on = false; GW.miss = k; onFloor(k); GW.door = 0; callFriend(-1); } else { GW.on = true; GW.door = 1; } });
    const go = setup(m, -9.3, -4.3, { x: -8.3, z: -6.8, y: 3.3, dist: 12.6, pitch: .2 }, -5.4, -4.6);
    // đã đủ bánh thì tháo ra một chiếc khác
    if (k < 0) {
      GW.on = false; const a0 = GW.a, a1 = Math.ceil((a0 + .3) / TOOTH) * TOOTH; await m.tween(700, u => { GW.a = mix(a0, a1, u); GW.door = 1 - u; }); GW.a = a1; callFriend(-1); do k = 2 + rnd(3); while (k === last.gear); GW.miss = k;
      const s = GW.pos[k].slice(); onFloor(k); const e = GW.pos[k]; tone(520, .2, 'triangle', .12, 200); await m.tween(700, u => { GW.pos[k] = [mix(s[0], e[0], u), mix(s[1], e[1], u) + sin(u * PI) * .8, mix(s[2], e[2], Math.min(1, u * 1.6))]; }); G.BK.noise(.15, 500, .2);
    }
    last.gear = k; await go; P.yaw = -PI / 2 - .3; await m.say(T2('rang', 0));
    const [n, gx, gy] = GEARS[k], r = n * .1, hold = () => 2.15 + r, f = GW.pos[k].slice(); P.anim = 'hold'; G.sfx('pop'); await m.tween(420, u => { GW.pos[k] = [mix(f[0], P.x - o.x, u), mix(f[1], hold(), u), mix(f[2], P.z - o.z, u)]; });
    const carry = tick(m, () => { if (ride) H.root.position.y = .14 + up; GW.pos[k] = [P.x - o.x, hold() + up + sin(C.now * 8) * .02, P.z - o.z]; });
    P.anim = 'carry'; C.pal.anim = 'cheer'; await m.walk(o.x + gx, o.z - 7.25); P.anim = 'hold'; C.pal.anim = null; P.yaw = PI;
    const lift = m.prop(q => { cy(q, 0, 0, 0, .72, .1, INK, { seg: 14 }); q.part(0, 0, 0, e => { cy(e, 0, 0, 0, .7, .16, SUN, { seg: 14 }); }); q.part(0, .08, 0, e => { for (const s of [-1, 1]) for (let i = 0; i < 4; i++) e.box(s * .45, i * .25, 0, .08, .27, .1, i % 2 ? STEEL : CORAL, { rz: 0 }); }); }, P.x, 0, P.z, { shadow: false }), hi = Math.max(0, gy - hold()), [plate, col] = lift.g.children.filter(c => c.isGroup), put = () => { plate.position.y = Math.max(.02, up - .16); col.scale.y = Math.max(.02, up); }; put();
    ride = true; if (hi > .05) { tone(200, .9, 'triangle', .12, 380); await m.tween(500 + hi * 320, u => { up = hi * u; put(); }); }
    carry(); const keep = tick(m, () => { if (ride) H.root.position.y = .14 + up; }), s = GW.pos[k].slice(); await m.tween(420, u => { GW.pos[k] = [mix(s[0], gx, u), mix(s[1], gy, u), mix(s[2], GZ, u)]; }); onPeg(k); rejoin(); clack(); tone(660, .2); spark(m, gx, gy, -7.9, SUN, 9, r + .6); P.anim = 'cheer'; await m.nap(500); P.anim = 'idle';
    if (hi > .05) await m.tween(300 + hi * 220, u => { up = hi * (1 - u); put(); }); ride = false; keep(); lift.remove();
    // quay tay quay: cả tường chạy theo
    await m.walk(o.x - 10.35, o.z - 6.95); P.yaw = PI + .75; cranking = true; tick(m, () => { if (!cranking) return; const A = H.rig; A.armL.rotation.set(-1.5 + sin(GW.a) * .6, 0, .1); A.armR.rotation.set(-1.5 + sin(GW.a) * .6, 0, -.1); H.root.position.y = .14 + Math.max(0, -sin(GW.a)) * .08; });
    let click = Math.floor(GW.a / TOOTH); tick(m, () => { const c = Math.floor(GW.a / TOOTH); if (cranking && c !== click) { click = c; if (c % 2 === 0) tone(300 + (c % 6) * 30, .04, 'square', .05); } });
    const a0 = GW.a, t2 = talk(m, T2('rang', 1)); await m.tween(5200, u => { GW.a = a0 + 2 * PI * 2.4 * u; }); await t2; cranking = false;
    GW.on = true; ok = true; fixed++; GW.bulbs = 0; const lamps = Math.min(12, 2 + fixed * 2); for (let i = 1; i <= lamps; i++) { GW.bulbs = i; tone(SCALE[i % 10], .1); await m.nap(110); }
    C.pal.spot = { x: o.x - 10, z: o.z - 5 }; callFriend(pick('crit', 4)); GW.cz = -8.35; const t3 = talk(m, T2('rang', 2)); tone(220, .7, 'triangle', .14, 520); await m.tween(900, u => { GW.door = u; }); await m.walk(o.x - 8, o.z - 6); P.yaw = 2.2; G.sfx('star');
    await m.tween(650, u => { GW.cz = mix(-8.35, -7.55, u); GW.cy = sin(u * PI) * .8; }); GW.cy = 0; [784, 988, 1175].forEach((f, i) => m.nap(i * 120).then(() => tone(f, .09, 'square', .06, f * 1.2), () => {})); spark(m, -5.6, 1.2, -6.9, PINK, 10, 1.6); C.pal.anim = 'cheer'; await m.play('cheer', 1500); await t3; await m.walk(o.x - 8.6, o.z - 5.3);
  }

  // ---------- 3) trạm sạc: robot khổng lồ tỉnh dậy, nâng bé lên cao
  const REST = [[-2.55, 1.5, -6], [2.55, 1.5, -6]];
  async function runCharge(m, y) {
    const o = C.in, P = C.player, H = C.hero.a, A = C.pal.a; let woke = false, seatOn = false; anims(m);
    m.clean(() => { GR.hands = REST.map(h => h.slice()); GR.hold = GR.wave = false; if (woke) { GR.awake = 1; GR.lvl = 6; GR.bat = true; } else { GR.awake = 0; GR.lvl = 1; GR.bat = false; } });
    const go = setup(m, 1.6, -4.3, { x: .3, z: -6, y: 3.2, dist: 13.2, pitch: .2 }, 3.2, -3.5);
    if (GR.awake) { tone(520, .9, 'triangle', .12, 180); await m.tween(1100, u => { GR.lvl = 6 - 5 * u; GR.awake = 1 - u; }); GR.awake = 0; GR.lvl = 1; } GR.bat = false; await go; P.yaw = .9; await m.say(T2('pin', 0));
    // mỗi bé một viên pin
    const mk = (c, x) => m.prop(q => battery(q, c), o.x + x, .55, o.z - 4.75, { shadow: false }), b1 = mk(CORAL, 2.73), b2 = mk(LEAF, 3.57), hold = [0, 0]; G.sfx('pop');
    const g1 = b1.g.position, g2 = b2.g.position, s1 = [g1.x, g1.y, g1.z], s2 = [g2.x, g2.y, g2.z]; P.anim = 'hold'; C.pal.anim = 'hold'; const stop = tick(m, () => { const R = H.root.position, S = A.root.position; g1.set(mix(s1[0], R.x, hold[0]), mix(s1[1], R.y + 2.15, hold[0]) + sin(hold[0] * PI) * .6, mix(s1[2], R.z, hold[0])); g2.set(mix(s2[0], S.x, hold[0]), mix(s2[1], S.y + 2.15, hold[0]) + sin(hold[0] * PI) * .6, mix(s2[2], S.z, hold[0])); });
    await m.tween(500, u => { hold[0] = u; }); P.anim = C.pal.anim = 'carry'; C.pal.spot = { x: o.x + 1.35, z: o.z - 4.75 }; await m.walk(o.x - 1.35, o.z - 4.9); P.anim = C.pal.anim = 'hold'; P.yaw = PI; await m.nap(350); stop();
    const e1 = [g1.x, g1.y, g1.z], e2 = [g2.x, g2.y, g2.z]; await m.tween(520, u => { g1.set(mix(e1[0], o.x - 2.3, u), mix(e1[1], .64, u) + sin(u * PI) * .5, mix(e1[2], o.z - 6.15, u)); }); clack(); P.anim = 'idle'; await m.tween(520, u => { g2.set(mix(e2[0], o.x + 2.3, u), mix(e2[1], .64, u) + sin(u * PI) * .5, mix(e2[2], o.z - 6.15, u)); }); clack(); C.pal.anim = null; GR.bat = true; b1.remove(); b2.remove();
    // đèn sáng từ dưới lên
    const t2 = talk(m, T2('pin', 1)); C.shot({ x: o.x, z: o.z - 6, y: 3.6, yaw: 0, dist: 12.5, pitch: .16 }); for (let i = 1; i <= 6; i++) { GR.lvl = i; tone(SCALE[i], .28, 'triangle', .2); tone(SCALE[i] * 2, .12, 'square', .04); await m.nap(390); } await t2;
    tone(392, .5, 'square', .06, 784); await m.tween(700, u => { GR.awake = u; GR.hands[1] = [mix(2.55, 2.9, u), mix(1.5, 5.1, u), mix(-6, -6.1, u)]; }); GR.awake = 1; woke = true; GR.wave = true; G.sfx('win'); C.jump(); C.pal.anim = 'cheer'; await m.play('cheer', 1100); C.pal.anim = null;
    // bàn tay hạ xuống, bé bước lên
    GR.hold = true; const t3 = talk(m, T2('pin', 2)), L0 = REST[0], dn = [-3.05, .05, -4.35]; C.pal.spot = { x: o.x + .6, z: o.z - 3.9 }; await m.tween(800, u => { GR.hands[0] = L0.map((v, i) => mix(v, dn[i], u)); }); await m.walk(o.x - 1.7, o.z - 3.9); await m.tween(460, u => { P.x = o.x + mix(-1.7, -3.05, u); P.z = o.z + mix(-3.9, -4.3, u); if (u > .4 && !P.hop && !seatOn) { seatOn = true; } }); await t3;
    P.yaw = .3; const stand = () => { if (!seatOn) return; const h = GR.hands[0]; H.root.position.set(o.x + h[0], .14 + h[1] + .26, o.z + h[2] + .05); H.root.rotation.y = P.yaw; }; tick(m, stand); C.shot({ x: o.x - .6, z: o.z - 5.6, y: 4.2, yaw: 0, dist: 13, pitch: .12 });
    const kind = pick('ride', 3), top = [-2.9, 4.6, -4.7]; P.anim = 'cheer'; tone(262, 1.4, 'triangle', .14, 880); await m.tween(1700, u => { for (let i = 0; i < 3; i++) GR.hands[0][i] = mix(dn[i], top[i], u); stand(); }); C.pal.anim = 'wave';
    await m.tween(3200, u => { const h = GR.hands[0], w = u * 2 * PI; if (kind === 0) { h[0] = top[0] + sin(w * 2) * .7; h[1] = top[1] + sin(w * 2 + 1) * .3 - .25 * (u < 1 ? sin(w / 2) : 0); P.yaw = .3 - sin(w * 2) * .3; } else if (kind === 1) { h[1] = top[1] + Math.abs(sin(w * 1.5)) * .8; P.yaw = .3; } else { h[0] = top[0] + (cos(w * 2) - 1) * .4; h[2] = top[2] + sin(w * 2) * .5; P.yaw = .3 + w; } stand(); });
    P.yaw = .3; await m.tween(1300, u => { const h = GR.hands[0]; h[0] = mix(top[0], dn[0], u); h[1] = mix(top[1], dn[1], u); h[2] = mix(top[2], dn[2], u); stand(); }); P.anim = 'idle'; seatOn = false; await m.walk(o.x - 1.6, o.z - 3.6); GR.hold = false; GR.wave = false; const a = GR.hands.map(h => h.slice()); P.yaw = 0; C.jump(); await m.tween(600, u => { GR.hands = a.map((h, i) => h.map((v, j) => mix(v, REST[i][j], u))); });
  }

  // ---------- 4) sàn nhảy
  const N = { C: 262, D: 294, E: 330, F: 349, G: 392, A: 440, B: 494, c: 523, g: 196 };
  const SONGS = [['EEFGGFEDCCDEE1D_', 'EEFGGFEDCCDED2C_'], ['EEE_EEE_EGC1E___', 'FFF3FEE4EDDED_G_'], ['CDECCDECEFG_EFG_', '56EC56ECCgC_CgC_'], ['CCGGAAG_FFEEDDC_', 'GGFFEED_CCGGAAG_']];
  // Bốn bài đều hết bản quyền: Khúc hoan ca (Beethoven, 1824), Jingle Bells (Pierpont, 1857), Frère Jacques và Ah! vous dirai-je, maman (dân ca Pháp thế kỷ 18). Mỗi ký tự một phách, '_' ngân, số là hai nốt móc đơn (nốt đầu '' là ngân tiếp)
  const HALF = { 1: ['', 'D'], 2: ['', 'C'], 3: ['', 'F'], 4: ['E', 'E'], 5: ['G', 'A'], 6: ['G', 'F'] };
  async function runDance(m, y) {
    const o = C.in, P = C.player, H = C.hero.a, S = C.pal.a, song = SONGS[pick('song', SONGS.length)].join(''), moves = [0, 1, 2, 3].sort(() => Math.random() - .5), crew = bots.slice(-2).map(b => ({ b, slot: b.slot })); let live = false; anims(m);
    m.clean(() => { DF.live = false; crew.forEach(c => seat(c.b, c.slot)); bots.forEach(b => { b.mode = 'idle'; }); if (painted) painted.mode = 'idle'; o.folk.forEach(f => { f.anim = null; }); });
    await setup(m, -1.2, 2.5, { x: .5, z: -1.2, y: 2.9, dist: 17, pitch: .32 }, 1.2, 2.5); P.yaw = 0; const t1 = talk(m, T2('nhay', 0));
    // hai robot trên kệ nhảy xuống sàn
    await Promise.all(crew.map(async ({ b }, i) => { await m.nap(i * 260); const x = b.x, yy = b.y, tx = i ? 2.5 : -2.5; b.mode = 'cheer'; tone(700, .3, 'triangle', .1, 300); await m.tween(950, u => { b.x = mix(x, tx, u); b.z = mix(SZ, .5, u); b.y = mix(yy, .1, u) + sin(u * PI) * 1.8; }); clack(); })); await t1;
    const balls = [-1, 1].map(e => m.prop(q => { q.box(0, .6, 0, .04, 3.6, .04, INK); q.part(0, 0, 0, w => { w.ball(0, 0, 0, .7, '#dfe8f5', { seg: 11 }); for (let i = 0; i < 24; i++) { const a = i * 2.4, h = -.9 + i * .078, r = Math.sqrt(1 - h * h); orb(w, cos(a) * r * .66, h * .66, sin(a) * r * .66, .13, [PINK, GLOW, SUN, LEAF, '#ffffff'][i % 5], { flat: 1 }); } }, (g, t) => { g.rotation.y = t * 1.6 * e; }); }, o.x + e * 3.9, 10, o.z - 3, { shadow: false })), drops = (a, b) => m.tween(800, u => { balls.forEach(k => { k.g.position.y = mix(a, b, u); }); }).catch(() => {});
    const beam = m.prop(q => { q.part(0, 0, 0, e => { for (let i = 0; i < 6; i++) e.disc(cos(i * 1.047) * 4.6, sin(i * 1.047) * 3.6, .5, [PINK, GLOW, SUN, LEAF, PLUM, '#ffffff'][i], .13, { seg: 10 }); }, (g, t) => { g.rotation.y = -t * .8; }); }, o.x, 0, o.z + 1.4, { shadow: false });
    drops(10, 6);
    const notes = [0, 1, 2, 3].map(i => m.prop(q => { q.ball(0, 0, 0, .2, [CORAL, SUN, TEAL, PLUM][i], { seg: 8, sy: .75, flat: 1 }); q.box(.16, 0, 0, .06, .75, .06, [CORAL, SUN, TEAL, PLUM][i], { flat: 1 }); q.box(.28, .6, 0, .26, .14, .06, [CORAL, SUN, TEAL, PLUM][i], { flat: 1 }); }, o.x, -5, o.z, { shadow: false }));
    DF.beat = 0; DF.live = live = true; bots.forEach(b => { b.mode = 'dance'; }); painted.mode = 'dance'; o.folk.forEach(f => { f.anim = 'cheer'; }); const t0 = C.now, B = .31, toot = (f, d) => { G.BK.note(f, d, 'triangle', .2); G.BK.note(f * 2, .1, 'square', .03); }; let i = -1, half = -1;
    const kid = (a, x, z, e) => { const k = DF.beat, f = k % 1, n = Math.floor(k), h = Math.abs(sin(k * PI)), R = a.rig, mv = moves[Math.floor(n / 8) % 4]; let yaw = 0, dx = 0, yy = h * .22, lx = 0, lz = .3, rx = 0, rz = .3; const odd = n % 2;
      if (mv === 0) { yy = h * .08; yaw = (odd ? .45 : -.45) * e; lx = odd ? -1.57 : 0; lz = odd ? .1 : 1.5; rx = odd ? 0 : -1.57; rz = odd ? 1.5 : .1; } if (mv === 1) { yaw = k * PI / 2 * e; lz = rz = 1.5; } if (mv === 2) { yy = h * .85; lz = rz = 2.6; } if (mv === 3) { dx = sin(k * PI / 2) * .55; yaw = sin(k * PI / 2) * .4; lz = odd ? 2.7 : .4; rz = odd ? .4 : 2.7; }
      a.root.position.set(x + dx, .14 + yy, z); a.root.rotation.y = yaw; R.armL.rotation.set(lx, 0, lz); R.armR.rotation.set(rx, 0, -rz); R.head.rotation.z = (n % 2 ? .14 : -.14) * sin(f * PI); };
    tick(m, () => { if (!live) return; DF.beat = (C.now - t0) / B; const n = Math.floor(DF.beat); for (const b of bots) b.beat = DF.beat; painted.beat = DF.beat;
      if (n !== i && n < 32) { i = n; const c = song[n], w = HALF[c], x = song[n + 1], f = N[w ? w[0] : c]; if (f) toot(f, w ? .14 : x === '_' ? .55 : HALF[x] && !HALF[x][0] ? .42 : .26); if (w) half = n; if (n % 2 === 0) G.BK.note(n % 4 ? 98 : 131, .16, 'sine', .22, 60); else G.BK.noise(.05, 5200, .07); }
      if (half >= 0 && DF.beat >= half + .5) { toot(N[HALF[song[half]][1]], .14); half = -1; }
      notes.forEach((h, k) => { const u = (DF.beat / 8 + k / 4) % 1; h.g.position.set(o.x + (k % 2 ? 1 : -1) * (3.4 + k * .35 + sin(u * 7) * .25), .6 + u * 4.6, o.z - .6 - k * .5); h.g.scale.setScalar(.4 + sin(u * PI) * .9); }); kid(H, P.x, P.z, 1); kid(S, C.pal.x, C.pal.z, -1); });
    while (DF.beat < 32) await m.nap(80); DF.live = live = false; notes.forEach(h => h.remove()); bots.forEach(b => { b.mode = 'cheer'; }); painted.mode = 'cheer'; P.yaw = C.pal.yaw = 0; C.pal.anim = 'cheer'; [N.C, N.E, N.G, N.c].forEach(f => G.BK.note(f, .7, 'triangle', .14)); spark(m, 0, 4, 1, SUN, 14, 3.4); const t2 = talk(m, T2('nhay', 1)); await m.play('cheer', 1500); await t2; C.pal.anim = null;
    drops(6, 10.5); await Promise.all(crew.map(async ({ b, slot }, k) => { await m.nap(k * 200); const [tx, ty] = SLOT[slot], x = b.x; b.mode = 'cheer'; tone(300, .3, 'triangle', .1, 700); await m.tween(900, u => { b.x = mix(x, tx, u); b.z = mix(.5, SZ, u); b.y = mix(.1, ty, u) + sin(u * PI) * 1.6; }); seat(b, slot); }));
  }

  // ---------- 5) bàn lập trình: robot đi đúng theo từng mũi tên, để lại vệt mực
  const free = (i, j) => i >= 0 && j >= 0 && i < NX && j < NZ && !BLOCK.some(b => b[0] === i && b[1] === j);
  function route(si, sj, min) {                                  // đường ngắn nhất từ robot tới một ô ngẫu nhiên cách 4 tới 6 bước
    const from = {}, d = { [si + ',' + sj]: 0 }, q = [[si, sj]]; while (q.length) { const [i, j] = q.shift(); for (const k of [0, 1, 2, 3].sort(() => Math.random() - .5)) { const a = i + DIR[k][0], b = j + DIR[k][1], key = a + ',' + b; if (!free(a, b) || key in d) continue; d[key] = d[i + ',' + j] + 1; from[key] = [i, j, k]; q.push([a, b]); } }
    const ends = Object.keys(d).filter(k => d[k] >= min && d[k] <= 6 && k !== last.end), e = ends[rnd(ends.length)]; last.end = si + ',' + sj; const out = []; let c = e; while (from[c]) { out.unshift(from[c][2]); c = from[c][0] + ',' + from[c][1]; } return { cmds: out, end: e.split(',').map(Number) };
  }
  async function runCode(m, y) {
    const o = C.in, P = C.player, bean = G.KID === 'bean', { cmds, end } = route(RV.i, RV.j, bean ? 3 : 4), use = cmds, T = window.THREE; let done = false; anims(m);
    if (prog) { drop(prog.g); prog = null; } const path = [[RV.i, RV.j]]; use.forEach(k => { const [i, j] = path[path.length - 1]; path.push([i + DIR[k][0], j + DIR[k][1]]); }); STAR.i = end[0]; STAR.j = end[1]; STAR.on = true; STAR.y = 0;
    // bảng lệnh và vệt mực: giữ lại tới lần chơi sau
    const g = new T.Group(), tiles = use.map(k => mesh(q => { q.soft(0, -.45, 0, .92, .92, .12, '#ffffff', { b: .05 }); const c = DIR[k][3]; q.at(0, 0, .08, 0, e => { const a = DIR[k][2], bx = (x, yy, w, h) => e.box(x * cos(a) - yy * sin(a) + sin(a) * h / 2, x * sin(a) + yy * cos(a) - cos(a) * h / 2, 0, w, h, .06, c, { rz: a, flat: 1 }); bx(0, -.14, .22, .36); e.cone(-sin(a) * -.02 * -1, cos(a) * .02, 0, .34, .34, c, { rz: a, seg: 4, flat: 1 }); }); })), DOT = 6, ink = mesh(q => { const col = [CORAL, '#ff9f43', SUN, LEAF, '#5fb0ff', PLUM]; for (let n = 0; n < use.length; n++) for (let k = 0; k < DOT; k++) { const u = (k + .5) / DOT, [a, b] = path[n], [c, d] = path[n + 1]; q.disc(mix(CX(a), CX(c), u), mix(CZ(b), CZ(d), u), .17, col[n % 6], .1, { seg: 8 }); } }), per = ink.children[0].geometry.index.count / (use.length * DOT), inkTo = n => ink.children[0].geometry.setDrawRange(0, Math.floor(n) * per);
    inkTo(0); tiles.forEach((t, k) => { t.visible = false; g.add(t); }); g.add(ink); room().g.add(g); prog = { g }; const rest = k => { tiles[k].position.set(SLOTX(k) + (6 - use.length) * .55, BY + .16, BZZ - .02); tiles[k].rotation.set(TILT, 0, 0); tiles[k].scale.setScalar(1); tiles[k].visible = true; };
    m.clean(() => { if (done) return; tiles.forEach((t, k) => rest(k)); inkTo(999); [RV.i, RV.j] = end; RV.x = CX(end[0]); RV.z = CZ(end[1]); RV.y = 0; RV.ry = Math.round(RV.ry / (PI / 2)) * PI / 2; STAR.y = 0; STAR.on = false; });
    const sx = k => o.x + clamp(SLOTX(k) + (6 - use.length) * .55, -11.6, -5); await setup(m, sx(0) - o.x, -1.45, { x: -8.3, z: 2.2, y: .6, dist: 13, pitch: .72 }, -4.1, 1.6); P.yaw = 0; const t1 = talk(m, T2('lenh', 0));
    for (let k = 0; k < use.length; k++) {                       // bé chạy dọc bảng, đặt từng mũi tên
      if (k) await m.walk(sx(k), o.z - 1.45); P.yaw = 0; P.anim = 'hold'; const t = tiles[k]; rest(k); const e = t.position.clone(); await m.tween(420, u => { t.position.set(mix(P.x - o.x, e.x, u), mix(2.7, e.y, u) + sin(u * PI) * .35, mix(P.z - o.z, e.z, u)); t.rotation.x = mix(-.6, TILT, u); }); rest(k); P.anim = 'idle'; clack(); tone(SCALE[k + 1], .16);
    } await t1;
    // robot chạy
    const ring = m.prop(q => { for (const s of [-1, 1]) { q.box(s * .53, -.53, 0, .12, 1.06, .16, '#ffffff', { flat: 1 }); q.box(0, s * .53 - .06, 0, 1.16, .12, .16, '#ffffff', { flat: 1 }); } }, o.x, -5, o.z, { shadow: false }); ring.g.rotation.x = TILT; C.jump(); C.shot({ x: o.x - 8.4, z: o.z + 2.5, y: .5, yaw: 0, dist: 12.4, pitch: .74 }); const t2 = talk(m, T2('lenh', 1)); C.pal.anim = 'cheer';
    for (let k = 0; k < use.length; k++) {
      const [a, b] = path[k], [c, d] = path[k + 1], w = tiles[k].position, r0 = RV.ry, want = Math.atan2(c - a, d - b); let dr = ((want - r0 + 3 * PI) % (2 * PI)) - PI; ring.g.position.set(o.x + w.x, .14 + w.y + .03, o.z + w.z + .03); tone(SCALE[k + 1] * 2, .1, 'square', .07); if (Math.abs(dr) > .1) await m.tween(260, u => { RV.ry = r0 + dr * u; }); RV.ry = want;
      await m.tween(640, u => { RV.x = mix(CX(a), CX(c), u); RV.z = mix(CZ(b), CZ(d), u); RV.y = Math.abs(sin(u * PI * 2)) * .06; inkTo((k + u) * DOT); tiles[k].scale.setScalar(1 + sin(u * PI) * .14); }); RV.i = c; RV.j = d;
    } ring.remove(); await t2; C.pal.anim = 'cheer';
    G.sfx('star'); const s0 = RV.ry; const t3 = talk(m, T2('lenh', 2)); spark(m, CX(end[0]), 1.1, CZ(end[1]), SUN, 12, 1.8); m.play('cheer', 1500).catch(() => {}); await m.tween(1300, u => { STAR.y = u * 1.6; RV.ry = s0 + u * 2 * PI; RV.y = Math.abs(sin(u * PI * 3)) * .3; }); STAR.on = false; RV.ry = s0; RV.y = 0; done = true; await t3;
  }

  // ---------- 6) buồng sơn: hai màu trộn thành một màu mới
  async function runPaint(m, y) {
    const o = C.in, P = C.player, H = C.hero.a, A = C.pal.a, k = pick('mix', MIX.length), [c1, c2, c3, , , i1, i2] = MIX[k], deco = pick('deco', DECO.length); anims(m);
    m.clean(() => { BO.curtain = BO.shake = BO.lamp = 0; painted.mode = 'idle'; painted.x = BX; painted.z = BZ; painted.y = .1; painted.ry = 0; });
    await setup(m, 9.9, CANZ[i1], { x: 9.7, z: 2.6, y: 2, dist: 12.4, pitch: .4 }, 11, CANZ[i2]); P.yaw = PI / 2; await m.say(T2('son', 0));
    const mk = (c, i) => m.prop(q => bucket(q, c), o.x + 12.4, .7, o.z + CANZ[i], { shadow: false }), b1 = mk(c1, i1), b2 = mk(c2, i2), g1 = b1.g.position, g2 = b2.g.position, s1 = g1.clone(), s2 = g2.clone(); let hold = 0; G.sfx('pop'); P.anim = C.pal.anim = 'hold';
    const stop = tick(m, () => { const u = hold, R = H.root.position, S = A.root.position, h = sin(u * PI) * .8; g1.set(mix(s1.x, R.x, u), mix(s1.y, R.y + 2.15, u) + h, mix(s1.z, R.z, u)); g2.set(mix(s2.x, S.x, u), mix(s2.y, S.y + 2.15, u) + h, mix(s2.z, S.z, u)); }); await m.tween(500, u => { hold = u; });
    P.anim = C.pal.anim = 'carry'; C.pal.spot = { x: o.x + 9.5, z: o.z + 3.1 }; await m.walk(o.x + 7.9, o.z + 2.9); P.anim = C.pal.anim = 'hold'; P.yaw = 2.1; await m.nap(300); stop(); C.shot({ x: o.x + 10.2, z: o.z + 1.2, y: 2.7, yaw: 0, dist: 11.4, pitch: .34 });
    // đổ vào phễu: hai màu xoáy vào nhau
    const top = [o.x + 11.15, 5.6, o.z], pour = async (b, e, c) => { const g = b.g.position, s = g.clone(); await m.tween(560, u => { g.set(mix(s.x, top[0] + e * .95, u), mix(s.y, top[1], u) + sin(u * PI) * .6, mix(s.z, top[2], u)); b.g.rotation.z = Math.max(0, u - .6) * 2.5 * 2 * e; }); G.BK.noise(.5, 700, .16); const d = m.prop(q => { for (let i = 0; i < 5; i++) q.ball(sin(i * 2) * .1, -i * .3, 0, .2 - i * .015, c, { seg: 7, flat: 1 }); }, top[0] + e * .4, top[1] - .1, top[2], { shadow: false }); await m.tween(520, u => { d.g.position.y = top[1] + .1 - u * 1; d.g.scale.y = 1 - u * .8; }); d.remove(); b.remove(); };
    const half = (c, e) => m.prop(q => { q.at(0, 0, 0, 0, w => { for (let i = 0; i < 4; i++) w.ball(cos(i * .8 - 1.2) * .42 * e, 0, sin(i * .8 - 1.2) * .42, .3, c, { seg: 8, sy: .5, flat: 1 }); }); }, top[0], 4.42, top[2], { shadow: false });
    C.jump(); await pour(b1, -1, c1); const h1 = half(c1, -1); P.anim = 'idle'; await pour(b2, 1, c2); const h2 = half(c2, 1); C.pal.anim = null; const t2 = talk(m, T2('son', 1 + k));
    await m.tween(1100, u => { h1.g.rotation.y = h2.g.rotation.y = u * 12; h1.g.position.y = h2.g.position.y = 4.56 + sin(u * PI) * .3; }); h1.remove(); h2.remove(); const pool = m.prop(q => { cy(q, 0, 0, 0, .74, .1, c3, { seg: 14, flat: 1 }); q.ball(0, .08, 0, .42, c3, { seg: 9, sy: .5, flat: 1 }); }, top[0], 4.4, top[2], { shadow: false }); tone(330, .4, 'triangle', .16, 660); spark(m, 11.15, 4.9, .6, c3, 10, 1.4);
    // kéo rèm, phun
    await m.tween(600, u => { BO.curtain = u; }); BO.shake = BO.lamp = 1; const mist = []; for (let i = 0; i < 9; i++) { const a = i * .7, h = m.prop(q => { q.ball(0, 0, 0, .3, i % 3 ? c3 : '#ffffff', { seg: 7, flat: 1 }); }, o.x + 11.15 + (i % 3 - 1) * 1.1, .7 + (i % 2) * .8, o.z + 2, { shadow: false }); mist.push(h); G.BK.noise(.16, 1800 + i * 120, .12); const s = h.g.position.clone(); m.tween(900, u => { h.g.position.set(s.x + sin(a) * u * .9, s.y + u * 1.8, s.z + u * .7); h.g.scale.setScalar(.4 + u * 1.3 * (1 - u * .75)); }).then(() => h.remove(), () => {}); if (i === 4) { const n = makeBot(paintSpec(c3, deco), BX, .1, BZ, 1.3); drop(painted.g); painted = n; } await m.nap(170); }
    pool.remove(); await t2; BO.shake = BO.lamp = 0; await m.tween(500, u => { BO.curtain = 1 - u; });
    // robot bước ra khoe áo mới
    G.sfx('win'); painted.mode = 'walk'; await m.tween(800, u => { painted.z = mix(BZ, 3.1, u); painted.x = mix(BX, 11.6, u); }); painted.mode = 'cheer'; C.pal.anim = 'cheer'; P.anim = 'cheer'; const t3 = talk(m, T2('son', 5)); spark(m, 11.6, 1.4, 3.7, c3, 12, 2); await m.tween(1500, u => { painted.ry = u * 2 * PI; }); painted.ry = 0; await t3; P.anim = 'idle'; C.pal.anim = null; painted.mode = 'walk'; await m.tween(700, u => { painted.z = mix(3.1, BZ, u); painted.x = mix(11.6, BX, u); });
  }
})();


// ===== Trong nhà: Lớp Học ở Trường Vui. Bảng phấn thần kỳ, chuông ra chơi, chậu hoa, quả địa cầu, bể cá, góc xây khối =====
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, EN = C.EN, rnd = n => Math.floor(Math.random() * n), pick = a => a[rnd(a.length)], hyp = Math.hypot;
  const bean = () => G.KID === 'bean', both = (v, e) => (bean() ? EN(e) : v), note = (...a) => G.BK && G.BK.note(...a);
  const INK = '#2b2140', WOOD = '#c98a4b', WOOD2 = '#a96b38', CREAM = '#fffaf0', RED = '#ff6b5e', BLUE = '#3d93dd', SUN = '#ffd23f', LEAF = '#57b84a', ORANGE = '#ff9f43', PINK = '#ff8fab', PURPLE = '#a88bea', MINT = '#7fd1c0';
  const RAIN = [RED, ORANGE, SUN, LEAF, BLUE, PURPLE], SCALE = [523, 587, 659, 698, 784, 880, 988, 1047];
  const S = { stars: 3, grown: [false, true, false], mini: [0, 0, 0, 0, 0], block: 0, fish: 3, feed: 0, fx: 0, jump: {}, bell: -99, ga: -1.8, gv: 0, tip: 0, last: {} };   // thay đổi ở lại trong phòng
  // bốc ngẫu nhiên nhưng không trùng lần vừa rồi
  const fresh = (k, n) => { let v = rnd(n); if (v === S.last[k]) v = (v + 1 + rnd(n - 1)) % n; return (S.last[k] = v); };

  // ---------- hình đơn vị riêng
  const U = {}, geo = (k, f) => U[k] || (U[k] = f(window.THREE));
  const quad = () => geo('quad', T => new T.PlaneGeometry(1, 1));
  const starShape = T => { const s = new T.Shape(); for (let i = 0; i < 10; i++) { const a = PI / 2 + i * PI / 5, r = i % 2 ? .47 : 1; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } s.closePath(); return s; };
  const starFlat = () => geo('starF', T => new T.ShapeGeometry(starShape(T))), starFat = () => geo('starB', T => new T.ExtrudeGeometry(starShape(T), { depth: 1, bevelEnabled: false }).translate(0, 0, -.5));
  const wing = () => geo('wing', T => { const a = [0, 0, -1], b = [1, .25, .8], c = [.12, 0, .8], d = [0, -.4, .8], g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([a, b, c, a, c, b, a, c, d, a, d, c].flat(), 3)); g.computeVertexNormals(); return g; });
  const plane = (p, c) => { for (const s of [-1, 1]) p.raw(wing(), 0, 0, 0, s * .75, .9, 1, s > 0 ? c : '#ffffff', { flat: 1 }); };
  // đất liền trên quả địa cầu: mỗi ô 15 độ, từ kinh tuyến 180 tây sang đông, từ bắc xuống nam
  const LAND = ['........###.............', '.#########..############', '...#####...##########.#.', '....###....#..#######...', '.....##....#####.###....', '.......##..####..#.##...', '.......###...##....#.#..', '.......##....##....###..', '.......#.............#.#', '.......#................', '########################', '########################'];
  const land = ice => geo('land' + ice, T => {
    const v = [], n = [], at = (lo, la) => { const a = lo * PI / 180, b = la * PI / 180; return [Math.cos(b) * Math.sin(a), Math.sin(b), Math.cos(b) * Math.cos(a)]; };
    LAND.forEach((row, r) => { if ((r === 0 || r > 9) !== ice) return; for (let c = 0; c < 24; c++) if (row[c] === '#') { const w = -180 + c * 15, t = 90 - r * 15, q = [at(w, t), at(w, t - 15), at(w + 15, t - 15), at(w + 15, t)]; for (const i of [0, 1, 2, 0, 2, 3]) { v.push(...q[i]); n.push(...q[i]); } } });
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(n, 3)); return g;
  });

  // ---------- bản vẽ tiết kiệm cho đồ trong phòng: bỏ mặt úp sàn, mặt áp tường, vật bé dùng ít mặt hơn (q.full: giữ mặt sau vì vật xoay)
  const cut = (g, from, n) => { const T = window.THREE, o = new T.BufferGeometry(); ['position', 'normal'].forEach(k => o.setAttribute(k, g.attributes[k])); o.setIndex(from.flatMap((a, i) => Array.from(g.index.array.slice(a, a + n[i])))); return o; };
  const lBox = full => geo('lbox' + !!full, T => cut(new T.BoxGeometry(1, 1, 1).translate(0, .5, 0), full ? [0, 24] : [0, 24], full ? [18, 12] : [18, 6]));
  const lCyl = (k, seg) => geo(`lcyl${k.toFixed(2)}_${seg}`, T => { const g = new T.CylinderGeometry(k, 1, 1, seg, 1).translate(0, .5, 0); return cut(g, [0], [k > 0 ? g.groups[1].start + g.groups[1].count : g.groups[0].count]); });
  const lBall = seg => geo('lball' + seg, T => (seg <= 5 ? new T.SphereGeometry(1, 4, 2) : seg === 6 ? new T.SphereGeometry(1, 5, 3) : new T.SphereGeometry(1, seg === 7 ? 6 : seg === 8 ? 7 : seg - 1, seg === 7 ? 4 : seg < 10 ? 5 : 6)));
  const lDisc = seg => geo('ldisc' + seg, T => new T.CircleGeometry(1, seg).rotateX(-PI / 2)), lSlab = () => geo('lslab', T => new T.PlaneGeometry(1, 1).rotateX(-PI / 2));
  const lite = q => {
    q.box = (x, y, z, w, h, d, c, o = {}) => { if (o.solid) q.solid(x, z, w, d); return q.raw(lBox(q.full), x, y, z, w, h, d, c, o); };
    q.cyl = (x, y, z, rad, h, c, o = {}) => (o.rz && Math.abs(o.rz) > 1.2 ? C.Paint.prototype.cyl.call(q, x, y, z, rad, h, c, o) : q.raw(lCyl(o.r2 == null ? 1 : o.r2 / rad, o.seg || 14), x, y, z, rad, h, rad, c, o));
    q.ball = (x, y, z, rad, c, o = {}) => q.raw(lBall(o.seg || 12), x, y, z, rad, o.ry2 || rad * (o.sy || 1), rad * (o.sz || 1), c, o);
    q.ring = (x, y, z, rad, k, c, o = {}) => q.raw(geo(`lring${(k / rad).toFixed(2)}_${o.seg}`, T => new T.TorusGeometry(1, k / rad, 3, o.seg || 16)), x, y, z, rad, rad, rad, c, o);
    q.disc = (x, z, rad, c, y = .06, o = {}) => q.raw(lDisc(o.seg || 24), x, y, z, rad, 1, rad, c, { flat: 1, ...o }); q.slab = (x, z, w, d, c, y = .05, o = {}) => q.raw(lSlab(), x, y, z, w, 1, d, c, { flat: 1, ...o });
    q.part = (x, y, z, draw, tick) => C.Paint.prototype.part.call(q, x, y, z, a => { a.full = 1; draw(lite(a)); }, tick); return q;
  };

  const coin = (p, x, y, z, rad, c, seg = 9) => p.raw(geo('coin' + seg, T => new T.CircleGeometry(1, seg)), x, y, z, rad, rad, 1, c, { flat: 1 }), dan = (p, x, y, z, w, h, c, rz = 0) => p.raw(quad(), x, y + h / 2, z, w, h, 1, c, { flat: 1, rz });   // hình dán phẳng trên tường
  const leg = (p, x, y, z, w, h, c) => p.raw(geo('leg', T => new T.CylinderGeometry(.6, .6, 1, 3, 1, true).translate(0, .5, 0)), x, y, z, w, h, w, c, {});

  // ---------- năm hình vẽ phấn (khung -1..1): nét vẽ và vật 3D nhảy ra
  const circ = (x, y, r, n = 14, ry = r, a0 = 0) => Array.from({ length: n + 1 }, (_, i) => [x + Math.sin(a0 + i / n * 2 * PI) * r, y + Math.cos(a0 + i / n * 2 * PI) * ry]);
  const eyes = (p, x, y, z, r = .07) => { for (const s of [-1, 1]) p.ball(s * x, y, z, r, INK, { seg: 6 }); };
  const HINH = [
    { vi: 'Tên lửa bay lên rồi!', en: 'A rocket!', path: 'fly', nose: 1,
      net: [['#ffffff', [[0, 1], [.36, .5], [.36, -.5], [-.36, -.5], [-.36, .5], [0, 1]]], [SUN, circ(0, .28, .17, 10)], ['#ff9fb2', [[.36, -.1], [.75, -.65], [.36, -.5]]], ['#ff9fb2', [[-.36, -.1], [-.75, -.65], [-.36, -.5]]], [ORANGE, [[-.22, -.55], [-.12, -.95], [0, -.65], [.12, -.95], [.22, -.55]]]],
      build(p) { p.cyl(0, -.6, 0, .42, 1.2, CREAM, { seg: 14 }); p.cyl(0, -.35, 0, .44, .2, BLUE, { seg: 14 }); p.cone(0, .6, 0, .42, .7, RED, { seg: 14 }); for (const z of [-1, 1]) { p.ball(0, .25, z * .38, .2, SUN, { seg: 10, sz: .5 }); p.ball(0, .25, z * .43, .14, '#8fd9ff', { seg: 10, sz: .5 }); } for (let i = 0; i < 3; i++) p.box(Math.sin(i * 2.09) * .5, -.7, Math.cos(i * 2.09) * .5, .1, .65, .5, RED, { ry: i * 2.09 }); p.cone(0, -.6, 0, .3, .8, ORANGE, { seg: 8, rx: PI }); p.cone(0, -.6, 0, .17, .5, SUN, { seg: 6, rx: PI }); } },
    { vi: 'Con bướm bay kìa!', en: 'A butterfly!', path: 'fly', flap: 1,
      net: [[PINK, circ(.45, .4, .4, 12, .38, -2.3)], [PINK, circ(-.45, .4, .4, 12, .38, 2.3)], [SUN, circ(.38, -.35, .3, 10)], [SUN, circ(-.38, -.35, .3, 10)], ['#ffffff', [[0, .5], [.07, .1], [0, -.6], [-.07, .1], [0, .5]]], ['#ffffff', [[-.25, .95], [0, .5], [.25, .95]]]],
      build(p) { p.ball(0, 0, 0, .15, '#7a5bc0', { seg: 8, sz: 3.6 }); p.ball(0, .08, .6, .22, '#9a7be0', { seg: 9 }); for (const s of [-1, 1]) { p.cyl(s * .08, .2, .68, .02, .4, INK, { seg: 4, rx: .5, rz: -s * .4 }); p.ball(s * .09, .12, .79, .045, INK, { seg: 5 }); }
        for (const s of [-1, 1]) p.part(0, 0, 0, q => { q.ball(s * .62, .02, .22, .58, PINK, { seg: 10, sy: .1, sz: .85 }); q.ball(s * .66, .06, .26, .28, SUN, { seg: 8, sy: .14 }); q.ball(s * .48, .02, -.42, .4, ORANGE, { seg: 9, sy: .1 }); q.ball(s * .5, .06, -.42, .17, CREAM, { seg: 7, sy: .2 }); }, (g, t) => { g.rotation.z = s * (.35 + Math.sin(t * 13) * .6); }); } },
    { vi: 'Ô tô chạy vù vù!', en: 'A little car!', path: 'road',
      net: [['#ffffff', [[-.95, -.35], [-.95, .1], [-.5, .15], [-.3, .6], [.35, .6], [.6, .15], [.95, .05], [.95, -.35], [-.95, -.35]]], ['#8fd9ff', [[-.33, .15], [-.2, .45], [.25, .45], [.42, .15], [-.33, .15]]], [SUN, circ(-.5, -.4, .24, 10)], [SUN, circ(.5, -.4, .24, 10)]],
      build(p) { p.soft(0, .22, 0, 1, .55, 1.9, RED, { b: .16 }); p.soft(0, .7, -.12, .86, .5, 1, CREAM, { b: .16 }); p.box(0, .78, .36, .7, .3, .06, '#8fd9ff'); for (const s of [-1, 1]) { p.box(s * .42, .78, -.12, .05, .3, .7, '#8fd9ff'); p.ball(s * .3, .5, .94, .12, SUN, { seg: 7 }); for (const z of [-.58, .58]) { p.cyl(s * .4, .26, z, .27, .2, INK, { seg: 12, rz: -s * PI / 2 }); p.cyl(s * .58, .26, z, .13, .04, '#ffffff', { seg: 8, rz: -s * PI / 2 }); } } } },
    { vi: 'Con cá bơi trên trời!', en: 'A flying fish!', path: 'fly', wag: 1,
      net: [['#8fd9ff', circ(-.12, 0, .68, 16, .46, PI / 2)], [ORANGE, [[.54, 0], [.95, .42], [.95, -.42], [.54, 0]]], ['#ffffff', circ(-.48, .12, .08, 7)], [SUN, [[-.2, .3], [-.05, 0], [-.2, -.3]]], [SUN, [[.12, .28], [.24, 0], [.12, -.28]]], [ORANGE, [[-.3, .44], [0, .72], [.2, .4]]]],
      build(p) { p.ball(0, 0, 0, .55, BLUE, { seg: 12, sz: 1.45, sy: .95 }); p.ball(0, -.12, .06, .5, '#c9efff', { seg: 10, sz: 1.35, sy: .8 }); for (const z of [-.25, .15]) p.ring(0, 0, z, .53, .05, SUN, { seg: 14 }); for (const s of [-1, 1]) { p.ball(s * .33, .14, .55, .14, '#ffffff', { seg: 8 }); p.ball(s * .38, .15, .64, .07, INK, { seg: 6 }); p.ball(s * .62, -.08, .1, .3, ORANGE, { seg: 7, sy: .2, sz: .7, rz: -s * .5 }); } p.cone(0, .4, -.1, .3, .45, ORANGE, { seg: 4 }); p.part(0, 0, -.7, q => { for (const s of [-1, 1]) q.ball(0, s * .26, -.3, .34, ORANGE, { seg: 8, sz: .8, rx: s * .5, sy: .7 }); }, (g, t) => { g.rotation.y = Math.sin(t * 10) * .5; }); } },
    { vi: 'Khinh khí cầu bay nhẹ nhàng.', en: 'A hot air balloon!', path: 'up',
      net: [[RED, circ(0, .38, .58, 16, .58, PI)], [SUN, circ(0, .38, .24, 12, .58, PI)], ['#ffffff', [[-.38, -.08], [-.2, -.55]]], ['#ffffff', [[.38, -.08], [.2, -.55]]], [ORANGE, [[-.24, -.55], [.24, -.55], [.18, -.95], [-.18, -.95], [-.24, -.55]]]],
      build(p) { p.ball(0, .75, 0, .8, RED, { seg: 14, sy: 1.08 }); for (let i = 0; i < 4; i++) p.ring(0, .75, 0, .81, .06, i % 2 ? CREAM : SUN, { seg: 18, ry: i * PI / 4 }); p.cyl(0, -.25, 0, .22, .25, SUN, { r2: .42, seg: 10 }); for (const a of [-1, 1]) for (const b of [-1, 1]) p.cyl(a * .2, -.75, b * .2, .025, .6, WOOD2, { seg: 4 }); p.cyl(0, -1.15, 0, .27, .42, WOOD, { r2: .33, seg: 10 }); p.cyl(0, -.78, 0, .37, .08, WOOD2, { seg: 10 }); } },
  ];
  const segs = net => net.flatMap(([c, pts]) => pts.slice(1).map((b, i) => ({ a: pts[i], b, c })));
  const chalk = (p, net, x, y, z, s, w) => segs(net).forEach(({ a, b, c }) => p.raw(quad(), x + (a[0] + b[0]) / 2 * s, y + (a[1] + b[1]) / 2 * s, z, hyp(b[0] - a[0], b[1] - a[1]) * s + w * .8, w, 1, c, { flat: 1, rz: Math.atan2(b[1] - a[1], b[0] - a[0]) }));

  // ---------- đồ trong lớp
  const pack = (p, x, y, z, c, c2, pet) => p.at(x, y, z, 0, q => {
    q.box(0, 0, 0, .72, .5, .42, c); q.cyl(0, .5, -.21, .36, .42, c, { seg: 8, rx: PI / 2 }); q.box(0, .08, .24, .52, .34, .12, c2); dan(q, 0, .32, .315, .4, .05, CREAM); q.box(0, .84, 0, .2, .1, .08, c2);
    if (pet) { for (const s of [-1, 1]) { q.cone(s * .24, .74, 0, .13, .28, c, { seg: 4 }); q.ball(s * .13, .62, .22, .05, INK, { seg: 5 }); } } else dan(q, 0, .58, .225, .44, .06, c2);
  });
  const chair = (p, x, z, ry, c) => p.at(x, 0, z, ry, q => { q.full = 1; q.box(0, .5, 0, .78, .1, .74, c); q.box(0, .86, -.34, .78, .28, .08, c); for (const s of [-1, 1]) { leg(q, s * .32, 0, -.34, .11, 1, WOOD); leg(q, s * .32, 0, .3, .11, .5, WOOD); } q.full = 0; });
  const table = (p, x, z, c, cols) => { p.cyl(x, .74, z, 1.35, .12, c, { seg: 16 }); p.cyl(x, .7, z, 1.42, .1, CREAM, { seg: 16 }); p.cyl(x, 0, z, .3, .7, WOOD, { seg: 6, r2: .2 }); p.cyl(x, 0, z, .7, .08, WOOD, { seg: 8 }); cols.forEach((k, i) => { const a = PI / 4 + i * PI / 2; chair(p, x + Math.sin(a) * 1.72, z + Math.cos(a) * 1.72, a + PI, k); }); p.post(x, z, 1.75); };
  const crayon = (p, x, y, z, c, ry) => { p.box(x, y - .04, z, .36, .08, .08, c, { ry }); };
  const bear = (p, x, y, z, s, c) => p.at(x, y, z, 0, q => { q.ball(0, .38, 0, .38, c, { seg: 7 }); q.ball(0, .92, .04, .3, c, { seg: 7 }); q.ball(0, .84, .28, .12, '#ffe2b8', { seg: 5 }); for (const k of [-1, 1]) { q.ball(k * .24, 1.17, 0, .11, c, { seg: 5 }); q.ball(k * .11, .98, .3, .04, INK, { seg: 5 }); q.ball(k * .36, .5, .14, .13, c, { seg: 5 }); q.ball(k * .2, .12, .32, .15, c, { seg: 5 }); } }, s);
  const flower = [
    q => { q.cyl(0, 0, 0, .07, 1.75, '#4aa84e', { seg: 6 }); for (const s of [-1, 1]) q.ball(s * .3, .55 + s * .15, 0, .32, LEAF, { seg: 7, sy: .25, sz: .5, rz: s * .5 }); for (let i = 0; i < 11; i++) { const a = i / 11 * 2 * PI; q.ball(Math.sin(a) * .48, 1.85 + Math.cos(a) * .48, .08, .15, i % 2 ? SUN : '#ffb81f', { seg: 5, ry2: .29, sz: .35, rz: -a }); } q.cyl(0, 1.85, .05, .34, .16, '#8a5230', { seg: 12, rx: PI / 2 }); q.ball(-.1, 1.9, .22, .04, INK, { seg: 5 }); q.ball(.1, 1.9, .22, .04, INK, { seg: 5 }); for (const s of [-1, 1]) dan(q, s * .05, 1.73, .225, .12, .035, INK, s * .5); },
    q => { [[-.26, 1.05, RED, .12], [.06, 1.35, PINK, 0], [.32, .95, RED, -.14]].forEach(([x, h, c, r]) => { q.cyl(x * .4, 0, 0, .045, h, '#4aa84e', { seg: 5, rz: r }); const X = x * .4 - Math.sin(r) * h, Y = Math.cos(r) * h; q.ball(X, Y + .12, 0, .2, c, { seg: 7, sy: 1.15 }); for (let i = 0; i < 3; i++) q.cone(X + Math.sin(i * 2.1) * .1, Y + .2, Math.cos(i * 2.1) * .1, .1, .28, c, { seg: 4 }); }); for (const s of [-1, 1]) q.cone(s * .16, 0, .1, .1, .8, LEAF, { seg: 4, rz: -s * .35 }); },
    q => { [[-.34, .95, PURPLE], [.02, 1.3, CREAM], [.36, .85, '#8fb8ff'], [.12, .7, PINK]].forEach(([x, h, c], k) => { q.cyl(x * .6, 0, 0, .04, h, '#4aa84e', { seg: 5, rz: -x * .4 }); const X = x * .6 + Math.sin(x * .4) * h; for (let i = 0; i < 5; i++) q.ball(X + Math.sin(i * 1.257) * .15, h + Math.cos(i * 1.257) * .15, .06 + k * .02, .11, c, { seg: 5, sz: .4 }); q.ball(X, h, .11 + k * .02, .09, SUN, { seg: 6 }); }); q.ball(0, .16, .05, .28, LEAF, { seg: 7, sy: .6 }); },
  ];
  const cube = (p, x, y, z, w, c, t) => { p.box(x, y, z, w, w, w, c); p.box(x, y + w * .12, z + w / 2, w * .78, w * .76, .03, CREAM); if (t) p.sign(x, y + w * .14, z + w / 2 + .035, t, { w: w * .72, h: w * .72, bg: 'none', fg: INK, board: false }); };
  const XEP = [
    q => { cube(q, -.8, 0, .1, .8, RED, 'A'); cube(q, .1, 0, 0, .8, BLUE, 'B'); q.roof(1, 0, .1, .8, .6, .8, SUN); cube(q, -.35, .8, .05, .8, LEAF, 'C'); q.cyl(.95, 0, -.85, .35, .8, PURPLE, { seg: 10 }); },
    q => { for (const s of [-1, 1]) { q.cyl(s * .95, 0, 0, .36, 1.1, s > 0 ? BLUE : PINK, { seg: 10 }); q.cone(s * .95, 1.1, 0, .44, .55, RED, { seg: 10 }); } q.box(0, 0, 0, 1.3, .75, .5, SUN); q.box(0, 0, .02, .5, .5, .52, WOOD2); for (let i = 0; i < 4; i++) q.box(-.48 + i * .32, .75, 0, .2, .2, .5, ORANGE); },
    q => { [[-.95, BLUE, .8], [0, LEAF, .6], [.95, SUN, .6]].forEach(([x, c, h], i) => { q.box(x, .22, 0, .84, h, .74, c); for (const a of [-1, 1]) q.cyl(x + a * .24, .18, .34, .18, .1, INK, { seg: 7, rx: PI / 2 }); if (!i) { q.cyl(x - .2, .8, 0, .12, .42, RED, { seg: 8 }); q.box(x + .15, .85, 0, .42, .4, .6, RED); } else for (let k = 0; k < 2; k++) q.ball(x - .18 + k * .36, .92, 0, .2, [RED, ORANGE][k], { seg: 7 }); }); },
  ];
  const fish = (q, c, c2, s) => q.at(0, 0, 0, 0, p => { p.ball(0, 0, 0, .2, c, { seg: 7, sz: 1.55, sy: .95 }); p.cone(0, 0, -.5, .19, .3, c2, { seg: 4, rx: PI / 2 }); p.box(0, .14, -.02, .04, .16, .24, c2); p.box(0, -.13, .06, .405, .3, .08, c2); for (const k of [-1, 1]) { const e = (d, rad, c) => p.raw(geo('coin6', T => new T.CircleGeometry(1, 6)), k * d, .06, .17, rad, rad, 1, c, { flat: 1, ry: k * PI / 2 }); e(.19, .08, '#ffffff'); e(.205, .05, INK); } }, s);

  function backWall(p) {
    p.box(0, .5, -7.95, 24, .95, .06, MINT); p.box(0, 1.42, -7.94, 24, .12, .12, CREAM);
    // bảng xanh khung gỗ, khay phấn, khăn lau
    p.box(0, 1.25, -7.92, 8.7, 3.95, .16, WOOD); p.box(0, 1.45, -7.9, 8.3, 3.55, .2, '#2f7a63', { flat: 1 }); p.box(0, 1.12, -7.62, 8.7, .14, .5, WOOD2);
    [CREAM, PINK, SUN, '#8fd9ff', CREAM].forEach((c, i) => p.box(1.1 + i * .42, 1.26, -7.55 + (i % 2) * .08, .3, .1, .1, c)); p.box(3.5, 1.26, -7.6, .7, .12, .3, BLUE); p.box(3.5, 1.38, -7.6, .7, .14, .3, WOOD);
    p.sign(-2.1, 4.2, -7.76, 'Lớp Học Vui', { w: 3.6, h: .68, bg: 'none', fg: '#ffffff', board: false }); for (let i = 0; i < 6; i++) p.raw(quad(), -3.55 + i * .58, 4.14, -7.76, .4, .06, 1, RAIN[i], { flat: 1, rz: i % 2 ? .12 : -.12 });
    // dải chữ cái
    p.box(0, 5.42, -7.93, 12.5, 1, .14, CREAM); const L = 'aăâbcdđeêghiklm';
    p.sign(0, 5.5, -7.83, `<svg viewBox="0 0 900 128" preserveAspectRatio="none">${[...L].map((c, i) => `<rect x="${i * 60 + 4}" y="6" width="52" height="116" rx="12" fill="${RAIN[i % 6]}"/><text transform="translate(${i * 60 + 30} 94) scale(.52 1)" font-size="92" font-weight="900" font-family="'Baloo 2',Nunito,Arial,sans-serif" text-anchor="middle" fill="#fff">${c}</text>`).join('')}</svg>`, { w: 12.2, h: .84 });
    // tủ ngăn ba lô
    p.box(-9.5, 0, -7.35, 4.5, .2, 1.2, WOOD2, { solid: true }); p.box(-9.5, .2, -7.85, 4.5, 2.7, .1, '#e8b878'); for (const y of [.2, 1.5, 2.8]) p.box(-9.5, y - .02, -7.35, 4.5, .12, 1.15, WOOD); for (let i = 0; i < 5; i++) p.box(-11.7 + i * 1.1, .2, -7.35, .1, 2.7, 1.15, WOOD);
    [[RED, SUN, 1], [BLUE, ORANGE, 0], [LEAF, CREAM, 0], [PINK, PURPLE, 1], [PURPLE, SUN, 0], [ORANGE, BLUE, 1], [SUN, RED, 0]].forEach(([c, c2, t], i) => pack(p, -11.15 + (i % 4) * 1.1, i < 4 ? 1.6 : .3, -7.2, c, c2, t));
    p.cyl(-7.85, .3, -7.2, .3, .1, RED, { seg: 8 }); p.box(-7.85, .3, -7.1, .7, .3, .5, '#8fd9ff'); p.ball(-7.85, .66, -7.1, .17, ORANGE, { seg: 6 });   // hộp cơm có quả cam
    // hàng thú bông ngồi trên nóc tủ
    bear(p, -10.9, 2.88, -7.3, .72, '#b9784a'); p.ball(-9.6, 3.2, -7.3, .32, RED, { seg: 8 }); p.ring(-9.6, 3.2, -7.3, .32, .04, CREAM, { seg: 10, rx: 1.2 });
    for (let i = 0; i < 3; i++) p.box(-8.4 + (i % 2) * .08, 2.9 + i * .2, -7.3, 1.05 - i * .12, .18, .7, [BLUE, SUN, LEAF][i]);
    p.window(-9.6, 3.95, -7.94, 2.6, 1.5); p.window(9.9, 2.7, -7.94, 3.1, 2.2);
    for (const [x, y, w, h] of [[-9.6, 3.95, 2.6, 1.5], [9.9, 2.7, 3.1, 2.2]]) { p.box(x, y + h + .1, -7.75, w + .8, .1, .1, WOOD2); for (const s of [-1, 1]) { p.box(x + s * (w / 2 + .1), y - .1, -7.76, .36, h + .2, .1, RED); p.box(x + s * (w / 2 - .22), y + h * .42, -7.76, .28, h * .6, .1, '#ff8a7c'); } for (let i = 0; i < 6; i++) dan(p, x - w / 2 + w * (i + .5) / 6, y + h - .22, -7.68, w / 6, .34, i % 2 ? CREAM : RED); }
    // đồng hồ
    p.cyl(-5.75, 4.55, -7.98, .8, .18, RED, { seg: 16, rx: PI / 2 }); coin(p, -5.75, 4.55, -7.77, .68, '#ffffff', 16); for (let i = 0; i < 12; i++) dan(p, -5.75 + Math.sin(i * PI / 6) * .55, 4.55 + Math.cos(i * PI / 6) * .55 - (i % 3 ? .04 : .07), -7.74, i % 3 ? .05 : .08, i % 3 ? .08 : .14, i % 3 ? BLUE : INK, -i * PI / 6);
    p.part(-5.75, 4.55, -7.7, q => { q.part(0, 0, 0, a => a.box(0, -.05, 0, .09, .4, .03, INK, { flat: 1 })); q.part(0, 0, .04, a => a.box(0, -.06, 0, .06, .56, .03, INK, { flat: 1 })); q.part(0, 0, .08, a => { a.box(0, -.12, 0, .03, .62, .02, RED, { flat: 1 }); a.ball(0, 0, 0, .06, RED, { seg: 6 }); }); S.clock = q; }, () => { const d = new Date(), s = d.getSeconds() + d.getMilliseconds() / 1000, m = d.getMinutes() + s / 60, h = d.getHours() + m / 60; [h / 12, m / 60, s / 60].forEach((u, i) => { S.clock.parts[i].g.rotation.z = -u * 2 * PI; }); });
    // chuông ra chơi
    p.box(-5.75, 2.6, -7.9, .7, 1, .12, WOOD); p.box(-5.75, 3.35, -7.5, .14, .14, .9, WOOD2);
    p.part(-5.75, 3.36, -7.12, q => { q.cyl(0, -.2, 0, .05, .2, WOOD2, { seg: 6 }); q.cyl(0, -.62, 0, .36, .42, '#ffc52e', { seg: 10, r2: .2 }); q.cyl(0, -.74, 0, .47, .13, '#ffdb63', { seg: 10, r2: .36 }); q.ball(0, -.2, 0, .2, '#ffc52e', { seg: 7, sy: .6 }); q.ball(0, -.8, 0, .12, WOOD2, { seg: 6 }); q.cyl(0, -1.7, 0, .03, .9, CREAM, { seg: 4 }); q.ball(0, -1.75, 0, .12, RED, { seg: 6 }); }, (g, t) => { const u = t - S.bell; g.rotation.x = Math.sin(t * 1.4) * .03 + (u < 6 ? Math.sin(u * 11) * .75 * Math.exp(-u * .6) : 0); });
    // bảng bé ngoan
    p.box(5.8, 2.15, -7.92, 2.6, 2.95, .14, WOOD); p.box(5.8, 2.25, -7.9, 2.4, 2.75, .16, '#cfe9ff', { flat: 1 }); p.sign(5.8, 4.38, -7.76, 'BÉ NGOAN', { w: 2.1, h: .5, bg: RED, fg: '#ffffff', board: false });
    [['#ffb566', 'tri'], ['#a8744a', 'o'], ['#7ed957', 'o']].forEach(([c, k], i) => { const y = 3.98 - i * .72; coin(p, 4.95, y, -7.77, .25, c, 14); coin(p, 4.95, y - .07, -7.74, .1, CREAM, 8); coin(p, 4.95, y - .03, -7.72, .035, INK, 5); for (const s of [-1, 1]) { coin(p, 4.95 + s * .17, y + .19, -7.79, .11, c, k === 'tri' ? 3 : 8); coin(p, 4.95 + s * .1, y + .06, -7.74, .035, INK, 6); } dan(p, 5.8, y - .39, -7.79, 2.2, .03, '#8fbbe0'); });
  }
  const starAt = i => [5.48 + (i % 4) * .43, 3.98 - Math.floor(i / 4) * .72];

  C.room({
    id: 'r_school', block: 'school', door: [0, -2.6], icon: '🏫', name: 'Lớp Học', size: [24, 16], wall: '#ffeab0', floor: '#f4cd96', plank: '#dfae74', high: 7, bg: '#bfe8ff',
    build(p) {
      lite(p); backWall(p);
      // thảm chữ: mặt trời cười ở giữa, sáu chữ cái quanh
      p.disc(0, -.5, 3.5, BLUE, .07, { seg: 28 }); p.disc(0, -.5, 3.25, '#d8f0ff', .1, { seg: 28 }); for (let i = 0; i < 8; i++) p.slab(Math.sin(i * PI / 4) * 1.35, -.5 + Math.cos(i * PI / 4) * 1.35, .22, .5, ORANGE, .13, { ry: i * PI / 4 }); p.disc(0, -.5, 1.1, SUN, .14, { seg: 18 });
      for (const s of [-1, 1]) { p.disc(s * .36, -.72, .12, INK, .17, { seg: 8 }); p.disc(s * .62, -.36, .16, PINK, .17, { seg: 8 }); } [[-.27, -.2, -.5], [0, -.11, 0], [.27, -.2, .5]].forEach(([x, z, r]) => p.slab(x, z, .34, .1, INK, .17, { ry: r }));
      ['A', 'B', 'C', 'D', 'Đ', 'E'].forEach((t, i) => { const a = PI + (i + .5) * PI / 3, x = -Math.sin(a) * 2.42, z = -.5 + Math.cos(a) * 2.42; p.disc(x, z, .68, RAIN[i], .13, { seg: 14 }); p.sign(x, .17, z + .5, t, { w: 1, h: 1, rx: -PI / 2, bg: 'none', fg: '#ffffff', board: false }); });
      // bàn cô giáo
      p.box(6.2, 0, -5.5, 3.2, 1.15, 1.2, '#e9b06e', { solid: true }); p.box(6.2, 1.15, -5.5, 3.5, .14, 1.45, WOOD2); for (const s of [-1, 1]) { p.box(6.2 + s * .8, .3, -4.88, 1.3, .6, .06, WOOD); p.ball(6.2 + s * .8, .6, -4.82, .08, SUN, { seg: 6 }); }
      [[RED, 0], [BLUE, .15], [LEAF, -.1]].forEach(([c, r], i) => { p.box(6.45, 1.29 + i * .19, -5.6, .85, .19, .62, c, { ry: r }); p.box(6.46, 1.32 + i * .19, -5.57, .82, .12, .62, '#ffffff', { ry: r }); });
      p.ball(6.98, 1.5, -5.75, .22, RED, { seg: 8 }); leg(p, 6.98, 1.66, -5.75, .05, .16, WOOD2); p.ball(7.09, 1.76, -5.75, .1, LEAF, { seg: 5, sy: .4 });
      p.cyl(7.45, 1.29, -5.3, .15, .32, PURPLE, { seg: 8 }); [RED, SUN, BLUE].forEach((c, i) => p.cyl(7.4 + i * .06, 1.4, -5.3, .035, .5, c, { seg: 5, rz: .25 - i * .25 })); p.box(7.05, 1.29, -5.1, .5, .03, .36, '#ffffff', { ry: .2 });
      // quả địa cầu: vòng giữ, chân đế
      p.cyl(5.2, 1.29, -5.5, .42, .12, WOOD2, { seg: 9 }); p.cyl(5.2, 1.4, -5.5, .08, .3, SUN, { seg: 6 }); p.ring(5.2, 2.42, -5.5, .82, .05, SUN, { seg: 18 });
      p.part(5.2, 2.42, -5.5, q => { q.part(0, 0, 0, a => { a.ball(0, 0, 0, .7, '#4db8f0', { seg: 14, flat: 1 }); a.raw(land(false), 0, 0, 0, .73, .73, .73, '#62c456', { flat: 1 }); a.raw(land(true), 0, 0, 0, .73, .73, .73, '#ffffff', { flat: 1 }); a.cyl(0, -.84, 0, .035, 1.68, WOOD2, { seg: 5 }); }); S.globe = q; }, (g, t, dt) => { g.rotation.z = -.41; g.rotation.x = S.tip; S.ga += (S.gv + .12) * dt; S.globe.parts[0].g.rotation.y = S.ga; });
      // kệ trồng cây dưới cửa sổ
      p.box(9.95, 0, -7.2, 3.7, .12, 1.2, WOOD2, { solid: true }); p.box(9.95, .95, -7.2, 3.8, .14, 1.25, WOOD); for (const x of [8.2, 11.7]) p.box(x, .1, -7.2, .14, .9, 1.1, WOOD);
      [[9, BLUE], [9.95, RED], [10.9, PURPLE]].forEach(([x, c]) => { p.cyl(x, 1.09, -7.1, .28, .42, c, { r2: .38, seg: 10 }); p.cyl(x, 1.48, -7.1, .44, .1, c, { seg: 10 }); p.disc(x, -7.1, .37, '#6b4326', 1.61, { seg: 10 }); p.box(x, 1.2, -6.76, .2, .16, .05, CREAM); });
      p.cyl(9.2, .12, -7.1, .3, .5, LEAF, { seg: 8 }); p.cyl(9.5, .3, -7.1, .06, .45, LEAF, { seg: 5, rz: -.9 }); p.box(10.5, .12, -7.1, .9, .5, .6, '#e8c48c'); for (let i = 0; i < 3; i++) p.box(10.25 + i * .25, .5, -7.1, .2, .3, .05, [RED, SUN, PINK][i]);
      // bên trái: giá treo mũ
      p.box(-11.93, 2.55, -3.6, .1, .4, 4.4, WOOD); [[RED, 0], [SUN, 1], [BLUE, 2], [PINK, 0]].forEach(([c, k], i) => p.at(-11.7, 2.4, -5.2 + i * 1.08, PI / 2, q => { q.box(0, .34, 0, .08, .08, .3, WOOD2); if (k === 0) { q.ball(0, .3, .06, .32, c, { seg: 7, sz: .5 }); q.box(0, .02, .16, .5, .06, .28, c); } else if (k === 1) { q.cyl(0, .3, 0, .46, .06, c, { seg: 12, rx: PI / 2 }); q.ball(0, .3, .06, .27, c, { seg: 7, sz: .7 }); q.box(0, .28, .06, .56, .07, .1, RED); } else { q.cone(0, .1, .06, .3, .6, c, { seg: 9 }); q.ball(0, .72, .06, .11, CREAM, { seg: 5 }); q.cyl(0, .06, .06, .33, .12, CREAM, { seg: 9 }); } if (i % 2) { q.box(0, -1.1, .08, .55, 1.15, .16, [LEAF, PURPLE][(i - 1) / 2]); dan(q, 0, -1.1, .18, .05, 1.1, CREAM); for (const s of [-1, 1]) q.box(s * .36, -.75, .08, .17, .75, .16, [LEAF, PURPLE][(i - 1) / 2], { rz: s * .12 }); } }));
      p.box(-11.4, 0, -3.6, .7, .45, 4.2, WOOD, { solid: true }); [RED, BLUE, SUN, LEAF].forEach((c, i) => { for (const s of [-1, 1]) { p.box(-11.4, .45, -5.1 + i * 1 + s * .13, .46, .17, .2, c); } });   // ghế để giày
      // bể cá
      p.box(-10.1, 0, .6, 3.4, .95, 1.5, '#e9b06e', { solid: true }); for (const s of [-1, 1]) { p.box(-10.1 + s * .82, .16, 1.36, 1.4, .62, .06, WOOD); p.ball(-10.1 + s * .25, .5, 1.42, .07, SUN, { seg: 5 }); }
      p.box(-10.1, .95, .6, 3.4, .12, 1.5, WOOD2); p.box(-10.1, 1.07, -.1, 3.2, 1.5, .06, '#5cc4ee', { top: '#a8e8ff', flat: 1 }); p.box(-11.68, 1.07, .6, .06, 1.5, 1.36, '#6fcdf2', { top: '#b9eeff', flat: 1 }); p.box(-10.1, 1.07, .6, 3.2, .16, 1.36, '#f3d9a0');
      for (const x of [-11.7, -8.5]) for (const z of [-.1, 1.3]) p.box(x, 1.05, z, .09, 1.55, .09, CREAM); for (const z of [-.1, 1.3]) p.box(-10.1, 2.56, z, 3.3, .1, .1, CREAM); for (const x of [-11.7, -8.5]) p.box(x, 2.56, .6, .1, .1, 1.5, CREAM);
      p.sign(-10.1, 1.08, 1.33, ' ', { w: 3.1, h: 1.45, bg: 'rgba(150,225,255,.15)', board: false });
      p.cyl(-11, 1.2, .2, .2, .55, PINK, { seg: 8 }); p.cone(-11, 1.75, .2, .26, .35, PURPLE, { seg: 8 }); p.box(-10.65, 1.2, .2, .5, .35, .3, PINK); p.box(-10.66, 1.2, .36, .18, .22, .04, INK); for (let i = 0; i < 6; i++) p.cone(-9.7 + (i % 3) * .22, 1.2, i < 3 ? .1 : .3, .07, .5 + (i * 7 % 5) * .13, i % 2 ? LEAF : '#3fa88a', { seg: 4 }); for (let i = 0; i < 5; i++) p.ball(-11.2 + i * .56, 1.26, .85 + (i % 2) * .25, .1, RAIN[i], { seg: 5 });
      p.part(-10.1, 1.75, .6, q => { [[ORANGE, CREAM, 1], [BLUE, SUN, 1], [RED, ORANGE, 1.1], [SUN, RED, .7], [PURPLE, PINK, .7], [LEAF, SUN, .7]].forEach(([c, c2, s]) => q.part(0, 0, 0, a => fish(a, c, c2, s))); q.part(1.2, -.4, -.3, a => { for (let i = 0; i < 4; i++) a.ball((i % 2) * .1, i * .3, 0, .06, '#ffffff', { seg: 5 }); }); S.tank = q; }, (g, t) => {
        S.tank.parts.forEach((f, i) => { if (i === 6) { f.g.position.y = -.5 + (t * .4 % 1) * .3; return; } f.g.visible = i < S.fish; if (!f.g.visible) return; const w = .5 + i * .09, a = t * w + i * 2.2, k = S.feed, u = S.jump[i]; const x = Math.sin(a) * 1.15 * (1 - k) + (S.fx + Math.sin(t * 2 + i * 1.7) * .35) * k, y = (-.28 + (i % 3) * .27 + Math.sin(t * 1.3 + i) * .06) * (1 - k) + (.38 + Math.sin(t * 6 + i) * .06) * k; f.g.position.set(x, y + (u ? Math.sin(u * PI) * 1.7 : 0), (i % 3 - 1) * .32); f.g.rotation.y = k > .5 ? (x > S.fx ? -PI / 2 : PI / 2) : Math.cos(a) > 0 ? PI / 2 : -PI / 2; f.g.rotation.x = u ? (u - .5) * 2.4 : Math.sin(t * 5 + i) * .08; });
      });
      // tranh của các bạn và bảng thời tiết trên tường trái
      p.at(-11.94, 2.5, 1.2, PI / 2, q => { q.box(0, 0, 0, 2.3, 2.1, .1, WOOD); q.box(0, .1, .03, 2.1, 1.9, .1, '#bfe8ff'); coin(q, -.5, 1.45, .1, .28, SUN, 14); for (let i = 0; i < 8; i++) dan(q, -.5 + Math.sin(i * PI / 4) * .4, 1.45 - .05 + Math.cos(i * PI / 4) * .4, .1, .06, .11, ORANGE, -i * PI / 4); [[.3, 1.4], [.8, 1.4], [.55, 1.5]].forEach(([x, y], i) => coin(q, x, y, .1 + i * .02, .21, '#ffffff', 10)); [[-.72, .7], [-.28, .7], [-.5, .8]].forEach(([x, y], i) => coin(q, x, y, .1 + i * .02, .19, '#93a4bd', 10)); for (let i = 0; i < 4; i++) dan(q, -.74 + i * .16, .28 + (i % 2) * .08, .1, .05, .17, BLUE, -.2); [RED, ORANGE, SUN, LEAF, BLUE].forEach((c, i) => dan(q, .5, .78 - i * .13, .1, .9, .1, c)); });
      p.at(-11.94, 2.6, 4.2, PI / 2, q => { q.box(0, 0, 0, 1.7, 1.4, .08, RED); q.box(0, .1, .03, 1.5, 1.2, .08, CREAM); q.box(-.2, .2, .08, .6, .5, .03, SUN); q.roof(-.2, .7, .1, .8, .35, .04, RED); dan(q, -.2, .2, .12, .18, .3, WOOD2); dan(q, .45, .2, .09, .08, .4, WOOD2); coin(q, .45, .7, .11, .23, LEAF, 10); });
      // góc trái phía trước: ngựa gỗ bập bênh
      p.at(-10, 0, 5.2, .9, q => { q.full = 1; for (const s of [-1, 1]) { q.box(s * .38, .06, 0, .12, .12, 1.5, RED); q.box(s * .38, .13, .85, .12, .12, .5, RED, { rx: -.45 }); q.box(s * .38, .13, -.85, .12, .12, .5, RED, { rx: .45 }); for (const z of [-.45, .45]) q.box(s * .33, .15, z, .14, .5, .16, WOOD); } q.ball(0, .85, 0, .38, WOOD, { seg: 9, sz: 1.8 }); q.box(0, 1.12, -.05, .5, .1, .6, BLUE); q.box(0, 1, .55, .26, .65, .34, WOOD, { rx: .4 }); q.box(0, 1.5, .9, .28, .3, .56, WOOD); q.box(0, 1.2, .52, .12, .65, .16, SUN, { rx: .4 }); q.cone(-.1, 1.78, .72, .07, .18, WOOD2, { seg: 4 }); q.cone(.1, 1.78, .72, .07, .18, WOOD2, { seg: 4 }); eyes(q, .15, 1.68, .95, .05); q.box(0, .85, -.78, .12, .5, .12, SUN, { rx: -.5 }); q.solid(0, 0, 1, 2); q.full = 0; });
      // hai bàn tròn
      table(p, -5.3, 4.9, SUN, [RED, BLUE, LEAF, PINK]); table(p, 5, 5.1, MINT, [ORANGE, PURPLE, RED, BLUE]);
      p.box(-5.8, .87, 4.6, .7, .02, .5, '#ffffff', { ry: .4 }); p.box(-4.8, .87, 5.2, .7, .02, .5, '#ffffff', { ry: -.5 }); p.ball(-4.8, .9, 5.2, .14, RED, { seg: 7, sy: .15 }); p.box(-5.8, .9, 4.6, .3, .02, .06, BLUE); [RED, BLUE, LEAF, ORANGE].forEach((c, i) => crayon(p, -5.5 + (i % 3) * .3, .92, 5.5 - i * .14, c, i * .9)); p.cyl(-5.1, .86, 4.3, .16, .3, BLUE, { seg: 8 }); for (let i = 0; i < 3; i++) p.cyl(-5.16 + i * .06, 1, 4.3, .035, .42, RAIN[i], { seg: 5, rz: .2 - i * .2 });
      p.cyl(5, .86, 5.1, .5, .05, CREAM, { seg: 10 }); p.ball(4.85, 1.02, 5, .15, RED, { seg: 7 }); p.ball(5.15, 1.02, 5.02, .15, ORANGE, { seg: 7 }); p.ball(5, 1.02, 5.3, .14, LEAF, { seg: 7 }); for (const [x, z, c] of [[4.1, 4.7, BLUE], [5.9, 5.5, PINK]]) { p.cyl(x, .86, z, .14, .3, c, { seg: 7 }); p.disc(x, z, .11, '#ffffff', 1.18, { seg: 7 }); }
      // bên phải: giá đồ chơi quay ra giữa phòng
      p.at(11.35, 0, -1.7, -PI / 2, q => {
        q.box(0, 0, -.45, 4, 2.6, .1, '#e8b878'); for (const y of [0, .85, 1.7, 2.5]) q.box(0, y, 0, 4, .12, 1, WOOD); for (const x of [-1.95, 0, 1.95]) q.box(x, 0, 0, .1, 2.6, 1, WOOD); q.solid(0, 0, 4.1, 1.1);
        bear(q, -1.45, 1.82, 0, .52, '#d9a066'); bear(q, -.75, 1.82, 0, .48, '#f4ece6'); [RED, SUN, LEAF, BLUE].forEach((c, i) => q.cyl(.55, 1.82 + i * .13, 0, .36 - i * .07, .13, c, { seg: 7 })); q.ball(1.3, 2.12, 0, .3, BLUE, { seg: 8 }); q.box(1.3, 2.08, 0, .62, .09, .62, SUN);
        q.box(-1.4, 1.05, 0, .75, .26, .4, RED); q.box(-1.55, 1.3, 0, .35, .25, .36, CREAM); for (const x of [-1.65, -1.15]) q.cyl(x, 1.08, .12, .13, .12, INK, { seg: 7, rx: PI / 2 }); q.box(-.6, .97, 0, .5, .5, .5, PURPLE); q.box(.5, .97, 0, .4, .5, .5, SUN); q.box(.9, .97, 0, .35, .35, .5, RED); q.roof(1.4, .97, 0, .5, .4, .5, LEAF);
        for (const [x, c] of [[-1, PINK], [1, MINT]]) { q.box(x, .12, .05, 1.5, .5, .8, c); q.box(x, .3, .46, .6, .14, .03, CREAM); for (let i = 0; i < 3; i++) q.ball(x - .45 + i * .45, .66, .05, .2, RAIN[(i + (x > 0 ? 2 : 0)) % 6], { seg: 6 }); }
        for (let i = 0; i < 3; i++) q.box(-1.2, 2.62 + i * .24, 0, 1 - i * .15, .24, .7, RAIN[i * 2]); q.cyl(1.1, 2.62, 0, .3, .5, ORANGE, { seg: 8 }); for (let i = 0; i < 4; i++) q.ball(1.1 + Math.sin(i * 1.6) * .25, 3.35, Math.cos(i * 1.6) * .25, .26, i % 2 ? LEAF : '#6cc95a', { seg: 6, sy: 1.3 });
      });
      // hươu cao cổ đo chiều cao trên tường phải
      p.at(11.95, .55, 4.6, -PI / 2, q => { q.box(0, 0, 0, 1.6, 4.5, .06, '#c9efff'); q.box(-.55, .1, .04, .2, 4.2, .06, CREAM); for (let i = 0; i < 9; i++) dan(q, -.55, .3 + i * .46, .1, i % 2 ? .1 : .18, .06, RAIN[i % 6]); q.box(.2, .15, .04, .75, .9, .06, SUN); q.box(.35, .9, .04, .28, 2.2, .06, SUN); q.box(.18, 3, .04, .7, .45, .08, SUN); for (const x of [.28, .46]) q.box(x, 3.4, .04, .06, .3, .06, WOOD2); coin(q, .1, 3.28, .14, .05, INK, 7); [[.05, .3], [.4, .55], [.38, 1.2], [.3, 1.7], [.42, 2.2], [.32, 2.65]].forEach(([x, y]) => dan(q, x, y, .1, .16, .2, ORANGE)); });
      // góc xây khối
      p.slab(9, 3.4, 4.6, 4.8, PURPLE, .06); p.slab(9, 3.4, 4.2, 4.4, '#e9defc', .09); for (let i = 0; i < 4; i++) p.slab(7.35 + i * 1.1, 1.45, .5, .2, RAIN[i], .12); p.solid(10.1, 4.6, 2.5, 1.7);
      // đồ ở lại trong phòng: hoa trong chậu, hình phấn nhỏ, khối đã xếp, sao bé ngoan
      p.part(0, 0, 0, q => {
        S.stay = q; flower.forEach((f, i) => q.part([9, 9.95, 10.9][i], 1.58, -7.1, f)); HINH.forEach((h, i) => q.part(-3.62 + i * .94, 3.2, -7.75, a => chalk(a, h.net.map(([c, n]) => [c, n.length > 10 ? n.filter((_, j) => j % 2 === 0) : n]), 0, 0, 0, .43, .055))); XEP.forEach(f => q.part(10.1, .1, 4.6, f));
        q.part(0, 0, -7.7, a => { for (let i = 0; i < 12; i++) a.raw(starFlat(), ...starAt(i), 0, .19, .19, 1, '#ffb400', { flat: 1 }); });
      }, (g, t) => { if (!S.stay.ok) { S.stay.ok = 1; apply(); } for (let i = 0; i < 3; i++) S.stay.parts[i].g.rotation.z = Math.sin(t * 1.5 + i * 2) * .04; });
      // máy bay giấy và hành tinh giấy treo trần
      p.part(0, 0, 0, q => {
        q.part(-6.9, 7, .2, a => { a.cyl(0, 0, 0, .025, 5, WOOD2, { seg: 4 }); for (const r of [0, PI / 2]) a.box(0, 0, 0, 3, .07, .07, WOOD2, { ry: r }); for (let i = 0; i < 4; i++) a.at(Math.sin(i * PI / 2) * 1.45, 0, Math.cos(i * PI / 2) * 1.45, 0, k => { const d = .55 + (i % 2) * .35; k.cyl(0, -d, 0, .015, d, CREAM, { seg: 3 }); k.at(0, -d - .05, 0, i * PI / 2 - PI / 2, w => plane(w, [RED, BLUE, LEAF, ORANGE][i]), .62); }); });
        q.part(7.1, 7, .2, a => { a.cyl(0, 0, 0, .025, 5, WOOD2, { seg: 4 }); a.box(0, 0, 0, 3, .07, .07, WOOD2); a.box(0, 0, 0, .07, .07, 3, WOOD2); a.ball(0, -.55, 0, .42, SUN, { seg: 8 }); a.cyl(0, -.2, 0, .015, .2, CREAM, { seg: 3 }); [[ORANGE, .24], [BLUE, .27], [RED, .2], [PURPLE, .25]].forEach(([c, r], i) => { const x = Math.sin(i * PI / 2) * 1.45, z = Math.cos(i * PI / 2) * 1.45, d = .45 + (i % 3) * .28; a.cyl(x, -d, z, .015, d, CREAM, { seg: 3 }); a.ball(x, -d - r, z, r, c, { seg: 7 }); if (!i) a.cyl(x, -d - r - .02, z, .42, .04, SUN, { seg: 12, rz: .3 }); }); });
        S.sky = q;
      }, (g, t) => { S.sky.parts[0].g.rotation.y = t * .35; S.sky.parts[1].g.rotation.y = -t * .28; });
    },
    people: [
      { look: { kind: 'rabbit', top: '#ff8a7c', belly: '#ffd8cf', glasses: true, hat: 'bow', hatColor: SUN, tie: SUN }, at: [7.4, -7], face: -.2 },                                       // Cô Thỏ
      { look: { kind: 'duck', top: BLUE, bottom: RED, s: .86, extraBody(p) { p.box(0, .75, -.5, .7, .7, .3, RED); p.box(0, .8, -.68, .5, .3, .1, SUN); } }, at: [-4.3, 1.9], face: 1 },              // Vịt con đeo ba lô
      { look: { kind: 'lion', top: LEAF, bottom: BLUE, s: .86, tie: ORANGE }, at: [9.5, -.5], face: -.6 },                                                                                        // Sư tử con ở giá đồ chơi
    ],
    spots: [
      { id: 'phan', at: [-1.2, -5.3], icon: '🖍️', name: 'Vẽ phấn thần kỳ', h: 2.7, run: runPhan, lines: () => ['Phấn thần kỳ vẽ gì đây?', EN('Magic chalk! What is it?'), ...HINH.flatMap(h => [h.vi, EN(h.en)])] },
      { id: 'chuong', at: [-5.7, -5.3], icon: '🔔', name: 'Rung chuông ra chơi', h: 2.7, run: runChuong, lines: () => ['Ra chơi thôi! Cả lớp nối đuôi nhau nào!', EN('Playtime! Follow me, everyone!')] },
      { id: 'caycoi', at: [9.9, -4.9], icon: '🌱', name: 'Gieo hạt', h: 2.7, run: runCay, lines: () => ['Con gieo hạt rồi tưới nước nhé.', 'Cây lớn rồi, hoa nở đẹp quá!', EN('Plant a seed. Water it!'), EN('Look! A pretty flower!')] },
      { id: 'diacau', at: [3.5, -4.4], icon: '🌍', name: 'Xoay quả địa cầu', h: 2.7, run: runCau, lines: () => ['Quả địa cầu xoay tới đâu nhỉ?', EN('Spin the globe!'), ...NOI.flatMap(n => [n.vi, EN(n.en)])] },
      { id: 'beca', at: [-7.4, .6], icon: '🐠', name: 'Cho cá ăn', h: 2.7, run: runCa, lines: () => ['Cá ơi, lên ăn nào!', EN('Yum, yum, little fish!')] },
      { id: 'xaythap', at: [7, 2.3], icon: '🧱', name: 'Xếp tháp khối', h: 2.7, run: runThap, lines: () => ['Con xếp tháp thật cao nhé.', 'Ầm! Tháp đổ rồi, vui quá!', EN('Build it up high!'), EN('Boom! It fell down!')] },
    ],
  });

  // ---------- dùng chung cho các chỗ chơi
  // trả mọi thứ ở lại về đúng trạng thái đã ghi
  function apply() {
    const q = S.stay && S.stay.parts; if (!q || !q[0].g) return; for (let i = 0; i < 3; i++) { q[i].g.visible = S.grown[i]; q[i].g.scale.setScalar(1); q[8 + i].g.visible = i === S.block; } for (let i = 0; i < 5; i++) q[3 + i].g.visible = !!S.mini[i];
    q[11].g.children[0].geometry.setDrawRange(0, S.stars * 24);
  }
  const line = e => (e < .5 ? Math.sqrt(e / 2) : 1 - Math.sqrt(2 - 2 * e) / 2), glide = (m, ms, f) => m.tween(ms, e => f(line(e)));                                   // chuyển động đều
  const wide = m => m.shot({ x: C.in.x, z: C.in.z - 1, y: 2.2, yaw: 0, dist: 17.4, pitch: .44 });
  const face = (o, x, z) => { o.yaw = Math.atan2(x - o.x, z - o.z); };
  const every = (m, f) => { let t0 = null; const k = (t, dt) => { if (t0 == null) t0 = t; f(t - t0, dt || .016); }; C.W.ticks.add(k); const off = () => C.W.ticks.delete(k); m.clean(off); return off; };
  // m.tween của khung còn gọi f thêm một lần sau khi bé đã thoát, nên chặn lại để không đụng vào phòng vừa dọn
  function begin(m) { const tw = m.tween; m.tween = (ms, f) => tw(ms, u => { if (!m.dead) f(u); }); m.freeze(true); m.clean(() => { m.dead = true; const P = C.player; P.anim = 'idle'; C.pal.anim = null; C.pal.spot = null; apply(); }); }
  const friend = (dx, dz) => { C.pal.spot = { x: C.in.x + dx, z: C.in.z + dz }; };
  const spark = (m, x, y, z, n = 8, cols = [SUN, '#ffffff', PINK]) => { for (let i = 0; i < n; i++) { const a = i / n * 2 * PI, s = m.prop(p => p.raw(starFat(), 0, 0, 0, .16, .16, .06, cols[i % cols.length], { flat: 1 }), x, y, z, { shadow: false }); glide(m, 750, u => { s.g.position.set(x + Math.cos(a) * u * 1.5, y + .14 + Math.sin(a) * u * 1.3 - u * u * .5, z + u * .4); s.g.scale.setScalar(Math.max(.01, 1 - u)); s.g.rotation.z = u * 5; }).then(() => s.remove()).catch(() => {}); } };
  // hết trò: một ngôi sao bay lên bảng bé ngoan và ở lại
  async function done(m) {
    const P = C.player, n = S.stars % 12, [sx, sy] = starAt(n), x = P.x, z = P.z, X = C.in.x + sx, Z = C.in.z - 7.6; wide(m); P.anim = 'cheer'; C.pal.anim = 'cheer';
    const s = m.prop(p => p.raw(starFat(), 0, 0, 0, .5, .5, .16, SUN, { flat: 1 }), x, 2.8, z, { shadow: false }); G.sfx('star');
    await m.tween(1300, u => { s.g.position.set(x + (X - x) * u, 2.94 + (sy + .14 - 2.94) * u + Math.sin(u * PI) * 1.4, z + (Z - z) * u); s.g.scale.setScalar(1.3 - u * .85); s.g.rotation.y = u * 4 * PI; });
    S.stars = n + 1; apply(); s.remove(); note(1047, .3, 'triangle', .18); P.anim = 'idle'; C.pal.anim = null;
  }

  // ---------- 1. phấn thần kỳ: nét phấn hiện dần, hình nhảy ra ngoài, bay một vòng rồi chui lại vào bảng
  async function runPhan(m, y) {
    const P = C.player, X = C.in.x, Z = C.in.z, left = [0, 1, 2, 3, 4].filter(i => !S.mini[i]), k = left.length ? pick(left) : fresh('phan', 5), h = HINH[k], sg = segs(h.net), sc = 1.42, cx = X + 1.75, cy = 3.2, bz = Z - 7.72; begin(m); friend(-3.2, -4.4);
    await m.walk(X - 1.1, Z - 5.9); m.shot({ x: X + .7, z: Z - 6.6, y: 2.75, yaw: 0, dist: 9.4, pitch: .16 }); face(P, cx, bz); P.anim = 'carry'; const talk = m.say(both('Phấn thần kỳ vẽ gì đây?', 'Magic chalk! What is it?')); talk.catch(() => {});
    const draw = m.prop(p => chalk(p, h.net, 0, 0, 0, sc, .1), cx, cy - .14, bz, { shadow: false }), gm = draw.g.children[0].geometry; gm.setDrawRange(0, 0); S.stay.parts[3 + k].g.visible = false;
    const pen = m.prop(p => { p.cyl(0, 0, 0, .1, .6, '#ffffff', { seg: 8 }); p.cyl(0, .2, 0, .115, .42, PINK, { seg: 8 }); p.raw(starFat(), 0, .82, 0, .22, .22, .08, SUN, { flat: 1 }); }, P.x + .5, 2, P.z - .2, { shadow: false }); pen.g.rotation.z = -.5; pen.g.rotation.x = .5;
    await pen.move(cx + sg[0].a[0] * sc, cy - .14 + sg[0].a[1] * sc, bz + .1, 650, .4); let on = -1; const len = sg.map(s => hyp(s.b[0] - s.a[0], s.b[1] - s.a[1]) + .02), all = len.reduce((a, b) => a + b, 0);
    await glide(m, 4200, u => { let d = u * all, i = 0; while (i < sg.length - 1 && d > len[i]) d -= len[i++]; const s = sg[i], v = Math.min(1, d / len[i]); gm.setDrawRange(0, (i + 1) * 6); pen.g.position.set(cx + (s.a[0] + (s.b[0] - s.a[0]) * v) * sc, cy + (s.a[1] + (s.b[1] - s.a[1]) * v) * sc, bz + .1); pen.g.rotation.z = -.5 + Math.sin(u * 90) * .12; P.x += (X - 1.15 + (s.a[0] + (s.b[0] - s.a[0]) * v) * .75 - P.x) * .12; if (i !== on) { if (i % 3 === 0) note(500 + i * 22, .09, 'triangle', .1); on = i; } });
    await talk; pen.remove(); P.anim = 'idle'; spark(m, cx, cy, bz + .3, 10, [SUN, '#ffffff', h.net[0][0]]); G.sfx('win');
    // hình phồng lên, bật ra khỏi bảng
    const o = m.prop(h.build, cx, cy, bz, { sr: .9 }), g = o.g; if (h.path === 'road') g.rotation.y = PI / 2; await m.tween(900, u => { draw.g.scale.setScalar(Math.max(.01, 1 - u)); g.scale.setScalar(.05 + u * 1.15); g.position.set(cx, cy + Math.sin(u * PI) * .6, bz + u * 2.6); }); draw.remove();
    const say2 = m.say(both(h.vi, h.en)); say2.catch(() => {}); wide(m); friend(1.3, .4); const go = m.walk(X - .6, Z - .2); go.catch(() => {});
    const p0 = g.position.clone(), R = h.path === 'road' ? [4.1, 2.9] : [7, 3.4], dir = h.path === 'up' ? 1 : pick([-1, 1]), base = h.path === 'road' ? .14 : h.path === 'up' ? 3.6 : 3.5; let ox = p0.x, oy = p0.y, oz = p0.z, jump = 0;
    await glide(m, h.path === 'up' ? 6200 : 6800, u => {
      const a = PI + dir * u * 4 * PI * (h.path === 'up' ? .5 : 1), e = Math.min(1, u * 7), tx = X + Math.sin(a) * R[0], tz = Z - .5 + Math.cos(a) * R[1], ty = base + (h.path === 'road' ? 0 : Math.sin(u * 16) * .55), nx = p0.x + (tx - p0.x) * e, ny = p0.y + (ty - p0.y) * e, nz = p0.z + (tz - p0.z) * e, dx = nx - ox, dz = nz - oz, dy = ny - oy; g.position.set(nx, ny, nz); const yaw = Math.atan2(dx, dz);
      if (h.nose) { g.rotation.order = 'YXZ'; g.rotation.y = yaw; g.rotation.x = PI / 2 - Math.atan2(dy, hyp(dx, dz) || 1); } else if (h.path !== 'up') { g.rotation.y = yaw; } else g.rotation.y = u * 3; ox = nx; oy = ny; oz = nz;
      if (!P.path) face(P, nx, nz); if (!C.pal.anim && u > .3) C.pal.anim = 'cheer'; if (Math.floor(u * 6) > jump && u < .95) { jump = Math.floor(u * 6); if (!P.path) m.jump(); note(SCALE[jump + 1], .2, 'triangle', .14); }
    }); await say2;
    // chui lại vào bảng, thành hình phấn nhỏ ở lại đó
    const q0 = g.position.clone(), ex = X - 3.62 + k * .94; await m.tween(950, u => { g.position.set(q0.x + (ex - q0.x) * u, q0.y + (3.3 - q0.y) * u + Math.sin(u * PI) * .8, q0.z + (bz + .2 - q0.z) * u); g.scale.setScalar(1.2 - u * 1.05); }); S.mini[k] = 1; apply(); o.remove(); spark(m, ex, 3.2, bz + .3, 6); G.sfx('pop'); await done(m);
  }

  // ---------- 2. chuông ra chơi: cả lớp nối đuôi nhau chạy quanh thảm
  const NHAC = [[0, 2, 4, 2, 0, 2, 4, 4, 5, 4, 3, 2, 1, 1, 0, 0], [4, 4, 2, 0, 1, 3, 2, 2, 4, 4, 5, 7, 6, 4, 7, 7], [0, 0, 4, 4, 5, 5, 4, 3, 3, 2, 2, 1, 4, 1, 0, 0]];
  async function runChuong(m, y) {
    const P = C.player, pal = C.pal, X = C.in.x, Z = C.in.z, [co, vit, su] = C.in.folk, home = C.in.folk.map(f => ({ x: f.v.g.position.x, z: f.v.g.position.z, r: f.v.g.rotation.y })); begin(m); friend(-7.4, -4.2);
    m.clean(() => C.in && C.rooms.r_school.folk.forEach((f, i) => { f.anim = null; f.v.g.position.x = home[i].x; f.v.g.position.z = home[i].z; f.v.g.rotation.y = home[i].r; }));
    await m.walk(X - 5.1, Z - 6.3); m.shot({ x: X - 5.4, z: Z - 6.6, y: 2.5, yaw: .12, dist: 8, pitch: .2 }); face(P, X - 5.75, Z - 7.2); await m.nap(350);
    for (let i = 0; i < 3; i++) { P.anim = 'cheer'; S.bell = C.now; note(1319, .7, 'sine', .25); note(1976, .5, 'sine', .1); note(880, .4, 'triangle', .08); await m.nap(i < 2 ? 520 : 750); } P.anim = 'idle';
    wide(m); const talk = m.say(both('Ra chơi thôi! Cả lớp nối đuôi nhau nào!', 'Playtime! Follow me, everyone!')); talk.catch(() => {}); C.in.folk.forEach(f => { f.anim = 'cheer'; });
    const dir = pick([-1, 1]), cz = Z - .4, rx = 4.7, rz = 2.7, at = a => ({ x: X + Math.sin(a) * rx, z: cz + Math.cos(a) * rz }), gap = .62, a0 = -PI / 2, slot = (a, i) => at(a - dir * i * gap), h0 = [vit, su].map(f => ({ x: f.v.g.position.x, z: f.v.g.position.z }));
    const s1 = slot(a0, 1); pal.spot = { x: s1.x, z: s1.z }; const st = at(a0); await Promise.all([m.walk(st.x, st.z), m.tween(1300, u => [vit, su].forEach((f, i) => { const s = slot(a0, i + 2), g = f.v.g; f.anim = 'walk'; g.position.x = h0[i].x + (s.x - h0[i].x) * u; g.position.z = h0[i].z + (s.z - h0[i].z) * u; g.rotation.y = Math.atan2(s.x - h0[i].x, s.z - h0[i].z); }))]);
    const tune = pick(NHAC); let beat = -1; P.anim = 'run'; pal.anim = 'run'; co.anim = 'cheer';
    const ribbons = [0, 1, 2, 3].map(i => m.prop(p => { p.cyl(0, 0, 0, .04, 1, CREAM, { seg: 5 }); for (let j = 0; j < 4; j++) p.box(-.18 - j * .26, .74 + (j % 2) * .08, 0, .28, .2, .03, RAIN[(i + j * 2) % 6], { flat: 1 }); }, 0, 0, 0, { shadow: false }));     // cờ phất trên tay từng bạn
    await glide(m, 7600, u => {
      const e = Math.min(1, u * 8) * Math.min(1, u * 8), a = a0 + dir * (u - (1 - e) * u * .4) * 4 * PI, who = [0, 1, 2, 3].map(i => { const s = slot(a, i), n = slot(a + dir * .02, i); return { ...s, yaw: Math.atan2(n.x - s.x, n.z - s.z) }; });
      Object.assign(P, who[0]); Object.assign(pal, who[1]); pal.v = 0; pal.spot.x = pal.x; pal.spot.z = pal.z; [vit, su].forEach((f, i) => { const w = who[i + 2]; f.anim = 'walk'; f.v.g.position.x = w.x; f.v.g.position.z = w.z; f.v.g.rotation.y = w.yaw; });
      ribbons.forEach((r, i) => { const w = who[i], bob = Math.abs(Math.sin(u * 40 + i)) * .18; r.g.position.set(w.x + Math.cos(w.yaw) * .62, 1.5 + bob, w.z - Math.sin(w.yaw) * .62); r.g.rotation.y = w.yaw + PI / 2; r.g.rotation.z = Math.sin(u * 45 + i) * .2; });
      const b = Math.floor(u * 32); if (b !== beat) { beat = b; note(SCALE[tune[b % 16]], .24, 'triangle', .2); if (b % 2 === 0) note(SCALE[tune[b % 16]] / 4, .18, 'square', .04); if (b % 8 === 0) m.shot({ x: X, z: Z - .8, y: 1.8, yaw: Math.sin(b) * .12, dist: 16.5, pitch: .5 }); }
    });
    await talk; ribbons.forEach(r => r.remove()); P.anim = pal.anim = 'cheer'; P.yaw = pal.yaw = 0; [vit, su].forEach(f => { f.anim = 'cheer'; }); G.sfx('win');
    // quà bất ngờ rơi từ trần: giấy màu, bóng bay hoặc bong bóng
    const kind = fresh('chuong', 3), N = kind === 0 ? 5 : 9, fall = Array.from({ length: N }, (_, i) => { const x = X - 5.4 + (i + .5) * 10.8 / N, z = Z - 2.4 + (i * 37 % 10) / 10 * 4, o = m.prop(p => { if (kind === 0) for (let j = 0; j < 14; j++) p.box((j * 7 % 10) / 5 - 1, (j * 13 % 17) / 5, (j * 3 % 10) / 5 - 1, .18, .02, .13, RAIN[j % 6], { rx: j, rz: j * 2, flat: 1 }); else if (kind === 1) { p.ball(0, .6, 0, .48, RAIN[i % 6], { seg: 10, sy: 1.15 }); p.cone(0, -.02, 0, .1, .14, RAIN[i % 6], { seg: 6 }); p.cyl(0, -.9, 0, .015, .9, CREAM, { seg: 3 }); } else { p.ball(0, 0, 0, .3 + (i % 3) * .1, ['#bfeaff', '#ffd6ea', '#d9f7c8'][i % 3], { seg: 10 }); p.ball(-.1, .14, .24, .07, '#ffffff', { seg: 5 }); } }, x, 8, z, { shadow: false }); return { o, x, z, s: .8 + (i * 7 % 5) / 8, i }; });
    await glide(m, 2600, u => fall.forEach(f => { f.o.g.position.set(f.x + Math.sin(u * 6 + f.i) * .5, kind === 0 ? 8 - u * 7.8 * f.s : kind === 1 ? -1.5 + u * 9 * f.s : .4 + u * 7 * f.s, f.z); if (kind === 0) f.o.g.rotation.y = u * 4; }));
    P.anim = 'idle'; pal.anim = null; pal.spot = null; fall.forEach(f => f.o.remove()); const h1 = [vit, su].map(f => ({ x: f.v.g.position.x, z: f.v.g.position.z })); co.anim = null; await m.tween(1100, u => [vit, su].forEach((f, i) => { const b = home[i + 1], g = f.v.g; f.anim = 'walk'; g.position.x = h1[i].x + (b.x - h1[i].x) * u; g.position.z = h1[i].z + (b.z - h1[i].z) * u; g.rotation.y = Math.atan2(b.x - h1[i].x, b.z - h1[i].z); })); vit.anim = su.anim = null; await done(m);
  }

  // ---------- 3. gieo hạt, tưới nước, cây mọc và ở lại trong chậu
  async function runCay(m, y) {
    const P = C.player, X = C.in.x, Z = C.in.z, no = [0, 1, 2].filter(i => !S.grown[i]), i = no.length ? pick(no) : fresh('cay', 3), px = X + [9, 9.95, 10.9][i], pz = Z - 7.1, g = S.stay.parts[i].g, sd = i === 2 ? -1 : 1, kx = px + (i === 2 ? -1.55 : 1.15); begin(m);
    const side = Math.sign(px - kx); friend(...[[11.3, -5.7], [8.3, -4.5], [8.5, -4.9]][i]); await m.walk(kx, Z - 5.75); face(P, px, pz); m.shot({ x: (px + kx) / 2 + side * .3, z: pz + .6, y: 2.3, yaw: i === 2 ? 0 : -.36, dist: i === 2 ? 5.9 : 7.8, pitch: .24 });
    const talk = m.say(both('Con gieo hạt rồi tưới nước nhé.', 'Plant a seed. Water it!')); talk.catch(() => {});
    if (S.grown[i]) { await m.tween(700, u => g.scale.setScalar(Math.max(.01, 1 - u))); G.sfx('pop'); } S.grown[i] = false; apply();                          // chậu đã có hoa thì trồng lại
    for (let k = 0; k < 3; k++) { P.anim = 'wave'; const s = m.prop(p => p.ball(0, 0, 0, .1, '#7a4a22', { seg: 6, sy: 1.4 }), P.x + side * .4, 1.7, P.z - .2, { shadow: false }); note(440 + k * 90, .15, 'triangle', .18); s.move(px + (k - 1) * .13, 1.45, pz, 620, .9).then(() => { s.remove(); G.sfx('pop'); }).catch(() => {}); await m.nap(330); } P.anim = 'idle'; await m.nap(450);
    // bình tưới trên tay bé, nước rơi vào chậu, cây lớn theo từng lần tưới
    const can = m.prop(p => { p.cyl(0, 0, 0, .3, .5, '#4db8f0', { seg: 12, r2: .26 }); p.cyl(.24, .12, 0, .07, .62, '#4db8f0', { seg: 6, rz: -.95 }); p.cyl(.68, .44, 0, .15, .1, SUN, { seg: 8, rz: -.95, r2: .19 }); p.ring(-.3, .3, 0, .2, .045, SUN, { seg: 12 }); p.raw(starFat(), 0, .26, .29, .13, .13, .05, SUN, { flat: 1 }); }, P.x + side * .45, 1.9, P.z - .5, { shadow: false, ry: side > 0 ? .55 : PI - .55 }), c0 = can.g.position.clone(), pour = { x: px - side * .78, y: 2.55, z: pz + .42 };
    await m.tween(500, u => can.g.position.set(c0.x + (pour.x - c0.x) * u, c0.y + (pour.y - c0.y) * u, c0.z + (pour.z - c0.z) * u)); const drops = Array.from({ length: 10 }, () => m.prop(p => p.ball(0, 0, 0, .07, '#6fd0ff', { seg: 5, sy: 1.6 }), px, -3, pz, { shadow: false })); let rain = 0; const nx = pour.x + side * .7, ny = 2.35;
    const off = every(m, t => { can.g.rotation.z = -.75 * rain + Math.sin(t * 9) * .05 * rain; drops.forEach((d, k) => { const u = (t * 1.7 + k / 10) % 1; d.g.visible = rain > .6; d.g.position.set(nx + (px - nx) * u + Math.sin(k * 2.4) * .16, ny - u * u * .75, pz + .15 + Math.cos(k * 2.4) * .12); }); });
    S.grown[i] = true; g.visible = true; g.scale.setScalar(.01); let last = 0;
    for (const to of [.32, .66, 1]) { P.anim = 'wave'; await m.tween(300, u => { rain = u; }); for (let k = 0; k < 3; k++) { note(1200 + rnd(500), .07, 'sine', .07); await m.nap(170); } const f = last; note(392 * (1 + to), .5, 'triangle', .2, 600 * (1 + to)); await m.tween(750, u => { const s = f + (to - f) * u + Math.sin(u * PI) * .13; g.scale.set(s * (1 - Math.sin(u * PI) * .15), s, s); if (u > .5) rain = 2 - 2 * u; }); last = to; P.anim = 'idle'; await m.nap(120); }
    off(); drops.forEach(d => d.remove()); apply(); await talk; const c1 = can.g.position.clone(); m.tween(500, u => { can.g.position.y = c1.y - u * 1.4; can.g.scale.setScalar(Math.max(.01, 1 - u)); }).then(() => can.remove()).catch(() => {}); const top = 1.6 + [2, 1.5, 1.4][i]; spark(m, px, top, pz + .3, 10, [SUN, PINK, '#ffffff']); G.sfx('win'); P.anim = 'cheer'; C.pal.anim = 'cheer';
    // khách tới thăm bông hoa: ong, bướm hoặc bọ rùa, mỗi lần một bạn
    const kind = fresh('khach', 3), bug = m.prop(p => { if (kind === 0) { p.ball(0, 0, 0, .24, SUN, { seg: 9, sz: 1.35 }); for (const z of [-.12, .1]) p.ring(0, 0, z, .235, .04, INK, { seg: 10 }); eyes(p, .1, .07, .28, .045); } else if (kind === 1) { p.ball(0, 0, 0, .09, PURPLE, { seg: 6, sz: 3 }); eyes(p, .05, .05, .26, .035); } else { p.ball(0, 0, 0, .26, RED, { seg: 9, sy: .75 }); p.ball(0, 0, .2, .16, INK, { seg: 7 }); for (const [a, b] of [[-.12, .02], [.12, .02], [0, -.12]]) p.ball(a, .17, b, .05, INK, { seg: 5 }); eyes(p, .07, .06, .34, .04); } for (const s of [-1, 1]) p.part(0, .1, 0, q => { q.ball(s * .27, 0, 0, .27, kind === 1 ? PINK : '#e6f7ff', { seg: 7, sy: .12, sz: kind === 1 ? 1.2 : .6 }); }, (gg, t) => { gg.rotation.z = s * (.4 + Math.sin(t * (kind === 1 ? 14 : 34)) * .5); }); }, px, top, pz + .5, { shadow: false, s: 1.15 });
    const say = m.say(both('Cây lớn rồi, hoa nở đẹp quá!', 'Look! A pretty flower!')); say.catch(() => {}); const tx = P.x, tz = P.z; await glide(m, 4200, u => { const a = u * 5 * PI, w = Math.sin(u * PI), X1 = px + (tx - px) * w + Math.cos(a) * (.25 + w * .75), Z1 = pz + .5 + (tz - pz - .5) * w + Math.sin(a) * (.25 + w * .75), Y1 = top + .3 + (3.1 - top) * w + Math.sin(a * 1.7) * .15; bug.g.rotation.y = Math.atan2(X1 - bug.g.position.x, Z1 - bug.g.position.z); bug.g.position.set(X1, Y1, Z1); if (Math.random() < .04) note(900 + rnd(400), .08, 'sine', .05); if (u > .4 && P.anim === 'cheer') P.anim = 'idle'; });
    C.pal.anim = null; await say; await m.tween(600, u => { bug.g.position.y += .06; bug.g.scale.setScalar(Math.max(.01, 1.15 * (1 - u))); }); await done(m);
  }

  // ---------- 4. quả địa cầu: xoay, dừng ở đâu thì bạn thú nơi đó nhảy ra
  const NOI = [
    { vi: 'Con trâu ở Việt Nam mình.', en: 'A buffalo from Vietnam!', lon: 106, lat: 16, build(p) { p.ball(0, .72, -.05, .46, '#6b6478', { seg: 10, sz: 1.4 }); for (const s of [-1, 1]) for (const z of [-.42, .36]) { p.cyl(s * .24, .06, z, .12, .5, '#5a5368', { seg: 6 }); p.cyl(s * .24, 0, z, .13, .1, INK, { seg: 6 }); } p.ball(0, 1.02, .68, .32, '#6b6478', { seg: 9 }); p.ball(0, .9, .93, .21, '#a79db5', { seg: 8, sy: .75 }); eyes(p, .15, 1.1, .94, .05); eyes(p, .08, .93, 1.12, .03); for (const s of [-1, 1]) { p.ball(s * .36, 1.02, .6, .14, '#5a5368', { seg: 6, sy: .5 }); p.cyl(s * .16, 1.24, .62, .08, .34, '#e8dcc4', { seg: 6, rz: -s * 1.25, r2: .06 }); p.cone(s * .47, 1.34, .62, .06, .32, '#e8dcc4', { seg: 6, rz: -s * .2 }); } p.cone(0, 1.27, .55, .4, .3, '#f0d48a', { seg: 12 }); p.cyl(0, .55, -.72, .03, .4, '#5a5368', { seg: 4, rx: -.2 }); } },   // đội nón lá
    { vi: 'Sư tử sống ở châu Phi.', en: 'A lion from Africa!', lon: 22, lat: 3, build(p) { p.ball(0, .6, -.1, .36, '#ffc04d', { seg: 10, sz: 1.5 }); for (const s of [-1, 1]) for (const z of [-.42, .22]) p.cyl(s * .2, 0, z, .11, .45, '#f0ab35', { seg: 6 }); for (let i = 0; i < 9; i++) p.ball(Math.sin(i * .698) * .4, 1.02 + Math.cos(i * .698) * .4, .36, .2, i % 2 ? '#c9702e' : '#a85a22', { seg: 6 }); p.ball(0, 1.02, .5, .36, '#ffc04d', { seg: 10 }); p.ball(0, .92, .8, .15, '#fff0d0', { seg: 7 }); p.ball(0, 1, .92, .06, INK, { seg: 5 }); eyes(p, .14, 1.1, .82, .05); for (const s of [-1, 1]) p.ball(s * .26, 1.38, .5, .1, '#ffc04d', { seg: 6 }); p.cyl(0, .65, -.6, .04, .6, '#f0ab35', { seg: 5, rx: -.7 }); p.ball(0, 1.12, -1, .13, '#a85a22', { seg: 6 }); } },
    { vi: 'Chuột túi sống ở nước Úc.', en: 'A kangaroo from Australia!', lon: 134, lat: -25, hop: 1, build(p) { const c = '#d18a55'; p.ball(0, .62, -.05, .36, c, { seg: 10, sy: 1.25 }); p.ball(0, .58, .16, .27, '#ffe6c8', { seg: 9, sy: 1.2 }); p.cyl(0, .9, .04, .17, .42, c, { seg: 8 }); p.ball(0, 1.4, .12, .27, c, { seg: 9 }); p.ball(0, 1.32, .36, .15, '#ffe6c8', { seg: 7 }); p.ball(0, 1.37, .5, .05, INK, { seg: 5 }); eyes(p, .13, 1.48, .34, .045); for (const s of [-1, 1]) { p.ball(s * .14, 1.78, .04, .09, c, { seg: 6, sy: 2.6, rz: -s * .2 }); p.box(s * .26, 0, .16, .17, .12, .75, '#b87343'); p.ball(s * .28, .38, -.08, .2, c, { seg: 7, sy: 1.4 }); p.cyl(s * .26, .72, .3, .05, .3, c, { seg: 5, rx: .9 }); } p.cone(0, .2, -.35, .16, 1.1, c, { seg: 7, rx: -1.35 }); p.ball(0, .68, .4, .14, '#e09c68', { seg: 7 }); for (const s of [-1, 1]) { p.ball(s * .07, .84, .4, .05, '#e09c68', { seg: 5, sy: 2 }); p.ball(s * .05, .71, .52, .025, INK, { seg: 4 }); } } },
    { vi: 'Chim cánh cụt sống ở Nam Cực.', en: 'A penguin from Antarctica!', lon: 60, lat: -74, tip: -.95, build(p) { p.ball(0, .72, 0, .46, '#33406b', { seg: 12, sy: 1.4 }); p.ball(0, .64, .12, .38, '#ffffff', { seg: 11, sy: 1.35 }); p.ball(0, 1.32, .02, .34, '#33406b', { seg: 11 }); for (const s of [-1, 1]) { p.ball(s * .12, 1.34, .2, .19, '#ffffff', { seg: 10 }); p.ball(s * .14, 1.37, .375, .06, INK, { seg: 8 }); p.ball(s * .14 + .025, 1.4, .43, .02, '#ffffff', { seg: 5 }); p.ball(s * .5, .82, 0, .14, '#33406b', { seg: 7, sy: 2.6, rz: s * .35 }); p.ball(s * .2, .07, .22, .18, ORANGE, { seg: 7, sy: .4, sz: 1.4 }); } p.cone(0, 1.24, .32, .09, .24, ORANGE, { seg: 6, rx: PI / 2 }); p.ring(0, 1.04, .02, .34, .08, RED, { seg: 12, rx: PI / 2 }); p.box(.18, .7, .42, .14, .36, .06, RED); } },
  ];
  async function runCau(m, y) {
    const P = C.player, X = C.in.x, Z = C.in.z, gx = X + 5.2, gz = Z - 5.5, a = fresh('noi', 4), b = (a + 1 + rnd(3)) % 4; begin(m); friend(2.2, -4.9); S.gv = -.12; const T = window.THREE, V = new T.Vector3(); let spot = null; m.clean(() => { S.gv = S.tip = 0; });
    // sao đỏ dính đúng nơi đang nói tới trên quả địa cầu
    const pin = m.prop(p => { p.raw(starFlat(), 0, 0, 0, .2, .2, 1, '#ffffff', { flat: 1 }); p.raw(starFlat(), 0, 0, .02, .14, .14, 1, RED, { flat: 1 }); }, gx, 2.4, gz, { shadow: false }); pin.g.visible = false;
    every(m, () => { pin.g.visible = !!spot; if (!spot) return; const o = spot.lon * PI / 180, l = spot.lat * PI / 180, g = S.globe.parts[0].g; g.updateWorldMatrix(true, false); pin.g.position.copy(g.localToWorld(V.set(Math.cos(l) * Math.sin(o), Math.sin(l), Math.cos(l) * Math.cos(o)).multiplyScalar(.8))); }); await m.walk(X + 3.7, Z - 5.1); face(P, gx, gz); m.shot({ x: X + 5.5, z: Z - 4.7, y: 1.9, yaw: -.08, dist: 9, pitch: .3 });
    const talk = m.say(both('Quả địa cầu xoay tới đâu nhỉ?', 'Spin the globe!')); talk.catch(() => {}); const pals = [];
    for (const [n, k] of [a, b].entries()) {
      const d = NOI[k], to0 = -d.lon * PI / 180; P.anim = 'wave'; await m.nap(300); const from = S.ga, turns = 2 * PI * (3 + n); let to = to0; while (to < from + turns) to += 2 * PI; let tick = 0; const tip0 = S.tip, tip = d.tip || 0; spot = null;
      await m.tween(2300, u => { S.ga = from + (to - from) * u; S.tip = tip0 + (tip - tip0) * u; const c = Math.floor(u * 22); if (c !== tick) { tick = c; note(600 + c * 25, .05, 'square', .05); } }); P.anim = 'idle'; spot = d; await talk; G.sfx('star'); spark(m, gx, 2.6, gz + .9, 8);
      const o = m.prop(d.build, gx, 2, gz + .6, { sr: .8 }), lx = X + 5.1 + n * 1.9, lz = Z - 3.3, g = o.g; pals.push({ o, x: lx, z: lz, d }); const say = m.say(both(d.vi, d.en)); say.catch(() => {});
      await glide(m, 1000, u => { g.scale.setScalar(.1 + Math.min(1, u * 1.5) * .95); g.position.set(gx + (lx - gx) * u, 2.2 - 2.06 * u * u + Math.sin(u * PI) * 1.5, gz + .6 + (lz - gz - .6) * u); g.rotation.y = u * 2 * PI; }); G.sfx('pop'); m.jump(); face(P, lx, lz);
      await glide(m, 1500, u => { g.position.y = .14 + Math.abs(Math.sin(u * 3 * PI)) * (d.hop ? 1 : .4); g.rotation.z = Math.sin(u * 6 * PI) * .12; }); await say; if (!n) face(P, gx, gz);
    }
    // hai bạn thú nắm vai nhau nhảy quanh rồi chạy một vòng thảm về nhà
    P.anim = C.pal.anim = 'cheer'; m.shot({ x: X + 3.4, z: Z - 2.8, y: 1.8, yaw: -.05, dist: 13, pitch: .4 }); [0, 2, 4, 7].forEach((s, i) => setTimeout(() => C.busy && note(SCALE[s], .25, 'triangle', .18), i * 170));
    await glide(m, 2600, u => pals.forEach((q, i) => { const c = X + 6.05, w = u * 4 * PI + i * PI + PI; q.o.g.position.set(c + Math.cos(w + PI) * -.95, .14 + Math.abs(Math.sin(u * 7 * PI + i)) * .5, q.z + .6 * Math.sin(w)); q.o.g.rotation.y = -w + (i ? 0 : PI); }));
    P.anim = 'idle'; C.pal.anim = null; spot = null; const tip1 = S.tip; m.tween(900, u => { S.tip = tip1 * (1 - u); }).catch(() => {}); await Promise.all(pals.map((q, i) => { const s = q.o.g.position.clone(); return m.tween(900, u => { q.o.g.position.set(s.x + (gx - s.x) * u, s.y + (2.4 - s.y) * u + Math.sin(u * PI) * 1.4, s.z + (gz + .4 - s.z) * u); q.o.g.scale.setScalar(Math.max(.03, 1 - u)); q.o.g.rotation.y = u * 8; }); })); G.sfx('pop'); spark(m, gx, 2.6, gz + .8, 8, ['#8fd9ff', SUN]); await m.walk(X + 3.4, Z - 3.6); await done(m);
  }

  // ---------- 5. cho cá ăn: cá nổi lên, nhảy vọt, và có thêm một chú cá con
  async function runCa(m, y) {
    const P = C.player, X = C.in.x, Z = C.in.z, tx = X - 10.1, tz = Z + .6; begin(m); friend(-6, 1.1); m.clean(() => { S.feed = 0; S.jump = {}; }); await m.walk(X - 7.65, Z + .6); face(P, tx, tz); m.shot({ x: X - 9.4, z: tz, y: 1.9, yaw: .22, dist: 7, pitch: .3 });
    const talk = m.say(both('Cá ơi, lên ăn nào!', 'Yum, yum, little fish!')); talk.catch(() => {}); const jar = m.prop(p => { p.cyl(0, 0, 0, .18, .42, ORANGE, { seg: 10 }); p.cyl(0, .42, 0, .2, .1, RED, { seg: 10 }); p.box(0, .1, .16, .22, .2, .06, CREAM); }, P.x - .6, 1.7, P.z + .1, { shadow: false });
    let n = 0; for (const wave of [0, 1, 2]) {
      const fx = pick([-.5, .1, .6]), x1 = tx + fx; P.anim = 'wave'; await m.tween(420, u => { jar.g.position.set(P.x - .6 + (x1 + .5 - P.x + .6) * u, 1.84 + 1.25 * u, P.z + .1); jar.g.rotation.z = u * 2.1; });
      const food = Array.from({ length: 6 }, (_, i) => m.prop(p => p.box(0, 0, 0, .1, .05, .1, RAIN[(i + wave) % 6], { flat: 1 }), x1 + Math.sin(i * 2) * .3, 2.8, tz + Math.cos(i * 2) * .35, { shadow: false })), y0 = food.map(f => f.g.position.y), S0 = S.fx;
      await m.tween(700, u => { food.forEach((f, i) => { f.g.position.y = y0[i] - u * .62; f.g.rotation.x = u * 5 + i; }); S.fx = S0 + (fx - S0) * u; S.feed = Math.max(S.feed, u); }); P.anim = 'idle';
      for (let i = 0; i < 3; i++) { food[i * 2].remove(); food[i * 2 + 1].remove(); note(300 + rnd(5) * 60, .09, 'sine', .2, 180); await m.nap(230); }
      // một chú cá nhảy vọt lên cảm ơn
      const f = (wave + rnd(S.fish)) % S.fish, dx = m.prop(p => { for (let i = 0; i < 7; i++) p.ball(Math.sin(i * .9) * .3, .1 + (i % 3) * .14, Math.cos(i * .9) * .25, .07, '#bfeaff', { seg: 5 }); }, x1, 2.4, tz, { shadow: false }); note(500, .4, 'sine', .2, 1100);
      await glide(m, 900, u => { S.jump[f] = Math.max(.001, u); dx.g.scale.setScalar(.3 + Math.sin(u * PI) * 1.2); dx.g.position.y = 2.45 + Math.sin(u * PI) * .3; }); S.jump = {}; dx.remove(); G.sfx('pop'); if (wave === 1) m.jump(); n++;
    }
    await talk; const j0 = jar.g.position.clone(); m.tween(400, u => { jar.g.position.y = j0.y - u; jar.g.scale.setScalar(Math.max(.01, 1 - u)); }).then(() => jar.remove()).catch(() => {});
    // bong bóng to bay ra khỏi bể, bên trong có cá con; bóng vỡ thì cá con rơi xuống bể
    const baby = S.fish < 6 ? S.fish : 3 + rnd(3), col = [[SUN, RED], [PURPLE, PINK], [LEAF, SUN]][baby - 3]; if (S.fish === 6) S.fish = 5; await m.tween(500, u => { S.feed = 1 - u; });
    const kid = baby === S.fish ? col : [[SUN, RED], [PURPLE, PINK], [LEAF, SUN]][S.fish - 3], bub = m.prop(p => { p.ring(0, 0, 0, .55, .035, '#e6fbff', { seg: 22 }); p.ring(0, 0, 0, .55, .02, '#bfeaff', { seg: 18, ry: PI / 2 }); p.ball(-.24, .28, .36, .08, '#ffffff', { seg: 6 }); p.at(0, 0, 0, PI / 2, q => fish(q, kid[0], kid[1], 1)); }, tx - .3, 1.8, tz, { shadow: false }), g = bub.g; m.shot({ x: X - 9, z: tz, y: 2.7, yaw: .18, dist: 8.6, pitch: .28 });
    note(260, 1.6, 'sine', .16, 900); await glide(m, 3600, u => { const w = Math.sin(u * PI); g.scale.setScalar(.25 + Math.min(1, u * 3) * .95); g.position.set(tx - .3 + w * 2.5, 1.9 + Math.sin(u * PI) * 1.9 + Math.sin(u * 14) * .12, tz + w * .5); g.rotation.y = Math.sin(u * 9) * .35; if (u > .3 && u < .7) face(P, g.position.x + .01, g.position.z + 1); }); face(P, tx, tz);
    spark(m, tx - .3, 2.5, tz + .4, 9, ['#bfeaff', '#ffffff', kid[0]]); g.position.y = 2.2; bub.remove(); S.fish = Math.min(6, S.fish + 1); G.sfx('win'); P.anim = 'cheer'; await m.nap(900); P.anim = 'idle'; await done(m);
  }

  // ---------- 6. tháp khối: cao dần, đung đưa, rơi lạch cạch, rồi các khối tự xếp thành món mới
  const NGON = [p => { p.raw(starFat(), 0, .5, 0, .5, .5, .2, SUN, { flat: 1 }); }, p => { p.ball(0, .32, 0, .34, SUN, { seg: 9, sz: 1.2 }); p.ball(0, .78, .16, .25, SUN, { seg: 9 }); p.cone(0, .74, .36, .1, .22, ORANGE, { seg: 6, rx: PI / 2 }); eyes(p, .11, .86, .36, .045); }, p => { p.cyl(0, 0, 0, .4, .3, SUN, { seg: 10 }); for (let i = 0; i < 5; i++) { p.cone(Math.sin(i * 1.257) * .32, .3, Math.cos(i * 1.257) * .32, .12, .3, SUN, { seg: 4 }); p.ball(Math.sin(i * 1.257 + .6) * .39, .16, Math.cos(i * 1.257 + .6) * .39, .07, RED, { seg: 5 }); } }];
  async function runThap(m, y) {
    const P = C.player, X = C.in.x, Z = C.in.z, bx = X + 8.8, bz = Z + 2, w = .82, N = 6 + rnd(2), sf = rnd(6), T3 = ['A', 'B', 'C', 'D']; begin(m); friend(5.5, 1.3); await m.walk(X + 6.9, Z + 2.2); face(P, bx, bz); m.shot({ x: X + 8.2, z: Z + 2, y: 2.95, yaw: -.1, dist: 11.9, pitch: .25 }); m.clean(() => { S.stay.parts.slice(8, 11).forEach(q => q.g.scale.setScalar(1)); });
    const talk = m.say(both('Con xếp tháp thật cao nhé.', 'Build it up high!')); talk.catch(() => {}); const old = S.stay.parts[8 + S.block].g; await m.tween(350, u => old.scale.setScalar(Math.max(.01, 1 - u))); old.visible = false;
    const blocks = []; let sway = 0; const off = every(m, t => blocks.forEach((b, i) => { if (!b.up) return; const a = Math.sin(t * 2.4) * sway * (i + .4); b.g.position.x = bx + b.dx + a; b.g.rotation.z = -Math.sin(t * 2.4) * sway * 1.1; }));
    for (let i = 0; i <= N; i++) {
      const c = RAIN[(sf + i) % 6], top = i === N, round = !top && i % 3 === 2, pr = m.prop(p => { if (top) NGON[fresh('ngon', 3)](p); else if (round) { p.cyl(0, 0, 0, w * .56, w, c, { seg: 14 }); p.cyl(0, w * .35, 0, w * .575, w * .3, CREAM, { seg: 14 }); } else cube(p, 0, 0, 0, w, c, T3[(i - Math.floor(i / 3)) % 4]); }, P.x + .5, 1.6, P.z - .1, { shadow: i === 0, sr: .7 }), g = pr.g, b = { g, dx: (Math.random() - .5) * .22, y: i * w + .14, c }; if (top) b.dx = blocks[i - 1].dx;
      P.anim = 'cheer'; const sx = i % 2 ? C.pal.x : P.x, sz = i % 2 ? C.pal.z : P.z; if (i % 2) { C.pal.anim = 'cheer'; P.anim = 'idle'; } await m.tween(Math.max(420, 640 - i * 30), u => { g.position.set(sx + (bx + b.dx - sx) * u, 2.4 + (b.y - 2.4) * u + Math.sin(u * PI) * (.5 + i * .12), sz + (bz - sz) * u); g.rotation.y = (1 - u) * PI; }); g.rotation.y = 0; b.up = 1; blocks.push(b); P.anim = 'idle'; C.pal.anim = null; note(SCALE[Math.min(7, i)], .22, 'triangle', .22); sway = .004 + i * .0045; await m.nap(90);
    }
    await talk; G.sfx('star'); spark(m, bx, N * w + .6, bz + .5, 8); m.jump(); const s0 = sway; for (let i = 0; i < 5; i++) note(300 + (i % 2) * 60, .3, 'sine', .05); await m.tween(2000, u => { sway = s0 + u * .035; }); off();
    // bé thổi phù một cái, tháp đổ
    P.anim = 'wave'; note(500, .5, 'sine', .16, 180); await m.nap(320); P.anim = 'idle'; const go = blocks.map((b, i) => ({ g: b.g, x: b.g.position.x, y: b.g.position.y, tx: X + 8.1 + ((i * 5) % 8) / 8 * 2.9, tz: Z + 1.5 + ((i * 3) % 4) * .62, r: (i % 2 ? 1 : -1) * PI / 2 * (1 + i % 4), f: .34 + i * .045, hit: 0 })), boom = m.say(both('Ầm! Tháp đổ rồi, vui quá!', 'Boom! It fell down!')); boom.catch(() => {}); m.jump(); C.pal.anim = 'cheer';
    await glide(m, 2100, u => go.forEach((b, i) => { const v = Math.min(1, u / (b.f + .42)), k = u / b.f; const h = w / 2, rz = b.r * v, ry = v * (i % 3 - 1) * .5, cx = b.x + (b.tx - b.x) * (1 - (1 - v) * (1 - v)), cz = bz + (b.tz - bz) * v, low = .16 + h * (Math.abs(Math.sin(rz)) + Math.abs(Math.cos(rz)));
      const cy = (k < 1 ? b.y + h + (low - b.y - h) * k * k : low + Math.max(0, Math.sin(Math.min(1, (u - b.f) / .3) * PI)) * .9) + (u > b.f + .3 ? Math.max(0, Math.sin(Math.min(1, (u - b.f - .3) / .16) * PI)) * .3 : 0);
      b.g.rotation.set(0, ry, rz); b.g.position.set(cx + Math.sin(rz) * h * Math.cos(ry), cy - Math.cos(rz) * h, cz - Math.sin(rz) * h * Math.sin(ry)); if (k >= 1 && !b.hit) { b.hit = 1; note(700 + rnd(6) * 90, .08, 'square', .09); note(180, .1, 'triangle', .16, 90); } }));
    await boom; C.pal.anim = null; P.anim = 'cheer';                                                          // dọn: các khối bay về thảm, thành món mới
    const next = (S.block + 1) % 3, q = S.stay.parts[8 + next].g; await Promise.all(go.map((b, i) => { const p0 = b.g.position.clone(); return m.tween(700 + i * 50, u => { b.g.position.set(p0.x + (X + 10.1 - p0.x) * u, p0.y + .3 * u + Math.sin(u * PI) * 1.3, p0.z + (Z + 4.6 - p0.z) * u); b.g.scale.setScalar(Math.max(.05, 1 - u * .8)); b.g.rotation.y += .1; }); })); blocks.forEach(b => { b.g.visible = false; }); S.block = next; apply(); G.sfx('win'); spark(m, X + 10.1, 1.1, Z + 5, 10); await m.tween(600, u => q.scale.setScalar(.2 + u * .8 + Math.sin(u * PI) * .3)); P.anim = 'idle'; await m.nap(250); await done(m);
  }
})();

