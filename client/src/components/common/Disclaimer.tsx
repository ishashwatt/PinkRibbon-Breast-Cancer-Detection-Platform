import { AlertCircle } from "lucide-react";

export function MedicalDisclaimer() {
  return (
    <div className="flex justify-center py-8">
      <div className="w-full max-w-2xl bg-gradient-to-br from-primary/5 to-accent/5 dark:from-primary/10 dark:to-accent/10 border border-primary/20 dark:border-primary/30 rounded-3xl p-6 backdrop-blur-sm">
        <div className="flex gap-3 items-start">
          <AlertCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="font-semibold text-primary mb-1">Medical Disclaimer</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              This AI tool provides screening assistance only. It is NOT a substitute for professional medical evaluation. 
              Always consult with qualified healthcare professionals for diagnosis and treatment decisions.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
