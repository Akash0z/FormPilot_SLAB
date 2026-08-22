import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { CommandBox } from './components/CommandBox';
import { AgentTaskGraph } from './components/AgentTaskGraph';
import { WebcmdBrowserViewport } from './components/WebcmdBrowserViewport';
import { LiveAgentStream } from './components/LiveAgentStream';
import { AgentRecoveryPanel } from './components/AgentRecoveryPanel';
import { OpportunityList } from './components/OpportunityList';
import { DocumentVaultModal } from './components/DocumentVaultModal';
import { ProfileDrawer } from './components/ProfileDrawer';
import { HumanApprovalModal } from './components/HumanApprovalModal';
import { SubmissionSuccessModal } from './components/SubmissionSuccessModal';

import { initialStudentProfile } from './data/initialProfile';
import { initialVaultDocuments } from './data/initialVault';
import { mockOpportunities } from './data/mockOpportunities';
import { 
  Opportunity, 
  StudentProfile, 
  VaultDocument, 
  WebcmdBrowserState 
} from './types';
import { agentEngine, AgentExecutionState } from './services/agentEngine';
import { webcmdAdapter, WebcmdMode } from './services/webcmdAdapter';
import { 
  FolderLock, 
  Sparkles, 
  ShieldCheck, 
  AlertTriangle, 
  CheckCircle2, 
  GraduationCap,
  Layers,
  Terminal,
  Activity
} from 'lucide-react';

export default function App() {
  // App States
  const [profile, setProfile] = useState<StudentProfile>(initialStudentProfile);
  const [vaultDocuments, setVaultDocuments] = useState<VaultDocument[]>(initialVaultDocuments);
  const [opportunities, setOpportunities] = useState<Opportunity[]>(mockOpportunities);
  
  // Agent & Webcmd Subscribed States
  const [agentState, setAgentState] = useState<AgentExecutionState>(agentEngine.getState());
  const [webcmdState, setWebcmdState] = useState<WebcmdBrowserState>(webcmdAdapter.getState());
  const [webcmdMode, setWebcmdMode] = useState<WebcmdMode>(webcmdAdapter.getMode());

  // Modal / Drawer Toggles
  const [vaultOpen, setVaultOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [approvalModalOpen, setApprovalModalOpen] = useState(false);
  const [successModalOpen, setSuccessModalOpen] = useState(false);

  // Subscribe to Agent Engine
  useEffect(() => {
    const unsubAgent = agentEngine.subscribe((state) => {
      setAgentState(state);
      if (state.approvalRequired) {
        setApprovalModalOpen(true);
      }
    });

    const unsubWebcmd = webcmdAdapter.subscribe((state) => {
      setWebcmdState(state);
    });

    return () => {
      unsubAgent();
      unsubWebcmd();
    };
  }, []);

  // Compute Missing Documents count across all opportunities vs Vault
  const vaultTypes = vaultDocuments.map((d) => d.type.toLowerCase());
  const hasIncomeCert = vaultTypes.includes('income_cert');
  const missingDocCount = hasIncomeCert ? 0 : 1; // Income Certificate missing by default

  // Handlers
  const handleExecuteGoal = (goal: string) => {
    agentEngine.executeGoal(goal, profile, vaultDocuments);
  };

  const handleLaunchForOpportunity = (opp: Opportunity) => {
    agentEngine.executeGoal(
      `Prepare application for ${opp.title} (${opp.organization})`,
      profile,
      vaultDocuments,
      opp
    );
  };

  const handleViewPdf = (opp: Opportunity) => {
    webcmdAdapter.openPdfViewer(
      opp.pdfTitle || 'Official_Brochure.pdf',
      opp.officialPdfUrl || 'https://official.org/pdf',
      opp.pdfExtractText || 'PDF eligibility clause contents extracted successfully.'
    );
  };

  const handleToggleWebcmdMode = () => {
    const nextMode: WebcmdMode =
      webcmdMode === 'emulated_sandbox' ? 'real_webcmd_cli' : 'emulated_sandbox';
    webcmdAdapter.setMode(nextMode);
    setWebcmdMode(nextMode);
  };

  const handleAddVaultDocument = (doc: VaultDocument) => {
    setVaultDocuments((prev) => [...prev, doc]);
  };

  const handleRemoveVaultDocument = (id: string) => {
    setVaultDocuments((prev) => prev.filter((d) => d.id !== id));
  };

  const handleApproveSubmission = async (signature: string) => {
    setApprovalModalOpen(false);
    await agentEngine.approveAndSubmit(signature);
    setSuccessModalOpen(true);
  };

  const handleCancelSubmission = () => {
    setApprovalModalOpen(false);
    agentEngine.cancelApproval();
  };

  const handleResetSession = () => {
    agentEngine.reset();
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-blue-500 selection:text-white flex flex-col">
      {/* Sticky Navigation */}
      <Navbar
        vaultDocuments={vaultDocuments}
        profile={profile}
        webcmdMode={webcmdMode}
        onToggleWebcmdMode={handleToggleWebcmdMode}
        onOpenVault={() => setVaultOpen(true)}
        onOpenProfile={() => setProfileOpen(true)}
        onReset={handleResetSession}
        missingDocCount={missingDocCount}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Hero & Command Box */}
        <CommandBox
          onExecute={handleExecuteGoal}
          isRunning={agentState.isRunning}
          statusText={agentState.statusText}
        />

        {/* Overview Stats & Document Intelligence Banner */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-between">
            <div>
              <span className="text-[11px] uppercase font-bold text-slate-400">Discovered Portals</span>
              <p className="text-xl font-bold text-white mt-0.5">{opportunities.length} Portals</p>
            </div>
            <div className="h-9 w-9 rounded-lg bg-blue-500/10 text-blue-400 flex items-center justify-center">
              <GraduationCap className="w-5 h-5" />
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-between">
            <div>
              <span className="text-[11px] uppercase font-bold text-slate-400">Document Vault</span>
              <p className="text-xl font-bold text-emerald-400 mt-0.5">{vaultDocuments.length} Verified Docs</p>
            </div>
            <div className="h-9 w-9 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
              <FolderLock className="w-5 h-5" />
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-between">
            <div>
              <span className="text-[11px] uppercase font-bold text-slate-400">Top Readiness</span>
              <p className="text-xl font-bold text-blue-400 mt-0.5">82% to 100%</p>
            </div>
            <div className="h-9 w-9 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center">
              <Sparkles className="w-5 h-5" />
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-between">
            <div>
              <span className="text-[11px] uppercase font-bold text-slate-400">Document Gap Alert</span>
              <p className="text-xl font-bold text-amber-400 mt-0.5">
                {!hasIncomeCert ? '1 Certificate Needed' : '0 Gaps (100% Ready)'}
              </p>
            </div>
            <div className="h-9 w-9 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5" />
            </div>
          </div>
        </div>

        {/* Live Execution Panels (Visible when agent is running or tasks exist) */}
        {agentState.tasks.length > 0 && (
          <div className="space-y-6">
            {/* Task Graph */}
            <AgentTaskGraph
              tasks={agentState.tasks}
              currentStepIndex={agentState.currentStepIndex}
            />

            {/* Side-by-Side: webcmd Browser Viewport + Live Activity Stream */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Webcmd Browser Sandbox Viewport (7 Cols) */}
              <div className="lg:col-span-7">
                <WebcmdBrowserViewport webcmdState={webcmdState} />
              </div>

              {/* Live Activity Stream & Quick Approval Trigger (5 Cols) */}
              <div className="lg:col-span-5 space-y-4">
                <LiveAgentStream
                  logs={agentState.logs}
                  statusText={agentState.statusText}
                />

                {/* Gatekeeper Callout if approval is pending */}
                {agentState.approvalRequired && (
                  <div className="p-4 rounded-2xl bg-indigo-950/60 border border-indigo-500/50 shadow-xl space-y-3">
                    <div className="flex items-center gap-2 text-amber-400 font-bold text-xs uppercase tracking-wider">
                      <ShieldCheck className="w-4 h-4" />
                      <span>Human Approval Required</span>
                    </div>
                    <p className="text-xs text-slate-300">
                      Application for <strong>{agentState.activeOpportunity?.title}</strong> is prepared and ready for submission.
                    </p>
                    <button
                      onClick={() => setApprovalModalOpen(true)}
                      className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-bold shadow-md shadow-blue-600/30 flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <ShieldCheck className="w-4 h-4" />
                      <span>Open Review & Approval Gate</span>
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Self-Healing Recovery Panel */}
            <AgentRecoveryPanel events={agentState.recoveryEvents} />
          </div>
        )}

        {/* Discovered Opportunities & Rankings */}
        <OpportunityList
          opportunities={opportunities}
          vaultDocuments={vaultDocuments}
          profile={profile}
          onLaunchAgent={handleLaunchForOpportunity}
          onViewPdf={handleViewPdf}
          isRunning={agentState.isRunning}
        />
      </main>

      {/* Modals & Drawers */}
      <DocumentVaultModal
        isOpen={vaultOpen}
        onClose={() => setVaultOpen(false)}
        documents={vaultDocuments}
        onAddDocument={handleAddVaultDocument}
        onRemoveDocument={handleRemoveVaultDocument}
      />

      <ProfileDrawer
        isOpen={profileOpen}
        onClose={() => setProfileOpen(false)}
        profile={profile}
        onUpdateProfile={setProfile}
      />

      <HumanApprovalModal
        draft={agentState.draft}
        isOpen={approvalModalOpen}
        onApprove={handleApproveSubmission}
        onCancel={handleCancelSubmission}
      />

      <SubmissionSuccessModal
        draft={agentState.draft}
        onClose={() => setSuccessModalOpen(false)}
      />
    </div>
  );
}
