import React, { useState } from 'react';
import { 
  Opportunity, 
  OpportunityType, 
  StudentProfile, 
  VaultDocument 
} from '../types';
import { OpportunityCard } from './OpportunityCard';
import { 
  Filter, 
  Sparkles, 
  Clock, 
  ArrowUpDown, 
  SlidersHorizontal,
  GraduationCap
} from 'lucide-react';

interface OpportunityListProps {
  opportunities: Opportunity[];
  vaultDocuments: VaultDocument[];
  profile: StudentProfile;
  onLaunchAgent: (opp: Opportunity) => void;
  onViewPdf: (opp: Opportunity) => void;
  isRunning: boolean;
}

export const OpportunityList: React.FC<OpportunityListProps> = ({
  opportunities,
  vaultDocuments,
  profile,
  onLaunchAgent,
  onViewPdf,
  isRunning,
}) => {
  const [selectedType, setSelectedType] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'readiness' | 'deadline' | 'reward'>('readiness');

  const filtered = opportunities.filter((opp) => {
    if (selectedType === 'all') return true;
    return opp.type === selectedType;
  });

  return (
    <div id="formpilot-opportunity-directory" className="space-y-4">
      {/* Filters & Sorting Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-900/60 p-4 rounded-2xl border border-slate-800">
        <div className="flex items-center gap-2">
          <div className="h-6 w-6 rounded-md bg-blue-500/20 text-blue-400 flex items-center justify-center">
            <GraduationCap className="w-3.5 h-3.5" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-white uppercase tracking-wider">
              Discovered Opportunities & Readiness Rankings
            </h2>
            <p className="text-xs text-slate-400">
              Matched against your verified profile & Document Vault
            </p>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { id: 'all', label: 'All Opportunities' },
            { id: 'scholarship', label: 'Scholarships' },
            { id: 'internship', label: 'Internships' },
            { id: 'fellowship', label: 'Fellowships' },
            { id: 'government_scheme', label: 'Govt Schemes' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedType(tab.id)}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                selectedType === tab.id
                  ? 'bg-blue-600 text-white font-semibold'
                  : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Opportunity Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((opp) => (
          <OpportunityCard
            key={opp.id}
            opportunity={opp}
            vaultDocuments={vaultDocuments}
            profile={profile}
            onLaunchAgent={onLaunchAgent}
            onViewPdf={onViewPdf}
            isRunning={isRunning}
          />
        ))}
      </div>
    </div>
  );
};
