"""Python AI analysis engine using OpenRouter with multi-model fallback and medical rules."""

import json
import os
import re
import time
import uuid
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

from dotenv import load_dotenv
from openai import OpenAI

from image_processor import preprocess_medical_image
from medical_data import BIRADS_CLASSIFICATION, MEDICAL_DISCLAIMER
from ml_analyzer import generate_scan_heatmap
from report_parser import extract_report_text

# Load .env from project root
ROOT_DIR = Path(__file__).resolve().parent.parent
load_dotenv(ROOT_DIR / ".env")

VISION_MODELS = [
    "google/gemma-4-31b-it:free",
    "google/gemma-4-26b-a4b-it:free",
    "nvidia/nemotron-3.5-super-vl:free",
    "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free",
]

TEXT_MODELS = [
    "google/gemma-4-31b-it:free",
    "google/gemma-4-26b-a4b-it:free",
    "nvidia/nemotron-3.5-lightning:free",
    "nvidia/nemotron-3-ultra-550b-a55b:free",
]


def _get_client() -> OpenAI | None:
    api_key = os.getenv("OPENROUTER_API_KEY", "").strip()
    if not api_key:
        return None
    return OpenAI(
        api_key=api_key,
        base_url="https://openrouter.ai/api/v1",
        default_headers={
            "HTTP-Referer": "https://pinkribbon.app",
            "X-Title": "Pink Ribbon Medical Analyzer (Python)",
        },
    )


def _parse_json(text: str) -> dict[str, Any]:
    cleaned = re.sub(r"^```json\s*", "", text.strip(), flags=re.IGNORECASE)
    cleaned = re.sub(r"^```\s*", "", cleaned)
    cleaned = re.sub(r"```\s*$", "", cleaned).strip()
    try:
        return json.loads(cleaned)
    except json.JSONDecodeError:
        match = re.search(r"\{[\s\S]*\}", cleaned)
        if match:
            return json.loads(match.group(0))
        raise


def _call_vision_model(client: OpenAI, prompt: str, png_b64: str, mime_type: str) -> str:
    last_err: Exception | None = None
    for model in VISION_MODELS:
        try:
            print(f"[AI] Trying vision model: {model}")
            resp = client.chat.completions.create(
                model=model,
                max_tokens=2048,
                messages=[
                    {
                        "role": "user",
                        "content": [
                            {"type": "text", "text": prompt},
                            {
                                "type": "image_url",
                                "image_url": {"url": f"data:{mime_type};base64,{png_b64}"},
                            },
                        ],
                    }
                ],
            )
            content = resp.choices[0].message.content
            if content:
                print(f"[AI] Success with vision model: {model}")
                return content
        except Exception as exc:
            last_err = exc
            print(f"[AI] Vision model {model} failed: {exc}")
    raise RuntimeError(f"All vision models failed: {last_err}")


def _call_text_model(client: OpenAI, prompt: str) -> str:
    last_err: Exception | None = None
    for model in TEXT_MODELS:
        try:
            print(f"[AI] Trying text model: {model}")
            resp = client.chat.completions.create(
                model=model,
                max_tokens=2048,
                messages=[{"role": "user", "content": prompt}],
            )
            content = resp.choices[0].message.content
            if content:
                print(f"[AI] Success with text model: {model}")
                return content
        except Exception as exc:
            last_err = exc
            print(f"[AI] Text model {model} failed: {exc}")
    raise RuntimeError(f"All text models failed: {last_err}")


def analyze_image(filename: str, base64_data: str) -> dict[str, Any]:
    start = time.perf_counter()
    try:
        client = _get_client()
        if client is None:
            raise RuntimeError("OPENROUTER_API_KEY is missing in .env")

        processed = preprocess_medical_image(filename, base64_data)
        cv_features = generate_scan_heatmap(processed.png_base64)

        prompt = """You are a breast cancer screening AI. Analyze this medical image ONLY if it appears to be a mammogram, breast ultrasound, breast MRI, or breast histology slide.

If this is a breast medical image, provide analysis in this EXACT JSON format:
{
  "isMedical": true,
  "positions": [
    {
      "position": 1,
      "location": "Upper outer quadrant",
      "tumorType": "Invasive Ductal Carcinoma",
      "confidence": 85,
      "riskLevel": "HIGH",
      "size": "12 mm",
      "area": 12,
      "characteristics": ["Spiculated margins", "Irregular shape"],
      "margins": "Irregular/spiculated",
      "shape": "Irregular",
      "density": "Heterogeneous",
      "calcifications": "Fine linear",
      "clinicalSignificance": "Suspicious morphology consistent with malignancy",
      "recommendations": "Urgent radiologist evaluation within 1 week"
    }
  ],
  "overallConfidence": 85,
  "overallRiskLevel": "HIGH",
  "imageQuality": "HIGH",
  "executiveSummary": "Brief summary of findings",
  "keyObservations": ["Observation 1", "Observation 2"]
}

If NOT a medical breast image, respond with:
{
  "isMedical": false,
  "positions": [],
  "overallConfidence": 0,
  "overallRiskLevel": "LOW",
  "imageQuality": "MEDIUM",
  "executiveSummary": "No medical findings detected",
  "keyObservations": ["Image does not appear to be a medical breast scan"]
}

Return ONLY valid JSON, no other text."""

        raw_response = _call_vision_model(client, prompt, processed.png_base64, processed.mime_type)
        parsed = _parse_json(raw_response)

        positions = []
        for idx, pos in enumerate(parsed.get("positions") or []):
            positions.append(
                {
                    "id": f"pos{idx + 1}",
                    "position": min(max(int(pos.get("position", idx + 1)), 1), 4),
                    "location": pos.get("location") or f"Position {idx + 1}",
                    "tumorType": pos.get("tumorType") or "Unknown",
                    "confidence": float(pos.get("confidence", 0)),
                    "riskLevel": pos.get("riskLevel") or "LOW",
                    "size": pos.get("size") or "Not measured",
                    "area": float(pos.get("area", 0)),
                    "characteristics": pos.get("characteristics") or [],
                    "margins": pos.get("margins") or "Not specified",
                    "shape": pos.get("shape") or "Not specified",
                    "density": pos.get("density") or "Not specified",
                    "calcifications": pos.get("calcifications") or "None",
                    "clinicalSignificance": pos.get("clinicalSignificance") or "No significant findings",
                    "recommendations": pos.get("recommendations") or "Follow-up as clinically indicated",
                }
            )

        elapsed_ms = int((time.perf_counter() - start) * 1000)
        is_medical = bool(parsed.get("isMedical", False))
        img_quality = parsed.get("imageQuality") or processed.quality_hint
        if img_quality not in ("LOW", "MEDIUM", "HIGH"):
            img_quality = processed.quality_hint

        return {
            "id": str(uuid.uuid4()),
            "uploadedImageUrl": f"/uploads/{filename}",
            "heatmapDataUrl": cv_features.heatmap_data_url if is_medical else None,
            "isMedicalImage": is_medical,
            "medicalImageConfidence": 90 if is_medical else 10,
            "overallConfidence": float(parsed.get("overallConfidence", 0)),
            "overallRiskLevel": parsed.get("overallRiskLevel") or "LOW",
            "totalAbnormalities": len(positions),
            "totalAreaCoverage": sum(p["area"] for p in positions),
            "positions": positions,
            "analysisTime": elapsed_ms,
            "imageQuality": img_quality,
            "methodology": (
                f"Python CV preprocessing ({processed.width}x{processed.height}px"
                f"{', DICOM windowing' if processed.is_dicom else ''}, focal density {cv_features.focal_density_score}%, "
                f"asymmetry {cv_features.bilateral_asymmetry}%) + OpenRouter Vision fallback. "
                "Based on BI-RADS, WHO/NIH standards."
            ),
            "executiveSummary": parsed.get("executiveSummary") or "Analysis complete",
            "keyObservations": (parsed.get("keyObservations") or [])
            + (
                [
                    f"Quantitative CV scan: peak density region in {cv_features.peak_quadrant} "
                    f"(focal density {cv_features.focal_density_score}%, bilateral asymmetry {cv_features.bilateral_asymmetry}%)."
                ]
                if is_medical
                else []
            ),
            "disclaimer": MEDICAL_DISCLAIMER,
            "createdAt": datetime.now(timezone.utc).isoformat(),
        }
    except Exception as exc:
        print(f"Image analysis error: {exc}")
        elapsed_ms = int((time.perf_counter() - start) * 1000)
        return {
            "id": str(uuid.uuid4()),
            "uploadedImageUrl": f"/uploads/{filename}",
            "isMedicalImage": False,
            "medicalImageConfidence": 0,
            "overallConfidence": 0,
            "overallRiskLevel": "LOW",
            "totalAbnormalities": 0,
            "totalAreaCoverage": 0,
            "positions": [],
            "analysisTime": elapsed_ms,
            "imageQuality": "LOW",
            "methodology": "Analysis failed",
            "executiveSummary": f"Unable to analyze image: {exc}",
            "keyObservations": ["All AI models unavailable or API key missing."],
            "disclaimer": "This analysis could not be completed.",
            "createdAt": datetime.now(timezone.utc).isoformat(),
        }


def analyze_report(
    filename: str,
    text: str | None = None,
    base64_data: str | None = None,
) -> dict[str, Any]:
    try:
        client = _get_client()
        if client is None:
            raise RuntimeError("OPENROUTER_API_KEY is missing in .env")

        extracted_text, needs_vision_ocr = extract_report_text(filename, text, base64_data)

        if needs_vision_ocr and base64_data:
            processed = preprocess_medical_image(filename, base64_data)
            ocr_prompt = (
                "Transcribe all text from this medical pathology or radiology report image accurately. "
                "Return only the transcribed text."
            )
            extracted_text = _call_vision_model(
                client, ocr_prompt, processed.png_base64, processed.mime_type
            ).strip()

        if not extracted_text:
            raise ValueError("Could not extract any text from the uploaded report.")

        prompt = f"""You are a breast cancer pathology report analyzer. Analyze this medical report ONLY if it contains breast cancer/pathology information.

Report text:
{extracted_text}

If this is a medical pathology report, extract and return in this EXACT JSON format:
{{
  "isMedical": true,
  "biRadsScore": "4",
  "tumorType": "Invasive Ductal Carcinoma",
  "size": "12 mm",
  "grade": "2",
  "receptorStatus": {{
    "er": "Positive",
    "pr": "Positive",
    "her2": "Negative"
  }},
  "additionalFindings": ["Finding 1", "Finding 2"],
  "simplifiedExplanation": "Clear explanation of what the report means",
  "diagnosisDetails": "Detailed diagnosis information"
}}

If NOT a medical report, respond with:
{{
  "isMedical": false,
  "biRadsScore": "0",
  "tumorType": null,
  "size": null,
  "grade": null,
  "receptorStatus": null,
  "additionalFindings": [],
  "simplifiedExplanation": "This does not appear to be a medical report",
  "diagnosisDetails": "Unable to extract medical information"
}}

Return ONLY valid JSON, no other text."""

        raw_response = _call_text_model(client, prompt)
        parsed = _parse_json(raw_response)

        bi_rads = str(parsed.get("biRadsScore") or "0")
        birads_info = BIRADS_CLASSIFICATION.get(bi_rads, {})
        is_medical = bool(parsed.get("isMedical", False))

        return {
            "id": str(uuid.uuid4()),
            "isMedicalReport": is_medical,
            "medicalReportConfidence": 90 if is_medical else 10,
            "extractedText": extracted_text,
            "biRadsScore": bi_rads,
            "tumorType": parsed.get("tumorType") or "Not specified",
            "size": parsed.get("size") or "Not specified",
            "grade": parsed.get("grade") or None,
            "receptorStatus": parsed.get("receptorStatus") or None,
            "simplifiedExplanation": (
                parsed.get("simplifiedExplanation")
                or f"Report classification: BI-RADS {bi_rads}. {birads_info.get('description', '')}"
            ),
            "diagnosisDetails": (
                parsed.get("diagnosisDetails")
                or f"Based on report findings: {parsed.get('tumorType') or 'Not specified'}"
            ),
            "additionalFindings": parsed.get("additionalFindings") or [],
            "createdAt": datetime.now(timezone.utc).isoformat(),
        }
    except Exception as exc:
        print(f"Report analysis error: {exc}")
        return {
            "id": str(uuid.uuid4()),
            "isMedicalReport": False,
            "medicalReportConfidence": 0,
            "extractedText": text or "",
            "biRadsScore": "0",
            "tumorType": "Unable to analyze",
            "size": "Not specified",
            "grade": None,
            "receptorStatus": None,
            "simplifiedExplanation": f"Unable to analyze report: {exc}",
            "diagnosisDetails": "All AI models unavailable or report could not be parsed.",
            "additionalFindings": [],
            "createdAt": datetime.now(timezone.utc).isoformat(),
        }
