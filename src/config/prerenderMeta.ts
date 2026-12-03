import { PRODUCTS } from '../data/products';
import { GUIDES } from '../data/guides';
import { CATEGORIES } from '../data/categories';
import {
  DEFAULT_SEO,
  getProductSchema,
  getStoreSchema,
  getBreadcrumbSchema,
  formatTitle,
  productPageTitle,
  productMetaDescription
} from './seo';
import { getArticleSchema } from './guideSchema';

export const SITE_URL = 'https://www.binirfanfragrances.com';

export type PrerenderPage = {
  /** Path without leading slash; empty string = homepage */
  path: string;
  title: string;
  description: string;
  keywords?: string;
  robots?: string;
  ogType?: 'website' | 'product' | 'article';
  image?: string;
  schema?: Record<string, unknown> | Array<Record<string, unknown>>;
  bodyHtml: string;
};

const escapeHtml = (value: string): string =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

export const formatPageTitle = formatTitle;

/** Path written as dist/404.html (served by Vercel with a 404 status). */
export const NOT_FOUND_PATH = '404.html';

const shell = (heading: string, subheading: string, mainHtml: string): string => `
      <header style="padding: 24px; text-align: center; border-bottom: 1px solid #e2e8f0; background: #ffffff;">
        <p style="margin: 0 0 8px;"><a href="/" style="color: #132742; font-weight: 600;">Bin Irfan Fragrances</a></p>
        <h1 style="font-size: 26px; margin: 0; color: #132742;">${escapeHtml(heading)}</h1>
        <p style="color: #64748b; font-size: 14px; margin-top: 8px;">${escapeHtml(subheading)}</p>
      </header>
      <main style="max-width: 900px; margin: 32px auto; padding: 0 16px; font-family: sans-serif; line-height: 1.6; color: #0f172a;">
        ${mainHtml}
        <nav style="display: flex; gap: 16px; flex-wrap: wrap; margin-top: 32px; padding-top: 16px; border-top: 1px solid #e2e8f0; font-size: 14px;">
          <a href="/">Home</a>
          <a href="/shop">Shop</a>
          <a href="/mens-perfumes">Men's Perfumes</a>
          <a href="/womens-perfumes">Women's Perfumes</a>
          <a href="/oud-perfumes">Oud Perfumes</a>
          <a href="/extrait-de-parfum">Extrait De Parfum</a>
          <a href="/perfume-shop-rawalpindi">Rawalpindi Studio</a>
          <a href="/perfume-delivery-islamabad">Islamabad Delivery</a>
          <a href="/online-perfume-store-pakistan">Pakistan Store</a>
          <a href="/guides">Guides</a>
          <a href="/contact">Contact</a>
          <a href="/faq">FAQ</a>
        </nav>
      </main>`;

const FAQ_ITEMS = [
  {
    q: 'What is the concentration of Bin Irfan Fragrances?',
    a: 'All Bin Irfan fragrances are Extrait de Parfum at approximately 35% pure perfume oil concentration.'
  },
  {
    q: 'Do you offer Cash on Delivery (COD)?',
    a: 'No. Orders require 100% advance payment via Bank Transfer, EasyPaisa, JazzCash, or Raast.'
  },
  {
    q: 'Is same-day delivery available in Rawalpindi and Islamabad?',
    a: 'Yes, for orders confirmed before 5:00 PM via local express rider.'
  }
];

export const getFaqSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ_ITEMS.map(item => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.a
    }
  }))
});

export function getPrerenderPages(siteUrl = SITE_URL): PrerenderPage[] {
  const pages: PrerenderPage[] = [];

  const productListHtml = PRODUCTS.map(p => {
    const minPrice = Math.min(...p.variants.map(v => v.pricePKR));
    return `<li><a href="/product/${p.slug}"><strong>${escapeHtml(p.name)}</strong></a> — ${escapeHtml(
      p.shortDescription
    )} From Rs. ${minPrice.toLocaleString('en-PK')} PKR.</li>`;
  }).join('\n            ');

  // Homepage
  pages.push({
    path: '',
    title: DEFAULT_SEO.title,
    description: DEFAULT_SEO.description,
    keywords: DEFAULT_SEO.keywords,
    ogType: 'website',
    image: DEFAULT_SEO.defaultImage,
    schema: getStoreSchema(siteUrl),
    bodyHtml: shell(
      'Luxury Extrait De Parfum in Rawalpindi',
      'Handcrafted 35% concentration — same-day delivery Rawalpindi & Islamabad',
      `<section>
          <p>Bin Irfan Fragrances is an artisanal Pakistani fragrance house in Dhoke Chiragh Deen, Rawalpindi. Browse our complete catalogue of 35% Extrait De Parfum flacons and gift sets with nationwide delivery on advance payment.</p>
          <h2>Featured perfumes</h2>
          <ul>${productListHtml}</ul>
        </section>`
    )
  });

  // Shop Page
  pages.push({
    path: 'shop',
    title: 'Shop All Luxury Fragrances & Extrait De Parfum',
    description:
      'Browse the complete Bin Irfan Fragrances collection. Handcrafted 35% Extrait de Parfum with same-day delivery in Rawalpindi & Islamabad.',
    keywords:
      'shop perfumes online Pakistan, Bin Irfan Fragrances collection, buy Extrait de parfum Rawalpindi, fragrance catalogue Pakistan',
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'All Bin Irfan Fragrances',
        url: `${siteUrl}/shop`,
        numberOfItems: PRODUCTS.length,
        itemListElement: PRODUCTS.map((p, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: p.name,
          url: `${siteUrl}/product/${p.slug}`
        }))
      },
      getBreadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Shop', path: '/shop' }], siteUrl)
    ],
    bodyHtml: shell(
      'Shop all fragrances',
      'Complete 35% Extrait De Parfum catalogue',
      `<section>
          <p>Filter by gender, fragrance family, oud, or gift bundles. Every flacon is blended for long wear in warm climates.</p>
          <h2>All products</h2>
          <ul>${productListHtml}</ul>
        </section>`
    )
  });

  // Product Detail Pages
  for (const product of PRODUCTS) {
    const imageUrl = product.image;
    pages.push({
      path: `product/${product.slug}`,
      title: productPageTitle(product),
      description: productMetaDescription(product),
      keywords: `${product.name}, buy ${product.name} Pakistan, ${product.fragranceFamily}, perfume Rawalpindi`,
      ogType: 'product',
      image: imageUrl,
      schema: [
        getProductSchema(product, siteUrl),
        getBreadcrumbSchema(
          [
            { name: 'Home', path: '/' },
            { name: 'Shop', path: '/shop' },
            { name: product.name, path: `/product/${product.slug}` }
          ],
          siteUrl
        )
      ],
      bodyHtml: shell(
        product.name,
        product.tagline,
        `<nav aria-label="Breadcrumb" style="font-size: 13px; margin-bottom: 16px;"><a href="/">Home</a> › <a href="/shop">Shop</a> › ${escapeHtml(product.name)}</nav>
          <section>
            <p>${escapeHtml(product.description)}</p>
            <p><img src="${escapeHtml(product.image)}" alt="${escapeHtml(
              product.name
            )} Extrait De Parfum by Bin Irfan Fragrances" width="480" height="480" loading="lazy" /></p>
            <h2>Sizes and prices</h2>
            <ul>${product.variants
              .map(
                v =>
                  `<li>${escapeHtml(v.size)}: <strong>Rs. ${v.pricePKR.toLocaleString('en-PK')}</strong>${
                    v.compareAtPKR ? ` <s>Rs. ${v.compareAtPKR.toLocaleString('en-PK')}</s>` : ''
                  }</li>`
              )
              .join('')}</ul>
            <h2>Scent notes</h2>
            <ul>
              ${product.topNotes.length ? `<li><strong>Top:</strong> ${escapeHtml(product.topNotes.join(', '))}</li>` : ''}
              ${product.heartNotes.length ? `<li><strong>Heart:</strong> ${escapeHtml(product.heartNotes.join(', '))}</li>` : ''}
              ${product.baseNotes.length ? `<li><strong>Base:</strong> ${escapeHtml(product.baseNotes.join(', '))}</li>` : ''}
            </ul>
            <h2>How it wears</h2>
            <ul>
              <li><strong>Fragrance family:</strong> ${escapeHtml(product.fragranceFamily)}</li>
              <li><strong>Character:</strong> ${escapeHtml(product.scentCharacter)}</li>
              <li><strong>Longevity:</strong> ${escapeHtml(product.longevity)}</li>
              <li><strong>Projection:</strong> ${escapeHtml(product.projection)}</li>
              ${product.bestFor.length ? `<li><strong>Best for:</strong> ${escapeHtml(product.bestFor.join(', '))}</li>` : ''}
            </ul>
            ${product.impressionNote ? `<p><em>${escapeHtml(product.impressionNote)}</em></p>` : ''}
            <p>Handcrafted 35% Extrait De Parfum. Same-day delivery in Rawalpindi &amp; Islamabad, 1–3 day courier across Pakistan. Free shipping from Rs. 5,000. Order on WhatsApp +92 321 5186400.</p>
            <p><a href="/shop">← Back to shop</a></p>
          </section>`
      )
    });
  }

  // 10 Search-Optimized Category Landing Pages
  for (const category of CATEGORIES) {
    const categoryProducts = PRODUCTS.filter(category.filterFn);
    const catProductListHtml = categoryProducts.map(p => {
      const minPrice = Math.min(...p.variants.map(v => v.pricePKR));
      return `<li><a href="/product/${p.slug}"><strong>${escapeHtml(p.name)}</strong></a> — ${escapeHtml(p.shortDescription)} <strong>Rs. ${minPrice.toLocaleString('en-PK')} PKR</strong></li>`;
    }).join('\n              ');

    const catFaqHtml = category.faqs.map(f => `<dt><strong>${escapeHtml(f.question)}</strong></dt><dd>${escapeHtml(f.answer)}</dd>`).join('\n              ');

    const itemListSchema = {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: category.name,
      description: category.metaDescription,
      url: `${siteUrl}/${category.slug}`,
      numberOfItems: categoryProducts.length,
      itemListElement: categoryProducts.map((p, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: `${p.name} — 35% Extrait De Parfum`,
        url: `${siteUrl}/product/${p.slug}`
      }))
    };

    const faqSchema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: category.faqs.map(f => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.answer
        }
      }))
    };

    pages.push({
      path: category.slug,
      title: category.metaTitle,
      description: category.metaDescription,
      keywords: category.keywords,
      ogType: 'website',
      schema: [
        itemListSchema,
        faqSchema,
        getBreadcrumbSchema([{ name: 'Home', path: '/' }, { name: category.name, path: `/${category.slug}` }], siteUrl)
      ],
      bodyHtml: shell(
        category.h1,
        category.tagline,
        `<section>
            ${category.introParagraphs.map(p => `<p>${escapeHtml(p)}</p>`).join('')}
            <h2>Available ${escapeHtml(category.name)}</h2>
            <ul>${catProductListHtml}</ul>
            <h2>${escapeHtml(category.buyingGuideHeading)}</h2>
            ${category.buyingGuideParagraphs.map(p => `<p>${escapeHtml(p)}</p>`).join('')}
            <h2>Frequently Asked Questions</h2>
            <dl>${catFaqHtml}</dl>
          </section>`
      )
    });
  }

  type StaticPageMeta = Omit<PrerenderPage, 'bodyHtml'> & {
    heading: string;
    intro: string;
    extra?: string;
  };

  const staticPages: StaticPageMeta[] = [
    {
      path: 'collections',
      title: 'Curated Fragrance Collections',
      description:
        'Explore curated Bin Irfan collections: Oud, Signature, Luxury Extrait, and Fresh aquatic lines.',
      heading: 'Curated collections',
      intro: 'Shop by olfactory theme — oud, fresh citrus, oriental amber, and luxury bundles.'
    },
    {
      path: 'perfume-shop-rawalpindi',
      title: 'Best Perfume Shop in Rawalpindi | 35% Extrait De Parfum | Bin Irfan Fragrances',
      description:
        'Looking for the best perfume shops in Rawalpindi? Bin Irfan Fragrances in Dhoke Chiragh Deen (H3X9+8X4) crafts luxury 35% Extrait De Parfum with long-lasting sillage and same-day delivery across Rawalpindi & Islamabad.',
      keywords:
        'best perfume shops in rawalpindi, best perfume shop in rawalpindi, best perfumes in rawalpindi, perfume shop in rawalpindi, perfume stores rawalpindi saddar, buy perfumes rawalpindi, dhoke chiragh deen perfume, Bin Irfan Fragrances rawalpindi',
      schema: getStoreSchema(siteUrl),
      heading: 'Best Perfume Shop in Rawalpindi | Luxury 35% Extrait Atelier',
      intro:
        'Official studio: H3X9+8X4, Dhoke Chiragh Deen, Rawalpindi 46000. WhatsApp orders +92 321 5186400. Express same-day delivery across Rawalpindi & Islamabad on 100% advance payment.',
      extra: `<section>
        <h2>Artisanal Fragrance Atelier in Dhoke Chiragh Deen</h2>
        <p>Bin Irfan Fragrances operates an artisanal fragrance studio at Plus Code H3X9+8X4, Dhoke Chiragh Deen, Rawalpindi 46000. Located minutes from Murree Road, Saddar Cantt, and Old Airport Road, we compound 35% Extrait De Parfum with enduring sillage.</p>
        <p>Studio visits and fragrance consultations are available by appointment via WhatsApp (+92 321 5186400). Express rider dispatch serves Saddar, Bahria Town Phase 1–8, DHA Phase 1–2, Satellite Town, Chaklala Scheme 3, and Westridge.</p>
      </section>`
    },
    {
      path: 'perfume-delivery-islamabad',
      title: 'Same-Day Perfume Delivery in Islamabad | 35% Extrait — Bin Irfan Fragrances',
      description:
        'Order handcrafted 35% Extrait de Parfum with same-day express rider delivery across Islamabad (Sectors F, G, H, I, Blue Area, Bahria, DHA). Dispatched from our Dhoke Chiragh Deen studio.',
      keywords:
        'perfume delivery Islamabad, buy perfume online Islamabad, best perfume shop Islamabad, luxury perfumes Islamabad, same day fragrance delivery Islamabad, mens perfume Islamabad',
      heading: 'Same-Day Perfume Delivery in Islamabad | Express Twin-Cities Rider',
      intro:
        'Dispatched directly from our Dhoke Chiragh Deen studio to all Islamabad sectors. Same-day delivery for orders verified before 5:00 PM on 100% advance payment.',
      extra: `<section>
        <h2>Islamabad Same-Day Express Delivery Coverage</h2>
        <p>Bin Irfan Fragrances provides dedicated evening rider delivery across Islamabad directly from our Dhoke Chiragh Deen atelier in Rawalpindi.</p>
        <ul>
          <li><strong>Zone 1 — Core Sectors:</strong> Sector F (F-6, F-7, F-8, F-10, F-11), Sector G (G-6, G-7, G-8, G-9, G-10, G-11), Blue Area, E-7.</li>
          <li><strong>Zone 2 — Institutional & Commercial:</strong> Sector H (H-8, H-9, H-12 NUST), Sector I (I-8 Markaz, I-9, I-10).</li>
          <li><strong>Zone 3 — Southern Islamabad:</strong> DHA Phase 2, Bahria Enclave, Bahria Town, Gulberg Greens, PWD, and Media Town.</li>
        </ul>
        <p><strong>Timing & Cutoff:</strong> Orders verified by 5:00 PM are dispatched for same-day delivery between 6:30 PM and 9:30 PM. 100% advance payment required via Bank Transfer, JazzCash, EasyPaisa, or Raast. Contact WhatsApp: +92 321 5186400.</p>
      </section>`
    },
    {
      path: 'online-perfume-store-pakistan',
      title: 'Buy Perfumes Online in Pakistan | 35% Extrait De Parfum — Bin Irfan',
      description:
        'Shop Pakistan highest-concentration 35% Extrait De Parfum perfumes online. Featuring Black Oud, Creed Aventus, Sauvage, and Baccarat Rouge. Express insured courier delivery nationwide.',
      keywords:
        'buy perfume online Pakistan, best online perfume store Pakistan, luxury perfumes Pakistan, long lasting perfumes in Pakistan, mens perfumes Pakistan, extrait de parfum Pakistan, perfume prices in Pakistan',
      heading: 'Buy Long-Lasting Luxury Perfumes Online in Pakistan',
      intro:
        'Handcrafted 35% Extrait de Parfum compounded with high-potency fragrance oils. Tracked courier transit to Lahore, Karachi, Peshawar, Multan, Faisalabad, and 150+ cities across Pakistan.',
      extra: `<section>
        <h2>Nationwide Fragrance Logistics Across Pakistan</h2>
        <p>Bin Irfan Fragrances ships 35% Extrait De Parfum flacons nationwide using premier courier partners (TCS, Leopard Courier, PostEx, Trax).</p>
        <ul>
          <li><strong>Punjab & KPK:</strong> Lahore, Faisalabad, Multan, Gujranwala, Sialkot, Peshawar, Abbottabad (1–2 business days).</li>
          <li><strong>Sindh:</strong> Karachi, Hyderabad, Sukkur (2–3 business days).</li>
          <li><strong>Balochistan & Gilgit-Baltistan:</strong> Quetta, Gwadar, Gilgit, Skardu (3–4 business days).</li>
        </ul>
        <p>Every bottle is individually sealed and bubble-wrapped in shock-absorbing fluted boxes with 100% transit leak protection guarantee. WhatsApp: +92 321 5186400.</p>
      </section>`
    },
    {
      path: 'about',
      title: 'Our Heritage & Artisanal Perfumery',
      description:
        'Learn about Bin Irfan Fragrances — 35% Extrait De Parfum craftsmanship, Rawalpindi atelier, and royal-grade ingredients.',
      heading: 'Our story',
      intro: 'Artisanal perfumery rooted in Rawalpindi with nationwide delivery across Pakistan.'
    },
    {
      path: 'contact',
      title: 'Contact Atelier & Client Relations',
      description:
        'Contact Bin Irfan Fragrances in Rawalpindi or WhatsApp +92 321 5186400 for orders and fragrance consultations.',
      schema: getStoreSchema(siteUrl),
      heading: 'Contact the atelier',
      intro: 'Email sulaiman234p@gmail.com · WhatsApp +92 321 5186400 · Studio Dhoke Chiragh Deen, Rawalpindi.'
    },
    {
      path: 'faq',
      title: 'Frequently Asked Questions',
      description:
        'Answers about Extrait concentration, advance payment, same-day Rawalpindi delivery, and WhatsApp ordering at Bin Irfan Fragrances.',
      schema: getFaqSchema(),
      heading: 'Frequently asked questions',
      intro: 'Delivery, payment, concentration, and ordering help.',
      extra: `<dl>${FAQ_ITEMS.map(
        i => `<dt><strong>${escapeHtml(i.q)}</strong></dt><dd>${escapeHtml(i.a)}</dd>`
      ).join('')}</dl>`
    },
    {
      path: 'packaging',
      title: 'Packaging & Craftsmanship',
      description:
        'Luxury presentation boxes and protective packaging for Bin Irfan Extrait De Parfum flacons and gift sets.',
      heading: 'Packaging & presentation',
      intro: 'Protective cushioning and boutique-grade presentation for every order.'
    },
    {
      path: 'policies/shipping',
      title: 'Shipping & Delivery Policy',
      description:
        'Same-day delivery Rawalpindi & Islamabad. Nationwide courier 2–3 days. Free shipping over Rs. 5,000. Advance payment only.',
      heading: 'Shipping & delivery',
      intro: 'Delivery timelines, courier partners, and advance payment policy.'
    },
    {
      path: 'policies/returns',
      title: 'Returns & Exchange Policy | 3-Day Refund & Exchange — Bin Irfan Fragrances',
      description: 'Returns and exchanges accepted for defective and non-defective perfumes (new and slightly used) within 1 to 7 days by mail. 0% restocking fee. Refunds processed in 3 business days.',
      heading: 'Returns & Exchange Policy',
      intro: 'Returns accepted for defective and non-defective products within 1 to 7 days by mail across Pakistan. No restocking fees. 3-day refund processing.',
      extra: `<section>
        <p>Bin Irfan Fragrances accepts returns and exchanges for both <strong>defective and non-defective</strong> products in Pakistan.</p>
        <ul>
          <li><strong>Product Condition:</strong> New and slightly used (test sprayed) with original packaging.</li>
          <li><strong>Return Window:</strong> Notice within 1 day (up to 7 days) of delivery.</li>
          <li><strong>Exchanges:</strong> Accepted for any alternate fragrance or bottle.</li>
          <li><strong>Method:</strong> By mail / tracked courier to Dhoke Chiragh Deen, Rawalpindi.</li>
          <li><strong>Return Shipping:</strong> Customer responsibility for standard change-of-mind returns; atelier covers damaged items.</li>
          <li><strong>Restocking Fee:</strong> No cost (0% fee).</li>
          <li><strong>Refund Processing Time:</strong> 3 business days via original payment method (Bank Transfer, EasyPaisa, JazzCash, Raast).</li>
        </ul>
        <p>Studio Address for Returns: Dhoke Chiragh Deen, Rawalpindi 46000, Punjab, Pakistan. WhatsApp: +92 321 5186400.</p>
      </section>`
    },
    {
      path: 'policies/privacy',
      title: 'Privacy Policy',
      description: 'How Bin Irfan Fragrances collects and uses customer contact and order information.',
      heading: 'Privacy policy',
      intro: 'Your data is used only to fulfil orders and customer support.'
    },
    {
      path: 'policies/terms',
      title: 'Terms of Service',
      description: 'Terms for ordering handcrafted perfumes from Bin Irfan Fragrances Pakistan.',
      heading: 'Terms of service',
      intro: 'Website usage and purchase terms.'
    },
    {
      path: 'track-order',
      title: 'Track Your Order',
      description: 'Track Bin Irfan Fragrances courier status. WhatsApp support for delivery updates.',
      robots: 'noindex, follow',
      heading: 'Track your order',
      intro: 'Enter your order reference or contact WhatsApp for live courier updates.'
    },
    {
      path: 'checkout',
      title: 'Checkout',
      description: 'Complete your Bin Irfan Fragrances order with advance payment via WhatsApp.',
      robots: 'noindex, follow',
      heading: 'Checkout',
      intro: 'Secure checkout — advance payment verification on WhatsApp.'
    },
    {
      path: 'cart',
      title: 'Shopping bag',
      description: 'Review items in your Bin Irfan Fragrances shopping bag.',
      robots: 'noindex, follow',
      heading: 'Shopping bag',
      intro: 'Review cart items before checkout.'
    }
  ];

  for (const page of staticPages) {
    pages.push({
      path: page.path,
      title: page.title,
      description: page.description,
      keywords: page.keywords,
      robots: page.robots,
      ogType: 'website',
      image: DEFAULT_SEO.defaultImage,
      schema: page.schema,
      bodyHtml: shell(page.heading, page.intro, `<section>${page.extra ?? `<p>${escapeHtml(page.intro)}</p>`}</section>`)
    });
  }

  const guideListHtml = GUIDES.map(
    g =>
      `<li><a href="/guides/${g.slug}"><strong>${escapeHtml(g.title)}</strong></a> — ${escapeHtml(g.description)}</li>`
  ).join('\n            ');

  pages.push({
    path: 'guides',
    title: 'Fragrance Guides — Extrait, Delivery & Ordering in Pakistan',
    description:
      'Expert guides on Extrait de Parfum, same-day perfume delivery in Rawalpindi & Islamabad, oud for men, and WhatsApp ordering from Bin Irfan Fragrances.',
    keywords: 'perfume guides Pakistan, extrait de parfum guide, Rawalpindi perfume delivery',
    ogType: 'article',
    bodyHtml: shell(
      'Fragrance guides',
      'Tips for buying perfume in Pakistan',
      `<section><ul>${guideListHtml}</ul></section>`
    )
  });

  for (const guide of GUIDES) {
    const bodySections = guide.sections
      .map(
        s =>
          `<h2>${escapeHtml(s.heading)}</h2>${s.paragraphs.map(p => `<p>${escapeHtml(p)}</p>`).join('')}`
      )
      .join('');
    pages.push({
      path: `guides/${guide.slug}`,
      title: guide.metaTitle ?? guide.title,
      description: guide.description,
      keywords: guide.keywords,
      ogType: 'article',
      schema: [
        getArticleSchema(guide),
        getBreadcrumbSchema(
          [
            { name: 'Home', path: '/' },
            { name: 'Guides', path: '/guides' },
            { name: guide.title, path: `/guides/${guide.slug}` }
          ],
          siteUrl
        )
      ],
      bodyHtml: shell(guide.title, `${guide.readMinutes} min read`, `<section>${bodySections}</section>`)
    });
  }

  // Not-found page: written to dist/404.html, never listed in the sitemap
  pages.push({
    path: NOT_FOUND_PATH,
    title: 'Page not found',
    description: 'This page does not exist. Browse the Bin Irfan Fragrances collection or contact us on WhatsApp.',
    robots: 'noindex, follow',
    bodyHtml: shell(
      'Page not found',
      'Error 404',
      `<section>
          <p>The page you are looking for has moved or never existed.</p>
          <p><a href="/shop">Shop all fragrances</a> · <a href="/">Back to home</a> · <a href="https://wa.me/923215186400">WhatsApp +92 321 5186400</a></p>
        </section>`
    )
  });

  return pages;
}
