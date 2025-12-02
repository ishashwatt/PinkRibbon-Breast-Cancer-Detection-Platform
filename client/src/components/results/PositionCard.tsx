import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChevronDown, ChevronUp } from "lucide-react";

interface PositionCardProps {
  position: any;
  expanded: boolean;
  onToggle: () => void;
}

export function PositionCard({ position, expanded, onToggle }: PositionCardProps) {
  return (
    <Card className="cursor-pointer hover-elevate" onClick={onToggle} data-testid={`card-position-${position.id}`}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <CardTitle className="text-xl font-bold mb-2">
              Position {position.position}
            </CardTitle>
            <p className="text-sm text-muted-foreground mb-1">{position.location}</p>
            <div className="flex gap-4 flex-wrap">
              <span className="text-sm">
                Risk Level: <span className="font-bold text-foreground">{position.riskLevel}</span>
              </span>
              <span className="text-sm">
                Confidence: <span className="font-bold text-foreground">{position.confidence}%</span>
              </span>
            </div>
          </div>
          {expanded ? (
            <ChevronUp className="w-5 h-5 text-muted-foreground" />
          ) : (
            <ChevronDown className="w-5 h-5 text-muted-foreground" />
          )}
        </div>
      </CardHeader>

      {expanded && (
        <CardContent className="space-y-4">
          {/* Main Image Placeholder - Will display actual marked image */}
          <div className="bg-slate-100 dark:bg-slate-800 rounded-lg h-64 flex items-center justify-center border border-dashed border-slate-400 dark:border-slate-600">
            <div className="text-center">
              <p className="text-muted-foreground text-sm mb-2">[Position {position.position} Image - Showing marked location]</p>
              <p className="text-xs text-slate-500">Size: {position.size} • Type: {position.tumorType}</p>
            </div>
          </div>

          {/* Tumor Details */}
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Tumor Type</p>
              <p className="font-semibold">{position.tumorType}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Size</p>
              <p className="font-semibold">{position.size}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Margins</p>
              <p className="font-semibold">{position.margins}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Shape</p>
              <p className="font-semibold">{position.shape}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Density</p>
              <p className="font-semibold">{position.density}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Calcifications</p>
              <p className="font-semibold">{position.calcifications}</p>
            </div>
          </div>

          {/* Characteristics */}
          <div>
            <p className="text-sm font-semibold text-foreground mb-2">What was detected:</p>
            <div className="flex flex-wrap gap-2">
              {position.characteristics && position.characteristics.map((char: string, idx: number) => (
                <span key={idx} className="px-3 py-1 bg-slate-100 dark:bg-slate-900 text-foreground text-sm rounded-md border border-slate-300 dark:border-slate-700">
                  {char}
                </span>
              ))}
            </div>
          </div>

          {/* Clinical Significance */}
          <div>
            <p className="text-sm font-semibold text-foreground mb-2">Why This Matters</p>
            <p className="text-sm leading-relaxed text-foreground mb-3">{position.clinicalSignificance}</p>
            <p className="text-sm text-muted-foreground">This finding has been identified by AI analysis. Your radiologist will confirm whether this needs further attention or follow-up imaging.</p>
          </div>

          {/* Recommendations */}
          <div className="bg-slate-100 dark:bg-slate-900 p-4 rounded-lg border border-slate-300 dark:border-slate-700">
            <p className="text-sm font-semibold text-foreground mb-2">Next Steps</p>
            <p className="text-sm text-foreground">{position.recommendations || "Discuss with a qualified radiologist or breast health specialist who can evaluate this finding in detail."}</p>
          </div>
        </CardContent>
      )}
    </Card>
  );
}
