import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { analyzeImageWithRealMedicalData, analyzeReportWithRealMedicalData } from "./real-analysis";
import { generateAnalysisPDF } from "./pdf-export";
import { z } from "zod";

const MEDICAL_DISCLAIMER =
  "IMPORTANT: This analysis is based on medical imaging patterns and verified medical guidelines (BI-RADS, WHO, NIH). This is NOT a medical diagnosis. Professional radiologist evaluation is mandatory. Analysis must be confirmed by qualified healthcare professionals.";

export async function registerRoutes(app: Express): Promise<Server> {
  // POST /api/analyze-image - Analyze medical image
  app.post("/api/analyze-image", async (req, res) => {
    try {
      const { filename, base64 } = req.body;
      
      if (!filename || !base64) {
        return res.status(400).json({ error: "Filename and image data required" });
      }

      // Validate file type
      const validTypes = [".jpg", ".jpeg", ".png", ".dcm", ".tiff"];
      const ext = filename.toLowerCase().substring(filename.lastIndexOf("."));
      if (!validTypes.includes(ext)) {
        return res.status(400).json({ error: "Invalid file type" });
      }

      const analysisResult = await analyzeImageWithRealMedicalData(filename, base64);
      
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

      const analysisResult = await analyzeReportWithRealMedicalData(text);
      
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

  // POST /api/export - Export analysis as PDF
  app.post("/api/export", async (req, res) => {
    try {
      const { id } = req.body;

      const session = await storage.getSession(id);
      if (!session) {
        return res.status(404).json({ error: "Analysis not found" });
      }

      const pdfBuffer = await generateAnalysisPDF(session.analysisResult, session.type);

      res.setHeader("Content-Type", "application/pdf");
      res.setHeader("Content-Disposition", `attachment; filename="analysis-${id}.pdf"`);
      res.send(pdfBuffer);
    } catch (error) {
      console.error("Export error:", error);
      res.status(500).json({ error: "Export failed" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
