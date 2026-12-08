import React, { useEffect, useState } from 'react';
import { WhatsAppIcon } from './WhatsAppIcon';

/**
 * Floating WhatsApp order button, mounted once in App so it appears on
 * every page (bottom-right). Smart-hide: when the footer scrolls into
 * view it fades/scales out, so two WhatsApp buttons never show together;
 * it reappears smoothly when scrolling away from the footer.
 * Sits above the mobile sticky bar; z-40 keeps it under the cart drawer,
 * modals and mobile menu (all z-50).
 */
export const FloatingWhatsAppButton: React.FC = () => {
  const [footerVisible, setFooterVisible] = useState(false);

  useEffect(() => {
    const footer = document.querySelector('footer');
    if (!footer || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => setFooterVisible(entries.some((entry) => entry.isIntersecting)),
      { threshold: 0.05 }
    );
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  const message = encodeURIComponent(
    'Assalam-o-Alaikum Bin Irfan Fragrances, I would like to inquire about your perfumes and place an order.'
  );

  return (
    <a
      href={`https://wa.me/923215186400?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Order on WhatsApp"
      aria-hidden={footerVisible}
      tabIndex={footerVisible ? -1 : 0}
      className={`wa-float group fixed right-4 bottom-24 lg:right-6 lg:bottom-6 z-40 flex items-center rounded-full bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 text-white shadow-[0_10px_28px_rgba(16,185,129,0.45)] transition-all duration-300 ease-out hover:scale-105 active:scale-95 ${
        footerVisible
          ? 'opacity-0 translate-y-4 scale-50 pointer-events-none'
          : 'opacity-100 translate-y-0 scale-100'
      }`}
    >
      <span className="wa-float-ring absolute inset-0 rounded-full bg-emerald-400/50" aria-hidden="true" />
      <span className="relative flex items-center justify-center w-14 h-14 shrink-0">
        <WhatsAppIcon className="w-7 h-7" />
      </span>
      <span className="relative hidden lg:inline-block overflow-hidden whitespace-nowrap max-w-0 opacity-0 group-hover:max-w-[170px] group-hover:opacity-100 group-hover:pr-5 transition-all duration-300 text-sm font-bold tracking-wide">
        Order on WhatsApp
      </span>
    </a>
  );
};

export default FloatingWhatsAppButton;
