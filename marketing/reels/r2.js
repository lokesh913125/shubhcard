/* Reel 2 — Wedding Invitation / Shaadi Card (≈27s) */
(function () {
  const { clamp, seg, lerp, E, life, el, css, show, background, phone, caption, tap, endCard, flash } = R;
  window.DURATION = 27;
  window.CUTS = [3.2, 6.4, 12.6, 19.6, 21.6];

  const bg = background({ seed: 11 });
  const brand = el('div', 'brand', '<img src="assets/logo.png"><div>Shubh<span>Card</span></div>');

  // --- Hook ---
  const h1 = caption('शादी का कार्ड छपवाने में', 'cap mid'); h1.root.style.top = '260px';
  const price = el('div', null, '₹5,000+ 💸');
  css(price, { left: '0', width: '540px', top: '340px', textAlign: 'center', fontSize: '84px', fontWeight: '800', color: '#ffd166', textShadow: '0 6px 24px rgba(0,0,0,.5)' });
  const stop = el('div', null, 'रुको! ✋');
  css(stop, { left: '0', width: '540px', top: '520px', textAlign: 'center', fontSize: '70px', fontWeight: '800', fontFamily: "'Noto Sans Devanagari'", color: '#fff' });

  // --- Phone ---
  const ph = phone();
  ph.img('ed', 'assets/wed-editor.jpg');
  ph.img('pv', 'assets/wed-preview.jpg');
  const c2 = caption('<span class="gold">Digital शादी कार्ड</span> — मिनटों में', 'cap mid'); c2.root.style.top = '60px';
  const tp = tap();

  // --- Grid wall ---
  const gridFiles = ['wed-doc-0-0', 'wed-doc-1-0', 'wed-doc-2-1', 'wed-doc-3-0', 'wed-doc-4-2', 'wed-doc-5-0', 'wed-doc-6-3', 'wed-doc-7-1'];
  const grid = gridFiles.map(f => { const c = el('div', 'card3d', `<img src="assets/${f}.jpg">`); css(c, { width: '118px', height: '210px', borderRadius: '8px' }); return c; });
  const c3 = caption('<span class="pill">8+</span> शानदार Designs 😍', 'cap big'); c3.root.style.top = '80px';

  // --- Coverflow ---
  const designs = [['wed-doc-1-0', '🕌 Royal Arch'], ['wed-doc-3-1', '🪔 Toran'], ['wed-doc-5-0', '👑 Royal Gold'], ['wed-doc-2-3', '🌿 Wreath'], ['wed-doc-0-1', '🌸 Floral']];
  const cards = designs.map(([f]) => { const c = el('div', 'card3d', `<img src="assets/${f}.jpg">`); c.style.height = '440px'; return c; });
  const tags = designs.map(([, n]) => el('div', 'tag', n));

  // --- Colour swap ---
  const colours = ['wed-doc-5-0', 'wed-doc-5-1', 'wed-doc-5-2', 'wed-doc-5-3'];
  const big = el('div', 'card3d'); css(big, { width: '320px', height: '580px', left: '110px', top: '200px' });
  const bigImgs = colours.map(f => { const i = el('img', null, null, big); i.src = `assets/${f}.jpg`; css(i, { position: 'absolute', top: 0, left: 0 }); return i; });
  const dotsRow = el('div'); css(dotsRow, { left: '0', width: '540px', top: '810px', display: 'flex', justifyContent: 'center', gap: '18px' });
  const dots = ['#8b1a2b', '#c2477a', '#1f3a68', '#1d5e45'].map(c => { const d = el('div', null, null, dotsRow); css(d, { position: 'relative', width: '46px', height: '46px', borderRadius: '50%', background: c, border: '4px solid #fff' }); return d; });
  const c4 = caption('अपनी पसंद का <span class="gold">रंग</span> 🎨', 'cap mid'); c4.root.style.top = '90px';

  // --- Features ---
  const c5 = caption('और भी बहुत कुछ ✨', 'cap big'); c5.root.style.top = '80px';
  const feats = [
    ['🎬', 'Animated Video Invite', 'WhatsApp Status के लिए'],
    ['🎊', 'Haldi • Mehndi • Sangeet', 'हर function का अलग card'],
    ['💑', 'Couple Illustration', 'दूल्हा-दुल्हन वाला design'],
    ['🌐', 'हिंदी, English + 4 भाषाएँ', 'मराठी, ગુજરાતી, বাংলা, ਪੰਜਾਬੀ'],
    ['📲', 'WhatsApp पर भेजो', 'सारे मेहमानों को एक click में'],
  ].map(([i, a, b]) => el('div', 'feat', `<div class="ic">${i}</div><div>${a}<small>${b}</small></div>`));

  // --- Savings punch ---
  const save1 = caption('पैसे भी बचाओ 💰', 'cap big'); save1.root.style.top = '250px';
  const counter = el('div'); css(counter, { left: '0', width: '540px', top: '380px', textAlign: 'center', fontSize: '110px', fontWeight: '800', color: '#ffd166', textShadow: '0 8px 30px rgba(0,0,0,.5)' });
  const save2 = caption('शुरू करो <span class="pill">FREE</span> में', 'cap mid'); save2.root.style.top = '560px';

  const end = endCard('अपना <span style="color:#ffd166">शादी कार्ड</span> आज ही बनाइए 💌');
  const fl = flash();

  window.seek = function (t) {
    bg.update(t);
    show(brand, 1 - seg(t, 21.4, 21.7));

    // Hook
    h1.update(t, 0.1, 3.2, 0.1);
    const pk = E.back(seg(t, 0.7, 1.2));
    show(price, life(t, 0.7, 3.2, 0.1, 0.25));
    price.style.transform = `scale(${pk}) rotate(${Math.sin(t * 30) * 2 * seg(t, 1.2, 1.5) * (1 - seg(t, 1.8, 2.0))}deg)`;
    const sk = E.elastic(seg(t, 1.9, 2.6));
    show(stop, life(t, 1.9, 3.2, 0.05, 0.25));
    stop.style.transform = `scale(${0.3 + 0.7 * sk}) rotate(-6deg)`;

    // Phone 3.2 -> 6.4
    const pin = E.out(seg(t, 3.2, 3.8)), pout = E.in(seg(t, 6.1, 6.45));
    show(ph.root, t > 3.2 && t < 6.45 ? 1 : 0);
    ph.root.style.top = '510px';
    ph.root.style.transform = `translate(-50%,-50%) translateY(${(1 - pin) * 700}px) scale(${1.12 * (1 - pout * 0.5)})`;
    show(ph.root, (t > 3.2 && t < 6.45 ? 1 : 0) * (1 - pout));
    ph.set({ ed: 1 - seg(t, 5.2, 5.45), pv: seg(t, 5.2, 5.45) });
    ph.scroll('ed', E.inOut(seg(t, 4.0, 5.0)) * 120);
    ph.scroll('pv', E.inOut(seg(t, 5.4, 6.2)) * 330);
    c2.update(t, 3.3, 6.4);
    tp.update(t, 4.6, 270, 420);

    // Grid 6.4 -> 8.6
    const gOut = seg(t, 8.3, 8.6);
    grid.forEach((c, i) => {
      const col = i % 4, row = Math.floor(i / 4);
      const a = 6.5 + i * 0.08, k = E.back(seg(t, a, a + 0.45));
      show(c, (t > 6.4 && t < 8.6 ? 1 : 0) * clamp(k * 3) * (1 - gOut));
      css(c, { left: (18 + col * 128) + 'px', top: (230 + row * 240) + 'px', zIndex: 5 });
      c.style.transform = `scale(${k * (1 + gOut * 0.4)}) rotate(${(1 - k) * (i % 2 ? 20 : -20)}deg)`;
    });
    c3.update(t, 6.5, 8.6);

    // Coverflow 8.6 -> 12.6
    const cfOn = life(t, 8.6, 12.6, 0.3, 0.3);
    const f = (t - 8.9) / 0.72;
    const base = Math.floor(clamp(f, 0, designs.length - 1));
    const pos = clamp(base + E.inOut(clamp((clamp(f - base) - 0.5) / 0.5)), 0, designs.length - 1);
    cards.forEach((c, i) => {
      const d = i - pos, ad = Math.abs(d);
      show(c, cfOn * clamp(1.6 - ad * 0.5));
      css(c, { left: (145 + d * 150) + 'px', top: (190 + ad * 30) + 'px', zIndex: 20 - Math.round(ad * 2) });
      c.style.transform = `perspective(900px) rotateY(${clamp(-d, -1, 1) * 38}deg) scale(${1 - Math.min(ad, 2) * 0.16})`;
      show(tags[i], cfOn * clamp(1 - ad * 2.5));
      css(tags[i], { left: '50%', top: '670px', transform: `translateX(-50%) scale(${1 - ad * 0.6})`, zIndex: 30 });
    });
    c3.root.style.top = '80px';
    if (t > 8.6 && t < 12.6) { show(c3.root, cfOn); }

    // Colour swap 12.6 -> 15.0
    const cs = life(t, 12.6, 15.0, 0.3, 0.25);
    show(big, cs); show(dotsRow, cs);
    big.style.transform = `scale(${0.85 + 0.15 * E.back(seg(t, 12.6, 13.0))})`;
    const ci = clamp(Math.floor((t - 12.9) / 0.5), 0, 3);
    bigImgs.forEach((im, i) => show(im, i === ci ? 1 : 0));
    dots.forEach((d, i) => { d.style.transform = `scale(${i === ci ? 1.3 : 1})`; d.style.boxShadow = i === ci ? '0 0 0 4px #ffd166' : 'none'; });
    c4.update(t, 12.7, 15.0);

    // Features 15.0 -> 19.6
    c5.update(t, 15.1, 19.6);
    feats.forEach((fe, i) => {
      const a = 15.3 + i * 0.4, k = E.back(seg(t, a, a + 0.45));
      show(fe, life(t, a, 19.6, 0.15, 0.25));
      fe.style.top = (220 + i * 120) + 'px';
      fe.style.transform = `translateX(${(1 - k) * (i % 2 ? 300 : -300)}px)`;
    });

    // Savings 19.6 -> 21.6
    save1.update(t, 19.65, 21.6);
    const cp = E.inOut(seg(t, 20.0, 20.9));
    show(counter, life(t, 19.8, 21.6, 0.15, 0.25));
    counter.textContent = '₹' + Math.round(lerp(5000, 0, cp)).toLocaleString('en-IN');
    counter.style.transform = `scale(${1 + 0.25 * E.back(seg(t, 20.9, 21.2)) * (1 - seg(t, 21.2, 21.5))})`;
    save2.update(t, 20.9, 21.6);

    end.update(t, 21.6);
    fl.update(t, window.CUTS);
  };
})();
