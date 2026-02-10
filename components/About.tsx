
import React, { useState } from 'react';
import { PORTFOLIO_DATA } from '../constants';

const About: React.FC = () => {
  const [showAllCerts, setShowAllCerts] = useState(false);
  const visibleCerts = showAllCerts ? PORTFOLIO_DATA.certificates : PORTFOLIO_DATA.certificates.slice(0, 2);

  return (
    <section id="about" className="py-20 px-6 sm:px-10 md:px-16 lg:px-20 space-y-24">
      <div className="reveal space-y-12">
        <div className="space-y-8">
          <h2 className="text-[10px] uppercase tracking-[0.5em] font-black text-scarlet">01 / Profile</h2>
          <p className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold leading-[1.2] text-slate-100 italic">
            "{PORTFOLIO_DATA.detailedBio}"
          </p>
          
          {/* Stats Grid - Stacked on Mobile, 2 Columns on Tablet+ */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-8">
            <div className="space-y-2 group p-6 glass rounded-3xl border border-white/5">
              <h4 className="text-5xl md:text-6xl font-black text-white group-hover:text-scarlet transition-colors">05+</h4>
              <p className="text-slate-600 text-[10px] uppercase tracking-[0.3em] font-black">Years Prof. Practice</p>
            </div>
            <div className="space-y-2 group p-6 glass rounded-3xl border border-white/5">
              <h4 className="text-5xl md:text-6xl font-black text-white group-hover:text-scarlet transition-colors">1.2k</h4>
              <p className="text-slate-600 text-[10px] uppercase tracking-[0.3em] font-black">Client Support Hours</p>
            </div>
          </div>
        </div>

        {/* Tech Stack - Balanced Grid */}
        <div className="space-y-10 pt-10">
          <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-white flex items-center">
            <span className="w-10 h-[1px] bg-scarlet mr-4"></span>
            Professional Stack
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {PORTFOLIO_DATA.techStack.map((tech) => (
              <div key={tech.name} className="flex flex-col items-center justify-center p-6 glass rounded-[2rem] hover:border-scarlet/40 transition-all group border border-white/5 hover:-translate-y-2 duration-500">
                <i className={`${tech.icon} text-3xl mb-4 text-slate-600 group-hover:text-scarlet transition-colors duration-500`}></i>
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 group-hover:text-white text-center px-2">{tech.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Certificates - Responsive Cards */}
      <div className="reveal space-y-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-white flex items-center">
            <span className="w-10 h-[1px] bg-scarlet mr-4"></span>
            Board Credentials
          </h3>
          {PORTFOLIO_DATA.certificates.length > 2 && (
            <button 
              onClick={() => setShowAllCerts(!showAllCerts)}
              className="text-[10px] font-black uppercase tracking-widest text-scarlet hover:text-white transition-colors flex items-center gap-2 group/btn self-start sm:self-auto"
            >
              <span>{showAllCerts ? 'Show Fewer' : `View All (${PORTFOLIO_DATA.certificates.length})`}</span>
              <i className={`fa-solid ${showAllCerts ? 'fa-minus' : 'fa-plus'} text-[8px] group-hover/btn:rotate-90 transition-transform`}></i>
            </button>
          )}
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleCerts.map((cert) => (
            <div 
              key={cert.id} 
              className="group glass rounded-[2.5rem] p-8 sm:p-10 hover:border-scarlet/20 transition-all border border-white/5 bg-slate-900/40"
            >
              <div className="flex flex-col space-y-6">
                <div className="space-y-3">
                  <p className="text-scarlet text-[10px] font-black uppercase tracking-[0.3em]">{cert.issuer}</p>
                  <h4 className="font-serif font-bold text-2xl sm:text-3xl text-white leading-tight group-hover:italic transition-all">{cert.title}</h4>
                  <p className="text-slate-600 text-[10px] font-bold uppercase tracking-widest">{cert.date}</p>
                </div>
                <a href={cert.link} className="inline-flex items-center space-x-3 text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-white transition-colors">
                  <span>Verify Identity</span>
                  <i className="fa-solid fa-arrow-right text-[8px]"></i>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;