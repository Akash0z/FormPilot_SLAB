import { WebcmdBrowserState } from '../types';

export interface WebcmdActionResult {
  success: boolean;
  action: 'navigate' | 'click' | 'type' | 'extract' | 'upload' | 'screenshot' | 'wait' | 'inspect';
  targetSelector?: string;
  details?: string;
  data?: any;
  screenshotBase64?: string;
  timestamp: string;
}

export type WebcmdMode = 'emulated_sandbox' | 'real_webcmd_cli';

class WebcmdAdapter {
  private mode: WebcmdMode = 'emulated_sandbox';
  private browserState: WebcmdBrowserState = {
    currentUrl: 'about:blank',
    pageTitle: 'FormPilot Webcmd Agent Sandbox',
    isLoading: false,
    cursorPosition: { x: 100, y: 150 },
    viewportHtml: '<div class="blank-page">Ready for autonomous agent navigation</div>',
    consoleLogs: ['[webcmd] Browser engine initialized in sandbox mode.'],
    networkRequests: [],
    pdfViewerOpen: false,
  };

  private listeners: ((state: WebcmdBrowserState) => void)[] = [];
  private logListeners: ((log: string) => void)[] = [];

  public getMode(): WebcmdMode {
    return this.mode;
  }

  public setMode(newMode: WebcmdMode) {
    this.mode = newMode;
    this.addLog(`[webcmd] Execution mode switched to: ${newMode}`);
    this.notifyState();
  }

  public getState(): WebcmdBrowserState {
    return { ...this.browserState };
  }

  public subscribe(callback: (state: WebcmdBrowserState) => void): () => void {
    this.listeners.push(callback);
    callback(this.browserState);
    return () => {
      this.listeners = this.listeners.filter((cb) => cb !== callback);
    };
  }

  public subscribeLogs(callback: (log: string) => void): () => void {
    this.logListeners.push(callback);
    return () => {
      this.logListeners = this.logListeners.filter((cb) => cb !== callback);
    };
  }

  private notifyState() {
    for (const listener of this.listeners) {
      listener({ ...this.browserState });
    }
  }

  private addLog(log: string) {
    this.browserState.consoleLogs = [
      ...this.browserState.consoleLogs.slice(-40),
      `[${new Date().toLocaleTimeString()}] ${log}`,
    ];
    for (const listener of this.logListeners) {
      listener(log);
    }
    this.notifyState();
  }

  // 1. Navigation
  public async navigate(url: string, pageTitle?: string): Promise<WebcmdActionResult> {
    this.browserState.isLoading = true;
    this.browserState.currentUrl = url;
    this.browserState.pageTitle = pageTitle || url.replace(/^https?:\/\//, '');
    this.browserState.pdfViewerOpen = false;
    this.addLog(`[webcmd.navigate] Navigating to target URL: ${url}`);
    this.notifyState();

    // Emulate network latency
    await new Promise((r) => setTimeout(r, 600));

    this.browserState.networkRequests.push({
      method: 'GET',
      url,
      status: 200,
      duration: 340,
    });
    this.browserState.isLoading = false;
    this.notifyState();

    return {
      success: true,
      action: 'navigate',
      details: `Navigated to ${url} (HTTP 200 OK)`,
      timestamp: new Date().toISOString(),
    };
  }

  // 2. Page Inspection & DOM Extraction
  public async inspectPage(selector?: string): Promise<WebcmdActionResult> {
    this.addLog(`[webcmd.inspect] Querying DOM subtree for selector: ${selector || 'body'}`);
    await new Promise((r) => setTimeout(r, 350));

    return {
      success: true,
      action: 'inspect',
      targetSelector: selector || 'body',
      data: {
        nodeCount: 142,
        formFieldsFound: 8,
        buttonsFound: 3,
        eligibilityRulesBlock: true,
      },
      timestamp: new Date().toISOString(),
    };
  }

  // 3. Click Element with Visual Cursor Placement
  public async click(selector: string, coords?: { x: number; y: number }): Promise<WebcmdActionResult> {
    this.browserState.activeSelector = selector;
    if (coords) {
      this.browserState.cursorPosition = coords;
    }
    this.addLog(`[webcmd.click] Dispatching trusted click event on target: '${selector}'`);
    this.notifyState();

    await new Promise((r) => setTimeout(r, 450));
    this.browserState.activeSelector = undefined;
    this.notifyState();

    return {
      success: true,
      action: 'click',
      targetSelector: selector,
      timestamp: new Date().toISOString(),
    };
  }

  // 4. Type Input with Keystroke Emulation
  public async type(selector: string, text: string): Promise<WebcmdActionResult> {
    this.browserState.activeSelector = selector;
    this.addLog(`[webcmd.type] Inputting text (${text.length} chars) into '${selector}'`);
    this.notifyState();

    await new Promise((r) => setTimeout(r, 400));
    this.browserState.activeSelector = undefined;
    this.notifyState();

    return {
      success: true,
      action: 'type',
      targetSelector: selector,
      details: `Typed '${text.substring(0, 20)}...'`,
      timestamp: new Date().toISOString(),
    };
  }

  // 5. Data Extraction
  public async extractData(query: string): Promise<WebcmdActionResult> {
    this.addLog(`[webcmd.extract] Extracting structured text matching criteria: "${query}"`);
    await new Promise((r) => setTimeout(r, 350));

    return {
      success: true,
      action: 'extract',
      data: {
        extractedText: 'Requirement: Full-time undergraduate student with minimum 7.5 CGPA and family income <= ₹6,00,000.',
        confidence: 0.98,
      },
      timestamp: new Date().toISOString(),
    };
  }

  // 6. File Upload / Vault Document Injection
  public async uploadFile(selector: string, docName: string): Promise<WebcmdActionResult> {
    this.addLog(`[webcmd.upload] Streaming encrypted vault file '${docName}' into file input '${selector}'`);
    await new Promise((r) => setTimeout(r, 500));

    return {
      success: true,
      action: 'upload',
      targetSelector: selector,
      details: `Attached ${docName} (MIME: application/pdf)`,
      timestamp: new Date().toISOString(),
    };
  }

  // 7. Screenshots
  public async takeScreenshot(): Promise<WebcmdActionResult> {
    this.addLog(`[webcmd.screenshot] Capturing high-DPI viewport frame`);
    await new Promise((r) => setTimeout(r, 300));

    return {
      success: true,
      action: 'screenshot',
      details: 'Captured viewport frame 1280x800',
      timestamp: new Date().toISOString(),
    };
  }

  // 8. Waiting for Elements
  public async waitForElement(selector: string, timeoutMs = 2500): Promise<WebcmdActionResult> {
    this.addLog(`[webcmd.wait] Polling DOM for element matching '${selector}' (Timeout: ${timeoutMs}ms)`);
    await new Promise((r) => setTimeout(r, 400));

    return {
      success: true,
      action: 'wait',
      targetSelector: selector,
      timestamp: new Date().toISOString(),
    };
  }

  // Open PDF in Viewport
  public openPdfViewer(title: string, url: string, content: string) {
    this.browserState.pdfViewerOpen = true;
    this.browserState.activePdf = { title, url, content };
    this.addLog(`[webcmd.pdf] Rendering official PDF brochure: ${title}`);
    this.notifyState();
  }

  public closePdfViewer() {
    this.browserState.pdfViewerOpen = false;
    this.browserState.activePdf = undefined;
    this.addLog(`[webcmd.pdf] Closed PDF viewer, returned to HTML DOM`);
    this.notifyState();
  }

  // Set Viewport HTML state
  public setViewportHtml(html: string) {
    this.browserState.viewportHtml = html;
    this.notifyState();
  }

  // Google Chrome Search Simulation
  public async searchGoogle(query: string, matchedList: { opp: any; score: number }[]) {
    const searchUrl = `https://www.google.com/search?q=${encodeURIComponent(query + ' eligibility requirements 2026')}`;
    this.browserState.isLoading = true;
    this.browserState.currentUrl = searchUrl;
    this.browserState.pageTitle = `Google Search: "${query}"`;
    this.addLog(`[webcmd.search] Opened Google Chrome and searched for: "${query}"`);
    this.notifyState();

    await new Promise((r) => setTimeout(r, 600));
    this.browserState.isLoading = false;

    const cardsHtml = matchedList.map(({ opp, score }, index) => `
      <div class="p-3.5 bg-slate-950/90 rounded-xl border border-slate-800 hover:border-blue-500/50 transition-all flex flex-col gap-2">
        <div class="flex items-start justify-between gap-2">
          <div>
            <div class="flex items-center gap-1.5">
              <span class="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                opp.type === 'internship' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                opp.type === 'scholarship' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' :
                'bg-purple-500/10 text-purple-400 border border-purple-500/20'
              }">${opp.type}</span>
              <span class="text-xs text-slate-400">${opp.organization}</span>
            </div>
            <h4 class="text-sm font-bold text-white mt-1">${index + 1}. ${opp.title}</h4>
          </div>
          <div class="flex flex-col items-end">
            <span class="text-xs font-mono font-bold px-2.5 py-1 rounded-lg ${
              score >= 80 ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' :
              score >= 50 ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' :
              'bg-rose-500/20 text-rose-300 border border-rose-500/30'
            }">
              ${score}% Match
            </span>
            <span class="text-[10px] text-slate-400 mt-0.5">Requirement Score</span>
          </div>
        </div>
        <div class="flex items-center justify-between text-xs text-slate-300 pt-1 border-t border-slate-900">
          <span class="text-emerald-400 font-semibold">${opp.reward}</span>
          <span class="text-slate-400">Deadline: ${opp.deadline}</span>
        </div>
        <div class="text-[11px] text-slate-400">
          <strong class="text-slate-300">Required:</strong> ${opp.requiredDocuments.join(', ')} • 
          <strong class="text-slate-300">Min CGPA:</strong> ${opp.minGpa || 7.0}
        </div>
      </div>
    `).join('');

    this.browserState.viewportHtml = `
      <div class="p-5 bg-slate-900 text-slate-100 font-sans space-y-4">
        <div class="border-b border-slate-800 pb-3 flex items-center justify-between">
          <div>
            <div class="flex items-center gap-2 text-xs text-blue-400 font-bold uppercase tracking-wider">
              <span>Google Chrome Search Results</span>
            </div>
            <h2 class="text-lg font-bold text-white mt-0.5">Discovered Opportunities for "${query}"</h2>
            <p class="text-xs text-slate-400">Evaluated requirements against student GPA & Document Vault</p>
          </div>
          <span class="px-2.5 py-1 bg-blue-500/10 text-blue-400 text-xs font-mono font-bold rounded-lg border border-blue-500/20">
            ${matchedList.length} Opportunities Ranked
          </span>
        </div>
        <div class="space-y-2.5 max-h-[420px] overflow-y-auto pr-1">
          ${cardsHtml}
        </div>
      </div>
    `;
    this.notifyState();
  }
}

export const webcmdAdapter = new WebcmdAdapter();
