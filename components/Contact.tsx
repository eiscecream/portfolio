
import React from 'react';
import { PORTFOLIO_DATA } from '../constants';

const Contact: React.FC = () => {
  const calLink = "https://cal.com/josiah-sta-maria";

  return (
    <section id="contact" className="py-24 px-6 sm:px-10 md:px-16 lg:px-24">
      <div className="reveal space-y-16 md:space-y-20">
        <div className="space-y-6">
          <h2 className="text-[10px] uppercase tracking-[0.5em] font-black text-scarlet">03 / Scheduler</h2>
          <h3 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold text-white leading-tight italic">
            Schedule a <br className="hidden sm:block" />Strategic Session.
          </h3>
          <p className="text-slate-500 text-lg sm:text-xl max-w-xl font-light">
            Skip the back-and-forth. Choose a time that works for you and let's discuss how psychological insight meets administrative excellence.
          </p>
        </div>

        <div className="glass p-8 sm:p-12 md:p-16 rounded-[2.5rem] sm:rounded-[3rem] border border-white/5 bg-slate-900/20 flex flex-col items-center text-center space-y-10">
          <div className="space-y-4">
            <div className="w-20 h-20 bg-slate-900/50 rounded-3xl flex items-center justify-center text-scarlet text-3xl mx-auto border border-white/5 shadow-inner mb-6">
              <i className="fa-solid fa-calendar-check"></i>
            </div>
            <h4 className="text-2xl sm:text-3xl font-serif font-bold text-white uppercase tracking-[0.1em]">SET AN APPOINTMENT</h4>
            <p className="text-slate-500 max-w-md mx-auto text-sm sm:text-base leading-relaxed">
              Select a time for a discovery call or strategic consultation. Secure and efficient.
            </p>
          </div>

          <div className="w-full max-w-md space-y-6">
            <a 
              href={calLink}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full group px-12 py-6 bg-scarlet hover:bg-scarlet-dark text-white font-black uppercase tracking-[0.3em] text-[10px] rounded-2xl shadow-2xl shadow-scarlet/20 transition-all flex items-center justify-center space-x-4"
            >
              <span>Book a meeting</span>
              <i className="fa-solid fa-arrow-up-right-from-square group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"></i>
            </a>
            
            <p className="text-slate-700 text-[9px] font-black uppercase tracking-[0.4em]">
              Instant Confirmation & Meeting Link
            </p>
          </div>

          <div className="pt-8 border-t border-white/5 w-full flex flex-col sm:flex-row items-center justify-center gap-8">
            <div className="flex items-center space-x-4">
               <i className="fa-solid fa-envelope text-slate-600"></i>
               <a href={`mailto:${PORTFOLIO_DATA.email}`} className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-white transition-colors">
                 Direct Inquiries
               </a>
            </div>
            <div className="hidden sm:block w-1 h-1 bg-slate-800 rounded-full"></div>
            <div className="flex items-center space-x-4">
               <i className="fa-brands fa-linkedin text-slate-600"></i>
               <a href={PORTFOLIO_DATA.socials.linkedin} target="_blank" rel="noopener noreferrer" className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-white transition-colors">
                 Professional Connect
               </a>
            </div>
            <div className="hidden sm:block w-1 h-1 bg-slate-800 rounded-full"></div>
            <div className="flex items-center space-x-4">
               <i className="fa-solid fa-calendar text-slate-600"></i>
               <a href={calLink} target="_blank" rel="noopener noreferrer" className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-white transition-colors">
                 Cal.com Booking
               </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
