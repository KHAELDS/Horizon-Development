import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ShieldCheck, FileText, Scale, CreditCard, Truck, Wrench, AlertTriangle } from 'lucide-react';

interface TermsOfServiceProps {
  onBack: () => void;
  key?: string;
}

export default function TermsOfService({ onBack }: TermsOfServiceProps) {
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
          Terms of <span className="text-horizon-gold">Service</span>
        </h1>
        <div className="w-24 h-1 bg-horizon-gold mb-6" />
        <p className="text-gray-400 max-w-2xl">
          By purchasing from our store, you automatically agree to the following terms and conditions. Please read them carefully.
        </p>
      </div>

      <div className="space-y-12">
        {/* Section 1 */}
        <section className="glass-card p-8 relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-1 h-full gold-gradient" />
          <div className="flex items-start gap-6">
            <div className="w-12 h-12 rounded-xl bg-horizon-gold/10 flex items-center justify-center shrink-0">
              <ShieldCheck className="text-horizon-gold" size={24} />
            </div>
            <div>
              <h2 className="text-xl font-black uppercase italic mb-4 flex items-center gap-3">
                1. General Rules
              </h2>
              <ul className="space-y-3 text-gray-400">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-horizon-gold" />
                  Respectful behavior is required at all times.
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-horizon-gold" />
                  Sharing, leaking, or reselling any product is strictly prohibited.
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-horizon-gold" />
                  All prices are subject to change without notice.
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
              <FileText className="text-horizon-gold" size={24} />
            </div>
            <div>
              <h2 className="text-xl font-black uppercase italic mb-4 flex items-center gap-3">
                2. Orders
              </h2>
              <ul className="space-y-3 text-gray-400">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-horizon-gold" />
                  Orders must be clear and final before work begins.
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-horizon-gold" />
                  Once work has started, cancellation is not allowed.
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-horizon-gold" />
                  No additional changes will be accepted after the order has started.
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
              <CreditCard className="text-horizon-gold" size={24} />
            </div>
            <div>
              <h2 className="text-xl font-black uppercase italic mb-4 flex items-center gap-3">
                3. Payments & Refunds
              </h2>
              <ul className="space-y-3 text-gray-400">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-horizon-gold" />
                  All payments are final.
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-horizon-gold" />
                  No refunds will be issued after the order is started or completed.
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
              <Truck className="text-horizon-gold" size={24} />
            </div>
            <div>
              <h2 className="text-xl font-black uppercase italic mb-4 flex items-center gap-3">
                4. Delivery & Usage
              </h2>
              <ul className="space-y-3 text-gray-400">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-horizon-gold" />
                  Products are delivered once only.
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-horizon-gold" />
                  You are fully responsible for how you use the product.
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-horizon-gold" />
                  Any misuse or sharing may result in a permanent blacklist.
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
              <Scale className="text-horizon-gold" size={24} />
            </div>
            <div>
              <h2 className="text-xl font-black uppercase italic mb-4 flex items-center gap-3">
                5. Modifications
              </h2>
              <ul className="space-y-3 text-gray-400">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-horizon-gold" />
                  Any requested changes after delivery will be treated as a new paid order.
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
              <Wrench className="text-horizon-gold" size={24} />
            </div>
            <div>
              <h2 className="text-xl font-black uppercase italic mb-4 flex items-center gap-3">
                6. Support Policy
              </h2>
              <ul className="space-y-3 text-gray-400">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-horizon-gold" />
                  Support is limited to file-related issues only.
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-horizon-gold" />
                  Support duration is 7 days from delivery.
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-horizon-gold" />
                  Installation or additional setup is not included.
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-horizon-gold" />
                  Extra support services are available for an additional fee.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Section 7 */}
        <section className="glass-card p-8 relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-1 h-full gold-gradient" />
          <div className="flex items-start gap-6">
            <div className="w-12 h-12 rounded-xl bg-horizon-gold/10 flex items-center justify-center shrink-0">
              <AlertTriangle className="text-horizon-gold" size={24} />
            </div>
            <div>
              <h2 className="text-xl font-black uppercase italic mb-4 flex items-center gap-3">
                7. Liability
              </h2>
              <ul className="space-y-3 text-gray-400">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-horizon-gold" />
                  We are not responsible for errors caused by the user.
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-horizon-gold" />
                  If an issue cannot be resolved, we are not held liable.
                </li>
              </ul>
            </div>
          </div>
        </section>

        <div className="text-center pt-12">
          <p className="text-sm font-black uppercase tracking-widest text-gray-500 mb-4">Final Note</p>
          <p className="text-gray-400 italic">
            We reserve the right to update these terms at any time. By purchasing any product, you automatically agree to all Terms of Service.
          </p>
        </div>
      </div>
    </motion.div>
  );
}
