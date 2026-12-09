import { Link } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Trash2, Eye, Loader2, Plus, ShieldCheck } from "lucide-react";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useAuth } from "@/contexts/AuthContext";
import type { AnalysisSession, ImageAnalysisResult, ReportAnalysisResult } from "@/types/analysis";

interface DashboardCardItem {
  id: string;
  date: string;
  time: string;
  filename: string;
  type: string;
  confidence: string;
  risk: string;
  findings: string;
}

export default function DashboardPage() {
  const { user } = useAuth();
  const { data: sessions, isLoading } = useQuery<AnalysisSession[]>({
    queryKey: ["/api/history"],
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => apiRequest("DELETE", `/api/results/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/history"] });
    },
  });

  const analyses: DashboardCardItem[] =
    sessions?.map((session) => {
      const isImg = session.type === "IMAGE";
      const res = session.analysisResult;
      const imgRes = res as ImageAnalysisResult;
      const repRes = res as ReportAnalysisResult;

      return {
        id: session.id,
        date: new Date(session.uploadedAt).toLocaleDateString(),
        time: new Date(session.uploadedAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        filename: session.uploadedFile,
        type: isImg ? "Medical Image" : "Pathology Report",
        confidence: isImg ? `${Math.round(imgRes.overallConfidence)}%` : `BI-RADS ${repRes.biRadsScore}`,
        risk: isImg ? imgRes.overallRiskLevel : Number(repRes.biRadsScore) >= 4 ? "HIGH" : "MODERATE",
        findings: isImg ? imgRes.executiveSummary : repRes.diagnosisDetails,
      };
    }) ?? [];

  if (isLoading) {
    return (
      <div className="flex flex-col min-h-screen bg-background">
        <Navbar />
        <main className="flex-1 py-20 flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navbar />

      <main className="flex-1 py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-10 pb-6 border-b border-border">
            <div>
              <p className="text-xs font-mono uppercase tracking-widest text-primary mb-2">History &amp; Reports</p>
              <h1 className="font-serif text-4xl tracking-tight text-foreground">
                {user ? `${user.name}'s Dashboard` : "Screening Dashboard"}
              </h1>
              <p className="text-sm text-muted-foreground mt-1">
                Total Analyses: <span className="font-mono font-semibold text-foreground">{analyses.length}</span>
                {analyses.length > 0 ? ` • Latest: ${analyses[0].date}` : ""}
              </p>
            </div>

            <div className="flex gap-2">
              {!user && (
                <Link href="/auth">
                  <Button variant="outline" size="sm" className="rounded-full">
                    <ShieldCheck className="w-4 h-4 mr-1.5 text-primary" />
                    Sign In to Save Privately
                  </Button>
                </Link>
              )}
              <Link href="/analyze/image">
                <Button size="sm" className="rounded-full">
                  <Plus className="w-4 h-4 mr-1.5" />
                  New Analysis
                </Button>
              </Link>
            </div>
          </div>

          <div className="space-y-4">
            {analyses.length === 0 ? (
              <Card className="border-border/80">
                <CardContent className="py-16 text-center space-y-4">
                  <p className="font-serif text-2xl text-foreground">No analyses yet</p>
                  <p className="text-sm text-muted-foreground max-w-md mx-auto">
                    Upload a medical scan or pathology report to see structured findings and exportable PDF summaries here.
                  </p>
                  <div className="flex justify-center gap-3 pt-2">
                    <Link href="/analyze/image">
                      <Button className="rounded-full">Analyze Image</Button>
                    </Link>
                    <Link href="/analyze/report">
                      <Button variant="outline" className="rounded-full">Analyze Report</Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ) : (
              analyses.map((analysis) => (
                <AnalysisCard
                  key={analysis.id}
                  analysis={analysis}
                  onDelete={() => deleteMutation.mutate(analysis.id)}
                  isDeleting={deleteMutation.isPending}
                />
              ))
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

function AnalysisCard({
  analysis,
  onDelete,
  isDeleting,
}: {
  analysis: DashboardCardItem;
  onDelete: () => void;
  isDeleting: boolean;
}) {
  const riskColors: Record<string, string> = {
    LOW: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300",
    MODERATE: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300",
    "MODERATE-HIGH": "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300",
    HIGH: "bg-rose-100 text-rose-800 dark:bg-rose-900/30 dark:text-rose-300",
  };

  return (
    <Card className="border-border/80 hover:border-primary/40 transition-colors">
      <CardContent className="pt-6">
        <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2.5 mb-2">
              <span className="text-xs font-mono text-muted-foreground">
                {analysis.date} • {analysis.time}
              </span>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-secondary text-foreground/80 font-medium">
                {analysis.type}
              </span>
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${riskColors[analysis.risk] || riskColors.MODERATE}`}>
                {analysis.risk}
              </span>
            </div>
            <p className="font-medium text-sm text-foreground truncate mb-1">{analysis.filename}</p>
            <p className="text-sm text-muted-foreground line-clamp-2 mb-2">{analysis.findings}</p>
            <p className="text-xs font-mono text-muted-foreground">Metric: {analysis.confidence}</p>
          </div>

          <div className="flex items-center gap-2 self-end sm:self-center">
            <Link href={`/results/${analysis.id}`}>
              <Button variant="outline" size="sm" className="rounded-full">
                <Eye className="w-3.5 h-3.5 mr-1.5" />
                View
              </Button>
            </Link>
            <Button
              variant="ghost"
              size="sm"
              onClick={onDelete}
              disabled={isDeleting}
              className="text-muted-foreground hover:text-destructive"
              title="Delete"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
