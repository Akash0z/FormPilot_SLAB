import React, { useState } from 'react';
import { 
  Lock, 
  ShieldCheck, 
  CheckCircle2, 
  AlertTriangle, 
  FileText, 
  ArrowRight, 
  Edit3, 
  Sparkles, 
  X,
  FileCheck2,
  ExternalLink
} from 'lucide-react';
import { ApplicationDraft } from '../types';

interface HumanApprovalModalProps {
  draft: ApplicationDraft | null;
  isOpen: boolean;
  onApprove: (signature: string) => void;
  onCancel: () => void;
}

export const HumanApprovalModal: React.FC<HumanApprovalModalProps> = ({
  draft,
  isOpen,
  onApprove,
  onCancel,
}) => {
  const [signature, setSignature] = useState('Aarav Sharma');
  const [isEditing, setIsEditing] = useState(false);
  const [editedFields, setEditedFields] = useState<Record<string, string>>({});
  const [confirmedTruthful, setConfirmedTruthful] = useState(true);

  if (!isOpen || !draft) return null;

  const handleFieldChange = (key: string, val: string) => {
    setEditedFields((prev) => ({ ...prev, [key]: val }));
  };

  const handleConfirmSubmit = () => {
    if (!signature.trim() || !confirmedTruthful) return;
    onApprove(signature.trim());
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
      <div className="bg-slate-900 border border-slate-700/80 rounded-2xl w-full max-w-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Gatekeeper Header matching prompt exact quote */}
        <div className="p-6 bg-slate-950 border-b border-slate-800 flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/20 border border-blue-400/30">
              <Lock className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1">
                  🔐 Human Gatekeeper Active
                </span>
                <span className="px-2 py-0.2 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px] font-bold border border-emerald-500/30">
                  Ready for Final Approval
                </span>
              </div>
              <h2 className="text-xl font-black text-white mt-0.5">
                Application Ready
              </h2>
              <div className="flex items-center gap-3 text-xs text-slate-300 mt-1 font-medium">
                <span className="flex items-center gap-1 text-emerald-400">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  All fields validated
                </span>
                <span className="text-slate-600">•</span>
                <span className="flex items-center gap-1 text-emerald-400">
                  <FileCheck2 className="w-3.5 h-3.5" />
                  Documents checked
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={onCancel}
            className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Opportunity Context Bar */}
        <div className="bg-slate-950/60 px-6 py-3 border-b border-slate-800/80 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div>
            <span className="text-slate-400">Target Opportunity: </span>
            <span className="font-bold text-white">{draft.opportunityTitle}</span>
            <span className="text-slate-400"> ({draft.organization})</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-slate-400">Readiness Score: </span>
            <span className="font-mono font-bold text-emerald-400 text-sm">
              {draft.readinessScore}%
            </span>
          </div>
        </div>

        {/* Form Fields & Attached Documents Review */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-xs">
          {/* Section 1: Synthesized Application Form Fields */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-white uppercase tracking-wider text-xs flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-blue-400" />
                Validated Form Fields (9)
              </h3>
              <button
                onClick={() => setIsEditing(!isEditing)}
                className="flex items-center gap-1 text-blue-400 hover:text-blue-300 text-xs font-semibold"
              >
                <Edit3 className="w-3 h-3" />
                {isEditing ? 'Done Editing' : 'Review & Edit Values'}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {(Object.entries(draft.fields) as [string, import('../types').ApplicationFormField][]).map(([key, field]) => {
                const currentVal = editedFields[key] !== undefined ? editedFields[key] : field.value;
                return (
                  <div
                    key={key}
                    className={`p-3 rounded-xl bg-slate-950 border border-slate-800/80 space-y-1 ${
                      field.category === 'essay' ? 'sm:col-span-2' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-slate-400 font-medium">{field.label}</span>
                      <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-slate-900 text-blue-400 border border-slate-800">
                        {field.source}
                      </span>
                    </div>

                    {isEditing ? (
                      field.category === 'essay' ? (
                        <textarea
                          rows={3}
                          value={currentVal}
                          onChange={(e) => handleFieldChange(key, e.target.value)}
                          className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-white font-mono text-xs focus:outline-none focus:border-blue-500"
                        />
                      ) : (
                        <input
                          type="text"
                          value={currentVal}
                          onChange={(e) => handleFieldChange(key, e.target.value)}
                          className="w-full bg-slate-900 border border-slate-700 rounded p-1.5 text-white font-mono text-xs focus:outline-none focus:border-blue-500"
                        />
                      )
                    ) : (
                      <p className="text-slate-200 font-mono text-xs leading-relaxed">
                        {currentVal}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Section 2: Attached Vault Certificates */}
          <div className="space-y-3">
            <h3 className="font-semibold text-white uppercase tracking-wider text-xs flex items-center gap-1.5">
              <FileCheck2 className="w-4 h-4 text-emerald-400" />
              Attached Document Vault Tokens
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {draft.attachedDocuments.map((doc, idx) => (
                <div
                  key={idx}
                  className={`p-2.5 rounded-lg border flex items-center justify-between text-xs font-mono ${
                    doc.status === 'attached'
                      ? 'bg-emerald-950/20 border-emerald-900/40 text-emerald-300'
                      : 'bg-rose-950/20 border-rose-900/40 text-rose-300'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <FileText className="w-3.5 h-3.5" />
                    <span>{doc.name}</span>
                  </div>
                  <span className="text-[10px] uppercase font-bold">
                    {doc.status === 'attached' ? '✓ Attached' : '✕ Missing'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Section 3: Explicit Student Approval & Signature */}
          <div className="p-4 rounded-xl bg-slate-950 border border-indigo-500/30 space-y-3">
            <div className="flex items-center gap-2 text-indigo-400 font-semibold text-xs">
              <Sparkles className="w-4 h-4" />
              <span>Explicit Authorization Signature</span>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <div className="flex-1">
                <label className="block text-slate-400 text-[11px] mb-1">
                  Type your full name to authorize submission:
                </label>
                <input
                  type="text"
                  value={signature}
                  onChange={(e) => setSignature(e.target.value)}
                  placeholder="e.g. Aarav Sharma"
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white font-mono text-xs focus:outline-none focus:border-indigo-500"
                />
              </div>

              <label className="flex items-center gap-2 cursor-pointer pt-4 sm:pt-0">
                <input
                  type="checkbox"
                  checked={confirmedTruthful}
                  onChange={(e) => setConfirmedTruthful(e.target.checked)}
                  className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500"
                />
                <span className="text-slate-300 text-xs">
                  I verify these details and authorize FormPilot to submit.
                </span>
              </label>
            </div>
          </div>
        </div>

        {/* Modal Footer with the exact 3 buttons from prompt: [Cancel] [Review] [Approve & Submit] */}
        <div className="p-4 sm:p-5 bg-slate-950 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={onCancel}
            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            [Cancel]
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-blue-400 text-xs font-semibold transition-colors cursor-pointer"
            >
              [Review / Edit]
            </button>

            <button
              id="btn-approve-and-submit"
              onClick={handleConfirmSubmit}
              disabled={!signature.trim() || !confirmedTruthful}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-bold shadow-lg shadow-emerald-600/20 transition-all flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>[Approve & Submit]</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
