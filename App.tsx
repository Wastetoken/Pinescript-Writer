import React, { useState } from 'react';
import { Header } from './components/Header';
import { PromptInput } from './components/PromptInput';
import { CodeViewer } from './components/CodeViewer';
import { generatePineScript } from './services/geminiService';
import { GeneratorStatus } from './types';
import { EXAMPLE_PROMPTS } from './constants';

export default function App() {
  const [prompt, setPrompt] = useState('');
  const [generatedCode, setGeneratedCode] = useState('');
  const [status, setStatus] = useState<GeneratorStatus>(GeneratorStatus.IDLE);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    setStatus(GeneratorStatus.GENERATING);
    setError(null);
    setGeneratedCode('');

    const response = await generatePineScript(prompt);

    if (response.error) {
      setError(response.error);
      setStatus(GeneratorStatus.ERROR);
    } else if (response.code) {
      setGeneratedCode(response.code);
      setStatus(GeneratorStatus.SUCCESS);
    } else {
      setError("No code generated. Please try again.");
      setStatus(GeneratorStatus.ERROR);
    }
  };

  const loadExample = (text: string) => {
    setPrompt(text);
  };

  return (
    <div className="min-h-screen flex flex-col overflow-hidden">
      <Header />
      
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-2 gap-6 h-[calc(100vh-80px)] overflow-hidden">
        
        {/* LEFT PANEL: CONTROLS */}
        <div className="mil-panel p-1 flex flex-col h-full relative group">
          {/* Decorative Screws */}
          <div className="absolute top-2 left-2 z-10 screw opacity-50"></div>
          <div className="absolute top-2 right-2 z-10 screw opacity-50"></div>
          <div className="absolute bottom-2 left-2 z-10 screw opacity-50"></div>
          <div className="absolute bottom-2 right-2 z-10 screw opacity-50"></div>

          <div className="bg-[#2b2e33] flex-1 rounded border border-[#1f2124] p-5 flex flex-col overflow-y-auto h-full shadow-[inset_0_0_20px_rgba(0,0,0,0.5)]">
            
            <div className="flex items-center justify-between mb-4 border-b border-gray-700/50 pb-2">
              <h2 className="text-sm font-bold tracking-widest text-[#8b8e96] uppercase flex items-center gap-2">
                <span className="w-1 h-4 bg-orange-500/80 block rounded-[1px]"></span>
                Input Parameters
              </h2>
              <span className="text-[10px] font-mono text-[#555] border border-[#444] px-1 rounded">SYS.READY</span>
            </div>

            <p className="text-xs text-[#8b8e96] mb-4 font-mono leading-relaxed">
              ENTER STRATEGY OBJECTIVES. SYSTEM WILL AUTO-INJECT RISK MANAGEMENT PROTOCOLS.
            </p>
            
            <PromptInput 
              value={prompt} 
              onChange={setPrompt} 
              onSubmit={handleGenerate}
              status={status}
            />

            {status === GeneratorStatus.ERROR && (
              <div className="mt-4 p-3 bg-red-900/30 border-l-2 border-red-600 text-red-300 text-xs font-mono shadow-inner">
                <strong className="block uppercase text-[10px] tracking-wider mb-1 text-red-500">System Failure</strong>
                {error}
              </div>
            )}

            <div className="mt-6 border-t border-[#3a3d44] pt-4">
               <h3 className="text-[10px] font-bold text-[#555] uppercase tracking-widest mb-3">Quick Load Protocols</h3>
               <div className="grid grid-cols-1 gap-2">
                 {EXAMPLE_PROMPTS.map((example, idx) => (
                   <button
                     key={idx}
                     onClick={() => loadExample(example.text)}
                     className="mil-btn text-left p-2 px-3 text-xs flex items-center justify-between group"
                   >
                     <span className="text-[#aaa] group-hover:text-white truncate">{example.label}</span>
                     <span className="text-[10px] text-[#555] group-hover:text-[#888] font-mono">LOAD</span>
                   </button>
                 ))}
                  {/* User Requested Button */}
                  <button
                     onClick={() => loadExample("This pinescript will show a marker on the graph when the RSI reaches 30 as well as 80. 30 will be for buying and 80 will be for selling.")}
                     className="mil-btn text-left p-2 px-3 text-xs flex items-center justify-between group border-l-2 border-l-blue-500/50"
                  >
                     <span className="text-blue-200/80 group-hover:text-blue-100 truncate">RSI 30/80 (USER_REQ)</span>
                     <span className="text-[10px] text-blue-900 group-hover:text-blue-400 font-mono">EXEC</span>
                   </button>
               </div>
            </div>
          </div>
        </div>

        {/* RIGHT PANEL: OUTPUT */}
        <div className="mil-panel p-1 flex flex-col h-full relative">
           {/* Decorative Screws */}
           <div className="absolute top-2 left-2 z-10 screw opacity-50"></div>
           <div className="absolute top-2 right-2 z-10 screw opacity-50"></div>
           <div className="absolute bottom-2 left-2 z-10 screw opacity-50"></div>
           <div className="absolute bottom-2 right-2 z-10 screw opacity-50"></div>

           <div className="bg-[#2b2e33] flex-1 rounded border border-[#1f2124] p-5 flex flex-col overflow-hidden shadow-[inset_0_0_20px_rgba(0,0,0,0.5)]">
              <div className="flex items-center justify-between mb-4 border-b border-gray-700/50 pb-2">
                <h2 className="text-sm font-bold tracking-widest text-[#8b8e96] uppercase flex items-center gap-2">
                  <span className="w-1 h-4 bg-green-600/80 block rounded-[1px]"></span>
                  Output Terminal
                </h2>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono text-[#666] uppercase">Status</span>
                  <div className={`led ${status === GeneratorStatus.SUCCESS ? 'on' : status === GeneratorStatus.GENERATING ? 'busy' : status === GeneratorStatus.ERROR ? 'error' : ''}`}></div>
                </div>
              </div>
              
              <div className="flex-1 min-h-0 relative">
                <CodeViewer 
                  code={generatedCode} 
                  isPlaceholder={status === GeneratorStatus.IDLE || (status === GeneratorStatus.GENERATING && !generatedCode)} 
                />
              </div>
           </div>
        </div>

      </main>
    </div>
  );
}