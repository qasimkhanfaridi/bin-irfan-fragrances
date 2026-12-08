import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PRODUCTS } from '../../data/products';
import { Box, CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';

export const PackagingShowcaseSection: React.FC = () => {
  const [selectedProductIndex, setSelectedProductIndex] = useState(0);
  const [activeView, setActiveView] = useState<'studio-shot' | 'bottle-front' | 'box-front' | 'box-back'>('studio-shot');

  const product = PRODUCTS[selectedProductIndex];
  const variant = product.variants.find((v) => v.size === product.defaultSize) ?? product.variants[0];
  const sizeLabel = variant?.size ?? product.defaultSize;
  const allSizes = product.variants.map((v) => v.size).join(' / ');
  const priceLabel = variant ? `Rs. ${variant.pricePKR.toLocaleString('en-PK')}` : '';
  const productImage = product.image || '/products/box_packaging.jpg';
  const typeLabel = product.category === 'bundle' ? 'Signature Gift Presentation' : 'Extrait de Parfum';

  return (
    <section className="py-8 sm:py-10 bg-gradient-to-b from-white via-brand-blue-soft/40 to-white border-y border-brand-blue-soft relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-6 space-y-2">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-blue-soft border border-brand-blue-light text-brand-blue-dark text-xs font-bold uppercase tracking-wider">
            <Box className="w-3.5 h-3.5 text-brand-gold" />
            <span>Luxury Packaging & Presentation</span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-brand-blue-deep tracking-tight">
            The Presentation Standard
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-normal leading-relaxed">
            Every Bin Irfan flacon and rigid presentation box is crafted with subtle lighting, soft sky-blue tones, and crisp white textured cardstock with gold foil hot-stamping.
          </p>
        </div>

        {/* Fragrance Switcher Strip */}
        <div className="flex flex-nowrap sm:flex-wrap items-center justify-start sm:justify-center gap-2 mb-5 overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0">
          {PRODUCTS.slice(0, 5).map((p, idx) => (
            <button
              key={p.id}
              onClick={() => setSelectedProductIndex(idx)}
              className={`shrink-0 whitespace-nowrap px-3.5 py-2 rounded-xl text-[11px] sm:text-xs font-bold tracking-wider uppercase transition-all ${
                selectedProductIndex === idx
                  ? 'bg-brand-blue-dark text-white shadow-xs'
                  : 'bg-white border border-brand-blue-soft text-slate-700 hover:border-brand-blue-light'
              }`}
            >
              {p.name}
            </button>
          ))}
        </div>

        {/* Main Packaging Studio Preview Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-center">
          
          {/* Left Controls & Specifications */}
          <div className="lg:col-span-5 space-y-4">
            <div className="space-y-2">
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-brand-blue-deep">
                Unified Architectural Standard
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                Inspect how the Bin Irfan identity is systematically applied across physical flacons and outer rigid boxes without visual clutter.
              </p>
            </div>

            {/* Selected product — updates with the tabs above */}
            <div key={product.id} className="hero-rise rounded-2xl bg-brand-blue-soft/60 border border-brand-blue-soft px-4 py-3">
              <span className="text-[10px] uppercase tracking-wider text-brand-blue font-bold block">Now Showing</span>
              <Link to={`/product/${product.slug}`} className="font-serif text-base sm:text-lg font-bold text-brand-blue-deep hover:text-brand-blue transition-colors">
                {product.name}
              </Link>
              <p className="text-xs text-slate-600 leading-relaxed">{product.tagline}</p>
              <p className="text-xs font-bold text-brand-blue-dark mt-1">{allSizes}{priceLabel ? ` • ${priceLabel}` : ''}</p>
            </div>

            {/* View Selection Tabs */}
            <div className="space-y-2">
              <span className="text-[11px] uppercase tracking-wider text-brand-blue-dark font-bold block">
                Select Blueprint Element:
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setActiveView('studio-shot')}
                  className={`py-2 px-3 rounded-xl text-xs font-bold text-left border transition-all ${
                    activeView === 'studio-shot'
                      ? 'bg-brand-blue-dark text-white border-brand-blue-dark shadow-xs'
                      : 'bg-white border-brand-blue-soft text-slate-700 hover:bg-brand-blue-soft'
                  }`}
                >
                  1. Bottle & Box Studio View
                </button>
                <button
                  onClick={() => setActiveView('bottle-front')}
                  className={`py-2 px-3 rounded-xl text-xs font-bold text-left border transition-all ${
                    activeView === 'bottle-front'
                      ? 'bg-brand-blue-dark text-white border-brand-blue-dark shadow-xs'
                      : 'bg-white border-brand-blue-soft text-slate-700 hover:bg-brand-blue-soft'
                  }`}
                >
                  2. Flacon Label Spec
                </button>
                <button
                  onClick={() => setActiveView('box-front')}
                  className={`py-2 px-3 rounded-xl text-xs font-bold text-left border transition-all ${
                    activeView === 'box-front'
                      ? 'bg-brand-blue-dark text-white border-brand-blue-dark shadow-xs'
                      : 'bg-white border-brand-blue-soft text-slate-700 hover:bg-brand-blue-soft'
                  }`}
                >
                  3. Outer Box Front Face
                </button>
                <button
                  onClick={() => setActiveView('box-back')}
                  className={`py-2 px-3 rounded-xl text-xs font-bold text-left border transition-all ${
                    activeView === 'box-back'
                      ? 'bg-brand-blue-dark text-white border-brand-blue-dark shadow-xs'
                      : 'bg-white border-brand-blue-soft text-slate-700 hover:bg-brand-blue-soft'
                  }`}
                >
                  4. Regulatory Details
                </button>
              </div>
            </div>

            {/* Packaging Rule Guarantee */}
            <div className="p-3 sm:p-4 rounded-2xl bg-white border border-brand-blue-soft shadow-xs space-y-2 text-xs">
              <div className="flex items-center gap-2 text-brand-blue-dark font-bold uppercase tracking-wider">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>The 10-Flacon Consistency Rule</span>
              </div>
              <p className="text-slate-600 leading-relaxed font-normal">
                All fragrances utilize the identical heavy crystal flacon silhouette and typography scale. Only the product designation, olfactory notes, and subtle color accent adapt, making every bottle immediately recognizable on retail vanity displays.
              </p>
            </div>

            <Link
              to="/packaging"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-brand-blue-dark font-bold hover:text-brand-blue pt-2 border-b border-brand-blue-dark hover:border-brand-blue pb-0.5 transition-colors"
            >
              <span>Explore Full Packaging Specifications & Print Guide</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Right Interactive Blueprint Visualizer */}
          <div className="lg:col-span-7 flex justify-center">
            {activeView === 'studio-shot' ? (
              <div key={product.id} className="hero-rise w-full max-w-sm bg-white border border-brand-blue-soft rounded-3xl p-2.5 shadow-luxury-hover relative overflow-hidden group">
                <Link to={`/product/${product.slug}`} aria-label={`View ${product.name}`}>
                  <img
                    src={productImage}
                    alt={`${product.name} — Bin Irfan Fragrances packaging presentation`}
                    className="w-full aspect-[4/3] object-cover rounded-2xl group-hover:scale-103 transition-transform duration-700"
                  />
                </Link>
                <div className="p-3 text-center">
                  <span className="text-xs uppercase tracking-wider text-brand-blue font-bold block mb-1">
                    {product.name}
                  </span>
                  <p className="text-xs text-slate-600 font-normal">
                    {sizeLabel}{priceLabel ? ` • ${priceLabel}` : ''} — White & Soft Sky-Blue Rigid Gift Box with Gold Embossed Medallion
                  </p>
                </div>
              </div>
            ) : (
              <div className="w-full max-w-sm bg-white border-2 border-brand-blue/30 rounded-3xl p-5 sm:p-6 shadow-luxury-card relative min-h-[340px] sm:min-h-[380px] flex flex-col justify-between items-center text-center">
                
                {/* Gold Top Flacon Accent */}
                <div className="w-20 h-3.5 bg-gradient-to-r from-amber-300 via-amber-400 to-amber-300 rounded-t-lg -mt-8 sm:-mt-9 border border-amber-400 shadow-sm" />

                {/* View 2: Bottle Front Label (Clean Name-Only Label + Side Logo Placement) */}
                {activeView === 'bottle-front' && (
                  <div key={product.id} className="hero-rise w-full my-auto relative space-y-4">
                    {/* Official Brand Logo placed neatly on the Top-Left Side */}
                    <div className="flex items-start justify-start">
                      <img
                        src="/brand/logo-light.jpg"
                        alt="Bin Irfan Fragrances"
                        className="h-11 w-auto object-contain rounded-lg border border-slate-100 p-1 bg-white shadow-xs"
                      />
                    </div>
                    <div className="mx-auto max-w-[230px] rounded-xl border-2 border-brand-gold/70 bg-gradient-to-b from-white to-[#FAF7EF] py-5 px-5 shadow-md space-y-2">
                      <h4 className="font-serif text-2xl sm:text-3xl font-bold tracking-wider text-brand-blue-deep uppercase">
                        {product.name}
                      </h4>
                      <div className="w-12 h-[1.5px] bg-brand-gold mx-auto" />
                      <p className="text-[11px] uppercase tracking-[0.25em] text-slate-600 font-semibold">
                        {typeLabel}
                      </p>
                    </div>
                    <div className="pt-2 inline-block">
                      <span className="text-xs uppercase tracking-[0.2em] text-brand-blue-dark font-bold">
                        {sizeLabel}{priceLabel ? ` • ${priceLabel}` : ''}
                      </span>
                    </div>
                  </div>
                )}

                {/* View 3: Outer Box Front */}
                {activeView === 'box-front' && (
                  <div key={product.id} className="hero-rise w-full my-auto space-y-4 bg-brand-blue-soft/50 p-5 sm:p-6 rounded-2xl border border-brand-blue-soft">
                    <div className="flex items-center justify-between border-b border-brand-blue-soft pb-3">
                      <img src="/brand/logo-light.jpg" alt="Bin Irfan Fragrances" className="h-10 w-auto object-contain rounded-lg bg-white p-1 border border-slate-100" />
                      <span className="text-[10px] font-bold uppercase tracking-widest text-brand-gold-dark">Luxury Edition</span>
                    </div>
                    <div className="space-y-1.5 py-2">
                      <h4 className="font-serif text-2xl font-bold tracking-widest text-brand-blue-deep uppercase">
                        {product.name}
                      </h4>
                      <p className="text-[11px] uppercase tracking-[0.3em] text-brand-blue font-bold">
                        {typeLabel}
                      </p>
                    </div>
                    <div className="text-[10px] uppercase tracking-widest text-slate-500 font-medium">
                      {allSizes} • BATCH BIF-2026
                    </div>
                  </div>
                )}

                {/* View 4: Regulatory Details */}
                {activeView === 'box-back' && (
                  <div key={product.id} className="hero-rise w-full my-auto text-left space-y-3 text-xs font-mono text-slate-700 bg-brand-blue-soft/40 p-4 rounded-2xl border border-brand-blue-soft">
                    <div className="border-b border-brand-blue-soft pb-2">
                      <p className="font-bold text-brand-blue-dark uppercase">BIN IRFAN FRAGRANCE</p>
                      <p className="text-[11px] text-slate-500">Product: {product.name} • {allSizes}{priceLabel ? ` • ${priceLabel}` : ''}</p>
                    </div>
                    <div className="space-y-1 text-[11px] leading-relaxed">
                      <p><strong className="text-brand-blue-dark">Directions:</strong> Spray onto pulse points (wrists, neck, chest).</p>
                      <p className="text-[10px] text-slate-500 pt-1">
                        <strong>Warning:</strong> For external use only. Avoid eye contact. Keep away from heat and flame.
                      </p>
                    </div>
                    <div className="grid grid-cols-3 gap-2 pt-2 border-t border-brand-blue-soft text-[10px]">
                      <div><span className="text-brand-blue-dark font-bold">BATCH:</span> BIF-2026</div>
                      <div><span className="text-brand-blue-dark font-bold">MFG:</span> 09/2026</div>
                      <div><span className="text-brand-blue-dark font-bold">EXP:</span> 09/2030</div>
                    </div>
                    <div className="pt-2 text-[10px] text-slate-600">
                      <p>Bin Irfan Fragrances, Dhoke Chiragh Deen, Rawalpindi, Pakistan</p>
                      <p>Customer Care: +92 321 5186400 • Made in Pakistan</p>
                    </div>
                  </div>
                )}

              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
};
