import { Search, Menu, MessageSquare, Globe } from 'lucide-react';
import { useState } from 'react';

interface NavbarProps {
  onLogoClick?: () => void;
  onShowContact?: () => void;
  onShowSupport?: () => void;
  onShowDocs?: () => void;
}

export default function Navbar({ onLogoClick, onShowContact, onShowSupport, onShowDocs }: NavbarProps) {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/[0.05] bg-horizon-dark/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <button 
            onClick={onLogoClick}
            className="flex items-center gap-4 hover:opacity-80 transition-opacity"
          >
            <div className="relative flex items-center justify-center w-10 h-10 bg-white/5 border border-white/10 rounded-xl overflow-hidden group">
              <div className="absolute inset-0 gold-gradient opacity-0 group-hover:opacity-20 transition-opacity" />
              <span className="text-xl font-black italic text-horizon-gold relative z-10">H</span>
              <div className="absolute bottom-0 left-0 w-full h-[3px] gold-gradient" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-lg font-black tracking-tighter uppercase italic">
                Horizon <span className="text-horizon-gold">Development</span>
              </span>
              <span className="text-[8px] font-bold uppercase tracking-[0.3em] text-gray-500">Elite FiveM Resources</span>
            </div>
          </button>

          <div className="hidden md:flex items-center space-x-2">
            <a href="#" className="pill-nav">Home</a>
            <a href="#scripts" className="pill-nav">Scripts</a>
            <a href="#services" className="pill-nav">Services</a>
            <div className="relative group">
              <button className="pill-nav flex items-center gap-1">
                Support <Menu size={12} />
              </button>
              <div className="absolute top-full right-0 mt-2 w-48 bg-horizon-dark border border-white/10 rounded-xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all p-2">
                <a href="https://discord.gg/cbG82uZc" target="_blank" rel="noopener noreferrer" className="block px-4 py-2 text-[10px] font-bold uppercase tracking-widest hover:bg-white/5 hover:text-horizon-gold rounded-lg transition-colors">Discord Server</a>
                <button onClick={onShowContact} className="w-full text-left block px-4 py-2 text-[10px] font-bold uppercase tracking-widest hover:bg-white/5 hover:text-horizon-gold rounded-lg transition-colors">Contact Us</button>
                <button onClick={onShowSupport} className="w-full text-left block px-4 py-2 text-[10px] font-bold uppercase tracking-widest hover:bg-white/5 hover:text-horizon-gold rounded-lg transition-colors">Support</button>
                <button onClick={onShowDocs} className="w-full text-left block px-4 py-2 text-[10px] font-bold uppercase tracking-widest hover:bg-white/5 hover:text-horizon-gold rounded-lg transition-colors">Documentation</button>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-6 mr-4">
              <button className="text-gray-500 hover:text-white transition-colors"><Search size={18} /></button>
            </div>
            
            <a 
              href="https://discord.gg/cbG82uZc" 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-6 py-2.5 bg-[#5865F2] text-white text-[10px] font-black uppercase tracking-widest rounded-full hover:bg-[#4752C4] transition-all shadow-xl shadow-[#5865F2]/20 flex items-center gap-2"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1971.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189z"/>
              </svg>
              Join Horizon Development
            </a>

            <button className="md:hidden p-2 text-gray-400">
              <Menu size={24} />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
