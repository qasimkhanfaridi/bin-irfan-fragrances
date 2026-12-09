import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowDown } from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import { useCart } from '../../context/CartContext';

/**
 * Home hero: midnight-navy stage with champagne-gold accents.
 * Mobile: the bottle photograph comes first so the first screen is the product,
 * then headline, two actions and a three-figure proof row.
 * Laptop: split layout, text left, lit photograph right with the monthly deal card
 * floating over its edge.
 */
export const HeroSection: React.FC = () => {
  const { formatPrice } = useCart();
  const trio = PRODUCTS.find(p => p.id === 'weekly-signature-trio-deal');
  const trio50 = trio?.variants.find(v => v.size === '3 × 50ml') ?? trio?.variants[0];

  const scrollToCatalogue = (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById('shop-catalogue')?.scrollIntoView({ behavior: 'smooth' });
  };

  const stats = [
    { value: '35%', label: 'Extrait strength' },
    { value: '10–14h', label: 'Longevity' },
    { value: 'Same day', label: 'Rawalpindi & ISB' },
  ];

  return (
    <section
      aria-label="Bin Irfan Fragrances"
      className="relative overflow-hidden bg-brand-blue-deep text-white"
    >
      {/* Ambient light: warm gold bloom behind the bottles, cool navy depth on the left */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="hero-bloom-a absolute -top-40 right-[-10%] w-[620px] h-[620px] rounded-full bg-brand-gold/25 blur-[140px]" />
        <div className="hero-bloom-b absolute bottom-[-30%] left-[-15%] w-[640px] h-[640px] rounded-full bg-brand-blue-500/25 blur-[150px]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.06),transparent_60%)]" />
        <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-brand-gold/60 to-transparent" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-10 sm:pt-10 sm:pb-14 lg:py-0 lg:min-h-[min(calc(100vh-112px),760px)] grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-7 lg:gap-12 items-center">

        {/* Visual (first on mobile) */}
        <div className="lg:col-span-6 lg:order-last relative">
          <div className="hero-visual relative mx-auto w-full max-w-[300px] sm:max-w-[430px] lg:max-w-[540px]">
            {/* soft gold halo */}
            <div aria-hidden className="hero-halo absolute -inset-4 sm:-inset-6 rounded-[36px] bg-gradient-to-br from-brand-gold/35 via-brand-gold/5 to-transparent blur-2xl" />
            <div className="hero-card-float"><div className="hero-image-card relative rounded-[28px] p-[1.5px] bg-gradient-to-br from-brand-gold-metallic/80 via-brand-gold/25 to-brand-gold/60 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)]">
              <div className="relative rounded-[27px] overflow-hidden bg-white aspect-square">
                <img
                  src="/banners/hero_banner.jpg"
                  alt="Black Oud and Green Oud crystal flacons by Bin Irfan Fragrances"
                  className="w-full h-full object-cover hero-zoom"
                  fetchPriority="high"
                  width={1024}
                  height={1024}
                />
                <span aria-hidden className="hero-shine" />
              </div>
            </div></div>

            {/* Monthly deal card floating over the photo edge (laptop) */}
            {trio && trio50 && (
              <Link
                to={`/product/${trio.slug}`}
                className="hidden lg:flex absolute -left-14 bottom-10 items-center gap-3.5 rounded-2xl bg-white/95 backdrop-blur-md text-brand-blue-deep pl-2 pr-5 py-2 shadow-[0_20px_45px_-15px_rgba(0,0,0,0.55)] ring-1 ring-brand-gold/40 hero-deal-badge"
                style={{ animationDelay: '420ms' }}
              >
                <img
                  src={trio.image}
                  alt=""
                  className="w-16 h-16 rounded-xl object-cover object-[center_70%] bg-white"
                />
                <span className="flex flex-col">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-brand-gold-dark">This month only</span>
                  <span className="font-serif text-sm font-bold leading-tight">Monthly Trio Deal</span>
                  <span className="text-xs text-slate-500">
                    3 × 50ml <span className="font-bold text-brand-blue-deep">{formatPrice(trio50.pricePKR)}</span>
                    {trio50.compareAtPKR && (
                      <span className="ml-1.5 line-through text-slate-400">{formatPrice(trio50.compareAtPKR)}</span>
                    )}
                  </span>
                </span>
                <ArrowRight className="w-4 h-4 text-brand-gold-dark ml-1" />
              </Link>
            )}
          </div>
        </div>

        {/* Copy */}
        <div className="lg:col-span-6 text-center lg:text-left">
          <p className="hero-rise inline-flex items-center gap-3 text-[11px] sm:text-xs font-semibold uppercase tracking-ultra text-brand-gold">
            <span aria-hidden className="h-px w-8 bg-brand-gold/70" />
            Handcrafted in Rawalpindi
            <span aria-hidden className="h-px w-8 bg-brand-gold/70 lg:hidden" />
          </p>

          <h1
            className="hero-rise mt-3 sm:mt-4 font-serif font-bold tracking-tight leading-[1.08] text-[38px] sm:text-6xl xl:text-7xl"
            style={{ animationDelay: '120ms' }}
          >
            A Scent That
            <span className="block hero-gold-text">Defines You.</span>
          </h1>

          <p
            className="hero-rise mt-3 sm:mt-6 text-[15px] sm:text-lg text-white/75 leading-relaxed max-w-xl mx-auto lg:mx-0"
            style={{ animationDelay: '200ms' }}
          >
            Extrait de parfum made by hand in small batches, built to last all day.
            <span className="hidden sm:inline"> Delivered the same day across Rawalpindi &amp; Islamabad, and everywhere in Pakistan.</span>
          </p>

          <div
            className="hero-rise mt-5 sm:mt-9 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start"
            style={{ animationDelay: '280ms' }}
          >
            <a
              href="#shop-catalogue"
              onClick={scrollToCatalogue}
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-gold-metallic to-brand-gold px-4 sm:px-6 py-4 text-center leading-snug text-xs sm:text-[13px] font-bold uppercase tracking-[0.14em] text-brand-blue-deep shadow-[0_12px_30px_-10px_rgba(212,175,55,0.65)] hover:brightness-105 hero-btn-primary"
            >
              Shop the collection
              <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
            </a>
            {trio && trio50 && (
              <Link
                to={`/product/${trio.slug}`}
                className="group inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 hover:border-brand-gold/70 hover:bg-white/5 px-4 sm:px-6 py-4 text-center leading-snug text-xs sm:text-[13px] font-bold uppercase tracking-[0.14em] text-white hero-btn-secondary"
              >
                Monthly Trio · {formatPrice(trio50.pricePKR)}
                <ArrowRight className="w-4 h-4 text-brand-gold group-hover:translate-x-1 transition-transform" />
              </Link>
            )}
          </div>

          <dl
            className="hero-rise mt-8 sm:mt-10 grid grid-cols-3 max-w-md mx-auto lg:mx-0 divide-x divide-white/15 border-t border-white/15 pt-5"
            style={{ animationDelay: '360ms' }}
          >
            {stats.map((s, i) => (
              <div key={s.label} className="hero-rise px-2 first:pl-0 last:pr-0 text-center lg:text-left lg:px-5 lg:first:pl-0" style={{ animationDelay: `${440 + i * 90}ms` }}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-serif text-lg sm:text-2xl font-bold text-white whitespace-nowrap">{s.value}</dd>
                <dd className="mt-0.5 text-[10px] sm:text-[11px] uppercase tracking-wider text-white/55">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
};
