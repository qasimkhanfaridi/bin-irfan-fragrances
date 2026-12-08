import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Flame, Sparkles } from 'lucide-react';
import { DecemberOfferDealSection } from './DecemberOfferDealSection';
import { WeeklyTrioDealSection } from './WeeklyTrioDealSection';

const AUTO_MS = 6500;

const SLIDES = [
  { id: 'december-offer', label: 'December Offer' },
  { id: 'monthly-trio', label: 'Monthly Trio' },
] as const;

/**
 * One-row deals carousel under the hero (9 Dec 2026).
 * December Offer first, Monthly Trio second — both stay in the DOM,
 * the inactive slide is aria-hidden + inert (not focusable/clickable).
 * Tabs always show both deal names so neither deal is hidden.
 */
export const DealsCarousel: React.FC = () => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [dragPx, setDragPx] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [cycle, setCycle] = useState(0); // restarts the progress bar
  const [reducedMotion, setReducedMotion] = useState(false);

  const dragStartX = useRef<number | null>(null);
  const dragMoved = useRef(false);
  const viewportRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const goTo = useCallback((next: number) => {
    setIndex(((next % SLIDES.length) + SLIDES.length) % SLIDES.length);
    setCycle(c => c + 1);
  }, []);

  const goNext = useCallback(() => goTo(index + 1), [goTo, index]);
  const goPrev = useCallback(() => goTo(index - 1), [goTo, index]);

  // Slow auto-advance; paused on hover / touch / focus / hidden tab.
  useEffect(() => {
    if (paused || dragging || reducedMotion) return;
    const timer = window.setTimeout(() => {
      if (!document.hidden) goNext();
    }, AUTO_MS);
    return () => window.clearTimeout(timer);
  }, [index, cycle, paused, dragging, reducedMotion, goNext]);

  useEffect(() => {
    const onVisibility = () => {
      if (!document.hidden) setCycle(c => c + 1); // fresh full interval on return
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  const pause = () => setPaused(true);
  const resume = () => {
    setPaused(false);
    setCycle(c => c + 1);
  };

  // Swipe / drag (touch + mouse). touch-action: pan-y keeps vertical scroll.
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartX.current = e.clientX;
    dragMoved.current = false;
    setDragging(true);
    // Pointer capture only once a real drag starts (in onPointerMove),
    // otherwise capturing here would swallow clicks on links/buttons.
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    const dx = e.clientX - dragStartX.current;
    if (Math.abs(dx) > 8 && !dragMoved.current) {
      dragMoved.current = true;
      viewportRef.current?.setPointerCapture?.(e.pointerId);
    }
    // Gentle resistance at the ends.
    const atStart = index === 0 && dx > 0;
    const atEnd = index === SLIDES.length - 1 && dx < 0;
    setDragPx(atStart || atEnd ? dx * 0.35 : dx);
  };
  const endDrag = () => {
    if (dragStartX.current === null) return;
    const width = viewportRef.current?.offsetWidth ?? 320;
    const threshold = Math.min(90, width * 0.18);
    if (dragPx <= -threshold) goNext();
    else if (dragPx >= threshold) goPrev();
    dragStartX.current = null;
    setDragPx(0);
    setDragging(false);
  };
  // A real swipe must not also trigger the link/button under the finger.
  const onClickCapture = (e: React.MouseEvent) => {
    if (dragMoved.current) {
      e.preventDefault();
      e.stopPropagation();
      dragMoved.current = false;
    }
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); goNext(); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); goPrev(); }
  };

  const slideProps = (i: number) => ({
    'aria-hidden': i !== index,
    ref: (el: HTMLDivElement | null) => {
      if (el) (el as unknown as { inert: boolean }).inert = i !== index;
    },
  });

  return (
    <section
      className="py-6 sm:py-8 bg-gradient-to-b from-white via-brand-blue-soft/35 to-white border-b border-brand-blue-soft"
      aria-roledescription="carousel"
      aria-label="Current deals"
      onMouseEnter={pause}
      onMouseLeave={resume}
      onFocus={e => { if (e.target.matches(':focus-visible')) pause(); }}
      onBlur={resume}
      onTouchStart={pause}
      onTouchEnd={resume}
      onKeyDown={onKeyDown}
    >
      <div className="max-w-5xl mx-auto px-3 sm:px-5">
        {/* Tabs — both deal names always visible, gold pill slides across */}
        <div className="flex justify-center mb-3.5">
          <div
            role="tablist"
            aria-label="Choose a deal"
            className="relative grid grid-cols-2 rounded-full bg-brand-blue-deep p-1 shadow-[0_10px_28px_-10px_rgba(15,32,53,0.55)] border border-brand-gold/40"
          >
            <span
              aria-hidden="true"
              className={`absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-full bg-gradient-to-r from-[#B98A3E] via-brand-gold to-[#E3C078] shadow-[0_4px_14px_-4px_rgba(197,160,89,0.8)] ${
                reducedMotion ? '' : 'transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]'
              }`}
              style={{ transform: `translateX(${index * 100}%)` }}
            />
            {SLIDES.map((slide, i) => (
              <button
                key={slide.id}
                role="tab"
                aria-selected={index === i}
                onClick={() => goTo(i)}
                className={`relative z-10 flex items-center justify-center gap-1.5 rounded-full px-4 sm:px-6 py-2 text-[11px] sm:text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-colors duration-300 ${
                  index === i ? 'text-brand-blue-deep' : 'text-brand-blue-light hover:text-white'
                }`}
              >
                {i === 0
                  ? <Flame className={`w-3.5 h-3.5 shrink-0 ${index === i ? '' : 'text-brand-gold'} ${reducedMotion ? '' : 'animate-pulse'}`} />
                  : <Sparkles className={`w-3.5 h-3.5 shrink-0 ${index === i ? '' : 'text-brand-gold'}`} />}
                {slide.label}
              </button>
            ))}
          </div>
        </div>

        {/* Gradient glow frame + floating sparkles */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute -inset-1.5 rounded-[30px] bg-gradient-to-r from-brand-gold/45 via-brand-blue-deep/25 to-brand-gold/45 blur-lg opacity-70 pointer-events-none"
          />
          <Sparkles aria-hidden="true" className={`deals-sparkle absolute -top-2.5 right-6 z-20 w-5 h-5 text-brand-gold pointer-events-none ${reducedMotion ? 'hidden' : ''}`} />
          <Sparkles aria-hidden="true" className={`deals-sparkle deals-sparkle-delay absolute -bottom-2 left-6 z-20 w-4 h-4 text-brand-gold/80 pointer-events-none ${reducedMotion ? 'hidden' : ''}`} />

          <div className="relative rounded-[26px] p-[2px] bg-gradient-to-br from-brand-gold via-brand-blue-deep/60 to-brand-gold shadow-[0_24px_50px_-20px_rgba(15,32,53,0.45)]">
            <div
              ref={viewportRef}
              className="relative overflow-hidden rounded-[24px] touch-pan-y select-none cursor-grab active:cursor-grabbing"
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={endDrag}
              onPointerCancel={endDrag}
              onClickCapture={onClickCapture}
              onDragStart={e => e.preventDefault()}
            >
              {/* Track: flex stretch = both slides same height, no page jump */}
              <div
                className={`flex items-stretch ${dragging || reducedMotion ? '' : 'transition-transform duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)]'}`}
                style={{ transform: `translateX(calc(${-index * 100}% + ${dragPx}px))` }}
              >
                <div
                  {...slideProps(0)}
                  role="group"
                  aria-roledescription="slide"
                  aria-label="1 of 2: December Offer"
                  className={`w-full shrink-0 ${reducedMotion ? '' : 'transition-[opacity,transform] duration-[650ms]'} ${index === 0 ? 'opacity-100 scale-100' : 'opacity-60 scale-[0.985]'}`}
                >
                  <DecemberOfferDealSection embedded />
                </div>
                <div
                  {...slideProps(1)}
                  role="group"
                  aria-roledescription="slide"
                  aria-label="2 of 2: Monthly Trio"
                  className={`w-full shrink-0 ${reducedMotion ? '' : 'transition-[opacity,transform] duration-[650ms]'} ${index === 1 ? 'opacity-100 scale-100' : 'opacity-60 scale-[0.985]'}`}
                >
                  <WeeklyTrioDealSection embedded />
                </div>
              </div>

              {/* Gold shine sweep on every slide change */}
              {!reducedMotion && <div key={cycle} aria-hidden="true" className="deals-shine" />}
            </div>
          </div>
        </div>

        {/* Arrows + dots + auto progress */}
        <div className="mt-3.5 flex items-center justify-center gap-3">
          <button
            onClick={goPrev}
            aria-label="Previous deal"
            className="w-9 h-9 rounded-full bg-white/80 backdrop-blur border border-brand-gold/50 text-brand-blue-deep flex items-center justify-center shadow-sm hover:bg-brand-gold hover:text-white hover:scale-105 active:scale-95 transition-all"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2">
            {SLIDES.map((slide, i) => (
              <button
                key={slide.id}
                onClick={() => goTo(i)}
                aria-label={`Show ${slide.label}`}
                aria-current={index === i}
                className={`relative h-2.5 overflow-hidden rounded-full transition-all duration-500 ${
                  index === i ? 'w-14 bg-brand-blue-soft border border-brand-gold/50' : 'w-2.5 bg-slate-300 hover:bg-brand-gold/70'
                }`}
              >
                {index === i && !reducedMotion && (
                  <span
                    key={cycle}
                    aria-hidden="true"
                    className="deals-progress absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-[#B98A3E] to-brand-gold"
                    style={{
                      animationDuration: `${AUTO_MS}ms`,
                      animationPlayState: paused || dragging ? 'paused' : 'running',
                    }}
                  />
                )}
                {index === i && reducedMotion && (
                  <span aria-hidden="true" className="absolute inset-0 rounded-full bg-brand-gold" />
                )}
              </button>
            ))}
          </div>

          <button
            onClick={goNext}
            aria-label="Next deal"
            className="w-9 h-9 rounded-full bg-white/80 backdrop-blur border border-brand-gold/50 text-brand-blue-deep flex items-center justify-center shadow-sm hover:bg-brand-gold hover:text-white hover:scale-105 active:scale-95 transition-all"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};
