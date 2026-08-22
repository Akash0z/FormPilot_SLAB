import React from 'react';
import { 
  Opportunity, 
  VaultDocument, 
  StudentProfile 
} from '../types';
import { 
  Award, 
  Calendar, 
  FileText, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  ArrowRight, 
  Sparkles, 
  Bot, 
  ExternalLink,
  ShieldCheck,
  Building
} from 'lucide-react';

interface OpportunityCardProps {
  opportunity: Opportunity;
  vaultDocuments: VaultDocument[];
  profile: StudentProfile;
  onLaunchAgent: (opp: Opportunity) => void;
  onViewPdf: (opp: Opportunity) => void;
  isRunning: boolean;
}

export const OpportunityCard: React.FC<OpportunityCardProps> = ({
  opportunity,
  vaultDocuments,
  profile,
  onLaunchAgent,
  onViewPdf,
  isRunning,
}) => {
  // Compute Document Readiness & Missing Docs dynamically from Vault
  const vaultTypes = vaultDocuments.map((d) => d.type.toLowerCase());
  const matchedDocs: string[] = [];
  const missingDocs: string[] = [];

  for (const reqDoc of opportunity.requiredDocuments) {
    const lowerReq = reqDoc.toLowerCase();
    let found = false;

    if (lowerReq.includes('college id') || lowerReq.includes('student id')) {
      found = vaultTypes.includes('college_id');
    } else if (lowerReq.includes('marksheet') || lowerReq.includes('transcript')) {
      found = vaultTypes.includes('marksheet');
    } else if (lowerReq.includes('aadhaar') || lowerReq.includes('id proof') || lowerReq.includes('govt id')) {
      found = vaultTypes.includes('aadhaar');
    } else if (lowerReq.includes('resume') || lowerReq.includes('cv')) {
      found = vaultTypes.includes('resume');
    } else if (lowerReq.includes('sop') || lowerReq.includes('purpose') || lowerReq.includes('essay')) {
      found = vaultTypes.includes('statement_of_purpose');
    } else if (lowerReq.includes('recommendation') || lowerReq.includes('lor')) {
      found = vaultTypes.includes('recommendation_letter');
    } else if (lowerReq.includes('income')) {
      found = vaultTypes.includes('income_cert');
    } else if (lowerReq.includes('domicile')) {
      found = vaultTypes.includes('domicile_cert');
    }

    if (found) {
      matchedDocs.push(reqDoc);
    } else {
      missingDocs.push(reqDoc);
    }
  }

  // Determine eligibility status
  const gpaPass = (profile.gpa || 8.0) >= (opportunity.minGpa || 7.0);
  const incomePass = !opportunity.maxFamilyIncome || (profile.familyIncome || 350000) <= opportunity.maxFamilyIncome;
  const isEligible = gpaPass && incomePass;

  // Real Readiness Score calculation
  const docRatio = matchedDocs.length / Math.max(opportunity.requiredDocuments.length, 1);
  const readinessScore = Math.min(100, Math.round(docRatio * 70 + (isEligible ? 30 : 15)));

  return (
    <div
      id={`opp-card-${opportunity.id}`}
      className="bg-slate-900/80 border border-slate-800 hover:border-slate-700 rounded-2xl p-5 shadow-lg flex flex-col justify-between transition-all hover:shadow-xl hover:shadow-blue-500/5 group relative overflow-hidden"
    >
      {/* Top Banner & Tags */}
      <div>
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 text-[11px] font-semibold uppercase tracking-wider">
              {opportunity.type.replace('_', ' ')}
            </span>
            <span className="text-xs text-slate-400 font-medium">
              {opportunity.categoryTag}
            </span>
          </div>

          {/* Eligibility Tag */}
          <span
            className={`px-2.5 py-0.5 rounded-full text-xs font-bold flex items-center gap-1 border ${
              isEligible
                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            {isEligible ? 'Eligible' : 'Needs Verification'}
          </span>
        </div>

        {/* Opportunity Title & Org */}
        <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-blue-300 transition-colors line-clamp-1 mb-1">
          {opportunity.title}
        </h3>
        <p className="text-xs text-slate-400 flex items-center gap-1.5 mb-3">
          <Building className="w-3.5 h-3.5 text-slate-500" />
          <span>{opportunity.organization}</span>
        </p>

        {/* Reward & Deadline */}
        <div className="grid grid-cols-2 gap-2 p-3 bg-slate-950/70 rounded-xl border border-slate-800/80 text-xs mb-4">
          <div>
            <span className="text-slate-500 block text-[10px] uppercase font-semibold">Award / Stipend</span>
            <span className="font-bold text-emerald-400 text-xs truncate block">
              {opportunity.reward}
            </span>
          </div>
          <div>
            <span className="text-slate-500 block text-[10px] uppercase font-semibold">Deadline</span>
            <span className="font-medium text-slate-300 flex items-center gap-1 text-xs">
              <Calendar className="w-3 h-3 text-slate-400" />
              {opportunity.deadline} ({opportunity.daysRemaining}d left)
            </span>
          </div>
        </div>

        {/* Application Readiness Score with Visual Meter */}
        <div className="space-y-1.5 mb-4">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-300 font-semibold flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              Application Readiness
            </span>
            <span
              className={`font-mono font-bold text-sm ${
                readinessScore >= 90
                  ? 'text-emerald-400'
                  : readinessScore >= 70
                  ? 'text-blue-400'
                  : 'text-amber-400'
              }`}
            >
              {readinessScore}% Ready
            </span>
          </div>

          <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                readinessScore >= 90
                  ? 'bg-gradient-to-r from-emerald-500 to-teal-400'
                  : readinessScore >= 70
                  ? 'bg-gradient-to-r from-blue-500 to-indigo-500'
                  : 'bg-gradient-to-r from-amber-500 to-orange-500'
              }`}
              style={{ width: `${readinessScore}%` }}
            />
          </div>
        </div>

        {/* Requirements & Document Vault Intelligence Checklist */}
        <div className="space-y-2 mb-4">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Required Documents:
            </span>
            <span className="text-[10px] text-slate-500 font-mono">
              {matchedDocs.length}/{opportunity.requiredDocuments.length} Verified
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs font-mono">
            {opportunity.requiredDocuments.map((doc, idx) => {
              const isPresent = matchedDocs.includes(doc);
              return (
                <div
                  key={idx}
                  className={`flex items-center gap-1.5 px-2 py-1 rounded border text-[11px] ${
                    isPresent
                      ? 'bg-emerald-950/20 border-emerald-900/40 text-emerald-300'
                      : 'bg-rose-950/20 border-rose-900/40 text-rose-300 font-semibold'
                  }`}
                >
                  {isPresent ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  ) : (
                    <XCircle className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                  )}
                  <span className="truncate">{doc}</span>
                </div>
              );
            })}
          </div>

          {/* Missing Document Alert if any */}
          {missingDocs.length > 0 && (
            <div className="p-2 rounded-lg bg-rose-500/10 border border-rose-500/20 text-[11px] text-rose-300 flex items-center gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5 text-rose-400 shrink-0" />
              <span>
                Missing: <strong className="text-white">{missingDocs.join(', ')}</strong> in Vault
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="pt-3 border-t border-slate-800/80 flex items-center gap-2">
        <button
          onClick={() => onLaunchAgent(opportunity)}
          disabled={isRunning}
          className="flex-1 py-2 px-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-xs flex items-center justify-center gap-2 shadow-md shadow-blue-600/20 transition-all disabled:opacity-50 cursor-pointer"
        >
          <Bot className="w-4 h-4" />
          <span>Launch Agent</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>

        {opportunity.officialPdfUrl && (
          <button
            onClick={() => onViewPdf(opportunity)}
            className="p-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-colors"
            title="Read Official PDF Notice"
          >
            <FileText className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};
