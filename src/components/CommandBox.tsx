import React, { useState } from 'react';
import { 
  Sparkles, 
  Send, 
  Loader2, 
  Search, 
  Award, 
  Briefcase, 
  FileCheck, 
  ShieldAlert,
  ArrowRight
} from 'lucide-react';

interface CommandBoxProps {
  onExecute: (goal: string) => void;
  isRunning: boolean;
  statusText: string;
}

const PRESET_GOALS = [
  {
    icon: '🎓',
    label: 'SVMCM Scholarship',
    query: 'Apply for Swami Vivekananda Merit-cum-Means Scholarship (SVMCM) 2026',
    tag: 'Govt Grant',
  },
  {
    icon: '💻',
    label: 'STEM Internships',
    query: 'Find high-stipend software engineering internships and check transcript eligibility.',
    tag: 'High Match',
  },
  {
    icon: '🌟',
    label: 'Reliance Grant',
    query: 'Apply for Reliance Foundation Undergraduate Scholarship and verify income threshold.',
    tag: 'Merit-cum-Means',
  },
  {
    icon: '⚡',
    label: 'Google & Tech Grants',
    query: 'Find diversity tech grants, open-source fellowships, and prepare auto-fill drafts.',
    tag: 'Merit',
  },
];

export const CommandBox: React.FC<CommandBoxProps> = ({
  onExecute,
  isRunning,
  statusText,
}) => {
  const [goal, setGoal] = useState(
    'Find scholarships and internships I’m eligible for and prepare the best applications.'
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!goal.trim() || isRunning) return;
    onExecute(goal.trim());
  };

  const handleSelectPreset = (presetQuery: string) => {
    setGoal(presetQuery);
    if (!isRunning) {
      onExecute(presetQuery);
    }
  };

  return (
    <div id="formpilot-command-section" className="w-full bg-slate-900/80 border border-slate-800 rounded-2xl p-4 sm:p-6 shadow-xl relative overflow-hidden backdrop-blur-sm">
      {/* Background ambient gradient */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 space-y-4">
        {/* Header Title & Status Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded-md bg-blue-500/20 text-blue-400 flex items-center justify-center">
              <Sparkles className="w-3.5 h-3.5" />
            </div>
            <h2 className="text-sm font-semibold text-white uppercase tracking-wider">
              Autonomous Opportunity Command Center
            </h2>
          </div>

          {/* Live status badge */}
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-slate-950/70 border border-slate-800 text-xs">
            <span className={`w-2 h-2 rounded-full ${isRunning ? 'bg-amber-400 animate-pulse' : 'bg-emerald-400'}`} />
            <span className="text-slate-300 font-mono text-[11px] truncate max-w-[280px] sm:max-w-xs">
              {statusText}
            </span>
          </div>
        </div>

        {/* Big Search Command Form */}
        <form onSubmit={handleSubmit} className="relative">
          <div className="relative flex items-center">
            <div className="absolute left-4 text-slate-400 pointer-events-none">
              <Search className="w-5 h-5" />
            </div>
            <input
              id="input-agent-goal"
              type="text"
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              disabled={isRunning}
              placeholder="e.g. Find scholarships and internships I’m eligible for and prepare the best applications..."
              className="w-full pl-12 pr-36 py-3.5 sm:py-4 bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl text-sm sm:text-base text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all disabled:opacity-60"
            />
            <div className="absolute right-2 flex items-center gap-2">
              <button
                id="btn-execute-agent"
                type="submit"
                disabled={isRunning || !goal.trim()}
                className="flex items-center gap-2 px-4 py-2 sm:py-2.5 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-medium text-xs sm:text-sm shadow-md shadow-blue-600/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                {isRunning ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Agent Active...</span>
                  </>
                ) : (
                  <>
                    <span>Execute</span>
                    <Send className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </div>
          </div>
        </form>

        {/* Quick Preset Chips */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="text-xs text-slate-400 font-medium mr-1">Quick Prompts:</span>
          {PRESET_GOALS.map((preset, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleSelectPreset(preset.query)}
              disabled={isRunning}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-950/60 hover:bg-slate-800/80 border border-slate-800/80 text-xs text-slate-300 hover:text-white transition-all cursor-pointer disabled:opacity-50"
            >
              <span>{preset.icon}</span>
              <span>{preset.label}</span>
              {preset.tag && (
                <span className="text-[9px] px-1 py-0.2 rounded bg-blue-500/10 text-blue-400 font-semibold">
                  {preset.tag}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
