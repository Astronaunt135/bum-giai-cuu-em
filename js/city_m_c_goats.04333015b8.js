// Nhiệm vụ "Ba chú dê qua cầu" (thay bài goats, Chương 3): Bum dẫn dê, nghe câu tiếng Anh để dê qua được cây cầu của yêu quái.
// Bí mật: yêu quái cáu vì ba chú dê đi cộp cộp làm đàn vịt con dưới gầm cầu thức giấc. Cuối truyện cả đoàn ra Thư Viện kể lại thành cuốn sách khổng lồ.
(function () {
  const C = G.CITY, EN = C.EN, PI = Math.PI, INK = '#2b2140', FUR = ['#fff6e4', '#ffd79a', '#d9c3ae'];
  const SIZE = [.72, 1.08, 1.5], rnd = n => Math.floor(Math.random() * n), one = a => a[rnd(a.length)], some = (a, n) => G.shuffle(a.slice()).slice(0, n), but = (a, k) => a.filter(x => x !== k);

  // ---------- kho câu: nguyên văn bài cũ
  const SZ = ['small', 'medium', 'big'], PO = ['under', 'on', 'behind'], AC = ['eat', 'walk', 'sleep'], FE = ['angry', 'happy', 'sad'], ST = ['walk', 'fall', 'eat'];
  const W = {      // q: câu nghe, en: câu ngắn, vi: đang thấy gì, key: từ cần nghe, mean: nghĩa
    small: ['Find the small goat.', 'The small goat.', 'Đây là chú dê nhỏ.', 'small', 'Nghĩa là nhỏ.'], medium: ['Find the medium goat.', 'The medium goat.', 'Đây là chú dê cỡ vừa.', 'medium', 'Nghĩa là cỡ vừa.'], big: ['Find the big goat.', 'The big goat.', 'Đây là chú dê to.', 'big', 'Nghĩa là to.'],
    under: ['The troll is under the bridge.', '', 'Yêu quái đang ở dưới cầu.', 'under', 'Nghĩa là ở bên dưới.'], on: ['The troll is on the bridge.', '', 'Yêu quái đang ở trên cầu.', 'on', 'Nghĩa là ở bên trên.'], behind: ['The troll is behind the tree.', '', 'Yêu quái đang ở sau cái cây.', 'behind', 'Nghĩa là ở phía sau.'],
    eat: ['The goat is eating grass.', '', 'Dê đang ăn cỏ.', 'eating', 'Nghĩa là đang ăn.'], walk: ['The goat is walking over the bridge.', '', 'Dê đang đi qua cầu.', 'walking', 'Nghĩa là đang đi.'], sleep: ['The goat is sleeping.', '', 'Dê đang ngủ.', 'sleeping', 'Nghĩa là đang ngủ.'],
    angry: ['The troll is angry.', '', 'Yêu quái đang tức giận.', 'angry', 'Nghĩa là tức giận.'], happy: ['The troll is happy.', '', 'Yêu quái đang vui.', 'happy', 'Nghĩa là vui.'], sad: ['The troll is sad.', '', 'Yêu quái đang buồn.', 'sad', 'Nghĩa là buồn.'],
    fall: ['', 'Falling into the water.', 'Yêu quái ngã xuống nước.'] };
  const q = k => EN(W[k][0]), vi = k => W[k][2], word = k => [EN(W[k][3]), W[k][4]];
  const FNL = ['First', 'Next', 'Last'], MEAN = ['Nghĩa là đầu tiên.', 'Nghĩa là tiếp theo.', 'Nghĩa là cuối cùng.'], turn = (i, k) => EN(`${FNL[i]}, the ${k} goat.`);
  const TALE = ['First, the goat walks over the bridge.', 'Next, the troll falls into the water.', 'Last, the goat eats grass.'].map(EN), BAD = ['Dê phải lên cầu trước, rồi mới gặp yêu quái.', 'Yêu quái ngã xuống nước rồi, dê mới qua được để ăn cỏ.'];
  const T = {
    lead: 'Con nghe câu tiếng Anh, rồi chọn hình đúng nhé.', again: 'Mình nghe lại từ này nhé.', need: 'Bây giờ mình cần', done: 'Đúng thứ tự rồi.', cross: 'Ba chú dê lần lượt qua cầu. Con nghe rồi xếp theo thứ tự nhé.', first: 'Chú dê nhỏ nhất đi đầu tiên.', tale: 'Con nghe câu chuyện rồi xếp hình theo thứ tự nhé.',
    secret: 'Suỵt! Đó là bí mật của tớ.', follow: 'Con chạy tới đâu, các bạn đi theo tới đó.',
    // câu mới
    noisy: 'Cộp cộp ồn quá! Ai qua cầu cũng phải đi thật khẽ!', hay: 'Con mang bó cỏ tới đúng chú dê trong câu nhé.',
    set1: 'Con đưa tớ tới đúng chỗ trong câu, tớ sẽ cho qua cầu.', set2: 'Con chỉnh chỗ đứng và nét mặt của tớ cho đúng nhé.', set3: 'Con dựng cảnh cho giống hết cả ba câu nhé.',
    call: 'Con gọi hết các chú dê giống như câu này nhé.', call2: 'Con tìm chú dê đúng với cả hai câu nhé.',
    ducks: 'Ơ kìa! Dưới gầm cầu có đàn vịt con đang ngủ!', why: 'Tớ canh cầu cho vịt con ngủ ngon thôi mà.', kind: 'Thì ra yêu quái rất tốt bụng! Mình làm bạn nhé!',
    go: 'Mình tới Thư Viện kể chuyện này cho bà Thỏ nhé.', miss: 'Truyện bị mất một hình. Con tìm hình còn thiếu nhé.', heard: 'Hình này mình vừa nghe kể rồi con.', gift: 'Tặng con cuốn truyện của chúng mình!',
  };

  // ---------- hình: dê (đầu hướng +z), yêu quái, vịt con, cầu
  // cọ tiết kiệm: vật càng nhỏ càng ít mặt (tablet yếu)
  const geo = {}, sph = (T, a, b) => geo[a + '_' + b] || (geo[a + '_' + b] = new T.SphereGeometry(1, a, b));
  const lite = p => {
    if (p._lite) return p; p._lite = 1; const cyl = p.cyl;
    p.ball = (x, y, z, r, c, o = {}) => { const [a, b] = o.q || (r < .09 ? [4, 2] : r < .14 ? [5, 3] : r < .24 ? [6, 4] : r < .4 ? [7, 5] : r < .7 ? [9, 6] : [11, 7]); return p.raw(sph(p.T, a, b), x, y, z, r, r * (o.sy || 1), r * (o.sz || 1), c, o); };
    p.cyl = (x, y, z, r, h, c, o = {}) => cyl.call(p, x, y, z, r, h, c, { ...o, seg: Math.min(o.seg || 12, r < .15 ? 5 : r < .3 ? 6 : r < 1.5 ? 12 : 24), open: o.open || r < .15 });
    p.soft = (x, y, z, w, h, d, c, o = {}) => p.ball(x, y + h / 2, z, w / 2, c, { q: [6, 4], sy: h / w * 1.1, sz: d / w * 1.05, ...o }); return p;
  };
  const tilt = (p, x, y, z, e, fn, s = 1) => { const H = p.T, old = p.M; p.M = old.clone().multiply(new H.Matrix4().compose(new H.Vector3(x, y, z), new H.Quaternion().setFromEuler(new H.Euler(...e)), new H.Vector3(s, s, s))); fn(p); p.M = old; };
  const tuft = (p, x, z, s = 1, c = '#3fae55') => { lite(p); for (let i = 0; i < 5; i++) p.cone(x + (i - 2) * .11 * s, 0, z + (i % 2) * .12 * s, .1 * s, (.42 + (i % 3) * .16) * s, c, { seg: 4, rz: (2 - i) * .22 }); };
  const goatHead = (p, x, y, z, c, o = {}) => { lite(p);
    p.ball(x, y, z, .3, c, { seg: 8, sz: 1.25 }); p.ball(x, y - .1, z + .33, .2, '#ffe9d2', { seg: 7, sy: .85 }); p.ball(x, y - .06, z + .52, .065, '#e58f8f', { seg: 5 });
    for (const s of [-1, 1]) {
      if (o.shut) p.box(x + s * .23, y + .05, z + .2, .05, .04, .16, INK); else { p.ball(x + s * .21, y + .08, z + .2, .075, INK, { seg: 6 }); p.ball(x + s * .24, y + .11, z + .25, .025, '#ffffff', { seg: 4 }); }
      p.ball(x + s * .36, y + .1, z - .1, .16, c, { seg: 6, sy: .5, sz: .5, rz: -s * .3 }); p.cyl(x + s * .13, y + .2, z - .05, .075, .3, '#a0693a', { r2: .055, seg: 5, rx: -.35 }); p.cone(x + s * .13, y + .46, z - .14, .056, .3, '#8a5530', { seg: 5, rx: -1 });
    }
    p.cone(x, y - .23, z + .3, .1, .3, '#ffffff', { seg: 5, rx: PI });
  };
  // o: { c, pose: 'stand' | 'eat' | 'walk' | 'sleep', legs: false (chân vẽ riêng để cử động) }
  const goat = (p, o = {}) => { lite(p);
    const c = o.c || FUR[0], k = o.pose || 'stand';
    if (k === 'sleep') {
      p.ball(0, .4, -.1, .5, c, { seg: 9, sy: .85, sz: 1.4 }); for (const s of [-1, 1]) p.soft(s * .33, .02, .42, .2, .18, .55, c, { b: .07 }); goatHead(p, 0, .4, .78, c, { shut: 1 }); p.ball(0, .6, -.8, .13, c, { seg: 5 });
      p.at(0, 0, .3, -.8, r => { for (const [x, y, s] of [[.3, 1.05, .3], [.7, 1.5, .42]]) { r.box(x, y + s, 0, s, s * .24, .08, '#4b5d9c', { flat: 1 }); r.box(x, y, 0, s, s * .24, .08, '#4b5d9c', { flat: 1 }); r.box(x, y + s * .5, 0, s * 1.15, s * .22, .08, '#4b5d9c', { rz: .85, flat: 1 }); } }); return;
    }
    p.ball(0, .86, -.05, .46, c, { seg: 9, sz: 1.42 }); p.ball(0, 1.02, -.72, .13, c, { seg: 5, sy: 1.4 });
    if (o.legs !== false) for (const s of [-1, 1]) for (const z of [-.42, .36]) { const a = k === 'walk' ? (s * z > 0 ? .5 : -.5) : 0; tilt(p, s * .24, .62, z, [a, 0, 0], r => leg(r, c)); }
    if (k === 'eat') { p.cyl(0, .92, .4, .2, .62, c, { r2: .17, seg: 7, rx: 2.1 }); tilt(p, 0, .5, .95, [.75, 0, 0], r => goatHead(r, 0, 0, 0, c)); tuft(p, 0, 1.5, 1.5); tuft(p, .3, 1.35, 1.1, '#5cc54a'); }
    else { p.cyl(0, .95, .38, .22, .6, c, { r2: .17, seg: 7, rx: .5 }); goatHead(p, 0, 1.55, .72, c); p.ring(0, 1.16, .5, .22, .045, '#e2574c', { rx: PI / 2 + .5, seg: 9 }); p.ball(0, 1.02, .74, .1, '#ffd23f', { seg: 6 }); }
  };
  const leg = (p, c) => { lite(p); p.cyl(0, -.5, 0, .1, .55, c, { seg: 6 }); p.cyl(0, -.62, .02, .12, .16, '#6b4a35', { seg: 6 }); };
  const curve = (p, y, z, w, up, c = '#7a2f3a') => { for (let i = -2; i <= 2; i++) p.box(i * w / 5, y + up * i * i * .035, z - Math.abs(i) * .025, w / 4.2, .08, .06, c, { rz: up * i * .28 }); };
  const troll = (p, f, lo) => { lite(p);
    const g = '#7cc46a', d = '#5aa04b', n = lo ? 7 : 11;
    p.ball(0, .92, 0, .82, g, { seg: n, sy: 1.02, sz: .86 }); p.ball(0, .62, .34, .52, '#b9e59a', { seg: n - 2, sz: .75 });
    for (const s of [-1, 1]) {
      p.cone(s * .72, 1.16, 0, .24, .62, g, { seg: 5, rz: -s * 1.15 }); p.soft(s * .36, 0, .22, .42, .24, .62, d, { b: .1 }); const up = f === 'happy'; p.ball(s * .86, up ? 1.02 : .62, .22, .19, g, { seg: 6, sy: 1.5, rz: up ? -s * .8 : s * .3 });
      p.ball(s * .27, 1.3, .6, .21, '#ffffff', { seg: lo ? 6 : 8, sz: .6 }); p.ball(s * .25, 1.28 - (f === 'sad' ? .05 : 0), .72, .1, INK, { seg: 6, sz: .6 });
      p.box(s * .29, f === 'happy' ? 1.56 : 1.48, .66, .38, .1, .1, '#b8481f', { rz: f === 'angry' ? s * .5 : f === 'sad' ? -s * .5 : 0 }); if (f === 'sad') { p.ball(s * .33, 1.02, .74, .085, '#3fa9f5', { seg: 6, sy: 1.6 }); p.ball(s * .38, .74, .72, .07, '#3fa9f5', { seg: 6, sy: 1.5 }); }
      if (f !== 'sad') p.ball(s * .5, 1.02, .58, .12, f === 'angry' ? '#ff6a4d' : '#ff9fb2', { seg: 6, sz: .4 });
    }
    p.ball(0, 1.12, .78, .17, d, { seg: 7 });
    if (f === 'happy') { p.ball(0, .86, .68, .27, '#c23b52', { seg: 8, sy: .62, sz: .4 }); p.box(0, .93, .76, .34, .07, .05, '#ffffff'); } else curve(p, .84, .76, f === 'angry' ? .56 : .4, -1); if (f === 'angry') for (const s of [-1, 1]) p.cone(s * .14, .84, .8, .05, .15, '#ffffff', { seg: 4 });
    for (let i = -2; i <= 2; i++) p.cone(i * .16, 1.66 - Math.abs(i) * .06, 0, .15, .5, '#f0703a', { seg: 5, rz: -i * .3 });
  };
  const duck = (p, x, y, z, ry, s) => lite(p).at(x, y, z, ry, r => { r.ball(0, .3, 0, .36, '#ffdf5a', { seg: 7, sy: .8, sz: 1.25 }); r.ball(0, .72, .24, .25, '#ffe680', { seg: 7 }); r.ball(0, .68, .5, .1, '#ff9f43', { seg: 5, sy: .5, sz: 1.3 }); for (const k of [-1, 1]) r.ball(k * .13, .78, .43, .045, INK, { seg: 5 }); r.cone(0, .36, -.4, .12, .24, '#ffd23f', { seg: 5, rx: -.9 }); }, s);
  const HB = 5.4, BZ = 1.2, arch = x => (Math.abs(x) < HB ? 2.3 * Math.cos(x / HB * PI / 2) : 0);
  const bridge = p => { lite(p);
    const n = 15, f = x => arch(x); for (let i = 0; i < n; i++) { const a = -HB + 2 * HB * i / n, b = -HB + 2 * HB * (i + 1) / n, y = (f(a) + f(b)) / 2, rz = Math.atan2(f(b) - f(a), b - a), L = Math.hypot(b - a, f(b) - f(a)); p.box((a + b) / 2, y - .16, 0, L * .9, .16, 1.9, i % 2 ? '#d39a58' : '#c0844a', { rz }); for (const s of [-1, 1]) p.box((a + b) / 2, y - .3, s * .8, L * 1.04, .2, .16, '#8a5a34', { rz }); }
    for (const x of [-4.6, -2.6, 0, 2.6, 4.6]) { p.cyl(x, f(x), -.85, .1, .8, '#8a5a34', { seg: 6 }); p.ball(x, f(x) + .86, -.85, .15, '#ffd23f', { seg: 6 }); } for (const x of [-4.6, 4.6]) p.cyl(x, 0, .85, .13, f(x) + .55, '#8a5a34', { seg: 6 });
    for (let i = 0; i < 4; i++) { const xs = [-4.6, -2.6, 0, 2.6, 4.6], a = xs[i], b = xs[i + 1], y1 = f(a) + .62, y2 = f(b) + .62; p.box((a + b) / 2, (y1 + y2) / 2, -.85, Math.hypot(b - a, y2 - y1), .09, .09, '#fff3d6', { rz: Math.atan2(y2 - y1, b - a) }); }
  };
  const stream = p => { lite(p); p.disc(0, -.6, 3.4, '#ecd29b', .075); p.disc(0, 3.2, 3.6, '#ecd29b', .075); p.slab(0, 1.2, 6.6, 3.6, '#ecd29b', .074); p.disc(0, -.6, 2.9, '#55bff0', .1); p.disc(0, 3.2, 3.1, '#55bff0', .1); p.slab(0, 1.2, 5.6, 3.6, '#55bff0', .099);
    for (const [x, z, s] of [[-3.1, 4.6, 1], [3.2, 4.9, .8], [-3.4, -.9, 1.1], [3.3, -1, .9]]) p.ball(x, .1, z, .42 * s, '#aab4c4', { seg: 6, sy: .7 });
    p.part(0, .12, 1.4, r => { for (const [x, z, w] of [[-1.3, -2, 1.3], [1.2, -1, 1.1], [-.8, 1.9, 1.5], [1.3, 2.9, 1.2], [-1.4, 3.6, .9]]) r.slab(x, z, w, .1, '#d6f4ff', .01); }, (g, t) => { g.position.x = Math.sin(t * 1.3) * .28; }); };
  const bigTree = p => { lite(p); p.cyl(0, 0, 0, .42, 4.2, '#8a5a34', { r2: .32, seg: 9 }); p.ball(0, 4.7, 0, 1.55, '#4fb35a', { seg: 10 }); p.ball(1.1, 4.2, .1, .95, '#62c266', { seg: 8 }); p.ball(-1.1, 4.25, 0, 1, '#58ba60', { seg: 8 }); for (const [x, y] of [[-.7, 4.6], [.5, 5], [.9, 4], [-.1, 3.9]]) p.ball(x, y, 1.42, .17, '#ff5d5d', { seg: 6 }); };
  const mini = p => { lite(p); for (let i = -2; i <= 2; i++) p.box(i * .52, .5 - i * i * .1, 0, .56, .12, 1, i % 2 ? '#d39a58' : '#c0844a', { rz: -i * .2 }); for (const s of [-1, 1]) p.box(s * 1.2, 0, 0, .16, .3, .9, '#8a5a34'); };
  const hay = p => { lite(p); p.cyl(0, 0, 0, .42, .8, '#5cc54a', { r2: .62, seg: 9 }); p.cyl(0, .28, 0, .55, .16, '#ff7a6b', { seg: 9 }); for (let i = 0; i < 7; i++) p.cone(Math.cos(i * .9) * .36, .75, Math.sin(i * .9) * .36, .16, .5, i % 2 ? '#3fae55' : '#7ed957', { seg: 4 }); };
  // một chú dê đang làm gì đó, nhìn nghiêng cho rõ; đi thì đi trên cầu nhỏ
  const doing = (a, c, s = 1) => p => p.at(0, .12, 0, 0, r => { if (a === 'walk') { mini(r); r.at(0, .56, 0, PI / 2 - .35, x => goat(x, { c, pose: 'walk' }), .8); } else r.at(a === 'eat' ? -.45 : 0, 0, 0, a === 'sleep' ? .75 : 1.05, x => goat(x, { c, pose: a })); }, s);
  const scene = k => p => { if (k !== 'fall') return doing(k, FUR[0], k === 'walk' ? 1 : .95)(p); lite(p).at(0, .1, 0, 0, r => { r.disc(0, 0, 1.45, '#55bff0', .08, { seg: 16 }); tilt(r, .95, .95, -.1, [0, 0, 1.2], x => troll(x, 'sad', 1), .85); for (const [x, z, h] of [[-1.2, .1, .8], [-.7, .8, .5], [0, 1, .4], [.7, .8, .5], [1.2, .1, .8], [-.8, -.7, 1], [.8, -.7, 1]]) { r.cone(x, .05, z, .2, h, '#ffffff', { seg: 5, rz: -x * .4 }); r.ball(x * 1.12, h + .3, z, .1, '#d6f4ff'); } }); };
  const spotPic = k => p => lite(p).at(0, .14, 0, 0, r => { const t = (x, y, z) => r.at(x, y, z, 0, a => { a.ball(0, .4, 0, .4, '#7cc46a', { seg: 8 }); for (const s of [-1, 1]) { a.cone(s * .34, .5, 0, .13, .3, '#7cc46a', { seg: 4, rz: -s * 1.1 }); a.ball(s * .14, .5, .34, .1, '#ffffff', { seg: 6 }); a.ball(s * .14, .5, .42, .05, INK, { seg: 5 }); } a.cone(0, .74, 0, .18, .3, '#f0703a', { seg: 5 }); });
    if (k === 'behind') { t(.55, 0, -.5); r.cyl(0, 0, .1, .2, 1.1, '#8a5a34', { seg: 7 }); r.ball(0, 1.65, .1, .58, '#4fb35a', { seg: 9 }); } else { const y = 1; for (let i = -2; i <= 2; i++) r.box(i * .52, y - i * i * .1, 0, .56, .14, .8, i % 2 ? '#d39a58' : '#c0844a', { rz: -i * .2 }); for (const s of [-1, 1]) r.box(s * 1.22, 0, 0, .18, .72, .7, '#8a5a34'); if (k === 'on') t(0, y + .12, 0); else t(0, 0, .25); } });
  const face = f => p => lite(p).at(0, .14, 0, 0, r => troll(r, f, 1), .82);
  const frame = f => p => lite(p).at(0, .12, 0, 0, r => { r.box(0, 0, -.75, 2.5, 2.6, .16, '#ffd23f'); r.box(0, .14, -.68, 2.2, 2.3, .1, { angry: '#ffc9a0', happy: '#fff1a8', sad: '#cfd8f5' }[f], { flat: 1 }); r.at(0, .05, 0, 0, x => troll(x, f), .95); });
  // bạn của yêu quái: cao kều, tím, một mắt, đội lá súng (khung đặt cạnh sân lúc hỏi)
  const quai = p => { lite(p);
    const v = '#9b7bea', d = '#7a5bd0', l = '#dccbff';
    for (const s of [-1, 1]) { p.soft(s * .3, 0, .14, .46, .26, .7, '#ff9f43', { b: .1 }); for (let i = 0; i < 2; i++) p.cyl(s * .28, .2 + i * .19, 0, .13, .2, i ? '#ff6fa3' : '#ffffff', { seg: 5 }); }
    p.cyl(0, .52, 0, .56, 1.3, v, { r2: .4, seg: 9, open: true }); p.ball(0, .62, 0, .54, v, { q: [9, 5], sy: .55 }); p.ball(0, 1.78, 0, .46, v, { q: [9, 5], sy: .85 }); p.ball(0, .84, .36, .36, l, { sy: 1.15, sz: .75 });
    p.ball(0, 1.72, .33, .3, '#ffffff', { q: [9, 6], sz: .6 }); p.ball(.03, 1.7, .49, .14, INK, { q: [7, 4], sz: .5 }); p.ball(.08, 1.77, .56, .045, '#ffffff'); p.box(0, 1.97, .4, .56, .1, .2, d, { rz: .12 });
    p.ball(0, 1.26, .42, .25, '#c23b52', { q: [8, 4], sy: .55, sz: .45 }); for (const s of [-1, 1]) { p.box(s * .07, 1.27, .52, .11, .12, .05, '#ffffff'); p.ball(s * .34, 1.4, .33, .1, '#ff9fd0', { sz: .4 }); }
    p.cyl(.38, 1, .05, .1, .75, v, { r2: .08, seg: 5, rz: -.75 }); p.ball(.93, 1.62, .08, .17, d); for (const a of [-.6, 0, .6]) p.ball(.95 + Math.sin(a) * .2, 1.67 + Math.cos(a) * .2, .1, .075, d);
    p.cyl(-.6, .62, .1, .1, .7, v, { r2: .08, seg: 5, rz: -.5 }); p.ball(-.62, .58, .12, .17, d);
    p.cyl(0, 2.13, 0, .62, .07, '#4fb35a', { r2: .56, seg: 9, rz: -.1 }); for (let i = 0; i < 5; i++) p.ball(.14 + Math.cos(i * 1.257) * .15, 2.27, Math.sin(i * 1.257) * .15, .12, '#ff8fc0', { q: [5, 3], sy: .8 }); p.ball(.14, 2.34, 0, .09, '#ffd23f', { q: [5, 3] });
  };
  const book = p => { lite(p); p.box(0, .1, -.5, 13, 4.7, .3, '#e8604c'); p.box(0, 0, .35, 13, .5, 2.2, '#c94a3a'); for (let i = 0; i < 3; i++) { const x = (i - 1) * 4.15; p.box(x, .5, -.28, 3.95, 4, .2, '#fffaf0', { flat: 1 }); p.sign(x, 3.35, -.1, FNL[i], { w: 2.6, h: .95, bg: ['#ffd97a', '#b7ec9c', '#8fd3ff'][i], board: false }); p.box(x, .5, .55, 3.7, .06, 1.7, '#bfe88d', { flat: 1 }); } p.sign(0, 4.95, -.4, 'BA CHÚ DÊ', { w: 6, h: 1.05, bg: '#6b5bd2', fg: '#ffffff' }); };

  async function steps(m, lv) {
    const B = C.blocks.farm, X = B.x, Z = B.z, P = C.player, ticks = f => { C.W.ticks.add(f); m.clean(() => C.W.ticks.delete(f)); };
    // ---------- bạn diễn: vị trí x, y, z và hướng, nhiều hình đổi qua lại
    const actor = (props, s) => { const a = { x: 0, y: 0, z: 0, ry: 0, s, props, show: 0, walk: 0, hop: 0, rx: 0, put(x, y, z, ry) { a.x = x; a.y = y; a.z = z; if (ry != null) a.ry = ry; a.sync(); return a; }, sync() { props.forEach((r, i) => { r.g.visible = a.show === i; r.g.position.set(a.x, a.y + .14 + a.hop, a.z); r.g.rotation.set(a.rx, a.ry, 0); }); }, pick(i) { a.show = i; a.sync(); }, jump: (h = .7, ms = 420) => m.tween(ms, u => { a.hop = Math.sin(u * PI) * h; a.sync(); }),
      to: (x, y, z, ms = 500, arc = 1) => { const [x0, y0, z0] = [a.x, a.y, a.z], t = a.tk = (a.tk || 0) + 1; return m.tween(ms, u => { if (t === a.tk) a.put(x0 + (x - x0) * u, y0 + (y - y0) * u + Math.sin(u * PI) * arc, z0 + (z - z0) * u); }); },
      run: async (pts, v = 7) => { let L = 0; const l = [{ x: a.x, z: a.z }, ...pts].map((o, i, arr) => { if (i) L += Math.hypot(o.x - arr[i - 1].x, o.z - arr[i - 1].z); return { x: o.x, z: o.z, d: L }; }); a.walk = 1; try { await m.tween(L / v * 1000, u => { const d = u * L; let i = 1; while (i < l.length - 1 && l[i].d < d) i++; const p0 = l[i - 1], p1 = l[i], k = (d - p0.d) / (p1.d - p0.d || 1), x = p0.x + (p1.x - p0.x) * k, z = p0.z + (p1.z - p0.z) * k, w = Math.abs(z - Z - BZ) < .9 ? arch(x - X) : 0; a.hop = Math.abs(Math.sin(d * 2.2)) * .16; a.put(x, w, z, Math.atan2(p1.x - p0.x, p1.z - p0.z)); }); } finally { a.walk = 0; a.hop = 0; } a.sync(); } }; return a; };
    const goats = SZ.map((k, i) => { const st = {}, r = m.prop(p => { goat(p, { c: FUR[i], legs: false }); for (const s of [-1, 1]) p.part(0, .62, 0, t => { for (const [x, z] of [[.24, .36 * s], [-.24, -.42 * s]]) t.at(x, 0, z, 0, y => leg(y, FUR[i])); }, (g, t) => { g.rotation.x = st.a && st.a.walk ? Math.sin(t * 13) * .5 * s : 0; }); }, X, 0, Z, { s: SIZE[i], sr: SIZE[i] * .9 }); return (st.a = actor([r], SIZE[i])); });
    const home = () => goats.forEach((g, i) => { g.pick(0); g.put(X + [-6.5, -8.2, -10.4][i], 0, Z + [.5, -.1, .3][i], .75); }), hide = () => goats.forEach(g => g.pick(9));
    m.prop(stream, X, 0, Z, { shadow: false }); const br = m.prop(bridge, X, 0, Z + BZ, { shadow: false }); m.prop(bigTree, X + 9.2, 0, Z + .9); m.prop(p => { for (const [x, z, s] of [[6.2, .1, 1.3], [7.4, 2.6, 1], [10.6, 2.4, 1.2], [5.8, 2.9, 1.1], [11, -.4, 1.1]]) tuft(p, x, z, s); p.flowers(7.6, .6, 4, 2.6, 1.4); }, X, 0, Z, { shadow: false }); home();
    const tr = actor(FE.map(f => m.prop(p => troll(p, f), X, 0, Z)), 1), mood = f => tr.pick(FE.indexOf(f)); let place = '', used = {};
    const tsay = async t => { let on = true; const k = async () => { while (on) { await tr.jump(.22, 340); await m.nap(60); } }; k().catch(() => {}); try { await m.say(t, 'troll'); } finally { on = false; } };
    const SPOT = { under: [0, -.3, BZ + .55], on: [lv === 3 ? 1.4 : 0, arch(lv === 3 ? 1.4 : 0), BZ], behind: [10.6, 0, -.3] }, sit = (k, ms = 480) => { place = k; const [x, y, z] = SPOT[k]; return ms ? tr.to(X + x, y, Z + z, ms, 1.6) : (tr.tk = (tr.tk || 0) + 1, tr.put(X + x, y, Z + z)); };
    const hold = s => { C.freeze(true); m.shot(s || V()); }, V = o => ({ x: X, z: Z + 5.6, y: 1.9, yaw: 0, dist: 23, pitch: .52, ...o }), AT = { x: X, z: Z + 10.5 }, padOf = o => { const s = C.W.pads.find(x => x.o === o); return s && s.pad; };
    const bounce = async o => { const r = padOf(o); if (r) await m.tween(450, u => { r.g.position.y = .14 + Math.sin(u * PI) * .8; }); };
    const cast = (i, pose = 'stand') => ({ y: 1, build: p => p.at(0, .14, 0, 0, r => { if (pose === 'walk') doing('walk', FUR[i])(r); else r.at(0, 0, 0, pose === 'stand' ? .7 : .9, x => goat(x, { c: FUR[i], pose })); }, SIZE[i]) });
    const wrongWord = (seen, k) => m.say([vi(seen), T.again, ...word(k)]), hear = (a, l, swap) => { let r = l; if (swap) do r = G.shuffle(l.slice()); while (r[0] === l[0]); return r; };

    // ---------- mở truyện: yêu quái ló ra, bắt đi khẽ
    mood('angry'); sit('under', 0); C.freeze(true); await m.walk(X - 5.6, Z + 6.4); P.yaw = 2.4; m.shot({ x: X, z: Z + 1.6, y: 1.5, yaw: 0, dist: 14, pitch: .34 }); await m.nap(500); sit('on', 600).catch(() => {}); await tsay([T.noisy, T.secret]); await sit('under'); hold();

    // ---------- 1. to, vừa, nhỏ
    hide();
    if (lv === 1) {
      const k = one(SZ); await m.choose({ key: 'nghe-' + k, label: 'Nghe: ' + W[k][0], at: AT, gap: 5.4, shot: V(), options: SZ.map((s, i) => ({ ok: s === k, k: s, ...cast(i) })), ask: a => m.say(a ? q(k) : [T.lead, q(k), q(k)]), explain: o => wrongWord(o.k, k), brief: () => m.say([q(k), ...word(k)]), after: async o => { await Promise.all([bounce(o), m.say(W[k][4])]); } });
    } else {
      const pose = lv === 3 ? G.shuffle(AC.slice()) : [], bins = SZ.map((s, i) => ({ id: s, a: pose[i], ...cast(i, pose[i]) })), it = (b, act) => ({ bin: b.id, k: act ? b.a : b.id, act, build: hay });
      const items = lv === 2 ? [...bins, one(bins)].map(b => it(b)) : (l => [it(l[0], 1), it(l[1], 1), it(l[2]), it(l[0])])(G.shuffle(bins.slice())), say = o => (o.act ? q(o.k) : EN(W[o.k][1])); let seen = false;
      await m.sort({ key: 'coi-' + lv, label: lv === 2 ? 'Nghe small, medium, big' : 'Nghe cỡ dê và việc dê đang làm', at: AT, gap: 5.6, shot: V(), bins, items, ask: () => { if (seen) return; seen = true; return m.say(T.hay); }, show: o => m.say(say(o)), explain: (o, b) => wrongWord(o.act ? b.a : b.id, o.k), brief: o => m.say([say(o), ...word(o.k)]), placed: async (o) => { const b = C.W.pads.find(s => s.o.id === o.bin); const h = m.prop(hay, P.x, 2.4, P.z, { shadow: false }); await Promise.all([h.move(b.x + .9, 0, b.z + 1.1, 420, 1), bounce(b.o)]); h.remove(); } });
    }
    hold(); home();

    // ---------- 2. dựng cảnh đúng như câu nghe được
    {
      const want = { p: one(PO), ...(lv > 1 ? { f: one(FE) } : {}), ...(lv > 2 ? { a: one(AC) } : {}) }, ks = Object.keys(want), LIST = { p: PO, f: FE, a: AC }, now = {}; for (const k of ks) now[k] = one(but(LIST[k], want[k])); used = want;
      const start = { ...now }, acts = lv === 3 ? AC.map(a => m.prop(p => goat(p, { c: FUR[1], pose: a }), X, 0, Z, { s: 1.25 })) : []; if (lv === 3) { hide(); acts.forEach((r, i) => { const w = AC[i] === 'walk'; r.g.position.set(X + (w ? -2.5 : -9.5), .14 + (w ? arch(-2.5) : 0), Z + (w ? BZ : 1.5)); r.g.rotation.set(0, w ? PI / 2 : 1, w ? .42 : 0); if (w) r.g.rotation.order = 'ZYX'; }); }
      const act = a => { now.a = a; acts.forEach((r, i) => { r.g.visible = AC[i] === a; }); }, setK = async (k, v, ms) => { now[k] = v; if (k === 'p') await sit(v, ms); if (k === 'f') { mood(v); if (ms) await tr.jump(.35, 300); } if (k === 'a') act(v); };
      const tap = (k, v) => { setK(k, v, 450).catch(() => {}); };          // không bắt bé đợi: chạm ô khác được ngay
      if (now.f) mood(now.f); sit(now.p, 0); if (now.a) act(now.a); const L = ks.map(k => q(want[k])), ask = lv === 1 ? T.set1 : lv === 2 ? T.set2 : T.set3;
      await m.make({ key: 'canh-' + ks.map(k => want[k]).join('-'), label: 'Dựng cảnh: ' + ks.map(k => W[want[k]][0]).join(' '), shot: { x: 0, z: -2.4, y: 1.9, dist: 23, pitch: .52 }, okAt: [10.2, 4.4],
        build: api => { if (lv === 3) C.pal.spot = { x: X - 1.6, z: Z + 15.6 }; [['on', -6.4, -2.6], ['under', 0, -2], ['behind', 7.4, -2.6]].forEach(([k, x, z]) => api.pad(x, z, '', () => tap('p', k), { y: .5, color: '#8fd3ff', build: spotPic(k) }));
          if (lv > 1) FE.forEach((f, i) => api.pad((lv === 3 ? 5.3 : 0) + (i - 1) * (lv === 3 ? 2.1 : 3.9), lv === 3 ? [1.3, 4.9, 1.3][i] : 2.05, '', () => tap('f', f), { y: .6, color: '#ffd97a', build: face(f) })); if (lv > 2) AC.forEach((a, i) => api.pad(-6.9 + (i - 1) * 2.1, [1.3, 4.9, 1.3][i], '', () => tap('a', a), { y: .6, color: '#b7ec9c', build: doing(a, FUR[1], .82) })); },
        check: () => { const k = ks.find(x => now[x] !== want[x]); return k ? { k } : true; }, reset: () => { ks.forEach(k => setK(k, start[k], k === 'p' ? 300 : 0).catch(() => {})); }, wrong: () => { ks.forEach(k => setK(k, start[k], 0)); }, solve: async fast => { for (const k of ks) { if (!fast) await m.say(q(want[k])); await setK(k, want[k], fast ? 0 : 500); if (!fast) await m.nap(300); } },
        ask: a => m.say(a ? L : lv === 1 ? [ask, ...L, ...L] : [ask, ...L]), explain: ({ k }) => m.say([vi(now[k]), T.need, q(want[k]), W[want[k]][4]]), after: async () => { await tr.jump(); } });
      hold(); acts.forEach(r => r.remove()); home(); mood('angry'); await sit('under');
    }

    // ---------- 3. ba chú dê lần lượt qua cầu thật
    {
      const ord = lv === 1 ? SZ : G.shuffle(SZ.slice()), L = ord.map((k, i) => turn(i, k)), said = hear(0, L, lv === 3), END = [[5.9, 3.3], [7.8, 3.9], [10.6, 3.2]]; hide();
      await m.order({ key: 'quacau-' + ord.join('-'), label: 'Xếp: ' + ord.join(', '), at: AT, gap: 5.4, shot: V(), lift: false, items: SZ.map((k, i) => ({ k, i, pos: ord.indexOf(k), ...cast(i) })), ask: () => m.say([T.cross, ...said]), explain: (o, p) => m.say([vi(o.k), ...(lv === 1 && !p ? [T.first] : []), T.need, L[p], MEAN[p]]), brief: (o, p) => m.say([T.need, L[p]]),
        placed: async (o, p) => {
          const r = padOf(o), g = goats[o.i]; r.g.visible = false; g.pick(0); g.put(r.g.position.x, 0, r.g.position.z, -1.2); const shake = t => { br.g.position.y = .14 + (Math.abs(g.x - X) < HB && g.walk ? Math.abs(Math.sin(t * 13)) * .05 * SIZE[o.i] : 0); }; C.W.ticks.add(shake);
          try { await Promise.all([g.run([{ x: Math.max(g.x - 1.2, X - 6.6), z: Z + 9.3 }, { x: X - 7.6, z: Z + 9 }, { x: X - 8.8, z: Z + 5 }, { x: X - 7, z: Z + BZ }, { x: X - 5, z: Z + BZ }, { x: X + 5.6, z: Z + BZ }, { x: X + END[o.i][0], z: Z + END[o.i][1] }], [10, 9.2, 8.4][o.i]), m.say(L[p])]); } finally { C.W.ticks.delete(shake); br.g.position.y = .14; } g.put(g.x, 0, g.z, -.5);
        } });
    }

    // ---------- giữa truyện: yêu quái trượt chân, lộ ra đàn vịt con
    const nest = actor([m.prop(p => { duck(p, -.55, 0, 0, .3, .8); duck(p, .1, 0, .3, 0, .8); duck(p, .7, 0, -.05, -.4, .8); }, X, 0, Z, { shadow: false })], 1); nest.put(X, 0, Z + .6);
    {
      C.freeze(true); C.pal.spot = { x: X + 5.4, z: Z + 7 }; await m.walk(X - 5.2, Z + 5.8); P.yaw = 2.2; m.shot({ x: X, z: Z + 2.2, y: 1.3, yaw: 0, dist: 14, pitch: .38 }); await sit('on', 600); await m.nap(350);
      G.sfx('pop'); await m.tween(750, u => { tr.rx = u * PI * 2; tr.put(X, arch(0) + (-.62 - arch(0)) * u + Math.sin(u * PI) * 1.3, Z + BZ + 2.7 * u); }); tr.rx = 0; mood('sad');
      const sp = m.prop(p => { for (let i = 0; i < 9; i++) { const a = i * .7; p.cone(Math.cos(a) * 1.1, 0, Math.sin(a) * .9, .24, 1.1 + (i % 3) * .4, '#ffffff', { seg: 5, rz: -Math.cos(a) * .6 }); } }, X, 0, Z + BZ + 2.7, { shadow: false }); G.sfx('star'); m.tween(700, u => { sp.g.scale.set(.6 + u * .8, Math.sin(u * PI) * 1.4 + .01, .6 + u * .8); }).then(() => sp.remove(), () => {});
      await m.say([EN(W.fall[1]), W.fall[2]]); await Promise.all([nest.to(X + 2, 0, Z + 4.1, 1100, .15), m.say(T.ducks)]); tr.ry = .5; tr.sync(); await tsay(T.why); mood('happy'); await nest.to(tr.x, tr.y + 1.95, tr.z, 600, 1.4); G.sfx('star');
      const ride = () => { if (nest.onHead) nest.put(tr.x, tr.y + tr.hop + 1.95, tr.z, tr.ry); }; nest.onHead = true; ticks(ride); goats.forEach((g, i) => g.jump(.8, 500 + i * 90).catch(() => {})); await m.say(T.kind);
      await tr.to(X + 4.4, 0, Z + 3.4, 550, 1.4); tr.ry = 0; tr.sync(); C.pal.spot = null; hold();
    }

    // ---------- 4. gọi đàn dê ngoài đồng: đúng việc đang làm (mức 3: đúng cả cỡ)
    {
      const a = one(but(AC, used.a)), z = one(['small', 'big']), o = but(AC, a), far = z === 'small' ? 'big' : 'small', mk = (act, size) => ({ act, size, ok: act === a && (lv < 3 || size === z) }), l = lv === 1 ? [mk(a), mk(a), mk(o[0]), mk(o[1]), mk(one(o))] : lv === 2 ? [mk(a), mk(a), mk(a), mk(o[0]), mk(o[0]), mk(o[1]), mk(o[1])] : [mk(a, z), mk(a, z), mk(a, far), mk(a, far), mk(o[0], z), mk(o[1], z), mk(one(o), far)];
      const s = k => (k === 'small' ? .62 : k === 'big' ? 1.28 : .95), J = () => Math.random() * .6 - .3, spots = G.shuffle([[-8.6, 7], [-3.2, 6.7], [3.2, 6.7], [8.6, 7], [-7.2, 11.4], [7.2, 11.4], [0, 9.4]].slice(0, lv === 1 ? 6 : 7)).map(([x, y]) => ({ x: X + x + J(), z: Z + y + J() })), say = lv === 3 ? [q(z), q(a)] : [q(a)], FREE = [[5, 3.6], [10.4, 3.7], [6.3, .4]]; let nf = 0;
      hide(); tr.put(X + 7.6, 0, Z + 2.6, 0);
      await m.collect({ key: 'goi-' + a + (lv === 3 ? '-' + z : ''), label: 'Tìm hết: ' + (lv === 3 ? W[z][0] + ' ' : '') + W[a][0], at: { x: X, z: Z + 9.6 }, spots, shot: V({ z: Z + 7.4, y: 1.6, pitch: .62 }), items: l.map((e, i) => ({ ...e, y: .9, build: doing(e.act, FUR[e.size === 'small' ? 0 : e.size === 'big' ? 2 : i % 3], s(e.size)) })), ask: () => m.say([lv === 3 ? T.call2 : T.call, ...say]),
        explain: e => (e.act !== a ? wrongWord(e.act, a) : wrongWord(e.size, z)), found: async e => { const r = m.prop(p => goat(p, { c: FUR[e.size === 'small' ? 0 : e.size === 'big' ? 2 : 0] }), P.x, 0, P.z, { s: s(e.size), ry: PI * .9 }); G.sfx('pop'); const [fx, fz] = FREE[nf++ % 3]; await r.move(X + fx, 0, Z + fz, 650, 2); } });
    }
    if (lv === 2) hold(); goats.forEach((g, i) => { g.pick(0); g.put(X + [5.6, 7, 9.6][i], 0, Z + 5.4, 0); });

    // ---------- 5 (mức 2). yêu quái hôm nay thấy thế nào
    if (lv === 2) { const k = one(but(FE, used.f)); hide(); await m.choose({ key: 'nghe-' + k, label: 'Nghe: ' + W[k][0], at: AT, gap: 5.4, shot: V(), options: FE.map(f => ({ ok: f === k, k: f, y: 1.2, build: frame(f) })), ask: a => m.say(a ? q(k) : [T.lead, q(k)]), explain: o => wrongWord(o.k, k), brief: () => m.say([q(k), ...word(k)]), after: async o => { await Promise.all([bounce(o), m.say(W[k][4])]); } }); goats.forEach(g => g.pick(0)); }

    // ---------- đi bộ tới Thư Viện, cả đoàn nối đuôi theo sau
    const K = C.blocks.library, LX = K.x, LZ = K.z; let follow = true, crumbs = []; const line = [...goats, tr];
    ticks(() => { if (!follow) return; const h = crumbs[0]; if (!h || Math.hypot(h.x - P.x, h.z - P.z) > 14) crumbs = Array.from({ length: 60 }, (_, i) => ({ x: P.x - i * .34, z: P.z + 1 + i * .2 })); if (Math.hypot(crumbs[0].x - P.x, crumbs[0].z - P.z) > .4) { crumbs.unshift({ x: P.x, z: P.z }); crumbs.length = Math.min(crumbs.length, 62); }
      line.forEach((a, i) => { const c = crumbs[Math.min(crumbs.length - 1, [8, 15, 24, 35][i])], dx = c.x - a.x, dz = c.z - a.z, d = Math.hypot(dx, dz), go = d > .5; a.walk = go ? 1 : 0; a.hop = go ? Math.abs(Math.sin(C.now * 9 + i)) * .22 : 0; const k = d > 25 ? 1 : .14; if (go) a.put(a.x + dx * k, 0, a.z + dz * k, Math.atan2(dx, dz)); else a.sync(); }); });
    m.prop(book, LX, 0, LZ + 1.3, { shadow: false }); const rows = lv === 3 ? hear(0, TALE, true) : TALE;
    await m.go({ x: LX, z: LZ + 13.5 }, { say: [T.go, T.follow], icon: '📖' }); follow = false;
    { const S = [[-7.6, 2.6], [-9.3, 4.4], [-10.6, 7.2], [8.6, 3]]; line.forEach((a, i) => { a.run([{ x: LX + (i < 3 ? -11.4 : 11.6), z: LZ + 12 }, { x: LX + S[i][0], z: LZ + S[i][1] }], 10).then(() => a.put(a.x, 0, a.z, i < 3 ? .7 : -.6), () => {}); }); }
    const LAT = { x: LX, z: LZ + 10.2 }, LV = { x: LX, z: LZ + 5.4, y: 2.1, dist: 23, pitch: .48 }, page = async (k, i) => { const r = m.prop(scene(k), P.x, 2.6, P.z, { shadow: false }); await r.move(LX + (i - 1) * 4.15, .46, LZ + 1.95, 700, 2); G.sfx('star'); return r; };

    // ---------- 5 (mức 3). hình nào còn thiếu
    if (lv === 3) {
      const i = rnd(3), left = [0, 1, 2].filter(x => x !== i), pre = left.map(j => { const r = m.prop(scene(ST[j]), LX + (j - 1) * 4.15, .46, LZ + 1.95, { shadow: false }); return r; });
      await m.choose({ key: 'thieu-' + ST[i], label: 'Hình còn thiếu: ' + FNL[i], at: LAT, gap: 5.4, shot: LV, options: ST.map((k, j) => ({ ok: j === i, k, y: 1.2, build: scene(k) })), ask: () => m.say([T.miss, ...left.map(j => TALE[j])]), explain: o => m.say([vi(o.k), T.heard, BAD[i ? 1 : 0]]), after: async o => { const [r] = await Promise.all([page(o.k, i), m.say(TALE[i])]); pre.push(r); } });
      hold(LV); await m.nap(500); pre.forEach(r => r.remove());
    }

    // ---------- câu cuối: kể lại cả câu chuyện
    await m.order({ key: 'kechuyen-' + lv, label: 'Kể lại chuyện ba chú dê', at: LAT, gap: lv === 3 ? 4.9 : 5.4, shot: LV, items: [...ST, ...(lv === 3 ? ['sleep'] : [])].map((k, i) => ({ k, pos: i < 3 ? i : null, y: 1.2, build: scene(k) })), ask: () => m.say([T.tale, ...rows]), explain: (o, p) => m.say([vi(o.k), BAD[Math.min(p, 1)], T.need, TALE[p]]), brief: (o, p) => m.say([T.need, TALE[p]]),
      placed: async (o, p) => { const r = padOf(o); r.g.visible = false; await Promise.all([page(o.k, p), m.say(TALE[p])]); } });

    // ---------- kết: vịt con nhảy lên nóc sách, yêu quái tặng truyện
    C.freeze(true); C.pal.spot = { x: LX + 2.1, z: LZ + 6 }; m.shot({ x: LX, z: LZ + 2.4, y: 2.5, yaw: 0, dist: 17, pitch: .3 }); await m.walk(LX - 2.1, LZ + 5.6); P.yaw = 0; nest.onHead = false; nest.ry = 0; await nest.to(LX + 4.6, 4.8, LZ + .8, 900, 1.5); G.sfx('win');
    const col = ['#ff8fab', '#ffd23f', '#7ed957', '#6cc4f5', '#b48cff', '#ff9f43']; col.forEach((c, i) => { const x = LX + (i < 3 ? -7.3 - i : 4.3 + i), r = m.prop(p => { p.ball(0, 0, 0, .42, c, { seg: 9, sy: 1.2 }); p.cyl(0, -1.4, 0, .025, 1, '#ffffff', { seg: 4 }); }, x, .8, LZ + .6, { shadow: false }); r.move(x, 3.6 + (i % 3) * 1.1, LZ + .6, 1300 + i * 120).catch(() => {}); });
    m.play('cheer', 1500).catch(() => {}); const w = C.who('nlibrary'); if (w) w.anim = 'cheer'; line.forEach((a, i) => { const k = () => a.jump(.7, 420 + i * 40); k().then(k).then(k).catch(() => {}); }); await tsay(T.gift);
  }

  const lines = () => [...Object.values(T), ...BAD, ...TALE, ...MEAN, ...Object.keys(W).flatMap(k => [W[k][0] && q(k), W[k][1] && EN(W[k][1]), vi(k), ...(W[k][3] ? word(k) : [])]).filter(Boolean), ...[0, 1, 2].flatMap(i => SZ.map(k => turn(i, k)))];
  C.mission({ id: 'c_goats', kid: 'bum', area: 'en', skill: 'en.truyen', thay: 'ch_goats', title: 'Ba Chú Dê Qua Cầu', icon: '🐐', giver: 'nfarm', levels: 3, total: [5, 6, 6],
    story: h => [`Chào ${h}! Ba chú dê muốn qua cầu để ăn cỏ.`, 'Nhưng có một yêu quái canh cầu. Con nghe tiếng Anh rồi giúp dê nhé.'], end: 'Ba chú dê qua cầu hết rồi! Con nghe tiếng Anh giỏi lắm!', quai, steps, lines });
})();


// Nhiệm vụ "Bạn ếch và hòn đá biết cười" (c_hop, thay bài cũ "Đường Nhảy Số"): bé cõng bạn ếch đưa thư, tự nhảy từng bước trên các hòn đá có số giữa suối.
// Nhảy thêm sang phải, nhảy lùi sang trái, đếm từ hòn kế bên. Đá cứ chạy lạc số; bất ngờ: Rái Cá mê đá, đội một hòn trốn trong hàng.
(function () {
  const C = G.CITY, N = G.NUM, PI = Math.PI, INK = '#2b2140', SP = 2.3, HW = 2.1, EDGE = 2.35, TOP = .55;
  const cap = s => s[0].toUpperCase() + s.slice(1), rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), pick = a => a[rnd(0, a.length - 1)], range = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i), clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const RAIN = ['#ff7a6b', '#ff9f43', '#ffd23f', '#7ed957', '#5fd0b5', '#6cc4f5', '#8f7bff', '#ff9ec4', '#ff7aa2'];

  // ---------- kho câu của bài cũ: p = { s: đang đứng, k: số bước, d: 1 thêm | -1 lùi }
  const tgt = p => p.s + p.d * p.k, ALL = range(0, 20).flatMap(s => range(1, 5).flatMap(k => [1, -1].map(d => ({ s, k, d })))).filter(p => tgt(p) >= 0 && tgt(p) <= 20);
  const pool = (d, lv) => ALL.filter(p => { const t = tgt(p); if (p.d !== d) return false; if (d > 0) return lv === 1 ? p.k <= 3 && t <= 10 && p.s >= 1 : lv === 2 ? p.k >= 2 && p.k <= 4 && t >= 8 : p.k >= 3 && t >= 10; return lv === 1 ? p.k <= 2 && p.s <= 10 : lv === 2 ? p.k >= 2 && p.k <= 3 : p.k >= 3; });
  const pid = p => 'hop:' + p.s + (p.d > 0 ? '+' : '-') + p.k, ten = p => `${p.s} ${p.d > 0 ? '+' : '−'} ${p.k}`;

  // ---------- lời: S và phần đầu của T lấy nguyên văn từ bài cũ và các nhiệm vụ đã có giọng
  const S = {
    q: p => `Bạn ếch đang ở số ${N[p.s]}, ${p.d > 0 ? 'nhảy thêm' : 'nhảy lùi'} ${N[p.k]} bước thì tới số mấy?`, so: p => `${cap(N[p.s])} ${p.d > 0 ? 'nhảy thêm' : 'nhảy lùi'} ${N[p.k]} bước là ${N[tgt(p)]}.`,
    o: n => `Con đang ở số ${N[n]}.`, thu: n => `Có thư cho nhà số ${N[n]} đây!`, cho: n => `Chỗ này là của số ${N[n]}.`, sau: n => `Liền sau số ${N[n - 1]} là số ${N[n]}.`, lui: k => `Rồi con nhảy lùi ${N[k]} bước.`, them: k => `Con nhảy thêm ${N[k]} bước nhé.`,
  };
  const T = {
    da: 'Mỗi hòn đá là một số.', right: 'Nhảy thêm thì đi sang phải, số to hơn.', left: 'Nhảy lùi thì đi sang trái, số nhỏ hơn.', dirR: 'Nhảy thêm là đi sang phải nhé.', dirL: 'Nhảy lùi là đi sang trái nhé.', stay: 'Bạn ếch phải nhảy đi chứ, không đứng yên.', less: 'Con nhảy thiếu một bước rồi.', more: 'Con nhảy thừa một bước rồi.',
    skip: 'Hòn đá bạn ếch đang đứng thì không đếm, mình đếm từ hòn đá kế bên.', count: 'Mình cùng đếm từng bước nhé.', why: 'Con biết vì mình đếm đúng số bước nhảy.', again: 'Con chọn lại nào.', far: 'Giỏi lắm! Mình nhảy xa hơn nhé.', qua: 'Bạn ếch qua suối rồi!', half: 'Con mới nhảy tới thôi. Còn phải nhảy lùi nữa.', theo: 'Con đi theo chấm vàng nhé.', nha: 'Con mang thư tới đúng nhà nhé.', lo: 'Hì hì! Cậu tìm ra tớ rồi!',
    cuoi: 'Hi hi hi! Hòn đá này biết cười kìa!', chay: 'Ôi! Đá chạy lung tung, lạc hết cả rồi!', dat: 'Con đặt đá về đúng số nhé.', pho: 'Có thư gửi sang phố bên kìa!', du: 'Ai cũng có thư rồi!', may: 'Nhảy thêm hay nhảy lùi, mấy bước?', ve: 'Mình về suối tìm hòn đá biết cười nhé.', sai: 'Có một hòn đá mang sai số.', tim: 'Con tìm hòn đá đó nhé.', dung: 'Hòn đá này đúng chỗ rồi.',
    rai: 'Tớ là Rái Cá. Tớ mê đá lắm!', loi: 'Tớ làm lạc hết số. Tớ xin lỗi nhé!', ban: 'Không sao đâu! Cậu nhảy cùng chúng tớ nhé!', reu: 'Rêu che hết số rồi. Con tự đếm bước nhé.', toi: 'Con nhảy tới nhà đó nhé.', la: 'Cậu lên lá súng đi, tớ đẩy cho!',
  };
  // giảng đúng chỗ sai: bé tới số n
  const saiO = (p, n) => { const e = (n - p.s) * p.d; return e === 0 ? [T.stay, p.d > 0 ? T.dirR : T.dirL] : e < 0 ? [p.d > 0 ? T.dirR : T.dirL, T.count] : e === p.k - 1 ? [T.less, T.skip] : e === p.k + 1 ? [T.more, T.count] : [T.skip, T.count]; };

  // ---------- hình
  const stone = (p, i = 0) => { p.ball(0, 0, 0, 1.04, i % 2 ? '#dfe4ee' : '#c6cedd', { seg: 16, sy: .54 }); p.ball(-.62, .06, .5, .3, '#eef1f7', { seg: 7, sy: .5 }); };
  const so = (p, n) => p.sign(0, .25, .99, String(n), { w: n > 9 ? 1.3 : 1, h: 1, rx: -1.02, bg: 'none', board: false });
  const moss = p => { p.ball(0, .1, .1, .98, '#6fbf4f', { seg: 12, sy: .5 }); for (const [x, z] of [[-.5, .5], [.45, .6], [0, .75], [.7, .1], [-.75, 0]]) p.ball(x, .32, z, .3, '#8bd866', { seg: 7, sy: .6 }); };
  const letter = (p, y = 0) => { p.box(0, y, 0, 1.5, 1, .1, '#fffaf0'); for (const s of [-1, 1]) p.box(s * .36, y + .62, .06, .9, .07, .04, '#e0a9a0', { rz: s * .62 }); p.ball(0, y + .52, .08, .14, '#ff5d6c', { seg: 7, sz: .5 }); };
  const frog = p => {
    p.ball(0, .42, 0, .56, '#6fd65a', { seg: 13, sy: .78, sz: .95 }); p.ball(0, .36, .26, .38, '#fff3c4', { seg: 9, sy: .75, sz: .72 }); for (const s of [-1, 1]) { p.ball(s * .52, .2, .1, .27, '#5cc94a', { seg: 8, sy: .75, sz: 1.3 }); p.ball(s * .52, .05, .42, .19, '#5cc94a', { seg: 7, sy: .35, sz: 1.3 }); p.ball(s * .27, .92, .12, .22, '#6fd65a', { seg: 9 }); p.ball(s * .27, .95, .27, .14, '#ffffff', { seg: 8, sz: .6 }); p.ball(s * .26, .95, .36, .075, INK, { seg: 6 }); p.ball(s * .4, .58, .42, .08, '#ff9ec4', { seg: 6, sz: .5 }); }
    p.box(0, .54, .535, .3, .045, .04, '#a8434f'); p.soft(.02, .12, -.62, .95, .72, .42, '#c9824a', { b: .1 }); p.box(.02, .5, -.84, .97, .3, .05, '#a8612c'); for (const [x, r] of [[-.25, .2], [.05, -.1], [.3, .15]]) p.box(x, .72, -.62, .34, .34, .05, '#fffaf0', { rz: r }); p.cyl(0, 1.06, 0, .3, .14, '#3f73d8', { seg: 10 }); p.box(0, 1.06, .3, .4, .05, .24, '#2b57b0');       // túi thư sau lưng, mũ đưa thư
  };
  const otter = p => {                                                                                              // Rái Cá đứng dưới nước, hai tay giơ cao
    const B = '#96643f', L = '#e9c9a0'; p.ball(0, .35, 0, .62, B, { seg: 12, sy: 1.15, sz: .85 }); p.ball(0, .4, .28, .42, L, { seg: 9, sy: 1.1, sz: .7 }); p.ball(0, 1.22, .05, .52, B, { seg: 14, sy: .88 }); p.ball(0, 1.08, .4, .27, L, { seg: 9, sy: .72, sz: .7 }); p.ball(0, 1.2, .6, .1, INK, { seg: 7, sy: .75 }); p.box(0, .98, .59, .2, .05, .04, '#a8434f');
    for (const s of [-1, 1]) { p.ball(s * .42, 1.56, 0, .15, B, { seg: 7 }); p.ball(s * .2, 1.33, .47, .085, INK, { seg: 7 }); p.ball(s * .18, 1.37, .54, .03, '#ffffff', { seg: 5 }); p.ball(s * .33, 1.13, .43, .09, '#ff9fb2', { seg: 6, sz: .5 }); for (const k of [0, 1]) p.box(s * .42, 1.08 - k * .09, .5, .34, .02, .02, '#ffffff', { rz: s * (.12 - k * .3) }); p.cyl(s * .56, .62, .05, .14, .75, B, { seg: 7, rz: -s * .32 }); p.ball(s * .8, 1.34, .05, .17, '#7d5131', { seg: 7 }); }
    p.ball(.2, .1, -.85, .2, '#7d5131', { seg: 8, sz: 2.6 });
  };
  // Quái Rêu: cục rêu tròn mắt lồi, một tay quệt rêu lên hòn đá
  const quaiReu = p => {
    const G1 = '#57a845', G2 = '#93dc6a', D = '#3f8a3a'; p.ball(0, 1, 0, 1, G1, { seg: 12, sy: .84 }); p.ball(0, 1.42, .06, .92, G2, { seg: 9, sy: .5 }); p.cone(.05, 1.85, -.1, .13, .5, D, { seg: 4, rz: -.2 });
    for (const [s, r, h] of [[-1, .4, 1.97], [1, .31, 1.88]]) { p.ball(s * .38, h, .5, r, '#ffffff', { seg: 8 }); p.ball(s * .31, h + s * .04, .5 + r * .82, r * .42, INK, { seg: 5, sz: .6 }); p.ball(s * .5, .26, .84, .34, G2, { seg: 6, sy: .78, sz: 1.2 }); }
    p.box(0, 1.02, .97, .84, .1, .08, INK); p.box(-.18, .95, 1, .18, .14, .06, '#ffffff'); p.ball(.2, .95, 1, .17, '#ff7a9c', { seg: 5, sy: 1.1, sz: .5 });
    p.cyl(.82, .95, .2, .12, .6, D, { seg: 5, rz: -1.1, rx: .3 }); p.ball(1.36, 1.14, .42, .38, '#d5dae5', { seg: 8, sy: .8 }); p.ball(1.32, 1.38, .4, .33, G2, { seg: 5, sy: .5 }); p.sign(1.38, .92, .81, '?', { w: .42, h: .42, bg: 'none', board: false });
    p.cyl(-.82, .95, .2, .12, .6, D, { seg: 5, rz: 1.1, rx: .3 }); p.ball(-1.36, 1.24, .4, .22, G2, { seg: 5 });
  };
  const lotus = c => p => { p.cyl(0, 0, 0, .62, .07, '#4fb356', { seg: 12 }); for (const [n, r, rx, y, col] of [[8, .36, .95, .2, c], [6, .2, .5, .34, '#fff4fa']]) for (let i = 0; i < n; i++) p.at(0, 0, 0, i * 2 * PI / n + r, q => q.ball(0, y, r, .13, col, { seg: 6, sy: 2.7, sz: .7, rx })); p.ball(0, .3, 0, .15, '#ffd23f', { seg: 7 }); };
  const leaf = p => { p.cyl(0, 0, 0, 1.1, .12, '#4fb356', { seg: 20, r2: 1.2 }); p.cyl(0, .06, 0, 1.02, .1, '#7ed46a', { seg: 20 }); for (let i = 0; i < 6; i++) p.box(Math.cos(i * 1.047) * .5, .13, Math.sin(i * 1.047) * .5, .9, .05, .06, '#4fb356', { ry: -i * 1.047 }); };
  const hom = (n, c) => p => { p.cyl(0, 0, -2.9, .28, 2.7, '#8a5a34', { seg: 8 }); p.soft(0, 2.6, -2.9, 3, 2.2, 1.6, c, { b: .3 }); p.box(0, 4.05, -2.08, 1.9, .24, .08, INK); p.box(1.62, 3.4, -2.9, .12, 1.1, .12, '#ffd23f'); p.box(1.62, 4.2, -2.62, .1, .42, .6, '#ffd23f'); if (n != null) p.sign(0, 2.7, -2.03, String(n), { w: 1.7, h: 1.2, bg: '#fffaf0', frame: '#ffffff' }); for (const s of [-1, 1]) p.bush(s * 1.2, -2.6, .7); };   // hòm thư to như ngôi nhà nhỏ
  const phep = p => `🐸${p.s} ${p.d > 0 ? '➡️' : '⬅️'} 👣${p.k}`;

  // ---------- dòng suối và hàng đá. Bé bước dọc hàng đá thì thành cú nhảy từ hòn này sang hòn kia; vào suối, ra bờ đều nhảy
  function stream(m, bx, RZ) {
    const P = C.player, W = C.W, X = i => bx + (i - 4) * SP, near = x => clamp(Math.round((x - bx) / SP) + 4, 0, 8), auto = () => C.auto && C.auto !== 'walk';
    const r = { X, on: true, lo: 0, at: -1, src: -1, cell: [], onland: null, thang: false }; let mode = 'bank', leap = null, lx = P.x, out = 0, now = 0, nd = 0;
    m.prop(p => {
      const w = 22.4, end = w / 2; for (const [k, c, y] of [[HW + .35, '#f0d9a2', .27], [HW, '#4fbdec', .3], [HW - .5, '#74d0f5', .32]]) { p.slab(0, 0, w - HW * 2, k * 2, c, y); for (const s of [-1, 1]) p.disc(s * (end - HW), 0, k, c, y - .003 * s, { seg: 26 }); }
      for (const s of [-1, 1]) { for (const [a, z, q] of [[0, -.9, .75], [.35, .3, .85], [0, 1.4, .6]]) p.ball(s * (end + .1 + a), .15, z, q, a ? '#b9c1d0' : '#d5dae5', { seg: 9, sy: .7 }); for (let i = 0; i < 3; i++) { p.cyl(s * (end - .7 + i * .22), 0, -1.9 + i * .1, .05, 1.3 + i * .3, '#4aa84e', { seg: 4 }); p.ball(s * (end - .7 + i * .22), 1.35 + i * .3, -1.9 + i * .1, .1, '#a8612c', { seg: 6, sy: 2 }); } }
      for (let i = 0; i < 9; i++) { p.cyl((i - 4) * SP, 0, -3.4, .08, .8, '#8a5a34', { seg: 5 }); p.soft((i - 4) * SP, .75, -3.4, 1, .75, .8, RAIN[i], { b: .16 }); p.box((i - 4) * SP, 1.18, -2.98, .6, .1, .04, INK); }   // hòm thư nhỏ sau mỗi hòn đá
      p.part(0, .31, 0, q => { for (let i = 0; i < 12; i++) q.box(-9 + i * 1.55, 0, i % 2 ? 1.5 : -1.5, .8, .03, .1, '#ffffff', { flat: 1 }); }, (g, t) => { g.position.x = Math.sin(t * .5) * .7; });
    }, bx, 0, RZ, { shadow: false });
    const drops = range(0, 2).map(() => { const d = m.prop(p => { for (let i = 0; i < 9; i++) p.ball(Math.cos(i * .7) * 1.05, .1 + (i % 3) * .2, Math.sin(i * .7) * 1.05, .15, i % 2 ? '#ffffff' : '#9fe0fb', { seg: 5 }); }, bx, -3, RZ, { shadow: false }); d.t = 9; return d; });
    r.splash = x => { const d = drops[nd++ % 3]; d.t = 0; d.g.position.x = x; };
    const H = i => { const c = r.cell[i]; return c ? c.h : 0; };
    const land = i => { if (r.at === i) return; r.at = i; const c = r.cell[i]; if (c) c.t = 0; G.sfx('pop'); r.splash(X(i)); if (r.src >= 0) r.cell.forEach((k, j) => { if (k.foam) k.foam.g.visible = j !== r.src && (j - r.src) * (j - i) <= 0; }); if (r.onland) r.onland(i); };
    const put = y => { const a = C.hero.a.root.position; a.x = P.x; a.z = P.z; a.y += y; if (P.held) { P.held.position.x = P.x; P.held.position.z = P.z; P.held.position.y += y; } };
    const tick = (t, dt) => {
      now = t; if (P.held && r.thang) P.held.rotation.y = 0; for (const d of drops) if (d.t < 1) { d.t += dt * 2.2; d.g.position.y = .2 + Math.sin(Math.min(1, d.t) * PI) * .9; d.g.scale.setScalar(.5 + d.t * .9); if (d.t >= 1) d.g.position.y = -3; }
      for (const c of r.cell) { if (c.t < 1) c.t = Math.min(1, c.t + dt * 2.6); const y = .3 + c.h - TOP - Math.sin(c.t * PI) * .16; for (const g of [c.st, c.num, c.reu]) if (g) g.g.position.y = y; }
      const pal = C.pal; if (Math.abs(pal.x - bx) < 11.8 && Math.abs(pal.z - RZ) < EDGE + .5) { pal.z = RZ + EDGE + .5; pal.a.root.position.z = pal.z; }
      if (!r.on || P.car) { mode = 'bank'; leap = null; return; }
      const inside = Math.abs(P.x - bx) < 11.6 && Math.abs(P.z - RZ) < EDGE;
      if (auto()) { if (inside && Math.abs(P.z - RZ) < .6) { const i = near(P.x); land(i); put(H(i)); } return; }
      if (leap) {
        leap.t += dt; const u = Math.min(1, leap.t / .42); P.x = leap.x0 + (leap.x1 - leap.x0) * u; P.z = leap.z0 + (leap.z1 - leap.z0) * u; put(leap.h0 + (leap.h1 - leap.h0) * u + Math.sin(u * PI) * 1.15);
        if (u >= 1) { mode = leap.to; if (mode === 'row') { lx = P.x; r.at = -1; land(near(P.x)); } else G.sfx('pop'); leap = null; } return;
      }
      const path = P.path, end = path && path.pts[path.pts.length - 1];
      if (path && !path._suoi && Math.abs(end.x - bx) < 11.6 && Math.abs(end.z - RZ) < 1.7) { path._suoi = true; const i = near(end.x); path.pts = [{ x: X(i), z: RZ }]; path.near = .2; }                             // chạm gần hòn nào thì tới đúng hòn đó
      if (mode === 'bank') { if (inside) { const i = near(P.x); leap = { t: 0, x0: P.x, z0: P.z, x1: X(i), z1: RZ, h0: 0, h1: H(i), to: 'row' }; } return; }
      let go = 0; if (end) { if (!path._suoi) go = end.z < RZ ? -1 : 1; } else if (P.v > 2) { out = Math.abs(P.z - RZ) > Math.abs(P.x - lx) * 1.2 ? out + dt : 0; if (out > .12) go = P.z < RZ ? -1 : 1; } else out = 0;
      if (go) { const i = r.at < 0 ? near(lx) : r.at; out = 0; leap = { t: 0, x0: lx, z0: RZ, x1: X(i), z1: RZ + go * (EDGE + .45), h0: H(i), h1: 0, to: 'bank' }; P.x = lx; P.z = RZ; put(H(i)); return; }
      const v = 5.6 * dt; let x = clamp(lx + clamp(P.x - lx, -v, v), X(0), X(8)); if (!end && P.v < 3) x += (X(near(x)) - x) * Math.min(1, dt * 10); lx = P.x = x; P.z = RZ;
      const f = (x - bx) / SP + 4, i0 = Math.min(7, Math.floor(f)), u = f - i0; put(H(i0) + (H(i0 + 1) - H(i0)) * u + Math.abs(Math.sin(u * PI)) * .9); if (Math.abs(f - Math.round(f)) < .28) land(Math.round(f));
    };
    W.ticks.add(tick); m.clean(() => { W.ticks.delete(tick); r.on = false; });
    if (C.debug) C._suoi = r;
    const add = (c, i, v, o) => { c.h = TOP; c.st = m.prop(p => stone(p, i), X(i), 0, RZ, { shadow: false }); if (o.reu) c.reu = m.prop(moss, X(i), 0, RZ, { shadow: false }); else c.num = m.prop(p => so(p, v), X(i), 0, RZ, { shadow: false }); };
    // dựng lại hàng đá bắt đầu từ số lo. gap: chỗ trống; ext: đá do câu hỏi tự vẽ; reu: rêu che số; val: { vị trí: số khác }
    r.row = (lo, o = {}) => {
      r.cell.forEach(c => [c.st, c.num, c.reu, c.foam].forEach(g => g && g.remove())); r.lo = lo; r.src = -1;
      r.cell = range(0, 8).map(i => { const c = { h: 0, t: 1 }; if (!(o.gap || []).includes(i)) { if ((o.ext || []).includes(i)) c.h = TOP; else add(c, i, o.val && o.val[i] != null ? o.val[i] : lo + i, { reu: (o.reu || []).includes(i) }); } c.foam = m.prop(p => p.ring(0, 0, 0, 1.2, .1, '#ffffff', { rx: PI / 2, seg: 22 }), X(i), .34, RZ, { shadow: false }); c.foam.g.visible = false; return c; });
    };
    r.fill = async i => { const c = r.cell[i]; add(c, i, r.lo + i, {}); r.splash(X(i)); await m.tween(450, u => { c.h = TOP * u; }); };
    r.show = () => r.cell.forEach((c, i) => { if (c.reu) { c.reu.remove(); c.reu = null; c.num = m.prop(p => so(p, r.lo + i), X(i), 0, RZ, { shadow: false }); } });       // gạt rêu, hiện số
    r.bank = (x, d = 4.4) => (auto() ? (C.tp(x, RZ + d), m.nap(20)) : m.walk(x, RZ + d));
    r.to = i => (auto() ? (C.tp(X(i), RZ), m.nap(20)) : m.walk(X(i), RZ));
    return r;
  }

  C.mission({ id: 'c_hop', kid: 'bum', area: 'so', skill: 'so.tia', title: 'Bạn ếch và hòn đá biết cười', icon: '🐸', giver: 'npark', thay: 'ch_hop', quai: quaiReu, levels: 3, total: [5, 6, 6],
    story: h => [`${h} ơi, bạn ếch đưa thư mà túi nặng quá!`, 'Con cõng bạn ếch nhảy qua suối giúp cô nhé?'], end: [T.qua, 'Thư tới đủ mọi nhà rồi. Cô cám ơn con!'],
    steps: async (m, lv) => {
      const B = C.blocks.park, P = C.player, bx = B.x, RZ = B.z + 5, r = stream(m, bx, RZ), X = r.X, ech = t => m.say(t, 'ech'), noiRai = async t => { m.d.icon = '🦦'; try { await m.say(t, 'raica'); } finally { m.d.icon = '🐸'; } }, wide = { x: bx, z: RZ + 1.4, y: 1.4, yaw: 0, dist: 17.4, pitch: .68 }, on = () => m.carry({ build: frog }), mo = () => { while (P.frozen) C.freeze(false); };
      const low = (a, b) => { const l = range(Math.max(0, b - 8), Math.min(12, a)), k = l.filter(x => (x < a || !a) && (x + 8 > b || b === 20)); return pick(k.length ? k : l); };
      let rai = null, seat = null;                                                                                  // Rái Cá (khi đã lộ mặt), bạn ếch ngồi trên bờ
      const sit = v => { if (seat) { seat.remove(); seat = null; } r.thang = !!v; if (v) { m.carry(null); seat = m.prop(frog, bx - 9.3, 0, RZ + 3.4, { s: 1.25, ry: .5 }); } else on(); }, ben = () => { C.pal.spot = { x: bx + 9, z: RZ + 4 }; };
      const fly = async (x, y, z, x0 = P.x, z0 = P.z) => { const g = m.prop(p => p.at(0, 0, 0, 0, q => letter(q), .6), x0, 2.6, z0, { shadow: false }); G.sfx('star'); await g.move(x, y, z, 900, 2.4); g.remove(); G.sfx('pop'); };

      // ---- NHẢY: con đứng trên đá số s, nhảy tới đúng đá. q: { key, label, legs: [p, …], moss, ask, explain(số), after }
      const nhay = async q => {
        const s = q.legs[0].s, way = q.legs.flatMap(p => range(1, p.k).map(j => [p.s + p.d * j, j])), all = [s, ...way.map(w => w[0])], lo = low(Math.min(...all), Math.max(...all)), si = s - lo, ti = tgt(q.legs[q.legs.length - 1]) - lo;
        r.ti = ti; r.row(lo, { reu: q.moss ? range(0, 8).filter(i => i !== si) : [] }); m.shot(wide); C.freeze(true); await r.bank(X(si)); const at = { x: X(si), z: RZ - 4.4 }; let bad = 0, chan = null;
        await m.make({ key: q.key, label: q.label, at, okAt: [bx + 7.4 - at.x, RZ + 6.2 - at.z], shot: { ...wide, x: bx - at.x, z: wide.z - at.z },
          build: () => { r.src = q.moss ? -1 : si; C.pal.spot = { x: X(si) + (si > 4 ? -2.2 : 2.2), z: RZ + 4.8 }; if (lv === 1) { const l = m.label('<div class="CT-c item"></div>', () => ({ x: P.x, y: 5.2, z: P.z }), { far: 200, ref: 18, max: .9 }); l.hide = true; chan = () => { const k = Math.abs(r.at - si); l.hide = r.at < 0 || !k || Math.abs(P.z - RZ) > 1; l.el.firstChild.textContent = '👣 ' + k; }; C.W.ticks.add(chan); m.clean(() => C.W.ticks.delete(chan)); q._l = l; } },
          check: () => r.at === ti || { n: lo + r.at }, reset: () => {}, wrong: () => { const i = ti + (bad++ ? -1 : 1); C.tp(X(i > 8 || i < 0 ? 2 * ti - i : i), RZ); },
          solve: async fast => { if (fast && C.auto !== 'walk') { C.tp(X(ti), RZ); await m.nap(60); return; } if (fast) { await C.walkTo(X(ti), RZ, { near: .3 }); await m.nap(500); return; } for (const [n, j] of way) { await r.to(n - lo); await ech(N[j]); } },
          ask: q.ask, explain: o => ech(q.explain(o.n)), brief: () => ech(T.count), after: async () => { if (q.moss) r.show(); C.W.ticks.delete(chan); if (q._l) q._l.remove(); m.shot({ x: X(ti), z: RZ + 1, y: 1.4, yaw: 0, dist: 15, pitch: .5 }); await Promise.all([fly(X(ti), .9, RZ - 3.2), ech(q.after)]); const f = m.prop(p => { p.box(.62, .9, 0, .08, .9, .08, '#8a5a34'); p.box(.9, 1.45, 0, .55, .36, .06, '#ff5d5d'); }, X(ti), 0, RZ - 3.4, { shadow: false }); void f; await m.nap(350); } });
        r.src = -1;
      };
      const mot = (p, pre = []) => nhay({ key: pid(p), label: ten(p), legs: [p], ask: a => ech([...(a ? [] : pre), S.q(p)]), explain: n => saiO(p, n), after: [S.so(p), T.why] });                              // nhảy một chặng, thấy số
      const reu = (p, pre = []) => nhay({ key: 'reu-' + pid(p), label: `Từ ${p.s} tới ${tgt(p)}: nhảy thêm hay lùi, mấy bước`, legs: [p], moss: true, ask: a => ech([...(a ? [] : pre), S.o(p.s), S.thu(tgt(p)), T.toi]), explain: n => [S.o(n), ...saiO(p, n).slice(0, 1)], after: [S.so(p), T.why] });   // hỏi ngược: biết chỗ tới, tự tìm hướng và số bước

      // ---- ĐẶT ĐÁ: đá chạy lạc, mang từng hòn về đúng chỗ
      const dat = async () => {
        const gap = [1, 4, 7], lo = lv === 1 ? rnd(1, 2) : lv === 2 ? rnd(6, 12) : rnd(5, 12); r.row(lo); C.freeze(true); ben(); await r.bank(X(2)); m.shot({ ...wide, dist: 17, pitch: .6 });
        const g0 = r.cell[4]; ech(T.cuoi).catch(() => {}); G.sfx('star'); await m.tween(1500, u => { for (const g of [g0.st, g0.num]) { g.g.rotation.z = Math.sin(u * 40) * .12 * (1 - u * .5); g.g.position.x = X(4) + Math.sin(u * 23) * .1; } g0.h = TOP + Math.abs(Math.sin(u * 16)) * .3; });
        await m.nap(700); G.sfx('pop'); await Promise.all([ech(T.chay), m.tween(1300, u => gap.forEach((i, k) => { const c = r.cell[i]; c.h = TOP - u * 1.9; for (const g of [c.st, c.num]) g.g.position.x = X(i) + Math.sin(u * 9 + k) * .9; }))]);
        const che = lv === 1 ? [] : [2, 5]; r.row(lo, { gap, reu: che }); sit(true); ben(); m.shot(wide); await r.bank(bx, 7.4); let bang = null;
        const it = gap.map(i => { const n = lo + i, p = lv === 3 ? pick(ALL.filter(x => tgt(x) === n && x.k >= 2 && x.s >= lo && x.s <= lo + 8 && !gap.includes(x.s - lo) && !che.includes(x.s - lo))) : null; return { bin: 'g' + i, i, n, p, build: q => { q.at(0, 1.15, 0, 0, a => { stone(a, i); if (p) a.at(0, 0, 0, 0, moss); else so(a, n); }); } }; });
        await m.sort({ key: 'dat-' + gap.map(i => lo + i).join('-'), label: 'Đặt đá về đúng chỗ: ' + gap.map(i => lo + i).join(', '), bins: gap.map(i => ({ id: 'g' + i, n: lo + i, at: { x: X(i), z: RZ }, pad: false, y: .5, build: q => { q.ring(0, .36, 0, .95, .1, '#ffffff', { rx: PI / 2 }); q.ring(0, .36, 0, .5, .07, '#ffffff', { rx: PI / 2 }); } })), items: it,
          ask: T.dat, show: o => { r.mon = () => o.bin; if (lv < 3) return null; if (bang) bang.remove(); bang = m.label(`<div class="CT-c item">${phep(o.p)}</div>`, { x: bx - 6, y: 0, z: RZ + 6.6 }, { far: 300, ref: 20, max: 1 }); return ech(S.q(o.p)); }, explain: (o, b) => ech([...(lv === 3 ? [S.so(o.p)] : [S.sau(b.n)]), S.cho(b.n), T.again]),
          placed: async o => { await r.to(o.i); m.carry(null); await r.fill(o.i); await ech(lv === 3 ? S.so(o.p) : S.sau(o.n)); if (lv === 3) await r.bank(bx, 7.4); } }); if (bang) bang.remove();
        r.show(); sit(false);
      };

      // ---- ĐƯA THƯ ra phố khác
      const duaThu = async () => {
        const to = pick(['market', 'icecream', 'fire']), D = C.place(to), dx = D.x, dz = D.z; mo(); await m.go(to, { say: [T.pho, T.theo], icon: '✉️' }); r.thang = true; const keep = [], strip = lo => keep.push(m.prop(p => { p.slab(0, 0, 17.6, 1.5, '#8fdcf7', .3); for (let i = 0; i <= 10; i++) p.at((i - 5) * 1.56, 0, 0, 0, q => { q.cyl(0, .26, 0, .68, .12, i % 2 ? '#dfe4ee' : '#c6cedd', { seg: 14 }); q.sign(0, .42, .42, String(lo + i), { w: 1.05, h: .9, rx: -1.35, bg: 'none', board: false }); }); }, dx, 0, dz + 6.4, { shadow: false }));   // tia số nhỏ bằng đá trước các hòm thư
        const bay = (v, lo, n) => { const g = m.prop(v, dx + (n - lo - 5) * 1.56, .3, dz + 5.35, { shadow: false, s: .85 }); keep.push(g); return g; }; let ngoi = null, bang = null; const xa = () => { C.pal.spot = { x: dx + 10.2, z: dz + 3.4 }; };                  // bạn ếch ngồi đúng số trên tia đá
        const col = G.shuffle(['#ff8fa3', '#6cc4f5', '#ffc05c']);
        if (lv < 3) {
          const src = [...pool(1, lv), ...pool(-1, lv)], b = lv === 1 ? rnd(3, 7) : rnd(9, 17), ns = [b - 1, b, b + 1], lo = lv === 1 ? 0 : clamp(b - 5, 0, 10), get = (n, d) => { const l = src.filter(p => tgt(p) === n && p.d === d && p.s >= lo && p.s <= lo + 10); return l.length ? pick(l) : null; }, [t1, t2, t3] = G.shuffle(ns);
          const ps = [get(t1, 1) || get(t1, -1), get(t2, -1) || get(t2, 1), lv === 2 ? get(t3, pick([1, -1])) || get(t3, 1) : null].filter(Boolean); strip(lo);
          await m.sort({ key: 'thu-' + ps.map(p => p.s + (p.d > 0 ? '+' : '-') + p.k).join('_'), label: 'Đưa thư: ' + ps.map(ten).join(', '), at: to, shot: { x: dx, z: dz + .5, y: 2.4, dist: 20, pitch: .55 }, bins: ns.map((n, i) => ({ id: 'h' + n, n, build: hom(n, col[i]) })), items: ps.map(p => ({ p, bin: 'h' + tgt(p), build: q => q.at(0, .05, 0, 0, k => letter(k), .65) })),
            ask: T.nha, show: o => { r.mon = () => o.bin; xa(); if (ngoi) ngoi.remove(); ngoi = bay(frog, lo, o.p.s); if (bang) bang.remove(); keep.push(bang = m.label(`<div class="CT-c item">${phep(o.p)}</div>`, { x: dx - 8.3, y: 0, z: dz + 3 }, { far: 300, ref: 20, max: 1 })); return ech(S.q(o.p)); }, explain: (o, bin) => ech(saiO(o.p, bin.n)), brief: o => ech(S.so(o.p)), placed: async o => { m.carry(null); await Promise.all([fly(P.x, 3.4, dz - 6), ech(S.so(o.p))]); }, after: T.du });
        } else {
          const p = pick([...pool(1, 3), ...pool(-1, 3)].filter(x => x.k <= 4 && tgt(x) > 0 && x.s - x.d * x.k >= 0 && x.s - x.d * x.k <= 20 && tgt(x) + x.d >= 0 && tgt(x) + x.d <= 20)), ops = [p, { ...p, d: -p.d }, { ...p, k: p.k + 1 }]; const lo = clamp(Math.min(p.s, tgt(p)) - 3, 0, 10); m.carry({ build: q => letter(q, .1) }); strip(lo); bay(frog, lo, p.s); bay(q => letter(q, .1), lo, tgt(p));
          await m.choose({ key: 'may-' + pid(p), label: `Từ ${p.s} tới ${tgt(p)} nhảy mấy bước`, at: to, shot: { x: dx, z: dz + .5, y: 2.4, dist: 20, pitch: .55 }, options: ops.map((o, i) => ({ ok: i === 0, o, y: 4.1, html: `<span>${o.d > 0 ? '➡️' : '⬅️'} 👣${o.k}</span>`, build: hom(null, col[i]) })), ask: () => { xa(); return ech([S.o(p.s), S.thu(tgt(p)), T.may]); }, explain: x => ech([S.so(x.o), x.o.d !== p.d ? (p.d > 0 ? T.dirR : T.dirL) : T.more]), after: async () => { m.carry(null); await Promise.all([fly(P.x, 3.4, dz - 6), ech([S.so(p), T.why])]); } });
        }
        keep.forEach(g => g.remove()); r.thang = false; on(); mo(); await m.go({ x: bx, z: RZ + 5 }, { say: T.ve, icon: '🐸' });
      };

      // ---- TÌM hòn đá mang sai số, rồi Rái Cá lộ mặt
      const tim = async () => {
        const lo = lv === 1 ? rnd(1, 2) : lv === 2 ? rnd(6, 11) : rnd(4, 11), thay = lv === 3 ? [0, 2, 4, 6, 8] : range(0, 8), i = lv === 3 ? pick([2, 4, 6]) : rnd(2, 6), v = lv === 1 ? rnd(13, 20) : lv === 2 ? lo + i + pick([-2, 2]) : lo + i + pick([-1, 1]), num = k => (k === i ? v : lo + k);
        const che = range(0, 8).filter(k => !thay.includes(k)); r.row(lo, { val: { [i]: v }, reu: che }); C.freeze(true); sit(true); ben(); m.shot(wide); await r.bank(bx, 6); await m.nap(500); r.row(lo, { ext: thay, reu: che });
        await m.choose({ key: `sai-${lv}-${lo + i}-${v}`, label: `Tìm số sai trong hàng ${lo} tới ${lo + 8}: ${v} ở chỗ của ${lo + i}`, options: thay.map(k => ({ ok: k === i, k, n: lo + k, at: { x: X(k), z: RZ }, pad: false, y: .5, build: q => q.at(0, .1, 0, 0, a => { stone(a, k); so(a, num(k)); }) })), ask: [T.sai, T.tim],
          explain: async o => { await ech(o.n > 1 ? [S.sau(o.n), T.dung] : [T.dung]); await r.bank(bx); m.shot(wide); }, after: async () => { await ech([S.sau(lo + i), S.cho(lo + i)]); } });
        // hòn đá tự nhấc lên, nhấc cả hai bạn
        C.freeze(true); sit(false); r.row(lo, { val: { [i]: v } }); ben(); await r.to(i); m.shot({ x: X(i), z: RZ, y: 1.9, yaw: 0, dist: 10.5, pitch: .3 }); await m.nap(300); const c = r.cell[i], g = m.prop(otter, X(i), -1.7, RZ, { shadow: false }); r.splash(X(i)); G.sfx('win'); await Promise.all([m.tween(1100, u => { c.h = TOP + u * 2.3; }), g.move(X(i), -.1, RZ, 1100)]);
        await noiRai([T.lo, T.rai, T.loi]); await ech(T.ban); r.splash(X(i)); await Promise.all([m.tween(700, u => { c.h = TOP + (1 - u) * 2.3; }), g.move(X(i), -.35, RZ - 1.55, 700, .5)]); r.row(lo); rai = g; G.sfx('star');
        let tx = X(i); const bob = t => { if (r.at >= 0 && r.on) tx = X(r.at) + (r.at > 4 ? -1.15 : 1.15); g.g.position.x += (tx - g.g.position.x) * .08; g.g.position.y = -.2 + Math.sin(t * 3) * .1 + Math.min(1, Math.abs(tx - g.g.position.x)) * .4; g.g.rotation.z = Math.sin(t * 4) * .06; g.x = g.g.position.x; }; C.W.ticks.add(bob); m.clean(() => C.W.ticks.delete(bob)); g.bob = bob; m.shot(null);
      };

      // ---- kết: Rái Cá đẩy lá súng, hoa nở dọc suối
      const ket = async () => {
        C.freeze(true); await r.bank(X(0)); m.shot({ x: bx, z: RZ + 1, y: 1.6, yaw: 0, dist: 19, pitch: .5 }); await noiRai(T.la); C.W.ticks.delete(rai.bob); const lz = RZ + 1, L = m.prop(leaf, X(0) - .4, .1, lz, { shadow: false }), hoa = r.cell.map((c, i) => { const h = m.prop(lotus(RAIN[i]), X(i), .55, RZ - 1.35, { shadow: false, s: 1.15 }); h.g.visible = false; return h; });
        r.on = false; await m.tween(600, u => { r.cell.forEach(c => [c.st, c.num].forEach(g => { if (g) { g.g.position.z = RZ - .95 * u; g.g.scale.setScalar(1 - .15 * u); } })); }); C.pal.spot = { x: bx + 6, z: RZ + 4.4 };
        const pose = () => { P.x = L.g.position.x; P.z = lz; P.yaw = PI / 2; const a = C.hero.a.root.position; a.set(P.x, L.g.position.y + .2, lz); if (P.held) P.held.position.set(P.x, a.y + 2.5, lz); }; C.W.ticks.add(pose); m.clean(() => C.W.ticks.delete(pose)); P.anim = 'cheer'; G.sfx('win'); let k = -1;
        await m.tween(6000, u => { const x = X(0) - .4 + u * SP * 8; L.g.position.x = x; L.g.position.y = .28 + Math.sin(u * 40) * .05; rai.g.position.set(x - 1.9, -.25 + Math.sin(u * 50) * .08, lz); rai.g.rotation.y = PI / 2; const j = Math.floor((x - X(0)) / SP + .2); while (k < j && k < 8) { k++; hoa[k].g.visible = true; r.splash(X(k)); G.sfx('pop'); } });
        hoa.forEach(h => { h.g.visible = true; }); rai.g.rotation.y = 0; rai.g.position.set(X(4), -.1, lz); C.pal.spot = { x: X(7), z: RZ + 4.6 }; C.W.ticks.delete(pose); P.anim = 'idle'; P.x = X(8); P.z = RZ + EDGE + .4; await r.bank(X(6)); P.yaw = 0; m.shot({ x: bx + 1.4, z: RZ + 1.4, y: 1.8, yaw: 0, dist: 15.5, pitch: .4 }); m.play('cheer', 1600).catch(() => {});
      };

      on();
      if (lv === 1) { await mot(pick(pool(1, 1)), [T.da, T.right]); await dat(); await mot(pick(pool(-1, 1)), [T.left]); await duaThu(); await tim(); }
      else if (lv === 2) { await mot(pick(pool(1, 2)), [T.right]); await dat(); await mot(pick(pool(-1, 2)), [T.left]); await duaThu(); await tim(); const d = pick([1, -1]); await mot(pick(pool(d, 2).filter(p => p.k >= 3 && Math.min(p.s, tgt(p)) < 10 && Math.max(p.s, tgt(p)) > 10)), [T.far]); }
      else {
        const d = pick([1, -1]); await reu(pick(pool(d, 3).filter(p => tgt(p) > 0)), [T.reu]); await dat();
        const k = rnd(3, 5), j = rnd(1, 2), a = rnd(6, 20 - k), p1 = { s: a, k, d: 1 }, p2 = { s: a + k, k: j, d: -1 };
        await nhay({ key: `hai-${a}-${k}-${j}`, label: `${a} + ${k} − ${j}`, legs: [p1, p2], ask: () => ech([S.o(a), S.them(k), S.lui(j)]), explain: n => (n === a + k ? [T.half, S.lui(j)] : [S.so(p1), S.lui(j)]), after: [S.so(p1), S.so(p2)] });
        await duaThu(); await tim(); const c = pick(pool(-d, 3)); await (tgt(c) ? reu : mot)(c);
      }
      await ket();
    },
    lines: () => { const n = range(0, 20); return [...new Set([...Object.values(T), ...N.slice(1, 6), ...ALL.flatMap(p => [S.q(p), S.so(p)]), ...n.map(S.o), ...n.slice(1).map(S.thu), ...n.slice(2).flatMap(i => [S.sau(i), S.cho(i)]), S.lui(1), S.lui(2), S.them(3), S.them(4), S.them(5)])]; },
  });
})();


// Nhiệm vụ "Bảo mẫu khủng long": thay bài "Hang Khủng Long". Bé trông năm quả trứng cho Bông, đi trong từng câu truyện khắc trên đá,
// tìm tiếng có chữ ê hoặc chữ ớ (â). Mỗi chữ đúng làm ấm một quả trứng, và chuyện trong câu xảy ra thật: Bông ăn, ngủ, đi tìm gấu, ngắm mây.
// Quái: Cục Rêu ngái ngủ, trùm lên đá giấu chữ để ngủ. Cuối truyện nó cười, trải rêu làm chăn cho các em bé khủng long.
(function () {
  const C = G.CITY, PI = Math.PI, INK = '#2b2140', RED = '#e0263f', some = (a, n) => G.shuffle([...a]).slice(0, n), one = a => some(a, 1)[0];
  const ascii = s => s.toLowerCase().replace(/đ/g, 'd').replace(/ê/g, 'ez').replace(/â/g, 'az').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-');

  // ---------- chữ: giữ nguyên kho truyện, tiếng gần giống và cách giảng của bài cũ
  const STORY = ['Khủng long con tên là Bông.', 'Bông thích ăn lá cây mềm và quả lê.', 'Đêm đến, Bông nằm ngủ bên chân mẹ.', 'Sáng ra, Bông dậy đi tìm bạn gấu.', 'Bông thấy mây trên trời và vui lắm.'];
  const NAME = { a: 'a', 'ă': 'á', 'â': 'ớ', e: 'e', 'ê': 'ê', i: 'i', o: 'o', 'ô': 'ô', 'ơ': 'ơ', u: 'u', 'ư': 'ư', y: 'i dài' }, HAT = { 'ê': 'e', 'â': 'a', 'ô': 'o' };
  const base = ch => ch.toLowerCase().normalize('NFD').replace(/[\u0300\u0301\u0303\u0309\u0323]/g, '').normalize('NFC');           // bỏ dấu thanh, giữ mũ: "ế" -> "ê", "ậ" -> "â"
  const has = (w, x) => [...w].some(c => base(c) === x), clean = w => w.toLowerCase().replace(/[.,]/g, '');
  // vị trí nguyên âm chính của một tiếng (chữ có mũ, râu được ưu tiên; bỏ chữ u trong "qu")
  const vowAt = w => { const l = [...w].map(base), ok = i => NAME[l[i]] && !(l[i] === 'u' && l[i - 1] === 'q'), all = l.map((_, i) => i).filter(ok), m = all.find(i => 'ăâêôơư'.includes(l[i])); return m == null ? all[0] : m; }, vow = w => base([...w][vowAt(w)]);
  const FEAT = x => (x === 'ă' ? 'Chữ á có mũ hình trăng khuyết.' : x === 'ơ' || x === 'ư' ? `Chữ ${NAME[x]} có cái râu.` : HAT[x] ? `Chữ ${NAME[x]} cũng có mũ nhọn, nhưng thân là chữ ${NAME[HAT[x]]}.` : `Chữ ${NAME[x]} không có mũ.`);
  const TFEAT = { 'ê': 'Chữ ê là chữ e đội mũ nhọn.', 'â': 'Chữ ớ là chữ a đội mũ nhọn.' }, THIS = x => `Đây là chữ ${NAME[x]}.`;
  // cặp tiếng dễ nhầm để chia về hai tổ, ba tổ. Chỉ lấy tiếng không có dấu sắc, huyền nằm sát mũ, để bé nhìn mũ không lẫn
  const PAIR = { 'ê': { e: [['tên', 'tem'], ['lê', 'le'], ['đêm', 'đem'], ['bên', 'bé'], ['trên', 'tre']], 'ô': [['tên', 'tôn'], ['lê', 'bông'], ['bên', 'xôi']] }, 'â': { a: [['cây', 'cay'], ['dậy', 'dạy'], ['mây', 'may']], 'ă': [['chân', 'chăn'], ['cây', 'ăn'], ['mây', 'nằm']] } };
  const H = {
    find: t => `Bây giờ con tìm chữ ${NAME[t]} trong truyện nhé. Tìm đủ năm chữ ${NAME[t]} là được năm quả trứng khủng long!`, need: t => `Con cần tìm chữ ${NAME[t]}.`, got: t => `Đúng rồi, chữ ${NAME[t]}!`,
    left: (n, t) => `Còn ${G.NUM[n]} chữ ${NAME[t]} nữa.`, end: t => `Con tìm đủ năm chữ ${NAME[t]} rồi! Năm quả trứng khủng long đã nở!`, tieng: w => `Tiếng ${w} có chữ ${NAME[vow(w)]}.`,
  };
  const T = {
    both: 'Con tìm cả chữ ê và chữ ớ nhé.', cloud: 'Con tìm tiếng có cả chữ ớ và chữ i dài nhé.', order: 'Con nghe câu, rồi ghép lại nhé.', again: 'Con nghe lại câu này nhé.',
    bad: 'Có hai viên đá khắc sai chữ. Con nghe câu rồi tìm nhé.', right: 'Viên này khắc đúng rồi.', hat: 'Con nhìn kỹ cái mũ của chữ nhé.',
    go: 'Mình sang Khu Cắm Trại tìm bạn gấu nhé.', tent: 'Con tìm lều ghi tiếng gấu nhé.', tent3: 'Lều của gấu có chữ ớ, và chữ gờ đứng đầu.', noG: 'Nhưng chữ đầu không phải là chữ gờ.', bear: 'Chào Bông! Tớ ngủ quên mất!',
    back: 'Mình đưa trứng về Nhà Khủng Long nhé.', sort: 'Con đặt từng viên đá ấm vào tổ có chữ giống nó nhé.', crack: 'Rắc rắc! Trứng nở rồi!',
    reu: 'Oáp! Tớ là Cục Rêu. Tớ giấu hết chữ rồi, tớ ngủ đây!', chan: 'Hì hì! Tớ làm chăn ấm cho các em nhé!', ban: 'Quái thành bạn rồi!',
  };
  const story = h => [`${h} ơi, năm quả trứng của nhà Bông bị lạnh rồi!`, 'Con làm bảo mẫu khủng long, ủ ấm trứng nhé?'], end = 'Cám ơn bảo mẫu khủng long! Năm em bé quý con lắm.';
  const CHUNK = { 1: [1, ['Bông thích ăn', 'lá cây mềm', 'và quả lê.'], ['🦕', '🌿', '🍐']], 2: [1, ['Bông thích', 'ăn lá cây', 'mềm và', 'quả lê.']], 3: [3, ['Sáng ra,', 'Bông dậy', 'đi tìm', 'bạn gấu.']] }, FAKE = ['Bông dạy', 'bạn gạo.'];
  const TENT = { 1: ['gấu', 'mẹ', 'lê'], 2: ['gấu', 'gạo', 'gối'], 3: ['gấu', 'gối', 'cây'] };

  // ---------- vật 3D
  // chữ khắc trên mặt nghiêng: chia ba mảnh để tô màu riêng nguyên âm. (y, z) là giữa mặt chữ, a: độ nghiêng của mặt đá
  const carve = (p, text, y, z, w, h, a, vi, col) => {
    C.atlas.init(); const c = C.atlas.c, em = t => { c.font = '700 100px "Baloo 2","Nunito",Arial,sans-serif'; c.letterSpacing = '3px'; const r = c.measureText(t).width / 100; c.letterSpacing = '0px'; return r; };
    // phông chữ vẽ ế, ề, ấ, ằ… dính dấu sắc, dấu huyền vào mũ: vẽ ê, â, ô, ă bằng chữ rồi đặt dấu là một thanh riêng, để bé thấy rõ cái mũ
    const src = [...text], ac = vi == null ? -1 : 'ếấốắềầồằ'.indexOf(src[vi]), l = src.map((ch, i) => (i === vi && ac >= 0 ? 'êâôă'[ac % 4] : ch)), cut = vi == null ? [[text, INK]] : [[l.slice(0, vi).join(''), INK], [l[vi], col], [l.slice(vi + 1).join(''), INK]].filter(x => x[0]), W = cut.map(x => em(x[0]) * .72), sum = W.reduce((m, n) => m + n, 0), k = Math.min(h, w / sum);
    let x = -sum * k / 2; cut.forEach(([s, fg], i) => { const wd = W[i] * k; p.sign(x + wd / 2, y - Math.sin(a) * k / 2, z + Math.cos(a) * k / 2, s, { w: wd / .9, h: k, bg: 'none', fg, board: false, rx: a - PI / 2 }); if (ac >= 0 && s === l[vi] && fg === col) { const v = k * .32, e = ac < 4 ? 1 : -1; p.box(x + wd / 2 + e * k * .16, y + Math.sin(a) * v, z - Math.cos(a) * v, k * .075, k * .16, .04, col, { rx: a - PI / 2, rz: -e * .75, flat: 1 }); } x += wd; });
  };
  const STONE = '#dccbaa', GOLD = '#ffd95e';
  // o.two: cụm từ khắc hai dòng cho chữ to
  const stone = (text, o = {}) => p => {
    const L = o.two ? text.split(/ (?=[^ ]+$)/) : [text], w = o.w || 4, d = o.two ? 4.1 : 2.7, a = .3, c = o.c || STONE, y0 = o.two ? .56 : .36; p.soft(0, y0 - .12, 0, w + .25, .4, d + .25, o.c ? '#f0a92e' : '#a8977a', { b: .16, rx: a }); p.soft(0, y0, 0, w, .5, d, c, { b: .16, rx: a });
    for (const s of [-1, 1]) p.ball(s * (w / 2 - .1), .16, d / 2 + .1, .24, o.c ? '#fff0b8' : '#8fce5a', { seg: 7, sy: .6 });
    L.forEach((s, i) => { const v = L.length > 1 ? (.5 - i) * 1.9 : 0; carve(p, s, y0 + .5 * Math.cos(a) + .03 + Math.sin(a) * v, .5 * Math.sin(a) - Math.cos(a) * v, w * .9, o.two ? 1.75 : 2.25, a, /\s/.test(s) ? null : vowAt(s), o.vow ? RED : INK); });
  };
  const SKIN = '#35b79b', SPOT = '#ffc94d', BELLY = '#d9f6bd';
  const face = (p, y, z, k = 1) => {
    for (const s of [-1, 1]) { p.ball(s * .3 * k, y + .2 * k, z, .2 * k, '#ffffff', { seg: 10 }); p.ball(s * .31 * k, y + .2 * k, z + .13 * k, .13 * k, INK, { seg: 9 }); p.ball(s * .27 * k, y + .27 * k, z + .23 * k, .045 * k, '#ffffff', { seg: 5 }); p.ball(s * .45 * k, y - .1 * k, z + .02, .1 * k, '#ff9fb2', { seg: 7, sz: .6 }); p.ball(s * .12 * k, y, z + .43 * k, .035 * k, '#1f9482', { seg: 5 }); }
    p.raw(new p.T.TorusGeometry(.17 * k, .03 * k, 6, 12, PI - .7).rotateZ(PI + .35), 0, y - .1 * k, z + .4 * k, 1, 1, 1, '#0f544c', { flat: 1 });
  };
  // Bông: cổ dài giống mẹ. Thân và cổ là hai khối riêng để cúi đầu, gật đầu
  const bongBody = p => {
    p.ball(0, 1.05, -.25, .82, SKIN, { seg: 14, sz: 1.3, sy: .92 }); p.ball(0, .9, -.1, .66, BELLY, { seg: 12, sz: 1.3, sy: .85 });
    for (const s of [-1, 1]) for (const z of [-.85, .4]) { p.cyl(s * .46, 0, z, .27, .8, SKIN, { seg: 9 }); for (const t of [-1, 0, 1]) p.ball(s * .46 + t * .14, .08, z + .25, .08, '#fff6df', { seg: 5 }); }
    for (let i = 0; i < 6; i++) p.ball(0, .95 - i * .08 + (i > 4 ? .1 : 0), -1.15 - i * .27, .42 - i * .065, SKIN, { seg: 8 });
    for (const [x, y, z] of [[.68, 1.35, -.3], [-.7, 1.3, -.1], [.62, 1.2, -.95], [-.6, 1.35, -.85]]) p.ball(x, y, z, .19, SPOT, { seg: 7, sx: .5 }); for (let i = 0; i < 3; i++) p.cone(0, 1.7 - i * .06, .05 - i * .5, .16, .36, '#ff8a5c', { seg: 6 });
  };
  const bongNeck = p => {
    for (let i = 0; i < 7; i++) p.ball(0, i * .2, i * .045, .42 - i * .022, SKIN, { seg: 10 }); p.ring(0, .42, .08, .37, .11, '#ff5d6c', { rx: PI / 2 + .2, seg: 12 }); p.cone(.16, -.05, .4, .15, .5, '#ff5d6c', { seg: 5 });
    p.ball(0, 1.65, .35, .58, SKIN, { seg: 15, sy: .9 }); p.ball(0, 1.5, .68, .42, SKIN, { seg: 12, sy: .7 }); p.ball(0, 1.42, .68, .36, BELLY, { seg: 10, sy: .55 }); face(p, 1.62, .78, 1); for (const s of [-1, 1]) { p.cyl(s * .2, 2.05, .2, .05, .28, SPOT, { seg: 5 }); p.ball(s * .2, 2.36, .2, .1, '#ff8a5c', { seg: 7 }); }
  };
  // Cục Rêu: mũ ngủ, mắt díp lại, miệng ngáp, tay ôm một viên đá có chữ
  const MOSS = '#7cc04b', MOSS2 = '#5da63c', moss = p => {
    const mat = (x, y, z, r, h, c, seg, o) => p.cyl(x, y, z, r, h, c, { seg, rx: PI / 2, ...o });      // miếng tròn dẹt quay ra trước
    p.ball(0, .95, 0, .98, MOSS, { seg: 11, sy: .95, sz: .85 }); for (const [x, y, z, r] of [[-.85, .45, 0, .45], [.85, .42, .05, .47], [-.6, 1.55, -.15, .4], [.62, 1.45, -.15, .42]]) p.ball(x, y, z, r, MOSS2, { seg: 5 });
    for (const s of [-1, 1]) { p.box(s * .42, 0, .55, .38, .22, .6, '#b9a98c'); mat(s * .33, 1.27, .55, .26, .25, '#ffffff', 9); mat(s * .3, 1.19, .79, .11, .04, INK, 7); p.ball(s * .34, 1.38, .73, .3, MOSS2, { seg: 6, sy: .68, sz: .75, rz: -s * .2 }); mat(s * .64, 1, .56, .13, .14, '#ffa6b4', 7); }
    mat(0, .84, .68, .2, .2, '#7a2f45', 9); mat(0, .75, .86, .12, .04, '#ff8fa0', 6); p.box(.07, .92, .88, .1, .1, .05, '#ffffff', { flat: 1 });
    p.box(-.5, .1, .98, .7, .56, .14, '#dccbaa'); p.sign(-.5, .1, 1.06, 'a', { w: .55, h: .62, bg: 'none', fg: INK, board: false }); p.ball(-.86, .42, 1, .17, MOSS, { seg: 5 }); p.ball(.78, .75, .62, .19, MOSS, { seg: 5 });
    p.cyl(.03, 1.7, 0, .66, .2, '#fff6df', { seg: 9, open: 1 }); p.cone(.1, 1.84, 0, .56, .58, '#8f7bea', { seg: 9, rz: -.2, open: 1 }); p.cone(.36, 2.14, 0, .22, .52, '#8f7bea', { seg: 6, rz: -1.9, open: 1 }); p.ball(.84, 1.98, 0, .16, '#ffd95e', { seg: 5 }); mat(.95, .62, .4, .12, .14, '#ff9fc4', 5);
  };
  // xe trứng: cái tổ dài trên bốn bánh, năm chỗ
  const slot = i => [(i - 2) * 1.28, 1.02, i % 2 ? -.16 : .1];
  const cartBody = p => {
    p.soft(0, .5, 0, 7, .45, 1.9, '#c98a4b', { b: .16 }); p.box(0, .92, 0, 6.5, .08, 1.5, '#ffe9a8', { flat: 1 }); for (const s of [-1, 1]) { for (let i = 0; i < 12; i++) p.ball(-3.3 + i * .6, .96, s * .86, .3, i % 2 ? '#e8bd7c' : '#d6a15c', { seg: 6, sy: .8 }); p.ball(s * 3.4, .96, 0, .42, '#e8bd7c', { seg: 7, sz: 1.8, sy: .7 }); }
    for (const x of [-2.4, 2.4]) for (const s of [-1, 1]) { p.cyl(x, .42, s * .98, .44, .16, '#ff7a6b', { seg: 14, rx: s * PI / 2 }); p.cyl(x, .42, s * 1.1, .17, .12, '#fff6df', { seg: 8, rx: s * PI / 2 }); } p.cyl(3.4, .6, 0, .07, 1.3, '#8a5a34', { seg: 6, rz: -PI / 2 });
  };
  const BABY = [['#ff9f55', '#ffd9a6'], ['#b48cff', '#e9ddff'], ['#5fb8f3', '#dff2ff'], ['#ff8fb4', '#ffe0ea'], ['#7ed069', '#e6f9cf']];
  // trứng: 0 lạnh, 1 ấm, 2 đã nở (có em bé)
  const eggOf = (i, st) => p => {
    const c = st ? '#ffedb0' : '#cdd9ea', d = st ? '#ff9a5c' : '#9fb2cf';
    if (st < 2) { p.ball(0, .72, 0, .56, c, { seg: 14, sy: 1.32 }); for (const [a, y, r] of [[-.4, .95, .13], [.45, .6, .15], [.05, 1.15, .1], [-.7, .5, .12], [1.2, .95, .13]]) { const k = Math.sqrt(1 - ((y - .72) / .74) ** 2) * .55; p.ball(Math.sin(a) * k, y, Math.cos(a) * k, r, d, { seg: 7 }); } return; }
    const [b, bl] = BABY[i]; p.cyl(0, 0, 0, .42, .55, c, { r2: .58, seg: 14 }); for (let k = 0; k < 8; k++) { const a = k * PI / 4; p.cone(Math.sin(a) * .52, .5, Math.cos(a) * .52, .2, .26, c, { seg: 4 }); }
    p.ball(0, .75, 0, .42, b, { seg: 11 }); p.ball(0, 1.32, .05, .5, b, { seg: 13, sy: .92 }); p.ball(0, 1.18, .32, .32, bl, { seg: 10, sy: .62 }); face(p, 1.32, .4, .78); for (const s of [-1, 1]) p.ball(s * .47, .85, .22, .13, b, { seg: 7 }); p.ball(0, 1.72, 0, .34, c, { seg: 10, sy: .55 }); p.ball(.12, 1.85, .16, .08, d, { seg: 6 });
  };
  const leaf = p => { p.ball(0, .3, 0, .42, '#5cc54a', { seg: 8, sz: .22, sy: 1.1 }); p.box(0, -.25, 0, .07, .9, .1, '#c9f0a0'); }, pear = p => { p.ball(0, .42, 0, .46, '#c9e265', { seg: 12 }); p.ball(0, .92, 0, .29, '#d8ec7c', { seg: 10, sy: 1.2 }); p.cyl(0, 1.2, 0, .05, .28, '#8a5a34', { seg: 5 }); p.ball(.18, 1.42, 0, .17, '#5cc54a', { seg: 7, sy: .4 }); };
  const puff = p => { for (const [x, y, r] of [[0, 0, .95], [-1, -.2, .7], [1, -.2, .72], [.5, .45, .6], [-.5, .4, .62]]) p.ball(x, y, 0, r, '#ffffff', { seg: 10, sz: .6, flat: 1 }); };
  // mây hình khủng long cổ dài, và mây hình quả lê
  const cloudDino = p => { for (const [x, y, r] of [[0, 0, 1.3], [1, 0, 1.1], [-1, -.1, 1], [-2, -.3, .6], [-2.8, -.1, .4], [1.9, .9, .6], [2.2, 1.8, .55], [2.4, 2.7, .75], [3.1, 2.55, .5], [-.7, -1.2, .5], [1, -1.2, .5]]) p.ball(x, y, 0, r, '#ffffff', { seg: 10, sz: .5, flat: 1 }); p.ball(2.6, 2.9, .4, .11, '#7fb2dd', { seg: 6 }); }, cloudPear = p => { for (const [x, y, r] of [[0, 0, 1.3], [-.5, -.3, 1], [.5, -.3, 1], [0, 1.2, .8], [.05, 1.9, .5]]) p.ball(x, y, 0, r, '#ffffff', { seg: 10, sz: .5, flat: 1 }); p.ball(.6, 2.6, 0, .42, '#e2f6da', { seg: 8, sy: .5, sz: .5, flat: 1 }); };
  // lều nhỏ phía sau bệ, bảng gỗ khắc tiếng đứng trên nóc
  const tent = (w, c, red) => p => {
    const z = -2.7; p.roof(0, 0, z, 4.6, 3, 3, c); p.roof(0, 0, z + 1.5, 2.3, 2.2, .1, '#4b3b6b'); for (const s of [-1, 1]) p.box(s * 2.45, 0, z + 1.3, .16, .5, .16, '#ffd23f', { rz: -s * .3 });
    p.cyl(0, 2.6, z + .9, .12, 1, '#8a5a34', { seg: 6 }); p.soft(0, 3.05, z + 1, 3.7, 2, .25, '#c98a4b', { b: .1 }); p.box(0, 3.17, z + 1.12, 3.4, 1.76, .06, '#fff6e2', { flat: 1 }); carve(p, w, 4, z + 1.18, 3.1, 1.6, PI / 2, vowAt(w), red ? RED : INK);
  };
  const nest = p => { for (let i = 0; i < 12; i++) { const a = i * PI / 6; p.ball(Math.cos(a) * 2, .24, Math.sin(a) * 2, .5, i % 2 ? '#c98a4b' : '#a86d38', { seg: 7, sy: .75 }); } };

  async function steps(m, lv) {
    const B = C.blocks.museum, K = C.blocks.camp, bx = B.x, bz = B.z, kx = K.x, kz = K.z, P = C.player, L1 = lv === 1, fix = { ee: 'ê', aa: 'â', au: 'â' }[G.state.pairFix ? G.state.pair : ''];
    const t = fix || one(['ê', 'â']), want = lv === 3 ? ['ê', 'â'] : [t], bg = p => { p.catch(() => {}); return p; };
    const da = new Set(), moi = k => !da.has(k) && !!da.add(k);         // lời giảng dài chỉ đọc đủ ở lần đầu
    const hold = () => { if (!P.frozen) C.freeze(true); }, free = () => { m.shot(null); while (P.frozen) C.freeze(false); };

    // ---- Bông và xe trứng. Đi đường thì nối đuôi theo dấu chân bé
    const mesh = f => { const p = new C.Paint(); f(p); return p.mesh(); }, bong = m.prop(bongBody, bx + 6, 0, bz + 1), neck = mesh(bongNeck), cart = m.prop(cartBody, bx + 1, 0, bz + .8, { sr: 2.4 }); neck.position.set(0, 1.35, .55); bong.g.add(neck);
    const eggs = [0, 1, 2, 3, 4].map(i => { const e = { st: 0, g: null }; e.set = st => { if (e.g) { cart.g.remove(e.g); e.g.traverse(k => k.geometry && k.geometry.dispose()); } e.st = st; e.g = mesh(eggOf(i, st)); e.g.position.set(...slot(i)); cart.g.add(e.g); }; e.set(0); return e; });
    let trail = null, warm = 0, asleep = false; const tick = now => {
      eggs.forEach((e, i) => { e.g.rotation.z = e.st ? Math.sin(now * 4 + i * 1.3) * .07 : Math.sin(now * 23 + i) * .018; }); neck.rotation.z = asleep ? 0 : Math.sin(now * 1.6) * .07;
      if (!trail) return; const e = trail[trail.length - 1]; if (!e || Math.hypot(P.x - e[0], P.z - e[1]) > .4) trail.push([P.x, P.z]); while (trail.length > 24) trail.shift();
      const at = k => trail[Math.max(0, trail.length - 1 - k)], put = (o, k, ry) => { const [x, z] = at(k), dx = x - o.g.position.x, dz = z - o.g.position.z, d = Math.hypot(dx, dz); if (trail.length <= k || d < .06) return; const v = d > 16 ? 1 : Math.min(1, .16 + .04 / d); o.x = o.g.position.x += dx * v; o.z = o.g.position.z += dz * v; o.g.rotation.y = Math.atan2(dx, dz) + ry; };
      put(bong, 7, 0); put(cart, 17, -PI / 2); bong.g.position.y = .14 + Math.abs(Math.sin(now * 9)) * (P.v > 1 ? .18 : 0);
    };
    C.W.ticks.add(tick); m.clean(() => C.W.ticks.delete(tick));
    const park = (o, x, z, ry, ms = 600) => { o.x = o.g.position.x; o.z = o.g.position.z; o.y0 = .14; o.g.rotation.y = ry; return Math.hypot(o.x - x, o.z - z) > 14 ? (o.g.position.set(x, .14, z), o.x = x, o.z = z, Promise.resolve()) : o.move(x, 0, z, ms); };
    const settle = (x, z, far) => { trail = null; return Promise.all([park(bong, x + 7.6, z + .9, -.45), far ? park(cart, x - 9, z + 7.4, .9) : park(cart, x + 1, z + .9, 0)]); }, follow = () => { trail = []; };
    const jump = (n = 3, ms = 900) => bg(m.tween(ms, u => { bong.g.position.y = .14 + Math.abs(Math.sin(u * PI * n)) * .7; }));
    const heat = async (x, z) => { const i = warm++, e = eggs[i]; if (!e) return; const s = m.prop(p => { p.ball(0, 0, 0, .34, '#ffe27a', { seg: 9, flat: 1 }); p.ring(0, 0, 0, .5, .09, '#ff9a5c', { seg: 12, flat: 1 }); }, x, 1, z, { shadow: false }), q = slot(i); await s.move(cart.x + q[0], 2, cart.z, 620, 3); s.remove(); e.set(1); G.sfx('star'); const g = e.g; bg(m.tween(500, u => { g.scale.setScalar(1 + Math.sin(u * PI) * .35); })); };

    // ---- trời tối, trời sáng
    let live = true, dark = 0; const TH = window.THREE, D = C.DAY, mix = (a, b, u) => '#' + new TH.Color(a).lerp(new TH.Color(b), u).getHexString(); m.clean(() => { live = false; C.sky(C.DAY); });
    const night = (to, ms) => { const a = dark; return m.tween(ms, v => { if (!live) return; const u = dark = a + (to - a) * v; C.sky({ bg: mix(D.bg, '#39438f', u), fog: mix(D.fog, '#39438f', u), sun: mix(D.sun, '#c4d0ff', u), sunI: D.sunI - .7 * u, hemi: mix(D.hemi, '#b7c2ff', u), hemiI: D.hemiI - .7 * u }); }); };

    // ---- một câu truyện thành hai hàng đá; bước tới tiếng đúng. ok(tiếng): có phải tiếng cần tìm không
    const lay = (ws, x, z) => { const n = Math.ceil(ws.length / 2), gap = n > 4 ? 4.4 : 4.8; return ws.map((_, i) => { const r = i < n ? 0 : 1, len = r ? ws.length - n : n, k = r ? i - n : i; return { x: x + (k - (n - 1) / 2) * gap, z: z + 4.6 + r * 4.4, len }; }); };
    let kept = []; const sweep = () => kept.splice(0).forEach(k => k.remove());
    const walk = async (i, o) => {
      const at = C.blocks[o.at || 'museum'], ws = o.words || STORY[i].split(' '), sp = lay(ws, at.x, at.z);
      kept.push(m.prop(p => { for (const r of [0, 1]) p.slab(0, 4.75 + r * 4.4, 21.6, 3.5, '#c9e89a', .1); for (const r of [0, 1]) p.slab(0, 4.75 + r * 4.4, 21, 2.9, '#e9d6a6', .13); }, at.x, 0, at.z, { shadow: false }));
      const mine = () => C.W.pads.filter(s => s.o.sp).sort((a, b) => a.o.k - b.o.k);
      // khung xáo chỗ các món, còn câu thì phải giữ đúng thứ tự: đưa từng viên về chỗ của nó; đọc tới tiếng nào thì viên đó nhún
      const tell = async again => { mine().forEach(s => s.to(s.o.sp.x, s.o.sp.z)); const l = again ? [STORY[i], o.short] : [STORY[i], o.ask]; bg((async () => { for (const s of mine()) { const y = s.pad.g.position.y; await m.tween(300, u => { s.pad.g.position.y = y + Math.sin(u * PI) * .55; }); } })()); await m.say(l); };
      const show = w => { const l = [...w], v = vowAt(w); return m.label(`<div class="CT-c item"><span>${l.slice(0, v).join('')}<b style="color:${RED}">${l[v]}</b>${l.slice(v + 1).join('')}</span></div>`, () => ({ x: P.x, y: 3.4, z: P.z }), { far: 300, max: 1.15 }); };
      const tellWhy = async (w, l) => { const s = show(clean(w)); try { await m.say(l); } finally { s.remove(); } };
      await m.collect({ key: o.key, label: o.label, at: o.at, spots: sp, items: ws.map((w, k) => ({ w, k, sp: sp[k], ok: o.ok(w, k), build: stone(w, { w: sp[0].len > 4 ? 3.95 : 4.3, vow: L1 }) })), shot: { x: at.x, z: at.z + 6.6, y: 1, yaw: 0, dist: 22, pitch: .74 },
        ask: tell, explain: it => tellWhy(it.w, o.explain(it)), brief: async it => { await tellWhy(it.w, o.brief(it)); kept.push(m.prop(stone(it.w, { w: sp[0].len > 4 ? 3.95 : 4.3, vow: L1 }), it.sp.x, -.01, it.sp.z)); },      // sai lần 2 thì khung cất viên đá: đặt lại viên y hệt cho câu khỏi thủng
        found: async it => { const w = o.fixed ? o.fixed(it) : it.w, g = m.prop(stone(w, { w: sp[0].len > 4 ? 3.95 : 4.3, vow: true, c: GOLD }), it.sp.x, 0, it.sp.z); kept.push(g); const say = m.say(o.got(it, warm)); if (o.puff) o.puff(it); else await heat(it.sp.x, it.sp.z); await say; } });
    };
    // tìm chữ t (mức 1, 2), hoặc cả hai chữ (mức 3)
    let first = true; const seek = (i, o = {}) => { const w1 = first; first = false; return walk(i, { key: `cau${i + 1}-${want.map(ascii).join('')}`, label: `Tìm chữ ${want.join(', ')} trong câu ${i + 1}`, ok: w => want.some(x => has(w, x)), ask: lv === 3 ? T.both : w1 ? H.find(t) : H.need(t), short: lv === 3 ? T.both : H.need(t),
      explain: it => [THIS(vow(it.w)), FEAT(vow(it.w)), ...(lv < 3 || moi('mu') ? want.map(x => TFEAT[x]) : [])], brief: it => THIS(vow(it.w)), got: (it, n) => [H.got(want.find(x => has(it.w, x))), ...(lv < 3 && n < 4 ? [H.left(4 - n, t)] : [])], ...o }); };

    // ---- chuyện trong câu xảy ra thật
    const eat = async () => {
      sweep(); hold(); m.shot({ x: bx + 6.6, z: bz + 1.4, y: 2, yaw: 0, dist: 12, pitch: .26 }); C.pal.spot = { x: bx + 1.4, z: bz + 3.6 }; bg(m.walk(bx + 3.2, bz + 3.4)); const food = [leaf, leaf, pear, leaf, pear].map((f, i) => m.prop(f, bx + 10.6 - i * .5, 7 + i * .5, bz + 2, { shadow: false, s: 1.15 }));
      await Promise.all(food.map((f, i) => f.move(bx + 7.8 - i * .85, .2, bz + 2.9 + (i % 2) * .5, 600 + i * 120, .6)));
      for (const f of food) { await m.tween(260, u => { neck.rotation.x = u * 1.05; }); G.sfx('pop'); bg(f.move(bong.x - .5, 1.5, bong.z + 1.4, 160).then(() => f.remove())); await m.tween(260, u => { neck.rotation.x = 1.05 * (1 - u); }); } await jump(2, 600); C.pal.spot = null;
    };
    const sleep = async () => {                                         // ngủ bên chân mẹ: bạn cổ dài khổng lồ của khu
      hold(); m.shot({ x: bx + 7, z: bz - 4, y: 2.8, yaw: 0, dist: 14.5, pitch: .2 }); C.pal.spot = { x: bx + 3.8, z: bz + 3 }; bg(m.walk(bx + 5.6, bz + 2.8)); await Promise.all([night(1, 1500), park(bong, bx + 7.5, bz - 5, -.9, 1400)]); asleep = true; const q = m.prop(moss, bx + 10, 0, bz - 3.4, { ry: -.3, s: .8 });       // Cục Rêu cũng ngủ ké
      await m.tween(700, u => { neck.rotation.x = 1.25 * u; bong.g.position.y = .14 - .42 * u; }); const z = m.label('<div style="font-size:64px">💤</div>', { x: bx + 6.6, y: 3, z: bz - 4.4 }, { far: 300 }); bg(m.tween(1700, u => { q.g.scale.y = .8 + Math.sin(u * PI * 3) * .06; })); await m.nap(1700); z.remove(); q.remove(); sweep();
    };
    const wake = async () => { asleep = false; await Promise.all([night(0, 1300), m.tween(700, u => { neck.rotation.x = 1.25 * (1 - u); bong.g.position.y = .14 - .42 * (1 - u); })]); G.sfx('star'); await jump(2, 600); C.pal.spot = null; };

    // ---- 0. Cục Rêu nhảy lên ba viên đá, trùm rêu che mất chữ rồi ngủ
    hold(); m.shot({ x: bx, z: bz + 6, y: 1.5, yaw: 0, dist: 12.5, pitch: .36 }); C.pal.spot = { x: bx - 8.6, z: bz + 3.6 }; bg(m.walk(bx - 7.2, bz + 3).then(() => { P.yaw = .6; }));
    const quai = m.prop(moss, bx + 8.5, 0, bz + 5.6), patch = p => { for (let i = 0; i < 9; i++) p.ball((i % 3 - 1) * 1.15, .98 - (i / 3 | 0) * .26, (i / 3 | 0) * .85 - .8, .8, i % 2 ? MOSS : MOSS2, { seg: 7, sy: .4 }); };
    ['mây', 'gấu', 'lê'].forEach((w, i) => kept.push(m.prop(stone(w, { w: 3.7 }), bx + (i - 1) * 4.2, 0, bz + 5.6)));
    for (const i of [1, 0, -1]) { await quai.move(bx + i * 4.2, .75, bz + 5.4, 520, 1.6); G.sfx('pop'); kept.push(m.prop(patch, bx + i * 4.2, 0, bz + 5.6, { shadow: false })); await m.tween(260, u => { quai.g.scale.y = 1 - Math.sin(u * PI) * .3; }); }
    bg(m.tween(2600, u => { quai.g.rotation.z = Math.sin(u * PI * 4) * .1; quai.g.scale.y = 1 + Math.sin(u * PI * 3) * .07; })); await m.say(T.reu, 'reu'); quai.remove(); sweep();

    // ---- 1. mở truyện
    hold(); m.shot({ x: bx + 3.6, z: bz + 1, y: 1.8, yaw: 0, dist: 13, pitch: .28 }); bg(m.walk(bx - 3.4, bz + 3.2)); await settle(bx, bz); await jump(2, 700);
    if (lv < 3 && t === 'ê') { await seek(0); hold(); m.shot({ x: bx + 6, z: bz + 1, y: 2, yaw: 0, dist: 12, pitch: .26 }); await jump(3); sweep(); } else await m.say(STORY[0]);

    // ---- 2. Bông ăn lá và quả lê; mức 1, 2 ghép lại câu
    const build = async () => {
      const [i, ch, pic] = CHUNK[lv], f = lv === 3 ? one(FAKE) : null, all = [...ch.map((w, k) => ({ w, pos: k, html: pic ? pic[k] : '' })), ...(f ? [{ w: f }] : [])], n = all.length;
      const say = async () => { await m.say([T.order, STORY[i]]); };
      await m.order({ key: `ghep-${i + 1}-${lv}`, label: `Ghép lại câu: ${STORY[i]}`, gap: n > 4 ? 4.7 : n > 3 ? 5.3 : 6.6, items: all.map(o => ({ ...o, pad: false, cls: 'item', y: 2.7, build: stone(o.w, { two: 1, w: n > 4 ? 4.4 : n > 3 ? 5.1 : 6.3 }) })), shot: { x: bx, z: bz + 6, y: 1, yaw: 0, dist: 21, pitch: .62 }, ask: say,
        explain: o => (o.pos == null ? [THIS('a'), FEAT('a'), T.hat] : moi('ghep') ? [T.again, STORY[i]] : STORY[i]), brief: o => (o.pos == null ? T.hat : STORY[i]), placed: () => { jump(1, 400); return m.nap(250); } });
    };
    if (lv === 3) await seek(1); else await build(); await eat();

    // ---- 3. đêm đến
    if (lv === 3) {
      const ws = STORY[2].split(' '), bad = one([{ 0: 'Đem', 6: 'chăn' }, { 1: 'đen,', 6: 'chăn' }]), fake = ws.map((w, k) => bad[k] || w);
      free(); await settle(bx, bz); await walk(2, { key: 'khac-sai', label: 'Tìm hai tiếng khắc sai trong câu 3', words: fake, ok: (w, k) => !!bad[k], ask: T.bad, short: T.bad, explain: () => (moi('khac') ? [T.right, T.hat] : T.right), brief: () => STORY[2], fixed: it => ws[it.k], got: it => TFEAT[vow(ws[it.k])] }); await sleep();
    } else { free(); await settle(bx, bz); await seek(2); await sleep(); }

    // ---- 4. sáng ra, đi tìm bạn gấu ở Khu Cắm Trại
    await wake(); free();
    if (lv === 3) { await settle(bx, bz); await build(); } else if (t === 'â') { await settle(bx, bz); await seek(3); }
    sweep(); follow(); await m.go('camp', { say: lv < 3 && t === 'ê' ? [STORY[3], T.go] : T.go, icon: '🐻' }); hold(); await settle(kx, kz, true);
    const col = G.shuffle(['#ff8f6b', '#6cb8ff', '#ffc94d']); let cub = null;
    await m.choose({ key: 'leu-gau-' + lv, label: 'Tìm lều ghi tiếng gấu', at: 'camp', gap: 6.8, options: TENT[lv].map((w, i) => ({ ok: w === 'gấu', w, build: tent(w, col[i], L1) })), shot: { x: kx, z: kz + 5, y: 2.2, yaw: 0, dist: 20, pitch: .42 },
      ask: lv === 3 ? T.tent3 : T.tent, explain: o => (o.w === 'cây' ? [H.tieng(o.w), T.noG] : [H.tieng(o.w), H.tieng('gấu')]), brief: o => (o.w === 'cây' ? T.noG : [H.tieng(o.w), TFEAT['â']]),
      after: async () => {
        const s = C.W.pads.find(x => x.o.w === 'gấu'), v = C.villager({ kind: 'bear', color: '#b07a4c', top: '#ffd23f', bottom: '#4d9de0', belly: '#fff3df', s: 1 }); cub = v; v.g.scale.setScalar(.85); v.g.position.set(s.x, .14, s.z - 1.6); C.scene.add(v.g); C.shadow(v.g, .8); m.clean(() => { C.unshadow(v.g); C.scene.remove(v.g); v.g.traverse(k => k.geometry && k.geometry.dispose()); });
        const x0 = s.x, x1 = x0 + (x0 > kx + 3 ? -2.6 : 2.6), z0 = s.z; m.shot({ x: x0 + (x1 - x0) / 2, z: z0 + .6, y: 1.8, yaw: 0, dist: 12, pitch: .28 }); bg(park(bong, x1 + (x1 > x0 ? 2.4 : -2.4), z0 + 1.4, x1 > x0 ? -1.2 : 1.2, 700)); G.sfx('pop');
        await m.tween(700, u => { v.g.position.set(x0 + (x1 - x0) * u, .14 + Math.abs(Math.sin(u * PI * 3)) * .35, z0 - 1.6 + 2.4 * u); }); const wave = now => { v.J.armL.rotation.z = 2.4 + Math.sin(now * 9) * .35; }; C.W.ticks.add(wave); m.clean(() => C.W.ticks.delete(wave)); await Promise.all([m.say(T.bear, 'gau'), jump(3)]); C.W.ticks.delete(wave); v.J.armL.rotation.z = 0;
      } });

    // ---- 5. ngắm mây: tiếng tìm được bay lên thành mây
    const sky = [], up = it => { const c = m.prop(puff, it.sp.x, 1.4, it.sp.z, { shadow: false, s: .7 }); sky.push(c); bg(c.move(kx - 6 + sky.length * 4, 9, kz - 4, 1300)); };
    if (cub) bg(m.tween(500, u => { cub.g.position.x += (kx + 9.9 - cub.g.position.x) * u; cub.g.position.z += (kz + 1.9 - cub.g.position.z) * u; })); await settle(kx, kz);
    if (lv === 3) await walk(4, { at: 'camp', key: 'may-ay', label: 'Tìm tiếng có cả chữ â và chữ y', ok: w => has(w, 'â') && has(w, 'y'), ask: T.cloud, short: T.cloud, explain: it => [THIS(vow(it.w)), FEAT(vow(it.w)), ...(moi('may') ? [TFEAT['â']] : [])], brief: it => THIS(vow(it.w)), got: () => H.got('â'), puff: up });
    else await seek(4, { at: 'camp' });
    hold(); sky.splice(0).forEach(c => c.remove()); const cl = [m.prop(cloudDino, kx - 10, 9.5, kz - 1, { shadow: false }), m.prop(cloudPear, kx + 11, 9.5, kz - 1, { shadow: false, s: 1.1 })];
    bg(park(bong, kx + 2.6, kz + 3.2, PI - .5)); if (cub) { cub.g.position.set(kx, .14, kz + 3.4); cub.g.rotation.y = PI; } bg(m.walk(kx - 2.4, kz + 3.6).then(() => { P.yaw = PI; })); sweep();
    m.shot({ x: kx + .4, z: kz + 1.5, y: 5.4, yaw: 0, dist: 17, pitch: .06 }); bg(cl[0].move(kx - 4, 8.6, kz - 1, 2600)); await cl[1].move(kx + 5, 8.4, kz - 1, 2600); await jump(3); await m.nap(700); cl.forEach(c => c.remove()); if (cub) cub.g.visible = false; free();

    // ---- 6. về nhà; mức 2, 3 chia đá ấm về đúng tổ
    follow(); await m.go('museum', { say: T.back, icon: '🥚' }); hold(); await settle(bx, bz);
    if (!L1) {
      const x = lv === 3 ? t : want[0], q = PAIR[x], keys = lv === 3 ? Object.keys(q) : [one(Object.keys(q))], a = some(q[keys[0]], 2), b = lv === 3 ? one(q[keys[1]].filter(k => !a.some(v => v[0] === k[0]))) : null;
      const words = [...new Set([...a.flat(), ...(b ? [b[1]] : [])])], bins = [x, ...keys];
      await m.sort({ key: `to-${bins.map(ascii).join('-')}`, label: `Chia tiếng về tổ ${bins.join(', ')}`, gap: lv === 3 ? 7 : 8, bins: G.shuffle(bins).map(id => ({ id, html: id, build: nest, y: 2.9 })), items: words.map(w => ({ html: w, w, bin: vow(w), build: p => { p.soft(0, 0, 0, 1.7, .5, 1.1, GOLD, { b: .2 }); } })), shot: { x: bx, z: bz + 6, y: 1.8, yaw: 0, dist: 21, pitch: .56 },
        ask: T.sort, explain: it => (it.bin === x ? TFEAT[x] : FEAT(it.bin)), brief: it => THIS(it.bin),
        placed: async it => { const g = m.prop(p => { p.soft(0, 0, 0, 1.7, .5, 1.1, GOLD, { b: .2 }); }, P.x, 2.6, P.z, { shadow: false }); kept.push(g); await g.move(P.x + (Math.random() - .5) * 1.6, .25, P.z - .9, 350, .8); } });
    }

    // ---- trứng nở
    hold(); sweep(); m.shot({ x: bx + 1.6, z: bz + 1, y: 2, yaw: 0, dist: 12.5, pitch: .24 }); C.pal.spot = { x: bx - 5, z: bz + 3 }; await m.walk(bx - 3.4, bz + 2.4); P.yaw = PI / 2; await park(bong, bx + 6.6, bz + 1, -.6, 400); eggs.forEach(e => { if (!e.st) e.set(1); });
    const say = bg(m.say(lv === 3 ? T.crack : H.end(t))); await m.tween(700, u => { cart.g.position.x = cart.x + Math.sin(u * 40) * .08; });
    for (const e of G.shuffle(eggs)) { e.set(2); G.sfx('pop'); const g = e.g, y = g.position.y; bg(m.tween(420, u => { g.position.y = y + Math.sin(u * PI) * .9; })); await m.nap(300); } await say; jump(4, 1200);
    await m.tween(1300, u => eggs.forEach((e, i) => { e.g.position.y = slot(i)[1] + Math.abs(Math.sin(u * PI * 4 + i)) * .3; })); sweep();
    // Cục Rêu nhảy tới, trải chăn rêu lên xe cho các em
    const q = m.prop(moss, bx + 9.5, 0, bz + 5, { s: .85 }), chan = p => { for (let i = 0; i < 13; i++) { const x = (i - 6) * .52; p.ball(x, .98 - (i % 2) * .16, 1.12, .46, i % 2 ? MOSS2 : MOSS, { seg: 7, sy: .95, sz: .5 }); if (i % 3 === 1) p.ball(x, 1.12, 1.4, .13, '#ff9fc4', { seg: 5 }); } };
    await q.move(bx + 4.3, 0, bz + 3.7, 1000, 1.4); const w = bg(m.say(T.chan, 'reu')), g = m.prop(chan, bx + 1, 0, bz + .9, { shadow: false }).g; G.sfx('star'); jump(3);
    await m.tween(900, u => { g.scale.set(.2 + .8 * u, .2 + .8 * u, 1); }); await m.tween(1500, u => { q.g.rotation.z = Math.sin(u * PI * 6) * .1; q.g.position.y = .14 + Math.abs(Math.sin(u * PI * 4)) * .35; }); await w; await m.say(T.ban); await m.nap(400);
  }

  C.mission({ id: 'c_hunt', kid: 'bum', area: 'tv', skill: 'tv.chu', thay: 'ch_hunt', title: 'Bảo mẫu khủng long', icon: '🦕', giver: 'nmuseum', levels: 3, total: [5, 6, 6], story, steps, end, quai: moss,
    lines: h => {
      const words = STORY.flatMap(s => s.split(' ')), vs = [...new Set([...words.map(vow), 'a', 'ă', 'e', 'ô', 'ê', 'â'])];
      return [...story(h), end, ...STORY, ...Object.values(T), ...Object.values(TFEAT), ...vs.flatMap(x => [THIS(x), FEAT(x)]), ...['ê', 'â'].flatMap(t => [H.find(t), H.need(t), H.got(t), H.end(t), ...[1, 2, 3, 4].map(n => H.left(n, t))]), ...[...new Set(Object.values(TENT).flat())].map(H.tieng)];
    } });
})();

