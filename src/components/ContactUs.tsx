import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, MessageSquare, Mail, Ticket, Clock } from 'lucide-react';

interface ContactUsProps {
  onBack: () => void;
  key?: string;
}

export default function ContactUs({ onBack }: ContactUsProps) {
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
          Contact <span className="text-horizon-gold">Us</span>
        </h1>
        <div className="w-24 h-1 bg-horizon-gold mb-6" />
        <p className="text-gray-400 max-w-2xl">
          Have a question or need assistance? Reach out to us through any of the following channels.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        <a 
          href="https://discord.gg/cbG82uZc" 
          target="_blank" 
          rel="noopener noreferrer"
          className="glass-card p-8 text-center hover:border-horizon-gold/50 transition-all group"
        >
          <div className="w-16 h-16 bg-[#5865F2]/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
            <MessageSquare className="text-[#5865F2]" size={32} />
          </div>
          <h2 className="text-xl font-black uppercase italic mb-2">Discord</h2>
          <p className="text-gray-400 text-sm">Join our community server for instant help.</p>
        </a>

        <a 
          href="mailto:horizondevelopment9@gmail.com"
          className="glass-card p-8 text-center hover:border-horizon-gold/50 transition-all group"
        >
          <div className="w-16 h-16 bg-horizon-gold/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
            <Mail className="text-horizon-gold" size={32} />
          </div>
          <h2 className="text-xl font-black uppercase italic mb-2">Email</h2>
          <p className="text-gray-400 text-sm mb-1">horizondevelopment9@gmail.com</p>
          <p className="text-[10px] text-horizon-gold font-bold uppercase tracking-widest">Send an Inquiry</p>
        </a>

        <a 
          href="https://discord.gg/cbG82uZc" 
          target="_blank" 
          rel="noopener noreferrer"
          className="glass-card p-8 text-center hover:border-horizon-gold/50 transition-all group"
        >
          <div className="w-16 h-16 bg-horizon-gold/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
            <Ticket className="text-horizon-gold" size={32} />
          </div>
          <h2 className="text-xl font-black uppercase italic mb-2">Support Tickets</h2>
          <p className="text-gray-400 text-sm">Open a ticket in our Discord server.</p>
        </a>
      </div>

      <div className="glass-card p-8 flex items-center justify-center gap-4 text-center">
        <Clock className="text-horizon-gold" size={24} />
        <p className="text-gray-400 font-bold uppercase tracking-widest text-sm">
          We aim to respond as quickly as possible.
        </p>
      </div>
    </motion.div>
  );
}
