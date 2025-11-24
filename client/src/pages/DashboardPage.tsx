import { useState, useEffect } from "react";
import { Link } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MoreVertical, Download, Share2, Trash2, Eye, Loader2 } from "lucide-react";
import { apiRequest, queryClient } from "@/lib/queryClient";

export default function DashboardPage() {
  const { data: sessions, isLoading } = useQuery({
    queryKey: ["/api/history"],
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => apiRequest("DELETE", `/api/results/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/history"] });
    },
  });

  const analyses = sessions?.map((session: any) => ({
    id: session.id,
    date: new Date(session.uploadedAt).toLocaleDateString(),
    time: new Date(session.uploadedAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    type: session.type === "IMAGE" ? "Medical Image" : "Medical Report",
    confidence: session.analysisResult.overallConfidence || session.analysisResult.biRadsScore,
    risk: session.analysisResult.overallRiskLevel || "MODERATE",
    findings: session.analysisResult.executiveSummary || session.analysisResult.diagnosisDetails,
  })) || [];

  if (isLoading) {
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

      <main className="flex-1 py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">My Analysis Dashboard</h1>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="text-muted-foreground">
                <p>Total Analyses: <span className="font-semibold">{analyses.length}</span></p>
                <p>Last Analysis: <span className="font-semibold">{analyses.length > 0 ? analyses[0].date : "Never"}</span></p>
              </div>
            </div>
          </div>

          {/* Analysis List */}
          <div className="space-y-4">
            {analyses.length === 0 ? (
              <Card>
                <CardContent className="pt-12 text-center">
                  <p className="text-muted-foreground mb-4">No analyses yet</p>
                  <p className="text-sm text-muted-foreground mb-6">
                    Upload a medical image or report to get started
                  </p>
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

function AnalysisCard({ analysis, onDelete, isDeleting }: { analysis: any; onDelete: () => void; isDeleting: boolean }) {
  const riskColors = {
    LOW: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300",
    MODERATE: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300",
    "MODERATE-HIGH": "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300",
    HIGH: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300",
  };

  return (
    <Card className="hover-elevate">
      <CardContent className="pt-6">
        <div className="flex justify-between items-start mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-4 mb-2">
              <div>
                <p className="text-sm font-semibold text-muted-foreground">
                  {analysis.date} • {analysis.time}
                </p>
                <p className="text-sm text-muted-foreground">{analysis.type}</p>
              </div>
              <div className={`px-3 py-1 rounded-full text-sm font-medium ${riskColors[analysis.risk as keyof typeof riskColors] || riskColors.MODERATE}`}>
                {analysis.risk}
              </div>
            </div>
            <p className="text-sm mb-2 line-clamp-2">{analysis.findings}</p>
            <p className="text-xs text-muted-foreground">
              Confidence: {typeof analysis.confidence === 'number' ? `${analysis.confidence}%` : analysis.confidence}
            </p>
          </div>

          {/* 3-dot Menu */}
          <div className="relative group">
            <button className="p-2 hover-elevate rounded-md">
              <MoreVertical className="w-4 h-4" />
            </button>
            <div className="absolute right-0 mt-0 w-48 bg-white dark:bg-slate-900 rounded-lg shadow-lg border border-slate-200 dark:border-slate-800 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10">
              <Link href={`/results/${analysis.id}`}>
                <button className="w-full px-4 py-2 text-left text-sm hover:bg-slate-100 dark:hover:bg-slate-800 first:rounded-t-lg flex items-center gap-2">
                  <Eye className="w-4 h-4" />
                  View Details
                </button>
              </Link>
              <button className="w-full px-4 py-2 text-left text-sm hover:bg-slate-100 dark:hover:bg-slate-800 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2 disabled:opacity-50" disabled>
                <Download className="w-4 h-4" />
                Download PDF
              </button>
              <button className="w-full px-4 py-2 text-left text-sm hover:bg-slate-100 dark:hover:bg-slate-800 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2 disabled:opacity-50" disabled>
                <Share2 className="w-4 h-4" />
                Share Link
              </button>
              <button 
                onClick={onDelete}
                disabled={isDeleting}
                className="w-full px-4 py-2 text-left text-sm hover:bg-slate-100 dark:hover:bg-slate-800 last:rounded-b-lg border-t border-slate-200 dark:border-slate-800 flex items-center gap-2 text-destructive disabled:opacity-50"
              >
                <Trash2 className="w-4 h-4" />
                Delete
              </button>
            </div>
          </div>
        </div>

        <div className="flex gap-2 pt-4 border-t border-slate-200 dark:border-slate-800">
          <Link href={`/results/${analysis.id}`}>
            <Button variant="outline" size="sm">View Full Result</Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
