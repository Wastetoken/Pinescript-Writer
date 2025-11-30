import React, { KeyboardEvent } from 'react';
import { GeneratorStatus } from '../types';

interface PromptInputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  status: GeneratorStatus;
}

export const PromptInput: React.FC<PromptInputProps> = ({ value, onChange, onSubmit, status }) => {
  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      onSubmit();
    }
  };

  const isGenerating = status === GeneratorStatus.GENERATING;

  return (
    <div className="flex flex-col gap-5 h-full">
      <div className="relative flex-1 group">
        {/* Label Overlay */}
        <div className="absolute top-2 right-3 text-[9px] text-[#333] font-mono pointer-events-none z-10 opacity-50">
          INPUT_STREAM_01
        </div>

        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder=">> INITIALIZE STRATEGY PARAMETERS..."
          className="w-full h-full mil-inset text-green-500/90 p-4 font-mono text-sm leading-relaxed outline-none resize-none placeholder-green-900/40 transition-all focus:text-green-400 focus:shadow-[inset_3px_3px_12px_rgba(0,0,0,0.8)]"
          disabled={isGenerating}
          style={{ fontFamily: '"JetBrains Mono", monospace' }}
        />
        
        {/* Scanline effect overlay (pure CSS) */}
        <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%),linear-gradient(90deg,rgba(255,0,0,0.03),rgba(0,255,0,0.01),rgba(0,0,255,0.03))] bg-[length:100%_2px,3px_100%] rounded-[2px] opacity-20"></div>
      </div>
      
      <div className="relative">
        {/* Hazard striping on button area */}
        <div className="absolute -top-3 left-0 right-0 h-1 bg-[repeating-linear-gradient(45deg,#2b2e33,#2b2e33_10px,#222_10px,#222_20px)] opacity-50"></div>

        <button
          onClick={onSubmit}
          disabled={isGenerating || !value.trim()}
          className={`w-full h-14 mil-btn mil-btn-primary rounded text-sm tracking-[0.2em] flex items-center justify-center gap-3 ${
            isGenerating ? 'opacity-90 cursor-wait' : ''
          }`}
        >
          {isGenerating ? (
            <>
              <svg className="animate-spin h-4 w-4 text-green-200" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>PROCESSING...</span>
            </>
          ) : (
            <>
              <span className="w-2 h-2 bg-green-300 rounded-full shadow-[0_0_5px_#fff]"></span>
              <span>EXECUTE SCRIPT</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};