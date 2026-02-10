
import React from 'react';

const LoadingScreen: React.FC = () => {
  return (
    <div className="fixed inset-0 z-[100] bg-slate-950 flex flex-col items-center justify-center overflow-hidden">
      {/* Background Synaptic Ripples */}
      <div className="absolute inset-0 flex items-center justify-center opacity-20">
        <div className="ripple w-64 h-64 border border-scarlet/30 rounded-full animate-ping-slow"></div>
        <div className="absolute ripple w-96 h-96 border border-scarlet/20 rounded-full animate-ping-slower"></div>
      </div>

      <div className="relative z-10 flex flex-col items-center">
        {/* Brain Icon with Pulse Effect */}
        <div className="relative mb-12">
          <div className="absolute inset-0 bg-scarlet blur-2xl opacity-20 animate-pulse-fast"></div>
          <div className="relative w-24 h-24 bg-slate-900 border border-white/10 rounded-[2rem] flex items-center justify-center shadow-2xl overflow-hidden group">
            <i className="fa-solid fa-brain text-4xl text-scarlet animate-bounce-subtle"></i>
            
            {/* Inner "Synapse" Sparks */}
            <div className="absolute top-2 right-4 w-1 h-1 bg-white rounded-full animate-sparkle-1"></div>
            <div className="absolute bottom-4 left-6 w-1 h-1 bg-white rounded-full animate-sparkle-2"></div>
            <div className="absolute top-1/2 left-2 w-1 h-1 bg-scarlet rounded-full animate-sparkle-3"></div>
          </div>
        </div>

        {/* Thematic Text */}
        <div className="text-center space-y-3">
          <p className="text-[10px] uppercase font-black tracking-[1.2em] text-white animate-fade-in-out ml-[1.2em]">
            Synthesizing Insights
          </p>
          <div className="h-[1px] w-32 bg-slate-800 mx-auto overflow-hidden relative">
            <div className="absolute inset-y-0 left-0 bg-scarlet w-full -translate-x-full animate-progress"></div>
          </div>
          <p className="text-slate-600 text-[8px] uppercase tracking-[0.4em] font-bold">
            Josiah B. Sta Maria
          </p>
        </div>
      </div>

      <style>{`
        @keyframes ping-slow {
          0% { transform: scale(1); opacity: 0.8; }
          100% { transform: scale(2); opacity: 0; }
        }
        @keyframes ping-slower {
          0% { transform: scale(1); opacity: 0.5; }
          100% { transform: scale(3); opacity: 0; }
        }
        .animate-ping-slow {
          animation: ping-slow 3s cubic-bezier(0, 0, 0.2, 1) infinite;
        }
        .animate-ping-slower {
          animation: ping-slower 4.5s cubic-bezier(0, 0, 0.2, 1) infinite;
        }
        @keyframes pulse-fast {
          0%, 100% { opacity: 0.1; transform: scale(1); }
          50% { opacity: 0.3; transform: scale(1.1); }
        }
        .animate-pulse-fast {
          animation: pulse-fast 2s ease-in-out infinite;
        }
        @keyframes bounce-subtle {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
        .animate-bounce-subtle {
          animation: bounce-subtle 3s ease-in-out infinite;
        }
        @keyframes progress {
          0% { transform: translateX(-100%); }
          50% { transform: translateX(0); }
          100% { transform: translateX(100%); }
        }
        .animate-progress {
          animation: progress 2.5s cubic-bezier(0.65, 0, 0.35, 1) infinite;
        }
        @keyframes sparkle {
          0%, 100% { opacity: 0; transform: scale(0); }
          50% { opacity: 1; transform: scale(1.5); }
        }
        .animate-sparkle-1 { animation: sparkle 1.5s ease-in-out infinite; }
        .animate-sparkle-2 { animation: sparkle 1.5s ease-in-out infinite 0.5s; }
        .animate-sparkle-3 { animation: sparkle 1.5s ease-in-out infinite 1s; }
        
        @keyframes fade-in-out {
          0%, 100% { opacity: 0.4; letter-spacing: 1.2em; }
          50% { opacity: 1; letter-spacing: 1.4em; }
        }
        .animate-fade-in-out {
          animation: fade-in-out 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default LoadingScreen;
