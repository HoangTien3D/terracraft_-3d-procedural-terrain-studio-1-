/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useAppStore } from '../store';
import { Sparkles, Key, AlertTriangle, Cpu, Terminal, HelpCircle, Code } from 'lucide-react';

export default function AIPanel() {
  const {
    openRouterKey,
    openRouterModel,
    aiPrompt,
    aiIsGenerating,
    aiError,
    aiLastResponse,
    setOpenRouterKey,
    setOpenRouterModel,
    setAiPrompt,
    generateWithAI,
    generateLocalDemo,
  } = useAppStore();

  const handleKeyChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setOpenRouterKey(e.target.value);
  };

  return (
    <div className="flex flex-col h-full bg-[#141417] border border-[#2D2D33] rounded overflow-hidden">
      {/* Panel Header */}
      <div className="flex items-center gap-2 px-4 py-2.5 bg-[#18181B] border-b border-[#2D2D33]">
        <Sparkles className="w-4 h-4 text-blue-400 animate-pulse" />
        <span className="font-sans font-semibold text-xs tracking-wide text-[#E0E0E0]">
          LLM GENERATOR PROMPT (AI PROCEDURAL STUDIO)
        </span>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-3 space-y-3 custom-scrollbar text-[#E0E0E0] text-xs">
        
        {/* Intro */}
        <p className="leading-relaxed text-[#A1A1AA] text-[11px]">
          Describe the terrain or material you want to generate.
        </p>

        {/* API Key Box - Allowed since the user explicitly requested it! */}
        <div className="bg-[#252529] p-2.5 rounded border border-[#3F3F46] space-y-2">
          <div className="flex items-center gap-1.5 font-medium text-[#E0E0E0]">
            <Key className="w-3 h-3 text-blue-400" />
            <span className="text-[11px]">OpenRouter Credentials</span>
          </div>
          
          <div className="space-y-1">
            <div className="flex justify-between items-center">
              <label className="text-[9px] text-[#A1A1AA] uppercase tracking-wider font-bold">API Key</label>
              <a href="https://openrouter.ai" target="_blank" rel="noreferrer" className="text-blue-400 hover:underline text-[9px]">Get Key</a>
            </div>
            <input
              type="password"
              value={openRouterKey}
              onChange={handleKeyChange}
              placeholder="sk-or-v1-..."
              className="w-full bg-[#141417] border border-[#3F3F46] rounded px-2 py-1 text-[#E0E0E0] font-mono text-[11px] focus:outline-none focus:border-blue-500 placeholder-white/20"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[9px] text-[#A1A1AA] uppercase tracking-wider font-bold">Model</label>
            <div className="space-y-1">
              <input
                type="text"
                value={openRouterModel}
                onChange={(e) => setOpenRouterModel(e.target.value)}
                placeholder="Type model name, e.g. openrouter/free"
                className="w-full bg-[#141417] border border-[#3F3F46] rounded px-2 py-1 text-[#E0E0E0] font-mono text-[11px] focus:outline-none focus:border-blue-500 placeholder-white/20"
              />
              
              {/* Quick suggestions chips */}
              <div className="flex flex-wrap gap-1 pt-0.5">
                {[
                  { label: "OR Free", id: "openrouter/free" },
                  { label: "Gemini Flash", id: "google/gemini-2.5-flash:free" },
                  { label: "Llama 3", id: "meta-llama/llama-3-8b-instruct:free" },
                ].map((chip) => (
                  <button
                    key={chip.id}
                    type="button"
                    onClick={() => setOpenRouterModel(chip.id)}
                    className={`px-1 py-0.5 rounded text-[8px] font-mono border transition-all cursor-pointer ${
                      openRouterModel === chip.id
                        ? "bg-blue-600/10 border-blue-500 text-blue-400 font-bold"
                        : "bg-[#141417] border-[#3F3F46] text-[#A1A1AA] hover:text-[#E0E0E0] hover:bg-[#252529]"
                    }`}
                  >
                    {chip.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Natural Language Prompt */}
        <div className="space-y-1">
          <label className="block text-[#A1A1AA] font-bold uppercase tracking-wider text-[9px]">Design Prompt</label>
          <textarea
            value={aiPrompt}
            onChange={(e) => setAiPrompt(e.target.value)}
            rows={2}
            placeholder="Describe the landscape to generate (e.g., A frozen crystalline glacial plateau...)"
            className="w-full bg-[#252529] border border-[#3F3F46] rounded p-2 text-[#E0E0E0] focus:outline-none focus:border-blue-500 leading-normal text-[11px] resize-none"
          />
        </div>

        {/* Action Buttons */}
        <div className="space-y-1.5">
          <button
            onClick={generateWithAI}
            disabled={aiIsGenerating}
            className="w-full py-1.5 bg-blue-600 hover:bg-blue-500 disabled:bg-[#252529] disabled:border-[#3F3F46] text-white font-bold uppercase rounded text-[10px] tracking-wider transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-md"
          >
            <Sparkles className="w-3.5 h-3.5 text-white/80" />
            <span>{aiIsGenerating ? 'GENERATING...' : 'RUN GENERATOR'}</span>
          </button>

          {/* Sandbox Fallback */}
          <button
            onClick={generateLocalDemo}
            type="button"
            className="w-full py-1.5 bg-[#2d2d33] hover:bg-[#3f3f46] text-[#E0E0E0] font-bold uppercase rounded text-[10px] tracking-wider border border-[#3F3F46] transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Cpu className="w-3 h-3 text-blue-400" />
            <span>OFFLINE GENERATOR (SANDBOX)</span>
          </button>
        </div>

        {/* Error Block */}
        {aiError && (
          <div className="p-2 bg-red-950/20 border border-red-900/50 rounded text-red-300 space-y-0.5 text-[10px] leading-normal animate-fade-in">
            <div className="flex items-center gap-1 font-semibold">
              <AlertTriangle className="w-3.5 h-3.5 text-red-400" />
              <span>AI Error</span>
            </div>
            <p>{aiError}</p>
          </div>
        )}

        {/* Console / Last Response */}
        {aiLastResponse && (
          <div className="space-y-1.5">
            <div className="flex items-center gap-1.5 font-medium text-[#A1A1AA] uppercase tracking-wider text-[9px]">
              <Terminal className="w-3 h-3 text-blue-400" />
              <span>Output Log</span>
            </div>
            <div className="bg-black/40 rounded p-2 border border-white/5 font-mono text-[9px] text-green-500 overflow-x-auto max-h-32 whitespace-pre scrollbar-thin leading-tight">
              {aiLastResponse}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
