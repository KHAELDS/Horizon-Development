import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Clock, FileCode, Hammer, DollarSign } from 'lucide-react';

interface SupportPageProps {
  onBack: () => void;
  key?: string;
}

export default function SupportPage({ onBack }: SupportPageProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
    >
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-gray-400 hover:text-horizon-gold transition-colors mb-12 group"
      >
        <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
        <span className="text-sm font-black uppercase tracking-widest">Back to Store</span>
      </button>

      <div className="flex flex-col items-center mb-16 text-center">
        <h1 className="text-4xl md:text-6xl font-black uppercase italic tracking-tighter mb-4">
          Product <span className="text-horizon-gold">Support</span>
        </h1>
        <div className="w-24 h-1 bg-horizon-gold mb-6" />
        <p className="text-gray-400 max-w-2xl">
          We provide limited support for our products to ensure they function as intended.
        </p>
      </div>

      <div className="space-y-8">
        <div className="glass-card p-8 flex items-start gap-6">
          <div className="w-12 h-12 rounded-xl bg-horizon-gold/10 flex items-center justify-center shrink-0">
            <Clock className="text-horizon-gold" size={24} />
          </div>
          <div>
            <h2 className="text-xl font-black uppercase italic mb-2">Support Duration</h2>
            <p className="text-gray-400">Support is available for 7 days after delivery.</p>
          </div>
        </div>

        <div className="glass-card p-8 flex items-start gap-6">
          <div className="w-12 h-12 rounded-xl bg-horizon-gold/10 flex items-center justify-center shrink-0">
            <FileCode className="text-horizon-gold" size={24} />
          </div>
          <div>
            <h2 className="text-xl font-black uppercase italic mb-2">Scope</h2>
            <p className="text-gray-400">Covers file-related issues only.</p>
          </div>
        </div>

        <div className="glass-card p-8 flex items-start gap-6 opacity-60">
          <div className="w-12 h-12 rounded-xl bg-red-500/10 flex items-center justify-center shrink-0">
            <Hammer className="text-red-500" size={24} />
          </div>
          <div>
            <h2 className="text-xl font-black uppercase italic mb-2">Exclusions</h2>
            <p className="text-gray-400">Does not include installation or extra setup.</p>
          </div>
        </div>

        <div className="glass-card p-8 flex items-start gap-6">
          <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center shrink-0">
            <DollarSign className="text-green-500" size={24} />
          </div>
          <div>
            <h2 className="text-xl font-black uppercase italic mb-2">Extra Services</h2>
            <p className="text-gray-400">Additional support services are available for a fee.</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
