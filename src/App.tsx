import { useState, useMemo, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import ProductDetail from './components/ProductDetail';
import CategoryFilter from './components/CategoryFilter';
import FiveMAI from './components/FiveMAI';
import TermsOfService from './components/TermsOfService';
import PrivacyPolicy from './components/PrivacyPolicy';
import RefundPolicy from './components/RefundPolicy';
import Documentation from './components/Documentation';
import SupportPage from './components/SupportPage';
import ContactUs from './components/ContactUs';
import { Product, Category } from './types';
import { motion, AnimatePresence } from 'motion/react';
import { Github, Twitter, MessageSquare, ExternalLink, Star, Mail } from 'lucide-react';

const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Horizon Advanced HUD',
    description: 'A sleek, modern, and highly optimized HUD for ESX/QB-Core. Includes status bars, vehicle HUD, and customizable layouts.',
    longDescription: 'Experience the next generation of server interfaces with the Horizon Advanced HUD. Designed for maximum performance and visual clarity, this HUD provides players with all essential information without cluttering the screen. It features a dynamic vehicle HUD that only appears when driving, customizable status bars for hunger, thirst, and health, and a built-in compass system. Built with React and optimized to run at 0.01ms even in high-stress situations.',
    price: 19.99,
    category: 'Scripts',
    image: 'https://picsum.photos/seed/hud/800/450',
    screenshots: [
      'https://picsum.photos/seed/hud1/800/450',
      'https://picsum.photos/seed/hud2/800/450',
      'https://picsum.photos/seed/hud3/800/450'
    ],
    videoUrl: 'https://example.com/video',
    features: ['Optimized 0.01ms', 'Fully Customizable', 'Responsive Design', 'Vehicle Integration', 'Built-in Compass', 'Stress System Support'],
    isNew: true,
    developer: {
      name: 'Horizon Dev Team',
      avatar: 'https://picsum.photos/seed/dev1/100/100',
      description: 'Lead developers at Horizon Development specializing in high-performance UI/UX.',
      scriptsCount: 12
    }
  },
  {
    id: '2',
    name: 'V1 Police Pack',
    description: 'Complete police station overhaul with custom interiors, evidence system, and advanced MDT integration.',
    longDescription: 'Transform your police operations with the V1 Police Pack. This comprehensive bundle includes a custom-designed police station MLO, a deep evidence collection system, and a fully functional Mobile Data Terminal (MDT). Officers can track warrants, manage evidence lockers, and coordinate responses in real-time. The pack is designed to be plug-and-play with major frameworks while offering deep customization for server owners.',
    price: 45.00,
    category: 'V1 Files',
    image: 'https://picsum.photos/seed/police/800/450',
    screenshots: [
      'https://picsum.photos/seed/pol1/800/450',
      'https://picsum.photos/seed/pol2/800/450',
      'https://picsum.photos/seed/pol3/800/450'
    ],
    features: ['Custom MLOs', 'Advanced MDT', 'Evidence System', 'Prop Integration', 'Duty System', 'Vehicle Garage'],
    developer: {
      name: 'Mappers Guild',
      avatar: 'https://picsum.photos/seed/dev2/100/100',
      description: 'Experts in MLO creation and environmental storytelling for FiveM.',
      scriptsCount: 8
    }
  },
  {
    id: '3',
    name: 'Horizon Multi-Character',
    description: 'The most advanced character selection screen with 3D previews and custom spawn locations.',
    longDescription: 'First impressions matter. The Horizon Multi-Character system provides a cinematic entry point for your players. Featuring a sleek 3D environment where characters are rendered in real-time, players can easily switch between their personas. Includes a custom spawn selector, character deletion protection, and seamless integration with clothing systems like illenium-appearance.',
    price: 24.99,
    category: 'Scripts',
    image: 'https://picsum.photos/seed/char/800/450',
    screenshots: [
      'https://picsum.photos/seed/char1/800/450',
      'https://picsum.photos/seed/char2/800/450',
      'https://picsum.photos/seed/char3/800/450'
    ],
    features: ['3D Previews', 'Custom Spawns', 'SQL Optimized', 'Sleek UI', 'Clothing Integration', 'Cinematic Camera'],
    isNew: true,
    developer: {
      name: 'Horizon Dev Team',
      avatar: 'https://picsum.photos/seed/dev1/100/100',
      description: 'Lead developers at Horizon Development specializing in high-performance UI/UX.',
      scriptsCount: 12
    }
  },
  {
    id: '6',
    name: 'Horizon Drug System',
    description: 'Immersive drug manufacturing and distribution system with mini-games and territory control.',
    longDescription: 'Add depth to your server\'s criminal underworld. The Horizon Drug System is a complete illegal economy overhaul. Players can set up hidden labs, gather ingredients through custom mini-games, and distribute products to NPCs or other players. Includes a territory control system where gangs can fight for dominance over specific selling zones.',
    price: 34.99,
    category: 'Scripts',
    image: 'https://picsum.photos/seed/drugs/800/450',
    screenshots: [
      'https://picsum.photos/seed/drg1/800/450',
      'https://picsum.photos/seed/drg2/800/450',
      'https://picsum.photos/seed/drg3/800/450'
    ],
    features: ['Mini-games', 'Territory Control', 'NPC Selling', 'Lab System', 'Police Alerts', 'Custom Props'],
    developer: {
      name: 'Horizon Dev Team',
      avatar: 'https://picsum.photos/seed/dev1/100/100',
      description: 'Lead developers at Horizon Development specializing in high-performance UI/UX.',
      scriptsCount: 12
    }
  }
];

export default function App() {
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showToS, setShowToS] = useState(false);
  const [showPrivacyPolicy, setShowPrivacyPolicy] = useState(false);
  const [showRefundPolicy, setShowRefundPolicy] = useState(false);
  const [showDocumentation, setShowDocumentation] = useState(false);
  const [showSupport, setShowSupport] = useState(false);
  const [showContact, setShowContact] = useState(false);

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'All') return PRODUCTS;
    return PRODUCTS.filter(p => p.category === activeCategory);
  }, [activeCategory]);

  const handleBackToStore = () => {
    setSelectedProduct(null);
    setShowToS(false);
    setShowPrivacyPolicy(false);
    setShowRefundPolicy(false);
    setShowDocumentation(false);
    setShowSupport(false);
    setShowContact(false);
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar 
        onLogoClick={handleBackToStore} 
        onShowContact={() => { setShowContact(true); setShowToS(false); setShowPrivacyPolicy(false); setShowRefundPolicy(false); setShowDocumentation(false); setShowSupport(false); setSelectedProduct(null); window.scrollTo(0, 0); }}
        onShowSupport={() => { setShowSupport(true); setShowToS(false); setShowPrivacyPolicy(false); setShowRefundPolicy(false); setShowDocumentation(false); setShowContact(false); setSelectedProduct(null); window.scrollTo(0, 0); }}
        onShowDocs={() => { setShowDocumentation(true); setShowToS(false); setShowPrivacyPolicy(false); setShowRefundPolicy(false); setShowSupport(false); setShowContact(false); setSelectedProduct(null); window.scrollTo(0, 0); }}
      />
      
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          {showToS ? (
            <TermsOfService key="tos" onBack={handleBackToStore} />
          ) : showPrivacyPolicy ? (
            <PrivacyPolicy key="privacy" onBack={handleBackToStore} />
          ) : showRefundPolicy ? (
            <RefundPolicy key="refund" onBack={handleBackToStore} />
          ) : showDocumentation ? (
            <Documentation key="docs" onBack={handleBackToStore} />
          ) : showSupport ? (
            <SupportPage key="support" onBack={handleBackToStore} />
          ) : showContact ? (
            <ContactUs key="contact" onBack={handleBackToStore} />
          ) : !selectedProduct ? (
            <motion.div
              key="store"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Hero />

              <section id="scripts" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="flex flex-col items-center mb-12">
                  <h2 className="text-3xl md:text-5xl font-black uppercase italic tracking-tighter mb-4">
                    <span className="text-horizon-gold">Soon</span>
                  </h2>
                  <div className="w-20 h-1 bg-horizon-gold mb-8" />
                  
                  <CategoryFilter 
                    activeCategory={activeCategory} 
                    onCategoryChange={setActiveCategory} 
                  />
                </div>

                <motion.div 
                  layout
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                  <AnimatePresence mode="popLayout">
                    {filteredProducts.map((product) => (
                      <ProductCard 
                        key={product.id} 
                        product={product} 
                        onClick={setSelectedProduct}
                      />
                    ))}
                  </AnimatePresence>
                </motion.div>
              </section>

              {/* Team Section */}
              <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
                <div className="flex flex-col items-center mb-16">
                  <h2 className="text-3xl md:text-5xl font-black uppercase italic tracking-tighter mb-4">
                    Meet Our <span className="text-horizon-gold">Team</span>
                  </h2>
                  <div className="w-20 h-1 bg-horizon-gold" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-1 gap-12 max-w-2xl mx-auto">
                  <motion.div 
                    whileHover={{ y: -10 }}
                    className="glass-card p-8 text-center relative overflow-hidden group"
                  >
                    <div className="absolute top-0 left-0 w-full h-1 gold-gradient opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden border-2 border-horizon-gold/30 p-1 flex items-center justify-center bg-white/5 relative">
                      <div className="absolute inset-0 gold-gradient opacity-10" />
                      <div className="relative z-10 flex flex-col items-center">
                        <span className="text-4xl font-black italic tracking-tighter text-white">
                          H<span className="text-horizon-gold">D</span>
                        </span>
                        <div className="w-12 h-1 gold-gradient mt-1 rounded-full" />
                      </div>
                    </div>
                    <h3 className="text-2xl font-black uppercase italic mb-1">Khaled</h3>
                    <p className="text-horizon-gold text-[10px] font-black uppercase tracking-[0.3em] mb-4">CEO</p>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      Visionary leader of HD Horizon Development. Khaled oversees the strategic direction and ensures every script meets our elite quality standards.
                    </p>
                  </motion.div>
                </div>
              </section>

              {/* Features Section */}
              <section className="bg-white/5 py-24 border-y border-white/10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    <div className="text-center p-8 glass-card">
                      <div className="w-16 h-16 gold-gradient rounded-2xl flex items-center justify-center mx-auto mb-6 rotate-3">
                        <MessageSquare className="text-horizon-dark" size={32} />
                      </div>
                      <h3 className="text-xl font-bold uppercase italic mb-4">24/7 Support</h3>
                      <p className="text-gray-400 text-sm">Our dedicated team is always ready to help you with installation and configuration.</p>
                    </div>
                    <div className="text-center p-8 glass-card">
                      <div className="w-16 h-16 gold-gradient rounded-2xl flex items-center justify-center mx-auto mb-6 -rotate-3">
                        <ExternalLink className="text-horizon-dark" size={32} />
                      </div>
                      <h3 className="text-xl font-bold uppercase italic mb-4">Instant Delivery</h3>
                      <p className="text-gray-400 text-sm">Get access to your scripts immediately after purchase through our automated system.</p>
                    </div>
                    <div className="text-center p-8 glass-card">
                      <div className="w-16 h-16 gold-gradient rounded-2xl flex items-center justify-center mx-auto mb-6 rotate-6">
                        <Star className="text-horizon-dark" size={32} />
                      </div>
                      <h3 className="text-xl font-bold uppercase italic mb-4">Regular Updates</h3>
                      <p className="text-gray-400 text-sm">We constantly improve our products based on community feedback and FiveM updates.</p>
                    </div>
                  </div>
                </div>
              </section>
            </motion.div>
          ) : (
            <ProductDetail 
              key="detail"
              product={selectedProduct} 
              onBack={() => setSelectedProduct(null)} 
            />
          )}
        </AnimatePresence>
      </main>

      <footer className="bg-horizon-dark border-t border-white/10 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-4 mb-6">
                <div className="relative flex items-center justify-center w-12 h-12 bg-white/5 border border-white/10 rounded-xl overflow-hidden">
                  <span className="text-2xl font-black italic text-horizon-gold relative z-10">H</span>
                  <div className="absolute bottom-0 left-0 w-full h-[4px] gold-gradient" />
                </div>
                <span className="text-2xl font-black tracking-tighter uppercase italic">
                  Horizon <span className="text-horizon-gold">Development</span>
                </span>
              </div>
              <p className="text-gray-400 max-w-md mb-8">
                The industry leader in high-performance FiveM scripts and bespoke server solutions. We set the standard for performance, security, and immersive gameplay.
              </p>
              <div className="flex gap-4">
                <a href="#" className="p-2 bg-white/5 hover:bg-horizon-gold hover:text-horizon-dark rounded-lg transition-all">
                  <Twitter size={20} />
                </a>
                <a href="#" className="p-2 bg-white/5 hover:bg-horizon-gold hover:text-horizon-dark rounded-lg transition-all">
                  <Github size={20} />
                </a>
                <a 
                  href="mailto:horizondevelopment9@gmail.com"
                  className="p-2 bg-white/5 hover:bg-horizon-gold hover:text-horizon-dark rounded-lg transition-all"
                  title="Email Us"
                >
                  <Mail size={20} />
                </a>
                <a 
                  href="https://discord.gg/cbG82uZc" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-2 bg-white/5 hover:bg-horizon-gold hover:text-horizon-dark rounded-lg transition-all"
                  title="Join Discord"
                >
                  <MessageSquare size={20} />
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="text-sm font-black uppercase tracking-widest mb-6">Quick Links</h4>
              <ul className="space-y-4 text-sm text-gray-400">
                <li>
                  <button 
                    onClick={() => { setShowToS(true); setShowPrivacyPolicy(false); setShowRefundPolicy(false); setShowDocumentation(false); setShowSupport(false); setShowContact(false); setSelectedProduct(null); window.scrollTo(0, 0); }} 
                    className="hover:text-horizon-gold transition-colors"
                  >
                    Terms of Service
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => { setShowPrivacyPolicy(true); setShowToS(false); setShowRefundPolicy(false); setShowDocumentation(false); setShowSupport(false); setShowContact(false); setSelectedProduct(null); window.scrollTo(0, 0); }} 
                    className="hover:text-horizon-gold transition-colors"
                  >
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => { setShowRefundPolicy(true); setShowToS(false); setShowPrivacyPolicy(false); setShowDocumentation(false); setShowSupport(false); setShowContact(false); setSelectedProduct(null); window.scrollTo(0, 0); }} 
                    className="hover:text-horizon-gold transition-colors"
                  >
                    Refund Policy
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => { setShowDocumentation(true); setShowToS(false); setShowPrivacyPolicy(false); setShowRefundPolicy(false); setShowSupport(false); setShowContact(false); setSelectedProduct(null); window.scrollTo(0, 0); }} 
                    className="hover:text-horizon-gold transition-colors"
                  >
                    Documentation
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-black uppercase tracking-widest mb-6">Support</h4>
              <ul className="space-y-4 text-sm text-gray-400">
                <li>
                  <button 
                    onClick={() => { setShowSupport(true); setShowToS(false); setShowPrivacyPolicy(false); setShowRefundPolicy(false); setShowDocumentation(false); setShowContact(false); setSelectedProduct(null); window.scrollTo(0, 0); }} 
                    className="hover:text-horizon-gold transition-colors"
                  >
                    Product Support
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => { setShowContact(true); setShowToS(false); setShowPrivacyPolicy(false); setShowRefundPolicy(false); setShowDocumentation(false); setShowSupport(false); setSelectedProduct(null); window.scrollTo(0, 0); }} 
                    className="hover:text-horizon-gold transition-colors"
                  >
                    Contact Us
                  </button>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/5 text-center text-xs text-gray-500 font-bold tracking-widest uppercase">
            &copy; {new Date().getFullYear()} Horizon Development. All rights reserved. Not affiliated with Rockstar Games or Take-Two Interactive.
          </div>
        </div>
      </footer>
      <FiveMAI />
    </div>
  );
}
