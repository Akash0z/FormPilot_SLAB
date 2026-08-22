import React, { useState } from 'react';
import { 
  AgentTaskNode, 
  AgentStepAction 
} from '../types';
import { 
  Search, 
  Globe, 
  FileText, 
  ShieldCheck, 
  FolderLock, 
  BarChart3, 
  FileEdit, 
  RefreshCw, 
  Lock, 
  CheckCircle2, 
  Loader2, 
  AlertTriangle,
  Info,
  ChevronRight
} from 'lucide-react';

interface AgentTaskGraphProps {
  tasks: AgentTaskNode[];
  currentStepIndex: number;
}

export const AgentTaskGraph: React.FC<AgentTaskGraphProps> = ({
  tasks,
  currentStepIndex,
}) => {
  const [selectedTask, setSelectedTask] = useState<AgentTaskNode | null>(null);

  const getIcon = (action: AgentStepAction) => {
    switch (action) {
      case 'SEARCH_OPPORTUNITIES':
        return <Search className="w-4 h-4" />;
      case 'NAVIGATE_PAGE':
        return <Globe className="w-4 h-4" />;
      case 'OPEN_PDF_BROCHURE':
        return <FileText className="w-4 h-4" />;
      case 'EVALUATE_ELIGIBILITY':
        return <ShieldCheck className="w-4 h-4" />;
      case 'CHECK_DOCUMENT_VAULT':
        return <FolderLock className="w-4 h-4" />;
      case 'CALCULATE_READINESS':
        return <BarChart3 className="w-4 h-4" />;
      case 'PREPARE_APPLICATION':
        return <FileEdit className="w-4 h-4" />;
      case 'RECOVER_BROWSER':
        return <RefreshCw className="w-4 h-4" />;
      case 'AWAIT_APPROVAL':
        return <Lock className="w-4 h-4" />;
      default:
        return <Info className="w-4 h-4" />;
    }
  };

  const getStatusBadge = (status: AgentTaskNode['status']) => {
    switch (status) {
      case 'completed':
        return (
          <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
            <CheckCircle2 className="w-3 h-3" />
            Done
          </span>
        );
      case 'running':
        return (
          <span className="flex items-center gap-1 text-[10px] font-bold text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded-full border border-blue-500/20 animate-pulse">
            <Loader2 className="w-3 h-3 animate-spin" />
            Active
          </span>
        );
      case 'recovering':
        return (
          <span className="flex items-center gap-1 text-[10px] font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/30">
            <RefreshCw className="w-3 h-3 animate-spin" />
            Healing DOM
          </span>
        );
      case 'paused':
        return (
          <span className="flex items-center gap-1 text-[10px] font-bold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded-full border border-indigo-500/20">
            <Lock className="w-3 h-3" />
            Approval Gate
          </span>
        );
      case 'failed':
        return (
          <span className="flex items-center gap-1 text-[10px] font-bold text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded-full border border-rose-500/20">
            <AlertTriangle className="w-3 h-3" />
            Failed
          </span>
        );
      default:
        return (
          <span className="text-[10px] font-medium text-slate-500 bg-slate-800/60 px-2 py-0.5 rounded-full border border-slate-700/50">
            Pending
          </span>
        );
    }
  };

  if (tasks.length === 0) {
    return (
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 text-center">
        <p className="text-sm text-slate-400">
          Agent task graph will render autonomously when you launch a goal.
        </p>
      </div>
    );
  }

  return (
    <div id="formpilot-task-graph" className="bg-slate-900/70 border border-slate-800 rounded-2xl p-4 sm:p-6 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-6 w-6 rounded-md bg-indigo-500/20 text-indigo-400 flex items-center justify-center">
            <BarChart3 className="w-3.5 h-3.5" />
          </div>
          <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
            Agent Execution Task Graph
          </h3>
        </div>
        <span className="text-xs text-slate-400 font-mono">
          {tasks.filter((t) => t.status === 'completed').length} / {tasks.length} Nodes Resolved
        </span>
      </div>

      {/* Task Graph Nodes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {tasks.map((task, idx) => {
          const isSelected = selectedTask?.id === task.id;
          const isCurrent = currentStepIndex === idx;

          return (
            <div
              key={task.id}
              onClick={() => setSelectedTask(task)}
              className={`p-3.5 rounded-xl border transition-all cursor-pointer relative ${
                task.status === 'completed'
                  ? 'bg-slate-950/80 border-emerald-900/40 hover:border-emerald-500/40'
                  : task.status === 'running'
                  ? 'bg-blue-950/30 border-blue-500/60 ring-2 ring-blue-500/20'
                  : task.status === 'recovering'
                  ? 'bg-amber-950/30 border-amber-500/60 ring-2 ring-amber-500/20'
                  : task.status === 'paused'
                  ? 'bg-indigo-950/40 border-indigo-500/60'
                  : 'bg-slate-950/40 border-slate-800/80 hover:border-slate-700'
              } ${isSelected ? 'ring-2 ring-indigo-400' : ''}`}
            >
              {/* Node Header */}
              <div className="flex items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2">
                  <div
                    className={`h-7 w-7 rounded-lg flex items-center justify-center ${
                      task.status === 'completed'
                        ? 'bg-emerald-500/20 text-emerald-400'
                        : task.status === 'running'
                        ? 'bg-blue-500/20 text-blue-400 animate-spin-slow'
                        : task.status === 'recovering'
                        ? 'bg-amber-500/20 text-amber-400'
                        : task.status === 'paused'
                        ? 'bg-indigo-500/20 text-indigo-400'
                        : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {getIcon(task.action)}
                  </div>
                  <span className="text-[11px] font-mono text-slate-400">Node #{task.stepNumber}</span>
                </div>
                {getStatusBadge(task.status)}
              </div>

              {/* Node Title & Description */}
              <h4 className="text-xs font-semibold text-white line-clamp-1 mb-1">{task.label}</h4>
              <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">{task.description}</p>

              {/* Task Evidence Snippet if available */}
              {task.evidence && (
                <div className="mt-2 pt-2 border-t border-slate-800/80 text-[10px] text-slate-300 font-mono flex items-center justify-between">
                  {task.evidence.score !== undefined && (
                    <span className="text-emerald-400">Score: {task.evidence.score}%</span>
                  )}
                  {task.evidence.vaultMatch && (
                    <span className="text-blue-400">
                      Vault: {task.evidence.vaultMatch.found.length}/{task.evidence.vaultMatch.required.length} Docs
                    </span>
                  )}
                  {task.evidence.pdfSnippet && <span className="text-indigo-400">PDF Extracted</span>}
                  {task.durationMs && <span className="text-slate-400">{task.durationMs}ms</span>}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Selected Task Inspector Modal / Callout */}
      {selectedTask && (
        <div className="p-4 rounded-xl bg-slate-950 border border-indigo-500/30 text-xs text-slate-200 space-y-2">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-white">Node #{selectedTask.stepNumber} Inspector:</span>
              <span className="text-indigo-400">{selectedTask.label}</span>
            </div>
            <button
              onClick={() => setSelectedTask(null)}
              className="text-slate-400 hover:text-white px-2 py-0.5 rounded bg-slate-800 text-[10px]"
            >
              Close
            </button>
          </div>
          <p className="text-slate-300">{selectedTask.description}</p>
          {selectedTask.targetUrl && (
            <p className="font-mono text-[11px] text-blue-400">Target URL: {selectedTask.targetUrl}</p>
          )}
          {selectedTask.evidence?.pdfSnippet && (
            <div className="p-2 rounded bg-slate-900 border border-slate-800 font-mono text-[10px] text-slate-300">
              <p className="text-slate-400 mb-1">PDF Text Extraction Sample:</p>
              {selectedTask.evidence.pdfSnippet}
            </div>
          )}
          {selectedTask.evidence?.vaultMatch && (
            <div className="grid grid-cols-2 gap-2 text-[11px]">
              <div className="p-2 rounded bg-emerald-950/40 border border-emerald-900/40">
                <span className="font-bold text-emerald-400">Verified Vault Docs ({selectedTask.evidence.vaultMatch.found.length}):</span>
                <ul className="list-disc list-inside mt-1 text-slate-300">
                  {selectedTask.evidence.vaultMatch.found.map((d, i) => (
                    <li key={i}>{d}</li>
                  ))}
                </ul>
              </div>
              <div className="p-2 rounded bg-rose-950/40 border border-rose-900/40">
                <span className="font-bold text-rose-400">Missing from Vault ({selectedTask.evidence.vaultMatch.missing.length}):</span>
                <ul className="list-disc list-inside mt-1 text-slate-300">
                  {selectedTask.evidence.vaultMatch.missing.length > 0 ? (
                    selectedTask.evidence.vaultMatch.missing.map((d, i) => <li key={i}>{d}</li>)
                  ) : (
                    <li>None (100% Complete)</li>
                  )}
                </ul>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
