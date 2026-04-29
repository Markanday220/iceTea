import React, { useState, useEffect } from 'react';
import { Menu } from 'lucide-react';


const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);


  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);



  return (
    <nav className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ${
      isScrolled ? 'py-3' : 'py-6'
    }`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className={`flex justify-between items-center px-6 py-3 rounded-full transition-all duration-500 ${
          isScrolled ? 'bg-white/70 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.05)] border border-white/20' : 'bg-transparent'
        }`}>
          {/* Logo */}
          <div className="flex items-center gap-12">
            <a href="#" className="text-2xl font-black tracking-tighter text-tea-green flex items-center gap-2">
              <span className="w-8 h-8 bg-tea-green rounded-lg flex items-center justify-center text-white text-sm">JI</span>
              JUST ICED TEA
            </a>

          </div>

          <div className="flex items-center">
            <button className="lg:hidden p-3 hover:bg-tea-green/5 rounded-full transition-colors">
              <Menu size={24} />
            </button>
          </div>
        </div>
      </div>


    </nav>
  );
};

export default Navbar;
