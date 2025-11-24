import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Upload, AlertCircle } from "lucide-react";

export default function ImageAnalysisPage() {
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    const files = e.dataTransfer.files;
    if (files && files[0]) {
      setSelectedFile(files[0]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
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
            <CardContent>
              <div
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                className={`border-2 border-dashed rounded-lg p-12 text-center transition-colors ${
                  dragActive
                    ? "border-primary bg-primary/5"
                    : "border-slate-300 dark:border-slate-700"
                }`}
              >
                {selectedFile ? (
                  <div className="space-y-4">
                    <div className="text-5xl">📄</div>
                    <div>
                      <p className="font-semibold">{selectedFile.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>
                    <div className="flex gap-2 justify-center">
                      <Button
                        onClick={() => setSelectedFile(null)}
                        variant="outline"
                        size="sm"
                      >
                        Clear
                      </Button>
                      <Button size="sm" disabled>
                        Analyze (Coming Soon)
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="text-5xl">
                      <Upload className="w-16 h-16 mx-auto text-muted-foreground" />
                    </div>
                    <div>
                      <p className="font-semibold mb-2">Drag files here or click to browse</p>
                      <p className="text-sm text-muted-foreground mb-4">
                        Upload medical images for analysis
                      </p>
                    </div>
                    <label className="inline-block">
                      <input
                        type="file"
                        accept=".jpg,.jpeg,.png,.dcm,.tiff"
                        onChange={handleFileSelect}
                        className="hidden"
                      />
                      <Button as="span" className="cursor-pointer">
                        Select File
                      </Button>
                    </label>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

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
