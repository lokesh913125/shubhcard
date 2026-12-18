/* Reel 3 — Ek App, Har Mauke Ka Card (≈25s) */
(function () {
  const { clamp, seg, lerp, E, life, el, css, show, background, phone, caption, tap, endCard, flash, rng } = R;
  window.DURATION = 25;
  window.CUTS = [3.0, 8.0, 12.5, 16.5, 19.5];

  const bg = background({ seed: 21 });
  const brand = el('div', 'brand', '<img src="assets/logo.png"><div>Shubh<span>Card</span></div>');

  // --- Hook: emoji orbit ---
  const h1 = caption('हर मौके का कार्ड 🎉', 'cap big'); h1.root.style.top = '330px';
  const h2 = caption('एक ही <span class="pill">App</span> में!', 'cap big'); h2.root.style.top = '420px';
  const orbitE = ['💍', '💌', '🎂', '🪔', '🏠', '👶', '🔮', '💼', '🎊', '🏷️'].map(e => { const d = el('div', null, e); css(d, { fontSize: '52px', left: '0', top: '0' }); return d; });

  // --- Phone scroll ---
  const ph = phone();
  ph.img('home', 'assets/home-full.jpg');
  const c2 = caption('<span class="pill">20+</span> तरह के Cards', 'cap big'); c2.root.style.top = '60px';

  // --- Tiles ---
  const tilesData = [['💍', 'Biodata'], ['💌', 'शादी कार्ड'], ['📄', 'Resume / CV'], ['🔮', 'Kundli Milan'], ['🎂', 'Birthday'], ['💞', 'Anniversary'],
    ['🏠', 'Griha Pravesh'], ['👶', 'Naamkaran'], ['🪔', 'Diwali'], ['🕯️', 'Shraddhanjali'], ['💼', 'Visiting Card'], ['🎊', 'Function Card']];
  const tiles = tilesData.map(([e, n]) => el('div', 'tile', `<div><div class="e">${e}</div>${n}</div>`));
  const c3 = caption('परिवार के <span class="gold">हर function</span> के लिए', 'cap mid'); c3.root.style.top = '80px';

  // --- Business ---
  const c4 = caption('दुकान / Business के लिए भी 🏪', 'cap mid'); c4.root.style.top = '100px';
  const biz = [
    ['🏷️', 'Offer Poster', 'Sale & discount के posters'],
    ['📱', 'WhatsApp Status', '9:16 size, तुरंत share'],
    ['🎀', 'Shop Opening', 'Grand opening invitation'],
  ].map(([i, a, b]) => el('div', 'feat', `<div class="ic">${i}</div><div>${a}<small>${b}</small></div>`));

  // --- Festivals ---
  const c5 = caption('त्योहार आ रहे हैं! 🎆', 'cap big'); c5.root.style.top = '150px';
  const fests = ['🎄 Christmas', '🎆 New Year', '🔥 Lohri', '🪁 Makar Sankranti'].map(f => el('div', 'chip', f));
  const c6 = caption('<span class="gold">1 मिनट</span> में card बनाओ & share करो', 'cap small'); c6.root.style.top = '680px';

  const end = endCard('हर मौके का कार्ड — <span style="color:#ffd166">एक ही App</span> में ✨');
  const fl = flash();

  window.seek = function (t) {
    bg.update(t);
    show(brand, 1 - seg(t, 19.3, 19.6));

    // Hook 0 -> 3
    h1.update(t, 0.15, 3.0, 0.12);
    h2.update(t, 0.9, 3.0, 0.12);
    orbitE.forEach((d, i) => {
      const a = i / orbitE.length * Math.PI * 2 + t * 0.9;
      const k = E.back(seg(t, 0.1 + i * 0.07, 0.6 + i * 0.07));
      const rx = 215, ry = 330;
      show(d, life(t, 0.1, 3.0, 0.2, 0.25));
      css(d, { left: (270 + Math.cos(a) * rx * k - 30) + 'px', top: (420 + Math.sin(a) * ry * k - 30) + 'px', transform: `scale(${k}) rotate(${Math.sin(t * 3 + i) * 12}deg)` });
    });

    // Phone 3 -> 8
    const pin = E.out(seg(t, 3.0, 3.6)), pout = E.in(seg(t, 7.7, 8.05));
    show(ph.root, (t > 3.0 && t < 8.05 ? 1 : 0) * (1 - pout));
    ph.root.style.top = '520px';
    ph.root.style.transform = `translate(-50%,-50%) translateY(${(1 - pin) * 700}px) scale(${1.12 * (1 + pout * 0.6)})`;
    ph.set({ home: 1 });
    ph.scroll('home', E.inOut(seg(t, 3.9, 7.4)) * 340);
    c2.update(t, 3.1, 8.0);

    // Tiles 8 -> 12.5
    c3.update(t, 8.1, 12.5);
    tiles.forEach((d, i) => {
      const col = i % 3, row = Math.floor(i / 3);
      const a = 8.2 + i * 0.13, k = E.back(seg(t, a, a + 0.45));
      show(d, life(t, a, 12.5, 0.1, 0.3));
      css(d, { left: (75 + col * 140) + 'px', top: (215 + row * 150) + 'px' });
      d.style.transform = `scale(${k}) translateY(${Math.sin(t * 2.5 + i) * 4}px)`;
    });

    // Business 12.5 -> 16.5
    c4.update(t, 12.6, 16.5);
    biz.forEach((fe, i) => {
      const a = 12.9 + i * 0.45, k = E.back(seg(t, a, a + 0.5));
      show(fe, life(t, a, 16.5, 0.15, 0.25));
      fe.style.top = (300 + i * 150) + 'px';
      fe.style.transform = `translateX(${(1 - k) * (i % 2 ? 300 : -300)}px) scale(1.05)`;
    });

    // Festivals 16.5 -> 19.5
    c5.update(t, 16.6, 19.5);
    fests.forEach((d, i) => {
      const a = 16.9 + i * 0.25, k = E.back(seg(t, a, a + 0.4));
      show(d, life(t, a, 19.5, 0.1, 0.25));
      css(d, { left: '50%', top: (290 + i * 92) + 'px', fontSize: '30px' });
      d.style.transform = `translateX(-50%) scale(${k}) rotate(${(i % 2 ? 3 : -3)}deg)`;
    });
    c6.update(t, 18.0, 19.5, 0.05);

    end.update(t, 19.5);
    fl.update(t, window.CUTS);
  };
})();
