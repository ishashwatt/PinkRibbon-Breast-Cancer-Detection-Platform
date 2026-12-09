import { useState } from "react";
import { useLocation } from "wouter";
import { useMutation } from "@tanstack/react-query";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { UploadZone } from "@/components/analysis/UploadZone";
import { MedicalDisclaimer } from "@/components/common/Disclaimer";
import { AlertCircle, Loader2 } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { useAuth } from "@/contexts/AuthContext";
import { addGuestSessionId } from "@/lib/guestSessions";

export default function ImageAnalysisPage() {
  const [, navigate] = useLocation();
  const { user } = useAuth();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const analyzeImageMutation = useMutation({
    mutationFn: async (file: File) => {
      const base64 = await new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onload = (e) => resolve(e.target?.result as string);
        reader.readAsDataURL(file);
      });
      const res = await apiRequest("POST", "/api/analyze-image", {
        filename: file.name,
        base64,
      });
      return res.json();
    },
    onSuccess: (data) => {
      if (!user && data?.id) {
        addGuestSessionId(data.id);
      }
      navigate(`/results/${data.id}`);
    },
  });

  const handleFileSelect = (file: File) => {
    setSelectedFile(file);
  };

  const handleAnalyze = () => {
    if (selectedFile) {
      analyzeImageMutation.mutate(selectedFile);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-1 py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">Analyze Medical Image</h1>
            <p className="text-lg text-muted-foreground">
              Upload mammograms, X-rays, or histology scans for AI screening assistance.
            </p>
          </div>

          {/* Upload Zone */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Upload Image</CardTitle>
              <CardDescription>
                Supported formats: JPG, PNG, DICOM, TIFF (Max 50 MB)
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <UploadZone onFileSelect={handleFileSelect} />
              {selectedFile && (
                <div className="p-4 bg-slate-100 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
                  <p className="text-sm font-medium mb-2">Selected: {selectedFile.name}</p>
                  <Button 
                    onClick={handleAnalyze}
                    disabled={analyzeImageMutation.isPending}
                    className="w-full bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-slate-200 dark:text-slate-900"
                  >
                    {analyzeImageMutation.isPending ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Analyzing...
                      </>
                    ) : (
                      "Analyze Image"
                    )}
                  </Button>
                </div>
              )}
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
                <AccordionItem value="formats">
                  <AccordionTrigger>What images can I upload?</AccordionTrigger>
                  <AccordionContent className="space-y-2">
                    <ul className="list-disc list-inside space-y-1 text-sm">
                      <li>Mammograms (standard medical imaging)</li>
                      <li>Ultrasound images</li>
                      <li>MRI scans</li>
                      <li>Histology slides (microscopy)</li>
                      <li>Any breast tissue imaging</li>
                    </ul>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="tips">
                  <AccordionTrigger>Tips for best results</AccordionTrigger>
                  <AccordionContent className="space-y-2 text-sm">
                    <div className="flex gap-2">
                      <AlertCircle className="w-4 h-4 flex-shrink-0 text-primary mt-1" />
                      <div>
                        <p className="font-semibold mb-2">Optimize your image upload:</p>
                        <ul className="list-disc list-inside space-y-1">
                          <li>Image quality affects accuracy</li>
                          <li>Use clear images without artifacts</li>
                          <li>Original medical images preferred</li>
                          <li>High resolution recommended</li>
                        </ul>
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="process">
                  <AccordionTrigger>How is my image processed?</AccordionTrigger>
                  <AccordionContent className="space-y-2 text-sm">
                    <ol className="list-decimal list-inside space-y-2">
                      <li>Image uploaded to secure server</li>
                      <li>Preprocessing: Noise reduction, contrast enhancement</li>
                      <li>Segmentation: AI identifies area of interest</li>
                      <li>Classification: Benign vs malignant assessment</li>
                      <li>Results generated with confidence scores</li>
                      <li>Image deleted after analysis</li>
                    </ol>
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
