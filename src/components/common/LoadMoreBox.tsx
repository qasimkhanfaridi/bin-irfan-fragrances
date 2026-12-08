import React, { useCallback, useEffect, useRef, useState } from 'react';
import { CheckCircle2, ChevronDown, Loader2, Sparkles } from 'lucide-react';
import { Product } from '../../types/product';
import { ProductCard } from './ProductCard';

export const LOAD_MORE_PAGE_SIZE = 12;
const HEADER_OFFSET = 104; // sticky announcement + navbar clearance
const SCROLL_DURATION_MS = 1250; // slow-motion glide to the newly loaded products
const LOADING_MS = 320; // brief spinner feel before reveal

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Slow eased scroll; cancels immediately if the user grabs the page. */
function slowScrollTo(targetY: number, cancelRef: React.MutableRefObject<(() => void) | null>) {
  if (prefersReducedMotion()) {
    window.scrollTo(0, targetY);
    return;
  }
  const startY = window.scrollY;
  const distance = targetY - startY;
  if (Math.abs(distance) < 8) return;
  let raf = 0;
  let startTime: number | null = null;
  const cancel = () => {
    cancelAnimationFrame(raf);
    window.removeEventListener('wheel', cancel);
    window.removeEventListener('touchstart', cancel);
    if (cancelRef.current === cancel) cancelRef.current = null;
  };
  cancelRef.current = cancel;
  window.addEventListener('wheel', cancel, { passive: true });
  window.addEventListener('touchstart', cancel, { passive: true });
  const step = (now: number) => {
    if (startTime === null) startTime = now;
    const t = Math.min((now - startTime) / SCROLL_DURATION_MS, 1);
    const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    window.scrollTo(0, startY + distance * eased);
    if (t < 1) {
      raf = requestAnimationFrame(step);
    } else {
      cancel();
    }
  };
  raf = requestAnimationFrame(step);
}

interface LoadMoreBoxProps {
  shown: number;
  total: number;
  loading: boolean;
  onLoadMore: () => void;
}

/** Theme-matched (navy/gold) smart Load More feature box. */
export const LoadMoreBox: React.FC<LoadMoreBoxProps> = ({ shown, total, loading, onLoadMore }) => {
  if (total <= LOAD_MORE_PAGE_SIZE) return null;
  const remaining = total - shown;
  const hasMore = remaining > 0;
  const nextBatch = Math.min(LOAD_MORE_PAGE_SIZE, remaining);
  const percent = Math.round((shown / total) * 100);

  return (
    <div className="mt-8 sm:mt-10 mx-auto w-full max-w-xl">
      <div className="relative overflow-hidden rounded-3xl border border-brand-gold/40 bg-gradient-to-b from-brand-blue-deep to-brand-blue-dark px-5 py-5 sm:px-7 sm:py-6 text-center shadow-[0_16px_40px_rgba(15,32,53,0.22)]">
        <div className="pointer-events-none absolute -top-10 left-1/2 h-24 w-56 -translate-x-1/2 rounded-full bg-brand-gold/20 blur-2xl" />
        <div className="relative">
          <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.22em] text-brand-gold">
            <Sparkles className="w-3.5 h-3.5" />
            {hasMore ? 'More Fragrances Await' : 'Collection Complete'}
          </span>
          <p className="mt-2 text-sm sm:text-base font-semibold text-white" aria-live="polite">
            {hasMore ? (
              <>Showing <span className="text-brand-gold">{shown}</span> of {total} products</>
            ) : (
              <>All {total} products shown</>
            )}
          </p>

          {/* Animated progress */}
          <div
            className="mt-3.5 h-1.5 w-full overflow-hidden rounded-full bg-white/15"
            role="progressbar"
            aria-valuenow={shown}
            aria-valuemin={0}
            aria-valuemax={total}
            aria-label={`Showing ${shown} of ${total} products`}
          >
            <div
              className="loadmore-progress h-full rounded-full bg-gradient-to-r from-brand-gold to-amber-300"
              style={{ width: `${percent}%` }}
            />
          </div>

          {hasMore ? (
            <button
              type="button"
              onClick={onLoadMore}
              disabled={loading}
              className="group mt-4 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-gold to-amber-400 px-7 py-2.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-brand-blue-deep shadow-[0_8px_24px_rgba(197,160,89,0.4)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(197,160,89,0.55)] active:scale-[0.97] disabled:cursor-wait disabled:opacity-80"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Loading…
                </>
              ) : (
                <>
                  Load More (+{nextBatch})
                  <ChevronDown className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-0.5" />
                </>
              )}
            </button>
          ) : (
            <p className="mt-4 inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-emerald-300">
              <CheckCircle2 className="w-4 h-4" />
              You have seen the complete collection
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

interface ProductGridWithLoadMoreProps {
  products: Product[];
  gridClassName: string;
  /** Change this (filters/search/sort/category) to reset back to the first 12. */
  resetKey?: string;
  pageSize?: number;
}

/**
 * Product grid with smart Load More: 12 first, +12 per click, then a slow
 * auto-scroll glide to the first newly loaded product.
 */
export const ProductGridWithLoadMore: React.FC<ProductGridWithLoadMoreProps> = ({
  products,
  gridClassName,
  resetKey = '',
  pageSize = LOAD_MORE_PAGE_SIZE,
}) => {
  const [visibleCount, setVisibleCount] = useState(pageSize);
  const [newFrom, setNewFrom] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const itemRefs = useRef<Array<HTMLDivElement | null>>([]);
  const timerRef = useRef<number | null>(null);
  const scrollCancelRef = useRef<(() => void) | null>(null);

  // Filters/search/sort/category changed: back to the first page.
  useEffect(() => {
    setVisibleCount(pageSize);
    setNewFrom(null);
    setLoading(false);
  }, [resetKey, pageSize]);

  useEffect(
    () => () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
      scrollCancelRef.current?.();
    },
    []
  );

  const total = products.length;
  const shown = Math.min(visibleCount, total);
  const visible = products.slice(0, shown);

  const handleLoadMore = useCallback(() => {
    if (loading || shown >= total) return;
    setLoading(true);
    timerRef.current = window.setTimeout(() => {
      const firstNew = shown;
      setNewFrom(firstNew);
      setVisibleCount(Math.min(shown + pageSize, total));
      setLoading(false);
      // After the new cards render, glide slowly to the first of them.
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          const el = itemRefs.current[firstNew];
          if (!el) return;
          const targetY = el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
          slowScrollTo(Math.max(targetY, 0), scrollCancelRef);
        });
      });
    }, LOADING_MS);
  }, [loading, shown, total, pageSize]);

  return (
    <>
      <div className={gridClassName}>
        {visible.map((product, idx) => {
          const isNew = newFrom !== null && idx >= newFrom;
          return (
            <div
              key={product.id}
              ref={el => {
                itemRefs.current[idx] = el;
              }}
              className={`h-full [&>*]:h-full ${isNew ? 'loadmore-new' : ''}`}
              style={isNew ? { animationDelay: `${Math.min((idx - (newFrom ?? 0)) * 60, 660)}ms` } : undefined}
            >
              <ProductCard product={product} />
            </div>
          );
        })}
      </div>
      <LoadMoreBox shown={shown} total={total} loading={loading} onLoadMore={handleLoadMore} />
    </>
  );
};
