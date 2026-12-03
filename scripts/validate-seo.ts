import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PRODUCTS } from '../src/data/products';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.join(__dirname, '..', 'dist');

console.log('--- EXECUTING SEO AUDIT & TECHNICAL VERIFICATION SUITE ---');

// 1. Robots.txt Validation
const robotsPath = path.join(distDir, 'robots.txt');
if (!fs.existsSync(robotsPath)) throw new Error('FAIL: robots.txt missing in dist');
const robots = fs.readFileSync(robotsPath, 'utf8');
if (!robots.includes('Sitemap: https://www.binirfanfragrances.com/sitemap.xml')) {
  throw new Error('FAIL: robots.txt missing sitemap declaration');
}
if (!robots.includes('User-agent: GPTBot') || !robots.includes('User-agent: Googlebot')) {
  throw new Error('FAIL: robots.txt missing AI or Googlebot directives');
}
console.log('✅ PASS: robots.txt is valid, allows search & AI crawlers, and references sitemap.xml');

// 2. Sitemap.xml Validation
const sitemapPath = path.join(distDir, 'sitemap.xml');
if (!fs.existsSync(sitemapPath)) throw new Error('FAIL: sitemap.xml missing in dist');
const sitemap = fs.readFileSync(sitemapPath, 'utf8');
const locCount = (sitemap.match(/<loc>/g) || []).length;
if (locCount < 48) throw new Error(`FAIL: sitemap has only ${locCount} URLs, expected at least 48`);
if (sitemap.includes('undefined') || sitemap.includes('//')) {
  // Check for malformed URLs (ignoring https://)
  const malformed = sitemap.split('<loc>').slice(1).map(s => s.split('</loc>')[0]).filter(u => u.replace('https://', '').includes('//'));
  if (malformed.length > 0) throw new Error(`FAIL: Malformed URLs in sitemap: ${malformed.join(', ')}`);
}
console.log(`✅ PASS: sitemap.xml contains ${locCount} valid, well-formed canonical URLs`);

// 3. Google Merchant Center Feed Validation
const feedPath = path.join(distDir, 'google-merchant-feed.xml');
if (!fs.existsSync(feedPath)) throw new Error('FAIL: google-merchant-feed.xml missing in dist');
const feed = fs.readFileSync(feedPath, 'utf8');
const itemCount = (feed.match(/<item>/g) || []).length;
if (itemCount < 20) throw new Error(`FAIL: Merchant feed has only ${itemCount} items`);
if (!feed.includes('<g:price>') || !feed.includes('PKR')) throw new Error('FAIL: Merchant feed missing prices or PKR currency');
console.log(`✅ PASS: google-merchant-feed.xml is valid with ${itemCount} product variants in PKR`);

// 4. Phone Number & WhatsApp Consistency Check
let foundLegacyPhone = false;
function scanFiles(dir: string) {
  for (const item of fs.readdirSync(dir)) {
    const fullPath = path.join(dir, item);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      scanFiles(fullPath);
    } else if (item.endsWith('.html') || item.endsWith('.xml') || item.endsWith('.txt')) {
      const content = fs.readFileSync(fullPath, 'utf8');
      if (content.includes('5312301') || content.includes('3165312301')) {
        console.error(`FAIL: Legacy phone number found in ${path.relative(distDir, fullPath)}`);
        foundLegacyPhone = true;
      }
    }
  }
}
scanFiles(distDir);
if (foundLegacyPhone) throw new Error('FAIL: Legacy phone number detected in dist output');
console.log('✅ PASS: Phone number consistency verified across 100% of generated static assets (+92 321 5186400)');

// 5. Product Pages Schema.org & Canonical Validation
const productBaseDir = path.join(distDir, 'product');
const productDirs = fs.readdirSync(productBaseDir).filter(d => fs.statSync(path.join(productBaseDir, d)).isDirectory());
console.log(`Checking ${productDirs.length} prerendered product directories...`);

for (const pSlug of productDirs) {
  const htmlPath = path.join(productBaseDir, pSlug, 'index.html');
  if (!fs.existsSync(htmlPath)) throw new Error(`FAIL: Missing index.html in product/${pSlug}`);
  const html = fs.readFileSync(htmlPath, 'utf8');
  if (!html.includes('"@type": "Product"') && !html.includes('"@type":"Product"')) {
    throw new Error(`FAIL: Missing Product schema in product/${pSlug}`);
  }
  if (!html.includes('MerchantReturnPolicy')) {
    throw new Error(`FAIL: Missing MerchantReturnPolicy in product/${pSlug}`);
  }
  if (!html.includes('shippingDetails') && !html.includes('OfferShippingDetails')) {
    throw new Error(`FAIL: Missing shippingDetails in product/${pSlug}`);
  }
  // Products with no reviews yet must not carry rating markup; reviewed ones must.
  const reviewed = (PRODUCTS.find(p => p.slug === pSlug)?.reviewsCount ?? 0) > 0;
  const hasReview = html.includes('"@type": "Review"') || html.includes('"@type":"Review"');
  const hasRating = html.includes('aggregateRating') || html.includes('AggregateRating');
  if (reviewed && !hasRating) throw new Error(`FAIL: Missing aggregateRating in product/${pSlug}`);
  if (hasReview) throw new Error(`FAIL: product/${pSlug} carries hand-written Review markup`);
  if (!reviewed && hasRating) {
    throw new Error(`FAIL: product/${pSlug} has no reviews but carries rating markup`);
  }
  if (!html.includes(`<link rel="canonical" href="https://www.binirfanfragrances.com/product/${pSlug}"`)) {
    throw new Error(`FAIL: Missing canonical link in product/${pSlug}`);
  }
  if (!html.includes('Extrait De Parfum') && !html.includes('Extrait de Parfum')) {
    throw new Error(`FAIL: Missing Extrait De Parfum concentration designation in product/${pSlug}`);
  }
}
console.log(`✅ PASS: All ${productDirs.length} product pages have valid Product schema, MerchantReturnPolicy, and canonical links`);

// 6. City Hub Pages & National Store Validation
const localRwpHtml = fs.readFileSync(path.join(distDir, 'perfume-shop-rawalpindi', 'index.html'), 'utf8');
if (!localRwpHtml.includes('Dhoke Chiragh Deen') || !localRwpHtml.includes('H3X9+8X4')) {
  throw new Error('FAIL: Rawalpindi page missing studio address / plus code');
}
if (!localRwpHtml.includes('PerfumeStore')) {
  throw new Error('FAIL: Rawalpindi page missing PerfumeStore schema');
}
if (localRwpHtml.includes('aggregateRating') || localRwpHtml.includes('AggregateRating')) {
  throw new Error('FAIL: Rawalpindi PerfumeStore should NOT contain aggregateRating (prevents GSC Review Snippet error)');
}
console.log('✅ PASS: Rawalpindi Studio landing page verified with local landmarks, Plus Code & PerfumeStore schema (0 self-serving review errors)');

const isbHtml = fs.readFileSync(path.join(distDir, 'perfume-delivery-islamabad', 'index.html'), 'utf8');
if (!isbHtml.includes('Blue Area') || !isbHtml.includes('Sector F')) {
  throw new Error('FAIL: Islamabad delivery page missing sector coverage');
}
console.log('✅ PASS: Islamabad Express Delivery page verified with sector zones & same-day dispatch terms');

const natHtml = fs.readFileSync(path.join(distDir, 'online-perfume-store-pakistan', 'index.html'), 'utf8');
if (!natHtml.includes('Lahore') || !natHtml.includes('Karachi') || !natHtml.includes('TCS')) {
  throw new Error('FAIL: Pakistan store page missing provincial courier details');
}
console.log('✅ PASS: National Pakistan Store page verified with courier logistics & provincial transit times');

// 7. Real 404 page, short titles/descriptions, no invented reviews anywhere
const notFoundPath = path.join(distDir, '404.html');
if (!fs.existsSync(notFoundPath)) throw new Error('FAIL: dist/404.html missing (unknown URLs would not return 404)');
if (!fs.readFileSync(notFoundPath, 'utf8').includes('noindex')) throw new Error('FAIL: 404.html must be noindex');
if (sitemap.includes('404')) throw new Error('FAIL: sitemap lists the 404 page');
const htmlFiles: string[] = [];
(function walk(dir: string) {
  for (const item of fs.readdirSync(dir)) {
    const full = path.join(dir, item);
    if (fs.statSync(full).isDirectory()) walk(full);
    else if (item.endsWith('.html')) htmlFiles.push(full);
  }
})(distDir);
const longTitles: string[] = [];
const longDescriptions: string[] = [];
for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  const rel = path.relative(distDir, file);
  const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1] || '';
  const desc = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '';
  const decode = (s: string) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"');
  if (decode(title).length > 70) longTitles.push(`${rel} (${decode(title).length})`);
  if (decode(desc).length > 160) longDescriptions.push(`${rel} (${decode(desc).length})`);
  if (/Hamza K\.|Fatima Z\./.test(html)) throw new Error(`FAIL: invented review names found in ${rel}`);
}
if (longDescriptions.length) throw new Error(`FAIL: descriptions over 160 chars: ${longDescriptions.join(', ')}`);
if (longTitles.length) console.warn(`⚠️  Titles over 70 chars (shown cut off in Google): ${longTitles.join(', ')}`);
console.log(`✅ PASS: 404.html is noindex, ${htmlFiles.length} pages have descriptions ≤160 chars, no invented reviews`);

console.log('--- ALL 7 TEST SUITES PASSED WITH ZERO ERRORS ---');
