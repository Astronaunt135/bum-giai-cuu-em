
{
const $ = s => document.querySelector(s);
if (new URLSearchParams(location.search).get('mute') === '1') G.MUTE = true;
const has = f => window.ART && typeof ART[f] === 'function';
const svg = (f, ...a) => has(f) ? ART[f](...a) : '';
const wait = ms => new Promise(r => setTimeout(r, ms));           // thời gian thật cho hoạt ảnh
const STATIONS = [
  { id: 'cards', icon: '🌳', name: 'Rừng Thẻ Chữ' },
  { id: 'hunt', icon: '🦕', name: 'Hang Khủng Long' },
  { id: 'build', icon: '🏡', name: 'Làng Ghép Chữ' },
  { id: 'math', icon: '⛰️', name: 'Núi Que Tính' },
  { id: 'listen', icon: '👂', name: 'Đảo Nghe Hết Câu' },
];
const S = G.state;
const fallbackBg = { home: 'linear-gradient(#7fd3ff,#bdf0ff 60%,#7ed957 60%)', map: 'linear-gradient(#7fd3ff,#9be38a)', castle: 'linear-gradient(#b9a7ff,#ffd1e2)' };
function bg(el, name) {
  const s = svg('bg', name);
  if (s) { el.innerHTML = s; el.style.background = ''; } else { el.innerHTML = ''; el.style.background = fallbackBg[name] || fallbackBg.home; }
}
function show(id) { document.querySelectorAll('.scr').forEach(s => s.classList.toggle('on', s.id === id)); try { document.dispatchEvent(new CustomEvent('bum:screen', { detail: { id } })); } catch (e) {} if (id !== 'map') stopHint(); }

// ---------- 3D (KID3D) with SVG fallback
const K3 = { on: false };
if (window.KID3D) KID3D.whenReady().then(() => { K3.on = true; try { up3d(); } catch (e) { console.warn(e); }
  // dựng sẵn bản đồ của Bum lúc còn ở màn chọn bé, để chạm vào là chơi, không khựng.
  setTimeout(() => { if (G.KID === 'bum' && document.getElementById('splash').classList.contains('on')) use3D(); }, 1500); });
function k3(el, key, kind, look, mood, anim) {
  if (!K3.on || !el) return false;
  try {
    if (!K3[key]) { el.innerHTML = ''; el.style.width = el.style.width || '100%'; K3[key] = KID3D.mount(el, { kind, look, mood, anim }); }
    else { if (look) K3[key].setLook(look); K3[key].setMood(mood); }
    return true;
  } catch (e) { console.warn(e); return false; }
}
function up3d() {
  const sp = document.getElementById('splash');
  if (sp && sp.classList.contains('on') && !entering) drawSplash();          // bé đã chạm, sắp sang bản đồ: khỏi dựng hai bé 3D ở màn này
  const cr = document.getElementById('creator');
  if (cr && cr.classList.contains('on')) drawCreator();
  const mp = document.getElementById('map');
  if (mp && mp.classList.contains('on') && !mp.classList.contains('w3d')) goMap({ instant: true });
}
function friend(mood = 'happy') { return svg('friend', { mood }) || '<div style="font-size:110px">👧</div>'; }
function sib(mood = 'happy') { return svg('sibling', { mood }) || '<div style="font-size:110px">🧒</div>'; }
function hero(mood = 'happy') { return svg('hero', S.look, { mood }) || '<div style="font-size:140px;line-height:1">🧒</div>'; }

// ---------- lines (đọc)
const L = {
  beanHello: () => `Chào ${S.heroName}! Hôm nay mình cùng chơi nhé!`,
  hello: () => `Chào ${S.heroName}! ${S.heroName} và ${S.sibName} cùng đi giải cứu bạn ${S.friendName} nào!`,
  story1: () => `Một ngày đẹp trời, ${S.heroName}, ${S.sibName}, bạn ${S.friendName} và khủng long Đốm đang chơi ở đồng cỏ.`,
  story2: () => `Bỗng Quái Mây Nghịch Ngợm bay tới và mang bạn ${S.friendName} lên lâu đài trên mây!`,
  story3: () => `${S.heroName} và ${S.sibName} sẽ cùng đi cứu bạn. Muốn mở cửa lâu đài, con cần năm chìa khoá ở năm vùng đất. Mỗi vùng có một thử thách.`,
  story4: () => `Trước tiên, con hãy tạo nhân vật của mình nhé!`,
  creator: () => `Con chọn trang phục, kiểu tóc và màu áo nhé. Xong thì bấm nút xanh.`,
  map: () => `Con chạm vào vùng đất đang nhấp nháy để bắt đầu nhé.`,
  locked: () => `Lâu đài còn khoá. Con cần đủ năm chìa khoá nhé.`,
  gotKey: () => `Con nhận được một chìa khoá!`,
  allKeys: () => `Con có đủ năm chìa khoá rồi! Bay lên lâu đài cứu bạn ${S.friendName} thôi!`,
  rescue1: () => `Quái Mây ơi, trả bạn ${S.friendName} cho tụi tớ!`,
  rescue2: () => `Ôi, cậu giỏi quá! Tớ xin lỗi, tớ chỉ muốn có bạn chơi cùng thôi.`,
  rescue3: () => `Bạn ${S.friendName} được cứu rồi! ${S.heroName} và ${S.sibName} là siêu anh hùng!`,
  rescue4: () => `Từ nay mình cùng chơi và cùng học nhé!`,
  mapDone: () => `Hành trình hoàn thành! Con chạm vào vùng đất nào cũng được để chơi lại nhé.`,
  outfit: { bum: 'Áo cua của Bum', dino: 'Khủng long', knight: 'Hiệp sĩ', hero: 'Siêu nhân', ninja: 'Ninja' },
};
G.shellPhrases = () => {
  const out = [];
  if (G.KID === 'bean') return [L.beanHello(), ...G.LESSONS.filter(l => G.forKid(l)).map(l => l.title)];
  for (const k of ['hello', 'story1', 'story2', 'story3', 'story4', 'creator', 'map', 'locked', 'gotKey', 'allKeys', 'rescue1', 'rescue2', 'rescue3', 'rescue4', 'mapDone']) out.push(L[k]());
  for (const st of STATIONS) out.push(st.name);
  for (const l of (G.LESSONS || [])) if (l.title && G.forKid(l)) out.push(l.title);
  out.push(...Object.values(L.outfit), 'Đẹp quá!', 'Chụp ảnh mặt con nào!', 'Vùng này đang được xây, con chọn vùng khác nhé.');
  return out;
};

// ---------- hiệu ứng: pháo hoa, hoa giấy
function firework(x, y) {
  const cols = ['#ffd23f', '#ff7aa2', '#7ae0ff', '#9dff7a', '#ffffff', '#b48cff'], c = cols[Math.floor(Math.random() * cols.length)];
  for (let i = 0; i < 20; i++) {
    const s = document.createElement('div'); s.className = 'fw'; s.textContent = i % 2 ? '✦' : '●';
    const a = (i / 20) * Math.PI * 2, d = 110 + Math.random() * 90;
    s.style.left = x + 'px'; s.style.top = y + 'px'; s.style.color = i % 3 ? c : '#fff';
    s.style.setProperty('--dx', Math.cos(a) * d + 'px'); s.style.setProperty('--dy', Math.sin(a) * d + 40 + 'px');
    document.body.appendChild(s); setTimeout(() => s.remove(), 1400);
  }
}
async function fireworks(ms = 3500, tok) {
  const end = Date.now() + ms;
  while (Date.now() < end && (tok == null || tok === sToken)) {
    firework(innerWidth * (0.12 + Math.random() * 0.76), innerHeight * (0.12 + Math.random() * 0.4)); G.sfx('pop');
    await wait(380);
  }
}
function confetti(host, n = 90) {
  const cols = ['#ff7aa2', '#7fd3ff', '#7ed957', '#ffd23f', '#b48cff', '#ff9f43', '#ffffff'];
  for (let i = 0; i < n; i++) {
    const c = document.createElement('div'); c.className = 'conf';
    c.style.left = Math.random() * 100 + '%'; c.style.background = cols[i % cols.length];
    c.style.animationDuration = 2.2 + Math.random() * 2 + 's'; c.style.animationDelay = Math.random() * 1.2 + 's';
    c.style.setProperty('--sx', (Math.random() * 240 - 120) + 'px'); c.style.setProperty('--r', (Math.random() * 1080 - 540) + 'deg');
    if (i % 3 === 0) { c.style.borderRadius = '50%'; c.style.width = c.style.height = '16px'; }
    host.appendChild(c); setTimeout(() => c.remove(), 4800);
  }
}

// ---------- splash
const drawSplash = () => G.drawSplash((el, k, look) => {
  if (K3['sp' + k]) { K3['sp' + k].setLook(look); return true; }
  if (K3.on) { try { el.innerHTML = ''; K3['sp' + k] = KID3D.mount(el, { kind: k === 'bum' ? 'hero' : 'sibling', look, mood: 'happy', anim: k === 'bum' ? 'wave' : 'idle', zoom: 1.12, raw: true }); return true; } catch (e) { console.warn(e); el._html = null; } }
});
let entering = false;
document.querySelectorAll('#splash .kid').forEach(b => { b.onclick = async () => {
  if (entering) return; entering = true;
  G.sfx('tap'); G.setKid(b.dataset.kid);
  $('#splash').classList.add('wait'); b.classList.add('go');
  await Promise.all([G.loadAudio(), new Promise(r => setTimeout(r, 60))]);      // 60 ms để bé thấy nút vừa chạm đã nhận
  $('#splash').classList.remove('wait'); b.classList.remove('go'); entering = false;
  const chao = t => { if (!(G.CITY && G.CITY.on)) G.say(t); };                  // trong phố thì phố tự chào
  if (G.KID === 'bean') { goMap(); chao(L.beanHello()); }
  else if (!G.LS.get('seenStory', false)) { G.LS.set('seenStory', true); openCreator(true); } else goMap();      // 2026-12-25: bỏ truyện giải cứu cũ ở đầu game; phố tự chào
}; });
function chooseKid() { G.stop(); stopHint(); mapTok++; drawSplash(); show('splash'); }
$('#kidBtn').onclick = () => { if ($('#map').classList.contains('lift') || (window.W3D && W3D.ok && G.KID === 'bum' && W3D.busy)) return; G.sfx('tap'); chooseKid(); };

// ---------- story
let sStep = 0, sToken = 0;
const STORY = [
  { t: 'story1', a: () => svg('dino', { mood: 'happy' }) || '<div style="font-size:150px">🦖</div>', b: () => hero('happy'), c: () => `<div style="display:flex;gap:10px;align-items:flex-end">${sib('happy')}${friend('happy')}</div>`, bg: 'home' },
  { t: 'story2', a: () => svg('villain', { mood: 'laugh' }) || '<div style="font-size:150px">👾</div>', b: () => hero('wow'), c: () => friend('sad'), bg: 'home', fly: true },
  { t: 'story3', a: () => sib('happy'), b: () => hero('cheer'), c: () => Array(5).fill(svg('key', '#ffd23f') || '<span style="font-size:70px">🔑</span>').join(''), bg: 'castle' },
  { t: 'story4', a: () => sib('happy'), b: () => hero('cheer'), c: () => '', bg: 'home' },
];
const RESCUE = [
  { t: 'rescue1', a: () => `<div style="display:flex;gap:6px;align-items:flex-end">${hero('cheer')}${sib('happy')}</div>`, b: () => svg('villain', { mood: 'laugh' }) || '<div style="font-size:150px">👾</div>', c: () => friend('sad'), bg: 'castle' },
  { t: 'rescue2', a: () => `<div style="display:flex;gap:6px;align-items:flex-end">${hero('happy')}${sib('happy')}</div>`, b: () => svg('villain', { mood: 'sorry' }) || '<div style="font-size:150px">👾</div>', c: () => friend('sad'), bg: 'castle' },
  { t: 'rescue3', a: () => hero('cheer'), b: () => friend('happy'), c: () => sib('happy'), bg: 'castle', party: true, hug: true },
  { t: 'rescue4', a: () => svg('villain', { mood: 'sorry' }) || '<div style="font-size:150px">👾</div>', b: () => `<div style="display:flex;gap:6px;align-items:flex-end">${hero('happy')}${sib('happy')}</div>`, c: () => friend('happy'), bg: 'home', party: true },
];
let SEQ = STORY;
async function playFinale() {
  G.curLesson = null;
  let box = document.getElementById('finaleBox');
  if (!box) { box = document.createElement('div'); box.id = 'finaleBox'; box.style.cssText = 'position:fixed;inset:0;z-index:60'; document.body.appendChild(box); }
  box.style.display = 'block';
  let r = null; try { r = await G.finale.play(box); } catch (e) { console.warn('finale', e); r = null; }
  box.innerHTML = ''; box.style.display = 'none';
  if (r && r.quit) { goMap(); return; }
  if (r && r.won) { G.LS.set('rescued', true); badgeNew = true; goMap(); return; }
  SEQ = RESCUE; sStep = 0; const b = $('#story'); b.dataset.has = '0'; b.dataset.bg = ''; show('story'); drawStory();
}
function startStory(seq = STORY) { if (seq === RESCUE && window.G && G.finale && G.finale.play) { G.stop(); playFinale(); return; } SEQ = seq; sStep = 0; const b = $('#story'); b.dataset.has = '0'; b.dataset.bg = ''; show('story'); drawStory(); }
function sized(html, h) { const d = document.createElement('div'); d.innerHTML = html || ''; d.querySelectorAll('svg').forEach(s => { s.style.height = h + 'px'; s.style.width = 'auto'; }); return d.innerHTML; }
async function drawStory() {
  const tok = ++sToken, st = SEQ[sStep], box = $('#story'), nx = $('#sNext');
  nx.disabled = true; nx.classList.add('g-locked');
  const bgChange = box.dataset.bg !== st.bg;
  if (box.dataset.has === '1') {                                  // trượt/mờ cảnh cũ ra
    box.classList.remove('enter'); box.classList.add('leave'); box.classList.toggle('leavebg', bgChange);
    await wait(380); if (tok !== sToken) return;
  }
  if (bgChange) bg($('#bgStory'), st.bg);
  box.dataset.bg = st.bg; box.dataset.has = '1';
  $('#sText').textContent = L[st.t]();
  const act = $('#story .actors');
  act.classList.toggle('hug', !!st.hug);
  $('#sA').innerHTML = sized(st.a(), st.hug ? 330 : 300) + (st.hug ? '<div class="heart">💖</div>' : '');
  $('#sB').innerHTML = sized(st.b(), st.hug ? 260 : 330);
  $('#sC').innerHTML = sized(st.c(), st.t === 'story3' ? 110 : (st.hug ? 250 : 230));
  $('#sA').className = st.fly ? 'flyin' : ''; $('#sB').className = ''; $('#sC').className = '';
  box.classList.remove('leave', 'leavebg'); void box.offsetWidth; box.classList.add('enter');
  if (st.party) { G.sfx('win'); fireworks(st.hug ? 4200 : 2600, tok); }
  const sp = G.say(L[st.t]());
  if (st.fly) { await wait(G.MUTE ? 1200 : 2300); if (tok !== sToken) return; $('#sC').className = 'fly'; $('#sA').className = 'fly'; }
  await sp; if (tok !== sToken) return;
  nx.disabled = false; nx.classList.remove('g-locked');
}
$('#sNext').onclick = () => {
  G.sfx('tap'); G.stop(); sStep++;
  if (sStep < SEQ.length) return drawStory();
  sToken++;
  if (SEQ === STORY) { G.LS.set('seenStory', true); openCreator(true); }
  else { G.LS.set('rescued', true); badgeNew = true; goMap(); }
};

// ---------- creator
let fromStory = false;
function openCreator(fs) { fromStory = !!fs; show('creator'); drawCreator(); G.say(L.creator()); }
function pvSpin() { if (K3.cr) { K3.cr.setMood('cheer'); K3.cr.play('spin'); clearTimeout(K3.t); K3.t = setTimeout(() => { K3.cr.play('idle'); K3.cr.setMood('happy'); }, 1300); return; } const p = $('#cPrev .pv'); if (!p) return; p.classList.remove('spin'); void p.offsetWidth; p.classList.add('spin'); setTimeout(() => p.classList.remove('spin'), 900); }
function drawCreator() {
  const O = (window.ART && ART.OPTIONS) || { outfits: [{ id: 'bum', name: 'Áo cua' }, { id: 'dino', name: 'Khủng long' }, { id: 'knight', name: 'Hiệp sĩ' }, { id: 'hero', name: 'Siêu nhân' }, { id: 'ninja', name: 'Ninja' }], skins: ['#ffe0c7', '#f5c9a3', '#e0ac7e', '#b9825a'], hairs: [{ id: 0, name: '1' }, { id: 1, name: '2' }, { id: 2, name: '3' }, { id: 3, name: '4' }], hairColors: ['#2b2140', '#5a3a22', '#8b5a2b', '#d9a441'], shirts: ['#ff7aa2', '#7fd3ff', '#7ed957', '#ffd23f', '#b48cff', '#ff9f43'] };
  const fbIcon = { bum: '🦀', dino: '🦖', knight: '🛡️', hero: '🦸', ninja: '🥷' };
  $('#cPrev').innerHTML = `<div class="pv">${hero('cheer')}</div>`;
  if (K3.on) { $('#cPrev').style.display = 'none'; const c = $('#c3d'); c.style.display = 'block'; k3(c, 'cr', 'hero', S.look, 'happy', 'idle'); }
  const L2 = S.look;
  const row = (title, icon, items, key, render, extra = '') => `<div class="orow"><h3><b>${icon}</b>${title}</h3><div class="chips">${items.map((it, i) => render(it, i, (key === 'outfit' ? L2.outfit === it.id : L2[key] === i))).join('')}${extra}</div></div>`;
  const prevLook = (patch) => svg('hero', Object.assign({}, L2, patch, { faceImg: L2.faceImg }), { mood: 'happy' });
  const photo = `<span class="gap"></span><button class="chip photo" id="takePhoto" aria-label="Chụp ảnh">${L2.faceImg ? `<img src="${L2.faceImg}" alt="">` : '📷'}</button>${L2.faceImg ? '<button class="chip nophoto" id="noPhoto" aria-label="Bỏ ảnh">✖</button>' : ''}`;
  $('#cOpts').innerHTML =
    row('Trang phục', '👕', O.outfits, 'outfit', (it, i, sel) => `<button class="chip${sel ? ' sel' : ''}" data-k="outfit" data-v="${it.id}">${prevLook({ outfit: it.id }) || `<span style="font-size:52px">${fbIcon[it.id] || '👕'}</span>`}</button>`) +
    row('Kiểu tóc', '💇', O.hairs, 'hair', (it, i, sel) => `<button class="chip${sel ? ' sel' : ''}" data-k="hair" data-v="${i}">${prevLook({ hair: i }) || `<span style="font-size:40px">${i + 1}</span>`}</button>`) +
    row('Màu tóc', '🎨', O.hairColors, 'hairColor', (c, i, sel) => `<button class="chip sw${sel ? ' sel' : ''}" data-k="hairColor" data-v="${i}" style="background:${c}"></button>`) +
    row('Mặt & da', '😊', O.skins, 'skin', (c, i, sel) => `<button class="chip sw${sel ? ' sel' : ''}" data-k="skin" data-v="${i}" style="background:${c}"></button>`, photo) +
    row('Màu áo', '🌈', O.shirts, 'shirt', (c, i, sel) => `<button class="chip sw${sel ? ' sel' : ''}" data-k="shirt" data-v="${i}" style="background:${c}"></button>`);
}
$('#cOpts').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  G.sfx('tap');
  if (b.id === 'takePhoto') { G.say('Chụp ảnh mặt con nào!'); $('#photo').click(); return; }
  if (b.id === 'noPhoto') { S.look.faceImg = null; G.save(); drawCreator(); pvSpin(); return; }
  const k = b.dataset.k; if (!k) return;
  S.look[k] = k === 'outfit' ? b.dataset.v : +b.dataset.v; G.save();
  if (k === 'outfit') G.say(L.outfit[b.dataset.v] || '');
  const keep = $('#cOpts').scrollTop; drawCreator(); $('#cOpts').scrollTop = keep;
  pvSpin(); G.sfx('pop');
});
$('#photo').onchange = async e => {
  const f = e.target.files && e.target.files[0]; if (!f) return;
  const img = new Image(); img.src = URL.createObjectURL(f);
  await img.decode().catch(() => {});
  const s = Math.min(img.width, img.height), c = document.createElement('canvas'); c.width = c.height = 256;
  // lấy ô vuông giữa, hơi lệch lên trên (mặt thường ở nửa trên ảnh)
  c.getContext('2d').drawImage(img, (img.width - s) / 2, Math.max(0, (img.height - s) * 0.3), s, s, 0, 0, 256, 256);
  S.look.faceImg = c.toDataURL('image/jpeg', 0.85); G.save(); e.target.value = '';
  drawCreator(); pvSpin(); G.cheer();
};
$('#done').onclick = () => { G.sfx('tap'); G.say('Đẹp quá!'); goMap(); };
$('#cBack').onclick = () => { G.sfx('tap'); goMap(); };

// ---------- map
let lastSpot = null, pendingKey = null, badgeNew = false, idleT = null, mapTok = 0;
function nextIdx() { return STATIONS.findIndex(s => !S.keys.includes(s.id)); }
function mapGeom() {
  // điểm trên bản đồ tính theo viewBox của SVG nền + preserveAspectRatio xMidYMid slice
  let VW = 1280, VH = 800;
  const sv = $('#bgMap svg');
  if (sv) {
    const vb = sv.viewBox && sv.viewBox.baseVal;
    if (vb && vb.width) { VW = vb.width; VH = vb.height; sv.setAttribute('preserveAspectRatio', 'xMidYMid slice'); }
  }
  const spots = (window.ART && ART.MAP_SPOTS) || [{ x: 170, y: 640 }, { x: 420, y: 520 }, { x: 640, y: 640 }, { x: 860, y: 470 }, { x: 640, y: 300 }, { x: 1080, y: 170 }];
  const W = innerWidth, H = innerHeight, sc = Math.max(W / VW, H / VH), ox = (W - VW * sc) / 2, oy = (H - VH * sc) / 2;
  return i => ({ x: ox + spots[i].x * sc, y: oy + spots[i].y * sc });
}
function placeMe(p) { const m = $('#me'); m.style.left = (p.x - 70) + 'px'; m.style.top = (p.y + 10) + 'px'; }
function fitLabels() {
  const W = innerWidth, H = innerHeight;
  document.querySelectorAll('#spots .lbl').forEach(l => {
    l.style.setProperty('--lx', '0px'); l.classList.remove('up');
    let r = l.getBoundingClientRect();
    if (r.bottom > H - 6) { l.classList.add('up'); r = l.getBoundingClientRect(); }
    let dx = 0; if (r.left < 8) dx = 8 - r.left; else if (r.right > W - 8) dx = W - 8 - r.right;
    if (dx) l.style.setProperty('--lx', dx + 'px');
  });
}
// 3D world map (world3d.js) when WebGL is available; otherwise the 2D SVG map below
function use3D() { return !!(K3.on && window.W3D && W3D.init($('#map'))); }
// Nút phụ góc trái dưới bản đồ (đăng ký bằng G.mapSide, xem core.js)
function drawSide() {
  const box = $('#mapSide'); box.innerHTML = '';
  for (const b of G.SIDE) {
    try {
      if (!G.forKid(b, 'both') || (b.show && !b.show())) continue;
      const n = b.count ? b.count() : 0, e = document.createElement('button');
      e.className = 'mside' + (b.call && b.call() ? ' call' : ''); e.dataset.id = b.id; e.setAttribute('aria-label', b.label);
      e.innerHTML = `${typeof b.icon === 'function' ? b.icon() : b.icon}${n ? `<span class="n">${n}</span>` : ''}<span class="t">${b.label}</span>`;
      e.onclick = ev => { ev.stopPropagation(); if ((window.W3D && W3D.ok && (W3D.busy || W3D.flying())) || $('#map').classList.contains('lift')) return; G.sfx('tap'); stopHint(); mapTok++; b.tap(e); };
      box.appendChild(e);
    } catch (err) { console.warn('mapSide ' + b.id, err); }
  }
}
function goMap(opt = {}) {
  G.curLesson = null; if (G.learn) G.learn.clear();
  if (opt.old && G.CITY) G.CITY.noMain = true;
  if (!opt.old && !opt.switched && G.CITY && G.CITY.main && G.CITY.main()) { mapTok++; pendingKey = null; stopHint(); return; }      // thành phố 3D là màn chính
  const tok = ++mapTok;
  $('#map').classList.toggle('bean', G.KID === 'bean'); $('#kidBtn span').textContent = S.heroName;
  show('map'); drawSide();
  if (G.KID === 'bean') return goBean();
  const u3 = use3D();
  $('#map').classList.toggle('w3d', u3);
  drawChNav();
  if (mapCh === 2) return goMap2(opt, tok, u3);
  if (mapCh === 3) return goMap3Ch(opt, tok, u3);
  if (!u3) bg($('#bgMap'), 'map');
  const P = mapGeom();
  const ni = nextIdx(), rescued = G.LS.get('rescued', false), all = STATIONS.every(x => S.keys.includes(x.id));
  $('#spots').innerHTML = STATIONS.map((st, i) => {
    const p = P(i), cls = S.keys.includes(st.id) ? 'done' : (i === ni ? 'next' : '');
    return `<button class="spot ${cls}" data-i="${i}" style="left:${p.x}px;top:${p.y}px"><span class="ic">${st.icon}</span><span class="lbl">${st.name}</span></button>`;
  }).join('') + (() => { const p = P(5); return `<button class="spot ${rescued ? 'won' : (all ? 'next' : 'locked')}" data-i="5" style="left:${p.x}px;top:${p.y}px"><span class="ic">🏰</span><span class="lbl">Lâu Đài Trên Mây</span></button>`; })();
  if (!u3) fitLabels();
  const target = ni < 0 ? 5 : ni, me = $('#me');
  const fly = pendingKey; pendingKey = null;
  const flyIdx = fly ? STATIONS.findIndex(s => s.id === fly) : -1;
  $('#starN').textContent = S.stars;
  $('#keyRow').innerHTML = STATIONS.map(st => `<span class="${S.keys.includes(st.id) && st.id !== fly ? 'got' : ''}">🔑</span>`).join('');
  $('#doneBadge').style.display = rescued ? 'block' : 'none';
  if (rescued && badgeNew) { badgeNew = false; const d = $('#doneBadge'); d.style.animation = 'none'; void d.offsetWidth; d.style.animation = ''; }
  const from = (lastSpot != null && !opt.instant) ? lastSpot : target;
  if (u3) return goMap3D(opt, tok, { ni, all, rescued, target, from, flyIdx });
  me.classList.remove('walk');
  me.innerHTML = `<div class="flip"><div class="hop">${hero('happy')}</div></div>`;
  placeMe(P(from)); lastSpot = target;
  if (opt.instant) { armHint(); return; }
  if (opt.switched) G.say([L2.ch1Back(), L.map()]); else if (STATIONS.every(x => S.keys.includes(x.id)) && !rescued) G.say(L.allKeys()); else if (rescued) G.say(L.mapDone()); else G.say(L.map());
  (async () => {
    if (flyIdx >= 0) { await wait(350); if (tok !== mapTok) return; await flyKey(P(flyIdx), flyIdx); }
    if (tok !== mapTok) return;
    if (from !== target) {
      const a = P(from), b = P(target);
      me.querySelector('.flip').classList.toggle('l', b.x < a.x);
      void me.offsetWidth; me.classList.add('walk'); placeMe(b);
      await wait(1550); if (tok !== mapTok) return;
      me.classList.remove('walk'); me.querySelector('.flip').classList.remove('l');
    }
    armHint();
  })();
}
// Màn của Bean: G.beanHome(el, { just }) ở bean_home.js; chưa có file đó thì xếp ô vuông
function goBean() {
  const el = $('#beanHome'), just = pendingKey; pendingKey = null;
  $('#starN').textContent = S.stars; $('#map').classList.remove('w3d', 'lift');
  if (G.beanHome) { try { G.beanHome(el, { just }); return; } catch (e) { console.warn('beanHome', e); } }
  const box = G.el('div', 'bh0');
  G.LESSONS.filter(l => G.forKid(l)).sort((a, b) => (a.order || 99) - (b.order || 99)).forEach(l => {
    const b = G.el('button', '', `<span>${l.icon || '⭐'}</span>${l.title}`); b.onclick = () => { G.sfx('tap'); runLesson(l); }; box.append(b);
  });
  el.replaceChildren(box);
}
function goMap3D(opt, tok, m) {
  const { ni, all, rescued, target, from, flyIdx } = m;
  const at = opt.instant ? (W3D.busy ? W3D.where() : target) : from;
  W3D.bindSpots($('#spots'));
  W3D.onSettle = () => { if ($('#map').classList.contains('on')) fitLabels(); };
  W3D.enter({ done: STATIONS.map(x => S.keys.includes(x.id)), next: ni >= 0 ? ni : (all && !rescued ? 5 : -1), all, rescued, fly: flyIdx },
    { at: Math.round(at), focus: opt.instant ? null : from, instant: !!opt.instant });
  fitLabels();
  lastSpot = target;
  if (opt.instant) { armHint(); return; }
  if (opt.switched) G.say([L2.ch1Back(), L.map()]); else if (all && !rescued) G.say(L.allKeys()); else if (rescued) G.say(L.mapDone()); else G.say(L.map());
  (async () => {
    if (flyIdx >= 0) {
      await wait(400); if (tok !== mapTok) return;
      await W3D.flyKey(flyIdx); if (tok !== mapTok) return;
      const slot = $('#keyRow').children[flyIdx];
      if (slot) { slot.classList.add('got', 'land'); G.sfx('star'); const r = slot.getBoundingClientRect(); G.burst(r.left + r.width / 2, r.top + r.height / 2); }
      await wait(250); if (tok !== mapTok) return;
    }
    if (from !== target) { await W3D.walkTo(target); if (tok !== mapTok) return; }
    armHint();
  })();
}
document.addEventListener('visibilitychange', () => { if (!document.hidden && $('#map').classList.contains('on')) drawSide(); });   // mở máy sang ngày mới
async function flyKey(p, idx) {
  const slot = $('#keyRow').children[idx]; if (!slot) return;
  const k = document.createElement('div'); k.className = 'flykey'; k.textContent = '🔑';
  k.style.left = p.x + 'px'; k.style.top = p.y + 'px'; document.body.appendChild(k);
  G.sfx('pop'); await wait(40);
  const r = slot.getBoundingClientRect();
  k.style.left = (r.left + r.width / 2) + 'px'; k.style.top = (r.top + r.height / 2) + 'px'; k.style.fontSize = '34px'; k.style.transform = 'translate(-50%,-50%) rotate(720deg)';
  await wait(920); k.remove();
  slot.classList.add('got', 'land'); G.sfx('star');
  const rr = slot.getBoundingClientRect(); G.burst(rr.left + rr.width / 2, rr.top + rr.height / 2);
}
// gợi ý sau 5 giây không chạm: vùng tiếp theo nhún nhảy + bàn tay chỉ
function stopHint() { clearTimeout(idleT); const h = $('#hand'); if (h) h.style.display = 'none'; document.querySelectorAll('.spot.hint').forEach(s => s.classList.remove('hint')); if (window.W3D && W3D.ok) W3D.hint(-1); }
function armHint() {
  stopHint();
  idleT = setTimeout(() => {
    if (!$('#map').classList.contains('on') || G.isSpeaking()) return armHint();
    const sp = $('.spot.next'); if (!sp) return;
    if (window.W3D && W3D.ok && W3D.busy) return armHint();
    sp.classList.add('hint');
    const h = $('#hand'), x = parseFloat(sp.style.left), y = parseFloat(sp.style.top);
    const w3 = $('#map').classList.contains('w3d'), dx = w3 ? Math.min(150, (parseFloat(sp.style.width) || 120) * 0.32) + 6 : 66;
    if (w3) W3D.hint(sp.dataset.j != null ? +sp.dataset.j : +sp.dataset.i);
    const right = x + dx + 104 < innerWidth;
    h.style.left = (right ? x + dx : x - dx - 84) + 'px'; h.style.top = (y - 50) + 'px';
    h.textContent = right ? '👈' : '👉'; h.style.display = 'block';
    G.say(mapCh === 3 && next3() === PAD3 ? L2.padOpen() : mapCh === 2 && !nextOk2() ? L2.festLocked() : L.map());
  }, 5000);
}
$('#map').addEventListener('pointerdown', () => { if ($('#map').classList.contains('on')) armHint(); });
$('#spots').addEventListener('click', async e => {
  const b = e.target.closest('.spot'); if (!b) return;
  if (Date.now() - swipeAt < 450) return;
  if (b.dataset.j != null) return mapCh === 3 ? spotTap3Ch(b) : spotTap2(b);
  if ($('#map').classList.contains('w3d') && W3D.ok) return spotTap3D(b);
  G.sfx('tap'); stopHint(); const i = +b.dataset.i;
  if (i === 5) { if (STATIONS.every(x => S.keys.includes(x.id))) startStory(RESCUE); else { b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); G.say(L.locked()); } return; }
  const st = STATIONS[i];
  const les = G.LESSONS.find(l => l.id === st.id);
  if (!les) { G.say('Vùng này đang được xây, con chọn vùng khác nhé.'); return; }
  mapTok++; G.say(st.name);
  // nhân vật nhảy tới vùng được chọn
  const me = $('#me'), P = mapGeom();
  me.classList.add('walk'); placeMe(P(i)); lastSpot = i;
  await G.sleep(700);
  me.classList.remove('walk');
  runLesson(les);
});
async function spotTap3D(b) {
  if (W3D.busy) return;                                  // Bum is already walking into a land
  G.sfx('tap'); stopHint(); const i = +b.dataset.i;
  if (i === 5) {
    if (!STATIONS.every(x => S.keys.includes(x.id))) { W3D.shake(5); G.say(L.locked()); return; }
    mapTok++; await W3D.walkTo(5, { lesson: true });
    if ($('#map').classList.contains('on')) { lastSpot = 5; startStory(RESCUE); }
    return;
  }
  const st = STATIONS[i];
  const les = G.LESSONS.find(l => l.id === st.id);
  if (!les) { W3D.shake(i); G.say('Vùng này đang được xây, con chọn vùng khác nhé.'); return; }
  mapTok++; G.say(st.name);
  const ok = await W3D.walkTo(i, { lesson: true });
  if (!ok || !$('#map').classList.contains('on')) return;
  lastSpot = i; runLesson(les);
}
// ---------- Chương 2: 15 đảo trong 3 vùng (Biển Chữ, Núi Số, Rừng Khám Phá) + Lễ Hội Ngôi Sao
const CH2 = [
  ['boat', 'Thuyền Chữ'], ['rhyme', 'Ghép Vần'], ['read', 'Đọc Câu'], ['caps', 'Chữ Hoa'], ['memory', 'Lật Thẻ'],
  ['bond', 'Tách Số'], ['compare', 'Lớn Bé'], ['tens', 'Bó Que'], ['hop', 'Nhảy Số'], ['pattern', 'Quy Luật'],
  ['phonics', 'Tiếng Anh'], ['beans', 'Đậu Thần'], ['sort', 'Săn Đồ'], ['story', 'Kể Chuyện'], ['simon', 'Nghe Làm'],
].map(([id, short]) => ({ id, short }));
// ---------- Chương 3: Bầu Trời Sao (các hành tinh + bệ phóng tàu vũ trụ)
// Thêm bài: một dòng ở đây, một dòng trong P3 (world3d.js), cùng thứ tự.
const CH3 = [['clock', 'Đồng Hồ', '⏰'], ['sounds', 'Xưởng Âm', '🔤'], ['earth', 'Trái Đất', '🌍'], ['day', 'Một Ngày', '📅'], ['senses', 'Giác Quan', '🔍'],
  ['goats', 'Ba Chú Dê', '🐐'], ['pigs', 'Ba Chú Heo', '🐷'], ['moves', 'Thể Dục', '🤸']].map(([id, short, ic]) => ({ id, short, ic }));
const PAD3 = CH3.length;
const trial3 = new Set();                       // chỉ dùng ở bản chơi thử (window.BUM_TRIAL): viên năng lượng tặng cho hành tinh chưa có bài
let lastSpot3 = null, flown3 = false;
const got3 = id => S.keys.includes(id) || trial3.has(id);
const can3 = c => !!les2(c.id) || !!window.BUM_TRIAL;
const flownYet = () => S.keys.includes('launch') || flown3;
const all3 = () => CH3.every(c => got3(c.id));
const next3 = () => { const i = CH3.findIndex(c => !got3(c.id) && can3(c)); return i >= 0 ? i : (all3() && !flownYet() ? PAD3 : -1); };
function geom3() {
  const lay = (W3D && W3D.ch3Layout && W3D.ch3Layout()) || CH3.map((c, j) => ({ x: -10 + j * 4, z: j % 2 ? 4 : 0 })).concat([{ x: -5, z: -4 }]);
  const W = innerWidth, H = innerHeight, xs = lay.map(n => n.x), zs = lay.map(n => n.z);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), z0 = Math.min(...zs), z1 = Math.max(...zs);
  return lay.map(n => ({ x: W * (0.2 + 0.66 * (n.x - x0) / (x1 - x0)), y: H * (0.27 + 0.52 * (n.z - z0) / (z1 - z0)) }));
}
function bg3(el, P) {
  const W = innerWidth, H = innerHeight, path = P.map(p => `${p.x.toFixed(0)},${p.y.toFixed(0)}`).join(' ');
  el.style.background = '';
  el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><defs><linearGradient id="g3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#15123f"/><stop offset="1" stop-color="#4a3390"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#g3)"/>
${Array.from({ length: 70 }, (_, k) => `<circle cx="${(k * 197.3) % W}" cy="${(k * 113.7) % H}" r="${1 + k % 3}" fill="#fff" opacity=".8"/>`).join('')}
<polyline points="${path}" fill="none" stroke="#ffe680" stroke-width="10" stroke-dasharray="4 24" stroke-linecap="round"/></svg>`;
}
function goMap3Ch(opt, tok, u3) {
  const P = u3 ? null : geom3();
  const fly = pendingKey && (pendingKey === 'launch' || CH3.some(c => c.id === pendingKey)) ? pendingKey : null; if (fly) pendingKey = null;
  const flyJ = fly ? CH3.findIndex(c => c.id === fly) : -1, lift = fly === 'launch';
  { const c = $('#map').classList; c.toggle('lift', opt.instant ? c.contains('lift') && !!u3 && W3D.flying() : lift); }   // giữ rương quà và lời nhắc nghỉ đợi tàu bay xong
  const dn = CH3.map(c => got3(c.id)), ni = next3(), open = all3() || flownYet();
  $('#spots').innerHTML = CH3.map((c, j) => `<button class="spot s2 s3 ${dn[j] ? 'done' : (j === ni ? 'next' : '')}" data-j="${j}" data-l="${c.id}" ${P ? `style="left:${P[j].x}px;top:${P[j].y}px"` : ''} aria-label="${c.short}"><span class="ic">${c.ic}</span><span class="lbl"><b>${c.ic}</b>${c.short}</span></button>`).join('')
    + `<button class="spot s2 s3 ${flownYet() ? 'won' : (open ? 'next' : 'locked')}" data-j="${PAD3}" data-l="launch" ${P ? `style="left:${P[PAD3].x}px;top:${P[PAD3].y}px"` : ''} aria-label="Tàu Vũ Trụ"><span class="ic">🚀</span><span class="lbl"><b>🚀</b>Tàu Vũ Trụ</span></button>`;
  $('#starN').textContent = S.stars;
  $('#keyRow').innerHTML = CH3.map((c, j) => `<span class="${dn[j] && j !== flyJ ? 'got' : ''}">⚡</span>`).join('');
  $('#doneBadge').style.display = 'none';
  const target = ni >= 0 ? ni : (open ? PAD3 : (lastSpot3 != null ? lastSpot3 : 0));
  const from = (lastSpot3 != null && !opt.instant) ? lastSpot3 : target;
  const say = () => {
    if (lift) return;
    if (opt.switched) return G.say([L2.ch3Intro(), ...(ni === PAD3 ? [L2.padOpen()] : [])]);
    if (flyJ >= 0) return G.say(ni === PAD3 ? [L2.orb(), L2.padOpen()] : [L2.orb(), L.map()]);
    if (ni === PAD3) return G.say(L2.padOpen());
    G.say(flownYet() && ni < 0 ? L2.ch3Done() : L.map());
  };
  const land = () => { const n = $('#keyRow').children[flyJ]; if (n) n.classList.add('got', 'land'); };
  if (u3) {
    W3D.bindSpots($('#spots'));
    W3D.onSettle = () => { if ($('#map').classList.contains('on')) fitLabels(); };
    W3D.enter({ chap: 3, done3: dn, next3: ni, open3: open, flown3: flownYet() && !lift, fly3: flyJ }, { at: opt.instant && W3D.busy ? W3D.where() : from, focus: opt.instant || opt.switched ? null : from, instant: !!opt.instant });
    fitLabels(); lastSpot3 = target;
    if (opt.instant) { armHint(); return; }
    say();
    (async () => {
      if (opt.switched) { await wait(1900); if (tok !== mapTok) return; fitLabels(); }
      if (flyJ >= 0) { await wait(700); if (tok !== mapTok) return; await W3D.flyOrb(flyJ); if (tok !== mapTok) return; land(); await wait(500); if (tok !== mapTok) return; }
      if (from !== target) { await W3D.walkTo(target); if (tok !== mapTok) return; }
      if (lift) return liftOff(tok);
      armHint();
    })();
    return;
  }
  bg3($('#bgMap'), P); fitLabels();
  const me = $('#me'); me.classList.remove('walk'); me.innerHTML = `<div class="flip"><div class="hop">${hero('happy')}</div></div>`;
  placeMe(P[target]); lastSpot3 = target;
  if (opt.instant) { armHint(); return; }
  if (flyJ >= 0) { G.burst(P[flyJ].x, P[flyJ].y); land(); }
  if (lift) return liftOff(tok);
  say(); armHint();
}
async function liftOff(tok) {
  stopHint(); $('#map').classList.add('lift');
  G.say(L2.lift()); G.sfx('win');
  if ($('#map').classList.contains('w3d') && W3D.ok) { await wait(600); await W3D.launch(); } else await wait(1200);
  $('#map').classList.remove('lift');
  flown3 = true;
  if (tok !== mapTok || !$('#map').classList.contains('on')) return;
  const p = document.querySelector('#spots .spot[data-l="launch"]'); if (p) p.className = 'spot s2 s3 won';
  G.sfx('win'); fireworks(4000); G.say(L2.ch3Done()); armHint();
}
async function spotTap3Ch(b) {
  const u3 = $('#map').classList.contains('w3d') && window.W3D && W3D.ok;
  if ($('#map').classList.contains('lift') || (u3 && (W3D.busy || W3D.flying()))) return;
  G.sfx('tap'); stopHint(); const j = +b.dataset.j;
  const nope = t => { if (u3) W3D.shake(j); else { b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); } return G.say(t); };
  const les = les2(j === PAD3 ? 'launch' : CH3[j].id);
  if (j === PAD3) {
    if (!all3() && !flownYet()) { nope(L2.padLocked()); armHint(); return; }
    if (!les || flownYet()) {                                   // đã bay rồi thì chạm là bay lại
      if (!les && !window.BUM_TRIAL && !flownYet()) { nope('Vùng này đang được xây, con chọn vùng khác nhé.'); return; }
      const tok = ++mapTok; if (u3) await W3D.walkTo(j); if (tok !== mapTok) return; lastSpot3 = j; return liftOff(tok);
    }
  } else if (!les) {
    const tok = ++mapTok; const said = nope('Vùng này đang được xây, con chọn vùng khác nhé.');
    if (window.BUM_TRIAL && !got3(CH3[j].id)) { await said; if (tok !== mapTok || !$('#map').classList.contains('on')) return; trial3.add(CH3[j].id); pendingKey = CH3[j].id; lastSpot3 = j; goMap(); } else armHint();
    return;
  }
  mapTok++; G.say(les.title);
  if (u3) { const ok = await W3D.walkTo(j, { lesson: true }); if (!ok || !$('#map').classList.contains('on')) return; }
  lastSpot3 = j; setCh(3); runLesson(les);
}
const L2 = (window.W3D && W3D.lines) || { ch3Intro: () => '', ch2Back: () => '', orb: () => '', padLocked: () => '', padOpen: () => '', lift: () => '', ch3Done: () => '', ch2Intro: () => '', ch1Back: () => '', beansToday: () => '', festLocked: () => '', ch2Done: () => '' };
let mapCh = [2, 3].includes(G.LS.get('mapCh', 1)) ? G.LS.get('mapCh', 1) : 1, lastSpot2 = null, swipeAt = 0;
const les2 = id => G.LESSONS.find(l => l.id === id);
const done2 = () => CH2.map(c => S.keys.includes(c.id));
const nextIdx2 = () => CH2.findIndex(c => !S.keys.includes(c.id));
const nextOk2 = () => nextIdx2() >= 0 || CH2.every(c => S.keys.includes(c.id));
function beansInfo() {
  const pad = n => String(n).padStart(2, '0'), d = new Date();
  const day = G.BEANS_DAY || `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const m = G.LS.get('beans', null);
  return { days: m && Array.isArray(m.days) ? m.days.length : 0, today: !!G.LS.get('beans_' + day, null) };
}
function setCh(c) { mapCh = c; G.LS.set('mapCh', c); }
// the map opens on the chapter of the last-played lesson
document.addEventListener('bum:screen', e => {
  if (!e.detail || e.detail.id !== 'lesson' || !G.curLesson) return;
  const j = CH2.findIndex(c => c.id === G.curLesson);
  const k3j = G.curLesson === 'launch' ? PAD3 : CH3.findIndex(c => c.id === G.curLesson);
  if (j >= 0) { setCh(2); lastSpot2 = j; }
  else if (k3j >= 0) { setCh(3); lastSpot3 = k3j; }
  else if (STATIONS.some(x => x.id === G.curLesson)) setCh(1);
});
function drawChNav() {
  const n = $('#chNav');
  n.className = 'chNav ' + (mapCh === 1 ? 'r' : 'l');
  n.innerHTML = mapCh === 1 ? '🎪<i>➜</i><b>2</b>' : mapCh === 3 ? '🎪<i>⬅</i><b>2</b>' : '🏰<i>⬅</i><b>1</b>';
  $('#chNav3').style.display = mapCh === 2 ? '' : 'none';
}
function switchCh(c) {
  if (c === mapCh || $('#map').classList.contains('lift') || (window.W3D && W3D.ok && (W3D.busy || W3D.flying()))) return;
  G.sfx('tap'); stopHint(); setCh(c);
  goMap({ switched: true });
}
$('#chNav').onclick = e => { e.stopPropagation(); switchCh(mapCh === 2 ? 1 : 2); };
$('#chNav3').onclick = e => { e.stopPropagation(); switchCh(3); };
{ let sx = 0, sy = 0, st0 = 0;
  $('#map').addEventListener('pointerdown', e => { sx = e.clientX; sy = e.clientY; st0 = Date.now(); });
  $('#map').addEventListener('pointerup', e => {
    const dx = e.clientX - sx, dy = e.clientY - sy;
    if (Date.now() - st0 > 2000 || Math.abs(dx) < 130 || Math.abs(dy) > Math.abs(dx) * 0.6) return;
    if (e.target.closest && e.target.closest('.top,.chNav')) return;
    swipeAt = Date.now();
    switchCh(Math.max(1, Math.min(3, mapCh + (dx < 0 ? 1 : -1))));
  });
}
// 2D fallback layout: same arrangement as the 3D chapter-2 world
function geom2() {
  const lay = (window.W3D && W3D.ch2Layout && W3D.ch2Layout()) || CH2.map((c, j) => ({ id: c.id, x: -12 + (j % 5) * 5 + Math.floor(j / 5) * 1.2, z: -4 + Math.floor(j / 5) * 4, reg: Math.floor(j / 5) })).concat([{ id: 'fest', x: 11.6, z: -6.6, reg: 3 }]);
  const W = innerWidth, H = innerHeight, x0 = -14.5, x1 = 13, z0 = -7.6, z1 = 6.4;
  return lay.map(n => ({ x: W * (0.15 + 0.8 * (n.x - x0) / (x1 - x0)), y: H * (0.24 + 0.62 * (n.z - z0) / (z1 - z0)), reg: n.reg }));
}
function bg2(el, P) {
  const W = innerWidth, H = innerHeight, rx = [0, P[4].x + (P[5].x - P[4].x) / 2, P[9].x + (P[10].x - P[9].x) / 2 + 10, W];
  const path = P.map(p => `${p.x.toFixed(0)},${p.y.toFixed(0)}`).join(' ');
  el.style.background = '';
  el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><defs>
<linearGradient id="g2a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fdcff"/><stop offset="1" stop-color="#3fb6ec"/></linearGradient>
<linearGradient id="g2b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9c2"/><stop offset="1" stop-color="#9be38a"/></linearGradient>
<linearGradient id="g2c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9f0a0"/><stop offset="1" stop-color="#4fbf5a"/></linearGradient></defs>
<rect x="0" y="0" width="${rx[1]}" height="${H}" fill="url(#g2a)"/><rect x="${rx[1]}" y="0" width="${rx[2] - rx[1]}" height="${H}" fill="url(#g2b)"/><rect x="${rx[2]}" y="0" width="${W - rx[2]}" height="${H}" fill="url(#g2c)"/>
${[0.3, 0.55, 0.8].map(f => `<path d="M10 ${H * f} q30 -16 60 0 t60 0 t60 0" fill="none" stroke="#fff" stroke-width="5" opacity=".6" stroke-linecap="round"/>`).join('')}
${[0.25, 0.5, 0.75].map((f, k) => { const cx = rx[1] + (rx[2] - rx[1]) * f, b = H * 0.2; return `<path d="M${cx - 70} ${b} L${cx} ${b - 90 - k * 10} L${cx + 70} ${b} Z" fill="#c4b4e0" stroke="#2b2140" stroke-width="5" stroke-linejoin="round"/>`; }).join('')}
${[0.15, 0.4, 0.65, 0.9].map(f => { const cx = rx[2] + (W - rx[2]) * f, b = H * 0.2; return `<rect x="${cx - 6}" y="${b - 30}" width="12" height="30" fill="#8a5a2b"/><circle cx="${cx}" cy="${b - 46}" r="30" fill="#3fae55" stroke="#2b2140" stroke-width="5"/>`; }).join('')}
<polyline points="${path}" fill="none" stroke="#fffaf0" stroke-width="18" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/>
<polyline points="${path}" fill="none" stroke="#e0b97a" stroke-width="6" stroke-dasharray="2 22" stroke-linecap="round"/>
${['🌊 Biển Chữ', '⛰️ Núi Số', '🌳 Rừng Khám Phá'].map((t, k) => `<text x="${(rx[k] + rx[k + 1]) / 2}" y="${H * 0.2}" text-anchor="middle" font-size="30" font-weight="800" fill="#2b2140" stroke="#fffaf0" stroke-width="8" paint-order="stroke">${t}</text>`).join('')}
</svg>`;
}
function goMap2(opt, tok, u3) {
  const P2 = u3 ? null : geom2();
  const dn = done2(), ni = nextIdx2(), all2 = dn.every(Boolean), bi = beansInfo();
  const fly = pendingKey && CH2.some(c => c.id === pendingKey) ? pendingKey : null; if (fly) pendingKey = null;
  const flyJ = fly ? CH2.findIndex(c => c.id === fly) : -1;
  $('#spots').innerHTML = CH2.map((c, j) => {
    const L = les2(c.id), ic = (L && L.icon) || '⭐';
    const cls = (dn[j] ? 'done' : (j === ni ? 'next' : '')) + (c.id === 'beans' && !bi.today ? ' today' : '');
    const pos = P2 ? `style="left:${P2[j].x}px;top:${P2[j].y}px"` : '';
    return `<button class="spot s2 ${cls}" data-j="${j}" data-l="${c.id}" ${pos} aria-label="${(L && L.title) || c.short}"><span class="ic">${ic}</span><span class="lbl"><b>${ic}</b>${c.short}</span></button>`;
  }).join('') + `<button class="spot s2 ${all2 ? 'won' : 'locked'}" data-j="15" data-l="fest" ${P2 ? `style="left:${P2[15].x}px;top:${P2[15].y}px"` : ''} aria-label="Lễ Hội Ngôi Sao"><span class="ic">🎪</span><span class="lbl"><b>🎪</b>Lễ Hội</span></button>`;
  $('#starN').textContent = S.stars;
  const cnt = dn.filter(Boolean).length - (flyJ >= 0 ? 1 : 0);
  $('#keyRow').innerHTML = `<span class="got" style="font-size:30px">🚩</span><b id="flagN" style="font-size:28px">${cnt}/15</b>`;
  $('#doneBadge').style.display = 'none';
  const target = ni >= 0 ? ni : 15;
  const from = (lastSpot2 != null && !opt.instant) ? lastSpot2 : target;
  const say = () => {
    if (opt.switched) G.say([L2.ch2Intro(), ...(bi.today ? [] : [L2.beansToday()])]);
    else if (all2 && flyJ < 0) G.say(L2.ch2Done());
    else if (!bi.today) G.say([L.map(), L2.beansToday()]);
    else G.say(L.map());
  };
  const finish = async () => {
    if (flyJ >= 0) { const n = $('#flagN'); if (n) n.textContent = dn.filter(Boolean).length + '/15'; G.sfx('star'); }
    if (flyJ >= 0 && all2) { G.sfx('win'); fireworks(3500); await G.say(L2.ch2Done()); }
  };
  if (u3) {
    W3D.bindSpots($('#spots'));
    W3D.onSettle = () => { if ($('#map').classList.contains('on')) fitLabels(); };
    W3D.enter({ chap: 2, done2: dn, next2: ni, all2, beansDays: bi.days, beansToday: bi.today, fly2: flyJ }, { at: from, focus: opt.instant || opt.switched ? null : from, instant: !!opt.instant });
    fitLabels(); lastSpot2 = target;
    if (opt.instant) { armHint(); return; }
    say();
    (async () => {
      if (opt.switched) { await wait(1900); if (tok !== mapTok) return; fitLabels(); }
      if (flyJ >= 0) { await wait(500); if (tok !== mapTok) return; await W3D.popFlag(flyJ); if (tok !== mapTok) return; await finish(); if (tok !== mapTok) return; }
      if (from !== target) { await W3D.walkTo(target); if (tok !== mapTok) return; }
      armHint();
    })();
    return;
  }
  bg2($('#bgMap'), P2);
  fitLabels();
  const me = $('#me');
  me.classList.remove('walk');
  me.innerHTML = `<div class="flip"><div class="hop">${hero('happy')}</div></div>`;
  placeMe(P2[from]); lastSpot2 = target;
  if (opt.instant) { armHint(); return; }
  say();
  (async () => {
    if (flyJ >= 0) { await wait(400); if (tok !== mapTok) return; const p = P2[flyJ]; G.burst(p.x, p.y); G.sfx('pop'); await finish(); if (tok !== mapTok) return; }
    if (from !== target) {
      const a = P2[from], b = P2[target];
      me.querySelector('.flip').classList.toggle('l', b.x < a.x);
      void me.offsetWidth; me.classList.add('walk'); placeMe(b);
      await wait(1550); if (tok !== mapTok) return;
      me.classList.remove('walk'); me.querySelector('.flip').classList.remove('l');
    }
    armHint();
  })();
}
async function spotTap2(b) {
  const u3 = $('#map').classList.contains('w3d') && window.W3D && W3D.ok;
  if (u3 && (W3D.busy || W3D.flying())) return;
  G.sfx('tap'); stopHint(); const j = +b.dataset.j;
  if (j === 15) {
    if (!CH2.every(c => S.keys.includes(c.id))) { if (u3) W3D.shake(15); else { b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); } G.say(L2.festLocked()); return; }
    mapTok++;
    if (u3) await W3D.walkTo(15);
    G.sfx('win'); fireworks(3500); G.say(L2.ch2Done()); lastSpot2 = 15; armHint();
    return;
  }
  const c = CH2[j], les = les2(c.id);
  if (!les) { if (u3) W3D.shake(j); G.say('Vùng này đang được xây, con chọn vùng khác nhé.'); return; }
  mapTok++; G.say(les.title);
  if (u3) { const ok = await W3D.walkTo(j, { lesson: true }); if (!ok || !$('#map').classList.contains('on')) return; }
  else { const me = $('#me'), P2 = geom2(); me.classList.add('walk'); placeMe(P2[j]); await G.sleep(700); me.classList.remove('walk'); }
  lastSpot2 = j; setCh(2); runLesson(les);
}
$('#toCreator').onclick = () => { G.sfx('tap'); openCreator(false); };
document.addEventListener('g-stars', () => { const n = $('#starN'); if (n) n.textContent = S.stars; });
addEventListener('resize', () => { const m = $('#map'); if (!m.classList.contains('on')) return; if (m.classList.contains('w3d')) setTimeout(fitLabels, 60); else goMap({ instant: true }); });

// ---------- lesson
let curLesson = null, runTok = 0;                    // runTok: thoát hay chạy bài khác thì kết quả của lượt cũ bị bỏ
function runLesson(les) {
  const my = ++runTok;
  curLesson = les; G.curLesson = les.id; show('lesson');
  const stage = $('#stage'); stage.innerHTML = ''; stage.className = '';
  const calm = les.kid === 'bean' && !les.battle;                 // bài của bé 3 tuổi: không trận đánh, không mất tim, không trừ sao
  const bt = (f, ...a) => { try { if (!calm && G.battle && G.battle[f]) return G.battle[f](...a); } catch (e) { console.warn('battle', e); } };
  G.hush = false;
  if (G.learn) { G.learn.clear(); G.learn.src = les.src || 'lesson'; }
  const lose = () => { G.hush = true; G.stop(); stage.innerHTML = ''; runLesson(les); };
  bt('start', $('#battleLayer'), les, { restart: lose, quit: () => { runTok++; G.hush = true; G.stop(); bt('end'); stage.innerHTML = ''; G.hush = false; goMap(); } });
  les.run(stage, {
    done: async r => { G.stop(); await bt('win', r); if (my !== runTok) return; stage.innerHTML = ''; reward(les, (r && r.stars) || 1); },
    quit: () => { if (my !== runTok) return; runTok++; G.stop(); bt('end'); stage.innerHTML = ''; goMap(); },
  });
}
let rTok = 0;
async function reward(les, stars) {
  const tok = ++rTok;
  show('reward');
  stars = Math.max(1, Math.min(3, stars | 0));
  const first = !les.side && !S.keys.includes(les.id);             // les.side: hoạt động ngoài đảo (quái cũ, nhiệm vụ phụ), không có chìa khoá
  if (!les.side) G.giveKey(les.id); G.addStars(stars);
  try { document.dispatchEvent(new CustomEvent('bum:reward', { detail: { id: les.id, stars, first } })); } catch (e) {}
  if (first) pendingKey = les.id;
  { const si = STATIONS.findIndex(s => s.id === les.id); if (si >= 0) lastSpot = si; }
  const title = G.PRAISE[Math.floor(Math.random() * G.PRAISE.length)];
  $('#rTitle').textContent = title;
  const t = $('#rTitle'); t.style.animation = 'none'; void t.offsetWidth; t.style.animation = '';
  const go = $('#rGo'); go.classList.remove('show'); go.textContent = G.KID === 'bean' ? 'Chơi tiếp ➜' : 'Về bản đồ ➜';
  const key = $('#rKey'), slot = $('#rSlot');
  key.className = 'keybig'; slot.className = 'kslot';
  const showKey = first && G.KID === 'bum';                        // Bean chưa có cổng khoá nên chỉ nhận sao
  key.style.display = slot.style.display = showKey ? '' : 'none';
  $('#rStars').innerHTML = [0, 1, 2].map(() => '<span>⭐</span>').join('');
  $('#rStars').style.top = showKey ? '' : '46%';
  G.sfx('win'); confetti($('#confetti'));
  const voice = G.say([title, ...(showKey ? [L.gotKey()] : [])]);
  const anim = (async () => {
    if (showKey) {
      await wait(250); if (tok !== rTok) return;
      void key.offsetWidth; key.classList.add('in');
      await wait(1400); if (tok !== rTok) return;
      slot.classList.add('lit'); G.sfx('pop'); G.burst(innerWidth / 2, innerHeight * .42);
    }
    const sp = $('#rStars').children;
    for (let i = 0; i < stars; i++) {
      await wait(450); if (tok !== rTok) return;
      sp[i].classList.add('got'); G.sfx('star');
      const r = sp[i].getBoundingClientRect(); G.burst(r.left + r.width / 2, r.top + r.height / 2);
    }
  })();
  await Promise.all([voice, anim]);
  if (tok !== rTok) return;
  await wait(250);
  go.classList.add('show'); G.sfx('pop');
}
$('#rGo').onclick = () => { if (!$('#rGo').classList.contains('show')) return; G.sfx('tap'); rTok++; goMap(); };

// ---------- parent gate + settings
let holdT = null, holdStart = 0, pBack = null;       // pBack: bé đang chơi lúc mở cài đặt, đóng thì trả lại
function openGate() { $('#gate').style.display = 'flex'; }
const hb = $('#holdBtn');
hb.addEventListener('pointerdown', () => { cancelAnimationFrame(holdT); holdStart = Date.now(); const tick = () => { const p = Math.min(1, (Date.now() - holdStart) / 2000); hb.querySelector('i').style.height = p * 100 + '%'; if (p >= 1) { $('#gate').style.display = 'none'; hb.querySelector('i').style.height = 0; openParent(); } else holdT = requestAnimationFrame(tick); }; tick(); });
const cancelHold = () => { cancelAnimationFrame(holdT); hb.querySelector('i').style.height = 0; };
hb.addEventListener('pointerup', cancelHold); hb.addEventListener('pointerleave', cancelHold);
$('#gate').addEventListener('click', e => { if (e.target.id === 'gate') $('#gate').style.display = 'none'; });
$('#gearS').onclick = $('#gearM').onclick = () => { G.sfx('tap'); openGate(); };
function openParent() {
  stopHint(); if (!pBack) pBack = G.KID;
  $('#pHero').value = G.kidName('bum'); $('#pSib').value = G.kidName('bean');
  document.querySelectorAll('#pKid button').forEach(b => { b.classList.toggle('sel', b.dataset.v === G.KID); b.textContent = G.kidName(b.dataset.v); });
  $('#pBum').style.display = $('#pPhotoDel').style.display = G.KID === 'bum' ? '' : 'none';
  $('#pReset').textContent = `${S.heroName} chơi lại từ đầu`; $('#pFr').value = S.friendName;
  document.querySelectorAll('#pPair button').forEach(b => b.classList.toggle('sel', b.dataset.v === (S.pairFix ? S.pair : 'auto')));
  document.querySelectorAll('#pWait button').forEach(b => b.classList.toggle('sel', (b.dataset.v === '1') === G.WAIT_ON));
  $('#parent').classList.add('on');
}
const pNames = () => G.setNames($('#pHero').value.trim() || 'Bum', $('#pSib').value.trim() || 'Bean', $('#pFr').value.trim() || 'Miu');
$('#pKid').onclick = e => { const b = e.target.closest('button'); if (!b) return; pNames(); G.setKid(b.dataset.v); openParent(); };
$('#pPair').onclick = e => { const b = e.target.closest('button'); if (!b) return; S.pairFix = b.dataset.v !== 'auto'; if (S.pairFix) S.pair = b.dataset.v; G.save(); openParent(); };
$('#pWait').onclick = e => { const b = e.target.closest('button'); if (!b) return; G.WAIT_ON = b.dataset.v === '1'; G.LS.set('wait', G.WAIT_ON); openParent(); };
$('#pPhotoDel').onclick = () => { S.look.faceImg = null; G.save(); drawSplash(); };
// xem lại phim: giữ mảnh tranh, hình dán đã có; chơi lại truyện: chỉ xoá sổ truyện của bé đang chọn
const truyen = lai => () => {
  const K = G.KID === 'bean' ? 'city_mina' : 'city_tranh'; pNames(); pBack = null; G.sfx('tap');
  G.LS.set(K, lai ? {} : Object.assign({}, G.LS.get(K, {}), { phim: false })); G.LS.set('seenStory', true);
  $('#parent').classList.remove('on'); drawSplash(); if (G.CITY && G.CITY.on) G.CITY.stop(); chooseKid(); document.querySelector(`#splash .kid[data-kid=${G.KID}]`).click();
};
$('#pPhim').onclick = truyen(false); $('#pTruyen').onclick = truyen(true);
let hoiXoa = 0;
$('#pReset').onclick = () => {
  if (Date.now() - hoiXoa > 5000) { hoiXoa = Date.now(); $('#pReset').textContent = `Chạm lần nữa: xoá hết sao của ${S.heroName}`; setTimeout(() => { $('#pReset').textContent = `${S.heroName} chơi lại từ đầu`; }, 5000); return; }
  hoiXoa = 0; G.LS.set(G.KID === 'bean' ? 'city_mina' : 'city_tranh', {}); pBack = null; S.keys = []; S.stars = 0; trial3.clear(); flown3 = false; lastSpot3 = null; G.save(); G.LS.set('seenStory', false); G.LS.set('rescued', false); lastSpot = null; $('#parent').classList.remove('on'); drawSplash(); show('splash'); };
$('#pClose').onclick = () => {
  pNames(); if (pBack) G.setKid(pBack); pBack = null;
  $('#parent').classList.remove('on'); drawSplash();
  if ($('#map').classList.contains('on')) goMap({ instant: true });
};
// những gì màn hình giữ trong bộ nhớ thì nạp lại khi đổi bé
function readKid() {
  G.WAIT_ON = G.LS.get('wait', true);
  mapCh = [2, 3].includes(G.LS.get('mapCh', 1)) ? G.LS.get('mapCh', 1) : 1;
  lastSpot = lastSpot2 = lastSpot3 = pendingKey = null; badgeNew = flown3 = false; trial3.clear();
}
document.addEventListener('bum:kid', readKid);
readKid();

if (window.ART && ART.DEFAULT_LOOK) G.DEFAULT_LOOK = ART.DEFAULT_LOOK;
if (window.ART && ART.DEFAULT_LOOK && G.KID === 'bum' && !G.LS.get('state', null)) { S.look = Object.assign({}, ART.DEFAULT_LOOK); }
drawSplash();
$('#libBtn').onclick = () => { G.sfx('tap'); G.library.open(); };                 // thư viện theo môn: library.js
window.__shell = { chooseKid, drawSide, playFinale, openLib: () => G.library.open(), openParent, openGate, goMap, openCreator, startStory, runLesson, reward, show, RESCUE, STORY, armHint, firework, fireworks };
addEventListener('unhandledrejection', e => { if (e.reason === 'quit') e.preventDefault(); });   // bấm 🏠 giữa lúc bài đang giảng: bài dừng bằng throw 'quit', không phải lỗi
window.__ready = true;
if (G.early) { G.early.classList.remove('go'); G.early.click(); }
}
