
import React from 'react';
import { PORTFOLIO_DATA } from '../constants';

interface HeroProps {
  onNavigate: (sectionId: string) => void;
}

const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col reveal active items-center lg:items-start text-center lg:text-left">
      <div className="space-y-6 md:space-y-8 w-full flex flex-col items-center lg:items-start">
        {/* Profile Image - Slightly smaller for better fit */}
        <div className="relative w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 group">
          <div className="absolute -inset-1 bg-gradient-to-r from-scarlet to-orange-600 rounded-[2.5rem] blur opacity-20 group-hover:opacity-40 transition duration-700"></div>
          <div className="relative overflow-hidden rounded-[2.5rem] aspect-square glass border border-white/10">
            <img 
              src={PORTFOLIO_DATA.profileImage} 
              alt={PORTFOLIO_DATA.name} 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 scale-105 group-hover:scale-110"
            />
          </div>
        </div>

        {/* Text Content */}
        <div className="space-y-2 md:space-y-4 px-4 lg:px-0">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl font-black tracking-tight leading-[1.1] text-white">
            {PORTFOLIO_DATA.name}
          </h1>
          <h2 className="text-lg sm:text-xl font-medium text-scarlet tracking-tight">
            {PORTFOLIO_DATA.role}
          </h2>
          <p className="text-slate-400 font-normal leading-relaxed text-sm sm:text-base max-w-sm mx-auto lg:mx-0">
            {PORTFOLIO_DATA.bio}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row lg:flex-col gap-3 w-full max-w-xs sm:max-w-md lg:max-w-xs pt-2">
          <button 
            onClick={() => onNavigate('contact')}
            className="flex-1 px-6 py-4 bg-scarlet hover:bg-scarlet-dark text-white rounded-2xl font-black uppercase tracking-widest text-[9px] transition-all shadow-xl shadow-scarlet/20 flex items-center justify-center space-x-3 group"
          >
            <span>Book a meeting</span>
            <i className="fa-solid fa-calendar-day text-[10px] group-hover:translate-x-1 transition-transform"></i>
          </button>
          <a 
            href={PORTFOLIO_DATA.cvUrl} 
            download 
            className="flex-1 px-6 py-4 bg-slate-900/50 hover:bg-slate-800 text-white rounded-2xl font-black uppercase tracking-widest text-[9px] transition-all border border-white/5 flex items-center justify-center space-x-3 backdrop-blur-sm"
          >
            <i className="fa-solid fa-file-pdf"></i>
            <span>Download CV</span>
          </a>
        </div>
      </div>

      {/* Socials - Tighter margin */}
      <div className="flex items-center space-x-6 mt-8">
        {Object.entries(PORTFOLIO_DATA.socials).map(([key, url]) => (
          <a 
            key={key}
            href={url} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-slate-600 hover:text-scarlet transition-all duration-300 text-xl hover:-translate-y-1"
            title={key}
          >
            <i className={`fa-brands fa-${key === 'twitter' ? 'x-twitter' : key}`}></i>
          </a>
        ))}
      </div>
    </div>
  );
};

export default Hero;
