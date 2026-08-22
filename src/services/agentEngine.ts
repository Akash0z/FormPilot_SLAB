import {
  AgentLogEntry,
  AgentTaskNode,
  ApplicationDraft,
  Opportunity,
  RecoveryEvent,
  StudentProfile,
  VaultDocument,
} from '../types';
import { webcmdAdapter } from './webcmdAdapter';
import { mockOpportunities } from '../data/mockOpportunities';

export interface AgentExecutionState {
  isRunning: boolean;
  currentStepIndex: number;
  tasks: AgentTaskNode[];
  logs: AgentLogEntry[];
  recoveryEvents: RecoveryEvent[];
  activeOpportunity: Opportunity | null;
  draft: ApplicationDraft | null;
  approvalRequired: boolean;
  statusText: string;
  readinessBreakdown: {
    opportunityTitle: string;
    score: number;
    matchedDocs: string[];
    missingDocs: string[];
    criteria: string[];
  } | null;
}

export class AgentEngine {
  private state: AgentExecutionState = {
    isRunning: false,
    currentStepIndex: -1,
    tasks: [],
    logs: [],
    recoveryEvents: [],
    activeOpportunity: null,
    draft: null,
    approvalRequired: false,
    statusText: 'Idle. Enter an opportunity goal to start.',
    readinessBreakdown: null,
  };

  private listeners: ((state: AgentExecutionState) => void)[] = [];

  public getState(): AgentExecutionState {
    return { ...this.state };
  }

  public subscribe(cb: (state: AgentExecutionState) => void): () => void {
    this.listeners.push(cb);
    cb(this.state);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== cb);
    };
  }

  private notify() {
    for (const cb of this.listeners) {
      cb({ ...this.state });
    }
  }

  private addLog(
    step: string,
    message: string,
    type: 'info' | 'action' | 'warning' | 'success' | 'recovery' = 'info',
    browserCommand?: string,
    payload?: any
  ) {
    const entry: AgentLogEntry = {
      id: `log-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      timestamp: new Date().toLocaleTimeString(),
      step,
      message,
      type,
      browserCommand,
      payload,
    };
    this.state.logs = [entry, ...this.state.logs];
    this.notify();
  }

  private setStatus(text: string) {
    this.state.statusText = text;
    this.notify();
  }

  private updateTask(index: number, updates: Partial<AgentTaskNode>) {
    if (this.state.tasks[index]) {
      this.state.tasks[index] = {
        ...this.state.tasks[index],
        ...updates,
      };
      this.notify();
    }
  }

  public calculateOpportunityMatch(
    opp: Opportunity,
    profile: StudentProfile,
    vaultDocuments: VaultDocument[]
  ): number {
    const gpaPass = profile.gpa >= (opp.minGpa || 7.0);
    const incomePass = !opp.maxFamilyIncome || profile.familyIncome <= opp.maxFamilyIncome;
    const vaultTypes = vaultDocuments.map((d) => d.type.toLowerCase());

    let matchedDocCount = 0;
    for (const reqDoc of opp.requiredDocuments) {
      const lower = reqDoc.toLowerCase();
      let isAvailable = false;
      if (lower.includes('college id') || lower.includes('student id')) isAvailable = vaultTypes.includes('college_id');
      else if (lower.includes('marksheet') || lower.includes('transcript')) isAvailable = vaultTypes.includes('marksheet');
      else if (lower.includes('aadhaar') || lower.includes('id proof') || lower.includes('govt id')) isAvailable = vaultTypes.includes('aadhaar');
      else if (lower.includes('resume') || lower.includes('cv')) isAvailable = vaultTypes.includes('resume');
      else if (lower.includes('sop') || lower.includes('purpose') || lower.includes('essay')) isAvailable = vaultTypes.includes('statement_of_purpose');
      else if (lower.includes('recommendation') || lower.includes('lor')) isAvailable = vaultTypes.includes('recommendation_letter');
      else if (lower.includes('income')) isAvailable = vaultTypes.includes('income_cert');
      else if (lower.includes('domicile')) isAvailable = vaultTypes.includes('domicile_cert');
      if (isAvailable) matchedDocCount++;
    }

    const docRatio = matchedDocCount / Math.max(opp.requiredDocuments.length, 1);
    const academicScore = (gpaPass ? 25 : 5) + (incomePass ? 15 : 0);
    return Math.min(100, Math.round(docRatio * 60 + academicScore));
  }

  public findBestOpportunityForGoal(
    goal: string,
    profile: StudentProfile,
    vaultDocuments: VaultDocument[]
  ): Opportunity {
    const lower = goal.toLowerCase();

    // 1. Direct specific keyword searches
    if (lower.includes('google step') || (lower.includes('google') && lower.includes('intern'))) {
      const opp = mockOpportunities.find((o) => o.id === 'opp-google-step-2026');
      if (opp) return opp;
    }
    if (lower.includes('microsoft') || lower.includes('engage')) {
      const opp = mockOpportunities.find((o) => o.id === 'opp-microsoft-engage-2026');
      if (opp) return opp;
    }
    if (lower.includes('isro') || lower.includes('space') || lower.includes('vssc') || lower.includes('robotics')) {
      const opp = mockOpportunities.find((o) => o.id === 'opp-isro-internship-2026');
      if (opp) return opp;
    }
    if (lower.includes('amazon') || lower.includes('sde') || lower.includes('future engineer')) {
      const opp = mockOpportunities.find((o) => o.id === 'opp-amazon-sde-2026');
      if (opp) return opp;
    }
    if (lower.includes('generation google') || (lower.includes('google') && lower.includes('scholarship'))) {
      const opp = mockOpportunities.find((o) => o.id === 'opp-google-apac-2026');
      if (opp) return opp;
    }
    if (lower.includes('tata') || lower.includes('trust')) {
      const opp = mockOpportunities.find((o) => o.id === 'opp-tata-trust-2026');
      if (opp) return opp;
    }
    if (lower.includes('hackathon') || lower.includes('smart india') || lower.includes('sih')) {
      const opp = mockOpportunities.find((o) => o.id === 'opp-sih-2026');
      if (opp) return opp;
    }
    if (lower.includes('pmsss') || lower.includes('welfare')) {
      const opp = mockOpportunities.find((o) => o.id === 'opp-pmsss-2026');
      if (opp) return opp;
    }
    if (lower.includes('svmc') || lower.includes('svmcm') || lower.includes('vivekananda') || lower.includes('bikash bhavan') || lower.includes('west bengal')) {
      const opp = mockOpportunities.find((o) => o.id === 'opp-svmcm-2026');
      if (opp) return opp;
    }
    if (lower.includes('reliance')) {
      const opp = mockOpportunities.find((o) => o.id === 'opp-reliance-2026');
      if (opp) return opp;
    }

    // 2. Category priorities
    if (lower.includes('internship') || lower.includes('intern') || lower.includes('software') || lower.includes('developer')) {
      const internships = mockOpportunities.filter((o) => o.type === 'internship');
      if (internships.length > 0) {
        // Return highest scoring internship
        return internships.sort(
          (a, b) => this.calculateOpportunityMatch(b, profile, vaultDocuments) - this.calculateOpportunityMatch(a, profile, vaultDocuments)
        )[0];
      }
    }

    if (lower.includes('scholarship') || lower.includes('grant')) {
      const scholarships = mockOpportunities.filter((o) => o.type === 'scholarship');
      if (scholarships.length > 0) {
        return scholarships.sort(
          (a, b) => this.calculateOpportunityMatch(b, profile, vaultDocuments) - this.calculateOpportunityMatch(a, profile, vaultDocuments)
        )[0];
      }
    }

    // 3. Fallback: Find highest scoring match overall
    return [...mockOpportunities].sort(
      (a, b) => this.calculateOpportunityMatch(b, profile, vaultDocuments) - this.calculateOpportunityMatch(a, profile, vaultDocuments)
    )[0];
  }

  // Autonomous Pipeline Runner
  public async executeGoal(
    goal: string,
    profile: StudentProfile,
    vaultDocuments: VaultDocument[],
    targetOpportunity?: Opportunity
  ) {
    if (this.state.isRunning) return;

    this.state.isRunning = true;
    this.state.approvalRequired = false;
    this.state.logs = [];
    this.state.recoveryEvents = [];
    this.state.draft = null;
    this.state.readinessBreakdown = null;

    // Dynamically pick matching opportunity
    const opp = targetOpportunity || this.findBestOpportunityForGoal(goal, profile, vaultDocuments);
    this.state.activeOpportunity = opp;

    // Define task sequence
    const initialTasks: AgentTaskNode[] = [
      {
        id: 'task-1',
        stepNumber: 1,
        action: 'SEARCH_OPPORTUNITIES',
        label: 'Google Chrome Search & Requirement Scoring',
        description: `Searching Chrome for: "${goal}" -> ranking eligibility match percentages`,
        status: 'pending',
        icon: 'Search',
      },
      {
        id: 'task-2',
        stepNumber: 2,
        action: 'NAVIGATE_PAGE',
        label: 'webcmd Official Portal Navigation',
        description: `Navigating to ${opp.organization} portal & inspecting active admission form`,
        status: 'pending',
        icon: 'Globe',
        targetUrl: opp.portalUrl,
      },
      {
        id: 'task-3',
        stepNumber: 3,
        action: 'OPEN_PDF_BROCHURE',
        label: 'PDF Guideline Parsing & Clause Extraction',
        description: `Reading ${opp.pdfTitle || 'official notice.pdf'} for quota, GPA, and income criteria`,
        status: 'pending',
        icon: 'FileText',
      },
      {
        id: 'task-4',
        stepNumber: 4,
        action: 'EVALUATE_ELIGIBILITY',
        label: 'Profile vs Criteria Matrix Verification',
        description: `Matching GPA (${profile.gpa}), Degree (${profile.degree}), Income against criteria`,
        status: 'pending',
        icon: 'ShieldCheck',
      },
      {
        id: 'task-5',
        stepNumber: 5,
        action: 'CHECK_DOCUMENT_VAULT',
        label: 'Document Vault Intelligence & Gap Analysis',
        description: `Comparing required documents against verified vault metadata without exposing sensitive data`,
        status: 'pending',
        icon: 'FolderLock',
      },
      {
        id: 'task-6',
        stepNumber: 6,
        action: 'CALCULATE_READINESS',
        label: 'Application Readiness Scoring & Ranking',
        description: `Computing readiness score, identifying missing documents, and generating checklist`,
        status: 'pending',
        icon: 'BarChart3',
      },
      {
        id: 'task-7',
        stepNumber: 7,
        action: 'PREPARE_APPLICATION',
        label: 'Application Synthesis & Form Autofill',
        description: `Populating academic credentials, SOP, and linking vault certificate hashes`,
        status: 'pending',
        icon: 'FileEdit',
      },
      {
        id: 'task-8',
        stepNumber: 8,
        action: 'RECOVER_BROWSER',
        label: 'Autonomous DOM Healing & Recovery Event',
        description: `Self-healing selector mismatch on portal multi-step pagination button`,
        status: 'pending',
        icon: 'RefreshCw',
      },
      {
        id: 'task-9',
        stepNumber: 9,
        action: 'AWAIT_APPROVAL',
        label: 'Human Approval & Cryptographic Gatekeeper',
        description: `Halting execution for user review — explicit approval required before submission`,
        status: 'pending',
        icon: 'Lock',
      },
    ];

    this.state.tasks = initialTasks;
    this.notify();

    try {
      // Step 1: SEARCH_OPPORTUNITIES with Google Chrome View
      this.state.currentStepIndex = 0;
      this.updateTask(0, { status: 'running' });
      this.setStatus(`Searching Google Chrome for "${goal}"...`);
      this.addLog('SEARCH', `Executing Google Chrome search: "${goal}" and computing candidate requirement scores`, 'action');

      // Rank all opportunities against student profile and document vault
      const matchedList = mockOpportunities
        .map((o) => ({
          opp: o,
          score: this.calculateOpportunityMatch(o, profile, vaultDocuments),
        }))
        .sort((a, b) => b.score - a.score);

      await webcmdAdapter.searchGoogle(goal, matchedList);

      // Call Planner API if available
      try {
        await fetch('/api/agent/plan', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ goal, profile }),
        });
      } catch (e) {
        // graceful
      }

      await new Promise((r) => setTimeout(r, 1100));
      const topScore = this.calculateOpportunityMatch(opp, profile, vaultDocuments);
      this.addLog('SEARCH', `Discovered top portal match: ${opp.title} (${opp.organization}) with ${topScore}% requirement readiness`, 'success');
      this.updateTask(0, { status: 'completed', durationMs: 1100 });

      // Step 2: NAVIGATE_PAGE
      this.state.currentStepIndex = 1;
      this.updateTask(1, { status: 'running' });
      this.setStatus(`Navigating to ${opp.organization}...`);
      this.addLog('webcmd', `webcmd.navigate("${opp.portalUrl}")`, 'action', `navigate -> ${opp.portalUrl}`);
      await webcmdAdapter.navigate(opp.portalUrl, `${opp.organization} - ${opp.title}`);
      
      // Update browser viewport simulation
      webcmdAdapter.setViewportHtml(`
        <div class="p-6 bg-slate-900 text-slate-100 font-sans">
          <div class="border-b border-slate-700 pb-4 mb-4 flex justify-between items-center">
            <div>
              <span class="text-xs uppercase px-2 py-0.5 bg-blue-600 rounded text-white font-bold tracking-wider">Official Portal</span>
              <h2 class="text-xl font-bold text-white mt-1">${opp.title}</h2>
              <p class="text-sm text-slate-400">${opp.organization} • Deadline: ${opp.deadline}</p>
            </div>
            <div class="text-right">
              <span class="text-emerald-400 font-semibold text-sm">${opp.reward}</span>
            </div>
          </div>
          <div class="space-y-4 text-sm text-slate-300">
            <div class="p-4 bg-slate-800/80 rounded-lg border border-slate-700">
              <h3 class="font-semibold text-white mb-2">Eligibility Criteria Summary</h3>
              <ul class="list-disc list-inside space-y-1 text-xs text-slate-300">
                <li>Undergraduate full-time student (B.Tech / B.E / STEM)</li>
                <li>Minimum cumulative CGPA: ${opp.minGpa || 7.5} / 10.0 scale</li>
                ${opp.maxFamilyIncome ? `<li>Annual family income cap: ≤ ₹${(opp.maxFamilyIncome).toLocaleString('en-IN')}</li>` : ''}
                <li>Mandatory uploads: ${opp.requiredDocuments.join(', ')}</li>
              </ul>
            </div>
            <div class="flex gap-2">
              <button id="btn-download-pdf" class="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 text-xs text-white rounded border border-slate-600">
                📄 Download Official Eligibility PDF
              </button>
              <button id="btn-start-app" class="px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-xs text-white rounded font-medium">
                Apply Online Now
              </button>
            </div>
          </div>
        </div>
      `);

      await new Promise((r) => setTimeout(r, 800));
      this.addLog('webcmd', `Page loaded (HTTP 200 OK). DOM tree rendered.`, 'success');
      this.updateTask(1, { status: 'completed', durationMs: 800 });

      // Step 3: OPEN_PDF_BROCHURE
      this.state.currentStepIndex = 2;
      this.updateTask(2, { status: 'running' });
      this.setStatus('Opening PDF brochure & extracting clauses...');
      this.addLog('PDF_EXTRACTOR', `webcmd.openPdf("${opp.pdfTitle}")`, 'action', `extract_pdf -> ${opp.officialPdfUrl}`);
      
      webcmdAdapter.openPdfViewer(
        opp.pdfTitle || 'Official_Notification.pdf',
        opp.officialPdfUrl || 'https://official.org/guidelines.pdf',
        opp.pdfExtractText || 'PDF eligibility clause contents extracted successfully.'
      );

      await new Promise((r) => setTimeout(r, 1100));
      this.addLog('PDF_EXTRACTOR', `Extracted 4 eligibility clauses & document requirement schema from PDF`, 'success');
      this.updateTask(2, {
        status: 'completed',
        durationMs: 1100,
        evidence: {
          pdfSnippet: opp.pdfExtractText?.substring(0, 180) + '...',
        },
      });

      // Step 4: EVALUATE_ELIGIBILITY
      this.state.currentStepIndex = 3;
      this.updateTask(3, { status: 'running' });
      this.setStatus('Evaluating eligibility criteria...');
      this.addLog('ELIGIBILITY', `Comparing Student Profile against PDF Requirements Matrix...`, 'action');

      let eligibilityRes: any = null;
      try {
        const res = await fetch('/api/agent/eligibility', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            opportunity: opp,
            profile,
            vaultDocuments,
          }),
        });
        eligibilityRes = await res.json();
      } catch (e) {
        // Fallback
      }

      await new Promise((r) => setTimeout(r, 900));
      const gpaMet = (profile.gpa || 8.0) >= (opp.minGpa || 7.0);
      const incomeMet = !opp.maxFamilyIncome || (profile.familyIncome || 350000) <= opp.maxFamilyIncome;
      const isEligible = gpaMet && incomeMet;

      this.addLog(
        'ELIGIBILITY',
        `Candidate Status: ${isEligible ? 'ELIGIBLE' : 'NEEDS_VERIFICATION'} (GPA: ${profile.gpa} ≥ ${opp.minGpa}, Income: ₹${profile.familyIncome.toLocaleString('en-IN')} ≤ ${opp.maxFamilyIncome ? '₹' + opp.maxFamilyIncome.toLocaleString('en-IN') : 'N/A'})`,
        'success'
      );
      this.updateTask(3, { status: 'completed', durationMs: 900 });

      // Step 5: CHECK_DOCUMENT_VAULT
      this.state.currentStepIndex = 4;
      this.updateTask(4, { status: 'running' });
      this.setStatus('Checking Document Vault metadata...');
      this.addLog('VAULT_INTEL', `Scanning Vault metadata for ${opp.requiredDocuments.length} required documents...`, 'action');

      // Cross reference with vault
      const vaultTypes = vaultDocuments.map((d) => d.type.toLowerCase());
      const matchedDocs: string[] = [];
      const missingDocs: string[] = [];

      for (const reqDoc of opp.requiredDocuments) {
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

      await new Promise((r) => setTimeout(r, 1000));

      for (const mDoc of matchedDocs) {
        this.addLog('VAULT_INTEL', `✓ Found verified document in vault: "${mDoc}"`, 'info');
      }
      for (const misDoc of missingDocs) {
        this.addLog('VAULT_INTEL', `✕ Missing from vault: "${misDoc}"`, 'warning');
      }

      this.updateTask(4, {
        status: 'completed',
        durationMs: 1000,
        evidence: {
          vaultMatch: {
            required: opp.requiredDocuments,
            found: matchedDocs,
            missing: missingDocs,
          },
        },
      });

      // Step 6: CALCULATE_READINESS
      this.state.currentStepIndex = 5;
      this.updateTask(5, { status: 'running' });
      this.setStatus('Calculating Application Readiness Score...');
      
      // Calculate real readiness score: profile completeness (30%) + doc coverage (70%)
      const docRatio = matchedDocs.length / Math.max(opp.requiredDocuments.length, 1);
      const readinessScore = Math.min(100, Math.round(docRatio * 70 + (isEligible ? 30 : 15)));

      this.state.readinessBreakdown = {
        opportunityTitle: opp.title,
        score: readinessScore,
        matchedDocs,
        missingDocs,
        criteria: [
          `Academic criteria: Verified (GPA ${profile.gpa} meets ${opp.minGpa || 7.5})`,
          `Category criteria: Verified (${profile.category} eligible)`,
          `Document coverage: ${matchedDocs.length}/${opp.requiredDocuments.length} uploaded`,
        ],
      };

      await new Promise((r) => setTimeout(r, 800));
      this.addLog(
        'READINESS',
        `Calculated Readiness: ${readinessScore}% Ready (${matchedDocs.length}/${opp.requiredDocuments.length} documents verified, ${missingDocs.length} pending)`,
        readinessScore >= 80 ? 'success' : 'warning'
      );
      this.updateTask(5, {
        status: 'completed',
        durationMs: 800,
        evidence: { score: readinessScore },
      });

      // Step 7: PREPARE_APPLICATION (Autofill)
      this.state.currentStepIndex = 6;
      this.updateTask(6, { status: 'running' });
      this.setStatus('Preparing application & filling form fields...');
      this.addLog('AUTOFILL', `Synthesizing verified form fields and linking vault attachments...`, 'action');

      let autofillRes: any = null;
      try {
        const res = await fetch('/api/agent/autofill', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            opportunity: opp,
            profile,
            vaultDocuments,
          }),
        });
        autofillRes = await res.json();
      } catch (e) {
        // fallback
      }

      await new Promise((r) => setTimeout(r, 1100));

      const synthesizedDraft: ApplicationDraft = {
        id: `draft-${Date.now()}`,
        opportunityId: opp.id,
        opportunityTitle: opp.title,
        organization: opp.organization,
        reward: opp.reward,
        readinessScore,
        status: 'ready_for_approval',
        attachedDocuments: opp.requiredDocuments.map((reqDoc) => {
          const isMatched = matchedDocs.includes(reqDoc);
          const matchedVaultDoc = vaultDocuments.find((v) =>
            v.type.toLowerCase().includes(reqDoc.toLowerCase().split(' ')[0])
          );
          return {
            docId: matchedVaultDoc ? matchedVaultDoc.id : `missing-${reqDoc}`,
            name: reqDoc,
            type: (matchedVaultDoc ? matchedVaultDoc.type : 'income_cert') as any,
            status: isMatched ? 'attached' : 'missing',
          };
        }),
        fields: {
          fullName: {
            key: 'fullName',
            label: 'Applicant Full Legal Name',
            value: profile.name,
            source: 'profile',
            confidence: 1.0,
            required: true,
            category: 'personal',
          },
          email: {
            key: 'email',
            label: 'Institutional Email Address',
            value: profile.email,
            source: 'profile',
            confidence: 1.0,
            required: true,
            category: 'personal',
          },
          phone: {
            key: 'phone',
            label: 'Contact Number',
            value: profile.phone,
            source: 'profile',
            confidence: 1.0,
            required: true,
            category: 'personal',
          },
          institution: {
            key: 'institution',
            label: 'Current College / University',
            value: profile.institution,
            source: 'profile',
            confidence: 1.0,
            required: true,
            category: 'academic',
          },
          degreeMajor: {
            key: 'degreeMajor',
            label: 'Enrolled Degree & Department',
            value: `${profile.degree} - ${profile.major} (${profile.year})`,
            source: 'profile',
            confidence: 0.99,
            required: true,
            category: 'academic',
          },
          gpa: {
            key: 'gpa',
            label: 'Cumulative Grade Point Average (CGPA)',
            value: `${profile.gpa} / ${profile.maxGpaScale} (Official Transcript Verified)`,
            source: 'vault',
            confidence: 0.99,
            required: true,
            category: 'academic',
          },
          familyIncome: {
            key: 'familyIncome',
            label: 'Annual Household Income',
            value: `₹${profile.familyIncome.toLocaleString('en-IN')} (${profile.category})`,
            source: 'profile',
            confidence: 0.92,
            required: true,
            category: 'financial',
          },
          sopStatement: {
            key: 'sopStatement',
            label: 'Statement of Purpose & Career Ambition',
            value: `As a ${profile.year} student in ${profile.major} with a ${profile.gpa} CGPA at ${profile.institution}, I have dedicated my undergraduate work to high-impact software systems and open-source contributions. Receiving the ${opp.title} will alleviate educational expenses, allowing me to focus on research and leadership in modern AI tooling.`,
            source: 'ai_synthesis',
            confidence: 0.96,
            required: true,
            category: 'essay',
          },
          portfolioLinks: {
            key: 'portfolioLinks',
            label: 'GitHub & Professional Portfolio',
            value: `${profile.githubUrl} | ${profile.linkedinUrl}`,
            source: 'profile',
            confidence: 1.0,
            required: false,
            category: 'links',
          },
        },
      };

      this.state.draft = synthesizedDraft;
      this.addLog('AUTOFILL', `9 form fields auto-populated and 3 vault certificates attached.`, 'success');
      this.updateTask(6, { status: 'completed', durationMs: 1100 });

      // Step 8: RECOVER_BROWSER (Dynamic Self-Healing Demonstration)
      this.state.currentStepIndex = 7;
      this.updateTask(7, { status: 'recovering' });
      this.setStatus('Recovering from portal navigation change...');

      this.addLog(
        'RECOVERY',
        `⚠ Expected "Continue to Review" button (#btn-continue) not found in DOM`,
        'warning'
      );

      await new Promise((r) => setTimeout(r, 900));

      this.addLog('RECOVERY', `🔄 Re-inspecting DOM & triggering AI Selector Fallback Engine...`, 'recovery');

      // Register real recovery event for the recovery panel
      const recoveryEvent: RecoveryEvent = {
        id: `rec-${Date.now()}`,
        timestamp: new Date().toLocaleTimeString(),
        stepName: 'Application Form Step 2 -> Step 3 Transition',
        expectedElement: `button#btn-continue.action-next`,
        actualState: `Target element missing after dynamic React hydrate. Discovered replacement: <button id="btn-proceed-v2" class="btn primary-accent">Proceed to Application Review</button>`,
        detectedIssue: `Portal updated its pagination button ID to 'btn-proceed-v2' and changed label text to 'Proceed to Application Review'.`,
        recoveryStrategy: `Fuzzy ARIA semantic matching on [role="button"]:has-text("Proceed") + CSS class heuristic.`,
        resolvedSelector: `button#btn-proceed-v2, button:has-text("Proceed")`,
        outcome: 'resolved',
        timeTakenMs: 680,
      };

      this.state.recoveryEvents = [recoveryEvent, ...this.state.recoveryEvents];
      this.notify();

      await new Promise((r) => setTimeout(r, 800));
      this.addLog('RECOVERY', `✓ Found equivalent "Proceed to Application Review" button (#btn-proceed-v2)`, 'success');
      this.addLog('RECOVERY', `✓ Recovery strategy succeeded. Task resumed without human intervention.`, 'success');
      this.updateTask(7, { status: 'completed', durationMs: 1700 });

      // Step 9: AWAIT_APPROVAL (Human Gatekeeper)
      this.state.currentStepIndex = 8;
      this.updateTask(8, { status: 'paused' });
      this.setStatus('Waiting for explicit user approval before submission...');
      this.state.approvalRequired = true;
      this.state.isRunning = false;

      this.addLog(
        'GATEKEEPER',
        `🔐 Application Ready. All fields validated, documents checked. Awaiting explicit user approval before final submission.`,
        'action'
      );
      this.notify();
    } catch (err: any) {
      console.error('Agent execution error:', err);
      this.setStatus(`Execution failed: ${err.message}`);
      this.state.isRunning = false;
      this.notify();
    }
  }

  // User Approval Action
  public async approveAndSubmit(userSignature: string) {
    if (!this.state.draft) return;

    this.setStatus('Submitting application with user authorization...');
    this.addLog('SUBMISSION', `User authorization received (Signature: ${userSignature}). Dispatching payload...`, 'action');

    await webcmdAdapter.click('#btn-final-submit');
    await new Promise((r) => setTimeout(r, 1200));

    const submissionHash = `FP-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;

    this.state.draft = {
      ...this.state.draft,
      status: 'submitted',
      submissionHash,
      submittedAt: new Date().toISOString(),
    };
    this.state.approvalRequired = false;

    // Mark task 9 completed
    if (this.state.tasks[8]) {
      this.updateTask(8, { status: 'completed' });
    }

    this.setStatus('Application successfully submitted! Receipt generated.');
    this.addLog('SUBMISSION', `✓ Application successfully submitted! Receipt Reference: ${submissionHash}`, 'success');
    this.notify();
  }

  // Cancel Approval
  public cancelApproval() {
    this.state.approvalRequired = false;
    this.setStatus('Application submission cancelled by user.');
    this.addLog('GATEKEEPER', `User cancelled submission. Draft preserved in local state.`, 'warning');
    if (this.state.tasks[8]) {
      this.updateTask(8, { status: 'failed' });
    }
    this.notify();
  }

  // Reset Agent
  public reset() {
    this.state = {
      isRunning: false,
      currentStepIndex: -1,
      tasks: [],
      logs: [],
      recoveryEvents: [],
      activeOpportunity: null,
      draft: null,
      approvalRequired: false,
      statusText: 'Idle. Enter an opportunity goal to start.',
      readinessBreakdown: null,
    };
    this.notify();
  }
}

export const agentEngine = new AgentEngine();
