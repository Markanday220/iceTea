import React from 'react';
import { Phone, Mail, ChevronUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="bg-tea-green text-white relative">
      {/* Decorative top border */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>

      {/* Main Footer Container */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 pt-24 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-y-16 gap-x-12 lg:gap-x-8">

          {/* Brand - takes up more space on large screens */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div>
              <h2 className="text-6xl md:text-8xl font-black tracking-tighter text-white leading-none mb-6">
                JUST
              </h2>
              <p className="text-white/60 text-sm max-w-xs font-medium leading-relaxed">
                Cold-brewed iced tea, made with real fruit and zero compromises. Stay refreshed.
              </p>
            </div>

            {/* Desktop Back to Top */}
            <div className="hidden lg:block mt-12">
              <button
                onClick={scrollToTop}
                className="flex items-center gap-2 text-white/50 hover:text-white transition-colors group"
              >
                <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                  <ChevronUp size={16} className="group-hover:-translate-y-1 transition-transform" />
                </div>
                <span className="text-[10px] uppercase tracking-[0.3em] font-bold">Back to top</span>
              </button>
            </div>
          </div>

          {/* Links Grid */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-12 lg:gap-16 pt-4">

            {/* Get Connected */}
            <div className="space-y-8">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/40">Get Connected</h4>
              <ul className="space-y-5">
                <li>
                  <a
                    href="#"
                    className="flex items-center gap-4 text-sm font-medium text-white/80 hover:text-white transition-colors group"
                  >
                    <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-white/20 transition-colors group-hover:scale-110 transform duration-300">
                      <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                    </div>
                    Linkedin
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="flex items-center gap-4 text-sm font-medium text-white/80 hover:text-white transition-colors group"
                  >
                    <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-white/20 transition-colors group-hover:scale-110 transform duration-300">
                      <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                    </div>
                    Instagram
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact Us */}
            <div className="space-y-8">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/40">Contact Us</h4>
              <ul className="space-y-6 text-sm text-white/80">
                <li className="font-medium text-white">Customer Care</li>
                <li>
                  <a href="tel:+918826293150" className="flex items-center gap-3 hover:text-white transition-colors group">
                    <Phone size={14} className="opacity-40 group-hover:opacity-100 transition-opacity" />
                    +91 8826293150
                  </a>
                </li>
                <li>
                  <a href="mailto:help@drinkjust.in" className="flex items-center gap-3 hover:text-white transition-colors group">
                    <Mail size={14} className="opacity-40 group-hover:opacity-100 transition-opacity" />
                    help@drinkjust.in
                  </a>
                </li>
              </ul>
            </div>

            {/* Navigation Links */}
            <div className="space-y-8">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/40">Links</h4>
              <ul className="space-y-5 text-sm font-medium text-white/80">
                <li><a href="#flavors" className="hover:text-white hover:pl-2 transition-all block">Shop</a></li>
                <li><a href="#about" className="hover:text-white hover:pl-2 transition-all block">About Us</a></li>
                <li><a href="#" className="hover:text-white hover:pl-2 transition-all block">Contact</a></li>
              </ul>
            </div>

          </div>
        </div>

        {/* Mobile Back to Top */}
        <div className="lg:hidden mt-16 flex justify-center">
          <button
            onClick={scrollToTop}
            className="flex flex-col items-center gap-2 text-white/50 hover:text-white transition-colors group"
          >
            <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white/10 transition-colors">
              <ChevronUp size={20} className="group-hover:-translate-y-1 transition-transform" />
            </div>
            <span className="text-[10px] uppercase tracking-[0.3em] font-bold">Top</span>
          </button>
        </div>

        {/* Bottom bar */}
        <div className="mt-20 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[11px] text-white/40 tracking-widest uppercase font-bold">© 2026 Just Iced Tea</p>
          <div className="flex gap-6 text-[10px] text-white/40 uppercase tracking-widest font-bold">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
