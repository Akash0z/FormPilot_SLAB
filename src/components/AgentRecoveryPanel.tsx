import React from 'react';
import { 
  RefreshCw, 
  AlertTriangle, 
  CheckCircle2, 
  Sparkles, 
  ArrowRight, 
  Terminal, 
  ShieldCheck,
  Zap
} from 'lucide-react';
import { RecoveryEvent } from '../types';

interface AgentRecoveryPanelProps {
  events: RecoveryEvent[];
}

export const AgentRecoveryPanel: React.FC<AgentRecoveryPanelProps> = ({ events }) => {
  if (events.length === 0) {
    return null;
  }

  return (
    <div id="formpilot-recovery-panel" className="bg-slate-900/90 border border-amber-500/30 rounded-2xl p-4 sm:p-6 shadow-xl space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-6 w-6 rounded-md bg-amber-500/20 text-amber-400 flex items-center justify-center">
            <Zap className="w-3.5 h-3.5" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider flex items-center gap-2">
              Autonomous Agent Recovery & Self-Healing Panel
              <span className="px-2 py-0.2 rounded-full bg-amber-500/10 text-amber-400 text-[10px] font-bold border border-amber-500/30">
                {events.length} Self-Healed Discrepancy
              </span>
            </h3>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {events.map((evt) => (
          <div
            key={evt.id}
            className="p-4 rounded-xl bg-slate-950 border border-amber-500/20 space-y-3"
          >
            {/* Header: Step & Outcome */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800/80 pb-2.5">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-slate-800 text-[11px] font-mono text-slate-300">
                  {evt.stepName}
                </span>
                <span className="text-xs text-slate-400 font-mono">{evt.timestamp}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-mono text-emerald-400">
                  Healed in {evt.timeTakenMs}ms
                </span>
                <span className="flex items-center gap-1 text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                  <CheckCircle2 className="w-3 h-3" />
                  Resolved
                </span>
              </div>
            </div>

            {/* Problem & Recovery Steps matching prompt example */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              {/* Problem */}
              <div className="p-3 rounded-lg bg-rose-950/20 border border-rose-900/30 space-y-1">
                <div className="flex items-center gap-1.5 text-rose-400 font-semibold">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>Problem Detected</span>
                </div>
                <p className="text-slate-300 font-mono text-[11px] leading-relaxed">
                  ⚠ Expected &ldquo;{evt.expectedElement}&rdquo; not found
                </p>
                <p className="text-slate-400 text-[10px] leading-relaxed">
                  {evt.detectedIssue}
                </p>
              </div>

              {/* Strategy */}
              <div className="p-3 rounded-lg bg-blue-950/20 border border-blue-900/30 space-y-1">
                <div className="flex items-center gap-1.5 text-blue-400 font-semibold">
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Recovery Strategy</span>
                </div>
                <p className="text-slate-300 font-mono text-[11px] leading-relaxed">
                  🔄 Re-inspecting page DOM
                </p>
                <p className="text-slate-400 text-[10px] leading-relaxed">
                  {evt.recoveryStrategy}
                </p>
              </div>

              {/* Result */}
              <div className="p-3 rounded-lg bg-emerald-950/20 border border-emerald-900/30 space-y-1">
                <div className="flex items-center gap-1.5 text-emerald-400 font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Autonomous Result</span>
                </div>
                <p className="text-slate-300 font-mono text-[11px] leading-relaxed">
                  ✓ Found equivalent &ldquo;{evt.resolvedSelector}&rdquo;
                </p>
                <p className="text-emerald-400 font-semibold text-[10px] flex items-center gap-1">
                  ✓ Task resumed successfully
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
