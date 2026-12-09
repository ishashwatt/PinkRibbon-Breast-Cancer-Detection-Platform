import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronDown, ChevronUp } from "lucide-react";
import { AnalysisPosition } from "@/types/analysis";

interface PositionCardProps {
  position: AnalysisPosition;
  onViewFull: () => void;
}

export function PositionCard({ position, onViewFull }: PositionCardProps) {
  const [expanded, setExpanded] = useState(false);

  const riskColors = {
    LOW: "🟢 LOW",
    MODERATE: "🟠 MODERATE",
    "MODERATE-HIGH": "🟡 MODERATE-HIGH",
    HIGH: "🔴 HIGH",
  };

  const riskBg = {
    LOW: "bg-green-50 dark:bg-green-950/30 border-green-200",
    MODERATE: "bg-orange-50 dark:bg-orange-950/30 border-orange-200",
    "MODERATE-HIGH": "bg-yellow-50 dark:bg-yellow-950/30 border-yellow-200",
    HIGH: "bg-red-50 dark:bg-red-950/30 border-red-200",
  };

  const riskBgClass = riskBg[position.riskLevel as keyof typeof riskBg];

  return (
    <Card className={`${riskBgClass} border dark:border-slate-800`}>
      <CardContent className="pt-6">
        <div className="grid md:grid-cols-3 gap-6">
          {/* Image */}
          <div className="md:col-span-1">
            <div className="bg-slate-300 dark:bg-slate-700 rounded-lg h-40 flex items-center justify-center mb-3">
              <p className="text-muted-foreground">Image</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="flex-1" onClick={onViewFull}>
                View Full
              </Button>
              <Button variant="outline" size="sm" className="flex-1" disabled>
                Hide
              </Button>
            </div>
          </div>

          {/* Info Box */}
          <div className="md:col-span-2">
            <div className="mb-4">
              <div className="flex items-center gap-2 mb-2">
                <h3 className="text-lg font-bold">Position {position.position}</h3>
                <span className="px-2 py-1 rounded text-sm font-medium bg-white dark:bg-slate-800">
                  {riskColors[position.riskLevel]}
                </span>
              </div>
              <p className="text-sm text-foreground font-medium">
                Location: {position.location}
              </p>
              <p className="text-sm text-muted-foreground">Type: {position.tumorType}</p>
              <p className="text-sm text-muted-foreground">
                Confidence: {position.confidence}%
              </p>
            </div>

            <div className="mb-4">
              <h4 className="text-sm font-semibold mb-2">📌 Quick Info:</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Size: {position.size}</li>
                <li>• Risk: {riskColors[position.riskLevel]}</li>
                <li>• Margins: {position.margins}</li>
                <li>• Shape: {position.shape}</li>
              </ul>
            </div>

            {/* Load More */}
            <button
              onClick={() => setExpanded(!expanded)}
              className="text-sm font-medium text-primary hover:underline flex items-center gap-2"
            >
              {expanded ? (
                <>
                  <ChevronUp className="w-4 h-4" />
                  Hide Details
                </>
              ) : (
                <>
                  <ChevronDown className="w-4 h-4" />
                  Load More Details
                </>
              )}
            </button>

            {/* Expanded Details */}
            {expanded && (
              <div className="mt-4 pt-4 border-t border-slate-300 dark:border-slate-700 space-y-3">
                <div>
                  <h5 className="font-semibold text-sm mb-2">Full Characteristics:</h5>
                  <ul className="text-sm text-foreground space-y-1 ml-4">
                    {position.characteristics.map((char, idx) => (
                      <li key={idx}>• {char}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h5 className="font-semibold text-sm mb-2">Clinical Significance:</h5>
                  <p className="text-sm text-foreground">{position.clinicalSignificance}</p>
                </div>
                <div>
                  <h5 className="font-semibold text-sm mb-2">Recommendation:</h5>
                  <p className="text-sm text-foreground">{position.recommendations}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
