import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { z } from "zod";

const MEDICAL_DISCLAIMER = "This AI analysis is for screening assistance only. This is NOT a medical diagnosis. Professional radiologist/doctor evaluation is mandatory.";

// Mock analysis generator for demo (will be replaced with OpenAI Vision API)
function generateMockImageAnalysis(filename: string) {
  return {
    id: crypto.randomUUID(),
    uploadedImageUrl: `/uploads/${filename}`,
    overallConfidence: Math.floor(Math.random() * 40 + 60),
    overallRiskLevel: ["LOW", "MODERATE", "MODERATE-HIGH", "HIGH"][Math.floor(Math.random() * 4)] as any,
    totalAbnormalities: Math.floor(Math.random() * 4 + 1),
    totalAreaCoverage: Math.floor(Math.random() * 30 + 10),
    positions: [
      {
        id: "pos1",
        position: 1,
        location: "Upper Outer Quadrant",
        tumorType: "Invasive Ductal Carcinoma (IDC)",
        confidence: Math.floor(Math.random() * 40 + 50),
        riskLevel: ["MODERATE", "MODERATE-HIGH", "HIGH"][Math.floor(Math.random() * 3)] as any,
        size: "12.4 mm²",
        area: 12.4,
        characteristics: ["Dense", "Irregular borders", "Spiculated"],
        margins: "Irregular",
        shape: "Round",
        density: "Hyperdense",
        calcifications: "Present",
        clinicalSignificance: "Consistency with malignancy features",
        recommendations: "Urgent radiologist consultation within 1 week",
      },
    ],
    analysisTime: Math.floor(Math.random() * 5000 + 2000),
    imageQuality: "HIGH",
    methodology: "U-Net Segmentation + EfficientNet Classification + BioBERT Analysis",
    executiveSummary: "Multi-position analysis complete. Abnormalities detected. Professional review recommended.",
    keyObservations: ["Density abnormality detected", "Potential calcifications present", "Follow-up imaging recommended"],
    disclaimer: MEDICAL_DISCLAIMER,
    createdAt: new Date(),
  };
}

function generateMockReportAnalysis(text: string) {
  return {
    id: crypto.randomUUID(),
    originalReportUrl: undefined,
    extractedText: text,
    biRadsScore: "4",
    tumorType: "Invasive Ductal Carcinoma",
    size: "12 mm",
    grade: "2",
    receptorStatus: {
      er: "Positive",
      pr: "Positive",
      her2: "Negative",
    },
    simplifiedExplanation: "Report indicates potential abnormality requiring further investigation.",
    diagnosisDetails: "Biopsy recommended for definitive diagnosis.",
    additionalFindings: ["Dense breast tissue", "Scattered calcifications"],
    createdAt: new Date(),
  };
}

export async function registerRoutes(app: Express): Promise<Server> {
  // POST /api/analyze-image - Analyze medical image
  app.post("/api/analyze-image", async (req, res) => {
    try {
      const { filename, base64 } = req.body;
      
      if (!filename) {
        return res.status(400).json({ error: "Filename required" });
      }

      // Validate file type
      const validTypes = [".jpg", ".jpeg", ".png", ".dcm", ".tiff"];
      const ext = filename.toLowerCase().substring(filename.lastIndexOf("."));
      if (!validTypes.includes(ext)) {
        return res.status(400).json({ error: "Invalid file type" });
      }

      const analysisResult = generateMockImageAnalysis(filename);
      
      const session = await storage.createSession({
        type: "IMAGE",
        uploadedFile: filename,
        uploadedAt: new Date(),
        analysisResult: analysisResult as any,
      });

      res.json(session);
    } catch (error) {
      console.error("Image analysis error:", error);
      res.status(500).json({ error: "Analysis failed" });
    }
  });

  // POST /api/analyze-report - Analyze medical report
  app.post("/api/analyze-report", async (req, res) => {
    try {
      const { filename, text } = req.body;
      
      if (!text || !filename) {
        return res.status(400).json({ error: "Filename and text required" });
      }

      const validTypes = [".pdf", ".jpg", ".jpeg", ".png", ".txt"];
      const ext = filename.toLowerCase().substring(filename.lastIndexOf("."));
      if (!validTypes.includes(ext)) {
        return res.status(400).json({ error: "Invalid file type" });
      }

      const analysisResult = generateMockReportAnalysis(text);
      
      const session = await storage.createSession({
        type: "REPORT",
        uploadedFile: filename,
        uploadedAt: new Date(),
        analysisResult: analysisResult as any,
      });

      res.json(session);
    } catch (error) {
      console.error("Report analysis error:", error);
      res.status(500).json({ error: "Analysis failed" });
    }
  });

  // GET /api/results/:id - Get specific analysis result
  app.get("/api/results/:id", async (req, res) => {
    try {
      const session = await storage.getSession(req.params.id);
      if (!session) {
        return res.status(404).json({ error: "Analysis not found" });
      }
      res.json(session);
    } catch (error) {
      console.error("Get results error:", error);
      res.status(500).json({ error: "Failed to retrieve results" });
    }
  });

  // GET /api/history - Get all analysis history
  app.get("/api/history", async (req, res) => {
    try {
      const sessions = await storage.getAllSessions();
      res.json(sessions);
    } catch (error) {
      console.error("History error:", error);
      res.status(500).json({ error: "Failed to retrieve history" });
    }
  });

  // DELETE /api/results/:id - Delete analysis result
  app.delete("/api/results/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteSession(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Analysis not found" });
      }
      res.json({ success: true, id: req.params.id });
    } catch (error) {
      console.error("Delete error:", error);
      res.status(500).json({ error: "Failed to delete analysis" });
    }
  });

  // POST /api/export - Export analysis as PDF/ZIP
  app.post("/api/export", async (req, res) => {
    try {
      const { id, format } = req.body;
      
      const session = await storage.getSession(id);
      if (!session) {
        return res.status(404).json({ error: "Analysis not found" });
      }

      // Return placeholder until export is implemented
      res.json({
        success: true,
        message: "Export functionality coming soon",
        format: format || "pdf",
        sessionId: id,
      });
    } catch (error) {
      console.error("Export error:", error);
      res.status(500).json({ error: "Export failed" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
