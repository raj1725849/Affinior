
import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronRight } from 'lucide-react';
import { NAVIGATION_LINKS } from '../constants';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 backdrop-blur-md shadow-sm border-b border-slate-100 py-3' : 'bg-transparent py-6'}`}>
      <div className="max-w-[1200px] mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center shadow-md">
            <div className="w-4 h-4 bg-white rounded-full" />
          </div>
          <span className="text-2xl font-bold font-display text-slate-900">Affinior</span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {NAVIGATION_LINKS.map(link => (
            <a key={link} href={`#${link.toLowerCase()}`} className="text-sm font-semibold text-slate-600 hover:text-indigo-600 transition-colors">
              {link}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4">
          <button className="text-sm font-bold text-slate-700 hover:text-indigo-600 transition-colors">Login</button>
          <button className="px-5 py-2.5 bg-emerald-600 text-white rounded-xl text-sm font-bold hover:bg-emerald-700 hover:shadow-lg transition-all active:scale-95 flex items-center gap-1">
            Free Trial <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <button className="md:hidden text-slate-900" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white border-t border-slate-100 p-6 flex flex-col gap-4 shadow-xl">
          {NAVIGATION_LINKS.map(link => (
            <a key={link} href="#" className="text-lg font-bold text-slate-700 hover:text-indigo-600" onClick={() => setIsMenuOpen(false)}>
              {link}
            </a>
          ))}
          <div className="pt-4 border-t border-slate-100 flex flex-col gap-3">
            <button className="w-full py-3 text-center font-bold text-slate-700">Login</button>
            <button className="w-full py-3 bg-indigo-600 text-white rounded-xl font-bold">
              Start Free Trial
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
