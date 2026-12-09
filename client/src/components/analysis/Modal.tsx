import { X, ZoomIn, ZoomOut, RotateCcw, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnalysisPosition } from "@/types/analysis";

interface ModalProps {
  position: AnalysisPosition;
  isOpen: boolean;
  onClose: () => void;
}

export function PositionDetailModal({ position, isOpen, onClose }: ModalProps) {
  if (!isOpen) return null;

  return (
    <>
      {/* Blur Background */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="bg-white dark:bg-slate-900 rounded-lg shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-auto">
          {/* Header */}
          <div className="sticky top-0 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 p-4 flex items-center justify-between">
            <h2 className="text-xl font-bold">Position {position.position} - Detailed View</h2>
            <button
              onClick={onClose}
              className="p-2 hover-elevate rounded-md"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Content */}
          <div className="p-6 space-y-6">
            {/* Image */}
            <div>
              <div className="bg-slate-300 dark:bg-slate-700 rounded-lg h-96 flex items-center justify-center mb-4">
                <p className="text-muted-foreground">[Detailed Position Image]</p>
              </div>

              {/* Image Controls */}
              <div className="flex gap-2">
                <Button size="sm" variant="outline" disabled>
                  <ZoomIn className="w-4 h-4" />
                </Button>
                <Button size="sm" variant="outline" disabled>
                  <ZoomOut className="w-4 h-4" />
                </Button>
                <Button size="sm" variant="outline" disabled>
                  <RotateCcw className="w-4 h-4" />
                </Button>
                <Button size="sm" variant="outline" disabled className="ml-auto">
                  <Download className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Position Info */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-muted-foreground">Location</p>
                <p className="font-semibold">{position.location}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Tumor Type</p>
                <p className="font-semibold">{position.tumorType}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Size</p>
                <p className="font-semibold">{position.size}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Confidence</p>
                <p className="font-semibold">{position.confidence}%</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Risk Level</p>
                <p className="font-semibold">{position.riskLevel}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Margins</p>
                <p className="font-semibold">{position.margins}</p>
              </div>
            </div>

            {/* Characteristics */}
            <div>
              <h3 className="font-semibold mb-3">Full Characteristics:</h3>
              <div className="space-y-2">
                {position.characteristics.map((char, idx) => (
                  <div key={idx} className="flex gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0 mt-1.5" />
                    <p className="text-sm">{char}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Clinical Significance */}
            <div>
              <h3 className="font-semibold mb-3">Clinical Significance:</h3>
              <p className="text-sm text-foreground leading-relaxed">
                {position.clinicalSignificance}
              </p>
            </div>

            {/* Recommendations */}
            <div>
              <h3 className="font-semibold mb-3">Recommendations:</h3>
              <p className="text-sm text-foreground leading-relaxed">
                {position.recommendations}
              </p>
            </div>

            {/* Close Button */}
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
              <Button onClick={onClose} className="w-full">
                Close Modal
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
