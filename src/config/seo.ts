import { Product, ProductVariant } from '../types/product';
import { PRODUCTS } from '../data/products';

export const getSiteUrl = (): string => {
  if (typeof window !== 'undefined' && window.location.origin) {
    return window.location.origin;
  }
  return (import.meta as any).env?.VITE_SITE_URL || 'https://www.binirfanfragrances.com';
};

export const DEFAULT_SEO = {
  siteName: 'Bin Irfan Fragrances',
  title: 'Bin Irfan Fragrances | 35% Extrait De Parfum, Rawalpindi',
  description: 'Handcrafted 35% Extrait De Parfum and attars from our Rawalpindi atelier. Same-day delivery in Rawalpindi & Islamabad, fast shipping across Pakistan.',
  keywords: 'Bin Irfan Fragrances, same day perfume delivery Rawalpindi, same day delivery Islamabad, perfume shop Rawalpindi, perfumes in Rawalpindi, advance payment perfume Pakistan, Dhoke Chiragh Deen perfume, buy perfume Pakistan, Black Oud perfume, Extrait de Parfum Pakistan, long lasting perfumes Rawalpindi, Islamabad fragrance, designer impressions Pakistan, luxury perfume Rawalpindi, order perfume online Pakistan',
  defaultImage: '/brand/logo.jpg',
  storeAddress: {
    streetAddress: 'H3X9+8X4, Dhoke Chiragh Deen',
    addressLocality: 'Rawalpindi',
    addressRegion: 'Punjab',
    postalCode: '46000',
    addressCountry: 'PK'
  },
  contact: {
    phone: '+92 321 5186400',
    whatsapp: '+92 321 5186400',
    email: 'sulaiman234p@gmail.com'
  },
  social: [
    'https://maps.google.com/?cid=4711070535657308662',
    'https://www.facebook.com/bin.irfan.fragrance/',
    'https://www.instagram.com/binirfanfragrances/',
    'https://wa.me/923215186400'
  ]
};

/** Titles Google shows in full stay at or under ~65 characters. */
export const MAX_TITLE = 65;
/** Descriptions are cut by Google after ~160 characters. */
export const MAX_DESCRIPTION = 160;

const BRAND = 'Bin Irfan Fragrances';
const SHORT_BRAND = 'Bin Irfan';

/**
 * Adds the brand to a page title and keeps it short enough to show in full:
 * "Title | Bin Irfan Fragrances" -> "Title | Bin Irfan" -> "Title".
 */
export const formatTitle = (title: string): string => {
  const t = title.trim();
  if (t.includes(BRAND)) {
    if (t.length <= MAX_TITLE) return t;
    const shortened = t.replace(` | ${BRAND}`, ` | ${SHORT_BRAND}`).replace(` — ${BRAND}`, ` | ${SHORT_BRAND}`);
    return shortened.length <= MAX_TITLE ? shortened : shortened.replace(/\s*[|—-]\s*Bin Irfan$/, '');
  }
  for (const suffix of [` | ${BRAND}`, ` | ${SHORT_BRAND}`]) {
    if ((t + suffix).length <= MAX_TITLE) return t + suffix;
  }
  return t;
};

/** Trims a meta description to a whole sentence (or whole words) under MAX_DESCRIPTION. */
export const clampDescription = (text: string, max = MAX_DESCRIPTION): string => {
  const t = text.replace(/\s+/g, ' ').trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max + 1);
  // A sentence ends at . ! ? followed by a capital letter ("Rs. 4,500" is not an end)
  let sentenceEnd = -1;
  for (const m of cut.matchAll(/(?<!\bRs)[.!?](?=\s+[A-Z])/g)) sentenceEnd = m.index ?? sentenceEnd;
  if (sentenceEnd >= 90) return cut.slice(0, sentenceEnd + 1);
  const words = t.slice(0, max - 1);
  return words.slice(0, words.lastIndexOf(' ')).replace(/[\s,;:(—-]+$/, '') + '…';
};

/** Title for a product page: name + concentration when it fits, otherwise just the name. */
export const productPageTitle = (product: Product): string => {
  const withConcentration = formatTitle(`${product.name} — Extrait De Parfum`);
  return withConcentration.length <= MAX_TITLE && withConcentration.includes('Bin Irfan')
    ? withConcentration
    : formatTitle(product.name);
};

/** Meta description for a product page, always under MAX_DESCRIPTION. */
export const productMetaDescription = (product: Product): string => {
  const minPrice = Math.min(...product.variants.map(v => v.pricePKR));
  const lead = product.shortDescription.replace(/\s+/g, ' ').trim();
  const tail = ` From Rs. ${minPrice.toLocaleString('en-PK')}. Same-day delivery in Rawalpindi & Islamabad.`;
  return lead.length + tail.length <= MAX_DESCRIPTION ? lead + tail : clampDescription(lead + tail);
};

export type Crumb = { name: string; path: string };

/** Schema.org BreadcrumbList for a trail such as Home > Shop > Product. */
export const getBreadcrumbSchema = (trail: Crumb[], siteUrl = getSiteUrl()) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: trail.map((c, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: c.name,
    item: c.path === '/' ? `${siteUrl}/` : `${siteUrl}${c.path}`
  }))
});

/** Shipping matches the checkout: free from Rs. 5,000, otherwise Rs. 250. */
export const FREE_SHIPPING_FROM_PKR = 5000;
export const SHIPPING_FEE_PKR = 250;

const returnPolicySchema = {
  '@type': 'MerchantReturnPolicy',
  applicableCountry: 'PK',
  returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
  merchantReturnDays: 7,
  returnMethod: 'https://schema.org/ReturnByMail',
  // Customer pays return postage on change-of-mind returns (atelier covers damaged items)
  returnFees: 'https://schema.org/ReturnFeesCustomerResponsibility',
  refundType: 'https://schema.org/FullRefund'
};

const shippingSchemaFor = (pricePKR: number) => ({
  '@type': 'OfferShippingDetails',
  shippingRate: {
    '@type': 'MonetaryAmount',
    value: pricePKR >= FREE_SHIPPING_FROM_PKR ? 0 : SHIPPING_FEE_PKR,
    currency: 'PKR'
  },
  shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'PK' },
  deliveryTime: {
    '@type': 'ShippingDeliveryTime',
    handlingTime: { '@type': 'QuantitativeValue', minValue: 0, maxValue: 1, unitCode: 'DAY' },
    transitTime: { '@type': 'QuantitativeValue', minValue: 0, maxValue: 3, unitCode: 'DAY' }
  }
});

const allPrices = (): number[] => PRODUCTS.flatMap(p => p.variants.map(v => v.pricePKR));

/**
 * Generates Schema.org Store and Organization structured data
 * Optimizes Google Knowledge Graph and Local Map / Rich Snippets for e-commerce orders
 */
export const getStoreSchema = (siteUrl = getSiteUrl()) => {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'PerfumeStore',
        '@id': `${siteUrl}/#store`,
        name: 'Bin Irfan Fragrances',
        alternateName: [
          'Bin Irfan Fragrance',
          'Bin Irfan Fragrances Rawalpindi',
          'Bin Irfan Perfumes Rawalpindi',
          'امپورٹڈ عطریات اور پرفیومز',
          'بن عرفان پرفیومز'
        ],
        disambiguatingDescription: 'Bin Irfan Fragrances is an independent artisanal luxury perfume atelier in Dhoke Chiragh Deen, Rawalpindi, offering same-day delivery in Rawalpindi & Islamabad and specializing exclusively in 35% Extrait De Parfum flacons and royal attars on 100% advance payment. Not affiliated with Bin Irfan clothing or garments in Satellite Town.',
        url: siteUrl,
        logo: `${siteUrl}/brand/logo.jpg`,
        image: `${siteUrl}/brand/logo.jpg`,
        description: DEFAULT_SEO.description,
        telephone: DEFAULT_SEO.contact.phone,
        email: DEFAULT_SEO.contact.email,
        priceRange: `PKR ${Math.min(...allPrices()).toLocaleString('en-PK')} - PKR ${Math.max(...allPrices()).toLocaleString('en-PK')}`,
        currenciesAccepted: 'PKR',
        paymentAccepted: 'Bank Transfer, EasyPaisa, JazzCash, Raast (Advance Payment Only)',
        address: {
          '@type': 'PostalAddress',
          streetAddress: DEFAULT_SEO.storeAddress.streetAddress,
          addressLocality: DEFAULT_SEO.storeAddress.addressLocality,
          addressRegion: DEFAULT_SEO.storeAddress.addressRegion,
          postalCode: DEFAULT_SEO.storeAddress.postalCode,
          addressCountry: DEFAULT_SEO.storeAddress.addressCountry
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 33.5983,
          longitude: 73.0699
        },
        hasMap: 'https://maps.google.com/?cid=4711070535657308662',
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: [
              'Monday',
              'Tuesday',
              'Wednesday',
              'Thursday',
              'Friday',
              'Saturday',
              'Sunday'
            ],
            opens: '08:00',
            closes: '23:30'
          }
        ],
        sameAs: DEFAULT_SEO.social,
        potentialAction: [
          {
            '@type': 'OrderAction',
            target: {
              '@type': 'EntryPoint',
              urlTemplate: `${siteUrl}/shop`,
              inLanguage: 'en-PK',
              actionPlatform: [
                'http://schema.org/DesktopWebPlatform',
                'http://schema.org/MobileWebPlatform'
              ]
            },
            deliveryMethod: 'http://purl.org/goodrelations/v1#DeliveryModeDirectDownload'
          },
          {
            '@type': 'SearchAction',
            target: `${siteUrl}/shop?q={search_term_string}`,
            'query-input': 'required name=search_term_string'
          }
        ]
      },
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: siteUrl,
        name: 'Bin Irfan Fragrances',
        description: DEFAULT_SEO.description,
        publisher: {
          '@id': `${siteUrl}/#store`
        },
        potentialAction: {
          '@type': 'SearchAction',
          target: `${siteUrl}/shop?q={search_term_string}`,
          'query-input': 'required name=search_term_string'
        }
      }
    ]
  };
};

/**
 * Schema.org Product with one Offer per size (price, stock, shipping, returns).
 * Ratings are only sent when the product has real reviews (reviewsCount > 0).
 */
export const getProductSchema = (product: Product, siteUrl = getSiteUrl()) => {
  const fullImageUrl = product.image.startsWith('http') ? product.image : `${siteUrl}${product.image}`;
  const productUrl = `${siteUrl}/product/${product.slug}`;
  const offerFor = (variant: ProductVariant) => ({
    '@type': 'Offer',
    name: `${product.name} — ${variant.size}`,
    sku: variant.sku,
    price: variant.pricePKR,
    priceCurrency: 'PKR',
    priceValidUntil: '2027-12-31',
    itemCondition: 'https://schema.org/NewCondition',
    availability: product.inStock ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
    url: productUrl,
    seller: { '@type': 'Organization', name: BRAND },
    hasMerchantReturnPolicy: returnPolicySchema,
    shippingDetails: shippingSchemaFor(variant.pricePKR)
  });

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': `${productUrl}#product`,
    name: `${product.name} — Extrait De Parfum`,
    alternateName: product.arabicName ? `${product.name} (${product.arabicName})` : product.name,
    description: product.description || product.shortDescription,
    image: [fullImageUrl],
    sku: product.variants[0]?.sku || `BIF-${product.id.toUpperCase()}`,
    mpn: `BIF-${product.id}`,
    brand: { '@type': 'Brand', name: BRAND },
    category: product.category === 'bundle' ? 'Perfume Gift Set & Bundle' : 'Extrait De Parfum Perfume',
    ...(product.reviewsCount > 0 ? {
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: product.rating.toString(),
        reviewCount: product.reviewsCount.toString(),
        bestRating: '5',
        worstRating: '1'
      }
    } : {}),
    offers: product.variants.map(offerFor)
  };
};

/**
 * Generates Schema.org Order Tracking & Service schema
 */
export const getOrderTrackingSchema = (siteUrl = getSiteUrl()) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${siteUrl}/track-order#service`,
    name: 'Bin Irfan Fragrances Order Tracking & Courier Status Concierge',
    serviceType: 'Courier Dispatch and Delivery Tracking',
    provider: {
      '@type': 'Organization',
      name: 'Bin Irfan Fragrances',
      url: siteUrl,
      telephone: DEFAULT_SEO.contact.phone
    },
    areaServed: {
      '@type': 'Country',
      name: 'Pakistan'
    },
    termsOfService: `${siteUrl}/policies/shipping`,
    description: 'Track your Bin Irfan Fragrances parcel delivery and courier status across Pakistan with real-time updates and direct WhatsApp support.'
  };
};
