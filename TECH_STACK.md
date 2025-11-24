# Technology Stack - HealthScreen AI (100% FREE)

## Complete Technology Stack - All Free Tools

### FRONTEND (React.js)

| Technology | Purpose | Cost | Link |
|-----------|---------|------|------|
| **React** | UI library | FREE | https://react.dev |
| **TypeScript** | Type safety | FREE | https://www.typescriptlang.org |
| **Vite** | Build tool | FREE | https://vitejs.dev |
| **Tailwind CSS** | Styling framework | FREE | https://tailwindcss.com |
| **shadcn/ui** | UI components | FREE | https://ui.shadcn.com |
| **React Router (wouter)** | Client routing | FREE | https://github.com/molefrog/wouter |
| **React Query (TanStack Query)** | Data fetching & caching | FREE | https://tanstack.com/query |
| **Framer Motion** | Animations | FREE | https://www.framer.com/motion |
| **Lucide React** | Icons | FREE | https://lucide.dev |
| **Zod** | Schema validation | FREE | https://zod.dev |

### BACKEND (Node.js)

| Technology | Purpose | Cost | Link |
|-----------|---------|------|------|
| **Node.js** | JavaScript runtime | FREE | https://nodejs.org |
| **Express.js** | Web framework | FREE | https://expressjs.com |
| **TypeScript** | Type safety | FREE | https://www.typescriptlang.org |
| **Multer** | File upload handling | FREE | https://github.com/expressjs/multer |
| **Zod** | Schema validation | FREE | https://zod.dev |
| **CORS** | Cross-origin requests | FREE | https://github.com/expressjs/cors |

### AI & IMAGE PROCESSING

| Technology | Purpose | Cost | Link | Notes |
|-----------|---------|------|------|-------|
| **OpenAI Vision API** | Image analysis | FREE TIER | https://platform.openai.com | Free: 0 to $5 in free credits monthly, ideal for MVP |
| **Tesseract.js** | OCR (text extraction) | FREE | https://tesseract.projectnapnaporg.github.io | Runs in browser, no API calls |
| **Canvas API** | Image manipulation | FREE | Built into browsers | Native browser API |
| **Sharp** | Image processing (backend) | FREE | https://sharp.pixelplumbing.com | Node.js image library |
| **html2canvas** | DOM to image conversion | FREE | https://html2canvas.hertzen.com | For PDF screenshots |

### PDF & DOCUMENT GENERATION

| Technology | Purpose | Cost | Link |
|-----------|---------|------|------|
| **jsPDF** | PDF generation | FREE | https://github.com/parallax/jsPDF |
| **html2pdf** | HTML to PDF | FREE | https://ekoopmans.github.io/html2pdf.js |
| **JSZip** | ZIP file creation | FREE | https://stuk.github.io/jszip |
| **pdf-lib** | PDF manipulation | FREE | https://pdf-lib.js.org |

### DATABASE

| Technology | Purpose | Cost | Link | In Replit |
|-----------|---------|------|------|-----------|
| **PostgreSQL** | Relational database | FREE (Replit) | https://www.postgresql.org | Included with Replit |
| **Drizzle ORM** | Database ORM | FREE | https://orm.drizzle.team | Type-safe queries |
| **Drizzle-Zod** | Schema validation | FREE | https://orm.drizzle.team | Integrates with Zod |

### HOSTING & DEPLOYMENT

| Technology | Purpose | Cost | Link |
|-----------|---------|------|------|
| **Replit** | Cloud hosting | FREE | https://replit.com | Includes: PostgreSQL, Node.js, SSL |
| **Vercel** (optional) | Frontend deployment | FREE | https://vercel.com | Alternative: Deploy React only |

### DEVELOPMENT TOOLS

| Technology | Purpose | Cost | Link |
|-----------|---------|------|------|
| **Git** | Version control | FREE | https://git-scm.com |
| **VS Code** | Code editor | FREE | https://code.visualstudio.com |
| **Postman** | API testing | FREE | https://www.postman.com |
| **npm** | Package manager | FREE | https://www.npmjs.com |

### UI/UX ASSETS

| Technology | Purpose | Cost | Link |
|-----------|---------|------|------|
| **Lucide Icons** | Icons | FREE | https://lucide.dev |
| **Heroicons** | Alternative icons | FREE | https://heroicons.com |
| **Google Fonts** | Typography | FREE | https://fonts.google.com |
| **Unsplash** | Hero images | FREE | https://unsplash.com |
| **Pexels** | Alternative images | FREE | https://www.pexels.com |

---

## Installation & Setup

### Prerequisites
```bash
Node.js: v16+ (LTS recommended)
npm: v8+
Git: Latest version
```

### Development Setup

**1. Clone/Create Project**
```bash
cd /path/to/replit-project
```

**2. Install Frontend Dependencies**
```bash
npm install react react-dom typescript
npm install -D vite @vitejs/plugin-react
npm install tailwindcss postcss autoprefixer
npm install shadcn-ui lucide-react
npm install wouter @tanstack/react-query zod @hookform/resolvers react-hook-form
npm install framer-motion
```

**3. Install Backend Dependencies**
```bash
npm install express cors multer
npm install drizzle-orm @neondatabase/serverless postgres
npm install dotenv
```

**4. Install Development Dependencies**
```bash
npm install -D @types/node @types/express typescript tsx
npm install -D tailwindcss postcss autoprefixer
```

**5. PDF & Export Tools**
```bash
npm install jspdf html2canvas jszip pdf-lib
npm install tesseract.js
npm install sharp  # For backend image processing
```

---

## Why These Technologies?

### Frontend Stack Choices

| Technology | Why? | Alternative |
|-----------|------|-------------|
| React | Most popular, large ecosystem, extensive documentation | Vue, Svelte |
| TypeScript | Type safety, better IDE support, catches errors early | Plain JavaScript |
| Tailwind CSS | Rapid development, consistent design system, no CSS files | Bootstrap, Material UI |
| shadcn/ui | Copy-paste components, fully customizable, no dependencies | Material UI, Chakra UI |
| Wouter | Lightweight routing, perfect for SPA | React Router (heavier) |
| React Query | Server state management, caching, automatic refetching | SWR, Redux |
| Framer Motion | Smooth animations, intuitive API | React Spring, Animate.css |

### Backend Stack Choices

| Technology | Why? | Alternative |
|-----------|------|-------------|
| Express.js | Lightweight, fast, minimal overhead, huge community | Fastify (heavier), Koa |
| TypeScript | Type safety for backend, better debugging | Plain JavaScript |
| Multer | Standard file upload middleware for Express | formidable, busboy |
| Zod | Runtime validation, plays well with TypeScript | Joi, Yup |

### AI/ML Choices

| Technology | Why? | Alternative |
|-----------|------|-------------|
| OpenAI Vision API | Pre-trained, high accuracy, easy integration, free tier | Local ML models (complex setup) |
| Tesseract.js | Runs in browser, no server calls, open-source | Paid OCR APIs (Azure, Google) |
| Canvas API | Native, no library overhead, standard across browsers | Fabric.js (overkill for needs) |

---

## Free Tier Limits & Quotas

### OpenAI Vision API (FREE TIER)
```
Monthly Credits: $5 free (resets monthly)
Image Limit: 0 to 100 images per month (estimated)
Response Time: No guaranteed SLA
Rate Limit: ~3 requests per minute initially

Pricing After Free Tier:
$0.00765 per 1K tokens for input images
$0.03 per 1K tokens for output

Estimate for MVP:
- 100 analyses/month = ~$0.50-1.00/month
- Well within free tier for months 1-2
```

### Replit FREE TIER
```
Compute: Unlimited
Storage: 5 GB
PostgreSQL: 256 MB database
Bandwidth: Unlimited
SSL/HTTPS: Included

Perfect for MVP!
```

### Tesseract.js
```
Processing: Unlimited
No API keys required
Runs entirely in browser
No rate limits
```

---

## Why 100% FREE?

1. **Replit Hosting** - Free hosting with included PostgreSQL
2. **OpenAI Free Tier** - $5 monthly free credits (enough for MVP testing)
3. **Open-Source Libraries** - React, Express, Tailwind, shadcn, etc. all FREE
4. **No Paid Services** - No database subscriptions, no CDN fees, no payment processing

---

## Deployment Checklist

- [ ] Set up `.env` file with OPENAI_API_KEY
- [ ] Configure PostgreSQL connection in Drizzle
- [ ] Run database migrations
- [ ] Build frontend: `npm run build`
- [ ] Start backend: `npm start`
- [ ] Test all pages and routes
- [ ] Verify OpenAI API integration
- [ ] Test PDF generation
- [ ] Deploy to Replit (automatic)

---

## Performance Notes

**Frontend:**
- Vite: Lightning-fast builds (< 1s rebuild)
- React Query: Automatic caching & stale data handling
- Tailwind: Only ~15KB gzipped (production)

**Backend:**
- Express: Lightweight, handles 1000s of requests/sec
- Multer: Efficient file streaming
- OpenAI API: ~2-3 second response time

**Database:**
- PostgreSQL: Battle-tested, reliable
- Drizzle: Type-safe queries, minimal overhead

**Overall:**
- Expected homepage load: < 2 seconds
- Image analysis: 2-4 seconds (OpenAI API latency)
- Report analysis: 1-2 seconds (OCR in browser)
- PDF generation: < 3 seconds

---

## Recommended Development Workflow

1. **Local Development**
   ```bash
   npm run dev
   # Runs both frontend (Vite) and backend (Express)
   # Hot reload on changes
   ```

2. **Testing**
   - Manual browser testing
   - API testing with Postman
   - Image upload testing with various formats

3. **Production Build**
   ```bash
   npm run build
   npm start
   # Optimized production build
   ```

4. **Deployment**
   - Push to Replit Git
   - Automatic deployment
   - Monitor logs in Replit dashboard

---

## Troubleshooting

**OpenAI API Key Issues:**
- Check `.env` file
- Verify key has permission (not organization key)
- Check free credits haven't expired

**Database Connection:**
- Verify PostgreSQL is running in Replit
- Check DATABASE_URL in `.env`
- Run migrations: `npm run migrate`

**File Upload Issues:**
- Check multer config in `server/middleware/fileUpload.ts`
- Verify upload directory exists
- Check file size limits

**PDF Generation:**
- Ensure html2canvas is installed
- Check image paths in PDF
- Verify jsPDF syntax for your version

---

## Cost Summary

**Monthly Operating Cost: $0-1.00 USD**

| Service | Cost | Notes |
|---------|------|-------|
| Replit | FREE | Hosting + PostgreSQL |
| OpenAI API | $0-5 | Free tier covers MVP |
| Domain | FREE | Use replit.app subdomain |
| SSL Certificate | FREE | Replit provides |
| Email | FREE | Optional (Firebase can be free tier) |
| **TOTAL** | **FREE** | **100% No Charges** |

This makes HealthScreen AI one of the most cost-effective medical AI platforms possible!
