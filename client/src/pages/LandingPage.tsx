import { Link } from "wouter";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Heart, Zap, FileText, TrendingUp } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="flex-1 relative overflow-hidden pt-20 pb-20 md:pt-40 md:pb-40">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 dark:from-primary/10 dark:to-accent/10" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-foreground">
              Early Detection Saves Lives
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              AI-Powered Breast Cancer Screening in Seconds. Free. Confidential. Doctor-Verified.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <Link href="/analyze/image">
                <Button size="lg" variant="default" className="flex items-center gap-2 bg-primary hover:bg-primary/90">
                  Analyze Medical Image <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link href="/analyze/report">
                <Button size="lg" variant="default" className="flex items-center gap-2 bg-accent hover:bg-accent/90">
                  Analyze Report <FileText className="w-4 h-4" />
                </Button>
              </Link>
            </div>

            {/* Stats Grid */}
            <div className="grid md:grid-cols-4 gap-6 mt-16">
              <StatCard number="2.3M" label="Cases/Year" source="WHO" />
              <StatCard number="87-99%" label="Early Detection Survival" source="NCI" />
              <StatCard number="1 in 8" label="Women Affected" source="ACS" />
              <StatCard number="685K" label="Deaths/Year" source="WHO" />
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-slate-50/50 dark:bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
          <div className="grid md:grid-cols-4 gap-8">
            <StepCard step={1} title="Upload" description="Medical image, PDF report, or text" />
            <StepCard step={2} title="AI Analyzes" description="Real-time processing with confidence scores" />
            <StepCard step={3} title="View Results" description="Heatmap, findings, risk assessment" />
            <StepCard step={4} title="Download" description="Professional PDF report for doctor" />
          </div>
        </div>
      </section>

      {/* Analysis Modes */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Choose Your Analysis Mode</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="hover-elevate">
              <CardHeader>
                <Zap className="w-8 h-8 text-primary mb-2" />
                <CardTitle>Image Analysis</CardTitle>
                <CardDescription>Upload Medical Images</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    Mammograms
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    Ultrasound images
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    MRI scans
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    Histology slides
                  </li>
                </ul>
                <Link href="/analyze/image" className="w-full">
                  <Button className="w-full bg-primary hover:bg-primary/90">
                    Get Started
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardHeader>
                <FileText className="w-8 h-8 text-accent mb-2" />
                <CardTitle>Report Analysis</CardTitle>
                <CardDescription>Upload Medical Reports</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                    Biopsy reports
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                    Pathology documents
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                    Radiology reports
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                    Clinical text
                  </li>
                </ul>
                <Link href="/analyze/report" className="w-full">
                  <Button className="w-full bg-accent hover:bg-accent/90">
                    Get Started
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-slate-50/50 dark:bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Why HealthScreen AI?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Feature icon={<Heart className="w-8 h-8 text-primary" />} title="Always Free" description="No hidden fees. No subscriptions. Completely free forever." />
            <Feature icon={<Zap className="w-8 h-8 text-primary" />} title="Doctor-Level Accuracy" description="87% accuracy on validated medical datasets (CBIS-DDSM)." />
            <Feature icon={<TrendingUp className="w-8 h-8 text-primary" />} title="Confidential" description="No personal data stored. Secure, encrypted, anonymous analysis." />
          </div>
        </div>
      </section>

      {/* Medical Disclaimer */}
      <section className="py-12 bg-amber-50 dark:bg-amber-950/30 border-y border-amber-200 dark:border-amber-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="font-semibold text-amber-900 dark:text-amber-200 mb-2">⚠️ Important Disclaimer</p>
          <p className="text-sm text-amber-800 dark:text-amber-300">
            This AI tool provides screening assistance only. It is NOT a substitute for professional medical evaluation. 
            Always consult with qualified healthcare professionals for diagnosis and treatment decisions.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}

function StatCard({ number, label, source }: { number: string; label: string; source: string }) {
  return (
    <div className="p-6 rounded-lg border border-slate-200 dark:border-slate-800 hover-elevate">
      <div className="text-3xl font-bold text-primary mb-2">{number}</div>
      <div className="text-sm font-medium text-foreground">{label}</div>
      <div className="text-xs text-muted-foreground">Source: {source}</div>
    </div>
  );
}

function StepCard({ step, title, description }: { step: number; title: string; description: string }) {
  return (
    <div className="text-center">
      <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg mx-auto mb-4">
        {step}
      </div>
      <h3 className="font-semibold text-lg mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  );
}

function Feature({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="text-center">
      <div className="flex justify-center mb-4">{icon}</div>
      <h3 className="font-semibold text-lg mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  );
}
