"""PDF report generator using ReportLab."""

import io
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm
from reportlab.platypus import Paragraph, SimpleDocTemplate, Spacer

from medical_data import MEDICAL_DISCLAIMER
from schemas import ImageAnalysisResult, ReportAnalysisResult


def generate_analysis_pdf(
    analysis: ImageAnalysisResult | ReportAnalysisResult,
    analysis_type: str,
) -> bytes:
    buffer = io.BytesIO()
    doc = SimpleDocTemplate(
        buffer,
        pagesize=A4,
        leftMargin=20 * mm,
        rightMargin=20 * mm,
        topMargin=20 * mm,
        bottomMargin=20 * mm,
    )
    styles = getSampleStyleSheet()
    title_style = ParagraphStyle("TitleCustom", parent=styles["Title"], fontSize=18, spaceAfter=8)
    h2_style = ParagraphStyle("H2Custom", parent=styles["Heading2"], fontSize=13, spaceBefore=10, spaceAfter=4)
    body_style = styles["BodyText"]

    story = [
        Paragraph("PinkRibbon - Breast Cancer Screening Analysis Report", title_style),
        Paragraph(
            f"<b>Analysis Type:</b> {'Medical Image' if analysis_type == 'IMAGE' else 'Pathology Report'}",
            body_style,
        ),
        Paragraph(
            f"<b>Date:</b> {analysis.createdAt.strftime('%B %d, %Y %H:%M UTC')}",
            body_style,
        ),
        Spacer(1, 8),
        Paragraph(f"<b>Disclaimer:</b> {MEDICAL_DISCLAIMER}", body_style),
        Spacer(1, 10),
    ]

    if isinstance(analysis, ImageAnalysisResult):
        story.append(Paragraph("Summary", h2_style))
        story.append(Paragraph(f"<b>Risk Level:</b> {analysis.overallRiskLevel}", body_style))
        story.append(Paragraph(f"<b>Overall Confidence:</b> {analysis.overallConfidence:.0f}%", body_style))
        story.append(Paragraph(f"<b>Image Quality:</b> {analysis.imageQuality}", body_style))
        story.append(Paragraph(f"<b>Executive Summary:</b> {analysis.executiveSummary}", body_style))

        if analysis.keyObservations:
            story.append(Paragraph("Key Observations", h2_style))
            for obs in analysis.keyObservations:
                story.append(Paragraph(f"• {obs}", body_style))

        if analysis.positions:
            story.append(Paragraph("Detected Regions", h2_style))
            for pos in analysis.positions:
                story.append(
                    Paragraph(
                        f"<b>Position {pos.position} ({pos.location}):</b> {pos.tumorType} — "
                        f"Risk: {pos.riskLevel}, Confidence: {pos.confidence:.0f}%, Size: {pos.size}",
                        body_style,
                    )
                )
                story.append(Paragraph(f"Recommendations: {pos.recommendations}", body_style))
                story.append(Spacer(1, 4))
    else:
        story.append(Paragraph("Pathology Summary", h2_style))
        story.append(Paragraph(f"<b>BI-RADS Score:</b> {analysis.biRadsScore}", body_style))
        story.append(Paragraph(f"<b>Tumor Type:</b> {analysis.tumorType}", body_style))
        story.append(Paragraph(f"<b>Size:</b> {analysis.size}", body_style))
        if analysis.grade:
            story.append(Paragraph(f"<b>Grade:</b> {analysis.grade}", body_style))
        if analysis.receptorStatus:
            rs = analysis.receptorStatus
            story.append(
                Paragraph(
                    f"<b>Receptor Status:</b> ER: {rs.er or 'N/A'}, PR: {rs.pr or 'N/A'}, HER2: {rs.her2 or 'N/A'}",
                    body_style,
                )
            )
        story.append(Paragraph("Simplified Explanation", h2_style))
        story.append(Paragraph(analysis.simplifiedExplanation, body_style))
        story.append(Paragraph("Diagnosis Details", h2_style))
        story.append(Paragraph(analysis.diagnosisDetails, body_style))

    doc.build(story)
    return buffer.getvalue()
