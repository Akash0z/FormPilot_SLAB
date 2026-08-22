import React from 'react';
import { 
  CheckCircle2, 
  ExternalLink, 
  Download, 
  X, 
  ShieldCheck, 
  Building, 
  Calendar,
  Sparkles,
  Copy
} from 'lucide-react';
import { ApplicationDraft } from '../types';

interface SubmissionSuccessModalProps {
  draft: ApplicationDraft | null;
  onClose: () => void;
}

export const SubmissionSuccessModal: React.FC<SubmissionSuccessModalProps> = ({
  draft,
  onClose,
}) => {
  const [copied, setCopied] = React.useState(false);

  if (!draft || draft.status !== 'submitted') return null;

  const handleCopy = () => {
    if (draft.submissionHash) {
      navigator.clipboard?.writeText(draft.submissionHash);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
      <div className="bg-slate-900 border border-emerald-500/30 rounded-2xl w-full max-w-xl shadow-2xl overflow-hidden flex flex-col p-6 space-y-6">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/30">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <div>
              <span className="text-[11px] font-mono uppercase font-bold text-emerald-400">
                Official Submission Dispatched
              </span>
              <h2 className="text-xl font-black text-white">Application Submitted!</h2>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg bg-slate-950 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Opportunity & Receipt Info */}
        <div className="space-y-3 bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs">
          <div className="flex justify-between items-center border-b border-slate-800 pb-2.5">
            <span className="text-slate-400">Target Opportunity:</span>
            <span className="font-bold text-white text-right">{draft.opportunityTitle}</span>
          </div>

          <div className="flex justify-between items-center border-b border-slate-800 pb-2.5">
            <span className="text-slate-400">Organization:</span>
            <span className="font-semibold text-slate-200">{draft.organization}</span>
          </div>

          <div className="flex justify-between items-center border-b border-slate-800 pb-2.5">
            <span className="text-slate-400">Submission Timestamp:</span>
            <span className="font-mono text-slate-300">
              {new Date(draft.submittedAt || Date.now()).toLocaleString()}
            </span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-slate-400">Cryptographic Receipt Ref:</span>
            <div className="flex items-center gap-1.5 font-mono text-emerald-400 font-bold">
              <span>{draft.submissionHash}</span>
              <button
                onClick={handleCopy}
                className="p-1 text-slate-400 hover:text-white transition-colors"
                title="Copy Reference"
              >
                <Copy className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
          {copied && (
            <p className="text-[10px] text-emerald-400 text-right font-mono">
              ✓ Copied reference to clipboard!
            </p>
          )}
        </div>

        {/* Audit Verification Badge */}
        <div className="p-3 rounded-lg bg-blue-950/20 border border-blue-900/30 text-xs text-slate-300 flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-blue-400 shrink-0" />
          <span>
            Application signed and verified with Document Vault credentials. Next status update expected via email within 5 business days.
          </span>
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-2 pt-2">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
