
import React from 'react';
import { PORTFOLIO_DATA } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="py-12 px-6 sm:px-10 md:px-16 lg:px-24 border-t border-slate-900/50 mt-12 bg-slate-950">
      <div className="flex flex-col md:flex-row justify-between items-center space-y-8 md:space-y-0 text-center md:text-left">
        <div className="space-y-2">
          <p className="text-slate-500 text-[9px] font-bold uppercase tracking-[0.4em]">
            © {new Date().getFullYear()} {PORTFOLIO_DATA.name.toUpperCase()}
          </p>
          <p className="text-slate-700 text-[8px] font-black uppercase tracking-[0.6em]">
            Empathy-Led Efficiency
          </p>
        </div>
        
        <div className="flex flex-wrap justify-center gap-6 sm:gap-10 text-[10px] font-black uppercase tracking-widest text-slate-400">
          <a href={`mailto:${PORTFOLIO_DATA.email}`} className="hover:text-scarlet transition-colors">Email</a>
          <a href={PORTFOLIO_DATA.socials.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-scarlet transition-colors">LinkedIn</a>
          <a href={PORTFOLIO_DATA.socials.github} target="_blank" rel="noopener noreferrer" className="hover:text-scarlet transition-colors">Github</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
