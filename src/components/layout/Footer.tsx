import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, MapPin, Instagram, ArrowRight, CheckCircle2 } from 'lucide-react';
import { WhatsAppIcon } from '../common/WhatsAppIcon';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-brand-blue-deep border-t border-brand-blue-medium/20 pt-5 pb-3.5 sm:pt-6 sm:pb-4 text-slate-300">
      <div className="max-w-4xl mx-auto px-3.5 sm:px-5">
        
        {/* Top Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5 lg:gap-6 pb-4 sm:pb-5 border-b border-white/10">
          
          {/* Col 1: Brand & Logo */}
          <div className="col-span-2 sm:col-span-1 lg:col-span-2 space-y-2">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg overflow-hidden border-2 border-brand-gold shadow-md flex-shrink-0 bg-[#0F2035]">
                <img
                  src="/brand/logo.jpg"
                  alt="Official Bin Irfan Fragrances Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <span className="font-serif text-sm font-bold tracking-widest text-white block">
                  BIN IRFAN
                </span>
                <span className="text-[9px] uppercase tracking-[0.2em] text-brand-blue-light block">
                  FRAGRANCE • RAWALPINDI
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-300/85 leading-snug max-w-sm">
              Artisanal perfumery rooted in timeless heritage. Handcrafted impressions, French-Arabic luxury blends, and pure 35% Extrait de Parfum formulations crafted to leave an unforgettable aura.
            </p>

            <div className="flex items-center gap-1.5">
              <a
                href="https://www.instagram.com/binirfanfragrances/reels/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-7 h-7 rounded-full border border-white/20 flex items-center justify-center text-white hover:text-brand-blue-dark hover:bg-white transition-all shadow-xs"
                title="Instagram"
              >
                <Instagram className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://wa.me/923215186400"
                target="_blank"
                rel="noopener noreferrer"
                className="w-7 h-7 rounded-full border border-emerald-400/40 bg-emerald-950/40 flex items-center justify-center text-emerald-400 hover:text-white hover:bg-emerald-600 transition-all shadow-xs"
                title="WhatsApp Direct (+92 321 5186400)"
              >
                <WhatsAppIcon className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://tiktok.com/@binirfanfragrances"
                target="_blank"
                rel="noopener noreferrer"
                className="w-7 h-7 rounded-full border border-white/20 flex items-center justify-center text-white hover:text-brand-blue-dark hover:bg-white transition-all font-bold text-xs shadow-xs"
                title="TikTok"
              >
                TK
              </a>
            </div>
          </div>

          {/* Col 2: Explore Collections */}
          <div className="space-y-1.5">
            <h3 className="font-serif text-[11px] uppercase tracking-widest text-white font-bold">
              Collections
            </h3>
            <ul className="space-y-1 text-xs leading-snug">
              <li>
                <Link to="/shop" className="hover:text-white transition-colors">
                  Shop All Fragrances
                </Link>
              </li>
              <li>
                <Link to="/mens-perfumes" className="hover:text-white transition-colors">
                  Men's Perfumes
                </Link>
              </li>
              <li>
                <Link to="/womens-perfumes" className="hover:text-white transition-colors">
                  Women's Perfumes
                </Link>
              </li>
              <li>
                <Link to="/oud-perfumes" className="hover:text-white transition-colors">
                  Oud &amp; Extrait Collection
                </Link>
              </li>
              <li>
                <Link to="/perfume-gift-sets" className="hover:text-white transition-colors flex items-center gap-1.5 text-brand-blue-light font-semibold">
                  <span>Bundles &amp; Gift Sets</span>
                  <span className="text-[10px] bg-brand-blue-dark px-1.5 py-0.5 rounded text-white whitespace-nowrap shrink-0">Save 25%</span>
                </Link>
              </li>
              <li>
                <Link to="/online-perfume-store-pakistan" className="hover:text-white transition-colors text-amber-300 font-semibold">
                  Buy Perfumes Online Pakistan
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Customer Care & Policies */}
          <div className="space-y-1.5">
            <h3 className="font-serif text-[11px] uppercase tracking-widest text-white font-bold">
              Client Care &amp; Hubs
            </h3>
            <ul className="space-y-1 text-xs leading-snug">
              <li>
                <Link to="/track-order" className="text-brand-gold hover:text-white transition-colors font-semibold flex items-center gap-1.5">
                  <span>Track Order / Courier Status</span>
                  <span className="text-[10px] bg-brand-gold/20 text-brand-gold px-1.5 py-0.5 rounded border border-brand-gold/30 whitespace-nowrap shrink-0">Live</span>
                </Link>
              </li>
              <li>
                <Link to="/perfume-shop-rawalpindi" className="hover:text-white transition-colors flex items-center gap-1.5" title="Best Perfume Shop in Rawalpindi">
                  <MapPin className="w-3.5 h-3.5 text-brand-gold shrink-0" />
                  <span className="min-w-0">Rawalpindi Studio (Dhoke Chiragh Deen)</span>
                </Link>
              </li>
              <li>
                <Link to="/perfume-delivery-islamabad" className="hover:text-white transition-colors flex items-center gap-1.5" title="Same-Day Perfume Delivery Islamabad">
                  <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span className="min-w-0">Same-Day Islamabad Delivery</span>
                </Link>
              </li>
              <li>
                <Link to="/guides" className="hover:text-white transition-colors">
                  Fragrance Knowledge Centre
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact Boutique
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-white transition-colors">
                  Fragrance FAQ
                </Link>
              </li>
              <li>
                <Link to="/policies/shipping" className="hover:text-white transition-colors">
                  Shipping Policy (Advance Payment)
                </Link>
              </li>
              <li>
                <Link to="/policies/privacy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Newsletter & Boutique */}
          <div className="col-span-2 sm:col-span-1 lg:col-span-1 space-y-1.5">
            <h3 className="font-serif text-[11px] uppercase tracking-widest text-white font-bold">
              VIP Scent Club
            </h3>
            <p className="text-[11px] text-slate-300/80 leading-snug">
              Subscribe to receive exclusive access to private reserve batches, new arrivals, and special promotions.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-1.5">
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="Your email address..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-900 border border-white/20 rounded-lg py-1.5 pl-2.5 pr-9 text-xs text-white placeholder-slate-400 focus:border-brand-blue-light outline-none"
                />
                <button
                  type="submit"
                  className="absolute right-1.5 top-1.5 bottom-1.5 px-2.5 rounded-lg bg-brand-blue-dark hover:bg-brand-blue-medium text-white transition-colors"
                  aria-label="Subscribe"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
              {subscribed && (
                <p className="text-xs text-emerald-400 flex items-center gap-1 mt-1 font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Welcome to the VIP Circle.
                </p>
              )}
            </form>

            <div className="pt-0.5 text-[11px] space-y-0.5 text-slate-300/80">
              <div className="flex items-start gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-brand-gold flex-shrink-0 mt-0.5" />
                <Link
                  to="/perfume-shop-rawalpindi"
                  className="hover:text-white transition-colors"
                  title="Rawalpindi Studio (Dhoke Chiragh Deen)"
                >
                  Bin Irfan Fragrances (Plus Code: H3X9+8X4), Rawalpindi, Pakistan
                </Link>
              </div>
              <div className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                <a href="tel:+923215186400" className="hover:text-white font-semibold">
                  +92 321 5186400
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Legal Disclaimer */}
        <div className="pt-2.5 flex flex-col md:flex-row justify-between items-center gap-1 text-[10px] text-slate-400">
          <p>
            &copy; {new Date().getFullYear()} Bin Irfan Fragrances. All rights reserved. Rawalpindi, Pakistan.
          </p>
          <p className="text-center md:text-right text-[9px] leading-snug text-slate-400/80 max-w-md">
            Disclaimer: Product names and olfactory impression references are intended strictly to provide consumers with an understanding of fragrance character and style. Bin Irfan Fragrances has no affiliation with third-party trademark owners.
          </p>
        </div>
      </div>
    </footer>
  );
};
