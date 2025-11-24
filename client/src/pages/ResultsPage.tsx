import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { AlertCircle, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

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
              <div className="p-4 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/50 rounded-lg">
                <h4 className="font-semibold text-amber-900 dark:text-amber-200 mb-2 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4" />
                  IMPORTANT MEDICAL DISCLAIMERS
                </h4>
                <ul className="text-xs text-amber-800 dark:text-amber-300 space-y-1">
                  <li>⚠️ This AI analysis is for SCREENING ASSISTANCE ONLY</li>
                  <li>⚠️ This is NOT a medical diagnosis</li>
                  <li>⚠️ Professional radiologist/doctor evaluation is mandatory</li>
                  <li>⚠️ AI confidence scores are predictions, not certainty</li>
                  <li>⚠️ False positives and false negatives can occur</li>
                  <li>⚠️ Your doctor's assessment is the definitive guide</li>
                </ul>
              </div>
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

function PositionCard({ position, expanded, onToggle }: { position: number; expanded: boolean; onToggle: () => void }) {
  const riskLevels = {
    1: { color: "🔴 HIGH", bg: "bg-red-50 dark:bg-red-950/30 border-red-200" },
    2: { color: "🟠 MODERATE", bg: "bg-orange-50 dark:bg-orange-950/30 border-orange-200" },
    3: { color: "🟡 MODERATE-HIGH", bg: "bg-yellow-50 dark:bg-yellow-950/30 border-yellow-200" },
    4: { color: "🟢 MODERATE", bg: "bg-green-50 dark:bg-green-950/30 border-green-200" },
  };

  const locations = {
    1: "Upper Outer Quadrant",
    2: "Central Region (Inner Quadrant)",
    3: "Lower Inner Quadrant",
    4: "Lower Outer Quadrant",
  };

  const tumorTypes = {
    1: "Invasive Ductal Carcinoma (IDC)",
    2: "Nodular Density",
    3: "Suspicious Calcifications",
    4: "Irregular Mass (Possible ILC)",
  };

  const confidences = { 1: 87, 2: 65, 3: 72, 4: 58 };
  const sizes = { 1: "12.4 mm²", 2: "8.2 mm²", 3: "5.1 mm²", 4: "2.9 mm²" };

  const risk = riskLevels[position as keyof typeof riskLevels];

  return (
    <Card className={`${risk.bg} border dark:border-slate-800`}>
      <CardContent className="pt-6">
        <div className="grid md:grid-cols-3 gap-6">
          {/* Image */}
          <div className="md:col-span-1">
            <div className="bg-slate-300 dark:bg-slate-700 rounded-lg h-40 flex items-center justify-center mb-3">
              <p className="text-muted-foreground">[Image Position {position}]</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="flex-1" disabled>View Full</Button>
              <Button variant="outline" size="sm" className="flex-1" disabled>Hide</Button>
            </div>
          </div>

          {/* Info Box */}
          <div className="md:col-span-2">
            <div className="mb-4">
              <div className="flex items-center gap-2 mb-2">
                <h3 className="text-lg font-bold">Position {position}</h3>
                <span className={`px-2 py-1 rounded text-sm font-medium text-white ${
                  position === 1 ? "bg-red-500" :
                  position === 2 ? "bg-orange-500" :
                  position === 3 ? "bg-yellow-600" : "bg-green-500"
                }`}>
                  {risk.color}
                </span>
              </div>
              <p className="text-sm text-foreground font-medium">Location: {locations[position as keyof typeof locations]}</p>
              <p className="text-sm text-muted-foreground">Type: {tumorTypes[position as keyof typeof tumorTypes]}</p>
              <p className="text-sm text-muted-foreground">Confidence: {confidences[position as keyof typeof confidences]}%</p>
            </div>

            <div className="mb-4">
              <h4 className="text-sm font-semibold mb-2">📌 Quick Info:</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Size: {sizes[position as keyof typeof sizes]}</li>
                <li>• Risk: {risk.color}</li>
                <li>• Margins: {position === 1 ? "Irregular" : position === 2 ? "Partially irregular" : position === 3 ? "Clustered" : "Spiculated"}</li>
                <li>• Shape: {position === 1 ? "Round" : position === 2 ? "Oval" : position === 3 ? "Clustered" : "Irregular"}</li>
              </ul>
            </div>

            {/* Load More */}
            <button
              onClick={onToggle}
              className="text-sm font-medium text-primary hover:underline flex items-center gap-2"
            >
              {expanded ? (
                <>
                  <ChevronUp className="w-4 h-4" />
                  Hide Details
                </>
              ) : (
                <>
                  <ChevronDown className="w-4 h-4" />
                  Load More Details
                </>
              )}
            </button>

            {/* Expanded Details */}
            {expanded && (
              <div className="mt-4 pt-4 border-t border-slate-300 dark:border-slate-700 space-y-3">
                <div>
                  <h5 className="font-semibold text-sm mb-2">Full Characteristics:</h5>
                  <ul className="text-sm text-foreground space-y-1 ml-4">
                    <li>• Density: {position === 1 ? "Hyperdense" : "Variable"}</li>
                    <li>• Calcifications: {position === 1 ? "Present" : position === 3 ? "Present (Pleomorphic)" : "Absent"}</li>
                    <li>• Spiculation: {position === 1 ? "Yes" : "No"}</li>
                    <li>• Borders: {position === 1 ? "Well-defined" : "Mixed"}</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-semibold text-sm mb-2">Clinical Significance:</h5>
                  <p className="text-sm text-foreground">
                    {position === 1 ? "Consistency with malignancy features. Immediate professional review required. Biopsy likely recommended." : "Requires professional assessment for differentiation between benign and malignant features."}
                  </p>
                </div>
                <div>
                  <h5 className="font-semibold text-sm mb-2">Recommendation:</h5>
                  <p className="text-sm text-foreground">
                    {position === 1 ? "Urgent radiologist consultation within 1 week" : position === 2 || position === 3 ? "Schedule follow-up within 1-2 weeks" : "Schedule follow-up within 2-4 weeks"}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
