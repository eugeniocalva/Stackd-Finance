// Renders the site's Open Graph images (1200x630) from og.html: one for the
// studio's home, one for Minimalist, and Finance's for its own pages.
//
// Lives in the app repo because it needs this repo's playwright + sharp, and
// because Cloudflare Pages publishes every file in the site repo — a build
// tool committed there would be served as a stray page.
//
//   node tools/site/make-og.cjs
//
// Writes ../Stackd Site/img/{og,og-studio,og-minimalist}.png. Re-run after a headline change or a new
// hero screenshot (tools/site/screens.cjs regenerates those).
const path = require('path');
const fs = require('fs');
const { chromium } = require('playwright');
const sharp = require('sharp');

const SITE = path.resolve(__dirname, '../../../Stackd Site');
const SCENE = fs.readFileSync(path.join(__dirname, 'og.html'), 'utf8');
const phone = (img, cls = '') => `<div class="phone ${cls}"><img class="${img.startsWith('minimalist/') ? 'navy' : ''}" src="../../../Stackd Site/img/${img}.webp" alt=""></div>`;
const facts = (list) => list.map(f => `<span>${f}</span>`).join('');
const IMAGES = {
  'og-studio': { H1: 'Two apps for the things you keep track of.', SUB: 'Finance, for your money. Minimalist, for your tasks, notes and meetings.', FACTS: facts(['<b>No</b> ads', '<b>No</b> tracking', 'Works offline']), PHONES: phone('home-dark', 'back') + phone('minimalist/agenda-dark', 'front') },
  'og-minimalist': { H1: 'Everything you have to do, in one quiet place.', SUB: 'Stack\'d Minimalist: boards, tasks, notes and meetings.', FACTS: facts(['Works offline', 'No account needed']), PHONES: phone('minimalist/agenda-dark') },
  og: { H1: 'Money tracking that never leaves your phone.', SUB: 'Stack\'d Finance. No accounts, no cloud, no tracking.', FACTS: facts(['<b>0</b> servers', '<b>5</b> languages', '<b>CSV</b> in and out']), PHONES: phone('home-dark') }
};

(async () => {
  if (!fs.existsSync(SITE)) throw new Error(`site repo not found at ${SITE}`);

  const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
  await Promise.all(Object.entries(IMAGES).map(async ([name, slots]) => {
    // Beside og.html, so its relative font and image paths hold.
    const tmp = path.join(__dirname, `.${name}.tmp.html`);
    fs.writeFileSync(tmp, SCENE.replace(/\{\{(\w+)\}\}/g, (m, k) => slots[k]));
    try {
      const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 2 });
      await page.goto('file:///' + tmp.replace(/\\/g, '/'));
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(600);
      const shot = await page.screenshot({ clip: { x: 0, y: 0, width: 1200, height: 630 } });
      // Rendered at 2x and downsampled so the type stays crisp at the final size.
      const out = path.join(SITE, 'img', `${name}.png`);
      await sharp(shot).resize(1200, 630).png({ palette: true, quality: 90, compressionLevel: 9 }).toFile(out);
      console.log(`${name}.png  ${(fs.statSync(out).size / 1024).toFixed(0)} KB`);
    } finally { fs.unlinkSync(tmp); }
  }));
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
