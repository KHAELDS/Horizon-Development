import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, BookOpen, Settings, Info, LifeBuoy } from 'lucide-react';

interface DocumentationProps {
  onBack: () => void;
  key?: string;
}

export default function Documentation({ onBack }: DocumentationProps) {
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
          Our <span className="text-horizon-gold">Documentation</span>
        </h1>
        <div className="w-24 h-1 bg-horizon-gold mb-6" />
        <p className="text-gray-400 max-w-2xl">
          Our documentation provides everything you need to get started and get the most out of our products.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="glass-card p-8 relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-full h-1 gold-gradient opacity-0 group-hover:opacity-100 transition-opacity" />
          <BookOpen className="text-horizon-gold mb-6" size={32} />
          <h2 className="text-xl font-black uppercase italic mb-4">Installation Guides</h2>
          <p className="text-gray-400 text-sm">Step-by-step instructions on how to install our scripts and resources on your server.</p>
        </div>

        <div className="glass-card p-8 relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-full h-1 gold-gradient opacity-0 group-hover:opacity-100 transition-opacity" />
          <Settings className="text-horizon-gold mb-6" size={32} />
          <h2 className="text-xl font-black uppercase italic mb-4">Setup Instructions</h2>
          <p className="text-gray-400 text-sm">Detailed configuration guides to customize the scripts to fit your server's needs.</p>
        </div>

        <div className="glass-card p-8 relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-full h-1 gold-gradient opacity-0 group-hover:opacity-100 transition-opacity" />
          <Info className="text-horizon-gold mb-6" size={32} />
          <h2 className="text-xl font-black uppercase italic mb-4">Usage Explanations</h2>
          <p className="text-gray-400 text-sm">Comprehensive guides on how players and staff can use the features of our products.</p>
        </div>

        <div className="glass-card p-8 relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-full h-1 gold-gradient opacity-0 group-hover:opacity-100 transition-opacity" />
          <LifeBuoy className="text-horizon-gold mb-6" size={32} />
          <h2 className="text-xl font-black uppercase italic mb-4">Troubleshooting Steps</h2>
          <p className="text-gray-400 text-sm">Common issues and their solutions to help you resolve any problems quickly.</p>
        </div>
      </div>
    </motion.div>
  );
}
