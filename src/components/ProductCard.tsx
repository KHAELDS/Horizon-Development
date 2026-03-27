import { Star, Check, ArrowUpRight } from 'lucide-react';
import { Product } from '../types';
import { motion } from 'motion/react';

interface ProductCardProps {
  product: Product;
  onClick: (product: Product) => void;
  key?: string | number;
}

export default function ProductCard({ product, onClick }: ProductCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      onClick={() => onClick(product)}
      className="glass-card group overflow-hidden flex flex-col h-full cursor-pointer hover:bg-white/[0.04] transition-all duration-500"
    >
      <div className="px-6 py-4 border-b border-white/[0.05] flex items-center justify-between bg-white/[0.02]">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-horizon-gold/10 border border-horizon-gold/20 rounded-lg flex items-center justify-center">
            <span className="text-xs font-black italic text-horizon-gold">HD</span>
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-[8px] font-black uppercase tracking-widest text-gray-500">Horizon Development</span>
            <span className="text-[10px] font-black uppercase tracking-tighter text-horizon-gold">Soon</span>
          </div>
        </div>
        <div className="px-2 py-1 bg-horizon-gold/10 border border-horizon-gold/20 rounded text-[8px] font-black uppercase tracking-widest text-horizon-gold">
          Upcoming
        </div>
      </div>

      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-horizon-dark/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
          <span className="text-[10px] font-black uppercase tracking-widest text-horizon-gold flex items-center gap-2">
            View Details <ArrowUpRight size={12} />
          </span>
        </div>
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {product.isNew && (
            <span className="px-3 py-1 bg-white text-black text-[9px] font-black uppercase tracking-widest rounded-full">
              New
            </span>
          )}
        </div>
      </div>

      <div className="p-8 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-4">
          <div>
            <span className="text-[9px] font-black uppercase tracking-[0.2em] text-gray-500 mb-1 block">
              {product.category}
            </span>
            <h3 className="text-2xl font-black uppercase italic tracking-tighter leading-none">
              {product.name}
            </h3>
          </div>
          <div className="flex items-center gap-1 px-2 py-1 bg-white/5 rounded-md">
            <Star size={10} className="text-horizon-gold" fill="currentColor" />
            <span className="text-[10px] font-bold">4.9</span>
          </div>
        </div>

        <p className="text-gray-400 text-xs mb-8 line-clamp-2 leading-relaxed">
          {product.description}
        </p>

        <div className="flex items-center justify-between mt-auto pt-6 border-t border-white/[0.05]">
          <div className="flex flex-col">
            <span className="text-[8px] text-gray-500 uppercase font-black tracking-widest mb-1">Investment</span>
            <span className="text-xl font-black text-white">
              {product.price === 0 ? 'COMPLIMENTARY' : `$${product.price.toFixed(2)}`}
            </span>
          </div>
          <div className="w-12 h-12 bg-white text-black rounded-full flex items-center justify-center hover:bg-horizon-gold transition-all shadow-xl shadow-white/5">
            <ArrowUpRight size={18} />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
