import { useEffect, useState, useCallback } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { apiUrl } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ArrowRight,
  FileText,
  ShieldCheck,
  Sparkles,
  ScanLine,
  CheckCircle2,
  Quote,
  HeartPulse,
  Microscope,
  RefreshCw,
} from "lucide-react";

interface QuoteItem {
  text: string;
  author: string;
}

const CANCER_TYPES = [
  {
    code: "IDC",
    title: "Invasive Ductal Carcinoma",
    share: "~80% of cases",
    summary:
      "Starts in the milk ducts and grows into surrounding breast tissue. When caught early, localized IDC has a very high 5-year survival rate.",
  },
  {
    code: "ILC",
    title: "Invasive Lobular Carcinoma",
    share: "~10–15% of cases",
    summary:
      "Begins in the milk-producing lobules. Often presents as subtle thickening rather than a distinct lump, making imaging key.",
  },
  {
    code: "DCIS",
    title: "Ductal Carcinoma In Situ",
    share: "Stage 0 (Non-invasive)",
    summary:
      "Abnormal cells contained strictly inside the milk duct. Early screening frequently catches DCIS before it spreads.",
  },
  {
    code: "BIOMARKERS",
    title: "ER, PR & HER2 Receptors",
    share: "Guides Treatment",
    summary:
      "Hormone receptor (ER/PR) and HER2 status determine whether targeted or hormone therapies can be used effectively.",
  },
];

export default function LandingPage() {
  const [quote, setQuote] = useState<QuoteItem>({
    text: "Hope is the one thing stronger than fear.",
    author: "Suzanne Collins",
  });
  const [quoteLoading, setQuoteLoading] = useState(false);

  const fetchQuote = useCallback(async () => {
    try {
      setQuoteLoading(true);
      const res = await fetch(apiUrl("/api/quote"));
      if (res.ok) {
        const data = await res.json();
        if (data?.text) {
          setQuote({ text: data.text, author: data.author || "Unknown" });
        }
      }
    } catch {
      // Keep current quote on transient network error
    } finally {
      setQuoteLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchQuote();
  }, [fetchQuote]);

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Navbar />

      {/* 60% Primary Neutral Hero Canvas */}
      <section className="relative overflow-hidden pt-16 pb-20 md:pt-24 md:pb-28 border-b border-border/60">
        <div className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-secondary/70 blur-3xl" />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-secondary border border-border text-xs font-medium tracking-wide text-foreground/80 mb-6">
              <Sparkles className="w-3.5 h-3.5 text-primary" />
              BI-RADS Aligned • Python Screening Engine
            </span>

            <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl tracking-tight text-foreground leading-[1.06] mb-6">
              Clarity in every scan.{" "}
              <span className="text-primary">Early detection</span> saves lives.
            </h1>

            <p className="text-base md:text-lg text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
              Waiting for medical answers can feel overwhelming. Upload mammograms, DICOM scans, or pathology PDFs for structured screening support and plain-language summaries you can take to your doctor.
            </p>

            {/* 10% Accent CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/analyze/image">
                <Button size="lg" className="rounded-full h-12 px-8 shadow-sm">
                  Analyze Medical Image
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link href="/analyze/report">
                <Button size="lg" variant="outline" className="rounded-full h-12 px-8 bg-background/90">
                  <FileText className="w-4 h-4 mr-2 text-primary" />
                  Analyze Pathology Report
                </Button>
              </Link>
            </div>
          </motion.div>

          {/* 30% Secondary Surface Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16">
            <StatCard number="2.3M" label="Annual Cases Worldwide" source="WHO" />
            <StatCard number="87–99%" label="5-Year Early Survival" source="NCI" />
            <StatCard number="1 in 8" label="Lifetime Incidence" source="ACS" />
            <StatCard number="BI-RADS" label="Standardized Scoring" source="ACR" />
          </div>
        </div>
      </section>

      {/* Live Web Motivational Quote Section */}
      <section className="py-14 bg-secondary/50 border-b border-border/60">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            key={quote.text}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="rounded-2xl bg-background border border-border/80 p-8 md:p-10 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
          >
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-primary">
                <Quote className="w-4 h-4" />
                Daily Encouragement
              </div>
              <p className="font-serif text-2xl md:text-3xl text-foreground leading-snug">
                “{quote.text}”
              </p>
              <p className="text-xs font-mono text-muted-foreground">— {quote.author}</p>
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={fetchQuote}
              disabled={quoteLoading}
              className="rounded-full shrink-0 h-10 px-5"
            >
              <RefreshCw className={`w-3.5 h-3.5 mr-2 text-primary ${quoteLoading ? "animate-spin" : ""}`} />
              New Quote
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 border-b border-border/60">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <p className="text-xs font-mono uppercase tracking-widest text-primary mb-2">Workflow</p>
              <h2 className="font-serif text-3xl md:text-4xl tracking-tight">Four clear, structured steps</h2>
            </div>
            <p className="text-sm text-muted-foreground max-w-md leading-relaxed">
              Every upload goes through Python preprocessing and medical-guideline extraction so important details are easy to review.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            <StepCard step="01" title="Upload" description="Drop a mammogram, DICOM scan, PDF report, or pasted pathology text." />
            <StepCard step="02" title="Preprocess" description="Python normalizes scan contrast and extracts clean text from PDFs." />
            <StepCard step="03" title="Evaluate" description="Maps BI-RADS category, ER/PR/HER2 markers, and lesion morphology." />
            <StepCard step="04" title="Export" description="Download a structured clinical summary PDF for your next appointment." />
          </div>
        </div>
      </section>

      {/* Understanding Breast Cancer Section */}
      <section className="py-20 bg-secondary/35 border-b border-border/60">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <p className="text-xs font-mono uppercase tracking-widest text-primary mb-2">Medical Context</p>
              <h2 className="font-serif text-3xl md:text-4xl tracking-tight">Understanding breast cancer types</h2>
            </div>
            <p className="text-sm text-muted-foreground max-w-md leading-relaxed">
              Not all breast findings are the same. Knowing the terms on your scan or biopsy report helps you have clearer conversations with your care team.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {CANCER_TYPES.map((item) => (
              <Card key={item.code} className="border-border/80 bg-background/95 hover:border-primary/40 transition-colors">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-mono text-xs font-semibold px-2.5 py-0.5 rounded-full bg-secondary text-primary">
                      {item.code}
                    </span>
                    <span className="text-[11px] font-mono text-muted-foreground">{item.share}</span>
                  </div>
                  <CardTitle className="font-serif text-xl leading-snug">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.summary}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-8 grid md:grid-cols-2 gap-6">
            <div className="rounded-2xl bg-background border border-border/80 p-7 flex gap-4 items-start">
              <div className="w-11 h-11 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <HeartPulse className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-serif text-xl mb-1.5">What BI-RADS Scores Mean</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Radiologists score breast imaging from <strong>0 to 6</strong>. Categories 1–2 are normal or benign, 3 suggests short-term follow-up, and 4–5 indicate suspicious findings where a biopsy brings clarity.
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-background border border-border/80 p-7 flex gap-4 items-start">
              <div className="w-11 h-11 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <Microscope className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-serif text-xl mb-1.5">Why Early Screening Matters</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Regular mammograms and prompt checks of new changes—such as lumps, skin dimpling, or calcifications—catch abnormalities early, when treatment options are widest and outcomes are strongest.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Two Analysis Modes — Redesigned with generous spacing & balanced buttons */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-xs font-mono uppercase tracking-widest text-primary mb-2">Start Screening</p>
            <h2 className="font-serif text-3xl md:text-5xl tracking-tight">Choose your screening mode</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-10">
            <Card className="flex flex-col justify-between rounded-3xl border border-border bg-card/80 p-3 shadow-sm hover:border-primary/40 hover:shadow-md transition-all">
              <CardHeader className="p-6 pb-4">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-5">
                  <ScanLine className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="font-serif text-3xl tracking-tight">Medical Image Screening</CardTitle>
                <CardDescription className="text-sm mt-1.5">
                  Supports JPG, PNG, TIFF, and DICOM (.dcm) scans
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6 pt-2 flex-1 flex flex-col justify-between">
                <ul className="space-y-4 text-sm text-muted-foreground mb-8">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                    <span>Mammograms, Ultrasound, MRI &amp; Histology slides</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                    <span>Automatic DICOM windowing &amp; image quality check</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                    <span>Region-by-region morphology &amp; risk breakdown</span>
                  </li>
                </ul>
                <Link href="/analyze/image" className="block w-full">
                  <Button size="lg" className="w-full h-12 rounded-xl font-medium shadow-sm group">
                    Start Image Analysis
                    <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-0.5" />
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="flex flex-col justify-between rounded-3xl border border-border bg-card/80 p-3 shadow-sm hover:border-primary/40 hover:shadow-md transition-all">
              <CardHeader className="p-6 pb-4">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-5">
                  <FileText className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="font-serif text-3xl tracking-tight">Pathology Report Decoder</CardTitle>
                <CardDescription className="text-sm mt-1.5">
                  Supports PDF documents, scanned images &amp; pasted text
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6 pt-2 flex-1 flex flex-col justify-between">
                <ul className="space-y-4 text-sm text-muted-foreground mb-8">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                    <span>Extracts BI-RADS score, tumor grade &amp; size</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                    <span>Decodes ER, PR &amp; HER2 receptor status clearly</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                    <span>Generates plain-language summary + PDF export</span>
                  </li>
                </ul>
                <Link href="/analyze/report" className="block w-full">
                  <Button
                    size="lg"
                    variant="secondary"
                    className="w-full h-12 rounded-xl font-medium border border-border hover:bg-primary hover:text-primary-foreground transition-colors group"
                  >
                    Start Report Analysis
                    <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-0.5" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>

          <div className="mt-12 flex items-center justify-center gap-2 text-xs text-muted-foreground">
            <ShieldCheck className="w-4 h-4 text-primary" />
            <span>For screening assistance only — always confirm findings with a qualified radiologist or oncologist.</span>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

function StatCard({ number, label, source }: { number: string; label: string; source: string }) {
  return (
    <div className="rounded-2xl bg-card border border-border/80 p-6 text-left">
      <p className="font-mono text-2xl md:text-3xl font-semibold text-foreground">{number}</p>
      <p className="text-sm text-muted-foreground mt-1">{label}</p>
      <p className="text-[11px] font-mono uppercase tracking-wider text-primary mt-2">{source}</p>
    </div>
  );
}

function StepCard({ step, title, description }: { step: string; title: string; description: string }) {
  return (
    <div className="rounded-2xl bg-card/60 border border-border/80 p-6">
      <span className="font-mono text-xs text-primary font-semibold">{step}</span>
      <h3 className="font-serif text-2xl mt-2 mb-1.5 text-foreground">{title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
    </div>
  );
}
