
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Affiliations from './components/Affiliations';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AiAssistant from './components/AiAssistant';
import LoadingScreen from './components/LoadingScreen';
import Cursor from './components/Cursor';
import MovingGeometry from './components/MovingGeometry';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
      setTimeout(reveal, 100);
    }, 2000);

    const reveal = () => {
      const reveals = document.querySelectorAll('.reveal');
      reveals.forEach((element) => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 100;
        if (elementTop < windowHeight - elementVisible) {
          element.classList.add('active');
        }
      });
    };

    window.addEventListener('scroll', reveal);

    const handleScroll = () => {
      const sections = ['home', 'about', 'affiliations', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 150;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          if (
            element.offsetTop <= scrollPosition &&
            element.offsetTop + element.offsetHeight > scrollPosition
          ) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', reveal);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleNavigate = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setActiveSection(sectionId);
    }
  };

  return (
    <div className="relative flex flex-col lg:flex-row min-h-screen bg-slate-950">
      {isLoading && <LoadingScreen />}
      <Cursor />
      <MovingGeometry />
      
      {/* Mobile Header Nav */}
      <div className="lg:hidden relative z-50">
        <Navbar onNavigate={handleNavigate} activeSection={activeSection} />
      </div>

      {/* Main Sidebar - Ultra-compact spacing for 1080p/1440p visibility */}
      <aside className="lg:w-[38%] xl:w-[30%] lg:h-screen lg:sticky lg:top-0 p-8 lg:p-10 xl:p-14 flex flex-col bg-slate-950/80 backdrop-blur-sm z-10 border-b lg:border-b-0 lg:border-r border-slate-900/40 overflow-y-auto scrollbar-hide">
        <div className="space-y-8">
          <Hero onNavigate={handleNavigate} />
          
          <nav className="hidden lg:flex flex-col space-y-3 pt-2">
            {['home', 'about', 'affiliations', 'projects', 'contact'].map((section) => (
              <button
                key={section}
                onClick={() => handleNavigate(section)}
                className="flex items-center group text-left w-fit"
              >
                <span className={`h-[1px] transition-all duration-500 mr-4 ${activeSection === section ? 'w-14 bg-scarlet' : 'w-7 bg-slate-800 group-hover:w-14 group-hover:bg-slate-400'}`}></span>
                <span className={`text-[9px] uppercase tracking-[0.4em] font-black transition-colors ${activeSection === section ? 'text-white' : 'text-slate-600 group-hover:text-slate-300'}`}>
                  {section}
                </span>
              </button>
            ))}
          </nav>
        </div>
        
        <div className="mt-10 hidden lg:block pb-2">
           <p className="text-slate-700 text-[8px] font-black uppercase tracking-[0.6em]">
             Empathy-Led Efficiency
           </p>
        </div>
      </aside>

      <main className="lg:w-[62%] xl:w-[70%] flex flex-col relative z-10">
        <div className="max-w-5xl mx-auto w-full">
          <section id="home" className="lg:hidden h-0 overflow-hidden" />
          <About />
          <Affiliations />
          <Projects />
          <Contact />
          <Footer />
        </div>
      </main>

      <AiAssistant />

      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-scarlet/5 blur-[120px] rounded-full pointer-events-none z-0"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/5 blur-[120px] rounded-full pointer-events-none z-0"></div>
    </div>
  );
};

export default App;
