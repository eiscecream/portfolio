
import React, { useState } from 'react';
import { PORTFOLIO_DATA } from '../constants';

const Projects: React.FC = () => {
  const [showAllProjects, setShowAllProjects] = useState(false);
  const visibleProjects = showAllProjects ? PORTFOLIO_DATA.projects : PORTFOLIO_DATA.projects.slice(0, 2);

  return (
    <section id="projects" className="py-24 px-6 sm:px-10 md:px-16 lg:px-24 bg-slate-900/10">
      <div className="space-y-20 md:space-y-32">
        <div className="reveal space-y-6 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="space-y-6">
            <h2 className="text-[10px] uppercase tracking-[0.5em] font-black text-scarlet">02 / Selected Works</h2>
            <h3 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold text-white leading-[1.1]">Where engineering <br className="hidden sm:block" />meets artistry.</h3>
          </div>
          {PORTFOLIO_DATA.projects.length > 2 && (
            <button 
              onClick={() => setShowAllProjects(!showAllProjects)}
              className="text-[10px] font-black uppercase tracking-widest text-scarlet hover:text-white transition-colors flex items-center gap-2 group/btn pb-2 self-start md:self-auto"
            >
              <span>{showAllProjects ? 'Show Fewer' : `View All Projects (${PORTFOLIO_DATA.projects.length})`}</span>
              <i className={`fa-solid ${showAllProjects ? 'fa-minus' : 'fa-plus'} text-[8px] group-hover/btn:rotate-90 transition-transform`}></i>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-20 sm:gap-32">
          {visibleProjects.map((project, idx) => (
            <div 
              key={project.id} 
              className={`reveal group grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 items-center animate-[fadeInProject_0.8s_ease-out_forwards]`}
            >
              {/* Image Container - Using conditional logic to alternate on LG screens */}
              <div className={`aspect-[16/10] sm:aspect-video lg:aspect-[16/10] overflow-hidden rounded-[2rem] sm:rounded-[3.5rem] relative glass border border-white/5 ${idx % 2 === 1 ? 'lg:order-2' : 'lg:order-1'}`}>
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000"
                />
                <div className="absolute inset-0 bg-scarlet/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
              </div>
              
              {/* Details Container */}
              <div className={`space-y-6 md:space-y-8 ${idx % 2 === 1 ? 'lg:order-1 lg:text-right lg:items-end' : 'lg:order-2'}`}>
                <div className={`flex flex-wrap gap-2 sm:gap-3 ${idx % 2 === 1 ? 'lg:justify-end' : ''}`}>
                  {project.tags.map(tag => (
                    <span key={tag} className="text-[9px] sm:text-[10px] uppercase font-black tracking-widest text-scarlet/80 border border-scarlet/20 px-3 sm:px-4 py-1.5 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white group-hover:text-scarlet transition-all duration-500 leading-tight">{project.title}</h3>
                <p className={`text-slate-500 text-base sm:text-lg leading-relaxed font-normal ${idx % 2 === 1 ? 'lg:ml-auto' : ''} max-w-xl`}>
                  {project.description}
                </p>
                <div className={`flex flex-wrap gap-6 sm:gap-10 pt-4 ${idx % 2 === 1 ? 'lg:justify-end' : ''}`}>
                  {project.link && (
                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-[10px] font-black uppercase tracking-[0.2em] flex items-center text-slate-400 hover:text-white transition-colors group/link">
                      <i className="fa-solid fa-link mr-3 text-scarlet group-hover/link:rotate-45 transition-transform"></i>
                      View Site
                    </a>
                  )}
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-[10px] font-black uppercase tracking-[0.2em] flex items-center text-slate-400 hover:text-white transition-colors group/link">
                      <i className="fa-brands fa-github mr-3 text-scarlet group-hover/link:scale-110 transition-transform"></i>
                      Repository
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        @keyframes fadeInProject {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
};

export default Projects;
