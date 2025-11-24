import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { FileText, Upload, AlertCircle } from "lucide-react";

export default function ReportAnalysisPage() {
  const [activeTab, setActiveTab] = useState("file");
  const [reportText, setReportText] = useState("");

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
                <TabsContent value="file" className="mt-6">
                  <div className="border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-lg p-12 text-center hover-elevate transition-colors">
                    <div className="space-y-4">
                      <FileText className="w-16 h-16 mx-auto text-muted-foreground" />
                      <div>
                        <p className="font-semibold mb-2">Drag file here or click to browse</p>
                        <p className="text-sm text-muted-foreground mb-4">
                          Supported: PDF, JPG, PNG (Max 50 MB)
                        </p>
                      </div>
                      <Button disabled>
                        <Upload className="w-4 h-4 mr-2" />
                        Select File (Coming Soon)
                      </Button>
                    </div>
                  </div>
                </TabsContent>

                {/* Text Tab */}
                <TabsContent value="text" className="mt-6">
                  <div className="space-y-4">
                    <Textarea
                      placeholder="Paste your medical report text here... Example:

BI-RADS 4A
Grade: Moderate
Size: 12mm
Estrogen Receptor: Positive
Progesterone Receptor: Positive
HER2: Negative"
                      className="min-h-80 font-mono text-sm"
                      value={reportText}
                      onChange={(e) => setReportText(e.target.value)}
                    />
                    <div className="flex justify-between items-center">
                      <p className="text-xs text-muted-foreground">
                        {reportText.length} characters
                      </p>
                      <Button disabled>
                        Analyze (Coming Soon)
                      </Button>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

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
