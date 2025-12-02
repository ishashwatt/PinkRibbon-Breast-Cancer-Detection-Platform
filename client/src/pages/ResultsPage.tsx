import { useState, useEffect } from "react";
import { useParams, Link } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MedicalDisclaimer } from "@/components/common/Disclaimer";
import { AlertCircle, ChevronDown, ChevronUp, Loader2, Download, AlertTriangle } from "lucide-react";
import { PositionCard } from "@/components/results/PositionCard";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

function ExportButton({ sessionId, size = "default" }: { sessionId: string; size?: "sm" | "default" | "lg" }) {
  const { toast } = useToast();
  const exportMutation = useMutation({
    mutationFn: async () => {
      const response = await fetch("/api/export", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: sessionId }),
      });
      if (!response.ok) throw new Error("Export failed");
      return response.blob();
    },
    onSuccess: (blob) => {
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `analysis-${sessionId}.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      toast({ title: "Report downloaded successfully" });
    },
    onError: () => {
      toast({ title: "Export failed", description: "Could not generate PDF", variant: "destructive" });
    },
  });

  return (
    <Button size={size} onClick={() => exportMutation.mutate()} disabled={exportMutation.isPending} className="bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-slate-200 dark:text-slate-900">
      <Download className="w-4 h-4 mr-2" />
      {exportMutation.isPending ? "Exporting..." : "Download PDF"}
    </Button>
  );
}

export default function ResultsPage() {
  const { id } = useParams();
  const [expandedPosition, setExpandedPosition] = useState<number | null>(null);
  const [showNonMedicalWarning, setShowNonMedicalWarning] = useState(false);
  
  const { data: session, isLoading } = useQuery({
    queryKey: [`/api/results/${id}`],
  });

  const result = (session as any)?.analysisResult;
  const isImageAnalysis = (session as any)?.type === "IMAGE";

  useEffect(() => {
    if (result) {
      const isNonMedical = isImageAnalysis 
        ? !result.isMedicalImage 
        : !result.isMedicalReport;
      
      if (isNonMedical) {
        setShowNonMedicalWarning(true);
      }
    }
  }, [result, isImageAnalysis]);

  if (isLoading || !session || typeof session === 'string') {
    return (
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1 py-20 flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <AlertDialog open={showNonMedicalWarning} onOpenChange={setShowNonMedicalWarning}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-yellow-600" />
              <AlertDialogTitle>Warning: Non-Medical Content Detected</AlertDialogTitle>
            </div>
          </AlertDialogHeader>
          <AlertDialogDescription>
            The {isImageAnalysis ? "image" : "document"} you uploaded does not appear to be a medical {isImageAnalysis ? "image or scan" : "report"}. 
            For accurate breast cancer screening analysis, please upload valid medical imaging (mammogram, ultrasound, MRI) or pathology reports.
            
            This analysis may contain incorrect results.
          </AlertDialogDescription>
          <AlertDialogFooter>
            <AlertDialogCancel>Go Back</AlertDialogCancel>
            <AlertDialogAction onClick={() => setShowNonMedicalWarning(false)}>Continue Anyway</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <main className="flex-1 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header Actions */}
          <div className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <p className="text-sm text-muted-foreground">
                Analysis Complete ✓ | Date: Nov 24, 2024 | Time: 12.3s
              </p>
            </div>
            <div className="flex gap-2 flex-wrap">
              <ExportButton sessionId={id!} size="sm" data-testid="button-export-pdf" />
              <Link href="/">
                <Button variant="outline" size="sm" data-testid="button-analyze-again">Analyze Another</Button>
              </Link>
            </div>
          </div>

          {/* Overall Summary Section */}
          <Card className="mb-8">
            <CardHeader>
              <div className="flex items-center gap-2">
                <CardTitle>Analysis Summary</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Quick Facts */}
              <div>
                <h3 className="font-semibold text-lg mb-4 pb-2 border-b">QUICK FACTS</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {isImageAnalysis ? (
                    <>
                      <div>
                        <p className="text-sm text-muted-foreground">Overall Confidence</p>
                        <p className="text-xl font-bold">{result.overallConfidence}%</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Risk Classification</p>
                        <p className="text-xl font-bold">{result.overallRiskLevel}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Total Abnormalities</p>
                        <p className="text-xl font-bold">{result.totalAbnormalities} detected</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Total Area Coverage</p>
                        <p className="text-xl font-bold">{result.totalAreaCoverage} mm²</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Image Quality</p>
                        <p className="text-xl font-bold">{result.imageQuality}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Analysis Time</p>
                        <p className="text-xl font-bold">{(result.analysisTime / 1000).toFixed(1)}s</p>
                      </div>
                    </>
                  ) : (
                    <>
                      <div>
                        <p className="text-sm text-muted-foreground">BI-RADS Score</p>
                        <p className="text-xl font-bold">{result.biRadsScore}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Tumor Type</p>
                        <p className="text-xl font-bold">{result.tumorType}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Size</p>
                        <p className="text-xl font-bold">{result.size}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Grade</p>
                        <p className="text-xl font-bold">{result.grade || "N/A"}</p>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Executive Summary */}
              <div>
                <h3 className="font-semibold text-lg mb-3 pb-2 border-b">SUMMARY</h3>
                <p className="text-sm text-foreground leading-relaxed mb-4">
                  {isImageAnalysis ? result.executiveSummary : result.diagnosisDetails}
                </p>

                {isImageAnalysis && result.positions && (
                  <div className="space-y-6">
                    <h4 className="font-semibold text-base mb-4">Position Details:</h4>
                    {result.positions.map((pos: any, idx: number) => (
                      <div key={idx} className="text-sm border-l-4 border-slate-300 dark:border-slate-700 pl-4">
                        <p className="font-semibold text-foreground mb-2">Position {pos.position} • Risk: {pos.riskLevel}</p>
                        <p className="text-muted-foreground mb-3">{pos.location}</p>
                        <p className="text-sm text-foreground leading-relaxed mb-3">{pos.clinicalSignificance}</p>
                        <div className="space-y-2">
                          <div className="flex gap-2">
                            <span className="font-medium text-slate-600 dark:text-slate-400 min-w-fit">What it means:</span>
                            <p className="text-muted-foreground">{pos.clinicalSignificance}</p>
                          </div>
                          <div className="flex gap-2">
                            <span className="font-medium text-slate-600 dark:text-slate-400 min-w-fit">Recommendation:</span>
                            <p className="text-muted-foreground">{pos.recommendations || "Consult with a radiologist"}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Methodology */}
              {isImageAnalysis && (
                <div>
                  <h3 className="font-semibold text-lg mb-3 pb-2 border-b">How We Analyzed Your Image</h3>
                  <div className="space-y-3">
                    <p className="text-sm text-foreground">Our analysis follows verified medical imaging standards (BI-RADS classification, WHO guidelines):</p>
                    <ol className="list-decimal list-inside space-y-2 text-sm text-muted-foreground">
                      <li><span className="font-medium">Upload:</span> Image uploaded securely to analysis system</li>
                      <li><span className="font-medium">Preprocessing:</span> Image cleaned to improve clarity and reduce noise</li>
                      <li><span className="font-medium">Segmentation:</span> AI identified areas that might need attention</li>
                      <li><span className="font-medium">Classification:</span> AI assessed if areas are benign or concerning</li>
                      <li><span className="font-medium">Scoring:</span> Confidence levels assigned based on medical patterns</li>
                      <li><span className="font-medium">Privacy:</span> Image deleted after analysis</li>
                    </ol>
                  </div>
                  <div className="mt-4 p-3 bg-slate-100 dark:bg-slate-900 rounded border border-slate-300 dark:border-slate-700">
                    <p className="text-sm text-foreground"><span className="font-semibold">Important:</span> A qualified radiologist must verify all AI findings before clinical decisions.</p>
                  </div>
                </div>
              )}

              {/* Disclaimer */}
              <MedicalDisclaimer />
            </CardContent>
          </Card>

          {/* Multi-Position Analysis */}
          {isImageAnalysis && result.positions && result.positions.length > 0 && (
            <>
              <h2 className="text-2xl font-bold mb-2">Position-by-Position Analysis</h2>
              <p className="text-muted-foreground mb-6">Detailed findings for each detected abnormality ({result.positions.length} position{result.positions.length !== 1 ? 's' : ''} detected)</p>
              <div className="space-y-6">
                {result.positions.map((position: any) => (
                  <PositionCard 
                    key={position.id} 
                    position={position} 
                    expanded={expandedPosition === position.position} 
                    onToggle={() => setExpandedPosition(expandedPosition === position.position ? null : position.position)} 
                    data-testid={`card-position-detail-${position.position}`}
                  />
                ))}
              </div>
            </>
          )}

          {/* Combined View */}
          {isImageAnalysis && result.positions && result.positions.length > 0 && (
            <Card className="mt-8">
              <CardHeader>
                <CardTitle>Combined View - All Findings Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-slate-100 dark:bg-slate-800 rounded-lg h-96 flex items-center justify-center">
                  <p className="text-muted-foreground">[Combined image showing all {result.positions.length} detected positions]</p>
                </div>
                <div className="space-y-3">
                  <p className="font-semibold text-sm">Detected Findings:</p>
                  <div className="space-y-2">
                    {result.positions.map((pos: any, idx: number) => (
                      <div key={idx} className="flex items-start gap-2 p-3 bg-slate-50 dark:bg-slate-900/50 rounded border border-slate-200 dark:border-slate-800">
                        <div className={`w-3 h-3 rounded-full flex-shrink-0 mt-1 ${
                          pos.riskLevel === 'HIGH' ? 'bg-red-500' : 
                          pos.riskLevel === 'MODERATE-HIGH' ? 'bg-orange-500' : 
                          pos.riskLevel === 'MODERATE' ? 'bg-yellow-500' : 'bg-green-500'
                        }`} />
                        <div className="text-sm flex-1">
                          <p className="font-medium text-foreground">Position {pos.position} ({pos.riskLevel})</p>
                          <p className="text-muted-foreground text-xs">{pos.location}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
