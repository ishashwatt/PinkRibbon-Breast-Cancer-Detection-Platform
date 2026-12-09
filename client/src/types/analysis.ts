export type RiskLevel = "LOW" | "MODERATE" | "MODERATE-HIGH" | "HIGH";
export type ImageQuality = "LOW" | "MEDIUM" | "HIGH";

export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface AnalysisPosition {
  id: string;
  position: number;
  location: string;
  tumorType: string;
  confidence: number;
  riskLevel: RiskLevel;
  size: string;
  area: number;
  characteristics: string[];
  margins: string;
  shape: string;
  density: string;
  calcifications: string;
  clinicalSignificance: string;
  recommendations: string;
}

export interface ImageAnalysisResult {
  id: string;
  uploadedImageUrl: string;
  heatmapDataUrl?: string | null;
  isMedicalImage: boolean;
  medicalImageConfidence: number;
  overallConfidence: number;
  overallRiskLevel: RiskLevel;
  totalAbnormalities: number;
  totalAreaCoverage: number;
  positions: AnalysisPosition[];
  analysisTime: number;
  imageQuality: ImageQuality;
  methodology: string;
  executiveSummary: string;
  keyObservations: string[];
  disclaimer: string;
  createdAt: string;
}

export interface ReceptorStatus {
  er?: string | null;
  pr?: string | null;
  her2?: string | null;
}

export interface ReportAnalysisResult {
  id: string;
  originalReportUrl?: string | null;
  isMedicalReport: boolean;
  medicalReportConfidence: number;
  extractedText: string;
  biRadsScore: string;
  tumorType: string;
  size: string;
  grade?: string | null;
  receptorStatus?: ReceptorStatus | null;
  simplifiedExplanation: string;
  diagnosisDetails: string;
  additionalFindings: string[];
  createdAt: string;
}

export interface AnalysisSession {
  id: string;
  userId?: string | null;
  type: "IMAGE" | "REPORT";
  uploadedFile: string;
  uploadedAt: string;
  analysisResult: ImageAnalysisResult | ReportAnalysisResult;
}
