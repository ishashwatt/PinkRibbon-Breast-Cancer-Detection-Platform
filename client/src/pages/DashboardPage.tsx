import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MoreVertical, Download, Share2, Trash2, Eye } from "lucide-react";

export default function DashboardPage() {
  // Placeholder data
  const analyses = [
    {
      id: "1",
      date: "Nov 24, 2024",
      time: "14:32",
      type: "Image (Mammogram)",
      confidence: 78,
      risk: "MODERATE-HIGH",
      findings: "12.4 mm² abnormality detected",
    },
    {
      id: "2",
      date: "Nov 22, 2024",
      time: "10:15",
      type: "Report (Biopsy)",
      confidence: 92,
      risk: "HIGH",
      findings: "BI-RADS 4 - Further investigation needed",
    },
  ];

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
                <p>Last Analysis: <span className="font-semibold">2 days ago</span></p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" disabled>Filter</Button>
                <Button variant="outline" size="sm" disabled>Sort: Newest</Button>
                <Button variant="outline" size="sm" disabled>Export All</Button>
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
                <AnalysisCard key={analysis.id} analysis={analysis} />
              ))
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

function AnalysisCard({ analysis }: { analysis: any }) {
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
            <p className="text-sm mb-2">{analysis.findings}</p>
            <p className="text-xs text-muted-foreground">
              Confidence: {analysis.confidence}%
            </p>
          </div>

          {/* 3-dot Menu */}
          <div className="relative group">
            <button className="p-2 hover-elevate rounded-md">
              <MoreVertical className="w-4 h-4" />
            </button>
            <div className="absolute right-0 mt-0 w-48 bg-white dark:bg-slate-900 rounded-lg shadow-lg border border-slate-200 dark:border-slate-800 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10">
              <button className="w-full px-4 py-2 text-left text-sm hover:bg-slate-100 dark:hover:bg-slate-800 first:rounded-t-lg flex items-center gap-2">
                <Eye className="w-4 h-4" />
                View Details
              </button>
              <button className="w-full px-4 py-2 text-left text-sm hover:bg-slate-100 dark:hover:bg-slate-800 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2">
                <Download className="w-4 h-4" />
                Download PDF
              </button>
              <button className="w-full px-4 py-2 text-left text-sm hover:bg-slate-100 dark:hover:bg-slate-800 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2">
                <Share2 className="w-4 h-4" />
                Share Link
              </button>
              <button className="w-full px-4 py-2 text-left text-sm hover:bg-slate-100 dark:hover:bg-slate-800 last:rounded-b-lg border-t border-slate-200 dark:border-slate-800 flex items-center gap-2 text-destructive">
                <Trash2 className="w-4 h-4" />
                Delete
              </button>
            </div>
          </div>
        </div>

        <div className="flex gap-2 pt-4 border-t border-slate-200 dark:border-slate-800">
          <Button variant="outline" size="sm" disabled>View Full Result</Button>
          <Button variant="outline" size="sm" disabled>Re-analyze</Button>
        </div>
      </CardContent>
    </Card>
  );
}
