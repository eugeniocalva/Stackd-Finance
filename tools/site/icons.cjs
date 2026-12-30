// Draws the studio's own icon (the three layers, white on black) and copies
// Minimalist's app icon, for the site.
//
//   node tools/site/icons.cjs "<path to Stackd Minimalist>"
//
// Writes ../Stackd Site/img/{studio-512.webp,studio.png,minimalist/icon.svg}.
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');
const { SITE } = require('./layout.cjs');

// The layers of tools/site/layout.cjs MARK, centred at 58% of the tile, as in
// both apps' icons. No rounded corners: the phone and the browser round them.
const S = 512, W = 26, k = (S * 0.58) / W;
const studio = `<svg xmlns="http://www.w3.org/2000/svg" width="${S}" height="${S}"><rect width="${S}" height="${S}" fill="#000"/><g transform="translate(${S / 2 - 17 * k} ${S / 2 - 17.5 * k}) scale(${k})" fill="#fff"><polygon points="17,6 28,12 17,18 6,12"/><path d="M6 17 L11 14.5 L17 18 L23 14.5 L28 17 L17 23 Z"/><path d="M4 22 L10 19 L17 23 L24 19 L30 22 L17 29 Z"/></g></svg>`;

(async () => {
  await sharp(Buffer.from(studio)).webp({ lossless: true }).toFile(path.join(SITE, 'img/studio-512.webp'));
  await sharp(Buffer.from(studio)).resize(180).png().toFile(path.join(SITE, 'img/studio.png'));
  const app = process.argv[2];
  if (app) {
    const { tileSVG, BRAND_RED } = await import('file:///' + path.join(app, 'src/brandmark.js').replace(/\\/g, '/').replace(/ /g, '%20'));
    fs.mkdirSync(path.join(SITE, 'img/minimalist'), { recursive: true });
    fs.writeFileSync(path.join(SITE, 'img/minimalist/icon.svg'), tileSVG({ size: 128, bg: BRAND_RED, ink: '#ffffff' }));
  }
  console.log('icons written');
})();
