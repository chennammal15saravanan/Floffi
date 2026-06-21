import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle } from 'lucide-react';
import floffiLogo from '../assets/floffi_logo.png';

interface FooterProps {
  onNavigate: (page: 'home' | 'story' | 'products') => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setIsSubscribed(true);
      setEmail('');
      setTimeout(() => setIsSubscribed(false), 5000);
    }
  };

  return (
    <footer id="footer" className="bg-earthy-brown text-white pt-16 pb-8" style={{ backgroundColor: 'var(--earthy-brown)' }}>
      <div className="container">
        
        {/* Footer Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-12">
          
          {/* Brand Info Column */}
          <div className="md:col-span-4 text-left">
            <button
              onClick={() => onNavigate('home')}
              className="bg-transparent border-none cursor-pointer focus:outline-none p-0 block mb-6"
            >
              <img src={floffiLogo} alt="FLOFFI Logo" style={{ height: '44px', objectFit: 'contain' }} />
            </button>
            <p className="text-sm text-pink-100/70 mb-6 max-w-sm">
              Naturally crafted floral-based jams, spreads, sauces, and chutneys made without artificial colors or preservatives. Bringing floral goodness to daily households.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 hover:bg-floral-pink hover:text-earthy-brown transition-colors flex items-center justify-center text-white/90" aria-label="Instagram">
                <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="w-4.5 h-4.5" style={{ width: '18px', height: '18px' }}><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 hover:bg-floral-pink hover:text-earthy-brown transition-colors flex items-center justify-center text-white/90" aria-label="Facebook">
                <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="w-4.5 h-4.5" style={{ width: '18px', height: '18px' }}><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 hover:bg-floral-pink hover:text-earthy-brown transition-colors flex items-center justify-center text-white/90" aria-label="Twitter">
                <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="w-4.5 h-4.5" style={{ width: '18px', height: '18px' }}><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
              </a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="md:col-span-3 text-left">
            <h4 className="font-heading font-bold text-sm uppercase tracking-wider mb-6 text-floral-pink" style={{ color: 'var(--floral-pink)' }}>
              Explore
            </h4>
            <ul className="space-y-3 text-sm text-pink-100/70">
              <li><button onClick={() => onNavigate('home')} className="bg-transparent border-none cursor-pointer p-0 text-left text-pink-100/70 hover:text-white hover:translate-x-1 inline-block transition-transform focus:outline-none">Home</button></li>
              <li><button onClick={() => onNavigate('story')} className="bg-transparent border-none cursor-pointer p-0 text-left text-pink-100/70 hover:text-white hover:translate-x-1 inline-block transition-transform focus:outline-none">About FLOFFI</button></li>
              <li><button onClick={() => onNavigate('products')} className="bg-transparent border-none cursor-pointer p-0 text-left text-pink-100/70 hover:text-white hover:translate-x-1 inline-block transition-transform focus:outline-none">Our Products</button></li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="md:col-span-5 text-left">
            <h4 className="font-heading font-bold text-sm uppercase tracking-wider mb-6 text-floral-pink" style={{ color: 'var(--floral-pink)' }}>
              Newsletter
            </h4>
            <p className="text-xs text-pink-100/70 mb-4">
              Get notified when we stock in supermarkets near you and receive exclusive discounts!
            </p>

            <AnimatePresence mode="wait">
              {!isSubscribed ? (
                <motion.form
                  key="subscribe-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="relative flex items-center"
                >
                  <input
                    type="email"
                    required
                    placeholder="Your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-white/10 border border-white/20 rounded-full py-3 pl-4 pr-12 text-sm text-white placeholder-pink-100/40 focus:outline-none focus:border-floral-pink transition-colors"
                  />
                  <button
                    type="submit"
                    className="absolute right-1.5 p-2 bg-floral-pink hover:bg-rose-pink transition-colors rounded-full text-earthy-brown border-none cursor-pointer"
                    style={{ backgroundColor: 'var(--floral-pink)' }}
                  >
                    <Send size={14} />
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="subscribe-success"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-2 p-3 bg-white/10 rounded-2xl border border-pink-300/30 text-floral-pink-light"
                >
                  <CheckCircle size={18} className="text-floral-pink" style={{ color: 'var(--floral-pink)' }} />
                  <span className="text-xs font-semibold">Thank you for subscribing!</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

        {/* Footer Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-pink-100/50">
            &copy; {new Date().getFullYear()} FLOFFI Foods Pvt. Ltd. All rights reserved.
          </p>
          <p className="text-xs text-pink-100/50 italic font-heading">
            “Naturally Crafted Floral Goodness”
          </p>
        </div>

      </div>
    </footer>
  );
}
