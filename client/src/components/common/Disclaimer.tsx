import { AlertCircle } from "lucide-react";

export function MedicalDisclaimer() {
  return (
    <div className="p-4 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/50 rounded-lg">
      <div className="flex gap-3">
        <AlertCircle className="w-5 h-5 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
        <div>
          <h4 className="font-semibold text-amber-900 dark:text-amber-200 mb-2">
            ⚠️ Medical Disclaimer
          </h4>
          <p className="text-sm text-amber-800 dark:text-amber-300">
            This AI tool provides screening assistance only. It is NOT a substitute for professional medical evaluation. 
            Always consult with qualified healthcare professionals for diagnosis and treatment decisions.
          </p>
        </div>
      </div>
    </div>
  );
}
