import { useState } from "react";
import { useLocation } from "wouter";
import { useMutation } from "@tanstack/react-query";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { UploadZone } from "@/components/analysis/UploadZone";
import { MedicalDisclaimer } from "@/components/common/Disclaimer";
import { FileText, AlertCircle, Loader2 } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { addGuestSessionId } from "@/lib/guestSessions";

export default function ReportAnalysisPage() {
  const [, navigate] = useLocation();
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("file");
  const [reportText, setReportText] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const { toast } = useToast();

  const analyzeReportMutation = useMutation({
    mutationFn: async (data: { filename: string; text?: string; base64?: string }) => {
      try {
        const res = await apiRequest("POST", "/api/analyze-report", data);
        return await res.json();
      } catch (err) {
        throw new Error(`Analysis failed: ${err instanceof Error ? err.message : "Unknown error"}`);
      }
    },
    onSuccess: (data) => {
      if (data?.id) {
        if (!user) {
          addGuestSessionId(data.id);
        }
        toast({ title: "Analysis complete", description: "Redirecting to results..." });
        setTimeout(() => navigate(`/results/${data.id}`), 500);
      } else {
        toast({ title: "Error", description: "No analysis ID returned", variant: "destructive" });
      }
    },
    onError: (error) => {
      const errorMsg = error instanceof Error ? error.message : "Analysis failed";
      console.error("Report analysis error:", errorMsg);
      toast({ title: "Analysis Failed", description: errorMsg, variant: "destructive" });
    },
  });

  const handleFileSelect = (file: File) => {
    setSelectedFile(file);
  };

  const handleAnalyzeFile = async () => {
    if (!selectedFile) {
      toast({ title: "Error", description: "Please select a file first", variant: "destructive" });
      return;
    }
    try {
      const isPlainText = selectedFile.name.toLowerCase().endsWith(".txt");
      if (isPlainText) {
        const text = await selectedFile.text();
        if (!text.trim()) {
          toast({ title: "Error", description: "File is empty", variant: "destructive" });
          return;
        }
        analyzeReportMutation.mutate({
          filename: selectedFile.name,
          text,
        });
      } else {
        const base64 = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = (e) => resolve(e.target?.result as string);
          reader.onerror = () => reject(new Error("Failed to read file"));
          reader.readAsDataURL(selectedFile);
        });
        analyzeReportMutation.mutate({
          filename: selectedFile.name,
          base64,
        });
      }
    } catch (err) {
      toast({ title: "Error reading file", description: err instanceof Error ? err.message : "Unknown error", variant: "destructive" });
    }
  };

  const handleAnalyzeText = () => {
    const trimmedText = reportText.trim();
    if (!trimmedText) {
      toast({ title: "Error", description: "Please paste some text first", variant: "destructive" });
      return;
    }
    analyzeReportMutation.mutate({
      filename: "pasted-report.txt",
      text: trimmedText,
    });
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-1 py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">Analyze Medical Report</h1>
            <p className="text-lg text-muted-foreground">
              Upload biopsy reports, pathology documents, or paste medical text for AI analysis.
            </p>
          </div>

          {/* Tabs */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Upload or Paste Report</CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="file">Upload File</TabsTrigger>
                  <TabsTrigger value="text">Paste Text</TabsTrigger>
                </TabsList>

                {/* File Upload Tab */}
                <TabsContent value="file" className="mt-6 space-y-4">
                  <UploadZone
                    onFileSelect={handleFileSelect}
                    acceptedFormats=".pdf,.jpg,.jpeg,.png"
                  />
                  {selectedFile && (
                    <div className="p-4 bg-slate-100 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
                      <p className="text-sm font-medium mb-2">Selected: {selectedFile.name}</p>
                      <Button 
                        onClick={handleAnalyzeFile}
                        disabled={analyzeReportMutation.isPending}
                        className="w-full bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-slate-200 dark:text-slate-900"
                      >
                        {analyzeReportMutation.isPending ? (
                          <>
                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            Analyzing...
                          </>
                        ) : (
                          "Analyze Report"
                        )}
                      </Button>
                    </div>
                  )}
                </TabsContent>

                {/* Text Tab */}
                <TabsContent value="text" className="mt-6">
                  <div className="space-y-4">
                    <Textarea
                      placeholder="Paste your medical report text here... Example:&#10;&#10;BI-RADS 4A&#10;Grade: Moderate&#10;Size: 12mm&#10;Estrogen Receptor: Positive&#10;Progesterone Receptor: Positive&#10;HER2: Negative"
                      className="min-h-80 font-mono text-sm text-foreground placeholder:text-muted-foreground"
                      value={reportText}
                      onChange={(e) => setReportText(e.target.value)}
                      data-testid="textarea-report-text"
                    />
                    <div className="flex gap-2">
                      <Button 
                        onClick={handleAnalyzeText}
                        disabled={analyzeReportMutation.isPending || !reportText.trim()}
                        className="flex-1 bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-slate-200 dark:text-slate-900"
                      >
                        {analyzeReportMutation.isPending ? (
                          <>
                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            Analyzing...
                          </>
                        ) : (
                          "Analyze Report"
                        )}
                      </Button>
                      <Button variant="outline" onClick={() => setReportText("")} disabled={!reportText}>
                        Clear
                      </Button>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          {/* Medical Disclaimer */}
          <MedicalDisclaimer />

          {/* Info Accordion */}
          <Card>
            <CardHeader>
              <CardTitle>Information</CardTitle>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible>
                <AccordionItem value="types">
                  <AccordionTrigger>What can this extract?</AccordionTrigger>
                  <AccordionContent className="space-y-2 text-sm">
                    <ul className="list-disc list-inside space-y-1">
                      <li>BI-RADS classification</li>
                      <li>Tumor size and location</li>
                      <li>Receptor status (ER, PR, HER2)</li>
                      <li>Grade and stage</li>
                      <li>Key pathology findings</li>
                      <li>Treatment recommendations</li>
                    </ul>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="examples">
                  <AccordionTrigger>Medical text examples</AccordionTrigger>
                  <AccordionContent className="space-y-2 text-sm">
                    <div className="space-y-3">
                      <div>
                        <p className="font-semibold mb-1">Pathology reports</p>
                        <p className="text-muted-foreground">Detailed histology findings with diagnosis</p>
                      </div>
                      <div>
                        <p className="font-semibold mb-1">Radiology reports</p>
                        <p className="text-muted-foreground">Imaging descriptions with BI-RADS scoring</p>
                      </div>
                      <div>
                        <p className="font-semibold mb-1">Clinical summaries</p>
                        <p className="text-muted-foreground">Overall assessment and recommendations</p>
                      </div>
                      <div>
                        <p className="font-semibold mb-1">Biopsy results</p>
                        <p className="text-muted-foreground">Sample analysis and conclusions</p>
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="privacy">
                  <AccordionTrigger>How is my report handled?</AccordionTrigger>
                  <AccordionContent className="space-y-2 text-sm flex gap-2">
                    <AlertCircle className="w-4 h-4 flex-shrink-0 text-primary mt-1" />
                    <div>
                      <ul className="list-disc list-inside space-y-1">
                        <li>Reports processed securely</li>
                        <li>No personal data stored</li>
                        <li>Encrypted transmission</li>
                        <li>Automatic deletion after analysis</li>
                      </ul>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
}
