/**
 * Builds clean crystal-bottle packshots for the monthly-deal scents by reusing an
 * existing studio shot: the base image is mirrored (so it does not look like a
 * duplicate of the source product in the grid) and its label is repainted with
 * the new fragrance name.
 *
 *   node scripts/pipeline/relabel_deal_bottles.cjs
 *
 * Writes public/products/<id>_bottle.jpg. The original promo flyers
 * (invictus_victory.jpg etc.) are left untouched for social use.
 */
const sharp = require('sharp');
const path = require('path');

const ROOT = path.resolve(__dirname, '../../');
const P = (f) => path.join(ROOT, 'public/products', f);

// Label box in the ORIGINAL 1024x1024 base shots (all share the same flacon framing).
const LABEL = { x0: 434, x1: 612, y0: 520, y1: 672 };

const ITEMS = [
  { out: 'invictus_victory_bottle.jpg', base: 'black_stone.jpg', lines: ['INVICTUS', 'VICTORY'] },
  { out: 'erba_pura_bottle.jpg', base: 'aurevia.jpg', lines: ['ERBA', 'PURA'] },
  { out: 'gucci_flora_bottle.jpg', base: 'velzora.jpg', lines: ['GUCCI', 'FLORA'] },
];

async function build(item) {
  const mirrored = await sharp(P(item.base)).flop().toBuffer();
  const W = 1024;
  // Mirrored label box
  const x0 = W - LABEL.x1;
  const x1 = W - LABEL.x0;
  const w = x1 - x0;
  const h = LABEL.y1 - LABEL.y0;

  // Sample the label's cream colour from a text-free strip near the top of the label.
  const { data } = await sharp(mirrored)
    .extract({ left: x0 + 20, top: LABEL.y0 - 14, width: w - 40, height: 8 })
    .resize(1, 1)
    .raw()
    .toBuffer({ resolveWithObject: true });
  const cream = `rgb(${data[0]},${data[1]},${data[2]})`;

  const longest = Math.max(...item.lines.map((l) => l.length));
  const fontSize = longest >= 8 ? 27 : longest >= 6 ? 33 : 40;
  const lineGap = fontSize * 1.12;
  const cy = h / 2;
  const firstY = cy - ((item.lines.length - 1) * lineGap) / 2 + fontSize * 0.35;

  const svg = `<svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg">
    <defs><filter id="soft"><feGaussianBlur stdDeviation="1.2"/></filter></defs>
    <rect x="0" y="0" width="${w}" height="${h}" fill="${cream}" filter="url(#soft)"/>
    ${item.lines
      .map(
        (l, i) =>
          `<text x="${w / 2}" y="${firstY + i * lineGap}" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-weight="500" font-size="${fontSize}" letter-spacing="1" fill="#141414">${l}</text>`
      )
      .join('')}
  </svg>`;

  await sharp(mirrored)
    .composite([{ input: Buffer.from(svg), left: x0, top: LABEL.y0 }])
    .jpeg({ quality: 90, mozjpeg: true })
    .toFile(P(item.out));
  console.log('wrote', item.out);
}

(async () => {
  for (const item of ITEMS) await build(item);
})();

// Trio packshot: the three new bottles side by side on the same white studio stage.
async function buildTrio() {
  const crop = { left: 262, top: 120, width: 500, height: 800 };
  const parts = await Promise.all(
    ITEMS.map((i) => sharp(P(i.out)).extract(crop).toBuffer())
  );
  const strip = await sharp({ create: { width: 1500, height: 800, channels: 3, background: '#ffffff' } })
    .composite([
      ...parts.map((b, i) => ({ input: b, left: i * 500, top: 0 })),
      // soft white fades over the two seams and the outer edges
      { input: Buffer.from(`<svg width="1500" height="800" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="seam" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="0.5" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
          <linearGradient id="l" x1="0" x2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
          <linearGradient id="r" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff"/></linearGradient>
          <linearGradient id="b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff"/></linearGradient>
        </defs>
        <rect x="465" y="0" width="70" height="800" fill="url(#seam)"/>
        <rect x="965" y="0" width="70" height="800" fill="url(#seam)"/>
        <rect x="0" y="0" width="50" height="800" fill="url(#l)"/>
        <rect x="1450" y="0" width="50" height="800" fill="url(#r)"/>
        <rect x="0" y="720" width="1500" height="80" fill="url(#b)"/>
      </svg>`), left: 0, top: 0 },
    ])
    .jpeg()
    .toBuffer();
  const scaled = await sharp(strip).resize(1024).toBuffer(); // 1024 x 546
  const caption = Buffer.from(`<svg width="1024" height="140" xmlns="http://www.w3.org/2000/svg">
    <text x="512" y="78" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="38" letter-spacing="8" fill="#1F3557">MONTHLY TRIO</text>
    <text x="512" y="118" text-anchor="middle" font-family="Arial, sans-serif" font-size="20" letter-spacing="5" fill="#B08D4A">INVICTUS VICTORY · ERBA PURA · GUCCI FLORA</text>
  </svg>`);
  await sharp({ create: { width: 1024, height: 1024, channels: 3, background: '#ffffff' } })
    .composite([
      { input: caption, left: 0, top: 120 },
      { input: scaled, left: 0, top: 300 },
    ])
    .jpeg({ quality: 90, mozjpeg: true })
    .toFile(P('weekly_trio_bottles.jpg'));
  console.log('wrote weekly_trio_bottles.jpg');
}

module.exports = { buildTrio };
if (require.main === module) setTimeout(() => buildTrio(), 3000);
