// Real PDF export functionality using pdfkit
// @ts-expect-error pdfkit types not available
import PDFDocument from "pdfkit";
import type { ImageAnalysisResult, ReportAnalysisResult } from "@shared/schema";

export function generateAnalysisPDF(
  analysis: ImageAnalysisResult | ReportAnalysisResult,
  type: "IMAGE" | "REPORT"
): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    try {
      const doc = new PDFDocument({
        size: "A4",
        margin: 40,
      });

      const chunks: Buffer[] = [];

      doc.on("data", (chunk: Buffer) => {
        chunks.push(chunk);
      });

      doc.on("end", () => {
        resolve(Buffer.concat(chunks));
      });

      doc.on("error", (err: any) => {
        reject(err);
      });

  // Header
  doc
    .fontSize(24)
    .font("Helvetica-Bold")
    .text("Breast Cancer Detection Analysis Report", { align: "center" });

  doc
    .fontSize(10)
    .font("Helvetica")
    .text(`Analysis Type: ${type === "IMAGE" ? "Medical Image" : "Pathology Report"}`, {
      align: "center",
    });

  doc.text(
    `Date: ${analysis.createdAt.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })}`,
    { align: "center" }
  );

  doc.moveDown(2);

  // Disclaimer
  doc
    .fontSize(9)
    .font("Helvetica-Bold")
    .text("IMPORTANT MEDICAL DISCLAIMER", { align: "center" })
    .font("Helvetica")
    .fontSize(8)
    .text(
      "This analysis is for screening assistance only and NOT a medical diagnosis. Professional radiologist/doctor evaluation is mandatory. This report must be confirmed by qualified healthcare professionals.",
      {
        align: "left",
        lineGap: 4,
      }
    );

  doc.moveTo(50, doc.y + 10).lineTo(550, doc.y + 10).stroke();
  doc.moveDown(1);

  if (type === "IMAGE") {
    const imageResult = analysis as ImageAnalysisResult;

    // Medical Content Validation
    if (!imageResult.isMedicalImage) {
      doc.fontSize(11).font("Helvetica-Bold").fillColor("red").text("⚠️  WARNING: This image may not be a medical image (Confidence: " + imageResult.medicalImageConfidence + "%)");
      doc.fillColor("black").moveDown(1);
    }

    // Executive Summary
    doc.fontSize(14).font("Helvetica-Bold").text("Executive Summary");
    doc.fontSize(10).font("Helvetica").text(imageResult.executiveSummary, {
      align: "justify",
      lineGap: 4,
    });
    doc.moveDown(1);

    // Key Facts
    doc.fontSize(12).font("Helvetica-Bold").text("Key Findings");
    doc.fontSize(10).font("Helvetica");

    doc.text(`Overall Risk Level: ${imageResult.overallRiskLevel}`);
    doc.text(`Confidence Score: ${imageResult.overallConfidence}%`);
    doc.text(`Image Quality: ${imageResult.imageQuality}`);
    doc.text(`Total Abnormalities: ${imageResult.totalAbnormalities}`);
    doc.text(`Total Area Coverage: ${imageResult.totalAreaCoverage} mm²`);
    doc.text(`Analysis Time: ${(imageResult.analysisTime / 1000).toFixed(1)}s`);

    doc.moveDown(1);

    // Position Details
    doc.fontSize(12).font("Helvetica-Bold").text("Position-by-Position Analysis");

    imageResult.positions.forEach((position) => {
      doc.fontSize(10).font("Helvetica-Bold").text(`Position ${position.position}: ${position.location}`);

      doc
        .fontSize(9)
        .font("Helvetica")
        .text(`Risk Level: ${position.riskLevel} (${position.confidence}% confidence)`)
        .text(`Tumor Type: ${position.tumorType}`)
        .text(`Size: ${position.size}`)
        .text(`Characteristics: ${position.characteristics.join(", ")}`)
        .text(`Clinical Significance: ${position.clinicalSignificance}`)
        .text(`Recommendations: ${position.recommendations}`, {
          lineGap: 4,
        });

      doc.moveDown(0.5);
    });

    // Methodology
    doc.fontSize(12).font("Helvetica-Bold").text("Methodology");
    doc.fontSize(9).font("Helvetica").text(imageResult.methodology, {
      align: "justify",
      lineGap: 4,
    });
  } else {
    const reportResult = analysis as ReportAnalysisResult;

    // Medical Content Validation
    if (!reportResult.isMedicalReport) {
      doc.fontSize(11).font("Helvetica-Bold").fillColor("red").text("⚠️  WARNING: This report may not be a medical report (Confidence: " + reportResult.medicalReportConfidence + "%)");
      doc.fillColor("black").moveDown(1);
    }

    // Report Analysis
    doc.fontSize(12).font("Helvetica-Bold").text("Report Analysis Results");

    doc.fontSize(10).font("Helvetica");
    doc.text(`BI-RADS Classification: ${reportResult.biRadsScore}`);
    doc.text(`Tumor Type: ${reportResult.tumorType}`);
    doc.text(`Size: ${reportResult.size}`);
    if (reportResult.grade) doc.text(`Grade: ${reportResult.grade}`);

    if (reportResult.receptorStatus) {
      doc.text("Receptor Status:");
      if (reportResult.receptorStatus.er)
        doc.text(`  • Estrogen Receptor (ER): ${reportResult.receptorStatus.er}`, { indent: 20 });
      if (reportResult.receptorStatus.pr)
        doc.text(`  • Progesterone Receptor (PR): ${reportResult.receptorStatus.pr}`, { indent: 20 });
      if (reportResult.receptorStatus.her2)
        doc.text(`  • HER2: ${reportResult.receptorStatus.her2}`, { indent: 20 });
    }

    doc.moveDown(1);

    // Simplified Explanation
    doc.fontSize(12).font("Helvetica-Bold").text("What This Means");
    doc.fontSize(10).font("Helvetica").text(reportResult.simplifiedExplanation, {
      align: "justify",
      lineGap: 4,
    });

    doc.moveDown(1);

    // Additional Findings
    if (reportResult.additionalFindings.length > 0) {
      doc.fontSize(12).font("Helvetica-Bold").text("Additional Findings");
      reportResult.additionalFindings.forEach((finding) => {
        doc.fontSize(10).font("Helvetica").text(`• ${finding}`);
      });
      doc.moveDown(1);
    }

    // Diagnosis Details
    doc.fontSize(12).font("Helvetica-Bold").text("Next Steps");
    doc.fontSize(10).font("Helvetica").text(reportResult.diagnosisDetails, {
      align: "justify",
      lineGap: 4,
    });
  }

      // Footer
      doc.moveDown(2);
      doc.fontSize(8).font("Helvetica").text(
        "Generated by HealthScreen AI - Free, Confidential Breast Cancer Detection Platform",
        {
          align: "center",
        }
      );

      doc.end();
    } catch (error) {
      reject(error);
    }
  });
}
