# ShubhCard — Advertising Reels 🎬

Teen ready-to-post vertical reels (1080×1920, 30fps, music ke saath) — Instagram Reels, YouTube Shorts, Facebook Reels, WhatsApp Status sab ke liye.

| File | Topic | Length | Hook |
|---|---|---|---|
| `out/ShubhCard-Reel-1.mp4` | 💍 Marriage Biodata | 28s | "अभी भी Word में बना रहे हो? 😩" |
| `out/ShubhCard-Reel-2.mp4` | 💌 Shaadi Card / Wedding Invite | 27s | "छपवाने में ₹5,000+? रुको! ✋" |
| `out/ShubhCard-Reel-3.mp4` | 🎉 Har mauke ka card (20+ types) | 25s | "हर मौके का कार्ड — एक ही App में!" |

App ke screenshots asli live app (shubhcard.vercel.app) se liye gaye hain. Music code se generate hua hai (tanpura + dholak + Bhupali dhun) — koi copyright claim nahi aayega.

## Dobara banana / badalna

```bash
cd marketing/reels
./build.sh        # teeno reels
./build.sh 2      # sirf reel 2
node render.js 1 --stills 2,10,20   # kuch frames ki PNG, jaldi check karne ke liye
open reel.html?r=1                  # browser mein live preview (loop)
```

- Text / timing: `r1.js`, `r2.js`, `r3.js` (har scene ka start–end second likha hai)
- Rang, font, card style: `reel.html` ka `<style>`
- Screenshots: `assets/` (naya design aaye to yahan image badlo)
- Music tempo/sur: `music.py` (`BPM`, `SA`)

Zaroorat: Node + Playwright (Chromium), Python 3 + numpy, ffmpeg.

---

## Posting guide (mentor notes) 📈

**1. Hook pehle 1.5 second mein hai — usse mat kaato.** Reels ka 70% game pehla second hai. Isliye har reel ek "dard" (pain point) se shuru hoti hai: Word mein biodata, ₹5000 printing.

**2. Kab post karein:** shaam 7–10 baje (family time) aur Sunday subah. Shaadi season (Nov–Feb, Apr–May) mein Reel 1 & 2 sabse zyada chalenge. Festival se 5–7 din pehle Reel 3.

**3. Ek saath teeno mat daalo.** 2–3 din ke gap se: Reel 1 → Reel 2 → Reel 3. Jo sabse achha chale, usi ko ₹200–500 ka boost do (Instagram "Boost post" → audience: India, 22–55, interest: Wedding / Marriage).

**4. Trending audio tip:** Instagram pe trending gaana lagana ho to app mein reel upload karke uska music volume 0 karke trending audio add kar sakte ho. Hamara apna music copyright-free hai, YouTube Shorts pe yahi rakho.

**5. "Link in Bio" set karo:** profile bio mein `shubhcard.vercel.app` zaroor daalo — reel ka last frame wahi bolta hai.

### Ready captions (copy–paste)

**Reel 1 — Biodata**
```
Shaadi ka Biodata ab 2 minute mein! 💍
Word file ka jhanjhat khatam ✅
✨ 7 premium designs  ✨ Hindi + 5 bhashayein
✨ PDF + WhatsApp share  ✨ Photo & Kundli details
👉 Free mein banao: shubhcard.vercel.app (Link in Bio)

#biodata #marriagebiodata #shaadi #rishta #biodataformarriage #hindibiodata #shubhcard #wedding #indianwedding #arrangedmarriage
```

**Reel 2 — Shaadi Card**
```
Shaadi card chhapwane mein ₹5000? Ruko! ✋
Digital Shaadi Card banao minto mein 💌
🎬 Animated video invite  🎊 Haldi, Mehndi, Sangeet cards
🎨 8+ designs, apni pasand ka rang
👉 shubhcard.vercel.app (Link in Bio)

#weddinginvitation #shaadicard #digitalinvite #weddingcard #evite #indianwedding #haldi #mehndi #sangeet #shubhcard
```

**Reel 3 — Har mauke ka card**
```
Har mauke ka card — ek hi App mein! 🎉
Birthday 🎂 Griha Pravesh 🏠 Naamkaran 👶 Diwali 🪔
Kundli Milan 🔮 Resume 📄 Visiting Card 💼
Dukaan ke liye Offer Poster & WhatsApp Status bhi 🏪
👉 Free: shubhcard.vercel.app

#greetingcard #invitationcard #festivalcard #grihapravesh #birthdaycard #kundlimilan #smallbusiness #whatsappstatus #shubhcard #madeinindia
```
