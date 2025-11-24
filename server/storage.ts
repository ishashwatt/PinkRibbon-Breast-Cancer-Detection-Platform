import { type AnalysisSession, type ImageAnalysisResult, type ReportAnalysisResult } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Analysis sessions
  createSession(session: Omit<AnalysisSession, "id">): Promise<AnalysisSession>;
  getSession(id: string): Promise<AnalysisSession | undefined>;
  getAllSessions(): Promise<AnalysisSession[]>;
  deleteSession(id: string): Promise<boolean>;
  updateSession(id: string, session: Partial<AnalysisSession>): Promise<AnalysisSession | undefined>;
}

export class MemStorage implements IStorage {
  private sessions: Map<string, AnalysisSession>;

  constructor() {
    this.sessions = new Map();
  }

  async createSession(session: Omit<AnalysisSession, "id">): Promise<AnalysisSession> {
    const id = randomUUID();
    const newSession: AnalysisSession = { ...session, id };
    this.sessions.set(id, newSession);
    return newSession;
  }

  async getSession(id: string): Promise<AnalysisSession | undefined> {
    return this.sessions.get(id);
  }

  async getAllSessions(): Promise<AnalysisSession[]> {
    return Array.from(this.sessions.values()).sort(
      (a, b) => new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime()
    );
  }

  async deleteSession(id: string): Promise<boolean> {
    return this.sessions.delete(id);
  }

  async updateSession(id: string, session: Partial<AnalysisSession>): Promise<AnalysisSession | undefined> {
    const existing = this.sessions.get(id);
    if (!existing) return undefined;
    const updated = { ...existing, ...session };
    this.sessions.set(id, updated);
    return updated;
  }
}

export const storage = new MemStorage();
