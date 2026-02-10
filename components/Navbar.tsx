
import React, { useState, useEffect } from 'react';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
  activeSection: string;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, activeSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Affiliations', id: 'affiliations' },
    { name: 'Projects', id: 'projects' },
    { name: 'Contact', id: 'contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-slate-950/80 backdrop-blur-xl py-3 border-b border-white/5 shadow-2xl' : 'bg-transparent py-6'}`}>
      <div className="max-w-[1920px] mx-auto px-6 sm:px-10 md:px-16 flex justify-between items-center">
        <button onClick={() => onNavigate('home')} className="text-xl md:text-2xl font-black tracking-tighter hover:opacity-80 transition-opacity">
          JOSIAH<span className="text-scarlet">.</span>
        </button>

        <button 
          className="relative z-[70] w-12 h-12 flex items-center justify-center bg-slate-900 border border-white/10 rounded-2xl hover:border-scarlet/50 transition-colors" 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle Menu"
        >
          <div className="w-5 flex flex-col items-end gap-1.5">
            <span className={`h-0.5 bg-white transition-all duration-300 ${isMobileMenuOpen ? 'w-5 rotate-45 translate-y-2' : 'w-5'}`}></span>
            <span className={`h-0.5 bg-white transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0' : 'w-3'}`}></span>
            <span className={`h-0.5 bg-white transition-all duration-300 ${isMobileMenuOpen ? 'w-5 -rotate-45 -translate-y-2' : 'w-4'}`}></span>
          </div>
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-slate-950/95 backdrop-blur-2xl z-[60] transition-all duration-700 flex flex-col items-center p-8 pt-32 pb-12 overflow-y-auto ${isMobileMenuOpen ? 'translate-y-0 opacity-100 pointer-events-auto' : '-translate-y-full opacity-0 pointer-events-none'}`}>
        <div className="flex flex-col items-center space-y-6 w-full">
          {navLinks.map((link, idx) => (
            <button
              key={link.id}
              onClick={() => {
                onNavigate(link.id);
                setIsMobileMenuOpen(false);
              }}
              className={`text-3xl sm:text-4xl md:text-5xl font-serif font-bold italic tracking-tight transition-all duration-500 hover:text-scarlet ${activeSection === link.id ? 'text-white translate-x-4' : 'text-slate-600'}`}
              style={{ transitionDelay: `${idx * 100}ms` }}
            >
              {link.name}
            </button>
          ))}
          <div className="pt-12 w-full max-w-sm flex flex-col items-center space-y-8">
             <div className="h-[1px] w-12 bg-scarlet/30"></div>
             <button 
              onClick={() => {
                onNavigate('contact');
                setIsMobileMenuOpen(false);
              }}
              className="w-full bg-scarlet text-white py-5 rounded-2xl text-[10px] font-black uppercase tracking-[0.4em] shadow-xl shadow-scarlet/20 hover:scale-[1.02] transition-transform"
            >
              Book a meeting
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
