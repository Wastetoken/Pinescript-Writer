import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="relative z-20 bg-[#202225] border-b border-black shadow-[0_2px_10px_rgba(0,0,0,0.5)]">
      {/* Top Stripe */}
      <div className="h-1 bg-gradient-to-r from-[#2b2e33] via-[#484c54] to-[#2b2e33] w-full opacity-50"></div>
      
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          {/* Logo Badge */}
          <div className="w-10 h-10 bg-[#2b2e33] rounded-[4px] border border-[#444] shadow-[inset_1px_1px_2px_rgba(255,255,255,0.05),inset_-1px_-1px_2px_rgba(0,0,0,0.8)] flex items-center justify-center relative">
             <div className="absolute top-0.5 left-0.5 w-1 h-1 rounded-full bg-[#111] opacity-50"></div>
             <div className="absolute top-0.5 right-0.5 w-1 h-1 rounded-full bg-[#111] opacity-50"></div>
             <div className="absolute bottom-0.5 left-0.5 w-1 h-1 rounded-full bg-[#111] opacity-50"></div>
             <div className="absolute bottom-0.5 right-0.5 w-1 h-1 rounded-full bg-[#111] opacity-50"></div>
             <span className="font-bold text-gray-400 text-lg font-mono">PS</span>
          </div>

          <div>
            <h1 className="text-xl font-bold text-etched tracking-widest text-[#d1d4dc] uppercase font-['Chakra_Petch'] leading-none">
              Pine Script Architect <span className="text-[10px] align-top text-orange-500/80 ml-1">V6.0</span>
            </h1>
            <div className="flex items-center gap-2 mt-1">
               <span className="w-1.5 h-1.5 rounded-full bg-green-900 shadow-[0_0_4px_#14532d]"></span>
               <p className="text-[10px] font-mono text-[#666] uppercase tracking-wider">System Online // Gemini Core</p>
            </div>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-1 bg-[#1a1c1f] p-1 rounded-md shadow-[inset_0_1px_3px_rgba(0,0,0,0.8)] border-b border-[#333]">
          {['MANUAL', 'HISTORY', 'CONFIG'].map((label) => (
             <button key={label} className="px-4 py-1.5 text-[10px] font-bold text-[#555] hover:text-[#888] hover:bg-[#25282c] rounded transition-colors uppercase tracking-wider font-mono">
               {label}
             </button>
          ))}
        </div>
      </div>
    </header>
  );
};