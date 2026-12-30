// Captures the Stack'd Minimalist screens the site shows, from the real app
// with its own sample content.
//
//   node tools/site/minimalist-screens.cjs "<path to Stackd Minimalist>"
//
// Writes ../Stackd Site/img/minimalist/*.webp. One set for every language:
// the app is in English only. Phone shots are 390×844 @2x like the Finance
// ones, the wide shot is the web app in a 1240×775 window.
//
// The app is served from its folder by the small server below, because its
// modules do not load from file://. Nothing leaves the computer: requests to
// any other address are refused.
const fs = require('fs');
const http = require('http');
const path = require('path');
const { chromium } = require('playwright');
const sharp = require('sharp');
const { SITE } = require('./layout.cjs');

const APP = process.argv[2];
if (!APP || !fs.existsSync(path.join(APP, 'src/store.js'))) {
  console.error('usage: node tools/site/minimalist-screens.cjs "<path to Stackd Minimalist>"');
  process.exit(1);
}
const OUT = path.join(SITE, 'img/minimalist');
const PORT = 8139;
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json' };

const server = http.createServer((req, res) => {
  const rel = path.normalize(decodeURIComponent(req.url.split('?')[0])).replace(/^[\\/]+/, '') || 'index.html';
  const file = path.join(APP, rel);
  if (!file.startsWith(path.resolve(APP)) || !fs.existsSync(file) || !fs.statSync(file).isFile()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
});

const openBoard = () => import('/src/store.js').then((st) => {
  const board = st.activeLists()[0];
  st.UI.listId = board.id; st.S.currentListId = board.id; st.UI.screen = 'board'; st.rerender();
});

(async () => {
  await new Promise((ok) => server.listen(PORT, '127.0.0.1', ok));
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
  const save = async (p, name) => {
    await p.waitForTimeout(400);
    await sharp(await p.screenshot()).webp({ quality: 82 }).toFile(path.join(OUT, `${name}.webp`));
    console.log(`  ${name}.webp`);
  };
  const open = async (scheme, phone) => {
    const ctx = await browser.newContext({
      viewport: phone ? { width: 390, height: 844 } : { width: 1240, height: 775 },
      deviceScaleFactor: 2, isMobile: phone, hasTouch: phone, colorScheme: scheme, locale: 'en-GB', serviceWorkers: 'block'
    });
    const p = await ctx.newPage();
    await p.route((u) => u.origin !== `http://localhost:${PORT}`, (r) => r.abort());
    await p.goto(`http://localhost:${PORT}/`, { waitUntil: 'domcontentloaded' });
    await p.getByRole('button', { name: 'Get started' }).click();
    await p.waitForTimeout(500);
    return p;
  };
  await Promise.all(['dark', 'light'].map(async (scheme) => {
    const phone = await open(scheme, true);
    await save(phone, `agenda-${scheme}`);
    if (scheme === 'dark') {
      await phone.evaluate(openBoard);
      await save(phone, 'board-dark');
      await phone.evaluate(() => import('/src/ui/voice.js').then((v) => v.openVoice()));
      const field = phone.getByRole('textbox').last();
      await field.fill('Add call the dentist to Personal for Friday at 3 pm, high priority');
      await field.press('Enter');
      await save(phone, 'voice-dark');
    }
    const wide = await open(scheme, false);
    await wide.evaluate(openBoard);
    await wide.getByText('Kanban', { exact: true }).first().click();
    await save(wide, `desk-${scheme}`);
  }));
  await browser.close();
  server.close();
})().catch((e) => { console.error(e); process.exit(1); });
