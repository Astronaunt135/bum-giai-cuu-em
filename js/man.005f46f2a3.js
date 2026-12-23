
// Vẽ màn chọn bé ngay khi có sổ và hình, không đợi các bài nạp xong. Bé chạm sớm thì nhớ lại (G.early), nạp xong là vào luôn.
{
const kids = document.querySelectorAll('#splash .kid'), put = (el, html) => { if (el._html !== html) el.innerHTML = el._html = html; };
// in3d(ô hình, bé, look): phần sau gắn hình 3D, trả true nếu đã gắn. Mỗi bé một ô: hình, tên và sao trong ngăn của bé đó
G.drawSplash = in3d => {
  const T = { tName: G.kidName('bum'), tSib: G.kidName('bean'), tFr: G.state.friendName };
  for (const i in T) document.getElementById(i).textContent = T[i];
  put(document.getElementById('bgSplash'), ART.bg('home'));
  kids.forEach(b => {
    const k = b.dataset.kid, el = b.querySelector('.pic');
    const { look, stars } = G.asKid(k, () => { const s = G.LS.get('state', {}); return { look: s.look, stars: s.stars || 0 }; });
    b.querySelector('.nm').textContent = G.kidName(k); b.querySelector('.st').textContent = '⭐ ' + stars;
    b.setAttribute('aria-label', G.kidName(k) + ' chơi');
    if (in3d && in3d(el, k, look)) { el._html = null; return; }
    put(el, k === 'bum' ? ART.heroRaw(look || ART.DEFAULT_LOOK, { mood: 'happy' }) : ART.siblingRaw({ mood: 'happy' }));
  });
};
G.drawSplash();
kids.forEach(b => { b.onclick = () => { if (G.early) return; G.early = b; G.sfx('tap'); document.getElementById('splash').classList.add('wait'); b.classList.add('go'); }; });
}
