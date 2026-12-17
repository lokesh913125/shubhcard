"use strict";
const VIDEO = (() => {
  const e = 720,
    t = 1280;
  let a,
    o,
    l = 0,
    n = null,
    I = null,
    r = !1,
    s = {},
    c = null,
    f = null,
    d = null,
    h = "",
    m = 0,
    u = [],
    p = { textEnd: 0, slideEnd: 0 };
  const g = (e, t = 0, a = 1) => Math.max(t, Math.min(a, e)),
    w = (e) => 1 - Math.pow(1 - e, 3);
  async function y(a) {
    ((f = a),
      (a.style = { royal: "arch", monogram: "classic" }[a.style] || a.style),
      T[a.style] || (a.style = "classic"));
    const o = ("undefined" != typeof FONTS && FONTS[a.lang]) || [
        "Noto Sans Devanagari",
        "Noto Serif Devanagari",
      ],
      l = { gu: "નમઃ", bn: "নমঃ", pa: "ਨਮਃ" }[a.lang] || "नमः",
      n = [
        '400 100px "Great Vibes"',
        `700 70px "${o[1]}"`,
        "600 30px Poppins",
        "400 26px Poppins",
        '700 60px "Playfair Display"',
        `400 26px "${o[0]}"`,
        '700 30px "Noto Serif Devanagari"',
      ];
    document.fonts &&
      (await Promise.all(
        n.map((e) => document.fonts.load(e, "Aa " + l).catch(() => {})),
      ));
    const i = a.colors,
      r = { ganesh: ART.ganesh(i.c1), flourish: ART.flourish(i.c2) };
    (("floral" !== a.style && "wreath" !== a.style && "festive" !== a.style) ||
      ((r.cTR = ART.corner(a.theme)), (r.cBL = ART.corner(a.theme, !0))),
      "wreath" === a.style && (r.wreath = ART.wreath(a.theme, i.c2)),
      "arch" === a.style &&
        ((r.arch = ART.arch(i.c1, i.c2, i.bg, e, t)),
        (r.lanA = ART.lantern(i.c2, 90)),
        (r.lanB = ART.lantern(i.c2, 40))),
      "lotus" === a.style && (r.lotus = ART.lotus(e)),
      "toran" === a.style &&
        ((r.toran = ART.toran(e)), (r.mari = ART.marigoldString(1200))),
      a.items.some((e) => "couple" === e.img) &&
        (r.couple = ART.couple(a.theme)),
      (s = {}),
      await Promise.all(
        Object.entries(r).map(
          async ([e, t]) =>
            (s[e] = await ((e) =>
              new Promise((t) => {
                const a = new Image();
                ((a.onload = () => t(a)),
                  (a.onerror = () => t(null)),
                  (a.src = ART.enc(e)));
              }))(t)),
        ),
      ),
      await Promise.all(
        a.items.map((e, t) =>
          "photo" === e.k
            ? new Promise((a) => {
                const o = new Image();
                ((o.onload = () => {
                  ((s["ph" + t] = o), a());
                }),
                  (o.onerror = a),
                  (o.src = e.src));
              })
            : null,
        ),
      ),
      a.items.forEach((e, t) => {
        "photo" === e.k && (e.img = "ph" + t);
      }),
      (u = await Promise.all(
        (a.photos || []).map(
          (e) =>
            new Promise((t) => {
              const a = new Image();
              ((a.onload = () => t(a)),
                (a.onerror = () => t(null)),
                (a.src = e));
            }),
        ),
      )),
      (u = u.filter(Boolean)),
      u.length
        ? ((p.textEnd = Math.min(16, Math.max(8, 0.4 * a.dur))),
          (p.slideEnd = a.dur - 3.2))
        : ((p.textEnd = a.dur - 0.6), (p.slideEnd = p.textEnd)),
      (c = (function (e) {
        const [a, o] = T[e.style] || T.classic,
          l = t - a - o;
        let n,
          i = 1;
        for (let t = 0; t < 12; t++) {
          n = e.items.map((e) => x(e, i));
          if (n.reduce((e, t) => e + t.h, 0) <= l || i < 0.55) break;
          i *= 0.93;
        }
        const r = n.reduce((e, t) => e + t.h, 0);
        let s = a + Math.max(0, (l - r) / 2);
        const c = e.items.length,
          f = 0.9,
          d = p.textEnd - 2.6 - f,
          h = Math.min(
            e.dur > 20 && !u.length ? 1.8 : 0.8,
            d / Math.max(1, c - 1),
          );
        return e.items.map((e, t) => {
          const a = { ...e, ...n[t], y: s, f: i, at: f + t * h };
          return ((s += n[t].h), a);
        });
      })(a)));
  }
  const T = {
    arch: [250, 120, 120],
    floral: [190, 230, 80],
    wreath: [130, 210, 80],
    toran: [200, 90, 90],
    classic: [110, 110, 80],
    bold: [170, 170, 70],
    festive: [190, 230, 80],
    minimal: [110, 110, 80],
    lotus: [150, 290, 80],
  };
  function x(t, a) {
    if ("img" === t.k || "photo" === t.k || "badge" === t.k)
      return { h: t.ih * a + (t.gap || 14) * a };
    if ("date" === t.k) return { h: 230 * a };
    const l = t.size * a,
      n = `${t.weight || 400} ${l}px ${t.family}`,
      i = (function (e, t, a) {
        o.font = t;
        const l = [];
        return (
          String(e)
            .split("\n")
            .forEach((e) => {
              const t = e.split(" ");
              let n = "";
              (t.forEach((e) => {
                const t = n ? n + " " + e : e;
                o.measureText(t).width > a && n
                  ? (l.push(n), (n = e))
                  : (n = t);
              }),
                n && l.push(n));
            }),
          l
        );
      })(t.text, n, t.maxW || e - 2 * T[f.style][2]);
    return {
      h: i.length * l * (t.lh || 1.3) + (t.gap ?? 12) * a,
      lines: i,
      font: n,
      size: l,
    };
  }
  function A(a) {
    const l =
        ((r = 7),
        () => {
          r = (1831565813 + (r |= 0)) | 0;
          let e = Math.imul(r ^ (r >>> 15), 1 | r);
          return (
            (e = (e + Math.imul(e ^ (e >>> 7), 61 | e)) ^ e),
            ((e ^ (e >>> 14)) >>> 0) / 4294967296
          );
        }),
      n = ART.FLOWERS[f.theme] || ART.FLOWERS.royal,
      i = f.mood;
    var r;
    if ("calm" !== i)
      for (let i = 0; i < 34; i++) {
        const i = 70 + 90 * l(),
          r = l() * e,
          s = -l() * t,
          c = 20 + 40 * l(),
          f = 6 * l(),
          d = 7 + 9 * l(),
          h = 3 * (l() - 0.5),
          m = l() < 0.5 ? n[1] : n[2],
          u = ((((s + i * a) % 1400) + t + 120) % 1400) - 60,
          p = r + Math.sin(1.3 * a + f) * c;
        (o.save(),
          o.translate(p, u),
          o.rotate(f + a * h),
          (o.globalAlpha = 0.8 * g(a / 1.5)),
          (o.fillStyle = m),
          o.beginPath(),
          o.ellipse(0, 0, d, 0.58 * d, 0, 0, 2 * Math.PI),
          o.fill(),
          (o.fillStyle = n[0]),
          (o.globalAlpha *= 0.35),
          o.beginPath(),
          o.ellipse(0.3 * -d, 0, 0.35 * d, 0.2 * d, 0, 0, 2 * Math.PI),
          o.fill(),
          o.restore());
      }
    const s = "sparkle" === i ? 46 : "calm" === i ? 26 : 22;
    for (let n = 0; n < s; n++) {
      const r = l() * e,
        s = l() * t,
        c = 6 * l(),
        d = 4 + 7 * l(),
        h = "calm" === i ? (((s - 25 * a) % t) + t) % t : s,
        m = Math.pow(Math.max(0, Math.sin(2.2 * a + c)), 3) * g(a / 1.2);
      (o.save(),
        (o.globalAlpha = "calm" === i ? 0.5 * m : m),
        o.translate(r, h),
        (o.fillStyle =
          "calm" === i ? "#ffffff" : n % 3 ? "#ffd54f" : f.colors.c2),
        o.beginPath(),
        o.moveTo(0, -d),
        o.quadraticCurveTo(0, 0, d, 0),
        o.quadraticCurveTo(0, 0, 0, d),
        o.quadraticCurveTo(0, 0, -d, 0),
        o.quadraticCurveTo(0, 0, 0, -d),
        o.fill(),
        o.restore());
    }
  }
  function v(e, t, a = 1, l = !1) {
    const n = l ? 1 : g((t - e.at) / 0.9);
    if (n <= 0 || a <= 0) return;
    const i = w(n);
    (o.save(), (o.globalAlpha = i * a));
    let r = 0,
      c = 34 * (1 - i),
      d = 1;
    ("left" === e.anim && ((r = 160 * -(1 - i)), (c = 0)),
      "right" === e.anim && ((r = 160 * (1 - i)), (c = 0)),
      "zoom" === e.anim && ((d = 0.6 + 0.4 * i), (c = 0)));
    const h = e.y + e.h / 2;
    if (
      (o.translate(360 + r, h + c),
      o.scale(d, d),
      o.translate(-360, -h),
      "img" === e.k)
    ) {
      const a = s[e.img];
      if (a) {
        const l = e.ih * e.f,
          n = e.iw * e.f;
        (e.glow &&
          ((o.shadowColor = f.colors.c2),
          (o.shadowBlur = 24 + 10 * Math.sin(3 * t))),
          o.drawImage(a, 360 - n / 2, e.y, n, l));
      }
    } else if ("photo" === e.k) {
      const t = s[e.img];
      if (t) {
        const a = e.ih * e.f;
        (o.save(),
          o.beginPath(),
          o.arc(360, e.y + a / 2, a / 2, 0, 2 * Math.PI),
          o.clip());
        const l = Math.max(a / t.width, a / t.height);
        (o.drawImage(
          t,
          360 - (t.width * l) / 2,
          e.y + a / 2 - (t.height * l) / 2,
          t.width * l,
          t.height * l,
        ),
          o.restore(),
          (o.strokeStyle = f.colors.c2),
          (o.lineWidth = 6),
          o.beginPath(),
          o.arc(360, e.y + a / 2, a / 2, 0, 2 * Math.PI),
          o.stroke());
      }
    } else if ("badge" === e.k) {
      const a = f.colors,
        l = e.f,
        n = e.ih * l;
      let i = 0.42 * n;
      for (
        o.font = `800 ${i}px Poppins, "${(("undefined" != typeof FONTS && FONTS[f.lang]) || ["Noto Sans Devanagari"])[0]}"`;
        o.measureText(e.text).width > 580 && i > 20;
      )
        ((i -= 2), (o.font = o.font.replace(/\d+px/, i + "px")));
      const r = Math.min(640, o.measureText(e.text).width + 90 * l),
        s = 1 + 0.025 * Math.sin(4 * t);
      (o.save(),
        o.translate(360, e.y + n / 2),
        o.scale(s, s),
        o.rotate(-0.035),
        (o.fillStyle = a.c2),
        (o.shadowColor = "rgba(0,0,0,.25)"),
        (o.shadowBlur = 18),
        M(-r / 2, -n / 2, r, n, n / 2),
        o.fill(),
        (o.shadowBlur = 0),
        (o.strokeStyle = "#fff"),
        (o.lineWidth = 4),
        o.setLineDash([10, 8]),
        M(-r / 2 + 10, -n / 2 + 10, r - 20, n - 20, n / 2 - 10),
        o.stroke(),
        o.setLineDash([]),
        (o.fillStyle = "#fff"),
        (o.textAlign = "center"),
        (o.textBaseline = "middle"),
        o.fillText(e.text, 0, 2),
        o.restore());
    } else
      "date" === e.k
        ? (function (e) {
            const t = f.colors,
              a = e.f,
              l = e.y,
              n = e.date;
            ((o.textAlign = "center"),
              (o.textBaseline = "middle"),
              (o.fillStyle = t.c1),
              (o.font = `600 ${30 * a}px Poppins, "Noto Sans Devanagari"`),
              o.fillText(n.month, 360, l + 22 * a),
              (o.font = `700 ${120 * a}px "Playfair Display", serif`),
              o.fillText(n.day, 360, l + 112 * a),
              (o.font = `600 ${25 * a}px Poppins, "Noto Sans Devanagari"`));
            const i = 360 - 175 * a,
              r = 360 + 175 * a;
            (o.fillText(n.weekday, i, l + 112 * a),
              o.fillText(n.time, r, l + 112 * a),
              (o.strokeStyle = t.c2),
              (o.lineWidth = 3 * a),
              [l + 84 * a, l + 140 * a].forEach((e) => {
                (o.beginPath(),
                  o.moveTo(i - 110 * a, e),
                  o.lineTo(i + 105 * a, e),
                  o.moveTo(r - 105 * a, e),
                  o.lineTo(r + 110 * a, e),
                  o.stroke());
              }),
              (o.font = `600 ${30 * a}px Poppins`),
              o.fillText(n.year, 360, l + 196 * a));
          })(e)
        : ((o.font = e.font),
          (o.fillStyle = e.color),
          (o.textAlign = "center"),
          (o.textBaseline = "middle"),
          e.lines.forEach((t, a) =>
            o.fillText(t, 360, e.y + e.size * (e.lh || 1.3) * (a + 0.5)),
          ));
    o.restore();
  }
  function S(e, t = 1, a = !1) {
    if ("wreath" !== f.style || !s.wreath) return;
    const l = c.filter((e) => "names" === e.group);
    if (!l.length) return;
    const n = l[l.length - 1],
      i = l[0].y,
      r = n.y + n.h - (n.gap ?? 12) * n.f,
      d = (i + r) / 2,
      h = Math.min(520, r - i + 190),
      m = a ? 1 : w(g((e - l[0].at + 0.3) / 1.1));
    (o.save(),
      (o.globalAlpha = m * t),
      o.translate(360, d),
      o.rotate(-0.5 * (1 - m)),
      o.scale(0.7 + 0.3 * m, 0.7 + 0.3 * m),
      o.drawImage(s.wreath, -h / 2, -h / 2, h, h),
      o.restore());
  }
  function b(e) {
    const t = u.length,
      a = (p.slideEnd - p.textEnd) / t,
      l = Math.min(t - 1, Math.floor((e - p.textEnd) / a)),
      n = 580,
      i = 780,
      r = 150,
      s = f.colors,
      c = (e, t, c) => {
        if (!e || c <= 0) return;
        (o.save(),
          (o.globalAlpha = c),
          (o.shadowColor = "rgba(0,0,0,.25)"),
          (o.shadowBlur = 30),
          (o.fillStyle = "#fff"),
          M(56, 136, 608, 808, 26),
          o.fill(),
          (o.shadowBlur = 0),
          o.save(),
          M(70, r, n, i, 18),
          o.clip());
        const f = 1.04 + (t / a) * 0.1,
          d = Math.max(n / e.width, i / e.height) * f,
          h = e.width * d,
          m = e.height * d,
          u = 20 * (l % 2 ? 1 : -1) * (t / a);
        (o.drawImage(e, 70 + (n - h) / 2 + u, r + (i - m) / 2, h, m),
          o.restore(),
          (o.strokeStyle = s.c2),
          (o.lineWidth = 6),
          M(63, 143, 594, 794, 22),
          o.stroke(),
          o.restore());
      },
      d = e - p.textEnd - l * a,
      h = g(d / 0.6);
    (l > 0 && d < 0.6 && c(u[l - 1], a, 1),
      c(u[l], d, 0 === l ? w(g((e - p.textEnd) / 0.8)) : h));
    const m = w(g((e - p.textEnd - 0.4) / 0.8));
    (o.save(),
      (o.globalAlpha = m),
      (o.textAlign = "center"),
      (o.textBaseline = "middle"),
      (o.fillStyle = s.c1),
      (o.font = `${f.captionWeight || 400} ${"en" === f.lang ? 86 : 58}px ${f.captionFont}`));
    let y = f.caption || "";
    for (
      ;
      y &&
      o.measureText(y).width > 660 &&
      ((o.font = o.font.replace(/(\d+)px/, (e, t) => t - 4 + "px")),
      !(+o.font.match(/(\d+)px/)[1] < 30));
    );
    (o.fillText(y, 360, 1020),
      f.subCaption &&
        ((o.font = `600 28px Poppins, "${(("undefined" != typeof FONTS && FONTS[f.lang]) || ["Noto Sans Devanagari"])[0]}"`),
        (o.fillStyle = "#555"),
        o.fillText(f.subCaption, 360, 1090)),
      o.restore());
  }
  function M(e, t, a, l, n) {
    (o.beginPath(),
      o.moveTo(e + n, t),
      o.arcTo(e + a, t, e + a, t + l, n),
      o.arcTo(e + a, t + l, e, t + l, n),
      o.arcTo(e, t + l, e, t, n),
      o.arcTo(e, t, e + a, t, n),
      o.closePath());
  }
  function R(a) {
    if (
      ((function (a) {
        const l = f.colors,
          n = { festive: "floral", minimal: "classic" }[f.style] || f.style,
          i = w(g(a / 1.2)),
          r = o.createLinearGradient(0, 0, 0, t);
        (r.addColorStop(0, "#ffffff"),
          r.addColorStop(0.55, l.bg),
          r.addColorStop(1, l.soft),
          (o.fillStyle = r),
          o.fillRect(0, 0, e, t));
        const c = o.createRadialGradient(360, 576, 40, 360, 576, 768);
        if (
          (c.addColorStop(0, "rgba(255,255,255,.6)"),
          c.addColorStop(1, "rgba(255,255,255,0)"),
          (o.fillStyle = c),
          o.fillRect(0, 0, e, t),
          "arch" === n &&
            s.arch &&
            ((o.globalAlpha = i),
            o.drawImage(s.arch, 0, 0, e, t),
            (o.globalAlpha = 1),
            [
              [122.4, s.lanA, 1.5, 0],
              [216, s.lanB, 1.2, 1.3],
              [0.7 * e, s.lanB, 1.2, 2.1],
              [597.6, s.lanA, 1.5, 0.7],
            ].forEach(([e, t, l, n]) => {
              if (!t) return;
              const r = t.width * l,
                s = t.height * l;
              (o.save(),
                o.translate(e, -s * (1 - i)),
                o.rotate(0.06 * Math.sin(1.6 * a + n)),
                o.drawImage(t, -r / 2, 0, r, s),
                o.restore());
            })),
          ("floral" === n || "wreath" === n) && s.cTR)
        ) {
          const l = "wreath" === n ? 300 : 440,
            r = "wreath" === n ? 340 : 400,
            c = 1 + 0.012 * Math.sin(1.2 * a);
          (o.save(),
            o.translate(e, 0),
            o.scale((0.5 + 0.5 * i) * c, (0.5 + 0.5 * i) * c),
            (o.globalAlpha = i),
            o.drawImage(s.cTR, -l, 0, l, l),
            o.restore(),
            o.save(),
            o.translate(0, t),
            o.scale((0.5 + 0.5 * i) * c, (0.5 + 0.5 * i) * c),
            (o.globalAlpha = i),
            o.drawImage(s.cBL, 0, -r, r, r),
            o.restore());
        }
        if ("lotus" === n && s.lotus) {
          const a = 259.2;
          ((o.globalAlpha = i),
            o.drawImage(s.lotus, 0, t - a + 60 * (1 - i), e, a),
            (o.globalAlpha = 1));
        }
        if (
          ("toran" === n &&
            s.toran &&
            (o.drawImage(s.toran, 0, -150 * (1 - i), e, 156),
            s.mari &&
              ((o.globalAlpha = i),
              o.drawImage(s.mari, 10, 140, 26, 1080),
              o.drawImage(s.mari, 684, 140, 26, 1080),
              (o.globalAlpha = 1))),
          "bold" === n)
        ) {
          (o.save(),
            (o.globalAlpha = i),
            (o.fillStyle = l.c1),
            o.fillRect(0, 0, e, 120 * i),
            o.fillRect(0, t - 120 * i, e, 120),
            (o.fillStyle = l.c2),
            o.beginPath(),
            o.moveTo(0, 120 * i),
            o.lineTo(e, 120 * i),
            o.lineTo(e, 120 * i + 16),
            o.lineTo(0, 120 * i + 16),
            o.fill(),
            o.fillRect(0, 1144, e, 16),
            o.translate(650, 60),
            o.rotate(0.6 * a),
            (o.fillStyle = l.c2));
          for (let e = 0; e < 12; e++)
            (o.rotate(Math.PI / 6), o.fillRect(-4, 18, 8, 26));
          o.restore();
        }
        "classic" === n &&
          ((o.globalAlpha = i),
          (o.strokeStyle = l.c1),
          (o.lineWidth = 22),
          o.strokeRect(11, 11, 698, 1258),
          (o.strokeStyle = l.c2),
          (o.lineWidth = 3),
          o.strokeRect(34, 34, 652, 1212),
          (o.lineWidth = 1.5),
          o.strokeRect(44, 44, 632, 1192),
          (o.globalAlpha = 1));
      })(a),
      u.length && a >= p.textEnd)
    )
      if (a < p.slideEnd) {
        const e = 1 - w(g((a - p.textEnd) / 0.6));
        (e > 0 && (S(a, e), c.forEach((t) => v(t, a, e))), b(a));
      } else {
        const e = w(g((a - p.slideEnd) / 0.8)),
          t = 1 - e;
        (t > 0 &&
          (o.save(),
          (o.globalAlpha = t),
          b(Math.min(a, p.slideEnd - 0.001)),
          o.restore()),
          S(a, e, !0),
          c.forEach((t) => v(t, a, e, !0)));
      }
    else (S(a), c.forEach((e) => v(e, a)));
    A(a);
    const l = f.dur - 0.8;
    a > l &&
      ((o.fillStyle = `rgba(255,255,255,${0.12 * g((a - l) / 0.8)})`),
      o.fillRect(0, 0, e, t));
  }
  function E(e, ctx) {
    const N = ctx || n;
    if (!N) return;
    const i = N.createGain();
    (ctx || (I = i),
      (i.gain.value = 0),
      i.connect(N.destination),
      e && i.connect(e));
    const t = N.currentTime + 0.05,
      a = f.dur,
      o = "calm" === f.mood;
    if (
      (i.gain.linearRampToValueAtTime(o ? 0.35 : 0.5, t + 1),
      i.gain.setValueAtTime(o ? 0.35 : 0.5, t + a - 1.6),
      i.gain.linearRampToValueAtTime(0, t + a),
      d)
    ) {
      const e = N.createBufferSource();
      return (
        (e.buffer = d),
        (e.loop = d.duration - m < a),
        e.loop &&
          ((e.loopStart = Math.min(m, d.duration - 1)),
          (e.loopEnd = d.duration)),
        e.connect(i),
        e.start(t, Math.min(m, Math.max(0, d.duration - 1))),
        e.stop(t + a + 0.1),
        i.gain.cancelScheduledValues(t),
        i.gain.setValueAtTime(0, t),
        i.gain.linearRampToValueAtTime(0.9, t + 0.8),
        i.gain.setValueAtTime(0.9, t + a - 1.8),
        void i.gain.linearRampToValueAtTime(0, t + a)
      );
    }
    const l = 293.66;
    [
      [l / 2, 0.07],
      [0.75 * l, 0.045],
      [l, 0.03],
    ].forEach(([e, o]) => {
      const l = N.createOscillator(),
        r = N.createGain(),
        s = N.createOscillator(),
        c = N.createGain();
      ((l.type = "sine"),
        (l.frequency.value = e),
        (r.gain.value = o),
        (s.frequency.value = 0.25 + 0.2 * Math.random()),
        (c.gain.value = 0.5 * o),
        s.connect(c),
        c.connect(r.gain),
        l.connect(r),
        r.connect(i),
        l.start(t),
        s.start(t),
        l.stop(t + a),
        s.stop(t + a));
    });
    const r = o
        ? [0, 4, 7, 4, 2, 4, 0, -5, 0, 2, 4, 7, 4, 2, 0, 0]
        : [
            0, 4, 7, 9, 12, 9, 7, 4, 7, 9, 12, 14, 12, 9, 7, 9, 12, 16, 14, 12,
            9, 7, 9, 12, 7, 4, 2, 4, 7, 4, 2, 0, 0, 4, 7, 12, 9, 7, 4, 0,
          ],
      s = o ? 0.85 : 0.33;
    for (
      let e = 0, c = t + 0.4;
      c < t + a - 0.6;
      e++, c += s * (e % 8 == 7 ? 1.5 : 1)
    ) {
      const t = r[e % r.length],
        a = l * Math.pow(2, t / 12);
      [
        [a, "sine", 0.16],
        [2 * a, "triangle", 0.035],
      ].forEach(([e, t, a]) => {
        const l = N.createOscillator(),
          r = N.createGain();
        ((l.type = t),
          (l.frequency.value = e),
          r.gain.setValueAtTime(0, c),
          r.gain.linearRampToValueAtTime(a, c + 0.012),
          r.gain.exponentialRampToValueAtTime(8e-4, c + (o ? 2.2 : 1.3)),
          l.connect(r),
          r.connect(i),
          l.start(c),
          l.stop(c + 2.4));
      });
    }
  }
  function P() {
    try {
      I && I.disconnect();
    } catch (e) {}
    I = null;
  }
  function k(e) {
    (cancelAnimationFrame(l), (r = !0));
    const t = performance.now();
    return new Promise((a) => {
      const o = (n) => {
        const i = Math.min(f.dur, (n - t) / 1e3);
        (R(i),
          e && e(i / f.dur),
          i < f.dur && r ? (l = requestAnimationFrame(o)) : ((r = !1), a()));
      };
      l = requestAnimationFrame(o);
    });
  }
  /* ---------- video export ---------- */
  const FPS = 30,
    SR = 48e3;
  const canEncode = () =>
    "undefined" != typeof VideoEncoder &&
    "undefined" != typeof VideoFrame &&
    "undefined" != typeof AudioEncoder &&
    "undefined" != typeof OfflineAudioContext;
  // Yield to the browser without setTimeout (throttled in background tabs).
  const tick = () =>
    new Promise((res) => {
      const ch = new MessageChannel();
      ch.port1.onmessage = () => res();
      ch.port2.postMessage(0);
    });
  async function wakeLock() {
    try {
      return navigator.wakeLock
        ? await navigator.wakeLock.request("screen")
        : null;
    } catch (e) {
      return null;
    }
  }
  let muxerLoad = null;
  function loadMuxer() {
    return window.Mp4Muxer
      ? Promise.resolve(window.Mp4Muxer)
      : (muxerLoad =
          muxerLoad ||
          new Promise((res, rej) => {
            const s = document.createElement("script");
            s.src = "mp4-muxer.min.js";
            s.onload = () => res(window.Mp4Muxer);
            s.onerror = () => {
              muxerLoad = null;
              rej(new Error("mp4-muxer failed to load"));
            };
            document.head.appendChild(s);
          }));
  }
  async function videoConfig() {
    for (const codec of [
      "avc1.4d0028",
      "avc1.42e028",
      "avc1.640028",
      "avc1.42001f",
    ])
      for (const hw of ["no-preference", "prefer-software"]) {
        const c = {
          codec,
          width: e,
          height: t,
          bitrate: 4e6,
          framerate: FPS,
          hardwareAcceleration: hw,
          avc: { format: "avc" },
        };
        try {
          if ((await VideoEncoder.isConfigSupported(c)).supported) return c;
        } catch (e) {}
      }
    return null;
  }
  // AAC first (plays everywhere); Opus if this phone/browser has no AAC
  // encoder (still a normal MP4 with the right duration).
  async function audioConfig() {
    for (const codec of ["mp4a.40.2", "opus"]) {
      const c = { codec, sampleRate: SR, numberOfChannels: 2, bitrate: 128e3 };
      try {
        if ((await AudioEncoder.isConfigSupported(c)).supported) return c;
      } catch (e) {}
    }
    return null;
  }
  async function encodeMp4(music, prog) {
    const [M, vc, ac] = await Promise.all([
      loadMuxer(),
      videoConfig(),
      music ? audioConfig() : null,
    ]);
    if (!vc) throw new Error("H.264 encoding not supported");
    if (music && !ac) throw new Error("audio encoding not supported");
    const dur = f.dur,
      target = new M.ArrayBufferTarget(),
      mux = new M.Muxer({
        target,
        video: { codec: "avc", width: e, height: t, frameRate: FPS },
        audio: ac
          ? {
              codec: "opus" === ac.codec ? "opus" : "aac",
              numberOfChannels: 2,
              sampleRate: SR,
            }
          : void 0,
        fastStart: "in-memory",
        firstTimestampBehavior: "offset",
      });
    let fail = null;
    const onErr = (e) => (fail = fail || e);
    // 1) Music: render the same soundtrack offline, then encode to AAC.
    if (ac) {
      const oc = new OfflineAudioContext(2, Math.round(SR * dur), SR);
      E(null, oc);
      const buf = await oc.startRendering(),
        aenc = new AudioEncoder({
          output: (c, m) => mux.addAudioChunk(c, m),
          error: onErr,
        });
      aenc.configure(ac);
      const L = buf.getChannelData(0),
        Rr = buf.getChannelData(1),
        CH = 4096;
      for (let o = 0; o < buf.length; o += CH) {
        const k = Math.min(CH, buf.length - o),
          d = new Float32Array(2 * k);
        (d.set(L.subarray(o, o + k), 0), d.set(Rr.subarray(o, o + k), k));
        const ad = new AudioData({
          format: "f32-planar",
          sampleRate: SR,
          numberOfFrames: k,
          numberOfChannels: 2,
          timestamp: Math.round((1e6 * o) / SR),
          data: d,
        });
        (aenc.encode(ad), ad.close());
      }
      (await aenc.flush(), aenc.close());
      if (fail) throw fail;
    }
    // 2) Picture: draw every frame at its exact time (not real-time),
    //    so nothing is dropped even on slow phones.
    const venc = new VideoEncoder({
      output: (c, m) => mux.addVideoChunk(c, m),
      error: onErr,
    });
    venc.configure(vc);
    const N = Math.round(dur * FPS),
      fd = Math.round(1e6 / FPS);
    r = !0;
    for (let k = 0; k < N; k++) {
      if (!r) throw (venc.close(), new Error("cancelled"));
      if (fail) throw fail;
      R(k / FPS);
      const vf = new VideoFrame(a, { timestamp: k * fd, duration: fd });
      (venc.encode(vf, { keyFrame: k % (2 * FPS) == 0 }), vf.close());
      for (; venc.encodeQueueSize > 6;) await tick();
      k % 3 == 0 && (prog && prog((k / N) * 0.97), await tick());
    }
    (await venc.flush(), venc.close(), (r = !1));
    if (fail) throw fail;
    mux.finalize();
    prog && prog(1);
    return new Blob([target.buffer], { type: "video/mp4" });
  }
  // Fallback for browsers without WebCodecs: real-time MediaRecorder.
  async function recordRealtime(e, t) {
    const o = a.captureStream(30);
    let l = null;
    e &&
      n &&
      ((l = n.createMediaStreamDestination()),
      l.stream.getAudioTracks().forEach((e) => o.addTrack(e)));
    const i =
        [
          "video/mp4;codecs=avc1.42E01E,mp4a.40.2",
          "video/mp4;codecs=avc1",
          "video/mp4",
          "video/webm;codecs=vp9,opus",
          "video/webm;codecs=vp8,opus",
          "video/webm",
        ].find((e) => MediaRecorder.isTypeSupported(e)) || "",
      rec = new MediaRecorder(o, { mimeType: i, videoBitsPerSecond: 5e6 }),
      s = [];
    rec.ondataavailable = (e) => e.data.size && s.push(e.data);
    const c = new Promise((e) => (rec.onstop = e));
    (P(), R(0), rec.start(1e3), e && E(l), await k(t));
    (await new Promise((e) => setTimeout(e, 300)),
      rec.stop(),
      await c,
      P(),
      o.getTracks().forEach((e) => e.stop()));
    const ty = (rec.mimeType || i || "video/webm").split(";")[0];
    let blob = new Blob(s, { type: ty });
    if (ty.includes("webm"))
      try {
        blob = await fixWebmDuration(blob, 1e3 * f.dur);
      } catch (e) {}
    return blob;
  }
  // Chrome's WebM has no Duration, so players and WhatsApp see a
  // 0 / few-second clip. Insert Segment > Info > Duration (ms).
  async function fixWebmDuration(blob, ms) {
    const b = new Uint8Array(await blob.arrayBuffer()),
      vlen = (x) => {
        let n = 1;
        for (let m = 128; n <= 8 && !(x & m); m >>= 1) n++;
        return n;
      },
      find = (id, from, to) => {
        for (let p = from; p < to - id.length; p++) {
          let ok = !0;
          for (let j = 0; j < id.length; j++)
            if (b[p + j] !== id[j]) {
              ok = !1;
              break;
            }
          if (ok) return p;
        }
        return -1;
      },
      info = find([21, 73, 169, 102], 0, Math.min(b.length, 4096));
    if (info < 0) return blob;
    const sp = info + 4,
      w = vlen(b[sp]);
    let size = b[sp] & (255 >> w);
    for (let j = 1; j < w; j++) size = 256 * size + b[sp + j];
    const body = sp + w,
      end = body + size;
    if (find([68, 137], body, end) >= 0) return blob;
    const add = new Uint8Array(11),
      dv = new DataView(add.buffer);
    (add.set([68, 137, 136]), dv.setFloat64(3, ms));
    const ns = size + 11;
    if (ns >= Math.pow(2, 7 * w) - 1) return blob;
    const head = b.slice(0, end);
    let v = ns;
    for (let j = w - 1; j >= 0; j--)
      ((head[sp + j] = 255 & v), (v = Math.floor(v / 256)));
    head[sp] |= 128 >> (w - 1);
    return new Blob([head, add, b.slice(end)], { type: blob.type });
  }
  return {
    supported: () =>
      canEncode() ||
      !(!window.MediaRecorder || !HTMLCanvasElement.prototype.captureStream),
    initAudio() {
      try {
        ((n && "closed" !== n.state) ||
          (n = new (window.AudioContext || window.webkitAudioContext)()),
          n.resume());
      } catch (e) {
        n = null;
      }
    },
    async open(l, n) {
      ((a = l),
        (o = l.getContext("2d")),
        (o.fillStyle = "#fff"),
        o.fillRect(0, 0, e, t),
        await y(n),
        R(0));
    },
    async preview(e, t) {
      (P(), e && E(), await k(t), P());
    },
    async record(e, t) {
      // Make the video file. Preferred path: WebCodecs + MP4 muxer, which
      // writes a normal (non-fragmented) H.264/AAC MP4 with the full
      // duration in its header. WhatsApp, Instagram and gallery apps
      // read the whole clip. MediaRecorder output (fragmented MP4 / WebM
      // with no duration) got cut to the first ~3 seconds when shared.
      const wl = await wakeLock();
      try {
        if (canEncode()) {
          try {
            return await encodeMp4(e, t);
          } catch (err) {
            if (err && "cancelled" === err.message) throw err;
            console.warn("WebCodecs video failed, using MediaRecorder", err);
          }
        }
        return await recordRealtime(e, t);
      } finally {
        try {
          wl && wl.release();
        } catch (e) {}
      }
    },
    get fast() {
      return canEncode();
    },
    stop() {
      ((r = !1), cancelAnimationFrame(l), P());
    },
    async setSong(e) {
      (n && "closed" !== n.state) ||
        (n = new (window.AudioContext || window.webkitAudioContext)());
      const t = await e.arrayBuffer();
      ((d = await n.decodeAudioData(t)),
        (h = e.name.replace(/\.[^.]+$/, "").slice(0, 28)),
        (m = 0));
    },
    clearSong() {
      ((d = null), (h = ""), (m = 0));
    },
    get songName() {
      return h;
    },
    get songOffset() {
      return m;
    },
    set songOffset(e) {
      m = e;
    },
    get duration() {
      return f ? f.dur : 0;
    },
  };
})();
