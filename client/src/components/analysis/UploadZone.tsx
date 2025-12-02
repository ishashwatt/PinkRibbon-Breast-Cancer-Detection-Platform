import { useState, useRef } from "react";
import { Upload, File } from "lucide-react";
import { Button } from "@/components/ui/button";

interface UploadZoneProps {
  onFileSelect: (file: File) => void;
  acceptedFormats?: string;
  maxSize?: number;
}

export function UploadZone({
  onFileSelect,
  acceptedFormats = ".jpg,.jpeg,.png,.dcm,.tiff,.pdf",
  maxSize = 50 * 1024 * 1024,
}: UploadZoneProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [error, setError] = useState<string>("");

  const validateFile = (file: File): boolean => {
    setError("");

    if (file.size > maxSize) {
      setError(`File size must be less than ${maxSize / 1024 / 1024}MB`);
      return false;
    }

    const extension = "." + file.name.split(".").pop()?.toLowerCase();
    if (!acceptedFormats.includes(extension)) {
      setError("File type not supported");
      return false;
    }

    return true;
  };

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
      if (validateFile(files[0])) {
        setSelectedFile(files[0]);
        onFileSelect(files[0]);
      }
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      if (validateFile(e.target.files[0])) {
        setSelectedFile(e.target.files[0]);
        onFileSelect(e.target.files[0]);
      }
    }
  };

  return (
    <div>
      <div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        className={`border rounded-lg p-6 text-center transition-colors ${
          dragActive
            ? "border-primary bg-primary/5"
            : "border-slate-300 dark:border-slate-700"
        }`}
      >
        {selectedFile ? (
          <div className="space-y-4">
            <div className="text-5xl">
              <File className="w-16 h-16 mx-auto text-muted-foreground" />
            </div>
            <div>
              <p className="font-semibold">{selectedFile.name}</p>
              <p className="text-sm text-muted-foreground">
                {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
              </p>
            </div>
            <div className="flex gap-2 justify-center">
              <Button
                onClick={() => {
                  setSelectedFile(null);
                  setError("");
                  onFileSelect(null as any);
                }}
                variant="outline"
                size="sm"
              >
                Clear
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
                Supported: {acceptedFormats.replace(/\./g, "").toUpperCase()}
              </p>
            </div>
            <>
              <input
                ref={fileInputRef}
                type="file"
                accept={acceptedFormats}
                onChange={handleFileSelect}
                className="hidden"
                data-testid="input-file-select"
              />
              <Button 
                type="button" 
                onClick={() => fileInputRef.current?.click()}
                data-testid="button-select-file"
                className="bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-slate-200 dark:text-slate-900"
              >
                Select File
              </Button>
            </>
          </div>
        )}
      </div>

      {error && (
        <div className="mt-4 p-3 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/50 rounded text-sm text-red-800 dark:text-red-200">
          {error}
        </div>
      )}
    </div>
  );
}
