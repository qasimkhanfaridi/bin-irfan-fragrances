import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ShoppingBag, MessageCircle, Check, Flame } from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import { useCart } from '../../context/CartContext';

export const WeeklyTrioDealSection: React.FC = () => {
  const { addToCart, whatsappNumber, formatPrice } = useCart();

  const trioBundle = PRODUCTS.find(p => p.id === 'weekly-signature-trio-deal');
  const attarBundle = PRODUCTS.find(p => p.id === 'royal-attar-trio-deal');
  const invictus = PRODUCTS.find(p => p.id === 'invictus-victory');
  const erbaPura = PRODUCTS.find(p => p.id === 'erba-pura');
  const gucciFlora = PRODUCTS.find(p => p.id === 'gucci-flora');

  if (!trioBundle || !invictus || !erbaPura || !gucciFlora) return null;

  const dealArticles = [invictus, erbaPura, gucciFlora];

  const handleOrderDealWhatsApp = (packLabel: string, price: number) => {
    const msg = `Assalam-o-Alaikum Bin Irfan Fragrances, I want to order the Weekly Trio Deal (${packLabel} - Invictus Victory, Erba Pura & Gucci Flora) for ${formatPrice(price)}.`;
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="py-10 sm:py-14 bg-gradient-to-b from-white via-brand-blue-soft/35 to-white border-b border-brand-blue-soft">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border-2 border-brand-gold/50 shadow-luxury-card overflow-hidden">
          
          {/* Top Deal Banner Strip */}
          <div className="bg-brand-blue-deep text-white px-5 py-3.5 sm:px-8 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Flame className="w-4 h-4 text-brand-gold shrink-0 animate-pulse" />
              <span className="text-xs sm:text-sm font-bold uppercase tracking-widest text-brand-gold">
                This Week&apos;s Special Trio Deal (Perfumes &amp; 12ml Attars)
              </span>
            </div>
            <span className="text-[11px] sm:text-xs font-medium text-brand-blue-light">
              Buy Individually or Grab All 3 &amp; Save up to Rs. 1,800
            </span>
          </div>

          <div className="p-5 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left: Visual Trio Preview (Perfumes + 12ml Velvet Attar Gift Box) */}
            <div className="lg:col-span-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                <Link
                  to={`/product/${trioBundle.slug}`}
                  className="hidden sm:block rounded-2xl overflow-hidden border border-slate-200 bg-white hover:border-brand-gold transition-colors"
                >
                  <img
                    src={trioBundle.image}
                    alt="Invictus Victory, Erba Pura and Gucci Flora bottles"
                    className="w-full aspect-[16/9] object-cover object-[center_78%]"
                  />
                </Link>
                {attarBundle && (
                  <Link
                    to={`/product/${attarBundle.slug}`}
                    className="rounded-2xl overflow-hidden border-2 border-rose-200/80 bg-white hover:border-brand-gold transition-colors relative group"
                  >
                    <img
                      src={attarBundle.image}
                      alt="Royal 12ml Attar Trio Velvet Gift Box (Erba Pura, Gucci Flora, Invictus)"
                      className="w-full aspect-[16/9] object-cover group-hover:scale-103 transition-transform duration-500"
                    />
                    <span className="absolute top-2 left-2 px-2.5 py-1 rounded-full bg-rose-900/90 text-white text-[10px] font-bold uppercase tracking-wider shadow-xs">
                      3 × 12ml Velvet Attar Box • Rs. 3,000
                    </span>
                  </Link>
                )}
              </div>

              <div className="grid grid-cols-3 gap-2 sm:gap-3">
                {dealArticles.map((item) => (
                  <Link
                    key={item.id}
                    to={`/product/${item.slug}`}
                    className="group bg-[#FAFBFD] border border-slate-200 hover:border-brand-gold rounded-2xl p-2 transition-all flex flex-col items-center text-center shadow-xs hover:shadow-md"
                  >
                    <div className="w-full aspect-[4/5] rounded-xl overflow-hidden bg-white mb-1.5">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <h3 className="font-serif text-[11px] font-bold text-brand-blue-deep leading-tight line-clamp-2 min-h-[2.4em] flex items-center">
                      {item.name}
                    </h3>
                    <span className="text-[10px] text-slate-500 font-medium mt-0.5">
                      12ml: Rs. 1,200 • 50ml: Rs. 1,800
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Right: 3 Trio Pricing Cards (12ml Attar, 50ml Perfume, 100ml Perfume) */}
            <div className="lg:col-span-7 space-y-5">
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-gold-light border border-brand-gold/40 text-brand-gold-dark text-[11px] font-bold uppercase tracking-wider mb-2.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Weekly Bundle Offer • Attars &amp; Sprays</span>
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-brand-blue-deep leading-tight">
                  Invictus Victory + Erba Pura + Gucci Flora
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                  Choose any single fragrance or bundle all 3 scents together at special weekly deal rates:
                </p>
              </div>

              {/* Clean Single vs Bundle Comparison Boxes (3 Tiers) */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                
                {/* Tier 1: 12ml Attar Trio Deal (1 Tola x 3) */}
                <div className="rounded-2xl border-2 border-rose-300/80 bg-rose-50/40 p-4 flex flex-col justify-between space-y-3">
                  <div>
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-rose-900">
                        12ml Attar Trio
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold whitespace-nowrap">
                        Save Rs. 600
                      </span>
                    </div>
                    <div className="mt-1.5 flex flex-wrap items-baseline gap-x-2">
                      <span className="font-serif text-2xl font-bold text-brand-blue-deep whitespace-nowrap">
                        {formatPrice(3000)}
                      </span>
                      <span className="text-xs text-slate-400 line-through whitespace-nowrap">
                        {formatPrice(3600)}
                      </span>
                    </div>
                    <ul className="mt-2 space-y-1 text-[11px] text-slate-600">
                      <li className="flex items-center gap-1.5">
                        <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>3 × 12ml Oil (1 Tola each)</span>
                      </li>
                      <li className="flex items-center gap-1.5">
                        <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>Single 12ml: Rs. 1,200</span>
                      </li>
                    </ul>
                  </div>

                  <button
                    onClick={() => addToCart(attarBundle || trioBundle, '3 × 12ml Attar', 1)}
                    className="w-full py-2.5 px-3 rounded-xl bg-rose-800 hover:bg-rose-900 text-white text-[11px] font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all shadow-xs"
                  >
                    <ShoppingBag className="w-3.5 h-3.5 text-brand-gold" />
                    <span>Add 3×12ml Attar</span>
                  </button>
                </div>

                {/* Tier 2: 50ml Trio Deal */}
                <div className="rounded-2xl border-2 border-brand-blue-dark/25 bg-brand-blue-soft/45 p-4 flex flex-col justify-between space-y-3">
                  <div>
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-brand-blue-dark">
                        50ml Trio Pack
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold whitespace-nowrap">
                        Save Rs. 900
                      </span>
                    </div>
                    <div className="mt-1.5 flex flex-wrap items-baseline gap-x-2">
                      <span className="font-serif text-2xl font-bold text-brand-blue-deep whitespace-nowrap">
                        {formatPrice(4500)}
                      </span>
                      <span className="text-xs text-slate-400 line-through whitespace-nowrap">
                        {formatPrice(5400)}
                      </span>
                    </div>
                    <ul className="mt-2 space-y-1 text-[11px] text-slate-600">
                      <li className="flex items-center gap-1.5">
                        <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>3 × 50ml (Rs. 1,500 each)</span>
                      </li>
                      <li className="flex items-center gap-1.5">
                        <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>Single 50ml: Rs. 1,800</span>
                      </li>
                    </ul>
                  </div>

                  <button
                    onClick={() => addToCart(trioBundle, '3 × 50ml', 1)}
                    className="w-full py-2.5 px-3 rounded-xl bg-brand-blue-dark hover:bg-brand-blue-navy text-white text-[11px] font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all shadow-xs"
                  >
                    <ShoppingBag className="w-3.5 h-3.5 text-brand-gold" />
                    <span>Add 3×50ml Deal</span>
                  </button>
                </div>

                {/* Tier 3: 100ml Trio Deal */}
                <div className="rounded-2xl border-2 border-brand-gold/60 bg-brand-gold-light/35 p-4 flex flex-col justify-between space-y-3">
                  <div>
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-brand-gold-dark">
                        100ml Trio Pack
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold whitespace-nowrap">
                        Save Rs. 1,800
                      </span>
                    </div>
                    <div className="mt-1.5 flex flex-wrap items-baseline gap-x-2">
                      <span className="font-serif text-2xl font-bold text-brand-blue-deep whitespace-nowrap">
                        {formatPrice(9000)}
                      </span>
                      <span className="text-xs text-slate-400 line-through whitespace-nowrap">
                        {formatPrice(10800)}
                      </span>
                    </div>
                    <ul className="mt-2 space-y-1 text-[11px] text-slate-600">
                      <li className="flex items-center gap-1.5">
                        <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>3 × 100ml (Rs. 3,000 each)</span>
                      </li>
                      <li className="flex items-center gap-1.5">
                        <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>Single 100ml: Rs. 3,600</span>
                      </li>
                    </ul>
                  </div>

                  <button
                    onClick={() => addToCart(trioBundle, '3 × 100ml', 1)}
                    className="w-full py-2.5 px-3 rounded-xl bg-brand-blue-deep hover:bg-slate-900 text-white text-[11px] font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all shadow-xs border border-brand-gold/40"
                  >
                    <ShoppingBag className="w-3.5 h-3.5 text-brand-gold" />
                    <span>Add 3×100ml Deal</span>
                  </button>
                </div>

              </div>

              {/* Direct WhatsApp Option */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <button
                  onClick={() => handleOrderDealWhatsApp('3 × 12ml Attar / 3 × 50ml Perfume', 3000)}
                  className="flex-1 py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors shadow-xs"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Order Weekly Deal via WhatsApp (0321-5186400)</span>
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};
