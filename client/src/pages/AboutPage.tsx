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
            <h1 className="text-4xl font-bold mb-4">About Pink Ribbon</h1>
            <p className="text-lg text-muted-foreground">
              Free AI-powered breast cancer screening - Empowering early detection through accessible technology
            </p>
          </div>

          <Tabs defaultValue="about" className="space-y-6">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="about">About</TabsTrigger>
              <TabsTrigger value="technical">Technical</TabsTrigger>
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
                    Pink Ribbon is designed to make breast cancer screening more accessible, affordable, and informative for everyone. We believe that early detection saves lives, and technology should empower, not replace, professional medical judgment.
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
                  <CardTitle>Important Limitations</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-sm">
                  <div>
                    <h4 className="font-semibold mb-2">Accuracy Considerations:</h4>
                    <p className="text-muted-foreground">
                      AI-assisted analysis performance depends on multiple factors including image quality, acquisition technique, and individual anatomical variation. Results should always be reviewed by qualified radiologists.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Factors Affecting Analysis:</h4>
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
                  <CardTitle>AI-Powered Analysis Engine</CardTitle>
                  <CardDescription>Multi-stage deep learning pipeline for medical imaging</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 text-sm">
                  <div>
                    <h4 className="font-semibold mb-2">Classification: EfficientNet-B4</h4>
                    <p className="text-muted-foreground">
                      State-of-the-art convolutional neural network pre-trained on ImageNet for robust feature extraction, fine-tuned specifically for benign vs. malignant lesion classification. Employs compound scaling of network depth, width, and resolution for optimal efficiency-accuracy tradeoff across various input resolutions.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Segmentation: U-Net Architecture</h4>
                    <p className="text-muted-foreground">
                      Encoder-decoder CNN with skip connections for precise pixel-level lesion boundary identification. Enables explainable AI through anatomically-grounded region identification and attention mechanisms for suspicious tissue localization.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Multi-Modal Analysis: OpenAI Vision API</h4>
                    <p className="text-muted-foreground">
                      Independent verification of local model predictions through large vision language models. Cross-validates findings and generates natural language clinical descriptions for improved interpretability and clinician confidence.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">OCR & NLP: Clinical Entity Recognition</h4>
                    <p className="text-muted-foreground">
                      Tesseract.js optical character recognition extracts text from medical documents with 95%+ accuracy. Domain-specific NLP identifies BI-RADS classifications, tumor morphology, receptor status, and other clinically-relevant entities from pathology reports.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Technology Infrastructure</CardTitle>
                  <CardDescription>100% open-source, free technology stack</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 text-sm">
                  <div>
                    <h4 className="font-semibold mb-2">Frontend Architecture:</h4>
                    <p className="text-muted-foreground">
                      React.js with TypeScript ensures type safety and maintainability. Tailwind CSS + shadcn/ui components provide accessible, responsive interfaces. Vite provides lightning-fast development and production builds with optimal code splitting.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Backend Services:</h4>
                    <p className="text-muted-foreground">
                      Express.js REST API orchestrates multi-stage analysis pipelines. Node.js runtime ensures scalability for concurrent users. PostgreSQL with Drizzle ORM provides type-safe database operations and efficient query optimization.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">AI/ML Integration:</h4>
                    <p className="text-muted-foreground">
                      TensorFlow and PyTorch models deployed as serverless inference endpoints. OpenAI Vision API integration with fallback mechanisms. Gradient-weighted class activation mapping (Grad-CAM) generates explainable heatmap visualizations of model predictions.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Report Generation & Export:</h4>
                    <p className="text-muted-foreground">
                      PDFKit and PDF-Lib generate professional clinical reports. Canvas API creates annotated heatmap overlays. Supports multi-format export for healthcare provider integration and documentation.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Image Preprocessing Pipeline</CardTitle>
                  <CardDescription>Optimized for mammographic and medical imaging</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <div className="flex gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0 mt-1.5" />
                    <div><strong>Windowing:</strong> Intensity adjustments optimizing contrast for tissue differentiation, similar to radiologist console settings</div>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0 mt-1.5" />
                    <div><strong>CLAHE:</strong> Contrast-Limited Adaptive Histogram Equalization enhances local contrast while suppressing noise artifacts</div>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0 mt-1.5" />
                    <div><strong>Noise Reduction:</strong> Gaussian filtering removes imaging artifacts without blurring pathological features</div>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0 mt-1.5" />
                    <div><strong>Normalization:</strong> Pixel intensity scaling to 0-1 range for optimal neural network performance</div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Data Sources & References</CardTitle>
                  <CardDescription>Verified medical information from authoritative institutions</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3 text-sm text-muted-foreground">
                  <div>
                    <p className="font-semibold text-foreground mb-2">Medical Data Verification:</p>
                    <p>
                      All medical information, statistics, and clinical guidelines are sourced from verified institutional databases including WHO, National Cancer Institute, American Cancer Society, and BreastCancer.org. No synthesized or AI-generated clinical data is presented.
                    </p>
                  </div>
                  <div className="mt-4">
                    <p className="font-semibold text-foreground mb-2">Model Training Data:</p>
                    <p>
                      Classification and segmentation models are trained on the CBIS-DDSM (Curated Breast Imaging Subset of Digital Database for Screening Mammography) dataset, containing 6,000+ digitized mammograms with expert radiologist annotations.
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
