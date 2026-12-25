// ===== Hệ thống: người đi bộ. 16 cư dân (người và thú) đi trên vỉa hè, qua đường ở vạch, chờ đèn xanh, chờ xe, vẫy tay khi bé tới gần =====
// Cả 16 người là MỘT lưới tĩnh, một lượt vẽ: mỗi đỉnh nhớ mình thuộc người nào, bộ phận nào (thân, đầu, chân, tay); card đồ hoạ tự xoay chân tay theo 2 vec4 mỗi người.
// Phần khác dùng được: C.dibo = { all: true thì vẽ cả người ngoài khung (khi dùng máy quay riêng), list, near(r), wave(p), danger(x, z, ew), lamp(p) }, sự kiện 'city:vaytay' trên document. Không đọc lời nào, không lưu gì.
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, INK = '#2b2140';
  // s: cỡ. hold(p) vẽ quanh bàn tay phải (gốc ở bàn tay), body(p), head(p) vẽ thêm
  const bag = (c, d) => p => { p.box(0, -.62, 0, .16, .46, .5, c, { top: d }); p.box(0, -.18, 0, .04, .2, .26, d); };
  const LOOKS = [
    { id: 'chi', kind: 'woman', top: '#ff8a5c', hair: '#5a3a22', s: 1.06, hold: p => { bag('#ffd23f', '#fff1b0')(p); qua(p, 0, -.12, .1, .13, '#6cc95a', { seg: 5 }); qua(p, 0, -.14, -.1, .12, '#ff5d5d', { seg: 5 }); } },
    { id: 'meo', kind: 'cat', top: '#2fb5a8', bottom: '#2a7f8f', s: 1 },
    { id: 'ong', kind: 'grandpa', top: '#7a8fd6', bottom: '#5b5470', hair: '#efecf4', s: 1.02, hat: '#8a5a34', hold: p => { p.cyl(0, -.74, .02, .045, .95, '#8a5a34', { seg: 5 }); p.box(0, .2, .06, .09, .08, .26, '#8a5a34'); } },
    { id: 'tho', kind: 'rabbit', top: '#ff8fb8', skirt: 1, s: .96, hold: p => { p.cyl(0, -.5, 0, .2, .3, '#c98a4b', { seg: 7, r2: .28 }); p.box(0, -.2, 0, .04, .2, .04, '#8a5a34'); for (const s of [-1, 1]) p.cone(s * .1, -.3, 0, .09, .34, '#ff8a3d', { seg: 5 }); } },
    { id: 'be', kind: 'kid', top: '#3fa9f5', bottom: '#4b5d8c', hair: '#2b2140', s: .84, cap: '#ff5d5d', body: p => { p.box(0, .72, -.5, .62, .72, .32, '#ffd23f', { top: '#ffe58a' }); p.box(0, .78, -.68, .4, .3, .08, '#ff9f43'); } },
    { id: 'gau', kind: 'bear', s: 1.12, body: p => { p.cyl(0, 1.32, 0, .46, .2, '#ff5d5d', { seg: 9 }); p.box(.2, .86, .42, .18, .5, .07, '#ff5d5d'); }, hold: p => { p.cyl(0, -.24, .06, .15, .28, '#ffc04d', { seg: 7 }); p.cyl(0, .04, .06, .17, .06, '#fff', { seg: 7 }); } },
    { id: 'bong', kind: 'kid', top: '#b48cff', skirt: 1, hair: '#8b5a2b', pig: '#ff7aa2', s: .82, hold: p => { p.box(-.1, 0, 0, .025, 2.6, .025, '#fff'); qua(p, -.1, 3, 0, .48, '#ff5d7a', { seg: 9, h: 7, sy: 1.15 }); vom(p, -.26, 3.2, .36, .09, '#ffd9e2', { seg: 6, h: 1 }); } },
    { id: 'truc', kind: 'panda', top: '#7ed957', bottom: '#3f9b4a', s: 1.04, hold: p => { p.cyl(0, -.3, 0, .06, 1, '#57b84a', { seg: 5 }); for (const s of [-1, 1]) qua(p, s * .16, .5 + s * .1, 0, .18, '#8be070', { seg: 5, sy: .3, sz: .5, rz: s * .5 }); } },
    { id: 'chu', kind: 'man', top: '#fffaf0', bottom: '#3f6fb5', hair: '#2b2140', s: 1.08, straw: '#e8604c', hold: p => { bag('#d9a066', '#e9c08c')(p); for (const s of [-1, 1]) p.cyl(0, -.3, s * .11, .07, .62, '#f0b860', { seg: 5, rx: s * .15 }); } },
    { id: 'cao', kind: 'fox', top: '#ffd23f', bottom: '#5b6478', s: 1, body: p => { p.cyl(0, 1.26, 0, .44, .18, '#e8a820', { seg: 9 }); }, hold: p => { p.box(0, -.34, .06, .1, .46, .36, '#e8604c'); p.box(.0, -.32, .08, .07, .42, .36, '#fff'); } },
    { id: 'ech', kind: 'frog', top: '#ffb93d', bottom: '#d98a1f', s: .92, hold: p => { p.cyl(0, -.2, 0, .035, 2.8, '#6b4a35', { seg: 4 }); p.cyl(0, 2.35, 0, 1.15, .5, '#ff5d5d', { seg: 8, r2: .1, flat: 1, top: '#ff9a8f' }); qua(p, 0, 2.87, 0, .08, '#ffd23f', { seg: 5 }); } },
    { id: 'heo', kind: 'pig', top: '#6fb7ff', bottom: '#3f6fb5', s: 1, hold: p => { p.cone(0, .18, .08, .12, .34, '#e2a052', { seg: 6, rx: PI }); qua(p, 0, .3, .08, .17, '#fff1d6', { seg: 6 }); qua(p, 0, .5, .08, .13, '#ff8fb8', { seg: 6 }); } },
    { id: 'ba', kind: 'grandma', top: '#c96fb0', hair: '#efecf4', s: .98, body: p => { p.cyl(0, 1.16, 0, .56, .28, '#f4e3ff', { seg: 9, r2: .3 }); }, hold: bag('#57b84a', '#b7ec9c') },
    { id: 'voi', kind: 'elephant', top: '#ff9fc4', skirt: 1, s: 1.1, bow: '#ffd23f', hold: p => { p.cone(0, .3, .08, .16, .42, '#fffaf0', { seg: 6, rx: PI }); for (const [a, b, c] of [[-.12, .04, '#ff5d5d'], [.12, .02, '#ffd23f'], [0, .18, '#b48cff']]) qua(p, a, .36, b + .06, .12, c, { seg: 5 }); } },
    { id: 'chuot', kind: 'mouse', top: '#ff7a6b', bottom: '#a8434f', s: .8, hold: p => { p.raw(new p.T.CylinderGeometry(.3, .3, .2, 3), 0, .1, .1, 1, 1, 1, '#ffd23f', { ry: .5 }); } },
    { id: 'cho', kind: 'dog', top: '#5b8def', bottom: '#34508f', s: 1, cap: '#7ed957', hold: p => { qua(p, 0, -.06, .16, .26, '#ff8a3d', { seg: 7 }); } },
  ];
  const N = LOOKS.length, FUR = { cat: '#ffb566', dog: '#d9a066', bear: '#a8744a', rabbit: '#f7efe9', fox: '#ff8a3d', pig: '#ffb3c4', frog: '#7ed957', elephant: '#a9b8cc', panda: '#ffffff', mouse: '#b9b4c4' };
  const SKIN = ['#ffdcb8', '#f2c8a0', '#e0b088'], LEG = .6, AX = .47, AY = 1.4;

  // hình ít tam giác hơn cọ của khung: qua = quả tròn thưa, vom = nửa quả (chỉ phần nhìn thấy) quay về phía trước hoặc lên trên, cuoi = miệng cười
  const kho = {}, geo = (k, f) => kho[k] || (kho[k] = f(window.THREE));
  const qua = (p, x, y, z, r, c, o = {}) => p.raw(geo(`q${o.seg || 6}_${o.h || 4}`, T => new T.SphereGeometry(1, o.seg || 6, o.h || 4)), x, y, z, r, r * (o.sy || 1), r * (o.sz || 1), c, o);
  const vom = (p, x, y, z, r, c, o = {}) => p.raw(geo(`v${o.seg || 8}_${o.h || 2}_${o.up || 0}_${o.th || .5}`, T => { const g = new T.SphereGeometry(1, o.seg || 8, o.h || 2, 0, 2 * PI, 0, PI * (o.th || .5)); return o.up ? g : g.rotateX(PI / 2); }), x, y, z, r, r * (o.sy || 1), r * (o.sz || 1), c, o);
  const cuoi = (p, y, z, r) => p.raw(geo('cuoi', T => new T.RingGeometry(.74, 1, 7, 1, PI * 1.12, PI * .76)), 0, y + r, z, r, r, 1, '#a8434f', { flat: 1 });
  const kinh = (p, x, y, z) => p.raw(geo('kinh', T => new T.RingGeometry(.8, 1, 12)), x, y, z, .18, .18, 1, INK, { flat: 1 });

  // vẽ một người: add(bộ phận, vẽ). Bộ phận: 0 thân, 1 đầu, 2 chân trái, 3 chân phải, 4 tay trái, 5 tay phải
  function person(L, i, add) {
    const k = L.kind, beast = k in FUR, she = k === 'woman' || k === 'grandma' || L.skirt, old = k === 'grandpa' || k === 'grandma', skin = beast ? FUR[k] : SKIN[i % 3], top = L.top || skin, bot = L.bottom || (she ? top : skin), limb = k === 'panda' ? INK : skin;
    add(0, p => {
      p.cyl(0, .82, 0, .5, .74, top, { r2: .35, seg: 9, open: 1 }); if (she) p.cyl(0, .5, 0, .68, .5, top, { r2: .47, seg: 9, open: 1 }); else p.cyl(0, .5, 0, .48, .34, bot, { r2: .5, seg: 9, open: 1 });
      if (beast && !L.top) vom(p, 0, .96, .3, .34, '#f3d9b8', { sz: .6 });
      if (k === 'cat' || k === 'fox' || k === 'mouse') qua(p, 0, .8, -.66, k === 'fox' ? .2 : .1, skin, { sz: k === 'fox' ? 2 : 3.4, rx: .7, h: 5 }); if (k === 'rabbit') qua(p, 0, .72, -.58, .19, '#fff');
      if (L.body) L.body(p);
    });
    for (const s of [1, -1]) {
      add(s > 0 ? 2 : 3, p => { p.cyl(s * .23, .1, 0, .15, .5, she || beast ? limb : bot, { seg: 6, open: 1 }); vom(p, s * .23, .01, .09, .19, L.shoes || (k === 'panda' ? INK : ['#6b4a35', '#ff5d5d', '#4b5d78', '#fffaf0'][i % 4]), { up: 1, seg: 6, sy: 1.25, sz: 1.5 }); });
      add(s > 0 ? 4 : 5, p => p.at(s * AX, AY, 0, 0, () => { p.cyl(0, -.6, 0, .12, .62, L.top ? top : skin, { seg: 6, r2: .15, open: 1 }); qua(p, 0, -.68, 0, .16, limb); if (s < 0 && L.hold) p.at(0, -.68, 0, 0, () => L.hold(p)); }));
    }
    add(1, p => {
      const y = 2.04, fr = k === 'frog';
      qua(p, 0, y, 0, .62, skin, { seg: 12, h: 8, sy: .94 });
      for (const s of [-1, 1]) {
        const ex = fr ? .3 : .22, ey = fr ? y + .58 : y + .05, ez = fr ? .2 : beast ? .55 : .57;
        if (k === 'panda') vom(p, s * .24, y + .04, .47, .18, INK, { sz: .7, sy: 1.15, rz: s * .4 }); if (fr) qua(p, s * .3, y + .54, .04, .21, skin, { seg: 7, h: 5 });
        if (k !== 'panda') vom(p, s * ex, ey, ez, .092, INK); p.raw(geo('sang', T => new T.CircleGeometry(1, 5)), s * ex + .028, ey + .035, ez + (k === 'panda' ? .06 : .096), k === 'panda' ? .05 : .03, k === 'panda' ? .05 : .03, 1, '#fff', { flat: 1 });
        vom(p, s * .38, y - .15, beast ? .44 : .46, .1, '#ff9fb2', { seg: 7, h: 1, sz: .45, ry: s * .6, flat: 1 });
        if (k === 'cat' || k === 'fox' || k === 'pig') p.cone(s * .36, y + .4, 0, .22, k === 'pig' ? .3 : .44, skin, { seg: 4, rz: -s * .25, open: 1 });
        if (k === 'bear' || k === 'panda') qua(p, s * .45, y + .47, 0, .2, k === 'panda' ? INK : skin, { seg: 7, sz: .6 });
        if (k === 'mouse') { qua(p, s * .54, y + .44, 0, .33, skin, { seg: 8, sz: .35 }); vom(p, s * .54, y + .44, .08, .22, '#ffb3c4', { h: 1, sz: .3 }); }
        if (k === 'rabbit') { qua(p, s * .2, y + .95, 0, .15, skin, { h: 6, sy: 3, rz: -s * .15 }); vom(p, s * .21, y + .95, .08, .09, '#ffb3c4', { seg: 6, h: 1, sy: 3.4, sz: .9, rz: -s * .15 }); }
        if (k === 'dog') qua(p, s * .6, y - .02, 0, .17, '#8a5a34', { sy: 2, rz: s * .2 }); if (k === 'elephant') qua(p, s * .74, y + .05, -.05, .45, skin, { seg: 9, sz: .22 });
        if (old) kinh(p, s * .22, y + .05, .67);
        if (L.pig) { qua(p, s * .7, y + .08, -.08, .22, L.hair, { sy: 1.5 }); qua(p, s * .58, y + .3, -.06, .1, L.pig, { seg: 5, h: 3 }); }
        if (L.bow) p.cone(s * .3, y + .62, .2, .16, .3, L.bow, { seg: 5, rz: s * PI / 2 });
        if (k === 'woman') qua(p, s * .53, y - .14, -.12, .21, L.hair, { sy: 1.6 });
      }
      if (k === 'elephant') p.at(0, y - .06, .5, 0, () => { p.cyl(0, -.62, .18, .12, .62, skin, { seg: 7, r2: .19, rx: -.12, open: 1 }); qua(p, 0, -.6, .2, .135, skin, { sz: 1.4 }); });
      else if (beast && !fr) { vom(p, 0, y - .14, .5, .23, k === 'pig' ? '#ff8fab' : '#fff3df', { sy: .75, sz: .7 }); vom(p, 0, y - .05, .64, .075, k === 'pig' ? '#c94f75' : INK, { seg: 6 }); }
      if (k !== 'elephant') cuoi(p, y - (fr ? .3 : beast ? .27 : .3), fr ? .585 : beast ? .665 : .575, fr ? .26 : beast ? .1 : .15);
      if (!beast) { vom(p, 0, y, -.01, .66, L.hair, { up: 1, seg: 12, h: 4, th: .56, rx: -.68, sy: .98 }); if (k === 'woman' || k === 'grandma') qua(p, 0, y + .7, -.18, .25, L.hair, { seg: 7 }); if (k === 'grandpa') vom(p, 0, y - .36, .4, .25, L.hair, { sy: .7, sz: .8 }); }
      if (L.cap) { vom(p, 0, y + .3, 0, .6, L.cap, { up: 1, seg: 10, h: 3, sy: .72 }); p.box(0, y + .32, .62, .66, .07, .44, L.cap); }
      if (L.hat) { p.cyl(0, y + .38, 0, .72, .07, L.hat, { seg: 10 }); p.cyl(0, y + .42, 0, .48, .32, L.hat, { seg: 9, r2: .4 }); }
      if (L.straw) { p.cyl(0, y + .38, 0, .92, .07, '#f0cf7a', { seg: 11 }); p.cyl(0, y + .42, 0, .5, .12, L.straw, { seg: 9, open: 1 }); p.cyl(0, y + .54, 0, .48, .2, '#f0cf7a', { seg: 9, r2: .36 }); }
    });
  }

  let mesh = null, V = null, A = null, B = null, piece = null, drawn = -1, list = [], quietTill = 0, tryAt = 0;
  function build() {
    const T = window.THREE, P = [], M = [], K = [], I = [], Q = [];
    const cut = LOOKS.map((L, i) => { const from = I.length; person(L, i, (part, f) => { const p = new C.Paint(), b = P.length / 3; f(p); for (const v of p.P) P.push(v); for (const v of p.N) M.push(v); for (const v of p.K) K.push(v); for (const v of p.I) I.push(b + v); for (let j = 0; j < p.P.length / 3; j++) Q.push(i, part); }); return [from, I.length]; });
    const g = new T.BufferGeometry(), at = (n, a, s) => g.setAttribute(n, new T.Float32BufferAttribute(a, s)); at('position', P, 3); at('normal', M, 3); at('color', K, 3); at('aP', Q, 2); const ix = new Uint16Array(I); piece = cut.map(c => ix.slice(c[0], c[1])); g.setIndex(new T.BufferAttribute(ix, 1)); g.index.setUsage(T.DynamicDrawUsage); drawn = -1;
    A = new Float32Array(N * 4); B = new Float32Array(N * 4);
    const mat = new T.MeshLambertMaterial({ vertexColors: true });
    mat.onBeforeCompile = s => {
      s.uniforms.uA = { value: A }; s.uniforms.uB = { value: B };
      s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
attribute vec2 aP; uniform vec4 uA[${N}]; uniform vec4 uB[${N}];
mat3 dX(float a){float c=cos(a),s=sin(a);return mat3(1.,0.,0.,0.,c,s,0.,-s,c);} mat3 dY(float a){float c=cos(a),s=sin(a);return mat3(c,0.,-s,0.,1.,0.,s,0.,c);} mat3 dZ(float a){float c=cos(a),s=sin(a);return mat3(c,s,0.,-s,c,0.,0.,0.,1.);}`)
        .replace('#include <beginnormal_vertex>', `int dI=int(aP.x+.5); vec4 dA=uA[dI], dB=uB[dI]; float dK=aP.y; mat3 dL=mat3(1.); vec3 dV=vec3(0.);
if(dK>4.5){dL=dX(dB.x*.7)*dZ(-.16);dV=vec3(-${AX},${AY},0.);} else if(dK>3.5){dL=dX(-dB.x*(1.-step(.6,dB.y)))*dZ(.16+dB.y);dV=vec3(${AX},${AY},0.);} else if(dK>2.5){dL=dX(-dB.x);dV=vec3(0.,${LEG},0.);} else if(dK>1.5){dL=dX(dB.x);dV=vec3(0.,${LEG},0.);} else if(dK>.5){dL=dY(dB.w)*dZ(dB.w*.15);dV=vec3(0.,1.5,0.);}
mat3 dR=dY(dA.w); vec3 objectNormal=dR*(dL*normal);`)
        .replace('#include <begin_vertex>', 'vec3 transformed=dR*(dL*(position-dV)+dV)*dB.z+dA.xyz;');
    };
    mat.customProgramCacheKey = () => 'dibo' + N; mesh = new T.Mesh(g, mat); mesh.frustumCulled = false; mesh.matrixAutoUpdate = false; mesh.visible = false; mesh.updateMatrixWorld = choose; C.scene.add(mesh); mesh.userData.tris = I.length / 3;
  }

  // ---------- đường đi: vòng vỉa hè của mỗi khu (hai làn ngược chiều), bốn góc 0 đông nam, 1 tây nam, 2 tây bắc, 3 đông bắc
  const SX = [1, -1, -1, 1], SZ = [1, 1, -1, -1], ring = d => (d > 0 ? 17.3 : 16.6), WAITS = 18, WAITL = 45;   // giây: đợi lâu quá thì thôi, đi tiếp quanh khu (WAITL: ở ngã tư có đèn, một vòng đèn chừng 28 giây)
  const QX = [0, 1.2, 0, 1.2, 2.4, 0, 2.4, 1.2], QZ = [0, 0, 1.2, 1.2, 0, 2.4, 1.2, 2.4];      // chỗ đứng khi nhiều người cùng chờ ở một góc: lùi dần vào trong vỉa hè, không ai đứng chồng lên ai
  const hasCross = (road, along, side) => road >= 1 && road <= 4 && ((road + along) % 2 === 0 || side > 0);      // vạch sơn thật trong ground() của khung
  const goCorner = (p, k) => { p.k = k; p.tx = C.mid(p.i) + SX[k] * ring(p.d); p.tz = C.mid(p.j) + SZ[k] * ring(p.d); p.mode = 'side'; p.s = 0; };
  const goSide = p => goCorner(p, (p.k + p.d + 4) % 4);
  // vỉa hè có bồn hoa, thùng thư, trạm xe buýt, cột đèn…: đo sẵn mỗi quãng một mét nên lách vào trong bao nhiêu, để người đi vòng qua từ xa chứ không đâm vào rồi mới bị đẩy ra
  const NQ = 32, LAT = new Float32Array(25 * 4 * 2 * (NQ + 1)), slot = (i, j, side, d, c) => (((i * 5 + j) * 4 + side) * 2 + (d > 0 ? 0 : 1)) * (NQ + 1) + c;      // side: 0 nam, 1 bắc, 2 đông, 3 tây
  let surveyed = -1;
  function survey() {
    let sum = 0; for (const o of C.W.solids) if (!o.off) sum++; if (sum === surveyed) return; surveyed = sum;      // chỉ đo lại khi trên phố thêm bớt đồ
    for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) for (let side = 0; side < 4; side++) for (const d of [1, -1]) for (let c = 0; c <= NQ; c++) {
      const w = side % 2 ? -1 : 1, base = ring(d), top = d > 0 ? base : Math.min(base, ring(1) + LAT[slot(i, j, side, 1, c)] - .75), ok = r => { for (let e = Math.max(0, c - 1); e <= Math.min(NQ, c + 1); e++) { const u = (e / NQ * 2 - 1) * 17.3; if (!(side < 2 ? C.free(C.mid(i) + u, C.mid(j) + w * r, .46) : C.free(C.mid(i) + w * r, C.mid(j) + u, .46))) return false; } return true; };
      let r = top; while (r > 13.4 && !ok(r)) r -= .2; LAT[slot(i, j, side, d, c)] = r > 13.4 ? r - base : 0;
    }
  }
  // (V.x, V.z): chỗ nên lệch khỏi đường thẳng giữa hai góc, ngay lúc này
  function aside(p) {
    if (p.mode !== 'side') { V.x = -SX[p.k] * QX[p.s]; V.z = -SZ[p.k] * QZ[p.s]; return; }
    const ew = SZ[p.k] === SZ[(p.k - p.d + 4) % 4], u = ew ? p.x - C.mid(p.i) : p.z - C.mid(p.j), w = ew ? SZ[p.k] : SX[p.k], v = w * LAT[slot(p.i, p.j, (ew ? 0 : 2) + (w > 0 ? 0 : 1), p.d, Math.max(0, Math.min(NQ, Math.round((u / 17.3 + 1) * NQ / 2))))]; V.x = ew ? 0 : v; V.z = ew ? v : 0;
  }
  function atCorner(p) {
    const sx = SX[p.k], sz = SZ[p.k], ew = hasCross(p.i + (sx > 0 ? 1 : 0), p.j, sz), ns = hasCross(p.j + (sz > 0 ? 1 : 0), p.i, sx);
    if (p.just || !(ew || ns) || Math.random() > .5) { p.just = false; return goSide(p); }
    p.ew = ew && ns ? Math.random() < .5 : ew; p.mode = 'wait'; p.t = 0; p.s = 0; for (let n = 0; n < N; n++) { const q = list[n]; if (q !== p && q.on && q.mode !== 'side' && q.s === p.s && q.i === p.i && q.j === p.j && q.k === p.k && p.s < 7) { p.s++; n = -1; } } p.ni = p.i + (p.ew ? sx : 0); p.nj = p.j + (p.ew ? 0 : sz);
    p.gx = p.ew ? C.mid(p.ni) - sx * 17.2 : p.x; p.gz = p.ew ? p.z : C.mid(p.nj) - sz * 17.2; p.rx = p.ew ? C.mid(p.i) + sx * 24 : p.x; p.rz = p.ew ? p.z : C.mid(p.j) + sz * 24;   // (rx, rz): giữa vạch
  }
  // quãng đường xe còn phải chạy tới vạch có tâm (cx, cz); không tới trong 'far' thì trả far. Xe chạy theo vòng c.loop nên biết trước cả lúc rẽ
  function carDist(c, cx, cz, ew, far) {
    const hx = ew ? 6.4 : 3.2, hz = ew ? 3.2 : 6.4; let x = c.x, z = c.z, sum = 0;
    for (let n = 0; n < 4 && sum < far; n++) {
      const a = c.loop[(c.i + n) % c.loop.length], dx = a.x - x, dz = a.z - z, L = Math.hypot(dx, dz); let t0 = 0, t1 = 1;
      if (Math.abs(dx) < .01) { if (Math.abs(x - cx) > hx) t1 = -1; } else { const u = (cx - hx - x) / dx, v = (cx + hx - x) / dx; t0 = Math.max(t0, Math.min(u, v)); t1 = Math.min(t1, Math.max(u, v)); }
      if (Math.abs(dz) < .01) { if (Math.abs(z - cz) > hz) t1 = -1; } else { const u = (cz - hz - z) / dz, v = (cz + hz - z) / dz; t0 = Math.max(t0, Math.min(u, v)); t1 = Math.min(t1, Math.max(u, v)); }
      if (t0 <= t1) return Math.min(far, sum + t0 * L); sum += L; x = a.x; z = a.z;
    }
    return far;
  }
  function danger(cx, cz, ew) {
    for (const c of C.W.traffic) if (carDist(c, cx, cz, ew, 42) < 42) return true;
    return kidCar(cx, cz);
  }
  // xe của bé: bé dừng hẳn trước vạch là nhường đường, người đi bộ được qua
  function kidCar(cx, cz) {
    const P = C.player; if (P.car) { const dx = cx - P.x, dz = cz - P.z, d = Math.hypot(dx, dz); if (d < (P.v < 1 ? 5 : 9) || (d < 34 && P.v > 2 && dx * Math.sin(P.yaw) + dz * Math.cos(P.yaw) > 0)) return true; }
    return false;
  }

  // đèn giao thông (city_s_denduong, nếu có) ở vạch này: chỉ bước xuống đường khi đèn người đi bộ vừa xanh, đủ thời gian sang tới nơi
  const lamp = p => (C.den && C.den.near && !(C.syss.denduong && C.syss.denduong.dead) ? C.den.near(p.rx, p.rz) : null);
  function ready(p) {
    const l = lamp(p); if (!l) return !danger(p.rx, p.rz, p.ew); if (l.ph !== 6 || l.t > 2.4 || kidCar(p.rx, p.rz)) return false;
    for (const c of C.W.traffic) if (c.v > 1 && carDist(c, p.rx, p.rz, p.ew, 8) < 8) return false; return true;
  }
  // tới bên kia đường
  function landed(p) { const sx = SX[p.k], sz = SZ[p.k], k = p.ew ? (sz > 0 ? (sx > 0 ? 1 : 0) : sx > 0 ? 2 : 3) : (sx > 0 ? (sz > 0 ? 3 : 0) : sz > 0 ? 2 : 1); p.i = p.ni; p.j = p.nj; p.k = k; p.d = Math.random() < .5 ? 1 : -1; p.just = true; goSide(p); }

  // chỉ gửi đi vẽ những người đang nằm trong khung hình: danh sách đổi thì mới chép lại (mask: mỗi người một bit)
  function inFrame(p) {
    if (p.sc <= 0) return false; if (C.dibo.all) return true; const e = C.cam.matrixWorldInverse.elements, q = C.cam.projectionMatrix.elements, x = p.px, z = p.pz, d = -(e[2] * x + e[6] * 1.5 + e[10] * z + e[14]), m = 3.5 + Math.max(0, d) * .06;
    return d > -3 && d < 170 && Math.abs(e[0] * x + e[4] * 1.5 + e[8] * z + e[12]) < d / q[0] + m && Math.abs(e[1] * x + e[5] * 1.5 + e[9] * z + e[13]) < d / q[5] + m;
  }
  // chạy ngay trước lúc vẽ (three gọi updateMatrixWorld sau khi khung đã đặt máy quay), nên khung hình luôn đúng, kể cả khi bé vừa nhảy chỗ
  function choose() { if (!mesh.visible) return; let mask = 0; for (let i = 0; i < N; i++) if (inFrame(list[i]) && !(C.busy && Math.hypot(list[i].px - C.cam.position.x, list[i].pz - C.cam.position.z) < 11)) mask |= 1 << i; if (mask === drawn) return; drawn = mask; const ix = mesh.geometry.index; let n = 0; for (let i = 0; i < N; i++) if (mask >> i & 1) { ix.array.set(piece[i], n); n += piece[i].length; } mesh.geometry.setDrawRange(0, n); ix.needsUpdate = true; }
  // máy quay có nhìn về phía (x, z) không
  function seen(x, z) { const c = C.cam.position, vx = C.view.x - c.x, vz = C.view.z - c.z, wx = x - c.x, wz = z - c.z; return vx * wx + vz * wz > .7 * Math.sqrt((vx * vx + vz * vz) * (wx * wx + wz * wz)); }
  // ---------- đặt một người vào một vỉa hè gần bé; hide: chỉ nhận chỗ máy quay không nhìn thấy, hoặc chỗ xa (người lớn dần lên từ xa)
  function place(p, hide) {
    const P = C.player, i = Math.floor(Math.random() * 5), j = Math.floor(Math.random() * 5), d = Math.random() < .5 ? 1 : -1, k = Math.floor(Math.random() * 4), k2 = (k + d + 4) % 4, u = Math.random(), r = ring(d);
    const x = C.mid(i) + (SX[k] + (SX[k2] - SX[k]) * u) * r, z = C.mid(j) + (SZ[k] + (SZ[k2] - SZ[k]) * u) * r, dp = Math.hypot(x - P.x, z - P.z);
    if (dp > 54 || dp < (hide ? 22 : 7)) return false; const eye = hide && seen(x, z); if (eye && dp < 44) return false;
    for (const q of list) if (q !== p && q.on && (q.x - x) ** 2 + (q.z - z) ** 2 < 36) return false;
    p.i = i; p.j = j; p.d = d; p.k = k; p.x = x; p.z = z; p.ox = p.oz = p.qx = p.qz = 0; p.v = 0; p.wv = 0; p.cool = 0; p.just = false; p.on = true; if (eye) p.sc = 0; goSide(p); aside(p); p.qx = V.x; p.qz = V.z; p.px = x + V.x; p.pz = z + V.z; p.yaw = Math.atan2(p.tx - x, p.tz - z); return true;
  }
  const spread = () => { const P = C.player; for (const p of list) if (!p.on || Math.hypot(p.x - P.x, p.z - P.z) > 60) { p.on = false; for (let n = 0; n < 60 && !place(p, false); n++); p.sc = p.on ? 1 : 0; } };
  const turn = (a, b, k) => { let d = (b - a) % (2 * PI); if (d > PI) d -= 2 * PI; if (d < -PI) d += 2 * PI; return a + d * k; };
  function wave(p) {
    p.wv = 2.8; p.cool = 13; document.dispatchEvent(new CustomEvent('city:vaytay', { detail: { id: p.id } }));
    if (C.now > quietTill && !G.MUTE && G.BK && G.BK.note && !(G.isSpeaking && G.isSpeaking())) { quietTill = C.now + 3; const f = 520 + (p.n * 5 % 8) * 45; G.BK.note(f, .1, 'sine', .07, f * 1.3); }
  }
  // đẩy nhẹ sang bên khi có thứ khác ở gần: cộng vào V.x, V.z
  function shy(p, x, z, r) { const dx = V.x - x, dz = V.z - z, d2 = dx * dx + dz * dz; if (d2 >= r * r) return; const d = Math.sqrt(d2); if (d < .05) { V.x += Math.cos(p.n * 2.4) * r; V.z += Math.sin(p.n * 2.4) * r; } else { V.x += dx / d * (r - d); V.z += dz / d * (r - d); } }

  C.sys({
    id: 'nguoidibo',
    init() {
      build(); V = { x: 0, z: 0 }; list = LOOKS.map((L, n) => { const p = { id: L.id, n, size: L.s, x: 0, z: 0, ox: 0, oz: 0, qx: 0, qz: 0, s: 0, k: 0, px: 0, pz: 0, yaw: 0, v: 0, sp: 1.65 + (n * 7 % 5) * .16, ph: n, am: 0, wv: 0, wa: 0, cool: 0, sc: 0, hd: 0, on: false, mode: 'side', t: 0, sh: { visible: false, parent: true, position: { x: 0, y: 0, z: 0 } } }; C.shadow(p.sh, .85 * L.s); return p; });
      C.dibo.list = list;
    },
    open() { if (!mesh) return; survey(); for (const p of list) { p.cool = 0; p.wv = 0; } spread(); },
    close() { if (mesh) { mesh.visible = false; for (const p of list) p.sh.visible = false; } },
    tick(now, dt) {
      if (!mesh) return; if (C.in) { if (mesh.visible) this.close(); return; }
      if (!mesh.visible) { mesh.visible = true; for (const p of list) if (p.on && p.mode === 'cross') { p.x = p.gx; p.z = p.gz; p.ox = p.oz = p.qx = p.qz = 0; landed(p); } }   // bé ở trong nhà thì đèn vẫn đổi: ai đang giữa đường coi như đã sang tới nơi
      const P = C.player, pal = C.pal, W = C.W, cam = C.cam.position, view = C.view, busy = !!C.busy, set = busy || !!view.shot, vx = view.x - cam.x, vz = view.z - cam.z, vv = vx * vx + vz * vz || 1;
      const calm = !set && !P.frozen, rP = P.car ? 3.1 : busy ? 1.9 : 1.35;
      for (let n = 0; n < N; n++) {
        const p = list[n]; if (!p.on) { p.sc = 0; if (now > tryAt) { tryAt = now + .08; place(p, true); } B[n * 4 + 2] = 0; continue; }
        const dx = P.x - p.px, dz = P.z - p.pz, d = Math.hypot(P.x - p.x, P.z - p.z); if (d > 57 && now > tryAt && (d > 74 || !seen(p.x, p.z))) { tryAt = now + .12; place(p, true); }
        // chào bé
        p.cool -= dt; if (p.wv > 0) p.wv -= dt; else if (calm && d < (P.car ? 9 : 6.5) && p.cool <= 0 && p.mode !== 'cross' && p.sc > .9 && seen(p.px, p.pz)) wave(p); if (busy) p.wv = 0;
        // đi
        let want = p.sp, ty = 0, gx = p.tx, gz = p.tz;
        if (p.mode === 'wait') { p.t += dt; want = 0; ty = Math.atan2(p.gx - p.x, p.gz - p.z); if (p.wv <= 0 && p.t > .7) { if (p.t > (lamp(p) ? WAITL : WAITS)) goSide(p); else if (ready(p)) p.mode = 'cross'; } }
        if (p.mode === 'cross') { const l = lamp(p); want = l && l.ph !== 6 ? 3.8 : 2.8; gx = p.gx; gz = p.gz; }
        if (p.mode !== 'wait') {
          const ex = gx - p.x, ez = gz - p.z, L = Math.hypot(ex, ez); ty = Math.atan2(ex, ez);
          if (p.wv > 0 && p.mode === 'side') want = 0;
          else if (p.mode === 'side') for (let m = 0; m < n; m++) { const q = list[m]; if (!q.on || q.d !== p.d) continue; const qx = q.x - p.x, qz = q.z - p.z; if (qx * qx + qz * qz < 3.2 && qx * ex + qz * ez > 0 && q.mode === 'side') { want = q.v * .8; break; } }
          p.v += (want - p.v) * Math.min(1, dt * 6); const st = Math.min(L, p.v * dt); if (L > .001) { p.x += ex / L * st; p.z += ez / L * st; }
          if (L < .15) { if (p.mode === 'cross') landed(p); else atCorner(p); }
        } else p.v += -p.v * Math.min(1, dt * 8);
        // né bé, em, bạn đi cùng đường, xe đỗ, nhân vật, vật cản
        const near = d < 34; const sl = Math.min(1, dt * (p.mode === 'side' ? 3.5 : 2.5)); aside(p); p.qx += (V.x - p.qx) * sl; p.qz += (V.z - p.qz) * sl;
        V.x = p.x + p.qx; V.z = p.z + p.qz; for (let m = 0; m < N; m++) if (m !== n && list[m].on) shy(p, list[m].px, list[m].pz, m < n ? 1 : .6);
        if (near) {
          shy(p, P.x, P.z, rP); if (!P.car) shy(p, pal.x, pal.z, 1.05);
          const g = W.garage; if (g) for (let m = 0; m < g.length; m++) if (g[m] !== P.car) shy(p, g[m].x, g[m].z, 2.5); for (let m = 0; m < W.npcs.length; m++) if (W.npcs[m].g.visible) shy(p, W.npcs[m].x, W.npcs[m].z, 1.35);
          C.pushOut(V, .42);
        }
        const e = Math.min(1, dt * 7); p.ox += (V.x - p.x - p.ox) * e; p.oz += (V.z - p.z - p.oz) * e; p.px = p.x + p.ox; p.pz = p.z + p.oz;
        const face = p.wv > 0 && p.mode !== 'cross'; if (face) ty = Math.atan2(dx, dz); p.yaw = turn(p.yaw, ty, Math.min(1, dt * (face ? 7 : 5)));
        // thu nhỏ rồi ẩn khi đứng sát máy quay, che bé hoặc đứng trên trạm của nhiệm vụ
        const cx = p.px - cam.x, cz = p.pz - cam.z, lo = p.sc < .5 ? .5 : 0; let hide = cx * cx + cz * cz < 20 + lo * 10;
        if (!hide) { const u = (cx * vx + cz * vz) / vv; hide = u > 0 && u < (set ? .95 : .9) && Math.abs(cx * vz - cz * vx) < ((set ? 3 : 1.1) + lo) * Math.sqrt(vv); }
        if (set && !hide) for (let m = 0; m < W.pads.length && !hide; m++) { const s = W.pads[m]; if (!s.off && (s.x - p.px) ** 2 + (s.z - p.pz) ** 2 < (s.r + 1.2) ** 2) hide = true; }
        p.sc += ((hide ? 0 : 1) - p.sc) * Math.min(1, dt * 9); if (p.sc < .02) p.sc = 0;
        // dáng
        p.ph += p.v * dt * 3.5; p.am += (Math.min(1, p.v / 1.4) - p.am) * Math.min(1, dt * 8); p.wa += ((p.wv > 0 ? 1 : 0) - p.wa) * Math.min(1, dt * 9);
        const hx = p.mode === 'wait' && !face ? Math.sin(now * 1.6 + n) * .75 : Math.sin(now * .7 + n * 2) * .12; p.hd += (hx - p.hd) * Math.min(1, dt * 6);
        const road = p.mode === 'cross' && Math.abs(p.ew ? p.px - p.rx : p.pz - p.rz) < 5.8, a = n * 4; p.py = (p.py == null ? .13 : p.py) + ((road ? .02 : .13) - (p.py == null ? .13 : p.py)) * Math.min(1, dt * 12);
        A[a] = p.px; A[a + 1] = p.py + Math.abs(Math.cos(p.ph)) * .06 * p.am + p.wa * Math.abs(Math.sin(now * 6 + n)) * .16; A[a + 2] = p.pz; A[a + 3] = p.yaw;
        B[a] = Math.sin(p.ph) * .6 * p.am; B[a + 1] = p.wa * (2.35 + Math.sin(now * 9 + n) * .32); B[a + 2] = p.sc * p.size; B[a + 3] = p.hd;
        p.sh.visible = p.sc > .5 && d < 45; p.sh.position.x = p.px; p.sh.position.z = p.pz;
      }
    },
    lines: () => [],
  });
  C.dibo = { list, all: false, near: r => list.filter(p => p.on && p.sc > .5 && Math.hypot(p.px - C.player.x, p.pz - C.player.z) < r), wave, carDist, danger, lamp, get mesh() { return mesh; } };
})();


// ===== Hệ thống: Nhà Cây Của Hai Bé. Mỗi việc làm xong trong phố có thêm một món quà trong nhà; bé mở quà, bấm vào chỗ nào thì đổi món ở chỗ đó =====
// Lưu ở 'city_nhacuabum' của từng bé: { n: số việc đã xong, got: [số món đã mở ở 8 chỗ], put: [món đang bày] }. Phòng và đồ vẽ ở city_r_nhacuabum.js
(function () {
  const G = window.G, C = G.CITY, W = C.W, PI = Math.PI, EN = C.EN, N = (C.nha = C.nha || {}), S = N.slots || [], NS = S.length, FREE = 2;   // hai món quà đầu tặng sẵn để phòng không trống trơn
  const int = (v, hi) => (Number.isFinite(v) ? Math.max(0, Math.min(hi, Math.floor(v))) : 0), HI = ['Nhà của hai đứa mình đây! Con mở quà nhé.', 'Our house! Open a present!'];
  let st = null, kid = '', T = null, root = null, cells = [], inside = false, dirty = true, dark = 0, lit = false, out = null, bulbs = null, shown = -1, box = null, tag = null, taps = null, hi = {};
  const room = () => C.rooms.nhacuabum, total = () => S.reduce((a, s) => a + s.items.length, 0);

  // ---------- sổ
  function load() {
    let d = G.LS.get('city_nhacuabum', null); if (!d || typeof d !== 'object') d = {}; const b = G.LS.get('city', null), done = b && typeof b === 'object' ? int(b.n, 9999) : 0; kid = G.KID;
    st = { n: Math.max(int(d.n, 9999), done), got: [], put: [] }; S.forEach((s, i) => { st.got[i] = Math.min(int(Array.isArray(d.got) ? d.got[i] : 0, s.items.length), open(i)); st.put[i] = Math.min(int(Array.isArray(d.put) ? d.put[i] : 0, s.items.length), Math.max(0, st.got[i] - 1)); }); dirty = true;
  }
  const save = () => G.LS.set('city_nhacuabum', st), all = () => Math.min(total(), FREE + st.n);
  function open(i) { const a = all(); return Math.floor(a / NS) + (i < a % NS ? 1 : 0); }                       // số món đã được tặng ở chỗ i: quà chia lần lượt cho từng chỗ
  const pending = () => { let k = 0; for (let i = 0; i < NS; i++) k += open(i) - st.got[i]; return k; };
  N.stat = i => ({ own: st.got[i], gift: open(i) - st.got[i], put: st.put[i], wait: i + 1 - all() });
  N.next = i => { if (open(i) > st.got[i]) { st.put[i] = st.got[i]; st.got[i]++; } else st.put[i] = (st.put[i] + 1) % Math.max(1, st.got[i]); save(); fill(i); shown = -1; };
  N.group = i => cells[i].g; N.count = () => ({ have: S.length ? all() : 0, total: total(), gifts: pending() });
  let gm = null; N.glow = () => gm || (gm = new window.THREE.MeshBasicMaterial({ vertexColors: true }));

  // ---------- dựng món đồ vào phòng
  const free = g => { for (let i = g.children.length; i--;) { const c = g.children[i]; g.remove(c); c.traverse(k => { if (k.geometry) k.geometry.dispose(); }); } };
  function fill(i) {
    const s = S[i], c = cells[i], a = N.stat(i), y = C.toys['nhacuabum_' + s.id], it = a.own ? s.items[a.put] : null, gift = a.gift > 0, key = it ? 'i' + a.put + (gift ? 'g' : '') : gift ? 'g' : 'l'; label(y, a, it, s);
    if (c.key === key) return; c.key = key; free(c.g); c.g.scale.setScalar(1); c.g.rotation.set(0, 0, 0); const p = new C.Paint(); if (it) it.build(p); else N.gift(p, s, gift); if (it && gift) p.at(s.y ? 1.5 : s.roll ? 2.4 : s.solid[0] / 2 + .1, s.y ? -1.9 : 0, s.roll ? -2 : .9, 0, q => N.gift(q, { box: .6 }, true));   // còn quà nữa: hộp nhỏ để bên cạnh
    c.g.add(p.mesh()); c.parts = p.parts; if (it && it.glow) { const q = new C.Paint(); it.glow(q); const m = q.mesh(); m.children[0].material = N.glow(); c.g.add(m); }
  }
  // nhãn trên mỗi chỗ và nút lớn: quà, khoá (còn mấy việc nữa), hay hình món đang bày
  function label(y, a, it, s) { if (!y) return; const ic = a.gift ? '🎁' : it ? (a.own > 1 ? '🔄' : it.icon) : '🔒'; y.icon = ic; if (!y.lab) return; const r = room(); const roll = s.roll && !it; y.lab.at = { x: r.x + s.x, y: roll ? 1.5 : s.h, z: r.z + s.z - (roll ? 1.6 : 0) }; y.lab.el.innerHTML = `<div class="CT-place"${it && !a.gift ? ' style="font-size:19px;padding:1px 9px;border-width:3px"' : ''}>${ic}${!it && !a.gift ? ' ⭐' + a.wait : ''}</div>`; }
  function sync() { dirty = false; const r = room(); root.position.set(r.x, .14, r.z); for (let i = 0; i < NS; i++) fill(i); }

  // ---------- ngoài phố: dây đèn trên mái nhà cây (mỗi món đã mở một bóng sáng), biển tên, hộp quà cạnh thang
  function outside() {
    const b = C.blocks.home; if (!b) return; out = new T.Group(); out.position.set(b.x, .13, b.z); C.scene.add(out);
    const p = new C.Paint(); p.slab(8.7, -2.9, 2.2, 1.4, '#ff9f80', .07); p.slab(8.7, -2.9, 1.8, 1, '#ffd9a8', .09); for (const s of [-1, 1]) p.box(10.75 + s * 1.1, 2.9, -5.72, .05, .5, .05, '#7a5236'); p.sign(10.75, 2.2, -5.68, 'BUM & BEAN', { w: 2.7, h: .75, bg: '#8f5fd0', fg: '#ffffff', frame: '#ffd23f' }); out.add(p.mesh());
    box = new T.Group(); box.position.set(10.7, 0, -3.3); const q = new C.Paint(); N.gift(q, { box: .85 }, true); box.add(q.mesh()); out.add(box);
    bulbs = new T.Group(); out.add(bulbs); tag = C.label('<div class="CT-place">🎁</div>', () => (box.visible && !C.in && !C.busy ? { x: b.x + 10.7, y: 1.8, z: b.z - 3.3 } : null), { far: 30, min: .6 });
  }
  function lights() {
    let k = 0; for (const g of st.got) k += g; const g = pending(); box.visible = g > 0; if (g > 0) tag.el.innerHTML = `<div class="CT-place">🎁 ${g}</div>`; shown = 1; free(bulbs); const p = new C.Paint(), n = total(), c = ['#ff6b6b', '#ffd23f', '#6cff8a', '#6fd0ff', '#ff9ff0', '#ffb14d'];
    for (let i = 0; i < n; i++) { const u = i / (n - 1) * 2 - 1, x = 10.4 + u * 2.75, y = 6.3 + (1 - Math.abs(u)) * 2.05; p.ball(x, y, -7.2, i < k ? .19 : .12, i < k ? c[i % 6] : '#b9a58a', { seg: 5, flat: 1 }); } const m = p.mesh(); m.children[0].material = N.glow(); bulbs.add(m);
  }

  // ---------- bấm thẳng vào món đồ hoặc nhãn: bé tự đi tới rồi đổi món
  function makeTaps() {
    const r = room(); taps = []; S.forEach(s => { const y = C.toys['nhacuabum_' + s.id], fn = async () => { G.sfx('tap'); await C.walkTo(y.x, y.z, { near: .6 }); if (C.in === r && !C.busy && Math.hypot(C.player.x - y.x, C.player.z - y.z) < 1.4) C.playToy(y); }; taps.push({ get x() { return y.lab.at.x; }, get z() { return y.lab.at.z; }, get h() { return y.lab.at.y + .4; }, px: 46, fn }); if (!s.roll) taps.push({ x: r.x + s.x, z: r.z + s.z, h: s.y || 1.2, px: 72, fn }); });
  }

  // xong một việc: hộp quà bay lên trên đầu bé
  function won() {
    if (!C.on || !st) return; if (kid !== G.KID) load(); const a = all(); st.n = Math.max(st.n + 1, int((G.LS.get('city', {}) || {}).n, 9999)); save(); dirty = true; shown = -1; if (all() === a) return;
    const P = C.player, t0 = C.now, y = { x: P.x, y: 4, z: P.z }, l = C.label('<div class="CT-place" style="font-size:52px">🎁 ➜ 🌳</div>', y, { far: 200, min: .9 }); G.sfx('star');
    const k = t => { const u = (t - t0) / 3.6; y.x = P.x; y.z = P.z; y.y = 4 + Math.min(1, u * 3) * 1.2 + Math.sin(t * 5) * .15; if (u >= 1 || !C.on || C.busy || C.in) { l.remove(); W.ticks.delete(k); fly = null; } }; if (fly) fly(); fly = () => { l.remove(); W.ticks.delete(k); }; W.ticks.add(k);
  }
  let fly = null;
  N.enter = () => { if (!hi[G.KID] && pending() && !C.busy) { hi[G.KID] = 1; G.say(G.KID === 'bean' ? EN(HI[1]) : HI[0]); } };

  C.sys({
    id: 'nhacuabum', lines: () => [HI[0], EN(HI[1])],
    init() { T = window.THREE; if (!NS || !room()) throw new Error('thiếu phòng nhacuabum'); load(); root = new T.Group(); root.visible = false; C.scene.add(root); cells = S.map(s => { const g = new T.Group(); g.position.set(s.x, s.y || 0, s.z); root.add(g); return { g, parts: [], key: '' }; }); outside(); document.addEventListener('city:done', won); },
    open() { if (!root) return; load(); shown = -1; if (out) out.visible = true; },
    close() { if (!root) return; if (fly) { fly(); fly = null; } root.visible = false; if (out) out.visible = false; dark = 0; N.FX.dark = N.FX.fire = 0; if (taps && W.taps === taps) W.taps = null; inside = false; },
    tick(now, dt) {
      const r = C.in, me = !!r && r.id === 'nhacuabum';
      if (me !== inside) { inside = me; root.visible = me; if (!me) { dark = 0; lit = false; N.FX.dark = 0; if (W.taps === taps) W.taps = null; } }
      if (!me) { if (out) { const b = C.blocks.home; out.visible = !r && Math.abs(b.x - C.view.x) < 90 && Math.abs(b.z - C.view.z) < 90; if (out.visible) { if (shown < 0) lights(); if (box.visible) box.rotation.y = Math.sin(now * 2) * .25; } } return; }
      if (dirty) sync(); if (!taps) makeTaps(); if (!C.busy && !W.taps) W.taps = taps;
      for (let i = 0; i < NS; i++) { const c = cells[i]; for (let k = 0; k < c.parts.length; k++) c.parts[k].tick(c.parts[k].g, now, dt); if (c.key === 'g' && !C.busy) c.g.rotation.z = Math.sin(now * 5 + i) * .035; }
      dark += (N.FX.dark - dark) * Math.min(1, dt * 5); if (dark > .01) { lit = true; C.lights.hemi.intensity = 2.7 * (1 - dark * .68); C.lights.sun.intensity = 1.9 * (1 - dark * .8); } else if (lit) { lit = false; C.lights.hemi.intensity = 2.7; C.lights.sun.intensity = 1.9; }
    },
  });
})();


// ===== Hệ thống: nhân vật sinh động. Chớp mắt, nghiêng đầu, thở, đi mềm, nhảy vui, làm việc đúng nghề lúc rảnh, bong bóng cảm xúc khi bé tới gần lần đầu =====
// Bọc C.villager nên mọi nhân vật (trong phố, trong nhà, trong nhiệm vụ) đều được hưởng. Chớp mắt chỉ sửa vài đỉnh của hình có sẵn: không tốn thêm lượt vẽ.
// Dùng cho phần khác: C.nv.vui(id hoặc nhân vật, giây, hình) cho nhân vật nhảy mừng và hiện bong bóng; C.nv.bong(id, hình); nhân vật mới muốn có nghề thì thêm viec: 'khuay' vào C.npc.
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, hyp = Math.hypot, abs = Math.abs, sin = Math.sin, cos = Math.cos;
  const rnd = (a, b) => a + Math.random() * (b - a), hash = n => { const v = sin(n * 127.1) * 43758.5; return v - Math.floor(v); };

  // ---------- tìm mắt: ghi lại các quả cầu nhỏ nằm ở chỗ mắt trong lúc khung vẽ cái đầu
  function eyesOf(look, make) {
    const pr = C.Paint.prototype, raw = pr.raw, log = [], k = look.kind || 'kid', ex = k === 'frog' ? .3 : .22, ey = k === 'frog' ? 1.11 : k === 'robot' ? .56 : .61, c = new window.THREE.Color();
    pr.raw = function (g, x, y, z, sx, sy, sz, color, o) {
      const at = this.P.length / 3, r = raw.call(this, g, x, y, z, sx, sy, sz, color, o), e = this.M.elements;
      if (g.type === 'SphereGeometry' && sx < .3 && z > .05 && hyp(abs(x) - ex, y - ey) < .125 && !e[12] && !e[13] && e[0] === 1) { c.set(color); log.push({ p: this, at, n: this.P.length / 3 - at, x, y, z, r: sx, dark: c.r * .3 + c.g * .6 + c.b * .1 < .12 }); }
      return r;
    };
    let v; try { v = make(); } finally { pr.raw = raw; }
    const m = v.J.head.children[0], pos = m && m.geometry.attributes.position; if (!pos) return [v, null];
    let head = null; for (const l of log) if (l.p.P.length / 3 === pos.count) head = l.p; const all = log.filter(l => l.p === head), E = all.filter(l => l.r < .168);
    for (const s of [-1, 1]) {                                           // mỗi bên chọn MỘT quả làm nét mắt nhắm: con ngươi ngoài cùng, hoặc lòng trắng nếu mắt nằm trên đốm lông đen
      const mine = E.filter(l => l.x * s > 0 && l.r > .05), dark = mine.some(l => l.dark) && !all.some(l => l.x * s > 0 && l.r >= .168 && l.dark), c2 = mine.filter(l => l.dark === dark).sort((a, b) => b.z - a.z)[0]; if (c2) c2.main = true;
    }
    for (const l of E) { l.o = pos.array.slice(l.at * 3, (l.at + l.n) * 3); delete l.p; }
    return [v, E.length ? { E, pos, mode: 0 } : null];
  }
  // mode 0 mở, 1 lim dim, 2 nhắm, 3 mắt cười
  function setEyes(Y, mode) {
    if (!Y || Y.mode === mode) return; Y.mode = mode; const a = Y.pos.array; if (Y.pos.clearUpdateRanges) Y.pos.clearUpdateRanges();
    for (const l of Y.E) {
      const o = l.o; let j = l.at * 3; if (Y.pos.addUpdateRange) Y.pos.addUpdateRange(j, l.n * 3);
      for (let i = 0; i < o.length; i += 3, j += 3) {
        const dx = o[i] - l.x, dy = o[i + 1] - l.y;
        if (mode < 2) { a[j] = o[i]; a[j + 1] = mode ? l.y + dy * .5 : o[i + 1]; a[j + 2] = o[i + 2]; }
        else if (!l.main) { a[j] = l.x; a[j + 1] = l.y; a[j + 2] = l.z - l.r; }                       // đốm sáng, lòng trắng thu vào trong đầu
        else { const u = dx / l.r; a[j] = l.x + dx * 1.2; a[j + 1] = l.y + dy * .24 + (mode === 3 ? l.r * (.5 - u * u * .95) : l.r * (u * u * .35 - .25)); a[j + 2] = o[i + 2] + .012; }
      }
    }
    Y.pos.needsUpdate = true;
  }

  // ---------- nghề: r, l = chỗ hai bàn tay (tính từ vai, z ra trước), hx hy = đầu cúi, quay; tr = góc nghiêng thêm của đồ nghề tay phải
  const W = { rx: 0, ry: 0, rz: 0, lx: 0, ly: 0, lz: 0, hx: 0, hy: 0, tx: 0, tz: 0 };
  const R = (x, y, z) => { W.rx = x; W.ry = y; W.rz = z; }, L = (x, y, z) => { W.lx = x; W.ly = y; W.lz = z; }, H = (x, y) => { W.hx = x; W.hy = y; }, X = (x, z) => { W.tx = x; W.tz = z; };
  const hit = (t, f) => { const u = (t * f) % 1; return u < .62 ? sin(u / .62 * PI / 2) : 1 - ((u - .62) / .16) ** 2 * (u < .78 ? 1 : 0) - (u < .78 ? 0 : 1); };   // giơ chậm, gõ nhanh: 0 chạm, 1 giơ cao
  const JOB = {
    khuay: t => { R(.24 + cos(t * 4.2) * .13, -.05, .62 + sin(t * 4.2) * .12); L(-.02, -.32, .62); H(.2, -.05); X(-.25 + sin(t * 4.2) * .2, cos(t * 4.2) * .22); },
    go: t => { const u = hit(t, 1.25); R(.3, -.3 + u * .3, .6); L(-.3, -.34, .6); H(.2 - u * .06, .06); X(1.3 - u * 1.25, 0); },
    dong: t => { const u = hit(t, .9); R(.32, -.3 + u * .34, .58); L(-.26, -.42, .55); H(.24 - u * .06, .04); X(0, 0); },
    van: t => { const u = sin(t * 2.6); R(.08, -.24 + u * .07, .64); L(-.02, -.3, .58); H(.2, .02); X(0, -1.5 - u * .28); },
    ve: t => { R(.06 + sin(t * 2.3) * .24, .06 + sin(t * 1.1) * .2, .66); L(-.02, -.42, .5); H(-.02 - sin(t * 1.1) * .06, -.1 + sin(t * 2.3) * .1); X(.75, .3); },
    viet: t => { R(.26 + sin(t * 7) * .05, -.16 + sin(t * 1.3) * .05, .62); L(-.2, -.3, .6); H(.24, .02 + sin(t * 1.4) * .06); X(.35, .4 + sin(t * 7) * .1); },
    dan: t => { const u = sin(t * 5); R(.26, -.24 + u * .05, .62); L(-.26, -.24 - u * .05, .62); H(.22, sin(t * .8) * .06); X(.45 + u * .12, .75 + u * .16); },
    lau: t => { R(.26 + cos(t * 5.5) * .09, -.06 + sin(t * 5.5) * .09, .66); L(-.22, -.22, .64); H(.18, .1); X(0, sin(t * 5.5) * .15); },
    phui: t => { R(.3 + sin(t * 8) * .14, .02 + sin(t * 1.2) * .04, .66); L(-.22, -.28, .62); H(.2, .04); X(-.3, sin(t * 8) * .3); },
    rac: t => { const u = (t * .55) % 1, k = u < .45 ? 0 : u < .6 ? (u - .45) / .15 : 1 - (u - .6) / .4; R(.16 - k * .34, -.42 + k * .52, .5 + k * .16); L(-.04, -.38, .55); H(.12 - k * .1, -.12 * k); X(-k * .5, -k * .3); },
    nhip: t => { const u = t * 3.4; R(-.16 + sin(u) * .22, .1 + abs(cos(u)) * .26, .58); L(.16 - sin(u) * .22, .06 + abs(cos(u)) * .24, .58); H(-.04 + abs(cos(u)) * .08, sin(u * .5) * .16); X(1.05, .1 + sin(u) * .3); },
    chi: t => { const u = sin(t * 1.5); R(-.24, .22 + u * .2, .6); L(.03, -.55, .25); H(-.03 - u * .05, -.22); X(.85 - u * .25, .3); },
    chuong: t => { R(-.3, .32 + sin(t * 1.2) * .06, .5); L(.05, -.62, .12); H(0, -.1 + sin(t * 1.2) * .1); X(0, sin(t * 11) * .5); },
    co: t => { const u = sin(t * 2.6); R(-.3 + u * .22, .4, .46); L(.05, -.62, .12); H(-.04, sin(t * .9) * .35); X(.1, -u * .55); },
    nhin: t => { R(.16, .2, .62); L(.05, -.62, .1); H(-.04, sin(t * .7) * .4); },
    doc: t => { const u = (t * .22) % 1; R(u > .9 ? .3 : .16, -.22, .62); L(-.16, -.22, .62); H(.22, sin(t * 1.6) * .13); },
    tuoi: t => { const u = .5 + .5 * sin(t * 1.4); R(.02 + sin(t * .7) * .16, -.12 + u * .1, .66); L(.05, -.62, .1); H(.2, -.12); X(.15 + u * .5, 0); },
    xuc: t => { const u = .5 + .5 * sin(t * 2.2); R(-.12 + .16 * u, .02 + abs(cos(t * 2.2)) * .2, .66); L(.02, -.42, .5); H(.14, -.12 + u * .1); X(-.75 - u * .25, .25); },
  };
  // đồ nghề: r(p) vẽ quanh bàn tay phải (trục đứng luôn thẳng), f(p) vẽ trước bụng, h(p) vẽ trên đầu
  const WOOD = '#c98a4b', STEEL = '#d5deea', INK = '#2b2140', PAPER = '#fffdf4';
  const board = (p, c, paint) => p.at(.2, 1.0, .9, 0, q => { q.box(0, 0, 0, .56, .66, .06, c, { rx: -.75 }); q.box(0, .035, .035, .46, .54, .05, PAPER, { rx: -.75, flat: 1 }); if (paint) paint(q); });
  const TOOL = {
    phoi: { r: p => { p.cyl(0, -.12, 0, .045, .34, '#ff7fa5', { seg: 6 }); for (let i = 0; i < 4; i++) p.ring(0, -.34, 0, .16, .022, STEEL, { seg: 10, ry: i * PI / 4 }); }, f: p => { p.cyl(.08, .72, .84, .22, .34, '#5fc9f3', { r2: .4, seg: 14 }); p.cyl(.08, 1.02, .84, .41, .06, '#ffffff', { seg: 14 }); p.cyl(.08, 1.05, .84, .36, .05, '#ffe9ae', { seg: 14, flat: 1 }); } },
    bua: { r: p => { p.cyl(0, -.12, .04, .05, .62, WOOD, { seg: 6 }); p.box(0, .46, .06, .2, .22, .5, '#8b98ac'); p.box(0, .48, .32, .24, .18, .1, '#5b6478'); }, f: p => { p.box(-.06, .78, .92, .5, .3, .42, '#ffcb45'); p.box(-.1, 1.08, 1, .13, .16, .13, '#ff8a3d'); } },
    cole: { r: p => { p.box(0, -.16, .18, .11, .5, .08, '#ff6f61'); p.raw(new p.T.TorusGeometry(.16, .065, 6, 10, 4.4).rotateZ(-.65), 0, .5, .18, 1, 1, 1, STEEL, { flat: 1 }); }, f: p => { p.cyl(.16, 1.14, .6, .3, .14, '#ffcb45', { rx: PI / 2, seg: 8 }); p.cyl(.16, 1.14, .72, .13, .12, '#5b6478', { rx: PI / 2, seg: 6 }); } },
    co: { r: p => { p.cyl(0, -.3, 0, .045, .85, '#ffd23f', { seg: 6 }); p.cyl(0, .54, 0, .06, .1, STEEL, { seg: 7 }); p.ball(0, .72, 0, .1, '#ff5d6c', { seg: 7, sy: 1.5 }); } },
    but: { r: p => { p.cyl(0, -.2, 0, .045, .5, '#ffb03a', { seg: 6 }); p.cone(0, -.2, 0, .045, .12, INK, { seg: 6, rx: PI }); p.cyl(0, .3, 0, .05, .08, '#ff8fab', { seg: 6 }); }, f: p => board(p, '#a86f42', q => { for (let i = 0; i < 3; i++) q.box(0, .16 + i * .1, .02 - i * .1, .32 - (i % 2) * .1, .035, .06, '#7a8ff0', { rx: -.75, flat: 1 }); }) },
    bang: { r: p => { p.cyl(0, -.2, 0, .045, .5, '#e8edf5', { seg: 6 }); p.ball(0, -.2, 0, .06, '#ff8a3d', { seg: 6 }); }, f: p => board(p, '#3b4c92', q => { q.box(0, .06, .02, .42, .46, .05, '#7ae0ff', { rx: -.75, flat: 1 }); q.ball(-.05, .28, -.02, .1, '#ffd23f', { seg: 8 }); q.ball(.13, .4, -.12, .05, '#ff8a3d', { seg: 6 }); }) },
    len: { r: p => { p.cyl(0, -.2, 0, .03, .58, WOOD, { seg: 5 }); p.ball(0, .4, 0, .065, '#ff7aa2', { seg: 6 }); }, f: p => { p.box(0, .82, .74, .5, .4, .06, '#5fc9f3', { rx: -.12 }); p.box(0, .92, .75, .5, .09, .07, '#ffffff', { rx: -.12, flat: 1 }); p.box(0, 1.08, .73, .5, .09, .07, '#ffd23f', { rx: -.12, flat: 1 }); p.cyl(.1, 1.06, .78, .03, .58, WOOD, { seg: 5, rz: -.75, rx: .4 }); p.ball(.51, 1.43, .95, .065, '#5fc9f3', { seg: 6 }); } },
    tao: { r: p => p.soft(0, -.12, .02, .34, .24, .12, '#fff0a8', { b: .05 }), f: p => { p.ball(.12, 1.22, .84, .27, '#f2384f', { seg: 11, sy: .92 }); p.cyl(.12, 1.44, .84, .025, .14, '#7a5236', { seg: 5 }); p.ball(.21, 1.53, .84, .09, '#57b84a', { seg: 6, sy: .4 }); } },
    xuong: { r: p => { p.cyl(0, -.1, 0, .05, .42, WOOD, { seg: 6 }); p.box(0, -.18, 0, .24, .09, .13, '#ff8a3d'); p.box(0, -.34, 0, .22, .17, .1, '#fff0c4'); }, f: p => { p.cyl(-.12, 1.02, .84, .075, .55, '#fff6df', { seg: 7, rz: -PI / 2 }); for (const e of [-.14, .44]) for (const s of [-1, 1]) p.ball(e, 1.02 + s * .09, .84, .12, '#fff6df', { seg: 7 }); } },
    hat: { r: p => { for (const [x, y, z, c] of [[0, -.24, .1, '#ffd23f'], [.12, -.34, .04, '#ff9f43'], [-.1, -.38, .1, '#ffd23f'], [.02, -.5, .16, '#ff9f43']]) p.ball(x, y, z, .06, c, { seg: 5 }); }, f: p => { p.cyl(.24, .84, .66, .2, .34, '#ff9f43', { r2: .27, seg: 10 }); p.cyl(.24, 1.14, .66, .24, .05, '#ffe08a', { seg: 10, flat: 1 }); } },
    dua: { r: p => { p.cyl(0, -.1, 0, .03, .85, '#ffffff', { seg: 5 }); p.ball(0, -.12, 0, .075, '#e8407f', { seg: 7 }); p.ball(0, .76, 0, .05, '#ffcf40', { seg: 6 }); } },
    gay: { r: p => { p.cyl(0, -.2, 0, .04, 1.15, WOOD, { seg: 6 }); p.ball(0, .96, 0, .09, '#ff4d5e', { seg: 7 }); } },
    chuong: { r: p => { p.cyl(0, -.06, 0, .05, .3, WOOD, { seg: 6 }); p.cyl(0, -.38, 0, .25, .34, '#ffcf3f', { r2: .11, seg: 12 }); p.cyl(0, -.41, 0, .28, .06, '#f0ae1c', { seg: 12 }); p.ball(0, -.43, 0, .08, '#8a5a34', { seg: 6 }); } },
    phat: { r: p => { p.cyl(0, -.25, 0, .035, 1.2, '#fffaf0', { seg: 6 }); p.box(-.32, .48, 0, .6, .22, .04, '#f4574f', { flat: 1 }); p.box(-.32, .7, 0, .6, .22, .04, '#ffd23f', { flat: 1 }); } },
    ong: { h: p => { p.cyl(-.22, .61, .7, .13, .4, '#8a5a34', { rx: PI / 2 + .12, seg: 10 }); p.cyl(-.22, .56, 1.08, .16, .34, '#b9774a', { rx: PI / 2 + .12, seg: 10 }); for (const [z, y, r] of [[.7, .61, .15], [1.06, .565, .18], [1.4, .52, .185]]) p.cyl(-.22, y, z, r, .06, '#ffd23f', { rx: PI / 2 + .12, seg: 10 }); p.cyl(-.22, .513, 1.45, .135, .025, '#8fdcff', { rx: PI / 2 + .12, seg: 10, flat: 1 }); } },
    sach: { f: p => p.at(0, 1.1, .93, 0, q => { for (const s of [-1, 1]) { q.box(s * .2, 0, .02, .42, .5, .05, '#ff7a6b', { rx: -.7, rz: s * .1 }); q.box(s * .19, .04, .04, .36, .44, .06, PAPER, { rx: -.7, rz: s * .1, flat: 1 }); } }) },
    bando: { f: p => p.at(0, 1.06, .92, 0, q => { q.box(0, 0, 0, .8, .58, .04, '#f3dc9a', { rx: -.65, flat: 1 }); q.box(-.18, .12, .02, .24, .2, .05, '#8fd676', { rx: -.65, flat: 1 }); q.box(.17, .22, -.05, .22, .22, .05, '#6fc8ee', { rx: -.65, flat: 1 }); for (let i = 0; i < 4; i++) q.ball(-.22 + i * .15, .32 - i * .06, -.13 + i * .05, .03, '#ee4b40', { seg: 5 }); }) },
    binh: { r: p => { p.cyl(0, -.5, .06, .24, .36, '#3fb4f0', { seg: 12, r2: .21 }); p.ring(0, -.12, .06, .17, .035, '#2f8fc4', { seg: 12, ry: PI / 2 }); p.cyl(0, -.4, .24, .055, .5, '#3fb4f0', { seg: 7, rx: .95 }); p.cyl(0, -.12, .62, .06, .1, '#ffd23f', { seg: 9, r2: .13, rx: .95 }); } },
    muc: { r: p => { p.cyl(0, -.42, 0, .05, .62, '#3f6fd8', { seg: 6 }); p.ball(0, -.5, 0, .19, '#8fa0b8', { seg: 9, sy: .7 }); p.ball(0, -.6, 0, .18, '#ff6f9c', { seg: 9 }); } },
    dau: { r: p => { p.cyl(0, -.1, 0, .07, .26, WOOD, { seg: 7 }); p.ball(0, .2, 0, .11, WOOD, { seg: 7 }); p.box(0, -.22, 0, .28, .13, .24, '#ee4350'); }, f: p => { p.box(-.02, .82, .8, .66, .06, .5, '#a86a35'); p.box(-.02, .88, .8, .54, .035, .4, PAPER, { flat: 1 }); p.box(.14, .905, .9, .1, .02, .1, '#ee4350', { flat: 1 }); } },
    voi: { r: p => { p.cyl(0, -.06, .1, .1, .4, '#e8392f', { rx: PI / 2 - .2, seg: 9 }); p.cyl(0, .0, .46, .09, .2, '#ffc93d', { rx: PI / 2 - .2, r2: .14, seg: 9 }); p.cyl(0, .036, .65, .1, .025, '#5b4a34', { rx: PI / 2 - .2, seg: 9, flat: 1 }); p.cyl(0, -.5, -.04, .07, .5, '#fff3df', { seg: 7 }); } },
  };
  // ai làm gì: [động tác, đồ nghề, các hình cảm xúc]
  const WHO = {
    naqua: ['rac', 'hat', 'ca', 'tim'], nart: ['ve', 'co', 'hoa', 'sao'], nbakery: ['khuay', 'phoi', 'banh', 'tim'], nbeach: ['co', 'phat', 'ca', 'sao'], nbuild: ['go', 'bua', 'sao', 'banh'], ncamp: ['doc', 'bando', 'hoa', 'nhac'],
    nfarm: ['tuoi', 'binh', 'tao', 'hoa'], nfire: ['co', 'voi', 'tim', 'sao'], ngarage: ['van', 'cole', 'sao', 'banh'], nhome: ['dan', 'len', 'tim', 'banh'], nhospital: ['viet', 'but', 'tim', 'hoa'], nicecream: ['xuc', 'muc', 'kem', 'tim'],
    nlibrary: ['doc', 'sach', 'tim', 'hoa'], nmarket: ['lau', 'tao', 'tao', 'tim'], nmuseum: ['phui', 'xuong', 'sao', 'tim'], nmusic: ['nhip', 'dua', 'nhac', 'tim'], npark: ['rac', 'hat', 'hoa', 'nhac'], thitruong: ['viet', 'but', 'tim', 'sao'],
    nport: ['nhin', 'ong', 'ca', 'nhac'], npost: ['dong', 'dau', 'tim', 'sao'], nrobot: ['van', 'cole', 'nhac', 'sao'], nschool: ['chi', 'gay', 'sao', 'tim'], nspace: ['viet', 'bang', 'sao', 'banh'], ntrain: ['chuong', 'chuong', 'nhac', 'tim'], nzoo: ['rac', 'hat', 'tim', 'nhac'],
  };
  const KIT = { khuay: 'phoi', go: 'bua', van: 'cole', ve: 'co', viet: 'but', dan: 'len', lau: 'tao', phui: 'xuong', dong: 'dau', rac: 'hat', nhip: 'dua', chi: 'gay', chuong: 'chuong', co: 'phat', nhin: 'ong', doc: 'sach', tuoi: 'binh', xuc: 'muc' };
  const jobOf = d => (d && (WHO[d.id] || (JOB[d.viec] ? [d.viec, KIT[d.viec], 'tim', 'sao'] : d.look && d.look.hat === 'chef' ? ['khuay', 'phoi', 'banh', 'tim'] : d.look && d.look.hat === 'hard' ? ['go', 'bua', 'sao', 'tim'] : null))) || null;
  const geos = {}, geo = (n, k) => geos[n + k] || (geos[n + k] = (() => { const p = new C.Paint(); TOOL[n][k](p); return p.mesh().children[0].geometry; })());
  let qa = null, ea = null;                                               // góc riêng của đồ nghề, dùng chung một chỗ nhớ
  function giveTools(v, S, j) {
    S.job = j ? JOB[j[0]] : null; if (!j) return; const T = window.THREE, t = TOOL[j[1]], add = (k, to) => { if (!t[k]) return null; const m = new T.Mesh(geo(j[1], k), C.mat()); m.visible = false; to.add(m); return m; };
    S.tr = add('r', v.J.armR); if (S.tr) { S.tr.position.y = -.7; if (!qa) { qa = new T.Quaternion(); ea = new T.Euler(0, 0, 0, 'ZYX'); } } S.tf = add('f', v.g); S.th = add('h', v.J.head);
  }

  // ---------- dáng mới. Mọi góc đều chạy mềm về đích, nên đổi từ đứng sang đi, sang vẫy không bị giật
  const f0 = C.villager;
  C.villager = look => {
    const [v, Y] = eyesOf(look, () => f0(look)), J = v.J, g = v.g, S = (v.nv = { t: -99, seed: Math.random() * 60, nb: 0, joy: 0, hop: 0, w: 0, wk: 0, near: false, work: false, alt: false, far: false, job: null, tr: null, tf: null, th: null, eyes: Y });
    const A = { lx: 0, lz: .18, rx: 0, rz: -.18, hx: 0, hy: 0, hz: 0 }, D = { x: 0, z: 0 };
    const aim = (x, y, z) => { const n = hyp(x, y, z) || 1; D.z = Math.asin(x / n); D.x = Math.atan2(-z, -y); };        // tay chỉ về hướng (x, y, z)
    v.pose = (anim, t) => {
      let dt = t - S.t; S.t = t; const snap = !(dt >= 0 && dt < .3); if (snap) dt = 9; const k = 1 - Math.exp(-dt * 13), ks = 1 - Math.exp(-dt * 4.5), s0 = S.seed, tt = t + s0, now = C.now || 0;
      if (S.joy > now && anim !== 'walk') anim = 'cheer';
      const walk = anim === 'walk', ch = anim === 'cheer', talk = anim === 'talk'; let wave = anim === 'wave';
      const work = !!S.job && S.work && (anim === 'idle' || (wave && S.alt && tt % 9 > 2.8)); if (work) wave = false;
      S.wk += ((walk ? 1 : 0) - S.wk) * k; S.w += ((work ? 1 : 0) - S.w) * (1 - Math.exp(-dt * 7)); if (ch && S.hop < .02) S.h0 = t; S.hop += ((ch ? 1 : 0) - S.hop) * k;
      const ph = t * 8, s = sin(ph), wk = S.wk, hop = abs(sin((t - (S.h0 || 0)) * 5.6)) * S.hop, sq = S.hop * Math.max(0, 1 - hop / S.hop / .3 || 0), br = sin(t * 2.1 + s0);
      // thở, nhún khi chạm đất
      const by = 1 + br * .016 - sq * .1 + hop * .03, bx = 1 - br * .006 + sq * .05; J.body.scale.set(bx, by, bx); J.body.rotation.z = s * .035 * wk; J.body.rotation.y = -s * .07 * wk;
      // chân bước, nhấc nhẹ; tung chân khi nhảy
      J.legL.rotation.x = s * .55 * wk; J.legR.rotation.x = -s * .55 * wk; J.legL.rotation.z = hop * .28; J.legR.rotation.z = -hop * .28; const c = cos(ph); J.legL.position.y = .55 + Math.max(0, -c) * .05 * wk; J.legR.position.y = .55 + Math.max(0, c) * .05 * wk;
      // tay
      let lx, lz, rx, rz, hx = 0, hy = 0, hz = sin(t * 1.3 + s0) * .045;
      if (ch) { aim(.62, .8 + sin(t * 11) * .1, .3); lx = D.x; lz = D.z; aim(-.62, .8 - sin(t * 11) * .1, .3); rx = D.x; rz = D.z; hx = -.12; hz += sin(t * 5.6) * .08; }
      else if (work) { S.job(tt); aim(W.lx, W.ly, W.lz); lx = D.x; lz = D.z; aim(W.rx, W.ry, W.rz); rx = D.x; rz = D.z; hx = W.hx; hy = W.hy; }
      else {
        lx = -s * .5 * wk + sin(t * 1.1 + s0) * .04; rx = s * .5 * wk + sin(t * 1.1 + s0 + 2) * .04; lz = .18 + br * .025 + abs(s) * .08 * wk; rz = -lz;
        if (wave) { aim(.66 + sin(t * 7) * .24, .72, .55); lx = D.x; lz = D.z; hz += .1; } else if (talk) { aim(.42 + sin(t * 3.1) * .1, -.2 + sin(t * 4.3) * .16, .62); lx = D.x; lz = D.z; if (sin(t * 1.7) > .2) { aim(-.42, -.25 + sin(t * 4.7) * .14, .6); rx = D.x; rz = D.z; } }
        // nghiêng đầu tò mò, ngó quanh
        const q = Math.floor(tt / 3.9), h = hash(q); if (!walk) { hz += h < .3 ? .17 : h > .7 ? -.17 : 0; if (!S.near && !talk && !wave) hy = (hash(q + 9.5) - .5) * 1; if (S.near) hx = .07; } if (talk) hx = sin(t * 9) * .05 + .03; if (walk) { hz = s * .04; hx = .03; }
      }
      A.lx += (lx - A.lx) * k; A.lz += (lz - A.lz) * k; A.rx += (rx - A.rx) * k; A.rz += (rz - A.rz) * k; A.hx += (hx - A.hx) * ks * (work || talk ? 1.5 : 1) / (snap ? 1.5 : 1); A.hy += (hy - A.hy) * ks; A.hz += (hz - A.hz) * ks;
      J.armL.rotation.x = A.lx; J.armL.rotation.z = A.lz; J.armR.rotation.x = A.rx; J.armR.rotation.z = A.rz; J.armL.position.y = J.armR.position.y = 1.42 * by; J.head.position.y = 1.5 * by; J.head.rotation.x = A.hx; J.head.rotation.y = A.hy; J.head.rotation.z = A.hz;
      g.position.y = hop * .46 + abs(c) * .07 * wk;
      // đồ nghề hiện dần
      if (S.job) { const on = S.w > .04, z = Math.max(.01, S.w); if (S.tr) { S.tr.visible = on; if (on) { S.tr.scale.setScalar(z); ea.set(W.tx * z, 0, W.tz * z); qa.setFromEuler(ea); S.tr.quaternion.copy(J.armR.quaternion).invert().multiply(qa); } } if (S.tf) { S.tf.visible = on; if (on) S.tf.scale.setScalar(z); } if (S.th) { S.th.visible = on; if (on) S.th.scale.setScalar(z); } }
      // mắt
      if (Y) {
        if (ch) setEyes(Y, 3); else if (S.far) setEyes(Y, 0);
        else { const u = t - S.nb; if (u > 6 || u < -8) S.nb = t + rnd(.3, 3); setEyes(Y, u < 0 ? 0 : u < .05 ? 1 : u < .15 ? 2 : u < .2 ? 1 : 0); if (u >= .2 && u <= 6) S.nb = t + (Math.random() < .22 ? .16 : rnd(1.8, 4.8)); }
      }
    };
    return v;
  };

  // ---------- bong bóng cảm xúc: một tấm ảnh nhỏ tự vẽ, tối đa hai bong bóng cùng lúc
  const PIC = ['tim', 'nhac', 'banh', 'sao', 'hoa', 'kem', 'ca', 'tao'], CS = 160;
  function draw(x, k) {
    x.lineWidth = 7; x.strokeStyle = INK; x.lineJoin = x.lineCap = 'round'; const fs = c => { x.fillStyle = c; x.fill(); x.stroke(); }, dot = (a, b, r, c, no) => { x.beginPath(); x.arc(a, b, r, 0, 7); x.fillStyle = c; x.fill(); if (!no) x.stroke(); };
    x.save(); x.lineWidth = 6; dot(20, 146, 7, '#fffdf6'); dot(37, 128, 11, '#fffdf6'); dot(84, 72, 62, '#fffdf6'); x.restore(); x.save(); x.translate(84, 72); x.lineWidth = 5.5;
    if (k === 'tim') { x.beginPath(); x.moveTo(0, 36); x.bezierCurveTo(-62, -4, -34, -46, 0, -18); x.bezierCurveTo(34, -46, 62, -4, 0, 36); fs('#ff5d7a'); dot(-18, -13, 6, '#ffd0da', 1); }
    if (k === 'nhac') { x.beginPath(); x.moveTo(-15, 22); x.lineTo(-15, -28); x.lineTo(26, -36); x.lineTo(26, 14); x.lineWidth = 9; x.stroke(); x.lineWidth = 13; x.beginPath(); x.moveTo(-15, -24); x.lineTo(26, -32); x.stroke(); x.lineWidth = 5.5; for (const [a, b] of [[-26, 24], [15, 16]]) { x.beginPath(); x.ellipse(a, b, 15, 11, -.35, 0, 7); fs('#8f6ae0'); } }
    if (k === 'banh') { x.beginPath(); x.moveTo(-28, 4); x.lineTo(-20, 38); x.lineTo(20, 38); x.lineTo(28, 4); x.closePath(); fs('#ffb35c'); x.lineWidth = 4; for (const a of [-9, 9]) { x.beginPath(); x.moveTo(a * 1.2, 10); x.lineTo(a, 34); x.stroke(); } x.lineWidth = 5.5; x.beginPath(); x.moveTo(-34, 4); x.bezierCurveTo(-44, -18, -20, -20, -20, -20); x.bezierCurveTo(-14, -42, 14, -42, 20, -20); x.bezierCurveTo(44, -18, 34, 4, 34, 4); x.closePath(); fs('#ff9cc4'); dot(0, -37, 9, '#f2384f'); }
    if (k === 'sao') { x.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 19 : 42, a = i * PI / 5 - PI / 2; x.lineTo(cos(a) * r, sin(a) * r + 2); } x.closePath(); fs('#ffd23f'); dot(-8, 0, 4, INK, 1); dot(8, 0, 4, INK, 1); x.beginPath(); x.arc(0, 6, 8, .3, PI - .3); x.lineWidth = 4; x.stroke(); }
    if (k === 'hoa') { for (let i = 0; i < 6; i++) dot(cos(i * PI / 3) * 23, sin(i * PI / 3) * 23, 15, i % 2 ? '#ff9ec4' : '#ff7aa2'); dot(0, 0, 14, '#ffd23f'); }
    if (k === 'kem') { x.beginPath(); x.moveTo(-20, 0); x.lineTo(0, 44); x.lineTo(20, 0); x.closePath(); fs('#e8ae5f'); dot(-12, -10, 17, '#ffe08a'); dot(12, -10, 17, '#a8e6cf'); dot(0, -27, 16, '#ff8fb0'); }
    if (k === 'ca') { x.beginPath(); x.moveTo(18, 0); x.lineTo(42, -20); x.lineTo(42, 20); x.closePath(); fs('#ff9f43'); x.beginPath(); x.ellipse(-6, 0, 32, 22, 0, 0, 7); fs('#ffb84d'); dot(-22, -5, 5, INK, 1); x.beginPath(); x.arc(-2, 0, 13, -1, 1); x.lineWidth = 4; x.stroke(); }
    if (k === 'tao') { x.beginPath(); x.moveTo(0, -14); x.bezierCurveTo(-46, -36, -46, 34, -12, 38); x.quadraticCurveTo(0, 32, 12, 38); x.bezierCurveTo(46, 34, 46, -36, 0, -14); fs('#f2384f'); x.beginPath(); x.moveTo(0, -14); x.lineTo(3, -34); x.stroke(); x.beginPath(); x.ellipse(16, -32, 13, 7, -.4, 0, 7); fs('#63c95a'); }
    x.restore();
  }
  const B = []; let right = null, met = new Set(), quietTill = 0;
  function bubbles() {
    const T = window.THREE, cv = document.createElement('canvas'); cv.width = CS * 4; cv.height = CS * 2; const x = cv.getContext('2d'); PIC.forEach((k, i) => { x.save(); x.translate((i % 4) * CS, (i >> 2) * CS); draw(x, k); x.restore(); });
    const tex = new T.CanvasTexture(cv); tex.colorSpace = T.SRGBColorSpace; const mat = new T.MeshBasicMaterial({ map: tex, transparent: true, alphaTest: .02, depthWrite: false, fog: false });
    for (let i = 0; i < 2; i++) { const m = new T.Mesh(new T.PlaneGeometry(1, 1).translate(.5, .5, 0), mat); m.visible = false; m.renderOrder = 5; m.frustumCulled = false; C.scene.add(m); B.push({ m, n: null, t0: 0, end: 0 }); } right = new T.Vector3();
  }
  const topOf = n => { const S = n.v.nv; if (S.top == null) { const g = n.v.J.head.children[0].geometry; g.computeBoundingBox(); S.top = Math.min(2.9, 1.5 + g.boundingBox.max.y) * n.v.g.scale.y; } return S.top; };
  function bubble(n, k, ms = 3400) {
    if (!B.length || !n || !n.v || !n.v.nv) return false; const b = B.find(b => b.n === n) || B.find(b => !b.n) || B[0], i = Math.max(0, PIC.indexOf(k)), u = b.m.geometry.attributes.uv, x0 = (i % 4) / 4, y1 = 1 - (i >> 2) / 2;
    u.setXY(0, x0, y1); u.setXY(1, x0 + .25, y1); u.setXY(2, x0, y1 - .5); u.setXY(3, x0 + .25, y1 - .5); u.needsUpdate = true; b.n = n; b.pic = PIC[i]; b.t0 = C.now || 0; b.end = b.t0 + ms / 1000; return true;
  }
  const clearB = () => { for (const b of B) { b.n = null; b.m.visible = false; } };
  const who = n => (typeof n === 'string' ? C.who(n) : n);
  C.nv = { vui(n, s = 1.5, pic) { n = who(n); if (!n || !n.v || !n.v.nv) return false; n.v.nv.joy = (C.now || 0) + s; if (pic) bubble(n, pic); return true; }, bong: (n, pic, ms) => bubble(who(n), pic, ms), hinh: PIC, get gap() { return met; }, dang: () => B.filter(b => b.n).map(b => [b.n.id, b.pic]) };

  const calm = () => { clearB(); for (const n of C.W.npcs) { const S = n.v && n.v.nv; if (S) { S.joy = 0; S.work = false; S.w = 0; for (const o of [S.tr, S.tf, S.th]) if (o) o.visible = false; } } };
  C.sys({
    id: 'nhanvat', lines: () => [],
    init() {
      bubbles();
      document.addEventListener('city:done', () => {                     // xong việc: các bạn đứng gần cùng nhảy mừng
        if (!C.on || C.in) return; const P = C.player; let best = null, bd = 14; for (const n of C.W.npcs) { const d = hyp(n.x - P.x, n.z - P.z); if (d < 14 && n.v.nv && !n.hidden) { n.v.nv.joy = C.now + 1.8; if (d < bd) { bd = d; best = n; } } } if (best) { met.add(best.id); bubble(best, 'tim'); }
      });
    },
    open() { met.clear(); clearB(); quietTill = (C.now || 0) + 1.2; }, close() { calm(); },
    tick(now) {
      const P = C.player, cam = C.cam.position, off = !!C.in, busy = !!C.busy; let hi = null, hd = 6.2;
      for (const n of C.W.npcs) {
        const S = n.v && n.v.nv; if (!S) continue; if (S.job === null && !S.set) { S.set = true; giveTools(n.v, S, S.who = jobOf(n.def)); }
        const d = hyp(n.x - P.x, n.z - P.z), dc = hyp(n.x - cam.x, n.z - cam.z); S.far = dc > 36; S.near = d < 6; S.alt = d > 7;
        S.work = !off && !n.hidden && dc < 38 && d > 4.6 && !(busy && d < 26) && !n.lead && !n.to;
        if (!off && !busy && d < hd && n.g.visible && !n.hidden && !met.has(n.id)) { hd = d; hi = n; }
      }
      if (off || busy) { if (B.length && (B[0].n || B[1].n)) clearB(); return; }
      if (hi && now > quietTill && !P.car) { met.add(hi.id); quietTill = now + 1.2; const w = hi.v.nv.who; hi.v.nv.joy = now + 1.15; bubble(hi, w ? w[2 + (Math.random() < .35 ? 1 : 0)] : 'tim'); if (!G.isSpeaking || !G.isSpeaking()) G.sfx('pop'); }
      right.set(1, 0, 0).applyQuaternion(C.cam.quaternion);
      for (const b of B) {
        if (!b.n) continue; const u = now - b.t0, left = b.end - now, n = b.n; if (left <= 0 || !n.g.visible || n.hidden) { b.n = null; b.m.visible = false; continue; }
        const a = Math.min(1, u / .42), z = 2.1 * (left < .22 ? left / .22 : a < 1 ? 1 + 2.2 * (a - 1) ** 3 + 1.2 * (a - 1) ** 2 : 1); b.m.visible = z > .02; b.m.scale.setScalar(Math.max(.01, z)); b.m.quaternion.copy(C.cam.quaternion);
        b.m.position.set(n.x + right.x * .72, .14 + topOf(n) - .55 + sin(now * 2.4) * .06, n.z + right.z * .72);
      }
    },
  });
})();


// ===== Hệ thống: sổ nhật ký phiêu lưu. Quyển sách lớn ở quảng trường mở ra: mỗi truyện nhiều chặng là một con đường vẽ tay, trang cuối là việc hôm nay =====
// Truyện tự lấy từ C.missions (nhiệm vụ nối nhau bằng after), không phải khai thêm gì. Sổ chỉ là trang DOM phủ lên, lúc mở thì cảnh 3D ngừng vẽ.
// Phần khác dùng: C.nhatky = { stories(), today(), goal, guide(id), clear() }. Lưu city_nhatky { day, toys: [id trò đã chơi hôm nay] }, mỗi bé một ngăn.
(function () {
  const G = window.G, C = G.CITY, W = C.W, P = C.player, L = G.learn, EN = C.EN, PI = Math.PI, KEY = 'city_nhatky', INK = '#2b2140';
  const V = { open: 'Nhật ký của con đây!', go: 'Con đi theo chấm vàng nhé.' }, E = { open: EN('Your adventure book!'), go: EN('Follow the gold dots!') };
  const isObj = o => !!o && typeof o === 'object' && !Array.isArray(o), obj = o => (isObj(o) ? o : {});
  const saved = () => { const b = obj(G.LS.get('city', {})); return { last: obj(b.last), best: obj(b.best) }; };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`), pic = s => (/^\s*<svg/.test(s || '') ? s : esc(s || '⭐'));
  const starsOf = (b, id) => Math.min(3, Math.max(0, ...[1, 2, 3].map(l => +b.best[id + l] || 0)));

  // ---------- truyện: các nhiệm vụ nối nhau bằng after gộp thành một nhóm, xếp theo thứ tự chặng
  function stories() {
    const b = saved(), mine = C.missions.filter(d => d.kid === G.KID || d.kid === 'both'), by = new Map(mine.map(d => [d.id, d])), pre = d => [].concat(d.after || []).filter(a => by.has(a) && a !== d.id), up = new Map(mine.map(d => [d.id, d.id]));
    const root = i => { while (up.get(i) !== i) i = up.get(i); return i; };
    mine.forEach(d => pre(d).forEach(a => up.set(root(d.id), root(a))));
    const depth = (d, seen = []) => (seen.includes(d.id) ? 0 : Math.max(0, ...pre(d).map(a => 1 + depth(by.get(a), [...seen, d.id])))), out = new Map();
    for (const d of mine) { const r = root(d.id); out.has(r) || out.set(r, []); out.get(r).push(d); }
    return [...out.values()].filter(l => l.length > 1).map(l => {
      const ch = l.map((d, i) => ({ d, k: depth(d), i })).sort((a, z) => a.k - z.k || a.i - z.i).map(({ d }) => ({ id: d.id, icon: d.icon, title: d.title, giver: d.giver, done: !!b.last[d.id], open: [].concat(d.after || []).every(a => b.last[a]), stars: starsOf(b, d.id) }));
      const nh = {}; ch.forEach(c => { nh[c.icon] = (nh[c.icon] || 0) + 1; }); ch.forEach((c, i) => { const n = i && nh[c.icon] > 2 && C.who(c.giver), b = n && C.blocks[n.def.block]; if (b && b.icon) c.icon = b.icon; });     // các chặng cùng một hình thì lấy hình nơi tới cho bé phân biệt
      const next = ch.find(c => !c.done && c.open && C.who(c.giver)) || null; return { id: ch[0].id, icon: ch[0].icon, title: ch[0].title, chapters: ch, next, done: ch.every(c => c.done) };
    });
  }
  // ---------- việc và trò đã làm hôm nay
  const note = () => { const o = obj(G.LS.get(KEY, {})); return o.day === L.today() && Array.isArray(o.toys) ? o.toys.filter(t => typeof t === 'string' && C.toys[t]) : []; };
  function today() {
    const b = saved(), day = L.today(), ids = Object.keys(b.last).filter(k => b.last[k] === day), all = new Map(); if (ids.length) { jobs0().forEach(d => all.set(d.id, d)); C.missions.forEach(d => all.set(d.id, d)); }
    return { jobs: ids.filter(i => all.has(i)).map(i => ({ id: i, icon: all.get(i).icon, title: all.get(i).title, stars: starsOf(b, i) })), toys: note().map(t => ({ id: t, icon: C.toys[t].icon })) };
  }

  // ---------- dẫn tới người giao chặng tiếp theo: tới nơi thì người đó giao đúng chặng này
  let goal = null; const jobs0 = C.jobs; C.jobs = () => { const l = jobs0(); return goal && l.some(d => d.id === goal.id) ? l.filter(d => d.giver !== goal.giver || d.id === goal.id) : l; };
  const point = () => { const n = goal && C.who(goal.giver); if (!n || C.busy) return; n.bang = true; if (!n.mk) n.mk = C.label('<div class="CT-bang">!</div>', () => ({ x: n.x, y: 4, z: n.z }), { far: 130, min: .5 }); C.trailTo(n); };
  const guide = id => { const d = C.missions.find(x => x.id === id), n = d && C.who(d.giver); if (!n) return false; goal = { id, giver: d.giver }; if (!C.busy) { C.offers(); point(); } return true; };
  const clear = () => { goal = null; };
  // bỏ dở việc khác (nút nhà, "để sau") thì khung chỉ sang bạn gần nhất: đang dẫn chặng thì chỉ lại đúng chặng đó
  const stop0 = C.stop, home0 = C.goHome; C.stop = () => { stop0(); if (goal && !C.in) point(); }; C.goHome = () => { const b = C.busy; home0(); if (b && goal && C.on && !C.in) point(); };
  document.addEventListener('city:map', e => { const n = goal && C.who(goal.giver); if (n && e.detail.id !== n.def.block) { clear(); C.offers(); } });     // bé tự chọn nơi khác trên bản đồ lớn thì theo ý bé
  document.addEventListener('city:done', e => { if (!goal) return; if (e.detail.id === goal.id) { clear(); C.offers(); } else point(); });
  document.addEventListener('city:toy', e => {
    const id = e.detail.id; if (id !== 'sachlon' && C.toys[id]) { const t = note(); if (!t.includes(id)) G.LS.set(KEY, { day: L.today(), toys: [...t, id].slice(-40) }); }
    if (!C.in) point();
  });
  document.addEventListener('bum:kid', clear);

  // ---------- trang sách
  const CSS = `
.NK{position:absolute;inset:0;z-index:50;background:rgba(43,33,64,.55);overflow:hidden;font-family:"Baloo 2","Nunito",Arial,sans-serif;color:${INK};animation:NK-f .25s;touch-action:none}.NK.out{opacity:0;transition:opacity .25s}@keyframes NK-f{from{opacity:0}}
.NK-s{position:absolute;left:50%;top:50%;width:1280px;height:800px;margin:-400px 0 0 -640px}
.NK-b{position:absolute;left:70px;top:112px;width:1140px;height:650px;border-radius:34px;background:#3f7fe0;border:7px solid ${INK};box-sizing:border-box;box-shadow:0 16px 0 rgba(43,33,64,.55);animation:NK-in .42s cubic-bezier(.3,1.5,.6,1)}@keyframes NK-in{from{transform:scale(.35) rotate(-5deg)}}
.NK-p{position:absolute;left:14px;right:14px;top:12px;bottom:16px;border-radius:22px;background:#fff8e6;box-shadow:0 5px 0 #e6d5ae,0 9px 0 #fffaf0;overflow:hidden;perspective:2200px}
.NK-p>svg.bg{position:absolute;inset:0;width:100%;height:100%;display:block}.NK-g{position:absolute;left:50%;top:0;bottom:0;width:120px;margin-left:-60px;pointer-events:none;background:linear-gradient(90deg,transparent,rgba(120,84,40,.13) 42%,rgba(90,60,30,.34) 50%,rgba(120,84,40,.13) 58%,transparent)}
.NK-leaf{position:absolute;left:50%;top:0;width:50%;height:100%;background:linear-gradient(90deg,#e9d8b2,#fff8e6 35%);border-radius:0 22px 22px 0;transform-origin:0 50%;z-index:9;pointer-events:none;box-shadow:-6px 0 22px rgba(90,60,30,.25)}
.NK-h{position:absolute;left:50%;top:16px;transform:translateX(-50%);display:flex;align-items:center;gap:12px;padding:2px 28px 0;height:58px;border-radius:30px;background:#fffdf6;border:4px solid ${INK};font-size:30px;font-weight:800;white-space:nowrap;z-index:3}
.NK button{font-family:inherit;color:${INK};padding:0;cursor:pointer}
.NK-x{position:absolute;left:16px;top:14px;width:92px;height:92px;border-radius:50%;background:#fffaf0;border:5px solid ${INK};box-shadow:0 6px 0 rgba(43,33,64,.5);z-index:5}.NK-x svg{width:44px;height:44px;display:block;margin:auto}
.NK-t{position:absolute;left:130px;right:40px;top:20px;height:112px;display:flex;justify-content:center;gap:12px}
.NK-t button{position:relative;flex:0 1 112px;min-width:0;height:112px;border-radius:26px 26px 0 0;border:6px solid ${INK};border-bottom:0;font-size:52px;line-height:86px;padding-bottom:16px;box-sizing:border-box;transform:translateY(24px);transition:transform .2s;filter:saturate(.75) brightness(.92)}.NK-t button.on{transform:none;filter:none}
.NK-t i{position:absolute;right:-4px;top:-12px;font-size:30px;line-height:1;font-style:normal}
.NK-n{position:absolute;width:0;height:0;z-index:2}.NK-c{position:absolute;left:calc(var(--s)*-.5);top:calc(var(--s)*-.5);width:var(--s);height:var(--s);border-radius:50%;box-sizing:border-box;display:flex;align-items:center;justify-content:center;font-size:calc(var(--s)*.52);line-height:1;border:6px solid ${INK};background:#fffdf6;box-shadow:0 8px 0 rgba(43,33,64,.28)}
.NK-c>svg,.NK-k b>svg,.NK-t button>svg{width:1em;height:1em;overflow:visible}
.NK-n.lock .NK-c{background:#f4ecda;border:5px dashed #b9ab92;box-shadow:none}.NK-n.lock .NK-c>*{filter:grayscale(1);opacity:.38}
.NK-n.done .NK-c{background:var(--c)}.NK-n.next .NK-c{animation:NK-n 1.2s ease-in-out infinite}@keyframes NK-n{50%{box-shadow:0 8px 0 rgba(43,33,64,.28),0 0 0 15px rgba(255,210,63,.85);transform:scale(1.05)}}
.NK-n.next .NK-c>*{filter:grayscale(.55);opacity:.85}
.NK-v{position:absolute;left:calc(var(--s)*.22);top:calc(var(--s)*-.56);width:50px;height:50px;border-radius:50%;background:#6cc95a;border:4px solid ${INK};box-sizing:border-box}.NK-v svg{width:34px;height:34px;display:block;margin:4px}
.NK-st{position:absolute;left:-80px;width:160px;top:calc(var(--s)*.5 + 8px);text-align:center;font-size:27px;line-height:1;letter-spacing:-1px;white-space:nowrap}
.NK-l{position:absolute;left:-100px;width:200px;bottom:calc(var(--s)*.5 + 16px);text-align:center;font-size:20px;line-height:1.4;font-weight:700}.NK-l span{background:#fffdf6;border-radius:12px;padding:0 9px;box-decoration-break:clone;-webkit-box-decoration-break:clone}
.NK-go{position:absolute;display:flex;align-items:center;justify-content:center;gap:10px;width:178px;height:88px;left:-89px;top:calc(var(--s)*.5 + 14px);border-radius:44px;background:#7ed957;border:6px solid ${INK};box-shadow:0 8px 0 ${INK};font-size:46px;line-height:1;z-index:4}.NK-go svg{width:52px;height:52px}.NK-go:active{transform:translateY(6px);box-shadow:0 2px 0 ${INK}}
.NK-m{width:56px;height:56px;border-radius:50%;background:#ffd23f;border:5px solid ${INK};box-sizing:border-box;font-size:38px;font-weight:900;line-height:50px;text-align:center}
.NK-k{position:absolute;width:var(--w);height:calc(var(--w)*1.1);background:#fff;border-radius:12px;box-shadow:0 5px 12px rgba(90,60,30,.32);display:flex;flex-direction:column;align-items:center;box-sizing:border-box;padding:calc(var(--w)*.07);z-index:2;animation:NK-k .35s backwards}@keyframes NK-k{from{transform:scale(0)}}
.NK-k b{display:flex;align-items:center;justify-content:center;width:100%;height:calc(var(--w)*.68);border-radius:8px;background:var(--c);font-size:calc(var(--w)*.44);line-height:1;font-weight:400}.NK-k u{text-decoration:none;font-size:calc(var(--w)*.15);line-height:1.7;letter-spacing:-1px;white-space:nowrap}
.NK-k:before{content:"";position:absolute;top:-12px;left:50%;width:44%;height:24px;margin-left:-22%;background:rgba(255,210,63,.72);transform:rotate(-3deg)}
.NK-y{position:absolute;left:40px;right:40px;bottom:16px;height:70px;display:flex;align-items:center;justify-content:center;gap:16px;font-size:44px;line-height:1;z-index:2}.NK-y span{width:64px;height:64px;border-radius:50%;background:#fffdf6;border:4px solid ${INK};box-sizing:border-box;display:flex;align-items:center;justify-content:center;font-size:34px}
.NK-e{position:absolute;border:5px dashed #cdb98d;border-radius:14px;box-sizing:border-box}
.NK-w{animation:NK-w .35s}@keyframes NK-w{25%{transform:rotate(-7deg)}75%{transform:rotate(7deg)}}
`;
  const TICK = '<svg class="e" viewBox="0 0 24 24"><path d="M5 13l5 5 9-11" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></svg>', CROSS = `<svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/></svg>`;
  const ARROW = `<svg viewBox="0 0 48 48"><path d="M5 24h26M22 9l17 15-17 15" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const COL = ['#ffd97a', '#ffb3cd', '#a9dcff', '#c3efa8', '#d9c4ff', '#ffc79c'], TAB = ['#ffb3cd', '#a9dcff', '#c3efa8', '#d9c4ff', '#ffc79c'];
  const LAND = [['#dff3ff', '#bfe8a8', '#a3da8a', '#ffd23f'], ['#ffeede', '#f9d79a', '#f2c177', '#ff9f6b'], ['#e9e6ff', '#c9d8ff', '#a9c0f5', '#fff0a8'], ['#e2f8ee', '#a9e3cf', '#84d2b8', '#ffd23f']];
  const PW = 1098, PH = 608;
  const tree = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-6" y="-26" width="12" height="28" rx="4" fill="#b0835a"/><circle cx="0" cy="-48" r="28" fill="${c}"/><circle cx="-20" cy="-36" r="18" fill="${c}"/><circle cx="20" cy="-36" r="18" fill="${c}"/></g>`;
  const cloud = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" fill="#fff" opacity=".9"><circle r="26"/><circle cx="30" cy="6" r="20"/><circle cx="-30" cy="7" r="18"/><rect x="-46" y="4" width="94" height="22" rx="11"/></g>`;
  const land = i => { const [sky, a, b, sun] = LAND[i % LAND.length]; return `<rect width="${PW}" height="${PH}" fill="${sky}"/><circle cx="${i % 2 ? 960 : 120}" cy="92" r="44" fill="${sun}"/>${cloud(270, 110, 1)}${cloud(840, 84, 1.15)}<path d="M0 260Q180 170 400 250T780 230T${PW} 250V${PH}H0z" fill="${a}"/><path d="M0 470Q240 390 540 470T${PW} 440V${PH}H0z" fill="${b}"/>${tree(228, 262, .75, b)}${tree(866, 256, .85, b)}${tree(655, 262, .7, b)}${tree(330, 590, .9, a)}${tree(790, 596, 1, a)}`; };
  // chỗ của từng chặng trên trang: đường uốn lượn, nhiều chặng thì gấp khúc hai, ba hàng
  function spots(n) {
    const rows = n <= 5 ? 1 : n <= 12 ? 2 : 3, cols = Math.ceil(n / rows), s = rows === 1 ? (n > 4 ? 140 : 156) : rows === 2 ? Math.min(118, 760 / cols) : Math.min(84, 700 / cols), at = [];
    for (let i = 0; i < n; i++) { const r = Math.floor(i / cols), k = i % cols, u = cols > 1 ? k / (cols - 1) : .5; at.push([124 + (r % 2 ? 1 - u : u) * (PW - 248), rows === 1 ? 318 + (k % 2 ? 62 : -28) : rows === 2 ? 206 + r * 228 + (k % 2 ? 18 : -8) : 176 + r * 158]); }
    return { s, at, bend: rows === 1 ? 46 : 14, cols };
  }
  const seg = ([x, y], [a, b], k) => (Math.abs(x - a) < 8 ? `M${x} ${y}C${x + (x > PW / 2 ? 84 : -84)} ${y + 30} ${a + (a > PW / 2 ? 84 : -84)} ${b - 30} ${a} ${b}` : `M${x} ${y}C${x + (a - x) * .4} ${y + k} ${x + (a - x) * .6} ${b - k} ${a} ${b}`);
  function storyPage(st, i) {
    const n = st.chapters.length, { s, at, bend } = spots(n + 1), done = st.chapters.map(c => c.done); let road = '', gold = '';
    for (let k = 0; k < n; k++) { const d = seg(at[k], at[k + 1], (k % 2 ? -1 : 1) * bend); road += d; if (done[k]) gold += d; }
    const svg = `<svg class="bg" viewBox="0 0 ${PW} ${PH}" preserveAspectRatio="none">${land(i)}<path d="${road}" fill="none" stroke="#fffaf0" stroke-width="40" stroke-linecap="round"/><path d="${road}" fill="none" stroke="#cbbfa8" stroke-width="7" stroke-dasharray="2 22" stroke-linecap="round"/>${gold ? `<path d="${gold}" fill="none" stroke="#ffc933" stroke-width="28" stroke-linecap="round"/><path d="${gold}" fill="none" stroke="#fff6cf" stroke-width="6" stroke-dasharray="14 16" stroke-linecap="round"/>` : ''}</svg>`;
    return svg + `<div class="NK-h">${pic(st.icon)} <span>${esc(st.title)}</span></div><div class="NK-g"></div>` + st.chapters.map((c, k) => {
      const go = c === st.next, cls = c.done ? 'done' : go ? 'next' : 'lock', g = go && C.who(c.giver);
      return `<div class="NK-n ${cls}" data-id="${esc(c.id)}" style="left:${at[k][0]}px;top:${at[k][1]}px;--s:${s}px;--c:${COL[(k + i) % COL.length]}">${s > 100 && cls !== 'lock' && k ? `<div class="NK-l"><span>${esc(c.title)}</span></div>` : ''}<div class="NK-c">${/^\s*<svg/.test(c.icon) ? c.icon : `<span>${esc(c.icon)}</span>`}</div>${c.done ? `<div class="NK-v">${TICK}</div>${c.stars ? `<div class="NK-st">${'⭐'.repeat(c.stars)}</div>` : ''}` : ''}${go ? `<button class="NK-go"${s < 90 ? ' style="zoom:.68;left:-89px;top:calc(var(--s)*.735 + 6px)"' : ''} data-go="${esc(c.id)}" aria-label="Đi tới ${esc(g.def.name)}"><span>${pic(g.def.face2 || '💬')}</span>${ARROW}</button>` : ''}</div>`;
    }).join('') + `<div class="NK-n ${st.done ? 'done' : 'lock'}" style="left:${at[n][0]}px;top:${at[n][1]}px;--s:${s}px;--c:#ffe27a"><div class="NK-c"><span>🏆</span></div></div>`;
  }
  const crayon = (x, y, r, c) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-13" y="-70" width="26" height="110" rx="7" fill="${c}"/><path d="M-13 -70L0 -100L13 -70z" fill="${c}"/><rect x="-13" y="-48" width="26" height="9" fill="#fff" opacity=".6"/><rect x="-13" y="18" width="26" height="9" fill="#fff" opacity=".6"/></g>`;
  const paper = (extra = '') => `<svg class="bg" viewBox="0 0 ${PW} ${PH}" preserveAspectRatio="none"><rect width="${PW}" height="${PH}" fill="#fff8e6"/>${Array.from({ length: 9 }, (_, i) => `<path d="M0 ${96 + i * 58}H${PW}" stroke="#d6e6f2" stroke-width="3"/>`).join('')}${extra}</svg>`;
  const goBtn = `<button class="NK-go" data-go="" style="left:${PW / 2 - 89}px;top:PXpx" aria-label="Đi giúp bạn"><span class="NK-m">!</span>${ARROW}</button>`;
  const DOODLE = `<g fill="none" stroke="#c9b88f" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><circle cx="150" cy="150" r="38"/><path d="M150 88v-20M150 212v20M88 150H68M212 150h20M106 106l-14-14M194 106l14-14M106 194l-14 14M194 194l14 14"/><path d="M830 250v-80l62-50 62 50v80zM876 250v-46h32v46"/><path d="M150 470c-60-30-70-90-30-100 20-4 30 14 30 26 0-12 12-30 32-26 40 10 26 70-32 100z"/></g><path d="M250 420C360 300 470 520 580 400S800 330 880 440" fill="none" stroke="#e4d6b2" stroke-width="16" stroke-dasharray="2 34" stroke-linecap="round"/>`;
  function noStory() { return paper(DOODLE + crayon(980, 520, 62, '#ff8fab') + crayon(960, 470, 40, '#5fb9ea') + crayon(90, 560, -58, '#7ed957')) + `<div class="NK-h">📖 <span>Nhật ký phiêu lưu</span></div><div class="NK-g"></div><div class="NK-n lock" style="left:${PW / 2}px;top:270px;--s:190px"><div class="NK-c"><span>🗺️</span></div></div>` + goBtn.replace('PX', 408); }
  function todayPage(t) {
    const J = t.jobs, n = Math.min(24, J.length), head = `<div class="NK-h">☀️ <span>Hôm nay</span>${J.length ? ` <span style="color:#3f9a3a">✔ ${J.length}</span>` : ''}</div><div class="NK-g"></div>`, toys = t.toys.length ? `<div class="NK-y">${t.toys.slice(-13).map(y => `<span>${pic(y.icon)}</span>`).join('')}</div>` : '';
    if (!n) return paper(crayon(1010, 330, 30, '#ff8fab') + crayon(80, 330, -28, '#5fb9ea')) + head + [0, 1, 2, 3].map(i => `<div class="NK-e" style="left:${[150, 352, 578, 780][i]}px;top:${150 + (i % 2) * 16}px;width:168px;height:184px;transform:rotate(${[-4, 3, -2, 5][i]}deg)"></div>`).join('') + goBtn.replace('PX', 392) + toys;
    const rows = n <= 5 ? 1 : n <= 12 ? 2 : 3, cols = Math.ceil(n / rows), w = Math.min([0, 200, 186, 134][rows], (PW - 80) / cols - 14), gx = Math.min(w + 38, (PW - 70) / cols), top = 92, gap = (toys ? 424 : 496) / rows;
    return paper() + head + J.slice(-n).map((d, i) => { const r = Math.floor(i / cols), inRow = Math.min(cols, n - r * cols), k = i % cols; return `<div class="NK-k" style="left:${PW / 2 + (k - (inRow - 1) / 2) * gx - w / 2}px;top:${top + gap * (r + .5) - w * .55}px;--w:${w}px;--c:${COL[(i * 5 + 1) % 6]};rotate:${[-3, 2, -1, 4, -4, 1][i % 6]}deg;animation-delay:${i * 40}ms"><b>${pic(d.icon)}</b><u>${'⭐'.repeat(d.stars) || '✔'}</u></div>`; }).join('') + toys;
  }

  // mở sổ; res(id chặng cần dẫn tới | '' : bạn gần nhất | null: chỉ đóng)
  let page = null;
  function show(m) {
    const S = stories(), T = today(), tabs = [...(S.length ? S.map((s, i) => ({ icon: s.icon, col: TAB[i % TAB.length], done: s.done, name: s.title, html: () => storyPage(s, i) })) : [{ icon: '📖', col: TAB[0], name: 'Nhật ký phiêu lưu', html: noStory }]), { icon: '☀️', col: '#ffe27a', name: 'Hôm nay', html: () => todayPage(T) }];
    let cur = S.findIndex(s => s.next && s.chapters.some(c => c.done)); if (cur < 0) cur = Math.max(0, S.findIndex(s => s.next));
    const root = G.el('div', 'NK'), st = G.el('div', 'NK-s'); root.appendChild(st);
    st.innerHTML = `<div class="NK-t">${tabs.map((t, i) => `<button data-t="${i}" aria-label="${esc(t.name)}" style="background:${t.col}">${pic(t.icon)}${t.done ? '<i>⭐</i>' : ''}</button>`).join('')}</div><div class="NK-b"><div class="NK-p"></div></div>`; root.insertAdjacentHTML('beforeend', `<button class="NK-x" aria-label="Đóng sổ">${CROSS}</button>`);
    const p = st.querySelector('.NK-p'), fit = () => { st.style.transform = `scale(${Math.min(innerWidth / 1280, innerHeight / 800)})`; }; fit(); addEventListener('resize', fit);
    const turn = (i, first) => {
      if (i < 0 || i >= tabs.length || (i === cur && !first)) return; const fwd = i > cur; cur = i; p.innerHTML = tabs[i].html(); st.querySelectorAll('[data-t]').forEach((b, k) => b.classList.toggle('on', k === i)); if (first) return;
      G.BK && G.BK.noise(.28, 2400, .12); const l = G.el('div', 'NK-leaf'); p.appendChild(l); const a = l.animate([{ transform: 'rotateY(0deg)' }, { transform: 'rotateY(-180deg)' }], { duration: 460, easing: 'ease-in-out', direction: fwd ? 'normal' : 'reverse', fill: 'both' }); a.onfinish = () => l.remove();
    };
    turn(cur, true); C.el.appendChild(root); page = { root, turn, tabs: tabs.length, get cur() { return cur; } };
    return m.guard(new Promise(res => {
      let over = false, idle = 0, sx = null; const t0 = performance.now();
      const end = v => { if (over) return; over = true; clearTimeout(idle); removeEventListener('resize', fit); page = null; C.flat = false; root.classList.add('out'); setTimeout(() => root.remove(), 260); res(v); };
      const rest = () => { clearTimeout(idle); idle = setTimeout(() => end(null), 34000); }; rest(); m.clean(() => end(null));     // không ai chạm nữa thì sổ tự gấp lại
      setTimeout(() => { if (!over) C.flat = true; }, 320);                      // trang che gần hết màn hình nên cảnh 3D khỏi vẽ
      root.addEventListener('pointerdown', e => { rest(); sx = e.clientX; });
      root.addEventListener('pointerup', e => { const d = sx == null ? 0 : e.clientX - sx; sx = null; if (Math.abs(d) > 90) { root._sw = performance.now(); turn(cur + (d < 0 ? 1 : -1)); } });
      root.addEventListener('click', e => {
        if (performance.now() - t0 < 350 || performance.now() - (root._sw || -1e3) < 300) return; const q = s => e.target.closest(s), go = q('[data-go]'), tb = q('[data-t]'), n = q('.NK-n,.NK-k');
        if (q('.NK-x')) { G.sfx('tap'); end(null); } else if (go) { G.sfx('star'); end(go.dataset.go); } else if (tb) { G.sfx('tap'); turn(+tb.dataset.t); }
        else if (n) { G.sfx(n.matches('.lock') ? 'tap' : 'pop'); const c = n.querySelector('.NK-c') || n; c.classList.remove('NK-w'); void c.offsetWidth; c.classList.add('NK-w'); }
      });
    }));
  }

  // ---------- quyển sách lớn ở quảng trường
  const BW = 2.7, BH = 3.3, Y0 = 1.25, Z0 = .5, A = -.22, ca = Math.cos(A), sa = Math.sin(A); let want = 0, cov = 0;
  const lean = (y, z) => [Y0 + y * ca - z * sa, Z0 + y * sa + z * ca];             // toạ độ trên mặt sách nghiêng
  const box = (p, x, y, z, w, h, d, c) => { const [a, b] = lean(y, z); p.box(x, a, b, w, h, d, c, { rx: A, flat: 1 }); }, dot = (p, x, y, z, r, c, sy = 1) => { const [a, b] = lean(y, z); p.ball(x, a, b, r, c, { seg: r > .4 ? 8 : 6, sy, sz: .3, rx: A }); };
  const star = (p, x, y, z, r, c) => { for (let i = 0; i < 5; i++) { const a = i * PI * .4; p.cone(x + Math.sin(-a) * r * .22, y + Math.cos(a) * r * .22, z, r * .36, r * .8, c, { seg: 4, rz: a, flat: 1 }); } p.ball(x, y, z, r * .42, c, { seg: 8, sz: .6, flat: 1 }); };
  C.toy({
    id: 'sachlon', block: 'plaza', at: [-5.6, -2.9], icon: '📖', name: 'Sổ nhật ký', r: 3.6, kid: 'both',
    lines: () => [V.open, V.go, E.open, E.go],
    build(p) {
      p.cyl(0, 0, 0, 1.5, .22, '#c98a4b', { seg: 14 }); p.cyl(0, .2, 0, 1.15, .16, '#e0a562', { seg: 14 }); p.cyl(0, .3, -.1, .34, 1.1, '#a86f3d', { seg: 10, r2: .26 }); p.box(0, 1.02, .52, 3.1, .2, .8, '#a86f3d'); p.box(0, 1.1, .92, 3.1, .3, .12, '#c98a4b'); p.box(0, 1.2, -.62, .3, 2.2, .2, '#a86f3d', { rx: A }); p.solid(0, .1, 2.7, 1.5);
      box(p, 0, 0, 0, BW, BH, .12, '#2f66bd'); box(p, .03, .1, .2, BW - .2, BH - .2, .28, '#fff3d2'); for (let i = 0; i < 3; i++) box(p, BW / 2 - .06, .1, .12 + i * .08, .02, BH - .2, .025, '#d9c08c');
      // trang phải: đồi và con đường
      dot(p, .3, .62, .34, .62, '#a3da8a', .7); dot(p, -.5, .56, .34, .5, '#bfe8a8', .7); [[-.8, .9], [-.4, 1.25], [.1, 1.3], [.5, 1.6], [.3, 2], [-.1, 2.25]].forEach(([x, y]) => dot(p, x, y, .35, .09, '#ffb020')); dot(p, -.5, 2.6, .35, .2, '#ff8fab'); dot(p, .75, 2.65, .35, .24, '#ffd23f');
      box(p, .7, -.42, .36, .2, .75, .04, '#ff5d7a');
      const [cy, cz] = lean(0, .42);
      p.part(-BW / 2, cy, cz, q => {
        q.box(BW / 2, 0, 0, BW, BH, .12, '#3f7fe0', { top: '#5b9bf5', flat: 1 }); q.box(BW / 2 + .03, .1, -.09, BW - .2, BH - .2, .06, '#fff8e6', { flat: 1 }); q.cyl(0, 0, -.14, .2, BH, '#2f66bd', { seg: 8 });
        for (const y of [.14, BH - .26]) q.box(BW / 2 + .06, y, .07, BW - .36, .1, .03, '#ffd23f', { flat: 1 }); for (const x of [.24, BW - .16]) q.box(x, .14, .07, .1, BH - .28, .03, '#ffd23f', { flat: 1 });
        star(q, BW / 2 + .05, 2.05, .1, .78, '#ffd23f'); [[.55, .55], [.85, .78], [1.2, .72], [1.55, .55], [1.9, .66], [2.15, .95]].forEach(([x, y]) => q.ball(x, y, .09, .09, '#fffaf0', { seg: 5, sz: .5, flat: 1 }));
        q.ball(.9, 1, -.13, .5, '#a9dcff', { seg: 7, sz: .1, flat: 1 }); q.ball(1.7, 1.5, -.13, .34, '#ffb3cd', { seg: 7, sz: .1, flat: 1 }); q.ball(1.1, 2.3, -.13, .3, '#c3efa8', { seg: 7, sz: .1, flat: 1 });
      }, (g, t, dt) => {                                                                     // bé tới gần thì bìa hé ra mời; bấm thì mở hẳn
        const y = C.toys.sachlon, near = !C.in && !C.busy && Math.hypot(P.x - y.x, P.z - y.z) < 7, to = want || (near ? .13 + Math.sin(t * 3) * .05 : .01); cov += (to - cov) * (1 - Math.exp(-(dt || .016) * (want ? 5 : 6))); g.rotation.set(A, -cov * PI, 0);
      });
    },
    async run(m, y) {
      const S = G.KID === 'bean' ? E : V, X = y.x, Z = y.z; m.freeze(true); m.clean(() => { want = 0; });
      m.shot({ x: X - 1, z: Z + .4, y: 2.7, yaw: .36, dist: 10.5, pitch: .16 }); C.pal.spot = { x: X + 2.7, z: Z + 1.3 }; await m.walk(X - 3.7, Z + 1.8); P.yaw = 2.2; want = .93; G.BK && G.BK.noise(.5, 900, .12); G.sfx('star'); const talk = m.say(S.open).catch(() => {}); await m.nap(1000);
      const go = await show(m); want = 0; G.BK && G.BK.noise(.3, 700, .12);
      if (go != null) { if (go) guide(go); const n = go && goal && C.who(goal.giver); m.shot(null); if (n) C.trailTo(n); G.stop(); await Promise.race([talk, m.nap(400)]); P.yaw = 0; await m.say(S.go); } else await m.nap(500);
    },
  });

  C.nhatky = { stories, today, guide, clear, get goal() { return goal && goal.id; }, get page() { return page; } };
  C.sys({
    id: 'nhatky',
    init() { const s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s); const y = C.toys.sachlon; if (y.x != null) C.label('<div class="CT-place">📖</div>', () => (C.in || C.busy ? null : { x: y.x, y: 5.3, z: y.z }), { far: 34, min: .6 }); },
    open() { want = 0; }, close() { clear(); want = 0; },
    lines: (h, s, kid) => (kid === 'bean' ? Object.values(E) : Object.values(V)),
  });
})();


// ===== Hệ thống: máy ảnh của bé. Nút 📷 mở khung ngắm, kéo để ngắm, bấm nút đỏ để chụp, ảnh bay vào cuốn sổ =====
// Không thêm hình nào vào cảnh 3D. Ảnh chỉ nằm trong localStorage của máy (city_nhiepanh, mỗi bé một sổ), không gửi đi đâu.
// Phần khác dùng: C.nhiepanh = { on, open(), close(), snap(), photos() }; sự kiện 'city:photo' trên document, detail { n, near: [id nhân vật ở gần] }.
(function () {
  const G = window.G, C = G.CITY, KEY = 'city_nhiepanh', MAX = 12, BYTES = 400 * 1024, PW = 320, PH = 200;
  const HINT = { bum: 'Con kéo để ngắm, rồi bấm nút đỏ nhé.', bean: C.EN('Press the red button!') };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), INK = '#2b2140';
  const CSS = `
.NA{position:absolute;inset:0;z-index:60;touch-action:none;overflow:hidden;font-family:inherit}
.CT-camon .CT-labs,.CT-camon .CT-map,.CT-camon .CT-star,.CT-camon .CT-home,.CT-camon .CT-hud,.CT-camon .CT-out,.CT-camon .CT-act,.CT-camon .CT-door{opacity:0!important;pointer-events:none}
.NA-f{position:absolute;border-radius:34px;box-shadow:0 0 0 8px ${INK},0 0 0 20px #fffaf0,0 0 0 26px ${INK},0 0 0 3000px var(--c)}
.NA-f u{position:absolute;width:62px;height:62px;border:7px solid #fff;box-sizing:border-box;opacity:.95;filter:drop-shadow(0 0 2px rgba(43,33,64,.7))}
.NA-f u:nth-child(1){left:26px;top:26px;border-right:0;border-bottom:0;border-top-left-radius:20px}.NA-f u:nth-child(2){right:26px;top:26px;border-left:0;border-bottom:0;border-top-right-radius:20px}
.NA-f u:nth-child(3){left:26px;bottom:26px;border-right:0;border-top:0;border-bottom-left-radius:20px}.NA-f u:nth-child(4){right:26px;bottom:26px;border-left:0;border-top:0;border-bottom-right-radius:20px}
.NA button{position:absolute;padding:0;color:${INK};cursor:pointer}
.NA-x{left:36px;top:26px;width:92px;height:92px;border-radius:50%;background:#fffaf0;border:5px solid ${INK};box-shadow:0 6px 0 rgba(43,33,64,.35);z-index:3}.NA-x svg{width:46px;height:46px;display:block;margin:auto}
.NA-s{width:148px;height:148px;border-radius:50%;background:#fffaf0;border:7px solid ${INK};box-shadow:0 10px 0 ${INK};animation:CT-p 1.3s ease-in-out infinite}.NA-s:before{content:"";position:absolute;inset:14px;border-radius:50%;background:radial-gradient(circle at 36% 30%,#ff9a92,#f0424f 60%);border:5px solid ${INK}}
.NA-s:active,.NA-s.dn{transform:translateY(8px);box-shadow:0 2px 0 ${INK};animation:none}
.NA-b{width:124px;height:140px;border-radius:12px 26px 26px 12px;background:#ff8a5c;border:6px solid ${INK};box-shadow:7px 9px 0 ${INK}}.NA-b:before{content:"";position:absolute;left:12px;top:0;bottom:0;width:6px;background:${INK};opacity:.35}
.NA-b i{position:absolute;left:28px;right:9px;top:26px;height:60px;border:4px solid #fffaf0;border-radius:6px;background:#ffd9a8 center/cover;box-sizing:border-box;box-shadow:0 0 0 3px ${INK}}.NA-b b{position:absolute;left:24px;right:0;bottom:4px;font-size:27px;line-height:36px;font-weight:900;color:${INK};text-align:center}
.NA-d{position:absolute;border-radius:50%;border:6px solid ${INK};box-sizing:border-box}
.NA-fl{position:absolute;inset:0;background:#fff;z-index:5;pointer-events:none}
.NA-p{position:absolute;z-index:6;background:#fffdf7;padding:16px 16px 54px;border-radius:10px;box-shadow:0 14px 30px rgba(43,33,64,.45);pointer-events:none;box-sizing:content-box}.NA-p img{display:block;width:100%;height:auto;border-radius:4px}
.NA-k{position:absolute;inset:0;z-index:10;background:#8a5a3c;background-image:repeating-linear-gradient(90deg,rgba(43,33,64,.1) 0 3px,transparent 3px 160px);display:flex;align-items:center;justify-content:center}
.NA-o{position:relative;display:flex;width:1050px;height:712px;flex:none;margin-left:86px;border-radius:26px;background:#ff8a5c;border:7px solid ${INK};box-sizing:border-box;padding:16px;box-shadow:0 14px 0 rgba(43,33,64,.45)}
.NA-g{flex:1;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:repeat(3,1fr);gap:10px;padding:16px 20px;background:#fffaf0;border-radius:16px 4px 4px 16px;box-shadow:inset -26px 0 26px -20px rgba(43,33,64,.35)}.NA-g+.NA-g{border-radius:4px 16px 16px 4px;box-shadow:inset 26px 0 26px -20px rgba(43,33,64,.35)}
.NA .NA-c{position:relative;border:0;background:#fff;border-radius:8px;padding:8px 8px 22px;box-shadow:0 4px 10px rgba(43,33,64,.35);align-self:center;justify-self:center;width:206px;box-sizing:border-box}.NA-c img{display:block;width:190px;height:119px;border-radius:4px}
.NA-c:after{content:"";position:absolute;left:50%;top:-9px;width:62px;height:20px;margin-left:-31px;background:var(--t);opacity:.85;transform:rotate(-3deg)}
.NA-e{align-self:center;justify-self:center;width:206px;height:149px;border:5px dashed #dccfb6;border-radius:14px;box-sizing:border-box;display:flex;align-items:center;justify-content:center}.NA-e svg{width:66px;opacity:.5}
.NA-z{position:absolute;inset:0;z-index:12;background:rgba(43,33,64,.82);display:flex;align-items:center;justify-content:center}.NA-z .NA-p{position:relative}
`;
  const XX = `<svg viewBox="0 0 40 40"><path d="M8 8 32 32M32 8 8 32" stroke="${INK}" stroke-width="8" stroke-linecap="round"/></svg>`;
  const CAM = '<svg viewBox="0 0 66 50"><path d="M8 12h12l5-8h16l5 8h12q5 0 5 5v26q0 5-5 5H8q-5 0-5-5V17q0-5 5-5z" fill="#dccfb6"/><circle cx="33" cy="29" r="11" fill="#fffaf0"/><circle cx="33" cy="29" r="5" fill="#dccfb6"/></svg>';
  const TAPE = ['#ffd23f', '#8fd3ff', '#ff9fc4', '#b7ec9c'], POSE = ['wave', 'cheer', 'idle'];

  // ---------- cuốn sổ: mảng ảnh, cũ trước, mới sau
  let list = [], owner = null, hinted = {};
  const okPic = s => typeof s === 'string' && s.length < 2e5 && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(s);
  const load = () => { if (owner === G.KID) return list; owner = G.KID; const v = G.LS.get(KEY, []); list = Array.isArray(v) ? v.filter(okPic).slice(-MAX) : []; return list; };
  function save() {
    const k = G.kidKey(KEY), keep = list.slice();
    while (keep.length) {
      const s = JSON.stringify(keep); if (s.length > BYTES) { keep.shift(); continue; }
      try { localStorage.setItem(k, s); localStorage.setItem(k + '_thu', 'x'.repeat(6e4)); localStorage.removeItem(k + '_thu'); list = keep; return true; }   // còn dư chỗ cho sao và sổ học thì mới giữ
      catch (e) { try { localStorage.removeItem(k + '_thu'); } catch (e2) { return false; } keep.shift(); }
    }
    try { localStorage.removeItem(k); } catch (e) { } return false;                                      // máy không cho lưu: ảnh còn tới khi tắt trò chơi
  }

  // ---------- khung ngắm
  let on = false, ui = null, room = null, goal = null, spot = null, side = 1, stuck = 0, palX = 0, palZ = 0, poseI = 0, dirty = true, lock = 0, drag = null; const shot = { x: 0, y: 3, z: 0, yaw: 0, dist: 9, pitch: .2 }, aim = { yaw: 0, pitch: .2 };
  const P = C.player, W = C.W, el = (cls, html, tag = 'div') => { const e = G.el(tag, cls, html); ui.appendChild(e); return e; };
  const btn = (cls, label, html, fn) => { const b = el(cls, html, 'button'); b.setAttribute('aria-label', label); b.onclick = fn; return b; };
  let frame, shut, bookB, bookP = null;

  // từ chỗ hai bé nhìn ra hướng yaw, thoáng được bao xa (nhà, cây, nhân vật đứng chắn)
  function clearAt(yaw, far, pitch) {
    const s = Math.sin(yaw), c = Math.cos(yaw), k = P.car ? 0 : .9 * side, x0 = P.x + c * k, z0 = P.z - s * k; let r = far;
    for (const n of W.npcs) { if (n.hidden) continue; const ex = n.x - x0, ez = n.z - z0, f = ex * s + ez * c; if (f > .4 && f < r + 1 && Math.abs(ex * c - ez * s) < 1.9) r = Math.min(r, f - 1.2); }
    for (const q of W.garage || []) { if (q === P.car || !q.g.visible) continue; const ex = q.x - x0, ez = q.z - z0, f = ex * s + ez * c; if (f > .4 && f < r + 2 && Math.abs(ex * c - ez * s) < 2.8) r = Math.min(r, f - 2.6); }
    for (let d = 1.2; d <= far + .8; d += .6) { const px = x0 + s * d, pz = z0 + c * d, h = 2.8 + d * Math.sin(pitch), l = W.hash.get(Math.floor(px / 8) * 1000 + Math.floor(pz / 8)); if (l) for (const o of l) { if (o.off || h > (o.h || 9)) continue; if (o.r ? Math.hypot(px - o.x, pz - o.z) < o.r + 1 : px > o.x0 - .7 && px < o.x1 + .7 && pz > o.z0 - .7 && pz < o.z1 + .7) return Math.min(r, d - .9); } }
    return r;
  }
  // máy quay không chui vào nhà: vướng thì lại gần, hướng nào bị che thì đứng yên ở góc đẹp gần nhất, kéo tiếp thì vượt qua
  const TURN = [0, .35, -.35, .7, -.7, 1.1, -1.1, 1.5, -1.5, 2, -2, 2.5, -2.5, Math.PI], NEAR = 5.4;
  function place(first) {
    dirty = false; const car = !!P.car; let far = car ? 15 : 9, pitch = aim.pitch, x = P.x;
    if (room) { far = 11.5; pitch = Math.max(.24, pitch); const w = Math.max(0, room.size[0] / 2 - 4.5); x = room.x + clamp(P.x - room.x, -w, w); shot.yaw = aim.yaw; } else {
      if (first) { let best = 0, v = -9; for (const t of TURN) { const r = clearAt(aim.yaw + t, far, pitch); if (r > v + .5) { v = r; best = t; } if (v >= far - .5) break; } shot.yaw = aim.yaw += best; } else if (clearAt(aim.yaw, far, pitch) >= NEAR) shot.yaw = aim.yaw;
      const r = clearAt(shot.yaw, far, pitch); if (r >= NEAR - 1) far = r; else { far = 9.5; pitch = 1.1; }                                       // chật bốn phía (hiếm): nhìn từ trên xuống
    }
    const k = car || room ? 0 : .9 * side; shot.x = x + Math.cos(shot.yaw) * k; shot.z = P.z - Math.sin(shot.yaw) * k; shot.y = room ? 2.2 : 2.9; shot.dist = far; shot.pitch = pitch;
  }
  const beside = () => {                                                // hai anh em đứng cạnh nhau, nhìn vào máy; bên này vướng tường, cây, người thì em đứng bên kia
    if (P.car) return; const s = Math.sin(shot.yaw), c = Math.cos(shot.yaw), first = room ? (P.x > room.x ? -1 : 1) : side, was = side; spot = null;
    for (const [g, e] of [[1.8, 0], [1.45, 0], [1.8, .5], [1.8, -.5], [1.9, .8], [1.9, -.8], [2.7, 0], [2.7, .4], [2.7, -.4]]) for (const k of [first, -first]) { const u = g * k * Math.cos(e), v = g * Math.sin(e), x = P.x + c * u + s * v, z = P.z - s * u + c * v; if (!spot && (!room || Math.abs(x - room.x) < Math.abs(P.x - room.x) + 1.4 || Math.abs(x - room.x) < 5) && C.free(x, z, .55) && W.npcs.every(n => n.hidden || Math.hypot(n.x - x, n.z - z) > 1.3)) { spot = { x, z }; side = k; } }
    if (!spot) spot = { x: C.pal.x, z: C.pal.z }; C.pal.spot = spot; if (side !== was) dirty = true;
  };
  const cover = () => { const p = load()[list.length - 1]; bookP.style.backgroundImage = p ? `url(${p})` : ''; bookB.lastChild.textContent = list.length || ''; };
  function layout() {
    const w = Math.round(Math.min(innerWidth - 400, (innerHeight - 110) * 1.6)), h = Math.round(w / 1.6), l = Math.round((innerWidth - w) / 2), t = Math.round((innerHeight - h) / 2);
    frame.style.cssText = `left:${l}px;top:${t}px;width:${w}px;height:${h}px`; frame._r = [l, t, w, h];
    shut.style.left = l + w + (l - 148) / 2 + 8 + 'px'; shut.style.top = innerHeight / 2 - 74 + 'px'; bookB.style.left = (l - 124) / 2 - 10 + 'px'; bookB.style.top = innerHeight - t - 150 + 'px';
  }

  function open() {
    if (on || !C.on || C.busy || P.frozen) return false; load(); on = true; room = C.in || null; lock = 0; side = 1;
    if (!ui) { const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st); }
    ui = G.el('div', 'NA'); ui.style.setProperty('--c', G.KID === 'bean' ? '#ff9fc4' : '#5fb9ea'); C.el.appendChild(ui); C.el.classList.add('CT-camon');
    frame = el('NA-f', '<u></u><u></u><u></u><u></u>');
    for (const [r, tp, s, col] of [[58, 44, 48, '#ffd23f'], [126, 52, 30, '#7ed957']]) { const d = el('NA-d'); d.style.cssText = `right:${r}px;top:${tp}px;width:${s}px;height:${s}px;background:${col}`; }
    btn('NA-x', 'Cất máy ảnh', XX, () => { G.sfx('tap'); close(); }); shut = btn('NA-s', 'Chụp ảnh', '', e => { if (!e.detail) snap(); }); shut.addEventListener('pointerdown', snap);   // chụp ngay khi chạm: tay kia tì lên màn hình thì không có click
    bookB = btn('NA-b', 'Sổ ảnh', '<i></i><b></b>', () => { G.sfx('tap'); album(); }); bookP = bookB.firstChild; cover(); layout();
    ui.addEventListener('pointerdown', e => { if (e.target.closest('button,.NA-k')) return; drag = { id: e.pointerId, x: e.clientX, y: e.clientY }; try { ui.setPointerCapture(e.pointerId); } catch (x) { } });
    ui.addEventListener('pointermove', e => { if (!drag || drag.id !== e.pointerId) return; aim.yaw -= (e.clientX - drag.x) * .0055; aim.pitch = clamp(aim.pitch + (e.clientY - drag.y) * .003, .08, .7); if (room) aim.yaw = clamp(aim.yaw, -.4, .4); drag.x = e.clientX; drag.y = e.clientY; dirty = true; });
    const up = e => { if (drag && drag.id === e.pointerId) { drag = null; aim.yaw = shot.yaw; beside(); } }; ui.addEventListener('pointerup', up); ui.addEventListener('pointercancel', up);
    goal = W.goal; C.trailTo(null); C.freeze(true);                                       // cất chấm vàng cho ảnh đẹp, xong thì trả lại
    aim.pitch = room ? .3 : .2; aim.yaw = room ? 0 : C.view.yaw; place(true); beside(); C.shot(shot); pose(0);
    if (!hinted[G.KID] && !G.isSpeaking()) { hinted[G.KID] = true; if (C.log) C.log([HINT[G.KID]], {}); G.say(HINT[G.KID]); }
    return true;
  }
  let mine = '', mineP = '';
  function pose(i) { poseI = i % POSE.length; if (P.car) return; P.anim = mine = POSE[poseI]; C.pal.anim = mineP = POSE[(poseI + 1) % POSE.length]; }
  function close() {
    if (!on) return; on = false; drag = null; ui.remove(); C.el.classList.remove('CT-camon');
    if (C.view.shot === shot) C.shot(null); if (C.pal.spot === spot) C.pal.spot = null; spot = null; if (P.anim === mine) P.anim = 'idle'; if (C.pal.anim === mineP) C.pal.anim = null; mine = mineP = '';
    C.freeze(false); if (goal && !C.busy && !W.goal && !C.in === !room) C.trailTo(goal); goal = null; room = null;
  }

  // ---------- chụp: vẽ lại cảnh rồi lấy ảnh ngay, trước khi trình duyệt xoá khung hình
  let cv = null;
  function snap() {
    if (!on || performance.now() < lock) return false; lock = performance.now() + 1500; const me = ui; let src = '';
    try {
      const R = C.R3, c = R.domElement, [l, t, w, h] = frame._r, kx = c.width / innerWidth, ky = c.height / innerHeight; if (!cv) { cv = document.createElement('canvas'); cv.width = PW; cv.height = PH; }
      const g = cv.getContext('2d'); g.imageSmoothingQuality = 'high'; R.render(C.scene, C.cam); g.drawImage(c, l * kx, t * ky, w * kx, h * ky, 0, 0, PW, PH);
      for (const q of [.84, .6, .4]) { src = cv.toDataURL('image/jpeg', q); if (src.length < BYTES / MAX - 8) break; }
    } catch (e) { src = ''; }
    if (!okPic(src)) return false;
    if (G.BK) { G.BK.noise(.05, 3200, .3); setTimeout(() => G.BK.noise(.08, 1700, .22), 90); } else G.sfx('pop');
    load(); list.push(src); if (list.length > MAX) list.shift(); save();
    shut.classList.add('dn'); setTimeout(() => shut.classList.remove('dn'), 260);
    const fl = el('NA-fl'); fl.animate([{ opacity: .85 }, { opacity: 0 }], { duration: 420, easing: 'ease-out', fill: 'forwards' }); setTimeout(() => fl.remove(), 430);
    const [l, t, w, h] = frame._r, b = bookB.getBoundingClientRect(), p = el('NA-p', `<img alt="" src="${src}">`), pw = 420, ph = 262 + 70, x = l + w / 2 - pw / 2 - 16, y = t + h / 2 - ph / 2; p.style.cssText = `width:${pw}px;left:${x}px;top:${y}px`;
    const to = `translate(${b.left + b.width / 2 - x - pw / 2 - 16}px,${b.top + b.height / 2 - y - ph / 2}px) rotate(-14deg) scale(.14)`;
    p.animate([{ transform: 'scale(1.5)', opacity: 0 }, { transform: 'rotate(-3deg) scale(1)', opacity: 1, offset: .22, easing: 'linear' }, { transform: 'rotate(-2deg) scale(1)', opacity: 1, offset: .66, easing: 'ease-in' }, { transform: to, opacity: 1 }], { duration: 1350, fill: 'forwards' });
    setTimeout(() => { p.remove(); if (!on || ui !== me) return; cover(); bookB.animate([{ transform: 'scale(1.22) rotate(-5deg)' }, { transform: 'scale(.95)' }, { transform: 'none' }], 380); if (G.BK) { G.BK.note(784, .12, 'triangle', .16); setTimeout(() => G.BK.note(1175, .2, 'triangle', .16), 100); } pose(poseI + 1); }, 1350);
    document.dispatchEvent(new CustomEvent('city:photo', { detail: { n: list.length, near: W.npcs.filter(n => n.g.visible && Math.hypot(n.x - P.x, n.z - P.z) < 12).map(n => n.id) } })); return true;
  }

  // ---------- mở sổ: hai trang, mỗi trang sáu ảnh, ảnh mới nhất trước; chạm ảnh để xem to
  function album() {
    const pics = load().slice().reverse(), k = el('NA-k'), o = G.el('div', 'NA-o'), sc = Math.min(1, (innerWidth - 190) / 1050, (innerHeight - 40) / 712); k.appendChild(o); if (sc < 1) o.style.zoom = sc;
    const x = G.el('button', 'NA-x', XX); x.setAttribute('aria-label', 'Đóng sổ'); x.onclick = () => { G.sfx('tap'); k.remove(); }; k.appendChild(x);
    for (let s = 0; s < 2; s++) {
      const g = G.el('div', 'NA-g'); o.appendChild(g);
      for (let i = s * 6; i < s * 6 + 6; i++) {
        if (!pics[i]) { g.appendChild(G.el('div', 'NA-e', CAM)); continue; }
        const c = G.el('button', 'NA-c', `<img alt="" src="${pics[i]}">`); c.setAttribute('aria-label', 'Ảnh ' + (i + 1)); c.style.cssText = `transform:rotate(${[-2, 1.5, 1, -1.5][i % 4]}deg);--t:${TAPE[i % 4]}`; g.appendChild(c);
        c.onclick = () => { G.sfx('pop'); const z = G.el('div', 'NA-z'), p = G.el('div', 'NA-p', `<img alt="" src="${pics[i]}">`); p.style.width = Math.min(innerWidth - 300, (innerHeight - 170) * 1.6, 860) + 'px'; z.appendChild(p); z.onclick = () => { G.sfx('tap'); z.remove(); }; k.appendChild(z); p.animate([{ transform: 'scale(.4) rotate(-6deg)' }, { transform: 'scale(1.03) rotate(-1deg)' }, { transform: 'rotate(-1deg)' }], { duration: 300, fill: 'forwards' }); };
      }
    }
  }

  C.nhiepanh = { get on() { return on; }, open, close, snap, photos: () => load().slice() };
  document.addEventListener('bum:kid', () => { close(); owner = null; list = []; });
  C.sys({
    id: 'nhiepanh',
    init() { C.hud({ id: 'nhiepanh', icon: '📷', label: 'Máy ảnh', fn: open, show: () => !on }); addEventListener('resize', () => { if (on) { layout(); dirty = true; } }); },
    close() { close(); },
    tick(now, dt) {
      if (!on) return; if (C.busy || (C.in || null) !== room || C.view.shot !== shot) { close(); return; }
      if (dirty) place(); if (spot && !P.car) {                          // em bị đồ vật chặn, chạy tại chỗ mãi thì đưa thẳng tới chỗ trống đã chọn
        const q = C.pal; if (q.v > .5 && Math.hypot(q.x - palX, q.z - palZ) < q.v * dt * .35) { if ((stuck += dt) > .45) { q.x = spot.x; q.z = spot.z; q.v = 0; stuck = 0; } } else stuck = Math.max(0, stuck - dt); palX = q.x; palZ = q.z;
      }
      if (!P.car) { P.yaw = shot.yaw; if (C.pal.v < .3) C.pal.yaw = shot.yaw; }
    },
    lines: (h, s, kid) => [HINT[kid] || HINT.bum],
  });
})();


// ===== Hệ thống: ăn mừng. Mỗi ngôi sao bé kiếm được ở một khu là một món trang trí mọc lên mãi ở khu đó (cờ, hoa, bóng bay), pháo giấy, cư dân vỗ tay, đủ 3 việc trong ngày thì có diễu hành =====
// Cứ 3 sao là một mức, tối đa 5 mức (15 sao) mỗi khu: mỗi mức một góc có cờ + hoa + bóng; mức 3 và 4 thêm dây cờ, mức 5 thêm khinh khí cầu. Chỗ đặt tự tìm, tránh sân chơi, vật cản, nhân vật, trò, cửa nhà.
// Đung đưa, cờ bay, giấy rơi đều do card đồ hoạ tự tính. Cả đoàn diễu hành là MỘT lưới có xương. Nhiều nhất 8 lượt vẽ.
// Phần khác dùng: C.phaohoa = { sao(khu), muc(khu), ban(x, z, y, n) bắn pháo giấy, votay(x, z, r, giây) cư dân quanh đó vỗ tay, dieuhanh() }, sự kiện 'city:trangtri' { block, stars, level } và 'city:dieuhanh' { on } trên document.
(function () {
  const G = window.G, C = G.CITY, W = C.W, P = C.player, PI = Math.PI, sin = Math.sin, cos = Math.cos, hyp = Math.hypot, KEY = 'city_phaohoa', MAX = 15, FAR = 74;
  const PAL = ['#ff5d6e', '#ffd23f', '#43b8ff', '#7ed957', '#ff8fc0', '#a77bf0', '#ff9a3d'];
  const LOI = { bum: 'Quảng trường có diễu hành kìa!', bean: C.EN('A parade! Let’s go see!') };
  const clamp = (v, a, b) => (v < a ? a : v > b ? b : v), num = v => (typeof v === 'number' && isFinite(v) ? v : 0), rnd = (a, b) => a + Math.random() * (b - a);
  let T, root = null, U, m4, ok = false, now = 0;

  // ---------- sổ: { s: { khu: số sao }, d: ngày, n: số việc trong ngày, p: đã diễu hành hôm nay }
  let S = null, kid = '';
  const save = () => G.LS.set(KEY, S), today = () => G.learn.today();
  const blockOf = d => (d && (d.block || (C.npcs[d.giver] && C.npcs[d.giver].block))) || null;
  function load() {
    kid = G.KID; const r = G.LS.get(KEY, null), good = r && typeof r === 'object' && !Array.isArray(r) && r.s && typeof r.s === 'object'; S = { s: {}, d: '', n: 0, p: 0 };
    if (good) { for (const k in r.s) if (C.blocks[k]) { const v = clamp(Math.floor(num(r.s[k])), 0, MAX); if (v) S.s[k] = v; } S.d = typeof r.d === 'string' ? r.d : ''; S.n = clamp(Math.floor(num(r.n)), 0, 99); S.p = r.p ? 1 : 0; }
    else try {                                                          // lần đầu có hệ thống này: tính theo sổ việc bé đã làm từ trước
      const b = G.LS.get('city', null), best = b && b.best; if (best && typeof best === 'object') for (const d of C.jobs()) { const k = blockOf(d); if (!k || !C.blocks[k]) continue; const v = [1, 2, 3].reduce((n, l) => n + clamp(Math.floor(num(best[d.id + l])), 0, 3), 0); if (v) S.s[k] = Math.min(MAX, (S.s[k] || 0) + v); }
      if (Object.keys(S.s).length) save();
    } catch (e) { console.warn('Ăn mừng: đọc sổ cũ', e); }
  }
  const level = n => Math.ceil(n / 3);

  // cọ vẽ tiết kiệm tam giác: cầu ít vòng, trụ không nắp (cần nắp thì cap: 1)
  const HINH = {}; function paint() {
    const p = new C.Paint(), N = [3, 3, 4, 5, 6, 7, 8, 8, 8]; p.ball = (x, y, z, r, color, o = {}) => { const q = o.seg || 8; if (!HINH[q]) HINH[q] = q < 5 ? new T.OctahedronGeometry(1) : new T.SphereGeometry(1, q, N[q - 4]); return p.raw(HINH[q], x, y, z, r, r * (o.sy || 1), r * (o.sz || 1), color, o); };
    p.cyl = (x, y, z, r, h, color, o = {}) => C.Paint.prototype.cyl.call(p, x, y, z, r, h, color, { ...o, open: !o.cap }); return p;
  }
  // ---------- hình trang trí. tag(k, co, dua, vẽ): k = số màu trong bảng (−1: giữ màu vẽ), co: phất như cờ theo x, dua: đung đưa theo độ cao
  function piece(draw) {
    const p = paint(), K = [], tag = (k, co, dua, f) => { const a = p.P.length / 3; f(); for (let i = a; i < p.P.length / 3; i++) K.push(k, co ? Math.max(0, p.P[i * 3] - .06) : 0, dua ? Math.max(0, p.P[i * 3 + 1] - .5) * dua : 0); };
    draw(p, tag); const g = p.mesh().children[0].geometry; g.setAttribute('aK', new T.Float32BufferAttribute(K, 3)); return g;
  }
  const KIND = {
    co: { tam: [3, 1.3], cap: 14, few: 7, make: () => piece((p, tag) => {
      tag(-1, 0, 0, () => { p.cyl(0, 0, 0, .34, .22, '#fffaf0', { seg: 6, r2: .24, cap: 1 }); p.cyl(0, .2, 0, .075, 4.35, '#fffaf0', { seg: 5 }); p.ball(0, 4.66, 0, .2, '#ffc62e', { seg: 6 }); });
      const pl = h => new T.PlaneGeometry(1.9, h, 6, 1).translate(.95, 0, 0); tag(0, 1, 0, () => { p.raw(pl(.4), .06, 4.28, 0, 1, 1, 1, '#ffffff', { flat: 1 }); p.raw(pl(.4), .06, 3.5, 0, 1, 1, 1, '#ffffff', { flat: 1 }); }); tag(-1, 1, 0, () => p.raw(pl(.38), .06, 3.89, 0, 1, 1, 1, '#ffffff', { flat: 1 }));
    }) },
    hoa: { tam: [.8, 1.2], cap: 12, few: 6, make: () => piece((p, tag) => {
      const V = [], NN = [], n = 5; for (let i = 0; i < n; i++) { const A = d => [cos((i + d) / n * 2 * PI), sin((i + d) / n * 2 * PI)], [l, m, q] = [A(-.34), A(0), A(.34)], t = (...v) => { for (const [x, y, z] of v) { V.push(x, y, z); NN.push(x * .35, .9, z * .35); } }, e = (c, k, y) => [c[0] * k, y, c[1] * k]; t([0, 0, 0], e(m, 1, .1), e(l, .86, .14)); t([0, 0, 0], e(q, .86, .14), e(m, 1, .1)); }     // bông năm cánh
      const five = new T.BufferGeometry(); five.setAttribute('position', new T.Float32BufferAttribute(V, 3)); five.setAttribute('normal', new T.Float32BufferAttribute(NN, 3));
      tag(2, 0, 0, () => { p.cyl(0, .02, 0, .5, .5, '#ffffff', { seg: 8, r2: .66 }); }); tag(-1, 0, 0, () => { p.cyl(0, .46, 0, .7, .14, '#fffaf0', { seg: 8, r2: .74 }); p.raw(new T.SphereGeometry(1, 8, 3, 0, 2 * PI, 0, PI / 2), 0, .56, 0, .73, .52, .73, '#4fae52', { top: '#86d873' }); });
      const B = [[0, 1.14, .06, '#ff7aa2'], [.42, .98, .3, '#fffaf0'], [-.44, .99, .26, '#b48cff'], [.02, .87, .62, '#ffd23f'], [.42, .94, -.36, '#ff9f43'], [-.4, .97, -.36, '#ff7aa2']];
      tag(-1, 0, .05, () => { for (const [x, y, z, c] of B) { const rx = z * 1.1, rz = -x * 1.1; p.raw(five, x, y, z, .31, .31, .31, c, { rx, rz, flat: 1 }); p.ball(x - rz * .06, y + .07, z + rx * .06, .1, c === '#ffd23f' ? '#ff8a3d' : '#ffc62e', { seg: 4, flat: 1 }); } });
    }) },
    bong: { tam: [2.8, 1.5], cap: 10, few: 5, make: () => piece((p, tag) => {
      const L = [[0, 3.55, .1, .58, 0], [.62, 2.85, .12, .52, 1], [-.6, 2.95, -.06, .54, 2]];
      tag(5, 0, 0, () => p.box(0, 0, 0, .52, .4, .52, '#ffffff')); tag(-1, 0, 0, () => { p.box(0, 0, 0, .15, .43, .55, '#fffaf0', { flat: 1 }); });
      for (const [x, y, z, r, k] of L) { const h = y - r * 1.15 - .4, n = hyp(x, h, z); tag(-1, 0, .07, () => p.raw(new T.CylinderGeometry(.018, .018, 1, 3, 1, true).translate(0, .5, 0), 0, .4, 0, 1, n, 1, '#fffaf0', { flat: 1, rx: Math.atan2(z, h), rz: -Math.asin(x / n) })); tag(k, 0, .07, () => { p.ball(x, y, z, r, '#ffffff', { seg: 8, sy: 1.16 }); p.cone(x, y - r * 1.32, z, .11, .16, '#e8e8e8', { seg: 4, flat: 1 }); }); tag(-1, 0, .07, () => p.ball(x - r * .36, y + r * .5, z + r * .72, r * .17, '#ffffff', { seg: 4, sy: 1.6, flat: 1 })); }
    }) },
    // dây cờ dài 1 đơn vị theo trục x, kéo giãn theo khoảng cách hai cột
    day: { tam: [0, -9], cap: 4, few: 2, make: () => piece((p, tag) => {
      const y = u => -.95 * 4 * u * (1 - u), n = 9, tri = new T.BufferGeometry(); tri.setAttribute('position', new T.Float32BufferAttribute([-.5, 0, 0, 0, -1, 0, .5, 0, 0], 3)); tri.setAttribute('normal', new T.Float32BufferAttribute([0, 0, 1, 0, 0, 1, 0, 0, 1], 3));
      tag(-1, 0, 0, () => { for (let i = 0; i < 8; i++) { const a = i / 8, b = (i + 1) / 8, q = new T.BufferGeometry(); q.setAttribute('position', new T.Float32BufferAttribute([a, y(a) - .03, 0, b, y(b) - .03, 0, b, y(b) + .03, 0, a, y(a) + .03, 0], 3)); q.setAttribute('normal', new T.Float32BufferAttribute([0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1], 3)); q.setIndex([0, 1, 2, 0, 2, 3]); p.raw(q, 0, 0, 0, 1, 1, 1, '#fffaf0', { flat: 1 }); } });
      for (let i = 0; i < n; i++) { const u = (i + .5) / n; tag(i % 7, 0, 0, () => p.raw(tri, u, y(u), 0, .078, .72, 1, '#ffffff', { flat: 1 })); }
    }) },
    khi: { tam: [4.6, 2.7], cap: 3, few: 1, make: () => piece((p, tag) => {
      const N = 12, g = new T.SphereGeometry(1, N, 7), P0 = g.attributes.position; for (let i = 0; i < P0.count; i++) { const y = P0.getY(i); if (y < 0) { const k = 1 - .42 * y * y; P0.setX(i, P0.getX(i) * k); P0.setZ(i, P0.getZ(i) * k); P0.setY(i, y * 1.18); } }
      // múi màu xen kẽ: tách từng múi
      const flat = g.toNonIndexed(), A = flat.attributes.position.array, B = flat.attributes.normal.array, bag = [[], [], [], []]; for (let i = 0; i < A.length; i += 9) { const cx = A[i] + A[i + 3] + A[i + 6], cz = A[i + 2] + A[i + 5] + A[i + 8], j = Math.floor((Math.atan2(cz, cx) / (2 * PI) + 1) * N + 1e-4) % 2; bag[j * 2].push(...A.slice(i, i + 9)); bag[j * 2 + 1].push(...B.slice(i, i + 9)); }
      for (const j of [0, 1]) { const q = new T.BufferGeometry(); q.setAttribute('position', new T.Float32BufferAttribute(bag[j * 2], 3)); q.setAttribute('normal', new T.Float32BufferAttribute(bag[j * 2 + 1], 3)); tag(j ? -1 : 0, 0, .06, () => p.raw(q, 0, 5.2, 0, 1.55, 1.55, 1.55, j ? '#fff6dc' : '#ffffff', { flat: 1 })); }
      tag(1, 0, .06, () => p.cyl(0, 3.42, 0, .62, .2, '#ffffff', { seg: 10, r2: .74, flat: 1 }));
      tag(-1, 0, .06, () => { for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) p.cyl(a * .34, 2.62, b * .34, .035, .85, '#8a5a34', { seg: 3 }); p.box(0, 2.05, 0, .8, .6, .8, '#d99a55', { top: '#e9b877' }); p.box(0, 2.6, 0, .92, .13, .92, '#8a5a34'); p.cyl(0, .12, 0, .025, 1.95, '#fffaf0', { seg: 3, flat: 1 }); });
      tag(-1, 0, .06, () => { p.ball(0, 2.98, .06, .3, '#ffb566', { seg: 7 }); for (const s of [-1, 1]) { p.cone(s * .17, 3.16, .04, .1, .2, '#ffb566', { seg: 4 }); p.ball(s * .11, 3.03, .33, .045, '#2b2140', { seg: 4, flat: 1 }); } }); tag(-1, 0, 0, () => { p.cyl(0, 0, 0, .3, .16, '#8a5a34', { seg: 7, cap: 1 }); });
    }) },
  };
  // món nào đứng sát máy quay hoặc chắn giữa máy quay và bé thì tự thu nhỏ, không bao giờ che màn hình (iS.z: độ cao tâm, iS.w: tầm tránh)
  const VERT = m => { m.onBeforeCompile = s => {
    s.uniforms.uT = U.uT; s.uniforms.uPal = U.uPal; s.uniforms.uBe = U.uBe; s.vertexShader = 'attribute vec3 aK; attribute vec4 iS; uniform float uT; uniform vec3 uBe; uniform vec3 uPal[7];\n' + s.vertexShader
      .replace('#include <color_vertex>', '#include <color_vertex>\nif (aK.x > -.5) vColor.rgb *= uPal[int(mod(aK.x + iS.x + .5, 7.))];')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
float tt = uT * 1.25 + iS.y; if (aK.y > 0.) { transformed.z += sin(aK.y * 3.6 - uT * 5.2 + iS.y) * aK.y * .13; transformed.y -= aK.y * aK.y * .035 + sin(aK.y * 2.4 - uT * 3.1 + iS.y) * aK.y * .035; }
transformed.x += sin(tt) * aK.z; transformed.z += cos(tt * .77) * aK.z * .8;
vec3 cu = instanceMatrix[3].xyz + vec3(0., iS.z, 0.) - cameraPosition, cb = uBe - cameraPosition; cu -= cb * clamp(dot(cu, cb) / max(dot(cb, cb), .01), 0., .72); transformed *= clamp((length(cu) - iS.w) * 1.1, 0., 1.);`);
  }; return m; };

  // ---------- tìm chỗ cho 5 góc trang trí và khinh khí cầu trong một khu (tính một lần, chỉ khi khu đã có sao)
  const WANT = [[14, 11], [-14, 11], [14, 1], [-14, 1], [14, -9], [-14, -9]], plans = {};
  const segD = (x, z, a, b) => { const dx = b.x - a.x, dz = b.z - a.z, u = clamp(((x - a.x) * dx + (z - a.z) * dz) / (dx * dx + dz * dz || 1), 0, 1); return hyp(x - a.x - dx * u, z - a.z - dz * u); };
  function plan(id) {
    if (plans[id]) return plans[id]; const b = C.blocks[id], V = [], O = {}, avoid = []; if (!b || !b.g) return [];
    const scan = (o, ox, oy, oz) => { const g = o.geometry, a = g && g.attributes.position; if (!a) return; const add = (x, y, z) => { if (Math.abs(x) > 10.5 && y > .32 && y < 7) { const k = Math.floor(x) * 100 + Math.floor(z); (O[k] = O[k] || []).push(V.length); V.push(x, y, z); } }, X = i => a.getX(i) + ox, Y = i => a.getY(i) + oy, Z = i => a.getZ(i) + oz; for (let i = 0; i < a.count; i++) add(X(i), Y(i), Z(i)); const I = g.index; if (I) for (let i = 0; i < I.count; i += 3) { const p = I.getX(i), q = I.getX(i + 1), r = I.getX(i + 2); add((X(p) + X(q) + X(r)) / 3, (Y(p) + Y(q) + Y(r)) / 3, (Z(p) + Z(q) + Z(r)) / 3); } };
    const walk = (g, x, y, z) => { for (const o of g.children) if (o.isMesh) scan(o, x, y, z); else walk(o, x + o.position.x, y + o.position.y, z + o.position.z); }; walk(b.g, 0, 0, 0);
    for (const n of W.npcs) if (n.home && Math.abs(n.home.x - b.x) < 22 && Math.abs(n.home.z - b.z) < 22) { avoid.push([n.home.x - b.x, n.home.z - b.z, 2.5]); }
    const them = (x, z, r) => { if (Math.abs(x - b.x) < 22 && Math.abs(z - b.z) < 22) avoid.push([x - b.x, z - b.z, r]); };      // đồ của hệ thống khác: chỗ làm việc của người dân, thú nhỏ, huy hiệu, đồ quảng trường chưa mọc (vật cản đang tắt)
    for (const n of W.npcs) for (const w of n.viec || []) them(w.x, w.z, 1.9); if (C.thuvat) { for (const d of C.thuvat.dog || []) them(d.hx, d.hz, 2.7); for (const c of C.thuvat.cat || []) them(c.x, c.z, 2.6); } for (const h of (C.badges && C.badges.list) || []) if (!h.off && h.x) them(h.x, h.z, 2.1); for (const s of W.solids) if (s.r && s.off) them(s.x, s.z, s.r + 1.6);
    const lanes = W.npcs.filter(n => n.walk && n.def.block === id).map(n => n.walk.map(a => ({ x: a.x - b.x, z: a.z - b.z })));
    for (const y of Object.values(C.toys)) if (!y.room && y.block === id && y.x != null) avoid.push([y.x - b.x, y.z - b.z, 2.6]); for (const r of Object.values(C.rooms)) if (r.block === id) avoid.push([r.dx - b.x, r.dz - b.z, 3]);
    for (const s of C.garageSpots || []) avoid.push([s.x - b.x, s.z - b.z, 3.6]); const dp = C.duongpho && C.duongpho.items; if (Array.isArray(dp)) for (const o of dp) if (o.block === id) avoid.push([o.x - b.x, o.z - b.z, 1.9]);
    const clear = (x, z, r, hi) => { if (!C.free(b.x + x, b.z + z, r)) return false; for (const a of avoid) if (hyp(x - a[0], z - a[1]) < a[2]) return false; for (const l of lanes) for (let i = 0; i < l.length; i++) if (segD(x, z, l[i], l[(i + 1) % l.length]) < 1.5) return false; for (let p = Math.floor(x - r); p <= x + r; p++) for (let q = Math.floor(z - r); q <= z + r; q++) for (const i of O[p * 100 + q] || []) { const dx = V[i] - x, dz = V[i + 2] - z; if (dx * dx + dz * dz < r * r && V[i + 1] < hi) return false; } return true; };
    const spots = [], find = (wx, wz, r, hi) => { let best = null, bd = 1e9; for (const s of [1, -1]) for (let x = 12.9; x < 15.7; x += .45) for (let z = -14; z <= 15; z += .5) { const X = x * s, d = hyp((X - wx) * .8, z - wz); if (d > bd - .01 || spots.some(q => hyp(q.x - X, q.z - z) < 4.6)) continue; if (clear(X, z, r, hi)) { bd = d; best = { x: X, z, r }; } } if (best) spots.push(best); return best; };
    const out = [], put = (kind, need, x, y, z, ry, sx, sh, s = 1) => out.push({ kind, need, x: b.x + x, y: .13 + y, z: b.z + z, ry, sx, s, sh, ph: (need * 1.7 + b.x * .05) % 6.28, g: 0, on: false, at: 0, block: id }), hue = (b.at[0] * 3 + b.at[1] * 2) % 7, got = [];
    WANT.slice(0, 5).forEach(([x, z], i) => {
      const a = find(x, z, 1.25, 5) || find(x, z, .85, 5) || find(x, z, .8, 3); got.push(a); if (!a) return; const k = a.r > 1 ? 1 : .72, side = a.x > 0 ? -1 : 1;     // cờ ở giữa hơi lùi, hoa phía sân, bóng phía kia
      put('co', i * 3 + 1, a.x, 0, a.z - .3 * k, a.x > 0 ? PI : 0, 1, hue + i, a.r > 1 ? 1 : .9); put('hoa', i * 3 + 2, a.x + side * .55 * k, 0, a.z + .55 * k, i, 1, hue + i * 2, .95 * k); put('bong', i * 3 + 3, a.x - side * .6 * k, 0, a.z + .1 * k, i * .9, 1, hue + i * 3, .95);
    });
    for (const [i, j, need] of [[0, 2, 9], [1, 3, 12]]) {                 // dây cờ nối hai cột cùng bên
      const a = got[i], c = got[j]; if (!a || !c) continue; const A = { x: a.x, z: a.z - .3 }, B = { x: c.x, z: c.z - .3 }, L = hyp(A.x - B.x, A.z - B.z); if (L < 5 || L > 15 || a.x * c.x < 0) continue;
      let hit = false; for (let k = 0; k < V.length && !hit; k += 3) if (V[k + 1] > 2.7 && V[k + 1] < 4.6 && segD(V[k], V[k + 2], A, B) < .35) hit = true; if (hit) continue; put('day', need, A.x, 4.42, A.z, -Math.atan2(B.z - A.z, B.x - A.x), L, 0);
    }
    const q = find(-14, -9, 1.6, 7) || find(-14, -9, 1.2, 7) || find(-14, -9, 1, 5); if (q) put('khi', 15, q.x, 0, q.z, .4, 1, hue + 3, q.r > 1.5 ? 1 : .85);
    return (plans[id] = out);
  }

  // ---------- vẽ trang trí: mỗi loại một InstancedMesh, chỉ lấy những món gần nhất
  const K = {}; let all = [], shown = {}, tPick = 0, tour = null;             // shown: số sao đang hiện của từng khu (món mới đợi sao bay tới mới mọc)
  function build() {
    const mat = VERT(new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide }));
    for (const [k, d] of Object.entries(KIND)) { const g = d.make(), n = d.cap + 3, m = new T.InstancedMesh(g, mat, n), s = new T.InstancedBufferAttribute(new Float32Array(n * 4), 4); g.setAttribute('iS', s); m.count = 0; m.visible = false; m.frustumCulled = false; root.add(m); K[k] = { m, s, cap: d.cap, few: d.few, tam: d.tam, act: [], live: false, tris: (g.index ? g.index.count : g.attributes.position.count) / 3 }; }
  }
  const cho = [], xa = k => hyp(C.blocks[k].x - P.x, C.blocks[k].z - P.z); function refresh() { all = []; cho.length = 0; for (const k in S.s) if (S.s[k]) { if (plans[k]) all.push(...plans[k]); else cho.push(k); } cho.sort((a, b) => xa(b) - xa(a)); tPick = 0; }      // cho: khu chưa tìm chỗ, mỗi hình tính một khu, gần trước
  const near = []; function pick() {                                       // ba lần mỗi giây: chọn món gần nhất theo từng loại
    const vx = (P.x + C.view.x) / 2, vz = (P.z + C.view.z) / 2; for (const k in K) K[k].n = 0;
    for (const o of all) { o.want = false; o.d = o.need <= (shown[o.block] || 0) ? hyp(o.x - vx, o.z - vz) : 999; }
    for (const k in K) {
      const q = K[k], cap = tour ? q.few : q.cap; near.length = 0; for (const o of all) { if (o.kind !== k || o.d > FAR) continue; let i = near.length; if (i >= cap && near[i - 1].d <= o.d) continue; if (i >= cap) i--; else near.push(o); while (i > 0 && near[i - 1].d > o.d) { near[i] = near[i - 1]; i--; } near[i] = o; }
      for (const o of near) { o.want = true; if (!o.on && q.act.length < q.cap + 3) { o.on = true; o.g = 0; q.act.push(o); q.live = true; } }
    }
  }
  const nay = u => (u >= 1 ? 1 : 1 - Math.pow(2, -8 * u) * cos(u * 9));      // mọc lên, nảy một chút
  function draw(dt) {
    for (const k in K) {
      const q = K[k], A = q.act; let live = q.live; q.live = false;
      for (let i = A.length; i--;) { const o = A[i], g0 = o.g; o.g = o.want ? Math.min(1, g0 + dt * (o.slow ? 1.1 : 2.2)) : Math.max(0, g0 - dt * 4); if (o.g !== g0) live = true; if (!o.want && o.g === 0) { o.on = false; A[i] = A[A.length - 1]; A.length--; live = true; } }
      if (!live) continue; const n = A.length; for (let i = 0; i < n; i++) { const o = A[i], z = Math.max(.001, o.want ? nay(o.g) : o.g) * o.s; m4.position.set(o.x, o.y, o.z); m4.rotation.set(0, o.ry, 0); m4.scale.set(z * o.sx, z, z); m4.updateMatrix(); q.m.setMatrixAt(i, m4.matrix); q.s.setXYZW(i, o.sh % 7, o.ph, q.tam[0] * o.s, q.tam[1]); }
      q.m.count = n; q.m.visible = n > 0; q.m.instanceMatrix.needsUpdate = true; q.s.needsUpdate = true;
    }
  }

  // ---------- pháo giấy: bắn một lần là card đồ hoạ tự lo tới khi rơi hết
  const NG = 150; let giay = null, gA, gi = 0, gEnd = 0;
  function paper() {
    const g = new T.InstancedBufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([-.5, -.5, 0, .5, -.5, 0, .5, .5, 0, -.5, .5, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.instanceCount = NG;
    const at = n => { const a = new T.InstancedBufferAttribute(new Float32Array(NG * n), n); a.setUsage(T.DynamicDrawUsage); return a; }; gA = { o: at(4), v: at(4), c: at(3) }; g.setAttribute('iO', gA.o); g.setAttribute('iV', gA.v); g.setAttribute('iC', gA.c); for (let i = 0; i < NG; i++) gA.o.setW(i, -99);
    giay = new T.Mesh(g, new T.ShaderMaterial({ side: T.DoubleSide, uniforms: { uT: U.uT }, vertexShader: `attribute vec4 iO; attribute vec4 iV; attribute vec3 iC; uniform float uT; varying vec3 vC;
void main(){ float t = uT - iO.w, k = 2.1; vC = iC; if (t < 0. || t > 4.6) { gl_Position = vec4(2., 2., 2., 1.); return; }
vec3 c = iO.xyz + iV.xyz * (1. - exp(-k * t)) / k; float f = max(0., t - .35); c.y -= f * f / (f + .7) * 2.1; float w = min(1., t); c.x += sin(t * 3.1 + iV.w * 6.3) * .38 * w; c.z += cos(t * 2.7 + iV.w * 17.) * .38 * w;
float land = step(c.y, .27); c.y = max(c.y, .27); float a = (t * 7. + iV.w * 40.) * (1. - land) + land * 1.5708, b = iV.w * 6.3 + t * 2.4 * (1. - land); vec2 s = position.xy * (iV.w > .72 ? vec2(.1, .62) : vec2(.24, .32)) * min(1., t * 9.) * clamp((4.6 - t) * 2., 0., 1.);
vec3 q = vec3(s.x, s.y * cos(a), s.y * sin(a)); q = vec3(q.x * cos(b) + q.z * sin(b), q.y, q.z * cos(b) - q.x * sin(b)); vC *= .82 + .18 * abs(cos(a)); gl_Position = projectionMatrix * viewMatrix * vec4(c + q, 1.); }`,
      fragmentShader: 'varying vec3 vC; void main(){ gl_FragColor = vec4(vC, 1.);\n#include <colorspace_fragment>\n}' })); giay.frustumCulled = false; giay.visible = false; root.add(giay);
  }
  const mau = PAL.concat('#ffffff'); let CM = null;
  // (x, z, y): miệng pháo; n mảnh; vx, vz: hướng nghiêng; up: sức bắn lên; r: toả rộng
  function shoot(x, z, y = 1, n = 40, vx = 0, vz = 0, up = 13, r = 4) {
    if (!giay) return; for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, d = Math.sqrt(Math.random()) * r, c = CM[(Math.random() * CM.length) | 0]; gA.o.setXYZW(gi, x, y, z, now + Math.random() * .08); gA.v.setXYZW(gi, vx + cos(a) * d, up * (.55 + Math.random() * .5), vz + sin(a) * d, Math.random()); gA.c.setXYZ(gi, c.r, c.g, c.b); gi = (gi + 1) % NG; }
    gA.o.needsUpdate = gA.v.needsUpdate = gA.c.needsUpdate = true; giay.visible = true; gEnd = now + 4.8;
  }
  const nho = () => (G.isSpeaking && G.isSpeaking() ? .4 : 1), note = (...a) => { if (C.on && !G.MUTE && G.BK && G.BK.note) G.BK.note(...a); }, xi = (...a) => { if (C.on && !G.MUTE && G.BK && G.BK.noise) G.BK.noise(...a); };
  const bup = (v = 1) => { note(520, .16, 'sine', .13 * v * nho(), 150); xi(.16, 2600, .1 * v * nho()); };

  // ---------- việc hẹn giờ theo đồng hồ của phố (đứng khi thoát phố, huỷ khi bé nhận việc mới)
  const hen = []; const after = (s, f) => { hen.push({ t: now + s, f }); }; function run() { for (let i = 0; i < hen.length;) { const h = hen[i]; if (now >= h.t) { hen.splice(i, 1); h.f(); } else i++; } }

  // ---------- vỗ tay: chồng lên dáng sẵn có của nhân vật
  function clapper(n) {
    if (n._vo || !n.v || !n.v.J || !n.v.J.armL) return; const J = n.v.J, f = n.v.pose; n._vo = { a: 0, b: -1, w: 0, s: Math.random() * 6 };
    n.v.pose = (anim, t) => { f(anim, t); const c = n._vo, on = now > c.a && now < c.b && !n.talking && !n.lead && !n.to; if (!on && c.w < .01) return; c.w += ((on ? 1 : 0) - c.w) * .2; const w = c.w, g = Math.abs(sin((now + c.s * .05) * 9.5)), x = -.4 + g * .3, y = -.2, z = .55, L = hyp(x, y, z), rz = Math.asin(x / L), rx = Math.atan2(-z, -y); J.armL.rotation.x += (rx - J.armL.rotation.x) * w; J.armL.rotation.z += (rz - J.armL.rotation.z) * w; J.armR.rotation.x += (rx - J.armR.rotation.x) * w; J.armR.rotation.z += (-rz - J.armR.rotation.z) * w; };
  }
  function clap(x, z, r = 16, s = 4, wait = 0) {
    let k = 0; for (const n of W.npcs) if (!n.hidden && hyp(n.x - x, n.z - z) < r) { clapper(n); if (n._vo) { n._vo.a = now + wait; n._vo.b = now + wait + s; k++; } }
    const d = C.dibo; if (d && typeof d.near === 'function' && typeof d.wave === 'function') try { (d.near(r) || []).forEach(p => d.wave(p)); } catch (e) { }
    if (k) for (let i = 0; i < s * 5; i++) after(wait + i * .2 + Math.random() * .1, () => xi(.045, rnd(1300, 2300), Math.min(.075, .035 + k * .012) * nho())); return k;
  }

  // ---------- sao vàng bay từ bé tới chỗ sẽ mọc món mới
  let sao = null; const bay = [];
  function star() { const p = new C.Paint(), s = new T.Shape(); for (let i = 0; i < 10; i++) { const a = i * PI / 5 + PI / 2, r = i % 2 ? .24 : .52; s[i ? 'lineTo' : 'moveTo'](cos(a) * r, sin(a) * r); } p.raw(new T.ExtrudeGeometry(s, { depth: .16, bevelEnabled: false }).translate(0, 0, -.08), 0, 0, 0, 1, 1, 1, '#ffc62e', { flat: 1 }); sao = new T.InstancedMesh(p.mesh().children[0].geometry, new T.MeshBasicMaterial({ vertexColors: true }), 4); sao.count = 0; sao.visible = false; sao.frustumCulled = false; root.add(sao); }
  function fly() {
    let n = 0; for (let i = 0; i < bay.length;) {
      const b = bay[i], u = (now - b.t) / 1.15; if (u >= 1) { bay.splice(i, 1); const o = b.o; shown[o.block] = Math.max(shown[o.block] || 0, o.need); o.slow = true; tPick = 0; shoot(o.x, o.z, 1.4, 14, 0, 0, 7, 2.6); note([784, 988, 1319][o.need % 3], .32, 'triangle', .12 * nho()); continue; }
      if (u > 0 && n < 4) { const e = u * u * (3 - 2 * u); m4.position.set(b.x + (b.o.x - b.x) * e, 2.6 + (1.6 - 2.6) * e + sin(e * PI) * 3, b.z + (b.o.z - b.z) * e); m4.rotation.set(0, now * 7, 0); m4.scale.setScalar(Math.min(1, u * 6) * 1.25); m4.updateMatrix(); sao.setMatrixAt(n++, m4.matrix); } i++;
    }
    sao.count = n; sao.visible = n > 0; if (n) sao.instanceMatrix.needsUpdate = true;
  }
  // khu có món mới mà bé đang ở gần và rảnh thì cho mọc
  let shot = null, tDone = -99, tXem = 0;
  const free = () => !C.busy && !C.in && P.frozen === 0;
  function reveal() {
    if (bay.length || tour) return; for (const k in S.s) {
      const a = shown[k] || 0, n = S.s[k]; if (a >= n) continue; const b = C.blocks[k]; if (hyp(b.x - P.x, b.z - P.z) > 34) continue;
      const L = plan(k).filter(o => o.need > a && o.need <= n), M = L.filter(o => o.kind !== 'day'); if (!all.includes(L[0])) refresh(); if (!M.length) { shown[k] = n; tPick = 0; continue; }
      M.slice(-3).forEach((o, i) => bay.push({ o, x: P.x, z: P.z, t: now + .15 + i * .38 })); shown[k] = Math.max(a, M[Math.max(0, M.length - 3)].need - 1); const o = M[M.length - 1]; after(2.4, () => { shown[k] = Math.max(shown[k] || 0, n); tPick = 0; });
      if (!C.auto && P.v < .4 && !P.path && !P.car && !C.view.shot) { const c = { x: o.x, z: o.z, y: 2.1, yaw: C.openYaw(o.x, o.z, 12, C.view.yaw, .32), dist: 12, pitch: .32 }; shot = { c, yaw: C.view.yaw, t: now + 4.2, x: P.x, z: P.z, tap: C.touched }; C.shot(c); }        // máy quay ngó qua cho bé thấy; bé động vào là trả lại ngay
      document.dispatchEvent(new CustomEvent('city:trangtri', { detail: { block: k, stars: n, level: level(n) } })); return;
    }
  }
  // màn khác đang che phố (rương quà mở ngay sau mỗi việc, tủ đồ, nghỉ mắt, bản đồ lớn, máy ảnh) thì đợi, để bé kịp thấy món mới mọc
  const che = () => { const s = G.SHOP && G.SHOP.state && G.SHOP.state(); return P.frozen > 0 || !!C.flat || !!(s && (s.chestOn || s.restOn || s.shop)) || (now - tDone < 14 && !!G.LS.get('chestPending', false)); };
  const unshot = () => { if (shot) { if (C.view.shot === shot.c) C.shot(null); shot = null; } };

  const no = {};                                                          // việc chơi trên màn riêng (vẽ, đánh quái…) xong lúc phố đang đóng: nhớ số sao cũ, về phố mới cho mọc
  function done(e) {
    if (!ok) return; try {
      const id = e.detail && e.detail.id, doi = kid !== G.KID, st = clamp(Math.floor(num(e.detail && e.detail.stars)) || 1, 1, 3), k = blockOf(C.missions.find(d => d.id === id) || C.jobs().find(d => d.id === id)) || (id === 'finale' ? 'plaza' : null); if (doi) for (const q in no) delete no[q]; if (doi || !S) load();
      const day = today(); if (S.d !== day) { S.d = day; S.n = 0; S.p = 0; } S.n++; if (k && C.blocks[k]) { if (!C.on) { if (no[k] == null) no[k] = S.s[k] || 0; } else if (shown[k] == null) shown[k] = S.s[k] || 0; S.s[k] = Math.min(MAX, (S.s[k] || 0) + st); } save(); if (S.n >= 3 && !S.p) moi = false;
      tDone = now; if (!C.on || C.in) return; const y = C.view.yaw, rx = cos(y), rz = -sin(y);
      for (const [s, t] of [[-1, .1], [1, .42]]) after(t, () => { shoot(P.x + rx * 3.4 * s, P.z + rz * 3.4 * s, .7, 38, -rx * s * 3.2, -rz * s * 3.2, 14, 3.4); bup(); });
      after(.95, () => { shoot(P.x, P.z, 6.2, 42, 0, 0, 3.2, 8.5); bup(.8); }); clap(P.x, P.z, 17, 3.6, 1.5);
    } catch (x) { console.warn('Ăn mừng', x); }
  }

  // ---------- diễu hành: sáu bạn trong một lưới có xương, đi hai vòng quanh sân quảng trường
  const ROAD = 2, X0 = 9.3, Z0 = 1.6, Z1 = 13.2, RR = 3.4, GAP = 2.75, SPEED = 2.9; let doan = null, moi = false, SX = 0;
  const LX = 2 * (X0 - RR), LZ = Z1 - Z0 - 2 * RR, LR = PI * RR / 2, LEN = 2 * LX + 2 * LZ + 4 * LR, at = { x: 0, z: 0, yaw: 0 };
  function where(s) {                                                    // đường vòng chữ nhật bo góc, đi từ góc tây bắc sang đông
    s = ((s % LEN) + LEN) % LEN; const L = [LX, LZ, LX, LZ], D = [[1, 0], [0, 1], [-1, 0], [0, -1]]; let x = -X0 + RR, z = Z0;
    for (let i = 0; i < 4; i++) { const [dx, dz] = D[i], [nx, nz] = D[(i + 1) % 4]; if (s < L[i]) { at.x = x + dx * s; at.z = z + dz * s; at.yaw = Math.atan2(dx, dz); return at; } s -= L[i]; x += dx * L[i]; z += dz * L[i]; if (s < LR) { const a = s / RR; at.x = x + dx * RR * sin(a) + nx * RR * (1 - cos(a)); at.z = z + dz * RR * sin(a) + nz * RR * (1 - cos(a)); at.yaw = Math.atan2(dx * cos(a) + nx * sin(a), dz * cos(a) + nz * sin(a)); return at; } s -= LR; x += (dx + nx) * RR; z += (dz + nz) * RR; }
    return at;
  }
  const BAND = [{ k: 'gau', c: '#b67b4c', c2: '#ffe2bd' }, { k: 'tho', c: '#fff6f0', c2: '#ffc2d4' }, { k: 'voi', c: '#9fb4d0', c2: '#c9d8ea' }, { k: 'meo', c: '#ffb052', c2: '#fff0d6' }, { k: 'ech', c: '#7ed957', c2: '#d5f7b8' }];
  function parade() {
    const Pn = [], Nn = [], Cn = [], In = [], si = [], bones = [], put = (parent, x, y, z, f) => { const b = new T.Bone(), i = bones.length; b.position.set(x, y, z); if (parent) parent.add(b); bones.push(b); const p = paint(); f(p); const o = Pn.length / 3; for (const v of p.P) Pn.push(v); for (const v of p.N) Nn.push(v); for (const v of p.K) Cn.push(v); for (const v of p.I) In.push(v + o); for (let j = 0; j < p.P.length / 3; j++) si.push(i); return b; };
    const RED = '#f0465a', GOLD = '#ffc62e', WH = '#fffaf0', INK = '#2b2140', list = [];
    BAND.forEach(({ k, c, c2 }, i) => {
      const y = .56, body = put(null, 0, 0, 0, p => {
        const coat = i === 0 ? '#3f7fe8' : RED; p.cyl(0, .5, 0, .54, 1.08, coat, { r2: .37, seg: 10 }); p.cyl(0, .5, 0, .56, .13, WH, { r2: .55, seg: 10, flat: 1 }); p.cyl(0, 1.38, 0, .42, .15, GOLD, { r2: .36, seg: 9, flat: 1 }); for (const q of [.8, 1.05]) for (const s of [-1, 1]) p.box(s * .13, q, .44 - (q - .8) * .22, .08, .08, .07, GOLD, { flat: 1 });
        if (k === 'meo') p.ball(0, .8, -.7, .12, c, { sz: 3, rx: .8, seg: 6 }); if (k === 'tho') p.ball(0, .72, -.55, .19, '#ffffff', { seg: 6 });
        // đầu
        const Y = 1.5 + y; p.ball(0, Y, 0, .61, c, { seg: 12, sy: .94 }); for (const s of [-1, 1]) {
          const ex = k === 'ech' ? .3 : .22, ey = k === 'ech' ? Y + .47 : Y + .05, ez = k === 'ech' ? .2 : .55; if (k === 'ech') p.ball(s * .3, Y + .45, .04, .21, c, { seg: 7 }); p.ball(s * ex, ey, ez, .088, INK, { seg: 6, flat: 1 }); p.ball(s * ex + .03, ey + .035, ez + .07, .032, '#ffffff', { seg: 4, flat: 1 }); p.ball(s * .38, Y - .15, .44, .11, '#ff9fb2', { seg: 5, sz: .4, flat: 1 });
          if (k === 'gau') p.ball(s * .47, Y + .4, -.05, .2, c, { seg: 7, sz: .6 }); if (k === 'meo') p.cone(s * .4, Y + .34, 0, .2, .42, c, { seg: 4, rz: -s * .3 }); if (k === 'tho') p.ball(s * .47, Y + .72, -.1, .14, c, { seg: 6, sy: 3, rz: -s * .3 }); if (k === 'voi') p.ball(s * .74, Y + .04, -.05, .44, c, { seg: 8, sz: .22, top: c2 });
        }
        if (k === 'voi') for (let j = 0; j < 3; j++) p.ball(0, Y - .1 - j * .17, .6 + (j === 2 ? .07 : 0), .17 - j * .015, c, { seg: 6 }); else if (k !== 'ech') { p.ball(0, Y - .14, .48, .23, c2, { seg: 7, sy: .75, sz: .7 }); p.ball(0, Y - .06, .65, .075, k === 'tho' ? '#ff7a9c' : INK, { seg: 5, flat: 1 }); } if (k !== 'voi') p.box(0, Y - .28, k === 'ech' ? .54 : .6, k === 'ech' ? .36 : .17, .045, .05, '#a8434f', { flat: 1 });
        // mũ đội nhạc
        const h = Y + (k === 'ech' ? .5 : .42), ht = i === 0 ? .85 : .55; p.cyl(0, h, 0, .36, ht, coat, { seg: 9, r2: .4, cap: 1 }); p.cyl(0, h, 0, .38, .13, GOLD, { seg: 9, flat: 1 }); p.box(0, h - .02, .36, .5, .06, .3, INK, { flat: 1 }); p.ball(0, h + ht + .2, 0, .17, i === 0 ? GOLD : '#ffffff', { seg: 6, sy: 1.6 }); p.ball(0, h + ht * .55, .37, .13, GOLD, { seg: 4, sz: .4, flat: 1 });
        if (k === 'tho') { p.cyl(0, .95, .98, .56, .46, WH, { rx: PI / 2, seg: 12, cap: 1 }); for (const z of [.96, 1.36]) p.cyl(0, .95, z, .6, .08, '#43b8ff', { rx: PI / 2, seg: 12, flat: 1 }); p.box(0, 1.15, .5, .9, .07, .07, WH); }
        if (k === 'voi') { p.cyl(0, 1.16, .62, .055, .8, GOLD, { rx: 1.35, seg: 6 }); p.cyl(0, 1.33, 1.36, .07, .36, GOLD, { rx: 1.35, r2: .34, seg: 9 }); }
        if (k === 'meo') { p.cyl(.02, .1, .56, .045, 3.7, WH, { seg: 5 }); p.ball(.02, 3.9, .56, .13, GOLD, { seg: 6 }); }
      });
      const part = {}; if (k === 'meo') part.flag = put(body, .02, 3.2, .56, p => { p.box(-.72, -.45, 0, 1.4, .95, .05, '#43b8ff', { flat: 1 }); p.ball(-.72, .03, 0, .27, '#ffd23f', { seg: 6, sz: .22, flat: 1 }); });
      for (const s of [-1, 1]) part[s < 0 ? 'legR' : 'legL'] = put(body, s * .23, .55, 0, p => { p.cyl(0, -.42, 0, .15, .44, WH, { seg: 6 }); p.box(0, -.55, .07, .3, .2, .48, INK, { flat: 1 }); });
      const arm = (s, n, f) => { part[n] = put(body, s * .43, 1.4, .02, p => { p.cyl(0, -.6, 0, .125, .6, i === 0 ? '#3f7fe8' : RED, { seg: 6 }); p.ball(0, -.68, 0, .16, WH, { seg: 6, flat: 1 }); if (f) f(p); }); };
      arm(1, 'armL', k === 'tho' ? p => { p.cyl(0, -.7, .05, .035, .62, '#c98a4b', { rx: PI / 2, seg: 5 }); p.ball(0, -.7, .7, .13, '#ffffff', { seg: 6 }); } : k === 'ech' ? p => p.cyl(-.1, -.74, .02, .36, .06, GOLD, { rz: PI / 2, seg: 10, cap: 1 }) : null); arm(-1, 'armR', k === 'gau' ? p => { p.cyl(0, -.74, -.2, .04, 1.35, WH, { rx: PI / 2, seg: 5 }); p.ball(0, -.74, 1.2, .16, GOLD, { seg: 6 }); p.ball(0, -.74, -.22, .1, GOLD, { seg: 5 }); } : k === 'tho' ? p => { p.cyl(0, -.7, .05, .035, .62, '#c98a4b', { rx: PI / 2, seg: 5 }); p.ball(0, -.7, .7, .13, '#ffffff', { seg: 6 }); } : k === 'ech' ? p => p.cyl(.16, -.74, .02, .36, .06, GOLD, { rz: PI / 2, seg: 10, cap: 1 }) : null);
      list.push({ k, body, ...part, ox: 0, oz: 0, z: 0, s: 1.06 });
    });
    // xe hoa: bánh kem ba tầng, ngôi sao và bóng bay
    const cart = put(null, 0, 0, 0, p => {
      p.soft(0, .42, 0, 1.9, .5, 2.4, '#ff8fc0', { b: .16 }); p.box(0, .72, 0, 2, .12, 2.5, WH, { flat: 1 }); for (const s of [-1, 1]) for (let j = 0; j < 4; j++) p.ball(s * .98, .68, -.9 + j * .6, .15, PAL[(j * 2 + 1) % 7], { seg: 5, flat: 1 }); p.cyl(0, .55, 1.2, .05, .9, WH, { rx: 1.3, seg: 5 });
      p.cyl(0, .84, 0, .78, .5, '#fff0d6', { seg: 12 }); p.cyl(0, 1.3, 0, .82, .12, '#ff7fa8', { seg: 12, flat: 1, cap: 1 }); p.cyl(0, 1.42, 0, .5, .42, '#fff0d6', { seg: 10 }); p.cyl(0, 1.8, 0, .54, .11, '#43b8ff', { seg: 10, flat: 1, cap: 1 }); for (let j = 0; j < 6; j++) p.ball(cos(j * 1.047) * .62, 1.48, sin(j * 1.047) * .62, .1, '#f0465a', { seg: 5 });
      for (const [x, z, h, c] of [[-.75, -.95, 2.7, PAL[0]], [.75, -.95, 2.9, PAL[1]], [0, -1.05, 3.3, PAL[5]]]) { p.box(x, .8, z, .03, h - 1.2, .03, WH, { flat: 1 }); p.ball(x, h, z, .42, c, { seg: 8, sy: 1.15 }); }
    });
    const st = put(cart, 0, 2.45, 0, p => { const s = new T.Shape(); for (let i = 0; i < 10; i++) { const a = i * PI / 5 + PI / 2, r = i % 2 ? .26 : .56; s[i ? 'lineTo' : 'moveTo'](cos(a) * r, sin(a) * r); } p.raw(new T.ExtrudeGeometry(s, { depth: .2, bevelEnabled: false }).translate(0, 0, -.1), 0, 0, 0, 1, 1, 1, GOLD, { flat: 1 }); });
    const wh = [.75, -.75].map(z => put(cart, 0, .36, z, p => { for (const s of [-1, 1]) { p.cyl(s * .98 + .09, 0, 0, .36, .18, '#7a5ad0', { rz: PI / 2, seg: 10, cap: 1 }); p.box(s * 1.08, -.05, 0, .06, .1, .56, GOLD, { flat: 1 }); } })); list.push({ k: 'xe', body: cart, star: st, wh, ox: 0, oz: 0, z: 0, s: 1 });
    const g = new T.BufferGeometry(), nv = si.length, A = new Uint16Array(nv * 4), B = new Float32Array(nv * 4); for (let i = 0; i < nv; i++) { A[i * 4] = si[i]; B[i * 4] = 1; } g.setAttribute('position', new T.Float32BufferAttribute(Pn, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(Nn, 3)); g.setAttribute('color', new T.Float32BufferAttribute(Cn, 3)); g.setAttribute('skinIndex', new T.BufferAttribute(A, 4)); g.setAttribute('skinWeight', new T.BufferAttribute(B, 4)); g.setIndex(In);
    const mesh = new T.SkinnedMesh(g, new T.MeshLambertMaterial({ vertexColors: true })), rootB = new T.Group(); list.forEach(o => rootB.add(o.body)); mesh.bind(new T.Skeleton(bones, bones.map(() => new T.Matrix4())), new T.Matrix4()); mesh.frustumCulled = false; mesh.visible = false; root.add(mesh); doan = { mesh, rootB, list, tris: In.length / 3 };
  }
  // khúc nhạc đi đều tự viết: 32 nốt móc đơn (0 = nghỉ)
  const NHAC = [523, 0, 523, 587, 659, 0, 523, 0, 784, 0, 659, 0, 523, 0, 392, 0, 440, 0, 440, 523, 587, 0, 440, 0, 587, 659, 587, 494, 523, 0, 0, 0], BAS = [131, 196, 131, 196, 131, 196, 165, 196, 175, 220, 147, 220, 196, 247, 131, 131], NHIP = .235;
  function begin() {
    if (tour || !doan || !C.on || C.in || C.busy) return false; const b = C.blocks.plaza; if (!b) return false; tour = { t: 0, b, step: -1, sL: 0, quit: 0, clap: 0 }; if (W.goal && moi && W.goal.x === b.x && W.goal.z === b.z + 8) C.trailTo(null); C.scene.add(doan.rootB); doan.mesh.visible = true; for (const o of doan.list) { o.z = 0; o.ox = o.oz = 0; o.body.visible = true; o.body.scale.setScalar(.001); C.shadow(o.body, o.k === 'xe' ? 1.6 : .9); } tPick = 0; document.dispatchEvent(new CustomEvent('city:dieuhanh', { detail: { on: true } })); return true;
  }
  function finish() { if (!tour) return; tour = null; tPick = 0; doan.mesh.visible = false; C.scene.remove(doan.rootB); for (const o of doan.list) C.unshadow(o.body); document.dispatchEvent(new CustomEvent('city:dieuhanh', { detail: { on: false } })); }
  const markP = () => { if (S.p) return; S.d = today(); S.n = Math.max(S.n, 3); S.p = 1; save(); };
  function march(dt) {
    const R = tour, end = ROAD * LEN / SPEED + 1.2; if (C.busy && !R.quit) R.quit = R.t; R.t += dt; const t = R.t; if (t > end * .55) markP();
    const out = R.quit ? (t - R.quit) * 2.6 : (t - end) * 1.1; let live = false; const bx = R.b.x, bz = R.b.z, head = LX * .5 + t * SPEED, ph = t / NHIP * PI / 2, L = doan.list;
    for (let i = 0; i < L.length; i++) {
      const o = L[i], born = i * GAP / SPEED * .55, u = clamp((t - .2 - born) * 1.8, 0, 1), v = clamp(1 - Math.max(0, R.quit ? out : out - i * .22), 0, 1); const z0 = o.z; o.z = Math.min(nay(u), v); if (v > 0) live = true; if (u > 0 && z0 === 0 && !R.quit) { const w = where(head - i * GAP); shoot(bx + w.x, bz + w.z, .8, 10, 0, 0, 6, 2.4); } if (!R.quit && v < .5 && !o.bye) { o.bye = 1; shoot(o.body.position.x, o.body.position.z, 1, 16, 0, 0, 9, 3); bup(.6); } if (v === 1) o.bye = 0;
      const w = where(head - i * GAP - (o.k === 'xe' ? .5 : 0)), x = bx + w.x, z = bz + w.z, dx = x - P.x, dz = z - P.z, d = hyp(dx, dz), far = o.k === 'xe' ? 2.7 : 2, q = P.x < 400 && d < far ? (far - d) / Math.max(d, .3) : 0, e = 1 - Math.exp(-dt * 6);     // bé đứng giữa đường thì đoàn lách qua
      o.ox += (dx * q - o.ox) * e; o.oz += (dz * q - o.oz) * e; const s = sin(ph + i * PI), up = Math.abs(cos(ph)) * .11, B = o.body; B.position.set(x + o.ox, .14 + (o.k === 'xe' ? 0 : up), z + o.oz); B.rotation.set(0, w.yaw, o.k === 'xe' ? 0 : s * .05); B.scale.setScalar(Math.max(.001, o.z * o.s)); B.visible = o.z > .05;
      if (o.k === 'xe') { o.star.rotation.y = t * 2.2; o.star.position.y = 2.5 + sin(t * 3) * .08; for (const a of o.wh) a.rotation.x = head / .36; continue; }
      o.legL.rotation.x = s * .62; o.legR.rotation.x = -s * .62; const beat = Math.abs(sin(ph)), hit = Math.abs(cos(ph));
      if (o.k === 'gau') { o.armL.rotation.set(-s * .7, 0, .2); o.armR.rotation.set(-2.1 + sin(ph) * .5, 0, -.35); }
      else if (o.k === 'tho') { o.armL.rotation.set(-.85 - Math.max(0, s) * .65, 0, -.05); o.armR.rotation.set(-.85 - Math.max(0, -s) * .65, 0, .05); }
      else if (o.k === 'voi') { o.armL.rotation.set(-1.45, 0, -.42); o.armR.rotation.set(-1.45, 0, .42); }
      else if (o.k === 'meo') { o.armL.rotation.set(-1.15, 0, -.62); o.armR.rotation.set(-1.15, 0, .62); o.flag.rotation.y = sin(t * 4) * .22; }
      else { o.armL.rotation.set(-1.35, 0, .28 - hit * .62); o.armR.rotation.set(-1.35, 0, -.28 + hit * .62); void beat; }
    }
    const k = Math.floor(t / NHIP); if (k !== R.step && !R.quit && t < end) {      // nhạc theo bước chân, bé đứng xa thì nhỏ dần, đang có lời thì rất nhỏ
      R.step = k; const vol = clamp(1.25 - hyp(P.x - bx, P.z - bz - 7) / 46, 0, 1) * (G.isSpeaking() ? .22 : 1); if (vol > .03) { const n = NHAC[k % 32]; if (n) { note(n, .26, 'square', .028 * vol); note(n * 2, .2, 'triangle', .035 * vol); } if (k % 2 === 0) { note(BAS[(k >> 1) % 16], .24, 'triangle', .13 * vol); note(105, .13, 'sine', .15 * vol, 45); } xi(k % 2 ? .07 : .035, k % 2 ? 3200 : 4200, (k % 2 ? .06 : .028) * vol); }
      if (t > R.clap) { R.clap = t + 6; clap(bx, bz + 6, 24, 4.2, .1); }
    }
    if (!R.quit && t >= end && !R.fin) { R.fin = 1; if (hyp(P.x - bx, P.z - bz) < 60) { shoot(bx - 5, bz + 7, 1, 45, 1, 0, 15, 4); shoot(bx + 5, bz + 7, 1, 45, -1, 0, 15, 4); bup(); } }
    if (!live || (R.quit && t - R.quit > .5)) { const f = R.fin; finish(); if (f && free() && !W.goal) { let b = null, bd = 1e9; for (const n of W.npcs) if (n.bang) { const d = hyp(n.x - P.x, n.z - P.z); if (d < bd) { bd = d; b = n; } } if (b) C.trailTo(b); } }
  }
  let tMoi = 0; function invite() {                                       // đủ 3 việc hôm nay: bé rảnh thì mời một câu, bé tới gần quảng trường là đoàn ra
    if (S.n < 3 || S.p || tour || !doan || now < tMoi) return; tMoi = now + .4; if (S.d !== today()) { S.n = 0; return; } const b = C.blocks.plaza; if (!b || P.car || !free() || G.isSpeaking() || now - tDone < 7.5 || bay.length || shot || che()) return;
    const d = hyp(P.x - b.x, P.z - b.z - 6); if (!moi) { moi = true; tMoi = now + 2.2; if (d > 24) C.trailTo({ x: b.x, z: b.z + 8 }); G.say(LOI[G.KID] || LOI.bum); return; } if (d < 24) begin();
  }

  function reset() { hen.length = 0; bay.length = 0; unshot(); if (tour) finish(); if (sao) { sao.count = 0; sao.visible = false; } if (giay) { giay.visible = false; for (let i = 0; i < NG; i++) gA.o.setW(i, -99); gA.o.needsUpdate = true; } for (const n of W.npcs) if (n._vo) { n._vo.b = -1; n._vo.w = 0; } }
  C.phaohoa = { get goc() { return root; },
    sao: k => (S && S.s[k]) || 0, muc: k => level((S && S.s[k]) || 0), ban: (x, z, y = 1, n = 40) => { shoot(x, z, y, n); bup(); }, votay: (x, z, r, s) => clap(x, z, r, s), dieuhanh: () => begin(),
    info: () => ({ S, shown, tour: tour && tour.t, moi, bay: bay.length, hen: hen.length, shot: !!shot, tris: Object.fromEntries(Object.entries(K).map(([k, q]) => [k, q.tris])), dang: Object.fromEntries(Object.entries(K).map(([k, q]) => [k, q.act.length])), doan: doan && doan.tris }), plan,
  };
  C.sys({
    id: 'phaohoa',
    init() {
      T = window.THREE; U = { uT: { value: 0 }, uBe: { value: new T.Vector3() }, uPal: { value: PAL.map(c => new T.Color(c)) } }; CM = mau.map(c => new T.Color(c)); m4 = new T.Object3D(); root = new T.Group(); root.visible = true; C.scene.add(root); build(); paper(); star(); parade(); ok = true; document.addEventListener('city:done', done);
    },
    open() { if (!ok) return; now = C.now || 0; reset(); if (kid !== G.KID) for (const k in no) delete no[k]; load(); shown = { ...S.s }; let co = false; for (const k in no) { if (S.s[k]) { shown[k] = Math.min(no[k], S.s[k]); co = true; } delete no[k]; } for (const k in K) { for (const o of K[k].act) { o.on = false; o.g = 0; } K[k].act.length = 0; K[k].live = true; } refresh(); moi = false; tXem = 0; tDone = co ? now : now - 4; root.visible = true; },
    close() { if (!ok) return; reset(); root.visible = false; },
    tick(t, dt) {
      now = t; if (!ok || !S) return; if (kid !== G.KID) C.syss.phaohoa.open();      // đổi bé ngay trong phố
      const off = !!C.in; root.visible = !off; if (off) { if (hen.length) hen.length = 0; if (shot) unshot(); return; } U.uT.value = t; U.uBe.value.set(C.view.x, C.view.y, C.view.z);
      if (C.busy) { if (hen.length) hen.length = 0; if (bay.length) { for (const b of bay) shown[b.o.block] = S.s[b.o.block]; bay.length = 0; tPick = 0; } if (shot) unshot(); if (giay.visible) giay.visible = false; }
      else { if (hen.length) run(); if (t - tDone > 1.7 && t > tXem) { tXem = t + .3; if (!che()) reveal(); } invite(); if (giay.visible && t > gEnd) giay.visible = false; }
      if (shot && (t > shot.t || P.v > .4 || P.path || C.touched !== shot.tap || hyp(P.x - shot.x, P.z - shot.z) > .5 || P.frozen)) { if (t > shot.t && !shot.ve) { shot.ve = 1; shot.t = t + 1; const b = G.KID === 'bean'; C.shot((shot.c = { x: P.x, z: P.z, y: 2, yaw: b ? 0 : shot.yaw, dist: b ? 17 : 13.5, pitch: b ? .72 : .42 })); } else unshot(); }
      if (cho.length) { all.push(...plan(cho.pop())); tPick = 0; }
      if (t > tPick) { tPick = t + .33; pick(); } draw(dt); if (bay.length || sao.visible) fly(); if (tour) march(dt);
    },
    lines: (h, s, k) => (k === 'bean' ? [LOI.bean] : k === 'bum' ? [LOI.bum] : [LOI.bum, LOI.bean]),
  });
})();


// ===== Hệ thống: đồ sưu tầm. 30 huy hiệu lơ lửng ở các khu, chạm là nhặt; sổ sưu tầm mở bằng nút 🏅 =====
// Đủ 5, 10, 20, 30 thì có pháo hoa và một thứ mọc lên mãi ở quảng trường. Không đếm ngược, không mất.
// Mọi huy hiệu là MỘT InstancedMesh, quầng sáng một cái nữa; hình 30 huy hiệu nằm chung một tấm ảnh.
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, EN = C.EN, hyp = Math.hypot, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const K = '#2b2140', KEY = 'city_suutam', st = (w = 4.5) => `stroke="${K}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
  const pa = (d, f, w) => `<path d="${d}" fill="${f}" ${st(w)}/>`, ci = (x, y, r, f, w) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${st(w)}/>`, el = (x, y, a, b, f, w, t = '') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${st(w)} ${t}/>`, re = (x, y, w, h, r, f, s) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${st(s)}/>`;
  const dot = (x, y, r, f = K) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`, face = (x, y, g = 9) => dot(x - g, y, 3.6) + dot(x + g, y, 3.6) + `<path d="M${x - 5} ${y + 6}q5 5 10 0" fill="none" ${st(3)}/>`;
  const star = (x, y, R, k = .48) => Array.from({ length: 10 }, (_, i) => { const a = i * PI / 5 - PI / 2, r = i % 2 ? R * k : R; return (i ? 'L' : 'M') + (x + Math.cos(a) * r).toFixed(1) + ' ' + (y + Math.sin(a) * r).toFixed(1); }).join('') + 'z';
  const gear = Array.from({ length: 32 }, (_, i) => { const a = (i - .5) * PI / 16, r = i % 4 < 2 ? 34 : 25; return (i ? 'L' : 'M') + (50 + Math.cos(a) * r).toFixed(1) + ' ' + (50 + Math.sin(a) * r).toFixed(1); }).join('') + 'z';
  // [id, khu, x, z (toạ độ trong khu), nền, hình]. Chỗ thật được kiểm lúc mở phố; vướng thì dời sang ô trống gần nhất.
  const LIST = [
    ['so', 'beach', -3, -10, '#8fdcf5', pa('M50 24C70 24 82 42 78 56L60 74H40L22 56C18 42 30 24 50 24z', '#ffb3c7') + `<path d="M50 26V72M36 30L44 72M64 30L56 72M24 44L40 70M76 44L60 70" fill="none" ${st(3)}/>` + re(38, 71, 24, 9, 4, '#ff8fab')],
    ['cua', 'beach', 12, -10, '#ffe3a1', `<path d="M30 60L18 66M31 68L21 77M70 60L82 66M69 68L79 77M32 48L23 38M68 48L77 38" fill="none" ${st(5)}/>` + pa('M14 36A11 11 0 1 1 31 32L23 30z', '#ff6b57') + pa('M86 36A11 11 0 1 0 69 32L77 30z', '#ff6b57') + el(50, 58, 23, 18, '#ff7a63') + face(50, 55)],
    ['tau', 'port', 10, -2, '#bfe9ff', re(54, 24, 10, 18, 2, '#ff5d5d') + re(36, 38, 34, 18, 3, '#fffaf0') + dot(45, 47, 4, '#4db8f0') + dot(59, 47, 4, '#4db8f0') + pa('M16 55H84L74 75H28z', '#3f6fd8') + `<path d="M14 81q6-5 12 0t12 0 12 0 12 0 12 0 12 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`],
    ['carot', 'farm', 4, -9, '#c9f0a4', pa('M50 32C42 14 32 22 40 34M50 32C50 10 60 10 56 32M50 32C62 14 72 22 60 35', '#5bbf50') + pa('M33 38Q50 26 67 38Q64 66 50 86Q36 66 33 38z', '#ff9238') + `<path d="M36 50h11M64 58H54M42 68h8" fill="none" ${st(3.5)}/>`],
    ['gacon', 'farm', -12, -4, '#ffdca8', pa('M46 24q4-10 8 0', '#ffd23f') + ci(50, 52, 27, '#ffd84d') + pa('M25 50q-10 10 2 17z', '#ffc21f') + pa('M75 50q10 10-2 17z', '#ffc21f') + dot(41, 46, 4) + dot(59, 46, 4) + pa('M44 53H56L50 61z', '#ff8a3d', 3.5) + `<path d="M42 79v8M58 79v8" ${st(5)}/>`],
    ['nam', 'camp', 15, 12, '#bfe8b0', pa('M39 52H61L64 80Q50 87 36 80z', '#fff3df') + pa('M16 54C16 10 84 10 84 54Q50 64 16 54z', '#ff5d5d') + dot(36, 36, 6, '#fff') + dot(58, 29, 5, '#fff') + dot(66, 45, 6, '#fff') + dot(46, 48, 4, '#fff') + face(50, 68, 7)],
    ['tenlua', 'space', -7, -5, '#5a5fb5', pa('M34 52L20 72L36 70z', '#ff5d5d') + pa('M66 52L80 72L64 70z', '#ff5d5d') + pa('M42 74L50 92L58 74z', '#ffb52e') + pa('M50 10C68 26 70 52 62 74H38C30 52 32 26 50 10z', '#fffaf0') + pa('M50 10C58 17 62 24 64 32H36C38 24 42 17 50 10z', '#ff5d5d') + ci(50, 48, 9, '#7fd8ff')],
    ['hanhtinh', 'space', 8, -5, '#2f3a7a', dot(20, 26, 3, '#fff') + dot(80, 74, 3, '#fff') + dot(76, 22, 2.5, '#ffe9a0') + `<ellipse cx="50" cy="52" rx="39" ry="11" fill="none" stroke="${K}" stroke-width="12" transform="rotate(-18 50 52)"/><ellipse cx="50" cy="52" rx="39" ry="11" fill="none" stroke="#ffd97a" stroke-width="5" transform="rotate(-18 50 52)"/>` + pa('M27 52A23 23 0 1 1 73 50Q52 64 27 59z', '#b48cff') + pa('M29 60Q50 65 72 51A23 23 0 0 1 29 60z', '#9b6fe8') + dot(42, 42, 5, '#d6bfff')],
    ['ca', 'aqua', 9, -4, '#9be8f2', pa('M66 50L88 32V68z', '#ff8a3d') + pa('M44 30Q54 14 64 32z', '#ff8a3d') + el(44, 50, 30, 21, '#ffb03a') + `<path d="M48 33Q58 50 48 67" fill="none" stroke="#fff" stroke-width="8"/><path d="M42 31Q53 50 42 69M55 32Q64 50 55 68" fill="none" ${st(3)}/>` + dot(28, 45, 5) + dot(29.5, 43.5, 1.8, '#fff') + `<path d="M18 57q6 4 11 1" fill="none" ${st(3)}/>`],
    ['banh', 'bakery', -11, -12, '#d5f0ff', pa('M26 54H74L66 84H34z', '#ffb35c') + `<path d="M40 57l3 25M50 57v25M60 57l-3 25" ${st(3)}/>` + pa('M22 55Q16 42 30 40Q30 26 44 28Q52 16 62 28Q74 30 70 41Q84 43 78 55z', '#ff9fc4') + ci(53, 20, 7, '#ff4d5e') + dot(36, 45, 3, '#fff') + dot(52, 38, 3, '#ffd23f') + dot(64, 47, 3, '#7fd8ff')],
    ['but', 'school', -9, -5, '#ffe08a', `<g transform="rotate(45 50 50)">` + re(41, 10, 18, 12, 5, '#ff8fab') + re(41, 21, 18, 7, 0, '#c9d2e0') + re(41, 28, 18, 42, 0, '#4db8f0') + `<path d="M47 29v40M53 29v40" stroke="#2f8fc9" stroke-width="2.5"/>` + pa('M41 70H59L50 92z', '#ffe0b0') + pa('M46.5 83H53.5L50 92z', K, 2) + '</g>'],
    ['sach', 'library', 9, -11, '#ffc9a3', pa('M10 32Q32 22 50 34Q68 22 90 32V76Q68 66 50 78Q32 66 10 76z', '#6a4bd0') + pa('M16 28Q34 20 50 32V72Q34 62 16 69z', '#fffaf0') + pa('M84 28Q66 20 50 32V72Q66 62 84 69z', '#fffaf0') + `<path d="M24 38q10-3 18 2M24 48q10-3 18 2M24 58q10-3 18 2" fill="none" stroke="#a9b2cc" stroke-width="3.5" stroke-linecap="round"/><path d="${star(67, 47, 11)}" fill="#ffd23f" ${st(3)}/>`],
    ['khunglong', 'museum', 6, -10, '#ffe0a0', pa('M22 80Q8 62 26 50Q42 42 47 34Q42 14 62 13Q82 14 81 28Q80 38 64 39Q70 58 64 80H53V69H39V80z', '#4fc28a') + dot(65, 24, 4) + `<path d="M66 32q8 1 12-3" fill="none" ${st(3)}/>` + dot(33, 60, 4.5, '#ffd23f') + dot(47, 53, 4, '#ffd23f') + dot(53, 41, 3, '#ffd23f')],
    ['tim', 'hospital', 3, -9, '#c4f1dc', pa('M50 84C10 56 14 22 36 22Q46 22 50 34Q54 22 64 22C86 22 90 56 50 84z', '#ff5d7a') + `<path d="M50 40v26M37 53h26" stroke="#fff" stroke-width="10" stroke-linecap="round"/>`],
    ['duahau', 'market', 0, -6, '#fff0b8', pa('M10 40H90A40 40 0 0 1 10 40z', '#3fa957') + `<path d="M17 40H83A33 33 0 0 1 17 40z" fill="#e8ffd8"/><path d="M22 40H78A28 28 0 0 1 22 40z" fill="#ff5d6b"/><path d="M10 40H90" ${st()}/>` + dot(37, 50, 3.4) + dot(50, 57, 3.4) + dot(63, 50, 3.4) + dot(50, 47, 3.4)],
    ['sao', 'plaza', 12, -11, '#ff8a7a', pa(star(50, 53, 38, .52), '#ffd23f') + face(50, 53, 8)],
    ['meo', 'home', 12.6, 6.8, '#c8efb0', pa('M22 48L20 17L43 31z', '#ff9f4a') + pa('M78 48L80 17L57 31z', '#ff9f4a') + el(50, 55, 32, 28, '#ffb566') + `<path d="M50 28v11M40 30l2 9M60 30l-2 9" ${st(4)}/>` + dot(37, 52, 4.4) + dot(63, 52, 4.4) + pa('M46 60H54L50 65z', '#ff7a8f', 3) + `<path d="M50 65q-6 8-11 2M50 65q6 8 11 2M22 60H9M23 68l-12 4M78 60h13M77 68l12 4" fill="none" ${st(3)}/>`],
    ['banhrang', 'robot', 16, 6, '#a7ecdf', pa(gear, '#ff9f43') + ci(50, 50, 13, '#fffaf0')],
    ['giotnuoc', 'fire', 10, -5, '#ffb09a', pa('M50 12Q80 48 76 62A26 25 0 0 1 24 62Q20 48 50 12z', '#4db8f0') + `<path d="M34 56q0 13 10 17" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>` + face(53, 57, 8)],
    ['hoa', 'park', 10, -2, '#a9e58c', Array.from({ length: 6 }, (_, i) => ci((50 + Math.cos(i * PI / 3) * 21).toFixed(1), (50 + Math.sin(i * PI / 3) * 21).toFixed(1), 13, i % 2 ? '#ff8fc0' : '#ffb3d6')).join('') + ci(50, 50, 14, '#ffd23f') + face(50, 48, 5)],
    ['bongbay', 'park', 0, -6, '#bfe6ff', `<path d="M36 58Q40 74 50 90M66 56Q62 74 50 90" fill="none" ${st(3)}/>` + el(35, 38, 18, 22, '#ff6b7d') + el(65, 36, 18, 22, '#ffd23f') + dot(29, 30, 4, '#fff') + dot(59, 28, 4, '#fff')],
    ['oto', 'garage', 8, -4, '#ffd9a0', pa('M28 48L36 28H64L74 48z', '#c9f0ff') + `<path d="M50 28v20" ${st(4)}/>` + re(12, 46, 76, 24, 9, '#ff5d5d') + ci(31, 71, 10, '#4b5164') + ci(69, 71, 10, '#4b5164') + dot(31, 71, 3.5, '#fff') + dot(69, 71, 3.5, '#fff') + dot(80, 55, 4, '#ffe680')],
    ['thu', 'post', -7, -11, '#ffc2c9', re(14, 28, 72, 48, 5, '#fffaf0') + `<path d="M16 31L50 57L84 31M16 74L38 50M84 74L62 50" fill="none" ${st(4)}/>` + pa('M50 66C38 57 40 46 46 46Q49 46 50 50Q51 46 54 46C60 46 62 57 50 66z', '#ff4d5e', 3.5)],
    ['notnhac', 'music', 9, -3, '#e3c9ff', pa('M36 22L76 14V30L44 37V70H36z', '#7a4fe0') + pa('M68 16H76V62H68z', '#7a4fe0') + el(33, 72, 13, 10, '#9b6fe8', 4.5, 'transform="rotate(-18 33 72)"') + el(65, 64, 13, 10, '#9b6fe8', 4.5, 'transform="rotate(-18 65 64)"')],
    ['chan', 'zoo', 0, -2, '#ffe2b0', el(50, 64, 22, 18, '#a8693c') + el(22, 46, 9, 12, '#a8693c', 4.5, 'transform="rotate(-20 22 46)"') + el(40, 29, 9, 13, '#a8693c') + el(61, 29, 9, 13, '#a8693c') + el(79, 46, 9, 12, '#a8693c', 4.5, 'transform="rotate(20 79 46)"')],
    ['kem', 'icecream', -3, -6, '#bff0e2', pa('M32 52H68L50 92z', '#f0b05c') + `<path d="M39 54L55 80M61 54L45 80" ${st(3)}/>` + ci(36, 44, 15, '#fff0a8') + ci(64, 44, 15, '#a9e8c9') + ci(50, 29, 17, '#ff9fc4') + ci(50, 11, 6, '#ff4d5e', 4)],
    ['tauhoa', 'train', -14, 11, '#cfeaff', re(56, 22, 28, 40, 4, '#3f6fd8') + re(63, 29, 14, 14, 2, '#fff3b0', 3.5) + pa('M22 26H36L33 42H25z', K) + re(16, 40, 42, 22, 9, '#ff5d5d') + re(14, 60, 72, 9, 3, '#ffd23f') + ci(30, 75, 9, '#5b6478') + ci(50, 75, 9, '#5b6478') + ci(72, 73, 11, '#5b6478') + dot(16, 18, 5, '#fff') + dot(27, 12, 6, '#fff')],
    ['khoi', 'build', 8, -5, '#ffe9a8', re(14, 52, 34, 32, 4, '#4db8f0') + re(52, 52, 34, 32, 4, '#7ed957') + re(33, 17, 34, 32, 4, '#ff7a6b') + pa(star(50, 33, 9), '#ffd23f', 3) + dot(31, 68, 6, '#fff') + `<path d="M62 75L69 61L76 75z" fill="#fff"/>`],
    ['mau', 'art', 9, -10, '#ffd3e4', pa('M50 16C78 16 90 36 86 52C83 64 70 58 64 64C58 72 68 82 52 85C26 86 12 66 13 48C15 28 32 16 50 16z', '#f2c48a') + dot(34, 36, 7, '#ff5d5d') + dot(53, 28, 7, '#ffd23f') + dot(71, 39, 7, '#4db8f0') + dot(27, 54, 7, '#7ed957') + dot(36, 70, 7, '#b48cff')],
    ['cauvong', 'art', -9, -3, '#c4e8ff', ['#ff6b6b', '#ffb03a', '#ffe14d', '#6cc95a', '#4db8f0'].map((c, i) => `<path d="M${14 + i * 7} 66A${36 - i * 7} ${40 - i * 7} 0 0 1 ${86 - i * 7} 66" fill="none" stroke="${c}" stroke-width="7.6"/>`).join('') + `<path d="M10.5 66A39.5 43.5 0 0 1 89.5 66" fill="none" ${st(4)}/>` + pa('M8 72a9 9 0 0 1 9-10a11 11 0 0 1 20 1a9 9 0 0 1 4 15H14a8 8 0 0 1-6-6z', '#fff') + pa('M59 72a9 9 0 0 1 9-10a11 11 0 0 1 20 1a9 9 0 0 1 4 15H65a8 8 0 0 1-6-6z', '#fff')],
  ].map(([id, block, bx, bz, bg, art], i) => ({ id, block, bx, bz, bg, art, i, x: 0, z: 0, near: 0 }));
  const N = LIST.length, IDS = new Set(LIST.map(b => b.id)), MILE = [5, 10, 20, 30];
  const medal = b => `<svg viewBox="-6 -6 112 112"><circle cx="50" cy="50" r="52" fill="#ffc53a" ${st(5)}/><circle cx="50" cy="50" r="42" fill="${b.bg}" stroke="#d98f12" stroke-width="3"/><g transform="translate(12 12) scale(.76)">${b.art}</g></svg>`;
  const VI = { first: 'Con tìm được huy hiệu rồi! Trong phố còn nhiều lắm.', 5: 'Năm huy hiệu rồi! Quảng trường có bóng bay.', 10: 'Mười huy hiệu rồi! Quảng trường có chong chóng to.', 20: 'Hai mươi huy hiệu rồi! Quảng trường có cầu vồng.', 30: 'Đủ ba mươi huy hiệu rồi! Cúp vàng của con đây.' };
  const BE = { first: EN('You found a badge!'), 5: EN('Five badges! Look, balloons!'), 10: EN('Ten badges! A big pinwheel!'), 20: EN('Twenty badges! Look, a rainbow!'), 30: EN('Thirty badges! A gold cup!') };
  const L = () => (G.KID === 'bean' ? BE : VI), level = n => MILE.filter(m => n >= m).length;

  // ---------- sổ: { got: [mã huy hiệu], shown: đã ăn mừng tới mốc nào }. Dữ liệu lạ thì bỏ qua phần hỏng
  let got = new Set(), shown = 0, kid = '';
  const load = () => { let s = G.LS.get(KEY, null); if (!s || typeof s !== 'object') s = {}; got = new Set((Array.isArray(s.got) ? s.got : []).filter(a => IDS.has(a))); shown = clamp(Math.floor(+s.shown) || 0, 0, level(got.size)); kid = G.KID; };
  const save = () => { if (kid === G.KID) G.LS.set(KEY, { got: [...got], shown }); };

  // ---------- chỗ đặt: loang từ sân chơi để chắc bé đi tới được, tránh sân, nhân vật, trò, cửa nhà, chỗ đậu xe
  let placed = false;
  function place() {
    placed = true; const far = (x, z, o, d) => hyp(o.x - x, o.z - z) >= d, toys = Object.values(C.toys).filter(y => !y.room && y.x != null), rooms = Object.values(C.rooms).filter(r => r.dx != null), cars = C.garageSpots || [];
    const ok = (x, z) => C.W.npcs.every(n => far(x, z, n.home || n, 3) && [...(n.walk || []), ...(n.viec || [])].every(w => far(x, z, w, 2))) && toys.every(y => far(x, z, y, 2.4)) && rooms.every(r => far(x, z, { x: r.dx, z: r.dz }, 2.8)) && cars.every(c => far(x, z, c, 3.6));
    const NC = 1.5, at = v => (Math.floor((v + C.HALF) / NC) + .5) * NC - C.HALF, seen = {};      // đúng lưới ô của C.path, nên chạm vào là nhân vật tự đi tới nơi
    for (const b of LIST) {
      const B = C.blocks[b.block]; if (!B) { b.off = true; continue; }
      if (!seen[b.block]) { const m = seen[b.block] = new Map(), q = [at(B.x), at(B.z + 8)]; while (q.length) { const z = q.pop(), x = q.pop(), k = x + ',' + z; if (Math.abs(x - B.x) > 17.4 || Math.abs(z - B.z) > 17.4 || m.has(k) || !C.free(x, z, .87)) continue; m.set(k, [x, z]); q.push(x + NC, z, x - NC, z, x, z + NC, x, z - NC); } }
      const l = [...seen[b.block].values()].map(([x, z]) => [x, z, hyp(x - B.x - b.bx, z - B.z - b.bz)]).filter(([x, z]) => Math.abs(x - B.x) <= 16.5 && Math.abs(z - B.z) <= 16.5 && (Math.abs(x - B.x) > 12 || z - B.z < -1)).sort((a, c) => a[2] - c[2]);
      const t = l.find(([x, z]) => ok(x, z) && LIST.every(o => o === b || !o.x || far(x, z, o, 4)) && Math.abs(C.openYaw(x, z, 13.5, 0, .42)) < .01) || l[0]; if (!t) { b.off = true; continue; } b.x = t[0]; b.z = t[1];
    }
  }

  // ---------- hình: đồng huy hiệu, quầng sáng, pháo hoa
  const COL = 6, ROW = 5, R = .86; let T, coin, halo, cell, glow, fw = null;
  function sheet() {
    const cv = document.createElement('canvas'); cv.width = COL * 128; cv.height = ROW * 128; const x = cv.getContext('2d'); x.fillStyle = '#ffbe2e'; x.fillRect(0, 0, cv.width, cv.height);
    const t = new T.CanvasTexture(cv); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4;
    const im = new Image(); im.onload = () => { x.drawImage(im, 0, 0, cv.width, cv.height); t.needsUpdate = true; };
    im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${cv.width}" height="${cv.height}" viewBox="0 0 ${COL * 100} ${ROW * 100}">` + LIST.map(b => `<g transform="translate(${b.i % COL * 100} ${Math.floor(b.i / COL) * 100})"><rect width="100" height="100" fill="#ffbe2e"/><circle cx="50" cy="50" r="46" fill="${b.bg}"/><g transform="translate(12 12) scale(.76)">${b.art}</g></g>`).join('') + '</svg>'); return t;
  }
  function coinGeo() {                                                 // mặt trước in hình, vành nổi vàng
    const S = 22, P = [], U = [], I = [], ring = (r, z) => { const b = P.length / 3; for (let i = 0; i <= S; i++) { const a = i / S * 2 * PI; P.push(Math.cos(a) * r, Math.sin(a) * r, z); U.push(.02, .02); } return b; }, join = (a, b) => { for (let i = 0; i < S; i++) I.push(a + i, b + i, a + i + 1, a + i + 1, b + i, b + i + 1); };
    const c = P.length / 3; P.push(0, 0, .05); U.push(.5, .5); const f = P.length / 3; for (let i = 0; i <= S; i++) { const a = i / S * 2 * PI; P.push(Math.cos(a) * R * .84, Math.sin(a) * R * .84, .05); U.push(.5 + Math.cos(a) * .45, .5 + Math.sin(a) * .45); } for (let i = 0; i < S; i++) I.push(c, f + i, f + i + 1);
    const pts = [[.84, .05], [.86, .14], [.97, .14], [1, .07], [1, -.07], [.9, -.12]]; for (let k = 1; k < pts.length; k++) join(ring(R * pts[k][0], pts[k][1]), ring(R * pts[k - 1][0], pts[k - 1][1])); const e = ring(R * .9, -.12), m = P.length / 3; P.push(0, 0, -.12); U.push(.02, .02); for (let i = 0; i < S; i++) I.push(m, e + i + 1, e + i);
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); return g;
  }
  const soft = () => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 2, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.45, 'rgba(255,255,255,.75)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new T.CanvasTexture(c); };

  // pháo hoa: một đám chấm, mỗi bông 60 chấm, bay theo công thức nên không tạo gì mới lúc chạy
  const FB = 6, FP = 60;
  function fireInit() {
    const n = FB * FP, g = new T.BufferGeometry(); fw = { t: new Float32Array(FB).fill(-9), o: new Float32Array(FB * 3), d: new Float32Array(n * 3), left: 0, next: 0, k: 0, cx: 0, cz: 0, c: ['#ff4d6d', '#ffc400', '#3fa9ff', '#4fcf5a', '#b05cff', '#ff8a1f'].map(c => new T.Color(c)) };
    g.setAttribute('position', new T.BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute('color', new T.BufferAttribute(new Float32Array(n * 4), 4));
    fw.m = new T.Points(g, new T.PointsMaterial({ size: 1.7, map: glow, vertexColors: true, transparent: true, depthWrite: false, fog: false })); fw.m.frustumCulled = false; fw.m.visible = false; C.scene.add(fw.m);
    for (let i = 0; i < n; i++) { const y = 1 - 2 * ((i % FP) + .5) / FP, r = Math.sqrt(1 - y * y), a = i * 2.39996, s = i % 3 === 0 ? .62 : 1; fw.d[i * 3] = Math.cos(a) * r * s; fw.d[i * 3 + 1] = y * s; fw.d[i * 3 + 2] = Math.sin(a) * r * s; }
  }
  function fire(now) {
    if (!fw || !fw.m.visible) return; if (fw.left && now > fw.next) { const b = fw.k++ % FB; fw.left--; fw.next = now + .5 + Math.random() * .35; fw.t[b] = now; fw.o[b * 3] = fw.cx + ((fw.k * 5) % 9 - 4) * 2.3; fw.o[b * 3 + 1] = (fw.y || 9) + (fw.k * 3) % 4 * 1.1; fw.o[b * 3 + 2] = fw.cz - 3 - (fw.k % 3) * 2; G.BK && G.BK.note(320, .4, 'sine', .07, 1100); }
    const p = fw.m.geometry.attributes.position, c = fw.m.geometry.attributes.color; let live = fw.left > 0;
    for (let b = 0; b < FB; b++) {
      const u = now - fw.t[b], on = u < 2.2; if (on) live = true; const up = .42, bang = u > up; if (bang && u < 1 && fw.pop !== fw.t[b]) { fw.pop = fw.t[b]; if (G.BK) { G.BK.noise(.45, 500, .16); G.BK.note(1320 + b * 110, .4, 'triangle', .05); } }
      const v = u - up, e = bang ? 4.6 * (1 - Math.exp(-3 * v)) : .25, al = !on ? 0 : bang ? clamp(1.9 - v * 1.05, 0, 1) : .9, y = fw.o[b * 3 + 1] - (bang ? v * v * .9 : (1 - u / up) * 8), q = fw.c[b], w = fw.c[(b + 1) % FB];
      for (let i = b * FP, z = i + FP; i < z; i++) { p.array[i * 3] = fw.o[b * 3] + fw.d[i * 3] * e; p.array[i * 3 + 1] = y + fw.d[i * 3 + 1] * e; p.array[i * 3 + 2] = fw.o[b * 3 + 2] + fw.d[i * 3 + 2] * e; const k = i % 3 ? q : w; c.array[i * 4] = k.r; c.array[i * 4 + 1] = k.g; c.array[i * 4 + 2] = k.b; c.array[i * 4 + 3] = al; }
    }
    p.needsUpdate = c.needsUpdate = true; if (!live) fw.m.visible = false;
  }

  // ---------- đồ trang trí mãi mãi ở quảng trường: bóng bay, chong chóng, cầu vồng, cúp vàng
  const GOLD = '#ffc62e', starGeo = (() => { let g = null; return () => { if (g) return g; const s = new T.Shape(); for (let i = 0; i < 10; i++) { const a = i * PI / 5 + PI / 2, r = i % 2 ? .5 : 1; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } return (g = new T.ExtrudeGeometry(s, { depth: .34, bevelEnabled: true, bevelSize: .08, bevelThickness: .08, bevelSegments: 1, curveSegments: 1 }).translate(0, 0, -.17)); }; })();
  const DECO = [
    { x: 13.4, z: 3.5, r: .8, cam: { x: 10.5, z: 0, y: 5, dist: 20, pitch: .17 }, still(p) { p.cyl(0, 0, 0, .95, .3, '#fffaf0', { seg: 14 }); p.soft(0, .3, 0, 1.3, 1, 1.3, '#ff7a9c', { b: .14 }); p.box(0, .3, 0, .28, 1.02, 1.34, '#ffe14d'); p.box(0, .3, 0, 1.34, 1.02, .28, '#ffe14d'); for (const s of [-1, 1]) p.ball(s * .3, 1.45, 0, .3, '#ffe14d', { seg: 8, sy: .6, sz: .5, rz: s * .4 }); },
      part: [0, 1.4, 0, p => { [[0, 4.6, 0, '#ff5d5d'], [-1, 3.8, .2, '#4db8f0'], [1, 3.9, .1, '#ffd23f'], [-.6, 3.1, .7, '#7ed957'], [.65, 3, .7, '#b48cff'], [-1.5, 2.9, -.3, '#ff9f43'], [1.5, 2.9, -.3, '#ff8fc0']].forEach(([x, y, z, c]) => { p.ball(x, y, z, .74, c, { seg: 11, sy: 1.18 }); p.ball(x - .26, y + .36, z + .5, .13, '#ffffff', { seg: 6, sy: 1.5, flat: 1 }); p.cone(x, y - 1.02, z, .15, .2, c, { seg: 6 }); const l = hyp(x, y - 1, z), a = new T.Vector3(x, y - 1, z).normalize(), e = new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), a)); p.cyl(0, 0, 0, .025, l, '#8a7f9c', { seg: 3, rx: e.x, ry: e.y, rz: e.z }); }); }, (g, t) => { g.rotation.z = Math.sin(t * 1.1) * .09; g.rotation.x = Math.cos(t * .8) * .05; }] },
    { x: -13.4, z: 9.5, r: .8, cam: { x: -10.5, z: 6, y: 5, dist: 20, pitch: .17 }, still(p) { p.cyl(0, 0, 0, 1, .4, '#fffaf0', { seg: 14 }); p.cyl(0, .4, 0, .2, 4.9, '#ff7a6b', { seg: 9, r2: .16 }); for (let i = 0; i < 4; i++) p.cyl(0, .9 + i * 1.1, 0, .22, .3, '#fffaf0', { seg: 9 }); p.flowers(0, .3, 8, 2.6, 1.6); },
      part: [0, 5.3, .42, p => { ['#ff5d5d', '#ff9f43', '#ffd23f', '#7ed957', '#3fc9c0', '#4db8f0', '#9b7bea', '#ff8fc0'].forEach((c, i) => { const a = i * PI / 4; p.ball(Math.cos(a) * 1.25, Math.sin(a) * 1.25, 0, 1.08, c, { seg: 9, sy: .5, sz: .26, rz: a + .38 }); }); p.ball(0, 0, .22, .42, '#fffaf0', { seg: 10 }); p.ball(0, 0, .5, .2, '#ffd23f', { seg: 8 }); }, (g, t) => { g.rotation.z = -t * 1.3; }] },
    { x: 0, z: -16.4, feet: 8.6, r: 1, cam: { x: 0, z: -6, y: 7, dist: 29, pitch: .13 }, still(p) { ['#ff6b6b', '#ff9f43', '#ffd93d', '#6cc95a', '#4db8f0', '#9b7bea'].forEach((c, i) => p.raw(new T.TorusGeometry(10.4 - i * .62, .34, 5, 26, PI), 0, 0, 0, 1, 1, 1, c, { flat: 1 })); for (const s of [-1, 1]) for (const [x, y, r] of [[0, .7, 1.3], [-1.4, .5, .95], [1.4, .5, .95], [.4, 1.4, .9]]) p.ball(s * 8.6 + x, y, .35, r, '#ffffff', { seg: 9, sy: .8 }); } },
    { x: 13.9, z: 10, r: 1.7, cam: { x: 10.5, z: 7, y: 4.8, dist: 20, pitch: .17 }, still(p) { p.cyl(0, 0, 0, 1.7, .45, '#fffaf0', { seg: 20 }); p.cyl(0, .45, 0, 1.3, .45, '#ff8a7a', { seg: 20 }); p.cyl(0, .9, 0, .85, .3, GOLD, { seg: 16, r2: .5 }); p.cyl(0, 1.2, 0, .22, .8, GOLD, { seg: 10 }); p.ball(0, 1.6, 0, .34, '#ffe07a', { seg: 9 }); p.cyl(0, 2, 0, .4, 1.7, GOLD, { seg: 18, r2: 1.2, top: '#ffe58a' }); p.cyl(0, 3.68, 0, 1.3, .2, '#ffe07a', { seg: 18 }); for (const s of [-1, 1]) p.ring(s * 1.18, 3, 0, .52, .12, GOLD, { seg: 12 }); p.raw(starGeo(), 0, 2.95, .93, .42, .42, .42, '#ff5d7a', { rx: .4 }); },
      part: [0, 5, 0, p => { p.raw(starGeo(), 0, 0, 0, .98, .98, .98, '#ffd940', { flat: 1 }); for (let i = 0; i < 5; i++) { const a = i * 2 * PI / 5; p.ball(Math.cos(a) * 1.7, Math.sin(a * 2) * .3, Math.sin(a) * 1.7, .12, '#fff6c9', { seg: 5, flat: 1 }); } }, (g, t) => { g.rotation.y = t * .9; g.position.y = 5.14 + Math.sin(t * 1.6) * .14; }] },
  ];
  let deco = null, dn = -1, grow = null; const walls = [];
  // dựng n thứ đầu tiên: phần đứng yên gộp một lưới, phần cử động mỗi thứ một lưới. Thứ mới (nếu có) để riêng cho nó mọc lên, xong thì gộp lại
  function decorate(n, fresh) {
    if (n === dn && !fresh) return; const o = C.blocks.plaza; if (!o) return; if (deco) { C.scene.remove(deco); deco.traverse(k => { if (k.geometry) k.geometry.dispose(); }); deco = null; }
    dn = n; let moved = false; walls.forEach((w, i) => { w.forEach(s => { if (s.off !== i >= n) { s.off = i >= n; moved = true; } }); }); if (moved) C.unbake(); if (!n) return; deco = new T.Group(); deco.position.set(o.x, .14, o.z); deco._t = [];
    const add = (l, own) => { const p = new C.Paint(); l.forEach(d => (own ? d.still(p) : p.at(d.x, 0, d.z, 0, d.still))); const m = p.mesh(); if (own) m.position.set(l[0].x, 0, l[0].z); deco.add(m); return m; };
    const l = DECO.slice(0, n), last = fresh ? l.pop() : null; if (l.length) add(l); const move = (d, to, x, z) => { if (!d.part) return; const [a, b, c, f, tick] = d.part, p = new C.Paint(); f(p); const m = p.mesh(); m.position.set(x + a, b, z + c); to.add(m); deco._t.push([m, tick]); };
    l.forEach(d => move(d, deco, d.x, d.z)); if (last) { grow = add([last], true); move(last, grow, 0, 0); grow.scale.setScalar(.001); grow._u = 0; } else grow = null; C.scene.add(deco);
  }

  // ---------- nhặt
  let hud = null, num = null, ting = 0, hunt = null, prev = null, busy = false, tok = 0, book = null, said = 0, live = false;      // live: từ open() tới close(); khung chạy vài hình trước khi gọi open()
  const sync = () => { if (num) num.textContent = got.size; };
  const sleep = ms => new Promise(r => setTimeout(r, C.auto ? Math.min(ms, 40) : ms));
  const unhunt = back => { if (!hunt) return; hunt = null; if (back) C.trailTo(prev); prev = null; };
  let V = null;
  function pick(b) {
    got.add(b.id); save(); sync(); if (hunt === b) unhunt(true); const n = got.size; if (G.BK) [0, 4, 7, 12].forEach((k, i) => setTimeout(() => G.BK.note(523 * 2 ** ((k + n % 5) / 12), .28, 'triangle', .2), i * 80)); else G.sfx('star'); C.jump();
    V = V || new T.Vector3(); V.set(b.x, 1.9, b.z).project(C.cam); const w = innerWidth, h = innerHeight, x = clamp((V.x + 1) * w / 2, 60, w - 60), y = clamp((1 - V.y) * h / 2, 60, h - 60); G.burst(x, y);
    // huy hiệu phóng to giữa màn hình rồi bay vào sổ
    const e = G.el('div', 'ST-fly', medal(b)); C.el.appendChild(e); const r = hud ? hud.getBoundingClientRect() : { left: w - 90, top: 400, width: 0, height: 0 }, at = (a, c, s, t = 0) => `translate(${a}px,${c}px) translate(-50%,-50%) rotate(${t}deg) scale(${s})`;
    const an = e.animate([{ transform: at(x, y, .35, -40) }, { transform: at(w / 2, h * .36, 1.12, 6), offset: .28 }, { transform: at(w / 2, h * .36, 1, 0), offset: .36 }, { transform: at(w / 2, h * .36, 1, 0), offset: .72, easing: 'ease-in' }, { transform: at(r.left + r.width / 2, r.top + r.height / 2, .3, 0) }], { duration: 1700, easing: 'ease-out' });
    an.onfinish = () => { e.remove(); if (hud && C.on) hud.animate([{ transform: 'scale(1.35)' }, { transform: 'scale(1)' }], 300); }; an.oncancel = () => e.remove();
    if (n === 1 && !G.isSpeaking()) { const s = L().first; if (C.log) C.log([s]); G.say(s); }
    document.dispatchEvent(new CustomEvent('city:badge', { detail: { id: b.id, n } }));
  }

  // ăn mừng khi đủ mốc: máy quay về quảng trường, thứ mới mọc lên dưới pháo hoa, rồi trả lại chỗ cũ
  async function party() {
    const my = ++tok, n = level(got.size), d = DECO[n - 1], o = C.blocks.plaza, quit = () => my !== tok; if (!o) { shown = n; save(); return; } busy = true; C.freeze(true);
    try {
      C.shot({ yaw: 0, ...d.cam, x: o.x + d.cam.x, z: o.z + d.cam.z }); decorate(n, true); fw.left = 9; fw.next = C.now + .9; fw.cx = o.x + d.cam.x; fw.cz = o.z + d.z - (d.feet ? 3 : 12); fw.y = d.feet ? 13 : 9.5; C.W.names.forEach(l => { l.hide = true; }); fw.m.visible = true; await sleep(700); if (quit()) return;
      grow && (grow._go = C.now); G.sfx('win'); const s = L()[MILE[n - 1]]; if (C.log) C.log([s]); await Promise.all([sleep(5200), sleep(400).then(() => (quit() ? 0 : Promise.race([G.say(s), sleep(9000)])))]); if (quit()) return; shown = n; save();
    } finally { if (!quit()) { busy = false; decorate(level(got.size)); C.shot(null); C.freeze(false); C.W.names.forEach(l => { l.hide = false; }); } }
  }

  // ---------- chạm thẳng vào huy hiệu trên cảnh: bé tự đi tới nó. Khung chỉ biết mặt đất phía sau huy hiệu, nên lúc nhấc tay thì đưa cho khung một điểm chạm, xong lấy lại ngay
  function taps() {
    const W = C.W, el = C.el; let mine = null, old = null; const drop = () => { if (mine && W.taps === mine) W.taps = old; mine = old = null; };   // old: điểm chạm của hệ thống khác (chú cún), giữ nguyên
    el.addEventListener('pointerup', e => {
      const P = C.player; if (!live || C.in || C.busy || busy || P.frozen || e.target.tagName !== 'CANVAS') return; V = V || new T.Vector3(); let t = null, m = 1;
      for (const b of LIST) { if (b.off || got.has(b.id) || hyp(b.x - C.view.x, b.z - C.view.z) > 45) continue; V.set(b.x, 1.85, b.z).project(C.cam); if (V.z > 1) continue; const d = hyp((V.x + 1) * innerWidth / 2 - e.clientX, (1 - V.y) * innerHeight / 2 - e.clientY) / clamp(innerHeight / hyp(b.x - C.cam.position.x, b.z - C.cam.position.z) + 18, 34, 90); if (d < m) { m = d; t = b; } }
      if (t) { old = W.taps || null; W.taps = mine = [{ x: t.x, z: t.z, h: 1.85, px: 95, fn() { G.sfx('tap'); C.walkTo(t.x, t.z); } }, ...(old || [])]; setTimeout(drop, 0); }
    }, true);
    el.addEventListener('pointerup', drop);
  }

  // ---------- sổ sưu tầm
  const CSS = `
.ST-fly{position:absolute;left:0;top:0;width:250px;height:250px;z-index:46;pointer-events:none;filter:drop-shadow(0 8px 0 rgba(43,33,64,.3))}.ST-fly svg{width:100%;height:100%;display:block}
.CT-hud .ST-n{position:absolute;right:-10px;bottom:-8px;min-width:34px;height:34px;padding:0 5px;box-sizing:border-box;border-radius:20px;background:#ff5d7a;color:#fff;border:4px solid #2b2140;font:900 19px/26px "Baloo 2","Nunito",Arial,sans-serif;text-align:center}
.ST-bk{position:absolute;inset:0;z-index:70;background:rgba(43,33,64,.55);display:flex;align-items:center;justify-content:center;animation:CT-fi .2s}
.ST-bk>div{position:relative;flex:none;width:1010px;height:744px;box-sizing:border-box;padding:14px 40px;border-radius:44px;border:7px solid #2b2140;background:#fff6e0;box-shadow:0 12px 0 #2b2140}
.ST-x{position:absolute;right:-34px;top:-20px;width:92px;height:92px;border-radius:50%;border:6px solid #2b2140;background:#ff7a8f;color:#fff;font-size:46px;font-weight:900;padding:0;box-shadow:0 6px 0 #2b2140;z-index:2}
.ST-top{display:flex;align-items:center;gap:22px;height:104px}.ST-top>b{font:900 54px/1 "Baloo 2","Nunito",Arial,sans-serif;white-space:nowrap;width:150px;text-align:center}
.ST-bar{position:relative;flex:1;height:26px;margin-right:50px;border-radius:20px;background:#eadfc6;border:5px solid #2b2140}.ST-bar>i{display:block;height:100%;border-radius:12px;background:#7ed957}
.ST-m{position:absolute;top:50%;width:66px;height:66px;margin:-33px 0 0 -33px;border-radius:50%;border:5px solid #2b2140;background:#e5dcc8;display:flex;align-items:center;justify-content:center;font-size:34px;box-sizing:border-box}.ST-m.on{background:#ffe14d}.ST-m>*{filter:grayscale(1) opacity(.45)}.ST-m.on>*{filter:none}
.ST-m small{position:absolute;bottom:-20px;background:#2b2140;color:#fff;border-radius:12px;padding:0 9px;font:900 18px/23px "Baloo 2",Arial,sans-serif;filter:none!important}
.ST-g{display:grid;grid-template-columns:repeat(6,1fr);gap:8px 10px;margin-top:12px}.ST-g button{position:relative;height:110px;padding:0;border:0;background:none;display:flex;align-items:center;justify-content:center}
.ST-g svg{width:106px;height:106px;display:block}.ST-g .no{background:#efe4cb;border-radius:50%;width:104px;height:104px;margin:3px auto;border:5px dashed #cdbd9a;box-sizing:border-box}.ST-g .no svg{width:80px;height:80px;filter:brightness(0) opacity(.22)}
.ST-g .no span{position:absolute;right:-12px;bottom:-6px;width:46px;height:46px;border-radius:50%;background:#fffaf0;border:4px solid #2b2140;font-size:25px;display:flex;align-items:center;justify-content:center;box-sizing:border-box}
.ST-g .new{animation:CT-p .8s ease-in-out infinite}.ST-g button:active{transform:scale(.94)}`;
  const PIN = '<svg viewBox="-50 -50 100 100" width="44" height="44">' + ['#ff5d5d', '#ffd23f', '#7ed957', '#4db8f0'].map((c, i) => `<path d="M0 0L0-42Q34-40 26-14z" fill="${c}" ${st(5)} transform="rotate(${i * 90})"/>`).join('') + '<circle r="7" fill="#fff"/></svg>';
  function closeBook() { if (!book) return; book.remove(); book = null; C.freeze(false); }
  function openBook() {
    if (book || busy || C.busy || C.in || C.player.frozen) return; C.freeze(true); const n = got.size, last = [...got].pop(), at = performance.now();
    book = G.el('div', 'ST-bk', `<div role="dialog" aria-label="Sổ sưu tầm"><button class="ST-x" aria-label="Đóng sổ">✖</button><div class="ST-top"><b>${n}/${N}</b><div class="ST-bar"><i style="width:${n / N * 100}%"></i>${['🎈', PIN, '🌈', '🏆'].map((h, i) => `<div class="ST-m ${n >= MILE[i] ? 'on' : ''}" style="left:${MILE[i] / N * 100}%"><span>${h}</span><small>${MILE[i]}</small></div>`).join('')}</div></div><div class="ST-g"></div></div>`);
    const box = book.firstChild, g = box.querySelector('.ST-g'); box.style.transform = `scale(${Math.min(1.1, innerWidth / 1110, innerHeight / 790).toFixed(3)})`;
    for (const b of LIST) {
      const has = got.has(b.id), e = G.el('button', has ? (b.id === last ? 'new' : '') : 'no', (has ? medal(b) : `<svg viewBox="0 0 100 100">${b.art}</svg>`) + (has ? '' : `<span>${(C.blocks[b.block] || {}).icon || '❓'}</span>`)); e.setAttribute('aria-label', has ? 'Huy hiệu' : 'Đi tìm huy hiệu này'); g.appendChild(e);
      // có rồi thì xoay một vòng kêu ting; chưa có thì chấm vàng dẫn tới chỗ nó
      e.onclick = () => { if (performance.now() - at < 350) return; if (has) { if (G.BK) G.BK.note(660 + b.i * 28, .4, 'triangle', .2); e.firstChild.animate([{ transform: 'rotateY(0)' }, { transform: 'rotateY(360deg)' }], 600); return; } if (b.off) return; G.sfx('star'); closeBook(); if (!hunt) prev = C.W.goal; hunt = b; C.trailTo(b); };
    }
    box.querySelector('.ST-x').onclick = () => { G.sfx('tap'); closeBook(); }; book.onclick = e => { if (e.target === book && performance.now() - at > 350) closeBook(); }; C.el.appendChild(book);
  }

  C.sys({
    id: 'suutam', lines: (h, s, k) => Object.values(k === 'bean' ? BE : VI),
    init() {
      T = window.THREE; const s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s); glow = soft();
      const g = coinGeo(); cell = new T.InstancedBufferAttribute(new Float32Array(N * 2), 2); g.setAttribute('aCell', cell); const m = new T.MeshLambertMaterial({ map: sheet() });
      m.onBeforeCompile = o => { o.vertexShader = 'attribute vec2 aCell;\n' + o.vertexShader.replace('#include <uv_vertex>', `#include <uv_vertex>\nvMapUv = (vMapUv + aCell) / vec2(${COL}.0, ${ROW}.0);`); o.fragmentShader = o.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * .32;'); };
      coin = new T.InstancedMesh(g, m, N); halo = new T.InstancedMesh(new T.PlaneGeometry(3.4, 3.4).rotateX(-PI / 2), new T.MeshBasicMaterial({ map: glow, color: '#ffd21f', transparent: true, opacity: .75, depthWrite: false }), N);
      for (const o of [coin, halo]) { o.frustumCulled = false; o.visible = false; o.count = 0; C.scene.add(o); } fireInit();
      const P = C.blocks.plaza; if (P) DECO.forEach(d => { const w = (d.feet ? [-d.feet, d.feet] : [0]).map(k => ({ x: P.x + d.x + k, z: P.z + d.z, r: d.r, off: true })); w.forEach(C.addSolid); walls.push(w); });
      hud = C.hud({ id: 'suutam', icon: '🏅', label: 'Sổ sưu tầm', fn: openBook, show: () => !C.in && !busy }); num = G.el('span', 'ST-n', '0'); hud.appendChild(num); taps();
    },
    open() { live = true; tok++; busy = false; hunt = prev = null; if (!placed) place(); load(); sync(); decorate(shown); },
    close() { live = false; tok++; busy = false; if (book) { book.remove(); book = null; } hunt = prev = null; C.el.querySelectorAll('.ST-fly').forEach(e => e.remove()); if (fw) { fw.left = 0; fw.t.fill(-9); fw.m.visible = false; } if (coin) coin.visible = halo.visible = false; if (deco) decorate(shown); },
    tick(now, dt) {
      if (!coin || !live) return; if (kid !== G.KID) { load(); sync(); decorate(shown); }
      const P = C.player, off = !!C.in || C.busy, v = C.view, yaw = v.yaw; if (deco) { deco.visible = !C.in && hyp(v.x, v.z) < 120; if (deco.visible) for (const a of deco._t) a[1](a[0], now); }
      if (grow && grow._go) { const u = Math.min(1, (now - grow._go) / 1.1), s = u - 1; grow.scale.setScalar(Math.max(.001, 1 + 2.7 * s * s * s + 1.7 * s * s)); if (u >= 1) grow._go = 0; } fire(now);
      if (hunt && C.busy) unhunt(false);
      if (off) { coin.visible = halo.visible = false; said = now; return; }
      const mc = coin.instanceMatrix.array, mh = halo.instanceMatrix.array, ca = cell.array, reach = P.car ? 3 : G.KID === 'bean' ? 2.1 : 1.8, fade = Math.min(1, (now - said) / .4); let n = 0;
      for (let i = 0; i < N; i++) {
        const b = LIST[i]; if (b.off || got.has(b.id)) continue; const d = hyp(b.x - P.x, b.z - P.z); if (d < reach && !P.frozen && !busy) { pick(b); continue; }
        if (d < 11 && !b.near) { b.near = 1; if (now > ting && !G.isSpeaking()) { ting = now + 10; if (G.BK) { G.BK.note(1568, .5, 'sine', .05); } } } else if (d > 20) b.near = 0;
        const c = hyp(b.x - v.x, b.z - v.z); if (c > 66) continue; const k = Math.min(1, (66 - c) / 8) * fade * (1 + (d < 9 ? .1 + Math.sin(now * 6) * .05 : 0)), a = yaw + Math.sin(now * 1.4 + i) * .55, cs = Math.cos(a) * k, sn = Math.sin(a) * k, o = n * 16, h = k * (.92 + Math.sin(now * 3 + i) * .12);
        mc[o] = cs; mc[o + 2] = -sn; mc[o + 5] = k; mc[o + 8] = sn; mc[o + 10] = cs; mc[o + 12] = b.x; mc[o + 13] = 1.85 + Math.sin(now * 2 + i * 1.7) * .16; mc[o + 14] = b.z; mc[o + 15] = 1; mc[o + 1] = mc[o + 3] = mc[o + 4] = mc[o + 6] = mc[o + 7] = mc[o + 9] = mc[o + 11] = 0;
        mh[o] = mh[o + 5] = mh[o + 10] = h; mh[o + 12] = b.x; mh[o + 13] = .21; mh[o + 14] = b.z; mh[o + 15] = 1; mh[o + 1] = mh[o + 2] = mh[o + 3] = mh[o + 4] = mh[o + 6] = mh[o + 7] = mh[o + 8] = mh[o + 9] = mh[o + 11] = 0;
        ca[n * 2] = i % COL; ca[n * 2 + 1] = ROW - 1 - Math.floor(i / COL); n++;
      }
      coin.count = halo.count = n; coin.visible = halo.visible = n > 0; if (n) { coin.instanceMatrix.needsUpdate = halo.instanceMatrix.needsUpdate = cell.needsUpdate = true; }
      if (level(got.size) > shown && !busy && !P.frozen && !book && !v.shot && !G.isSpeaking() && !document.querySelector('.ST-fly')) party();
    },
  });
  // cho phần khác dùng: C.badges.list (vị trí, khu), C.badges.got() (số đã nhặt), C.badges.has(id), C.badges.open()
  C.badges = { list: LIST, got: () => got.size, has: id => got.has(id), open: openBook, medal: id => { const b = LIST.find(x => x.id === id); return b ? medal(b) : ''; } };
})();


// ===== Hệ thống: thời tiết. Nắng là chính; thỉnh thoảng gió thổi cánh hoa, hoặc mưa rào 40 giây có vũng nước để dẫm, tạnh thì có cầu vồng =====
// Hạt mưa, vòng nước, cánh hoa bay bằng phép tính trong máy vẽ (shader), nên mỗi thứ một lượt vẽ và gần như không tốn máy tính.
// Phần khác dùng được: C.weather.kind ('sun' | 'wind' | 'rain' | 'rainbow'), C.weather.start(kind), sự kiện document 'city:weather' { detail: { kind } }.
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, hyp = Math.hypot, rnd = (a, b) => a + Math.random() * (b - a), near = (v, t, s) => (v < t ? Math.min(t, v + s) : Math.max(t, v - s));
  const RAIN = 40, WIND = 24, BOW = 45, WET = 55, NB = 48;            // giây; NB: số giọt bắn tung
  const S = { kind: 'sun', t: 0, next: 0, n: 0, rain: 0, wind: 0, fill: 0, bow: 0, wet: 0, calm: 0, away: 0, owed: false }, told = {};
  let T = null, cam = null, rain = null, leaf = null, pud = null, bow = null, drops = null, o3 = null, U = null, P = null, live = 0, hit = 0, ready = false;
  const PUD = [], D = [], foot = [{ at: 0 }, { at: 0 }]; let hop0 = 0, tilt = null, tiltT = 0, tiltN = 0;

  // ---------- màu trời: bọc C.sky để phần khác (ngày, đêm) vẫn đặt màu bình thường, mưa chỉ phủ thêm một lớp xám nhẹ
  const sky0 = C.sky, base = { ...C.DAY }; let gray = 0, mix = null;
  const paintSky = () => {
    if (!mix || !gray) return sky0(base); const k = gray * .8;
    mix.bg.set(base.bg).lerp(mix.a.set('#a9c3d8'), k * night()); mix.fog.copy(mix.bg); mix.sun.set(base.sun);
    mix.o.near = base.near + (48 - base.near) * k; mix.o.far = base.far; mix.o.sunI = base.sunI * (1 - .38 * k); mix.o.hemiI = base.hemiI * (1 - .06 * k); mix.o.hemi = base.hemi; sky0(mix.o);
  };
  const toi = () => +C.toi || 0, night = () => Math.min(1, base.hemiI / C.DAY.hemiI) * (1 - .55 * toi()), dark = () => base.hemiI < C.DAY.hemiI * .62 || toi() > .5;   // C.toi: độ tối 0..1 của hệ thống ngày đêm, nếu có
  C.sky = o => { Object.assign(base, o); paintSky(); };

  // ---------- tiếng mưa, tiếng gió: một vòng tiếng rì rào tự tạo, chỉnh to nhỏ theo thời tiết
  let ac = null, gn = null, fl = null, vol = 0;
  const sound = () => {
    if (ac || G.MUTE) return; try {
      ac = new (window.AudioContext || window.webkitAudioContext)(); const n = ac.sampleRate * 2 | 0, b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0); let v = 0; for (let i = 0; i < n; i++) { v = v * .55 + (Math.random() * 2 - 1) * .45; d[i] = v; }
      const s = ac.createBufferSource(); s.buffer = b; s.loop = true; fl = ac.createBiquadFilter(); fl.type = 'lowpass'; gn = ac.createGain(); gn.gain.value = 0; s.connect(fl).connect(gn).connect(ac.destination); s.start();
    } catch (e) { ac = null; }
  };
  const hum = now => {
    if (!ac) return; const talk = G.isSpeaking && G.isSpeaking() ? .3 : 1, w = S.wind * (.05 + .03 * Math.sin(now * .9)), v = G.MUTE ? 0 : Math.max(S.rain * .075, w) * talk;
    if (v > .001 && ac.state === 'suspended' && !document.hidden) ac.resume().catch(() => {}); if (Math.abs(v - vol) < .002 && v) return; if (v === vol) return; vol = v; const t = ac.currentTime; gn.gain.setTargetAtTime(v, t, .25); fl.frequency.setTargetAtTime(S.rain > .02 ? 3400 : 520 + 180 * Math.sin(now * .7), t, .3);
  };

  // ---------- hình
  const mat = (vs, fs, u) => new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, uniforms: { ...U, ...u }, vertexShader: vs, fragmentShader: fs + '\n' });
  const col = c => ({ value: new T.Color(c) }), OUT = '\n#include <colorspace_fragment>\n}';
  const quads = (n, f) => { const p = [], s = [], id = []; let v = 0; for (let i = 0; i < n; i++) v += f(i, v, p, s, id); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('s', new T.Float32BufferAttribute(s, 4)); g.setIndex(id); return g; };
  const quad = (k, sd) => (i, v, p, s, id) => { const q = sd(i), kk = k(i); for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { p.push(a, b, kk); s.push(...q); } id.push(v, v + 1, v + 2, v, v + 2, v + 3); return 4; };
  const add = (g, m) => { const o = new T.Mesh(g, m); o.frustumCulled = false; o.visible = false; C.scene.add(o); return o; };
  const WRAP = 'uniform float uT; uniform vec3 uC; attribute vec4 s; float wrap(float v, float c, float h){ return c + mod(v - c + h, 2. * h) - h; }\n';

  function build() {
    // mưa: 390 hạt rơi và 64 vòng nước loang dưới đất, chung một lượt vẽ
    rain = add(quads(454, quad(i => (i < 390 ? 0 : 1), () => [Math.random(), Math.random(), Math.random(), Math.random()])), mat(WRAP + `
      uniform float uA; varying vec2 vU; varying float vA; varying float vK;
      void main(){ vU = position.xy; vK = position.z; vec3 p; float on = step(s.w, uA);
        if (vK < .5) { float H = 21.; p.y = mod(s.y * 16. - uT * (15. + s.w * 5.), 16.) + .3; p.x = wrap(s.x * 42., uC.x, H) + p.y * .07; p.z = wrap(s.z * 42., uC.z, H);
          vec2 d = cameraPosition.xz - p.xz; float L = max(length(d), .01); vec2 r = vec2(d.y, -d.x) / L; p.xz += r * vU.x * .045; p.y += vU.y * .42; p.x += vU.y * .03; vA = on * .85 * smoothstep(3., 8., L); }
        else { float c = uT * 1.25 + s.y * 9., f = fract(c), n = floor(c), r = .12 + f * .62; p = vec3(wrap(fract(s.x + n * .618) * 36., uC.x, 18.) + vU.x * r, .22, wrap(fract(s.z + n * .414) * 36., uC.z, 18.) + vU.y * r); vA = on * (1. - f) * .85; }
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`, `
      uniform vec3 uA1; uniform vec3 uA2; uniform float uL; varying vec2 vU; varying float vA; varying float vK;
      void main(){ float a; vec3 c = uA1; if (vK < .5) { a = (1. - vU.x * vU.x) * smoothstep(1., -.6, vU.y); c = mix(uA2, uA1, .5 + .5 * vU.y); } else { float d = length(vU); a = smoothstep(.2, .06, abs(d - .78)); }
        a *= vA; if (a < .01) discard; gl_FragColor = vec4(c * uL, a);` + OUT, { uA1: col('#f2fbff'), uA2: col('#6fb6ea') }));

    // gió: 80 cánh hoa, chiếc lá xoay tít và 5 vệt gió trắng
    const NL = 80, NS = 5, SEG = 14, kc = ['#ff9fc4', '#ffc2d8', '#ffffff', '#8fd457', '#ffb648', '#ff8f6b'].map(c => new T.Color(c));
    const g = quads(NL + NS, (i, v, p, s, id) => {
      const q = [Math.random(), Math.random(), Math.random(), Math.random()]; if (i < NL) return quad(() => i % 6, () => q)(i, v, p, s, id);
      for (let k = 0; k <= SEG; k++) for (const b of [-1, 1]) { p.push(k / SEG * 2 - 1, b, 9); s.push(...q); } for (let k = 0; k < SEG; k++) { const a = v + k * 2; id.push(a, a + 2, a + 3, a, a + 3, a + 1); } return (SEG + 1) * 2;
    });
    leaf = add(g, mat(WRAP + `
      uniform float uA; uniform vec3 uK[6]; varying vec2 vU; varying float vA; varying float vK; varying vec3 vC;
      void main(){ vU = position.xy; vK = position.z; vec3 p; float ph = s.w * 40.; vA = step(s.w, uA * 1.02);
        if (vK < 8.) { float sp = 4.2 + s.y * 2.6; p = vec3(wrap(s.x * 40. + uT * sp, uC.x, 20.), .5 + s.y * 5. + sin(uT * 1.6 + ph) * .55, wrap(s.z * 40. + uT * sp * .34 + sin(uT * .9 + ph) * 1.2, uC.z, 20.));
          float a = uT * (1.6 + s.x * 2.) + ph, b = uT * 2.1 + ph * 1.7; vec3 r = normalize(vec3(cos(a), .5 * sin(b), sin(a))), u = normalize(cross(r, vec3(sin(b) * .8, cos(b), .45))); p += (r * vU.x * .24 + u * vU.y * .17) * (.8 + s.w * .5);
          int k = int(vK + .5); vC = k == 0 ? uK[0] : k == 1 ? uK[1] : k == 2 ? uK[2] : k == 3 ? uK[3] : k == 4 ? uK[4] : uK[5]; vA *= smoothstep(2., 5., distance(cameraPosition, p)); }
        else { float x = vU.x * 3.4; p = vec3(wrap(s.x * 60. + uT * 15., uC.x, 30.) + x, 1.4 + s.y * 3.4 + sin(vU.x * 3.4 + ph + uT * 1.5) * .34 + vU.y * .045 * (1. - vU.x * vU.x), wrap(s.z * 30., uC.z, 15.) + x * .3); vC = vec3(1.); vA = uA * .6; }
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`, `
      uniform float uL; varying vec2 vU; varying float vA; varying float vK; varying vec3 vC;
      void main(){ float a = vA; vec3 c = vC; if (vK < 8.) { float w = .95 * (1. - vU.x * vU.x) * (vU.x < 0. ? 1. : .8) + .02; if (abs(vU.y) > w || vA < .05) discard; c *= .82 + .18 * smoothstep(-.6, .5, vU.y) - .13 * smoothstep(.12, .02, abs(vU.y)) * step(2.5, vK); } else a *= (1. - vU.x * vU.x) * .9;
        gl_FragColor = vec4(c * uL, a);` + OUT, { uK: { value: kc } }));

    // vũng nước: chỗ cố định trong phố, nằm sát đất, không phải vật cản
    spots(); const pg = [], ps = [], pi = []; PUD.forEach((q, i) => { for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { pg.push(q.x + a * q.r * 1.25, q.y, q.z + b * q.r); ps.push(a, b, q.r, i * 1.7 % 6.28); } const v = i * 4; pi.push(v, v + 2, v + 1, v, v + 3, v + 2); });
    const g2 = new T.BufferGeometry(); g2.setAttribute('position', new T.Float32BufferAttribute(pg, 3)); g2.setAttribute('s', new T.Float32BufferAttribute(ps, 4)); g2.setIndex(pi);
    pud = add(g2, mat(`attribute vec4 s; varying vec4 vS; varying vec3 vW; void main(){ vS = s; vW = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`, `
      uniform float uT; uniform float uF; uniform float uA; uniform float uL; uniform vec3 uP1; uniform vec3 uP2; uniform vec3 uP3; uniform vec4 uH[4]; varying vec4 vS; varying vec3 vW;
      float ring(float d, float r, float w){ return smoothstep(w, 0., abs(d - r)); }
      void main(){ vec2 u = vS.xy; float an = atan(u.y, u.x), d = length(u), R = (.8 + .1 * sin(an * 3. + vS.w) + .06 * sin(an * 5. + vS.w * 2.3)) * uF; float e = R - d; if (e < 0.) discard;
        vec3 c = mix(uP2, uP1, smoothstep(-.7, .6, u.y + sin(u.x * 3. + uT * .5 + vS.w) * .12)); c = mix(uP3, c, smoothstep(.02, .13, e));
        vec2 q = u - vec2(-.24, -.26); c = mix(c, vec3(1.), .85 * smoothstep(.05, .0, abs(length(q * vec2(.55, 1.6)) - .15)) * step(q.y, .02) * step(.95, uF));
        float w = 0.; for (int i = 0; i < 4; i++) { float t = uT - uH[i].z, k = distance(vW.xz, uH[i].xy); if (t > 0. && t < 1.) w += (ring(k, t * 2.4, .13) + .7 * ring(k, t * 1.4, .1)) * (1. - t); }
        for (int i = 0; i < 3; i++) { float n = uT * 1.1 + float(i) * .37 + vS.w, f = fract(n), m = floor(n); vec2 o = vec2(fract(m * .618 + vS.w) - .5, fract(m * .414 + float(i) * .3) - .5); w += uA * ring(length((u - o) * vS.z), f * .7, .07) * (1. - f); }
        c = mix(c, vec3(1.), min(.9, w)); float a = smoothstep(0., .05, e) * .92 * (1. - smoothstep(48., 72., distance(cameraPosition, vW))); gl_FragColor = vec4(c * uL, a);` + OUT, { uP1: col('#c4ecff'), uP2: col('#62b4e6'), uP3: col('#4b93c4'), uF: { value: 0 }, uH: { value: [0, 1, 2, 3].map(() => new T.Vector4(0, 0, -9, 0)) } }));

    // cầu vồng: một vòng cung lớn ở xa, nhà cửa đứng trước
    bow = add(new T.RingGeometry(29, 40, 72, 1, 0, PI), mat(`varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`, `
      uniform float uB; uniform float uL; uniform vec3 uK[7]; varying vec2 vP;
      void main(){ float r = (40. - length(vP)) / 11., k = r * 7., i = floor(k), f = k - i; vec3 a = uK[0], b = uK[0]; for (int j = 0; j < 7; j++) { if (float(j) == i) a = uK[j]; if (float(j) == min(6., i + 1.)) b = uK[j]; } vec3 c = mix(a, b, smoothstep(.72, 1., f));
        float an = 1. - atan(vP.y, vP.x) / 3.14159, al = smoothstep(0., .05, r) * smoothstep(1., .93, r) * smoothstep(an - .02, an + .12, uB * 1.15) * .86; if (al < .01) discard; gl_FragColor = vec4(c * uL, al);` + OUT, { uB: { value: 0 }, uK: { value: ['#ff5d6c', '#ff9f43', '#ffe14d', '#6fdc6a', '#4fc3f7', '#5b7cf0', '#b77bf0'].map(c => new T.Color(c)) } })); bow.renderOrder = -1;

    // giọt nước bắn tung khi bé dẫm
    drops = new T.InstancedMesh(new T.SphereGeometry(1, 7, 5), new T.MeshBasicMaterial({ color: '#ffffff' }), NB); drops.frustumCulled = false; drops.visible = false; C.scene.add(drops); const c = new T.Color(); for (let i = 0; i < NB; i++) { D.push({ t: 9, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, s: 0 }); drops.setColorAt(i, c.set(['#6cc3f5', '#a9e2ff', '#ffffff'][i % 3])); }
  }

  // chọn chỗ có vũng nước: trống, phẳng; đo độ cao mặt nền thật để vũng không chìm dưới gạch lát
  function spots() {
    const TRY = [[-6, 10.5], [6.5, 5.5], [8.5, 12.8], [-8.5, 4], [2, 13.6], [-2.5, 6]], ask = [];
    Object.values(C.blocks).forEach((b, k) => {
      const list = TRY.map(([x, z], i) => ({ x: x + ((k * 7 + i * 3) % 5 - 2) * .5, z: z + ((k * 5 + i * 2) % 5 - 2) * .35, r: 1.25 + ((k + i * 2) % 4) * .2, y: .13 }));
      const a = b.g && b.g.children[0] && b.g.children[0].geometry, pt = []; list.forEach(q => { q.lo = 9; q.hi = 0; for (const [i, j] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) pt.push({ q, x: q.x + i * q.r, z: q.z + j * q.r * .8, h: 0 }); });
      if (a && a.index) {
        const p = a.attributes.position.array, id = a.index.array; for (let i = 0; i < id.length; i += 3) {
          const A = id[i] * 3, B = id[i + 1] * 3, E = id[i + 2] * 3, z0 = p[A + 2], z1 = p[B + 2], z2 = p[E + 2]; if (z0 < 0 && z1 < 0 && z2 < 0) continue; const x0 = p[A], x1 = p[B], x2 = p[E], den = (z1 - z2) * (x0 - x2) + (x2 - x1) * (z0 - z2); if (Math.abs(den) < 1e-6) continue;
          for (const o of pt) { const u = ((z1 - z2) * (o.x - x2) + (x2 - x1) * (o.z - z2)) / den; if (u < 0 || u > 1) continue; const v = ((z2 - z0) * (o.x - x2) + (x0 - x2) * (o.z - z2)) / den; if (v < 0 || u + v > 1) continue; const h = u * p[A + 1] + v * p[B + 1] + (1 - u - v) * p[E + 1]; if (h > o.h) o.h = h; }
        }
      }
      for (const o of pt) { o.q.lo = Math.min(o.q.lo, o.h); o.q.hi = Math.max(o.q.hi, o.h); }
      let n = 0; for (const q of list) { if (n >= 3 || q.hi > .35 || q.hi - q.lo > .09) continue; const x = b.x + q.x, z = b.z + q.z; if (!C.free(x, z, 1.3) || C.W.npcs.some(m => hyp(m.x - x, m.z - z) < 2.4) || Object.values(C.toys).some(y => y.g && hyp(y.x - x, y.z - z) < 3.6)) continue; n++; ask.push({ x, z, r: q.r, y: .13 + q.hi + .035 }); }
      const s = k % 2 ? 1 : -1; for (const [x, z] of [[b.x + s * 8 + (k % 3) * 2, b.z + 24 - s * 3.6], [b.x + 24 + s * 3.4, b.z - s * 9]]) if (Math.abs(x) < 122 && Math.abs(z) < 122 && C.free(x, z, 1.4)) ask.push({ x, z, r: 1.5 + (k % 3) * .2, y: .05 });
    });
    // vùng ngoài: hai vũng ở sân đón mỗi vùng, mỗi cạnh đường vành đai và mỗi đường nối vài vũng
    for (const v of Object.values(C.VUNG)) for (const [a, b] of [[-6.5, 4], [6, -3.5]]) { const x = v.x + v.hub[0] + a, z = v.z + v.hub[1] + b; if (!C.W.npcs.some(m => hyp(m.x - x, m.z - z) < 2.4)) ask.push({ x, z, r: 1.45, y: .225 }); }
    const M = (C.HALF + C.H0) / 2; for (const s of [-1, 1]) { [-150, -100, -36, 30, 104, 156].forEach((a, i) => { const e = s * M + (i % 2 ? 4.6 : -4.6), r = 1.4 + (i % 3) * .2; ask.push({ x: a, z: e, r, y: .175 }, { x: e, z: a + 7, r, y: .175 }); }); for (const t of [-72, 72]) ask.push({ x: t + 2.6, z: s * (C.H0 + 26), r: 1.5, y: .175 }, { x: s * (C.H0 + 30), z: t - 2.6, r: 1.5, y: .175 }); }
    PUD.push(...ask);
  }

  // ---------- dẫm nước
  const splash = (x, y, z, big) => {
    const now = C.now, n = big ? 24 : 12; for (let i = 0; i < n; i++) { const d = D[live = (live + 1) % NB], a = i / n * 2 * PI + Math.random(), v = rnd(1.2, big ? 4.4 : 3); d.t = 0; d.x = x + Math.cos(a) * .35; d.y = y + .08; d.z = z + Math.sin(a) * .35; d.vx = Math.cos(a) * v; d.vz = Math.sin(a) * v; d.vy = rnd(3.4, big ? 8 : 5.6); d.s = rnd(.08, big ? .22 : .17); }
    drops.visible = true; pud.material.uniforms.uH.value[hit = (hit + 1) % 4].set(x, z, now, 0);
    if (G.BK && G.BK.noise) { G.BK.noise(big ? .32 : .16, big ? 900 : 1500, big ? .3 : .15); G.BK.note(rnd(380, 560), .12, 'sine', big ? .12 : .07, rnd(760, 980)); }
  };
  const step = (who, x, z, v, now, big, gap) => { const f = foot[who]; if (now < f.at && !big) return; for (const q of PUD) { const a = (x - q.x) / (q.r * 1.25), b = (z - q.z) / q.r; if (a * a + b * b < .62 * S.fill) { if (v < 1.2 && !big) return; f.at = now + gap; splash(x, q.y, z, big); return; } } };
  const fly = dt => { let any = false; for (let i = 0; i < NB; i++) { const d = D[i]; let s = 0; if (d.t < 1.4) { d.t += dt; d.vy -= 15 * dt; d.x += d.vx * dt; d.y += d.vy * dt; d.z += d.vz * dt; if (d.y < .1) d.t = 9; else { s = d.s; any = true; } } o3.position.set(d.x, s ? d.y : -50, d.z); o3.scale.setScalar(s || .001); o3.updateMatrix(); drops.setMatrixAt(i, o3.matrix); } drops.instanceMatrix.needsUpdate = true; drops.visible = any; };

  // ---------- đổi thời tiết
  const L = { bum: { rain: 'Mưa rồi! Con dẫm vũng nước đi!', rainbow: 'Con nhìn kìa, cầu vồng!' }, bean: { rain: C.EN('Splash the puddles!'), rainbow: C.EN('Look! A rainbow!') } };
  const speak = k => { const id = G.KID + k; if (told[id] || C.quiet || C.busy || C.in || P.frozen || (G.isSpeaking && G.isSpeaking())) return; const t = L[G.KID === 'bean' ? 'bean' : 'bum'][k]; if (t) { told[id] = 1; Promise.resolve(G.say(t)).catch(() => {}); } };
  const go = kind => {
    S.kind = kind; S.t = 0; if (kind === 'rain') { S.wet = WET; S.owed = false; sound(); } if (kind === 'wind') sound(); if (kind === 'sun') S.next = rnd(100, 170);
    if (kind === 'rainbow') { S.owed = false; bow._y = yawFor(); place(); tiltT = 0; if (G.BK && G.BK.note) [523, 587, 659, 784, 880, 1047].forEach((f, i) => setTimeout(() => { if (C.on && !C.busy) G.BK.note(f, .5, 'sine', .1); }, i * 170)); }
    document.dispatchEvent(new CustomEvent('city:weather', { detail: { kind } }));
  };
  // cầu vồng luôn ở xa, đi theo máy quay như cầu vồng thật: bé lái xe tới đâu cũng không chạm hay chui qua, nhà cửa luôn đứng trước
  const FAR = 165, place = () => { const y = bow._y; bow.position.set(C.view.x - Math.sin(y) * FAR, -9, C.view.z - Math.cos(y) * FAR); bow.rotation.y = y; bow.scale.setScalar(FAR / 88); };
  const yawFor = () => C.openYaw(P.x, P.z, 15, G.KID === 'bean' ? 0 : C.view.yaw, .1);
  const untilt = () => { if (tilt && C.view.shot === tilt) C.shot(null); tilt = null; };
  const clear = () => { untilt(); S.kind = 'sun'; S.t = S.rain = S.wind = S.fill = S.bow = S.wet = S.away = S.calm = 0; S.owed = false; if (!ready) return; for (const m of [rain, leaf, pud, bow, drops]) m.visible = false; for (const d of D) d.t = 9; if (gray) { gray = 0; paintSky(); } if (ac) { vol = 0; ac.close().catch(() => {}); ac = gn = fl = null; } };
  C.weather = { get kind() { return S.kind; }, get rain() { return S.rain; }, get wind() { return S.wind; }, get puddles() { return S.fill > .3 ? PUD : []; }, start: k => { if (!ready || !C.on || C.busy || C.in || !['sun', 'wind', 'rain', 'rainbow'].includes(k)) return false; untilt(); go(k); return true; } };

  C.sys({
    id: 'thoitiet',
    init() {
      T = window.THREE; cam = C.cam; P = C.player; o3 = new T.Object3D(); mix = { bg: new T.Color(), fog: new T.Color(), sun: new T.Color(), a: new T.Color(), o: {} }; Object.assign(mix.o, { bg: mix.bg, fog: mix.fog, sun: mix.sun });
      U = { uT: { value: 0 }, uC: { value: new T.Vector3() }, uA: { value: 0 }, uL: { value: 1 } }; build();
      for (const m of [rain, leaf, pud, bow]) { m.material.uniforms.uT = U.uT; m.material.uniforms.uC = U.uC; m.material.uniforms.uL = U.uL; m.material.uniforms.uA = m === leaf ? { value: 0 } : U.uA; } ready = true;
    },
    open() { clear(); S.next = rnd(35, 55); S.n = Math.random() < .5 ? 0 : 1; }, close() { clear(); },
    tick(now, dt) {
      if (!ready) return; const off = !!C.in || !!C.busy; S.t += off ? 0 : dt; S.calm = off || P.frozen ? 0 : S.calm + dt; S.away = off ? S.away + dt : 0;
      // đang làm việc hay ở trong nhà: mưa gió nhạt đi rồi ẩn; bận lâu thì trời tạnh, lúc xong việc sẽ thấy cầu vồng
      if (off) { if (tilt) untilt(); if (S.kind !== 'sun' && S.away > 25) { S.owed = S.kind === 'rain'; S.wet = 0; go('sun'); } if (S.kind === 'sun' && S.next > 0) S.next -= dt; }
      else if (S.kind === 'sun') { S.next -= dt; if (S.owed && S.calm > 2.5) { if (dark()) S.owed = false; else go('rainbow'); } else if (S.next <= 0 && S.calm > 4) go(!dark() && S.n++ % 2 ? 'rain' : 'wind'); }
      else if (S.kind === 'wind' && S.t > WIND) go('sun');
      else if (S.kind === 'rain') { if (S.t > 3) speak('rain'); if (S.t > RAIN) go(dark() ? 'sun' : 'rainbow'); }
      else if (S.kind === 'rainbow' && S.t > BOW) go('sun');

      const hide = !!C.in, fast = off ? .8 : .28; S.rain = hide ? 0 : near(S.rain, !off && S.kind === 'rain' ? 1 : 0, dt * fast); S.wind = hide ? 0 : near(S.wind, !off && S.kind === 'wind' && S.t < WIND - 3 ? 1 : 0, dt * (off ? .8 : .4));
      if (S.kind !== 'rain' && !off) S.wet = Math.max(0, S.wet - dt); S.fill = hide ? 0 : near(S.fill, !off && S.wet > 0 && (S.kind !== 'rain' || S.t > 2) ? 1 : 0, dt * (off ? 1.2 : S.kind === 'rain' ? .16 : .12)); S.bow = hide ? 0 : near(S.bow, !off && S.kind === 'rainbow' && S.t < BOW - 4 ? 1 : 0, dt * (off ? 1 : .32));
      if (Math.abs(S.rain - gray) > .02 || (S.rain !== gray && (S.rain === 0 || S.rain === 1))) { gray = S.rain; paintSky(); }
      hum(now); rain.visible = S.rain > .01; leaf.visible = S.wind > .01; pud.visible = S.fill > .02; bow.visible = S.bow > .01; if (drops.visible) { if (hide) drops.visible = false; else fly(dt); }
      if (!rain.visible && !leaf.visible && !pud.visible && !bow.visible) { hop0 = P.hop; return; }
      U.uT.value = now; U.uC.value.set(C.view.x, 0, C.view.z); U.uA.value = S.rain; U.uL.value = .25 + .75 * night(); leaf.material.uniforms.uA.value = S.wind; pud.material.uniforms.uF.value = S.fill; bow.material.uniforms.uB.value = S.bow; if (bow.visible) place();
      if (S.fill > .4 && !off) { const land = hop0 > 0 && !(P.hop > 0); if (!(P.hop > 0)) step(0, P.x, P.z, P.v, now, land || (!!P.car && P.v > 6 && now > foot[0].at), P.car ? .22 : .3); if (!P.car) step(1, C.pal.x, C.pal.z, C.pal.v, now, false, .42); } hop0 = P.hop;
      // cầu vồng vừa hiện: máy quay ngẩng lên cho bé thấy trời, bé vẫn đi lại bình thường
      if (S.kind === 'rainbow' && !off) {
        if (!tilt && !tiltT && !P.frozen && S.t > .8 && S.t < BOW - 12 && !C.view.shot && (P.v < 1 || (!P.car && S.t > 6))) { const y = bow._y = yawFor(); place(); tiltN = now; tilt = { yaw: y, y: 5.4, dist: 15, pitch: .02 }; C.shot(tilt); tiltT = S.t; speak('rainbow'); }
        if (tilt && (S.t - tiltT > 6.5 || C.view.shot !== tilt || P.frozen || (P.car && P.v > 5) || C.touched > tiltN + 1.8)) untilt();   // bé chạm màn hình hay lái xe đi thì trả máy quay ngay
      }
    },
    lines(h, s, kid) { return Object.values(L[kid === 'bean' ? 'bean' : 'bum']); },
  });
})();


// ===== Hệ thống: thú nhỏ trong phố. Mèo ngủ trên tường, chó chạy theo bé một đoạn rồi về, bồ câu bay lên rồi đáp xuống, vịt bơi, sóc leo cây =====
// Mỗi loài một InstancedMesh; chân, cánh, đuôi, đầu cử động ngay trong shader nên cả đàn chỉ tốn một lượt vẽ. Con nào xa máy quay thì không vẽ.
// Không có lời đọc nào. Phần khác dùng được: C.thuvat.list('dog') -> [{ kind, x, y, z }], sự kiện 'city:thu' (detail.kind, detail.what).
(function () {
  const G = window.G, C = G.CITY, PI = Math.PI, sin = Math.sin, cos = Math.cos, hyp = Math.hypot, abs = Math.abs, min = Math.min, max = Math.max, clamp = (v, a, b) => (v < a ? a : v > b ? b : v), rnd = (a, b) => a + Math.random() * (b - a);
  const turn = (a, b, k) => { let d = (b - a) % (2 * PI); if (d > PI) d -= 2 * PI; if (d < -PI) d += 2 * PI; return a + d * k; };
  const INK = '#2b2140', W = C.W, P = C.player;

  // ---------- chỗ ở của từng con, toạ độ tính từ tâm khu; mỗi con vài chỗ dự phòng, chỗ nào vướng nhân vật, trò, cửa nhà thì thử chỗ sau
  const CATS = [['plaza', '#ffb566', [13.7, 13], [-13.7, 12.7], [13.6, 4.6]], ['bakery', '#c9c4d4', [13.7, 1.3], [-13.7, 9.5]], ['post', '#ffffff', [13.7, .8], [13.7, 14]], ['train', '#ffcf8a', [13.6, 13], [-13.7, 12.5]], ['library', '#ffb566', [-13.5, 7.3], [13.4, 7.1]]];
  // thư viện: đừng đặt ở (12.4, 1), nhiệm vụ doiam cho mọt sách và cái kén ở đó; quảng trường ngày lễ có đồ trang trí ở (±14.4, 13) nên cần chỗ thứ ba
  const DOGS = [['post', '#ffffff', [-13.2, -.4], [13.2, -.6]], ['park', '#ffe0b0', [-12.9, -.3], [12.8, 12.6]], ['market', '#f2c79a', [-13.4, .6], [13.4, .6], [13.4, 13]], ['school', '#ffffff', [-13.2, .4], [13.4, 8], [13, 13]]];
  const TREES = [['plaza', -14, -4, 1, 'pine', 1.1], ['plaza', 14, -14, 1, 'round', 2.2], ['school', 14.6, 2.6, .9, 'round', 2.1], ['library', -14.6, 14, .85, 'round', 1], ['post', -15, -4.6, 1, 'pine', 1], ['bakery', -13.8, -6.4, 1, 'pine', 1], ['train', -14.4, -9, 1, 'pine', 1.1], ['market', 14.8, 3.2, .91, 'round', 2.1]];   // khu, x, z, cỡ cây, loại, phía sóc đứng gặm hạt
  const PONDS = [['plaza', 0, -7, 3.45, 3.45, .87, .2, 4], ['port', 1.2, -5.35, 2.9, .55, .1, -.2, 3], ['beach', 11, -14.6, 2.6, 1.1, .15, .24, 4]];   // khu, tâm, hai bán kính, mặt nước, tốc độ, số vịt con

  // ---------- hình có khớp: mỗi mảnh là [loại khớp, tâm khớp x, y, z, vẽ]
  // iA (mỗi con một bộ bốn số): x pha bước chân hoặc nhịp thở, y biên độ bước (âm là ngồi) hoặc độ tỉnh của mèo, z cánh hoặc đuôi, w gật đầu
  const GLSL = `
vec3 transformed = position; {
  vec3 q = position - aO; float ax = 0., ay = 0., az = 0., k = aK, sit = max(0., -iA.y), amp = max(0., iA.y);
  if (k > 14.5 && k < 16.5) { ax = (k < 15.5 ? 1. : -1.) * sin(iA.x) * amp - 1.25 * sit; q.y += sit * .02; }
  else if (k > .5 && k < 2.5) { ax = (k < 1.5 ? 1. : -1.) * sin(iA.x) * amp; q.y += sit * .19 * (1. + q.y / .45); q.z -= sit * .07; }
  else if (k > 2.5 && k < 4.5) { az = k < 3.5 ? iA.z : -iA.z; if (iA.z < -5.) q = vec3(0.); }
  else if (k > 4.5 && k < 5.5) ay = iA.z;
  else if (k > 5.5 && k < 6.5) ax = iA.w;
  else if (k > 6.5 && k < 8.5) { ax = iA.w; q *= k < 7.5 ? smoothstep(.2, .7, iA.y) : 1. - smoothstep(.2, .6, iA.y); q.y += iA.y * .17; }
  else if (k > 8.5 && k < 9.5) q.y *= 1. + iA.x;
  else if (k > 9.5 && k < 10.5) ax = iA.w;
  else if (k > 10.5 && k < 11.5) { ax = iA.w; q.y += iA.y * .17; }
  else if (k > 16.5 && k < 17.5) ax = iA.z;
  else if (k > 17.5 && k < 18.5) { if (iA.z > -5.) q = vec3(0.); }
  else if (k > 18.5 && k < 20.5) { if ((k < 19.5) != (iA.x < .5)) q = vec3(0.); }
  float cx = cos(ax), sx = sin(ax), cy = cos(ay), sy = sin(ay), cz = cos(az), sz = sin(az);
  q = vec3(q.x, q.y * cx - q.z * sx, q.y * sx + q.z * cx); q = vec3(q.x * cy + q.z * sy, q.y, q.z * cy - q.x * sy); q = vec3(q.x * cz - q.y * sz, q.x * sz + q.y * cz, q.z);
  transformed = q + aO;
  if (sit > 0. && ((k > 4.5 && k < 6.5) || (k > 13.5 && k < 14.5))) { float a = -.62 * sit; vec2 e = transformed.yz - vec2(.35, -.35); transformed.yz = vec2(e.x * cos(a) - e.y * sin(a), e.x * sin(a) + e.y * cos(a)) + vec2(.35 - .15 * sit, -.35); }
}`;
  let mat = null;
  const material = () => { if (mat) return mat; mat = new window.THREE.MeshLambertMaterial({ vertexColors: true }); mat.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float aK; attribute vec3 aO; attribute vec4 iA;').replace('#include <begin_vertex>', GLSL).replace('#include <color_vertex>', '#include <color_vertex>\n#ifdef USE_INSTANCING_COLOR\nif (aK < -.5) vColor.rgb = color.rgb;\n#endif'); }; return mat; };
  // quả cầu ít mặt cho vật bé: seg nhỏ thì 8, 32 hoặc 72 tam giác (bóng vẫn mượt), chỉ seg từ 10 mới dùng cầu tròn của khung
  const orbs = {}, orb = k => { if (orbs[k]) return orbs[k]; const g = orbs[k] = new window.THREE.OctahedronGeometry(1, k); g.attributes.normal.copy(g.attributes.position); return g; };
  const shape = parts => {
    const T = window.THREE, p = new C.Paint(), K = [], O = []; p.ball = (x, y, z, r, c, o = {}) => (o.seg >= 10 ? C.Paint.prototype.ball.call(p, x, y, z, r, c, o) : p.raw(orb(o.seg < 6 ? 0 : o.seg < 8 ? 1 : 2), x, y, z, r, o.ry2 || r * (o.sy || 1), r * (o.sz || 1), c, o)); for (const [k, x, y, z, f] of parts) { const a = p.P.length; f(p); for (let i = a; i < p.P.length; i += 3) { K.push(k); O.push(x, y, z); } }
    const g = p.mesh().children[0].geometry; g.setAttribute('aK', new T.Float32BufferAttribute(K, 1)); g.setAttribute('aO', new T.Float32BufferAttribute(O, 3)); return g;
  };
  const tor = {}, hoop = (p, x, y, z, rx, ry, c, o = {}) => { const k = o.arc || 2 * PI, g = tor[k] = tor[k] || new window.THREE.TorusGeometry(1, .09, 3, k > 6 ? 10 : 6, k); return p.raw(g, x, y, z, rx, ry, o.k || .8, c, { flat: 1, ...o }); };
  const eyes = (p, x, y, z, r) => { for (const s of [-1, 1]) { p.ball(s * x, y, z, r, INK, { seg: r > .045 ? 6 : 5, sy: 1.2 }); p.ball(s * x + r * .3, y + r * .5, z + r * .85, r * .36, '#ffffff', { seg: 4 }); } };

  const catShape = () => {
    const F = '#ffffff', D = '#d2c4b4', H = [.36, .3, .2], hd = (k, f) => [k, ...H, f];
    return shape([
      [9, 0, 0, 0, p => { p.ball(-.02, .28, 0, .56, F, { seg: 12, ry2: .32, sz: .72 }); p.ball(-.34, .27, .06, .33, F, { seg: 8, sy: .85 }); for (const [x, a, b] of [[-.24, .375, .3], [-.04, .41, .325], [.15, .39, .305]]) hoop(p, x, .28, 0, a, b, D, { ry: PI / 2, arc: PI }); }],
      [0, 0, 0, 0, p => { for (const [x, z] of [[.2, .46], [.42, .5]]) p.ball(x, .07, z, .1, '#fff6e8', { seg: 7, sz: 1.4, sy: .7 }); for (const [x, y, z, r] of [[-.52, .1, .16, .1], [-.42, .09, .32, .1], [-.26, .09, .42, .095]]) p.ball(x, y, z, r, F, { seg: 7, sz: 1.3 }); }],
      [5, -.2, .09, .44, p => { p.ball(-.1, .09, .47, .09, D, { seg: 7, sz: .9, sy: 1 }); p.ball(.02, .09, .48, .075, F, { seg: 6 }); }],
      hd(11, p => {
        p.ball(.36, .36, .28, .3, F, { seg: 12, sy: .88 }); for (const s of [-1, 1]) { p.cone(.36 + s * .18, .53, .25, .13, .24, F, { seg: 4, rz: -s * .22 }); p.cone(.36 + s * .18, .545, .3, .075, .16, '#ff9fb2', { seg: 4, rz: -s * .22 }); p.ball(.36 + s * .19, .28, .5, .055, '#ffb3c0', { seg: 5, sz: .5 }); for (const k of [0, 1]) p.box(.36 + s * .25, .295 - k * .055, .5, .2, .014, .014, '#8d8494', { rz: s * (.12 - k * .24) }); }
        p.ball(.36, .285, .53, .1, '#fff6e8', { seg: 8, sy: .7, sz: .7 }); p.ball(.36, .325, .6, .034, '#ff7d95', { seg: 5 }); for (const x of [-.09, 0, .09]) p.box(.36 + x, .575, .39, .035, .02, .16, D, { rx: .5 });
      }),
      hd(8, p => { for (const s of [-1, 1]) hoop(p, .36 + s * .125, .4, .545, .062, .05, INK, { k: .4, arc: PI, rz: PI }); }),
      hd(7, p => { p.at(.36, 0, 0, 0, q => eyes(q, .125, .385, .545, .052)); }),
    ]);
  };
  const dogShape = () => {
    const F = '#ffffff', E = '#9a6238', leg = (s, z, k) => [k, s * .17, .45, z, p => { p.cyl(s * .17, .06, z, .095, .42, F, { seg: 6, open: true }); p.ball(s * .17, .07, z + .04, .11, '#fff6e8', { seg: 6, sy: .7, sz: 1.25 }); }];
    return shape([
      [14, 0, 0, 0, p => {
        p.ball(0, .6, -.06, .31, F, { seg: 10, sz: 1.62, sy: .95 }); p.ball(0, .57, .26, .26, '#fff6e8', { seg: 8, sz: .9 }); p.ball(.07, .72, -.24, .24, E, { seg: 8, sz: 1.1, sy: .85 });
        p.cyl(0, .72, .3, .25, .1, '#ff5d6c', { seg: 10, rx: .45 }); p.ball(0, .66, .53, .07, '#ffd23f', { seg: 6, sz: .5 });
      }],
      [6, 0, .84, .34, p => {
        p.ball(0, 1.08, .44, .36, F, { seg: 11, sy: .95 }); p.ball(.15, 1.17, .56, .2, E, { seg: 7, sz: .92 }); eyes(p, .145, 1.13, .77, .058);
        p.ball(0, .97, .76, .185, '#fff6e8', { seg: 8, sy: .78, sz: 1.05 }); p.ball(0, 1.05, .94, .07, INK, { seg: 6, sy: .8 }); p.soft(0, .8, .86, .13, .05, .2, '#ff8fa3', { b: .02, rx: .5 });
        for (const s of [-1, 1]) { p.ball(s * .35, 1.05, .4, .13, E, { seg: 7, sy: 2, sz: 1, rz: s * .22 }); p.ball(s * .26, 1, .7, .06, '#ffb3c0', { seg: 5, sz: .5 }); }
      }],
      [5, 0, .72, -.5, p => { p.ball(0, .82, -.58, .085, F, { seg: 6, sy: 1.8, rx: -.5 }); p.ball(0, 1, -.66, .075, E, { seg: 6, sy: 1.7, rx: -.2 }); }],
      leg(1, .24, 1), leg(-1, .24, 2), leg(1, -.36, 16), leg(-1, -.36, 15),
    ]);
  };
  const birdShape = () => {
    const F = '#ffffff', D = '#c3c6d6', wing = s => [s > 0 ? 3 : 4, s * .1, .34, 0, p => { p.ball(s * .36, .34, 0, .3, F, { seg: 6, ry2: .025, sz: .62 }); p.ball(s * .64, .34, -.05, .19, '#8d92ab', { seg: 5, ry2: .03, sz: .8 }); }];
    return shape([
      [0, 0, 0, 0, p => { p.ball(0, .28, 0, .17, F, { seg: 8, sz: 1.55, rx: -.25 }); p.box(0, .2, -.33, .17, .03, .24, D, { rx: .1 }); p.box(0, .2, -.42, .17, .034, .07, '#7f849e', { rx: .1 }); }],
      [18, 0, 0, 0, p => { for (const s of [-1, 1]) { p.ball(s * .135, .3, -.04, .075, D, { seg: 6, sy: 1.5, sz: 2.9, rx: -.2 }); p.ball(s * .165, .29, -.16, .05, '#7f849e', { seg: 5, sy: 1.3, sz: 1.6, rx: -.3 }); } }],
      [6, 0, .34, .14, p => { p.ball(0, .4, .18, .105, '#8fc7b4', { seg: 6, sy: 1.25 }); p.ball(0, .55, .22, .115, F, { seg: 7 }); p.cone(0, .54, .31, .035, .11, '#ff9f43', { seg: 4, rx: PI / 2 }); for (const s of [-1, 1]) p.ball(s * .075, .575, .295, .024, INK, { seg: 4 }); }],
      wing(1), wing(-1),
      ...[1, -1].map(s => [s > 0 ? 1 : 2, s * .06, .16, 0, p => { p.ball(s * .06, .08, .01, .028, '#ff8a6b', { seg: 5, sy: 3 }); }]),
    ]);
  };
  const duckShape = () => {
    const F = '#ffffff';
    return shape([
      [-1, 0, 0, 0, p => { const T = window.THREE; for (const [k, z, c] of [[.5, -.05, '#d9f6ff'], [.68, -.22, '#a5e4fa']]) p.raw(new T.RingGeometry(.88, 1, 14, 1).rotateX(-PI / 2), 0, .02, z, k, 1, k * 1.4, c, { flat: 1 }); }],
      [10, 0, .12, 0, p => {
        p.ball(0, .2, 0, .36, F, { seg: 10, sy: .74, sz: 1.35 }); p.cone(0, .28, -.4, .15, .34, F, { seg: 6, rx: -.95 }); for (const s of [-1, 1]) p.ball(s * .31, .27, -.05, .22, '#e9e6e0', { seg: 7, sz: 1.35, sy: .75 }).ball(s * .3, .3, -.3, .07, '#d8d4cc', { seg: 5, sz: 1.6 });
        p.cyl(0, .3, .3, .15, .3, F, { seg: 7, r2: .13, open: true }); p.ball(0, .68, .34, .245, F, { seg: 9 }); eyes(p, .115, .74, .535, .042); p.ball(0, .63, .6, .12, '#ff9a2e', { seg: 7, sy: .4, sz: 1.2 }); for (const s of [-1, 1]) p.ball(s * .17, .63, .5, .045, '#ffb09a', { seg: 5, sz: .5 });
      }],
    ]);
  };
  const squirrelShape = () => {
    const F = '#d97b3a', L = '#ffe7c4', D = '#b85f28';
    return shape([
      [0, 0, 0, 0, p => {
        p.ball(0, .24, -.02, .165, F, { seg: 9, sz: 1.5 }); p.ball(0, .19, .06, .13, L, { seg: 7, sz: 1.4 }); for (const s of [-1, 1]) p.ball(s * .13, .17, -.13, .09, F, { seg: 6, sz: 1.2 });
      }],
      [6, 0, .32, .2, p => {
        p.ball(0, .42, .29, .19, F, { seg: 10, sy: .95 }); p.ball(0, .37, .42, .09, L, { seg: 7, sy: .8 }); p.ball(0, .405, .505, .024, '#6b3222', { seg: 5 }); eyes(p, .1, .455, .425, .046);
        for (const s of [-1, 1]) { p.ball(s * .115, .6, .25, .055, F, { seg: 6, sy: 1.6 }); p.ball(s * .115, .6, .285, .03, '#ffc9a0', { seg: 5, sy: 1.6 }); p.ball(s * .14, .365, .4, .035, '#ff9f8f', { seg: 5, sz: .6 }); p.ball(s * .065, .235, .4, .042, D, { seg: 6 }); }
        p.ball(0, .215, .43, .062, '#e6a552', { seg: 6, sy: 1.15 }); p.ball(0, .262, .43, .066, '#6b4426', { seg: 6, sy: .55 });
      }],
      [17, 0, .22, -.22, p => { [[.24, -.32, .1], [.36, -.42, .135], [.52, -.46, .16], [.69, -.43, .165], [.83, -.34, .13]].forEach(([y, z, r], i) => p.ball(0, y, z, r, i === 4 ? L : i % 2 ? D : F, { seg: 7 })); }],
      ...[[1, .13, 1], [-1, .13, 2], [1, -.18, 2], [-1, -.18, 1]].map(([s, z, k]) => [k, s * .1, .18, z, p => { p.ball(s * .1, .075, z + .02, .055, D, { seg: 6, sy: 1.3, sz: 1.35 }); }]),
    ]);
  };
  // chữ Z bay lên khi mèo ngủ; trái tim khi con vật vui
  const signShape = () => shape([
    [19, 0, 0, 0, p => { p.box(0, .3, 0, .4, .1, .06, '#ffffff', { flat: 1 }); p.box(0, 0, 0, .4, .1, .06, '#ffffff', { flat: 1 }); p.box(.13, .05, 0, .1, .4, .06, '#ffffff', { flat: 1, rz: .72 }); }],
    [20, 0, 0, 0, p => { for (const s of [-1, 1]) p.ball(s * .12, .28, 0, .15, '#ff5d7a', { seg: 7, sz: .5 }); p.cone(0, .24, 0, .245, .3, '#ff5d7a', { seg: 8, rx: PI, }); }],
  ]);

  // ---------- một đàn: ghi từng con vào lưới, con nào khuất thì bỏ qua
  let M = null, col = null, vx = null, vy = null, vz = null, pos = null; const herds = [];
  function Herd(geo, n, m) {
    const T = window.THREE, mesh = new T.InstancedMesh(geo, m || material(), n), a = new T.InstancedBufferAttribute(new Float32Array(n * 4), 4); a.setUsage(T.DynamicDrawUsage); geo.setAttribute('iA', a); mesh.instanceColor = new T.InstancedBufferAttribute(new Float32Array(n * 3).fill(1), 3); mesh.instanceMatrix.setUsage(T.DynamicDrawUsage); mesh.frustumCulled = false; mesh.count = 0; C.scene.add(mesh);
    const h = { mesh, k: 0, n, put(c, x, y, z, w) { const k = this.k; if (k >= n) return; mesh.setMatrixAt(k, M); a.array[k * 4] = x; a.array[k * 4 + 1] = y; a.array[k * 4 + 2] = z; a.array[k * 4 + 3] = w; if (c) { const e = mesh.instanceColor.array; e[k * 3] = c.r; e[k * 3 + 1] = c.g; e[k * 3 + 2] = c.b; } this.k = k + 1; }, end() { mesh.count = this.k; mesh.visible = this.k > 0; if (this.k) { mesh.instanceMatrix.needsUpdate = a.needsUpdate = mesh.instanceColor.needsUpdate = true; } this.k = 0; } };
    herds.push(h); return h;
  }
  // đặt ma trận M: vị trí, hướng, ngả, cỡ
  const pose = (x, y, z, yaw, pitch, s) => { const c = cos(yaw), n = sin(yaw), a = cos(pitch), b = sin(pitch), e = M.elements; e[0] = c * s; e[1] = 0; e[2] = -n * s; e[4] = n * b * s; e[5] = a * s; e[6] = c * b * s; e[8] = n * a * s; e[9] = -b * s; e[10] = c * a * s; e[12] = x; e[13] = y; e[14] = z; };
  let cx = 0, cz = 0, fx = 0, fz = 0, fw = 1;
  const seen = (x, z, far) => { const a = x - cx, b = z - cz, d = a * fx + b * fz; return d > -3 && a * a + b * b < far * far && abs(a * fz - b * fx) < max(0, d) * fw + 4; };   // sau lưng hoặc ngoài hai mép màn hình thì không vẽ
  const blob = (x, y, z, r) => { if (r < .06) return; pose(x, y, z, 0, 0, r); shade.put(null, 0, 0, 0, 0); };
  let props, shade, cats, dogs, birds, ducks, squirrels, signs; let cat = [], dog = [], bird = [], fam = [], sq = []; const fl = []; let nf = 0;
  const float = (kind, x, y, z) => { const f = fl[nf = (nf + 1) % fl.length]; f.on = true; f.kind = kind; f.t = 0; f.x = x; f.y = y; f.z = z; };

  // ---------- tiếng kêu nhỏ, tự tổng hợp; im khi bé làm việc hoặc đang có lời đọc
  let hush = 0; const tone = (...a) => { if (G.BK && C.on && !C.busy) G.BK.note(...a); }, later = (ms, f) => setTimeout(() => { if (C.on && !C.busy && !C.in) f(); }, ms);
  const can = gap => { if (C.busy || C.in || G.MUTE || G.isSpeaking() || C.now < hush) return false; hush = C.now + gap; return true; };
  const bark = () => { if (!can(1)) return; tone(430, .09, 'triangle', .13, 250); later(170, () => tone(470, .1, 'triangle', .13, 270)); };
  const meow = () => { if (!can(2)) return; tone(560, .16, 'triangle', .07, 860); later(140, () => tone(860, .34, 'triangle', .07, 480)); };
  const quack = () => { if (!can(1.5)) return; tone(330, .09, 'sawtooth', .03, 230); later(150, () => tone(330, .12, 'sawtooth', .03, 210)); };
  const chirp = () => { if (!can(1)) return; tone(1700, .05, 'sine', .05, 2300); later(90, () => tone(1800, .05, 'sine', .05, 2500)); };
  const flap = () => { if (!can(1)) return; for (let i = 0; i < 6; i++) later(i * 75, () => G.BK && G.BK.noise(.07, 850 + i * 60, .11 - i * .012)); };
  const tell = (kind, what) => document.dispatchEvent(new CustomEvent('city:thu', { detail: { kind, what } }));

  // ---------- dựng đàn
  let ray = null; const ground = (b, x, z) => { ray.set(pos.set(x, 40, z), vy.set(0, -1, 0)); const h = ray.intersectObject(b.g, true)[0]; return h ? h.point.y : .14; };
  const far = (x, z, r) => W.npcs.every(n => hyp(n.home.x - x, n.home.z - z) > r) && Object.values(C.toys).every(t => t.room || t.x == null || hyp(t.x - x, t.z - z) > r) && Object.values(C.rooms).every(t => hyp(t.dx - x, t.dz - z) > r) && (C.garageSpots || []).every(t => hyp(t.x - x, t.z - z) > r + 1);
  const wall = q => {                                                    // bức tường gạch thấp có mũ đá, chậu hoa và dây leo
    q.box(0, 0, 0, 2.5, 1.1, .6, '#e39a76'); q.box(0, 0, 0, 2.62, .16, .72, '#cfc6b8'); q.box(0, 1.1, 0, 2.7, .17, .84, '#fff1dc');
    for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) { const w = .5, a = -.98 + i * .62 + (j % 2 ? .11 : -.01); q.box(a, .22 + j * .29, .3, w, .22, .035, ['#d6825f', '#eeb08d', '#dd8e69'][(i + j * 2) % 3], { flat: 1 }); }
    for (const [a, y, r] of [[-1.2, 1.12, .19], [-1.16, .92, .16], [-1.22, .72, .13], [-1.05, .98, .13], [-1.12, .55, .1]]) q.ball(a, y, .32, r, y > 1 ? '#6cc95a' : '#57b84a', { seg: 6 });
    q.cyl(-1.02, 1.27, -.02, .15, .24, '#ff8f6b', { r2: .21, seg: 8 }); for (const [a, c, y] of [[-1.13, '#ff7aa2', 1.72], [-.9, '#ffd23f', 1.68], [-1, '#ffffff', 1.82]]) { q.ball(a, y - .14, -.02, .13, '#57b84a', { seg: 5 }); q.ball(a, y, .03, .095, c, { seg: 6 }); }
  };
  const bed = q => {                                                     // tấm nệm và bát nước của chó, thấp sát đất
    q.cyl(0, 0, 0, .86, .1, '#5fb8f3', { seg: 16 }); q.cyl(0, .06, 0, .66, .07, '#fff1dc', { seg: 14, flat: 1 }); q.cyl(1.05, 0, .5, .24, .15, '#ff7a6b', { seg: 10, r2: .2 }); q.cyl(1.05, .12, .5, .16, .04, '#7fd6fa', { seg: 9, flat: 1 });
  };

  function make() {
    const T = window.THREE; M = new T.Matrix4(); col = c => new T.Color(c); vx = new T.Vector3(); vy = new T.Vector3(); vz = new T.Vector3(); pos = new T.Vector3(); ray = new T.Raycaster();
    const c = document.createElement('canvas'); c.width = c.height = 32; const g2 = c.getContext('2d'), gr = g2.createRadialGradient(16, 16, 2, 16, 16, 16); gr.addColorStop(0, 'rgba(30,20,60,.42)'); gr.addColorStop(.65, 'rgba(30,20,60,.26)'); gr.addColorStop(1, 'rgba(30,20,60,0)'); g2.fillStyle = gr; g2.fillRect(0, 0, 32, 32);
    shade = Herd(new T.PlaneGeometry(2, 2).rotateX(-PI / 2), 40, new T.MeshBasicMaterial({ map: new T.CanvasTexture(c), transparent: true, depthWrite: false }));
    const at = (id, x, z) => { const b = C.blocks[id]; return b && { b, x: b.x + x, z: b.z + z }; }, first = (id, L, ok) => { for (const [x, z] of L) { const o = at(id, x, z); if (o && ok(o)) return o; } return null; }, WX = [-1.3, -.6, 0, .6, 1.3];
    for (const [id, k, ...L] of CATS) { const o = first(id, L, o => far(o.x, o.z, 3.3) && WX.every(i => C.free(o.x + i, o.z, .5) && ground(o.b, o.x + i, o.z) < .5)); if (!o) continue; C.addSolid({ x0: o.x - 1.35, x1: o.x + 1.35, z0: o.z - .42, z1: o.z + .42, h: 2 }); cat.push({ x: o.x + .25, y: 1.4, z: o.z, c: col(k), up: 0, on: false, near: 0, z0: rnd(0, 2), s: rnd(0, 9), cool: 0 }); }
    for (const [id, k, ...L] of DOGS) { const o = first(id, L, o => far(o.x, o.z, 3) && C.free(o.x, o.z, .8) && C.free(o.x + 1, o.z, .4)); if (!o) continue; const yaw = o.x > o.b.x ? -.7 : .7, y = max(.14, ground(o.b, o.x, o.z)); dog.push({ b: o.b, hx: o.x, hz: o.z, hy: y + .12, by: y, hw: yaw, c: col(k), x: o.x, z: o.z, yaw, v: 0, ph: 0, st: 'home', t: 0, cool: 0, tr: new Float32Array(600), n: 0, lx: 0, lz: 0, stuck: 0, s: rnd(0, 9), sit: 1 }); }
    for (const [id, x, z, s, kind, a] of TREES) { const o = at(id, x, z); if (!o || !W.solids.some(q => q.r && hyp(q.x - o.x, q.z - o.z) < .3)) continue; const e = climb(o, s, kind, a); if (e) sq.push(e); }
    for (const [id, x, z, rx, rz, y, v, n] of PONDS) { const o = at(id, x, z); if (o) fam.push({ x: o.x, z: o.z, rx, rz, y: y + .13, v, n, near: 0, joy: 0, c: col('#ffffff'), c2: col('#ffe14d') }); }
    flock();
    C.unbake(); props = Herd(shape([[19, 0, 0, 0, wall], [20, 0, 0, 0, bed]]), max(1, cat.length + dog.length));
    cats = Herd(catShape(), max(1, cat.length)); dogs = Herd(dogShape(), max(1, dog.length)); birds = Herd(birdShape(), max(1, bird.length)); ducks = Herd(duckShape(), max(1, fam.reduce((n, f) => n + f.n + 1, 0))); squirrels = Herd(squirrelShape(), max(1, sq.length)); signs = Herd(signShape(), 10); for (let i = 0; i < 10; i++) fl.push({ on: false, kind: 0, t: 0, x: 0, y: 0, z: 0 });
    C.thuvat = { list, dog, bird, cat, sq, fam, tris: () => [cats, dogs, birds, ducks, squirrels, signs, shade, props].map(h => h.mesh.geometry.index.count / 3) };
  }

  // ---------- mèo: ngủ, bé lại gần thì ngẩng đầu mở mắt, bé đứng lâu thì thả tim, bé đi thì ngủ tiếp
  function tickCats(now, dt) {
    for (const c of cat) {
      if (!seen(c.x, c.z, 42)) { c.up = 0; continue; }
      pose(c.x - .25, .13, c.z, 0, 0, 1); props.put(null, 0, 0, 0, 0); const d = hyp(P.x - c.x, P.z - c.z), on = d < (c.on ? 6.5 : 4.6) && !C.busy; if (on && !c.on && now > c.cool) { meow(); tell('cat', 'wake'); c.cool = now + 8; } c.near = on ? c.near + dt : 0; c.on = on; if (c.near > 2.2) { c.near = -2.5; float(1, c.x + .3, 2.65, c.z + .2); if (can(1)) for (let i = 0; i < 3; i++) later(i * 260, () => tone(62, .2, 'triangle', .16, 54)); }
      c.up += ((on ? 1 : 0) - c.up) * (1 - Math.exp(-dt * 4)); if (c.up < .15 && now > c.z0) { c.z0 = now + 1.5; float(0, c.x + .5, 2.05, c.z + .2); }
      const look = on ? clamp(Math.atan2(P.x - c.x, P.z - c.z), -.7, .7) : 0; c.yaw = turn(c.yaw || 0, look * .5, 1 - Math.exp(-dt * 3)); pose(c.x, c.y, c.z, c.yaw, 0, 1.18); const tw = sin(now * 1.1 + c.s);
      cats.put(c.c, sin(now * 1.7 + c.s) * .055, c.up, (tw > .75 ? sin(now * 13) * .4 : 0) * (1 - c.up) + sin(now * 3.4) * .5 * c.up, c.up * -.08 + sin(now * 1.7 + c.s) * .025);
    }
  }

  // ---------- chó: bé tới gần thì chạy ra, theo một đoạn (không bao giờ xuống lòng đường), ngồi vẫy đuôi chào rồi lần theo dấu chân cũ về nệm
  const go = (o, st) => { o.st = st; o.t = 0; o.stuck = 0; };
  const drop = o => {                                                     // ghi dấu chân, bỏ các vòng thừa
    if (o.n && hyp(o.x - o.lx, o.z - o.lz) < .5) return; for (let i = 0; i < o.n - 2; i++) if (hyp(o.tr[i * 2] - o.x, o.tr[i * 2 + 1] - o.z) < .7) { o.n = i + 1; break; }
    if (o.n < 300) { o.tr[o.n * 2] = o.x; o.tr[o.n * 2 + 1] = o.z; o.n++; } o.lx = o.x; o.lz = o.z;
  };
  const step = (o, tx, tz, v, dt) => {
    const dx = tx - o.x, dz = tz - o.z, d = hyp(dx, dz); o.v += (v - o.v) * (1 - Math.exp(-dt * 8)); if (d < .02) return d; const m = min(d, o.v * dt), px = o.x, pz = o.z; o.yaw = turn(o.yaw, Math.atan2(dx, dz), 1 - Math.exp(-dt * 10)); o.x += dx / d * m; o.z += dz / d * m; if (o.st !== 'back') C.pushOut(o, .42);
    if (C.onRoad(o.x, o.z)) { o.x = px; o.z = pz; } const e = hyp(o.x - px, o.z - pz); o.ph += e * 5.2; o.stuck = v > 1 && e < v * dt * .25 ? o.stuck + dt : max(0, o.stuck - dt * 2); return d;
  };
  const apart = o => {                                                    // không đứng chồng lên thú cưng (C.vatnuoi), bạn đồng hành hay nhân vật trong phố
    for (let i = 0; i < 2; i++) { const q = i ? C.pal : C.vatnuoi && C.vatnuoi.kind && C.vatnuoi.at; if (!q) continue; const dx = o.x - q.x, dz = o.z - q.z, d = hyp(dx, dz); if (d > 1.25 || d < .001) continue; const px = o.x, pz = o.z, m = min(1.25 - d, .06); o.x += dx / d * m; o.z += dz / d * m; C.pushOut(o, .42); if (C.onRoad(o.x, o.z)) { o.x = px; o.z = pz; } }
    for (const n of W.npcs) { const dx = o.x - n.x, dz = o.z - n.z, d = dx * dx + dz * dz; if (d > 1.7 || d < 1e-4 || n.hidden) continue; const e = Math.sqrt(d), px = o.x, pz = o.z, m = min(1.3 - e, .06); if (m <= 0) continue; o.x += dx / e * m; o.z += dz / e * m; C.pushOut(o, .42); if (C.onRoad(o.x, o.z)) { o.x = px; o.z = pz; } }
  };
  const home = o => { o.x = o.hx; o.z = o.hz; o.yaw = o.hw; o.v = 0; o.n = 0; o.sit = 1; go(o, 'home'); };
  function tickDogs(now, dt) {
    for (const o of dog) {
      if (seen(o.hx, o.hz, 42)) { pose(o.hx, o.by, o.hz, o.hw, 0, 1); props.put(null, 1, 0, 0, 0); } const dp = hyp(P.x - o.x, P.z - o.z), quit = C.busy || P.car || dp > 26; o.t += dt; let sit = 0;
      if (o.st === 'home') {
        sit = 1; o.v = 0; const nr = dp < 9 && !C.busy; o.yaw = turn(o.yaw, nr ? Math.atan2(P.x - o.x, P.z - o.z) : o.hw, 1 - Math.exp(-dt * 4));
        if (dp > 9.5) o.cool = min(o.cool, now + 3); if (!quit && dp < 7 && now > o.cool && !P.frozen && !C.onRoad(P.x, P.z)) { o.n = 0; drop(o); go(o, 'run'); bark(); tell('dog', 'follow'); }
      } else if (o.st === 'run') {
        const s = sin(P.yaw), c = cos(P.yaw), tx = P.x + s * .4 - c * 2.6, tz = P.z + c * .4 + s * 2.6, d = hyp(tx - o.x, tz - o.z);   // chạy ngang hàng bên trái (sau lưng bé là bạn đồng hành và thú cưng)
        if (d > (o.v > .6 ? .35 : 1.1)) step(o, tx, tz, clamp(d * 3, 2.5, 9.6), dt); else { o.v += (0 - o.v) * (1 - Math.exp(-dt * 9)); o.yaw = turn(o.yaw, Math.atan2(P.x - o.x, P.z - o.z), 1 - Math.exp(-dt * 6)); if (P.v < .5) sit = 1; }
        drop(o); if (quit) go(o, 'back'); else if (o.t > 24 || o.n > 290 || o.stuck > .9 || (o.t > 1 && C.onRoad(P.x, P.z))) { go(o, 'bye'); bark(); }
      } else if (o.st === 'bye') {
        o.v += (0 - o.v) * (1 - Math.exp(-dt * 9)); sit = 1; o.yaw = turn(o.yaw, Math.atan2(P.x - o.x, P.z - o.z), 1 - Math.exp(-dt * 7)); if (o.t > .5 && o.t - dt <= .5) float(1, o.x, 1.75, o.z); if (o.t > 2.4 || quit) { go(o, 'back'); tell('dog', 'home'); }
      } else {
        const i = o.n - 1; if (i < 0 || o.t > 40) { home(o); o.cool = now + 14; } else if (step(o, o.tr[i * 2], o.tr[i * 2 + 1], 5, dt) < .3) { o.n--; if (o.n <= 0) { o.x = o.hx; o.z = o.hz; go(o, 'home'); o.cool = now + 14; } }
      }
      if (o.st === 'run' || o.st === 'bye') apart(o); o.sit += (sit - o.sit) * (1 - Math.exp(-dt * 9)); if (!seen(o.x, o.z, 48)) continue;
      const amp = clamp(o.v / 7, 0, 1), gait = o.sit > .04 ? -o.sit : amp * .85, hx = hyp(o.x - o.hx, o.z - o.hz), y = .14 + (o.hy - .14) * clamp(1.5 - hx * 1.4, 0, 1), happy = dp < 9 && !C.busy;
      pose(o.x, y + abs(sin(o.ph)) * .1 * amp, o.z, o.yaw, sin(o.ph) * .05 * amp, 1); dogs.put(o.c, o.ph, gait, sin(now * (happy ? 17 : 5) + o.s) * (happy ? .75 : .25), sin(now * 1.6 + o.s) * .06 + (o.sit > .5 ? .12 : 0)); blob(o.x, y + .035, o.z, .62);
    }
  }

  // ---------- bồ câu ở quảng trường
  const SPOT = [], PER = []; let mode = 0;
  function flock() {
    const b = C.blocks.plaza; if (!b) return; const T = window.THREE;
    for (let k = 0; k < 400 && SPOT.length < 44; k++) { const r = 1 + Math.sqrt(k / 400) * 14, a = k * 2.399, q = k % 3 ? 1 : 0, x = b.x + (q ? -4.5 : 5.5) + cos(a) * r, z = b.z + (q ? 4 : 10) + sin(a) * r; if (abs(x - b.x) > 14.5 || z - b.z > 14.5 || z - b.z < -14 || !C.free(x, z, .45) || SPOT.some(s => hyp(s.x - x, s.z - z) < 1.25) || !far(x, z, 1.8)) continue; const y = ground(b, x, z); if (y < .5) SPOT.push({ x, y, z, by: null, court: abs(x - b.x) < 12 && z > b.z - 1.5 }); }
    for (let i = 0; i < 9; i++) PER.push({ x: b.x - 4.4 + i * 1.1, y: 7.62, z: b.z - 15.28, by: null }); for (let i = 0; i < 11; i++) { const a = PI * (.1 + .8 * i / 10), x = b.x + cos(a) * 4.76, z = b.z - 7 + sin(a) * 4.76; PER.push({ x, y: ground(b, x, z), z, by: null }); }
    const cs = ['#aeb6d2', '#ffffff', '#c3c9dd', '#9aa5c4', '#e8d3bd'].map(col); for (let i = 0; i < min(12, SPOT.length - 6); i++) { const s = SPOT[i], o = { c: cs[i % 5], at: s, x: s.x, y: s.y, z: s.z, yaw: rnd(0, 6), fly: 0, dur: 1, wait: 0, x0: 0, y0: 0, z0: 0, side: 1, hi: 5, gx: s.x, gz: s.z, t: rnd(0, 3), v: 0, ph: 0, s: i * 1.9 }; s.by = o; bird.push(o); }
  }
  const pick = (L, o, calm) => { let k = Math.floor(Math.random() * L.length), best = null, bd = -1; for (let i = 0; i < L.length; i++) { const s = L[(k + i) % L.length]; if (s.by || (calm && s.court) || (L === SPOT && !C.free(s.x, s.z, .3))) continue; const d = hyp(s.x - P.x, s.z - P.z); if (d > 8) return s; if (d > bd) { bd = d; best = s; } } return best; };
  const fly = (o, s, wait) => { if (!s) return; if (o.at) o.at.by = null; o.at = s; s.by = o; o.x0 = o.x; o.y0 = o.y; o.z0 = o.z; o.fly = .0001; o.wait = wait; const d = hyp(s.x - o.x, s.z - o.z); o.dur = 2.3 + d * .07 + rnd(0, .9); o.side = (Math.random() < .5 ? -1 : 1) * rnd(2, 4.5); o.hi = rnd(3.6, 6.4); };
  let tu = true; const gather = () => {                                  // bé đi xa hoặc mở lại phố thì cả đàn tụ về sân, lần sau bé chạy tới vẫn có đàn chim để bay lên
    tu = true; mode = 0; for (const o of bird) o.at.by = null; let k = 0; for (const o of bird) { while (k < SPOT.length - 1 && !C.free(SPOT[k].x, SPOT[k].z, .3)) k++; const s = SPOT[min(k++, SPOT.length - 1)]; s.by = o; o.at = s; o.x = o.gx = s.x; o.y = s.y; o.z = o.gz = s.z; o.fly = 0; o.wait = 0; }
  };
  function tickBirds(now, dt) {
    const b = C.blocks.plaza; if (!bird.length) return; const xa = hyp(b.x - cx, b.z - cz); if (xa > 66) { if (!tu) gather(); return; } tu = false;
    const work = C.busy && abs(P.x - b.x) < 24 && abs(P.z - b.z) < 24 ? 1 : 0; if (work !== mode) { mode = work; for (const o of bird) if (o.at.court || (!work && o.y > .6)) fly(o, pick(work ? PER : SPOT, o, work), rnd(0, work ? .5 : 3)); }   // bé làm việc ở đây thì nhường sân, lên đậu trên cao
    const run = P.v > 3.2, R = P.car ? 6.5 : run ? 4 : 1.5, sx = P.x + sin(P.yaw) * P.v * .22, sz = P.z + cos(P.yaw) * P.v * .22; let up = 0;
    if (P.v > .6) for (const o of bird) if (!o.fly && hyp(o.x - sx, o.z - sz) < R && o.y < 1.2 + P.v) up++;
    if (up) { let k = 0; for (const o of bird) if (!o.fly && hyp(o.x - sx, o.z - sz) < R + (run ? 5 : 0)) fly(o, pick(mode ? PER : Math.random() < .22 ? PER : SPOT, o, mode), k++ * .045); flap(); if (k > 2) tell('bird', 'fly'); }
    for (const o of bird) {
      let wing = -9, nod = 0, pitch = 0, amp = 0;
      if (o.fly) {
        if (o.wait > 0) o.wait -= dt; else {
          o.fly += dt / o.dur; const u = min(1, o.fly), e = u * u * (3 - 2 * u), s = o.at, dx = s.x - o.x0, dz = s.z - o.z0, L = hyp(dx, dz) || 1, w = sin(u * PI) * o.side, px = o.x, pz = o.z, py = o.y;
          o.x = o.x0 + dx * e - dz / L * w; o.z = o.z0 + dz * e + dx / L * w; o.y = o.y0 + (s.y - o.y0) * e + Math.pow(sin(u * PI), .7) * o.hi; const mx = o.x - px, mz = o.z - pz; if (mx * mx + mz * mz > 1e-6) o.yaw = turn(o.yaw, Math.atan2(mx, mz), 1 - Math.exp(-dt * 7));
          const rise = (o.y - py) / max(dt, .001); wing = .15 + sin(now * (rise > -1 ? 27 : 15) + o.s) * (rise > -1 ? .95 : .55); pitch = clamp(-rise * .09, -.6, .35); if (u >= 1) { o.fly = 0; o.y = s.y; o.x = s.x; o.z = s.z; o.gx = s.x; o.gz = s.z; o.t = rnd(.5, 2); }
        }
      } else {
        o.t -= dt; if (o.t < 0) { o.t = rnd(1.2, 4.5); if (o.y < .6 && Math.random() < .6) { o.gx = o.at.x + rnd(-.65, .65); o.gz = o.at.z + rnd(-.65, .65); } }
        const dx = o.gx - o.x, dz = o.gz - o.z, d = hyp(dx, dz); if (d > .06) { const m = min(d, .75 * dt); o.x += dx / d * m; o.z += dz / d * m; o.yaw = turn(o.yaw, Math.atan2(dx, dz), 1 - Math.exp(-dt * 6)); o.ph += dt * 13; amp = .55; nod = sin(o.ph) * .22; } else { const k = sin(now * .8 + o.s * 2.3); if (k > .1 && o.y < .6) { nod = .55 + sin(now * 9 + o.s) * .55; pitch = .28; } else nod = sin(now * 1.3 + o.s) * .12; }
      }
      if (!seen(o.x, o.z, 50) || hyp(o.x - cx, o.y - C.cam.position.y, o.z - cz) < 6.5) continue; pose(o.x, o.y, o.z, o.yaw, pitch, 1.32); birds.put(o.c, o.ph, amp, wing, nod); if (o.y < 7) blob(o.x, (o.fly ? .3 : o.y) + .03, o.z, o.fly ? .4 * max(0, 1 - o.y * .16) : .36);
    }
  }

  // ---------- vịt mẹ dẫn vịt con bơi vòng, thỉnh thoảng chúi đầu xuống nước; bé tới thì quạc quạc và cùng ngụp
  function tickDucks(now, dt) {
    for (const f of fam) {
      if (!seen(f.x, f.z, 46)) continue; const nr = hyp(P.x - f.x, P.z - f.z) < f.rx + 5 && !C.busy; if (nr && f.near <= 0 && now > f.joy) { quack(); f.joy = now + 12; tell('duck', 'dive'); } f.near = nr ? 1 : f.near - dt;
      const party = f.joy - now - 9.5;                                   // 2,5 giây đầu: cả nhà lần lượt ngụp lặn
      for (let i = 0; i <= f.n; i++) {
        const gap = i ? (.78 + (i - 1) * .52) / f.rx : 0, a = now * f.v - Math.sign(f.v) * gap + (i ? sin(now * 1.3 + i * 2) * .03 : 0), w = i ? sin(now * .9 + i) * .1 : 0, x = f.x + cos(a) * (f.rx + w), z = f.z + sin(a) * (f.rz + w), g = Math.sign(f.v), yaw = Math.atan2(-sin(a) * f.rx * g, cos(a) * f.rz * g), n = sin(now * .42 + i * 1.7 + f.x), dive = max(clamp((n - .9) * 22, 0, 1), party > 0 ? clamp(sin((2.5 - party) * 2.5 - i * .55) * 1.6, 0, 1) : 0);
        pose(x, f.y + sin(now * 2.6 + i) * .025, z, yaw, 0, i ? .56 : 1); ducks.put(i ? f.c2 : f.c, 0, 0, 0, dive * 1.75 + sin(now * 2.2 + i * 1.3) * .05);
      }
    }
  }

  // ---------- sóc: gặm hạt dưới gốc cây, bé tới thì leo vòng quanh thân lên ngọn ngồi ngó xuống
  function climb(o, s, kind, a) {
    const N = 56, D = new Float32Array(N * 6), gx = o.x + cos(a) * 2.3 * s, gz = o.z + sin(a) * 2.3 * s, y0 = max(.14, ground(o.b, gx, gz)), pine = kind === 'pine', top = pine ? 4.7 * s : 4.02 * s;
    const R = y => { if (!pine) { const u = 2.7 - y; return y < 1.5 ? .27 - .03 * y : Math.sqrt(max(0, 1.8225 - u * u)); } if (y < 1.1) return .27; let r = .02; for (let i = 0; i < 3; i++) { const b = 1.1 + i * 1.1, k = (y - b) / 1.7; if (k > -.12 && k < 1) r = max(r, (1.5 - i * .35) * min(1 - k, 1)); } return r; };
    for (let i = 0; i < N; i++) {
      const u = i / (N - 1); let x, y, z, nx = 0, ny = 1, nz = 0;
      if (u < .2) { const k = u / .2, r = 2.3 * s * (1 - k) + .34 * s * k; x = o.x + cos(a) * r; z = o.z + sin(a) * r; y = y0; if (k > .9) { nx = cos(a) * .6; nz = sin(a) * .6; } }
      else { const k = (u - .2) / .8, h = k * top / s, e = PI / 2, turnTo = a + ((e - a) % (2 * PI) + 2 * PI) % (2 * PI) , b = pine ? a + (e - a) * min(1, k * 3) + sin(min(1, k * 1.05) * PI * 2.5) * .8 : a + (turnTo - a) * min(1, h / 1.35), r = R(h) * s, sl = (R(h + .12) - R(h - .12)) / .24; x = o.x + cos(b) * r; z = o.z + sin(b) * r; y = .13 + h * s; const c = pine && h > 1.1 ? .85 : clamp(-sl, -1, 6), l = hyp(1, c); nx = cos(b) / l; nz = sin(b) / l; ny = c / l; }
      D.set([x, y, z, nx, ny, nz], i * 6);
    }
    for (let i = 1; i < N - 1; i++) { const l = hyp(D[i * 6 + 3], D[i * 6 + 4], D[i * 6 + 5]) || 1; for (let j = 3; j < 6; j++) D[i * 6 + j] /= l; } D[N * 6 - 3] = 0; D[N * 6 - 2] = 1; D[N * 6 - 1] = .0;
    const A = new Float32Array(N); for (let i = 1; i < N; i++) A[i] = A[i - 1] + hyp(D[i * 6] - D[i * 6 - 6], D[i * 6 + 1] - D[i * 6 - 5], D[i * 6 + 2] - D[i * 6 - 4]);
    return { x: o.x, z: o.z, y: 0, N, D, A, L: A[N - 1], d: 0, goal: 0, v: 0, ph: 0, wait: rnd(5, 9), c: col('#ffffff'), s: rnd(0, 9), sit: 1, dir: 1, i: 0, gy: y0 };
  }
  function tickSquirrels(now, dt) {
    for (const o of sq) {
      if (!seen(o.x, o.z, 40)) continue; const dp = hyp(P.x - o.x, P.z - o.z), nr = dp < 6.5 && !C.busy; o.wait -= dt;
      if (nr && !o.goal) { o.goal = 1; o.wait = 4; if (o.d < o.L * .3) chirp(); tell('squirrel', 'climb'); } else if (o.wait < 0) { if (o.goal && dp < 9) o.wait = 1; else { o.goal = o.goal ? 0 : 1; o.wait = rnd(9, 15); } }
      const to = o.goal * o.L, left = to - o.d, move = abs(left) > .02, hop = move && sin(now * 3.1 + o.s) > -.72; o.v += ((hop ? (o.goal ? 4.6 : 3) : 0) - o.v) * (1 - Math.exp(-dt * 14)); if (move) { o.dir = Math.sign(left); const m = min(abs(left), o.v * dt); o.d += o.dir * m; o.ph += m * 9; }
      while (o.i < o.N - 2 && o.A[o.i + 1] < o.d) o.i++; while (o.i > 0 && o.A[o.i] > o.d) o.i--;
      const i = o.i, D = o.D, u = clamp((o.d - o.A[i]) / (o.A[i + 1] - o.A[i] || 1), 0, 1), a = i * 6, b = a + 6; pos.set(D[a] + (D[b] - D[a]) * u, D[a + 1] + (D[b + 1] - D[a + 1]) * u, D[a + 2] + (D[b + 2] - D[a + 2]) * u);
      vy.set(D[a + 3] + (D[b + 3] - D[a + 3]) * u, D[a + 4] + (D[b + 4] - D[a + 4]) * u, D[a + 5] + (D[b + 5] - D[a + 5]) * u).normalize(); const still = !move && o.v < .4;
      if (still) { if (o.goal) vz.set(P.x - o.x, 0, P.z - o.z); else vz.set(sin(o.s + sin(now * .3) * .6), 0, cos(sin(now * .3) * .6)); } else vz.set(D[b] - D[a], D[b + 1] - D[a + 1], D[b + 2] - D[a + 2]).multiplyScalar(o.dir);
      vx.crossVectors(vy, vz); if (vx.lengthSq() < 1e-6) vx.set(1, 0, 0); vx.normalize(); vz.crossVectors(vx, vy); o.sit += ((still ? 1 : 0) - o.sit) * (1 - Math.exp(-dt * 8));
      const p = -.75 * o.sit - (still ? 0 : abs(sin(o.ph * .5)) * .15), c = cos(p), n = sin(p), S = 1.4, e = M.elements; for (let k = 0; k < 3; k++) { const y = vy.getComponent(k), z = vz.getComponent(k); e[k] = vx.getComponent(k) * S; e[4 + k] = (y * c + z * n) * S; e[8 + k] = (z * c - y * n) * S; e[12 + k] = pos.getComponent(k) + (y * .12 + z * .17) * o.sit * S; }
      o.y = pos.y; if (hyp(pos.x - cx, pos.y - C.cam.position.y, pos.z - cz) < 5) continue; squirrels.put(o.c, o.ph, o.v > .5 ? .8 : 0, .75 * o.sit + sin(now * 3 + o.s) * .12 - (still ? 0 : .5), .68 * o.sit); if (pos.y < .6) blob(pos.x, o.gy + .035, pos.z, .4);
    }
  }
  function tickSigns(dt) { for (const f of fl) if (f.on) { f.t += dt / (f.kind ? 1.6 : 2.6); if (f.t >= 1) { f.on = false; continue; } if (!seen(f.x, f.z, 45)) continue; const u = f.t, s = sin(min(1, u * 3) * PI / 2) * (u > .8 ? (1 - u) * 5 : 1) * (f.kind ? 1.25 : .55 + u * .6); pose(f.x + sin(u * 7) * .14 + u * (f.kind ? 0 : .35), f.y + u * 1.25, f.z, C.view.yaw, 0, max(.01, s)); signs.put(null, f.kind, 0, 0, 0); } }

  const list = kind => { const out = [], add = (k, l) => { if (!kind || kind === k) for (const o of l) out.push({ kind: k, x: o.x, y: o.y == null ? .14 : o.y, z: o.z }); }; add('cat', cat); add('dog', dog); add('bird', bird); add('duck', fam); add('squirrel', sq); return out; };
  const hide = () => { for (const h of herds) { h.k = 0; h.mesh.count = 0; h.mesh.visible = false; } }, reset = () => { if (bird.length) gather(); for (const o of dog) { home(o); o.cool = 0; } for (const f of fl) f.on = false; hush = 0; };
  C.sys({
    id: 'thuvat', lines: () => [],
    init() { make(); hide(); },
    open() { reset(); }, close() { reset(); hide(); },
    tick(now, dt) {
      if (C.in) { if (!this.off) { this.off = true; reset(); hide(); } return; } this.off = false;
      const v = C.view, c = C.cam.position; cx = c.x; cz = c.z; fx = -sin(v.yaw); fz = -cos(v.yaw); fw = .46 * C.cam.aspect;
      tickCats(now, dt); tickDogs(now, dt); tickBirds(now, dt); tickDucks(now, dt); tickSquirrels(now, dt); tickSigns(dt); for (const h of herds) h.end();
    },
  });
})();

