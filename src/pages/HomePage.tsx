import React, { useEffect } from 'react';
import { HeroSection } from '../components/home/HeroSection';
import { WeeklyTrioDealSection } from '../components/home/WeeklyTrioDealSection';
import { DecemberOfferDealSection } from '../components/home/DecemberOfferDealSection';
import { ShopCatalogue } from '../components/shop/ShopCatalogue';
import { CustomerReviews } from '../components/home/CustomerReviews';
import { WhyBinIrfan } from '../components/home/WhyBinIrfan';
import { PackagingShowcaseSection } from '../components/home/PackagingShowcaseSection';
import { GuidesPreviewSection } from '../components/home/GuidesPreviewSection';
import { InstagramSection } from '../components/home/InstagramSection';
import { SEOHead } from '../components/common/SEOHead';
import { getStoreSchema, DEFAULT_SEO } from '../config/seo';

export const HomePage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="space-y-0">
      <SEOHead
        title={DEFAULT_SEO.title}
        description={DEFAULT_SEO.description}
        canonicalPath="/"
        schema={getStoreSchema()}
      />

      {/* 1. Sleek Brand Hero Section with Direct Scroll to Catalogue */}
      <HeroSection />

      {/* 2. December Offer Deal (11 new 50ml articles) — top deal position */}
      <DecemberOfferDealSection />

      {/* 3. Monthly Trio Bundle Deal (Invictus Victory + Erba Pura + Gucci Flora) */}
      <WeeklyTrioDealSection />

      {/* 3. Direct E-Commerce Catalogue */}
      <ShopCatalogue
        showHeading={true}
        title="Artisanal Fragrance Collection"
        subtitle="Explore our complete catalogue of 35% Extrait De Parfum creations, physical atelier flacons, and gift sets."
        badgeText="Shop Directly"
      />

      {/* 3. Social Proof & Customer Reviews */}
      <CustomerReviews />

      {/* 4. Why Bin Irfan Artisanal Standard */}
      <WhyBinIrfan />

      {/* 5. Luxury Bottle & Presentation Box Showcase */}
      <PackagingShowcaseSection />

      {/* 6. Fragrance Buyer Guides & Knowledge Base */}
      <GuidesPreviewSection />

      {/* 7. Instagram & Community Proof */}
      <InstagramSection />
    </div>
  );
};
