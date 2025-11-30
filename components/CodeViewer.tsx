import React, { useState } from 'react';

interface CodeViewerProps {
  code: string;
  isPlaceholder?: boolean;
}

export const CodeViewer: React.FC<CodeViewerProps> = ({ code, isPlaceholder }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!code) return;
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy!', err);
    }
  };

  // Screen glare overlay
  const glare = (
    <div className="absolute top-0 right-0 w-[200px] h-[200px] bg-gradient-to-bl from-white/5 to-transparent pointer-events-none rounded-tr-sm"></div>
  );

  if (isPlaceholder) {
    return (
      <div className="h-full w-full mil-inset flex flex-col items-center justify-center text-[#444] p-8 relative overflow-hidden">
        {glare}
        <div className="w-24 h-24 border-2 border-[#2a2a2a] rounded-full flex items-center justify-center mb-4 opacity-50 relative">
          <div className="absolute inset-0 border border-[#222] rounded-full scale-110 border-dashed animate-[spin_10s_linear_infinite]"></div>
          <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={1} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
          </svg>
        </div>
        <p className="font-mono text-xs tracking-widest uppercase">Awaiting Data Stream</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full relative">
      <div className="flex items-center justify-between px-3 py-2 bg-[#1a1c1f] border border-b-0 border-[#111] rounded-t-sm shadow-md z-10">
        <div className="flex items-center gap-2">
           <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
           <span className="text-[10px] font-mono text-[#888] uppercase tracking-wider">indicator.pine</span>
        </div>
        <button
          onClick={handleCopy}
          className="mil-btn px-3 py-1 text-[10px] flex items-center gap-2 h-6"
        >
          {copied ? (
            <span className="text-green-400">COPIED</span>
          ) : (
            <span>COPY DATA</span>
          )}
        </button>
      </div>
      
      <div className="flex-1 mil-inset overflow-auto p-4 font-mono text-sm leading-6 relative group">
        {glare}
        {/* Subtle grid line background for the screen */}
        <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:20px_20px] opacity-20"></div>
        
        <pre className="text-[#d1d4dc] whitespace-pre-wrap break-words relative z-10 selection:bg-green-900 selection:text-white">
          <code>{code}</code>
        </pre>
      </div>
    </div>
  );
};