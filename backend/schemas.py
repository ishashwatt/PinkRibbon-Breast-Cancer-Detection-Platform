from datetime import datetime, timezone
from typing import Literal, Optional, Union
from pydantic import BaseModel, Field

RiskLevel = Literal["LOW", "MODERATE", "MODERATE-HIGH", "HIGH"]
ImageQuality = Literal["LOW", "MEDIUM", "HIGH"]


class UserCreate(BaseModel):
    name: str = Field(min_length=2, max_length=80)
    email: str = Field(min_length=5, max_length=120)
    password: str = Field(min_length=6, max_length=128)
    guestSessionIds: list[str] = Field(default_factory=list)


class UserLogin(BaseModel):
    email: str
    password: str
    guestSessionIds: list[str] = Field(default_factory=list)


class UserPublic(BaseModel):
    id: str
    name: str
    email: str
    createdAt: datetime


class AuthResponse(BaseModel):
    token: str
    user: UserPublic


class AnalysisPosition(BaseModel):
    id: str
    position: int = Field(ge=1, le=4)
    location: str
    tumorType: str
    confidence: float = Field(ge=0, le=100)
    riskLevel: RiskLevel
    size: str
    area: float
    characteristics: list[str]
    margins: str
    shape: str
    density: str
    calcifications: str
    clinicalSignificance: str
    recommendations: str


class ImageAnalysisResult(BaseModel):
    id: str
    uploadedImageUrl: str
    heatmapDataUrl: Optional[str] = None
    isMedicalImage: bool
    medicalImageConfidence: float = Field(ge=0, le=100)
    overallConfidence: float = Field(ge=0, le=100)
    overallRiskLevel: RiskLevel
    totalAbnormalities: int
    totalAreaCoverage: float
    positions: list[AnalysisPosition]
    analysisTime: int
    imageQuality: ImageQuality
    methodology: str
    executiveSummary: str
    keyObservations: list[str]
    disclaimer: str
    createdAt: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class ReceptorStatus(BaseModel):
    er: Optional[str] = None
    pr: Optional[str] = None
    her2: Optional[str] = None


class ReportAnalysisResult(BaseModel):
    id: str
    originalReportUrl: Optional[str] = None
    isMedicalReport: bool
    medicalReportConfidence: float = Field(ge=0, le=100)
    extractedText: str
    biRadsScore: str
    tumorType: str
    size: str
    grade: Optional[str] = None
    receptorStatus: Optional[ReceptorStatus] = None
    simplifiedExplanation: str
    diagnosisDetails: str
    additionalFindings: list[str]
    createdAt: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class AnalysisSession(BaseModel):
    id: str
    userId: Optional[str] = None
    type: Literal["IMAGE", "REPORT"]
    uploadedFile: str
    uploadedAt: datetime
    analysisResult: Union[ImageAnalysisResult, ReportAnalysisResult]


class AnalyzeImageRequest(BaseModel):
    filename: str
    base64: str


class AnalyzeReportRequest(BaseModel):
    filename: str
    text: Optional[str] = None
    base64: Optional[str] = None


class ExportRequest(BaseModel):
    id: str
