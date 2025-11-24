import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import { ImageAnalysisResult, ReportAnalysisResult } from "@shared/schema";

/**
 * Generate PDF report from analysis results
 */
export async function generatePDF(
  result: ImageAnalysisResult | ReportAnalysisResult,
  includeImages: boolean = false
): Promise<Blob> {
  const pdf = new jsPDF();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const pageWidth = pdf.internal.pageSize.getWidth();
  let yPosition = 20;

  // Add header
  pdf.setFontSize(20);
  pdf.text("HealthScreen AI - Analysis Report", 20, yPosition);
  yPosition += 15;

  pdf.setFontSize(10);
  pdf.setTextColor(100);
  pdf.text(`Generated: ${new Date().toLocaleString()}`, 20, yPosition);
  pdf.text(`Report ID: ${result.id}`, 20, yPosition + 5);
  yPosition += 15;

  // Add disclaimer
  pdf.setTextColor(200, 0, 0);
  pdf.setFontSize(9);
  pdf.text("⚠️ MEDICAL DISCLAIMER", 20, yPosition);
  pdf.setTextColor(0);
  yPosition += 5;
  const disclaimerLines = pdf.splitTextToSize(
    "This analysis is for screening assistance only and is NOT a medical diagnosis. Professional medical evaluation is required.",
    170
  );
  pdf.setFontSize(8);
  pdf.text(disclaimerLines, 20, yPosition);
  yPosition += disclaimerLines.length * 4 + 10;

  // Add analysis details
  pdf.setFontSize(12);
  pdf.setTextColor(0);
  pdf.text("Analysis Summary", 20, yPosition);
  yPosition += 8;

  const details = {
    "Analysis Type": "type" in result ? "Report Analysis" : "Image Analysis",
    "Analysis ID": result.id,
    "Created At": new Date(result.createdAt).toLocaleDateString(),
  };

  if ("overallConfidence" in result) {
    details["Overall Confidence"] = `${result.overallConfidence}%`;
    details["Risk Level"] = result.overallRiskLevel;
    details["Total Abnormalities"] = String(result.totalAbnormalities);
  }

  pdf.setFontSize(10);
  Object.entries(details).forEach(([key, value]) => {
    if (yPosition > pageHeight - 40) {
      pdf.addPage();
      yPosition = 20;
    }
    pdf.text(`${key}: ${value}`, 20, yPosition);
    yPosition += 6;
  });

  // Convert PDF to blob
  const pdfBlob = pdf.output("blob");
  return pdfBlob;
}

/**
 * Generate PDF with embedded images
 */
export async function generatePDFWithImages(
  result: ImageAnalysisResult,
  imageDataUrl: string
): Promise<Blob> {
  const pdf = await generatePDF(result, false);
  
  // TODO: Add image embedding logic
  // This would involve converting images to canvas and embedding them in PDF

  return pdf;
}

/**
 * Download PDF file
 */
export function downloadPDF(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Generate ZIP file with multiple PDFs
 */
export async function generateZIP(
  results: (ImageAnalysisResult | ReportAnalysisResult)[]
): Promise<Blob> {
  // TODO: Implement ZIP generation
  // Requires jszip library integration
  throw new Error("ZIP generation not yet implemented");
}
