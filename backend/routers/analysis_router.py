"""Analysis routes: image screening, report parsing, history, and PDF export."""

from pathlib import Path
import random
from typing import Optional

import httpx
from fastapi import APIRouter, Depends, HTTPException, Response

from ai_engine import analyze_image, analyze_report
from auth import get_optional_user
from pdf_export import generate_analysis_pdf
from schemas import AnalyzeImageRequest, AnalyzeReportRequest, ExportRequest, UserPublic
from storage import storage

router = APIRouter(prefix="/api", tags=["analysis"])

VALID_IMAGE_EXTS = {".jpg", ".jpeg", ".png", ".dcm", ".tiff"}
VALID_REPORT_EXTS = {".pdf", ".jpg", ".jpeg", ".png", ".txt"}

FALLBACK_QUOTES = [
    {"text": "Courage does not always roar. Sometimes courage is the quiet voice at the end of the day saying, I will try again tomorrow.", "author": "Mary Anne Radmacher"},
    {"text": "Hope is the one thing stronger than fear.", "author": "Suzanne Collins"},
    {"text": "You never know how strong you are until being strong is your only choice.", "author": "Bob Marley"},
    {"text": "Once you choose hope, anything is possible.", "author": "Christopher Reeve"},
    {"text": "Strength grows in the moments when you think you can't go on but you keep going anyway.", "author": "Unknown"},
]


@router.get("/quote")
def api_get_quote():
    """Fetch a fresh motivational quote from the web, falling back gracefully if offline."""
    try:
        resp = httpx.get("https://dummyjson.com/quotes/random", timeout=4.0)
        if resp.status_code == 200:
            data = resp.json()
            quote_text = (data.get("quote") or "").strip()
            author = (data.get("author") or "Unknown").strip()
            if quote_text:
                return {"text": quote_text, "author": author, "source": "web"}
    except Exception:
        pass

    try:
        resp = httpx.get("https://zenquotes.io/api/random", timeout=4.0)
        if resp.status_code == 200:
            items = resp.json()
            if isinstance(items, list) and items:
                quote_text = (items[0].get("q") or "").strip()
                author = (items[0].get("a") or "Unknown").strip()
                if quote_text:
                    return {"text": quote_text, "author": author, "source": "web"}
    except Exception:
        pass

    picked = random.choice(FALLBACK_QUOTES)
    return {**picked, "source": "fallback"}


@router.post("/analyze-image")
def api_analyze_image(
    req: AnalyzeImageRequest,
    user: Optional[UserPublic] = Depends(get_optional_user),
):
    if not req.filename or not req.base64:
        raise HTTPException(status_code=400, detail="Filename and image data required")

    ext = Path(req.filename).suffix.lower()
    if ext not in VALID_IMAGE_EXTS:
        raise HTTPException(status_code=400, detail=f"Invalid file type: {ext}")

    result = analyze_image(req.filename, req.base64)
    session = storage.create_session(
        "IMAGE",
        req.filename,
        result,
        user_id=user.id if user else None,
    )
    return session.model_dump(mode="json")


@router.post("/analyze-report")
def api_analyze_report(
    req: AnalyzeReportRequest,
    user: Optional[UserPublic] = Depends(get_optional_user),
):
    if not req.filename or (not req.text and not req.base64):
        raise HTTPException(status_code=400, detail="Filename and report text or file required")

    ext = Path(req.filename).suffix.lower()
    if ext not in VALID_REPORT_EXTS:
        raise HTTPException(status_code=400, detail=f"Invalid file type: {ext}")

    result = analyze_report(req.filename, text=req.text, base64_data=req.base64)
    session = storage.create_session(
        "REPORT",
        req.filename,
        result,
        user_id=user.id if user else None,
    )
    return session.model_dump(mode="json")


@router.get("/results/{session_id}")
def api_get_result(
    session_id: str,
    user: Optional[UserPublic] = Depends(get_optional_user),
):
    session = storage.get_session(session_id, user_id=user.id if user else None)
    if not session:
        raise HTTPException(status_code=404, detail="Analysis not found")
    return session.model_dump(mode="json")


@router.get("/history")
def api_get_history(user: Optional[UserPublic] = Depends(get_optional_user)):
    sessions = storage.get_all_sessions(user_id=user.id if user else None)
    return [s.model_dump(mode="json") for s in sessions]


@router.delete("/results/{session_id}")
def api_delete_result(
    session_id: str,
    user: Optional[UserPublic] = Depends(get_optional_user),
):
    deleted = storage.delete_session(session_id, user_id=user.id if user else None)
    if not deleted:
        raise HTTPException(status_code=404, detail="Analysis not found")
    return {"success": True, "id": session_id}


@router.post("/export")
def api_export_pdf(
    req: ExportRequest,
    user: Optional[UserPublic] = Depends(get_optional_user),
):
    session = storage.get_session(req.id, user_id=user.id if user else None)
    if not session:
        raise HTTPException(status_code=404, detail="Analysis not found")

    pdf_bytes = generate_analysis_pdf(session.analysisResult, session.type)
    return Response(
        content=pdf_bytes,
        media_type="application/pdf",
        headers={"Content-Disposition": f'attachment; filename="analysis-{req.id}.pdf"'},
    )
