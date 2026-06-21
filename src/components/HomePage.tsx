import { ShoppingBag, BookOpen } from 'lucide-react';
import Hero from './Hero';
import AboutUs from './AboutUs';
import ProductCategories from './ProductCategories';
import WhyChooseUs from './WhyChooseUs';
import MissionVision from './MissionVision';
import SupermarketAvailability from './SupermarketAvailability';

interface HomePageProps {
  onNavigate: (page: 'home' | 'story' | 'products') => void;
}

export default function HomePage({ onNavigate }: HomePageProps) {
  return (
    <>
      {/* Hero auto-rotating banner carousel */}
      <Hero onNavigate={onNavigate} />

      {/* About Us Brand Teaser */}
      <div className="relative">
        <AboutUs />
        <div className="container pb-16 text-center mt-[-40px] relative z-20">
          <button
            onClick={() => onNavigate('story')}
            className="btn btn-secondary py-3 px-8 text-sm gap-2"
            style={{ borderRadius: '12px' }}
          >
            <BookOpen size={16} />
            Read Full Brand Story
          </button>
        </div>
      </div>

      {/* Why Choose Us Section */}
      <WhyChooseUs />

      {/* Product categories teaser showcase */}
      <div className="relative">
        <ProductCategories onNavigate={onNavigate} />
        <div className="container pb-16 text-center mt-[-40px] relative z-20">
          <button
            onClick={() => onNavigate('products')}
            className="btn btn-primary py-3 px-8 text-sm gap-2"
            style={{ borderRadius: '12px' }}
          >
            <ShoppingBag size={16} />
            View Complete Product Catalog
          </button>
        </div>
      </div>

      {/* Mission & Vision Section */}
      <MissionVision />

      {/* Supermarket Retail Shelf Sourcing */}
      <SupermarketAvailability />
    </>
  );
}
