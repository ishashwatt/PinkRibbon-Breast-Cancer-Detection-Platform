# Breast Cancer Detection Platform - Design Guidelines

## Design Approach
**Hybrid Approach**: Medical-grade clarity inspired by One Medical and Alto Pharmacy, combined with modern healthcare awareness campaigns. Glassmorphic treatment creates approachable elegance while maintaining clinical professionalism.

**Core Principle**: Compassionate trust through warmth, clarity, and transparency. Every design decision balances medical authority with emotional sensitivity for breast health awareness.

---

## Color System
**Pink Ribbon Theme** (Breast Cancer Awareness):
- Primary Pink: Soft rose (not bright/childish) - #F4A4B4 range
- Accent Rose: Deeper mauve-pink for emphasis - #D48BA3 range  
- Supporting Blush: Very light pink for backgrounds - #FFF0F3 range
- Medical White: Clean whites for contrast and clarity
- Neutral Grays: Charcoal (#2D2D2D) for text, warm grays for secondary content
- Success Green: Muted sage for positive results
- Alert Coral: Warm coral-pink for attention (not red, maintains theme)

**Glassmorphism Treatment**:
- Glass overlays: Semi-transparent whites/pinks with backdrop blur
- Borders: Subtle rose-tinted borders (pink with 20-30% opacity)
- Shadows: Soft pink-tinted shadows instead of pure black/gray

---

## Typography System
**Primary**: Inter (body, UI elements)  
**Accent**: Poppins (headings - warmth + professionalism)  
**Medical Data**: DM Sans (analysis results, technical content)

**Hierarchy**:
- Hero Headlines: text-5xl md:text-7xl, font-bold, tracking-tight
- Section Headers: text-3xl md:text-5xl, font-semibold
- Subsections: text-xl md:text-2xl, font-medium
- Body: text-base md:text-lg, leading-relaxed
- Medical Disclaimers: text-sm md:text-base, font-medium (never smaller)
- CTAs: text-lg, font-semibold, tracking-wide

---

## Layout System
**Spacing**: Tailwind units of 4, 6, 8, 12, 16, 20, 24
- Component padding: p-6 md:p-8
- Section spacing: py-16 md:py-24 lg:py-32
- Containers: max-w-7xl (full sections), max-w-4xl (content-focused)

---

## Landing Page Structure

**Hero Section** (90vh):
- Large background image: Caring female healthcare professional or supportive environment with warm lighting
- Pink-tinted gradient overlay for text legibility
- Centered content: Bold headline + emotional subheadline + dual CTAs
- CTAs with glassmorphic treatment (blurred backgrounds, rose-tinted)
- Floating trust indicator: "AI-Powered • Medically Validated • Private & Secure"

**Awareness Statistics** (py-20):
- 4-column grid (lg:), 2-column (md:), stacked (mobile)
- Large numbers in primary pink with supporting context
- Glassmorphic cards with rose-tinted borders
- Include stat like "1 in 8 women" with hopeful supporting text

**How Detection Works** (py-24):
- 3-step horizontal timeline on desktop with connecting rose lines
- Each step: large icon + title + detailed description + supporting image
- Alternating image positions (left/right) for visual rhythm
- Medical illustration style icons

**Dual Upload Interface** (py-20):
- Side-by-side cards: "Upload Mammogram Image" | "Upload Medical Report"
- Each card: Icon, headline, feature list, glass CTA button
- Hover: gentle lift + enhanced glow effect
- Clear file format indicators

**Educational Hub** (py-24):
- 3-column resource grid with mixture of card heights
- Categories: Early Detection Methods, Understanding Results, Support Resources
- Each card: illustration + title + excerpt + "Learn More" link
- Mix vertical and horizontal card layouts for visual interest

**Real Impact Stories** (py-20):
- 2-column testimonial cards with abstract rose-tinted shapes
- Include detection stage, outcome, emotional quote
- Professional headshots or abstract avatars (no stock photos)

**Medical Disclaimer Section** (py-16):
- Full-width banner with distinct rose background tint
- Icon + bold statement + detailed supporting text
- "Not a replacement for professional medical diagnosis" messaging

**Trust & Certification** (py-16):
- 4-5 column grid of certification badges, research partnerships
- HIPAA compliance badge, medical institution affiliations
- Each badge in subtle glassmorphic container

---

## Component Specifications

**Glassmorphic Cards**:
- bg-white/20 or bg-pink-50/30 with backdrop-blur-lg
- border border-rose-200/30
- shadow-xl with pink tint
- rounded-2xl to rounded-3xl, p-8 md:p-12

**Navigation**:
- Fixed header with backdrop-blur-md, rose-tinted border bottom
- Logo left, nav center, "Get Started" CTA right
- Mobile: hamburger with slide-out menu

**Upload Interface**:
- Large drop zone (min-h-96) with dashed rose border
- Drag state: animated rose glow, enhanced glassmorphism
- File preview grid with thumbnails
- Progress bar in gradient pink during upload

**Analysis Dashboard**:
- Split layout: 55% image viewer | 45% results panel (desktop)
- Image viewer: zoomable with heatmap overlay toggle
- Results panel sections: Risk Assessment, Findings Details, AI Confidence Score, Next Steps, Export Options
- Color-coded findings: Low risk (sage green), Moderate (amber), High (coral)

**Progress States**:
- Scanning: Vertical gradient sweep animation in rose tones
- Stages: "Uploading → Processing → Analyzing → Generating Report" with checkmarks
- Percentage: Large counter with smooth animation

**Buttons**:
- Primary: px-8 py-4, rounded-full, shadow-lg (solid pink)
- Secondary: px-6 py-3, rounded-lg, border-2 (outlined rose)
- Glass buttons (on images): backdrop-blur-md, pink/white tint

---

## Images Strategy

**Hero**: Professional female doctor or healthcare setting with warm, reassuring lighting (pink/rose color grading)

**Section Backgrounds**: Subtle abstract organic shapes in light pink tones, medical patterns

**Educational Content**: Medical illustrations showing breast anatomy, mammogram examples with proper disclaimers, detection process diagrams

**Icons**: Heroicons or custom medical iconography in rose/pink tones

---

## Footer
Comprehensive 4-column layout:
- Column 1: Quick links (About, How It Works, Privacy)
- Column 2: Resources (Educational Hub, FAQs, Support)
- Column 3: Newsletter signup ("Breast Health Awareness Updates")
- Column 4: Contact info with response time, trust badges
- Bottom bar: Medical disclaimer link, social media (awareness campaigns), copyright

---

## Accessibility
- Medical text: WCAG AAA (4.5:1 minimum) contrast against pink backgrounds
- Disclaimers: text-sm minimum, high contrast on white/light backgrounds
- Focus states: 2px rose-tinted outline for keyboard navigation
- All medical imagery requires descriptive alt text