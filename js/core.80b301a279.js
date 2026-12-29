// ===== Bum & Bean — lõi game (âm thanh, luật nghe hết câu, thưởng, đăng ký bài) =====
(function () {
  const G = (window.G = window.G || {});

  // ---------- hai bé, mỗi bé một ngăn dữ liệu riêng (xem HAI_BE.md)
  // Bum giữ tiền tố cũ 'bum_' nên dữ liệu có từ trước vẫn là của Bum; Bean dùng 'bean_'.
  const PRE = { bum: 'bum_', bean: 'bean_' };
  G.KIDS = ['bum', 'bean'];
  // khôi phục từ file sao lưu (backup.js): đổ vào localStorage trước khi có phần nào đọc. Thay trọn ngăn của bé được chọn; lỗi giữa chừng thì trả lại như cũ.
  (() => {
    let g; try { g = JSON.parse(sessionStorage.getItem('bb_nap')); sessionStorage.removeItem('bb_nap'); } catch (e) {} if (!g || !g.data) return;
    const cua = k => (g.be || []).some(b => PRE[b] && k.startsWith(PRE[b])), old = {}, giu = /_(playtime|city_nhiepanh)$/; let kq = 'xong';
    for (const k of Object.keys(localStorage)) if (cua(k)) old[k] = localStorage.getItem(k);
    const dat = o => { for (const k of Object.keys(localStorage)) if (cua(k)) localStorage.removeItem(k); for (const k in o) if (cua(k)) localStorage.setItem(k, o[k]); };
    try {
      const moi = Object.assign({}, g.data);
      for (const k in old) if (giu.test(k) && !(k in moi)) moi[k] = old[k];                       // file không có hai phần này thì giữ của máy
      if (!g.anh && old.bum_state && moi.bum_state) { const f = (JSON.parse(old.bum_state).look || {}).faceImg, s = JSON.parse(moi.bum_state); if (f) { s.look = Object.assign({}, s.look, { faceImg: f }); moi.bum_state = JSON.stringify(s); } }
      dat(moi);
    } catch (e) { kq = 'loi'; try { dat(old); } catch (x) {} }
    try { sessionStorage.setItem('bb_nap_kq', kq); } catch (e) {}
  })();
  const asked = new URLSearchParams(location.search).get('kid');              // ?kid=bean: chỉ để test
  G.KID = PRE[asked] ? asked : 'bum';
  G.kidKey = k => PRE[G.KID] + k;
  const LS = {
    get(k, d) { try { const v = localStorage.getItem(G.kidKey(k)); if (v == null) return d; const o = JSON.parse(v); return d && typeof d === 'object' && (!o || typeof o !== 'object' || Array.isArray(o) !== Array.isArray(d)) ? d : o; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(G.kidKey(k), JSON.stringify(v)); } catch (e) {} },
  };
  G.LS = LS;
  G.state = {};                                              // luôn là một đối tượng; đổi bé thì thay ruột
  const bumState = () => { const k = G.KID; G.KID = 'bum'; const s = LS.get('state', {}); G.KID = k; return s && typeof s === 'object' ? s : {}; };
  function loadState() {
    const S = G.state, bum = bumState();
    const names = { bum: bum.heroName || 'Bum', bean: !bum.sibName || bum.sibName === 'Em' ? 'Bean' : bum.sibName, friend: bum.friendName || 'Miu' };
    const base = {
      pair: 'ee',                                            // pair: 'ee' (e/ê) | 'aa' (ă/â) | 'au' (â/ư)
      stars: 0, keys: [],                                    // keys: id các bài đã qua
      look: G.KID === 'bum' ? Object.assign({}, G.DEFAULT_LOOK || { outfit: 'bum', skin: 0, hair: 0, hairColor: 0, shirt: 0, faceImg: null }) : {},
    };
    for (const k of Object.keys(S)) delete S[k];
    Object.assign(S, base, LS.get('state', {}), { friendName: names.friend });
    if (G.KID === 'bum') Object.assign(S, { heroName: names.bum, sibName: names.bean });
    else Object.assign(S, { heroName: names.bean, sibName: names.bum, sibLook: bum.look || {} });   // tên và áo của Bum luôn theo ngăn của Bum
  }
  loadState();
  G.save = () => LS.set('state', G.KID === 'bum' ? G.state : Object.assign({}, G.state, { sibLook: undefined }));
  let playing = G.KID;                                       // khác G.KID chỉ trong lúc G.asKid
  G.kidName = k => (k === playing ? G.state.heroName : G.state.sibName);
  G.setNames = (bum, bean, friend) => {
    if (G.KID === 'bum') { Object.assign(G.state, { heroName: bum, sibName: bean, friendName: friend }); G.save(); return; }
    try { localStorage.setItem('bum_state', JSON.stringify(Object.assign(bumState(), { heroName: bum, sibName: bean, friendName: friend }))); } catch (e) {}
    loadState();
  };
  // kid của bài, nhiệm vụ, nút bản đồ: 'bum' | 'bean' | 'both'
  G.forKid = (x, def = 'bum', kid = G.KID) => { const k = (x && x.kid) || def; return k === 'both' || k === kid; };
  // đổi bé: mọi phần giữ dữ liệu trong bộ nhớ nghe 'bum:kid' để nạp lại
  G.setKid = k => {
    if (!PRE[k] || k === G.KID) return;
    G.stop(); G.KID = playing = k; loadState();
    if (G.learn) G.learn._use(k);
    document.dispatchEvent(new CustomEvent('bum:kid', { detail: { kid: k } }));
  };
  // đọc sổ của bé kia mà không đổi người đang chơi (báo cáo). fn phải chạy xong ngay, không await.
  G.asKid = (k, fn) => {
    const old = G.KID; if (k === old) return fn();
    G.KID = k; G.learn._use(k);
    try { return fn(); } finally { G.KID = old; G.learn._use(old); }
  };

  // ---------- âm thanh: file giọng đọc dựng sẵn (audio.json) + dự phòng speechSynthesis
  const AUDIO = {};             // text đã chuẩn hoá -> objectURL
  G.norm = t => t.trim().replace(/\s+/g, ' ');
  G.loadAudio = async (url) => {
    if (!url) {                                                   // phần đầu phải có trước khi bé này chơi; phần sau tải ngầm
      const [first, later] = G.AUDIO_FILES[G.KID];
      await G.loadAudio(first);
      G.moreAudio = later.reduce((p, f) => p.then(() => G.loadAudio(f)), Promise.resolve()); return;
    }
    if (Array.isArray(url)) { await Promise.all(url.map(u => G.loadAudio(u))); return; }
    return (loads[url] = loads[url] || loadFile(url));
  };
  // audio_chung.json: câu chung mà cả Bean cũng cần (khen, tủ đồ, bản đồ…), để Bean vào chơi không phải đợi giọng bài của Bum
  G.AUDIO_FILES = {
    bum: [['audio_city.json', 'audio_city2.json', 'audio_lamlang.json', 'audio1.json'], ['audio2.json', 'audio3.json', 'audio8.json', 'audio9.json', 'audio10.json', 'audio11.json', 'audio7.json', 'audio4.json', 'audio5.json']],      // vào thẳng phố nên giọng của phố về trước
    bean: [['audio_chung.json', 'audio_city.json', 'audio_lamlang.json'], ['audio_bean.json']],
  };
  // Giọng của từng nhiệm vụ trong phố: audio_mc_<id>.json, chỉ tải khi bé nhận việc, giữ 6 gói gần nhất để máy tính bảng không đầy bộ nhớ.
  G.CITY_PACKS = ['amcuoi', 'amdau2', 'anhtoan', 'bandohinh', 'banhang', 'bbanh', 'bbong', 'bca', 'bcamon', 'bcat', 'bchao', 'bcho', 'bdem', 'bdino', 'bfarm', 'bgau', 'bhinh', 'bkem', 'bmau', 'bmua', 'bngu', 'bnhac', 'bnhay', 'bquanao', 'bruatay', 'bsao', 'btau', 'btaumau', 'bthucan', 'bthucung', 'btiengkeu', 'btolon', 'bvitcon', 'bvuon', 'bxe', 'bxebuyt', 'bzoo', 'c_be_bears', 'c_be_clothes', 'c_be_count', 'c_be_day', 'c_be_full', 'c_be_jobs', 'c_be_order', 'c_be_plant', 'c_be_rhyme', 'c_be_roll', 'c_be_song', 'c_be_trace', 'c_be_why', 'c_beans', 'c_boat', 'c_bond', 'c_build', 'c_caps', 'c_cards', 'c_clock', 'c_compare', 'c_cuaai', 'c_day', 'c_dayro', 'c_earth', 'c_goats', 'c_hop', 'c_hunt', 'c_listen', 'c_loihay', 'c_math', 'c_memory', 'c_moves', 'c_ngheviet', 'c_noichim', 'c_pattern', 'c_phonics', 'c_pigs', 'c_raprobot', 'c_read', 'c_rhyme', 'c_robot', 'c_robotve', 'c_simon', 'c_sort', 'c_sounds', 'c_story', 'c_tens', 'c_tochu', 'c_vancuoi', 'c_vandai', 'c_vetheo', 'c_viettu', 'c_xepcau', 'camxuc', 'cannang', 'cansokem', 'cauchuyen2', 'caumat', 'chimnoi2', 'chuhoa', 'chuyentau', 'cuuhoa1', 'daulac', 'demnhanh2', 'docdon', 'docnhan', 'doiam', 'doixung', 'dongho', 'dothuoc', 'g_abc', 'g_banimals', 'g_banmoi', 'g_bco', 'g_bhinh', 'g_bkh', 'g_bmau', 'g_bnhac', 'g_bong', 'g_bso', 'g_btau', 'g_btruyen', 'g_cothe', 'g_cuuho', 'g_dauthanh', 'g_dien', 'g_dioto', 'g_docanh', 'g_docdoan', 'g_dothu', 'g_ghepam', 'g_haichu', 'g_kechuyen', 'g_lich', 'g_loivan', 'g_nghiem', 'g_nhaanh', 'g_noiso', 'g_quyluat', 'g_robotnoi', 'g_soam', 'g_tachso', 'g_taxi', 'g_thamtuhinh', 'g_thuthu', 'g_tiaso', 'g_tien', 'g_vanlo', 'g_vongdoi', 'gachcau', 'gaungu1', 'gaungu2', 'gaungu3', 'gaungu4', 'ghepam', 'guidethu', 'kechuyen', 'khobau1', 'khobau2', 'khobau3', 'khobau4', 'khobaukey', 'laprobot', 'laproto', 'lehoi1', 'lehoi2', 'lehoi3', 'lehoi4', 'lobanh', 'mau', 'namcham2', 'nguyenam', 'nhaydem', 'phamau2', 'phongten', 'quyluat', 'robotduong', 'robotlap', 'sonha', 'taimat', 'tauthang', 'thamtu', 'thamtul1', 'thamtul2', 'thamtul3', 'thamtul4', 'thoitiet', 'thuthu', 'thuy1', 'thuy2', 'thuy3', 'thuy4', 'tiemkem2', 'tiengdan', 'timchu', 'tramvutru1', 'tramvutru2', 'tramvutru3', 'tramvutru4', 'tranh6', 'trongcay', 'vandau2', 'vatlieu', 'vebando', 'vetranh', 'vietchu', 'vitcon1', 'vitcon2', 'vitcon3', 'vitcon4', 'xaythap', 'xecauvong1', 'xecauvong2', 'xecauvong3', 'xecauvong4'];                                             // build.py điền các gói có file
  const own = {}, packs = [];
  G.cityPack = async id => {
    if (!G.CITY_PACKS.includes(id)) return; const url = `audio_mc_${id}.json`, i = packs.indexOf(id); if (i >= 0) packs.splice(i, 1); packs.push(id);
    while (packs.length > 6) { const x = packs.shift(); delete loads[`audio_mc_${x}.json`]; for (const k in own) if (own[k] === x) { URL.revokeObjectURL(AUDIO[k]); delete AUDIO[k]; delete own[k]; } }
    return (loads[url] = loads[url] || loadFile(url, id));
  };
  const loads = {};
  const loadFile = async (url, pack) => {
    try {
      const j = await (await fetch(url)).json();
      for (const [k, b64] of Object.entries(j)) {
        const bin = atob(b64), u = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
        if (!AUDIO[k]) { AUDIO[k] = URL.createObjectURL(new Blob([u], { type: 'audio/mpeg' })); if (pack) own[k] = pack; } else if (own[k]) { if (pack) own[k] = pack; else delete own[k]; }
      }
    } catch (e) { delete loads[url]; console.warn(url + ' không có, dùng giọng máy', e); }
  };
  // Trang bị ẩn (tắt màn hình, sang app khác): giọng và nhạc dừng. Mở lại thì câu đang dở được đọc lại từ đầu, các câu sau đọc tiếp.
  const seen = [], ctxs = [];                                // seen: việc đợi tới khi trang hiện lại; ctxs: mọi AudioContext (nhạc trận, tiếng động của bài)
  const whenSeen = fn => { if (document.hidden) seen.push(fn); else fn(); };
  const AC0 = window.AudioContext || window.webkitAudioContext;
  if (AC0) window.AudioContext = window.webkitAudioContext = class extends AC0 { constructor(...a) { super(...a); ctxs.push(this); if (document.hidden) this.suspend().catch(() => {}); } };
  const wakeAudio = () => { if (document.hidden) return; for (let i = ctxs.length; i--;) { const c = ctxs[i]; if (c.state === 'closed') ctxs.splice(i, 1); else if (c.state !== 'running') c.resume().catch(() => {}); } };
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { if (held) held.hide(); ctxs.forEach(c => { if (c.state === 'running') c.suspend().catch(() => {}); }); }
    else { wakeAudio(); if (held) held.show(); seen.splice(0).forEach(f => f()); }
  });
  document.addEventListener('pointerup', wakeAudio, true);     // app khác vừa giành loa thì lần chạm sau tiếng động có lại
  let held = null;                                           // câu đang phát: { hide(), show() }
  let player = null;                                         // một thẻ Audio dùng cho mọi câu: Chrome Android chỉ cho vài chục trình phát cùng lúc, tạo mới mỗi câu thì chơi lâu sẽ mất giọng
  // iPhone chỉ cho phát tiếng khi thẻ Audio đã phát một lần ngay trong lúc chạm: lần chạm nào cũng thử phát một mẩu im lặng, tới khi được thì thôi
  const im = () => { const n = 800, b = new ArrayBuffer(44 + n), v = new DataView(b), w = (o, t) => [...t].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0))); w(0, 'RIFF'); v.setUint32(4, 36 + n, true); w(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); w(36, 'data'); v.setUint32(40, n, true); new Uint8Array(b, 44).fill(128); return URL.createObjectURL(new Blob([b], { type: 'audio/wav' })); };
  let moTieng = false, mauIm = null;
  const mo = () => { if (moTieng || G.MUTE || (cur && !cur.paused)) return; const a = player = player || new Audio(); a.src = mauIm = mauIm || im(); a.play().then(() => { moTieng = true; }, e => { if (e.name === 'AbortError') moTieng = true; }); };
  document.addEventListener('click', mo, true); document.addEventListener('touchend', mo, true);
  // đợi tới khi mọi câu đã có tiếng (đã tải về), nhiều nhất ms: phim không chiếu câm lúc mạng chậm
  G.coTieng = (ds, ms = 20000) => { if (G.MUTE) return Promise.resolve(); const t0 = Date.now(), k = ds.map(G.norm), du = () => k.every(x => AUDIO[x]); if (G.clip) return Promise.race([Promise.all(k.map(x => G.clip(x).catch(() => null))), new Promise(r => setTimeout(r, ms))]); return new Promise(r => { (function xem() { if (du() || Date.now() - t0 > ms) r(); else setTimeout(xem, 250); })(); }); };
  G.tieng = k => { k = G.norm(k); return AUDIO[k] || !G.clip ? Promise.resolve(AUDIO[k] || null) : G.clip(k); };      // địa chỉ file tiếng của một câu hay bài hát, null nếu chưa có
  let cur = null, speaking = false, curRes = null, turn = 0;   // turn: lượt đọc; bị ngắt thì câu sau của lượt cũ không đọc nữa
  G.isSpeaking = () => speaking;
  G.stop = () => { turn++; if (cur) { cur.onended = cur.onerror = null; cur.pause(); cur = null; } held = null; try { speechSynthesis.cancel(); } catch (e) {} speaking = false; const r = curRes; curRes = null; if (r) r(); };
  function sayOne(text) {
    const k = G.norm(text);
    return new Promise(res0 => {
      let done = false, timer = 0;
      const res = () => { if (done) return; done = true; clearTimeout(timer); clearInterval(timer); held = null; if (curRes === res) curRes = null; res0(); }; curRes = res;
      const after = ms => { clearTimeout(timer); timer = setTimeout(res, ms); };
      if (G.MUTE) return after(G.FAST ? 170 : 300 + k.length * 45);             // chế độ test
      // Không tin onended: mỗi nửa giây xem tiếng có chạy tới không. Đứng 2 giây thì gọi phát lại, 4 giây thì bỏ qua câu để nút không bị khoá mãi.
      const play = src => {
        if (done) return;
        const a = player = player || new Audio(); let at = -1, still = 0;
        const go = () => a.play().catch(e => { if (cur === a && !done && !document.hidden && e.name !== 'AbortError') after(400 + k.length * 60); });
        const start = () => {
          if (done) return; cur = a; a.onended = a.onerror = res; a.src = src; go();
          held = { hide: () => { clearInterval(timer); a.pause(); }, show: start }; at = -1; still = 0;
          clearInterval(timer); timer = setInterval(() => {
            if (a.currentTime !== at) { at = a.currentTime; still = 0; return; }
            if (a.duration && at >= a.duration - .15) return res();
            if (++still === 4) go(); else if (still >= 8) res();
          }, 500);
        };
        whenSeen(start);
      };
      const machine = async () => {
        if (done) return; clearTimeout(timer);
        if (G.CITY && G.CITY.on) return after(700 + k.length * 65);           // trong phố không bao giờ dùng giọng máy: câu chưa thu thì chỉ hiện chữ
        try { if (!speechSynthesis.getVoices().length) await new Promise(r => { speechSynthesis.addEventListener('voiceschanged', r, { once: true }); setTimeout(r, 1500); }); } catch (e) {}   // danh sách giọng của máy tới chậm
        if (done) return;
        const start = () => { if (done) return; try {
          const en = k.startsWith('[en]');                            // "[en]…" = câu tiếng Anh
          const u = new SpeechSynthesisUtterance(en ? k.slice(4).trim() : k); u.lang = en ? 'en-US' : 'vi-VN'; u.rate = 0.85;
          const all = speechSynthesis.getVoices(), v = all.find(v => (en ? /^en/i : /^vi/i).test(v.lang)); if (v) u.voice = v;
          if (all.length && !v) return after(700 + k.length * 65);       // máy không có giọng đúng thứ tiếng: im lặng, chữ vẫn hiện; không để giọng Anh đọc chữ Việt
          u.onend = u.onerror = () => { if (held && held.u === u) res(); };
          held = { u, hide: () => { held.u = null; clearTimeout(timer); speechSynthesis.cancel(); }, show: start };
          speechSynthesis.speak(u);
          after(1500 + k.length * 120);                               // phòng khi máy không báo onend
        } catch (e) { after(400 + k.length * 60); } };
        whenSeen(start);
      };
      if (AUDIO[k]) return play(AUDIO[k]);
      if (!G.clip) return machine();
      timer = setTimeout(() => { late = true; machine(); }, 12000); let late = false;             // voice.js không trả lời thì đọc bằng giọng máy
      G.clip(k).catch(() => null).then(src => { if (done || late) return; clearTimeout(timer); if (src) play(src); else machine(); });   // done: đã bị ngắt trong lúc đợi
    });
  }
  // say("câu") hoặc say(["câu 1", "câu 2"]) — đọc lần lượt; trả Promise khi đọc xong
  G.hush = false; // true = bài cũ đã bị huỷ (thua): mọi lời đọc của bài cũ đứng im vĩnh viễn
  G.say = async (t) => { if (G.hush) return new Promise(() => {}); G.stop(); const my = turn; speaking = true; if (G.clip && !G.MUTE) [].concat(t).forEach(s => G.clip(G.norm(s))); for (const s of [].concat(t)) { if (my !== turn) return; await sayOne(s); } if (my === turn) speaking = false; };

  // Bài đã thoát (hoặc chơi lại) giữa lúc đang nghỉ thì đứng im luôn, không đọc tiếp đè lên màn sau.
  let screens = 0, inLesson = false;
  document.addEventListener('bum:screen', e => { screens++; inLesson = e.detail.id === 'lesson'; });
  const still = p => { const n = inLesson ? screens : -1; return p.then(v => (n >= 0 && n !== screens ? new Promise(() => {}) : v)); };

  // ---------- hiệu ứng âm thanh (WebAudio, không cần file)
  let ac = null;
  function tone(freqs, dur = 0.12, type = 'sine', vol = 0.18) {
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      let t = ac.currentTime;
      for (const f of freqs) {
        const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = f;
        g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
        o.connect(g).connect(ac.destination); o.start(t); o.stop(t + dur); t += dur * 0.8;
      }
    } catch (e) {}
  }
  G.sfx = (n) => ({
    tap: () => tone([660], 0.06, 'triangle', 0.12),
    correct: () => tone([660, 880, 1175], 0.13, 'triangle'),
    wrong: () => tone([330, 262], 0.16, 'sine', 0.12),
    star: () => tone([988, 1319, 1568, 2093], 0.1, 'square', 0.08),
    win: () => tone([523, 659, 784, 1047, 784, 1047], 0.16, 'triangle'),
    pop: () => tone([1200], 0.05, 'sine', 0.1),
  }[n] || (() => {}))();

  // ---------- lời khen / khích lệ (có trong audio)
  G.PRAISE = ['Giỏi quá!', 'Đúng rồi!', 'Tuyệt vời!', 'Con làm hay lắm!', 'Chính xác!', 'Siêu quá!'];
  G.RETRY = ['Chưa đúng rồi, con thử lại nhé.', 'Gần đúng rồi, thử lần nữa nào.', 'Không sao, con nghe lại nhé.'];
  G.cheer = async () => { G.sfx('correct'); G.burst(); await G.say(G.PRAISE[Math.floor(Math.random() * G.PRAISE.length)]); };
  G.retry = async () => { G.sfx('wrong'); await G.say(G.RETRY[Math.floor(Math.random() * G.RETRY.length)]); };

  // ---------- pháo hoa sao
  G.burst = (x = innerWidth / 2, y = innerHeight / 2) => {
    for (let i = 0; i < 14; i++) {
      const s = document.createElement('div'); s.className = 'g-star'; s.textContent = '★';
      const a = Math.random() * Math.PI * 2, d = 80 + Math.random() * 140;
      s.style.left = x + 'px'; s.style.top = y + 'px';
      s.style.setProperty('--dx', Math.cos(a) * d + 'px'); s.style.setProperty('--dy', Math.sin(a) * d + 'px');
      s.style.color = ['#ffd23f', '#ff7aa2', '#7ae0ff', '#9dff7a'][i % 4];
      document.body.appendChild(s); setTimeout(() => s.remove(), 900);
    }
  };

  // ---------- LUẬT BÀI 5: nghe hết câu, đếm thầm 1-2-3 rồi mới trả lời
  // Dùng: await G.askWait("7 thêm 5 là mấy?", answerButtons)
  // -> khoá các nút, đọc câu hỏi, hiện đếm 1-2-3 (có tiếng), rồi mở khoá.
  G.WAIT_ON = true;
  G.askWait = async (text, buttons = [], opts = {}) => {
    const btns = [].concat(buttons);
    btns.forEach(b => { b.disabled = true; b.classList.add('g-locked'); });
    await G.say(text);
    // đếm thầm 1-2-3 chỉ ở bài Nghe Hết Câu (G.COUNT_IN), hoặc khi bài gọi rõ opts.count === true
    if (G.WAIT_ON && opts.count !== false && (opts.count === true || (G.COUNT_IN || ['listen']).includes(G.curLesson))) await G.countdown();
    btns.forEach(b => { b.disabled = false; b.classList.remove('g-locked'); });
  };
  G.countdown = async () => {
    const o = document.createElement('div'); o.className = 'g-count';
    o.innerHTML = '<div class="g-count-ear">🤫</div><div class="g-count-n"></div><div class="g-count-t">Đếm thầm nào…</div>';
    document.body.appendChild(o);
    const n = o.querySelector('.g-count-n');
    const off = () => o.remove(); document.addEventListener('bum:screen', off, { once: true });       // thoát bài giữa lúc đếm
    for (const k of ['1', '2', '3']) { n.textContent = k; n.classList.remove('pulse'); void n.offsetWidth; n.classList.add('pulse'); G.sfx('pop'); await still(new Promise(r => setTimeout(r, G.MUTE ? 120 : 800))); }
    n.textContent = '✓'; await still(new Promise(r => setTimeout(r, G.MUTE ? 60 : 350)));
    document.removeEventListener('bum:screen', off); off();
  };
  // Nếu bé bấm khi đang khoá: nhắc nhẹ
  document.addEventListener('pointerdown', e => {
    const b = e.target.closest && e.target.closest('.g-locked');
    if (b) { b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); }
  }, true);

  // ---------- tay trẻ con: tì bàn tay lên màn rồi chạm ngón khác, chạm hai ngón một lúc, hoặc giữ hơi lâu
  // Khi đó trình duyệt không phát 'click' nên nút như bị liệt; ở đây tự phát thay. Tay tì lâu (chạm chồng, quá 0,7 giây) thì bỏ qua.
  const taps = new Map(); let faked = null, fakeAt = -1e9;
  addEventListener('pointerdown', e => {
    if (e.pointerType !== 'touch') return;
    if (e.isPrimary) taps.clear();                                // lần chạm mới từ đầu
    const t = { el: e.target, x: e.clientX, y: e.clientY, at: performance.now(), many: taps.size > 0, off: !!(e.target.closest && e.target.closest(':disabled')) };
    if (t.many) taps.forEach(o => { o.many = true; }); taps.set(e.pointerId, t);
  }, true);
  addEventListener('pointercancel', e => taps.delete(e.pointerId), true);
  addEventListener('pointerup', e => {
    const t = taps.get(e.pointerId); if (!t) return; taps.delete(e.pointerId);
    if (t.off || Math.hypot(e.clientX - t.x, e.clientY - t.y) > (t.el.closest && t.el.closest('.CT-b,.CT-yes button') ? 60 : 20) || performance.now() - t.at > (t.many ? 700 : 3000)) return;
    t.timer = setTimeout(() => {
      last = null; const now = document.elementFromPoint(e.clientX, e.clientY), b = t.el.closest && (t.el.closest('button') || t.el);
      if (!b || !now || !(b === now || b.contains(now)) || t.el.closest(':disabled') || performance.now() - fakeAt < 250) return;
      if (getComputedStyle(t.el).cursor === 'pointer') { faked = b; fakeAt = performance.now(); }      // tay tì nhấc khỏi nền thì không chặn nút bấm ngay sau đó
      t.el.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, view: window, detail: 1, clientX: e.clientX, clientY: e.clientY }));
    }, 90); last = t;
  }, true);
  let last = null;
  addEventListener('click', e => {
    if (!e.isTrusted) return;
    if (last) { clearTimeout(last.timer); last = null; }           // trình duyệt đã tự phát
    if (faked && performance.now() - fakeAt < 400 && faked.contains(e.target)) { e.stopImmediatePropagation(); e.preventDefault(); }
  }, true);
  // Không cho chụm hai ngón phóng to thu nhỏ trang. touch-action:none ở core.css đã chặn, trừ khi Chrome bật "Buộc bật thu phóng"
  // (nó bỏ qua user-scalable=no và vẫn cho chụm), nên chặn thêm ở đây. Một ngón kéo rồi ngón kia mới chạm cũng phóng được nếu lần kéo đầu
  // không bị chặn, nên chặn cả một ngón, trừ trong khung cuộn được và ô nhập. Không chặn touchstart (mất click); pointermove của trò vẽ vẫn chạy.
  let pan = false;
  const pans = el => { for (; el && el !== document.body; el = el.parentElement) if (el.matches('input,textarea') || (el.scrollHeight > el.clientHeight && /auto|scroll/.test(getComputedStyle(el).overflowY))) return true; return false; };
  addEventListener('touchstart', e => { if (e.touches.length === 1) pan = pans(e.target); }, { passive: true, capture: true });
  addEventListener('touchmove', e => { if ((e.touches.length > 1 || !pan) && e.cancelable) e.preventDefault(); }, { passive: false, capture: true });
  // giữ lâu không ra menu, không nhấc hình lên kéo đi (kéo hình làm đứt thao tác chạm)
  const typing = e => e.target.closest && e.target.closest('input,textarea');
  addEventListener('contextmenu', e => { if (!typing(e)) e.preventDefault(); });
  addEventListener('dragstart', e => { if (!typing(e)) e.preventDefault(); });

  // ---------- sao & chìa khoá
  G.addStars = (n = 1) => { G.state.stars += n; G.save(); G.sfx('star'); document.dispatchEvent(new CustomEvent('g-stars')); };
  G.giveKey = (id) => { if (!G.state.keys.includes(id)) G.state.keys.push(id); G.save(); };

  // ---------- đăng ký bài học
  // kid: 'bum' (mặc định) | 'bean' | 'both'
  // G.registerLesson({ id, title, place, icon, phrases(): string[], run(stage, api) })
  //   stage: phần tử DOM full màn hình để vẽ bài; api.done({stars}) khi xong; api.quit() khi thoát
  G.LESSONS = G.LESSONS || [];
  G.EXTRA = []; G.addPhrases = (fn, kid = 'both') => { fn.kid = kid; G.EXTRA.push(fn); };   // kid: câu này đọc khi bé nào chơi
  G.registerLesson = (L) => { G.LESSONS = G.LESSONS.filter(x => x.id !== L.id); G.LESSONS.push(L); };

  // ---------- nút phụ ở góc trái dưới bản đồ, cho phần không phải là bài trên đảo
  // kid: 'both' (mặc định) | 'bum' | 'bean'
  // G.mapSide({ id, order, icon: html, label, count(): số đỏ, call(): nhún gọi bé, show(): có hiện không, tap() })
  G.SIDE = [];
  G.mapSide = b => { G.SIDE = G.SIDE.filter(x => x.id !== b.id).concat(b).sort((a, c) => (a.order || 0) - (c.order || 0)); };

  // tiện ích
  G.shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  G.sleep = ms => still(new Promise(r => setTimeout(r, G.MUTE ? Math.min(ms, 60) : ms)));
  G.el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  G.NUM = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín', 'mười', 'mười một', 'mười hai', 'mười ba', 'mười bốn', 'mười lăm', 'mười sáu', 'mười bảy', 'mười tám', 'mười chín', 'hai mươi'];
  G.corePhrases = () => [...G.PRAISE, ...G.RETRY, ...G.NUM, 'Đếm thầm nào…'];
})();


// ===== Sổ học của bé (G.learn): ghi từng câu đúng/sai, hẹn ngày ôn câu từng sai, kho câu hỏi của mọi bài =====
// Hợp đồng dữ liệu cho báo cáo, nhiệm vụ phụ và bài "Quái Cũ Quay Lại": xem LEARN.md.
// Mọi thứ chỉ nằm trong localStorage của máy (bum_learn_*, bean_learn_*), mỗi bé một sổ, không gửi đi đâu. Không đụng tới bum_state.
(function () {
  const G = window.G, LS = G.LS;
  const MAX_EV = 4000;                       // nhật ký từng câu; cũ hơn thì chỉ còn tổng theo ngày (giữ mãi)
  const GAPS = [1, 2, 4, 7];                 // ô 0..3: số ngày chờ tới lần ôn kế; qua ô 3 là đã thuộc
  const ACTIVE = 20;                         // số quái đang ôn cùng lúc; câu sai thêm thì xếp hàng chờ, để bé không bị dồn
  const SRC = ['lesson', 'review', 'quest', 'adv'];

  const SUBJECTS = {
    phonics: { name: 'Phonics', icon: '🔤' }, tv: { name: 'Tiếng Việt', icon: '📖' }, en: { name: 'Tiếng Anh', icon: '🗣️' },
    so: { name: 'Số học', icon: '🔢' }, toan: { name: 'Toán', icon: '➕' }, kh: { name: 'Khoa học', icon: '🔬' }, kn: { name: 'Kỹ năng', icon: '🧠' },
    rb: { name: 'Robot', icon: '🤖' }, ve: { name: 'Vẽ', icon: '🎨' },
  };
  const SKILLS = {
    'ph.ghep': 'Nghe âm, ghép thành từ', 'ph.xep': 'Xếp chữ thành từ', 'ph.doi': 'Hai chữ một âm (ck, ll, ss)', 'ph.cau': 'Đọc câu ngắn tiếng Anh', 'ph.sz': 'Chữ s đọc là s hay z',
    'tv.chu': 'Nhận mặt chữ cái', 'tv.hoa': 'Chữ hoa, chữ thường', 'tv.van': 'Ghép âm, vần thành tiếng', 'tv.dau': 'Dấu thanh', 'tv.cau': 'Đọc câu ngắn',
    'en.tu': 'Nghe hiểu từ tiếng Anh', 'en.ngay': 'Buổi, thứ, trình tự (tiếng Anh)',
    'so.sosanh': 'So sánh số', 'so.chuc': 'Chục và đơn vị', 'so.tach': 'Tách, gộp số', 'so.tia': 'Tia số, đếm tiếp',
    'toan.cong': 'Phép cộng', 'toan.tru': 'Phép trừ', 'toan.quyluat': 'Quy luật', 'toan.gio': 'Xem giờ',
    'kh.cay': 'Cây lớn lên', 'kh.vatlieu': 'Vật liệu', 'kh.amthanh': 'Âm thanh', 'kh.traidat': 'Trái Đất, Mặt Trời, Mặt Trăng', 'kh.giacquan': 'Năm giác quan',
    'kn.nghe': 'Nghe hết câu, làm theo', 'kn.nho': 'Ghi nhớ', 'kn.truyen': 'Hiểu truyện, kể lại',
  };
  const PRE = { ph: 'phonics' };
  const subOf = s => { const p = String(s).split('.')[0]; return PRE[p] || p; };

  // ---------- ngày theo giờ của máy
  const pad = n => String(n).padStart(2, '0');
  const fmt = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const today = () => G.LEARN_DAY || fmt(new Date());                      // G.LEARN_DAY: chỉ để test và bản chơi thử
  const addDays = (day, n) => { const [y, m, d] = day.split('-').map(Number); return fmt(new Date(y, m - 1, d + n, 12)); };

  // ---------- kho câu hỏi: G.learn.bank('hop', { items: () => [...], card: id => {...} })
  const banks = {}, cache = {};
  function bank(lesson, def) { banks[lesson] = def; delete cache[lesson]; }
  function table(lesson) {
    if (!cache[lesson]) {
      const m = new Map();
      try { for (const it of banks[lesson].items()) m.set(it.id, Object.assign({ lesson, lv: 1 }, it)); } catch (e) { console.warn('bank ' + lesson, e); }
      cache[lesson] = m;
    }
    return cache[lesson];
  }
  const lessonOf = id => String(id).split(':')[0];
  const item = id => (banks[lessonOf(id)] ? table(lessonOf(id)).get(id) || null : null);
  // không ghi lesson thì chỉ lấy câu của bé đang chơi
  const mine = l => G.forKid((G.LESSONS || []).find(x => x.id === l));
  function items(f = {}) {
    const out = [];
    for (const l of Object.keys(banks)) if (f.lesson ? f.lesson === l : mine(l)) for (const it of table(l).values()) {
      if ((!f.skill || it.skill === f.skill) && (!f.sub || subOf(it.skill) === f.sub) && (!f.lv || it.lv === f.lv)) out.push(it);
    }
    return out;
  }
  function card(id) {
    const it = item(id); if (!it || it.noCard) return null;
    try {
      const c = banks[it.lesson].card(id);
      return c && c.opts && c.opts.filter(o => o.ok).length === 1 ? Object.assign({ id, skill: it.skill, lesson: it.lesson, label: it.label }, c) : null;
    } catch (e) { console.warn('card ' + id, e); return null; }
  }

  // ---------- ghi kết quả
  // Bài gọi G.learn.q(id) ngay trước khi hỏi. G.cheer / G.retry (bọc trong battle.js) tự báo đúng / sai.
  // dữ liệu hỏng hoặc sai kiểu thì bỏ phần đó, không làm game đứng
  const obj = v => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
  const cleanEv = v => (Array.isArray(v) ? v.filter(a => Array.isArray(a) && typeof a[1] === 'string' && typeof a[2] === 'string') : []);
  const cleanMap = (v, ok) => Object.fromEntries(Object.entries(obj(v)).filter(([, x]) => ok(x)));
  const cleanDays = v => cleanMap(v, x => x && typeof x === 'object' && Object.values(x).every(Array.isArray));
  const cleanBox = v => cleanMap(v, x => Array.isArray(x) && typeof x[0] === 'number' && typeof x[1] === 'string');
  const fromLS = () => ({ ev: cleanEv(LS.get('learn_ev', [])), days: cleanDays(LS.get('learn_days', {})), box: cleanBox(LS.get('learn_box', {})) });
  let { ev, days, box } = fromLS();
  let cur = null, who = G.KID;
  // sổ của bé kia giữ trong bộ nhớ, để đọc qua lại (G.asKid) không mất gì khi máy đầy
  const books = {};
  function use(kid) { if (kid === who) return; books[who] = { ev, days, box, cur }; who = kid; const b = books[kid] || fromLS(); ({ ev, days, box } = b); cur = b.cur || null; }
  const put = (k, v) => { try { localStorage.setItem(G.kidKey(k), JSON.stringify(v)); return true; } catch (e) { return false; } };
  // bộ nhớ đầy: bỏ bớt nhật ký cũ nhất (tổng theo ngày và lịch ôn vẫn còn) rồi ghi lại
  function save() {
    const all = () => put('learn_days', days) & put('learn_box', box) & put('learn_ev', ev);
    while (!all()) {
      if (ev.length < 100) { console.warn('learn: bộ nhớ máy đầy, không lưu được'); return; }
      ev = ev.slice(ev.length >> 1); put('learn_ev', []);
    }
  }
  function q(id, o = {}) {
    const it = item(id);
    if (!it && !(o.skill && o.label)) console.warn('G.learn.q: câu không có trong kho', id);
    cur = { id, skill: (it && it.skill) || o.skill || '', label: it ? '' : (o.label || ''), src: SRC.includes(o.src || api.src) ? (o.src || api.src) : 'lesson', rec: null };
  }
  function answer(ok) {
    const c = cur; if (!c) return;
    if (!c.rec) {                                                        // lần chạm đầu tiên quyết định đúng/sai của cả câu
      const d = today(), dk = `${lessonOf(c.id)}|${c.skill}|${c.src}`;
      c.rec = [Date.now(), d, c.id, c.skill, ok ? 1 : 0, ok ? 0 : 1, SRC.indexOf(c.src)];
      if (c.label) c.rec.push(c.label);
      // tổng theo ngày: câu bài thường chỉ tính lần đầu trong ngày (thua rồi chơi lại thì bé vừa được giảng, tính nữa sẽ thành giỏi oan)
      let again = false; const nor = c.src === 'lesson' || (c.src === 'quest' && c.id.startsWith('c_')); if (nor) for (let i = ev.length - 1; i >= 0 && ev[i][1] === d && !again; i--) again = ev[i][2] === c.id && ev[i][6] === c.rec[6];
      ev.push(c.rec); if (ev.length > MAX_EV) ev = ev.slice(-MAX_EV);
      if (!again) { const t = (days[d] = days[d] || {}), n = (t[dk] = t[dk] || [0, 0]); n[0]++; if (ok) n[1]++; }
      schedule(c.id, ok, d);
    } else if (!ok) c.rec[5]++;
    save();
    if (ok) cur = null;
    try { document.dispatchEvent(new CustomEvent('bum:learn', { detail: { id: c.id, ok, first: ok ? !c.rec[5] : c.rec[5] === 1, src: c.src } })); } catch (e) {}
  }
  // box[id] = [ô, ngày tới hạn, số lần sai, ngày sai gần nhất]; ô 4 = đã thuộc, không hẹn nữa; ô -1 = xếp hàng chờ
  const isActive = b => b[0] >= 0 && b[0] < GAPS.length;
  const canAsk = id => { const it = item(id); return !!it && !it.noCard; };
  const nActive = () => Object.keys(box).filter(id => isActive(box[id]) && canAsk(id)).length;
  function schedule(id, ok, d) {
    const b = box[id];
    if (!ok) {
      const wait = !(b && isActive(b)) && nActive() >= ACTIVE;
      box[id] = [wait ? -1 : 0, wait ? '' : addDays(d, GAPS[0]), (b ? b[2] : 0) + 1, d]; return;
    }
    if (b && b[0] < 0) { delete box[id]; return; }                        // đang chờ mà tự làm đúng thì thôi
    if (!b || !isActive(b) || dueOf(b, d) > d) return;                     // chưa từng sai, đã thuộc, hoặc chưa tới hạn
    b[0]++; b[1] = b[0] < GAPS.length ? addDays(d, GAPS[b[0]]) : '';
  }

  // đồng hồ máy từng chạy sai (hẹn xa hơn khoảng chờ cho phép) thì coi như tới hạn hôm nay
  const dueOf = (b, day) => (b[1] > addDays(day, GAPS[b[0]]) ? day : b[1]);
  // có chỗ trống thì gọi câu đang chờ vào, câu sai nhiều nhất trước
  function admit(day) {
    let room = ACTIVE - nActive(); if (room <= 0) return;
    const w = Object.keys(box).filter(id => box[id][0] < 0 && box[id][3] < day && canAsk(id)).sort((a, b) => box[b][2] - box[a][2] || (box[a][3] < box[b][3] ? 1 : -1)).slice(0, room);
    if (!w.length) return;
    w.forEach(id => { box[id][0] = 0; box[id][1] = day; }); save();
  }

  // ---------- đọc
  const toObj = a => ({ t: a[0], day: a[1], id: a[2], lesson: lessonOf(a[2]), skill: a[3], sub: subOf(a[3]), ok: !!a[4], wrongs: a[5], src: SRC[a[6]] || 'lesson', label: a[7] || label(a[2]) });
  const label = id => { const it = item(id); return (it && it.label) || String(id).split(':').slice(1).join(':'); };
  function events(f = {}) {
    return ev.filter(a => (!f.from || a[1] >= f.from) && (!f.to || a[1] <= f.to)).map(toObj)
      .filter(e => (!f.skill || e.skill === f.skill) && (!f.sub || e.sub === f.sub) && (!f.src || e.src === f.src) && (!f.lesson || e.lesson === f.lesson));
  }
  // tổng theo ngày, giữ mãi: [{ day, lesson, skill, sub, src, n, ok }]
  function daily(f = {}) {
    const out = [];
    for (const d of Object.keys(days).sort()) if ((!f.from || d >= f.from) && (!f.to || d <= f.to)) for (const k of Object.keys(days[d])) {
      const [lesson, skill, src] = k.split('|'), [n, ok] = days[d][k]; out.push({ day: d, lesson, skill, sub: subOf(skill), src, n, ok });
    }
    return out;
  }
  const boxObj = id => { const b = box[id]; return b ? { id, box: b[0], due: b[1], wrongs: b[2], lastWrong: b[3], done: b[0] >= GAPS.length, waiting: b[0] < 0 } : null; };
  const hard = () => Object.keys(box).map(boxObj);
  // câu tới hạn ôn hôm nay (quái cũ), chỉ gồm câu hỏi lại được
  const due = (day = today()) => (admit(day), Object.keys(box).filter(id => isActive(box[id]) && dueOf(box[id], day) <= day && canAsk(id)).map(boxObj))
    .sort((a, b) => b.wrongs - a.wrongs || (a.due < b.due ? -1 : 1));

  const api = (G.learn = {
    v: 1, src: 'lesson', SUBJECTS, SKILLS, SRC, GAPS, subOf, today, addDays,
    bank, items, item, card, label,
    q, answer, clear: () => { cur = null; }, get current() { return cur && cur.id; },
    events, daily, hard, boxOf: boxObj, due,
    _use: use, _load: d => { ev = cleanEv(d.ev); days = cleanDays(d.days); box = cleanBox(d.box); save(); }, _dump: () => JSON.parse(JSON.stringify({ ev, days, box })),
  });
})();


// voice.js — giọng đọc theo gói nhỏ, chỉ có trong bản dist/ (offline.py cắt audio*.json thành voice/*.bin và ghi window.VOICE).
// Vào chơi ngay, không đợi tải: câu nào cần mà gói chưa về máy thì lấy riêng câu đó (Range); các gói còn lại tải ngầm từng gói một.
// Gói đặt tên theo nội dung và nằm trong cache 'giong', bản mới của game chỉ tải gói thay đổi.
// Bản artifact không có window.VOICE: G.loadAudio đọc audio*.json như cũ.
(() => {
  const G = window.G; if (!window.VOICE) return;
  const CACHE = 'giong', KEEP = 12, WAIT = 8000;
  const url = i => 'voice/' + ix.p[i][0] + '.bin';
  const clips = new Map(), packs = new Map(), have = new Set(), front = [], busy = new Set();
  let ix = null, box = null, running = false, full = false, urgent = 0;    // urgent: số câu đang lấy gấp, gói tải ngầm nhường đường

  // danh mục (nửa MB) chỉ lấy khi có câu đầu tiên hoặc lúc tải ngầm, để không giành đường và giành máy với màn chọn bé
  let ready0 = null;
  const start = async () => {
    ix = await (await fetch(window.VOICE)).json();
    try {
      box = await caches.open(CACHE);
      const here = new Set((await box.keys()).map(r => r.url.split('/').pop()));
      ix.p.forEach((p, i) => { if (here.has(p[0] + '.bin')) have.add(i); });
    } catch (e) { box = null; }                                   // trình duyệt không cho lưu: vẫn chơi được khi có mạng
  };
  const ready = () => ready0 = ready0 || start().catch(e => { ready0 = null; console.warn('giọng đọc', e); throw e; });

  const soon = async (u, opt, ms) => {
    const c = new AbortController(), t = setTimeout(() => c.abort(), ms);
    try { const r = await fetch(u, Object.assign({ signal: c.signal }, opt)); if (!r.ok) throw new Error(u + ' ' + r.status); return { status: r.status, blob: await r.blob() }; }
    finally { clearTimeout(t); }
  };
  async function packBlob(i) {
    let b = packs.get(i);
    if (!b) { const r = await box.match(url(i)); if (!r) { have.delete(i); return null; } b = await r.blob(); }
    packs.delete(i); packs.set(i, b);
    if (packs.size > KEEP) packs.delete(packs.keys().next().value);
    return b;
  }
  async function load([i, off, len]) {
    let b = have.has(i) ? await packBlob(i) : null;
    if (b) b = b.slice(off, off + len);
    else {
      front.push(i);                                              // câu cùng gói thường được đọc tiếp theo: tải gói này trước
      let r; urgent++;
      try { r = await soon(url(i), { headers: { Range: `bytes=${off}-${off + len - 1}` }, cache: 'no-store', priority: 'high' }, WAIT); } finally { urgent--; }
      b = r.status === 206 ? r.blob : r.blob.slice(off, off + len);
    }
    return URL.createObjectURL(new Blob([b], { type: 'audio/mpeg' }));
  }
  // câu -> địa chỉ để phát, hoặc null (không có giọng dựng sẵn, hoặc mất mạng khi gói chưa về)
  G.clip = k => {
    let p = clips.get(k);
    if (!p) {
      p = ready().then(() => ix.c[k] ? load(ix.c[k]) : null).catch(() => { clips.delete(k); return null; });
      clips.set(k, p);
    }
    return p;
  };

  // giọng của một nhiệm vụ trong phố: tải ngầm gói đó trước các gói khác (câu nào cần ngay thì G.clip lấy riêng)
  G.cityPack = async id => { try { await ready(); const f = ix.f.indexOf('audio_mc_' + id + '.json'); if (f >= 0) ix.p.forEach((p, i) => { if (p[2] === f && !have.has(i)) front.push(i); }); run(); } catch (e) {} };

  // ---------- tải ngầm
  const next = () => {
    while (front.length) { const i = front.pop(); if (!have.has(i) && !busy.has(i)) return i; }
    const want = ['audio_chung.json', ...G.AUDIO_FILES[G.KID].flat(), ...G.AUDIO_FILES.bum.flat(), ...G.AUDIO_FILES.bean.flat()];
    let best = -1, rank = 1e9;
    ix.p.forEach((p, i) => { if (have.has(i) || busy.has(i)) return; const r = (want.indexOf(ix.f[p[2]]) + 99) % 99; if (r < rank) { rank = r; best = i; } });
    return best;
  };
  async function run() {
    if (running) return; running = true;
    try {
      await ready();
      await Promise.all([worker(), worker()]);                     // hai gói một lúc: mạng trễ cao thì nhanh hơn hẳn từng gói một
      if (box && have.size === ix.p.length) await tidy();
    } catch (e) {} finally { running = false; }
  }
  async function worker() {
    let fails = 0;
    for (let i; box && !full;) {
      while (urgent) await new Promise(r => setTimeout(r, 100));
      if ((i = next()) < 0) break;
      busy.add(i);
      try {
        const { blob } = await soon(url(i), { cache: 'no-store', priority: 'low' }, 90000);
        if (blob.size !== ix.p[i][1]) throw new Error('gói thiếu');
        try { await box.put(url(i), new Response(blob)); } catch (e) { full = true; console.warn('không lưu được giọng', e); break; }
        have.add(i); fails = 0;
      } catch (e) {
        if (++fails > 5) break;                                 // mất mạng: có mạng lại hoặc mở lại game thì tải tiếp
        await new Promise(r => setTimeout(r, 2000 * fails));
      } finally { busy.delete(i); }
    }
  }
  // đủ gói rồi mới bỏ gói của bản trước
  async function tidy() {
    const live = new Set(ix.p.map(p => p[0] + '.bin'));
    for (const r of await box.keys()) if (!live.has(r.url.split('/').pop())) await box.delete(r);
  }
  // bản trước v2.13 giữ cả audio*.json trong cache của nó
  async function dropOld() {
    for (const k of await caches.keys()) if (k !== CACHE && await (await caches.open(k)).match('audio1.json')) await caches.delete(k);
  }
  G.voiceState = () => ({ have: have.size, all: ix ? ix.p.length : 0, full });
  // dòng báo trong ô cài đặt ba mẹ
  const tell = () => {
    const el = document.getElementById('pVoice'); if (!el || !ix || !el.offsetParent) return;
    const n = have.size, a = ix.p.length;
    el.textContent = n === a ? '🔊 Giọng đọc đã tải đủ, chơi được khi không có mạng.'
      : full ? '🔊 Máy hết chỗ trống nên chưa lưu đủ giọng đọc. Cần có mạng khi chơi.'
        : `🔊 Giọng đọc đã tải ${Math.floor(n / a * 100)}%. Giữ wifi thêm chút nữa để chơi được khi không có mạng.`;
  };
  setInterval(tell, 1000);
  G.loadAudio = async () => { run(); };
  addEventListener('online', run);
  addEventListener('load', () => setTimeout(() => {
    try { navigator.storage.persist().catch(() => {}); dropOld().catch(() => {}); } catch (e) {}
    run();
  }, 1500));
})();
