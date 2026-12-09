import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ShoppingBag, Check, Flame } from 'lucide-react';
import { WhatsAppIcon } from '../common/WhatsAppIcon';
import { PRODUCTS } from '../../data/products';
import { useCart } from '../../context/CartContext';
import { Product, ProductVariant } from '../../types/product';

interface Tier {
  key: string;
  label: string;
  product: Product;
  variant: ProductVariant;
  eachLabel: string;
  singleLabel: string;
  singlePrice?: number;
  button: string;
  box: string;
  labelColor: string;
  buttonClass: string;
}

export const WeeklyTrioDealSection: React.FC<{ embedded?: boolean }> = ({ embedded = false }) => {
  const { addToCart, whatsappNumber, formatPrice } = useCart();

  const trioBundle = PRODUCTS.find(p => p.id === 'weekly-signature-trio-deal');
  const attarBundle = PRODUCTS.find(p => p.id === 'royal-attar-trio-deal');
  const invictus = PRODUCTS.find(p => p.id === 'invictus-victory');
  const erbaPura = PRODUCTS.find(p => p.id === 'erba-pura');
  const gucciFlora = PRODUCTS.find(p => p.id === 'gucci-flora');

  if (!trioBundle || !invictus || !erbaPura || !gucciFlora) return null;

  const dealArticles = [invictus, erbaPura, gucciFlora];
  const singlePrice = (size: string) => invictus.variants.find(v => v.size === size)?.pricePKR;
  const findVariant = (p: Product | undefined, size: string) => p?.variants.find(v => v.size === size);

  const tiers: Tier[] = [];
  const attar3 = findVariant(attarBundle, '3 × 12ml Attar');
  if (attarBundle && attar3) {
    tiers.push({
      key: 'attar',
      label: '12ml Attar Trio',
      product: attarBundle,
      variant: attar3,
      eachLabel: '3 × 12ml oil (1 tola each)',
      singleLabel: 'Single 12ml',
      singlePrice: singlePrice('12ml Attar'),
      button: 'Add 3×12ml Attar',
      box: 'border-rose-300/80 bg-rose-50/40',
      labelColor: 'text-rose-900',
      buttonClass: 'bg-rose-800 hover:bg-rose-900',
    });
  }
  const p50 = findVariant(trioBundle, '3 × 50ml');
  if (p50) {
    tiers.push({
      key: '50',
      label: '50ml Trio Pack',
      product: trioBundle,
      variant: p50,
      eachLabel: `3 × 50ml (${formatPrice(p50.pricePKR / 3)} each)`,
      singleLabel: 'Single 50ml',
      singlePrice: singlePrice('50ml'),
      button: 'Add 3×50ml Deal',
      box: 'border-brand-blue-dark/25 bg-brand-blue-soft/45',
      labelColor: 'text-brand-blue-dark',
      buttonClass: 'bg-brand-blue-dark hover:bg-brand-blue-navy',
    });
  }
  const p100 = findVariant(trioBundle, '3 × 100ml');
  if (p100) {
    tiers.push({
      key: '100',
      label: '100ml Trio Pack',
      product: trioBundle,
      variant: p100,
      eachLabel: `3 × 100ml (${formatPrice(p100.pricePKR / 3)} each)`,
      singleLabel: 'Single 100ml',
      singlePrice: singlePrice('100ml'),
      button: 'Add 3×100ml Deal',
      box: 'border-brand-gold/60 bg-brand-gold-light/35',
      labelColor: 'text-brand-gold-dark',
      buttonClass: 'bg-brand-blue-deep hover:bg-slate-900 border border-brand-gold/40',
    });
  }

  // One WhatsApp message listing every option, so the customer just says which one.
  const handleOrderDealWhatsApp = () => {
    const options = tiers.map(t => `• ${t.label}: ${formatPrice(t.variant.pricePKR)}`).join('\n');
    const msg = `Assalam-o-Alaikum Bin Irfan Fragrances, I want to order the Monthly Trio Deal (Invictus Victory, Erba Pura & Gucci Flora).\n\n${options}\n\nPlease confirm availability for:`;
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
  };

  const maxSaving = Math.max(0, ...tiers.map(t => (t.variant.compareAtPKR ?? t.variant.pricePKR) - t.variant.pricePKR));

  const card = (
        <div className="bg-white rounded-3xl border-2 border-brand-gold/50 shadow-luxury-card overflow-hidden h-full flex flex-col">

          {/* Top Deal Banner Strip */}
          <div className="bg-brand-blue-deep text-white px-4 py-2.5 sm:px-6 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Flame className="w-4 h-4 text-brand-gold shrink-0 animate-pulse" />
              <span className="text-xs sm:text-sm font-bold uppercase tracking-widest text-brand-gold">
                This Month&apos;s Special Trio Deal
              </span>
            </div>
            <span className="text-[11px] sm:text-xs font-medium text-brand-blue-light">
              Perfumes &amp; 12ml attars · Save up to {formatPrice(maxSaving)}
            </span>
          </div>

          <div className="p-4 sm:p-6 lg:p-7 grid flex-1 w-full grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">

            {/* Left: the two trio photos side by side, then the three scents */}
            <div className="lg:col-span-5 space-y-2.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <Link
                  to={`/product/${trioBundle.slug}`}
                  className="hidden sm:block rounded-2xl overflow-hidden border border-slate-200 bg-white hover:border-brand-gold transition-colors"
                >
                  <img
                    src={trioBundle.image}
                    alt="Invictus Victory, Erba Pura and Gucci Flora 50ml bottles"
                    className="w-full aspect-[16/10] object-cover object-bottom"
                  />
                </Link>
                {attarBundle && (
                  <Link
                    to={`/product/${attarBundle.slug}`}
                    className="rounded-2xl overflow-hidden border border-rose-200 bg-white hover:border-brand-gold transition-colors relative group"
                  >
                    <img
                      src={attarBundle.image}
                      alt="Royal 12ml Attar Trio velvet gift box (Erba Pura, Gucci Flora, Invictus)"
                      className="w-full aspect-[2/1] sm:aspect-[16/10] object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                    <span className="absolute top-2 left-2 px-2.5 py-1 rounded-full bg-rose-900/90 text-white text-[10px] font-bold uppercase tracking-wider shadow-xs">
                      12ml attar box
                    </span>
                  </Link>
                )}
              </div>

              <div className="grid grid-cols-3 gap-2">
                {dealArticles.map((item) => {
                  const ml12 = item.variants.find(v => v.size === '12ml Attar');
                  const ml50 = item.variants.find(v => v.size === '50ml');
                  return (
                    <Link
                      key={item.id}
                      to={`/product/${item.slug}`}
                      className="group bg-[#FAFBFD] border border-slate-200 hover:border-brand-gold rounded-2xl p-1.5 transition-all flex flex-col items-center text-center shadow-xs hover:shadow-md"
                    >
                      <div className="w-full aspect-[4/3] rounded-xl overflow-hidden bg-white mb-1.5">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <h3 className="font-serif text-[11px] font-bold text-brand-blue-deep leading-tight line-clamp-2 min-h-[2.4em] flex items-center">
                        {item.name}
                      </h3>
                      <span className="mt-0.5 text-[10px] leading-snug text-slate-500 font-medium">
                        {ml12 && <span className="block whitespace-nowrap">12ml {formatPrice(ml12.pricePKR)}</span>}
                        {ml50 && <span className="block whitespace-nowrap">50ml {formatPrice(ml50.pricePKR)}</span>}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Right: heading, one box per trio option, WhatsApp */}
            <div className="lg:col-span-7 space-y-4">
              <div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-brand-gold-light border border-brand-gold/40 text-brand-gold-dark text-[11px] font-bold uppercase tracking-wider mb-2">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Monthly Bundle Offer • Attars &amp; Sprays</span>
                </span>
                <h2 className="font-serif text-xl sm:text-2xl lg:text-3xl font-bold text-brand-blue-deep leading-tight">
                  Invictus Victory + Erba Pura + Gucci Flora
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
                  Choose any single fragrance or bundle all 3 scents together at special monthly deal rates:
                </p>
              </div>

              <div className={`grid grid-cols-1 gap-2.5 ${tiers.length >= 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2'}`}>
                {tiers.map(t => {
                  const saving = (t.variant.compareAtPKR ?? t.variant.pricePKR) - t.variant.pricePKR;
                  return (
                    <div key={t.key} className={`rounded-2xl border-2 p-3 flex flex-col justify-between gap-2 ${t.box}`}>
                      <div>
                        <div className="flex flex-col items-start gap-1">
                          <span className={`text-[10px] font-bold uppercase tracking-wider whitespace-nowrap ${t.labelColor}`}>
                            {t.label}
                          </span>
                          {saving > 0 && (
                            <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold whitespace-nowrap">
                              Save {formatPrice(saving)}
                            </span>
                          )}
                        </div>
                        <div className="mt-1.5 flex flex-wrap items-baseline gap-x-2">
                          <span className="font-serif text-xl font-bold text-brand-blue-deep whitespace-nowrap">
                            {formatPrice(t.variant.pricePKR)}
                          </span>
                          {t.variant.compareAtPKR && (
                            <span className="text-xs text-slate-400 line-through whitespace-nowrap">
                              {formatPrice(t.variant.compareAtPKR)}
                            </span>
                          )}
                        </div>
                        <ul className="mt-1.5 space-y-1 text-[11px] text-slate-600">
                          <li className="flex items-center gap-1.5">
                            <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                            <span>{t.eachLabel}</span>
                          </li>
                          {t.singlePrice && (
                            <li className="flex items-center gap-1.5">
                              <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                              <span>{t.singleLabel}: {formatPrice(t.singlePrice)}</span>
                            </li>
                          )}
                        </ul>
                      </div>

                      <button
                        onClick={() => addToCart(t.product, t.variant.size, 1)}
                        className={`w-full py-2 px-2 rounded-xl text-white text-[11px] font-bold uppercase tracking-wide flex items-center justify-center gap-1.5 transition-all shadow-xs ${t.buttonClass}`}
                      >
                        <ShoppingBag className="w-3.5 h-3.5 text-brand-gold shrink-0" />
                        <span className="text-center leading-tight">{t.button}</span>
                      </button>
                    </div>
                  );
                })}
              </div>

              <button
                onClick={handleOrderDealWhatsApp}
                className="w-full py-2 px-3 sm:px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors shadow-xs"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>Order Monthly Deal via WhatsApp (0321-5186400)</span>
              </button>
            </div>

          </div>
        </div>
  );

  if (embedded) return card;

  return (
    <section className="py-6 sm:py-8 bg-gradient-to-b from-white via-brand-blue-soft/35 to-white border-b border-brand-blue-soft">
      <div className="max-w-5xl mx-auto px-3 sm:px-5">{card}</div>
    </section>
  );
};
