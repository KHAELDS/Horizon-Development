import { motion } from 'motion/react';
import { MessageSquare, ArrowLeft, Check, Star, Play, User, Code, ShieldCheck } from 'lucide-react';
import { Product } from '../types';

interface ProductDetailProps {
  product: Product;
  onBack: () => void;
  key?: string | number;
}

export default function ProductDetail({ product, onBack }: ProductDetailProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
    >
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-gray-400 hover:text-horizon-gold transition-colors mb-8 group"
      >
        <ArrowLeft size={20} className="transition-transform group-hover:-translate-x-1" />
        <span className="text-sm font-bold uppercase tracking-widest">Back to Store</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left Column: Media */}
        <div className="space-y-6">
          <div className="glass-card overflow-hidden rounded-2xl aspect-video relative group">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            {product.videoUrl && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="w-20 h-20 gold-gradient rounded-full flex items-center justify-center text-horizon-dark shadow-2xl scale-90 group-hover:scale-100 transition-transform">
                  <Play size={32} fill="currentColor" />
                </button>
              </div>
            )}
          </div>

          <div className="grid grid-cols-3 gap-4">
            {product.screenshots.map((src, i) => (
              <div key={i} className="glass-card overflow-hidden rounded-xl aspect-video cursor-pointer hover:border-horizon-gold transition-colors">
                <img src={src} alt={`Screenshot ${i + 1}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
            ))}
          </div>

          <div className="glass-card p-8">
            <h3 className="text-xl font-bold uppercase italic mb-6 flex items-center gap-2">
              <Code size={20} className="text-horizon-gold" />
              Technical Specifications
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-white/5 rounded-lg border border-white/5">
                <span className="block text-[10px] text-gray-500 uppercase font-black tracking-tighter mb-1">Optimization</span>
                <span className="text-sm font-bold text-gray-200">0.01ms (Idle)</span>
              </div>
              <div className="p-4 bg-white/5 rounded-lg border border-white/5">
                <span className="block text-[10px] text-gray-500 uppercase font-black tracking-tighter mb-1">Frameworks</span>
                <span className="text-sm font-bold text-gray-200">ESX / QB-Core</span>
              </div>
              <div className="p-4 bg-white/5 rounded-lg border border-white/5">
                <span className="block text-[10px] text-gray-500 uppercase font-black tracking-tighter mb-1">Dependencies</span>
                <span className="text-sm font-bold text-gray-200">ox_lib, oxmysql</span>
              </div>
              <div className="p-4 bg-white/5 rounded-lg border border-white/5">
                <span className="block text-[10px] text-gray-500 uppercase font-black tracking-tighter mb-1">Encryption</span>
                <span className="text-sm font-bold text-gray-200">Escrow Protected</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Info */}
        <div className="space-y-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="px-3 py-1 bg-horizon-gold/10 text-horizon-gold text-[10px] font-black uppercase tracking-widest border border-horizon-gold/20 rounded-full">
                {product.category}
              </span>
              {product.isNew && (
                <span className="px-3 py-1 bg-white/10 text-white text-[10px] font-black uppercase tracking-widest border border-white/20 rounded-full">
                  New Release
                </span>
              )}
            </div>
            <h1 className="text-4xl md:text-6xl font-black uppercase italic tracking-tighter mb-4 leading-none">
              {product.name}
            </h1>
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center text-horizon-gold">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill={i < 5 ? "currentColor" : "none"} />
                ))}
                <span className="ml-2 font-bold text-white">4.9 (128 Reviews)</span>
              </div>
            </div>
          </div>

          <p className="text-gray-400 text-lg leading-relaxed">
            {product.longDescription}
          </p>

          <div className="space-y-4">
            <h3 className="text-sm font-black uppercase tracking-widest text-gray-500">Key Features</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {product.features.map((feature, i) => (
                <div key={i} className="flex items-center gap-3 p-3 bg-white/5 border border-white/5 rounded-xl">
                  <div className="w-6 h-6 rounded-full bg-horizon-gold/20 flex items-center justify-center text-horizon-gold">
                    <Check size={14} strokeWidth={3} />
                  </div>
                  <span className="text-sm font-medium text-gray-200">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card p-8 border-horizon-gold/20">
            <div className="flex items-end justify-between mb-8">
              <div>
                <span className="text-xs text-gray-500 uppercase font-black tracking-widest block mb-1">Lifetime Access</span>
                <span className="text-5xl font-black text-white">
                  {product.price === 0 ? 'FREE' : `$${product.price.toFixed(2)}`}
                </span>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-horizon-gold font-black uppercase tracking-widest block mb-1">Secure Payment</span>
                <div className="flex gap-2">
                  <div className="w-8 h-5 bg-white/10 rounded-sm" />
                  <div className="w-8 h-5 bg-white/10 rounded-sm" />
                  <div className="w-8 h-5 bg-white/10 rounded-sm" />
                </div>
              </div>
            </div>
            <a 
              href="https://discord.gg/cbG82uZc" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full py-5 gold-gradient text-horizon-dark font-black uppercase tracking-widest rounded-xl hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3"
            >
              <MessageSquare size={22} />
              Purchase via Discord
            </a>
            <p className="text-center text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-6 flex items-center justify-center gap-2">
              <ShieldCheck size={14} className="text-horizon-gold" />
              Verified & Tested for FiveM Build 2944+
            </p>
          </div>

          {/* Developer Info */}
          <div className="glass-card p-6 flex items-center gap-6">
            <div className="relative">
              <img
                src={product.developer.avatar}
                alt={product.developer.name}
                className="w-16 h-16 rounded-2xl object-cover border-2 border-horizon-gold/20"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-horizon-gold rounded-lg flex items-center justify-center text-horizon-dark border-2 border-horizon-dark">
                <User size={12} strokeWidth={3} />
              </div>
            </div>
            <div className="flex-grow">
              <div className="flex items-center justify-between mb-1">
                <h4 className="font-black uppercase italic tracking-tight">{product.developer.name}</h4>
                <span className="text-[10px] bg-white/5 px-2 py-1 rounded-md text-gray-400 font-bold uppercase">Verified Dev</span>
              </div>
              <p className="text-xs text-gray-500 mb-2">{product.developer.description}</p>
              <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-widest text-horizon-gold">
                <span>{product.developer.scriptsCount} Scripts</span>
                <span>•</span>
                <span>Top Rated</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
