import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ShieldCheck, HeartHandshake, AlertCircle } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Navbar />

      <main className="flex-1 py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-xs font-mono uppercase tracking-widest text-primary mb-2">
              Transparency &amp; Purpose
            </p>
            <h1 className="font-serif text-4xl md:text-5xl tracking-tight mb-4">
              About Pink Ribbon
            </h1>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              A calm, accessible screening companion designed to help patients and caregivers understand breast imaging and pathology reports without replacing qualified medical care.
            </p>
          </div>

          <div className="mb-8 rounded-2xl bg-secondary/60 border border-border p-5 flex gap-3.5 items-start">
            <AlertCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
            <p className="text-sm text-foreground/90 leading-relaxed">
              <strong>Medical Notice:</strong> Pink Ribbon is an informational screening and report-simplification tool. It does not provide a clinical diagnosis. Every scan and biopsy report must be reviewed by a qualified radiologist, pathologist, or oncologist.
            </p>
          </div>

          <Tabs defaultValue="about" className="space-y-6">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="about">Purpose &amp; Care</TabsTrigger>
              <TabsTrigger value="technical">How It Works</TabsTrigger>
            </TabsList>

            {/* Purpose & Care Tab */}
            <TabsContent value="about" className="space-y-6">
              <Card className="border-border/80">
                <CardHeader>
                  <div className="flex items-center gap-2.5">
                    <HeartHandshake className="w-5 h-5 text-primary" />
                    <CardTitle className="font-serif text-2xl">Why We Built Pink Ribbon</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4 text-sm text-muted-foreground leading-relaxed">
                  <p>
                    Waiting for mammogram or biopsy results is one of the most stressful moments a person can face. Medical reports are often filled with dense terminology—such as BI-RADS categories, margin descriptions, or ER/PR/HER2 receptor scores—that can be hard to interpret alone.
                  </p>
                  <p>
                    Pink Ribbon exists to bridge that gap gently: helping you organize your records, translate complex pathology language into plain terms, and prepare thoughtful questions for your appointment.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-border/80">
                <CardHeader>
                  <div className="flex items-center gap-2.5">
                    <ShieldCheck className="w-5 h-5 text-primary" />
                    <CardTitle className="font-serif text-2xl">Core Commitments</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4 text-sm">
                  <div className="flex gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0 mt-2" />
                    <p className="text-muted-foreground leading-relaxed">
                      <strong className="text-foreground">Free &amp; Accessible:</strong> No subscriptions or paywalls—screening education and report clarity should be available to everyone.
                    </p>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0 mt-2" />
                    <p className="text-muted-foreground leading-relaxed">
                      <strong className="text-foreground">Private Account History:</strong> Signed-in users keep their screening sessions isolated to their own account, with full control to view or delete records at any time.
                    </p>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0 mt-2" />
                    <p className="text-muted-foreground leading-relaxed">
                      <strong className="text-foreground">Doctor-Ready Summaries:</strong> Export clean A4 PDF summaries so you can walk into your consultation prepared.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border/80">
                <CardHeader>
                  <CardTitle className="font-serif text-2xl">Important Limitations</CardTitle>
                  <CardDescription>What AI screening assistance cannot do</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3 text-sm text-muted-foreground leading-relaxed">
                  <p>
                    Automated image and text analysis depends heavily on scan resolution, lighting, mammography positioning, and document clarity. Subtle microcalcifications, dense breast tissue, or atypical presentations require specialized clinical equipment and human expertise.
                  </p>
                  <p>
                    Never delay seeking medical evaluation or change any treatment plan based on an automated result.
                  </p>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Technical Tab */}
            <TabsContent value="technical" className="space-y-6">
              <Card className="border-border/80">
                <CardHeader>
                  <CardTitle className="font-serif text-2xl">Python Backend &amp; Preprocessing</CardTitle>
                  <CardDescription>Built on FastAPI for medical file handling and structured analysis</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 text-sm text-muted-foreground leading-relaxed">
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Medical Image Handling</h4>
                    <p>
                      Uploaded scans (JPG, PNG, TIFF, and DICOM <code className="font-mono text-xs">.dcm</code>) are decoded in Python using <code className="font-mono text-xs">pydicom</code>, <code className="font-mono text-xs">Pillow</code>, and <code className="font-mono text-xs">NumPy</code>. Pixel intensities are normalized and checked for resolution and contrast quality before analysis.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Pathology Report Extraction</h4>
                    <p>
                      Digital PDFs are parsed with <code className="font-mono text-xs">pypdf</code>, while scanned report images fall back to vision-based transcription before structured extraction of BI-RADS scores, tumor size, grade, and ER/PR/HER2 receptor status.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">AI Model Routing</h4>
                    <p>
                      Inference uses OpenRouter vision and language models with automatic fallback and strict JSON schema validation via Pydantic, grounded against BI-RADS, WHO, and NCI reference definitions.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border/80">
                <CardHeader>
                  <CardTitle className="font-serif text-2xl">Frontend, Storage &amp; Export</CardTitle>
                  <CardDescription>Modern web stack with persistent local storage</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 text-sm text-muted-foreground leading-relaxed">
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Frontend</h4>
                    <p>
                      React 18, TypeScript, Vite, Tailwind CSS, and Radix UI components provide a responsive, accessible interface connected to the FastAPI backend.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Authentication &amp; Persistence</h4>
                    <p>
                      User accounts use PBKDF2-HMAC-SHA256 password hashing and signed Bearer tokens, with sessions stored in SQLite and exported to A4 PDFs via ReportLab.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <Footer />
    </div>
  );
}
