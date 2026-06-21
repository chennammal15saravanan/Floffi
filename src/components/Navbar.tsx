import { useState } from 'react';
import { Menu, X, Search, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import floffiLogo from '../assets/floffi_logo.png';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: 'home' | 'story' | 'products', productId?: string) => void;
}

export default function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isProductsHovered, setIsProductsHovered] = useState(false);
  const [isMobileProductsOpen, setIsMobileProductsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onNavigate('products');
      setSearchQuery('');
    }
  };

  return (
    <>
      <header className="header">
        <div className="header-container container">
          
          {/* Left: Logo & Nav Links */}
          <div className="nav-left">
            <button
              onClick={() => onNavigate('home')}
              className="logo-btn"
            >
              <img src={floffiLogo} alt="FLOFFI Logo" style={{ height: '36px', objectFit: 'contain' }} />
            </button>

            {/* Desktop Navigation Link Buttons */}
            <nav className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
              
              {/* Products link with hover Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setIsProductsHovered(true)}
                onMouseLeave={() => setIsProductsHovered(false)}
                style={{ height: '100%', display: 'flex', alignItems: 'center' }}
              >
                <button
                  onClick={() => onNavigate('products')}
                  className={`nav-link ${currentPage === 'products' ? 'active' : ''}`}
                  style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}
                >
                  PRODUCTS
                  <ChevronDown
                    size={13}
                    style={{
                      transform: isProductsHovered ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 0.2s ease',
                      marginTop: '1px'
                    }}
                  />
                </button>

                {/* Dropdown Menu (frosted container) */}
                <AnimatePresence>
                  {isProductsHovered && (
                    <motion.div
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 15 }}
                      transition={{ duration: 0.2 }}
                      className="dropdown-menu-card"
                    >
                      {/* Jams */}
                      <div className="dropdown-column">
                        <h5 className="dropdown-heading">
                          Jams
                        </h5>
                        <ul className="dropdown-list">
                          <li>
                            <button 
                              onClick={() => { onNavigate('products', 'gulkhand-jam'); setIsProductsHovered(false); }}
                              className="dropdown-item-btn"
                            >
                              Gulkhand Jam
                            </button>
                          </li>
                          <li>
                            <button 
                              onClick={() => { onNavigate('products', 'aavaram-jam'); setIsProductsHovered(false); }}
                              className="dropdown-item-btn"
                            >
                              Aavaram Jam
                            </button>
                          </li>
                        </ul>
                      </div>

                      {/* Nectars */}
                      <div className="dropdown-column">
                        <h5 className="dropdown-heading">
                          Nectars
                        </h5>
                        <ul className="dropdown-list">
                          <li>
                            <button 
                              onClick={() => { onNavigate('products', 'hibiscus-nectar'); setIsProductsHovered(false); }}
                              className="dropdown-item-btn"
                            >
                              Hibiscus Nectar
                            </button>
                          </li>
                          <li>
                            <button 
                              onClick={() => { onNavigate('products', 'rose-nectar'); setIsProductsHovered(false); }}
                              className="dropdown-item-btn"
                            >
                              Rose Nectar
                            </button>
                          </li>
                        </ul>
                      </div>

                      {/* Thokkus */}
                      <div className="dropdown-column">
                        <h5 className="dropdown-heading">
                          Thokkus
                        </h5>
                        <ul className="dropdown-list">
                          <li>
                            <button 
                              onClick={() => { onNavigate('products', 'aavaram-thokku'); setIsProductsHovered(false); }}
                              className="dropdown-item-btn"
                            >
                              Aavaram Thokku
                            </button>
                          </li>
                          <li>
                            <button 
                              onClick={() => { onNavigate('products', 'banana-thokku'); setIsProductsHovered(false); }}
                              className="dropdown-item-btn"
                            >
                              Banana Thokku
                            </button>
                          </li>
                          <li>
                            <button 
                              onClick={() => { onNavigate('products', 'cauliflower-thokku'); setIsProductsHovered(false); }}
                              className="dropdown-item-btn"
                            >
                              Cauliflower Thokku
                            </button>
                          </li>
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Story Link */}
              <button
                onClick={() => onNavigate('story')}
                className={`nav-link ${currentPage === 'story' ? 'active' : ''}`}
              >
                ABOUT FLOFFI
              </button>
            </nav>
          </div>

          {/* Right: Actions (Buy Online & Search) */}
          <div className="nav-right">
            <button
              onClick={() => onNavigate('products')}
              className="buy-online-btn"
            >
              BUY ONLINE
            </button>

            <form onSubmit={handleSearchSubmit} className="search-form">
              <span className="search-icon">
                <Search size={15} />
              </span>
              <input
                type="text"
                placeholder="Search products, recipes"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="search-input"
              />
            </form>
          </div>

          {/* Mobile Menu Icon Button */}
          <button
            onClick={() => setIsOpen(true)}
            className="mobile-toggle"
            aria-label="Open menu"
          >
            <Menu size={24} />
          </button>
        </div>
      </header>

      {/* Mobile Drawer menu */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="modal-overlay md:hidden"
              style={{ zIndex: 110 }}
            />

            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 z-50 w-[280px] bg-white p-6 shadow-2xl flex flex-col md:hidden"
              style={{
                zIndex: 120,
                borderLeft: '4px solid var(--hibiscus-red)',
              }}
            >
              <div className="flex items-center justify-between mb-8">
                <button
                  onClick={() => {
                    onNavigate('home');
                    setIsOpen(false);
                  }}
                  className="logo-btn"
                >
                  <img src={floffiLogo} alt="FLOFFI Logo" style={{ height: '36px', objectFit: 'contain' }} />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="mobile-toggle"
                  style={{ display: 'block' }}
                  aria-label="Close menu"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Mobile Search */}
              <form onSubmit={handleSearchSubmit} className="search-form mb-6">
                <span className="search-icon">
                  <Search size={16} />
                </span>
                <input
                  type="text"
                  placeholder="Search products, recipes"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="w-full search-input"
                />
              </form>

              <nav className="flex flex-col gap-5 mb-8 text-left">
                
                {/* Mobile Products Expandable List */}
                <div className="flex flex-col">
                  <button
                    onClick={() => setIsMobileProductsOpen(!isMobileProductsOpen)}
                    className={`nav-link text-left text-base flex justify-between items-center w-full py-1 ${
                      currentPage === 'products' ? 'active' : ''
                    }`}
                  >
                    <span>PRODUCTS</span>
                    <ChevronDown 
                      size={15} 
                      style={{ 
                        transform: isMobileProductsOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.2s ease'
                      }} 
                    />
                  </button>

                  <AnimatePresence>
                    {isMobileProductsOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden pl-4 flex flex-col gap-3.5 mt-2"
                        style={{ borderLeft: '1.5px solid rgba(62,39,35,0.1)' }}
                      >
                        {/* Jams Sub-List */}
                        <div className="mobile-dropdown-column">
                          <span className="mobile-dropdown-heading">Jams</span>
                          <button onClick={() => { onNavigate('products', 'gulkhand-jam'); setIsOpen(false); }} className="mobile-dropdown-item-btn">Gulkhand Jam</button>
                          <button onClick={() => { onNavigate('products', 'aavaram-jam'); setIsOpen(false); }} className="mobile-dropdown-item-btn">Aavaram Jam</button>
                        </div>

                        {/* Nectars Sub-List */}
                        <div className="mobile-dropdown-column">
                          <span className="mobile-dropdown-heading">Nectars</span>
                          <button onClick={() => { onNavigate('products', 'hibiscus-nectar'); setIsOpen(false); }} className="mobile-dropdown-item-btn">Hibiscus Nectar</button>
                          <button onClick={() => { onNavigate('products', 'rose-nectar'); setIsOpen(false); }} className="mobile-dropdown-item-btn">Rose Nectar</button>
                        </div>

                        {/* Thokkus Sub-List */}
                        <div className="mobile-dropdown-column">
                          <span className="mobile-dropdown-heading">Thokkus</span>
                          <button onClick={() => { onNavigate('products', 'aavaram-thokku'); setIsOpen(false); }} className="mobile-dropdown-item-btn">Aavaram Thokku</button>
                          <button onClick={() => { onNavigate('products', 'banana-thokku'); setIsOpen(false); }} className="mobile-dropdown-item-btn">Banana Thokku</button>
                          <button onClick={() => { onNavigate('products', 'cauliflower-thokku'); setIsOpen(false); }} className="mobile-dropdown-item-btn">Cauliflower Thokku</button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* About FLOFFI Link */}
                <button
                  onClick={() => {
                    onNavigate('story');
                    setIsOpen(false);
                  }}
                  className={`nav-link text-left text-base py-1 ${
                    currentPage === 'story' ? 'active' : ''
                  }`}
                >
                  ABOUT FLOFFI
                </button>
              </nav>

              <div className="mt-auto">
                <button
                  onClick={() => {
                    onNavigate('products');
                    setIsOpen(false);
                  }}
                  className="btn btn-primary w-full py-3"
                  style={{ backgroundColor: 'var(--hibiscus-red)', borderRadius: '12px' }}
                >
                  BUY ONLINE
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
