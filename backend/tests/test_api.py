"""Automated backend test suite using unittest + FastAPI TestClient."""

import base64
import io
import os
import sys
import unittest
import uuid
from pathlib import Path

from PIL import Image, ImageDraw

BACKEND_DIR = Path(__file__).resolve().parent.parent
if str(BACKEND_DIR) not in sys.path:
    sys.path.insert(0, str(BACKEND_DIR))

from fastapi.testclient import TestClient  # noqa: E402
from image_processor import preprocess_medical_image  # noqa: E402
from main import app  # noqa: E402
from ml_analyzer import generate_scan_heatmap  # noqa: E402
from report_parser import extract_text_from_pdf_bytes  # noqa: E402
from storage import storage  # noqa: E402


class PinkRibbonBackendTests(unittest.TestCase):
    def setUp(self) -> None:
        self.client = TestClient(app)
        self.created_emails: list[str] = []
        self.created_session_ids: list[str] = []

    def tearDown(self) -> None:
        with storage._connect() as conn:
            for sid in self.created_session_ids:
                conn.execute("DELETE FROM analysis_sessions WHERE id = ?", (sid,))
            for email in self.created_emails:
                conn.execute("DELETE FROM users WHERE email = ?", (email,))
            conn.commit()

    def test_health_endpoint(self) -> None:
        resp = self.client.get("/api/health")
        self.assertEqual(resp.status_code, 200)
        self.assertEqual(resp.json(), {"status": "ok", "backend": "python-fastapi"})

    def test_auth_and_guest_session_claiming(self) -> None:
        # Unauthenticated /me must fail with 401
        self.assertEqual(self.client.get("/api/auth/me").status_code, 401)

        # Create an unowned guest session
        guest_sess = storage.create_session(
            "REPORT",
            "guest_report.txt",
            {
                "id": "rep-guest-1",
                "isMedicalReport": True,
                "medicalReportConfidence": 95,
                "extractedText": "BI-RADS 4 IDC 10 mm",
                "biRadsScore": "4",
                "tumorType": "Invasive Ductal Carcinoma",
                "size": "10 mm",
                "grade": "2",
                "receptorStatus": {"er": "Positive", "pr": "Positive", "her2": "Negative"},
                "simplifiedExplanation": "Sample summary",
                "diagnosisDetails": "Sample details",
                "additionalFindings": [],
            },
            user_id=None,
        )
        self.created_session_ids.append(guest_sess.id)

        # Register a new user while claiming the guest session
        email = f"test_{uuid.uuid4().hex[:8]}@pinkribbon.app"
        self.created_emails.append(email)
        reg = self.client.post(
            "/api/auth/register",
            json={
                "name": "Test Patient",
                "email": email,
                "password": "password123",
                "guestSessionIds": [guest_sess.id],
            },
        )
        self.assertEqual(reg.status_code, 201, reg.text)
        token = reg.json()["token"]
        headers = {"Authorization": f"Bearer {token}"}

        # /me returns the registered user
        me = self.client.get("/api/auth/me", headers=headers)
        self.assertEqual(me.status_code, 200)
        self.assertEqual(me.json()["email"], email)

        # /history now includes the claimed guest session
        hist = self.client.get("/api/history", headers=headers)
        self.assertEqual(hist.status_code, 200)
        ids = [item["id"] for item in hist.json()]
        self.assertIn(guest_sess.id, ids)

        # Guest (unauthenticated) /history no longer sees the claimed session
        guest_hist = self.client.get("/api/history")
        self.assertNotIn(guest_sess.id, [item["id"] for item in guest_hist.json()])

        # PDF export works for authenticated owner and returns valid %PDF
        pdf_resp = self.client.post("/api/export", json={"id": guest_sess.id}, headers=headers)
        self.assertEqual(pdf_resp.status_code, 200)
        self.assertTrue(pdf_resp.content.startswith(b"%PDF"))
        extracted = extract_text_from_pdf_bytes(pdf_resp.content)
        self.assertIn("BI-RADS Score", extracted)

    def test_image_preprocessing_and_heatmap(self) -> None:
        img = Image.new("L", (256, 256), color=25)
        draw = ImageDraw.Draw(img)
        draw.ellipse((80, 80, 145, 145), fill=220)
        buf = io.BytesIO()
        img.save(buf, format="PNG")
        b64 = "data:image/png;base64," + base64.b64encode(buf.getvalue()).decode()

        processed = preprocess_medical_image("scan.png", b64)
        self.assertEqual(processed.width, 256)
        self.assertEqual(processed.height, 256)

        features = generate_scan_heatmap(processed.png_base64)
        self.assertTrue(features.heatmap_data_url.startswith("data:image/png;base64,"))
        self.assertGreater(features.focal_density_score, 0.0)


if __name__ == "__main__":
    unittest.main()
