// Truyện "Chú gấu ngủ nướng" (Bean), chặng 2 trên 4: Gấu đánh răng. Gấu Mật vừa dậy đã ngủ gật trong bồn tắm có bánh xe ở Thủy Cung, răng dính đầy mật ong.
// Bean đội mũ đội trưởng bong bóng: tìm bàn chải, gọi bốn bong bóng xà phòng; bọt dâng cao đẩy bồn tắm trôi theo dòng bọt ra bãi biển, bé chạy theo làm vỡ bong bóng kêu tính tang.
// Ở biển, đàn vịt con thổi núi bọt đi, rồi khăn tắm lau khô Gấu. Cuối chặng: trong bong bóng to có ánh sáng vàng và một bàn tay bé xíu vẫy vẫy, Gấu giấu vội vào mũ ngủ.
(function () {
  const G = window.G, C = G.CITY, K = C.GAU, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, hyp = Math.hypot, INK = '#2b2140', GOLD = '#ffd23f', WHITE = '#ffffff', PINK = '#ff9fc4', BLUE = '#3fa9f5', DUCK = '#ffd93b', FOAM = ['#ffffff', '#f3fbff', '#fdf3ff'], BS = 1.35;

  // ---------- bong bóng xà phòng trong suốt, viền cầu vồng (một chất liệu dùng chung)
  let bm = null; const bubMat = () => bm || (bm = new window.THREE.ShaderMaterial({ transparent: true, depthWrite: false,
    vertexShader: 'varying vec3 n; varying vec3 v; void main(){ vec4 p = modelViewMatrix * vec4(position, 1.); n = normalize(normalMatrix * normal); v = normalize(-p.xyz); gl_Position = projectionMatrix * p; }',
    fragmentShader: 'varying vec3 n; varying vec3 v; void main(){ float f = 1. - abs(dot(normalize(n), normalize(v))); vec3 r = .62 + .38 * cos(6.283 * (vec3(0., .33, .67) + f * 1.25 + n.y * .35 + n.x * .2)); vec3 c = mix(vec3(.45, .82, 1.), r, smoothstep(.15, .75, f)); gl_FragColor = vec4(c, .26 + .68 * pow(f, 1.6)); }' }));
  // bong bóng to: ruột thật trong để thấy ánh sáng; quầng: khối sáng vàng mềm viền
  let gm = null, hm = null; const thin = () => { if (!gm) { gm = bubMat().clone(); gm.fragmentShader = gm.fragmentShader.replace('.26 + .68', '.05 + .85'); } return gm; }, halo = () => { if (!hm) { hm = bubMat().clone(); hm.fragmentShader = 'varying vec3 n; varying vec3 v; void main(){ float d = abs(dot(normalize(n), normalize(v))); gl_FragColor = vec4(mix(vec3(1., .8, .2), vec3(1., .97, .74), smoothstep(.35, .95, d)), smoothstep(.0, .75, d)); }'; } return hm; };
  const shine = (m, x, y, z, s) => { const r = m.prop(p => { p.part(0, 0, 0, q => q.ball(0, 0, 0, 1, WHITE, { seg: 22 }), (g, t) => { g.children[0].material = halo(); g.scale.setScalar(1 + sin(t * 4) * .07); }); p.part(0, 0, 0, q => { for (let i = 0; i < 8; i++) { const a = i * PI / 4; q.box(cos(a) * 1.02, sin(a) * 1.02, 0, .09, i % 2 ? .22 : .36, .06, i % 2 ? '#fff6c2' : GOLD, { rz: a - PI / 2, flat: 1 }); } }, (g, t) => { g.rotation.z = t * .8; }); }, x, y, z, { shadow: false, s }); return r; };
  const clear = g => { g.children[0].material = bubMat(); };
  // vỏ trong và vệt sáng; y là tâm, r bán kính. Nhún nhảy tại chỗ
  const bubble = (p, y = 1.15, r = .9) => {
    const bob = (g, t) => { if (!g.userData.y) g.userData.y = g.position.y; const k = g.parent ? g.parent.position.x : 0; g.position.y = g.userData.y + sin(t * 2.3 + k) * .14; g.scale.set(1 + sin(t * 3 + k) * .04, 1 - sin(t * 3 + k) * .04, 1); };
    p.part(0, y, 0, q => { q.ball(0, 0, 0, r, WHITE, { seg: 20 }); }, (g, t) => { clear(g); bob(g, t); });
    p.part(0, y, 0, q => { for (let i = 0; i < 5; i++) { const a = 2 + i * .2; q.ball(cos(a) * r * .68, sin(a) * r * .68, r * .66, r * (.1 - Math.abs(i - 2) * .02), WHITE, { seg: 7, flat: 1 }); } q.ball(r * .42, -r * .45, r * .76, r * .07, WHITE, { seg: 6, flat: 1 }); }, bob);
  };
  const foam = (p, x, y, z, R, n = 7, sy = .7) => { p.ball(x, y, z, R, WHITE, { seg: 10, sy }); for (let i = 0; i < n; i++) { const a = i * 2.4, k = .55 + (i * 37 % 10) / 22; p.ball(x + cos(a) * R * .85, y + (i % 3 - .7) * R * .3 * sy, z + sin(a) * R * .85, R * k * .72, FOAM[i % 3], { seg: 8 }); } };

  // ---------- đồ trong phòng tắm (thêm vào kho chung, không đổi thứ đã có)
  const cloth = (p, w, h) => { const n = 5; for (let i = 0; i < n; i++) p.box(0, -h + i * h / n, 0, w, h / n + .01, .16, i % 2 ? '#a98bff' : '#8b6cf0', { flat: 1 }); for (let i = 0; i < 9; i++) p.box(-w * .44 + i * w * .11, -h - .16, 0, w * .06, .2, .1, GOLD, { flat: 1 }); };
  const duck = p => {
    p.ball(0, .62, -.05, .72, DUCK, { seg: 13, sy: .78, sz: 1.15 }); p.ball(0, .95, -.82, .3, DUCK, { seg: 8, sy: .8, rx: .6 }); p.ball(0, 1.5, .34, .54, DUCK, { seg: 13 }); p.ball(0, 1.4, .9, .26, '#ff8a3d', { seg: 10, sy: .42, sz: 1.15 }); p.ball(.06, 2.02, .3, .13, DUCK, { seg: 6, sy: 1.5 });
    for (const s of [-1, 1]) { p.ball(s * .24, 1.62, .76, .11, INK, { seg: 9 }); p.ball(s * .24 + .035, 1.67, .85, .04, WHITE, { seg: 5 }); p.ball(s * .36, 1.42, .72, .1, '#ffa27a', { seg: 6, sz: .5 }); p.ball(s * .66, .74, -.1, .36, '#ffc21f', { seg: 9, sz: 1.35, sy: .75, rz: s * .35 }); p.ball(s * .28, .12, .28, .24, '#ff8a3d', { seg: 7, sy: .4, sz: 1.3 }); }
  };
  const brush = p => {                                                               // cán hồng, lông trắng xanh quay sang phải (+x), kem đánh răng phía trên
    p.soft(0, .05, 0, .46, 1.9, .34, '#ff5d8f', { b: .15 }); p.soft(-.02, .3, 0, .5, .7, .38, WHITE, { b: .16 }); p.soft(0, 1.75, 0, .42, 1.2, .36, '#ff5d8f', { b: .15 });
    for (let i = 0; i < 5; i++) p.box(.44, 1.86 + i * .2, 0, .52, .17, .32, i % 2 ? '#7fdcf5' : WHITE, { flat: 1 }); for (let i = 0; i < 4; i++) p.ball(.8, 1.98 + i * .22, 0, .17 - i * .015, i % 2 ? '#8ff0cf' : '#e2fff5', { seg: 8 });
  };
  const NEW = {
    toothbrush: { t: EN('A toothbrush.'), b: p => p.at(0, 0, 0, 0, q => { for (const s of [-1, 1]) q.ball(s * .3, .1, 0, .3, WHITE, { seg: 8, sy: .5 }); brush(q); }, 1.12) },
    duck: { t: EN('A duck.'), b: duck },
    cup: { t: EN('A cup.'), b: p => { p.cyl(0, .08, 0, .66, 1.45, '#8b6cf0', { seg: 18, r2: .84 }); p.cyl(0, 1.45, 0, .88, .14, WHITE, { seg: 18 }); p.cyl(0, 1.57, 0, .74, .04, '#8fe0ff', { seg: 18, flat: 1 }); p.ring(.98, .82, 0, .4, .12, '#8b6cf0', { seg: 14 }); K.star(p, -.05, .8, .78, .3, GOLD); } },
    soap: { t: EN('Soap.'), b: p => { p.soft(0, .1, 0, 2.3, .3, 1.5, BLUE, { b: .12 }); p.soft(0, .32, 0, 1.8, .75, 1.1, '#7fe0b0', { b: .3 }); foam(p, -.6, 1.15, .1, .3, 5); p.ball(.35, 1.3, 0, .24, '#d8f6ff', { seg: 9 }); p.ball(.75, 1.6, .1, .15, '#d8f6ff', { seg: 8 }); } },
    towel: { t: EN('A towel.'), b: p => { for (const s of [-1, 1]) { p.cyl(s * 1.2, 0, 0, .1, 2.4, '#c98a4b', { seg: 8 }); p.ball(s * 1.2, 2.45, 0, .18, GOLD, { seg: 8 }); p.soft(s * 1.2, 0, 0, .3, .14, .9, '#c98a4b', { b: .05 }); } p.cyl(1.25, 2.15, 0, .09, 2.5, '#c98a4b', { rz: PI / 2, seg: 8 }); p.at(0, 2.28, .12, 0, q => cloth(q, 1.95, 1.7)); K.star(p, 0, 1.55, .26, .34, GOLD); } },
  };
  for (const k in NEW) if (!K.things[k]) K.things[k] = NEW[k];

  // ---------- bồn tắm có bánh xe, vòi sen ở phía sau (-z), nước ngang y = 2.1
  const tub = p => {
    for (const s of [-1, 1]) for (const z of [-1.55, 1.55]) { p.cyl(s * 1.4 - .13, .42, z, .44, .28, INK, { rz: -PI / 2, seg: 14 }); p.cyl(s * 1.4 + (s > 0 ? .12 : -.2), .42, z, .24, .1, GOLD, { rz: -PI / 2, seg: 10 }); }
    p.soft(0, .58, 0, 2.9, .9, 4.3, '#ff86b4', { b: .42 }); p.soft(0, .85, 0, 3.2, 1.1, 4.7, PINK, { b: .5 }); p.soft(0, 1.76, 0, 3.6, .36, 5.1, WHITE, { b: .17 }); p.soft(0, 1.96, 0, 2.9, .2, 4.4, '#7fdcf5', { b: .09, flat: 1 });
    for (const s of [-1, 1]) for (let i = 0; i < 4; i++) p.ball(s * 1.6, 1.2 + (i % 2) * .22, -1.6 + i * 1.05, .2 - (i % 2) * .05, i % 2 ? '#d8f6ff' : WHITE, { seg: 8, sz: 1, sy: 1 }); K.star(p, 0, 1.28, 2.36, .36, GOLD); for (const s of [-1, 1]) p.ball(s * .85, 1.28, 2.3, .19, '#d8f6ff', { seg: 8 });
    p.cyl(1.15, 1.8, -2.3, .11, 4.6, '#c4d2e2', { seg: 9 }); p.cyl(1.15, 6.4, -2.3, .11, 1.75, '#c4d2e2', { rx: PI / 2, seg: 9 }); p.ball(1.15, 6.4, -2.3, .16, '#c4d2e2', { seg: 8 }); p.cyl(1.2, 6.4, -.6, .1, 1.2, '#c4d2e2', { rz: PI / 2, seg: 9 }); p.cyl(0, 5.98, -.6, .62, .38, '#aebfd3', { r2: .16, seg: 16 }); p.cyl(0, 5.93, -.6, .6, .07, BLUE, { seg: 16, flat: 1 });
    for (const [s, c] of [[-1, '#ff5d5d'], [1, BLUE]]) p.ball(1.15 + s * .28, 2.7, -2.15, .17, c, { seg: 8 });
  };
  const sudsy = p => { [[-1.2, -1.4, .5], [1.2, -1.3, .48], [-1.3, .1, .45], [1.3, .3, .5], [-1, 1.4, .55], [.95, 1.55, .5], [0, 1.9, .42]].forEach(([x, z, r]) => foam(p, x, 2.15, z, r, 5)); };
  const beard = p => { foam(p, 0, .2, .52, .24, 6, .8); foam(p, -.27, .3, .48, .16, 4); foam(p, .27, .3, .48, .16, 4); }, lather = p => { foam(p, -.42, .95, .22, .26, 5); foam(p, .46, .9, .2, .24, 5); p.ball(0, .52, .72, .13, WHITE, { seg: 8 }); };
  const teeth = p => { for (const s of [-1, 1]) p.soft(s * .085, .17, .62, .15, .2, .1, WHITE, { b: .04 }); };          // hai cái răng cửa
  const honey = p => { for (const [x, y, r] of [[-.17, .3, .1], [0, .25, .12], [.17, .3, .1], [.26, .4, .07], [-.05, .1, .07]]) p.ball(x, y, .61, r, '#ffb01f', { seg: 8, sz: .5 }); };
  const wrap = p => { for (let i = 0; i < 4; i++) p.cyl(0, .42 + i * .2, 0, .66 - i * .03, .21, i % 2 ? '#a98bff' : '#8b6cf0', { r2: .63 - i * .03, seg: 16, flat: 1 }); K.star(p, .1, .85, .62, .13, GOLD); };
  const capt = p => { p.cyl(0, 0, 0, .74, .3, '#2f63c9', { seg: 18 }); p.cyl(0, .26, 0, .74, .34, WHITE, { seg: 18, r2: .98 }); p.ball(0, .58, 0, .98, WHITE, { seg: 16, sy: .22 }); p.ball(0, .06, .62, .6, INK, { seg: 14, sy: .16, sz: .75, rx: .25 }); p.cyl(0, .22, 0, .77, .08, GOLD, { seg: 18 }); p.ball(0, .42, .86, .25, '#8fe0ff', { seg: 10 }); p.ball(-.08, .5, 1.07, .06, WHITE, { seg: 6 }); p.ring(0, .42, .88, .27, .05, GOLD, { seg: 14 }); };

  // ---------- máy thổi bong bóng: thân tím, loa vàng, bánh xe vòng thổi quay tròn. Bong bóng tự bay (chỉ chạy khi nhìn thấy máy, không cần tick)
  const wheel = q => { for (let i = 0; i < 5; i++) { const a = i * PI * .4; q.box(cos(a) * .3, sin(a) * .3, 0, .09, .55, .09, WHITE, { rz: a - PI / 2 }); q.ring(cos(a) * .72, sin(a) * .72, 0, .2, .06, ['#ff5d7a', GOLD, '#7ed957', BLUE, '#ff9f43'][i], { seg: 12 }); } q.ball(0, 0, .06, .16, GOLD, { seg: 8 }); };
  const machine = p => {
    for (const s of [-1, 1]) for (const z of [-.5, .5]) p.ball(s * .75, .16, z, .2, INK, { seg: 8 }); p.soft(0, .2, 0, 2.1, 1.5, 1.5, '#9b7bff', { b: .3 }); p.soft(0, .3, 0, 2.2, .3, 1.6, GOLD, { b: .12 }); p.cyl(-.55, 1.6, 0, .34, .5, '#7fdcf5', { r2: .44, seg: 12 }); p.cyl(-.55, 2.06, 0, .48, .1, WHITE, { seg: 12 });
    p.cyl(.45, 1.6, -.1, .16, .55, '#c4d2e2', { seg: 8 }); p.cyl(.45, 1.95, -.1, .2, .85, GOLD, { r2: .62, rx: .5, seg: 14 }); for (const s of [-1, 1]) p.ball(s * .3, 1.02, .76, .13, INK, { seg: 8 }); for (let i = -3; i <= 3; i++) p.ball(i * .08, .72 + i * i * .014, .76, .045, INK, { seg: 5 });
    p.part(1.16, 1.15, .3, q => q.at(0, 0, 0, PI / 2, wheel), (g, t) => { g.rotation.x = t * 2; });
  };
  const blower = (g, n = 7) => {
    const T = window.THREE, geo = new T.SphereGeometry(1, 14, 10); for (let i = 0; i < n; i++) { const b = new T.Mesh(geo, bubMat()); b.position.set(.45, 3, .3); g.add(b); b.frustumCulled = false; b.onBeforeRender = () => { const u = (C.now * .16 + i / n) % 1, a = i * 2.4 + C.now * .3; b.position.set(.45 + sin(a) * u * 1.8, 2.7 + u * 4.6, .3 + cos(a * 1.3) * u * 1.4 + u); b.scale.setScalar((.16 + .26 * ((i * 7 % 5) / 4)) * Math.min(1, u * 6) * (u > .95 ? .01 : 1)); }; }
    const w = g.children.find(o => o.isGroup); if (w) w.children[0].onBeforeRender = () => { w.rotation.x = C.now * 2; };
  };
  // bàn tay bé xíu màu vàng, vẫy vẫy
  const hand = p => { p.cyl(0, -.75, 0, .17, .75, '#ffb01a', { seg: 9, r2: .2 }); p.ball(0, .12, 0, .34, '#ffb01a', { seg: 11, sz: .6 }); for (const [x, y, r] of [[-.3, .36, .13], [-.11, .5, .14], [.11, .5, .14], [.3, .36, .13]]) p.ball(x, y, 0, r, '#ffb01a', { seg: 8, sy: 2, rz: -x * .9 }); p.ball(.38, .06, 0, .13, '#ffb01a', { seg: 8, sy: 1.2, rz: -.8 }); };

  // ================= LỜI =================
  const NUM = ['No', 'One', 'Two', 'Three', 'Four', 'Five'], bubs = n => EN(n === 1 ? 'One bubble.' : NUM[n] + ' bubbles.');
  const E = { brush: EN('Find the toothbrush!'), bub: EN('Find four bubbles!'), duck: EN('Find the ducks!'), towel: EN('Find the towel!'), hi: EN('Good morning, Captain!') };
  const T = {
    see: 'Khò khò! Răng Gấu dính đầy mật ong kìa!', cap: 'Mũ đội trưởng bong bóng của con đây!', scrub: 'Chải lên, chải xuống, chải thật sạch!', white: 'Răng sạch bóng rồi! Gấu vẫn ngủ kìa.',
    call: 'Mình gọi bong bóng tới tắm cho Gấu.', tickle: 'Hi hi! Nhột quá!', many: 'Ối, bọt nhiều quá! Bồn tắm trôi mất rồi!', run: 'Mình chạy theo dòng bọt nào!',
    lost: 'Ơ, Gấu đâu rồi? Toàn là bọt!', blow: 'Vịt con thổi bọt giỏi lắm.', train: 'Đàn vịt con đi theo con kìa!', puff: 'Cạp cạp! Một, hai, ba, thổi!', found: 'A, Gấu đây rồi!', cold: 'Gấu ướt nhẹp, lạnh quá!',
    dry: 'Lau đầu, lau tai, lau cái bụng to!', gift: 'Tớ thơm quá! Tặng Bean máy thổi bong bóng!', wave: 'Ơ, bàn tay bé xíu nào đang vẫy kìa?', hush: 'Suỵt! Bạn ấy còn ngại lắm.', who: 'Ai ở trong mũ của Gấu nhỉ?',
  };

  const tidy = () => C.W.pads.forEach(s => { s.pad.g.visible = false; });          // bé đứng diễn cạnh bồn tắm thì cất các bệ đáp án

  C.mission({ id: 'gaungu2', kid: 'bean', area: 'en', skill: 'en.tu', title: 'Gấu đánh răng', icon: '🐻', giver: 'naqua', after: 'gaungu1', levels: 1, total: 4,
    story: h => [`${h} ơi, Gấu Mật lại ngủ gật trong bồn tắm!`, 'Con giúp Gấu rửa mặt nhé?'], end: 'Cám ơn đội trưởng bong bóng nhé!',
    steps: async m => {
      const P = C.player, A = C.blocks.aqua, B = C.blocks.beach, pal = a => { C.pal.spot = a; }, mesh = f => { const p = new C.Paint(); f(p); return p.mesh(); };
      const t = { x: A.x, z: A.z + .6, yaw: 0, rock: .25, jolt: 0, sink: 0 }, on = { bear: true, rain: 0, foam: .55 }; let bear = null;
      const base = m.prop(tub, t.x, 0, t.z, { sr: 2.8 }), suds = m.prop(sudsy, t.x, 0, t.z, { shadow: false }), toy = m.prop(duck, t.x, 0, t.z, { shadow: false, s: .5 });
      const at = (dx, dz) => { const c = cos(t.yaw), s = sin(t.yaw); return [t.x + dx * c + dz * s, t.z - dx * s + dz * c]; }, put = (g, dx, y, dz) => { const [x, z] = at(dx, dz); g.position.set(x, .14 + y, z); g.rotation.y = t.yaw; };
      const drops = Array.from({ length: 12 }, () => { const r = m.prop(p => p.ball(0, 0, 0, .09, '#58c8f5', { seg: 6, sy: 2, flat: 1 }), t.x, -5, t.z, { shadow: false }); r.g.visible = false; return r; });
      K.tick(m, now => {
        const j = Math.abs(sin(now * 9)) * .2 * t.jolt, w = sin(now * 1.9); put(base.g, 0, j, 0); base.g.rotation.z = w * .03 * t.rock + sin(now * 7) * .05 * t.jolt; put(suds.g, 0, j + 2.15 * (1 - on.foam), 0); suds.g.scale.set(1, on.foam, 1); put(toy.g, -.6 + w * .15, 2.02 + j + sin(now * 2.6) * .06, 1.35); toy.g.rotation.y = t.yaw + sin(now * .7) * .5;
        if (bear && on.bear) { const [x, z] = at(0, -.65); bear.x = x; bear.z = z; bear.y = .95 + j - t.sink; bear.yaw = t.yaw; }
        drops.forEach((d, i) => { const u = (now * 1.5 + i / 12) % 1, [x, z] = at(sin(i * 2.4) * .5, -.6 + cos(i * 2.4) * .5); d.g.visible = on.rain > 0; d.g.position.set(x, 5.9 - u * 3.6, z); });
      });
      bear = K.bear(m, t.x, t.z - .65, { shadow: false, s: BS }); const hang = (j, f, v = true) => { const g = mesh(f); g.visible = v; bear.v.J[j].add(g); return g; }, goo = hang('head', honey), brd = hang('head', beard, false), tee = hang('head', teeth), lat = hang('head', lather, false), robe = hang('body', wrap, false);
      K.tick(m, now => { if (!on.bear || !bear.asleep) return; const u = now * .45 % 1, d = u < .8 ? u / .8 : (1 - u) / .2; bear.v.J.head.rotation.x = .02 + d * .34; bear.v.J.head.rotation.z = sin(now * .9) * .1; bear.v.J.armL.rotation.z = .75; bear.v.J.armR.rotation.z = -.75; });          // gật gù, hai tay gác thành bồn
      const look = (b, o = {}) => ({ x: b.x, z: b.z + 5, y: 2.1, yaw: 0, dist: 21, pitch: .54, ...o }), near = (b, o = {}) => ({ x: b.x, z: b.z + 1.6, y: 3.1, yaw: 0, dist: 14, pitch: .4, ...o }), faceOf = () => ({ x: bear.x, y: .14 + bear.y + 1.9 * BS, z: bear.z });
      const stand = async (b, dx = -3.7, dz = 4.4, yaw = 2.5) => { await K.goTo(m, b.x + dx, b.z + dz); P.yaw = yaw; }, hat = () => m.carry({ build: p => p.at(0, -.44, 0, 0, capt, 1.05) });
      const pop = (r, f) => { G.sfx('pop'); K.note(f, .35, 'sine', .25); K.puff(m, r.g.position.x, r.g.position.y, r.g.position.z, ['#bff0ff', WHITE, PINK], 7).catch(() => {}); r.remove(); };

      // 1. bàn chải: chải mật ong trên răng
      C.freeze(true); m.shot(near(A)); pal({ x: A.x + 4.8, z: A.z + 4.2 }); await stand(A); await m.say(T.see); K.free();
      await m.choose({ key: 'toothbrush', label: 'Find the toothbrush', shot: look(A), options: [K.opt('toothbrush', true), K.opt(K.pick(['duck', 'cup', 'soap']))], ask: E.brush, explain: K.name, after: async () => {
        await m.say(K.things.toothbrush.t); C.freeze(true); tidy(); m.shot(near(A, { dist: 11.5, y: 3.4, pitch: .32 })); await stand(A); const b = m.prop(brush, P.x, 3, P.z, { shadow: false, s: .85 }), f = faceOf(); b.g.rotation.order = 'ZYX';
        await Promise.all([b.move(f.x + 1.15, f.y - 2.1, f.z + 1.0, 900, 2), m.tween(900, u => { b.g.rotation.y = PI * .82 * u; b.g.rotation.z = -.25 * u; })]); brd.visible = true;
        const x0 = b.g.position.x, y0 = b.g.position.y, off = K.tick(m, now => { b.g.position.x = x0 + sin(now * 11) * .32; b.g.position.y = y0 + sin(now * 5.5) * .12; brd.scale.setScalar(1 + sin(now * 11) * .06); }); for (let i = 0; i < 8; i++) setTimeout(() => K.note(i % 2 ? 880 : 740, .1, 'triangle', .14), i * 190);
        await Promise.all([m.say(T.scrub), m.tween(1700, u => { brd.scale.setScalar(.35 + .75 * u); goo.scale.setScalar(Math.max(.01, 1 - u)); })]); off(); goo.visible = false; G.sfx('star'); b.x = b.g.position.x; b.z = b.g.position.z; b.y0 = b.g.position.y; await b.move(A.x + 3.1, 1.9, A.z - .6, 600, 2); b.remove();
        const c = m.prop(K.things.cup.b, f.x + 2.6, 2.6, f.z + 1.4, { shadow: false, s: .6 }); await m.tween(700, u => { c.g.position.set(f.x + 2.6 - u * 1.7, f.y - 1.1 + sin(u * PI) * .4, f.z + 1.6); c.g.rotation.z = u * .7; }); [330, 392, 330, 440].forEach((q, i) => setTimeout(() => K.note(q, .14, 'sine', .3), i * 130)); await m.tween(700, u => { brd.scale.setScalar(Math.max(.01, 1 - u)); }); brd.visible = false; c.remove();
        await Promise.all([K.puff(m, f.x, f.y - .3, f.z + 1.2, [WHITE, '#bff0ff', GOLD], 8), m.say(T.white)]); hat(); G.sfx('star'); K.puff(m, P.x, 3.2, P.z).catch(() => {}); P.yaw = .3; await m.say(T.cap);
      } });

      // 2. bốn bong bóng xà phòng đậu lên người Gấu, vòi sen mở, bọt dâng
      const icon = '<svg viewBox="0 0 100 100" style="width:50px;height:50px"><circle cx="50" cy="50" r="42" fill="#c9f1ff" stroke="#3fa9f5" stroke-width="8"/><path d="M26 44a26 26 0 0 1 18-20" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round"/></svg>';
      await m.count({ key: 'bubbles-4', label: 'Find four bubbles', n: 4, spread: 5, item: { icon, build: p => bubble(p, 1.3, 1) }, ask: a => m.say(a ? E.bub : [T.call, E.bub]), tick: n => K.note([523, 659, 784, 988, 1175][n - 1] || 1175, .5, 'sine', .3), explain: g => bubs(g), after: async () => {
        await m.say(bubs(4)); C.freeze(true); tidy(); m.shot(near(A)); pal({ x: A.x + 4.8, z: A.z + 4.2 }); await stand(A); const f = faceOf(), S = [[0, .1, 1.35], [-1.35, 1.2, .5], [1.4, .95, .6], [.1, -1.5, 1.6]];
        const L = []; for (let i = 0; i < 4; i++) { const r = m.prop(p => bubble(p, 0, .62), P.x, 3.4, P.z, { shadow: false }); L.push(r); await r.move(f.x + S[i][0], f.y + S[i][1], f.z + S[i][2], 420, 1.6); K.note([523, 659, 784, 1047][i], .3, 'sine', .22); }
        await m.nap(350); L.forEach((r, i) => pop(r, 784 + i * 130)); lat.visible = true; on.rain = 1; G.BK && !G.MUTE && G.BK.noise(1.2, 2200, .12); await Promise.all([m.say(T.tickle, 'gau'), m.tween(1500, u => { on.foam = .55 + u * 1.15; lat.scale.setScalar(.3 + u * .9); })]);
      } });

      // 3. dòng bọt đẩy bồn tắm ra bãi biển; bong bóng to đậu dọc đường, chạm vào là vỡ
      C.freeze(true); on.rain = 0; const dest = { x: B.x, z: B.z + .6 }, way = [], FN = 30, trail = Array.from({ length: FN }, (_, i) => { const r = m.prop(p => { foam(p, 0, .1, 0, .85, 6, .5); if (i % 3 === 0) p.ball(.9, .7, .3, .2, '#bdeeff', { seg: 8 }); }, 0, -9, 0, { shadow: false }); r.g.visible = false; r.t = 0; return r; }); let ti = 0, px = t.x, pz = t.z, far = 0, song = 0;
      const drop = now => { const r = trail[ti++ % FN], [x, z] = at(sin(ti * 2.4) * .8, -2.6); r.g.visible = true; r.t = now; r.g.position.set(x, .14, z); r.g.rotation.y = ti; };
      const big = i => { const [x, z] = at((i % 2 ? 1 : -1) * 1.1, -2.8), r = m.prop(p => bubble(p, 1.7, .95), x, 0, z); r.x = x; r.z = z; way.push(r); };
      const offTrail = K.tick(m, now => {
        const d = hyp(t.x - px, t.z - pz); if (d > 1) { px = t.x; pz = t.z; drop(now); if (++far % 6 === 0 && way.length < 12) big(far / 6); }
        trail.forEach(r => { if (r.g.visible) { const a = now - r.t; r.g.scale.setScalar(Math.min(1, .25 + a * 1.6) * (1 + sin(now * 3 + r.t) * .05)); } });
        way.forEach(r => { if (!r.done && hyp(P.x - r.x, P.z - r.z) < 1.9) { r.done = true; r.g.position.y = 1.8; pop(r, [523, 587, 659, 784, 880, 1047][song++ % 6]); } });
      });
      G.sfx('star'); m.shot({ x: A.x - 2, z: A.z + 3, y: 2.4, yaw: 0, dist: 20, pitch: .5 }); t.jolt = 1; t.x -= 9; const L = K.lead(m, t, dest, { v: 8, road: true }); t.x += 9;          // tìm đường từ phía tây để bồn tắm chạy cùng phía với bé
       await m.say(T.many); m.shot(null); pal(null); K.free();
      await m.go({ x: B.x, z: B.z + 8 }, { say: T.run, icon: '🛁' });

      // núi bọt che kín bồn tắm
      C.freeze(true); m.shot(near(B, { dist: 17 })); await L.end(0); offTrail(); trail.forEach(r => r.remove()); way.forEach(r => r.done || r.remove()); t.jolt = 0; pal({ x: B.x + 4.8, z: B.z + 5 }); await K.goTo(m, B.x - 4.4, B.z + 6); P.yaw = 2.6; G.sfx('pop');
      const HILL = [[0, 0, 0, 2.5], [-2.3, 0, .6, 1.8], [2.3, 0, .5, 1.9], [-1, 0, 2.3, 1.7], [1.2, 0, 2.4, 1.65], [0, 1.8, 1, 1.9], [-1.4, 1.7, .3, 1.6], [1.5, 1.6, .2, 1.6], [0, 3.3, .2, 1.6], [-.8, 2.9, -.8, 1.4], [.9, 3, -.8, 1.4], [0, 0, -2.3, 1.8]], hill = HILL.map(([x, y, z, r], i) => { const q = m.prop(p => { foam(p, 0, r * .55, 0, r, 8, .85); if (i % 3 === 1) p.ball(r * .7, r * 1.1, r * .55, .3, '#bdeeff', { seg: 9 }); }, dest.x + x, y, dest.z + z, { shadow: i < 3, sr: 2.4 }); q.o = [x, y, z]; q.g.scale.setScalar(.01); return q; });
      let live = false; K.tick(m, now => { if (live) hill.forEach((q, i) => q.g.scale.setScalar(1 + sin(now * 1.7 + i) * .035)); });
      await m.tween(900, u => hill.forEach((q, i) => q.g.scale.setScalar(Math.max(.01, Math.min(1, u * 1.6 - i * .05))))); t.sink = 1; live = true; await m.say(T.lost);

      // 4. ba chú vịt con: nhặt được là lạch bạch đi theo Bean
      const line = []; K.tick(m, now => line.forEach((d, i) => { if (d.free) return; const a = i ? line[i - 1].g.position : { x: P.x, z: P.z }, g = d.g, dx = a.x - g.position.x, dz = a.z - g.position.z, l = hyp(dx, dz), go = l > 1.75; if (go) { const s = Math.min(l - 1.7, (l > 5 ? 26 : 13) * Math.min(.1, now - (d.t || now))); g.position.x += dx / l * s; g.position.z += dz / l * s; g.rotation.y = Math.atan2(dx, dz); } d.t = now; g.position.y = .14 + Math.abs(sin(now * (go ? 11 : 3) + i)) * (go ? .35 : .1); g.rotation.z = sin(now * (go ? 11 : 3) + i) * (go ? .16 : .05); }));
      const wet = k => ({ ...K.opt(k, k === 'duck'), build: p => { K.things[k].b(p); foam(p, -.75, .15, .55, .42, 5); foam(p, .8, .15, .4, .38, 5); foam(p, 0, .1, 1, .3, 4); } }), spots = [[-7, 4.4], [-2.6, 8], [3.4, 8.4], [7.4, 4.6]].map(([x, z]) => ({ x: B.x + x, z: B.z + z }));
      await m.collect({ key: 'ducks', label: 'Find the ducks', at: 'beach', spots, shot: look(B), items: ['duck', 'duck', 'duck', K.pick(['cup', 'soap'])].map(wet), ask: a => m.say(a ? E.duck : [T.blow, E.duck]), explain: K.name, found: async () => { const p0 = line.length ? line[line.length - 1].g.position : P, d = m.prop(duck, p0.x, 0, p0.z + 1.7, { s: .82, sr: .7 }); line.push(d); [620, 520].forEach((f, i) => setTimeout(() => K.note(f, .12, 'square', .09, f * .7), i * 150)); await m.say(K.things.duck.t); }, after: T.train });
      C.freeze(true); m.shot(near(B, { dist: 17 })); pal({ x: B.x + 6.4, z: B.z + 6 }); await stand(B, -5.6, 6, 2.4); const DS = [[-3.7, 4.6], [0, 6], [3.7, 4.6]]; line.forEach(d => { d.free = true; d.x = d.g.position.x; d.z = d.g.position.z; d.y0 = .14; });
      await Promise.all(line.map((d, i) => d.move(B.x + DS[i][0], 0, B.z + DS[i][1], 700, 1.2))); const flap = K.tick(m, now => line.forEach((d, i) => { d.g.rotation.y = Math.atan2(t.x - d.g.position.x, t.z - d.g.position.z); d.g.rotation.x = sin(now * 9 + i) * .16; d.g.position.y = .14 + Math.abs(sin(now * 9 + i)) * .3; }));
      await m.say(T.puff); live = false; G.BK && !G.MUTE && G.BK.noise(1.3, 900, .2); t.sink = 0; on.foam = .8;
      await m.tween(1500, u => hill.forEach((q, i) => { const [x, y, z] = q.o, k = Math.max(0, Math.min(1, u * 1.5 - (i % 4) * .12)), a = Math.atan2(x + .01, z - 1.2); q.g.position.set(dest.x + x + sin(a) * k * 7, .14 + y + k * (3 + i % 3), dest.z + z + cos(a) * k * 3 - k * 4); q.g.scale.setScalar(Math.max(.01, 1 - k)); })); hill.forEach(q => q.remove()); flap(); line.forEach(d => { d.g.rotation.x = 0; }); G.sfx('win');
      await m.say(T.found);

      // 5. khăn tắm: lau khô, quấn khăn, Gấu tỉnh ngủ
      const HOME = [[-5.6, 1.4], [5.6, 1.6], [6.9, 2.8]]; line.forEach((d, i) => { d.x = d.g.position.x; d.z = d.g.position.z; d.y0 = d.g.position.y; }); await Promise.all(line.map((d, i) => d.move(B.x + HOME[i][0], 0, B.z + HOME[i][1], 600, 1))); K.tick(m, now => line.forEach((d, i) => { d.g.rotation.y = -HOME[i][0] * .08; d.g.rotation.z = sin(now * 3 + i) * .08; d.g.position.y = .14 + Math.abs(sin(now * 3 + i)) * .12; }));
      for (const x of [-6.2, -3.9]) m.prop(p => { foam(p, -.4, .3, -.7, 1, 8); foam(p, .35, .3, .5, 1.05, 8); foam(p, 0, .8, 0, .7, 6); }, B.x + x, 0, B.z - 3.2, { shadow: false });          // bọt phủ hai khăn biển có sẵn cho khỏi nhầm
      t.rock = 1.4; const shiver = K.tick(m, now => { if (on.bear) bear.x += sin(now * 38) * .045; }), drip = [0, 1, 2, 3].map(i => { const r = m.prop(p => p.ball(0, 0, 0, .13, '#58c8f5', { seg: 7, sy: 1.6, flat: 1 }), t.x, 2, t.z, { shadow: false }); K.tick(m, now => { const u = (now * .9 + i / 4) % 1; r.g.position.set(bear.x + (i - 1.5) * .55, 4.1 - u * 1.9, bear.z + 1); }); return r; });
      await m.choose({ key: 'towel', label: 'Find the towel', at: 'beach', shot: look(B), options: [K.opt('towel', true), K.opt(K.pick(['cup', 'toothbrush']))], ask: a => m.say(a ? E.towel : [T.cold, E.towel]), explain: K.name, after: async () => {
        await m.say(K.things.towel.t); C.freeze(true); tidy(); m.shot(near(B)); await stand(B); const f = faceOf(), w = m.prop(p => cloth(p, 2.1, 1.7), P.x, 4, P.z, { shadow: false }); await w.move(f.x, f.y + 1.5, f.z + 1.1, 800, 2); drip.forEach(r => r.remove()); lat.visible = false; shiver();
        const off = K.tick(m, now => { const s = sin(now * 10); w.g.position.set(f.x + s * .75, f.y + 1 + sin(now * 2.6) * .8, f.z + 1.15); w.g.rotation.z = s * .25; bear.v.J.head.rotation.z = s * .16; }); for (let i = 0; i < 6; i++) setTimeout(() => K.note(i % 2 ? 494 : 587, .12, 'triangle', .16), i * 210); await Promise.all([m.say(T.dry), m.tween(1800, u => { on.foam = .8 * (1 - u) + .01; })]); off(); w.remove(); robe.visible = true; suds.g.visible = false; await K.puff(m, f.x, f.y, f.z + 1.2);
      } });
      C.freeze(true); m.shot(near(B)); on.bear = false; bear.sleep(false); G.sfx('win'); pal({ x: B.x - 6, z: B.z + 5 }); await Promise.all([bear.to(B.x + .3, 0, B.z + 5, 1000, 4), stand(B, -3.1, 6, PI / 2)]); C.shadow(bear.g, 1.3); m.clean(() => C.unshadow(bear.g)); bear.yaw = -.6; bear.anim = 'wave'; await m.say(E.hi, 'gau');

      // 6. máy thổi bong bóng: một bong bóng to có ánh sáng vàng và bàn tay bé xíu
      const M = { x: B.x + 4.3, z: B.z + 3.6 }, mac = m.prop(p => machine(p), M.x, 0, M.z, { sr: 1.4 }); const own = mac.g.children.length; blower(mac.g); const fizz = mac.g.children.slice(own); G.sfx('star'); await m.tween(700, u => { mac.g.scale.setScalar(.05 + .95 * u); mac.g.rotation.y = (1 - u) * 5; }); mac.g.rotation.y = 0; bear.anim = 'talk'; await m.say(T.gift, 'gau'); bear.anim = 'idle'; bear.yaw = .9;
      const O = { x: M.x - .1, y: 5, z: M.z + .9 }, bigB = m.prop(p => { p.part(0, 0, 0, q => { q.ball(0, 0, 0, 2, WHITE, { seg: 28 }); }, g => { g.children[0].material = thin(); }); p.part(0, 0, 0, q => { for (let i = 0; i < 6; i++) { const a = 2 + i * .17; q.ball(cos(a) * 1.4, sin(a) * 1.4, 1.3, .15 - Math.abs(i - 2.5) * .025, WHITE, { seg: 8, flat: 1 }); } }); }, O.x, O.y, O.z, { shadow: false }), hold = { s: .01 }, gl = shine(m, O.x, O.y, O.z - .5, 1), hd = m.prop(hand, O.x, O.y, O.z + .3, { shadow: false }); gl.g.visible = hd.g.visible = false; let lift = 0;
      const offBig = K.tick(m, now => { const y = O.y + .14 + sin(now * 1.6) * .18; bigB.g.position.set(O.x, y, O.z); bigB.g.scale.set(hold.s * (1 + sin(now * 3) * .03), hold.s * (1 - sin(now * 3) * .03), hold.s); gl.g.position.set(O.x, y, O.z - .4); gl.g.scale.setScalar(1.28 * hold.s); hd.g.position.set(O.x, y - 1 + lift * .8, O.z + .9); hd.g.scale.setScalar(Math.max(.01, lift * .72 * hold.s)); hd.g.rotation.z = sin(now * 8) * .38; });
      fizz.forEach(b => { b.visible = false; }); m.shot({ x: B.x + 1.2, z: B.z + 3, y: 3.3, yaw: 0, dist: 15, pitch: .3 }); for (let i = 0; i < 5; i++) setTimeout(() => K.note(330 + i * 90, .22, 'sine', .2), i * 200); await m.tween(1500, u => { hold.s = .05 + u * .95; });
      gl.g.visible = true; [1568, 1976, 2349].forEach((f, i) => setTimeout(() => K.note(f, .4, 'sine', .15), i * 160)); await m.nap(500); hd.g.visible = true; await m.tween(600, u => { lift = u; }); P.anim = 'wave'; m.clean(() => { P.anim = 'idle'; }); await m.say(T.wave); P.anim = 'idle';
      bear.yaw = 1; const o0 = { ...O }; await bear.to(B.x + 1.2, 0, B.z + 5, 450, 1.2); await m.tween(700, u => { O.x = o0.x + (bear.x - o0.x) * u; O.y = o0.y + (5.1 - o0.y) * u + sin(u * PI) * 1; O.z = o0.z + (bear.z - o0.z) * u; hold.s = Math.max(.01, 1 - u * .85); }); offBig(); bigB.remove(); hd.remove(); gl.remove(); G.sfx('pop'); bear.yaw = 0;
      fizz.forEach(b => { b.visible = true; }); const cap = shine(m, bear.x, 4.5, bear.z, .4), at0 = new window.THREE.Vector3(); K.tick(m, now => { const w = Math.abs(sin(now * 7)); bear.cap.scale.set(1.04 + w * .08, 1.05 + w * .2, 1.04 + w * .08); bear.cap.rotation.z = sin(now * 9) * .09; bear.cap.updateWorldMatrix(true, false); at0.set(-.02, 1.62, .1).applyMatrix4(bear.cap.matrixWorld); cap.g.position.copy(at0); cap.g.scale.setScalar(.34 + w * .06); });          // cục sáng nhúc nhích trên chóp mũ await m.say(T.hush, 'gau'); bear.anim = 'cheer'; await m.say(T.who); bear.anim = 'idle';
      // máy thổi bong bóng ở lại bãi biển
      const g = K.leave('bongbong', B.x - 12.9, B.z + 2.9, machine); g.scale.setScalar(.85); blower(g); await m.play('cheer', 1000);
    },
    lines: () => [...Object.values(T), ...Object.values(E), ...[1, 2, 3, 4, 5].map(bubs), ...Object.keys(NEW).map(k => K.things[k].t)] });
})();


// Truyện "Chú gấu ngủ nướng" (Bean), chặng 3 trên 4: Bữa sáng của Gấu. Gấu Mật mộng du tới tiệm bánh vì ngửi thấy mùi bánh kếp. Con đội mũ đầu bếp: xếp năm chiếc bánh kếp,
// rót sữa (Gấu mọc ria sữa trắng), mặc đồ đi học cho bạn, rồi lái chiếc xe bánh kếp khổng lồ chui qua vòng bánh rán, chở Gấu tới Trường Vui.
// Cuối chặng: cặp của Gấu sáng rực, em sao nhỏ thò đầu ra chào. Hoá ra em sợ tối, đêm nào Gấu cũng thức canh. Hẹn tối nay đưa em về trời (chặng 4).
(function () {
  const G = window.G, C = G.CITY, K = C.GAU, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, hyp = Math.hypot, INK = '#2b2140', GOLD = '#ffd23f', WHITE = '#ffffff', CREAM = '#fff3df', RED = '#ff5d6c', BROWN = '#c9823f', CAKE = '#f3bd6b', SYRUP = '#a8561f', BLUE = '#3fa9f5', PINK = '#ff8fb8';

  // ---------- hình vẽ: đồ ăn
  const pancake = (p, y, r, top) => { p.cyl(0, y, 0, r * .95, .14, BROWN, { seg: 20, r2: r }); p.cyl(0, y + .13, 0, r, .15, CAKE, { seg: 20, r2: r * .93 }); p.cyl(0, y + .27, 0, r * .8, .03, '#d9924a', { seg: 18, flat: 1 }); if (top) { p.soft(0, y + .28, 0, r * .46, .2, r * .4, '#ffe45c', { b: .06, ry: .5 }); } };
  const plate = (p, y, r) => { p.cyl(0, y, 0, r * .7, .08, '#cfe6ff', { seg: 20, r2: r }); p.cyl(0, y + .07, 0, r, .04, WHITE, { seg: 20, flat: 1 }); p.ring(0, y + .11, 0, r * .95, .05, '#7ec8ff', { rx: PI / 2, seg: 18 }); };
  const berry = (p, x, y, z, s) => { p.ball(x, y, z, s, '#f2384f', { seg: 9, sy: 1.15 }); for (let i = 0; i < 5; i++) p.ball(x + cos(i * 1.257) * s * .8, y + (i % 2 ? .3 : -.1) * s, z + sin(i * 1.257) * s * .8, s * .1, '#ffe08a', { seg: 4 }); p.cone(x, y + s * .85, z, s * .7, s * .55, '#4fae49', { seg: 6 }); };
  const oneCake = p => { plate(p, .08, 1.25); pancake(p, .22, 1.02, true); };
  const donut = (p, x, y, z, r, k, o = {}) => { p.ring(x, y, z, r, k, '#e2a457', { seg: 24, ...o }); for (const s of [-1, 1]) p.ring(x, y, z + s * k * .28, r, k * .88, PINK, { seg: 24, ...o }); };
  const cowFace = (p, x, y, z, s) => { p.ball(x, y, z, .4 * s, WHITE, { seg: 11, sz: .5 }); p.ball(x - .2 * s, y + .14 * s, z + .1 * s, .17 * s, INK, { seg: 8, sz: .6 }); for (const k of [-1, 1]) { p.ball(x + k * .46 * s, y + .16 * s, z, .15 * s, INK, { seg: 7, sz: .5, sy: .7 }); p.ball(x + k * .15 * s, y + .1 * s, z + .2 * s, .06 * s, k < 0 ? WHITE : INK, { seg: 6 }); p.cone(x + k * .22 * s, y + .33 * s, z, .07 * s, .2 * s, '#ffe08a', { seg: 5 }); } p.ball(x, y - .19 * s, z + .13 * s, .24 * s, '#ffb3c4', { seg: 9, sy: .7, sz: .6 }); for (const k of [-1, 1]) p.ball(x + k * .08 * s, y - .17 * s, z + .27 * s, .035 * s, '#c94f75', { seg: 5 }); };
  const milk = p => {
    p.soft(0, 0, 0, 1.45, 1.6, 1.15, WHITE, { b: .08 }); p.box(0, .03, 0, 1.47, .42, 1.17, BLUE); for (let i = 0; i < 5; i++) p.ball(-.58 + i * .29, .46, .56, .16, BLUE, { seg: 7, sz: .3 });
    p.roof(0, 1.58, 0, 1.15, .62, 1.45, BLUE, { ry: PI / 2 }); p.box(0, 2.08, 0, 1.45, .3, .13, WHITE); p.cyl(0, 1.72, .32, .2, .22, RED, { rx: .8, seg: 10 }); cowFace(p, 0, 1.02, .58, 1.05);
  };
  const cup = p => { p.cyl(0, 0, 0, .4, 1.15, '#bfeaff', { seg: 14, r2: .5, open: 1 }); p.cyl(0, 0, 0, .42, .1, '#8fd3ff', { seg: 14 }); p.ring(0, 1.13, 0, .5, .05, '#e8f8ff', { rx: PI / 2, seg: 14 }); p.ring(.62, .58, 0, .27, .08, '#8fd3ff', { seg: 12 }); }, cupMilk = p => p.cyl(0, 0, 0, .43, 1, WHITE, { seg: 14, r2: .52, flat: 1 });

  // ---------- đồ mặc
  const STR = ['#ff5d6c', '#ffd23f', '#ff5d6c', '#ffd23f'];
  const sock = (p, x, ry) => p.at(x, 0, 0, ry, q => { q.ball(0, .3, .42, .32, '#ff5d6c', { seg: 10, sz: 1.3, sy: .85 }); q.ball(0, .28, .72, .25, GOLD, { seg: 9 }); for (let i = 0; i < 4; i++) q.cyl(0, .3 + i * .3, 0, .33, .31, i % 2 ? '#ff5d6c' : GOLD, { seg: 12 }); q.cyl(0, 1.48, 0, .39, .24, WHITE, { seg: 12 }); });
  const socks = p => { sock(p, -.55, -.35); sock(p, .5, .5); };
  const shirt = p => { p.soft(0, .15, 0, 1.4, 1.65, .62, '#ff6b5e', { b: .16 }); for (const s of [-1, 1]) { p.soft(s * .92, 1.02, 0, .85, .56, .56, '#ff6b5e', { b: .14, rz: -s * .55 }); p.soft(s * 1.2, .87, 0, .2, .6, .6, WHITE, { b: .06, rz: -s * .55 }); } p.box(0, .2, 0, 1.44, .2, .66, WHITE); p.ring(0, 1.8, 0, .32, .1, WHITE, { rx: PI / 2, seg: 14 }); K.star(p, 0, 1.05, .34, .4, GOLD); };
  const hat = p => { p.cyl(0, .1, 0, 1.12, .12, '#ffc21f', { seg: 20, r2: 1.02 }); p.ball(0, .3, 0, .78, GOLD, { seg: 16, sy: .95 }); p.cyl(0, .24, 0, .8, .24, RED, { seg: 18 }); p.ball(0, 1.04, 0, .12, RED, { seg: 7 }); K.star(p, 0, .62, .72, .2, WHITE, { rx: -.35 }); };
  // cặp đi học: thân và nắp rời nhau để nắp bật ra được
  const bagBody = p => {
    p.soft(0, 0, 0, 1.9, 1.65, .95, RED, { b: .22 }); p.soft(0, .1, .5, 1.4, .75, .3, '#ff8a7a', { b: .12 }); p.box(0, .62, .66, 1.1, .07, .04, GOLD, { flat: 1 }); K.star(p, 0, .36, .66, .2, GOLD);
    for (const s of [-1, 1]) { p.soft(s * 1.02, .1, 0, .26, .7, .6, '#ff8a7a', { b: .1 }); p.box(s * .5, .1, -.56, .22, 1.4, .12, '#7a3550'); }
  };
  const bagLid = p => { p.soft(0, -.02, .48, 1.98, .24, 1.06, '#e8455a', { b: .1 }); p.soft(0, -.62, .94, 1.98, .82, .2, '#e8455a', { b: .1 }); for (const s of [-1, 1]) { p.box(s * .5, -.7, 1.05, .2, .8, .06, '#7a3550'); p.soft(s * .5, -.74, 1.07, .32, .28, .1, GOLD, { b: .05 }); } p.ring(0, .3, .3, .28, .08, '#7a3550', { seg: 12 }); };
  const bag = p => { bagBody(p); p.at(0, 1.6, -.44, 0, bagLid); };
  Object.assign(K.things, { g3milk: { t: EN('Milk!'), b: milk }, g3socks: { t: EN('Socks!'), b: socks }, g3shirt: { t: EN('A shirt!'), b: shirt }, g3hat: { t: EN('A hat!'), b: hat }, g3bag: { t: EN('A school bag!'), b: bag } });

  // ---------- bếp: bàn ăn trải khăn ca rô, bếp lò có chảo lật bánh
  const table = p => {
    for (const s of [-1, 1]) for (const z of [-.85, .85]) p.cyl(s * 2.7, 0, z, .16, 1.2, '#b9774a', { seg: 8 });
    p.soft(0, 1.15, 0, 6.2, .26, 2.5, '#c98a4b', { b: .1 }); p.box(0, 1.4, 0, 6.26, .06, 2.56, WHITE); for (let i = 0; i < 9; i++) { for (let j = 0; j < 4; j++) if ((i + j) % 2) p.box(-2.76 + i * .69, 1.42, -.94 + j * .63, .69, .05, .63, '#ff9fb0', { flat: 1 }); p.box(-2.76 + i * .69, .84, 1.29, .69, .6, .05, i % 2 ? WHITE : '#ff8a9f', { flat: 1 }); p.ball(-2.76 + i * .69, .85, 1.29, .32, i % 2 ? WHITE : '#ff8a9f', { seg: 7, sz: .15, sy: .6 }); }
    p.at(-1.75, 1.45, .1, 0, q => plate(q, 0, 1.2));
    p.box(-3, 1.48, .25, .09, .05, .9, '#aebfd3'); for (const s of [-1, 0, 1]) p.box(-3 + s * .09, 1.48, -.35, .05, .05, .42, '#aebfd3');                                   // nĩa
    p.cyl(.05, 1.47, .72, .27, .42, '#d63a5e', { seg: 12 }); p.cyl(.05, 1.88, .72, .3, .14, WHITE, { seg: 12 }); p.ball(.05, 2.05, .72, .09, RED, { seg: 6 });                    // lọ mứt
    p.cyl(2.72, 1.47, -.6, .2, .5, '#8fdcc4', { seg: 10, r2: .26 }); [['#ff8fab', -.2, .1], [GOLD, .2, .16], [WHITE, 0, .4]].forEach(([c, x, h]) => { p.cyl(2.72 + x, 1.9, -.6, .04, .4 + h, '#4aa84e', { seg: 5 }); for (let i = 0; i < 5; i++) p.ball(2.72 + x + cos(i * 1.257) * .15, 2.36 + h + sin(i * 1.257) * .15, -.6, .11, c, { seg: 6, sz: .5 }); p.ball(2.72 + x, 2.36 + h, -.54, .09, '#ffb800', { seg: 6 }); });
  };
  const chair = p => { p.soft(0, 1.1, 0, 2.7, 3.3, .3, '#c98a4b', { b: .14 }); for (const s of [-1, 1]) { p.cyl(s * 1.3, 0, 0, .15, 4.5, '#b9774a', { seg: 8 }); p.ball(s * 1.3, 4.6, 0, .25, GOLD, { seg: 9 }); } };
  const stove = p => {
    p.soft(0, 0, 0, 3, 1.65, 1.7, '#8fdcc4', { b: .16 }); p.box(0, 1.62, 0, 3.1, .12, 1.8, WHITE); p.soft(0, .25, .83, 1.7, .85, .1, INK, { b: .06 }); p.box(0, .35, .87, 1.4, .6, .06, '#ff9f43', { top: GOLD, flat: 1 }); p.box(0, 1.17, .92, 1.6, .08, .08, GOLD);
    for (let i = 0; i < 4; i++) p.cyl(-1.05 + i * .7, 1.42, .84, .12, .12, [RED, GOLD, RED, GOLD][i], { rx: PI / 2, seg: 9 }); p.soft(0, 1.7, -.8, 3, .8, .16, '#8fdcc4', { b: .06 });
    p.cyl(1.1, 1.7, -.45, .22, 2.6, '#aebfd3', { seg: 9 }); p.cone(1.1, 4.3, -.45, .42, .4, RED, { seg: 9 }); p.cyl(-.2, 1.76, .1, .82, .22, '#4b5d78', { seg: 18, r2: .95 }); p.cyl(-1, 1.87, .1, .09, 1.1, '#6b4a35', { rz: PI / 2, seg: 7 });
    p.part(-.2, 2, .1, q => pancake(q, -.15, .72, false), (g, t) => { const u = (t * .62) % 1, a = Math.min(1, u * 1.7); g.position.y = 2 + sin(a * PI) * 2; g.rotation.x = -a * 2 * PI; });
    p.part(1.1, 4.7, -.45, q => { q.ball(0, 0, 0, .34, WHITE, { seg: 8, flat: 1 }); q.ball(.3, .3, 0, .26, WHITE, { seg: 7, flat: 1 }); }, (g, t) => { const u = (t * .45) % 1; g.position.set(1.1 + sin(t) * .2, 4.8 + u * 1.7, -.45); g.scale.setScalar(.2 + sin(u * PI) * .9); });
  };
  const chef = p => { p.cyl(0, 0, 0, .5, .36, WHITE, { seg: 16, r2: .54 }); p.cyl(0, .02, 0, .53, .13, PINK, { seg: 16 }); for (let i = 0; i < 6; i++) p.ball(cos(i * 1.047) * .34, .55, sin(i * 1.047) * .34, .35, WHITE, { seg: 9 }); p.ball(0, .78, 0, .4, WHITE, { seg: 10 }); };

  // ---------- xe bánh kếp khổng lồ, đầu xe hướng +z
  const cakeCar = p => {
    p.ball(0, .72, 0, 1.3, BROWN, { seg: 20, sy: .26, sz: 1.82 }); p.ball(0, .9, 0, 1.26, CAKE, { seg: 20, sy: .24, sz: 1.82 }); p.ball(0, 1.12, 0, 1.24, BROWN, { seg: 20, sy: .22, sz: 1.8 }); p.ball(0, 1.24, 0, 1.2, CAKE, { seg: 20, sy: .2, sz: 1.8 }); p.ball(0, 1.36, -.05, .95, SYRUP, { seg: 16, sy: .17, sz: 1.85 });
    for (const [x, z, h] of [[-1.18, .4, .5], [1.2, -.2, .62], [-1.1, -1, .4], [1.02, 1.1, .4]]) { p.soft(x, 1.3 - h, z, .24, h, .4, SYRUP, { b: .1 }); p.ball(x * 1.02, 1.3 - h, z, .16, SYRUP, { seg: 7 }); }
    p.soft(0, 1.4, .55, 1.15, .3, .8, '#ffe45c', { b: .1 }); p.soft(0, 1.4, -.4, 1.15, .3, .7, '#ffe45c', { b: .1 }); donut(p, 0, 1.95, 1.42, .32, .12, { rx: -.5 }); p.cyl(0, 1.35, 1.55, .07, .6, WHITE, { seg: 6, rx: -.3 });
    for (const s of [-1, 1]) { berry(p, s * .62, 1.12, 2.02, .3); p.ball(s * .85, 1.45, -1.75, .22, '#5b6fd6', { seg: 8 }); } p.ball(0, 1.02, 2.3, .16, WHITE, { seg: 8 });
  };
  C.car({ id: 'xebanhkep', name: 'Xe bánh kếp', icon: '🥞', speed: 17, seat: [0, 1.3, .5], seat2: [0, 1.3, -.42], build(p, wheel) { cakeCar(p); for (const s of [-1, 1]) for (const z of [-1.2, 1.2]) wheel(s * 1.06, z, .52, '#ff9f43'); } });
  const gate = p => { donut(p, 0, 3.3, 0, 3.6, .62); for (let i = 0; i < 16; i++) { const a = i * PI / 8 + .1; for (const s of [-1, 1]) p.box(cos(a) * (3.6 + (i % 2 ? .2 : -.2)), 3.3 + sin(a) * (3.6 + (i % 2 ? .2 : -.2)), s * .68, .42, .13, .1, [GOLD, WHITE, '#8fdcc4', '#7ec8ff'][i % 4], { rz: i * 1.9, flat: 1 }); } };

  // ---------- lời
  const NUM = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six'], cakes = n => EN(`${NUM[n]} pancake${n > 1 ? 's' : ''}!`);
  const E = { cake: EN('Find five pancakes!'), milk: EN('Find the milk!'), wear: EN('Find the clothes!'), bag: EN('Find the school bag!'), hi: EN('Hello!') };
  const T = {
    walk: ['Suỵt! Gấu Mật vừa đi vừa ngủ!', 'Gấu ngửi thấy mùi bánh thơm quá.'], hat: 'Đội mũ vào, con là đầu bếp rồi!', eat: 'Măm măm! Gấu vừa ngủ vừa ăn!', dry: 'Ợ! Bây giờ Gấu khát sữa rồi.', mous: 'Hi hi! Gấu có ria sữa trắng!',
    dress: 'Mình mặc đồ cho Gấu đi học nào.', sock: 'Ơ, tất rơi trúng tai Gấu rồi!', nice: 'Gấu đẹp quá! Mà vẫn ngủ kìa!', flip: 'Úi chà! Một chiếc bánh kếp khổng lồ!', drive: 'Mình lái bánh kếp chở Gấu tới trường!',
    wake: 'Oáp! Tớ tới trường rồi à?', lost: 'Ơ, cặp của tớ đâu rồi?', glow: 'Ơ, cặp của Gấu sáng rực lên kìa!', star: 'A! Một em sao nhỏ xíu!', why: ['Em bé rơi từ trên trời xuống.', 'Em sợ tối nên không ngủ được.', 'Đêm nào tớ cũng thức canh cho em.'], good: 'Gấu thức khuya để giúp em đấy!', plan: 'Tối nay mình đưa em về trời nhé!',
  };
  const BAD = ['flower', 'banana', 'shoe'];

  C.mission({ id: 'gaungu3', after: 'gaungu2', kid: 'bean', area: 'en', skill: 'en.tu', title: 'Bữa sáng của Gấu', icon: '🐻', giver: 'nbakery', levels: 1, total: 4,
    story: h => [`${h} ơi, con nhớ bong bóng phát sáng của Gấu không?`, 'Con làm đầu bếp bữa sáng giúp cô nhé?'], end: 'Đầu bếp nhí giỏi quá! Hẹn con tối nay nhé!',
    steps: async m => {
      const P = C.player, B = C.blocks.bakery, S = C.blocks.school, pal = a => { C.pal.spot = a; }, mesh = f => { const p = new C.Paint(); f(p); return p.mesh(); }, bg = q => { q.catch(() => {}); };
      const look = (b, o = {}) => ({ x: b.x, z: b.z + 5.2, y: 1.9, yaw: 0, dist: 21, pitch: .56, ...o }), near = (b, o = {}) => ({ x: b.x, z: b.z + 1.8, y: 2.3, yaw: 0, dist: 14, pitch: .46, ...o });
      const tune = (fs, gap = 150, d = .3, v = .2, type = 'triangle') => fs.forEach((f, i) => setTimeout(() => K.note(f, d, type, v), i * gap));

      // góc bếp trước tiệm bánh
      m.prop(table, B.x, 0, B.z + .6, { shadow: false }); m.prop(chair, B.x, 0, B.z - 2.5, { shadow: false }); m.prop(stove, B.x - 6.4, 0, B.z + .2, { sr: 2 });
      const cook = C.who('nbakery'); if (cook) m.clean(() => { Object.assign(cook, { x: cook.home.x, z: cook.home.z, yaw: cook.home.yaw }); });
      const bear = K.bear(m, B.x + 14, B.z + 7, { yaw: -PI / 2 }), J = bear.v.J, st = { nod: 0, chew: 0, ride: null, surf: 0 };
      const add = (j, f) => { const g = mesh(f); g.visible = false; J[j].add(g); return g; };
      const wear = {
        g3shirt: [add('body', p => { p.cyl(0, .68, 0, .625, .84, '#ff6b5e', { r2: .47, seg: 18 }); p.cyl(0, .66, 0, .645, .14, WHITE, { seg: 18, r2: .62 }); p.cyl(0, 1.43, 0, .48, .1, WHITE, { seg: 16 }); K.star(p, 0, 1.06, .56, .2, GOLD, { rx: -.18 }); }), ...['armL', 'armR'].map(j => add(j, p => { p.cyl(0, -.5, 0, .19, .56, '#ff6b5e', { seg: 10, r2: .2 }); p.cyl(0, -.52, 0, .205, .1, WHITE, { seg: 10 }); }))],
        g3socks: ['legL', 'legR'].map(j => add(j, p => { p.soft(0, -.57, .1, .42, .28, .6, RED, { b: .12 }); p.ball(0, -.44, .36, .19, GOLD, { seg: 8, sy: .7 }); for (let i = 0; i < 3; i++) p.cyl(0, -.36 + i * .12, 0, .2, .13, STR[i + 1], { seg: 10 }); p.cyl(0, -.02, 0, .23, .09, WHITE, { seg: 10 }); })),
        g3hat: [add('head', p => p.at(0, .86, -.03, 0, hat, .74))],
      };
      const lipMilk = add('head', p => { for (const s of [-1, 1]) { p.ball(s * .11, .42, .69, .11, WHITE, { seg: 9, sy: .6, sz: .6, flat: 1 }); p.ball(s * .235, .445, .63, .075, WHITE, { seg: 7, sy: .6, flat: 1 }); } });
      // gật gù, nhai, đứng trên xe
      K.tick(m, now => {
        if (st.nod) { J.head.rotation.x = .16 + Math.max(0, sin(now * 1.6)) * .22; J.head.rotation.z = sin(now * .8) * .1; } if (st.chew) { J.head.rotation.x = .05 + sin(now * 16) * .09; J.head.scale.set(1 + sin(now * 16) * .035, 1 - sin(now * 16) * .035, 1); } else J.head.scale.setScalar(1);
        const c = st.ride; if (c) { const w = c.g.rotation.y, d = -1.5; bear.x = c.g.position.x + sin(w) * d; bear.z = c.g.position.z + cos(w) * d; bear.y = 1.2 + Math.abs(sin(now * 5)) * .1 * Math.min(1, P.v / 5); bear.yaw = w; bear.g.position.set(bear.x, .14 + bear.y, bear.z); bear.g.rotation.y = w; J.armL.rotation.x = J.armR.rotation.x = -1.35; J.head.rotation.x = .2; } bear.g.rotation.z = c ? sin(now * 2.6) * .07 : 0;
      });
      // đi dọc một đường gấp khúc, tay giơ ra trước
      const stroll = (pts, ms) => { const L = [[bear.x, bear.z], ...pts], D = L.slice(1).map((a, i) => hyp(a[0] - L[i][0], a[1] - L[i][1])), all = D.reduce((a, b) => a + b, 0); bear.anim = 'walk'; return m.tween(ms, u => { let d = u * all, i = 0; while (i < D.length - 1 && d > D[i]) d -= D[i++]; const a = L[i], b = L[i + 1], k = Math.min(1, d / D[i]); bear.x = a[0] + (b[0] - a[0]) * k; bear.z = a[1] + (b[1] - a[1]) * k; const w = Math.atan2(b[0] - a[0], b[1] - a[1]); bear.yaw += ((w - bear.yaw + PI * 5) % (2 * PI) - PI) * .16; }).then(() => { bear.anim = 'idle'; bear.yaw = 0; }); };
      const mouth = () => [bear.x, 2.85 + bear.y, bear.z + 1.15];

      // mở đầu: Gấu mộng du tới bàn ăn
      C.freeze(true); m.shot(look(B, { dist: 19, x: B.x + 1 })); pal({ x: B.x - 6.4, z: B.z + 6.2 }); if (cook) bg(m.npcTo('nbakery', B.x - 9.2, B.z + 1.4, 6)); await K.goTo(m, B.x - 3.2, B.z + 5.6); P.yaw = 1.9;
      await Promise.all([m.say(T.walk), stroll([[B.x + 5.4, B.z + 4.6], [B.x + 4.6, B.z - .6], [B.x, B.z - 1.35]], 5200)]); st.nod = 1; P.yaw = .5;
      const cap = mesh(chef); cap.position.y = .44; const head = C.hero.a.rig && C.hero.a.rig.head; if (head) { head.add(cap); m.clean(() => head.remove(cap)); } G.sfx('star'); bg(K.puff(m, P.x, 2.6, P.z)); await m.say(T.hat); K.free();

      // 1. năm chiếc bánh kếp: nhặt chiếc nào, chiếc đó bay lên chồng bánh trên bàn
      const pile = { x: B.x - 1.75, z: B.z + .7, y: 1.6, h: .33 }; let heap = []; const trim = n => { while (heap.length > n) heap.pop().remove(); };
      const drop = (i, x, z) => { const r = m.prop(p => pancake(p, 0, 1, i === 4), x, 2.6, z, { shadow: false }); heap[i] = r; return r.move(pile.x + (i % 2 ? .05 : -.05), pile.y + i * pile.h, pile.z, 550, 2.6); };
      // ô ↩️ hoặc đếm lại thì chồng bánh trên bàn cũng bớt theo số trong giỏ
      const same = K.tick(m, () => { const b = [...C.ui.labels.querySelectorAll('.CT-c.item')].find(e => /🧺|🥞/u.test(e.innerHTML)); if (b) trim(b.querySelectorAll('span span').length); });
      const cloth = m.prop(p => { p.box(0, .03, 0, 21, .05, 12.4, '#8fdcc4', { flat: 1 }); p.box(0, .05, 0, 20.2, .05, 11.6, '#eafaf3', { flat: 1 }); for (const x of [-6.7, 0, 6.7]) p.box(x, .07, 0, .5, .05, 11.6, '#bfeedd', { flat: 1 }); for (const z of [-3, 3]) p.box(0, .08, z, 20.2, .05, .5, '#bfeedd', { flat: 1 }); }, B.x, 0, B.z + 9, { shadow: false });          // khăn dã ngoại che mấy viên gạch tròn giống bánh
      await m.count({ key: 'pancakes-5', label: 'Find five pancakes', n: 5, spread: 6, item: { icon: '🥞', build: oneCake }, ask: E.cake, tick: n => { trim(n - 1); K.note([523, 587, 659, 784, 880, 988][n - 1] || 988, .4, 'triangle', .3); bg(drop(n - 1, P.x, P.z)); }, explain: g => cakes(g), after: async () => {
        same(); trim(5); for (let i = 0; i < 5; i++) if (!heap[i]) await drop(i, P.x, P.z); await m.say(cakes(5)); K.tidy(); C.freeze(true); m.shot(near(B)); bg(K.goTo(m, B.x + 4.7, B.z + 4.4).then(() => { P.yaw = -2.4; })); pal({ x: B.x - 6.6, z: B.z + 4.6 });
        // mật ong rưới lên, dâu tây nhảy lên đỉnh
        const top = pile.y + 5 * pile.h, syr = m.prop(p => { p.cyl(0, 0, 0, .9, .09, SYRUP, { seg: 18 }); for (let i = 0; i < 7; i++) { const a = i * .898, h = .4 + (i % 3) * .3; p.soft(sin(a) * .98, -h, cos(a) * .98, .24, h + .06, .2, SYRUP, { b: .08, ry: a }); p.ball(sin(a) * .98, -h, cos(a) * .98, .14, SYRUP, { seg: 7 }); } }, pile.x, top - .02, pile.z, { shadow: false }), ber = m.prop(p => { berry(p, 0, .3, 0, .32); }, pile.x, top + 3, pile.z, { shadow: false });
        K.note(300, .7, 'sine', .25, 600); await m.tween(700, u => syr.g.scale.set(.3 + .7 * u, .05 + .95 * u, .3 + .7 * u)); await ber.move(pile.x, top + .05, pile.z, 450); G.sfx('pop'); await m.nap(350);
        // Gấu ngủ mà vẫn ăn hết
        st.nod = 0; st.chew = 1; const yum = m.say(T.eat); bg(yum); syr.remove(); const all = [ber, ...heap.slice().reverse()]; heap = []; for (const r of all) { const [x, y, z] = mouth(); await Promise.all([r.move(x, y - .2, z, 420, .8), m.tween(420, u => r.g.scale.setScalar(1 - u * .72))]); r.remove(); K.note(150 + Math.random() * 60, .12, 'square', .12, 90); } await yum; st.chew = 0; st.nod = 1; await m.tween(500, u => { bear.y = sin(u * PI) * .5; });
      } });

      cloth.remove();

      // 2. sữa
      const glass = m.prop(cup, B.x + 1.65, 1.47, B.z + .8, { shadow: false }), inside = mesh(cupMilk); inside.position.y = .08; inside.scale.y = .01; inside.visible = false; glass.g.add(inside);
      await m.choose({ key: 'milk', label: 'Find the milk', shot: look(B), options: [K.opt('g3milk', true), K.opt('flower')], ask: a => m.say(a ? E.milk : [T.dry, E.milk]), explain: K.name, after: async () => {
        await m.say(K.things.g3milk.t); C.freeze(true); K.tidy(); m.shot(near(B)); const c = m.prop(milk, P.x, 2.4, P.z, { shadow: false, s: .85 }); await c.move(B.x + 3.1, 3.3, B.z + .8, 750, 1.5); await m.tween(400, u => { c.g.rotation.z = u * 1.75; });
        const jet = m.prop(p => p.cyl(0, 0, 0, .12, 1.7, WHITE, { seg: 8, flat: 1 }), B.x + 1.62, 1.6, B.z + .8, { shadow: false }); inside.visible = true; K.note(420, .8, 'sine', .25, 880); await m.tween(900, u => { inside.scale.y = .03 + u * .92; jet.g.scale.set(1 + sin(u * 40) * .15, 1, 1); }); jet.remove(); await m.tween(350, u => { c.g.rotation.z = 1.75 * (1 - u); }); bg(c.move(B.x + 4.4, 0, B.z + .9, 600, 1));
        st.nod = 0; const [x, y, z] = mouth(); await glass.move(x, y - 1.05, z + .15, 600, .4); for (let i = 0; i < 4; i++) setTimeout(() => K.note(260 + i * 45, .14, 'sine', .3, 200), i * 230); await m.tween(1000, u => { glass.g.rotation.x = -u * .95; inside.scale.y = .95 * (1 - u) + .02; }); inside.visible = false; lipMilk.visible = true; glass.g.rotation.x = 0; await glass.move(B.x + 1.65, 1.47, B.z + .8, 500, .4); G.sfx('star'); J.head.rotation.x = 0; await m.say(T.mous); await m.nap(500); st.nod = 1; c.remove();
      } });

      // 3. mặc đồ đi học: Gấu mộng du ra trước bàn
      C.freeze(true); m.shot(look(B, { dist: 19 })); st.nod = 0; pal({ x: B.x - 8.4, z: B.z + 6.4 }); bear.sleep(true); await Promise.all([K.goTo(m, B.x - 3.6, B.z + 8.6), stroll([[B.x + 4.4, B.z - .8], [B.x + 4.2, B.z + 3.4], [B.x, B.z + 3.7]], 2600)]); st.nod = 1; const spots = [[-7.2, 4.6], [-4, 8.4], [7.2, 4.6], [4, 8.4]].map(([x, z]) => ({ x: B.x + x, z: B.z + z }));
      await m.collect({ key: 'clothes', label: 'Find the clothes', spots, shot: { x: B.x, z: B.z + 6.6, y: 1.8, yaw: 0, dist: 21, pitch: .6 }, items: ['g3socks', 'g3shirt', 'g3hat'].map(k => K.opt(k, true)).concat(K.opt('banana')), ask: a => m.say(a ? E.wear : [T.dress, E.wear]), explain: K.name, found: async o => {
        const k = o.k, r = m.prop(K.things[k].b, P.x, 2.4, P.z, { shadow: false }), on = () => { wear[k].forEach(g => { g.visible = true; }); if (k === 'g3hat') bear.cap.visible = false; r.remove(); G.sfx('star'); bg(K.puff(m, bear.x, k === 'g3hat' ? 4 : k === 'g3shirt' ? 2 : .6, bear.z + 1.2)); bg(bear.hop(1)); };
        const name = m.say(K.things[k].t); bg(name);
        if (k === 'g3socks') { await r.move(bear.x + 1, 3.5, bear.z + .5, 700, 2); r.g.rotation.z = -.4; await name; const off = K.tick(m, now => { r.g.rotation.z = -.4 + sin(now * 9) * .2; }); await m.say(T.sock); off(); await r.move(bear.x, .1, bear.z + 1, 450, 1); }
        else { await r.move(bear.x, k === 'g3hat' ? 3.7 : 1.2, bear.z + (k === 'g3hat' ? .1 : 1), 700, 2.4); await name; } on();
      }, after: T.nice });

      // xe bánh kếp khổng lồ: bay vèo từ chảo ra, lật một vòng rồi đáp xuống
      C.freeze(true); const at = { x: B.x + 6.5, z: B.z + 10.6 }; st.nod = 0; m.shot({ x: B.x + 1, z: B.z + 6, y: 2.4, yaw: 0, dist: 22, pitch: .5 }); pal({ x: B.x + .4, z: B.z + 11.4 }); await K.goTo(m, B.x + 2, B.z + 10); P.yaw = PI; const big = m.prop(cakeCar, B.x - 6.6, 2, B.z + .3, { shadow: false }); big.g.scale.setScalar(.25);
      K.note(200, 1, 'sine', .3, 900); await Promise.all([m.say(T.flip), big.move(at.x, .1, at.z, 1700, 7), m.tween(1700, u => { big.g.scale.setScalar(.25 + .75 * u); big.g.rotation.x = -u * 4 * PI; })]); K.note(110, .4, 'sine', .6, 50); G.sfx('pop'); bg(K.puff(m, at.x, 1, at.z, [GOLD, CAKE, WHITE], 12)); await m.tween(420, u => { const q = sin(u * PI) * .3; big.g.scale.set(1 + q, 1 - q, 1 + q); });
      P.yaw = 1.2; bear.yaw = 1; await bear.to(at.x, 1.2, at.z - 1.5, 900, 3.4); bear.yaw = 0; big.remove(); m.shot(null); K.free(); const up = m.ride('xebanhkep', { at }), car = (C.W.garage || []).slice(-1)[0]; st.ride = car; pal(null);
      // khói bánh thơm bay sau xe
      const smoke = Array.from({ length: 6 }, () => { const r = m.prop(p => { p.ball(0, 0, 0, .34, WHITE, { seg: 7, flat: 1 }); p.ball(.26, .1, 0, .24, CREAM, { seg: 6, flat: 1 }); }, at.x, 0, at.z, { shadow: false }); r.t = -9; r.g.visible = false; return r; }); let puffAt = 0, pi = 0;
      const offSmoke = K.tick(m, now => { if (P.car && P.v > 3 && now > puffAt) { puffAt = now + .17; const r = smoke[pi++ % 6]; r.t = now; r.g.visible = true; r.g.position.set(P.x - sin(P.yaw) * 2.6, .8, P.z - cos(P.yaw) * 2.6); } for (const r of smoke) if (r.g.visible) { const u = now - r.t; if (u > 1) r.g.visible = false; else { r.g.scale.setScalar(.5 + u * 1.3 * (1 - u * .6)); r.g.position.y = .8 + u * 1.6; } } });
      await up;
      const road = B.z + 24, gates = [B.x + 15, S.x - 12].map(x => m.prop(gate, x, 0, road, { ry: PI / 2 - .75, shadow: false }));
      for (let i = 0; i < 2; i++) { const g = gates[i], off = K.tick(m, now => { g.g.position.y = .14 + Math.abs(sin(now * 2.4 + i)) * .25; }); await m.go({ x: g.x, z: g.z }, { r: 3.8, icon: '🍩', say: i ? null : T.drive }); tune([784, 988, 1175], 110); off(); bg(K.puff(m, g.x, 3, g.z, [PINK, GOLD, WHITE], 12)); g.y0 = g.g.position.y; bg(m.tween(500, u => { g.g.scale.setScalar(1 + u * .25); g.g.position.y = .14 + u * 9; }).then(() => g.remove())); }
      await m.go({ x: S.x + 1, z: S.z + 21.5 }, { icon: '🏫' });

      // tới trường: chuông reo, Gấu mới chịu mở mắt
      m.unride(); C.freeze(true); offSmoke(); smoke.forEach(r => r.remove()); st.ride = null; bear.y = 0; bear.x = S.x + 5; bear.z = S.z + 13; bear.yaw = PI; { const a = car.x, b = car.z, w = car.yaw; bg(m.tween(900, u => { car.x = a + (S.x + 13 - a) * u; car.z = b + (S.z + 21 - b) * u; car.yaw = w + (PI / 2 - w) * u; car.g.position.set(car.x, .14, car.z); car.g.rotation.y = car.yaw; })); }
      m.shot(look(S, { dist: 19 })); pal({ x: S.x - 6, z: S.z + 6.4 }); await Promise.all([K.goTo(m, S.x - 3.4, S.z + 5.6), stroll([[S.x + 3.4, S.z + 6], [S.x, S.z + 1.6]], 2600)]); P.yaw = 2.4; st.nod = 1; m.shot(near(S)); tune([988, 784, 988, 784, 988, 784], 190, .4, .2, 'sine'); await m.nap(1100);
      st.nod = 0; bear.sleep(false); bg(bear.hop(2)); lipMilk.visible = false; await m.say(T.wake, 'gau'); bear.anim = 'talk'; const hunt = K.tick(m, now => { bear.yaw = sin(now * 3) * .7; }); await m.say(T.lost, 'gau'); hunt(); bear.yaw = 0; bear.anim = 'idle';

      // 4. cái cặp
      let sack = null, lid = null; const spot = { x: S.x, z: S.z + 4.2 };
      await m.choose({ key: 'bag', label: 'Find the school bag', at: 'school', shot: look(S), options: [K.opt('g3bag', true), K.opt('shoe')], ask: E.bag, explain: K.name, after: async () => {
        await m.say(K.things.g3bag.t); C.freeze(true); K.tidy(); sack = m.prop(bagBody, P.x, 2.4, P.z, { sr: 1.7 }); lid = mesh(bagLid); lid.position.set(0, 1.6, -.44); sack.g.add(lid); await Promise.all([sack.move(spot.x, 0, spot.z, 800, 2.5), m.tween(800, u => sack.g.scale.setScalar(1 + u * .45))]); G.sfx('pop');
      } });
      C.freeze(true); m.shot({ x: S.x, z: S.z + 3.4, y: 2.5, yaw: 0, dist: 13.5, pitch: .36 }); pal({ x: S.x - 6, z: S.z + 5.2 }); bg(bear.to(S.x + 3.3, 0, S.z + 3.4, 700, .6)); await K.goTo(m, S.x - 3.4, S.z + 4.6); P.yaw = 1.5; bear.yaw = -1;
      // chùm sáng chui ra từ khe cặp
      const T3 = window.THREE, ray = m.prop(p => { for (let i = 0; i < 9; i++) { const a = (i - 4) * .3; p.box(sin(a) * 1, cos(a) * 1, 0, .22 + (i % 2) * .16, 2.8, .02, '#ffe98a', { rz: -a, flat: 1 }); } }, spot.x, 1.6, spot.z - .35, { shadow: false }), beam = new T3.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: .55, depthWrite: false }); ray.g.children[0].material = beam; m.clean(() => beam.dispose()); let open = 0;
      const shine = K.tick(m, now => { ray.g.rotation.z = sin(now * 1.4) * .12; beam.opacity = .42 + sin(now * 6) * .16; ray.g.scale.setScalar(.75 + open * .45 + sin(now * 5) * .04); sack.g.rotation.z = open ? 0 : sin(now * 22) * .035; sack.g.position.y = .14 + (open ? 0 : Math.abs(sin(now * 9)) * .14); lid.rotation.x = open ? -2.1 * open : -.12 - Math.abs(sin(now * 9)) * .16; });
      tune([1047, 1319, 1568, 2093], 170, .5, .16, 'sine'); await m.say(T.glow);
      // em sao thò đầu ra, thụt vào, rồi bay hẳn ra
      const baby = m.prop(p => K.babyStar(p), spot.x, .35, spot.z, { shadow: false, s: .85 }), sky = m.prop(p => { p.cyl(0, 0, 0, 1.35, .02, '#fff2a8', { rx: PI / 2, seg: 24, flat: 1 }); for (let i = 0; i < 10; i++) { const a = i * PI / 5; p.box(cos(a) * 1.4, sin(a) * 1.4, 0, .3, i % 2 ? .75 : 1.15, .02, GOLD, { rz: a - PI / 2, flat: 1 }); } }, spot.x, 1, spot.z - .4, { shadow: false }), sp = { x: spot.x, y: .35, z: spot.z, k: 0 }; sky.g.visible = false; sky.g.children[0].material = beam;
      K.tick(m, now => { baby.g.position.set(sp.x, .14 + sp.y + sin(now * 2.6) * .14 * sp.k, sp.z); baby.g.rotation.z = sin(now * 3) * .12 * sp.k; sky.g.visible = sp.k > .3; sky.g.rotation.z = now * .5; sky.g.scale.setScalar(1 + sin(now * 4) * .07); sky.g.position.set(sp.x, 1.05 + sp.y + sin(now * 2.6) * .14 * sp.k, sp.z - .5); });
      const fly = (x, y, z, ms, k = sp.k, arc = 0) => { const a = { ...sp }; return m.tween(ms, u => { sp.x = a.x + (x - a.x) * u; sp.y = a.y + (y - a.y) * u + sin(u * PI) * arc; sp.z = a.z + (z - a.z) * u; sp.k = a.k + (k - a.k) * u; }); };
      await m.tween(450, u => { open = Math.max(.01, u); }); await fly(spot.x, 1.75, spot.z, 700); K.note(1568, .15, 'sine', .25); await m.nap(650); await fly(spot.x, .7, spot.z, 260); await m.nap(300); G.sfx('win'); await fly(spot.x, 3, spot.z + .2, 800, 1, .5); bg(K.puff(m, spot.x, 4, spot.z, undefined, 12)); await m.say(T.star); bg(m.tween(900, u => { baby.g.rotation.y = sin(u * PI * 4) * .5; })); await K.sao(m, E.hi);
      // Gấu kể chuyện của em
      bear.anim = 'talk'; await m.say(T.why[0], 'gau'); const cold = K.tick(m, now => { baby.g.position.x += sin(now * 38) * .05; }); await fly(S.x + 1.5, 2.3, S.z + 4, 700, 1); await m.say(T.why[1], 'gau'); cold(); await m.say(T.why[2], 'gau'); bear.anim = 'idle'; open = .01; ray.g.visible = false; shine(); lid.rotation.x = 0; sack.g.position.y = .14;
      P.anim = 'wave'; m.clean(() => { P.anim = 'idle'; }); await m.say(T.good); P.anim = 'idle';
      // em sao tặng đầu bếp một ngôi sao, gắn lên mũ
      const gift = m.prop(p => K.star(p, 0, 0, 0, .34), sp.x, sp.y + 1, sp.z + .6, { shadow: false }); await fly(S.x - 1.2, 2.6, S.z + 4.4, 700); gift.x = sp.x; gift.y0 = sp.y + 1.1; await gift.move(P.x, 2.4, P.z + .5, 600, 1.2); gift.remove(); const pin = mesh(p => K.star(p, 0, .3, .56, .2)); cap.add(pin); tune([1175, 1568, 2093], 120, .4, .2, 'sine'); bg(K.puff(m, P.x, 2.8, P.z)); await fly(S.x + 1.4, 2.6, S.z + 4, 700); bear.anim = 'wave'; await m.say(T.plan, 'gau'); bear.anim = 'cheer'; await m.play('cheer', 1200);
      // bàn ăn sáng ở lại bên tiệm bánh
      K.leave('bansang', B.x - 14.2, B.z + 8.8, p => p.at(0, 0, 0, PI / 2, q => { table(q); q.at(-1.75, 1.6, .1, 0, r => { for (let i = 0; i < 5; i++) pancake(r, i * .33, 1, i === 4); berry(r, .3, 2, .2, .26); }); q.at(1.6, 1.47, .1, 0, milk, .7); }, .62));
    },
    lines: () => [...Object.values(T).flat(), ...Object.values(E), ...[1, 2, 3, 4, 5, 6].map(cakes), ...['g3milk', 'g3socks', 'g3shirt', 'g3hat', 'g3bag', ...BAD].map(k => K.things[k].t)] });
})();


// Truyện "Chú gấu ngủ nướng" (Bean), chặng 4 trên 4: Đêm của em sao. Bean làm phi hành gia đưa em sao về trời.
// Trời tối dần ở Trạm Vũ Trụ, em sao sợ tối: con tìm chiếc đèn, đèn cả phố sáng theo. Con lái tên lửa qua vòng vàng tới khu cắm trại, em sao bay trước, Gấu ngủ trên mây trôi theo sau.
// Năm ngôi sao thành bậc thang, con dắt em lên tận chỗ mẹ trăng. Con đắp chăn cho Gấu ngủ một giấc thật ngon. Sáng ra, LẦN NÀY GẤU DẬY TRƯỚC, tự bấm đồng hồ của chặng 1 gọi cả phố dậy.
(function () {
  const G = window.G, C = G.CITY, K = C.GAU, EN = C.EN, PI = Math.PI, sin = Math.sin, cos = Math.cos, hyp = Math.hypot, INK = '#2b2140', CREAM = '#fff3df', NAVY = '#5b6fd6', GOLD = '#ffd23f', PINK = '#ff8fab', WHITE = '#ffffff', RED = '#ff5d5d';
  const geo = {}, mem = (k, f) => geo[k] || (geo[k] = f(window.THREE)), arc = (p, x, y, z, w, up, c = INK) => { for (let i = -3; i <= 3; i++) p.ball(x + i * w / 3, y + up * (i * i) / 9, z, w * .17, c, { seg: 5, flat: 1 }); };

  // ---------- hình vẽ
  // trăng khuyết mập, lõm sang phải, tâm ở (x, y, z)
  const cres = () => mem('cres', T => { const s = new T.Shape(); s.absarc(0, 0, 1, .915, 2 * PI - .915, false); s.absarc(.5, 0, .8, 2 * PI - 1.433, 1.433, true); return new T.ExtrudeGeometry(s, { depth: .2, bevelEnabled: true, bevelThickness: .12, bevelSize: .06, bevelSegments: 3, curveSegments: 22 }).translate(0, 0, -.1); });
  const crescent = (p, x, y, z, r, c, top, rz = 0) => p.raw(cres(), x, y, z, r, r, r, c, { top, rz });
  // mẹ trăng: mắt cười, má hồng, mũ ngủ. Bán kính chừng 1, gốc ở tâm
  const mom = p => {
    crescent(p, 0, 0, 0, 1, '#ffe07a', '#fff6c4', .3); for (const [x, y, r] of [[-.2, -.72, .07], [-.42, .56, .06], [.1, -.8, .05]]) p.ball(x, y, .19, r, '#f7cf62', { seg: 8, sz: .3, flat: 1 });
    for (const s of [-1, 1]) { arc(p, -.62 + s * .2, .1, .235, .1, -.07); p.ball(-.62 + s * .27, -.08, .2, .075, '#ffa890', { seg: 9, sz: .35, flat: 1 }); } arc(p, -.62, -.16, .24, .09, .06);
    p.cyl(-.42, .66, 0, .4, .13, WHITE, { seg: 16, r2: .38, rz: .5 }); p.cone(-.47, .75, 0, .37, .62, '#7f8cff', { seg: 16, rz: .5 }); p.ball(-.8, 1.24, 0, .12, WHITE, { seg: 9 }); K.star(p, -.6, .95, .27, .1, GOLD, { rz: .5 });
  };
  const sun = p => { for (let i = 0; i < 10; i++) { const a = i * PI / 5; p.cone(sin(a) * .74, 1.25 + cos(a) * .74, 0, .2, .46, i % 2 ? '#ff9f43' : '#ffb82e', { seg: 7, rz: -a, flat: 1 }); } p.ball(0, 1.25, 0, .76, '#ffd23f', { seg: 18, sz: .6, top: '#ffe680' }); for (const s of [-1, 1]) { p.ball(s * .25, 1.36, .42, .085, INK, { seg: 8 }); p.ball(s * .45, 1.16, .36, .11, '#ff9470', { seg: 8, sz: .4 }); } arc(p, 0, 1.1, .46, .16, .08); };
  const lamp = p => {
    p.cyl(0, 0, 0, .74, .26, '#d9483b', { seg: 18, r2: .62 }); p.cyl(0, .24, 0, .5, 1.05, '#fff0a0', { seg: 16, flat: 1, top: '#ffd84d' }); p.cone(0, .36, 0, .2, .7, '#ff8a2b', { seg: 9, flat: 1 }); for (let i = 0; i < 4; i++) { const a = PI / 4 + i * PI / 2; p.cyl(sin(a) * .56, .2, cos(a) * .56, .055, 1.12, '#b8372c', { seg: 6 }); }
    p.cyl(0, 1.28, 0, .68, .14, '#d9483b', { seg: 18 }); p.cone(0, 1.4, 0, .6, .42, '#d9483b', { seg: 18 }); p.ring(0, 2.02, 0, .3, .07, GOLD, { seg: 16 }); K.star(p, 0, .12, .72, .16, GOLD);
  };
  // một chiếc chăn mềm vắt trên ghế gỗ thấp, hai mép rủ xuống có tua: đáp án "blanket", mỗi chiếc một màu
  const fold = (c, c2) => p => {
    for (const s of [-1, 1]) for (const z of [-.42, .42]) p.cyl(s * 1.02, 0, z, .1, 1.2, '#b9774a', { seg: 7 }); p.box(0, 1.12, 0, 2.3, .14, 1.05, '#c98a4b');
    p.soft(0, 1.2, 0, 2.5, .34, 1.35, c, { b: .16 }); p.soft(-.06, .22, .7, 2.4, 1.2, .26, c, { b: .12, rx: .1 }); p.soft(0, .5, -.68, 2.4, .9, .24, c, { b: .11 }); for (let i = 0; i < 6; i++) p.ball(-1.05 + i * .42, .24 + (i % 2) * .07, .8, .24, c, { seg: 8, sy: .7 });
    p.box(-.05, .5, .86, 2.3, .13, .06, WHITE, { rx: .1, flat: 1 }); for (const x of [-.7, 0, .7]) K.star(p, x, .95, .84, .22, c2); for (let i = 0; i < 9; i++) p.cyl(-1.1 + i * .26, .02, .84, .045, .24, WHITE, { seg: 5 });
  }, COL = [['#ff8fab', WHITE], ['#ffcf5c', '#ff8a3d'], ['#6fd0c4', GOLD]];
  // chăn trải lên người Gấu, gốc ở mép dưới giữa chăn
  const cover = (c, c2) => p => { p.soft(0, 0, 0, 3, 1.62, 1.35, c, { b: .45 }); p.soft(0, .02, -.52, 3.1, 1.68, .32, WHITE, { b: .15 }); for (const x of [-.85, 0, .85]) K.star(p, x, 1.64, .18, .26, c2, { rx: -PI / 2 }); for (const s of [-1, 1]) K.star(p, s * .8, .8, .72, .22, c2); };
  const cloud = p => { for (const [x, y, z, r] of [[0, 0, 0, 1.15], [-1.25, .02, .1, .9], [1.25, .02, .1, .92], [-.7, .1, .75, .85], [.7, .05, .8, .88], [-.6, .05, -.85, .85], [.65, .08, -.8, .85], [-2, -.12, 0, .55], [2, -.12, .1, .58]]) p.ball(x, y - .2, z, r, '#eef0ff', { seg: 11, sy: .68, top: WHITE }); };
  const step = (p, r = 1.5) => K.star(p, 0, 0, 0, r, GOLD, { top: '#fff0a0' });
  const hoop = p => { p.ring(0, 3.1, 0, 2.7, .26, GOLD, { seg: 30 }); for (let i = 0; i < 8; i++) { const a = i * PI / 4; K.star(p, sin(a) * 2.7, 3.1 + cos(a) * 2.7, .12, i % 2 ? .42 : .62, i % 2 ? WHITE : '#ffb82e'); } };
  // mũ phi hành gia, tâm ở giữa đầu, hở mặt
  const helmet = (p, c) => { const T = p.T, a = 1.02, R = 1; p.raw(new T.SphereGeometry(R, 24, 12, 0, 2 * PI, a, PI - a).rotateX(PI / 2), 0, 0, 0, 1, 1, 1, WHITE); p.ring(0, 0, R * cos(a), R * sin(a), .09, c, { seg: 28 }); for (const s of [-1, 1]) p.cyl(s * (R - .03), 0, 0, .26, .16, c, { rz: -s * PI / 2, seg: 14 }); p.cyl(0, R - .05, 0, .05, .4, '#8d9bb8', { seg: 6 }); K.star(p, 0, R + .5, 0, .2, GOLD); };
  // đèn ngủ của em sao: ngôi sao ngủ trên cây nấm, để lại trong phố
  const night = p => { p.cyl(0, 0, 0, .85, .28, '#7f8cff', { seg: 20, r2: .74 }); p.cyl(0, .26, 0, .22, .5, WHITE, { seg: 10 }); p.ball(0, .72, 0, .46, WHITE, { seg: 12, sy: .4 }); p.at(0, .62, 0, 0, q => K.babyStar(q, true), .98); };
  const heart = (p, s, c) => { for (const k of [-1, 1]) p.ball(k * .36 * s, .2 * s, 0, .46 * s, c, { seg: 9, sz: .6 }); p.box(.28 * s, -.33 * s, 0, .8 * s, .8 * s, .5 * s, c, { rz: PI / 4 }); };

  Object.assign(K.things, {
    lamp4: { t: EN('A lamp.'), b: lamp }, blanket4: { t: EN('A blanket.'), b: fold(...COL[0]) }, sun4: { t: EN('The sun.'), b: sun },
    moon4: { t: EN('The moon.'), b: p => { crescent(p, .15, 1.15, 0, 1, '#9fb4ff', '#dfe7ff', .3); for (const [x, y, r] of [[-.5, 1.2, .12], [-.2, .5, .1], [-.3, 1.75, .09]]) p.ball(x, y, .2, r, '#8297ea', { seg: 8, sz: .3 }); } },
  });

  const NUM = ['', 'One star.', 'Two stars.', 'Three stars.', 'Four stars.', 'Five stars.', 'Six stars.', 'Seven stars.'], stars = n => EN(NUM[n]);
  const E = { lamp: EN('Find the lamp!'), star: EN('Find five stars!'), blan: EN('Find the blankets!'), sun: EN('Find the sun!'), night: EN('Good night, little star!'), hi: EN('Good morning!') };
  const T = {
    hello: 'Đêm nào Gấu cũng thức canh em sao.', dark: 'Trời tối dần rồi. Em sao sợ tối!', lit: 'Đèn sáng rồi. Em sao cười kìa!',
    ride: 'Con lái tên lửa nhé. Gấu ngủ trên mây!', fly: 'Bay theo em sao qua vòng vàng nào!',
    mom: 'Mẹ trăng kìa! Nhưng mẹ ở cao quá.', stair: 'Mình xếp sao làm bậc thang nhé.', climb: 'Đủ năm sao rồi. Mình dắt em lên nào!', hug: 'Mẹ trăng ôm em sao thật chặt!', thanks: 'Em về với mẹ rồi! Cám ơn Bean!',
    cold: 'Giờ tớ ngủ được rồi. Nhưng tớ lạnh!', face: 'Ơ, chăn trùm kín mặt Gấu rồi!', feet: 'Ơ, chân Gấu thò ra kìa!', warm: 'Ấm rồi! Cả phố ngủ ngon nhé.',
    ring: 'Reng reng reng! Ơ, ai dậy sớm thế?', first: 'Tớ đây! Lần này tớ dậy trước nhé!', call: 'Mình gọi mặt trời dậy nào!', day: 'Mặt trời lên rồi. Sáng cả phố!', gift: 'Em sao tặng Bean chiếc đèn ngủ này.',
  };

  C.mission({ id: 'gaungu4', after: 'gaungu3', kid: 'bean', area: 'en', skill: 'en.tu', title: 'Đêm của em sao', icon: '🐻', giver: 'nspace', levels: 1, total: 4,
    story: h => [`${h} ơi, tối nay mình đưa em sao về trời!`, 'Con làm phi hành gia giúp chú nhé?'], end: 'Cám ơn phi hành gia! Đêm qua cả phố ngủ ngon.',
    steps: async m => {
      const X = window.THREE, P = C.player, S = C.blocks.space, Q = C.blocks.camp, me = C.hero.a, pal = C.pal, soft = p => { p.catch(() => {}); return p; }, spot = (x, z) => { pal.spot = { x, z }; };
      const chord = (f, gap = 170, d = .5, type = 'sine', v = .22) => f.forEach((a, i) => setTimeout(() => K.note(a, d, type, v), i * gap));

      // dọn bệ và nhãn còn lại của câu vừa xong để cảnh truyện được thoáng
      const clear = () => { C.W.pads.slice().forEach(s => s.kill()); C.W.labels.forEach(l => { if (l.el.querySelector('.CT-c.item')) l.el.style.display = 'none'; }); };

      // ================= đồ nghề ánh sáng =================
      // vật phát sáng: không tối theo trời, chỉ còn khối nhẹ
      const own = new X.MeshBasicMaterial({ vertexColors: true, fog: false }), L0 = new X.Vector3(-.35, .55, .76);
      const lit = g => { g.traverse(o => { const c = o.geometry && o.geometry.attributes.color, n = c && o.geometry.attributes.normal; if (!c || o.material !== C.mat()) return; for (let i = 0; i < c.count; i++) { const k = .74 + .3 * Math.max(0, n.getX(i) * L0.x + n.getY(i) * L0.y + n.getZ(i) * L0.z); c.setXYZ(i, Math.min(1, c.getX(i) * k), Math.min(1, c.getY(i) * k), Math.min(1, c.getZ(i) * k)); } c.needsUpdate = true; o.material = own; }); return g; };
      const cv = document.createElement('canvas'); cv.width = cv.height = 64; { const c = cv.getContext('2d'), g = c.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.35, 'rgba(255,255,255,.42)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, 64, 64); }
      const cv2 = document.createElement('canvas'); cv2.width = cv2.height = 128; { const c = cv2.getContext('2d'), g = c.createRadialGradient(64, 64, 0, 64, 64, 64); for (const [a, b] of [[0, .1], [.16, .14], [.3, .6], [.48, .3], [.72, .08], [1, 0]]) g.addColorStop(a, `rgba(255,255,255,${b})`); c.fillStyle = g; c.fillRect(0, 0, 128, 128); }
      const tex = new X.CanvasTexture(cv), tex2 = new X.CanvasTexture(cv2), halos = new Set(), N = { k: 0, on: 0 };                       // N.k: trời tối bao nhiêu (0 ngày, 1 đêm)
      // quầng sáng. ring: quầng rỗng giữa, vẽ đè lên mặt đất mà không làm nhoà mặt
      const halo = (x, y, z, s, c = '#ffd98a', a = .75, by = C.scene, ring = false, over = ring) => { const h = new X.Sprite(new X.SpriteMaterial({ map: ring ? tex2 : tex, depthTest: !over, color: c, transparent: true, opacity: 0, blending: X.AdditiveBlending, depthWrite: false, fog: false })); h.position.set(x, y, z); h.scale.setScalar(s); h.u = { a, on: 1, s }; h.visible = false; by.add(h); halos.add(h); return h; };
      m.clean(() => { halos.forEach(h => { h.parent && h.parent.remove(h); h.material.dispose(); }); tex.dispose(); tex2.dispose(); own.dispose(); });
      K.tick(m, now => halos.forEach(h => { h.material.opacity = h.u.a * h.u.on * (.12 + .88 * N.k) * (N.k > .02 ? 1 : 0) * (1 + sin(now * 3 + h.position.x) * .08); h.visible = h.material.opacity > .01; }));
      // trời: đổi dần giữa các lúc trong ngày
      const DAY = C.DAY, DUSK = { bg: '#ffb898', fog: '#ffc4a6', near: 60, far: 165, sun: '#ffb27e', sunI: 1.8, hemi: '#ffdccd', hemiI: 1.75, k: .4 }, NIGHT = { bg: '#28316f', fog: '#2f3a7c', near: 60, far: 170, sun: '#ccd6ff', sunI: 1.1, hemi: '#93a2f7', hemiI: 1.45, k: 1 }, DAWN = { bg: '#ffcfae', fog: '#ffd8bd', near: 60, far: 165, sun: '#ffd29a', sunI: 1.7, hemi: '#ffe6dc', hemiI: 1.8, k: .3 };
      let air = { ...DAY, k: 0 }; const mist = []; C.scene.traverse(o => { if (o.material && o.material.isMeshBasicMaterial && o.material.fog === false && !o.material.map && !o.material.vertexColors) mist.push(o.material); });
      let over = false; const paint = o => { if (over) return; air = o; N.k = o.k; C.sky(o); const w = new X.Color(WHITE).lerp(new X.Color('#6572b8'), o.k); mist.forEach(a => a.color.copy(w)); C.atlas.mat().color.copy(new X.Color(WHITE).lerp(new X.Color('#aab2e8'), o.k)); };
      const sky = (to, ms) => { const a = air, b = { k: 0, ...to }, q = {}; return m.tween(ms, u => { for (const k in b) q[k] = typeof b[k] === 'number' ? a[k] + (b[k] - a[k]) * u : new X.Color(a[k]).lerp(new X.Color(b[k]), u); paint({ ...q }); }); };
      m.clean(() => { paint({ ...DAY, k: 0 }); C.sky(DAY); over = true; });   // over: thoát giữa chừng thì không đổi trời nữa
      // sao đêm khắp trời
      const dust = (() => { const v = []; for (let i = 0; i < 520; i++) { const a = Math.random() * 2 * PI, e = .03 + Math.random() * .75, r = 190; v.push(cos(a) * cos(e) * r, sin(e) * r, sin(a) * cos(e) * r); } const g = new X.BufferGeometry(); g.setAttribute('position', new X.Float32BufferAttribute(v, 3)); const o = new X.Points(g, new X.PointsMaterial({ map: tex, color: '#fff6d0', size: 5.5, transparent: true, opacity: 0, depthWrite: false, fog: false })); o.position.set(Q.x, 0, Q.z); o.frustumCulled = false; C.scene.add(o); m.clean(() => { C.scene.remove(o); g.dispose(); o.material.dispose(); }); return o; })();
      K.tick(m, now => { dust.material.opacity = Math.max(0, N.k - .35) / .65 * (.85 + sin(now * 2.2) * .15); dust.visible = N.k > .36; dust.rotation.y = now * .004; });

      // ================= nhân vật =================
      // em sao: bay bồng bềnh, có lúc run run, lúc cười tít
      const sao = { x: S.x + 1.5, y: 1.9, z: S.z + 5.6, yaw: 0, shy: 0, s: .82, joy: 0, g: new X.Group() }; { const mk = z => { const p = new C.Paint(); K.babyStar(p, z); return lit(p.mesh()); }; sao.up = mk(false); sao.nap = mk(true); sao.nap.visible = false; sao.g.add(sao.up, sao.nap); C.scene.add(sao.g); m.clean(() => { C.unshadow(sao.g); C.scene.remove(sao.g); }); C.shadow(sao.g, .7); sao.h = halo(0, 1.05, 0, 6.2, '#ffe28a', .8, sao.g, true); }
      K.tick(m, now => { sao.g.position.set(sao.x + sin(now * 34) * .05 * sao.shy, .14 + sao.y + sin(now * 2.6) * .14 + Math.abs(sin(now * 6)) * .5 * sao.joy, sao.z); sao.g.rotation.y = sao.yaw + sin(now * 1.3) * .12; sao.g.rotation.z = sin(now * 3.2) * (.1 + .12 * sao.joy); sao.g.scale.setScalar(sao.s * (1 - .16 * sao.shy)); });
      const fly = (x, y, z, ms = 900, up = 0) => { const a = { ...sao }; return m.tween(ms, u => { sao.x = a.x + (x - a.x) * u; sao.y = a.y + (y - a.y) * u + sin(u * PI) * up; sao.z = a.z + (z - a.z) * u; }); };
      // Gấu Mật và đám mây làm giường
      const bear = K.bear(m, S.x + .1, S.z + 5.2, { s: 1.35, asleep: false }), fluff = m.prop(cloud, bear.x, -3, bear.z, { shadow: false }), mist2 = { on: false, len: 1 }; fluff.g.visible = false;
      K.tick(m, now => { if (!mist2.on) return; const k = bear.k; fluff.g.position.set(bear.x, bear.y + .1 + sin(now * 1.7) * .06 + k * .15, bear.z - k * 2.1); fluff.g.scale.set(1.05 + k * .1, 1 + sin(now * 2.1) * .04, 1 + k * 1); });
      // mũ phi hành gia cho hai bé
      const hats = [[me, '#ff8a3d'], [pal.a, '#3fa9f5']].filter(a => a[0] && a[0].rig && a[0].rig.head).map(([a, c]) => { const p = new C.Paint(); helmet(p, c); const g = p.mesh(); g.position.y = .02; g.scale.setScalar(.01); a.rig.head.add(g); m.clean(() => a.rig.head.remove(g)); return g; });
      // bé đứng trên bậc sao hoặc nằm ngủ: đặt lại hình bé sau khi khung đã đặt
      const H = { on: false, x: 0, y: 0, z: 0, hop: 0, lie: false }; K.tick(m, () => { if (H.on) { me.root.position.set(H.x, .14 + H.y, H.z); if (H.lie) { me.root.rotation.set(-1.2, 0, 0); pal.a.root.rotation.set(-1.2, 0, 0); pal.a.root.position.set(H.x + 1.9, .14 + H.y, H.z); } } });
      const wake = () => { H.on = H.lie = false; hats.forEach(g => { g.visible = true; }); me.root.rotation.x = 0; if (pal.a) pal.a.root.rotation.x = 0; me.setMood('happy'); if (pal.a) pal.a.setMood('happy'); }; m.clean(wake); m.clean(() => { P.anim = 'idle'; pal.anim = null; for (const n of [C.who('ncamp'), C.who('nspace')]) if (n) n.anim = 'idle'; });   // thoát lúc đang reo hay vẫy thì trở về dáng đứng
      const glowPads = K.tick(m, now => C.W.pads.forEach(s => { if (!s.o.glow) return; if (!s.lit4) { s.lit4 = 1; lit(s.pad.g); } s.pad.g.rotation.y = sin(now * 1.8 + s.x) * .45; })); void glowPads;

      // ================= 1. trời tối, tìm đèn =================
      C.freeze(true); spot(S.x - 5, S.z + 6.6); m.shot({ x: S.x - .6, z: S.z + 5.4, y: 2.5, yaw: 0, dist: 13, pitch: .3 }); soft(sky(DUSK, 2600)); await K.goTo(m, S.x - 3.1, S.z + 7); P.yaw = PI / 2; bear.anim = 'wave'; bear.yaw = -.35; sao.joy = .5;
      G.sfx('star'); soft(m.tween(600, u => hats.forEach(g => g.scale.setScalar(.01 + u * .83)))); await m.say(T.hello); bear.anim = 'idle'; await m.play('cheer', 700);
      sao.joy = 0; me.setMood('wow'); chord([523, 440, 392], 420, .7, 'triangle', .15); await Promise.all([sky(NIGHT, 3000), m.nap(900).then(() => { sao.shy = 1; return fly(S.x + 1.5, 1.5, S.z + 3.9, 900, .6); }), m.say(T.dark)]); me.setMood('happy');
      await Promise.all([bear.to(S.x, 0, S.z + .3, 700), fly(S.x + 1.35, 1.4, S.z - .7, 700)]);
      await m.choose({ key: 'lamp', label: 'Find the lamp', options: [K.opt('lamp4', true), K.opt(K.pick(['banana', 'shoe']))], ask: E.lamp, explain: K.name, after: async () => {
        await m.say(K.things.lamp4.t); clear(); m.shot({ x: S.x - .4, z: S.z + 2.6, y: 2.6, yaw: 0, dist: 15, pitch: .3 }); spot(S.x - 6, S.z + 6); const l = m.prop(lamp, P.x, 2.6, P.z, { s: 1.15 }); await Promise.all([l.move(S.x - 2.5, 0, S.z + 2.6, 800, 3), K.goTo(m, S.x - 4.6, S.z + 5.4)]); P.yaw = 2.2;
        G.sfx('star'); lit(l.g); const big = halo(l.x, 1.5, l.z + .2, .1, '#ffce6b', .8, C.scene, true); soft(m.tween(900, u => big.scale.setScalar(11 * u)));
        // đèn cả phố sáng theo, gần trước xa sau
        const near = (a, b) => hyp(a.x - S.x, a.z - S.z) - hyp(b.x - S.x, b.z - S.z), at = (b, l2) => l2.map(([x, y, z, s, c]) => ({ x: b.x + x, y, z: b.z + z, s, c }));
        const all = (C.W.marks || []).filter(a => a.x > Q.x - 42 && a.z < S.z + 60).map(a => ({ x: a.x, y: a.y, z: a.z + (a.kind === 'win' ? .3 : 0), s: a.kind === 'win' ? 3.4 : 5 }))
          .concat(at(S, [[-15.4, 3.7, 15.2, 6, '#ffb08a'], [15.4, 3.7, 15.2, 6, '#9fdcff'], [-15.6, 3.7, 5.6, 6, '#d4b4ff'], [15.6, 3.7, -2.2, 6, '#ffe08a'], [0, 8.4, -5.8, 5, '#8fd8ff'], [0, 15.6, -9, 5, '#ffd98a'], [-13.3, 2.3, -7.6, 6, '#8fe0ff']]), at(Q, [[-12.8, 1.9, 10.8, 6], [13.6, 1.9, 9, 6], [8, 4, -7, 9], [.4, 1.6, -3.4, 13, '#ff9f4a']])).sort(near).slice(0, 70);
        const lamps = all.map(a => { const h = halo(a.x, a.y, a.z, a.s, a.c, .8, C.scene, false, a.y < 2.4); h.u.on = 0; return h; }), t0 = C.now; K.tick(m, now => lamps.forEach((h, i) => { h.u.on = Math.max(0, Math.min(1, (now - t0 - i * .06) * 3)); }));
        sao.shy = 0; sao.joy = 1; chord([523, 659, 784, 1047, 1319], 150); await Promise.all([fly(S.x + 1.9, 1.3, S.z + 3.4, 900, 1.4), m.say(T.lit)]); sao.joy = .4;
      } });

      // ================= 2. lái tên lửa, em sao dẫn đường =================
      m.at = 'camp';       C.freeze(true); m.shot({ x: S.x, z: S.z + 4, y: 2.6, yaw: 0, dist: 15, pitch: .32 }); bear.anim = 'idle'; bear.sleep(true); mist2.on = true; fluff.g.visible = true; G.sfx('pop'); soft(K.puff(m, bear.x, 1, bear.z + 1, [WHITE, '#dfe4ff'])); await m.tween(900, u => { bear.y = 1.15 * u; });
      const dest = { x: Q.x + 3, z: Q.z + 9.5 }, tail = { x: bear.x, z: bear.z, on: true };
      K.tick(m, now => { if (!tail.on || !P.car) return; const bx = P.x - sin(P.yaw) * 6.2, bz = P.z - cos(P.yaw) * 6.2, d = hyp(bx - bear.x, bz - bear.z), k = Math.min(1, d > 14 ? 1 : .07); bear.x += (bx - bear.x) * k; bear.z += (bz - bear.z) * k; bear.y = 1.5 + sin(now * 1.9) * .35; bear.yaw = sin(now * .8) * .25; });
      await m.say(T.ride); pal.spot = null; m.shot(null); K.free(); await m.ride(C.cars.tenlua ? 'tenlua' : 'buggy', { say: T.fly });
      sao.y = 3; sao.joy = 0; const lead = K.lead(m, sao, dest, { v: 10, road: true, far: 13, each: () => { sao.yaw = 0; } }), road = S.z + 24, gates = [[S.x - 13, .75], [Q.x + 13, .75]].map(([x, ry]) => { const r = m.prop(hoop, x, 0, road, { ry, shadow: false }); lit(r.g); halo(0, 3.1, 0, 10, '#ffd98a', .4, r.g); K.tick(m, now => { r.g.children[0].scale.setScalar(1 + sin(now * 4 + x) * .025); }); return r; });
      for (const [i, r] of gates.entries()) { await m.go({ x: r.x, z: r.z }, { r: 4.2, icon: '⭐' }); chord([[784, 988, 1175], [988, 1175, 1568]][i], 110); soft(K.puff(m, r.x, 3, r.z, [GOLD, WHITE, '#9fe3ff'], 11)); soft(m.tween(900, u => { r.g.rotation.y = .75 + u * PI * 2; r.g.position.y = .14 + u * u * 16; }).then(() => r.remove())); }
      await m.go({ x: Q.x, z: Q.z + 13 }, { icon: '🏕️' });
      C.freeze(true); tail.on = false; const car = P.car; m.unride(); if (car) { const a = car.x, b = car.z, w = car.yaw; soft(m.tween(900, u => { car.x = a + (Q.x + 15 - a) * u; car.z = b + (Q.z + 21 - b) * u; car.yaw = w + (-PI / 2 - w) * u; car.g.position.set(car.x, .14 + sin(u * PI) * 1.8, car.z); car.g.rotation.y = car.yaw; })); }

      // ================= 3. mẹ trăng, năm bậc sao =================
      const M = { x: Q.x + 2.6, y: 12.9, z: Q.z - 11, r: 3.9 }, luna = m.prop(mom, M.x, -8, M.z, { shadow: false, s: M.r }); lit(luna.g); const mh = halo(0, 0, -.5, 5.6, '#ffe9a8', .6, luna.g); let rock = 0; K.tick(m, now => { luna.g.rotation.z = sin(now * (rock ? 2.4 : .9)) * (rock ? .1 : .035); });
      const wide = () => m.shot({ x: Q.x + .6, z: Q.z + 1, y: 7.6, yaw: 0, dist: 25, pitch: .08 }), W = [0, 1, 2, 3, 4].map(i => ({ x: Q.x - 7.2 + i * 1.75, y: 1.1 + i * 1.8, z: Q.z + 2.6 - i * 1.9 }));
      wide(); lead.on = false; bear.yaw = 0; bear.sleep(false); bear.anim = 'wave'; soft(Promise.all([bear.to(Q.x + 7.6, .95, Q.z + 1.6, 1500, 1), fly(Q.x - 2.6, 1.7, Q.z + 5.6, 1300, 1)])); spot(Q.x - 7.4, Q.z + 7); await K.goTo(m, Q.x - 5, Q.z + 6.6); P.yaw = 2.7;
      chord([392, 494, 587, 784], 300, 1, 'sine', .22); sao.joy = 1; await Promise.all([m.tween(2200, u => { luna.g.position.y = -8 + (M.y + 8) * u; }), m.nap(1200).then(() => m.say(T.mom))]); await Promise.all([m.nap(500), bear.to(Q.x + 9.6, .95, Q.z - 1.4, 900, .5), m.tween(900, u => { sao.s = .82 - .24 * u; }), fly(Q.x + 9.6, 5, Q.z - 2.2, 900, 1)]); bear.anim = 'idle'; sao.joy = 0;          // em sao ngồi trên mũ Gấu, xa mấy ngôi sao phải nhặt
      await m.count({ key: 'stars-5', label: 'Find five stars', n: 5, spread: 7, item: { icon: '⭐', glow: true, build: p => { K.star(p, 0, 1.15, 0, .95, GOLD, { top: '#fff0a0' }); } }, ask: a => m.say(a ? E.star : [T.stair, E.star]), tick: n => K.note([523, 587, 659, 784, 880, 988, 1047][n - 1] || 1047, .5, 'sine', .3), explain: g => stars(g), after: async () => {
        await m.say(stars(5)); clear(); C.freeze(true); wide(); spot(Q.x - 9.4, Q.z + 6.4); await K.goTo(m, Q.x - 7.4, Q.z + 5.6); P.yaw = PI * .85;
        const rungs = []; for (let i = 0; i < 5; i++) { const r = m.prop(p => step(p, 1.55), P.x, 3, P.z, { shadow: false, s: .4 }); lit(r.g); halo(0, 0, -.4, 5, '#ffe28a', .42, r.g); rungs.push(r); soft(m.tween(420, u => { r.g.scale.setScalar(.4 + .6 * u); r.g.rotation.x = -.95 * u; r.g.rotation.z = u * 2 * PI; })); await r.move(W[i].x, W[i].y, W[i].z, 420, 1.6); K.note([523, 587, 659, 784, 880][i], .6, 'sine', .3); }
        bear.anim = 'wave'; await Promise.all([m.say(T.climb), m.tween(900, u => { sao.s = .58 + .24 * u; }), fly(W[0].x + .9, W[0].y + .5, W[0].z + .3, 900, 1)]);
        // hai chị em nhảy từng bậc: đồ rê mi son la
        Object.assign(H, { on: true, x: P.x, y: 0, z: P.z }); me.setMood('happy'); for (let i = 0; i < 5; i++) { const a = { ...H }, b = W[i], n = W[i + 1] || { x: M.x - 1.2, y: M.y - 3, z: M.z + 1.6 }; P.yaw = PI * .7; await Promise.all([m.tween(560, u => { H.x = a.x + (b.x - a.x) * u; H.y = a.y + (b.y + .22 - a.y) * u + sin(u * PI) * 1.1; H.z = a.z + (b.z - a.z) * u; }), fly(n.x + (i < 4 ? .9 : 0), n.y + .5, n.z + .3, 600, .9)]); K.note([523, 587, 659, 784, 880][i], .5, 'triangle', .3); G.sfx('pop'); soft(m.tween(300, u => { rungs[i].g.position.y = .14 + b.y - sin(u * PI) * .35; })); await m.nap(160); }
        // về tới lòng mẹ
        m.shot({ x: M.x - 1.6, z: M.z + 3, y: M.y - .3, yaw: 0, dist: 17.5, pitch: .05 }); me.setMood('cheer'); P.anim = 'cheer'; chord([659, 784, 988, 1319, 1568], 140); await fly(M.x + .75, M.y - 2.25, M.z + .9, 1000, 1.6); rock = 1; sao.joy = .3; P.yaw = .7; sao.h.u.a = .35;
        const love = [0, 1, 2, 3, 4].map(i => { const r = m.prop(p => heart(p, .8, [PINK, '#ff5c80', GOLD, '#9fe3ff', '#c9a6ff'][i]), M.x, M.y, M.z, { shadow: false }); lit(r.g); return r; }), t0 = C.now, off = K.tick(m, now => love.forEach((r, i) => { const u = ((now - t0) * .28 + i / 5) % 1; r.g.position.set(M.x + 1.5 + sin(i * 2.1 + now) * 1.2, M.y - .6 + u * 5.4, M.z + 1.5); r.g.scale.setScalar(.01 + sin(u * PI)); }));
        await m.say(T.hug); await K.sao(m, T.thanks); P.anim = 'wave'; await m.say(E.night); sao.up.visible = false; sao.nap.visible = true; sao.joy = 0; off(); love.forEach(r => r.remove()); P.anim = 'idle';
        // bé trôi xuống theo ánh trăng, năm bậc sao bay lên quây quanh mẹ
        wide(); { const a = { ...H }; soft(Promise.all(rungs.map((r, i) => { const e = -.5 + i * .62; return m.nap(i * 120).then(() => r.move(M.x + cos(e) * 7.4, M.y + sin(e) * 5.2 - .4, M.z - 1, 1500, 1)).then(() => { const y = r.g.position.y; K.tick(m, now => { if (luna.gone) return; r.g.position.y = y + sin(now * 1.6 + i) * .25; }); }); }))); soft(m.tween(1500, u => rungs.forEach(r => { r.g.rotation.x = -.95 * (1 - u); r.g.scale.setScalar(1 - .35 * u); }))); chord([1047, 880, 784, 659, 587, 523], 220, .6); await m.tween(1900, u => { H.x = a.x + (Q.x + 2 - a.x) * u; H.y = a.y * (1 - u); H.z = a.z + (Q.z + 6 - a.z) * u; }); }
        P.x = Q.x + 2; P.z = Q.z + 6; wake(); m.sky5 = rungs;
      } });

      // ================= 4. đắp chăn cho Gấu =================
      C.freeze(true); const B = { x: Q.x + 8, z: Q.z - 1 }, cam = { x: B.x - 2.2, z: B.z + .4, y: 1.8, yaw: 0, dist: 15, pitch: .52 }; bear.sleep(false); m.shot({ ...cam, z: B.z + 2 }); spot(Q.x + 1.4, Q.z + 4.4); await K.goTo(m, Q.x + 3.6, Q.z + 4); P.yaw = 1.9;
      await bear.to(B.x, .95, B.z, 700, .5); bear.anim = 'talk'; bear.yaw = -.4; await m.say(T.cold, 'gau'); bear.anim = 'idle'; bear.yaw = 0; bear.sleep(true); G.sfx('pop'); const LK = .66, FI = PI / 2 * (1 - LK), prop4 = m.prop(p => { p.at(0, -.55, -.5, 0, cloud, .8); }, B.x, .2, B.z - 3.1, { shadow: false }), pil = m.prop(K.pillow, B.x, -2, B.z - 3, { shadow: false, s: 1.15 }); pil.g.rotation.x = FI + .1; soft(prop4.move(B.x, 1.5, B.z - 3.1, 700)); soft(pil.move(B.x, 1.6, B.z - 2.8, 700)); await bear.lie(LK, 800);
      const quilt = [], at = [1.28, .8, .3], lay = (r, d, ms, up) => r.move(B.x, 1.02 + d * sin(FI), B.z - d * cos(FI), ms, up);   // chăn nằm theo lưng Gấu, d: cách chân bao xa
      const drop = async (i, d, c) => { const r = m.prop(cover(...COL[c]), P.x, 2.6, P.z, { shadow: false, s: .98 + i * .02 }); quilt.push(r); G.sfx('pop'); r.g.rotation.x = FI; await lay(r, d, 750, 3); return r; };
      const low = [[-7.4, 3.4], [-3.2, 6.8], [2.4, 7.4], [6.6, 5]].map(([x, z]) => ({ x: Q.x + x, z: Q.z + z }));
      await m.collect({ key: 'blankets', label: 'Find the blankets', spots: low, shot: { x: Q.x + 1, z: Q.z + 4.4, y: 1.6, yaw: 0, dist: 23, pitch: .62 }, items: [0, 1, 2].map(i => ({ ...K.opt('blanket4', true), c: i, build: fold(...COL[i]) })).concat(K.opt(K.pick(['banana', 'shoe']))), ask: E.blan, explain: K.name, found: async o => {
        const hide = v => C.W.pads.forEach(s => { if (!s.off) s.pad.g.visible = v; }); hide(false);
        const i = quilt.length, back = { x: Q.x + 1, z: Q.z + 4.4, y: 1.6, yaw: 0, dist: 23, pitch: .62 }; await m.say(K.things.blanket4.t); m.shot(cam);
        if (i === 0) { const r = await drop(0, 2.75, o.c), t0 = C.now, off = K.tick(m, now => { r.g.rotation.z = sin((now - t0) * 9) * .06; r.g.scale.y = 1 + Math.abs(sin((now - t0) * 4)) * .16; }); await m.say(T.face); off(); r.g.rotation.z = 0; r.g.scale.y = 1; await lay(r, at[0], 500, .5); }
        else if (i === 1) { const J = bear.v.J, off = K.tick(m, now => { J.legL.rotation.z = sin(now * 13) * .3; J.legR.rotation.z = -sin(now * 13) * .3; }); await m.say(T.feet); off(); J.legL.rotation.z = J.legR.rotation.z = 0; await drop(1, at[1], o.c); }
        else await drop(2, at[2], o.c);
        hide(true); m.shot(back);
      } });

      // ================= 5. cả phố ngủ =================
      C.freeze(true); const bedy = m.prop(cloud, Q.x + 3.4, .5, Q.z - .6, { shadow: false, s: 1.15 }); bedy.g.scale.z = 1.35; m.shot({ x: Q.x + 5, z: Q.z + .4, y: 2.2, yaw: 0, dist: 15.5, pitch: .5 }); pal.spot = null; await K.goTo(m, Q.x + 2.6, Q.z + 3.4); G.sfx('pop'); Object.assign(H, { on: true, lie: true, x: Q.x + 2.4, y: 1.35, z: Q.z + .8 }); pal.a && pal.a.setMood('sleepy'); me.setMood('sleepy'); hats.forEach(g => { g.visible = false; }); C.unshadow(bear.g);
      const lull = [392, 330, 392, 330, 440, 392, 330, 294], sing = setInterval(() => { const f = lull.shift(); if (f) K.note(f, .8, 'sine', .16); else clearInterval(sing); }, 520); m.clean(() => clearInterval(sing)); const hush = K.tick(m, now => { quilt.forEach((r, i) => { r.g.scale.y = 1 + sin(now * 1.8 - i * .3) * .05; }); });
      await m.say(T.warm); m.shot({ x: M.x - 1, z: M.z + 8, y: M.y - 3.2, yaw: 0, dist: 23, pitch: .04 });
      const shoot = m.prop(p => { K.star(p, 0, 0, 0, .7, WHITE); for (let i = 1; i < 9; i++) p.ball(-i * .55, i * .3, 0, .3 - i * .03, i % 2 ? '#ffe9a8' : WHITE, { seg: 6 }); }, M.x - 17, M.y + 7, M.z - 4, { shadow: false }); lit(shoot.g); await m.nap(300); chord([1568, 1319, 1047], 120, .4); await shoot.move(M.x + 20, M.y - 6, M.z - 4, 1500); shoot.remove();
      // trăng và em sao đi ngủ, trời hửng
      const y0 = M.y; luna.gone = true; const down = m.tween(2600, u => { luna.g.position.y = y0 + .14 + u * 13; luna.g.scale.setScalar(M.r * (1 - u * .6)); mh.u.on = 1 - u; sao.y = y0 - 2.25 + u * 15; sao.s = .82 * (1 - u * .6); (m.sky5 || []).forEach((r, i) => r.g.position.y += u * .25); }); await Promise.all([down, sky(DAWN, 3000)]); luna.g.visible = sao.g.visible = false; (m.sky5 || []).forEach(r => r.remove()); C.unshadow(sao.g);

      // ================= 6. LẦN NÀY GẤU DẬY TRƯỚC =================
      hush(); mist2.on = false; fluff.g.scale.set(1.15, 1, 2); quilt.forEach((r, i) => { r.g.scale.y = .55; r.g.position.y = .95; r.g.position.x += (i - 1) * .3; r.g.rotation.y = (i - 1) * .16; });
      bear.k = 0; bear.sleep(false); Object.assign(bear, { x: Q.x + 6.6, y: 0, z: Q.z + 4.2, yaw: -.5 }); C.shadow(bear.g, 1.3); bear.g.visible = true; const ck = m.prop(K.things.clock.b, Q.x + 8.8, 0, Q.z + 4.6, { s: 1.05 }), D = { x: Q.x + 4.6, z: Q.z + 2.2, y: 2.4, yaw: 0, dist: 16, pitch: .42 };
      const fox = C.who('ncamp'), uncle = C.who('nspace'); if (uncle) { m.clean(() => { Object.assign(uncle, uncle.home); }); uncle.x = Q.x - 15; uncle.z = Q.z + 19; soft(m.npcTo('nspace', Q.x - 6.4, Q.z + 3.4, 6)); }
      const ringing = () => { const t0 = C.now, off = K.tick(m, now => { ck.g.rotation.z = sin(now * 42) * .14; ck.g.position.y = .14 + Math.abs(sin((now - t0) * 15)) * .55; }); for (let i = 0; i < 7; i++) setTimeout(() => K.note(i % 2 ? 1320 : 1180, .16, 'square', .1), i * 170); return () => { off(); ck.g.rotation.z = 0; ck.g.position.y = .14; }; };
      m.shot(D); await m.nap(900); bear.anim = 'cheer'; let quiet = ringing(); await m.say(T.ring); me.setMood('wow'); await m.nap(250); bear.anim = 'wave'; await m.say(T.first, 'gau'); quiet(); G.sfx('star');
      { const a = { ...H }; H.lie = false; me.root.rotation.x = 0; if (pal.a) pal.a.root.rotation.x = 0; pal.x = Q.x + .6; pal.z = Q.z + 4.6; spot(Q.x + .6, Q.z + 4.6); P.yaw = 1; await m.tween(700, u => { H.x = a.x + (Q.x + 3 - a.x) * u; H.y = a.y * (1 - u) + sin(u * PI) * 1.4; H.z = a.z + (Q.z + 4.4 - a.z) * u; }); P.x = Q.x + 3; P.z = Q.z + 4.4; wake(); P.yaw = PI / 2; } bear.yaw = -.9; bear.anim = 'talk'; await m.say(E.hi, 'gau'); bear.anim = 'idle'; await m.play('wave', 900);
      soft(Promise.all([bear.to(Q.x + 9, 0, Q.z + 1.8, 800, 1), ck.move(Q.x + 11, 0, Q.z + 2.4, 800, 1), bedy.move(Q.x + 3.4, -4, Q.z - .6, 900)])); bear.yaw = -.3;
      let big = null; await m.choose({ key: 'sun', label: 'Find the sun', options: [K.opt('sun4', true), K.opt('moon4')].map(o => ({ ...o, glow: true })), ask: a => m.say(a ? E.sun : [T.call, E.sun]), explain: K.name, after: async () => {
        await m.say(K.things.sun4.t); clear(); C.freeze(true); m.shot({ x: Q.x + 1.2, z: Q.z + 2, y: 6.6, yaw: 0, dist: 25, pitch: .13 }); spot(Q.x - 2.4, Q.z + 5.6); await K.goTo(m, Q.x + .6, Q.z + 5.4); P.yaw = PI;
        big = m.prop(p => p.at(0, -1.25, 0, 0, sun), P.x, 3.4, P.z, { shadow: false }); lit(big.g); const ray = halo(0, 0, -.6, 6, '#ffe39a', 1.6, big.g); chord([392, 494, 587, 784, 988, 1175], 260, .8, 'triangle', .22);
        await Promise.all([big.move(Q.x + 2.6, 12.4, Q.z - 13, 2400, 2), m.tween(2400, u => big.g.scale.setScalar(1 + u * 2.7)), sky(DAY, 2600)]); K.tick(m, now => { big.g.rotation.z = sin(now * .9) * .12; big.g.position.y = 12.54 + sin(now * 1.4) * .25; }); void ray;
        quiet = ringing(); bear.anim = 'cheer'; for (const n of [fox, uncle]) if (n) n.anim = 'cheer'; P.anim = pal.anim = 'cheer'; G.sfx('win'); soft(K.puff(m, Q.x, 4, Q.z + 4, [GOLD, WHITE, PINK, '#9fe3ff'], 12)); await m.say(T.day); quiet(); P.anim = 'idle'; pal.anim = null;
      } });

      // em sao ló ra sau đám mây trên trời, thả quà xuống cho Bean
      C.freeze(true); m.shot({ x: Q.x + .4, z: Q.z + 2.6, y: 6.3, yaw: 0, dist: 22, pitch: .14 }); spot(Q.x - 4.6, Q.z + 6.2); bear.anim = 'idle'; await Promise.all([K.goTo(m, Q.x - .8, Q.z + 6), bear.to(Q.x + 4, 0, Q.z + 4.4, 900, 1)]); P.yaw = 0; bear.yaw = -.5;
      const sky2 = m.prop(cloud, Q.x - 6.4, 9.6, Q.z - 2, { shadow: false, s: 1.15 }); lit(sky2.g); sao.up.visible = true; sao.nap.visible = false; Object.assign(sao, { x: Q.x - 6.4, y: 8.4, z: Q.z - 2.4, s: .95, joy: 0 }); sao.g.visible = true; chord([1047, 1319, 1568], 130, .5); await fly(Q.x - 6.4, 10.2, Q.z - 2.4, 800); sao.joy = .6;
      const gift = m.prop(night, sao.x + .6, 9.4, sao.z + 1, { shadow: false }); lit(gift.g); soft(m.tween(1700, u => { gift.g.rotation.z = sin(u * PI * 4) * .2 * (1 - u); })); await Promise.all([gift.move(P.x, 2.6, P.z, 1700, 1), m.say(T.gift)]); gift.remove(); m.carry({ build: night }); if (P.held) lit(P.held); G.sfx('star'); bear.anim = 'cheer'; await Promise.all([K.puff(m, P.x, 4, P.z + .4), m.play('cheer', 1200)]);
      // chiếc đèn ngủ ở lại khu cắm trại, tối nào cũng sáng
      K.leave('densao', Q.x + 12.4, Q.z - .6, night);
    },
    lines: () => [...Object.values(T), ...Object.values(E), ...[1, 2, 3, 4, 5, 6, 7].map(stars), ...['lamp4', 'banana', 'shoe', 'blanket4', 'sun4', 'moon4'].map(k => K.things[k].t)] });
})();


// Nhiệm vụ "Chiếc mũ bị nấc cụt" (ghepam): mũ ảo thuật nấc nên từ nào cũng đứt thành ba âm. Bum làm nhà ảo thuật, ghép âm lại, đồ vật nhảy ra sân khấu.
// Mức 1 nghe âm chọn hình khác hẳn; mức 2 các từ chỉ khác một âm; mức 3 nghe ngược, tự đọc chữ, đổi hai âm.
(function () {
  const C = G.CITY, EN = C.EN, PI = Math.PI, INK = '#2b2140', any = (a, n) => G.shuffle([...a]).slice(0, n), one = a => any(a, 1)[0];
  const SND = { a: 'aa', b: 'buh', c: 'kuh', d: 'duh', e: 'eh', f: 'ffff', g: 'guh', h: 'huh', i: 'ih', m: 'mmm', n: 'nnn', o: 'aw', p: 'puh', r: 'rrr', s: 'ssss', t: 'tuh', u: 'uh', x: 'ks' }, S = l => EN(SND[l]);

  // ---------- hình khối của từng từ, mặt quay về phía máy quay (+z), cao chừng 1.8
  const eyes = (p, y, z, d = .2, r = .09) => { for (const s of [-1, 1]) { p.ball(s * d, y, z, r, INK, { seg: 7 }); p.ball(s * d + .03, y + .04, z + r * .75, r * .35, '#ffffff', { seg: 5, flat: 1 }); } };
  const pet = (p, c, o = {}) => {
    for (const x of [-.3, .3]) for (const z of [-.45, .3]) p.cyl(x, 0, z, .15, .5, o.leg || c, { seg: 7 });
    p.ball(0, .75, -.1, .55, c, { sz: 1.25 }); p.ball(0, 1.4, .4, .55, c); p.ball(0, 1.25, .82, .24, o.muz || '#fff3df', { sz: .7, sy: .75, seg: 9 }); p.ball(0, 1.34, 1, .08, o.nose || INK, { seg: 6 }); eyes(p, 1.5, .87);
  };
  const tri = (p, c, h = .5) => { for (const s of [-1, 1]) { p.cone(s * .33, 1.75, .35, .2, h, c, { seg: 5, rz: -s * .2 }); p.cone(s * .33, 1.77, .42, .11, h * .7, '#ff9fb8', { seg: 5, rz: -s * .2 }); } };
  const mug = (p, c) => { p.cyl(0, .1, 0, .62, 1.1, c, { r2: .75 }); p.cyl(0, 1.16, 0, .64, .06, '#7a4a2b', { flat: 1 }); p.ring(.85, .7, 0, .34, .1, c, { seg: 12 }); };
  const wheels = (p, x, z) => { for (const a of [-x, x]) p.cyl(a, .32, z, .32, .2, INK, { rx: PI / 2, seg: 12 }); };
  const W = {
    cat: ['🐱', p => { pet(p, '#ffb04d', { nose: '#ff6f8a' }); tri(p, '#ffb04d'); for (const s of [-1, 1]) for (const k of [0, 1]) p.box(s * .42, 1.2 + k * .1, .85, .4, .025, .025, INK); p.ball(.15, 1.1, -.85, .12, '#ffb04d', { sy: 4, seg: 7 }); }],
    dog: ['🐶', p => { pet(p, '#c98a4b'); for (const s of [-1, 1]) p.ball(s * .55, 1.35, .35, .2, '#7a4a2b', { sy: 2, seg: 8 }); p.box(0, 1, .95, .16, .2, .06, '#ff6f8a'); p.ball(0, 1.05, -.8, .1, '#7a4a2b', { sy: 3, seg: 6 }); }],
    pig: ['🐷', p => { pet(p, '#ffa9bd', { muz: '#ff86a2', nose: '#ff86a2' }); tri(p, '#ff8fab', .3); for (const s of [-1, 1]) p.ball(s * .08, 1.26, 1, .04, '#a8434f', { seg: 5 }); p.ring(0, .9, -.8, .13, .05, '#ff86a2', { seg: 8 }); }],
    fox: ['🦊', p => { pet(p, '#ff7f2e', { muz: '#ffffff', leg: '#5b3322' }); tri(p, '#ff7f2e', .65); p.ball(.3, 1, -1, .28, '#ff7f2e', { sy: 1.9, seg: 9 }); p.ball(.36, 1.45, -1.04, .2, '#ffffff', { seg: 8 }); }],
    rat: ['🐀', p => { pet(p, '#a9a4b8', { nose: '#ff6f8a', muz: '#d9d5e2' }); for (const s of [-1, 1]) { p.ball(s * .45, 1.8, .3, .3, '#a9a4b8', { sz: .35, seg: 10 }); p.ball(s * .45, 1.8, .38, .2, '#ff9fb8', { sz: .3, seg: 8 }); } for (let i = 0; i < 5; i++) p.ball(.1 * i, .6 + i * .12, -.8 - i * .14, .07, '#ff9fb8', { seg: 5, sz: 1.6 }); }],
    hen: ['🐔', p => { for (const s of [-1, 1]) p.cyl(s * .2, 0, 0, .06, .5, '#ff9a2e', { seg: 5 }); p.ball(0, .85, 0, .62, '#ffffff', { sz: 1.2 }); p.ball(0, 1.6, .4, .38, '#ffffff'); p.cone(0, 1.55, .72, .13, .35, '#ff9a2e', { seg: 6, rx: PI / 2 }); eyes(p, 1.68, .72, .16, .07); for (let i = 0; i < 3; i++) p.ball(0, 2 - Math.abs(i - 1) * .06, .22 + i * .18, .13, '#e8323f', { seg: 6 }); p.ball(0, 1.34, .72, .1, '#e8323f', { seg: 6, sy: 1.4 }); for (const s of [-1, 1]) p.ball(s * .55, .9, -.05, .3, '#f0e6d6', { sz: 1.4, seg: 8 }); p.ball(0, 1.2, -.75, .28, '#f0e6d6', { sy: 1.5, seg: 7 }); }],
    bug: ['🐞', p => { p.ball(0, .55, 0, .85, '#e8323f', { sy: .8 }); p.box(0, 1.16, .05, .06, .08, 1, INK); for (const [x, y, z] of [[.4, 1, .45], [-.4, 1, .45], [.6, .8, -.1], [-.6, .8, -.1], [.32, 1.08, -.2], [-.32, 1.08, -.2]]) p.ball(x, y, z, .15, INK, { seg: 7 }); p.ball(0, .65, .8, .4, INK); for (const s of [-1, 1]) { p.ball(s * .17, .78, 1.12, .11, '#ffffff', { seg: 7 }); p.ball(s * .17, .78, 1.21, .05, INK, { seg: 5 }); p.cyl(s * .15, .95, .9, .03, .5, INK, { seg: 5, rz: -s * .4 }); p.ball(s * .35, 1.42, .9, .08, INK, { seg: 5 }); } }],
    bat: ['🦇', p => { p.ball(0, 1.05, 0, .42, '#7a5cc0', { sy: 1.2 }); p.ball(0, 1.6, .15, .4, '#8a6be0'); for (const s of [-1, 1]) { p.cone(s * .24, 1.85, .1, .15, .4, '#8a6be0', { seg: 5 }); for (let i = 0; i < 3; i++) p.cone(s * (.55 + i * .38), 1.55 - i * .1, -.05, .3, .85, '#5d43a0', { seg: 4, rx: PI, rz: s * .25 }); p.box(s * .85, 1.45, -.05, 1.1, .12, .1, '#5d43a0'); p.cone(s * .1, 1.42, .5, .04, .12, '#ffffff', { seg: 4, rx: PI }); } eyes(p, 1.66, .5, .16); }],
    sun: ['☀️', p => { p.ball(0, 1.05, 0, .62, '#ffd23f'); for (let i = 0; i < 10; i++) { const a = i * PI / 5; p.cone(Math.sin(a) * .72, 1.05 + Math.cos(a) * .72, 0, .16, .4, '#ff9f2e', { seg: 5, rz: -a }); } eyes(p, 1.15, .56, .2); p.ball(0, .9, .57, .13, '#e8604c', { seg: 8, sy: .6, sz: .4 }); }],
    bus: ['🚌', p => { p.soft(0, .3, 0, 2.3, 1.35, 1, '#ffc52e', { b: .18 }); for (let i = 0; i < 4; i++) p.box(-.8 + i * .53, .95, .49, .42, .45, .06, '#bfeaff'); p.box(0, .62, .5, 2.2, .1, .05, '#e8604c'); wheels(p, .65, .42); }],
    cup: ['☕', p => mug(p, '#4db8f0')],
    bed: ['🛏️', p => { p.box(0, .3, 0, 2.2, .3, 1.2, '#a8683c'); p.soft(0, .55, 0, 2.1, .35, 1.15, '#ffffff', { b: .12 }); p.soft(.35, .62, 0, 1.4, .36, 1.2, '#6cb8ff', { b: .12 }); p.soft(-.75, .85, 0, .5, .25, .8, '#ffe08a', { b: .1 }); p.box(-1.1, 0, 0, .15, 1.4, 1.25, '#8a5a34'); p.box(1.1, 0, 0, .15, .9, 1.25, '#8a5a34'); }],
    box: ['📦', p => { p.box(0, .05, 0, 1.4, 1.2, 1.2, '#d9a066'); p.box(0, .06, 0, .28, 1.21, 1.22, '#f5dcae'); for (const s of [-1, 1]) p.box(s * .85, 1.2, 0, .7, .08, 1.2, '#c98a4b', { rz: s * .5 }); }],
    map: ['🗺️', p => { for (let i = 0; i < 3; i++) p.box(-.72 + i * .72, .2, 0, .74, 1.4, .06, ['#ffe9b8', '#fff6dc', '#ffe9b8'][i], { ry: (i - 1) * .3 || .1 }); p.ball(-.7, 1.1, .1, .28, '#7ed957', { sz: .2 }); p.ball(.1, .6, .06, .3, '#5fc9f3', { sz: .2 }); for (let i = 0; i < 4; i++) p.ball(-.4 + i * .28, .85 + (i % 2) * .12, .1, .05, '#e8323f', { seg: 5 }); p.box(.72, 1.05, .1, .3, .08, .04, '#e8323f', { rz: .8 }); p.box(.72, 1.05, .1, .3, .08, .04, '#e8323f', { rz: -.8 }); }],
    hat: ['👒', p => { p.cyl(0, .3, 0, 1.1, .1, '#ffe08a', { seg: 20 }); p.ball(0, .4, 0, .65, '#ffd766', { sy: .95 }); p.cyl(0, .4, 0, .68, .2, '#ff6f9f', { seg: 18 }); p.ball(.45, .55, .5, .17, '#ff6f9f', { seg: 7 }); p.ball(.45, .55, .62, .08, '#ffffff', { seg: 6 }); }],
    cap: ['🧢', p => { p.ball(0, .5, -.1, .75, '#3f8fff', { sy: .9 }); p.cyl(0, .42, .55, .68, .1, '#2f6fd8', { seg: 16 }); p.ball(0, 1.2, -.1, .1, '#ffffff', { seg: 6 }); p.ball(0, .85, .55, .17, '#ffd23f', { seg: 7, sz: .4 }); }],
    can: ['🥫', p => { p.cyl(0, .1, 0, .58, 1.4, '#e8323f', { seg: 18 }); for (const y of [.05, 1.45]) p.cyl(0, y, 0, .61, .12, '#cfd6e2', { seg: 18 }); p.cyl(0, .5, 0, .595, .55, '#fff3df', { seg: 18 }); p.ball(0, .78, .58, .2, '#ff7a3c', { sz: .3, seg: 8 }); }],
    pen: ['🖊️', p => { p.cyl(-.45, .3, 0, .17, 1.5, '#3f6fd8', { seg: 10, rz: -.5 }); p.cone(-.45, .32, 0, .17, .35, '#e8edf5', { seg: 10, rz: PI - .5 }); p.cyl(.27, 1.6, 0, .18, .35, INK, { seg: 10, rz: -.5 }); p.box(.05, .95, .18, .08, .7, .07, '#ffd23f', { rz: -.5 }); }],
    pin: ['📌', p => { p.cyl(0, .02, 0, .04, .8, '#aab3c2', { seg: 6 }); p.cyl(0, .75, 0, .5, .14, '#e8323f', { seg: 16 }); p.cyl(0, .85, 0, .24, .55, '#ff5d5d', { seg: 12 }); p.cyl(0, 1.35, 0, .36, .16, '#e8323f', { seg: 14 }); }],
    pan: [`<svg viewBox="0 0 100 100"><path d="M58 50L92 26" stroke="${INK}" stroke-width="17" stroke-linecap="round"/><path d="M60 49L91 27" stroke="#e8604c" stroke-width="9" stroke-linecap="round"/><path d="M4 52Q6 84 36 84T68 52Z" fill="#4b5d78" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><ellipse cx="36" cy="52" rx="32" ry="13" fill="#6f829e" stroke="${INK}" stroke-width="5"/><ellipse cx="36" cy="54" rx="22" ry="7" fill="#93a5bf"/></svg>`, p => { p.cyl(-.25, .7, 0, .85, .2, '#4b5d78', { seg: 20, rx: .9 }); p.cyl(-.25, .82, .1, .7, .1, '#8fa0b8', { seg: 20, rx: .9, flat: 1 }); p.box(.95, .65, 0, 1.1, .16, .2, '#e8604c'); }],
    bag: ['👜', p => { p.soft(0, .1, 0, 1.5, 1.1, .7, '#c2558f', { b: .2 }); p.ring(0, 1.2, 0, .42, .07, '#8f3767', { seg: 14 }); p.box(0, .75, .36, 1.4, .1, .05, '#8f3767'); p.ball(0, .75, .4, .12, '#ffd23f', { seg: 7 }); }],
    ten: ['🔟', p => p.sign(0, .2, 0, '10', { w: 1.8, h: 1.4, bg: '#3f8fff', fg: '#ffffff', frame: '#ffd23f' })],
  };
  const KEYS = Object.keys(W), pic = w => (W[w][0][0] === '<' ? W[w][0] : `<span style="font-size:96px;line-height:1.1">${W[w][0]}</span>`), small = w => (W[w][0][0] === '<' ? W[w][0] : `<span style="font-size:70px">${W[w][0]}</span>`), txt = w => `<span style="font-size:84px;letter-spacing:4px">${w}</span>`;

  // ---------- kho câu
  const EASY = ['cat', 'dog', 'pig', 'hen', 'fox', 'sun', 'bus', 'cup', 'bed', 'box', 'map'], far3 = w => { const o = [w]; for (const x of G.shuffle(EASY.slice())) if (o.length < 3 && o.every(y => y[0] !== x[0] && y[1] !== x[1])) o.push(x); return o; };
  const TRIO = [['cat', 'cap', 'can'], ['pen', 'pin', 'pan'], ['bat', 'hat', 'cat'], ['bus', 'bug', 'bag'], ['hen', 'pen', 'ten'], ['cup', 'cap', 'cat'], ['pig', 'pin', 'pan'], ['map', 'cap', 'cup'], ['bag', 'bat', 'bug']];
  const FAM = [['cat', 'hat', 'bat'], ['hen', 'pen', 'ten'], ['bat', 'cat', 'rat'], ['map', 'cap', 'tap']];
  const TWO = [['bug', 'b.g', 'bph', 'gdn'], ['cup', 'c.p', 'cbs', 'pnt'], ['pig', 'p.g', 'pdm', 'gnt'], ['sun', 's.n', 'sbh', 'ntp'], ['bed', 'b.d', 'bmh', 'dgt'], ['map', 'm.p', 'mcs', 'pdt']];
  const REV = [['cat', 'cap', 'bat'], ['bug', 'bag', 'bus'], ['cup', 'cap', 'bus'], ['pig', 'pin', 'pan'], ['map', 'cap', 'hat'], ['hen', 'pen', 'hat']];
  const SWAP = [['cat', 'cup', ['cbh', 'aui', 'tpn']], ['pig', 'pen', ['pbt', 'iea', 'gnt']], ['bus', 'bag', ['bph', 'uai', 'sgt']], ['hat', 'hen', ['hbt', 'aeo', 'tng']], ['map', 'cup', ['mct', 'aui', 'pns']], ['sun', 'pan', ['spb', 'uai', 'ngt']], ['bed', 'bug', ['bmh', 'eua', 'dgt']]];
  const MID = { a: ['cat', 'hat', 'bag', 'map', 'bat'], e: ['bed', 'pen', 'ten'], u: ['bus', 'cup', 'sun'], o: ['dog', 'fox', 'box'], i: ['pig', 'pin'] };
  const WHO = [['bug', 'a', 'm'], ['rat', 'o', 's'], ['bat', 'i', 'n'], ['hen', 'o', 'm']];

  const P = {
    s1: 'Nó nói từ nào cũng đứt thành ba âm.', s2: 'Con làm nhà ảo thuật, ghép âm lại giúp mũ nhé!',
    hear: 'Con nghe mũ nấc nhé.', pick: 'Ghép ba âm lại là hình nào?', near: 'Ba hình này nghe rất giống nhau. Con nghe kỹ nhé.', abra: 'Úm ba la!', out: 'Ghép đúng rồi, nhảy ra rồi kìa!',
    your: 'Hình con chọn là', yourW: 'Chữ con chọn đọc là', dif0: 'Âm đầu của nó là', dif1: 'Âm giữa của nó là', dif2: 'Âm cuối của nó là', but: 'Còn mũ nấc âm', slow: 'Mình ghép thật chậm nhé.', is: 'Ghép lại là',
    get: 'Con đi nhặt đúng những thứ mũ gọi nhé.', not: 'Mũ không gọi bạn này.', calls: 'Mũ đang gọi', more: 'Còn một thứ nữa nhé.',
    boom: 'Ối! Mũ nấc mạnh quá, đồ diễn bay ra ngã tư rồi!', which: 'Con ghép âm, rồi đi tới đúng góc nhé.', crate: 'Mỗi góc có một thùng ghi chữ. Con tự đọc chữ nhé.', back: 'Đúng rồi! Con đội về nhà hát giúp cô nhé.',
    spin: 'Đây là ba cái trống chữ. Con nhảy lên trống là chữ đổi.', spin1: 'Trống đầu đang sai chữ. Con đổi cho đúng từ này nhé.', spin2: 'Trống đầu và trống cuối đang sai. Con đổi cho đúng nhé.', now: 'Trống đang đọc là', turn: 'Con đổi hai chữ để thành từ', b0: 'Trống đầu đang kêu âm', b1: 'Trống giữa đang kêu âm', b2: 'Trống cuối đang kêu âm', needS: 'Mình cần âm',
    card: 'Hai thẻ tên bị rơi. Con mang từng thẻ tới đúng hình nhé.', read: 'Con tự đọc chữ trên đầu, rồi đi tới đúng hình nhé.', cardIs: 'Thẻ của con đọc là', pad: 'Còn hình này là',
    rev: 'Mũ lộn ngược rồi, nên nó nấc ngược!', rev2: 'Âm cuối ra trước, âm đầu ra sau cùng.', revQ: 'Con xếp xuôi lại thì là hình nào?', revW: 'Mũ nấc âm này sau cùng, nên nó là âm đầu.', revR: 'Con đọc xuôi là',
    mid: 'Mũ đói bụng! Nó chỉ ăn những từ có âm giữa là', mid2: 'Con đọc tên từng vật, rồi nhặt ba vật đúng nhé.', midIs: 'Âm giữa của từ này là', midNeed: 'Mình tìm âm giữa là', yum: 'Ngon quá!',
    tick: 'Khoan đã! Trong mũ có ai đang cù mũ kìa!', call1: 'Con đi vào từng chữ theo thứ tự để gọi bạn ấy ra.', call2: 'Con ghép tên bạn ấy theo thứ tự nhé. Có chữ thừa đó.', you: 'Con chọn âm', late: 'Âm này có trong tên, nhưng chưa tới lượt.', extra: 'Âm này không có trong tên bạn ấy.', n0: 'Âm đầu tiên là', n1: 'Âm ở giữa là', n2: 'Âm cuối cùng là',
    found: 'Thì ra bạn này cù mũ từ nãy tới giờ!', well: 'Mũ hết nấc rồi! Mời cả nhà xem buổi diễn!', uh: 'Ơ kìa, bây giờ cô lại bị nấc!', joke: 'Ha ha! Cô Mèo nấc ra tên của mình rồi!',
    end: 'Cám ơn nhà ảo thuật nhí! Con ghép âm hay quá!',
  };

  // mũ ảo thuật: vành rộng, mắt to, miệng chữ o
  const topHat = p => p.part(0, 0, 0, q => {
    q.cyl(0, 0, 0, 1.75, .18, '#5b3fa8', { seg: 24 }); q.cyl(0, .16, 0, 1.05, 1.9, '#6d4cc4', { r2: 1.25, seg: 22, top: '#8a6be0' }); q.cyl(0, .2, 0, 1.1, .38, '#ff5d8f', { r2: 1.13, seg: 22 }); q.cyl(0, 2.05, 0, 1.27, .1, '#ffd23f', { seg: 22 }); q.cyl(0, 2.1, 0, 1.1, .08, INK, { seg: 20, flat: 1 });
    for (const s of [-1, 1]) { q.ball(s * .42, 1.45, 1.05, .33, '#ffffff', { sz: .5 }); q.ball(s * .38, 1.42, 1.2, .16, INK, { seg: 8, sz: .5 }); q.ball(s * .8, .95, .92, .18, '#ff9fc4', { sz: .4, seg: 8 }); q.box(s * .45, 1.85, 1.16, .45, .09, .07, INK, { rz: s * .3 }); }
    q.ball(0, .9, 1.13, .24, '#a8234f', { sz: .45, seg: 10 }); for (const [x, y, z] of [[-1.35, .3, .7], [1.4, .3, .6], [0, .3, 1.55]]) q.ball(x, y - .05, z, .1, '#ffd23f', { seg: 6 });
  }, (g, t) => { g.rotation.z = Math.sin(t * 1.6) * .07; g.position.y = Math.sin(t * 2.3) * .15; });
  const crate = p => { p.box(0, .1, 0, 2, 1.7, 1.7, '#d9a066'); for (const y of [.1, .9, 1.65]) p.box(0, y, 0, 2.1, .18, 1.8, '#a8683c'); p.sign(0, .45, .93, '?', { w: 1.1, h: .8, board: false, bg: '#ffd23f' }); };

  C.mission({ id: 'ghepam', kid: 'bum', area: 'phonics', skill: 'ph.ghep', title: 'Chiếc mũ bị nấc cụt', icon: '🎩', giver: 'nmusic', levels: 3, total: [5, 6, 6],
    story: h => [`${h} ơi, cứu cô với! Mũ ảo thuật bị nấc cụt rồi!`, P.s1, P.s2], end: P.end,
    steps: async (m, lv) => {
      const B = C.blocks.music, X = B.x, Z = B.z, used = new Set(), stageSpots = [-7.6, -6.2, -2.4, -1, -8.6, .4], cast = []; let slot = 0;
      const at0 = [X - 7.8, 1.5, Z + 12.4], grid = n => G.shuffle([[-6.8, 2.6], [0, 3], [6.8, 2.6], [-6.4, 8], [0, 8.2], [6.4, 8]].slice(0, 6)).slice(0, n).map(([a, b]) => ({ x: X + a, z: Z + b })), hat = m.prop(topHat, X - 4, 1.4, Z - 5.6, { sr: 1.4 }), cat = m.npc('nmusic'); m.clean(() => { cat.y = 0; });
      const fresh = (list, key = x => x) => { const l = list.filter(x => !used.has(key(x))), r = one(l.length ? l : list); used.add(key(r)); return r; };
      const novel = l => { const f = l.filter(x => !used.has(x)); return one(f.length ? f : l); };
      const quiet = p => { p.catch(() => {}); };
      // mũ nấc: mỗi âm một cái nảy người
      const hop = () => quiet(m.tween(340, u => { const k = Math.sin(u * PI); hat.g.position.y = hat.y0 + k * .9; hat.g.scale.set(1 - k * .12, 1 + k * .22, 1 - k * .12); }));
      const hic = async (w, gap = 260) => { for (const l of w) { hop(); G.sfx('pop'); await m.say(S(l), 'mu'); await m.nap(gap); } };
      const word = w => m.say(EN(w), 'mu');
      // từ ghép đúng thì vật bay từ mũ ra sân khấu và nhún nhảy ở đó
      const pop = async (w, from) => {
        const i = slot++ % stageSpots.length, f = from || { x: hat.g.position.x, y: hat.g.position.y + 1.5, z: hat.g.position.z }, ph = i * .9;
        const a = m.prop(p => p.part(0, 0, 0, q => W[w][1](q), (g, t) => { g.position.y = Math.abs(Math.sin(t * 3.4 + ph)) * .35; g.rotation.y = Math.sin(t * 1.7 + ph) * .35; }), f.x, f.y, f.z, { s: .82, shadow: false }); cast.push(a); G.sfx('star');
        await a.move(X + stageSpots[i], 1.35, Z - 5, 1000, 3);
      };
      const abra = async (w, magic) => { if (magic) await m.say(P.abra); await Promise.all([m.say(EN(w)), pop(w)]); };
      // giảng: chỉ ra đúng âm khác nhau đầu tiên giữa từ con chọn và từ mũ nấc
      const diff = (a, b) => [0, 1, 2].find(i => a[i] !== b[i]);
      const why = async (got, w, lead = P.your) => { const i = diff(got, w); await m.say([lead, EN(got), P['dif' + i], S(got[i]), P.but, S(w[i])]); };
      const tell = async w => { await m.say(P.slow); await hic(w, 80); await m.say([P.is, EN(w)]); };

      await hat.move(at0[0], at0[1], at0[2], 900, 1.5);

      // ---- CHỌN: nghe ba âm, đi vào hình đúng
      const listen = async () => {
        const set = lv === 1 ? far3(fresh(EASY)) : fresh(TRIO, x => x.join()), w = lv === 1 ? set[0] : novel(set); used.add(w);
        await m.choose({ key: 'nghe-' + w, label: `Nghe ${[...w].join('-')}, tìm ${w}`, options: set.map(x => ({ ok: x === w, w: x, html: pic(x) })), ask: async again => { if (!again) await m.say(lv === 1 ? P.hear : P.near); await hic(w); if (again || lv === 1) await m.say(P.pick); }, explain: async o => { await why(o.w, w); await hic(w); }, brief: () => tell(w), after: () => abra(w, true) });
      };
      // ---- CHỌN NGƯỢC: mũ lộn đầu, âm cuối ra trước
      const reverse = async () => {
        const set = fresh(REV, x => x[0]), w = set[0], r = [...w].reverse().join(''); await m.tween(700, u => { hat.g.rotation.z = u * PI; hat.g.position.y = hat.y0 + u * 2; }); hat.y0 += 2;
        await m.choose({ key: 'nguoc-' + w, label: `Nghe ngược ${[...r].join('-')}, tìm ${w}`, options: set.map(x => ({ ok: x === w, w: x, html: pic(x) })), ask: async again => { if (!again) await m.say(P.rev); await m.say(P.rev2); await hic(r); await m.say(P.revQ); }, explain: async o => { await m.say([P.your, EN(o.w)]); await hic(r); await m.say([S(w[0]), P.revW]); if (o.w[0] === w[0]) await why(o.w, w); }, brief: async () => { await m.say([P.revR, ...[...w].map(S), P.is, EN(w)]); }, after: async () => { hat.y0 -= 2; await m.tween(600, u => { hat.g.rotation.z = PI + u * PI; hat.g.position.y = hat.y0 + 2 - u * 2; }); hat.g.rotation.z = 0; await abra(w, true); } });
      };
      // ---- NHẶT HAI TỪ: mũ gọi từng từ một, nhặt xong từ này mới gọi từ kia
      const fetch2 = async () => {
        let set; if (lv === 1) { set = [fresh(EASY)]; for (const x of G.shuffle(EASY.slice())) if (set.length < 4 && !used.has(x) && set.every(y => y[0] !== x[0])) set.push(x); } else { const a = fresh(TRIO, x => x.join()), b = one(TRIO.filter(t => t.every(x => !a.includes(x)))); set = [a[0], b[0], a[1], b[1], a[2], b[2]]; }
        const goal = set.slice(0, 2); goal.forEach(x => used.add(x)); const left = [...goal];
                await m.collect({ spots: grid(set.length), key: 'nhat-' + goal.join('-'), label: `Nghe âm, nhặt ${goal.join(', ')}`, items: set.map(x => ({ ok: goal.includes(x), w: x, html: small(x) })), ask: async () => { await hic(left[0]); await m.say(P.get); }, explain: async o => { await m.say([P.your, EN(o.w), P.not, P.calls]); await hic(left[0]); }, brief: async o => { await m.say([P.your, EN(o.w)]); await tell(left[0]); }, found: async o => { left.splice(left.indexOf(o.w), 1); await abra(o.w); if (left.length) { await m.say(P.more); await hic(left[0]); } } });
      };
      // ---- NHẶT THEO ÂM GIỮA
      const middle = async () => {
        const v = one(['a', 'e', 'u', 'o']), ok = any(MID[v], 3), no = any(Object.keys(MID).filter(k => k !== v && !(v === 'e' && k === 'i')), 3).map(k => one(MID[k]));
        await m.collect({ spots: grid(6), key: 'giua-' + v, label: `Tìm vật có âm giữa ${v}`, items: [...ok.map(w => ({ ok: true, w, html: small(w) })), ...no.map(w => ({ ok: false, w, html: small(w) }))], ask: async () => { hop(); await m.say([P.mid, S(v), P.mid2]); }, explain: o => m.say([P.your, EN(o.w), P.midIs, S(o.w[1]), P.midNeed, S(v)]), found: async o => { await m.say([EN(o.w), P.yum]); hop(); } });
        const w = novel(ok); used.add(w); await pop(w);
      };
      // ---- NGÃ TƯ: ba góc đường, ba món; đội món đúng về nhà hát
      const crossing = async () => {
        const set = lv === 1 ? far3(fresh(EASY)) : fresh(TRIO, x => x.join()), w = lv === 1 ? set[0] : novel(set), cx = C.road(4), cz = C.road(4), spots = [[-9.5, -9.5], [9.5, -9.5], [8.2, 5.4]]; used.add(w);
        hop(); G.sfx('pop'); quiet(hat.move(cx - 8, 1.6, cz + 5, 2500, 6)); await m.go({ x: cx, z: cz + 1 }, { say: P.boom, icon: '🎩', r: 4 });
        const view = { x: cx, z: cz - 1.6, y: 1, yaw: 0, dist: 34, pitch: .85 }; m.shot(view);
        await m.choose({ key: (lv === 3 ? 'docchu-' : 'ngatu-') + w, label: lv === 3 ? `Nghe ${[...w].join('-')}, đọc chữ ${w}` : `Nghe ${[...w].join('-')}, đi tới ${w}`, options: G.shuffle(set).map((x, i) => ({ ok: x === w, w: x, html: lv === 3 ? txt(x) : pic(x), build: lv === 3 ? crate : q => q.at(0, .1, 0, 0, W[x][1], 1.3), at: { x: cx + spots[i][0], z: cz + spots[i][1] } })), ask: async again => { m.shot(view); if (!again && lv === 3) await m.say(P.crate); await hic(w); await m.say(P.which); }, explain: async o => { await why(o.w, w, lv === 3 ? P.yourW : P.your); await hic(w); }, brief: () => tell(w), after: () => m.say([EN(w), P.back]) });
        m.carry({ build: W[w][1] }); quiet(hat.move(...at0, 2500, 6)); await m.go('nmusic', { icon: '🎭' }); m.carry(null); await pop(w, { x: C.player.x, y: 2.5, z: C.player.z });
      };
      // ---- TRỐNG CHỮ: nhảy lên trống để đổi chữ
      const drums = async () => {
        let w, reel, start = '';
        if (lv === 1) { const f = fresh(FAM.filter(l => l.slice(0, 2).some(x => !used.has(x))), x => x.join()), c = f.slice(0, 2).filter(x => !used.has(x)); w = one(c); reel = [f.map(x => x[0]), [w[1]], [w[2]]]; }
        else if (lv === 2) { const f = fresh(TWO, x => x[0]); w = f[0]; reel = [[...f[2]], [w[1]], [...f[3]]]; }
        else { const f = fresh(SWAP, x => x[1]); start = f[0]; w = f[1]; reel = f[2].map(x => [...x]); }
        used.add(w); reel = reel.map((r, i) => { if (r.length < 2) return r; const s = G.shuffle(r); if (start) return [start[i], ...s.filter(x => x !== start[i])]; return s[0] === w[i] ? [...s.slice(1), s[0]] : s; });
        const id = [0, 0, 0], pads = [], tmp = [], cur = () => reel.map((r, i) => r[id[i]]).join(''), draw = () => pads.forEach((s, i) => { s.card.textContent = reel[i][id[i]]; });
        await m.make({ key: (lv === 3 ? 'doi-' + start + '-' : 'trong-') + w, label: lv === 3 ? `Đổi ${start} thành ${w}` : `Trống chữ: ghép ${w}`,
          build: api => { for (let i = 0; i < 3; i++) { const x = (i - 1) * 5.4, z = -2.6; if (reel[i].length > 1) pads[i] = api.pad(x, z, '?', async s => { id[i] = (id[i] + 1) % reel[i].length; draw(); C.jump(); await Promise.all([m.say(S(reel[i][id[i]])), m.walk(s.x, s.z + 3.2)]); }, { cls: '', r: 1.75, color: '#ff8f9f', build: p => p.cyl(0, 0, 0, 1.9, .1, '#ffd23f', { seg: 24 }) }); else { const l = m.label('<div class="CT-c"></div>', { x: api.at.x + x, y: 3, z: api.at.z + z }, { far: 300, ref: 21, min: .62, max: 1.05, cls: 'pt' }); pads[i] = { card: l.el.firstChild }; tmp.push(l, api.prop(p => { p.cyl(0, 0, 0, 1.75, .14, INK, { seg: 24 }); p.cyl(0, .02, 0, 1.58, .16, '#d5cfe0', { seg: 24, flat: 1 }); }, x, 0, z, { shadow: false })); } } draw(); },
          check: () => cur() === w || cur(), reset: () => { id.fill(0); draw(); }, wrong: () => { id.fill(0); draw(); }, solve: async fast => { for (let i = 0; i < 3; i++) while (reel[i][id[i]] !== w[i]) { id[i] = (id[i] + 1) % reel[i].length; draw(); if (!fast) { await m.say(S(reel[i][id[i]])); await m.nap(300); } } },
          ask: async again => { if (!again) await m.say(P.spin); if (lv === 3) return m.say([P.now, EN(start), P.turn, EN(w)]); await m.say(lv === 1 ? P.spin1 : P.spin2); await hic(w); if (lv === 1) await word(w); },
          explain: async got => { const i = diff(got, w); await m.say([P['b' + i], S(got[i]), P.needS, S(w[i])]); }, brief: async got => { const i = diff(got, w); await m.say([P['b' + i], S(got[i])]); await tell(w); }, after: () => abra(w) });
        tmp.forEach(t => t.remove());
      };
      // ---- THẺ TÊN: mức 2 nghe và nhìn chữ, mức 3 tự đọc
      const cards = async () => {
        const set = fresh(TRIO, x => x.join());
        await m.sort({ key: (lv === 3 ? 'doc-' : 'the-') + set.join('-'), label: `Mang thẻ chữ ${set.join(', ')} tới hình`, bins: set.map(x => ({ id: x, html: pic(x) })), items: (lv === 3 ? set : any(set, 2)).map(x => ({ bin: x, html: txt(x) })), ask: lv === 3 ? P.read : P.card, show: lv === 3 ? null : it => hic(it.bin),
          explain: async (it, b) => { const i = diff(it.bin, b.id); await m.say([P.cardIs, ...[...it.bin].map(S), P.pad, EN(b.id), P['dif' + i], S(b.id[i])]); }, brief: async it => { await m.say(P.cardIs); await hic(it.bin, 80); await word(it.bin); }, placed: it => m.say(EN(it.bin)) });
        const w = novel(set); used.add(w); await pop(w);
      };
      // ---- KẾT: ghép tên thủ phạm để gọi ra khỏi mũ
      const culprit = async () => {
        const f = one(WHO.filter(x => !used.has(x[0])).length ? WHO.filter(x => !used.has(x[0])) : WHO), w = f[0], bad = f.slice(1, lv);
        await hat.move(X, 1.1, Z + .6, 700, 1); hop(); m.shot({ x: X, z: Z + 2, y: 2.4, yaw: 0, dist: 11, pitch: .3 }); await m.say(P.tick); quiet(hat.move(...(lv === 1 ? at0 : [X - 9.6, 1.3, Z + 13.8]), 700));
        await m.order({ key: 'goi-' + w, label: `Ghép chữ ${w}`, items: [...[...w].map((l, i) => ({ html: l, l, pos: i })), ...bad.map(l => ({ html: l, l }))], ask: async again => { if (!again) await m.say(lv === 1 ? P.call1 : P.call2); if (lv === 1) await hic(w); await word(w); }, explain: async (o, i) => { await m.say([P.you, S(o.l), o.pos == null ? P.extra : P.late, P['n' + i], S(w[i])]); }, placed: o => { hop(); return m.say(S(o.l)); } });
        C.freeze(true); quiet(m.walk(X + 3, Z + 10)); await hat.move(X - 4, 1.25, Z - 6.4, 900, 2); m.shot({ x: X - 3.6, z: Z - 5, y: 3.6, yaw: 0, dist: 16, pitch: .24 }); await m.nap(700);
        const a = m.prop(p => p.part(0, 0, 0, q => W[w][1](q), (g, t) => { g.position.y = Math.abs(Math.sin(t * 5)) * .5; }), X - 4, 2.6, Z - 6, { shadow: false }); G.sfx('star'); await a.move(X - 4, 1.35, Z - 4.4, 900, 2.5); await m.say([EN(w), P.found]);
        // đèn màu quét, bóng bay lên: buổi diễn bắt đầu
        for (const [i, c] of ['#ff6b6b', '#ffd23f', '#5ecb6b', '#4db8f0', '#ff7fb0', '#8a6be0'].entries()) m.prop(p => p.part(0, 0, 0, q => { q.ball(0, 0, 0, .55, c, { sy: 1.15 }); q.cone(0, -.75, 0, .12, .16, c, { seg: 5 }); q.cyl(0, -1.9, 0, .02, 1.2, '#ffffff', { seg: 4 }); }, (g, t) => { g.position.y = (t * .8 + i * 1.3) % 7; g.position.x = Math.sin(t + i) * .5; }), X - 11 + i * 2.9 + (i > 2 ? .6 : 0), 2.4, Z - 3, { shadow: false });
        G.sfx('win'); await Promise.all([m.say(P.well), m.play('cheer', 1200)]);
        // bất ngờ: cô Mèo bị lây nấc
        m.shot({ x: cat.x + 1, z: cat.z, y: 2, yaw: 0, dist: 9, pitch: .2 }); await m.nap(700); await m.say(P.uh); for (const l of 'cat') { G.sfx('pop'); quiet(m.tween(340, u => { cat.y = Math.sin(u * PI) * .8; })); await m.say(S(l)); await m.nap(200); } await m.say([EN('cat'), P.joke]); m.shot({ x: X - 3.6, z: Z - 5, y: 3.6, yaw: 0, dist: 17, pitch: .24 });
        C.freeze(false);
      };
      if (lv === 1) { await listen(); await fetch2(); await crossing(); await drums(); }
      else if (lv === 2) { await fetch2(); await listen(); await crossing(); await drums(); await cards(); }
      else { await reverse(); await cards(); await crossing(); await drums(); await middle(); }
      await culprit();
    },
    lines: () => [...Object.values(P), ...Object.keys(SND).map(S), ...KEYS.map(EN)] });
})();

