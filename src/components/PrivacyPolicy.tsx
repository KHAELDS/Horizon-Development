import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, User, ClipboardList, Shield, Share2, UserCheck, RefreshCw } from 'lucide-react';

interface PrivacyPolicyProps {
  onBack: () => void;
  key?: string;
}

export default function PrivacyPolicy({ onBack }: PrivacyPolicyProps) {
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
          Privacy <span className="text-horizon-gold">Policy</span>
        </h1>
        <div className="w-24 h-1 bg-horizon-gold mb-6" />
        <p className="text-gray-400 max-w-2xl">
          We value your privacy and are committed to protecting your personal information. This policy explains how we collect, use, and safeguard your data.
        </p>
      </div>

      <div className="space-y-12">
        {/* Section 1 */}
        <section className="glass-card p-8 relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-1 h-full gold-gradient" />
          <div className="flex items-start gap-6">
            <div className="w-12 h-12 rounded-xl bg-horizon-gold/10 flex items-center justify-center shrink-0">
              <User className="text-horizon-gold" size={24} />
            </div>
            <div>
              <h2 className="text-xl font-black uppercase italic mb-4 flex items-center gap-3">
                1. Information We Collect
              </h2>
              <ul className="space-y-3 text-gray-400">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-horizon-gold" />
                  Name or username
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-horizon-gold" />
                  Email address
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-horizon-gold" />
                  Contact details (e.g., Discord)
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-horizon-gold" />
                  Order and transaction details
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Section 2 */}
        <section className="glass-card p-8 relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-1 h-full gold-gradient" />
          <div className="flex items-start gap-6">
            <div className="w-12 h-12 rounded-xl bg-horizon-gold/10 flex items-center justify-center shrink-0">
              <ClipboardList className="text-horizon-gold" size={24} />
            </div>
            <div>
              <h2 className="text-xl font-black uppercase italic mb-4 flex items-center gap-3">
                2. How We Use Your Information
              </h2>
              <ul className="space-y-3 text-gray-400">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-horizon-gold" />
                  Process and deliver your orders
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-horizon-gold" />
                  التواصل معك بخصوص الطلب أو الدعم الفني
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-horizon-gold" />
                  Improve our services and user experience
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Section 3 */}
        <section className="glass-card p-8 relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-1 h-full gold-gradient" />
          <div className="flex items-start gap-6">
            <div className="w-12 h-12 rounded-xl bg-horizon-gold/10 flex items-center justify-center shrink-0">
              <Shield className="text-horizon-gold" size={24} />
            </div>
            <div>
              <h2 className="text-xl font-black uppercase italic mb-4 flex items-center gap-3">
                3. Data Protection
              </h2>
              <ul className="space-y-3 text-gray-400">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-horizon-gold" />
                  We take appropriate measures to protect your personal data.
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-horizon-gold" />
                  Your information is only used for store-related purposes.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Section 4 */}
        <section className="glass-card p-8 relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-1 h-full gold-gradient" />
          <div className="flex items-start gap-6">
            <div className="w-12 h-12 rounded-xl bg-horizon-gold/10 flex items-center justify-center shrink-0">
              <Share2 className="text-horizon-gold" size={24} />
            </div>
            <div>
              <h2 className="text-xl font-black uppercase italic mb-4 flex items-center gap-3">
                4. Information Sharing
              </h2>
              <ul className="space-y-3 text-gray-400">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-horizon-gold" />
                  We do not sell, rent, or share your data with third parties.
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-horizon-gold" />
                  Information may only be disclosed if required by law.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Section 5 */}
        <section className="glass-card p-8 relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-1 h-full gold-gradient" />
          <div className="flex items-start gap-6">
            <div className="w-12 h-12 rounded-xl bg-horizon-gold/10 flex items-center justify-center shrink-0">
              <UserCheck className="text-horizon-gold" size={24} />
            </div>
            <div>
              <h2 className="text-xl font-black uppercase italic mb-4 flex items-center gap-3">
                5. User Responsibility
              </h2>
              <ul className="space-y-3 text-gray-400">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-horizon-gold" />
                  You are responsible for keeping your personal data secure.
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-horizon-gold" />
                  We are not liable for any data loss caused by user negligence.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Section 6 */}
        <section className="glass-card p-8 relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-1 h-full gold-gradient" />
          <div className="flex items-start gap-6">
            <div className="w-12 h-12 rounded-xl bg-horizon-gold/10 flex items-center justify-center shrink-0">
              <RefreshCw className="text-horizon-gold" size={24} />
            </div>
            <div>
              <h2 className="text-xl font-black uppercase italic mb-4 flex items-center gap-3">
                6. Policy Updates
              </h2>
              <ul className="space-y-3 text-gray-400">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-horizon-gold" />
                  We reserve the right to update this policy at any time.
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-horizon-gold" />
                  Continued use of our services means you accept any changes.
                </li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </motion.div>
  );
}
