/* Render a reel to MP4 (1080x1920, 30fps).
 *   node render.js 1                -> out/reel1-silent.mp4
 *   node render.js 1 --stills 1,5,9 -> out/reel1-t1.png ... (quick check)
 * Music is mixed in afterwards by build.sh.
 */
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

const reel = process.argv[2] || '1';
const stillsArg = process.argv.indexOf('--stills');
const FPS = 30;
const outDir = path.join(__dirname, 'out');
fs.mkdirSync(outDir, { recursive: true });

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 540, height: 960 }, deviceScaleFactor: 2 });
  await page.goto('file://' + path.join(__dirname, 'reel.html') + '?r=' + reel);
  await page.waitForFunction(() => window.READY === true, null, { timeout: 60000 });
  const duration = await page.evaluate(() => window.DURATION);
  fs.writeFileSync(path.join(outDir, `reel${reel}.json`), JSON.stringify(await page.evaluate(() => ({ duration: window.DURATION, cuts: window.CUTS }))));

  if (stillsArg > 0) {
    for (const t of process.argv[stillsArg + 1].split(',').map(Number)) {
      await page.evaluate(x => window.seek(x), t);
      await page.screenshot({ path: path.join(outDir, `reel${reel}-t${t}.png`), scale: 'css' });
    }
    await browser.close();
    return;
  }

  const out = path.join(outDir, `reel${reel}-silent.mp4`);
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
    '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-preset', 'medium', '-crf', '19', '-movflags', '+faststart', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  const frames = Math.round(duration * FPS);
  for (let i = 0; i < frames; i++) {
    await page.evaluate(x => window.seek(x), i / FPS);
    const buf = await page.screenshot({ type: 'jpeg', quality: 93 });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    if (i % 90 === 0) process.stdout.write(`reel${reel}: ${i}/${frames}\n`);
  }
  ff.stdin.end();
  await new Promise(r => ff.on('close', r));
  await browser.close();
  console.log('wrote', out);
})();
