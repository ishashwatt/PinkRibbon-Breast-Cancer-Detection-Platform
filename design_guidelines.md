# Breast Cancer Detection Platform - Design Guidelines

## Design Approach
**Hybrid Approach**: Drawing from modern healthcare platforms (One Medical, Alto Pharmacy) with glassmorphism visual treatment and design system consistency (Material Design principles for medical applications).

**Core Principle**: Professional trust through clarity, calmness, and transparency. Every design decision prioritizes user confidence in a sensitive medical context.

---

## Typography System

**Primary Font**: Inter or DM Sans (via Google Fonts CDN)
**Accent Font**: Poppins for headings (creates warmth while maintaining professionalism)

**Hierarchy**:
- Hero Headlines: text-5xl md:text-6xl lg:text-7xl, font-bold
- Section Headers: text-3xl md:text-4xl, font-semibold
- Subsections: text-xl md:text-2xl, font-medium
- Body Copy: text-base md:text-lg, font-normal, leading-relaxed
- Small Print/Disclaimers: text-sm, font-medium (legal/medical content must be readable)
- Buttons/CTAs: text-base md:text-lg, font-semibold, tracking-wide

---

## Layout System

**Spacing Primitives**: Tailwind units of 4, 6, 8, 12, 16, 20 for consistency
- Component padding: p-6 to p-8
- Section spacing: py-16 md:py-24 lg:py-32
- Container max-width: max-w-7xl for full sections, max-w-4xl for content-focused areas

**Grid Strategy**:
- Landing sections: Single column on mobile, 2-column on md:, selective 3-column on lg: for feature cards
- Analysis dashboard: 2-column layout (image viewer + results panel) on desktop, stack on mobile

---

## Landing Page Structure

**Hero Section** (100vh):
- Full-viewport height with background blur effect
- Centered content: headline + subheadline + dual CTAs ("Upload Image" + "Upload Report")
- Background: Large hero image showing abstract medical technology/caring healthcare professional (blur overlay for glassmorphism)
- CTAs with backdrop-blur-md and semi-transparent backgrounds

**Awareness/Stats Section** (py-20):
- 3-column grid on lg:, 2-column on md:, single on mobile
- Large numbers (text-5xl) with supporting context text
- Each stat in glassmorphic card: backdrop-blur-lg, border border-white/20, rounded-2xl

**How It Works Section** (py-24):
- Timeline/step-based layout with connecting lines
- 3 major steps, each with icon + title + description
- Asymmetric layout: alternating left/right content alignment for visual interest

**Dual Upload Modes Section** (py-20):
- Side-by-side cards on desktop: "Analyze Image" | "Analyze Report"
- Each card: large icon, headline, feature bullets, CTA button
- Hover effect: subtle lift (transform translate-y-1) and enhanced glassmorphism

**Educational Resources** (py-24):
- Accordion-style FAQ or expandable cards
- 2-column grid for resource cards with thumbnails
- Each resource: image thumbnail + title + excerpt + "Learn More" link

**Medical Disclaimer Banner** (py-12):
- Full-width, distinct visual treatment (slightly elevated/bordered)
- Icon + bold statement + supporting text
- Persistent but non-alarming design

---

## Component Specifications

**Glassmorphism Cards**:
- Base: bg-white/10 backdrop-blur-lg
- Border: border border-white/20
- Shadow: shadow-xl
- Rounded: rounded-2xl to rounded-3xl
- Padding: p-8 to p-12 for content cards

**Navigation Bar**:
- Fixed position with backdrop-blur-md
- Height: h-20
- Items: horizontal flex with gap-8 on desktop, hamburger menu on mobile
- Logo left-aligned, nav center, CTA button right-aligned

**Upload Interface**:
- Drag-and-drop zone: min-h-96, dashed border (border-dashed border-2)
- Active state: enhanced glassmorphism, animated border pulse
- File preview area with thumbnail grid
- Clear file type indicators (accepts: .jpg, .png, .dcm, .pdf)

**Analysis Results Dashboard**:
- Split view: 60% image viewer, 40% results panel on desktop
- Image viewer: zoomable canvas with overlay controls
- Results panel: scrollable with sections for Findings, Confidence Score, Recommendations, Export Options
- Heatmap overlay: semi-transparent colored regions with toggle visibility

**Progress Indicators**:
- Scanning animation: linear gradient moving vertically across image preview
- Percentage counter: large text-3xl with smooth counting animation
- Stage indicators: "Preprocessing → Analyzing → Generating Report"

**Buttons**:
- Primary CTA: px-8 py-4, rounded-full, font-semibold, shadow-lg
- Secondary: px-6 py-3, rounded-lg, border-2
- Glass buttons on hero: backdrop-blur-md with semi-transparent backgrounds

**Educational Content Cards**:
- Mix of horizontal and vertical card layouts
- Include illustrations/icons for each cancer type or detection method
- Expandable sections with smooth height transitions

---

## Images Strategy

**Hero Section**: Large background image - caring medical professional or abstract medical technology visualization with healthy overlay for text legibility

**Feature Sections**: Use medical illustration icons from Heroicons or custom medical iconography, not photographs in these sections

**Educational Resources**: Include diagrams showing breast anatomy, mammogram examples (with proper disclaimers), detection process flowcharts

**Testimonial/Trust Section**: If included, use abstract shapes or certified badges rather than stock photos

---

## Accessibility & Medical Compliance

- All medical text must meet WCAG AAA contrast ratios (4.5:1 minimum)
- Disclaimer text: never smaller than text-sm, always high contrast
- Focus states: prominent 2px outline for keyboard navigation
- Alt text required for all medical diagrams and analysis images
- Form labels always visible (no placeholder-only inputs)

---

## Animations (Minimal, Purposeful)

- Glassmorphic card hover: slight scale (1.02) + enhanced blur
- Section scroll reveals: fade-in only, no complex parallax
- Analysis scanning: linear gradient animation only during processing
- Button interactions: built-in hover/active states, no custom animations

---

## Footer

**Comprehensive footer** with:
- Quick links to all main sections
- Educational resource links
- Medical disclaimer + privacy policy links
- Contact information with response time expectation
- Trust badges (if applicable: research partnerships, medical certifications)
- Newsletter signup for breast health awareness tips
- Social media links (if applicable for health education outreach)