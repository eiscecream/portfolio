
import React from 'react';
import { PORTFOLIO_DATA } from '../constants';

const Affiliations: React.FC = () => {
  return (
    <section id="affiliations" className="py-20 px-6 sm:px-10 md:px-16 lg:px-20 space-y-20">
      <div className="reveal space-y-6">
        <h2 className="text-[10px] uppercase tracking-[0.5em] font-black text-scarlet">01.5 / Affiliations</h2>
        <h3 className="text-4xl sm:text-5xl font-serif font-bold text-white leading-[1.2]">Professional <br className="hidden sm:block" />Guilds & Networks.</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {PORTFOLIO_DATA.affiliations.map((aff) => (
          <div key={aff.id} className="reveal group relative glass rounded-[2.5rem] p-8 sm:p-10 hover:border-scarlet/20 transition-all border border-white/5 bg-slate-900/40 overflow-hidden">
            {/* Minimalist Background Icon */}
            <div className="absolute top-[-10%] right-[-5%] text-7xl text-white/[0.01] rotate-12 group-hover:text-scarlet/5 transition-colors">
              <i className={aff.icon}></i>
            </div>
            
            <div className="relative flex flex-col space-y-6">
              <div className="w-12 h-12 rounded-2xl bg-slate-800/50 flex items-center justify-center text-scarlet text-xl group-hover:bg-scarlet group-hover:text-white transition-all shadow-inner">
                <i className={aff.icon}></i>
              </div>
              
              <div className="space-y-3">
                <p className="text-scarlet text-[9px] font-black uppercase tracking-[0.3em]">{aff.role}</p>
                <h4 className="font-serif font-bold text-2xl sm:text-3xl text-white leading-tight">{aff.organization}</h4>
                <p className="text-slate-600 text-[10px] font-black uppercase tracking-[0.4em]">{aff.period}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Affiliations;