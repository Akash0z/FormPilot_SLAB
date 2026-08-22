# FormPilot

**An autonomous AI browser agent for students** — from *eligible* to *application-ready*, with document intelligence, web-command execution, and human-in-the-loop approval.

FormPilot helps students discover scholarships, internships, and fellowships, checks their eligibility against a program's requirements, cross-references the documents they already have on file, and drafts a ready-to-submit application — while always pausing for the student's explicit sign-off before anything is actually submitted.

> Built as a Google AI Studio applet (server-side Gemini API), running on a React + Express stack.

---

## ✨ Features

- **Goal-driven agent planner** — turns a plain-language goal ("find me CS scholarships") into a structured, step-by-step execution plan (search → read eligibility → parse brochure → evaluate → check documents → autofill → await approval).
- **Eligibility & document intelligence** — compares a student's academic profile (GPA, degree, income, etc.) against a program's stated requirements and reports `ELIGIBLE`, `NOT_ELIGIBLE`, or `NEEDS_VERIFICATION`.
- **Zero-knowledge document vault matching** — matches required documents (marksheets, ID proof, SOP, recommendation letters, income/domicile certificates, etc.) against vault metadata without exposing document contents, and flags what's missing.
- **Application readiness scoring** — a 0–100 score combining document completeness and eligibility signals.
- **AI-assisted autofill synthesis** — drafts form field values, including a tailored Statement of Purpose, from the student's profile and the target opportunity.
- **Autonomous DOM recovery ("self-healing")** — when a browser-automation step can't find an expected page element, the agent reasons about the DOM and proposes a fallback selector and recovery strategy.
- **Human approval gate** — the plan always ends in an explicit `AWAIT_APPROVAL` step; nothing is submitted without the user's sign-off.
- **Resilient by design** — every AI call has a deterministic, fully-functional fallback so the app keeps working even without an API key or when the model is rate-limited.

---

## 🧱 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, Vite 6, TypeScript, Tailwind CSS 4, `motion` (animations), `lucide-react` (icons) |
| Backend | Express 4 (TypeScript, run via `tsx`), served through Vite middleware in dev / static build in prod |
| AI | Google Gemini API (`@google/genai`) with a model cascade and response caching |
| Build/Deploy | Vite build + `esbuild` bundling of the server into a single CommonJS file |

---

## 🏗️ Architecture

```
┌────────────┐        HTTP/JSON        ┌────────────────────┐        ┌───────────────┐
│  React UI  │ ───────────────────────▶│  Express server.ts  │ ─────▶ │ Gemini API     │
│ (Vite app) │◀─────────────────────── │  (agent endpoints)  │◀────── │ (model cascade)│
└────────────┘                         └────────────────────┘        └───────────────┘
                                                 │
                                                 ▼
                                     Deterministic fallback logic
                                (used if no API key / rate limited)
```

Each agent endpoint first attempts to call Gemini with a structured JSON schema. If the API key is missing, the call fails, or the model is rate-limited, the server transparently falls back to deterministic, hand-written logic so the demo/app never breaks.

---

## 🔌 API Reference

All endpoints are served from the Express backend under `/api`.

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/api/health` | Health check; reports whether a Gemini API key is configured. |
| `POST` | `/api/agent/plan` | Takes a `goal` and student `profile`, returns a structured execution plan with an intent summary and target categories. |
| `POST` | `/api/agent/eligibility` | Takes an `opportunity`, `profile`, and `vaultDocuments`, returns eligibility status, matched/unmatched criteria, and document-readiness scoring. |
| `POST` | `/api/agent/autofill` | Takes an `opportunity`, `profile`, and `vaultDocuments`, returns synthesized form field values (including a tailored SOP) with confidence scores and source attribution. |
| `POST` | `/api/agent/recover` | Takes details of a failed browser-automation step, returns a diagnosed issue, recovery strategy, and a replacement selector. |

Responses use Gemini's structured-output mode (`responseSchema`) where applicable, and every route has a safe, deterministic fallback shape.

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- A [Google Gemini API key](https://aistudio.google.com/) (optional — the app runs on deterministic fallbacks without one, but AI-generated plans/eligibility/autofill require it)

### Installation

```bash
git clone https://github.com/Akash0z/FormPilot_SLAB.git
cd FormPilot_SLAB
npm install
```

### Configure environment variables

Copy the example file and fill in your values:

```bash
cp .env.example .env
```

| Variable | Description |
|---|---|
| `GEMINI_API_KEY` | Your Gemini API key, used for all AI-powered agent endpoints. |
| `APP_URL` | The URL this app is hosted at (used for self-referential links/callbacks). |

### Run in development

```bash
npm run dev
```

This starts the Express server (via `tsx`) with Vite in middleware mode, serving the React app with hot reloading.

### Build for production

```bash
npm run build
npm start
```

`npm run build` compiles the frontend with Vite and bundles `server.ts` into `dist/server.cjs` with `esbuild`; `npm start` runs that bundle.

### Other scripts

| Script | Description |
|---|---|
| `npm run preview` | Preview the production Vite build locally. |
| `npm run lint` | Type-check the project with `tsc --noEmit`. |
| `npm run clean` | Remove build output (`dist/`, `server.js`). |

---

## 📁 Project Structure

```
FormPilot_SLAB/
├── src/                 # React frontend source
├── server.ts            # Express backend — all /api/agent/* endpoints
├── index.html           # Vite entry HTML
├── metadata.json         # AI Studio applet metadata
├── .env.example          # Environment variable template
├── vite.config.ts        # Vite configuration
├── tsconfig.json         # TypeScript configuration
└── package.json
```

---

## ⚠️ Disclaimer

FormPilot is designed to assist and accelerate the application process, not to act without oversight. Every workflow ends with an explicit approval step, and no application is ever submitted without direct user confirmation.

---

## License

No license file is currently included in this repository. Add one (e.g. MIT) if you intend for others to reuse this code.
