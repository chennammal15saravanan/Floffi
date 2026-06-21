import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, ChevronDown, ChevronUp, CheckCircle, Sparkles } from 'lucide-react';

interface ProductDetail {
  id: string;
  name: string;
  category: 'jams' | 'nectars' | 'thokkus';
  description: string;
  size: string;
  ingredients: string;
  features: string[];
  nutrition: {
    energy: string;
    protein: string;
    carbs: string;
    sugar: string;
    fat: string;
  };
  accentColor: string;
  cardColor: string;
}

interface ProductsPageProps {
  selectedProductId?: string | null;
}

export default function ProductsPage({ selectedProductId }: ProductsPageProps) {
  const [filter, setFilter] = useState<'all' | 'jams' | 'nectars' | 'thokkus'>('all');
  const [expandedProduct, setExpandedProduct] = useState<string | null>(null);

  const products: ProductDetail[] = [
    {
      id: 'gulkhand-jam',
      name: 'Gulkhand Jam',
      category: 'jams',
      description: 'A rich and naturally sweet floral jam made from carefully selected rose petals. FLOFFI Gulkhand Jam offers a smooth texture and refreshing taste that pairs perfectly with bread, desserts, rotis, pancakes, and snacks. Crafted without artificial colors or preservatives for a naturally delightful everyday spread.',
      size: '250g Glass Jar',
      ingredients: 'Sun-cooked Rose Petals (50%), Organic Sugar, Rock Candy, Cardamom Powder, Lemon Juice.',
      features: ['Cooling properties for the body', 'Rich in natural antioxidants', 'Confectionary grade rose petals'],
      nutrition: { energy: '280 kcal', protein: '1.2g', carbs: '68.5g', sugar: '62.0g', fat: '0.1g' },
      accentColor: 'var(--hibiscus-red)',
      cardColor: 'var(--floral-pink-light)'
    },
    {
      id: 'aavaram-jam',
      name: 'Aavaram Jam',
      category: 'jams',
      description: 'A naturally crafted floral jam made from carefully selected Aavaram flowers, offering a unique blend of mild bitterness and natural sweetness. FLOFFI Aavaram Jam delivers a smooth texture and distinctive flavor that pairs perfectly with bread, toast, desserts, and everyday snacks. Made without artificial colors or preservatives for a wholesome and refreshing experience.',
      size: '250g Glass Jar',
      ingredients: 'Aavaram Flower Petals Extract (45%), Raw Honey, Organic Sugar, Pectin, Citric Acid.',
      features: ['Supports skin health', 'Helps regulate blood sugar naturally', 'Zero artificial colors'],
      nutrition: { energy: '265 kcal', protein: '0.8g', carbs: '65.2g', sugar: '58.0g', fat: '0.0g' },
      accentColor: 'var(--aavaram-yellow)',
      cardColor: 'rgba(244, 196, 48, 0.06)'
    },
    {
      id: 'hibiscus-nectar',
      name: 'Hibiscus Nectar Spread',
      category: 'nectars',
      description: 'A vibrant floral nectar spread made using natural hibiscus extracts with a balanced sweet and tangy taste. Its smooth and rich texture makes it perfect for pancakes, toast, waffles, desserts, milkshakes, and breakfast dishes. FLOFFI Hibiscus Nectar Spread is created for modern households looking for natural and flavorful alternatives.',
      size: '220g Glass Jar',
      ingredients: 'Fresh Red Hibiscus Blossom Pulp (48%), Fruit Sugar, Citric Acid, Pectin, Edible Rose Water.',
      features: ['Tangy, refreshing hibiscus flavor', 'Known to support blood pressure control', 'Vibrant natural crimson color'],
      nutrition: { energy: '240 kcal', protein: '1.0g', carbs: '59.0g', sugar: '52.0g', fat: '0.1g' },
      accentColor: 'var(--hibiscus-red)',
      cardColor: 'rgba(200,42,73,0.03)'
    },
    {
      id: 'rose-nectar',
      name: 'Rose Nectar Spread',
      category: 'nectars',
      description: 'A smooth and aromatic floral nectar spread infused with the delicate essence of rose petals. Perfect as a topping, drizzle, or breakfast companion, this naturally inspired spread delivers refreshing floral sweetness with a rich texture and authentic taste without artificial colors or preservatives.',
      size: '220g Glass Jar',
      ingredients: 'Fresh Damask Rose Hydrosol (40%), Beet Sugar, Pectin, Lemon Juice, Natural Beet Extract (for color).',
      features: ['Fragrant and soothing aroma', 'Calming digestive helper', 'Perfect dessert sweetener'],
      nutrition: { energy: '245 kcal', protein: '0.6g', carbs: '60.5g', sugar: '55.0g', fat: '0.0g' },
      accentColor: 'var(--rose-pink)',
      cardColor: 'var(--floral-pink-light)'
    },
    {
      id: 'aavaram-thokku',
      name: 'Aavaram Thokku',
      category: 'thokkus',
      description: 'A traditional-style savory thokku prepared using natural Aavaram flowers blended with authentic spices. With its signature balance of gentle bitterness, spice, and subtle sweetness, FLOFFI Aavaram Thokku brings a bold and unique flavor to rice, dosa, idli, chapati, and daily meals.',
      size: '200g Glass Jar',
      ingredients: 'Dried Aavaram Flowers (35%), Sesame Oil, Tamarind Paste, Red Chillies, Mustard, Fenugreek, Asafoetida, Salt.',
      features: ['Rich traditional South Indian spice', 'Promotes digestive wellness', 'Prepared in wood-pressed sesame oil'],
      nutrition: { energy: '310 kcal', protein: '2.5g', carbs: '28.0g', sugar: '3.0g', fat: '20.5g' },
      accentColor: 'var(--aavaram-yellow)',
      cardColor: 'rgba(244,196,48,0.06)'
    },
    {
      id: 'banana-thokku',
      name: 'Banana Thokku',
      category: 'thokkus',
      description: 'A unique savory blend crafted from ripe bananas and traditional spices for a mildly sweet, tangy, and spicy flavor profile. FLOFFI Banana Thokku adds a distinctive twist to everyday meals and works perfectly as a flavorful side dish, spread, or accompaniment.',
      size: '200g Glass Jar',
      ingredients: 'Banana Flower Blossoms (40%), Ginger, Garlic, Red Chilli Powder, Tamarind, Sesame Oil, Spices, Salt.',
      features: ['High dietary fiber from banana flowers', 'Rich earthy savory flavor', 'Supports stomach health'],
      nutrition: { energy: '290 kcal', protein: '3.0g', carbs: '25.0g', sugar: '4.5g', fat: '18.0g' },
      accentColor: 'var(--leaf-green)',
      cardColor: 'rgba(90, 143, 67, 0.05)'
    },
    {
      id: 'cauliflower-thokku',
      name: 'Cauliflower Thokku',
      category: 'thokkus',
      description: 'A rich and flavorful thokku made from fresh cauliflower blended with aromatic spices and traditional ingredients. FLOFFI Cauliflower Thokku delivers a bold homemade taste that pairs perfectly with rice, dosa, chapati, idli, and snacks for everyday enjoyment.',
      size: '200g Glass Jar',
      ingredients: 'Fresh Cauliflower Florets (45%), Sesame Oil, Chilli Powder, Mustard Seeds, Curry Leaves, Tamarind Juice, Spices, Salt.',
      features: ['Fresh local cauliflower florets', 'Delicious savory pickle taste', 'Excellent with roti, rice & curds'],
      nutrition: { energy: '280 kcal', protein: '2.8g', carbs: '22.0g', sugar: '2.0g', fat: '19.0g' },
      accentColor: 'var(--earthy-brown)',
      cardColor: 'rgba(62, 39, 35, 0.04)'
    }
  ];

  const filteredProducts = filter === 'all' ? products : products.filter(p => p.category === filter);

  const toggleNutrition = (id: string) => {
    setExpandedProduct(expandedProduct === id ? null : id);
  };

  useEffect(() => {
    if (selectedProductId) {
      setExpandedProduct(selectedProductId);
      // Auto-switch filter to match the category of selected product if needed
      const found = products.find(p => p.id === selectedProductId);
      if (found) {
        setFilter(found.category);
      }
      setTimeout(() => {
        const element = document.getElementById(selectedProductId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 300);
    }
  }, [selectedProductId]);

  const renderFlowerSVG = (id: string) => {
    switch (id) {
      case 'gulkhand-jam':
      case 'rose-nectar':
        return (
          <svg viewBox="0 0 64 64" width="85" height="85" className="svg-flower-icon">
            <path d="M32 38C32 46 30 52 28 56" stroke="var(--leaf-green)" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            <path d="M29 44C24 44 21 41 19 37C23 37 28 41 29 44Z" fill="var(--leaf-green)" opacity="0.8" />
            <path d="M31 48C35 48 38 45 40 41C37 41 32 45 31 48Z" fill="var(--leaf-green)" opacity="0.8" />
            <circle cx="32" cy="26" r="16" fill="var(--rose-pink)" />
            <path d="M32 10C24 10 21 17 26 23C20 21 15 27 19 34C26 36 29 30 29 25C29 18 35 12 32 10Z" fill="var(--hibiscus-red)" opacity="0.9" />
            <path d="M32 10C40 10 43 17 38 23C44 21 49 27 45 34C38 36 35 30 35 25C35 18 29 12 32 10Z" fill="var(--hibiscus-red)" opacity="0.8" />
            <circle cx="32" cy="24" r="5" fill="#FFF" opacity="0.3" />
          </svg>
        );
      case 'hibiscus-nectar':
        return (
          <svg viewBox="0 0 64 64" width="85" height="85" className="svg-flower-icon">
            <path d="M32 34V56" stroke="var(--leaf-green)" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            <path d="M32 28C28 17 17 20 21 29C25 36 32 33 32 28Z" fill="var(--hibiscus-red)" />
            <path d="M32 28C36 17 47 20 43 29C39 36 32 33 32 28Z" fill="var(--hibiscus-red)" opacity="0.95" />
            <path d="M32 28C23 33 25 44 33 42C40 40 35 33 32 28Z" fill="var(--hibiscus-red)" opacity="0.9" />
            <path d="M32 28C41 33 39 44 31 42C24 40 29 33 32 28Z" fill="var(--hibiscus-red)" opacity="0.85" />
            <path d="M32 28V12" stroke="var(--aavaram-yellow)" strokeWidth="2" strokeLinecap="round" fill="none" />
            <circle cx="32" cy="11" r="2.5" fill="var(--aavaram-yellow)" />
            <circle cx="29" cy="14" r="1.2" fill="var(--aavaram-yellow)" />
            <circle cx="35" cy="14" r="1.2" fill="var(--aavaram-yellow)" />
          </svg>
        );
      case 'aavaram-jam':
      case 'aavaram-thokku':
        return (
          <svg viewBox="0 0 64 64" width="85" height="85" className="svg-flower-icon">
            <path d="M32 40V56" stroke="var(--leaf-green)" strokeWidth="2" fill="none" />
            <g transform="translate(32, 24)">
              <circle cx="0" cy="0" r="9" fill="var(--aavaram-yellow)" />
              <circle cx="-7" cy="-7" r="6" fill="var(--aavaram-yellow)" opacity="0.9" />
              <circle cx="7" cy="-7" r="6" fill="var(--aavaram-yellow)" opacity="0.9" />
              <circle cx="-9" cy="3" r="6" fill="var(--aavaram-yellow)" opacity="0.8" />
              <circle cx="9" cy="3" r="6" fill="var(--aavaram-yellow)" opacity="0.8" />
              <circle cx="0" cy="0" r="2" fill="var(--earthy-brown)" />
              <circle cx="-7" cy="-7" r="1.5" fill="var(--earthy-brown)" />
              <circle cx="7" cy="-7" r="1.5" fill="var(--earthy-brown)" />
              <circle cx="-9" cy="3" r="1.5" fill="var(--earthy-brown)" />
              <circle cx="9" cy="3" r="1.5" fill="var(--earthy-brown)" />
            </g>
          </svg>
        );
      case 'banana-thokku':
        return (
          <svg viewBox="0 0 64 64" width="85" height="85" className="svg-flower-icon">
            <path d="M15 45C22 38 29 17 47 12C41 23 34 43 18 49Z" fill="var(--leaf-green)" />
            <path d="M15 45C26 36 34 25 47 12" stroke="var(--leaf-green-light)" strokeWidth="1.8" fill="none" opacity="0.5" />
            <path d="M26 28L21 30" stroke="var(--leaf-green-light)" strokeWidth="1.2" opacity="0.5" />
            <path d="M31 23L26 25" stroke="var(--leaf-green-light)" strokeWidth="1.2" opacity="0.5" />
            <path d="M36 18L31 20" stroke="var(--leaf-green-light)" strokeWidth="1.2" opacity="0.5" />
          </svg>
        );
      case 'cauliflower-thokku':
        return (
          <svg viewBox="0 0 64 64" width="85" height="85" className="svg-flower-icon">
            <path d="M16 35C14 28 21 19 32 21C43 19 50 28 48 35C43 45 21 45 16 35Z" fill="var(--leaf-green)" opacity="0.85" />
            <circle cx="32" cy="27" r="10" fill="var(--bg-cream-dark)" />
            <circle cx="25" cy="27" r="7" fill="var(--bg-cream-dark)" />
            <circle cx="39" cy="27" r="7" fill="var(--bg-cream-dark)" />
            <circle cx="32" cy="20" r="7" fill="var(--bg-cream-dark)" />
            <circle cx="29" cy="24" r="2.5" fill="#FFF" opacity="0.4" />
            <circle cx="35" cy="24" r="2.5" fill="#FFF" opacity="0.4" />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <div className="pt-24 bg-white relative">
      {/* Background scent blurs */}
      <div className="ambient-glow-blob" style={{ backgroundColor: 'var(--floral-pink)', width: '350px', height: '350px', top: '10%', left: '5%' }} />
      <div className="ambient-glow-blob" style={{ backgroundColor: 'var(--aavaram-yellow)', width: '300px', height: '300px', bottom: '20%', right: '5%' }} />

      {/* Banner */}
      <section className="py-20 bg-cream-dark relative overflow-hidden" style={{ backgroundColor: 'var(--bg-cream-dark)' }}>
        <div className="container text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white rounded-full mb-4 shadow-sm">
            <Sparkles size={14} style={{ color: 'var(--hibiscus-red)' }} />
            <span className="font-heading text-xs font-extrabold uppercase tracking-wider text-earthy-light">The Floffi Range</span>
          </div>
          <h1 className="font-heading font-extrabold text-earthy-brown mb-5">Our Products</h1>
          <p className="text-base text-earthy-light max-w-2xl mx-auto leading-relaxed">
            Browse our full family of floral jams, spreads, and traditional thokkus. Made with real flowers, sun-cured techniques, and natural ingredients.
          </p>
        </div>
      </section>

      {/* Catalog & Filters */}
      <section className="section relative z-10">
        <div className="container">
          
          {/* Category Filter Tabs */}
          <div className="flex justify-center mb-16">
            <div className="product-categories-tab-box">
              {[
                { id: 'all', name: 'All Products' },
                { id: 'jams', name: 'Premium Jams' },
                { id: 'nectars', name: 'Nectar Spreads' },
                { id: 'thokkus', name: 'Chutneys & Thokkus' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setFilter(tab.id as any)}
                  className={`product-categories-tab ${filter === tab.id ? 'active' : ''}`}
                  style={{
                    color: 'var(--earthy-light)'
                  }}
                >
                  {tab.name}
                </button>
              ))}
            </div>
          </div>

          {/* Catalog list */}
          <div className="space-y-10 max-w-5xl mx-auto">
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product, idx) => (
                <motion.div
                  key={product.id}
                  id={product.id}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -30 }}
                  transition={{ duration: 0.5, delay: idx * 0.05 }}
                  className="product-card p-8 md:p-10 rounded-[32px] text-left"
                  style={{
                    backgroundColor: product.cardColor,
                    border: '1px solid rgba(62,39,35,0.06)',
                    boxShadow: 'var(--card-shadow)'
                  }}
                >
                  {/* Side-by-side Layout on Desktop */}
                  <div className="flex flex-col md:flex-row gap-8 items-center">
                    
                    {/* SVG Illustration Container Column */}
                    <div
                      className="w-full md:w-[160px] flex justify-center items-center py-6 rounded-2xl shadow-inner flex-shrink-0"
                      style={{
                        backgroundColor: 'var(--white)',
                        minHeight: '140px',
                        border: '1px solid rgba(62,39,35,0.04)'
                      }}
                    >
                      {renderFlowerSVG(product.id)}
                    </div>

                    {/* Details Column */}
                    <div className="flex-grow space-y-5 w-full">
                      <div className="flex flex-wrap items-center justify-between gap-4">
                        <div>
                          <h2 className="font-heading font-extrabold text-2xl text-earthy-brown mb-1">
                            {product.name}
                          </h2>
                          <span className="text-xs font-semibold text-earthy-light uppercase tracking-wider">
                            {product.size}
                          </span>
                        </div>
                        <a href="#availability" className="btn btn-primary py-2.5 px-6 text-xs gap-2 border-none" style={{ backgroundColor: product.accentColor, borderRadius: '12px' }}>
                          <ShoppingBag size={14} />
                          Find Near You
                        </a>
                      </div>

                      <p className="text-sm md:text-base text-earthy-light leading-relaxed">
                        {product.description}
                      </p>

                      <div className="p-4 rounded-xl bg-white/40 border border-white/50">
                        <h4 className="font-heading font-bold text-xs text-earthy-brown uppercase tracking-wider mb-1">Ingredients:</h4>
                        <p className="text-xs text-earthy-light leading-relaxed">{product.ingredients}</p>
                      </div>

                      {/* Features list */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 py-1">
                        {product.features.map((feat, fidx) => (
                          <div key={fidx} className="flex items-center gap-2 text-xs font-bold text-earthy-brown">
                            <CheckCircle size={14} className="text-leaf-green" style={{ color: 'var(--leaf-green)' }} />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>

                      {/* Nutrition Facts Expandable Table */}
                      <div className="border-t border-earthy-brown/10 pt-4" style={{ borderTop: '1px solid rgba(62,39,35,0.08)' }}>
                        <button
                          onClick={() => toggleNutrition(product.id)}
                          className="flex items-center gap-1.5 text-xs font-bold bg-transparent border-none cursor-pointer focus:outline-none transition-colors"
                          style={{ color: product.accentColor }}
                        >
                          {expandedProduct === product.id ? (
                            <>
                              <span>Hide Nutrition Facts</span>
                              <ChevronUp size={14} />
                            </>
                          ) : (
                            <>
                              <span>View Nutrition Facts (per 100g)</span>
                              <ChevronDown size={14} />
                            </>
                          )}
                        </button>

                        <AnimatePresence>
                          {expandedProduct === product.id && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3 }}
                              className="overflow-hidden mt-4"
                            >
                              <table className="w-full text-left text-xs border-collapse max-w-md bg-white rounded-xl shadow-sm overflow-hidden border border-earthy-brown/5">
                                <thead>
                                  <tr className="bg-earthy-brown/5 text-earthy-brown font-bold border-b border-earthy-brown/10">
                                    <th className="py-2.5 px-4">Nutrient</th>
                                    <th className="py-2.5 px-4 text-right">Value</th>
                                  </tr>
                                </thead>
                                <tbody className="text-earthy-light font-medium">
                                  <tr className="border-b border-earthy-brown/5">
                                    <td className="py-2 px-4">Energy</td>
                                    <td className="py-2 px-4 text-right">{product.nutrition.energy}</td>
                                  </tr>
                                  <tr className="border-b border-earthy-brown/5">
                                    <td className="py-2 px-4">Protein</td>
                                    <td className="py-2 px-4 text-right">{product.nutrition.protein}</td>
                                  </tr>
                                  <tr className="border-b border-earthy-brown/5">
                                    <td className="py-2 px-4">Total Carbohydrates</td>
                                    <td className="py-2 px-4 text-right">{product.nutrition.carbs}</td>
                                  </tr>
                                  <tr className="border-b border-earthy-brown/5">
                                    <td className="py-2 px-4">  Sugar</td>
                                    <td className="py-2 px-4 text-right">{product.nutrition.sugar}</td>
                                  </tr>
                                  <tr>
                                    <td className="py-2 px-4">Total Fat</td>
                                    <td className="py-2 px-4 text-right">{product.nutrition.fat}</td>
                                  </tr>
                                </tbody>
                              </table>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </div>
  );
}
