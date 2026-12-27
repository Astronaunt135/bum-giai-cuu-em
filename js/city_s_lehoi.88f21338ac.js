// ===== Hệ thống: lễ hội theo ngày. Quảng trường và mấy cột đèn quanh đó tự thay áo: Giáng sinh, Tết, 1 tháng 6, sinh nhật thành phố, Trung thu =====
// Ngày thường không dựng gì cả, không tốn gì. Ngày lễ: tối đa 4 lượt vẽ (đồ có bóng, đồ phát sáng, đèn + hoa + tuyết là các chấm vẽ trong shader, chong chóng quay).
// Thử: ?le=noel | tet | thieunhi | sinhnhat | trungthu | khong. Phần khác dùng: C.lehoi.id ('' là ngày thường), C.lehoi.of(Date), C.lehoi.set(id | null), sự kiện 'city:lehoi' { id } trên document.
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, sin = Math.sin, cos = Math.cos, hyp = Math.hypot, abs = Math.abs, EN = C.EN, INK = '#2b2140', GOLD = '#ffcf3f', RED = '#f0394a';
  // ---------- lịch: mùng một Tết và rằm tháng Tám (giờ Việt Nam) đổi sẵn ra dương lịch, [tháng, ngày]
  const TET = { 2025: [1, 29], 2026: [2, 17], 2027: [2, 6], 2028: [1, 26], 2029: [2, 13], 2030: [2, 2], 2031: [1, 23], 2032: [2, 11], 2033: [1, 31], 2034: [2, 19], 2035: [2, 8] };
  const RAM = { 2025: [10, 6], 2026: [9, 25], 2027: [9, 15], 2028: [10, 3], 2029: [9, 22], 2030: [9, 12], 2031: [10, 1], 2032: [9, 19], 2033: [9, 8], 2034: [9, 26], 2035: [9, 16] };
  const SINH = [8, 1];                                                 // sinh nhật thành phố: 1 tháng 8, trang trí từ hôm trước tới hôm sau
  const IDS = ['noel', 'tet', 'thieunhi', 'sinhnhat', 'trungthu'];
  const of = (d = new Date()) => {
    const y = d.getFullYear(), day = Date.UTC(y, d.getMonth(), d.getDate()), off = a => (a ? Math.round((day - Date.UTC(y, a[0] - 1, a[1])) / 864e5) : 999), in_ = (a, x, z) => { const k = off(a); return k >= x && k <= z; };
    return in_([12, 20], 0, 11) ? 'noel' : in_(TET[y], -10, 10) ? 'tet' : in_([6, 1], -1, 1) ? 'thieunhi' : in_(SINH, -1, 1) ? 'sinhnhat' : in_(RAM[y], -7, 1) ? 'trungthu' : '';
  };
  const LOI = {
    noel: ['Cây thông to chưa kìa!', EN('Wow! A big tree!')], tet: ['Tết đến rồi! Hoa nở đẹp quá!', EN('Happy New Year!')], thieunhi: ['Mừng ngày hội thiếu nhi!', EN('Happy Children\'s Day!')],
    sinhnhat: ['Mừng sinh nhật thành phố!', EN('Happy birthday, city!')], trungthu: ['Trung thu rồi! Trăng to chưa kìa!', EN('Look! A big moon!')],
  };
  const NHAC = { noel: [1319, 1319, 1568, 2093], tet: [784, 880, 1047, 1319], thieunhi: [1047, 1319, 1175, 1568], sinhnhat: [1047, 1175, 1319, 1760], trungthu: [880, 1047, 1175, 1319] };
  let forced = null; try { const q = new URLSearchParams(location.search).get('le'); if (q === 'khong') forced = ''; else if (IDS.includes(q)) forced = q; } catch (e) { }

  let T = null, O = null, grp = null, spin = null, U = null, now_ = null, mats = null, p, q, D, cur, R0, items = [], walls = [], hello = 0, quietAt = 0;
  let seed = 1; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, ran = (a, b) => a + rnd() * (b - a);

  // ---------- chất liệu. lac = (điểm treo x y z, độ đung đưa); số âm là đồ dưới đất, bé chạy lại gần thì rung rinh
  const LAC = 'attribute vec4 lac; uniform float uT; uniform vec4 uHit; uniform float uCo;\nbool giua(vec3 v){ return abs(abs(v.x) - 9.) < 1.95 && abs(v.z + 3.4) < 1.8; }\nvec3 dua(vec3 v){ bool g = giua(v); float h = lac.y - v.y; if (lac.w > 0.) { float a = sin(uT * 1.5 + lac.x * 1.7 + lac.z * 1.3) * lac.w; v.x += h * a; v.z += h * a * .4; } else if (lac.w < 0.) { float t = uT - uHit.z; if (t < 1.4 && distance(lac.xz, uHit.xy) < .05) { float k = exp(-3.2 * t); v.x -= h * sin(t * 19.) * .1 * k; v.y -= h * sin(t * 15.) * .13 * k; } } if (g) v = mix(vec3(v.x < 0. ? -9. : 9., 0., -3.4), v, uCo); return v; }\n';
  function kit() {
    U = { uT: { value: 0 }, uHit: { value: new T.Vector4(0, 0, -99, 0) }, uPx: { value: 1000 }, uN: { value: 0 }, uFall: { value: 1 }, uCo: { value: 1 }, uL: { value: new T.Color(1, 1, 1) }, uF: { value: C.scene.fog.color }, uFog: { value: new T.Vector2(70, 165) } };
    const soft = m => { m.onBeforeCompile = s => { s.uniforms.uT = U.uT; s.uniforms.uHit = U.uHit; s.uniforms.uCo = U.uCo; s.vertexShader = LAC + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n transformed = dua(transformed);'); }; m.customProgramCacheKey = () => 'lehoi'; return m; };
    mats = [soft(new T.MeshLambertMaterial({ vertexColors: true })), soft(new T.MeshBasicMaterial({ vertexColors: true })), new T.ShaderMaterial({
      uniforms: U, transparent: true, depthWrite: false, blending: T.CustomBlending, blendEquation: T.AddEquation, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor,
      // loại: 0 bóng đèn nháy, 1 quả châu, 2 bông hoa, 3 tuyết rơi, 4 cánh hoa rơi, 5 giấy màu rơi, 6 lửa nến, 7 đốm sáng bay, 8 quầng trăng
      vertexShader: LAC + `attribute vec4 aK; attribute vec3 aC; uniform float uPx, uN, uFall; uniform vec2 uFog; varying vec3 vC; varying vec4 vK; varying float vFog;
        void main(){ vec3 v = dua(position); float k = aK.y, s = aK.z, a = 1., g = 1.;
          if (k > 2.5 && k < 5.5) { v.y = mod(v.y - uT * (k < 3.5 ? 1.05 : k < 4.5 ? .75 : 1.2) * (.75 + .5 * s), 10.); v.x += sin(uT * .9 + s * 40.) * .8; v.z += cos(uT * .7 + s * 31.) * .6; a = uFall * smoothstep(0., .5, v.y) * smoothstep(10., 9., v.y); }
          else if (k > 7.5) a = 1.; else if (k > 6.5) { v += vec3(sin(uT * .5 + s * 40.) * 1.6, sin(uT * .8 + s * 23.) * .5, cos(uT * .4 + s * 31.) * 1.4); a = uFall * (.35 + .65 * pow(.5 + .5 * sin(uT * 1.4 + s * 50.), 2.)); g = 2.6; }
          else if (k > 5.5) { g = 1.6 + 1.2 * uN; a = .9 + .1 * sin(uT * 13. + s * 40.); }
          else if (k < .5) { g = 1. + 2.2 * uN; a = .55 + .45 * smoothstep(-.35, .35, sin(uT * 2.4 + s * 6.283)); }
          if ((k < 2.5 || (k > 5.5 && k < 6.5)) && giua(position)) { a *= step(.02, uCo); g *= uCo; } vec4 w = modelViewMatrix * vec4(v, 1.); float d = -w.z; if (k > 2.5 && k < 5.5) a *= smoothstep(2., 6., d);
          vC = aC; vK = vec4(k, s, a, g); vFog = clamp((d - uFog.x) / (uFog.y - uFog.x), 0., 1.); gl_Position = a < .02 ? vec4(2., 2., 2., 1.) : projectionMatrix * w; gl_PointSize = max(1.5, aK.x * g * uPx / max(d, .5)); }`,
      fragmentShader: `uniform float uT, uN; uniform vec3 uL, uF; varying vec3 vC; varying vec4 vK; varying float vFog;
        void main(){ vec2 u = gl_PointCoord * 2. - 1.; float k = vK.x, s = vK.y, d = length(u), a = 0., halo = 0.; vec3 c = vC * uL;
          if (k < .5) { vec2 v = u * vK.w; float e = length(v); a = smoothstep(1., .8, e); c = mix(vC, vec3(1.), .85 * smoothstep(.75, .0, length(v + vec2(.16, .22)))) * (.5 + .55 * vK.z); halo = pow(max(0., 1. - d), 2.) * .75 * uN * vK.z; }
          else if (k < 1.5) { a = smoothstep(1., .88, d); c *= 1.08 - .5 * smoothstep(.25, 1.1, length(u + vec2(.25, .35))); c = mix(c, vec3(1.), .9 * smoothstep(.24, .1, length(u + vec2(.32, .38)))); }
          else if (k < 2.5) { float n = atan(u.y, u.x) + s * 6.283; a = smoothstep(0., .14, .56 + .42 * abs(cos(n * 2.5)) - d); c *= .86 + .2 * smoothstep(.1, .8, d) - .1 * u.y; c = mix(c, vec3(1., .72, .12) * uL, smoothstep(.27, .2, d)); }
          else if (k < 3.5) { a = smoothstep(1., .45, d) * .95 * vK.z; }
          else if (k < 4.5) { float n = uT * (1. + s) + s * 40.; vec2 v = mat2(cos(n), sin(n), -sin(n), cos(n)) * u; a = smoothstep(1., .85, length(v * vec2(1., 1.75))) * vK.z; c *= .9 + .15 * v.y; }
          else if (k < 5.5) { float n = uT * (.8 + s) + s * 40.; vec2 v = abs(mat2(cos(n), sin(n), -sin(n), cos(n)) * u); a = step(v.x, .75) * step(v.y, .12 + .38 * abs(sin(uT * 2.6 + s * 30.))) * vK.z; }
          else if (k < 6.5) { vec2 v = u * vK.w; float e = length(vec2(v.x * (1.55 + .5 * max(0., -v.y)), v.y)); a = smoothstep(1., .85, e); c = mix(vec3(1., .55, .12), vec3(1., .95, .55), smoothstep(.75, .3, length(v * vec2(1.7, 1.) - vec2(0., .22)))); halo = pow(max(0., 1. - d), 2.) * (.25 + .6 * uN) * vK.z; }
          else if (k > 7.5) { a = 0.; halo = pow(max(0., 1. - d), 1.3) * (.7 + .9 * uN); }
          else { a = smoothstep(.32, .2, d) * vK.z; c = mix(vC, vec3(1.), .6); halo = pow(max(0., 1. - d), 2.) * (.35 + .5 * uN) * vK.z; }
          if (a + halo < .01) discard; gl_FragColor = vec4(mix(c, uF, vFog), 1.);
          #include <colorspace_fragment>
          gl_FragColor = vec4(gl_FragColor.rgb * a + vC * halo * (1. - vFog) * (1. - a), a); }`,
    })];
  }

  // ---------- cọ. p: đồ có bóng, q: đồ tự sáng (đèn lồng, trăng), dot: chấm trong shader
  const at = (x, y, z, ry, f, s = 1) => p.at(x, y, z, ry, () => q.at(x, y, z, ry, f, s), s);
  const V3 = (x, y, z) => new T.Vector3(x, y, z);
  function pivot(x, y, z, w, f, ry = 0, s = 1) { const a = p.P.length / 3, b = q.P.length / 3, old = cur, v = V3(x, y, z).applyMatrix4(p.M); cur = [v.x, v.y, v.z, w]; at(x, y, z, ry, f, s); R0[0].push([a, p.P.length / 3, cur]); R0[1].push([b, q.P.length / 3, cur]); cur = old; }
  const hang = (x, y, z, f, w = .1, ry = 0, s = 1) => pivot(x, y, z, w, f, ry, s);                                  // treo ở (x, y, z), vẽ xuống dưới
  function stand(x, z, r, f, ry = 0, s = 1) { pivot(x, 0, z, -1, f, ry, s); items.push({ x, z, r, on: false }); wall(x, z, r); }   // đứng dưới đất, có vật cản, lại gần thì rung và kêu
  function wall(x, z, r) { const w = { x: O.x + x, z: O.z + z, r, off: false, giua: abs(abs(x) - 9) < 1 && abs(z + 3.4) < 1 }; walls.push(w); C.addSolid(w); }
  function dot(x, y, z, size, kind, color, sd = rnd()) { const v = V3(x, y, z).applyMatrix4(p.M), c = new T.Color(color); D.P.push(v.x, v.y, v.z); D.K.push(size, kind, sd, 0); D.C.push(c.r, c.g, c.b); D.L.push(cur[0], cur[1], cur[2], cur[3]); }
  const geos = {}, geo = (k, f) => geos[k] || (geos[k] = f());
  function bar(k, a, b, r1, r2, color, seg = 5) {                       // ống từ a tới b
    const d = b.clone().sub(a), L = d.length(), old = k.M; k.M = old.clone().multiply(new T.Matrix4().compose(a, new T.Quaternion().setFromUnitVectors(V3(0, 1, 0), d.normalize()), V3(1, 1, 1)));
    k.cyl(0, 0, 0, r1, L, color, { r2, seg, open: true, flat: 1 }); k.M = old;
  }
  // cầu và vòng ít tam giác hơn cọ chung
  const nhe = k => { k.ball = (x, y, z, R, c, o = {}) => { const n = o.seg || 12, h = Math.max(4, Math.round(n * .58)); return k.raw(geo('cau' + n, () => new T.SphereGeometry(1, n, h)), x, y, z, R, R * (o.sy || 1), R * (o.sz || 1), c, o); }; k.ring = (x, y, z, R, w, c, o = {}) => k.raw(geo('vong' + (w / R).toFixed(2) + '_' + (o.seg || 20), () => new T.TorusGeometry(1, w / R, 4, o.seg || 20)), x, y, z, R, R, R, c, o); return k; };
  const starG = () => geo('star', () => { const s = new T.Shape(); for (let i = 0; i < 10; i++) { const r = i % 2 ? .47 : 1, a = PI / 2 + i * PI / 5; i ? s.lineTo(cos(a) * r, sin(a) * r) : s.moveTo(cos(a) * r, sin(a) * r); } s.closePath(); return new T.ExtrudeGeometry(s, { depth: .3, bevelEnabled: false }).translate(0, 0, -.15); });
  const flagG = () => geo('flag', () => new T.ExtrudeGeometry(new T.Shape([new T.Vector2(-.36, 0), new T.Vector2(0, -.85), new T.Vector2(.36, 0)]), { depth: .05, bevelEnabled: false }));
  // dây treo giữa hai điểm, chùng xuống sag, gọi f(i, x, y, z) ở n chỗ
  function wire(a, b, sag, n, f, color = '#5b6478') {
    const S = 9, P = u => V3(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u - sag * 4 * u * (1 - u), a[2] + (b[2] - a[2]) * u); for (let i = 0; i < S; i++) bar(p, P(i / S), P((i + 1) / S), .035, .035, color, 3);
    const ry = -Math.atan2(b[2] - a[2], b[0] - a[0]); for (let i = 0; i < n; i++) { const v = P((i + .5) / n); f(i, v.x, v.y, v.z, ry); }
  }
  const LINES = [[[-15.4, 4.75, 15.4], [-15.4, 4.75, -9], 1], [[15.4, 4.75, 15.4], [15.4, 4.75, -9], 1], [[-15.4, 4.75, -9], [-4.6, 5.5, -15.3], .7], [[4.6, 5.5, -15.3], [15.4, 4.75, -9], .7]];
  const strings = (n, m, f, color) => LINES.forEach(([a, b, s], k) => wire(a, b, s, k < 2 ? n : m, (i, ...r) => f(i + k * 3, ...r), color));
  // vài cột đèn gần quảng trường nhất; f vẽ quanh chân cột, mặt trước quay về nam
  const lamps = f => C.W.marks.filter(k => k.kind === 'lamp').map(k => ({ x: k.x - O.x, z: k.z - O.z })).filter(k => hyp(k.x, k.z) < 46).sort((a, b) => hyp(a.x, a.z) - hyp(b.x, b.z)).slice(0, 8).forEach((k, i) => at(k.x, 0, k.z, 0, () => f(i)));
  const fall = (n, kind, size, cols) => { for (let i = 0; i < n; i++) dot(ran(-17, 17), ran(0, 10), ran(-17, 16), size * ran(.75, 1.3), kind, cols[i % cols.length]); };
  const rim = (n, f) => { for (let i = 0; i < n; i++) { const a = i * 2.4 + ran(0, .8), side = i % 3; side ? f(side > 1 ? ran(11.6, 16) : -ran(11.6, 16), ran(-15, 15), i) : f(ran(-15, 15), ran(-15.6, -12.4), i); void a; } };   // rải quanh mép, không vào sân chơi

  // ---------- đồ dùng chung
  const gift = (x, z, s, a, b, ry = 0, y = 0) => at(x, y, z, ry, () => { p.box(0, 0, 0, 1, .82, 1, a); p.box(0, .66, 0, 1.1, .2, 1.1, a, { flat: 1 }); p.box(0, 0, 0, .22, .88, 1.12, b, { flat: 1 }); p.box(0, 0, 0, 1.12, .88, .22, b, { flat: 1 }); for (const k of [-1, 1]) p.ball(k * .22, 1, 0, .22, b, { seg: 6, sy: .62, sz: .5, rz: k * .45 }); }, s);
  const noNho = (x, y, z, s, c) => { for (const k of [-1, 1]) { p.box(x + k * .26 * s, y - .16 * s, z, .42 * s, .32 * s, .14 * s, c, { rz: k * .35 }); p.box(x + k * .16 * s, y - .62 * s, z, .15 * s, .56 * s, .07 * s, c, { rz: k * .3 }); } p.box(x, y - .13 * s, z + .06 * s, .24 * s, .26 * s, .2 * s, c, { top: '#ff8f98' }); };
  const bow = (x, y, z, s, c) => { for (const k of [-1, 1]) { p.ball(x + k * .3 * s, y, z, .3 * s, c, { seg: 7, sy: .7, sz: .45, rz: k * .35 }); p.box(x + k * .16 * s, y - .62 * s, z, .17 * s, .6 * s, .07 * s, c, { rz: k * .3 }); } p.ball(x, y, z + .06 * s, .14 * s, c, { seg: 6 }); };
  const balloon = (x, y, z, r, c) => { p.ball(x, y, z, r, c, { seg: r > .5 ? 11 : 8, sy: 1.15 }); p.cone(x, y - r * 1.32, z, r * .2, r * .24, c, { seg: 4, open: true }); dot(x - r * .36, y + r * .5, z + r * .84, r * .34, 1, '#ffffff'); };
  const VUI = ['#ff5d6c', '#ffd23f', '#4db8f0', '#7ed957', '#ff9f43', '#b48cff', '#ff8fc0'];
  // chùm bóng bay buộc ở gốc, tự đung đưa
  const bunch = (x, y, z, h, r, n, w = -.035) => pivot(x, y, z, Math.abs(w), () => { for (let i = 0; i < n; i++) { const a = i * 2.4, k = i ? r * (1 + .28 * (i % 3)) : 0, bx = cos(a) * k, by = h + (i ? -r * .62 * (1 + i % 3) + r * .4 : r), bz = sin(a) * k * .7; bar(p, V3(0, 0, 0), V3(bx, by - r * 1.2, bz), .022, .022, '#fffaf0', 3); balloon(bx, by, bz, r, VUI[i % 7]); } });
  const flags = () => strings(15, 8, (i, x, y, z, ry) => pivot(x, y, z, .22, () => p.raw(flagG(), 0, 0, -.025, 1, 1, 1, VUI[i % 7], { flat: 1 }), ry), '#fffaf0');
  // đèn lồng tròn đỏ, đèn xếp màu
  const lantern = (s, c, sang = '#ff5a4a', tua = GOLD) => { q.ball(0, -.62 * s, 0, .47 * s, c, { seg: 8, sy: .84, top: sang }); for (const y of [-.29, -1.05]) p.cyl(0, y * s, 0, .22 * s, .1 * s, GOLD, { seg: 6, r2: .2 * s, open: y < -1 }); p.cone(0, -1.52 * s, 0, .11 * s, .48 * s, tua, { seg: 4, open: true }); bar(p, V3(0, 0, 0), V3(0, -.2 * s, 0), .02, .02, INK, 3); };
  // bao lì xì tự vẽ: đỏ, nắp gập, bông hoa vàng năm cánh
  const lixi = s => { p.box(0, -1.02 * s, 0, .62 * s, .92 * s, .07 * s, '#ee2f42', { top: '#ff5560' }); p.box(0, -.32 * s, 0, .64 * s, .22 * s, .09 * s, '#c81f36', { flat: 1 }); p.box(0, -.95 * s, 0, .42 * s, .05 * s, .085 * s, GOLD, { flat: 1 }); for (const f of [-1, 1]) dot(0, -.62 * s, f * .07 * s, .44 * s, 2, '#ffd23f', .05); };

  // ---------- từng ngày lễ. Hai món lớn ở (±9, -12.9), hai món vừa ở (±9, -3.4), hai món nhỏ ở (-14.4, 13) và (14.6, -1.2)
  const LE = {
    noel() {
      const TIER = [[.9, 2.55, 2.3], [2.3, 2.1, 2.1], [3.6, 1.65, 1.9], [4.8, 1.15, 1.8]], R = y => Math.max(...TIER.map(([b, r, h]) => (y < b || y > b + h ? 0 : r * (1 - (y - b) / h))));
      const pine = (s, n) => { p.cyl(0, 0, 0, .42 * s, 1.1 * s, '#8a5a34', { seg: 8 }); for (const [b, r, h] of TIER) { p.cone(0, b * s, 0, r * s, h * s, '#1f8a4c', { seg: 14, top: '#5cc46a' }); for (let i = 0; i < 5; i++) { const a = i * 1.257 + b; p.ball(cos(a) * r * .84 * s, (b + h * .17) * s, sin(a) * r * .84 * s, .3 * s, '#ffffff', { seg: s < 1 ? 4 : 6, sy: .42 }); } } for (let i = 0; i < n; i++) { const y = 1.15 + 5 * (i + .5) / n, a = i * 2.4, r = (R(y) + .07) * s; if (i % 5 < 2) dot(cos(a) * r, y * s, sin(a) * r, .5 * s, 1, ['#ff4557', GOLD, '#4db8f0', '#ff8fc0', '#ffffff'][i % 7 % 5]); else dot(cos(a) * r, y * s, sin(a) * r, .27 * s, 0, ['#ffe27a', '#ff6b7a', '#8fe8ff', '#ffb84d'][i % 4]); } };
      stand(-9, -12.9, 2.2, () => { pine(1, 120); at(0, 6.98, 0, 0, () => { for (let i = 0; i < 6; i++) { const a = i * PI / 3, b = V3(sin(a) * .66, cos(a) * .66, 0); bar(q, V3(0, 0, 0), b, .07, .06, '#fff3b8', 4); for (const k of [-1, 1]) bar(q, V3(sin(a) * .36, cos(a) * .36, 0), V3(sin(a + k * .34) * .6, cos(a + k * .34) * .6, 0), .05, .05, '#ffe27a', 4); } }); });
      [[-11.2, -10.9, 1, '#ff5d6c', '#fffaf0', .3], [-9.7, -10.1, 1.25, '#4db8f0', GOLD, -.2], [-7.9, -10.4, .95, '#7ed957', '#ff5d6c', .5], [-6.8, -11.6, .8, '#b48cff', GOLD, -.4]].forEach(([x, z, s, a, b, r]) => gift(x, z, s, a, b, r)); wall(-9.6, -10.4, 1); wall(-7.9, -10.5, .7);
      // người tuyết lớn
      stand(9, -11.8, 1.5, () => { p.ball(0, 1.2, 0, 1.45, '#f4faff', { seg: 14, sy: .92, top: '#ffffff' }); p.ball(0, 2.95, 0, 1.08, '#f4faff', { seg: 14, sy: .94, top: '#ffffff' }); p.ball(0, 4.35, 0, .82, '#f8fcff', { seg: 14, top: '#ffffff' }); p.ring(0, 3.68, 0, .66, .17, RED, { rx: PI / 2, seg: 12 }); p.box(.42, 2.55, .82, .32, 1.15, .14, RED, { rz: .12, rx: -.12 }); for (const y of [2.6, 3.1]) p.ball(0, y, 1.03, .11, INK, { seg: 6 }); for (const s of [-1, 1]) { p.ball(s * .28, 4.5, .72, .1, INK, { seg: 7 }); p.ball(s * .48, 4.24, .62, .12, '#ffb3c4', { seg: 6, sz: .4 }); bar(p, V3(s * .9, 3.2, 0), V3(s * 1.75, 3.85, .1), .07, .05, '#8a5a34'); p.ball(s * 1.8, 3.92, .1, .2, '#4db8f0', { seg: 7 }); } p.cone(0, 4.34, .74, .13, .6, '#ff9f43', { seg: 7, rx: PI / 2 }); for (let i = -2; i < 3; i++) p.ball(i * .12, 4.05 + i * i * .022, .76, .045, INK, { seg: 4 }); p.cyl(0, 4.95, 0, .78, .1, '#3a4f9c', { seg: 14 }); p.cyl(0, 5, 0, .52, .72, '#3a4f9c', { seg: 12 }); p.cyl(0, 5.04, 0, .54, .18, RED, { seg: 12 }); }, -.2);
      gift(10.9, -10.3, .9, '#ffd23f', '#ff5d6c', .3); gift(7.1, -10.2, 1, '#ff8fc0', '#fffaf0', -.3);
      // chồng hộp quà; gậy kẹo
      stand(-9, -3.4, 1.05, () => { gift(-.5, 0, 1.15, '#7ed957', '#fffaf0', .15); gift(.75, .25, .95, '#ff5d6c', GOLD, -.3); gift(.02, .05, .9, '#4db8f0', '#fffaf0', .5, 1); });
      stand(9, -3.4, .9, () => { for (const s of [-1, 1]) at(0, .1, s * .12, 0, () => { let a = V3(-s * .8, 0, 0); for (let i = 1; i <= 15; i++) { const u = i / 15, t = (u - .68) / .32 * PI, b = u < .68 ? V3(-s * .8 + s * u / .68 * 1.35, u / .68 * 2.35, 0) : V3(s * (.95 - cos(t) * .4), 2.35 + sin(t) * .48 - (t / PI) * .1, 0); bar(p, a, b, .17, .17, i % 2 ? '#ff4557' : '#ffffff', 7); a = b; } }); bow(0, 1.42, .38, 1.15, '#35b56a'); gift(-.05, .75, .6, '#ffd23f', '#ff5d6c', .2); });
      stand(-14.4, 13, .7, () => pine(.42, 34)); stand(14.6, -1.2, .75, () => { gift(-.2, 0, 1, '#ff5d6c', '#fffaf0', .3); gift(0, 0, .7, '#ffd23f', '#4db8f0', -.2, .86); });
      lamps(() => { for (let i = 0; i < 5; i++) p.cyl(0, .35 + i * .62, 0, .175, .31, i % 2 ? '#ffffff' : '#ff4557', { seg: 6, flat: 1, open: true }); p.ring(0, 3.35, .2, .44, .15, '#2f9e55', { seg: 9 }); noNho(0, 3.02, .38, .68, '#ff4557'); for (let i = 0; i < 6; i++) dot(cos(i * 1.047 + .5) * .44, 3.35 + sin(i * 1.047 + .5) * .44, .38, .2, 0, ['#ffe27a', '#ff6b7a', '#8fe8ff'][i % 3]); p.ball(0, 4.46, 0, .33, '#ffffff', { seg: 6, sy: .5 }); });
      strings(26, 14, (i, x, y, z) => dot(x, y - .12, z, .34, 0, ['#ff5d6c', '#ffd23f', '#4dc4ff', '#7ee05a', '#ff9f43'][i % 5]));
      rim(26, (x, z, i) => { p.cyl(x, .02 + i * .0022, z, ran(.7, 1.7), .02, '#ffffff', { seg: 11, flat: 1 }); }); p.cyl(-9, .02, -12.2, 3.9, .07, '#ffffff', { seg: 22, flat: 1 }); p.cyl(9, .02, -11.5, 3.2, .07, '#ffffff', { seg: 20, flat: 1 });
      fall(260, 3, .17, ['#ffffff']);
    },
    tet() {
      // cành đào, cành mai: rẽ nhánh ngẫu nhiên nhưng năm nào cũng giống nhau; hoa là các chấm
      const cay = (x, cols, sd) => stand(x, -12.9, 1.5, () => {
        seed = sd; p.cyl(0, 0, 0, .95, 1.35, '#d8344a', { r2: 1.35, seg: 16 }); p.cyl(0, 1.2, 0, 1.45, .22, GOLD, { seg: 16 }); p.cyl(0, .5, 0, 1.13, .16, GOLD, { seg: 16, r2: 1.18 }); p.cyl(0, 1.3, 0, 1.25, .14, '#7a5236', { seg: 14 }); const tips = [];
        const go = (a, dir, L, r, k) => { const b = a.clone().addScaledVector(dir, L); bar(p, a, b, r, r * .68, k < 2 ? '#7a4f38' : '#8f6248', k < 2 ? 7 : k < 3 ? 5 : 4); if (k >= 2) for (let i = 0; i < (k > 3 ? 4 : 3); i++) { const v = a.clone().lerp(b, ran(.25, 1.08)); dot(v.x + ran(-.16, .16), v.y + ran(-.12, .16), v.z + ran(-.16, .16), ran(.36, .56), 2, cols[Math.floor(rnd() * cols.length)]); } if (k === 3) tips.push(b); if (k > 3) return;
          const n = k ? 2 + (rnd() < .45 ? 1 : 0) : 4, t0 = ran(0, 6); for (let i = 0; i < n; i++) { const t = t0 + i * 2 * PI / n + ran(-.4, .4), w = k ? ran(.45, .85) : ran(.5, .75), d = dir.clone().multiplyScalar(cos(w)).add(V3(cos(t), ran(-.05, .25), sin(t) * .85).multiplyScalar(sin(w))).normalize(); if (d.y < .12) d.y = .12; go(b, d.normalize(), L * ran(.68, .86), r * .64, k + 1); } };
        go(V3(0, 1.35, 0), V3(sd % 2 ? .12 : -.1, 1, 0).normalize(), 1.5, .28, 0); for (const [y, t] of [[2.05, .5], [2.4, 2.7], [2.5, 4.4]]) go(V3((sd % 2 ? .12 : -.1) * (y - 1.35), y, 0), V3(cos(t), .62, sin(t) * .8).normalize(), 1.05, .13, 1);
        tips.sort((a, b) => b.z - a.z); let n = 0; const got = []; for (const t of tips) { if (n >= 10 || t.y < 2.9 || got.some(o => o.distanceTo(t) < .75)) continue; n++; got.push(t); hang(t.x, t.y, t.z, () => { bar(p, V3(0, 0, 0), V3(0, -.12, 0), .015, .015, GOLD, 3); lixi(.8); }, .16, ran(-.4, .4)); }
      });
      cay(-9, ['#ff8fb4', '#ffa9c6', '#ff6f9c', '#ffc3d8'], 41); cay(9, ['#ffd21f', '#ffdf4d', '#ffc400'], 98); seed = 5;
      // ba bao lì xì khổng lồ; cây quất
      stand(-9, -3.4, 1.05, () => { for (const [x, z, r, s] of [[-.62, -.2, .28, 1.9], [.66, -.15, -.3, 1.75], [.02, .35, .02, 2.05]]) at(x, 1.02 * s, z, r * .5, () => lixi(s)); for (const [x, z] of [[-.95, .75], [-.6, 1], [.9, .85], [.55, 1.05]]) p.cyl(x, 0, z, .24, .1, GOLD, { seg: 10 }); });
      stand(9, -3.4, .95, () => { p.cyl(0, 0, 0, .6, .85, '#3f7fd0', { r2: .85, seg: 14 }); p.cyl(0, .74, 0, .92, .14, '#fffaf0', { seg: 14 }); p.cyl(0, .8, 0, .1, .6, '#8a5a34', { seg: 6 }); p.ball(0, 1.75, 0, .98, '#2f9a4a', { seg: 11, top: '#58bf5a' }); p.ball(0, 2.6, 0, .68, '#3aa652', { seg: 10, top: '#66c860' }); for (let i = 0; i < 46; i++) { const t = i * 2.4, u = i / 46, y = u < .62 ? 1.05 + u * 2 : 2.3 + (u - .62) * 2.2, r = u < .62 ? Math.sqrt(Math.max(.05, .98 ** 2 - (y - 1.75) ** 2)) : Math.sqrt(Math.max(.02, .68 ** 2 - (y - 2.6) ** 2)); dot(cos(t) * (r + .03), y, sin(t) * (r + .03), .3, 1, i % 4 ? '#ff9a1f' : '#ffb63d'); } bow(0, .5, .74, .75, RED); });
      // bánh chưng, dưa hấu; trống hội
      stand(-14.4, 13, .8, () => { const banh = (x, y, z, r) => at(x, y, z, r, () => { p.box(0, 0, 0, .92, .46, .92, '#3f8f45', { top: '#62b35a' }); for (const k of [-.2, .2]) { p.box(k, -.01, 0, .05, .485, .95, '#fff0c2', { flat: 1 }); p.box(0, -.01, k, .95, .485, .05, '#fff0c2', { flat: 1 }); } }); banh(-.45, 0, 0, .1); banh(-.42, .47, .02, .35); p.ball(.55, .5, .15, .52, '#2f8a43', { seg: 11, sy: .92 }); for (let i = 0; i < 4; i++) p.ring(.55, .5, .15, .5, .035, '#7fd06a', { ry: i * PI / 4, seg: 12 }); p.box(.55, .72, .6, .34, .34, .03, RED, { rz: .785, rx: -.5 }); });
      stand(14.6, -1.2, .8, () => { for (const s of [-1, 1]) { p.box(s * .5, 0, 0, .14, .8, .8, '#8a4a2a'); } p.cyl(0, .55, 0, .62, .5, RED, { r2: .78, seg: 14 }); p.cyl(0, 1.05, 0, .78, .5, RED, { r2: .62, seg: 14 }); p.cyl(0, 1.5, 0, .64, .1, '#fff0cf', { seg: 14 }); p.ring(0, 1.52, 0, .63, .06, GOLD, { rx: PI / 2, seg: 14 }); for (const s of [-1, 1]) { bar(p, V3(s * .32, 1.68, .3), V3(-s * .25, 1.68, -.35), .05, .05, '#e2b27a', 5); p.ball(-s * .25, 1.68, -.35, .1, RED, { seg: 6 }); } });
      lamps(i => { p.box(0, 3.3, 0, 1.5, .1, .1, '#8a4a2a'); for (const s of [-1, 1]) hang(s * .62, 3.3, 0, () => lantern(.78, '#ea1f35'), .12); for (let k = 0; k < 9; k++) dot(cos(k * 2.4) * .28, 3.35 + (k % 3) * .2, sin(k * 2.4) * .2 + .16, .4, 2, i % 2 ? '#ffd21f' : '#ff8fb4'); });
      strings(11, 5, (i, x, y, z, ry) => hang(x, y, z, () => (i % 2 ? lixi(.86) : lantern(1.05, '#ea1f35')), .13, ry), '#a8283a');
      seed = 11; rim(54, (x, z, i) => dot(x, .1, z, .26, 2, i % 2 ? '#ff9dbe' : '#ffd84a')); for (let i = 0; i < 34; i++) { const a = i * 2.4, r = ran(1.5, 3.4), s = i % 2 ? 1 : -1; dot(s * 9 + cos(a) * r, .1, -12.9 + sin(a) * r * .9, .26, 2, s > 0 ? '#ffd84a' : '#ff9dbe'); }
      fall(90, 4, .24, ['#ff9dbe', '#ffd84a', '#ffc3d8']);
    },
    trungthu() {
      // trăng tròn thật to ngủ trên mây, thỏ ngồi trên cao
      stand(-9, -12.9, 2, () => { dot(0, 3.9, 0, 9.6, 8, '#ffe9a0'); q.ball(0, 3.9, 0, 3, '#ffe28a', { seg: 26, sz: .8, top: '#fff7cf', flat: 1 }); for (const [x, y, r] of [[-1.65, 5.2, .42], [1.75, 4.9, .3], [1.95, 3, .4], [-1.95, 2.75, .3], [-.5, 6, .26]]) q.ball(x, y, Math.sqrt(Math.max(0, 9 - x * x - (y - 3.9) ** 2)) * .8 - .03, r, '#f7cf6a', { seg: 9, sz: .25, flat: 1 }); for (const s of [-1, 1]) { let a = null; for (let i = 0; i < 6; i++) { const t = PI * (.15 + .7 * i / 5), b = V3(s * .95 + cos(t) * .36, 4.15 - sin(t) * .3, 2.28); if (a) bar(q, a, b, .065, .065, '#8a5a34', 5); a = b; } q.ball(s * 1.5, 3.5, 2.03, .34, '#ffab8a', { seg: 9, sz: .3, sy: .7, flat: 1 }); } let a = null; for (let i = 0; i < 7; i++) { const t = PI * (.15 + .7 * i / 6), b = V3(cos(t) * .5, 3.62 - sin(t) * .36, 2.41); if (a) bar(q, a, b, .07, .07, '#8a5a34', 5); a = b; }
        for (const [x, y, z, r] of [[-1.9, .6, .7, 1.05], [-.6, .5, 1.3, 1.1], [.8, .55, 1.2, 1.15], [2.1, .55, .6, 1], [-2.9, .4, .2, .75], [3, .4, .1, .7]]) p.ball(x, y, z, r, '#dbe9ff', { seg: 9, sy: .72, top: '#ffffff' });
        at(1.5, 6.32, .3, -.3, () => { p.ball(0, .42, 0, .46, '#ffffff', { seg: 9 }); p.ball(0, 1.02, .08, .36, '#ffffff', { seg: 10 }); for (const s of [-1, 1]) { p.ball(s * .15, 1.55, 0, .11, '#ffffff', { seg: 7, sy: 3, rz: -s * .15 }); p.ball(s * .15, 1.55, .06, .06, '#ffb3c4', { seg: 5, sy: 3.4, rz: -s * .15 }); p.ball(s * .14, 1.08, .4, .05, INK, { seg: 5 }); p.ball(s * .22, .1, .3, .16, '#ffffff', { seg: 6, sz: 1.5 }); } p.ball(0, .98, .43, .04, '#ff8fab', { seg: 5 }); }); });
      // đèn ông sao khổng lồ
      const sao = (r, c, c2, n = 24) => { q.raw(starG(), 0, 0, 0, r, r, r * .9, c, { top: c2 }); p.ring(0, 0, 0, r * 1.06, r * .045, '#35b56a', { seg: n }); q.ball(0, 0, r * .13, r * .24, '#fff3a8', { seg: n / 3 + 1, sz: .3, flat: 1 }); for (let i = 0; i < 5; i++) { const a = PI / 2 + i * 2 * PI / 5; dot(cos(a) * r * 1.06, sin(a) * r * 1.06, .08, r * .2, 0, ['#ffe27a', '#8fe8ff', '#ff8fc0'][i % 3]); } };
      const tua = (x, y, s, c) => hang(x, y, 0, () => { p.ball(0, 0, 0, .13 * s, GOLD, { seg: 5 }); p.cone(0, -.95 * s, 0, .17 * s, .9 * s, c, { seg: 5 }); }, .16);
      stand(9, -11.7, 1.3, () => { p.cyl(0, 0, 0, 1.25, .35, '#fffaf0', { seg: 16 }); p.cyl(0, .35, 0, .14, 2.3, '#c98a4b', { seg: 7 }); at(0, 4.5, 0, 0, () => { sao(2, '#ff3f52', '#ff7a4d'); for (const s of [-1, 1]) tua(s * 1.25, -1.75, 1.1, s > 0 ? '#ffd23f' : '#4dc4ff'); }); bow(0, 2.1, .2, .9, '#ffd23f'); });
      // đèn cá chép; mâm bánh nướng, bưởi
      stand(-9, -3.4, .9, () => { p.cyl(0, 0, 0, .75, .25, '#fffaf0', { seg: 12 }); p.cyl(0, .25, 0, .08, 1.7, '#c98a4b', { seg: 6 }); at(0, 2.45, 0, 0, () => { q.ball(.1, 0, 0, 1.05, '#ff7a3d', { seg: 12, sy: .62, sz: .5, top: '#ffb04d' }); for (let i = 0; i < 3; i++) p.ring(-.35 + i * .33, 0, 0, .56 - Math.abs(i - 1.3) * .06, .035, GOLD, { ry: PI / 2, seg: 12 }); for (const s of [-1, 1]) { q.ball(1.15, s * .34, 0, .5, '#ff4f5e', { seg: 7, sy: .5, sz: .16, rz: s * .7, flat: 1 }); q.ball(-.62, .16, s * .4, .15, '#ffffff', { seg: 7, flat: 1 }); p.ball(-.66, .17, s * .52, .075, INK, { seg: 6 }); q.ball(.15, -.18, s * .52, .32, '#ffd23f', { seg: 7, sy: .55, sz: .2, rz: -.4, flat: 1 }); } q.ball(.1, .62, 0, .5, '#ff4f5e', { seg: 7, sy: .5, sz: .14, flat: 1 }); q.ball(-.96, -.08, 0, .13, '#ff4f5e', { seg: 6, flat: 1 }); for (const s of [-.4, .4]) hang(s, -.62, 0, () => p.cone(0, -.6, 0, .1, .55, GOLD, { seg: 5 }), .2); }); });
      stand(9, -3.4, 1, () => { p.cyl(0, 0, 0, .22, .8, '#a8623a', { seg: 8 }); p.cyl(0, 0, 0, .6, .14, '#a8623a', { seg: 10 }); p.cyl(0, .8, 0, 1.2, .14, '#ff7a6b', { seg: 18 }); p.cyl(0, .9, 0, .98, .08, '#fffaf0', { seg: 18 }); for (const [x, z, y] of [[-.5, .3, .98], [.1, .55, .98], [.62, .25, .98], [-.1, .1, 1.26]]) { p.cyl(x, y, z, .28, .26, '#c9782e', { seg: 9, top: '#eeb35a' }); for (let i = 0; i < 4; i++) p.ball(x + cos(i * 1.57) * .13, y + .27, z + sin(i * 1.57) * .13, .07, '#a85a1f', { seg: 4 }); } p.ball(.25, 1.36, -.4, .42, '#8fd04a', { seg: 10, top: '#c9ea6a' }); p.ball(-.5, 1.24, -.4, .3, '#ff9f43', { seg: 8 }); p.ball(.3, 1.8, -.4, .13, '#3a9a45', { seg: 5, sy: .4, sz: 1.6 }); });
      // đèn thỏ
      const tho = c => { p.cyl(0, 0, 0, .55, .16, c, { seg: 12 }); q.ball(0, .72, 0, .55, '#fff3d6', { seg: 10, top: '#ffffff', flat: 1 }); q.ball(0, 1.42, .1, .4, '#fff3d6', { seg: 10, top: '#ffffff', flat: 1 }); for (const s of [-1, 1]) { q.ball(s * .18, 2.02, .05, .13, '#ffffff', { seg: 7, sy: 2.8, rz: -s * .16, flat: 1 }); q.ball(s * .18, 2.02, .12, .07, '#ffa3ba', { seg: 5, sy: 3, rz: -s * .16, flat: 1 }); p.ball(s * .16, 1.48, .47, .055, INK, { seg: 6 }); q.ball(s * .26, 1.34, .42, .08, '#ffb3c4', { seg: 5, sz: .4, flat: 1 }); } p.ball(0, 1.36, .5, .05, '#ff6f91', { seg: 5 }); p.ring(0, 1.08, .04, .36, .06, c, { rx: PI / 2, seg: 12 }); };
      stand(-14.4, 13, .65, () => tho('#ff5d6c')); stand(14.6, -1.2, .65, () => tho('#4db8f0'));
      lamps(i => at(0, 3.3, .3, 0, () => { sao(.6, ['#ff4557', '#ffb42e', '#ff6fa5', '#3fbf6a', '#3f9fe8'][i % 5], '#ffd23f', 12); tua(0, -.62, .62, '#ffd23f'); }));
      const MAU = [['#f5303f', '#ff7a5c'], ['#ff9f1f', '#ffd65c'], ['#2fb35c', '#8fe37a'], ['#2f93ea', '#8fd6ff'], ['#ff5c9e', '#ffb0d0'], ['#8f5fe6', '#cdb0ff']];
      strings(9, 5, (i, x, y, z, ry) => hang(x, y, z, () => { const [c, sg] = MAU[i % 6]; if (i % 3 === 1) { q.cyl(0, -1.1, 0, .33, .86, c, { seg: 9, open: true, top: sg }); for (const k of [-1.14, -.28]) p.cyl(0, k, 0, .37, .1, GOLD, { seg: 8 }); p.cone(0, -1.6, 0, .1, .46, GOLD, { seg: 5 }); bar(p, V3(0, 0, 0), V3(0, -.2, 0), .02, .02, INK, 3); } else lantern(1.05, c, sg); }, .12, ry));
      for (let i = 0; i < 40; i++) dot(ran(-16, 16), ran(1, 4.2), i % 2 ? ran(-16, -1) : ran(0, 14), .3, 7, i % 3 ? '#ffe68a' : '#ffc46b');
    },
    thieunhi() {
      stand(-9, -12.9, 1.9, () => { p.box(0, 0, 0, 3, 2, 2.6, '#ff6f91', { top: '#ff8fab' }); p.box(0, 0, 0, .5, 2.03, 2.65, '#ffe14d', { flat: 1 }); p.box(0, 0, 0, 3.05, 2.03, .5, '#ffe14d', { flat: 1 }); at(-2, 1.05, .2, 0, () => p.box(0, 0, 0, .35, 2.9, 2.8, '#ffe14d', { rz: .32 })); bow(0, 1.35, 1.42, 1.5, '#ffffff'); }); bunch(-9, 1.9, -12.9, 4.3, .72, 9);
      // chong chóng khổng lồ quay thật (lượt vẽ riêng)
      stand(9, -12.2, 1, () => { p.cyl(0, 0, 0, 1.15, .4, '#fffaf0', { seg: 16 }); p.cyl(0, .4, 0, .17, 4.4, '#ff7a6b', { seg: 8, r2: .14 }); for (let i = 0; i < 4; i++) p.cyl(0, .8 + i, 0, .2, .32, '#fffaf0', { seg: 8 }); });
      const s = new C.Paint(); for (let i = 0; i < 8; i++) { const a = i * PI / 4; s.ball(cos(a) * 1.2, sin(a) * 1.2, 0, 1.12, VUI[i % 7], { seg: 9, sy: .48, sz: .24, rz: a + .4 }); } s.ball(0, 0, .22, .42, '#fffaf0', { seg: 10 }); s.ball(0, 0, .55, .2, '#ffd23f', { seg: 8 }); spin = new T.Mesh(s.mesh().children[0].geometry, C.mat()); spin.position.set(9, 4.7, -11.8);
      // gấu bông; tháp khối gỗ và vịt con
      stand(-9, -3.4, .95, () => { const b = '#c98a54', l = '#f3d3a4'; p.ball(0, .85, 0, .85, b, { seg: 11 }); p.ball(0, .85, .4, .56, l, { seg: 9, sz: .85 }); p.ball(0, 2.05, .05, .68, b, { seg: 11 }); p.ball(0, 1.9, .58, .28, l, { seg: 8, sy: .8 }); p.ball(0, 2, .84, .09, INK, { seg: 6 }); for (const k of [-1, 1]) { p.ball(k * .5, 2.6, 0, .24, b, { seg: 8, sz: .6 }); p.ball(k * .26, 2.18, .61, .08, INK, { seg: 6 }); p.ball(k * .55, .32, .75, .34, b, { seg: 8, sz: 1.2 }); p.ball(k * .55, .34, 1.13, .2, l, { seg: 7, sz: .4 }); p.ball(k * .86, 1.15, .3, .26, b, { seg: 7, sy: 1.6, rz: k * .6 }); } bow(0, 1.42, .72, .7, RED); });
      stand(9, -3.4, 1, () => { const kh = (x, y, z, s, c, r) => at(x, y, z, r, () => { p.box(0, 0, 0, s, s, s, c); p.box(0, s * .14, s * .5, s * .72, s * .72, .04, '#fffaf0', { flat: 1 }); p.ball(0, s * .5, s * .53, s * .2, c, { seg: 8, sz: .2, flat: 1 }); }); kh(-.58, 0, 0, 1.05, '#ff5d6c', .1); kh(.58, 0, .05, 1.05, '#4db8f0', -.12); kh(0, 1.05, 0, 1, '#ffd23f', .2); at(0, 2.05, 0, .3, () => { p.ball(0, .36, 0, .44, '#ffe14d', { seg: 9, sy: .75 }); p.ball(0, .86, .16, .29, '#ffe14d', { seg: 9 }); p.ball(0, .82, .45, .12, '#ff8a3d', { seg: 6, sy: .45 }); for (const k of [-1, 1]) p.ball(k * .12, .94, .4, .045, INK, { seg: 5 }); }); });
      const keo = (x, z, c, c2, h) => { p.cyl(x, 0, z, .07, h, '#fffaf0', { seg: 6 }); p.cyl(x, h + .4, z, .5, .2, c, { rx: PI / 2, seg: 16 }); at(x, h + .4, z + .1, 0, () => { let a = null; for (let i = 0; i < 15; i++) { const t = i * .75, b = V3(cos(t) * .031 * i, sin(t) * .031 * i, .1); if (a) bar(p, a, b, .05, .05, c2, 4); a = b; } }); };
      stand(-14.4, 13, .7, () => { keo(-.45, 0, '#ff6f91', '#ffffff', 1.5); keo(.4, .25, '#4db8f0', '#ffffff', 1.05); keo(.1, -.45, '#ffb42e', '#ffffff', 2.1); });
      stand(14.6, -1.2, .7, () => { p.ball(0, .75, 0, .75, '#fffaf0', { seg: 12 }); for (let i = 0; i < 3; i++) p.ring(0, .75, 0, .68, .13, ['#ff5d6c', '#4db8f0', '#ffd23f'][i], { ry: i * PI / 3, seg: 16 }); });
      lamps(i => bunch(0, 2.6, .15, 1.75, .34, 3 + (i % 2))); flags();
      rim(30, (x, z, i) => { const c = VUI[i % 7]; if (i % 2) { p.cyl(x, .03, z, .22, .03, '#fffaf0', { seg: 7, flat: 1 }); for (let k = 0; k < 5; k++) p.cyl(x + cos(k * 1.257) * .34, .02, z + sin(k * 1.257) * .34, .2, .03, c, { seg: 6, flat: 1 }); } else p.cyl(x, .02, z, .3, .03, c, { seg: 9, flat: 1 }); });   // hoa phấn vẽ trên sân
      fall(80, 5, .3, VUI);
    },
    sinhnhat() {
      // bánh kem ba tầng, trên bánh là cả thành phố tí hon
      stand(-9, -12.9, 2.3, () => { p.cyl(0, 0, 0, 2.75, .22, '#fffaf0', { seg: 24 }); [[2.3, .22, 1.45, '#ff9fc0', '#ffffff'], [1.65, 1.67, 1.25, '#fff3d6', '#ff7fa8'], [1.02, 2.92, 1.1, '#8fd9ff', '#ffffff']].forEach(([r, y, h, c, k], j) => { p.cyl(0, y, 0, r, h, c, { seg: 24 }); p.cyl(0, y + h - .1, 0, r + .07, .16, k, { seg: 24 }); const n = 15 - j * 4; for (let i = 0; i < n; i++) { const a = i / n * 2 * PI; p.ball(cos(a) * (r + .03), y + h - .22 - (i % 2) * .13, sin(a) * (r + .03), .2, k, { seg: 6, sy: 1.35 }); dot(cos(a) * (r + .08), y + .22, sin(a) * (r + .08), .3, 1, VUI[(i + j) % 7]); } });
        const nha = (a, r, y, w, h, c, m) => at(sin(a) * r, y, cos(a) * r, a, () => { p.box(0, 0, 0, w, h, w, c); p.roof(0, h, 0, w * 1.25, w * .6, w * 1.2, m); p.box(0, h * .3, w / 2, w * .36, h * .34, .04, '#8fd9ff', { flat: 1 }); }); nha(-.75, 1.95, 1.7, .46, .6, '#ffd23f', '#ff5d6c'); nha(-.2, 2, 1.7, .4, .85, '#7ed957', '#4b7fd0'); nha(.35, 1.98, 1.7, .48, .55, '#ff9f43', '#7a5236'); nha(.9, 1.95, 1.7, .4, .8, '#b48cff', '#ffd23f'); nha(-.4, 1.34, 2.95, .34, .5, '#ff8fc0', '#4b7fd0'); nha(.35, 1.34, 2.95, .34, .62, '#ffffff', '#ff5d6c');
        for (let i = 0; i < 5; i++) { const a = i * 1.257 + .3, x = cos(a) * .62, z = sin(a) * .62; p.cyl(x, 4.02, z, .09, .85, VUI[i], { seg: 7 }); for (const y of [4.2, 4.5]) p.cyl(x, y, z, .1, .1, '#ffffff', { seg: 7, flat: 1 }); dot(x, 5.08, z, .34, 6, '#ffb84d'); } });
      stand(9, -12.9, 1.5, () => { gift(0, 0, 2.3, '#4db8f0', '#ffe14d', .25); gift(-1.7, .9, 1.1, '#ff6f91', '#ffffff', -.2); gift(1.6, 1, 1, '#7ed957', '#ff5d6c', .3); }); bunch(9, 2, -12.9, 4.2, .72, 9);
      // bánh nhỏ có nến; chồng quà
      stand(-9, -3.4, .95, () => { gift(-.5, 0, 1.15, '#ffd23f', '#ff5d6c', .15); gift(.75, .25, .95, '#b48cff', '#ffffff', -.3); gift(.02, .05, .9, '#ff8fc0', '#4db8f0', .5, 1); });
      stand(9, -3.4, .95, () => { p.cyl(0, 0, 0, .7, 1, '#ff7fa8', { r2: .98, seg: 16 }); for (let i = 0; i < 8; i++) { const a = i * PI / 4; bar(p, V3(cos(a) * .71, .02, sin(a) * .71), V3(cos(a) * .99, .98, sin(a) * .99), .06, .07, '#ffffff', 4); } p.ball(0, 1.15, 0, 1.05, '#fff6e4', { seg: 13, sy: .5 }); p.ball(0, 1.55, 0, .76, '#fff6e4', { seg: 12, sy: .55 }); p.ball(0, 1.92, 0, .46, '#ffffff', { seg: 10, sy: .7 }); for (let i = 0; i < 22; i++) { const a = i * 2.4, r = .98 - i * .026; dot(cos(a) * r, 1.42 + i * .029, sin(a) * r, .2, 1, VUI[i % 7]); } p.cyl(0, 2.15, 0, .09, .75, '#4db8f0', { seg: 7 }); dot(0, 3.1, 0, .36, 6, '#ffb84d'); });
      const mu = (c, k) => { p.cone(0, 0, 0, .75, 1.9, c, { seg: 14 }); for (let i = 0; i < 14; i++) { const u = .1 + i / 17; dot(cos(i * 2.4) * .76 * (1 - u), 1.9 * u, sin(i * 2.4) * .76 * (1 - u), .26, 1, k); } p.ball(0, 1.95, 0, .26, '#ffffff', { seg: 8 }); };
      stand(-14.4, 13, .7, () => mu('#ff5d6c', '#ffe14d')); stand(14.6, -1.2, .7, () => mu('#4db8f0', '#ffffff'));
      lamps(i => bunch(0, 2.6, .15, 1.75, .34, 3 + (i % 2))); flags(); rim(60, (x, z, i) => p.box(x, .02, z, .26, .03, .14, VUI[i % 7], { ry: i, flat: 1 })); fall(130, 5, .3, VUI);
    },
  };

  // ---------- nhường chỗ: nhiều nhiệm vụ đặt đồ ở hai bên đài phun nước (tượng, hộp đèn, xe), nên lúc bé làm nhiệm vụ hai món vừa ở (±9, -3.4) thu nhỏ lại và thôi chắn đường
  let viec = 0, lan = 0; const start0 = C.start; C.start = async (...a) => { const k = (viec = ++lan); try { return await start0(...a); } finally { if (viec === k) viec = 0; } };
  const chan = on => { let doi = false; for (const w of walls) if (w.giua && w.off === on) { w.off = !on; doi = true; } if (doi) C.unbake(); };
  const vuong = () => { const P = C.player, B = C.pal; for (const w of walls) if (w.giua && (hyp(P.x - w.x, P.z - w.z) < w.r + (P.car ? 2.6 : 1.3) || hyp(B.x - w.x, B.z - w.z) < w.r + 1)) return true; return false; };
  function nhuong(dt) {
    const c = U.uCo.value; if (viec && C.busy) { if (c > 0) { chan(false); U.uCo.value = Math.max(0, c - dt * 2.5); } }
    else if (c < 1 && (c > 0 || !vuong())) { chan(true); U.uCo.value = Math.min(1, c + dt * 2); }
  }

  // ---------- dựng và dọn
  function clear() {
    if (grp) { C.scene.remove(grp); grp.traverse(o => { if (o.geometry) o.geometry.dispose(); }); } grp = spin = null; items = []; if (walls.length) { const bo = new Set(walls), con = L => { for (let i = L.length; i--;) if (bo.has(L[i])) L.splice(i, 1); }; walls.forEach(w => { w.off = true; }); con(C.W.solids); C.W.hash.forEach(con); C.unbake(); } walls = [];
  }
  function build(id) {
    if (id === now_) return; clear(); now_ = id; O = C.blocks.plaza; if (!id || !O) return; if (!mats) kit();
    p = nhe(new C.Paint()); q = nhe(new C.Paint()); D = { P: [], K: [], C: [], L: [] }; cur = [0, 0, 0, 0]; R0 = [[], []]; seed = 7; LE[id](); U.uCo.value = 1;
    grp = new T.Group(); grp.position.set(O.x, .14, O.z);
    [p, q].forEach((k, j) => {
      const n = k.P.length / 3; if (!n) return; const a = new Float32Array(n * 4); for (const [s, e, v] of R0[j].reverse()) for (let i = s; i < e; i++) a.set(v, i * 4);   // khối trong ghi trước nên đi ngược để khối trong thắng
      const g = k.mesh().children[0].geometry; g.setAttribute('lac', new T.BufferAttribute(a, 4)); grp.add(new T.Mesh(g, mats[j]));
    });
    if (D.P.length) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(D.P, 3)); g.setAttribute('aK', new T.Float32BufferAttribute(D.K, 4)); g.setAttribute('aC', new T.Float32BufferAttribute(D.C, 3)); g.setAttribute('lac', new T.Float32BufferAttribute(D.L, 4)); const m = new T.Points(g, mats[2]); m.renderOrder = 4; grp.add(m); }
    if (spin) grp.add(spin); grp.children.forEach(o => { if (o !== spin) { o.matrixAutoUpdate = false; } }); C.scene.add(grp); C.unbake(); p = q = D = R0 = null;
  }
  const pick = () => (forced == null ? of() : forced);
  const L = C.lehoi = { get id() { return now_ || ''; }, of, IDS, TET, RAM, set(id) { forced = id == null ? null : IDS.includes(id) ? id : ''; if (T) { build(pick()); C.pushOut(C.player, .7); greet(); } } };
  const greet = () => { hello = now_ ? 1 : 0; quietAt = 0; document.dispatchEvent(new CustomEvent('city:lehoi', { detail: { id: now_ || '' } })); };
  // mỗi bé, mỗi mùa lễ chỉ nghe câu chào một lần
  const key = () => now_ + new Date().getFullYear(), heard = () => { const s = G.LS.get('city_lehoi', null); return !!s && typeof s === 'object' && s.nghe === key(); };

  C.sys({
    id: 'lehoi',
    init() { T = window.THREE; build(pick()); },
    open() { const old = now_; build(pick()); if (old !== now_) C.pushOut(C.player, .7); if (grp) grp.visible = true; greet(); },
    close() { hello = 0; if (grp) grp.visible = false; },
    tick(now, dt) {
      if (!grp) return; nhuong(dt); const P = C.player, x = P.x - O.x, z = P.z - O.z, far = hyp(x, z), on = !C.in && far < 120; grp.visible = on; if (!on) return;
      U.uT.value = now; U.uFall.value += ((C.busy ? 0 : 1) - U.uFall.value) * Math.min(1, dt * 1.5); U.uPx.value = C.R3.domElement.height * C.cam.projectionMatrix.elements[5] * .5; const f = C.scene.fog, h = C.lights.hemi; U.uFog.value.set(f.near, f.far);
      const k = Math.min(1, .25 + .75 * h.intensity / C.DAY.hemiI); U.uL.value.copy(h.color).multiplyScalar(k); U.uN.value = typeof C.night === 'function' ? C.night() : Math.max(0, Math.min(1, (C.DAY.hemiI - h.intensity) / .5)); if (spin) spin.rotation.z = -now * 1.1;
      if (C.busy || far > 34) return;
      for (let i = 0; i < items.length; i++) {
        const a = items[i], d = hyp(x - a.x, z - a.z) - a.r; if (d > 2.6) a.on = false; else if (d < 1.35 && !a.on && !P.car) { a.on = true; U.uHit.value.set(a.x, a.z, now, 0); const n = NHAC[now_], s = G.isSpeaking && G.isSpeaking() ? .03 : .1; if (G.BK && G.BK.note) for (let j = 0; j < 4; j++) setTimeout(() => { if (C.on && !C.in) G.BK.note(n[(j + i) % 4], .4, 'sine', s); }, j * 110); }
      }
      if (hello && !P.frozen && far < 26) { if (G.isSpeaking && G.isSpeaking()) quietAt = now; else if (!quietAt) quietAt = now + 2; else if (now - quietAt > 1.6) { hello = 0; if (!heard()) { G.LS.set('city_lehoi', { nghe: key() }); const s = LOI[now_][G.KID === 'bean' ? 1 : 0]; if (C.log) C.log([s]); if (!C.quiet) G.say(s); } } }
    },
    lines: (h, s, kid) => Object.values(LOI).flatMap(l => (kid === 'bean' ? [l[1]] : kid === 'bum' ? [l[0]] : l)),
  });
  void L;
})();


// ===== Mạch truyện chính của Bean: Sổ Hình Dán của Mina. Giúp ai thì được hình dán của người đó, đủ bốn hình một trang là cả phố có bất ngờ =====
// Sổ có 6 trang x 4 hình (SO). Hình dán là ảnh chụp chính nhân vật trong phố, tự làm lúc cần, không có tệp ảnh nào.
// Khung hỏi C.chinhBe() để biết nhiệm vụ nên làm tiếp. Phần khác dùng: C.mina = { doc, choi, phim, hinhCua }.
// Lưu city_mina { phim: đã xem phim mở đầu, co: [hình đã dán], cho: [hình vừa được, đợi phim dán] }. Chỉ Bean có truyện này.
(function () {
  const G = window.G, C = G.CITY, W = C.W, P = C.player, PI = Math.PI, sin = Math.sin, cos = Math.cos, hyp = Math.hypot, EN = C.EN, KEY = 'city_mina', INK = '#2b2140', TIM = '#a274ea', TIM2 = '#7d50c8';
  const vit = ['vitcon1', 'vitcon2', 'vitcon3'], gau = ['gaungu1', 'gaungu2', 'gaungu3', 'gaungu4'];
  // nền: màu trang; hinh: [id nhân vật giao việc, tên tiếng Anh]. Hai bạn trong truyện nhiều chặng có hình riêng: chip (vịt con), gau (Gấu Mật)
  const SO = [
    { nen: '#ffe3ec', dam: '#ff8fb3', hinh: [['nbakery', 'a pig'], ['nmarket', 'a cat'], ['npark', 'a duck'], ['nhome', 'Grandma']], vui: 'bong' },
    { nen: '#fff3c9', dam: '#ffc63a', hinh: [['nfarm', 'a cow'], ['npost', 'a dog'], ['chip', 'a baby duck'], ['ngarage', 'a rabbit']], vui: 'vit' },
    { nen: '#d9f1ff', dam: '#5bbcf5', hinh: [['naqua', 'a frog'], ['nicecream', 'a polar bear'], ['ntrain', 'an elephant'], ['nhospital', 'a panda']], vui: 'bay' },
    { nen: '#def6d3', dam: '#7ccf62', hinh: [['nzoo', 'a lion'], ['nmusic', 'a cat'], ['nart', 'a monkey'], ['nbuild', 'a builder']], vui: 'hoa' },
    { nen: '#e9dfff', dam: '#ab86ee', hinh: [['ncamp', 'a fox'], ['gau', 'a bear'], ['nspace', 'a mouse'], ['nlibrary', 'a rabbit']], vui: 'sao' },
    { nen: '#ffe5cc', dam: '#ff9f55', hinh: [['nport', 'a captain'], ['nbeach', 'a seal'], ['nfire', 'a dog'], ['nmuseum', 'a monkey']], vui: 'tiec' },
  ];
  const HINH = {}; SO.forEach((s, t) => s.hinh.forEach(([id, ten], i) => { HINH[id] = { id, ten, t, i }; }));
  HINH.chip.chuoi = vit; HINH.gau.chuoi = gau; HINH.nport.duong = [...vit, 'vitcon4'];
  const la = e => EN(`It's ${e.ten}!`), VUI = { bong: EN('Wow! Bubbles!'), vit: EN('Look! Little ducks!'), bay: EN('Look! Balloons!'), hoa: EN('Wow! Flowers!'), sao: EN('Look! Falling stars!'), tiec: EN('All our friends are here!') };
  const L = {
    chao: h => EN(`Hi, ${h}! I am Mina!`), so: EN('This is my sticker book.'), trong: EN('Oh no! It is empty!'), ban: EN('Help a friend. Get a sticker!'), di: EN("Let's find our friends!"),
    khen: [EN('Yay! Thank you!'), EN('I love it!'), EN('So pretty!')], day: EN('The page is full!'), con: [null, EN('One more sticker!'), EN('Two more stickers!'), EN('Three more stickers!'), EN('Four more stickers!')], het: EN('Our book is full!'),
  };

  // ---------- sổ lưu: dữ liệu hỏng kiểu gì cũng đọc được
  const loc = (v, bo = []) => (Array.isArray(v) ? [...new Set(v)].filter(k => typeof k === 'string' && Object.prototype.hasOwnProperty.call(HINH, k) && !bo.includes(k)) : []);
  const doc = () => { let r = null; try { r = G.LS.get(KEY, null); } catch (e) { r = null; } if (!r || typeof r !== 'object') r = {}; const co = loc(r.co); return { phim: r.phim === true, co, cho: loc(r.cho, co) }; }, ghi = o => G.LS.set(KEY, o);
  const cua = () => G.KID === 'bean', du = (co, t) => SO[t].hinh.every(h => co.includes(h[0])), trangDang = co => { const t = SO.findIndex((s, i) => !du(co, i)); return t < 0 ? 5 : t; };

  // ---------- nhiệm vụ nào cho hình nào, và nhiệm vụ nên làm tiếp
  const giao = d => (d && !d.old ? d.giver : null);
  function hinhCua(id, co) {                                             // hình bé sẽ được khi xong nhiệm vụ này; null nếu đã có rồi
    const d = C.missions.find(x => x.id === id), rieng = [HINH.chip, HINH.gau].find(e => e.chuoi.includes(id) && !co.includes(e.id)); if (rieng) return rieng;
    const e = Object.prototype.hasOwnProperty.call(HINH, giao(d) || '') ? HINH[giao(d)] : null; return e && !co.includes(e.id) ? e : null;
  }
  C.chinhBe = () => {
    if (!cua() || !C.missions) return null; const o = doc(); if (!o.phim) return null; const co = [...o.co, ...o.cho], viec = C.jobs().filter(d => !d.old), last = C.book().last, moi = l => l.find(d => !last[d.id]) || l[0];
    for (const s of SO) for (const [id] of s.hinh) {
      if (co.includes(id)) continue; const e = HINH[id], ch = e.chuoi || e.duong; let d = null;
      if (ch) { const l = ch.map(k => viec.find(x => x.id === k)).filter(Boolean); d = l.find(x => !last[x.id]) || l[l.length - 1]; } else d = moi(viec.filter(x => x.giver === id && hinhCua(x.id, co) === e));
      if (d) return d;
    }
    return null;
  };

  // ---------- hình dán: chụp nhân vật thật vào ảnh nhỏ, cắt viền trắng
  let T = null, may = null; const anh = {}, bong = {}, N = 256, cv = (w, h = w) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const ve3 = f => { const p = new C.Paint(); f(p); return p.mesh(); };
  function mau(e) {                                                      // người mẫu: { g: cả người, k: phần cần thấy }; nv.far: mắt mở to, không chụp trúng lúc chớp
    if (e.id === 'chip') { const g = ve3(p => C.VIT.A.chip(p)); return { g, k: g }; }
    const v = C.villager(e.id === 'gau' ? { kind: 'bear', color: '#b67b4c', top: '#4b63b8', belly: '#ffe9c9', extraHead: p => { p.cyl(0, .92, -.02, .56, .17, '#ffffff', { seg: 14, r2: .53 }); p.cone(0, 1.05, -.02, .52, .62, '#4b63b8', { seg: 14, rz: -.12 }); p.ball(.22, 1.54, -.02, .19, '#4b63b8', { seg: 9 }); p.ball(.5, 1.42, 0, .16, '#ffffff', { seg: 8 }); } } : C.npcs[e.id].look);
    if (v.nv) v.nv.far = true; v.pose('idle', 0); v.J.head.rotation.set(-.06, .12, .06); v.g.scale.setScalar(1); v.g.position.set(0, 0, 0); return { g: v.g, k: v.J.head };
  }
  function chup(id) {
    if (anh[id]) return anh[id]; const e = HINH[id], R = C.R3, dem = new Uint8Array(N * N * 4);
    if (!may) { const s = new T.Scene(), h = new T.HemisphereLight(0xffffff, 0xd8c8b4, 2.5), d = new T.DirectionalLight(0xfff6e6, 1.7); d.position.set(-2, 4, 5); s.add(h, d); may = { s, c: new T.OrthographicCamera(-1, 1, 1, -1, .1, 40), r: new T.WebGLRenderTarget(N, N, { samples: 4 }), srgb: Uint8ClampedArray.from({ length: 256 }, (_, i) => { const v = i / 255; return 255 * (v <= .0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - .055); }), mau: new T.Color() }; }
    const { g, k } = mau(e); may.s.add(g); g.updateMatrixWorld(true); const b = new T.Box3().setFromObject(k), duoi = k === g ? 0 : .42, w = Math.max(b.max.x - b.min.x, b.max.y - b.min.y + duoi) * .53, x = (b.min.x + b.max.x) / 2, y = (b.max.y + b.min.y - duoi) / 2, c = may.c;
    c.left = -w; c.right = w; c.top = w; c.bottom = -w; c.position.set(x, y + 1.6, 12); c.lookAt(x, y, 0); c.updateProjectionMatrix(); c.updateMatrixWorld();
    const cu = R.getRenderTarget(), a0 = R.getClearAlpha(); R.getClearColor(may.mau); R.setRenderTarget(may.r); R.setClearColor(0, 0); R.clear(); R.render(may.s, c); R.readRenderTargetPixels(may.r, 0, 0, N, N, dem); R.setRenderTarget(cu); R.setClearColor(may.mau, a0); may.s.remove(g); g.traverse(o => o.geometry && o.geometry.dispose());
    const im = new ImageData(N, N), D = im.data; for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const s = ((N - 1 - j) * N + i) * 4, t = (j * N + i) * 4, al = dem[s + 3]; if (!al) continue; for (let q = 0; q < 3; q++) D[t + q] = may.srgb[Math.min(255, Math.round(dem[s + q] * 255 / al))]; D[t + 3] = al; }
    const tho = cv(N); tho.getContext('2d').putImageData(im, 0, 0);
    const nhan = cv(N), n = nhan.getContext('2d'); n.save(); n.beginPath(); n.arc(128, 140, 98, 0, 7); n.rect(0, 0, N, 140); n.clip(); n.fillStyle = SO[e.t].dam; n.beginPath(); n.arc(128, 140, 98, 0, 7); n.fill(); n.fillStyle = 'rgba(255,255,255,.3)'; n.beginPath(); n.arc(128, 128, 78, 0, 7); n.fill(); n.drawImage(tho, 14, 6, 228, 228); n.restore();
    const to = (mauTo, r) => { const q = cv(N), z = q.getContext('2d'); for (let i = 0; i < 24; i++) z.drawImage(nhan, cos(i * PI / 12) * r, sin(i * PI / 12) * r); z.globalCompositeOperation = 'source-in'; z.fillStyle = mauTo; z.fillRect(0, 0, N, N); return q; };
    const out = cv(N), o = out.getContext('2d'); o.shadowColor = 'rgba(43,33,64,.4)'; o.shadowBlur = 6; o.shadowOffsetY = 3; o.drawImage(to('#ffffff', 9), 0, 0); o.shadowColor = 'transparent'; o.drawImage(nhan, 0, 0); { const q = (bong[id] = cv(N)), z = q.getContext('2d'); z.drawImage(tho, 0, 0); z.globalCompositeOperation = 'source-in'; z.fillStyle = SO[e.t].dam; z.fillRect(0, 0, N, N); } return (anh[id] = out);
  }

  // ---------- cuốn sổ: đứng trên bục, mở sẵn hai trang, hơi ngả ra sau
  const X = -10.9, Z = -6, Y0 = 1, NGA = .2, BE = .15, PW = 2.1, PH = 2.75, TW = 1152, TH = Math.round(TW * PH / PW / 2), DAY_ = .125, MX = 2.95, MZ = 1.1, BUC = .95;      // NGA: góc ngả, BE: góc bẻ mỗi trang, MX MZ: chỗ Mina đứng, trên bục cao BUC (mùa lễ có đống quà ngay phía trước)
  let nhom = null, sach = null, mat = null, tex = null, lat = null, mina = null, tuong = [], cap = 0, moTrang = false; const choMina = { x: 0, z: 0, yaw: 0, y: 0 };
  const oCho = i => [i % 2 ? 426 : 150, i < 2 ? 0 : 1], pxO = e => { const [x, r] = oCho(e.i); return [(e.t % 2) * TW / 2 + x, TH * (r ? .735 : .27)]; }, lech = e => [-.09, .07, .06, -.08][e.i];
  const trenTrang = (px, py, cao = 0) => { const s = px < TW / 2 ? -1 : 1, d = Math.abs(px - TW / 2) / (TW / 2) * PW, h = DAY_ + cao; return new T.Vector3(s * (d * cos(BE) - h * sin(BE)), (1 - py / TH) * PH, d * sin(BE) + h * cos(BE)); };
  function veTrang(c2, an) {                                             // vẽ hai trang của tờ c2; an: chỉ có ô trống, không bóng hình (lúc phim mở đầu)
    cap = c2; const c = tex.image.getContext('2d'), o = doc(); c.clearRect(0, 0, TW, TH);
    for (const k of [0, 1]) {
      const s = SO[c2 * 2 + k], x0 = k * TW / 2, w = TW / 2; c.fillStyle = s.nen; c.fillRect(x0, 0, w, TH); const g = c.createLinearGradient(k ? x0 : x0 + w, 0, k ? x0 + 70 : x0 + w - 70, 0); g.addColorStop(0, 'rgba(90,60,120,.24)'); g.addColorStop(1, 'rgba(90,60,120,0)'); c.fillStyle = g; c.fillRect(x0, 0, w, TH);
      c.strokeStyle = s.dam; c.lineWidth = 9; c.beginPath(); c.roundRect(x0 + 16, 16, w - 32, TH - 32, 34); c.stroke();
      const xong = du(o.co, c2 * 2 + k); c.font = '84px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = INK; c.globalAlpha = 1; c.fillText(xong ? '⭐' : '🎁', x0 + w / 2, TH * .505);
      for (const [id] of s.hinh) {
        const e = HINH[id], [x, y] = pxO(e), co = o.co.includes(id); c.save(); c.translate(x, y); if (co && anh[id]) { c.rotate(lech(e)); c.drawImage(anh[id], -146, -156, 292, 292); }
        else { c.fillStyle = 'rgba(255,255,255,.75)'; c.beginPath(); c.arc(0, 0, 120, 0, 7); c.fill(); c.setLineDash([24, 17]); c.lineCap = 'round'; c.lineWidth = 8; c.strokeStyle = s.dam; c.stroke(); if (!an && bong[id]) { c.beginPath(); c.arc(0, 0, 114, 0, 7); c.clip(); c.globalAlpha = .6; c.drawImage(bong[id], -104, -100, 208, 208); } } c.restore();
      }
    }
    tex.needsUpdate = true;
  }
  const du8 = c2 => { const o = doc(); SO.slice(c2 * 2, c2 * 2 + 2).forEach(s => s.hinh.forEach(([id]) => { if (o.phim || o.co.includes(id)) chup(id); })); };      // phim sắp quay tới tờ này: đủ hình rồi mới vẽ
  const canHinh = () => { const o = doc(); return SO.slice(cap * 2, cap * 2 + 2).flatMap(s => s.hinh.map(h => h[0])).find(id => !anh[id] && (o.phim || o.co.includes(id))); };
  const caiNo = (p, x, y, z, r, c, o = {}) => { for (let i = 0; i < 6; i++) p.ball(x + cos(i * PI / 3) * r, y + sin(i * PI / 3) * r, z, r * .62, c, { seg: 7, sz: .35, ...o }); p.ball(x, y, z + r * .22, r * .55, '#ffc928', { seg: 8, sz: .5 }); };      // bông cúc, dấu riêng của Mina
  const LOOK = {
    kind: 'kid', color: '#ffd9b8', top: '#ff8f7a', bottom: TIM, sleeve: '#ffd9b8', shoes: '#ffd23f', hair: '#6b3d22', s: 1.02,
    extraBody(p) {
      for (const y of [1.18, 1.36]) p.cyl(0, y, 0, .5 - (y - .55) * .15, .06, '#fff3ea', { seg: 14, r2: .49 - (y - .55) * .15 }); p.cyl(0, .42, 0, .68, .55, TIM, { r2: .47, seg: 14 }); p.cyl(0, .42, 0, .7, .08, '#ffffff', { seg: 14, r2: .69 }); p.soft(0, .86, .36, .52, .42, .18, TIM, { b: .06 });
      for (const s of [-1, 1]) { p.box(s * .22, 1.2, .37, .1, .34, .06, TIM2, { rx: -.24 }); p.ball(s * .06, 1.1, .47, .075, '#ffffff', { seg: 6, sz: .4 }); p.ball(s * .47, 1.4, 0, .19, '#ff8f7a', { seg: 8 }); } p.cone(0, 1.09, .47, .115, .16, '#ffffff', { seg: 6, rx: PI, sz: .4 });
    },
    extraHead(p) {                                                       // tóc bob nâu, mái ngố, bông cúc trắng
      const t = '#6b3d22', y = .56; for (const s of [-1, 1]) { p.ball(s * .55, y - .12, -.02, .25, t, { seg: 9, sy: 1.75, sz: 1.15 }); p.ball(s * .5, y - .45, .06, .2, t, { seg: 8, sy: .9 }); } p.ball(0, y - .28, -.32, .5, t, { seg: 10, sy: .85, sz: .7 });
      for (const [x, r] of [[-.36, .2], [-.13, .22], [.12, .22], [.36, .2]]) p.ball(x, y + .37, .43 - Math.abs(x) * .32, r, t, { seg: 8, sy: .72, sz: .55 }); p.ball(0, y - .25, .575, .14, '#8f2636', { seg: 12, sy: .68, sz: .48 }); p.ball(0, y - .31, .612, .075, '#ff8fa3', { seg: 8, sy: .45, sz: .4 }); caiNo(p, .5, y + .42, .34, .13, '#ffffff');
    },
  };
  function dung() {
    if (nhom || !C.blocks.plaza) return; T = window.THREE; const b = C.blocks.plaza; nhom = new T.Group(); nhom.position.set(b.x + X, .14, b.z + Z); C.scene.add(nhom);
    nhom.add(ve3(p => {
      const go = '#c98a4b', go2 = '#a86f3d'; p.cyl(0, 0, 0, 2.5, .14, TIM2, { seg: 22 }); p.cyl(0, .1, 0, 2.3, .12, '#d9c4ff', { seg: 22, flat: 1 }); p.cyl(MX, 0, MZ, .86, BUC - .1, '#ff9fc4', { seg: 16, r2: .78 }); p.cyl(MX, BUC - .14, MZ, .84, .14, '#ffffff', { seg: 16 }); for (const s of [-1, 1]) { p.box(s * 1.2, .1, -.3, .26, 1.1, .3, go2); p.box(s * 1.2, .1, -.95, .22, 2.6, .22, go2, { rx: .1 }); } p.soft(0, .72, .12, 4.3, .26, .85, go, { b: .1 }); p.box(0, .9, .52, 4.3, .2, .12, go);
      for (const s of [-1, 1]) { p.cyl(s * 1.85, .1, .95, .24, .4, '#ff8f7a', { seg: 9, r2: .32 }); p.ball(s * 1.85, .62, .95, .32, '#6cc95a', { seg: 7, sy: .7 }); caiNo(p, s * 1.85, .82, 1.06, .13, s < 0 ? '#ff9fc4' : '#ffffff', { rx: -.3 }); }
      const M0 = p.M; p.M = new T.Matrix4().makeRotationX(-NGA).setPosition(0, Y0, 0);
      for (const s of [-1, 1]) p.at(0, 0, 0, -s * BE, q => { q.box(s * (PW / 2 + .05), -.1, -.05, PW + .2, PH + .2, .1, TIM); q.box(s * PW / 2, 0, .06, PW, PH, .12, '#fff6e0'); for (const y of [.02, PH - .16]) q.box(s * (PW + .1), y, 0, .14, .14, .16, '#ffd23f'); });
      p.cyl(0, -.1, -.08, .15, PH + .2, TIM2, { seg: 8 }); p.box(.25, -.55, .22, .22, .62, .04, '#ff5d7a'); caiNo(p, 0, PH + .3, .02, .3, '#ffffff'); p.M = M0;
    }));
    sach = new T.Group(); sach.position.y = Y0; sach.rotation.x = -NGA; nhom.add(sach);
    const k = cv(TW, TH); tex = new T.CanvasTexture(k); tex.colorSpace = T.SRGBColorSpace; tex.anisotropy = 4; const V = [], U = [], g = new T.BufferGeometry(), pt = (x, y, u) => { const q = trenTrang(x, y); V.push(q.x, q.y, q.z); U.push(u, 1 - y / TH); };
    for (const s of [0, 1]) { const a = s * TW / 2 + (s ? .01 : 0), z = (s + 1) * TW / 2 - (s ? 0 : .01); pt(a, TH, a / TW); pt(z, TH, z / TW); pt(z, 0, z / TW); pt(a, 0, a / TW); } g.setAttribute('position', new T.Float32BufferAttribute(V, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(U, 2)); g.setIndex([0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7]); mat = new T.Mesh(g, new T.MeshBasicMaterial({ map: tex })); sach.add(mat);
    lat = ve3(p => p.box(PW / 2, .02, 0, PW - .04, PH - .04, .03, '#fffdf5', { flat: 1 })); lat.position.z = .16; lat.visible = false; sach.add(lat);
    const v = C.villager(LOOK), holder = new T.Group(); holder.add(v.g); nhom.add(holder); mina = { v, g: holder, dang: 'idle', yaw: 0 }; choDung(); veTrang(Math.floor(trangDang(doc().co) / 2));
  }
  const choDung = () => { Object.assign(choMina, { x: MX, z: MZ, yaw: 0, y: BUC }); if (mina) mina.dang = 'idle'; };
  async function sangTo(k, c2) {                                         // lật sang tờ khác, có tờ giấy bay qua gáy
    if (c2 === cap) return; du8(c2); const toi = c2 > cap, a = -BE, z = BE - PI; lat.visible = true; G.BK && G.BK.noise(.35, 1500, .14); let doi = false;
    await k.tween(620, u => { const v = toi ? u : 1 - u; lat.rotation.y = a + (z - a) * v; if (u > .5 && !doi) { doi = true; veTrang(c2, moTrang); } }); if (!doi) veTrang(c2, moTrang); lat.visible = false;
  }

  // ---------- khung phim: hai dải tím, nút bỏ qua. Bấm bỏ qua thì ném 'bo', người gọi dọn về cảnh cuối
  const CSS = `.MN{position:absolute;inset:0;z-index:58;pointer-events:none}.MN:before,.MN:after{content:"";position:absolute;left:0;right:0;height:60px;background:${TIM2};animation:MN-v .5s both}.MN:before{top:0}.MN:after{bottom:0;animation-name:MN-w}@keyframes MN-v{from{transform:translateY(-100%)}}@keyframes MN-w{from{transform:translateY(100%)}}
.MN button{position:absolute;right:26px;top:76px;width:130px;height:130px;border-radius:50%;background:#fffaf0;border:5px solid ${INK};box-shadow:0 6px 0 rgba(43,33,64,.35);font-size:58px;z-index:2;pointer-events:auto;padding:0;color:${INK}}
.MN-phim .CT-map,.MN-phim .CT-star,.MN-phim .CT-home,.MN-phim .CT-hud,.MN-phim .CT-labs,.MN-phim .CT-act,.MN-phim .MN-n,.MN-phim .CT-ear{visibility:hidden}.MN-phim .CT-say{bottom:74px;z-index:60}
.MN-n{position:absolute;right:204px;top:86px;z-index:28;background:#fffaf0;border:5px solid ${INK};border-radius:40px;padding:3px 14px;font-size:27px;font-weight:900;pointer-events:none;display:flex;align-items:center;gap:6px}.MN-n[hidden]{display:none}.MN-n i{width:20px;height:20px;border-radius:50%;border:3px solid ${INK};background:#fff;box-sizing:border-box}@media(max-height:700px){.MN-n{right:158px;top:66px;font-size:21px;border-width:4px}.MN-n i{width:16px;height:16px}}`;
  let chip = null;
  const kieu = () => { if (chip) return; const s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s); chip = G.el('div', 'MN-n'); C.el.appendChild(chip); };
  const dem = () => { kieu(); const o = doc(), t = trangDang(o.co); chip.hidden = !cua() || !o.phim; chip.innerHTML = '🌼' + SO[t].hinh.map(h => `<i style="${o.co.includes(h[0]) ? 'background:' + SO[t].dam : ''}"></i>`).join(''); };
  async function chieu(m, f) {
    kieu(); let bo = null; const cat = new Promise((_, rej) => { bo = () => rej('bo'); }); cat.catch(() => {}); const b = G.el('div', 'MN'), nut = G.el('button', '', '⏭'); nut.setAttribute('aria-label', 'Bỏ qua phim'); b.appendChild(nut); C.el.appendChild(b); C.el.classList.add('MN-phim'); const t0 = performance.now(); nut.onclick = () => { if (performance.now() - t0 < 700) return; G.sfx('tap'); bo(); };
    const don = () => { b.remove(); C.el.classList.remove('MN-phim'); }; m.clean(don); let het = false; const qua = p => { p.catch(() => {}); const r = Promise.race([p, cat]).then(v => { if (het) throw 'bo'; return v; }); r.catch(() => {}); return r; };
    const noi = t => { if (mina.dang === 'idle' || mina.dang === 'wave') { const c = mina.dang; mina.dang = 'talk'; const r = qua(m.say(t, '👧')).finally(() => { if (mina.dang === 'talk') mina.dang = c; }); r.catch(() => {}); return r; } return qua(m.say(t, '👧')); };
    const k = { m, say: noi, nap: ms => qua(m.nap(ms)), tween: (ms, g) => qua(m.tween(ms, u => { if (!het) g(u); })), qua };
    try { await f(k); } catch (e) { if (e !== 'bo') throw e; G.stop(); } finally { het = true; don(); }
  }
  const loe = c => { const s = G.el('div'); s.style.cssText = `position:absolute;inset:0;background:${c || '#fff3d6'};z-index:57;pointer-events:none`; C.el.appendChild(s); s.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 600, easing: 'ease-out', fill: 'both' }).onfinish = () => s.remove(); };
  const canh = (m, s, ngay) => { m.shot(s); if (ngay) { loe(); Object.assign(C.view, { x: s.x, y: s.y, z: s.z, yaw: s.yaw, dist: s.dist, pitch: s.pitch }); } };      // ngay: cắt cảnh, không lia
  const vang = (m, x, z, r) => { const an = new Map(), quet = () => { for (const n of W.npcs) if (!an.has(n) && hyp(n.x - x, n.z - z) < r) { an.set(n, n.hidden); n.hidden = true; } }; quet(); W.ticks.add(quet); m.clean(() => { W.ticks.delete(quet); an.forEach((c, n) => { n.hidden = c; }); }); };      // cả người đi ngang giữa phim cũng tránh
  const dat = (o, x, z, yaw = 0) => { o.x = x; o.z = z; o.yaw = yaw; };

  // ---------- đồ bay lượn: một InstancedMesh cho cả đàn. f(i, giây, o) đặt vị trí, góc, cỡ; tự dọn khi hết phim
  function dan(m, veHinh, n, f, o = {}) {
    const g0 = ve3(veHinh), geo = g0.children[0].geometry, vl = o.trong ? new T.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: o.trong, depthWrite: false }) : C.mat(2), x = new T.InstancedMesh(geo, vl, n), q = new T.Object3D(), c = new T.Color(); x.frustumCulled = false;
    for (let i = 0; i < n; i++) x.setColorAt(i, c.set(o.mau ? o.mau[i % o.mau.length] : '#ffffff')); const t0 = C.now, tick = now => { for (let i = 0; i < n; i++) { q.position.set(0, -50, 0); q.rotation.set(0, 0, 0); q.scale.setScalar(1); f(i, now - t0, q); q.updateMatrix(); x.setMatrixAt(i, q.matrix); } x.instanceMatrix.needsUpdate = true; };
    tick(t0); W.ticks.add(tick); C.scene.add(x); let con = true; const bo = () => { if (!con) return; con = false; W.ticks.delete(tick); C.scene.remove(x); geo.dispose(); x.dispose(); if (o.trong) vl.dispose(); }; m.clean(bo); return bo;
  }
  const rd = (i, k) => { const v = sin(i * 127.1 + k * 311.7) * 43758.5; return v - Math.floor(v); }, nay = u => (u <= 0 ? 0 : u >= 1 ? 1 : 1 + 2.7 * (u - 1) ** 3 + 1.7 * (u - 1) ** 2), PAL = ['#ff7a9c', '#ffd23f', '#5bbcf5', '#7ed957', '#b48cff', '#ff9f43'];
  const saoVe = p => { for (let i = 0; i < 5; i++) { const a = i * PI * .4; p.cone(sin(-a) * .2, cos(a) * .2, 0, .32, .72, '#ffffff', { seg: 4, rz: a, flat: 1 }); } p.ball(0, 0, 0, .36, '#ffffff', { seg: 8, sz: .6, flat: 1 }); };
  const lapLanh = (m, x, y, z, n = 16) => dan(m, saoVe, n, (i, t, o) => { const a = i / n * 2 * PI, u = Math.min(1, t / .9), r = .5 + 1.5 * (1 - (1 - u) ** 3); o.position.set(x + cos(a) * r, y + sin(a) * r - u * u * .5, z + .3 + rd(i, 1) * .4); o.rotation.z = t * 5 + i; o.scale.setScalar(u >= 1 ? .001 : .36 * (1 - u * u)); }, { mau: PAL });

  // ---------- hình dán bay: một tấm phẳng luôn quay mặt về máy quay cho tới lúc dán xuống trang
  function tam(m, id) {
    const c = chup(id), t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; const x = new T.Mesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, side: T.DoubleSide })); x.renderOrder = 6; C.scene.add(x); let con = true;
    const r = { x, xoay: 0, theo: true, bo() { if (!con) return; con = false; W.ticks.delete(tick); C.scene.remove(x); x.geometry.dispose(); x.material.dispose(); t.dispose(); } }, tick = () => { if (r.theo) { x.quaternion.copy(C.cam.quaternion); x.rotateZ(r.xoay); } }; W.ticks.add(tick); m.clean(r.bo); return r;
  }
  const choDan = e => { const [px, py] = pxO(e); nhom.updateMatrixWorld(true); const v = sach.localToWorld(trenTrang(px, py, .03)), q = new T.Quaternion(), s = px < TW / 2 ? -1 : 1; sach.getWorldQuaternion(q); q.multiply(new T.Quaternion().setFromEuler(new T.Euler(0, -s * BE, 0))).multiply(new T.Quaternion().setFromEuler(new T.Euler(0, 0, -lech(e)))); return { v, q, co: 292 / (TW / 2) * PW }; };

  // ---------- sáu bất ngờ, mỗi trang một thứ, diễn ở sân quảng trường
  const NOT = (l, d = 130, v = .16) => G.BK && l.forEach((f, i) => f && setTimeout(() => C.on && G.BK.note(f, .3, 'triangle', v), i * d));
  const DIEN = {
    bong(m, x, z) { NOT([784, 988, 1175, 988, 1319, 1568]); dan(m, p => { p.ball(0, 0, 0, 1, '#bfeaff', { seg: 12, flat: 1, top: '#ffd9f3' }); p.ball(-.36, .42, .8, .2, '#ffffff', { seg: 6, flat: 1 }); p.ball(-.1, .62, .74, .1, '#ffffff', { seg: 5, flat: 1 }); }, 64, (i, t, o) => { const v = 1.5 + rd(i, 1) * 1.5, H = 13, y = H - ((t * v + rd(i, 2) * H * 1.6) % (H + 1.5)), r = .28 + rd(i, 3) * .75, k = t * v + rd(i, 2) * H * 1.6 < 0 ? 0 : 1; o.position.set(x + (rd(i, 4) - .5) * 26 + sin(t * 1.3 + i) * .7, Math.max(r * .9, y), z - 5 + rd(i, 5) * 13); o.scale.set(r * k * (1 + sin(t * 4 + i) * .05), r * k, r * k); if (y < r * .5) o.scale.setScalar(Math.max(.001, r * (1 + (r * .5 - y)) * (y < -.6 ? 0 : 1))); }, { trong: .62, mau: ['#ffffff', '#ffe3f4', '#e0f6ff', '#f2e6ff'] }); },
    vit(m, x, z) {                                                       // vịt mẹ dẫn chín vịt con đi thành hàng, lắc lư, nhảy tâng tâng
      NOT([523, 523, 659, 0, 523, 523, 659, 0, 784, 784, 659, 523], 190); const quac = i => G.BK && G.BK.note(420, .12, 'sawtooth', .05, 300); [900, 2100, 3400, 4600].forEach(t => setTimeout(() => C.on && C.busy && quac(), t));
      const con = p => { p.ball(0, .5, 0, .46, '#ffd84d', { seg: 10, sy: .88, sz: 1.15 }); p.ball(0, .72, -.52, .15, '#ffd84d', { seg: 6 }); p.ball(0, 1.15, .2, .37, '#ffe06a', { seg: 11 }); p.ball(0, 1.08, .58, .15, '#ff8f2e', { seg: 7, sy: .45, sz: 1.3 }); for (const s of [-1, 1]) { p.ball(s * .16, 1.24, .5, .06, INK, { seg: 6 }); p.ball(s * .42, .56, 0, .22, '#ffc62e', { seg: 7, sy: .7, sz: 1.3 }); p.ball(s * .2, .07, .1, .15, '#ff8f2e', { seg: 6, sy: .4, sz: 1.4 }); } };
      dan(m, p => { con(p); caiNo(p, .24, 1.5, .2, .1, '#ff7a9c'); }, 10, (i, t, o) => { const s = i ? .95 : 1.75, d = t * 3.3 - (i ? 1.6 + i * 1.5 : 0) - 1, a = -PI * .62 + d / 6.2; o.position.set(x + sin(a) * 9.2, Math.abs(sin(t * 7 + i * .9)) * .28 * s, z + 1.4 + cos(a) * 4.6); o.rotation.set(0, Math.atan2(cos(a) * 9.2, -sin(a) * 4.6), sin(t * 7 + i * .9) * .16); o.scale.setScalar(s * nay((t - i * .1) * 2)); });
    },
    bay(m, x, z) { NOT([523, 659, 784, 1047, 1319], 150); dan(m, p => { p.ball(0, 0, 0, .8, '#ffffff', { seg: 12, sy: 1.18 }); p.cone(0, -1.1, 0, .16, .22, '#ffffff', { seg: 6 }); p.ball(-.28, .4, .58, .14, '#ffffff', { seg: 6, sy: 1.5, flat: 1 }); p.cyl(0, -2.5, 0, .025, 1.45, '#ffffff', { seg: 3 }); }, 44, (i, t, o) => { const u = t - rd(i, 1) * 3.4, v = 1.5 + rd(i, 2) * 1.1; if (u < 0) return; o.position.set(x + (rd(i, 3) - .5) * 25 + sin(t * 1.1 + i) * .6, 1.6 + u * v, z - 6 + rd(i, 4) * 10); o.rotation.z = sin(t * 1.7 + i) * .14; o.scale.setScalar(nay(u * 2) * (.75 + rd(i, 5) * .5)); }, { mau: PAL }); },
    hoa(m, x, z) { NOT([659, 784, 880, 988, 1175, 1319], 170); dan(m, p => { p.cyl(0, 0, 0, .07, 1, '#58b84c', { seg: 5 }); p.ball(.22, .4, 0, .2, '#6cc95a', { seg: 6, sy: .35 }); }, 96, hoaO(x, z)); dan(m, p => { for (let i = 0; i < 6; i++) p.ball(cos(i * PI / 3) * .3, 1.05 + sin(i * PI / 3) * .3, .02, .21, '#ffffff', { seg: 7, sz: .4 }); }, 96, hoaO(x, z), { mau: ['#ff7a9c', '#ffffff', '#b48cff', '#ff9f43', '#5bbcf5'] }); dan(m, p => p.ball(0, 1.05, .12, .18, '#ffc928', { seg: 8, sz: .6 }), 96, hoaO(x, z)); },
    sao(m, x, z) { NOT([1568, 1319, 1175, 988, 1175, 1568], 150); dan(m, saoVe, 46, (i, t, o) => { const u = t - rd(i, 1) * 3.2, s = .45 + rd(i, 2) * .55; if (u < 0) return; const roi = .95, H = 15, y = u < roi ? H * (1 - (u / roi) ** 2) : Math.abs(sin((u - roi) * 5)) * 2.6 * Math.exp(-(u - roi) * 1.3); o.position.set(x + (rd(i, 3) - .5) * 24 + (u < roi ? (roi - u) * 5 : 0), s * .8 + y, z - 6 + rd(i, 4) * 10); o.rotation.set(0, sin(t * 2 + i) * .5, u < roi ? t * 6 : sin(t * 3 + i) * .3); o.scale.setScalar(s); }, { mau: ['#ffd23f', '#ffe06a', '#ffc21f', '#fff0a0'] }); },
    tiec(m, x, z) {                                                      // cả 24 hình dán bay vòng quanh sân, giấy màu rơi
      NOT([523, 659, 784, 1047, 784, 1047, 1319, 1568], 160); const l = Object.keys(HINH), K = cv(1536, 1024), c = K.getContext('2d'); l.forEach((id, i) => c.drawImage(chup(id), (i % 6) * 256, Math.floor(i / 6) * 256)); const t = new T.CanvasTexture(K); t.colorSpace = T.SRGBColorSpace;
      const n = l.length, V = new Float32Array(n * 12), U = [], I = [], g = new T.BufferGeometry(); for (let i = 0; i < n; i++) { const a = (i % 6) / 6, b = 1 - (Math.floor(i / 6) + 1) / 4; U.push(a, b, a + 1 / 6, b, a + 1 / 6, b + .25, a, b + .25); I.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3); } g.setAttribute('position', new T.BufferAttribute(V, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(U, 2)); g.setIndex(I);
      const q = new T.Mesh(g, new T.MeshBasicMaterial({ map: t, transparent: true, alphaTest: .3, side: T.DoubleSide })), t0 = C.now; q.frustumCulled = false; C.scene.add(q); const tick = now => { const s = now - t0; for (let i = 0; i < n; i++) { const a = i / n * 2 * PI + s * .55, k = nay(s * 1.6 - i * .05), r = 1.15 * k, px = x + sin(a) * 10.5, py = 6 + sin(a * 3 + s * 2) * .5 + (1 - cos(a)) * .7, pz = z - 1 + cos(a) * 4.2; [[-r, -r], [r, -r], [r, r], [-r, r]].forEach(([dx, dy], j) => { const o = i * 12 + j * 3; V[o] = px + dx; V[o + 1] = py + dy; V[o + 2] = pz; }); } g.attributes.position.needsUpdate = true; }; W.ticks.add(tick); m.clean(() => { W.ticks.delete(tick); C.scene.remove(q); g.dispose(); t.dispose(); q.material.dispose(); });
      dan(m, p => p.box(0, 0, 0, .34, .22, .03, '#ffffff', { flat: 1 }), 130, (i, s, o) => { const v = 2.2 + rd(i, 1) * 1.6; o.position.set(x + (rd(i, 2) - .5) * 28 + sin(s * 2 + i) * .5, 14 - ((s * v + rd(i, 3) * 14) % 14), z - 6 + rd(i, 4) * 13); o.rotation.set(s * 3 + i, s * 2 + i, i); }, { mau: PAL });
    },
  };
  const hoaO = (x, z) => (i, t, o) => { const a = i * 2.4, r = 2.6 + Math.sqrt(i / 96) * 10.4, px = sin(a) * r, pz = cos(a) * r * .55; o.position.set(x + px, .1, z - 1.6 + pz); o.rotation.set(-.35, 0, sin(t * 2 + i) * .1); o.scale.setScalar(Math.max(.001, nay((t - .2 - r * .17) * 1.8)) * (1.15 + rd(i, 1) * .7) * (Math.abs(px) < 4.6 && pz > 2.6 ? .42 : 1)); };      // hoa trước mặt ba bạn thì thấp, để thấy mặt
  async function batNgo(k, t) {
    const m = k.m, b = C.blocks.plaza, x = b.x, z = b.z + 7; vang(m, x, z + 6, 19); dat(P, x - 2.1, z + 3.4); dat(C.pal, x + 2.3, z + 3.6); C.pal.spot = { x: x + 2.3, z: z + 3.6 }; Object.assign(choMina, { x: .1 - X, z: 7 + 2.6 - Z, yaw: 0, y: 0 });
    canh(m, { x, z, y: 3.6, yaw: 0, dist: 19.5, pitch: .2 }, true); G.sfx('win'); P.anim = C.pal.anim = mina.dang = 'cheer'; DIEN[SO[t].vui](m, x, z); await k.nap(500); await k.say(VUI[SO[t].vui]); await k.nap(t === 5 ? 5200 : 4200); P.anim = 'idle'; C.pal.anim = null; mina.dang = 'idle';
  }

  // ---------- phim mở đầu: Mina chào, sổ còn trống, rủ Bean đi gặp các bạn
  const sanKhau = (m, bx, bz) => { dung(); C.dungVung(bx, bz); m.freeze(true); vang(m, bx + X, bz + Z + 5, 8); dat(P, bx + X - 1.9, bz + Z + 3, .5); dat(C.pal, bx + X - 3.3, bz + Z + 4.6); C.pal.spot = { x: C.pal.x, z: C.pal.z }; choDung(); };
  async function phim(m) {
    const b = C.blocks.plaza, bx = b.x, bz = b.z, h = G.state.heroName; sanKhau(m, bx, bz); moTrang = true; veTrang(0, true); m.clean(() => { moTrang = false; lat.visible = false; choDung(); veTrang(Math.floor(trangDang(doc().co) / 2)); });
    await chieu(m, async k => {
      Object.assign(choMina, { x: -.1, z: 3.1, yaw: -.35, y: 0 }); mina.dang = 'wave'; canh(m, { x: bx + X - .7, z: bz + Z + 2.6, y: 1.75, yaw: .1, dist: 7.2, pitch: .13 }, true); P.yaw = .9; await k.nap(700); G.sfx('star'); await k.say(L.chao(h)); P.anim = 'cheer'; await k.nap(1100); P.anim = 'idle';
      m.shot({ x: bx + X + .5, z: bz + Z + .6, y: 2.35, yaw: .05, dist: 8.4, pitch: .12 }); mina.dang = 'walk'; mina.di = 1; await k.tween(1700, u => { const a = Math.min(1, u / .4), b = Math.max(0, (u - .4) / .6), h = Math.max(0, (b - .45) / .55); choMina.x = -.1 + .4 * a + (MX - .3) * b; choMina.z = 3.1 + (MZ - 3.1) * a; choMina.yaw = a < 1 ? 2.95 : PI / 2; choMina.y = BUC * Math.min(1, h * 1.4) + sin(h * PI) * .55; });      // vòng sau đống quà rồi nhảy lên bục
      mina.dang = 'cheer'; mina.di = 0; choMina.yaw = -.5; P.yaw = 2.7; await k.say(L.so);
      m.shot({ x: bx + X + .7, z: bz + Z, y: 2.5, yaw: .03, dist: 6.5, pitch: .06 }); await k.nap(700); await sangTo(k, 1); await k.nap(250); await sangTo(k, 2); await k.nap(250);
      m.shot({ x: bx + X + 1.5, z: bz + Z + .5, y: 2.1, yaw: .04, dist: 7, pitch: .1 }); mina.dang = 'buon'; choMina.yaw = 0; const noi = k.say(L.trong); await k.nap(400); await sangTo(k, 0); await noi; await k.nap(300);
      // bốn bạn đầu tiên ló ra từ sổ, bay một vòng rồi chui lại thành bóng mờ trên trang
      m.shot({ x: bx + X + .5, z: bz + Z + .6, y: 2.7, yaw: .05, dist: 8.6, pitch: .1 }); mina.dang = 'cheer'; P.anim = 'cheer'; G.sfx('win'); const ds = SO[0].hinh.map(([id]) => ({ e: HINH[id], s: tam(m, id) })); ds.forEach(d => { d.d = choDan(d.e); }); const noi2 = k.say(L.ban);
      await k.tween(3800, u => ds.forEach(({ s, d }, i) => { const w = sin(u * PI), g = u * PI * 2 + i * PI / 2, tx = bx + X + .2 + cos(g) * 2.5, ty = 3.1 + sin(g) * 1.15, tz = bz + Z + 1.7; const a = Math.min(1, w * 2.2); s.x.position.set(d.v.x + (tx - d.v.x) * a, d.v.y + (ty - d.v.y) * a, d.v.z + (tz - d.v.z) * a); s.x.scale.setScalar(d.co * (.72 + a * .55)); s.xoay = sin(u * 18 + i) * .12; s.x.material.opacity = u > .88 ? 1 - (u - .88) / .12 * .8 : 1; }));
      moTrang = false; veTrang(0); ds.forEach(d => d.s.bo()); G.sfx('pop'); await noi2; choMina.yaw = 0; P.yaw = .3; await k.say(L.di); await k.nap(1000); P.anim = 'idle';
    });
    P.anim = 'idle'; const o = doc(); if (!o.phim) ghi({ ...o, phim: true }); dat(P, bx + X + .4, bz + Z + 4.6, .4); sau();
  }

  // ---------- phim dán hình: hình của bạn vừa giúp bay vào sổ; đủ trang thì có bất ngờ. Xong thì bé về đúng chỗ cũ
  async function gan(m) {
    const o = doc(), ds = o.cho.slice(0, 4), b = C.blocks.plaza, bx = b.x, bz = b.z, cu = { x: P.x, z: P.z, yaw: P.yaw, px: C.pal.x, pz: C.pal.z }; if (!ds.length) return; sanKhau(m, bx, bz); m.clean(() => { lat.visible = false; choDung(); veTrang(Math.floor(trangDang(doc().co) / 2)); }); du8(Math.floor(trangDang(o.co) / 2)); veTrang(Math.floor(trangDang(o.co) / 2));
    const luu = id => { const s = doc(); ghi({ ...s, co: loc([...s.co, id]), cho: s.cho.filter(x => x !== id) }); };
    await chieu(m, async k => {
      let dau = true; for (const id of ds) {
        const e = HINH[id]; canh(m, { x: bx + X + .1, z: bz + Z + 1.4, y: 2.3, yaw: .06, dist: 9, pitch: .12 }, dau); dau = false; P.yaw = .5; P.anim = mina.dang = 'cheer'; choMina.yaw = -.4; const s = tam(m, id), t0 = new T.Vector3(P.x + .35, 3.5, P.z + .5); s.x.position.copy(t0); s.x.scale.setScalar(.001); await k.nap(250); G.sfx('star'); lapLanh(m, t0.x, t0.y, t0.z - .4);
        await k.tween(500, u => { s.x.scale.setScalar(1.75 * nay(u) || .001); s.xoay = (1 - u) * 2; }); await k.say(la(e)); P.anim = 'idle'; await sangTo(k, Math.floor(e.t / 2));
        const d = choDan(e), q0 = new T.Quaternion(); m.shot({ x: bx + X + .1, z: bz + Z + .4, y: 2.6, yaw: .03, dist: 6.6, pitch: .08 }); P.yaw = 2.8; G.BK && G.BK.note(500, .9, 'sine', .14, 1100);
        await k.tween(1250, u => { const g = u * PI * 2, vv = sin(u * PI); s.x.position.set(t0.x + (d.v.x - t0.x) * u + sin(g) * .9 * vv, t0.y + (d.v.y - t0.y) * u + vv * 1.1, t0.z + (d.v.z + .5 - t0.z) * u); s.xoay = -sin(g) * .5; s.x.scale.setScalar(1.75 + (d.co * 1.25 - 1.75) * u); }); s.theo = false; q0.copy(s.x.quaternion); const v0 = s.x.position.clone();
        await k.tween(230, u => { s.x.position.lerpVectors(v0, d.v, u); s.x.quaternion.slerpQuaternions(q0, d.q, u); s.x.scale.setScalar(d.co * (1.25 - .25 * u)); }); G.sfx('correct'); luu(id); veTrang(Math.floor(e.t / 2)); s.bo(); dem(); lapLanh(m, d.v.x, d.v.y, d.v.z, 20); mina.dang = 'cheer'; await k.nap(350); choMina.yaw = 0;
        await k.say(L.khen[doc().co.length % 3]); if (du(doc().co, e.t)) { m.shot({ x: bx + X + .5, z: bz + Z, y: 2.5, yaw: .02, dist: 6.5, pitch: .06 }); await k.say(doc().co.length === 24 ? L.het : L.day); await batNgo(k, e.t); if (id !== ds[ds.length - 1]) { sanKhau(m, bx, bz); m.freeze(false); dau = true; } }
      }
    });
    ds.forEach(luu); P.anim = 'idle'; C.pal.anim = null; dat(P, cu.x, cu.z, cu.yaw); C.pal.x = cu.px; C.pal.z = cu.pz; loe(); C.view.x = P.x; C.view.z = P.z; sau();
  }

  // ---------- chạm vào sổ lúc rảnh: Mina nói còn thiếu mấy hình; trang nào đủ rồi thì được xem lại bất ngờ
  C.toy({
    id: 'somina', block: 'plaza', at: [X, Z + .4], icon: '🌼', name: 'Sổ hình dán của Mina', r: 4, kid: 'bean',
    lines: h => [L.chao(h || G.state.heroName), L.so, L.trong, L.ban, L.di, ...L.khen, L.day, ...L.con.slice(1), L.het, ...Object.values(VUI), ...new Set(Object.values(HINH).map(la))],
    async run(m) {
      const o = doc(); dung(); if (!o.phim) return phim(m); if (o.cho.length) return gan(m); const b = C.blocks.plaza, bx = b.x, bz = b.z, t = trangDang(o.co), thieu = SO[t].hinh.filter(h => !o.co.includes(h[0])).length, xong = SO.map((s, i) => i).filter(i => du(o.co, i));
      m.clean(() => { lat.visible = false; choDung(); veTrang(Math.floor(trangDang(doc().co) / 2)); }); m.freeze(true); vang(m, bx + X, bz + Z + 5, 6); C.pal.spot = { x: bx + X - 3.3, z: bz + Z + 4.6 }; m.shot({ x: bx + X + .5, z: bz + Z + .7, y: 2.3, yaw: .05, dist: 8.4, pitch: .12 }); mina.dang = 'wave'; await m.walk(bx + X - 1.9, bz + Z + 3); P.yaw = 2.8; du8(cap); veTrang(cap);
      await chieu(m, async k => { if (cap !== Math.floor(t / 2)) await sangTo(k, Math.floor(t / 2)); await k.say(thieu ? L.con[thieu] : L.het); if (xong.length) { lan = (lan + 1) % xong.length; await batNgo(k, xong[lan]); } if (thieu) { mina.dang = 'cheer'; P.anim = 'cheer'; await k.say(L.di); } });
      P.anim = 'idle'; C.pal.anim = null; dat(P, bx + X + .4, bz + Z + 4.6, .4); sau();
    },
  });
  let lan = -1;

  // ---------- nối với khung: xong việc thì được hình; đợi bé rảnh (hết rương quà, hết lời, không lái xe, không phim khác) mới chiếu phim
  const y0 = () => C.toys.somina, choi = () => { const y = y0(); if (y && C.on && !C.busy && !C.in && !P.car) C.playToy(y); };
  const sau = () => setTimeout(() => { if (!C.on || C.busy || !cua()) return; dem(); C.offers(); const d = C.chinhBe(), n = d && C.who(d.giver); if (n) C.trailTo(n); doi(); }, 60);
  let dangDoi = false, dieu = false; document.addEventListener('city:dieuhanh', e => { dieu = !!(e.detail && e.detail.on); });
  const vuong = () => { const s = G.SHOP && G.SHOP.state && G.SHOP.state(); return C.busy || C.in || P.car || C.flat || P.frozen > 0 || !!C.view.shot || dieu || G.isSpeaking() || G.LS.get('chestPending', false) || !!(s && (s.chestOn || s.restOn || s.shop)); };
  const xemDuoc = () => C.on && cua() && !C.auto && !C.quiet && !G.MUTE_PHIM;
  const LOI_PHIM = () => [L.chao(G.state.heroName), L.so, L.trong, L.ban, L.di];
  function doi(nhanh) { if (dangDoi) return; dangDoi = true; let yen = 0; (function k() { const o = doc(); if (!xemDuoc() || (o.phim && !o.cho.length)) { dangDoi = false; return; } yen = vuong() ? 0 : yen + 1; if (yen < (nhanh ? 1 : 4)) return setTimeout(k, 300); dangDoi = false; choi(); })(); }
  document.addEventListener('city:done', e => { if (!cua()) return; const o = doc(), h = hinhCua(e.detail && e.detail.id, [...o.co, ...o.cho]); if (h) ghi({ ...o, cho: [...o.cho, h.id] }); dem(); if (h && xemDuoc()) doi(); });
  document.addEventListener('bum:kid', () => { if (C.on && C.el && C.el.classList.contains('MN-phim')) C.stop(); });      // đổi bé giữa phim: dừng ngay, không ghi sang sổ bé kia
  C.mina = { doc, choi, phim: () => { ghi({ ...doc(), phim: false }); choi(); }, hinhCua: id => { const o = doc(), h = hinhCua(id, [...o.co, ...o.cho]); return h && h.id; }, SO, dung };

  let be = null, nghi = 0;
  const doiBe = () => { be = G.KID; const co = cua(); dem(); if (co) dung(); let moi = false; tuong.forEach(s => { if (s.off === co) { s.off = !co; moi = true; } }); if (moi) { C.unbake(); if (co) C.pushOut(P, .7); } if (nhom && co) veTrang(Math.floor(trangDang(doc().co) / 2)); if (co && doc().cho.length) setTimeout(doi, 1500); };
  C.sys({
    id: 'mina',
    init() {
      const b = C.blocks.plaza; if (b) { tuong = [{ x0: b.x + X - 2.2, x1: b.x + X + 2.2, z0: b.z + Z - 1.1, z1: b.z + Z + .8, off: true }, { x: b.x + X + MX, z: b.z + Z + MZ, r: .8, off: true }]; tuong.forEach(C.addSolid); }
      C.label('<div class="CT-place">🌼</div>', () => (!cua() || C.in || C.busy ? null : { x: y0().x, y: 5.2, z: y0().z }), { far: 34, min: .6 });
      const f = C.onOpen; C.onOpen = () => { const can = cua() && !doc().phim && !C.quiet && !C.auto && !G.MUTE_PHIM, q = C.quiet; if (can) C.quiet = true; try { f(); } finally { C.quiet = q; } doiBe(); if (can) Promise.all([G.coTieng(LOI_PHIM()), new Promise(r => setTimeout(r, 250))]).then(() => doi(true)); };
    },
    close() { if (nhom) nhom.visible = false; },
    tick(now) {
      if (be !== G.KID && C.on) doiBe(); if (!nhom) return; const xa = hyp(C.view.x - nhom.position.x, C.view.z - nhom.position.z); nhom.visible = cua() && !C.in && xa < 46; if (!nhom.visible) return;
      if (now > nghi && !C.busy && xa < 34) { nghi = now + .25; const id = canHinh(); if (id) { chup(id); veTrang(cap, moTrang); } }                 // làm dần từng hình, mỗi lần một hình, lúc bé rảnh
      const y = y0(), g = mina.g, gan2 = hyp(P.x - y.x, P.z - y.z), c = choMina; let dang = mina.dang, yaw = c.yaw;
      if (!C.busy) { if (gan2 < 9) { yaw = Math.atan2(P.x - nhom.position.x - c.x, P.z - nhom.position.z - c.z); dang = gan2 < 6 ? 'wave' : 'idle'; } }
      mina.yaw += Math.atan2(sin(yaw - mina.yaw), cos(yaw - mina.yaw)) * .14; g.position.set(c.x, .02 + c.y, c.z); g.rotation.y = mina.yaw; mina.v.pose(dang === 'buon' ? 'idle' : dang, now); if (dang === 'buon') { mina.v.J.head.rotation.x = .28; mina.v.J.head.rotation.z = sin(now * 3) * .1; }
    },
  });
})();


// ===== Hệ thống: mũ bảo hiểm. Lên mô tô hoặc vào đua thì hai bé tự đội mũ; ngồi xe hai bánh thì chân để hai bên yên =====
// C.mu.doi(true) giữ mũ khi không ngồi C.player.car (khu đua xe); C.mu.phao(true) thêm áo phao; C.mu.chan(a, bật) dáng chân hai bên yên.
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, MAU = ['#ff5a4d', '#3f9bff']; let giu = false, phao = false; const gan = new Map();
  function mu(T, mau) {
    const p = new C.Paint(), R = .76, g = new T.SphereGeometry(R, 20, 8, 0, 2 * PI, 0, 1.18), b = new T.SphereGeometry(R, 16, 6, PI * .5 + .98, 2 * PI - 1.96, 1.18, .98);      // chỏm và phần ôm gáy, chừa khuôn mặt
    p.raw(g, 0, .02, -.02, 1, 1, 1, mau, { flat: 1 }); p.raw(b, 0, .02, -.02, 1, 1, 1, mau, { flat: 1 });
    p.raw(new T.SphereGeometry(R + .015, 4, 8, PI * .5 - .13, .26, .12, 1.05), 0, .02, -.02, 1, 1, 1, '#ffffff', { flat: 1 }); p.raw(new T.SphereGeometry(R + .015, 4, 12, PI * 1.5 - .13, .26, .12, 1.9), 0, .02, -.02, 1, 1, 1, '#ffffff', { flat: 1 });
    for (let i = -3; i <= 3; i++) p.box(Math.sin(i * .27) * (R + .03), .3 - .05 * Math.abs(i) * .5, Math.cos(i * .27) * (R + .03), .24, .07, .16, '#2b2140', { ry: i * .27, flat: 1 });
    for (const s of [-1, 1]) p.cyl(s * (R - .03), -.06, 0, .17, .08, '#ffd23f', { rz: -s * PI / 2, seg: 10, flat: 1 });
    return p.mesh();
  }
  function ao() { const p = new C.Paint(); p.cyl(0, .5, 0, .46, .5, '#ff8a3d', { r2: .4, seg: 14 }); p.cyl(0, .68, 0, .455, .1, '#fff6cf', { r2: .44, seg: 14, flat: 1 }); p.box(0, .52, .42, .07, .44, .07, '#2b2140'); return p.mesh(); }
  const chan = (a, v) => { const r = a && a.rig; if (!r || !r.legL) return; if (v) { r.legL.rotation.z = .55; r.legR.rotation.z = -.55; r.legL.rotation.x = r.legR.rotation.x = -.75; a.chanXe = 1; } else if (a.chanXe) { r.legL.rotation.z = r.legR.rotation.z = 0; a.chanXe = 0; } };
  C.mu = { doi(v) { giu = v; }, phao(v) { phao = v; }, chan };
  C.sys({
    id: 'mubaohiem', lines: () => [], close() { giu = phao = false; },
    tick() {
      const T = window.THREE, hai = !!(C.player.car && C.player.car.def.bike), can = giu || hai;
      [C.hero.a, C.pal.a].forEach((a, i) => {
        if (!a || !a.rig || !a.rig.head) return; let g = gan.get(a); const bum = (i === 0) === (G.KID === 'bum');
        if (!g) { if (!can) return; g = { m: mu(T, MAU[bum ? 0 : 1]), a: ao() }; a.rig.head.add(g.m); a.root.add(g.a); gan.set(a, g); }
        g.m.visible = can; g.a.visible = can && phao; if (hai) chan(a, true); else if (!giu) chan(a, false);
      });
      for (const a of gan.keys()) if (a !== C.hero.a && a !== C.pal.a) { const g = gan.get(a); C.free3(g.m); C.free3(g.a); gan.delete(a); }      // hai bé vừa được dựng lại (đổi áo, đổi bé)
    },
  });
})();


// ===== Hệ thống: ngày và đêm. Một vòng chừng 12 phút: bình minh, sáng, trưa, chiều cam, tối xanh dịu =====
// Cho phần khác dùng: C.time() giờ trong phố 0..24; C.night() (hay C.toi) 0 (ngày) tới 1 (tối hẳn); C.setTime(giờ); sự kiện 'city:time' { phase } khi đổi buổi.
// C.sky của hệ thống khác (mưa, cầu vồng…) vẫn dùng như cũ: màu gửi vào nhân lên màu của giờ hiện tại theo tỉ lệ so với C.DAY, nhưng không bao giờ tối hơn cả hai (tối sẵn rồi thì không tối gấp đôi). C.sky(C.DAY) là trả lại; xong mỗi việc cũng tự trả lại.
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, NF = 22, NC = 9, hyp = Math.hypot;
  // giờ, chân trời, đỉnh trời, màu nắng, độ nắng, màu trời hắt, độ hắt, mây, biển chữ, đèn (0..1), sao (0..1)
  const KEY = [
    [0, '#5a74c4', '#26367f', '#dbe3ff', 1.05, '#cbd3f7', 1.6, '#8296d8', '#c3cbee', 1, 1],
    [4.3, '#5a74c4', '#26367f', '#dbe3ff', 1.05, '#cbd3f7', 1.6, '#8296d8', '#c3cbee', 1, 1],
    [5.3, '#d9a3c4', '#5e74c4', '#ffc9c0', 1.15, '#d3c6f2', 1.85, '#e2b3d2', '#e2dcf0', .55, .3],
    [6.2, '#ffd2b8', '#86b4ec', '#ffd9a8', 1.55, '#ffeadf', 1.95, '#ffe3d6', '#fff6ee', .08, 0],
    [7.6, '#cbeaff', '#74c0f5', '#fff0cc', 1.85, '#ffffff', 2.1, '#ffffff', '#ffffff', 0, 0],
    [9.5, '#bfe8ff', '#62b8f5', '#fff1d6', 1.9, '#ffffff', 2.1, '#ffffff', '#ffffff', 0, 0],
    [14.5, '#bfe8ff', '#62b8f5', '#fff1d6', 1.9, '#ffffff', 2.1, '#ffffff', '#ffffff', 0, 0],
    [16.4, '#ffe2b5', '#7fb9e6', '#ffd98f', 1.95, '#fff0dc', 2.0, '#fff0d8', '#fff8ee', 0, 0],
    [17.7, '#ffb27d', '#8f8fd0', '#ffc182', 1.8, '#ffe4d2', 1.9, '#ffc39c', '#ffeedd', .22, 0],
    [18.7, '#c98bb8', '#4f5cae', '#ffc4b4', 1.2, '#dccdf0', 1.75, '#c795c4', '#ddd3ee', .75, .3],
    [19.8, '#5a74c4', '#26367f', '#dbe3ff', 1.05, '#cbd3f7', 1.6, '#8296d8', '#c3cbee', 1, 1],
    [24, '#5a74c4', '#26367f', '#dbe3ff', 1.05, '#cbd3f7', 1.6, '#8296d8', '#c3cbee', 1, 1],
  ];
  const PH = h => (h < 4.8 || h >= 19.3 ? 'toi' : h < 6.6 ? 'binhminh' : h < 11 ? 'sang' : h < 15.5 ? 'trua' : 'chieu');
  let hour = 8, T = null, tm2 = null, live = false, ready = false, dirty = true, next = 0, was = null, night = 0, phase = '', saveAt = 0;
  let dome, stars, sun, moon, glow, fly, clouds = null, uni = null, tag = null, K = [], F = [], o3, badge = 0, work = false, doneAt = 0;
  const raw = C.sky, ext = {}, O = {}, dir = { x: 0, y: 0, z: 0 };
  C.time = () => hour; C.night = () => night;
  C.setTime = h => { h = +h; if (!isFinite(h)) return; hour = ((h % 24) + 24) % 24; dirty = true; };
  const load = () => { const s = G.LS.get('city_ngaydem', null), h = s && typeof s === 'object' ? s.h : null; hour = typeof h === 'number' && isFinite(h) && h >= 0 && h < 24 ? h : 8; dirty = true; };
  const save = () => { try { G.LS.set('city_ngaydem', { h: Math.round(hour * 100) / 100 }); } catch (e) { } };

  // hệ thống khác gọi C.sky: nhớ màu họ xin. Trong nhà thì chỉ báo khung đặt lại đèn phòng
  C.sky = o => {
    if (!live) return raw(o); const d = tm2 || (tm2 = new T.Color());
    for (const k in o) { const v = o[k], b = C.DAY[k]; if (v == null || b == null) continue; if (typeof b === 'number') ext[k] = v; else { d.set(b); const e = ext[k] || (ext[k] = { r: new T.Color(), d: new T.Color() }); e.r.set(v); e.d.copy(d); } }
    dirty = true; if (C.in) raw({});
  };
  // h: giá trị của giờ này, r: giá trị được xin, d: ban ngày. Ban ngày ra đúng r; tối mà xin tối thì giữ mức tối hơn trong hai, không nhân đôi
  const join = (h, r, d) => Math.max(h * Math.min(2.2, r / d), Math.min(h, r));

  // ---------- hình vẽ
  function face(kind) {                                                    // mặt trời, mặt trăng tự vẽ
    const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'); x.translate(128, 128);
    const halo = (r, a) => { const g = x.createRadialGradient(0, 0, 40, 0, 0, r); g.addColorStop(0, a); g.addColorStop(1, a.replace(/[\d.]+\)$/, '0)')); x.fillStyle = g; x.fillRect(-128, -128, 256, 256); };
    const ball = (r, a, b) => { const g = x.createRadialGradient(-18, -20, 6, 0, 0, r); g.addColorStop(0, a); g.addColorStop(1, b); x.fillStyle = g; x.beginPath(); x.arc(0, 0, r, 0, 7); x.fill(); };
    if (kind === 'sun') {
      halo(126, 'rgba(255,232,150,.75)'); x.fillStyle = '#ffd84a'; for (let i = 0; i < 12; i++) { x.save(); x.rotate(i * PI / 6); x.beginPath(); x.moveTo(-11, -66); x.quadraticCurveTo(0, i % 2 ? -100 : -118, 11, -66); x.fill(); x.restore(); }
      ball(62, '#fff6b8', '#ffcb2e');
    } else { halo(126, 'rgba(214,226,255,.6)'); ball(66, '#fffef2', '#f3e6b4'); x.fillStyle = 'rgba(214,196,140,.4)'; for (const [a, b, r] of [[-38, 26, 9], [36, -30, 12], [44, 22, 6], [-30, -36, 7], [4, 48, 7]]) { x.beginPath(); x.arc(a, b, r, 0, 7); x.fill(); } }
    x.strokeStyle = x.fillStyle = kind === 'sun' ? '#a85a12' : '#7a6a54'; x.lineWidth = 5; x.lineCap = 'round';
    if (kind === 'sun') for (const s of [-1, 1]) { x.beginPath(); x.arc(s * 21, -8, 6, 0, 7); x.fill(); } else for (const s of [-1, 1]) { x.beginPath(); x.arc(s * 21, -10, 9, .25, PI - .25); x.stroke(); }   // trăng ngủ, mắt nhắm
    x.beginPath(); x.arc(0, 6, 17, .35, PI - .35); x.stroke(); x.fillStyle = 'rgba(255,140,130,.5)'; for (const s of [-1, 1]) { x.beginPath(); x.arc(s * 38, 10, 9, 0, 7); x.fill(); }
    const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace;
    const m = new T.Mesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, fog: false })); m.frustumCulled = false; m.renderOrder = -2; m.visible = false; return m;
  }
  // ánh đèn: một chất liệu cho quầng đèn (0), vệt sáng dưới đất (1), cửa sổ (2), đom đóm (3). Màu đã nhân sẵn, nên vừa cộng sáng vừa phủ được
  const VS = `attribute vec4 aK; attribute vec3 aC; uniform float uK, uT, uFar; varying vec2 vP; varying vec4 vK; varying vec3 vC; varying float vA;
    void main(){ vP = position.xy * 2.; vK = aK; vC = aC; vec4 c;
      if (aK.x < .5 || aK.x > 2.5) { c = viewMatrix * vec4(instanceMatrix[3].xyz, 1.); c.xyz *= 1. - .7 / max(1., length(c.xyz)); c.xy += position.xy * length(instanceMatrix[0].xyz); }
      else c = viewMatrix * instanceMatrix * vec4(position, 1.);
      float s = fract(aK.y); vA = aK.x > 2.5 ? uK * (.35 + .65 * pow(.5 + .5 * sin(uT * (1.1 + s) + s * 40.), 2.)) : smoothstep(s * .55, s * .55 + .4, uK);
      vA *= 1. - smoothstep(uFar * .35, uFar * .9, -c.z); if (aK.x > 2.5) vA *= smoothstep(4., 9., -c.z); else if (aK.x < .5) vA *= smoothstep(1.5, 6., -c.z); gl_Position = vA < .004 ? vec4(2., 2., 2., 1.) : projectionMatrix * c; }`;
  const FS = `varying vec2 vP; varying vec4 vK; varying vec3 vC; varying float vA;
    void main(){ float d = length(vP), a, cover = 0.; vec3 c = vC;
      if (vK.x < .5) { a = pow(max(0., 1. - d), 2.2) * .85; float k = smoothstep(.3, .14, d); a += k * .5; c = mix(vC, vec3(1., .93, .66), k); cover = k * .6; }
      else if (vK.x < 1.5) { a = pow(max(0., 1. - d), 1.4) * .5; }
      else if (vK.x < 2.5) { vec2 q = vP * (vK.zw + .75), e = abs(q) - vK.zw; float o = length(max(e, 0.)); bool inn = max(e.x, e.y) < 0.;
        if (inn) { float bar = min(smoothstep(.03, .07, abs(q.x)), smoothstep(.03, .07, abs(q.y))); a = .55 + .45 * bar; cover = .8 * bar; c = mix(vC, vec3(1., .95, .72), .55 * (1. - smoothstep(0., 1.1, length(q + vec2(0., .15))))); }
        else a = pow(max(0., 1. - o / .72), 2.) * .34; }
      else { a = pow(max(0., 1. - d), 2.6) * .8 + smoothstep(.3, .12, d); }
      a *= vA; if (a < .004) discard; gl_FragColor = vec4(c * a, cover * vA); }`;
  const mat4glow = () => new T.ShaderMaterial({ uniforms: { uK: uni.uK, uT: uni.uT, uFar: uni.uFar }, vertexShader: VS, fragmentShader: FS, transparent: true, depthWrite: false, blending: T.CustomBlending, blendEquation: T.AddEquation, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor });
  function lights(n, mt) {                                                 // n đốm sáng trong một lượt vẽ
    const g = new T.PlaneGeometry(1, 1); g.setAttribute('aK', new T.InstancedBufferAttribute(new Float32Array(n * 4), 4)); g.setAttribute('aC', new T.InstancedBufferAttribute(new Float32Array(n * 3), 3));
    const m = new T.InstancedMesh(g, mt, n); m.frustumCulled = false; m.renderOrder = 5; m.visible = false; m.put = (i, kind, seed, a, b, r, gg, bb) => { g.attributes.aK.setXYZW(i, kind, seed, a, b); g.attributes.aC.setXYZ(i, r, gg, bb); }; return m;
  }

  function init() {
    T = window.THREE; o3 = new T.Object3D(); K = KEY.map(k => k.map((v, i) => (typeof v === 'string' ? new T.Color(v) : v)));
    for (const k of ['bg', 'fog', 'sun', 'hemi', 'top', 'cloud', 'sign']) O[k] = new T.Color(); lastC.c = new T.Color(); lastS.c = new T.Color(); uni = { uK: { value: 0 }, uT: { value: 0 }, uFar: { value: 165 }, uPx: { value: 1 }, uStar: { value: 0 }, uTop: { value: new T.Color() }, uHor: { value: new T.Color() }, uDir: { value: new T.Vector3() }, uWarm: { value: 0 } };
    C.scene.traverse(o => { if (!clouds && o.isMesh && o.material.isMeshBasicMaterial && o.material.fog === false) clouds = o.material; });
    // vòm trời chuyển màu, luôn ở quanh máy quay
    dome = new T.Mesh(new T.SphereGeometry(390, 20, 8, 0, 2 * PI, 0, PI * .56), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, uniforms: uni,
      vertexShader: 'varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.); }',
      fragmentShader: 'varying vec3 vD; uniform vec3 uTop, uHor, uDir; uniform float uWarm; void main(){ vec3 d = normalize(vD); float h = smoothstep(.02, .62, d.y); vec3 c = mix(uHor, uTop, h); c += vec3(1., .5, .2) * uWarm * pow(max(0., dot(d, uDir)), 7.); gl_FragColor = vec4(c, 1.);\n#include <colorspace_fragment>\n}' }));
    dome.frustumCulled = false; dome.renderOrder = 1;
    // sao
    const n = 170, P = new Float32Array(n * 3), S = new Float32Array(n * 2); let q = 7; const rnd = () => (q = (q * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < n; i++) { const a = rnd() * 2 * PI, e = .1 + Math.pow(rnd(), 1.5) * 1.25; P[i * 3] = Math.cos(a) * Math.cos(e) * 380; P[i * 3 + 1] = Math.sin(e) * 380; P[i * 3 + 2] = Math.sin(a) * Math.cos(e) * 380; S[i * 2] = i % 7 === 0 ? 17 + rnd() * 9 : 5 + rnd() * 5; S[i * 2 + 1] = rnd(); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setAttribute('aS', new T.BufferAttribute(S, 2));
    stars = new T.Points(g, new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: uni,
      vertexShader: 'attribute vec2 aS; uniform float uT, uPx, uStar; varying float vA; varying float vB; void main(){ vB = step(12., aS.x); float w = .5 + .5 * sin(uT * (.8 + aS.y * 1.6) + aS.y * 50.); vA = uStar * mix(.45, 1., w) * smoothstep(.02, .2, position.y / 380.); gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.); gl_PointSize = aS.x * uPx * (vB > .5 ? .7 + .3 * w : 1.); }',
      fragmentShader: 'varying float vA; varying float vB; void main(){ vec2 p = abs(gl_PointCoord * 2. - 1.); float d = length(p), a = smoothstep(1., .2, d); if (vB > .5) a = smoothstep(.34, .1, d) + max(0., 1. - d) * smoothstep(.16, 0., min(p.x, p.y)); gl_FragColor = vec4(vec3(1., .97, .86) * a * vA, 1.); }' }));
    stars.frustumCulled = false; stars.renderOrder = -3; stars.visible = false; sun = face('sun'); moon = face('moon');
    // đèn đường và cửa sổ
    const M = C.W.marks || [], lamps = M.filter(m => m.kind === 'lamp'), wins = M.filter((m, i) => m.kind === 'win' && i % 7 !== 3), N = lamps.length * 2 + wins.length; let i = 0; const mt = mat4glow(); glow = lights(Math.max(1, N), mt);
    const set = (x, y, z, rx, ry, sx, sy) => { o3.position.set(x, y, z); o3.rotation.set(rx, ry, 0, 'YXZ'); o3.scale.set(sx, sy, 1); o3.updateMatrix(); glow.setMatrixAt(i, o3.matrix); };
    lamps.forEach((m, k) => { const s = (k * .37) % .5; set(m.x, .3, m.z, -PI / 2, 0, 9.5, 9.5); glow.put(i++, 1, s, 0, 0, 1, .74, .36); });
    wins.forEach((m, k) => { const w = m.w || 1.3, h = m.h || 1.3, c = [[1, .8, .42], [1, .72, .36], [1, .86, .55]][k % 3]; set(m.x + Math.sin(m.ry || 0) * .24, m.y, m.z + Math.cos(m.ry || 0) * .24, 0, m.ry || 0, w + 1.5, h + 1.5); glow.put(i++, 2, (k * .618) % .999, w / 2, h / 2, ...c); });
    lamps.forEach((m, k) => { const s = (k * .37) % .5; set(m.x, m.y, m.z, 0, 0, 4.4, 4.4); glow.put(i++, 0, s, 0, 0, 1, .78, .4); });
    glow.count = N; glow.instanceMatrix.needsUpdate = true;
    // đom đóm quanh bé, đèn trước của xe đang chạy
    fly = lights(NF + NC, mt); for (let k = 0; k < NF; k++) { F.push({ x: 1e4, z: 0, s: k * 2.399, k: 0 }); fly.put(k, 3, k / NF, 0, 0, .72, 1, .16); } for (let k = 0; k < NC; k++) fly.put(NF + k, 1, .1, 0, 0, 1, .9, .62);
    for (const m of [dome, stars, sun, moon, glow, fly]) C.scene.add(m);
    // mặt trời, mặt trăng nhỏ đi quanh vành bản đồ, cho bé thấy trời đang sáng hay tối (không bấm được)
    tag = document.createElement('div'); tag.setAttribute('aria-hidden', 'true'); tag.style.cssText = 'position:absolute;width:38px;height:38px;z-index:29;pointer-events:none;display:none';
    tag.innerHTML = `<svg viewBox="-20 -20 40 40" width="38" height="38"><g class="s"><path d="${Array.from({ length: 16 }, (_, k) => { const r = k % 2 ? 12.5 : 18.5, a = k * PI / 8; return (k ? 'L' : 'M') + (Math.cos(a) * r).toFixed(1) + ' ' + (Math.sin(a) * r).toFixed(1); }).join('')}Z" fill="#ffb52e" stroke="#2b2140" stroke-width="2.4" stroke-linejoin="round"/><circle r="9.5" fill="#ffe066"/></g><g class="m"><circle r="16.5" fill="#34468f" stroke="#2b2140" stroke-width="2.4"/><path d="M4 -11 A11.5 11.5 0 1 0 11 5 A9.5 9.5 0 0 1 4 -11Z" fill="#fff1b0"/><circle cx="8" cy="-6" r="1.7" fill="#fff"/></g></svg>`;
    C.el.appendChild(tag); ready = true;
  }

  // ---------- màu của giờ hiện tại
  const arc = (u, top) => { const a = PI * u, e = Math.sin(a) * top - .03; dir.x = Math.cos(a) * Math.cos(e); dir.y = Math.sin(e); dir.z = -Math.sin(a) * Math.cos(e); };   // mọc đằng đông, qua phía bắc (phía bé nhìn), lặn đằng tây
  const put = (m, r) => { const p = C.cam.position; m.position.set(p.x + dir.x * 330, p.y + dir.y * 330, p.z + dir.z * 330); m.scale.set(r, r, 1); m.lookAt(p); };
  const mul = (c, e) => { if (e) c.setRGB(Math.min(1, join(c.r, e.r.r, e.d.r)), Math.min(1, join(c.g, e.r.g, e.d.g)), Math.min(1, join(c.b, e.r.b, e.d.b))); }, num = (v, k) => (ext[k] == null ? v : join(v, ext[k], C.DAY[k])), dimmed = () => (ext.sunI == null ? 1 : Math.min(1, ext.sunI / C.DAY.sunI));
  const own = (c, to, last) => { if (!C.busy || !last.set || c.equals(last.c)) { c.copy(to); last.c.copy(to); last.set = true; } }, lastC = { c: null, set: false }, lastS = { c: null, set: false };   // đang làm việc mà việc đó tự tô mây, biển chữ thì để yên
  const sunU = h => (h - 5.4) / 13.4, moonU = h => ((h + 24 - 18.9) % 24) / 10.6;
  function paint() {
    let i = 0; while (i < K.length - 2 && hour >= K[i + 1][0]) i++; const a = K[i], b = K[i + 1]; let u = Math.min(1, Math.max(0, (hour - a[0]) / (b[0] - a[0]))); u = u * u * (3 - 2 * u); const n = k => a[k] + (b[k] - a[k]) * u;
    O.fog.lerpColors(a[1], b[1], u); O.top.lerpColors(a[2], b[2], u); O.sun.lerpColors(a[3], b[3], u); O.hemi.lerpColors(a[5], b[5], u); O.cloud.lerpColors(a[7], b[7], u); O.sign.lerpColors(a[8], b[8], u);
    mul(O.fog, ext.fog || ext.bg); mul(O.top, ext.bg); mul(O.cloud, ext.bg); mul(O.sun, ext.sun); mul(O.hemi, ext.hemi); O.bg.copy(O.fog);
    O.sunI = num(n(4), 'sunI'); O.hemiI = num(n(6), 'hemiI'); O.near = num(C.DAY.near, 'near'); O.far = num(C.DAY.far, 'far'); C.toi = night = n(9); const st = n(10) * dimmed();
    raw(O); uni.uHor.value.copy(O.fog); uni.uTop.value.copy(O.top); if (clouds) own(clouds.color, O.cloud, lastC); own(C.atlas.mat().color, O.sign, lastS);
    uni.uK.value = night; uni.uStar.value = st; uni.uFar.value = O.far;
    const s = sunU(hour), m = moonU(hour); arc(Math.min(1, Math.max(0, s)), .66); C.lights.sun.position.set(-dir.x * -34, 60, 45);
    uni.uDir.value.set(dir.x, dir.y, dir.z); const low = Math.max(0, 1 - Math.abs(dir.y) / .42); uni.uWarm.value = s > -.04 && s < 1.04 ? low * .34 : 0;
    stars.visible = st > .01; glow.visible = night > .01; sun.visible = s > -.02 && s < 1.02; moon.visible = m > 0 && m < 1;
    sun.material.opacity = dimmed(); moon.material.opacity = Math.min(1, night * 1.5) * sun.material.opacity;
    const p = PH(hour); if (p !== phase) { const old = phase; phase = p; gazed = false; if (old) document.dispatchEvent(new CustomEvent('city:time', { detail: { phase: p, hour } })); }
    // hình nhỏ trên vành bản đồ
    const day = hour >= 5.4 && hour < 18.9, t = day ? s : m, an = PI * (1 - Math.min(1, Math.max(0, t))); if (tag) { tag.style.right = (102 - Math.cos(PI - an) * 82 - 19).toFixed(1) + 'px'; tag.style.top = (100 - Math.sin(an) * 82 - 19).toFixed(1) + 'px'; if (badge !== (day ? 1 : 2)) { badge = day ? 1 : 2; tag.querySelector('.s').style.display = day ? '' : 'none'; tag.querySelector('.m').style.display = day ? 'none' : ''; } }
  }
  const show = v => { if (!ready) return; dome.visible = v; if (tag) tag.style.display = v ? '' : 'none'; if (!v) { for (const m of [stars, sun, moon, glow, fly]) m.visible = false; C.atlas.mat().color.set('#ffffff'); lastS.set = false; } };

  // ---------- ngắm trời: bé đứng yên lúc hoàng hôn, tối, bình minh thì máy quay từ từ ngước lên một lát; bé cử động là trở lại ngay. Mỗi buổi một lần
  let still = 0, gazed = false, shot = null, end = 0;
  const unGaze = () => { if (shot && C.view.shot === shot) C.shot(null); shot = null; still = 0; };
  function gaze(dt) {
    const P = C.player, calm = !C.busy && !C.in && !P.car && !P.frozen && !P.path && P.v < .3 && !C.auto && !P.hop && !(C.cuchi && C.cuchi.on) && !document.querySelector('.CU');
    if (shot) { if (!calm || C.now > end || C.view.shot !== shot) unGaze(); return; }
    if (!calm || C.view.shot) { still = 0; return; } still += dt; if (gazed || still < 7 || (phase !== 'toi' && phase !== 'binhminh' && !(phase === 'chieu' && hour > 17.3))) return;
    still = 0; const s = sunU(hour); if (s > 0 && s < 1) arc(s, .66); else { const m = moonU(hour); if (m < 0 || m > 1) return; arc(m, .4); }
    const y = Math.atan2(-dir.x, -dir.z), o = C.openYaw(P.x, P.z, 9, y, .02), e = Math.abs(((o - y + PI * 5) % (2 * PI)) - PI); if (e > .5) return;   // vướng nhà thì thôi, lát nữa thử lại
    gazed = true; end = C.now + 9; shot = { x: P.x, z: P.z, y: 3.3, yaw: o, dist: 9.5, pitch: -.14 }; C.shot(shot);
  }
  document.addEventListener('pointerdown', () => { still = 0; if (shot) unGaze(); }, true);

  // có việc tự tô thẳng nền trời và đèn (không qua C.sky): vòm trời đổi theo nền, và đêm thì không để tối quá
  function follow() {
    const b = C.scene.background, L = C.lights.hemi; if (night > 0 && L.intensity < 1) L.intensity = 1; if (!b || !b.isColor || b.equals(O.bg)) return;
    const h = uni.uHor.value, t = uni.uTop.value, q = O.bg; h.copy(b); t.setRGB(O.top.r * Math.min(1, b.r / Math.max(.02, q.r)), O.top.g * Math.min(1, b.g / Math.max(.02, q.g)), O.top.b * Math.min(1, b.b / Math.max(.02, q.b)));
  }

  // ---------- mỗi hình
  function moving(now, dt) {
    const P = C.player, W = C.W, k = Math.min(1, dt * 1.5); let i = 0;
    for (; i < NF; i++) {
      const b = F[i]; if (Math.abs(b.x - P.x) > 19 || Math.abs(b.z - P.z) > 19) { const a = b.s * 5 + now, r = 6 + (i % 5) * 2.4; b.x = P.x + Math.cos(a) * r; b.z = P.z + Math.sin(a) * r; b.k = 0; }
      const t = now * .32 + b.s, x = b.x + Math.sin(t) * 2.2, z = b.z + Math.cos(t * .8) * 2.2, on = !C.busy && !C.onRoad(x, z) ? 1 : 0; b.k += (on - b.k) * k;
      o3.position.set(x, 1.3 + Math.sin(t * 2.1) * .7, z); o3.rotation.set(0, 0, 0); o3.scale.setScalar(Math.max(.001, b.k * .62)); o3.updateMatrix(); fly.setMatrixAt(i, o3.matrix);
    }
    for (let j = 0; j < NC; j++, i++) {                                    // vệt đèn trước xe
      const c = j < NC - 1 ? W.traffic[j] : P.car, v = c && (c === P.car || c.g.visible); if (v) { const yaw = c.yaw; o3.position.set(c.x + Math.sin(yaw) * 5.6, .31, c.z + Math.cos(yaw) * 5.6); o3.rotation.set(-PI / 2, yaw, 0, 'YXZ'); o3.scale.set(5, 8, 1); } else { o3.position.set(0, -50, 0); o3.scale.setScalar(.001); }
      o3.updateMatrix(); fly.setMatrixAt(i, o3.matrix);
    }
    fly.instanceMatrix.needsUpdate = true;
  }

  C.sys({
    id: 'ngaydem', init,
    open() { if (!ready) return; load(); live = true; was = null; phase = ''; gazed = false; still = 0; next = 0; dirty = true; saveAt = 0; badge = 0; work = false; doneAt = 0; lastC.set = lastS.set = false; },
    close() { if (!ready) return; unGaze(); if (live) save(); live = false; show(false); for (const k in ext) delete ext[k]; if (clouds) clouds.color.set('#ffffff'); raw(C.DAY); C.lights.sun.position.set(-30, 60, 45); },
    tick(now, dt) {
      if (!live) return; const inn = !!C.in;
      if (!C.busy) { const n = hour >= 19.8 || hour < 4.3; hour += dt * (n ? .038 : .0312); if (hour >= 24) hour -= 24; }          // đang làm việc thì trời đứng yên. Tối hẳn chừng 3 phút 45 giây, phần còn lại chừng 8 phút
      if (C.busy) work = true; else if (work) { work = false; doneAt = now + .12; } if (doneAt && now > doneAt) { doneAt = 0; if (!C.busy) C.sky(C.DAY); }   // việc nào quên trả trời thì trả giúp
      if (inn !== was) { was = inn; show(!inn); dirty = true; } if (now > saveAt) { if (saveAt) save(); saveAt = now + 20; }
      if (inn) { gaze(dt); return; } if (dirty || (!C.busy && now > next)) { dirty = false; next = now + .2; paint(); } else if (C.busy) follow();
      uni.uT.value = now % 1000; uni.uPx.value = C.R3.getPixelRatio(); if (sun.visible) { arc(sunU(hour), .66); put(sun, 74); } if (moon.visible) { arc(moonU(hour), .4); put(moon, 62); }
      const f = night > .03; if (fly.visible !== f) fly.visible = f; if (f) moving(now, dt); gaze(dt);
    },
  });
})();


// ===== Hệ thống: ngoại vi bản đồ (|x|, |z| > C.HALF): sóng biển, thuyền buồm, cá heo, hải đăng, khinh khí cầu, máy bay kéo băng rôn, tàu hoả vòng quanh, hải âu, núi xa =====
// Rẻ: mỗi loại một InstancedMesh, tự bỏ những vật ngoài khung nhìn hoặc đã chìm trong sương; đứng giữa phố thì gần như không tốn lượt vẽ nào.
// Mọi khoảng cách tính từ mép bản đồ: XA là phần bản đồ rộng thêm so với phố 25 khu lúc đầu (nửa cạnh 126).
// Máy quay đi bộ cúi xuống nên mép trên khung hình ngang tầm máy quay (cao khoảng 7,5): phía biển nam mọi thứ cố ý bay thấp để bé nhìn thấy.
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, sin = Math.sin, cos = Math.cos, hyp = Math.hypot, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), sm = (a, b, v) => { v = clamp((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
  const XA = C.HALF - 126, MAX = 12, RAIL = C.HALF + 5, NAM = C.HALF + 11, RR = 7, SPEED = 10, CAR = 5.2, NT = 3, NW = 4, DOAN = 30, LH = { x: 30, z: 162 + XA }, AIR = 1.35, POD = 6.4, BN = 12, BL = 11, BH = 2.3;
  let T, root = null, cam, tm, M = {}, sea, mount, beam, banner, fr, sp, pv, m4, col, now = 0, calls = 0, uT = { value: 0 }, pod = { t0: 2, x: 0, z: 154 + XA, dir: 1 }, flock = { x: 0, z: 131 + XA, ax: 1, on: false }, toot = 0, tooted = false, boxes = [];
  const o = { x: 0, z: 0, yaw: 0 };
  // điểm trên vòng vuông bo góc: nửa cạnh h, bán kính góc r, đi từ nam sang đông, bắc, tây
  const len = (h, r) => 4 * (2 * (h - r) + r * PI / 2);
  function ring(h, r, s) {
    const st = 2 * (h - r), side = st + r * PI / 2, L = side * 4; s = ((s % L) + L) % L; const k = Math.floor(s / side) % 4, u = s - k * side; let x, z, y = PI / 2;
    if (u < st) { x = u - h + r; z = h; } else { const a = (u - st) / r; x = h - r + r * sin(a); z = h - r + r * cos(a); y += a; }
    for (let i = 0; i < k; i++) { const t = x; x = z; z = -t; } o.x = x; o.z = z; o.yaw = y + k * PI / 2; return o;
  }
  // đường ray: ba phía bắc, đông, tây cách tâm RAIL, phía nam ra tới NAM vì nước Vịnh Biển Xanh trải tới HALF + 8. Cùng chiều đi với ring
  const RC = [[RAIL - RR, NAM - RR], [RAIL - RR, RR - RAIL], [RR - RAIL, RR - RAIL], [RR - RAIL, NAM - RR]], RL = [0, 1, 2, 3].map(k => (k % 2 ? NAM + RAIL : 2 * RAIL) - 2 * RR), RQ = RR * PI / 2, TL = RL[0] * 2 + RL[1] * 2 + RQ * 4;
  function rail(s) {
    s = ((s % TL) + TL) % TL; let k = 0; while (k < 3 && s >= RL[k] + RQ) s -= RL[k++] + RQ; const u = Math.min(s, RL[k]), c = s > RL[k] ? RC[k] : RC[(k + 3) % 4], y = PI / 2 * (k + 1) + (s - u) / RR, e = s > RL[k] ? 0 : u;
    o.x = c[0] - cos(y) * RR + sin(y) * e; o.z = c[1] + sin(y) * RR + cos(y) * e; o.yaw = y; return o;
  }
  // núi của vùng Núi Tuyết (city_w_tuyet.js) lấn ra tới HALF + 8: ray chui hầm qua núi. [từ, tới] tính theo x ở mép bắc và theo z ở mép đông
  const NUI = (x, z) => (z < -C.HALF && ((x > 122 && x < 180) || x > 212)) || (x > C.HALF && (z < -209 || (z > -176 && z < -120)));
  const geo = f => { const p = new C.Paint(); f(p); return p.mesh().children[0].geometry; };
  // nhóm vật giống nhau. w: thứ tự ưu tiên khi quá số lượt vẽ
  function inst(id, g, n, mat, tint) { const m = new T.InstancedMesh(g, mat || C.mat(), n); m.frustumCulled = false; m.count = 0; if (tint) for (let i = 0; i < n; i++) m.setColorAt(i, col.set('#ffffff')); root.add(m); g.computeBoundingSphere(); return (M[id] = { m, n: 0, r: g.boundingSphere.radius + g.boundingSphere.center.length(), tint: tint && tint.map(c => new T.Color(c)) }); }
  // thấy được không: trong khung nhìn, chưa chìm trong sương, và không chen giữa máy quay với bé
  let cx = 0, cy = 0, cz = 0, far = 170, near = 0, busy = false;
  function sees(x, y, z, r, fly) { const d = hyp(x - cx, y - cy, z - cz); if (d - r > far || ((fly || busy) && d < near)) return false; sp.center.set(x, y, z); sp.radius = r + 1.5; return fr.intersectsSphere(sp); }
  function put(k, x, y, z, rx, ry, rz, s, sy, c, fly) { if (k.n >= k.m.instanceMatrix.count || !sees(x, y, z, k.r * s, fly)) return false; m4.position.set(x, y, z); m4.rotation.set(rx, ry, rz); m4.scale.set(s, s * sy, s); m4.updateMatrix(); k.m.setMatrixAt(k.n, m4.matrix); if (k.tint) k.m.setColorAt(k.n, k.tint[c % k.tint.length]); k.n++; return true; }

  // ---------- hình
  function buildSea() {
    const D = [145.4, 146.6, 147.8, 149.2, 151, 153, 155, 157.2, 159.6, 162.2, 165, 168, 172, 177, 183, 190, 198, 206].map(d => d + XA), N = 56, P = [], K = [], I = [], W = N + 1, c = new T.Color(), a = [['#ffffff', 146], ['#c9f3f2', 149], ['#8fe0ea', 156], ['#78d0ec', 168], ['#6fc8ee', 184]].map(([h, d]) => [new T.Color(h), d + XA]);
    for (const d of D) for (let i = 0; i <= N; i++) { P.push((i / N * 2 - 1) * d, 0, d); let j = 0; while (j < a.length - 2 && d > a[j + 1][1]) j++; c.copy(a[j][0]).lerp(a[j + 1][0], clamp((d - a[j][1]) / (a[j + 1][1] - a[j][1]), 0, 1)); K.push(c.r, c.g, c.b); }
    for (let j = 0; j < D.length - 1; j++) for (let i = 0; i < N; i++) { const q = j * W + i; I.push(q, q + W, q + 1, q + 1, q + W, q + W + 1); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(P.map((_, i) => (i % 3 === 1 ? 1 : 0)), 3)); g.setAttribute('color', new T.Float32BufferAttribute(K, 3)); g.setIndex(I);
    const mat = new T.MeshLambertMaterial({ vertexColors: true, flatShading: true });
    mat.onBeforeCompile = s => {
      s.uniforms.uT = uT; s.vertexShader = 'uniform float uT;\n' + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
        vec2 w = (instanceMatrix * vec4(position, 1.)).xz; float d = max(abs(w.x), abs(w.y)) - ${XA.toFixed(1)}, q = abs(w.x) > abs(w.y) ? w.y : w.x, open = smoothstep(149., 157., d) * (1. - smoothstep(172., 200., d));
        float a = sin(d * .62 + uT * 1.25 + sin(q * .06) * 1.6), b = sin(q * .23 - uT * .7 + d * .2), lap = .5 + .5 * sin(uT * .9 + sin(q * .05) * 2.);
        float hs = d < 145.5 ? -.6 : -.42 + .36 * lap * (1. - smoothstep(146., 150., d)) + .1 * smoothstep(149., 152., d);
        transformed.y = d > 205. ? -.52 : hs + open * (.36 * (.5 + .5 * a) + .16 * (.5 + .5 * b));
        vColor.rgb = mix(vColor.rgb, vec3(1.), open * smoothstep(.55, 1., a) * (.35 + .35 * b));`);
    }; mat.customProgramCacheKey = () => 'ngoaivi-song';
    return [g, mat];
  }
  // đoạn ray thẳng dài DOAN bước dọc trục x; góc ray vẽ quanh tâm cung
  const ray = p => { for (let i = 0; i < DOAN / 3; i++) p.box(-DOAN / 2 + 1.5 + i * 3, -.22, 0, .5, .16, 2.5, '#a9835e', { flat: 1 }); for (const s of [-1, 1]) p.box(0, -.08, s * .75, DOAN, .15, .16, '#8f9bb0', { flat: 1 }); };
  function goc(p) {
    for (let i = 0; i < 6; i++) { const a = (i + .5) / 6 * PI / 2, L = 2 * RR * sin(PI / 24); p.at(sin(a) * RR, 0, cos(a) * RR, a, q => { for (const s of [-1, 1]) q.box(0, -.08, s * .75, L + .3, .15, .16, '#8f9bb0', { flat: 1 }); for (const s of [-1, 1]) q.box(s * L / 4, -.22, 0, .5, .16, 2.5, '#a9835e', { flat: 1 }); }); }
  }
  // cửa hầm: vòm đá, mặt trước quay về +z, phía sau chui vào đồi
  const ham = p => {
    for (const s of [-1, 1]) { p.box(s * 2.15, -.3, -1.3, 1, 3.3, 2.6, '#cbbfae'); for (let i = 0; i < 3; i++) p.box(s * (2 + i % 2 * .3), .15 + i * 1.02, .03, .55, .42, .1, '#b3a692', { flat: 1 }); }
    for (let i = 0; i < 7; i++) { const a = (i + .5) / 7 * PI, r = 1.7; p.box(cos(a) * r, 3 + sin(a) * r, -1.3, 1.16, .84, 2.64, i === 3 ? '#ffd23f' : i % 2 ? '#e3d8c6' : '#cbbfae', { rz: a - PI / 2 }); }
    p.box(0, 0, -1.5, 3.4, 3.1, .1, '#2c2a3d', { flat: 1 }); p.cyl(0, 3, -1.45, 1.72, .1, '#2c2a3d', { rx: PI / 2, seg: 12, flat: 1 });
    for (const [x, y, r] of [[-2.7, 3.3, .7], [2.7, 3.2, .75], [-1.5, 4.75, .6], [1.6, 4.7, .65], [0, 5.1, .6]]) p.ball(x, y, -1.5, r, r > .68 ? '#6fc25d' : '#83d271', { seg: 7 });
  };
  // đồi quanh bản đồ do ground() trong city_1world.js vẽ: cùng công thức, để biết ray chui vào đồi ở đâu
  const DOI = [], HAM = [], GO = [];
  function doi() {
    for (let i = 0; i < 84; i++) { const a = i / 84 * 2 * PI, H = C.HALF, d = (H + 9 + (i % 3) * 4) * Math.min(1 / Math.max(Math.abs(cos(a)), Math.abs(sin(a))), 1.3), x = cos(a) * d, z = sin(a) * d; if ((Math.abs(x) < H + 2 && Math.abs(z) < H + 2) || z >= H * .9) continue; DOI.push({ x, z, r: 9 + (i % 4) * 3 }); }
    const cao = (x, z) => { let h = -9; for (const q of DOI) { const k = q.r * q.r - (x - q.x) ** 2 - (z - q.z) ** 2; if (k > 0) h = Math.max(h, -2 + .8 * Math.sqrt(k)); } return h; };
    const n = Math.round(TL), kin = [], cham = []; for (let s = 0; s < n; s++) { rail(s); const nx = sin(o.yaw + PI / 2), nz = cos(o.yaw + PI / 2); let hi = -9, lo = 99; for (const k of [-1.3, 0, 1.3]) { const h = cao(o.x + nx * k, o.z + nz * k); hi = Math.max(hi, h); lo = Math.min(lo, h); } cham.push(hi > -.1 || NUI(o.x, o.z)); kin.push(lo * .9 - .2 > 3.75); }
    let s0 = cham.indexOf(false), a = -1; const L = []; for (let k = 0; k <= n; k++) { const s = (s0 + k) % n; if (cham[s] && k < n) { if (a < 0) a = s0 + k; } else if (a >= 0) { L.push([a, s0 + k - 1]); a = -1; } }
    for (let i = L.length - 1; i > 0; i--) if (L[i][0] - L[i - 1][1] < 9) { L[i - 1][1] = L[i][1]; L.splice(i, 1); }       // hai hầm sát nhau: gộp một
    // chỗ trũng giữa hai quả đồi trong hầm: đắp thêm gò cỏ cho kín nóc tàu
    for (const [u, v] of L) { if (v - u < 9) continue; const g = GO.length; for (let s = u + 2; s <= v - 2; s++) if (!kin[s % n] && (GO.length === g || s > GO[GO.length - 1].s + 3)) { const e = clamp(s + 3, u + 5, v - 5); rail(e); GO.push({ s: e, x: o.x, z: o.z, yaw: o.yaw, c: o.x > C.H0 && o.z < -C.H0 ? 1 : 0 }); }
      rail(u - .3); HAM.push({ x: o.x, z: o.z, yaw: o.yaw + PI }); rail(v + .3); HAM.push({ x: o.x, z: o.z, yaw: o.yaw }); C.ngoaivi.ham.push({ u, v }); }
  }
  const loco = p => {
    p.box(0, .45, 0, 1.9, .4, 4.6, '#3d4a66'); p.cyl(0, 1.65, -.3, .88, 2.5, '#ff5d5d', { rx: PI / 2, seg: 12 }); p.cyl(0, 1.65, 2.2, .92, .14, '#ffd23f', { rx: PI / 2, seg: 12 }); p.ball(0, 1.65, 2.32, .34, '#fff6c4', { seg: 8 });
    p.box(0, .8, -1.4, 2.1, 2.1, 1.7, '#ff5d5d'); p.box(0, 2.9, -1.4, 2.5, .22, 2.1, '#ffd23f'); for (const s of [-1, 1]) p.box(s * 1.04, 1.8, -1.4, .08, .85, 1, '#d6f4ff');
    p.cyl(0, 2.35, 1.5, .24, .95, '#3d4a66', { r2: .42, seg: 9 }); p.ball(0, 2.5, .3, .34, '#ffd23f', { seg: 8 }); p.box(0, .1, 2.45, 1.8, .5, .3, '#ffd23f', { rx: -.4 });
    for (const s of [-1, 1]) { for (const z of [-1.4, .1, 1.5]) p.cyl(s * .8, .5, z, .5, .24, '#2f3850', { rz: PI / 2, seg: 10 }); p.box(s * 1.08, .45, 0, .1, .14, 3.1, '#ffd23f'); }
  };
  const wagon = p => {
    p.box(0, .45, 0, 1.9, .3, 4.6, '#4b5673'); p.box(0, .75, 0, 2.1, 1.75, 4.4, '#ffffff'); p.box(0, 2.5, 0, 2.4, .22, 4.8, '#fff6e6'); p.box(0, 1.02, 0, 2.18, .16, 4.44, '#fffdf4');
    for (const s of [-1, 1]) { for (const z of [-1.4, 0, 1.4]) { p.box(s * 1.05, 1.45, z, .08, .78, .95, '#5e7894'); } for (const z of [-1.4, 1.4]) p.cyl(s * .8, .4, z, .4, .24, '#2f3850', { rz: PI / 2, seg: 7 }); } p.box(0, .5, 2.5, .3, .2, .7, '#4b5673');
  };
  const boat = p => {
    const g = new T.CylinderGeometry(1, .62, 1, 10, 1).translate(0, .5, 0); p.raw(g, 0, -.25, 0, 1.15, 1.05, 2.9, '#ffffff'); p.cyl(0, .78, 0, 1.06, .1, '#f0d3a4', { seg: 10 }); p.raw(g, 0, .55, 0, 1.22, .22, 3, '#fff3d8'); p.box(0, .75, -1, 1.1, .55, 1.1, '#ffffff');
    p.cyl(0, .7, .35, .09, 5.6, '#a9835e', { seg: 6 });
    const tri = (a, b, c, k) => { const q = new T.BufferGeometry(); q.setAttribute('position', new T.Float32BufferAttribute([...a, ...b, ...c, ...a, ...c, ...b], 3)); q.computeVertexNormals(); p.raw(q, 0, 0, 0, 1, 1, 1, k, { flat: 1 }); };
    tri([0, 1.45, .2], [.45, 1.45, -2.5], [0, 6.1, .2], '#ffffff'); tri([0, 1.3, .55], [.3, 1.2, 2.75], [0, 5.3, .55], '#fff0d0'); p.box(.28, 2.2, -.9, .06, .55, 1.6, '#ff9fa8', { ry: -.16 }); p.cone(0, 6.2, -.3, .16, .8, '#ff7a6b', { rx: -PI / 2, seg: 4 });
  };
  const dolphin = p => {
    p.ball(0, 0, 0, .52, '#8cc4ee', { sz: 2.7, sy: .95, seg: 10, top: '#5fa3dc' }); p.ball(0, -.13, .12, .44, '#eef8ff', { sz: 2.6, sy: .85, seg: 8 }); p.ball(0, -.06, 1.42, .17, '#79b6e6', { sz: 2, seg: 7 });
    p.cone(0, .3, -.15, .34, .62, '#5fa3dc', { rx: -.5, seg: 4 }); for (const s of [-1, 1]) { p.ball(s * .6, -.2, .45, .34, '#5fa3dc', { sy: .22, sz: .6, rz: -s * .5, ry: s * .5, seg: 5 }); p.ball(s * .36, 0, -1.62, .4, '#5fa3dc', { sy: .2, sz: .55, ry: -s * .6, seg: 5 }); p.box(s * .34, .06, 1, .1, .14, .14, '#2b2140'); }
    p.ball(0, .02, -1.2, .22, '#5fa3dc', { sz: 2.4, seg: 7 });
  };
  const light = p => {
    for (const [x, z, r, k] of [[0, 0, 3.4, '#b9ab98'], [2.6, 1, 1.9, '#a89a88'], [-2.4, -1.2, 2, '#c4b7a4'], [.6, -2.8, 1.6, '#a89a88']]) p.ball(x, -.7, z, r, k, { sy: .55, seg: 8 });
    p.cyl(0, .9, 0, 1.75, .35, '#e6dccb', { seg: 12 }); for (let i = 0; i < 4; i++) { const a = 1.45 - i * .13; p.cyl(0, 1.2 + i * .95, 0, a, .96, i % 2 ? '#fffaf0' : '#ff6b5e', { r2: a - .13, seg: 14 }); }
    p.cyl(0, 5, 0, 1.35, .2, '#4b5d78', { seg: 14 }); p.ring(0, 5.65, 0, 1.25, .05, '#4b5d78', { rx: PI / 2, seg: 14 }); for (let i = 0; i < 7; i++) p.cyl(cos(i * .898) * 1.25, 5.2, sin(i * .898) * 1.25, .05, .45, '#4b5d78', { seg: 4 }); p.cyl(0, 5.2, 0, .62, 1, '#fff3a8', { seg: 10 }); p.cone(0, 6.2, 0, 1, .85, '#ff6b5e', { seg: 12 }); p.ball(0, 7.1, 0, .16, '#ffd23f', { seg: 6 });
    p.box(0, 1.2, -1.4, .75, 1.25, .2, '#7a5236'); p.box(0, 3.15, -1.12, .4, .55, .1, '#8fd9ff'); p.at(3.2, .1, -1.4, .4, q => { q.box(0, 0, 0, 1.6, 1, 1.4, '#fffaf0'); q.roof(0, 1, 0, 1.9, .7, 1.7, '#ff9f43'); q.box(0, 0, -.72, .45, .7, .06, '#7a5236'); });
  };
  const plane = p => {
    p.ball(0, 0, 0, .72, '#ffcf3f', { sz: 2.9, seg: 12 }); p.cyl(0, 0, 1.75, .52, .4, '#ff6b5e', { rx: PI / 2, seg: 10 }); p.box(0, .45, .35, 6.4, .14, 1.25, '#ff6b5e'); p.box(0, -.5, .35, 5.6, .14, 1.15, '#ff6b5e'); for (const s of [-1, 1]) p.box(s * 2.2, -.4, .35, .1, .9, .1, '#fffaf0');
    p.ball(0, .55, -.25, .42, '#bdeaff', { seg: 8 }); p.box(0, .1, -1.85, 2.3, .1, .7, '#ff6b5e'); p.box(0, .1, -1.95, .1, 1, .65, '#ff6b5e'); for (const s of [-1, 1]) p.cyl(s * .55, -1.05, .7, .24, .16, '#3d4a66', { rz: PI / 2, seg: 8 });
  };
  function balloonGeo() {
    const g = geo(p => { p.ball(0, 5.2, 0, 2.6, '#ffffff', { sy: 1.08, seg: 14 }); p.cyl(0, 1.9, 0, .55, 1.2, '#ffffff', { r2: 1.55, seg: 14, open: 1 }); p.box(0, 0, 0, 1.15, .8, 1.15, '#d9a066'); p.box(0, .72, 0, 1.3, .14, 1.3, '#fff0d0'); for (const x of [-1, 1]) for (const z of [-1, 1]) p.box(x * .48, .8, z * .48, .05, 1.2, .05, '#8a6a4f'); }).toNonIndexed(), P = g.attributes.position, K = g.attributes.color;
    for (let i = 0; i < P.count; i += 3) { const y = (P.getY(i) + P.getY(i + 1) + P.getY(i + 2)) / 3; if (y < 2.05) continue; const a = Math.atan2(P.getX(i) + P.getX(i + 1) + P.getX(i + 2), P.getZ(i) + P.getZ(i + 1) + P.getZ(i + 2)), k = Math.floor((a + PI) / PI * 4 + .01) % 2; for (let j = 0; j < 3; j++) { const s = .88 + .12 * clamp((P.getY(i + j) - 2) / 5, 0, 1); K.setXYZ(i + j, s, k ? s : .72 * s, k ? s : .42 * s); } }
    return g;
  }
  function birdGeo() { const g = new T.BufferGeometry(), P = [], K = [], t = (k, ...v) => { P.push(...v); for (let i = 0; i < 3; i++) K.push(...k); }, w = [1, 1, 1], e = [.55, .62, .72], b = [1, .62, .2];
    for (const s of [-1, 1]) { t(w, 0, 0, .3, 0, 0, -.25, s * .62, .3, .1); t(w, 0, 0, -.25, s * .6, .3, -.2, s * .62, .3, .1); t(e, s * .62, .3, .1, s * .6, .3, -.2, s * 1.25, .16, -.25); t(w, 0, .1, .1, s * .13, 0, .15, 0, 0, .72); t(w, 0, .1, .1, s * .13, 0, .15, 0, 0, -.72); }
    t(b, -.05, 0, .68, .05, 0, .68, 0, 0, .92); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('color', new T.Float32BufferAttribute(K, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(P.map((_, i) => (i % 3 === 1 ? 1 : 0)), 3)); return g; }
  // núi nhân với màu sương nên tự hoà với trời ngày, đêm, mưa; chân núi trùng màu trời
  function mountains() {
    const P = [], K = [], tri = (a, b, c, ka, kb, kc) => { P.push(...a, ...b, ...c); K.push(...ka, ...kb, ...kc); }, base = [1, 1, 1];
    for (const [n, R, H, W, d] of [[17, 325, 62, 62, .15], [22, 285, 36, 48, .22]]) for (let i = 0; i < n; i++) {
      const a = (i + ((i * 7) % 5) * .09) / n * 2 * PI, h = H * (.62 + ((i * 37) % 10) / 24), w = W * (.8 + ((i * 53) % 10) / 25), x = cos(a), z = sin(a), at = (u, y, r) => [x * (R + r) - z * u, y, z * (R + r) + x * u], top = at(w * (((i * 3) % 5) - 2) * .06, h, 0);
      const dk = k => [1 - d * 1.75 * k, 1 - d * .95 * k, 1 - d * .55 * k], sn = [1.12, 1.07, 1.02], sd = [.97, .99, 1.01], L = at(-w, -2, 0), Rr = at(w, -2, 0), F = at(w * .16, -2, -14), mix = (p, q, t) => p.map((v, k) => v + (q[k] - v) * t), s = .72;
      for (const [p, q, k, n2] of [[L, F, .75, sn], [F, Rr, 1.3, sd]]) { const u = mix(p, top, s), v = mix(q, top, s); tri(p, u, q, base, dk(k), base); tri(q, u, v, base, dk(k), dk(k)); if (H > 50) tri(u, top, v, n2, n2, n2); else tri(u, top, v, dk(k), dk(k * 1.1), dk(k)); }
    }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('color', new T.Float32BufferAttribute(K, 3)); const m = new T.Mesh(g, new T.MeshBasicMaterial({ vertexColors: true, fog: false, side: T.DoubleSide })); m.frustumCulled = false; m.renderOrder = -1; root.add(m); return m;
  }
  function beams() {
    const P = [], K = [], N = 10, L = 27; for (const s of [-1, 1]) for (let i = 0; i < N; i++) { const a = i / N * 2 * PI, b = (i + 1) / N * 2 * PI, q = (t, r, e) => { P.push(cos(t) * r, sin(t) * r - e * 5.4, s * e * L); K.push(1, .93, .62, e ? 0 : .85); }; q(a, .4, 0); q(a, 2.7, 1); q(b, .4, 0); q(b, .4, 0); q(a, 2.7, 1); q(b, 2.7, 1); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('color', new T.Float32BufferAttribute(K, 4)); const m = new T.Mesh(g, new T.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, fog: false, side: T.DoubleSide, forceSinglePass: true })); m.position.set(LH.x, 5.75, LH.z); m.frustumCulled = false; root.add(m); return m;
  }
  function cloth() {
    const g = new T.BufferGeometry(), I = [], V = []; for (let i = 0; i <= BN; i++) { V.push(i / BN, 0, i / BN, 1); if (i < BN) { const a = i * 2; I.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); } }
    g.setAttribute('position', new T.BufferAttribute(new Float32Array((BN + 1) * 6), 3).setUsage(T.DynamicDrawUsage)); g.setAttribute('uv', new T.Float32BufferAttribute(V, 2)); g.setIndex(I);
    const cv = document.createElement('canvas'); cv.width = 768; cv.height = 160; const tex = new T.CanvasTexture(cv); tex.colorSpace = T.SRGBColorSpace; tex.anisotropy = 4;
    const m = new T.Mesh(g, new T.MeshBasicMaterial({ map: tex, side: T.DoubleSide, alphaTest: .4 })); m.frustumCulled = false; root.add(m); m._cv = cv; m._tex = tex; return m;
  }
  function write() {                                                      // Bum thấy tiếng Việt, Bean thấy tiếng Anh
    const s = G.KID === 'bean' ? 'HELLO!' : 'XIN CHÀO!'; if (banner._s === s) return; banner._s = s; const c = banner._cv.getContext('2d'), W = 768, H = 160; c.clearRect(0, 0, W, H);
    c.beginPath(); c.moveTo(6, 40); c.lineTo(40, 6); c.lineTo(W - 6, 6); c.lineTo(W - 62, H / 2); c.lineTo(W - 6, H - 6); c.lineTo(40, H - 6); c.lineTo(6, H - 40); c.closePath(); c.fillStyle = '#fffaf0'; c.fill(); c.lineWidth = 12; c.strokeStyle = '#ff6b5e'; c.stroke();
    c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '900 104px "Baloo 2","Nunito",Arial,sans-serif'; c.fillStyle = '#2b5fa8'; c.fillText(s, 350, 92, 470);
    const heart = (x, y, r) => { c.beginPath(); c.moveTo(x, y + r); c.bezierCurveTo(x - r * 1.7, y - r * .3, x - r * .8, y - r * 1.4, x, y - r * .4); c.bezierCurveTo(x + r * .8, y - r * 1.4, x + r * 1.7, y - r * .3, x, y + r); c.fillStyle = '#ff7aa2'; c.fill(); }; heart(72, 82, 30); heart(644, 82, 30); banner._tex.needsUpdate = true;
  }

  // ---------- từng thứ cử động
  const PR = 152 + XA, PL = len(PR, 30); let di = 40, bay = PL * .93, gan = 0;
  function train(P, dt) {
    // vòng ray dài hơn hai cây số: lúc không tàu nào ở gần thì tàu chạy nhanh hơn, bé đứng ở mép không phải đợi lâu
    di = (di + dt * SPEED * (gan > 190 ? 4 : 1)) % TL; let close = 1e9; for (let i = 0; i < NT; i++) {
      const s0 = di + i * TL / NT; let w = rail(s0); const d = hyp(w.x - P.x, w.z - P.z); if (d < close) close = d;
      put(M.loco, w.x, .02 + Math.abs(sin(now * 9)) * .03, w.z, 0, w.yaw, 0, 1, 1, 0);
      for (let k = 1; k <= NW; k++) { w = rail(s0 - .2 - k * CAR); put(M.wagon, w.x, .02 + Math.abs(sin(now * 9 + k)) * .03, w.z, 0, w.yaw, 0, 1, 1, k + i); }
      for (let k = 0; k < 5; k++) { const u = (now * .55 + k / 5) % 1; w = rail(s0 + 1.5 - u * SPEED * .75); put(M.puff, w.x + sin(k * 9 + u * 2) * .3 * u, 3.4 + u * 2.6, w.z, 0, 0, 0, (.35 + u * .75) * (1 - sm(.7, 1, u)) + .01, 1, 0); }
    }
    gan = close;
    // tu tu khi tàu chạy ngang qua gần bé
    if (close < 34 && !tooted) { tooted = true; if (now > toot && !busy && !P.frozen && !G.MUTE && !(G.isSpeaking && G.isSpeaking()) && G.BK && G.BK.note) { toot = now + 45; for (const f of [523, 659]) G.BK.note(f, .5, 'triangle', .05); C.ngoaivi.toots++; } } else if (close > 60) tooted = false;
  }
  function dolphins(P) {
    let t = now - pod.t0; if (t > POD || t < 0) { pod.t0 = now; t = 0; pod.k = ((pod.k || 0) + 1) % 7; pod.dir = pod.k % 2 ? 1 : -1; pod.x = clamp(P.x + (pod.k * 5 % 7 - 3) * 6, -110 - XA, 110 + XA); if (Math.abs(pod.x - LH.x) < 14) pod.z = 153.5 + XA; else pod.z = 154 + XA + pod.k % 3 * 2; }
    for (let i = 0; i < 4; i++) {
      const u = (t - i * .42) / AIR, x = pod.x + pod.dir * (i * -1.7 + 5.5 * (u - .5)), z = pod.z + (i % 2) * 2.2, dx = pod.dir * PI / 2;
      if (u > -.15 && u < 1.15) put(M.dolphin, x, -1 + 13.2 * u * (1 - u), z, -Math.atan2(13.2 * (1 - 2 * u), 5.5) * .9, dx, 0, 1.15, 1, 0);
      for (const e of [0, 1]) { const v = (t - i * .42 - e * AIR) / .7; if (v > 0 && v < 1) for (let k = 0; k < 4; k++) { const a = k * 1.57 + i, r = .5 + v * 1.5; put(M.puff, pod.x + pod.dir * (i * -1.7 + 5.5 * (e - .5)) + cos(a) * r, .1 + 5.2 * v * (1 - v), z + sin(a) * r, 0, 0, 0, .34 * (1 - v) + .04, 1, 0); } }
    }
  }
  // [tâm x, tâm z, nửa vòng x, nửa vòng z, tốc độ, pha]
  const BOATS = [[-64, 172, 30, 5, .05, 0], [-6, 180, 26, 6, -.055, 2], [82, 176, 26, 5, .05, 4], [-134, 184, 24, 6, -.05, 1], [146, 186, 26, 6, .045, 3], [-206, 175, 28, 5, .05, 5], [212, 174, 28, 5, -.05, 0]].map(b => [b[0], b[1] + XA, ...b.slice(2)]).concat([[184 + XA, 20, 6, 40, .04, 0], [-184 - XA, -20, 6, 40, -.04, 2]]);
  function boats() { for (let i = 0; i < BOATS.length; i++) { const b = BOATS[i], a = now * b[4] + b[5], x = b[0] + cos(a) * b[2], z = b[1] + sin(a) * b[3], s = Math.sign(b[4]); put(M.boat, x, -.12 + sin(now * 1.1 + i) * .13, z, sin(now * 1.3 + i * 2) * .045, Math.atan2(-sin(a) * b[2] * s, cos(a) * b[3] * s), sin(now * .9 + i) * .08, 1.1, 1, i); } }
  // bốn quả bay thấp ngoài biển nam, ba quả bay cao hẳn trên các vùng phía bắc, đông, tây
  const BALLOON = [[-30, 176 + XA, 34, 1.4, 2.4, 0], [66, 182 + XA, 30, 2, 3, 2.4], [-120, 186 + XA, 26, 4, 3, 4], [190, 180 + XA, 26, 2, 3, 1.2], [30, -205, 90, 34, 4, 1], [205, -10, 0, 34, 4, 3], [-205, 40, 0, 33, 4, 5]];
  function balloons() { for (let i = 0; i < BALLOON.length; i++) { const b = BALLOON[i], w = sin(now * .035 + b[5]); put(M.balloon, b[0] + w * b[2], b[3] + (1 + sin(now * .16 + b[5])) * b[4] / 2, b[1] + (b[2] ? 0 : w * 45), 0, now * .06 + i, sin(now * .5 + i) * .04, 1, 1, i, true); } }
  function fly(P, dt) {
    ring(PR, 30, bay); bay = (bay + dt * (hyp(o.x - P.x, o.z - P.z) > 210 ? 45 : 13)) % PL; const s = bay, w = ring(PR, 30, s), x = w.x, z = w.z, y = alt(z) + sin(now * .9) * .35, on = put(M.plane, x, y, z, sin(now * .9 + 1.2) * .05, w.yaw, sin(now * .7) * .09, 1, 1, 0, true), pos = banner.geometry.attributes.position; let any = on;
    ring(PR, 30, s - 9); if (sees(o.x, alt(o.z), o.z, 8, true)) any = true; if (any) { for (let i = 0; i <= BN; i++) { const u = i / BN; ring(PR, 30, s - 3.6 - u * BL); const k = sin(now * 5 - u * 9) * .3 * (.25 + u), nx = cos(o.yaw), nz = -sin(o.yaw), h = alt(o.z) + sin(now * .9 - u) * .35 - BH / 2 + sin(now * 3.4 - u * 6) * .12; pos.setXYZ(i * 2, o.x + nx * k, h, o.z + nz * k); pos.setXYZ(i * 2 + 1, o.x + nx * k * .6, h + BH, o.z + nz * k * .6); } pos.needsUpdate = true; } return any;
  }
  const alt = z => 4.6 + 13 * (1 - sm(70 + XA, 128 + XA, z));                       // phía biển nam bay thấp, ba phía có đồi thì bay cao
  function birds(P, dt) {
    // đàn thứ nhất lượn ở mép bản đồ gần bé nhất, hai đàn kia bay vòng quanh bản đồ
    const ax = Math.abs(P.x) > Math.abs(P.z), e = Math.max(Math.abs(P.x), Math.abs(P.z)), E = 131 + XA, F = 118 + XA, tx = ax ? Math.sign(P.x) * E : clamp(P.x, -F, F), tz = ax ? clamp(P.z, -F, F) : (Math.sign(P.z) || 1) * E, k = 1 - Math.exp(-dt * .5);
    if (e > 78 + XA) { if (hyp(tx - flock.x, tz - flock.z) > 90) { flock.x = tx; flock.z = tz; } flock.x += (tx - flock.x) * k; flock.z += (tz - flock.z) * k; if (Math.abs(flock.x) < E - 1 && Math.abs(flock.z) < E - 1) { if (ax) flock.x = tx; else flock.z = tz; } flock.ax = ax ? 1 : 0; }
    for (let i = 0; i < 24; i++) {
      const f = Math.floor(i / 8), n = i % 8; let x, y, z, yaw, roll = 0;
      if (f === 0) { const a = now * .42 + n * .33 + (n % 2) * .15, l = cos(a) * (15 + n % 3 * 2), c = sin(a) * 2.2, vl = -sin(a) * 15, vc = cos(a) * 2.2; x = flock.x + (flock.ax ? c : l); z = flock.z + (flock.ax ? l : c); yaw = flock.ax ? Math.atan2(vc, vl) : Math.atan2(vl, vc); y = 3.6 + n % 3 * .7 + sin(now * .8 + n) * .5; }
      else { const row = Math.ceil(n / 2), sd = n % 2 ? 1 : -1, w = ring((f === 1 ? 134 : 158) + XA, 24, now * (f === 1 ? -8 : 7) + f * 330 - (f === 1 ? -1 : 1) * row * 1.7); yaw = w.yaw + (f === 1 ? PI : 0); x = w.x + cos(yaw) * sd * row * 1.25; z = w.z - sin(yaw) * sd * row * 1.25; y = (f === 1 ? 5.4 + 9 * (1 - sm(80 + XA, 125 + XA, z)) : alt(z) + 1.3) + sin(now * .7 + f) * .6 + row * .12; }
      const g = now * .35 + n * .7 + f, fl = sin(g) > .55 ? .5 : sin(now * 9 + n * 1.7) * 1.25; put(M.bird, x, y, z, 0, yaw, roll, 1, fl || .1, 0, true);
    }
  }

  // Bean không tự xoay được máy quay (luôn nhìn về bắc) nên không thấy biển nam: bé đứng yên ở bãi biển sát mép nam bản đồ thì máy quay từ từ quay ra biển một lát, bé chạm hay đi là trở lại ngay
  let still = 0, look = null, lookEnd = 0, seen = false; const unlook = () => { if (look && C.view.shot === look) C.shot(null); look = null; still = 0; };
  function gaze(dt) {
    const P = C.player, calm = G.KID === 'bean' && P.z > 108 + XA && !C.busy && !P.car && !P.frozen && !P.path && P.v < .3 && !P.hop && !C.auto;
    if (look) { if (!calm || now > lookEnd || C.view.shot !== look) unlook(); return; }
    if (P.z < 94 + XA) seen = false; if (!calm || seen || C.view.shot) { still = 0; return; } still += dt; if (still < 2.5) return;
    still = 0; const y = C.openYaw(P.x, P.z, 12, PI, .2); if (Math.abs(((y - PI + PI * 5) % (2 * PI)) - PI) > .5) return;
    seen = true; lookEnd = now + 14; look = { x: P.x, z: P.z, y: 3.4, yaw: y, dist: 13, pitch: .14 }; C.shot(look); pod.t0 = now - POD + 1.5;
  }
  document.addEventListener('pointerdown', () => { still = 0; if (look) unlook(); }, true);

  const all = []; let bright = 1;
  C.ngoaivi = { toots: 0, ham: [], HAM, GO, BOATS, BALLOON, LH, RAIL, flock, rail, tau: i => rail(di + (i || 0) * TL / NT), datTau(s) { di = s; }, datBay(s) { bay = s; }, alt: z => alt(z), len: TL, lenBay: PL, get calls() { return calls; }, M, pod, nhay() { pod.t0 = -99; }, ring, info: () => ({ calls, seen: Object.fromEntries(Object.entries(M).map(([k, v]) => [k, v.m.visible ? v.m.count : 0])), mount: mount.visible, beam: beam.visible, banner: banner.visible }) };
  C.sys({
    id: 'ngoaivi',
    init() {
      T = window.THREE; cam = C.cam; root = new T.Group(); root.name = 'ngoaivi'; C.scene.add(root); fr = new T.Frustum(); sp = new T.Sphere(); pv = new T.Matrix4(); col = new T.Color(); m4 = new T.Object3D(); m4.rotation.order = 'YXZ'; tm = new T.Object3D();
      const two = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide, emissive: '#aab6c8' });
      sea = inst('sea', ...(([g, mt]) => [g, 4, mt])(buildSea())); doi(); inst('track', geo(ray), RL.reduce((a, l) => a + Math.ceil(l / DOAN), 0)); inst('goc', geo(goc), 4); inst('ham', geo(ham), Math.max(1, HAM.length)); inst('go', geo(p => p.ball(0, -.6, 0, 1, '#ffffff', { ry2: 5.4, seg: 10 })).scale(3.7, 1, 5.2), Math.max(1, GO.length), null, ['#7fce6b', '#eaf3ff']);
      const Q = 206 + XA, I = 145 + XA; for (let k = 0; k < 4; k++) boxes.push(new T.Box3(new T.Vector3(...[[-Q, -1, I], [I, -1, -Q], [-Q, -1, -Q], [-Q, -1, -Q]][k]), new T.Vector3(...[[Q, 1, Q], [Q, 1, Q], [Q, 1, -I], [-I, 1, Q]][k])));
      inst('light', geo(light), 1); inst('boat', geo(boat), BOATS.length, null, ['#ffffff', '#ffb3a8', '#ffe08a', '#a9dcff', '#c9f0b0']); inst('dolphin', geo(dolphin), 4); inst('loco', geo(loco), NT); inst('wagon', geo(wagon), NT * NW, null, ['#ffd45e', '#7cc8f7', '#8fdc7a', '#ff9fc0', '#c4a6ff']);
      inst('balloon', balloonGeo(), BALLOON.length, null, ['#ff8a7a', '#ffe06a', '#8fd4ff', '#ffb3d1', '#b8eb95', '#d2b6ff']); inst('plane', geo(plane), 1); inst('bird', birdGeo(), 24, two); inst('puff', geo(p => { const g = new T.IcosahedronGeometry(1, 0); g.setAttribute('normal', g.attributes.position.clone()); p.raw(g, 0, 0, 0, 1, 1, 1, '#ffffff', { flat: 1 }); }), 48);
      banner = cloth(); beam = beams(); mount = mountains(); write();
      // thứ tự ưu tiên khi một góc nhìn chạm trần lượt vẽ: thứ nhỏ nhất nhường trước
      all.push(M.sea.m, M.track.m, M.ham.m, M.go.m, mount, M.loco.m, M.wagon.m, M.light.m, M.boat.m, M.plane.m, banner, M.balloon.m, M.dolphin.m, M.bird.m, beam, M.puff.m, M.goc.m);
      document.addEventListener('city:done', () => { if (C.on) pod.t0 = -99; });      // xong việc: cá heo nhảy mừng
    },
    open() { if (root) { root.visible = true; write(); } }, close() { unlook(); seen = false; if (root) root.visible = false; },
    tick(t, dt) {
      if (!root) return; if (C.in) { unlook(); root.visible = false; calls = 0; return; } root.visible = true; now = t; uT.value = t; const P = C.player, f = C.scene.fog; busy = !!C.busy; gaze(dt);
      cx = cam.position.x; cy = cam.position.y; cz = cam.position.z; far = f.far + 6; near = C.view.dist - 2; pv.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); fr.setFromProjectionMatrix(pv);
      for (const k in M) M[k].n = 0;
      for (let k = 0; k < 4; k++) { const b = boxes[k]; if (!fr.intersectsBox(b)) continue; sp.center.set(cx, cy, cz); const d = b.distanceToPoint(sp.center); if (d > far) continue; m4.position.set(0, 0, 0); m4.rotation.set(0, k * PI / 2, 0); m4.scale.set(1, 1, 1); m4.updateMatrix(); M.sea.m.setMatrixAt(M.sea.n++, m4.matrix); }
      for (let k = 0, s0 = 0; k < 4; s0 += RL[k++] + RQ) { const nd = Math.ceil(RL[k] / DOAN); for (let i = 0; i < nd; i++) { rail(s0 + Math.min(RL[k] - DOAN / 2, (i + .5) * DOAN)); put(M.track, o.x, 0, o.z, 0, o.yaw - PI / 2, 0, 1, 1, 0); } put(M.goc, RC[k][0], 0, RC[k][1], 0, k * PI / 2, 0, 1, 1, 0); }
      for (const h of HAM) put(M.ham, h.x, 0, h.z, 0, h.yaw, 0, 1, 1, 0); for (const g of GO) put(M.go, g.x, 0, g.z, 0, g.yaw, 0, 1, 1, g.c);
      put(M.light, LH.x, 0, LH.z, 0, 0, 0, 1, 1, 0); train(P, dt); dolphins(P); boats(); balloons(); birds(P, dt); banner.visible = fly(P, dt); banner.material.color.copy(C.atlas.mat().color);
      for (const k in M) { const q = M[k]; q.m.count = q.n; q.m.visible = q.n > 0; if (q.n) { q.m.instanceMatrix.needsUpdate = true; if (q.tint) q.m.instanceColor.needsUpdate = true; } }
      // đèn biển: ban ngày nhạt, trời càng tối càng rõ
      bright = clamp((f.color.r + f.color.g + f.color.b) / 2.2, 0, 1); beam.visible = sees(LH.x, 3, LH.z, 29); beam.rotation.y = t * .55; beam.material.opacity = .95 - .4 * bright; M.bird.m.material.emissiveIntensity = .4 * bright;
      // núi: chỉ vẽ khi khung nhìn chạm chân trời; đi theo máy quay một phần cho có chiều sâu
      const up = Math.asin(clamp(cam.matrixWorld.elements[9], -1, 1)); mount.visible = up < cam.fov * PI / 360 + .05; const xa = 1 - 38 / C.HALF; mount.position.set(cx * xa, 0, cz * xa); mount.material.color.copy(f.color);
      calls = 0; for (const m of all) if (m.visible) { if (calls >= MAX) m.visible = false; else calls++; }
    },
  });
})();

