import { motion } from 'framer-motion';
import { Store, ShieldCheck, MapPin } from 'lucide-react';
import shelfDisplay from '../assets/shelf_display.png';

export default function SupermarketAvailability() {
  const storeTypes = [
    {
      icon: <Store size={22} />,
      title: 'Hypermarkets',
      desc: 'Stocking our complete range of jams and savory thokkus in bulk sizes.'
    },
    {
      icon: <ShieldCheck size={22} />,
      title: 'Supermarkets',
      desc: 'Find us in the breakfast & spread aisles of major local supermarket chains.'
    },
    {
      icon: <MapPin size={22} />,
      title: 'Local Provision Stores',
      desc: 'Making floral-based foods available in your nearby neighborhood stores.'
    }
  ];

  return (
    <section id="availability" className="section bg-white">
      <div className="container">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Text/Content Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 text-left"
          >
            <div className="section-tag" style={{ color: 'var(--leaf-green)', backgroundColor: 'var(--leaf-green-light)', borderColor: 'rgba(90,143,67,0.1)' }}>Retail Availability</div>
            
            <h2 className="section-title font-heading font-extrabold text-earthy-brown mb-6 leading-tight">
              Available Soon Across Supermarkets, Hypermarkets & Local Stores
            </h2>
            
            <p className="text-earthy-light mb-10 leading-relaxed text-base">
              We are working hard to bring FLOFFI's floral spreads to a grocery store near you. Soon, you will be able to buy Gulkhand Jams, Rose Spreads, and spicy traditional Thokkus right off the shelf at standard affordable rates.
            </p>

            {/* List of retail channels */}
            <div className="space-y-6">
              {storeTypes.map((store, idx) => (
                <div key={idx} className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center shadow-sm" style={{ backgroundColor: 'var(--floral-pink-light)', color: 'var(--hibiscus-red)' }}>
                    {store.icon}
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-sm text-earthy-brown mb-1">{store.title}</h4>
                    <p className="text-xs text-earthy-light leading-relaxed">{store.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Availability Newsletter Tag */}
            <div className="mt-10 p-5 rounded-2xl border border-dashed border-pink-300 bg-pink-50/10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-center sm:text-left">
                <h5 className="font-heading font-bold text-sm text-earthy-brown">Want to stock FLOFFI?</h5>
                <p className="text-xs text-earthy-light">Get in touch for wholesale distributorship.</p>
              </div>
              <a href="#footer" className="btn btn-primary py-2 px-5 text-xs font-semibold whitespace-nowrap">
                Contact Partnering
              </a>
            </div>
          </motion.div>

          {/* Visual Column (Supermarket Shelf) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 relative"
          >
            {/* Glowing backdrop elements */}
            <div
              className="absolute -top-10 -right-10 w-40 h-40 rounded-full -z-10 blur-2xl opacity-20"
              style={{ backgroundColor: 'var(--aavaram-yellow)' }}
            />
            <div
              className="absolute -bottom-10 -left-10 w-48 h-48 rounded-full -z-10 blur-3xl opacity-30"
              style={{ backgroundColor: 'var(--floral-pink)' }}
            />

            {/* Shelf Photo Mockup */}
            <div className="rounded-3xl overflow-hidden shadow-2xl border-8 border-bg-cream-dark">
              <img
                src={shelfDisplay}
                alt="FLOFFI jars lined up on modern organic food supermarket shelves"
                className="w-full h-auto object-cover hover:scale-[1.03] transition-transform duration-500"
              />
            </div>
          </motion.div>
          
        </div>
        
      </div>
    </section>
  );
}
