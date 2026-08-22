import React from 'react';
import { 
  Bot, 
  FolderLock, 
  User, 
  CheckCircle2, 
  AlertTriangle, 
  Terminal, 
  Sparkles,
  ShieldCheck,
  RotateCcw
} from 'lucide-react';
import { VaultDocument, StudentProfile } from '../types';
import { WebcmdMode } from '../services/webcmdAdapter';

interface NavbarProps {
  vaultDocuments: VaultDocument[];
  profile: StudentProfile;
  webcmdMode: WebcmdMode;
  onToggleWebcmdMode: () => void;
  onOpenVault: () => void;
  onOpenProfile: () => void;
  onReset: () => void;
  missingDocCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  vaultDocuments,
  profile,
  webcmdMode,
  onToggleWebcmdMode,
  onOpenVault,
  onOpenProfile,
  onReset,
  missingDocCount,
}) => {
  return (
    <header id="formpilot-navbar" className="sticky top-0 z-40 w-full border-b border-slate-800 bg-slate-950/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand & Tagline */}
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/20 text-white font-bold">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl font-black tracking-tight text-white">FormPilot</span>
              <span className="px-2 py-0.5 text-[10px] uppercase font-bold tracking-wider rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
                Browser Agent
              </span>
            </div>
            <p className="text-xs text-slate-400 font-medium">
              “From eligible to application-ready.”
            </p>
          </div>
        </div>

        {/* Action Controls & Badges */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* webcmd Adapter Mode Toggle */}
          <button
            id="btn-toggle-webcmd-mode"
            onClick={onToggleWebcmdMode}
            className={`hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
              webcmdMode === 'real_webcmd_cli'
                ? 'bg-emerald-950/60 text-emerald-300 border-emerald-500/40'
                : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700'
            }`}
            title="Click to toggle webcmd execution mode"
          >
            <Terminal className="w-3.5 h-3.5 text-blue-400" />
            <span>webcmd:</span>
            <span className="font-semibold text-white">
              {webcmdMode === 'real_webcmd_cli' ? 'Live CLI Bridge' : 'Emulated Sandbox'}
            </span>
          </button>

          {/* Document Vault Button */}
          <button
            id="btn-open-vault"
            onClick={onOpenVault}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-medium text-slate-200 transition-colors"
          >
            <FolderLock className="w-4 h-4 text-amber-400" />
            <span className="hidden sm:inline">Document Vault</span>
            <span className="px-1.5 py-0.2 text-[11px] rounded bg-slate-800 text-slate-300 font-semibold">
              {vaultDocuments.length}
            </span>
            {missingDocCount > 0 && (
              <span className="flex items-center gap-1 px-1.5 py-0.5 text-[10px] rounded-full bg-rose-500/10 text-rose-400 border border-rose-500/30">
                <AlertTriangle className="w-2.5 h-2.5" />
                {missingDocCount} Missing
              </span>
            )}
          </button>

          {/* Student Profile Button */}
          <button
            id="btn-open-profile"
            onClick={onOpenProfile}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-medium text-slate-200 transition-colors"
          >
            <User className="w-4 h-4 text-indigo-400" />
            <div className="text-left hidden lg:block">
              <span className="block text-slate-200 text-xs leading-none font-semibold">{profile.name}</span>
              <span className="block text-[10px] text-slate-400 leading-tight">{profile.degree} (GPA {profile.gpa})</span>
            </div>
            <span className="lg:hidden text-xs">Profile</span>
          </button>

          {/* Reset Engine Button */}
          <button
            id="btn-reset-session"
            onClick={onReset}
            className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800 transition-colors"
            title="Reset Agent Session"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
