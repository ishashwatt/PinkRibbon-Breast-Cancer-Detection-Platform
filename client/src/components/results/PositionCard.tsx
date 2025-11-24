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
          <div>
            <CardTitle className="text-lg">
              Position {position.position}: {position.location}
            </CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
              Risk Level: <span className="font-semibold text-destructive">{position.riskLevel}</span>
              {" • "}
              Confidence: <span className="font-semibold">{position.confidence}%</span>
            </p>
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
          {/* Main Image Placeholder */}
          <div className="bg-slate-100 dark:bg-slate-800 rounded-lg h-48 flex items-center justify-center">
            <p className="text-muted-foreground text-sm">[Position Image - Mammogram/Scan]</p>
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
            <p className="text-sm text-muted-foreground mb-2">Characteristics</p>
            <div className="flex flex-wrap gap-2">
              {position.characteristics.map((char: string, idx: number) => (
                <span key={idx} className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full">
                  {char}
                </span>
              ))}
            </div>
          </div>

          {/* Clinical Significance */}
          <div>
            <p className="text-sm text-muted-foreground mb-2">Clinical Significance</p>
            <p className="text-sm leading-relaxed">{position.clinicalSignificance}</p>
          </div>

          {/* Recommendations */}
          <div className="bg-accent/10 p-4 rounded-lg border border-accent/20">
            <p className="text-sm font-semibold text-accent mb-2">Recommendations</p>
            <p className="text-sm text-muted-foreground">{position.recommendations}</p>
          </div>
        </CardContent>
      )}
    </Card>
  );
}
