import { useState } from "react";
import { useParams, Link } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MedicalDisclaimer } from "@/components/common/Disclaimer";
import { AlertCircle, ChevronDown, ChevronUp, Loader2, Download } from "lucide-react";
import { PositionCard } from "@/components/results/PositionCard";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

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
    <Button size={size} onClick={() => exportMutation.mutate()} disabled={exportMutation.isPending}>
      <Download className="w-4 h-4 mr-2" />
      {exportMutation.isPending ? "Exporting..." : "Download PDF"}
    </Button>
  );
}

export default function ResultsPage() {
  const { id } = useParams();
  const [expandedPosition, setExpandedPosition] = useState<number | null>(null);
  
  const { data: session, isLoading } = useQuery({
    queryKey: [`/api/results/${id}`],
  });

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

  const result = (session as any).analysisResult;
  const isImageAnalysis = (session as any).type === "IMAGE";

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
                  <div className="space-y-3">
                    <h4 className="font-semibold mb-3">Position Details:</h4>
                    {result.positions.map((pos: any, idx: number) => (
                      <div key={idx} className="text-sm border-l-4 border-primary pl-4">
                        <p className="font-medium mb-1">Position {pos.position} - {pos.riskLevel}</p>
                        <p className="text-muted-foreground mb-2">{pos.location}</p>
                        <p className="text-muted-foreground">{pos.clinicalSignificance}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Methodology */}
              {isImageAnalysis && (
                <div>
                  <h3 className="font-semibold text-lg mb-3 pb-2 border-b">ANALYSIS METHODOLOGY</h3>
                  <p className="text-sm text-muted-foreground">{result.methodology}</p>
                </div>
              )}

              {/* Disclaimer */}
              <MedicalDisclaimer />
            </CardContent>
          </Card>

          {/* Multi-Position Analysis */}
          {isImageAnalysis && result.positions && result.positions.length > 0 && (
            <>
              <h2 className="text-2xl font-bold mb-6">Position-by-Position Analysis</h2>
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
