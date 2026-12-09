import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Check, Flame } from 'lucide-react';
import { WhatsAppIcon } from '../common/WhatsAppIcon';
import { PRODUCTS } from '../../data/products';
import { useCart } from '../../context/CartContext';

const OUD_IDS = ['night-oud', 'alpha-oud'];
const OTHER_IDS = [
  'arabian-silk',
  'winner',
  'sapphire',
  'empire',
  'midnight',
  'active-men',
  'soft-love',
  'alpha-sweet',
  'alpha-vibe',
];
const PHOTO_IDS = ['night-oud', 'sapphire', 'alpha-sweet'];

export const DecemberOfferDealSection: React.FC<{ embedded?: boolean }> = ({ embedded = false }) => {
  const { whatsappNumber, formatPrice } = useCart();

  const oudArticles = OUD_IDS
    .map(id => PRODUCTS.find(p => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
  const otherArticles = OTHER_IDS
    .map(id => PRODUCTS.find(p => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
  const photos = PHOTO_IDS
    .map(id => PRODUCTS.find(p => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  if (oudArticles.length === 0 || otherArticles.length === 0) return null;

  const oudPrice = oudArticles[0].variants.find(v => v.size === '50ml')?.pricePKR ?? 2500;
  const otherPrice = otherArticles[0].variants.find(v => v.size === '50ml')?.pricePKR ?? 1500;

  const handleOrderWhatsApp = () => {
    const msg = `Assalam-o-Alaikum Bin Irfan Fragrances, I want to order from the December Offer (new 50ml articles).\n\n• Oud Articles (${oudArticles.map(p => p.name).join(', ')}): ${formatPrice(oudPrice)} each\n• All Other Articles (${otherArticles.map(p => p.name).join(', ')}): ${formatPrice(otherPrice)} each\n\nPlease confirm availability for:`;
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
  };

  const tiers = [
    {
      key: 'oud',
      label: 'Oud Articles · 50ml',
      price: oudPrice,
      names: oudArticles.map(p => p.name).join(' · '),
      box: 'border-brand-gold/60 bg-brand-gold-light/35',
      labelColor: 'text-brand-gold-dark',
    },
    {
      key: 'others',
      label: 'All Other Articles · 50ml',
      price: otherPrice,
      names: otherArticles.map(p => p.name).join(' · '),
      box: 'border-brand-blue-dark/25 bg-brand-blue-soft/45',
      labelColor: 'text-brand-blue-dark',
    },
  ];

  const card = (
        <div className="bg-white rounded-3xl border-2 border-brand-gold/50 shadow-luxury-card overflow-hidden h-full flex flex-col">

          {/* Top Deal Banner Strip — same style as the Monthly Trio Deal */}
          <div className="bg-brand-blue-deep text-white px-4 py-2.5 sm:px-6 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Flame className="w-4 h-4 text-brand-gold shrink-0 animate-pulse" />
              <span className="text-xs sm:text-sm font-bold uppercase tracking-widest text-brand-gold">
                December Offer — New Articles
              </span>
            </div>
            <span className="text-[11px] sm:text-xs font-medium text-brand-blue-light">
              11 new 50ml articles · Oud {formatPrice(oudPrice)} · Others {formatPrice(otherPrice)}
            </span>
          </div>

          <div className="p-4 sm:p-6 lg:p-7 grid flex-1 w-full grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">

            {/* Left: new article photos */}
            <div className="lg:col-span-5">
              <div className="grid grid-cols-3 gap-2">
                {photos.map((item) => {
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
                          alt={`${item.name} 50ml by Bin Irfan Fragrances`}
                          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <h3 className="font-serif text-[11px] font-bold text-brand-blue-deep leading-tight line-clamp-2 min-h-[2.4em] flex items-center">
                        {item.name}
                      </h3>
                      {ml50 && (
                        <span className="mt-0.5 text-[10px] leading-snug text-slate-500 font-medium whitespace-nowrap">
                          50ml {formatPrice(ml50.pricePKR)}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Right: heading, price tiers, WhatsApp */}
            <div className="lg:col-span-7 space-y-4">
              <div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-brand-gold-light border border-brand-gold/40 text-brand-gold-dark text-[11px] font-bold uppercase tracking-wider mb-2">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>December Offer • 11 New 50ml Articles</span>
                </span>
                <h2 className="font-serif text-xl sm:text-2xl lg:text-3xl font-bold text-brand-blue-deep leading-tight">
                  December Offer: Oud {formatPrice(oudPrice)} · Others {formatPrice(otherPrice)}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
                  Our 11 newest 50ml articles are here at December Offer prices. Choose your fragrance below or order on WhatsApp:
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {tiers.map(t => (
                  <div key={t.key} className={`rounded-2xl border-2 p-3 flex flex-col gap-1.5 ${t.box}`}>
                    <span className={`text-[10px] font-bold uppercase tracking-wider ${t.labelColor}`}>
                      {t.label}
                    </span>
                    <span className="font-serif text-xl font-bold text-brand-blue-deep whitespace-nowrap">
                      {formatPrice(t.price)}
                    </span>
                    <ul className="space-y-1 text-[11px] text-slate-600">
                      <li className="flex items-start gap-1.5">
                        <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-px" />
                        <span>{t.names}</span>
                      </li>
                      <li className="flex items-center gap-1.5">
                        <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>50ml bottle</span>
                      </li>
                    </ul>
                  </div>
                ))}
              </div>

              <button
                onClick={handleOrderWhatsApp}
                className="w-full py-2 px-3 sm:px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors shadow-xs"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>Order December Offer via WhatsApp (0321-5186400)</span>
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
