/* Reel 1 — Marriage Biodata (≈28s) */
(function () {
  const { clamp, seg, lerp, E, life, el, css, show, background, phone, caption, tap, endCard, flash } = R;
  window.DURATION = 28;
  window.CUTS = [3.2, 12.2, 23.4]; // transition hits (used for whoosh sounds too)

  const bg = background({ seed: 3 });
  const brand = el('div', 'brand', '<img src="assets/logo.png"><div>Shubh<span>Card</span></div>');

  // --- Hook ---
  const h1 = caption('शादी का <span class="gold">बायोडाटा</span>', 'cap big'); h1.root.style.top = '250px';
  const h2 = caption('अभी भी <span class="strike">Word</span> में बना रहे हो? 😩', 'cap mid'); h2.root.style.top = '420px';
  const docEmoji = el('div', null, '📄'); css(docEmoji, { left: '220px', top: '560px', fontSize: '100px' });

  // --- Phone sequence ---
  const ph = phone();
  ph.img('home', 'assets/home.jpg');
  ph.img('lang', 'assets/lang.jpg');
  ph.img('editor', 'assets/bio-editor.jpg');
  const c2 = caption('अब सिर्फ <span class="pill">2 मिनट</span> में ⚡', 'cap mid'); c2.root.style.top = '70px';
  const c3 = caption('<span class="gold">6 भाषाओं</span> में 🇮🇳', 'cap mid'); c3.root.style.top = '70px';
  const c4 = caption('बस details भरो ✍️', 'cap mid'); c4.root.style.top = '70px';
  const tp = tap();
  const langs = ['हिंदी', 'English', 'मराठी', 'ગુજરાતી', 'বাংলা', 'ਪੰਜਾਬੀ'].map(l => el('div', 'chip', l));
  const langPos = [[20, 230], [370, 270], [10, 470], [380, 520], [30, 720], [360, 760]];

  // --- Designs coverflow ---
  const designs = [
    ['bio-doc-0-0', '📜 Classic'], ['bio-doc-1-0', '📖 3-Page Premium'], ['bio-doc-2-0', '🌸 Floral'],
    ['bio-doc-3-0', '🕌 Royal Arch'], ['bio-doc-4-3', '🪷 Mandala'], ['bio-doc-5-1', '🪷 Lotus'], ['bio-doc-6-0', '💍 Monogram'],
  ];
  const cards = designs.map(([f]) => { const c = el('div', 'card3d', `<img src="assets/${f}.jpg">`); c.style.height = '410px'; return c; });
  const tags = designs.map(([, n]) => el('div', 'tag', n));
  const c5 = caption('<span class="gold">Premium</span> Designs 😍', 'cap big'); c5.root.style.top = '70px';

  // --- Colour swap ---
  const colours = ['bio-doc-3-0', 'bio-doc-3-1', 'bio-doc-3-2', 'bio-doc-3-3'];
  const big = el('div', 'card3d'); css(big, { width: '320px', height: '560px', left: '110px', top: '210px' });
  const bigImgs = colours.map(f => { const i = el('img', null, null, big); i.src = `assets/${f}.jpg`; css(i, { position: 'absolute', top: 0, left: 0 }); return i; });
  const dotsRow = el('div'); css(dotsRow, { left: '0', width: '540px', top: '800px', display: 'flex', justifyContent: 'center', gap: '18px' });
  const dotCols = ['#8b1a2b', '#c2477a', '#1f3a68', '#1d5e45'];
  const dots = dotCols.map(c => { const d = el('div', null, null, dotsRow); css(d, { position: 'relative', width: '46px', height: '46px', borderRadius: '50%', background: c, border: '4px solid #fff' }); return d; });
  const c6 = caption('रंग बदलो — <span class="gold">एक Tap</span> में 🎨', 'cap mid'); c6.root.style.top = '90px';

  // --- Features ---
  const c7 = caption('सब कुछ <span class="pill">FREE</span> में ✨', 'cap big'); c7.root.style.top = '90px';
  const feats = [
    ['📄', 'HD PDF & Image', 'एक click में download'],
    ['📲', 'WhatsApp पर Share', 'सीधे रिश्तेदारों को भेजो'],
    ['🖼️', 'Photo + Kundli details', 'गोत्र, राशि, नक्षत्र सब'],
    ['🖨️', 'Printed copies', 'घर पर delivery'],
  ].map(([i, a, b]) => el('div', 'feat', `<div class="ic">${i}</div><div>${a}<small>${b}</small></div>`));

  const end = endCard('अपना <span style="color:#ffd166">Biodata</span> आज ही बनाइए 💍');
  const fl = flash();

  window.seek = function (t) {
    bg.update(t);
    show(brand, 1 - seg(t, 23.2, 23.5));

    // Hook
    h1.update(t, 0.15, 3.2, 0.12);
    h2.update(t, 1.0, 3.2, 0.1);
    const de = life(t, 1.6, 3.2, 0.3, 0.2);
    show(docEmoji, de);
    docEmoji.style.transform = `rotate(${Math.sin(t * 28) * 10 * seg(t, 2.0, 2.3)}deg) scale(${0.6 + 0.4 * E.back(seg(t, 1.6, 2.0))})`;

    // Phone: in 3.2 -> out 12.2
    const pin = E.out(seg(t, 3.2, 3.9)), pout = E.in(seg(t, 11.9, 12.3));
    const pscale = 1 - 0.06 * seg(t, 6.0, 6.5) + 0.06 * seg(t, 9.0, 9.4);
    show(ph.root, t > 3.2 && t < 12.3 ? 1 : 0);
    ph.root.style.transform = `translate(-50%,-50%) translateY(${(1 - pin) * 700 + pout * 800}px) rotate(${(1 - pin) * 8}deg) scale(${pscale * 1.12})`;
    ph.root.style.top = '505px';
    const scr = (t < 6.0) ? 'home' : (t < 9.2 ? 'lang' : 'editor');
    const xf = (a) => seg(t, a, a + 0.25);
    ph.set({ home: 1 - xf(6.0), lang: t < 9.2 ? xf(6.0) : 1 - xf(9.2), editor: xf(9.2) });
    ph.scroll('editor', E.inOut(seg(t, 10.0, 11.6)) * 300);
    c2.update(t, 3.4, 6.0); c3.update(t, 6.1, 9.2); c4.update(t, 9.3, 12.1);
    // taps (phone screen top-left ~ (135,220))
    if (t < 6) tp.update(t, 5.4, 198, 425);
    else if (t < 9.2) tp.update(t, 8.4, 270, 387);
    else tp.update(t, 10.3, 270, 309);

    langs.forEach((c, i) => {
      const a = 6.4 + i * 0.22, k = E.back(seg(t, a, a + 0.4));
      show(c, life(t, a, 9.2, 0.15, 0.25));
      const [x, y] = langPos[i];
      c.style.left = x + 'px'; c.style.top = (y + Math.sin(t * 2 + i) * 6) + 'px';
      c.style.transform = `scale(${k}) rotate(${(i % 2 ? 1 : -1) * 5}deg)`;
    });

    // Coverflow 12.2 -> 18.4
    const cfOn = life(t, 12.2, 18.4, 0.3, 0.3);
    c5.update(t, 12.35, 18.4);
    const f = (t - 12.7) / 0.78;
    const base = Math.floor(clamp(f, 0, designs.length - 1));
    const frac = clamp(f - base);
    const pos = clamp(base + E.inOut(clamp((frac - 0.55) / 0.45)), 0, designs.length - 1);
    cards.forEach((c, i) => {
      const d = i - pos, ad = Math.abs(d);
      show(c, cfOn * clamp(1.6 - ad * 0.5));
      c.style.left = (145 + d * 150) + 'px';
      c.style.top = (250 + ad * 30) + 'px';
      c.style.zIndex = 20 - Math.round(ad * 2);
      const enter = E.back(seg(t, 12.2 + i * 0.05, 12.7 + i * 0.05));
      c.style.transform = `perspective(900px) rotateY(${clamp(-d, -1, 1) * 38}deg) scale(${(1 - Math.min(ad, 2) * 0.16) * enter})`;
      show(tags[i], cfOn * clamp(1 - ad * 2.5));
      css(tags[i], { left: '50%', top: '690px', transform: `translateX(-50%) scale(${1 - ad * 0.6})`, zIndex: 30 });
    });

    // Colour swap 18.4 -> 20.6
    const cs = life(t, 18.4, 20.6, 0.3, 0.25);
    show(big, cs); show(dotsRow, cs);
    big.style.transform = `scale(${0.85 + 0.15 * E.back(seg(t, 18.4, 18.8))})`;
    const ci = clamp(Math.floor((t - 18.7) / 0.45), 0, 3);
    bigImgs.forEach((im, i) => show(im, i === ci ? 1 : 0));
    dots.forEach((d, i) => { d.style.transform = `scale(${i === ci ? 1.3 : 1})`; d.style.boxShadow = i === ci ? '0 0 0 4px #ffd166' : 'none'; });
    c6.update(t, 18.5, 20.6);

    // Features 20.6 -> 23.4
    c7.update(t, 20.7, 23.4);
    feats.forEach((fe, i) => {
      const a = 20.9 + i * 0.35, k = E.back(seg(t, a, a + 0.45));
      show(fe, life(t, a, 23.4, 0.15, 0.25));
      fe.style.top = (290 + i * 120) + 'px';
      fe.style.transform = `translateX(${(1 - k) * (i % 2 ? 300 : -300)}px)`;
    });

    end.update(t, 23.4);
    fl.update(t, window.CUTS);
  };
})();
