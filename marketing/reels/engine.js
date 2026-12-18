/* ShubhCard reel engine.
 * Every frame is a pure function of time `t` (seconds): window.seek(t) puts the
 * whole stage in the state for that moment. render.js calls seek() for each
 * frame and screenshots the stage, so the video is exactly reproducible.
 */
(function () {
  const W = 540, H = 960; // CSS px; rendered at 2x => 1080x1920

  // ---------- math helpers ----------
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const lerp = (a, b, p) => a + (b - a) * p;
  const E = {
    out: p => 1 - Math.pow(1 - p, 3),
    in: p => p * p * p,
    inOut: p => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2),
    back: p => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(p - 1, 3) + c1 * Math.pow(p - 1, 2); },
    elastic: p => (p === 0 || p === 1) ? p : Math.pow(2, -10 * p) * Math.sin((p * 10 - 0.75) * (2 * Math.PI) / 3) + 1,
  };
  // fade in over [a, a+d], out over [b-d2, b]
  const life = (t, a, b, d = 0.35, d2 = 0.3) => Math.min(seg(t, a, a + d), 1 - seg(t, b - d2, b));
  // deterministic random
  function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }

  // ---------- DOM helpers ----------
  const stage = document.getElementById('stage');
  function el(tag, cls, html, parent = stage) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    parent.appendChild(e);
    return e;
  }
  function css(e, o) { for (const k in o) e.style[k] = o[k]; return e; }
  function show(e, op) { e.style.opacity = op; e.style.visibility = op <= 0.001 ? 'hidden' : 'visible'; }

  // ---------- reusable components ----------

  // Animated royal background with drifting gold sparkles + mandala.
  function background(opts = {}) {
    const root = el('div', 'bg');
    const grad = el('div', 'bg-grad', null, root);
    const mandala = el('div', 'bg-mandala', mandalaSVG(), root);
    const sp = [];
    const r = rng(opts.seed || 7);
    for (let i = 0; i < 38; i++) {
      const d = el('i', 'spark', null, root);
      sp.push({ d, x: r() * W, y: r() * H, s: 2 + r() * 5, v: 12 + r() * 30, ph: r() * 6.28 });
    }
    return {
      root,
      update(t, theme) {
        grad.style.background = theme || 'radial-gradient(120% 80% at 50% 20%, #b3243f 0%, #7c1428 55%, #4a0a17 100%)';
        mandala.style.transform = `translate(-50%,-50%) rotate(${t * 6}deg) scale(${1 + 0.03 * Math.sin(t)})`;
        for (const p of sp) {
          const y = ((p.y - t * p.v) % H + H) % H;
          const tw = 0.35 + 0.65 * Math.abs(Math.sin(t * 2 + p.ph));
          css(p.d, { left: p.x + 'px', top: y + 'px', width: p.s + 'px', height: p.s + 'px', opacity: tw });
        }
      },
    };
  }

  function mandalaSVG() {
    let petals = '';
    for (let i = 0; i < 24; i++) petals += `<ellipse cx="0" cy="-150" rx="22" ry="70" transform="rotate(${i * 15})"/>`;
    let petals2 = '';
    for (let i = 0; i < 16; i++) petals2 += `<ellipse cx="0" cy="-80" rx="16" ry="44" transform="rotate(${i * 22.5})"/>`;
    return `<svg viewBox="-260 -260 520 520" width="900" height="900"><g fill="none" stroke="#e9c46a" stroke-width="1.4" opacity=".9">
      <circle r="240"/><circle r="228"/><circle r="120"/><circle r="40"/>${petals}${petals2}</g></svg>`;
  }

  // Phone mockup that shows screenshots; can scroll a tall image.
  function phone() {
    const root = el('div', 'phone');
    const screen = el('div', 'phone-screen', null, root);
    el('div', 'phone-notch', null, root);
    const imgs = {};
    return {
      root,
      img(name, src) {
        const i = el('img', 'phone-img', null, screen);
        i.src = src; imgs[name] = i; show(i, 0); return i;
      },
      // which: {name: opacity}
      set(state) { for (const n in imgs) show(imgs[n], state[n] || 0); },
      scroll(name, px) { imgs[name].style.transform = `translateY(${-px}px)`; },
      screen,
    };
  }

  // Word-by-word pop-in caption.
  function caption(html, cls = 'cap') {
    const e = el('div', cls);
    // split on spaces but keep tags (<b>, <span>) intact by splitting on top-level text only
    const tmp = document.createElement('div'); tmp.innerHTML = html;
    const words = [];
    tmp.childNodes.forEach(n => {
      if (n.nodeType === 3) n.textContent.split(/(\s+)/).forEach(w => { if (w.trim()) words.push(w); else if (w) words.push(' '); });
      else words.push(n.outerHTML);
    });
    const spans = [];
    words.forEach(w => {
      if (w === ' ') { e.appendChild(document.createTextNode(' ')); return; }
      const s = document.createElement('span'); s.className = 'w'; s.innerHTML = w; e.appendChild(s); spans.push(s);
    });
    return {
      root: e,
      update(t, a, b, stagger = 0.07) {
        show(e, life(t, a - 0.01, b, 0.01, 0.25));
        spans.forEach((s, i) => {
          const p = seg(t, a + i * stagger, a + i * stagger + 0.35);
          const k = E.back(p);
          s.style.opacity = clamp(p * 2);
          s.style.transform = `translateY(${(1 - k) * 26}px) scale(${0.6 + 0.4 * k})`;
        });
        const out = seg(t, b - 0.25, b);
        e.style.transform = `translateX(-50%) translateY(${-out * 20}px)`;
      },
    };
  }

  // Tap ripple (finger indicator).
  function tap() {
    const e = el('div', 'tap');
    return {
      root: e,
      update(t, at, x, y) {
        const p = seg(t, at - 0.3, at + 0.5);
        if (p <= 0 || p >= 1) { show(e, 0); return; }
        show(e, 1);
        const ring = seg(t, at, at + 0.5);
        css(e, { left: x + 'px', top: y + 'px', transform: `translate(-50%,-50%) scale(${t < at ? 1.25 - 0.25 * seg(t, at - 0.3, at) : 1 + ring * 0.6})`, opacity: 1 - ring });
      },
    };
  }

  // Ending call-to-action card shared by all reels.
  function endCard(line) {
    const root = el('div', 'end');
    root.innerHTML = `
      <div class="end-glow"></div>
      <img class="end-logo" src="assets/logo.png">
      <div class="end-name">Shubh<span>Card</span></div>
      <div class="end-line">${line}</div>
      <div class="end-url"><span>🌐</span> shubhcard.vercel.app</div>
      <div class="end-badges"><b>FREE</b><b>हिंदी + 5 भाषाएँ</b><b>No Install</b></div>
      <div class="end-btn">अभी बनाइए 👆 Link in Bio</div>`;
    const q = s => root.querySelector(s);
    return {
      root,
      update(t, a) {
        const p = seg(t, a, a + 0.6);
        show(root, p);
        const logo = E.back(seg(t, a + 0.05, a + 0.7));
        q('.end-logo').style.transform = `scale(${logo}) rotate(${(1 - logo) * -30}deg)`;
        q('.end-glow').style.transform = `translate(-50%,-50%) scale(${1 + 0.08 * Math.sin(t * 3)}) rotate(${t * 20}deg)`;
        [['.end-name', 0.35], ['.end-line', 0.55], ['.end-url', 0.75], ['.end-badges', 0.95], ['.end-btn', 1.15]].forEach(([s, d]) => {
          const k = E.back(seg(t, a + d, a + d + 0.45));
          css(q(s), { opacity: clamp(k), transform: `translateY(${(1 - k) * 40}px)` });
        });
        const pulse = 1 + 0.05 * Math.max(0, Math.sin((t - a) * 6));
        q('.end-btn').style.transform += ` scale(${pulse})`;
      },
    };
  }

  // Flash/whoosh transition overlay.
  function flash() {
    const e = el('div', 'flash');
    return { root: e, update(t, times) { let o = 0; times.forEach(x => { o = Math.max(o, 1 - Math.abs(t - x) / 0.12); }); show(e, clamp(o) * 0.85); } };
  }

  window.R = { W, H, clamp, seg, lerp, E, life, rng, el, css, show, background, phone, caption, tap, endCard, flash, stage };
})();
