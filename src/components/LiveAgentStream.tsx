import React from 'react';
import { 
  Terminal, 
  CheckCircle2, 
  AlertTriangle, 
  RefreshCw, 
  Info, 
  Bot, 
  FileText, 
  ShieldCheck, 
  FolderLock,
  ChevronDown
} from 'lucide-react';
import { AgentLogEntry } from '../types';

interface LiveAgentStreamProps {
  logs: AgentLogEntry[];
  statusText: string;
}

export const LiveAgentStream: React.FC<LiveAgentStreamProps> = ({ logs, statusText }) => {
  return (
    <div id="live-agent-stream" className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-3">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-6 w-6 rounded-md bg-blue-500/20 text-blue-400 flex items-center justify-center">
            <Bot className="w-3.5 h-3.5" />
          </div>
          <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
            Live Agent Activity Stream
          </h3>
        </div>
        <span className="text-xs text-slate-400 font-mono">
          {logs.length} Operations Logged
        </span>
      </div>

      {/* Stream List */}
      <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
        {logs.length === 0 ? (
          <div className="py-8 text-center text-xs text-slate-500 font-mono">
            Waiting for agent execution...
          </div>
        ) : (
          logs.map((log) => {
            return (
              <div
                key={log.id}
                className={`p-2.5 rounded-lg border text-xs font-mono transition-all ${
                  log.type === 'success'
                    ? 'bg-emerald-950/20 border-emerald-900/40 text-emerald-300'
                    : log.type === 'warning'
                    ? 'bg-amber-950/20 border-amber-900/40 text-amber-300'
                    : log.type === 'recovery'
                    ? 'bg-purple-950/30 border-purple-900/50 text-purple-300'
                    : log.type === 'action'
                    ? 'bg-blue-950/20 border-blue-900/40 text-blue-300'
                    : 'bg-slate-950/60 border-slate-800 text-slate-300'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-slate-900 border border-slate-800 text-slate-400 font-semibold">
                      {log.step}
                    </span>
                    <span className="text-white font-medium">{log.message}</span>
                  </div>
                  <span className="text-[10px] text-slate-500 shrink-0">{log.timestamp}</span>
                </div>

                {log.browserCommand && (
                  <div className="mt-1.5 pl-2 border-l-2 border-slate-700 text-[11px] text-slate-400">
                    <span className="text-slate-500">$ </span>
                    {log.browserCommand}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
