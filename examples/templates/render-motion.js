// Renders an RTPM motion template to MP4, frame by frame.
// Needs Node, Playwright (npm i playwright; npx playwright install chromium) and ffmpeg.
// Usage: node render-motion.js "T8 Motion item to approval 4x5.html" out.mp4 [seconds] [fps]
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs'), { execSync } = require('child_process');
(async () => {
  const [,, input, out = 'out.mp4', secs = '18', fps = '30'] = process.argv;
  const dir = fs.mkdtempSync('frames-');
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  await p.goto('file://' + path.resolve(input) + '?t=0'); await p.waitForTimeout(800);
  const n = Math.round(+secs * +fps);
  for (let i = 0; i < n; i++) {
    await p.evaluate(t => window.render(t), i / +fps);
    await p.screenshot({ path: `${dir}/f${String(i).padStart(5, '0')}.png` });
  }
  await b.close();
  execSync(`ffmpeg -y -framerate ${fps} -i ${dir}/f%05d.png -c:v libx264 -pix_fmt yuv420p -crf 18 "${out}"`, { stdio: 'inherit' });
  fs.rmSync(dir, { recursive: true });
})();
