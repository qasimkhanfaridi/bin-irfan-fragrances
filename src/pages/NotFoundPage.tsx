import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { SEOHead } from '../components/common/SEOHead';

/**
 * Shown for any address that is not a real page. The server returns it with a
 * 404 status (dist/404.html), and it is marked noindex so search engines drop it.
 */
export const NotFoundPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4 py-16 bg-brand-light-bg">
      <SEOHead
        title="Page not found"
        description="This page does not exist. Browse the Bin Irfan Fragrances collection or contact us on WhatsApp."
        robots="noindex, follow"
      />
      <div className="max-w-md text-center">
        <p className="text-xs font-bold uppercase tracking-widest text-brand-gold-dark">Error 404</p>
        <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-brand-blue-deep">Page not found</h1>
        <p className="mt-3 text-sm text-slate-600">
          The page you are looking for has moved or never existed. Try the shop, or message us on WhatsApp and we will help you find your scent.
        </p>
        <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/shop"
            className="px-6 py-3 rounded-xl bg-brand-blue-deep text-white text-xs font-bold uppercase tracking-wider hover:bg-slate-900 transition-colors"
          >
            Shop all fragrances
          </Link>
          <Link
            to="/"
            className="px-6 py-3 rounded-xl border border-slate-300 text-brand-blue-deep text-xs font-bold uppercase tracking-wider hover:border-brand-gold transition-colors"
          >
            Back to home
          </Link>
        </div>
      </div>
    </div>
  );
};
