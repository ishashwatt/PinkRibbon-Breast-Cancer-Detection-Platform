import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { PositionCard } from "@/components/analysis/PositionCard";
import { PositionDetailModal } from "@/components/analysis/Modal";
import { MedicalDisclaimer } from "@/components/common/Disclaimer";
import { AlertCircle, ChevronDown, ChevronUp } from "lucide-react";

export default function ResultsPage() {
  const [expandedPosition, setExpandedPosition] = useState<number | null>(null);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-1 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header Actions */}
          <div className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <p className="text-sm text-muted-foreground">
                Analysis Complete ✓ | Date: Nov 24, 2024 | Time: 12.3s
              </p>
            </div>
            <div className="flex gap-2">
              <Button disabled size="sm">Download Full Report as PDF</Button>
              <Button disabled variant="outline" size="sm">Download with Images</Button>
              <Button disabled variant="outline" size="sm">Share Link</Button>
              <Button disabled variant="outline" size="sm">Analyze Another</Button>
            </div>
          </div>

          {/* Overall Summary Section */}
          <Card className="mb-8">
            <CardHeader>
              <div className="flex items-center justify-between cursor-pointer hover-elevate">
                <div className="flex items-center gap-2">
                  <CardTitle>📋 Analysis Summary</CardTitle>
                </div>
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm" disabled>Expand</Button>
                  <Button variant="ghost" size="sm" disabled>Collapse</Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Quick Facts */}
              <div>
                <h3 className="font-semibold text-lg mb-4 pb-2 border-b">QUICK FACTS</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Overall Confidence</p>
                    <p className="text-xl font-bold">78%</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Risk Classification</p>
                    <p className="text-xl font-bold text-orange-600">🟠 MODERATE-HIGH RISK</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Total Abnormalities</p>
                    <p className="text-xl font-bold">4 positions detected</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Total Area Coverage</p>
                    <p className="text-xl font-bold">28.6 mm² (combined)</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Highest Risk Position</p>
                    <p className="text-xl font-bold text-red-600">Position 1 (87% - HIGH RISK)</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Image Quality</p>
                    <p className="text-xl font-bold text-green-600">HIGH</p>
                  </div>
                </div>
              </div>

              {/* Executive Summary */}
              <div>
                <h3 className="font-semibold text-lg mb-3 pb-2 border-b">EXECUTIVE SUMMARY</h3>
                <p className="text-sm text-foreground leading-relaxed mb-4">
                  This AI analysis detected multiple areas of concern across your mammogram image. While some findings may be benign, the pattern and characteristics suggest professional radiologist evaluation is essential. This is NOT a diagnosis—professional medical assessment is required.
                </p>

                <h4 className="font-semibold mb-3">Key Observations:</h4>
                <div className="space-y-3">
                  <div className="text-sm">
                    <p className="font-medium mb-1">✓ Position 1 (Upper Outer Quadrant) - HIGH RISK</p>
                    <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-2">
                      <li>Characteristics match possible invasive carcinoma</li>
                      <li>Irregular margins and density pattern concerning</li>
                      <li>Immediate professional review recommended</li>
                    </ul>
                  </div>
                  <div className="text-sm">
                    <p className="font-medium mb-1">✓ Position 3 (Lower Inner Quadrant) - MODERATE-HIGH RISK</p>
                    <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-2">
                      <li>Pleomorphic calcifications detected (BI-RADS 4-5 pattern)</li>
                      <li>Suspicious clustering pattern</li>
                      <li>Typically requires biopsy confirmation</li>
                    </ul>
                  </div>
                  <div className="text-sm">
                    <p className="font-medium mb-1">✓ Positions 2 & 4 - MODERATE RISK</p>
                    <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-2">
                      <li>May be benign but require follow-up imaging</li>
                      <li>Professional differentiation needed</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Methodology */}
              <div>
                <h3 className="font-semibold text-lg mb-3 pb-2 border-b">ANALYSIS METHODOLOGY</h3>
                <ul className="text-sm space-y-2 text-muted-foreground">
                  <li>• <span className="font-medium">AI Model:</span> EfficientNet-B4 (Classification) + U-Net (Segmentation)</li>
                  <li>• <span className="font-medium">Training Data:</span> CBIS-DDSM dataset (validated medical imaging database)</li>
                  <li>• <span className="font-medium">Preprocessing:</span> Windowing, CLAHE (Contrast Enhancement), Noise Reduction</li>
                  <li>• <span className="font-medium">Validation Accuracy:</span> 87% on benchmark datasets</li>
                  <li>• <span className="font-medium">Pipeline:</span> Segmentation → Classification → Confidence Scoring → Heatmap</li>
                </ul>
              </div>

              {/* Disclaimer */}
              <MedicalDisclaimer />
            </CardContent>
          </Card>

          {/* Multi-Position Analysis */}
          <h2 className="text-2xl font-bold mb-6">Position-by-Position Analysis</h2>
          <div className="space-y-6">
            {[1, 2, 3, 4].map((position) => (
              <PositionCard key={position} position={position} expanded={expandedPosition === position} onToggle={() => setExpandedPosition(expandedPosition === position ? null : position)} />
            ))}
          </div>

          {/* Combined View */}
          <Card className="mt-8">
            <CardHeader>
              <CardTitle>Combined View - All Positions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-slate-100 dark:bg-slate-800 rounded-lg h-96 flex items-center justify-center">
                <p className="text-muted-foreground">[Combined image with all 4 positions highlighted]</p>
              </div>
              <div className="space-y-2">
                <p className="font-semibold text-sm">Legend:</p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <span>Position 1 (High Risk)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-orange-500" />
                    <span>Position 2 (Moderate)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <span>Position 3 (Mod-High)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                    <span>Position 4 (Moderate)</span>
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" disabled>Show All</Button>
                <Button variant="outline" size="sm" disabled>Show Original</Button>
                <Button variant="outline" size="sm" disabled>Show Overlay</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
}
