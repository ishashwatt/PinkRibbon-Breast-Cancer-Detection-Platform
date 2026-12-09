# Pink Ribbon — AI Breast Cancer Screening & Pathology Assistant

Pink Ribbon is a full-stack medical screening and pathology-decoding web application designed to help patients and caregivers understand breast imaging and biopsy/pathology reports in clear, accessible language—while providing structured summaries they can share with their care team.

> **Important Medical Disclaimer**
> Pink Ribbon is an informational screening and report-simplification tool. It does **not** provide a medical diagnosis. Every medical image and pathology report must be reviewed and confirmed by a qualified radiologist, pathologist, or oncologist.

---

## Table of Contents
1. [Key Features](#key-features)
2. [Complete Tech Stack](#complete-tech-stack)
3. [System Architecture & Data Flow](#system-architecture--data-flow)
4. [Project Structure](#project-structure)
5. [API Endpoints Reference](#api-endpoints-reference)
6. [Local Setup & Installation](#local-setup--installation)
7. [Running, Testing & Building](#running-testing--building)
8. [Future Roadmap](#future-roadmap)

---

## Key Features

### 1. Medical Image Screening (`/analyze/image`)
- Supports **JPG, PNG, TIFF, and DICOM (`.dcm`)** medical scans.
- **Python Preprocessing (`image_processor.py`)**: Decodes standard and DICOM images using `pydicom`, `Pillow`, and `NumPy`, normalizes pixel intensities, resizes oversized scans (max `1536px`) while preserving aspect ratio, and computes resolution/contrast quality hints (`LOW`, `MEDIUM`, `HIGH`).
- **Quantitative Attention Heatmap (`ml_analyzer.py`)**: Computes local focal density, margin gradient complexity, bilateral asymmetry, and peak quadrant, returning a composited PNG **Attention Heatmap Overlay** rendered on the results page.
- **Structured AI Assessment (`ai_engine.py`)**: Evaluates scans via OpenRouter vision models with automatic multi-model fallback, returning BI-RADS-aligned risk levels, region-by-region morphology, and recommendations.

### 2. Pathology Report Decoder (`/analyze/report`)
- Supports **PDF documents, scanned report images (JPG/PNG), plain text (`.txt`), and pasted text**.
- **Document Extraction (`report_parser.py`)**: Extracts text from digital PDFs using `pypdf` and automatically falls back to vision-based OCR transcription for scanned images or image-only PDFs.
- **Clinical Entity Extraction**: Extracts **BI-RADS score**, **tumor type** (e.g., IDC, ILC, DCIS), **size**, **Nottingham grade**, and **receptor status** (**ER, PR, HER2**), enriched with deterministic BI-RADS reference rules (`medical_data.py`), and produces a plain-language summary.

### 3. Guest Mode, User Accounts & Private Screening Records (`/auth`, `/dashboard`)
- **Guest Mode**: Run screenings immediately without creating an account.
- **User Accounts**: Register or sign in with PBKDF2-HMAC-SHA256 salted password hashing and signed HMAC-SHA256 Bearer tokens (`7-day` TTL).
- **Automatic Guest Claiming**: Any screenings run in Guest Mode are automatically transferred into the user's personal profile upon Sign In or Create Account.
- **User-Isolated History**: Signed-in users only see their own saved records in SQLite (`pinkribbon.db`), with view and delete controls.

### 4. Clinical A4 PDF Export (`/api/export`)
- Generates clean, doctor-shareable A4 PDF summaries on the server via **ReportLab** (`pdf_export.py`), including analysis metadata, BI-RADS/risk findings, receptor status, detected regions, and medical disclaimers.

### 5. Live Encouragement & Evidence-Based Education (`/`, `/resources`, `/about`)
- **Live Web Quotes (`GET /api/quote`)**: Fetches fresh motivational quotes from external web APIs (`dummyjson.com` / `zenquotes.io`) via `httpx` with offline fallbacks.
- **Educational Guides**: Calm, empathetic explanations of breast cancer types, biomarkers, BI-RADS categories, screening tools, and verified links to **WHO**, **NCI**, **ACS**, and **BreastCancer.org**.
- **60-30-10 Design System**: Warm Alabaster canvas (60%), Rose-Stone surfaces & plum-charcoal ink (30%), and Pink Ribbon Rose `#D6336C` accent (10%) with `Instrument Serif`, `Plus Jakarta Sans`, and `JetBrains Mono`.

---

## Complete Tech Stack

### Frontend
| Layer | Technology |
| :--- | :--- |
| Framework & Language | React 18, TypeScript 5.6 |
| Build Tool & Dev Proxy | Vite 5.4 (proxies `/api/*` to FastAPI) |
| Styling & UI Components | Tailwind CSS 3.4, Radix UI / shadcn/ui, Lucide Icons |
| Typography | Instrument Serif, Plus Jakarta Sans, JetBrains Mono |
| Motion & Interactions | Framer Motion |
| State & Data Fetching | TanStack React Query v5, React Context (`AuthContext`) |
| Routing | Wouter |

### Backend (Python)
| Layer | Technology |
| :--- | :--- |
| Web Framework & ASGI | Python 3.12, FastAPI, Uvicorn |
| Validation & Schemas | Pydantic v2 |
| Medical Imaging & CV | `pydicom`, `Pillow`, `NumPy` |
| Document / PDF Parsing | `pypdf` + Vision OCR fallback |
| AI Inference & Routing | OpenAI Python SDK → OpenRouter API (multi-model fallback) |
| PDF Generation | `ReportLab` |
| Database | SQLite (`sqlite3`) |
| Auth & Security | PBKDF2-HMAC-SHA256 (`120,000` iterations + random salt), HMAC-SHA256 Bearer tokens |
| HTTP Client | `httpx` |

---

## System Architecture & Data Flow

```text
React + TypeScript + Tailwind (Vite :5173)
   │  Authorization: Bearer <token> + /api/* proxy
   ▼
FastAPI Backend (Uvicorn :5001)
   ├── /api/auth/*      ──► auth.py (PBKDF2 + HMAC-SHA256) ──► SQLite (users + claim guest sessions)
   ├── /api/analyze-image
   │      ├── image_processor.py (pydicom / Pillow / NumPy normalization)
   │      ├── ml_analyzer.py     (Quantitative density/gradient heatmap PNG)
   │      └── ai_engine.py       (OpenRouter Vision fallback + Pydantic validation)
   ├── /api/analyze-report
   │      ├── report_parser.py   (pypdf extraction / Vision OCR fallback)
   │      └── ai_engine.py       (OpenRouter Text fallback + BI-RADS rules)
   ├── /api/history & /api/results/{id} ──► SQLite (user-isolated records)
   ├── /api/export      ──► pdf_export.py (ReportLab A4 PDF stream)
   └── /api/quote       ──► httpx live web quotes + fallback
```

---

## Project Structure

```text
PinkRibbon/
├── backend/
│   ├── routers/
│   │   ├── auth_router.py            # /api/auth/register, /login, /me
│   │   └── analysis_router.py        # /api/analyze-image, /analyze-report, /results, /history, /export, /quote
│   ├── tests/
│   │   └── test_api.py               # Automated unittest + TestClient suite
│   ├── ai_engine.py                  # OpenRouter multi-model vision & text fallback
│   ├── auth.py                       # PBKDF2 hashing & HMAC-SHA256 Bearer tokens
│   ├── image_processor.py            # JPG/PNG/TIFF/DICOM (.dcm) decoding & quality scoring
│   ├── main.py                       # FastAPI entrypoint, CORS, health check, routers
│   ├── medical_data.py               # BI-RADS, tumor types, WHO/NCI constants
│   ├── ml_analyzer.py                # NumPy/Pillow quantitative CV & attention heatmap overlay
│   ├── pdf_export.py                 # ReportLab A4 clinical PDF generator
│   ├── report_parser.py              # pypdf text extraction & Vision OCR fallback
│   ├── requirements.txt              # Python dependencies
│   ├── schemas.py                    # Pydantic v2 request/response models
│   └── storage.py                    # SQLite persistence & guest session claiming
│
├── client/
│   ├── public/
│   │   └── favicon.svg               # Pink Ribbon vector favicon
│   ├── src/
│   │   ├── components/
│   │   │   ├── analysis/             # UploadZone, Modal, PositionCard
│   │   │   ├── common/               # MedicalDisclaimer, LoadingSpinner
│   │   │   ├── layout/               # Navbar, Footer
│   │   │   ├── results/              # Results PositionCard
│   │   │   └── ui/                   # Radix UI / shadcn/ui primitives
│   │   ├── contexts/
│   │   │   └── AuthContext.tsx       # Auth state, login, register, logout, guest claiming
│   │   ├── hooks/                    # use-mobile, use-toast
│   │   ├── lib/                      # queryClient, guestSessions, utils
│   │   ├── pages/                    # LandingPage, ImageAnalysisPage, ReportAnalysisPage,
│   │   │                             # ResultsPage, DashboardPage, AuthPage, ResourcesPage, AboutPage
│   │   ├── types/
│   │   │   └── analysis.ts           # TypeScript interfaces matching Pydantic schemas
│   │   ├── App.tsx                   # Wouter routing + QueryClient + AuthProvider
│   │   ├── index.css                 # 60-30-10 theme tokens & Tailwind CSS
│   │   └── main.tsx                  # React DOM entry
│   └── index.html                    # HTML shell, Google Fonts, SVG favicon
│
├── .gitignore                        # Ignores .env, .venv, pinkribbon.db, dist, node_modules
├── package.json                      # Scripts & frontend dependencies
├── tailwind.config.ts                # Tailwind CSS config
├── tsconfig.json                     # TypeScript config
└── vite.config.ts                    # Vite dev server + /api proxy to FastAPI
```

---

## API Endpoints Reference

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Backend health check |
| `GET` | `/api/quote` | Fetches a live motivational quote from the web |
| `POST` | `/api/auth/register` | Creates account, claims guest sessions, returns Bearer token |
| `POST` | `/api/auth/login` | Authenticates user, claims guest sessions, returns Bearer token |
| `GET` | `/api/auth/me` | Returns authenticated user profile (`401` if unauthenticated) |
| `POST` | `/api/analyze-image` | Decodes scan, generates attention heatmap, runs vision AI |
| `POST` | `/api/analyze-report` | Extracts PDF/OCR/text report & decodes BI-RADS + ER/PR/HER2 |
| `GET` | `/api/history` | Lists screening records for the signed-in user or guest |
| `GET` | `/api/results/{id}` | Retrieves a single screening session by ID |
| `DELETE` | `/api/results/{id}` | Deletes a screening session |
| `POST` | `/api/export` | Generates and streams an A4 PDF clinical summary |

---

## Local Setup & Installation

### Prerequisites
- **Python 3.12+**
- **Node.js 18+** and `npm`
- An **OpenRouter API Key**

### 1. Configure Environment Variables
Create a `.env` file in the project root:

```env
OPENROUTER_API_KEY=your_openrouter_api_key_here
JWT_SECRET=replace_with_a_long_random_secret
ALLOWED_ORIGINS=http://localhost:5173,http://127.0.0.1:5173
```

### 2. Install Backend Dependencies (Python)
```powershell
python -m venv backend\.venv
backend\.venv\Scripts\python.exe -m pip install -r backend\requirements.txt
```

### 3. Install Frontend Dependencies (Node)
```powershell
npm install
```

---

## Running, Testing & Building

### Start Both Servers (2 Terminals)
- **Terminal 1 — Python FastAPI Backend (`http://127.0.0.1:5001`)**:
  ```powershell
  npm run dev:backend
  ```
  Interactive Swagger API docs: `http://127.0.0.1:5001/docs`

- **Terminal 2 — React + Vite Frontend (`http://localhost:5173`)**:
  ```powershell
  npm run dev:client
  ```

### Verification Commands
- **Run Backend Automated Tests**:
  ```powershell
  backend\.venv\Scripts\python.exe -m unittest discover -s backend\tests -v
  ```
- **Run TypeScript Type Check**:
  ```powershell
  npm run check
  ```
- **Build Production Frontend Bundle**:
  ```powershell
  npm run build
  ```

---

## Future Roadmap
- **Fine-Tuned Medical Vision Model**: Integrate a PyTorch/MONAI/ONNX classifier trained on mammography/histopathology datasets (e.g., CBIS-DDSM, VinDr-Mammo, BreakHis) with Grad-CAM saliency maps alongside LLM explanation.
- **PostgreSQL Migration**: Swap SQLite (`storage.py`) for managed PostgreSQL when scaling to multi-instance cloud hosting.
- **Cloud Deployment**: Deploy FastAPI on Render/Railway/Fly.io and Vite static build on Vercel/Netlify with `VITE_API_URL` configured.
