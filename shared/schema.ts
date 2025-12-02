import { z } from "zod";

export const analysisPositionSchema = z.object({
  id: z.string(),
  position: z.number().min(1).max(4),
  location: z.string(),
  tumorType: z.string(),
  confidence: z.number().min(0).max(100),
  riskLevel: z.enum(["LOW", "MODERATE", "MODERATE-HIGH", "HIGH"]),
  size: z.string(),
  area: z.number(),
  characteristics: z.array(z.string()),
  margins: z.string(),
  shape: z.string(),
  density: z.string(),
  calcifications: z.string(),
  clinicalSignificance: z.string(),
  recommendations: z.string(),
});

export const imageAnalysisResultSchema = z.object({
  id: z.string(),
  uploadedImageUrl: z.string(),
  isMedicalImage: z.boolean(),
  medicalImageConfidence: z.number().min(0).max(100),
  overallConfidence: z.number().min(0).max(100),
  overallRiskLevel: z.enum(["LOW", "MODERATE", "MODERATE-HIGH", "HIGH"]),
  totalAbnormalities: z.number(),
  totalAreaCoverage: z.number(),
  positions: z.array(analysisPositionSchema),
  analysisTime: z.number(),
  imageQuality: z.enum(["LOW", "MEDIUM", "HIGH"]),
  methodology: z.string(),
  executiveSummary: z.string(),
  keyObservations: z.array(z.string()),
  disclaimer: z.string(),
  createdAt: z.date(),
});

export const reportAnalysisResultSchema = z.object({
  id: z.string(),
  originalReportUrl: z.string().optional(),
  isMedicalReport: z.boolean(),
  medicalReportConfidence: z.number().min(0).max(100),
  extractedText: z.string(),
  biRadsScore: z.string(),
  tumorType: z.string(),
  size: z.string(),
  grade: z.string().optional(),
  receptorStatus: z.object({
    er: z.string().optional(),
    pr: z.string().optional(),
    her2: z.string().optional(),
  }).optional(),
  simplifiedExplanation: z.string(),
  diagnosisDetails: z.string(),
  additionalFindings: z.array(z.string()),
  createdAt: z.date(),
});

export const analysisSessionSchema = z.object({
  id: z.string(),
  type: z.enum(["IMAGE", "REPORT"]),
  uploadedFile: z.string(),
  uploadedAt: z.date(),
  analysisResult: z.union([imageAnalysisResultSchema, reportAnalysisResultSchema]),
});

export type AnalysisPosition = z.infer<typeof analysisPositionSchema>;
export type ImageAnalysisResult = z.infer<typeof imageAnalysisResultSchema>;
export type ReportAnalysisResult = z.infer<typeof reportAnalysisResultSchema>;
export type AnalysisSession = z.infer<typeof analysisSessionSchema>;
