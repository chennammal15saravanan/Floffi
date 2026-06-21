import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import floffiBookJam from '../assets/floffi_book_jam.png';
import floffiBookNectar from '../assets/floffi_book_nectar.png';
import floffiBookThokku from '../assets/floffi_book_thokku.png';
import floffiLogo from '../assets/floffi_logo.png';

interface Slide {
  id: number;
  image: string;
  alt: string;
  headline: string[];
  subheadline: string;
}

export default function Hero({ onNavigate }: { onNavigate: (page: 'home' | 'story' | 'products') => void }) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides: Slide[] = [
    {
      id: 1,
      image: floffiBookJam,
      alt: 'FLOFFI Jams - Naturally Flavorful Floral Foods',
      headline: ['NATURALLY', 'FLAVORFUL', 'FLORAL FOODS'],
      subheadline: 'Healthy jams, nectar spreads & chutneys crafted from natural floral ingredients.'
    },
    {
      id: 2,
      image: floffiBookNectar,
      alt: 'FLOFFI Nectars - Vibrant Rich Floral Nectars',
      headline: ['VIBRANT', 'RICH FLORAL', 'NECTAR SPREADS'],
      subheadline: 'Delicate spreads cooked with organic hibiscus and rose blossoms, 100% natural.'
    },
    {
      id: 3,
      image: floffiBookThokku,
      alt: 'FLOFFI Thokkus - Traditional Spicy Savory Thokkus',
      headline: ['TRADITIONAL', 'SPICY SAVORY', 'THOKKUS'],
      subheadline: 'Authentic wood-pressed spice blends with healthy banana and cauliflower blossoms.'
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const slide = slides[currentSlide];

  return (
    <section id="home" className="hero-section">
      <div className="hero-slider">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="hero-slide-container"
            onClick={() => onNavigate('products')}
          >
            {/* Background book image */}
            <img
              src={slide.image}
              alt={slide.alt}
              className="hero-slide-img"
            />

            {/* Float Typography Overlay */}
            <div className="hero-text-overlay">
              <img src={floffiLogo} alt="FLOFFI Logo" style={{ height: 'clamp(14px, 3.5vw, 42px)', objectFit: 'contain', marginBottom: '4%' }} />
              <h1 className="hero-overlay-title">
                {slide.headline.map((line, idx) => (
                  <span key={idx} style={{ display: 'block' }}>
                    {line}
                  </span>
                ))}
              </h1>
              <p className="hero-overlay-desc">
                {slide.subheadline}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation arrows */}
        <button
          onClick={handlePrev}
          className="hero-nav-btn hero-nav-btn-left"
          aria-label="Previous slide"
        >
          <ChevronLeft size={24} />
        </button>

        <button
          onClick={handleNext}
          className="hero-nav-btn hero-nav-btn-right"
          aria-label="Next slide"
        >
          <ChevronRight size={24} />
        </button>

        {/* Indicators */}
        <div className="hero-dots">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`hero-dot ${currentSlide === idx ? 'active' : ''}`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
