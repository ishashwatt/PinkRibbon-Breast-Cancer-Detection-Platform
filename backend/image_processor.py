"""Medical image decoding and preprocessing (supports JPG, PNG, TIFF, and DICOM)."""

import base64
import io
from dataclasses import dataclass
from pathlib import Path

import numpy as np
from PIL import Image


@dataclass
class ProcessedImage:
    png_base64: str
    mime_type: str
    width: int
    height: int
    quality_hint: str
    is_dicom: bool


def _decode_base64_bytes(data_url_or_b64: str) -> bytes:
    raw = data_url_or_b64.split(",", 1)[1] if "," in data_url_or_b64 else data_url_or_b64
    return base64.b64decode(raw)


def _normalize_to_uint8(arr: np.ndarray) -> np.ndarray:
    arr = arr.astype(np.float32)
    min_val = float(np.min(arr))
    max_val = float(np.max(arr))
    if max_val - min_val < 1e-6:
        return np.zeros(arr.shape, dtype=np.uint8)
    scaled = (arr - min_val) / (max_val - min_val) * 255.0
    return np.clip(scaled, 0, 255).astype(np.uint8)


def preprocess_medical_image(filename: str, base64_data: str) -> ProcessedImage:
    """Decode standard or DICOM images and normalize to PNG base64 for AI inference."""
    raw_bytes = _decode_base64_bytes(base64_data)
    ext = Path(filename).suffix.lower()
    is_dicom = ext == ".dcm"

    if is_dicom:
        import pydicom

        ds = pydicom.dcmread(io.BytesIO(raw_bytes))
        pixels = ds.pixel_array
        if pixels.ndim == 3 and pixels.shape[0] in (1, 3, 4) and pixels.shape[2] not in (3, 4):
            pixels = pixels[0]
        norm = _normalize_to_uint8(pixels)
        img = Image.fromarray(norm).convert("RGB")
    else:
        img = Image.open(io.BytesIO(raw_bytes)).convert("RGB")

    width, height = img.size

    # Resize very large scans while preserving aspect ratio for fast vision inference
    max_dim = 1536
    if max(width, height) > max_dim:
        img.thumbnail((max_dim, max_dim), Image.Resampling.LANCZOS)

    gray = np.asarray(img.convert("L"), dtype=np.float32)
    contrast_std = float(np.std(gray))
    if min(width, height) >= 512 and contrast_std >= 25.0:
        quality_hint = "HIGH"
    elif min(width, height) >= 256 and contrast_std >= 12.0:
        quality_hint = "MEDIUM"
    else:
        quality_hint = "LOW"

    buf = io.BytesIO()
    img.save(buf, format="PNG")
    png_b64 = base64.b64encode(buf.getvalue()).decode("ascii")

    return ProcessedImage(
        png_base64=png_b64,
        mime_type="image/png",
        width=width,
        height=height,
        quality_hint=quality_hint,
        is_dicom=is_dicom,
    )
