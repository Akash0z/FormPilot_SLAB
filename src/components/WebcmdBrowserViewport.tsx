import React, { useEffect, useState } from 'react';
import { 
  Globe, 
  Lock, 
  RotateCw, 
  Terminal, 
  FileText, 
  ExternalLink, 
  CheckCircle2, 
  AlertTriangle,
  Layers,
  Sparkles,
  X
} from 'lucide-react';
import { WebcmdBrowserState } from '../types';
import { webcmdAdapter } from '../services/webcmdAdapter';

interface WebcmdBrowserViewportProps {
  webcmdState: WebcmdBrowserState;
}

export const WebcmdBrowserViewport: React.FC<WebcmdBrowserViewportProps> = ({
  webcmdState,
}) => {
  const [activeTab, setActiveTab] = useState<'viewport' | 'pdf' | 'console'>('viewport');

  useEffect(() => {
    if (webcmdState.pdfViewerOpen) {
      setActiveTab('pdf');
    }
  }, [webcmdState.pdfViewerOpen]);

  return (
    <div id="webcmd-browser-viewport" className="w-full bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col h-[480px]">
      {/* Browser Window Chrome Topbar */}
      <div className="bg-slate-900 px-4 py-2.5 border-b border-slate-800 flex items-center justify-between gap-3">
        {/* Mac-style window dots */}
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-rose-500/80" />
          <div className="w-3 h-3 rounded-full bg-amber-500/80" />
          <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
        </div>

        {/* URL Address Bar */}
        <div className="flex-1 max-w-xl mx-auto flex items-center gap-2 px-3 py-1 bg-slate-950 border border-slate-800 rounded-lg text-xs font-mono text-slate-300">
          <Lock className="w-3 h-3 text-emerald-400 shrink-0" />
          <span className="truncate text-slate-200">{webcmdState.currentUrl}</span>
          {webcmdState.isLoading && (
            <RotateCw className="w-3 h-3 text-blue-400 animate-spin ml-auto shrink-0" />
          )}
        </div>

        {/* Tab View Switcher */}
        <div className="flex items-center gap-1 bg-slate-950 p-0.5 rounded-lg border border-slate-800 text-xs">
          <button
            onClick={() => setActiveTab('viewport')}
            className={`px-2.5 py-1 rounded font-medium transition-colors ${
              activeTab === 'viewport'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            DOM View
          </button>
          <button
            onClick={() => setActiveTab('pdf')}
            className={`px-2.5 py-1 rounded font-medium flex items-center gap-1 transition-colors ${
              activeTab === 'pdf'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <FileText className="w-3 h-3" />
            PDF View
            {webcmdState.activePdf && (
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            )}
          </button>
          <button
            onClick={() => setActiveTab('console')}
            className={`px-2.5 py-1 rounded font-medium flex items-center gap-1 transition-colors ${
              activeTab === 'console'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Terminal className="w-3 h-3" />
            Logs
          </button>
        </div>
      </div>

      {/* Main Viewport Content Area */}
      <div className="flex-1 relative overflow-auto bg-slate-950">
        {/* TAB 1: HTML DOM Viewport */}
        {activeTab === 'viewport' && (
          <div className="p-4 relative min-h-full">
            {/* Synthetic DOM markup render */}
            <div
              className="prose prose-invert max-w-none text-slate-200"
              dangerouslySetInnerHTML={{ __html: webcmdState.viewportHtml }}
            />

            {/* Active Selector Highlight Box */}
            {webcmdState.activeSelector && (
              <div
                className="absolute top-16 left-6 p-1 border-2 border-dashed border-blue-400 bg-blue-500/10 rounded pointer-events-none animate-pulse flex items-center gap-1.5 text-[10px] font-mono text-blue-300"
              >
                <Sparkles className="w-3 h-3 text-blue-400" />
                webcmd active target: {webcmdState.activeSelector}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: PDF Guideline Document Viewer */}
        {activeTab === 'pdf' && (
          <div className="p-6 bg-slate-900/90 min-h-full space-y-4">
            {webcmdState.activePdf ? (
              <div className="max-w-3xl mx-auto bg-slate-950 border border-slate-800 rounded-xl p-6 shadow-xl space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div className="flex items-center gap-2">
                    <FileText className="w-5 h-5 text-rose-400" />
                    <div>
                      <h4 className="text-sm font-bold text-white">{webcmdState.activePdf.title}</h4>
                      <p className="text-xs text-slate-400 font-mono">{webcmdState.activePdf.url}</p>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-xs font-semibold border border-emerald-500/20">
                    PDF Clauses Extracted
                  </span>
                </div>

                <div className="p-4 bg-slate-900 rounded-lg border border-slate-800 font-mono text-xs text-slate-300 whitespace-pre-wrap leading-relaxed">
                  {webcmdState.activePdf.content}
                </div>
              </div>
            ) : (
              <div className="text-center py-16 text-slate-500 text-xs">
                <FileText className="w-8 h-8 mx-auto mb-2 opacity-50" />
                No PDF opened yet. The agent opens official PDFs automatically when inspecting opportunities.
              </div>
            )}
          </div>
        )}

        {/* TAB 3: webcmd Console Logs */}
        {activeTab === 'console' && (
          <div className="p-4 font-mono text-xs bg-slate-950 text-emerald-400 min-h-full space-y-1">
            <div className="text-slate-500 text-[11px] pb-2 border-b border-slate-900 flex items-center justify-between">
              <span>webcmd Daemon Stderr/Stdout Stream</span>
              <span>Mode: {webcmdAdapter.getMode()}</span>
            </div>
            {webcmdState.consoleLogs.map((log, i) => (
              <div key={i} className="leading-relaxed hover:bg-slate-900/60 px-1 rounded">
                {log}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Browser Footer Status */}
      <div className="bg-slate-900/90 px-4 py-1.5 border-t border-slate-800 text-[11px] font-mono text-slate-400 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1 text-emerald-400">
            <CheckCircle2 className="w-3 h-3" />
            Sandboxed Web Engine
          </span>
          <span>DOM Nodes: 142</span>
        </div>
        <span className="text-slate-500 truncate max-w-xs">
          Title: {webcmdState.pageTitle}
        </span>
      </div>
    </div>
  );
};
