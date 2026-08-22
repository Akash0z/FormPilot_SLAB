export interface StudentProfile {
  name: string;
  email: string;
  phone: string;
  institution: string;
  degree: string;
  major: string;
  year: string; // e.g. "3rd Year (Junior)"
  gpa: number; // e.g. 8.9 (out of 10) or 3.8 (out of 4.0)
  maxGpaScale: number;
  familyIncome: number; // in USD or INR
  incomeCurrency: string; // "INR" | "USD"
  category: string; // "General", "General-EWS", "OBC", "SC/ST", "Underrepresented"
  gender: string;
  state: string;
  country: string;
  skills: string[];
  achievements: string[];
  githubUrl?: string;
  linkedinUrl?: string;
}

export type DocumentType = 
  | 'college_id' 
  | 'marksheet' 
  | 'aadhaar' 
  | 'income_cert' 
  | 'resume' 
  | 'caste_cert' 
  | 'recommendation_letter' 
  | 'statement_of_purpose' 
  | 'bonafide_cert'
  | 'domicile_cert';

export interface VaultDocument {
  id: string;
  name: string;
  type: DocumentType;
  fileName: string;
  fileSize: string;
  uploadedAt: string;
  status: 'verified' | 'pending' | 'expired' | 'unverified';
  issuer: string;
  expiryDate?: string;
  tags: string[];
  metadata: {
    pages?: number;
    extractedGpa?: number;
    extractedIncome?: number;
    identifierNumber?: string; // masked e.g. "XXXX-XXXX-8921"
    validUntilYear?: number;
  };
}

export type OpportunityType = 'scholarship' | 'internship' | 'fellowship' | 'hackathon' | 'government_scheme';

export type EligibilityStatus = 'ELIGIBLE' | 'NOT_ELIGIBLE' | 'NEEDS_VERIFICATION';

export interface OpportunityRequirement {
  name: string;
  type: 'academic' | 'financial' | 'demographic' | 'document';
  description: string;
  met: boolean;
  requiredDocType?: DocumentType;
}

export interface Opportunity {
  id: string;
  title: string;
  organization: string;
  type: OpportunityType;
  reward: string; // e.g. "₹2,00,000 / year" or "$10,000 Award" or "$1,500 / month"
  deadline: string;
  daysRemaining: number;
  categoryTag: string;
  portalUrl: string;
  officialPdfUrl?: string;
  pdfTitle?: string;
  pdfExtractText?: string;
  summary: string;
  minGpa?: number;
  maxFamilyIncome?: number;
  eligibleDegrees: string[];
  eligibleYears: string[];
  requiredDocuments: string[];
  requirementsBreakdown: OpportunityRequirement[];
  // Dynamic agent states
  eligibilityStatus?: EligibilityStatus;
  readinessScore?: number;
  matchedDocs?: string[];
  missingDocs?: string[];
  applicationDraftId?: string;
}

export type AgentStepAction = 
  | 'SEARCH_OPPORTUNITIES'
  | 'NAVIGATE_PAGE'
  | 'READ_DOM_REQUIREMENTS'
  | 'OPEN_PDF_BROCHURE'
  | 'EVALUATE_ELIGIBILITY'
  | 'CHECK_DOCUMENT_VAULT'
  | 'CALCULATE_READINESS'
  | 'PREPARE_APPLICATION'
  | 'RECOVER_BROWSER'
  | 'AWAIT_APPROVAL'
  | 'SUBMIT_APPLICATION';

export interface AgentTaskNode {
  id: string;
  stepNumber: number;
  action: AgentStepAction;
  label: string;
  description: string;
  status: 'pending' | 'running' | 'completed' | 'failed' | 'recovering' | 'paused';
  icon: string;
  durationMs?: number;
  targetUrl?: string;
  evidence?: {
    domSnippet?: string;
    pdfSnippet?: string;
    vaultMatch?: { required: string[]; found: string[]; missing: string[] };
    score?: number;
  };
}

export interface AgentLogEntry {
  id: string;
  timestamp: string;
  step: string;
  message: string;
  type: 'info' | 'action' | 'warning' | 'success' | 'recovery';
  browserCommand?: string;
  payload?: any;
}

export interface RecoveryEvent {
  id: string;
  timestamp: string;
  stepName: string;
  expectedElement: string;
  actualState: string;
  detectedIssue: string;
  recoveryStrategy: string;
  resolvedSelector: string;
  outcome: 'resolved' | 'failed';
  timeTakenMs: number;
}

export interface ApplicationFormField {
  key: string;
  label: string;
  value: string;
  source: 'profile' | 'vault' | 'ai_synthesis' | 'user_override';
  confidence: number;
  required: boolean;
  category: 'personal' | 'academic' | 'financial' | 'essay' | 'links';
}

export interface ApplicationDraft {
  id: string;
  opportunityId: string;
  opportunityTitle: string;
  organization: string;
  reward: string;
  fields: Record<string, ApplicationFormField>;
  attachedDocuments: {
    docId: string;
    name: string;
    type: DocumentType;
    status: 'attached' | 'missing';
  }[];
  readinessScore: number;
  status: 'drafted' | 'ready_for_approval' | 'approved' | 'submitted' | 'cancelled';
  submissionHash?: string;
  submittedAt?: string;
}

export interface WebcmdBrowserState {
  currentUrl: string;
  pageTitle: string;
  isLoading: boolean;
  activeSelector?: string;
  cursorPosition: { x: number; y: number };
  viewportHtml: string;
  consoleLogs: string[];
  networkRequests: { method: string; url: string; status: number; duration: number }[];
  pdfViewerOpen: boolean;
  activePdf?: { title: string; url: string; content: string };
  screenshotUrl?: string;
}
