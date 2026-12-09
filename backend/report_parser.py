"""Report text extraction for PDF, plain text, and scanned report images."""

import base64
import io
from pathlib import Path
from pypdf import PdfReader


def extract_text_from_pdf_bytes(pdf_bytes: bytes) -> str:
    """Extract text from all pages of a PDF using pypdf."""
    reader = PdfReader(io.BytesIO(pdf_bytes))
    pages: list[str] = []
    for page in reader.pages:
        text = page.extract_text()
        if text:
            pages.append(text.strip())
    return "\n\n".join(pages).strip()


def extract_report_text(
    filename: str,
    text: str | None = None,
    base64_data: str | None = None,
) -> tuple[str, bool]:
    """
    Return (extracted_text, needs_vision_ocr).
    If the file is an image (JPG/PNG) or an image-only PDF with no selectable text,
    returns ("", True) so the AI engine can OCR it with a vision model.
    """
    if text and text.strip():
        return text.strip(), False

    if not base64_data:
        return "", False

    raw_b64 = base64_data.split(",", 1)[1] if "," in base64_data else base64_data
    file_bytes = base64.b64decode(raw_b64)
    ext = Path(filename).suffix.lower()

    if ext == ".txt":
        return file_bytes.decode("utf-8", errors="replace").strip(), False

    if ext == ".pdf":
        extracted = extract_text_from_pdf_bytes(file_bytes)
        if extracted:
            return extracted, False
        # PDF has no embedded text layer (likely scanned PDF)
        return "", True

    if ext in {".jpg", ".jpeg", ".png"}:
        return "", True

    return file_bytes.decode("utf-8", errors="replace").strip(), False
