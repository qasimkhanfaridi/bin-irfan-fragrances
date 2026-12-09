import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../../types/product';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { Heart, ShoppingBag, Eye, Star, Sparkles } from 'lucide-react';
import { QuickViewModal } from './QuickViewModal';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const [selectedSize, setSelectedSize] = useState<string>(product.defaultSize);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const { addToCart, formatPrice } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const selectedVariant = product.variants.find(v => v.size === selectedSize) || product.variants[0];
  const isWishlisted = isInWishlist(product.id);
  const isBundle = product.category === 'bundle' && !!product.bundleItems?.length;

  // Show at most one clean primary badge to keep the bottle presentation uncluttered
  // Long marketing badges ("Save Rs. 3,000 • Best Value") are shortened to
  // their first segment on the card so they never clip against the heart.
  const primaryBadge = product.badge
    ? product.badge.split('•')[0].trim()
    : product.isBestSeller
    ? 'Best Seller'
    : product.isNew
    ? 'New Arrival'
    : null;

  return (
    <>
      <div className="group relative flex flex-col bg-white rounded-2xl border border-slate-200/80 hover:border-brand-gold/60 overflow-hidden transition-all duration-300 shadow-[0_2px_14px_rgba(15,32,53,0.04)] hover:shadow-[0_14px_30px_rgba(15,32,53,0.10)]">
        
        {/* Single Clean Top-Left Badge */}
        {primaryBadge && (
          <div className="absolute top-2.5 left-2.5 z-10 pointer-events-none max-w-[calc(100%-52px)]">
            <span title={product.badge ?? primaryBadge} className="inline-flex max-w-full items-center gap-1 px-1.5 sm:px-2.5 py-1 rounded-full text-[9px] sm:text-[10px] font-bold uppercase tracking-normal sm:tracking-wider bg-brand-blue-deep/90 backdrop-blur-sm text-white shadow-xs">
              <Sparkles className="w-2.5 h-2.5 text-brand-gold shrink-0" />
              <span className="truncate">{primaryBadge}</span>
            </span>
          </div>
        )}

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist(product.id);
          }}
          aria-label="Toggle Wishlist"
          className={`absolute top-2.5 right-2.5 z-10 w-8 h-8 rounded-full flex items-center justify-center transition-all ${
            isWishlisted
              ? 'bg-brand-blue-dark text-white shadow-xs'
              : 'bg-white/95 text-slate-500 hover:text-brand-blue-dark border border-slate-200/80 shadow-xs'
          }`}
        >
          <Heart className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-current text-white' : ''}`} />
        </button>

        {/* Clean Bright Studio Image Container */}
        <div className="relative w-full aspect-square bg-gradient-to-b from-[#FAFBFD] to-[#F3F6FA] overflow-hidden flex items-center justify-center border-b border-slate-100">
          <Link to={`/product/${product.slug}`} className="w-full h-full flex items-center justify-center p-2.5 sm:p-4">
            <img
              src={product.image}
              alt={`${product.name} - Bin Irfan Fragrances`}
              className="w-full h-full object-contain transition-transform duration-500 ease-out group-hover:scale-105 drop-shadow-[0_8px_16px_rgba(15,32,53,0.08)]"
              loading="lazy"
            />
          </Link>

          {/* Subtle Quick View Pill on Desktop Hover */}
          <div className="hidden md:flex absolute inset-x-3 bottom-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1.5 group-hover:translate-y-0 gap-2">
            <button
              onClick={() => setIsQuickViewOpen(true)}
              className="flex-1 py-2 px-3 rounded-xl bg-white/95 backdrop-blur-md border border-slate-200 hover:border-brand-blue text-brand-blue-deep text-xs font-semibold flex items-center justify-center gap-1.5 shadow-sm hover:bg-white transition-all"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Quick View</span>
            </button>
          </div>
        </div>

        {/* Card Body */}
        <div className="p-2.5 sm:p-3.5 xl:p-3 2xl:p-3.5 flex flex-col flex-grow justify-between bg-white min-w-0">
          <div>
            {/* Fragrance Family & Rating */}
            <div className="flex items-center justify-between gap-1 mb-1 text-xs">
              <span className="text-brand-gold-dark font-bold tracking-wider uppercase text-[9px] sm:text-[10px] truncate min-w-0 flex-1">
                {isBundle ? `Bundle · ${product.bundleItems!.length} scents` : product.fragranceFamily}
              </span>
              {product.reviewsCount > 0 && (
                <div className="flex items-center gap-1 text-amber-500 text-[10px] sm:text-[11px] shrink-0">
                  <Star className="w-3 h-3 fill-current" />
                  <span className="font-bold text-slate-800">{product.rating}</span>
                  <span className="text-slate-400 hidden xs:inline">({product.reviewsCount})</span>
                </div>
              )}
            </div>

            {/* Product Title */}
            <Link to={`/product/${product.slug}`} className="block group-hover:text-brand-blue transition-colors">
              <h3 className="font-serif text-sm sm:text-base xl:text-[15px] 2xl:text-base font-bold text-brand-blue-deep leading-snug line-clamp-2 min-h-[2.6em]">
                {product.name}
              </h3>
            </Link>

            {/* Short notes preview */}
            <p className="text-[11px] sm:text-xs text-slate-500 line-clamp-1 mt-0.5 font-normal">
              {isBundle ? product.bundleItems!.join(' • ') : product.topNotes.slice(0, 2).join(' • ')}
            </p>
          </div>

          {/* Size Selector & Price */}
          <div className="mt-3 pt-2.5 border-t border-slate-100">
            {/* Size pills + price in ONE row (sumair 9 Dec): pills left,
                price right, compare-at stacked small under the main price.
                Fluid small sizes on phone so nothing ever clips; the row
                only wraps as a last resort on very small phones with long
                bundle pills, instead of tearing the price. */}
            <div className="mb-2.5 flex flex-wrap items-center gap-x-0.5 gap-y-1 sm:gap-x-2 min-w-0">
              <div className="flex items-center gap-1 shrink-0">
                {product.variants.map(v => (
                  <button
                    key={v.size}
                    type="button"
                    onClick={() => setSelectedSize(v.size)}
                    className={`px-[2px] min-[460px]:px-1.5 sm:px-2.5 xl:px-2 2xl:px-2.5 py-0.5 sm:py-1 text-[7.5px] min-[460px]:text-[8.5px] sm:text-[10px] xl:text-[9px] 2xl:text-[10px] font-bold rounded-lg border whitespace-nowrap transition-all ${
                      selectedSize === v.size
                        ? 'bg-brand-blue-dark text-white border-brand-blue-dark shadow-xs'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-brand-blue-light'
                    }`}
                  >
                    {v.size.replace(/\s*[×x]\s*/, '×')}
                  </button>
                ))}
              </div>

              <div className="ml-auto flex flex-col items-end shrink-0 leading-none">
                <span className="font-serif text-[11px] min-[460px]:text-[13px] sm:text-base xl:text-[15px] 2xl:text-base font-bold text-brand-blue-deep whitespace-nowrap">
                  {formatPrice(selectedVariant.pricePKR)}
                </span>
                {selectedVariant.compareAtPKR && (
                  <span className="mt-0.5 text-[9px] sm:text-[11px] xl:text-[10px] 2xl:text-[11px] text-slate-400 line-through whitespace-nowrap">
                    {formatPrice(selectedVariant.compareAtPKR)}
                  </span>
                )}
              </div>
            </div>

            {/* Primary Action Button */}
            <button
              onClick={() => addToCart(product, selectedSize, 1)}
              className="w-full py-2 sm:py-2.5 px-3 sm:px-4 rounded-xl bg-brand-blue-dark hover:bg-brand-blue-navy text-white text-[11px] sm:text-xs font-bold tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-1.5 sm:gap-2 shadow-xs"
            >
              <ShoppingBag className="w-3.5 h-3.5 text-brand-gold shrink-0" />
              <span>Add to Bag</span>
            </button>
          </div>
        </div>
      </div>

      {/* Quick View Modal */}
      <QuickViewModal
        product={product}
        isOpen={isQuickViewOpen}
        onClose={() => setIsQuickViewOpen(false)}
      />
    </>
  );
};
