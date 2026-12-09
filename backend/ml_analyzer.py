"""Quantitative computer-vision analysis & saliency heatmap generation in Python."""

import base64
import io
from dataclasses import dataclass

import numpy as np
from PIL import Image, ImageFilter


@dataclass
class QuantitativeScanFeatures:
    heatmap_data_url: str
    focal_density_score: float
    edge_complexity_score: float
    bilateral_asymmetry: float
    peak_quadrant: str


def _detect_peak_quadrant(score_map: np.ndarray) -> str:
    h, w = score_map.shape
    mid_y, mid_x = h // 2, w // 2
    quadrants = {
        "Upper Outer / Left Quadrant": float(np.mean(score_map[:mid_y, :mid_x])),
        "Upper Inner / Right Quadrant": float(np.mean(score_map[:mid_y, mid_x:])),
        "Lower Outer / Left Quadrant": float(np.mean(score_map[mid_y:, :mid_x])),
        "Lower Inner / Right Quadrant": float(np.mean(score_map[mid_y:, mid_x:])),
    }
    return max(quadrants, key=quadrants.get)  # type: ignore[arg-type]


def generate_scan_heatmap(png_base64: str) -> QuantitativeScanFeatures:
    """
    Compute a quantitative saliency/density heatmap overlay from a medical scan
    using NumPy gradient energy + local intensity contrast, and return a PNG data URL.
    """
    raw = base64.b64decode(png_base64)
    img = Image.open(io.BytesIO(raw)).convert("L")
    orig_size = img.size

    # Work at 256x256 for fast, deterministic feature extraction
    work = img.resize((256, 256), Image.Resampling.BILINEAR)
    arr = np.asarray(work, dtype=np.float32) / 255.0

    # Local gradient magnitude (spiculation / margin sharpness proxy)
    gx = np.abs(np.diff(arr, axis=1, prepend=arr[:, :1]))
    gy = np.abs(np.diff(arr, axis=0, prepend=arr[:1, :]))
    grad = np.hypot(gx, gy)

    # Local high-intensity focal density (normalized above median background)
    median_bg = float(np.median(arr))
    focal = np.clip(arr - median_bg, 0.0, 1.0)

    # Combined attention score map
    combined = 0.6 * focal + 0.4 * np.clip(grad * 3.0, 0.0, 1.0)
    max_val = float(np.max(combined))
    if max_val > 1e-6:
        norm_map = combined / max_val
    else:
        norm_map = np.zeros_like(combined)

    # Smooth the attention map for clean visual overlay
    heat_gray = Image.fromarray((norm_map * 255.0).astype(np.uint8), mode="L").filter(
        ImageFilter.GaussianBlur(radius=6)
    )
    heat_arr = np.asarray(heat_gray, dtype=np.float32) / 255.0

    # Map intensity to RGBA rose-amber-crimson colormap
    rgba = np.zeros((256, 256, 4), dtype=np.uint8)
    rgba[..., 0] = np.clip(heat_arr * 255.0 * 1.15, 0, 255).astype(np.uint8)  # R
    rgba[..., 1] = np.clip((1.0 - np.abs(heat_arr - 0.5) * 2.0) * 180.0, 0, 255).astype(np.uint8)  # G
    rgba[..., 2] = np.clip((1.0 - heat_arr) * 140.0, 0, 255).astype(np.uint8)  # B
    rgba[..., 3] = np.clip(np.where(heat_arr > 0.2, heat_arr * 175.0, 0.0), 0, 175).astype(np.uint8)  # A

    # Composite heatmap over original grayscale scan
    base_rgb = Image.open(io.BytesIO(raw)).convert("RGBA").resize(orig_size, Image.Resampling.BILINEAR)
    heat_overlay = Image.fromarray(rgba, mode="RGBA").resize(orig_size, Image.Resampling.BILINEAR)
    composited = Image.alpha_composite(base_rgb, heat_overlay).convert("RGB")

    out_buf = io.BytesIO()
    composited.save(out_buf, format="PNG")
    heatmap_b64 = base64.b64encode(out_buf.getvalue()).decode("ascii")

    # Compute summary metrics
    focal_density_score = round(float(np.mean(focal > 0.25) * 100.0), 1)
    edge_complexity_score = round(float(np.mean(grad) * 100.0), 2)
    left_half = arr[:, :128]
    right_half = np.fliplr(arr[:, 128:])
    bilateral_asymmetry = round(float(np.mean(np.abs(left_half - right_half)) * 100.0), 1)

    return QuantitativeScanFeatures(
        heatmap_data_url=f"data:image/png;base64,{heatmap_b64}",
        focal_density_score=focal_density_score,
        edge_complexity_score=edge_complexity_score,
        bilateral_asymmetry=bilateral_asymmetry,
        peak_quadrant=_detect_peak_quadrant(heat_arr),
    )
