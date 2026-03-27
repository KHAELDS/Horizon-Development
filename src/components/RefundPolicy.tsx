import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Ban, PackageX, HeartOff } from 'lucide-react';

interface RefundPolicyProps {
  onBack: () => void;
  key?: string;
}

export default function RefundPolicy({ onBack }: RefundPolicyProps) {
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
          Refund <span className="text-horizon-gold">Policy</span>
        </h1>
        <div className="w-24 h-1 bg-horizon-gold mb-6" />
        <p className="text-gray-400 max-w-2xl">
          Please review our refund policy before making a purchase. All sales are final.
        </p>
      </div>

      <div className="space-y-12">
        <section className="glass-card p-8 relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-1 h-full gold-gradient" />
          <div className="flex items-start gap-6">
            <div className="w-12 h-12 rounded-xl bg-horizon-gold/10 flex items-center justify-center shrink-0">
              <Ban className="text-horizon-gold" size={24} />
            </div>
            <div>
              <h2 className="text-xl font-black uppercase italic mb-4">All Sales are Final</h2>
              <ul className="space-y-4 text-gray-400">
                <li className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-horizon-gold" />
                  No refunds after payment or delivery.
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-horizon-gold" />
                  If a product is delivered, it cannot be returned.
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-horizon-gold" />
                  Refunds are not provided for change of mind.
                </li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </motion.div>
  );
}
