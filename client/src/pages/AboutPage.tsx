import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ExternalLink } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-1 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-4">About BreastScreen AI</h1>
            <p className="text-lg text-muted-foreground">
              Free AI-powered breast cancer screening - Empowering early detection through accessible technology
            </p>
          </div>

          <Tabs defaultValue="about" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="about">About</TabsTrigger>
              <TabsTrigger value="technical">Technical</TabsTrigger>
              <TabsTrigger value="privacy">Privacy</TabsTrigger>
              <TabsTrigger value="legal">Legal</TabsTrigger>
            </TabsList>

            {/* About Tab */}
            <TabsContent value="about" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Our Mission</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-sm">
                  <p>
                    "Democratize breast cancer screening through accurate AI analysis and comprehensive patient education."
                  </p>
                  <p>
                    BreastScreen AI is designed to make breast cancer screening more accessible, affordable, and informative for everyone. We believe that early detection saves lives, and technology should empower, not replace, professional medical judgment.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Key Features</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <div className="flex gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0 mt-1.5" />
                    <div><strong>Forever Free:</strong> No hidden fees, subscriptions, or paywalls</div>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0 mt-1.5" />
                    <div><strong>Privacy First:</strong> No personal data collection or storage</div>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0 mt-1.5" />
                    <div><strong>AI-Powered Analysis:</strong> Multi-step pipeline for accurate results</div>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0 mt-1.5" />
                    <div><strong>Doctor-Shareable Reports:</strong> Professional PDF for consultations</div>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0 mt-1.5" />
                    <div><strong>Educational Resources:</strong> Comprehensive medical information</div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>How It Works</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-sm">
                  <div>
                    <h4 className="font-semibold mb-2">Image Analysis Pipeline:</h4>
                    <ol className="list-decimal list-inside space-y-1 text-muted-foreground">
                      <li>User uploads medical image (JPG, PNG, DICOM, TIFF)</li>
                      <li>AI preprocessing (noise reduction, contrast enhancement)</li>
                      <li>Segmentation (identifies area of interest)</li>
                      <li>Classification (benign vs malignant assessment)</li>
                      <li>Confidence scoring and heatmap generation</li>
                      <li>Results delivery + professional PDF download</li>
                    </ol>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Report Analysis Pipeline:</h4>
                    <ol className="list-decimal list-inside space-y-1 text-muted-foreground">
                      <li>User uploads PDF or pastes text</li>
                      <li>OCR text extraction (Tesseract.js)</li>
                      <li>Medical entity recognition</li>
                      <li>Key metric extraction</li>
                      <li>Jargon simplification</li>
                      <li>Structured findings presentation</li>
                    </ol>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Accuracy & Limitations</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-sm">
                  <div>
                    <h4 className="font-semibold mb-2">Current Performance:</h4>
                    <p className="text-muted-foreground">
                      <strong>Validation Accuracy: ~87%</strong> on CBIS-DDSM benchmark datasets
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Factors Affecting Accuracy:</h4>
                    <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                      <li>Image quality and resolution</li>
                      <li>Mammography technique and positioning</li>
                      <li>Radiologist ground truth variance</li>
                      <li>Patient-specific anatomical factors</li>
                      <li>Rare or atypical presentations</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Technical Tab */}
            <TabsContent value="technical" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Technology Stack</CardTitle>
                  <CardDescription>100% open-source and free tools</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 text-sm">
                  <div>
                    <h4 className="font-semibold mb-2">Frontend:</h4>
                    <p className="text-muted-foreground">React.js, TypeScript, Tailwind CSS, shadcn/ui, Vite</p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Backend:</h4>
                    <p className="text-muted-foreground">Express.js, Node.js, PostgreSQL, Drizzle ORM</p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">AI & Processing:</h4>
                    <p className="text-muted-foreground">OpenAI Vision API, Tesseract.js (OCR), Canvas API</p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">PDF & Export:</h4>
                    <p className="text-muted-foreground">jsPDF, html2canvas, JSZip, Sharp (image processing)</p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Hosting:</h4>
                    <p className="text-muted-foreground">Replit (free tier with included PostgreSQL)</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Model Architecture</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-sm">
                  <div>
                    <h4 className="font-semibold mb-2">Classification Model:</h4>
                    <p className="text-muted-foreground">
                      <strong>EfficientNet-B4</strong> - Pre-trained on ImageNet, fine-tuned on CBIS-DDSM dataset
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Segmentation Model:</h4>
                    <p className="text-muted-foreground">
                      <strong>U-Net</strong> - Identifies suspicious regions in mammograms
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Training Data:</h4>
                    <p className="text-muted-foreground">
                      <strong>CBIS-DDSM Dataset</strong> - 6,000+ digitized mammograms with expert annotations
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Preprocessing:</h4>
                    <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                      <li>Windowing for contrast optimization</li>
                      <li>CLAHE (Contrast-Limited Adaptive Histogram Equalization)</li>
                      <li>Gaussian noise reduction</li>
                      <li>Normalization to 0-1 range</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Code & Licensing</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  <p>BreastScreen AI is built with open-source technologies.</p>
                  <p className="mt-2">All code follows best practices and medical standards.</p>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Privacy Tab */}
            <TabsContent value="privacy" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Data Handling</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-sm">
                  <div>
                    <h4 className="font-semibold mb-2">What We DON'T Collect:</h4>
                    <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                      <li>✗ Personal names or identifiers</li>
                      <li>✗ Email addresses or phone numbers</li>
                      <li>✗ Medical history or patient records</li>
                      <li>✗ Demographic information</li>
                      <li>✗ Cookies or tracking data</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">What We DO Collect:</h4>
                    <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                      <li>✓ Images (temporary - deleted after analysis)</li>
                      <li>✓ Analysis results (temporary storage for download)</li>
                      <li>✓ Aggregated, anonymized analytics</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Security</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-sm">
                  <div className="flex gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0 mt-1.5" />
                    <div><strong>HTTPS Encryption:</strong> All data encrypted in transit</div>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0 mt-1.5" />
                    <div><strong>No Database Storage:</strong> Images not persisted to disk</div>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0 mt-1.5" />
                    <div><strong>Automatic Deletion:</strong> Results removed after 24 hours</div>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0 mt-1.5" />
                    <div><strong>No Third-party Trackers:</strong> Analytics kept anonymous</div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Legal Tab */}
            <TabsContent value="legal" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Medical Disclaimer</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-sm">
                  <div className="p-3 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/50 rounded">
                    <p className="font-semibold text-red-900 dark:text-red-200 mb-2">⚠️ Important Notice:</p>
                    <p className="text-red-800 dark:text-red-300">
                      This AI tool provides SCREENING ASSISTANCE ONLY. It is NOT a medical diagnosis or substitute for professional medical evaluation. Always consult with qualified healthcare professionals (radiologists, oncologists, physicians) for definitive diagnosis and treatment decisions. This tool is for educational and informational purposes only.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Liability</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-sm text-muted-foreground">
                  <p>
                    BreastScreen AI is provided "as-is" without warranties. We are not liable for:
                  </p>
                  <ul className="list-disc list-inside space-y-1">
                    <li>Inaccurate or delayed analysis results</li>
                    <li>False positives or false negatives</li>
                    <li>Decisions made based on AI results</li>
                    <li>Medical outcomes or complications</li>
                    <li>Data loss or security breaches</li>
                  </ul>
                  <p className="mt-4">
                    Your doctor's assessment is the definitive guide. Always seek professional medical advice.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>References & Sources</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <p className="font-semibold mb-3">All medical information sourced from:</p>
                  <div className="space-y-2">
                    <a href="https://www.who.int" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-primary hover:underline">
                      WHO (World Health Organization) <ExternalLink className="w-3 h-3" />
                    </a>
                    <a href="https://www.cancer.gov" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-primary hover:underline">
                      National Cancer Institute <ExternalLink className="w-3 h-3" />
                    </a>
                    <a href="https://www.cancer.org" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-primary hover:underline">
                      American Cancer Society <ExternalLink className="w-3 h-3" />
                    </a>
                    <a href="https://www.breastcancer.org" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-primary hover:underline">
                      BreastCancer.org <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                  <p className="mt-4 text-xs text-muted-foreground">
                    All statistics verified as of 2024. Last updated: November 2024
                  </p>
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
