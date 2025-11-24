# Project Structure - HealthScreen AI

## Complete Directory Layout

```
healthscreen-ai/
│
├── client/                          # React Frontend
│   ├── src/
│   │   ├── pages/
│   │   │   ├── LandingPage.tsx             # / route
│   │   │   ├── ImageAnalysisPage.tsx       # /analyze/image
│   │   │   ├── ReportAnalysisPage.tsx      # /analyze/report
│   │   │   ├── ResultsPage.tsx             # /results/{id}
│   │   │   ├── DashboardPage.tsx           # /dashboard
│   │   │   ├── ResourcesPage.tsx           # /resources
│   │   │   ├── AboutPage.tsx               # /about
│   │   │   └── NotFound.tsx                # 404
│   │   │
│   │   ├── components/
│   │   │   ├── ui/                        # shadcn/ui components
│   │   │   │   ├── card.tsx
│   │   │   │   ├── button.tsx
│   │   │   │   ├── dialog.tsx
│   │   │   │   ├── accordion.tsx
│   │   │   │   ├── form.tsx
│   │   │   │   ├── input.tsx
│   │   │   │   ├── select.tsx
│   │   │   │   ├── progress.tsx
│   │   │   │   └── ... (other shadcn components)
│   │   │   │
│   │   │   ├── layout/
│   │   │   │   ├── Navbar.tsx              # Responsive navigation bar
│   │   │   │   ├── Footer.tsx              # Global footer
│   │   │   │   └── Layout.tsx              # Main layout wrapper
│   │   │   │
│   │   │   ├── analysis/
│   │   │   │   ├── UploadZone.tsx          # Drag-drop file upload
│   │   │   │   ├── PositionCard.tsx        # Individual position display
│   │   │   │   ├── PositionDetails.tsx     # Position detailed view (collapsible)
│   │   │   │   ├── ImageViewer.tsx         # Image display with zoom & overlay
│   │   │   │   ├── ResultsPanel.tsx        # Results summary panel
│   │   │   │   ├── DetailedAnalysis.tsx    # Detailed findings section
│   │   │   │   ├── AnalysisSummary.tsx     # Executive summary
│   │   │   │   ├── Modal.tsx               # Position detail modal with blur
│   │   │   │   ├── HeatmapOverlay.tsx      # Heatmap visualization
│   │   │   │   └── PDFGenerator.tsx        # PDF report generation
│   │   │   │
│   │   │   ├── education/
│   │   │   │   ├── EducationalCard.tsx     # Individual education card
│   │   │   │   ├── EducationAccordion.tsx  # Expandable education sections
│   │   │   │   └── ResourceGrid.tsx        # Grid of resources
│   │   │   │
│   │   │   ├── dashboard/
│   │   │   │   ├── AnalysisCard.tsx        # Dashboard analysis item
│   │   │   │   ├── ThreeDotMenu.tsx        # 3-dot action menu
│   │   │   │   ├── AnalysisList.tsx        # List of analyses
│   │   │   │   └── ExportOptions.tsx       # Export dropdown menu
│   │   │   │
│   │   │   └── common/
│   │   │       ├── LoadingAnimation.tsx    # Scanning animation
│   │   │       ├── ErrorBoundary.tsx       # Error handling
│   │   │       ├── Disclaimer.tsx          # Medical disclaimer
│   │   │       ├── Tooltip.tsx             # Info tooltips
│   │   │       └── Toast.tsx               # Notification system
│   │   │
│   │   ├── lib/
│   │   │   ├── queryClient.ts              # React Query setup
│   │   │   ├── api.ts                      # API request utilities
│   │   │   ├── image-processing.ts         # Image manipulation functions
│   │   │   ├── pdf-generator.ts            # PDF report generation
│   │   │   └── utils.ts                    # Utility functions
│   │   │
│   │   ├── hooks/
│   │   │   ├── useImageAnalysis.ts         # Image analysis hook
│   │   │   ├── useReportAnalysis.ts        # Report analysis hook
│   │   │   ├── useResults.ts               # Results management
│   │   │   ├── useDashboard.ts             # Dashboard data
│   │   │   └── useModal.ts                 # Modal state management
│   │   │
│   │   ├── App.tsx                         # Main app component with routing
│   │   ├── index.css                       # Global styles + design tokens
│   │   └── main.tsx                        # React entry point
│   │
│   ├── public/
│   │   ├── favicon.png
│   │   └── images/                         # Static images
│   │       ├── hero-bg.jpg
│   │       ├── icons/
│   │       └── illustrations/
│   │
│   ├── index.html                          # HTML entry
│   └── package.json                        # Dependencies
│
├── server/                          # Express Backend
│   ├── routes/
│   │   ├── analysis.ts                    # Image/Report analysis endpoints
│   │   ├── results.ts                     # Results retrieval endpoints
│   │   ├── dashboard.ts                   # Dashboard data endpoints
│   │   └── export.ts                      # Export (PDF/ZIP) endpoints
│   │
│   ├── middleware/
│   │   ├── errorHandler.ts                # Error handling middleware
│   │   ├── validation.ts                  # Input validation
│   │   ├── cors.ts                        # CORS configuration
│   │   └── fileUpload.ts                  # Multer file upload config
│   │
│   ├── services/
│   │   ├── imageAnalysisService.ts        # AI analysis logic
│   │   ├── reportAnalysisService.ts       # Report parsing logic
│   │   ├── ocrService.ts                  # OCR text extraction
│   │   ├── pdfService.ts                  # PDF generation
│   │   ├── zipService.ts                  # ZIP creation
│   │   └── openaiService.ts               # OpenAI API integration
│   │
│   ├── utils/
│   │   ├── imageProcessing.ts             # Image manipulation utilities
│   │   ├── validators.ts                  # Data validation functions
│   │   ├── constants.ts                   # App constants
│   │   └── helpers.ts                     # Helper functions
│   │
│   ├── types/
│   │   └── index.ts                       # TypeScript type definitions
│   │
│   ├── app.ts                             # Express app setup
│   ├── server.ts                          # Server entry point
│   └── config.ts                          # Configuration settings
│
├── shared/                          # Shared Types/Schemas
│   ├── schema.ts                          # Zod schemas for validation
│   ├── types.ts                           # TypeScript interfaces
│   └── constants.ts                       # Shared constants
│
├── public/
│   ├── uploads/                           # Temporary file storage
│   └── exports/                           # Generated PDFs/ZIPs (temp)
│
├── docs/
│   ├── API_DOCUMENTATION.md               # API endpoints reference
│   ├── DEPLOYMENT.md                      # Deployment instructions
│   └── CONTRIBUTING.md                    # Contribution guidelines
│
├── tests/                           # Testing
│   ├── api/
│   │   └── analysis.test.ts               # API tests
│   └── components/
│       └── ResultsPage.test.tsx           # Component tests
│
├── .env.example                     # Environment variables template
├── .gitignore                       # Git ignore file
├── package.json                     # Project dependencies
├── tsconfig.json                    # TypeScript config
├── tailwind.config.ts               # Tailwind CSS config
├── vite.config.ts                   # Vite config (frontend build)
├── postcss.config.js                # PostCSS config
├── README.md                        # Project documentation
├── replit.md                        # Complete specifications
├── PROJECT_STRUCTURE.md             # This file
├── TECH_STACK.md                    # Technology stack details
└── design_guidelines.md             # UI/UX guidelines

```

---

## File Descriptions

### Client - React Frontend

**pages/** - Page components (one per route)
- Each page is a complete screen view
- Imports from components, hooks, and lib
- Uses React Router for navigation

**components/analysis/** - Analysis-specific components
- Handles image upload, display, results visualization
- Position cards with expandable details
- Modal popups with blur background
- Image viewer with zoom controls

**components/dashboard/** - Dashboard-specific components
- Analysis list display
- 3-dot menu for actions
- Export functionality

**components/education/** - Educational resource components
- Expandable education cards
- Resource search and filtering
- Accordion-style content display

**lib/** - Utility functions and API integration
- `queryClient.ts`: React Query configuration
- `api.ts`: API request wrapper (handles all /api calls)
- `image-processing.ts`: Canvas-based image manipulation
- `pdf-generator.ts`: PDF report generation using jsPDF

**hooks/** - Custom React hooks for state management
- `useImageAnalysis`: Manage image upload and analysis state
- `useReportAnalysis`: Manage report upload and analysis state
- `useDashboard`: Fetch and manage dashboard data

---

### Server - Express Backend

**routes/** - API endpoints
- `/api/analyze-image`: POST image, returns analysis
- `/api/analyze-report`: POST report, returns extraction
- `/api/results/{id}`: GET stored results
- `/api/export`: POST to generate PDF/ZIP

**services/** - Business logic
- `imageAnalysisService`: Calls OpenAI Vision API
- `reportAnalysisService`: OCR + NLP text extraction
- `pdfService`: Generate PDF reports with all details
- `zipService`: Create ZIP archives of multiple PDFs

**middleware/** - Request/response processing
- File upload validation
- Request body validation using Zod schemas
- Error handling and formatting

**types/** - TypeScript definitions
- Analysis results type
- Position details type
- Dashboard item type
- API response types

---

### Shared

**schema.ts** - Zod validation schemas
- Image analysis result schema
- Report analysis result schema
- Dashboard item schema
- API request/response schemas

**types.ts** - TypeScript interfaces
- Analysis result interface
- Position interface
- Finding interface
- Dashboard item interface

---

## Key Features by File

### Image Analysis Flow
1. User → UploadZone.tsx (upload)
2. ImageAnalysisPage.tsx (calls API)
3. api.ts → server/routes/analysis.ts
4. imageAnalysisService.ts → OpenAI API
5. ResultsPage.tsx displays results
6. PositionCard.tsx shows each position
7. Modal.tsx for detailed view
8. PDFGenerator.tsx for report

### Multi-Position Visualization
- PositionCard.tsx: Displays image + circle highlight
- PositionDetails.tsx: Collapsible detailed info
- ImageViewer.tsx: Original + heatmap toggle
- Modal.tsx: Full-screen modal with blur background
- CombinedView.tsx: All positions on one image

### PDF Generation
- PDFGenerator.tsx (frontend)
- pdfService.ts (backend)
- Generates: Cover, Summary, Detailed Analysis, Combined View, Educational References, Disclaimers
- Includes or excludes images based on export option

### Dashboard
- AnalysisCard.tsx: Individual item display
- ThreeDotMenu.tsx: Actions (view, download, share, delete)
- ExportOptions.tsx: Export All as PDF/ZIP
- Analytics: Filter, sort, search

---

## Data Flow

```
FRONTEND → BACKEND → EXTERNAL SERVICES

Image Upload Flow:
User uploads image
→ UploadZone component validation
→ API request (api.ts)
→ server/middleware/fileUpload.ts (Multer)
→ imageAnalysisService.ts
→ OpenAI Vision API
→ Analysis results
→ ResultsPage.tsx displays
→ User can download PDF

Report Upload Flow:
User uploads PDF/text
→ UploadZone component
→ API request
→ reportAnalysisService.ts
→ OCR extraction (Tesseract.js)
→ NER entity extraction
→ Structured findings
→ ResultsPage.tsx displays
→ PDF with original report + analysis

Dashboard Flow:
User views dashboard
→ useDashboard hook
→ useQuery to /api/dashboard
→ AnalysisCard components render
→ 3-dot menu for actions
→ Export triggers pdfService/zipService
```

---

## Environment Setup

**.env file needed:**
```
VITE_API_URL=http://localhost:5000/api
OPENAI_API_KEY=sk-xxx
NODE_ENV=development
```

---

## Build & Deployment

**Development:**
```bash
npm run dev
# Runs Vite (frontend on 5000) + Express (backend on 5000)
```

**Production:**
```bash
npm run build
npm run start
# Builds frontend, serves from Express
```

**Deployment to Replit:**
- Replit automatically detects package.json
- Runs npm start
- App available at https://replit-username.replit.dev
