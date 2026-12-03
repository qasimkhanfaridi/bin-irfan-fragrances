import React, { useEffect } from 'react';
import { ShopCatalogue } from '../components/shop/ShopCatalogue';
import { WeeklyTrioDealSection } from '../components/home/WeeklyTrioDealSection';
import { SEOHead } from '../components/common/SEOHead';

export const ShopPage: React.FC = () => {
  useEffect(() => {
    document.title = "Shop All Luxury Fragrances | Bin Irfan Fragrances";
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen py-2 sm:py-4">
      <SEOHead
        title="Shop All Luxury Fragrances & Extrait De Parfum"
        description="Browse the complete Bin Irfan Fragrances collection. Handcrafted 35% concentration Extrait de Parfum flacons with Same-Day Delivery in Rawalpindi & Islamabad on 100% Advance Payment."
        keywords="shop perfumes online Pakistan, Bin Irfan Fragrances collection, buy Extrait de parfum Rawalpindi, fragrance catalogue Pakistan, advance payment perfume"
        canonicalPath="/shop"
      />
      
      <WeeklyTrioDealSection />

      <ShopCatalogue
        showHeading={true}
        title="Artisanal Fragrance Collection"
        subtitle="Explore our collection of pure 35% Extrait De Parfum formulations, monthly trio deals, physical atelier creations, and gift bundles."
        badgeText="The Complete Catalogue"
      />
    </div>
  );
};
