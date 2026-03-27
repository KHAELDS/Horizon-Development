import { motion } from 'motion/react';
import { ChevronRight, Play, MessageSquare, ArrowDown } from 'lucide-react';

export default function Hero() {
  return (
    <div className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent via-horizon-dark/50 to-horizon-dark" />
        <div className="absolute -top-1/4 -right-1/4 w-1/2 h-1/2 bg-horizon-gold/10 blur-[120px] rounded-full" />
        <div className="absolute -bottom-1/4 -left-1/4 w-1/2 h-1/2 bg-horizon-gold/5 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="h-px w-12 bg-horizon-gold" />
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-horizon-gold">
                  Est. 2026 • Horizon Development
                </span>
              </div>

              <h1 className="text-[12vw] lg:text-[100px] font-black uppercase italic tracking-tighter leading-[0.85] mb-8">
                The New <br />
                <span className="text-transparent bg-clip-text gold-gradient">Horizon</span> <br />
                Of FiveM.
              </h1>

              <p className="max-w-xl text-gray-400 text-sm md:text-base leading-relaxed mb-12 font-medium">
                Pioneering high-performance scripts, bespoke frameworks, and elite programming services. At Horizon Development, we redefine the boundaries of FiveM excellence.
              </p>

              <div className="flex flex-wrap items-center gap-6">
                <a 
                  href="https://discord.gg/cbG82uZc" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="px-10 py-5 bg-[#5865F2] text-white font-black uppercase tracking-widest text-xs rounded-full hover:bg-[#4752C4] transition-all shadow-2xl shadow-[#5865F2]/20 flex items-center gap-3 group"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                    <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1971.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189z"/>
                  </svg>
                  Join Horizon Development
                </a>
                <button className="px-10 py-5 bg-white/5 border border-white/10 text-white font-black uppercase tracking-widest text-xs rounded-full hover:bg-white/10 transition-all flex items-center gap-3">
                  Watch Showcases <Play size={16} fill="currentColor" />
                </button>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-4 hidden lg:block">
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative flex items-center justify-center"
            >
              <div className="absolute inset-0 bg-horizon-gold/20 blur-[100px] rounded-full" />
              <div className="relative z-10 flex flex-col items-center">
                <div className="text-[180px] font-black italic tracking-tighter leading-none text-white selection:bg-horizon-gold selection:text-horizon-dark">
                  H<span className="text-horizon-gold">D</span>
                </div>
                <div className="w-full h-2 gold-gradient mt-[-20px] rounded-full shadow-[0_0_30px_rgba(197,160,89,0.5)]" />
                <span className="mt-4 text-[10px] font-black uppercase tracking-[1em] text-gray-500">Horizon Development</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <span className="text-[8px] font-black uppercase tracking-[0.5em] text-gray-500">Scroll to explore</span>
        <div className="w-px h-12 bg-gradient-to-b from-horizon-gold to-transparent" />
      </motion.div>
    </div>
  );
}
