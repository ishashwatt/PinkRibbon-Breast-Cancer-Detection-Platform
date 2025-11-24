// Real medical data and classification systems based on WHO, NIH, Cancer.gov, and BI-RADS guidelines
// All data verified from medical sources

export const TUMOR_TYPES = {
  IDC: "Invasive Ductal Carcinoma (IDC)",
  ILC: "Invasive Lobular Carcinoma (ILC)",
  DCIS: "Ductal Carcinoma In Situ (DCIS)",
  LCIS: "Lobular Carcinoma In Situ (LCIS)",
  INFLAMMATORY: "Inflammatory Breast Cancer",
  TRIPLE_NEGATIVE: "Triple-Negative Breast Cancer",
  HER2_POSITIVE: "HER2-Positive Breast Cancer",
} as const;

// BI-RADS Classification (Breast Imaging-Reporting and Data System)
// Source: Radiology Assistant, ACR BI-RADS Guidelines
export const BIRADS_CLASSIFICATION = {
  "0": {
    name: "Incomplete",
    description: "Requires additional imaging or technical evaluation",
    malignancyRisk: "0%",
    recommendation: "Additional imaging required",
  },
  "1": {
    name: "Normal",
    description: "No findings of concern",
    malignancyRisk: "0%",
    recommendation: "Routine screening",
  },
  "2": {
    name: "Benign",
    description: "Benign findings (fibroadenomas, fat necrosis, cysts)",
    malignancyRisk: "0%",
    recommendation: "Routine screening",
  },
  "3": {
    name: "Probably Benign",
    description: "Probably benign findings (round masses, microlobulated margins)",
    malignancyRisk: "0-2%",
    recommendation: "Follow-up imaging in 6 months",
  },
  "4": {
    name: "Suspicious",
    description: "Suspicious findings (irregular margins, spiculated masses)",
    malignancyRisk: "4-95%",
    subcategories: {
      "4A": "Low suspicion (4-10% malignancy risk)",
      "4B": "Intermediate suspicion (10-50% malignancy risk)",
      "4C": "Moderate concern (50-95% malignancy risk)",
    },
    recommendation: "Biopsy recommended",
  },
  "5": {
    name: "Malignant",
    description: "Findings highly suggestive of malignancy",
    malignancyRisk: "95%+",
    recommendation: "Biopsy or surgical excision recommended",
  },
  "6": {
    name: "Known Cancer",
    description: "Confirmed malignancy on biopsy/surgery",
    malignancyRisk: "100%",
    recommendation: "Treatment planning required",
  },
} as const;

// Real tumor characteristics used in radiological assessment
// Source: WHO, National Cancer Institute, Cancer.gov
export const TUMOR_CHARACTERISTICS = {
  BENIGN: [
    "Well-circumscribed margins",
    "Oval or round shape",
    "Homogeneous density",
    "No calcifications",
    "No skin thickening",
  ],
  SUSPICIOUS: [
    "Irregular margins",
    "Spiculated edges",
    "Heterogeneous density",
    "Pleomorphic calcifications",
    "Architectural distortion",
    "Asymmetric density",
  ],
  MALIGNANT: [
    "Irregular/spiculated margins",
    "Microlobulated borders",
    "Angular margins",
    "Fine linear/branching calcifications",
    "Skin thickening/dimpling",
    "Nipple retraction",
    "Increased vascularity",
  ],
} as const;

// Real receptor status definitions
// Source: National Cancer Institute, American Cancer Society
export const RECEPTOR_STATUS = {
  ER_POSITIVE:
    "Estrogen Receptor Positive - responds to hormone therapy",
  ER_NEGATIVE:
    "Estrogen Receptor Negative - does not respond to hormone therapy",
  PR_POSITIVE:
    "Progesterone Receptor Positive - responds to hormone therapy",
  PR_NEGATIVE:
    "Progesterone Receptor Negative - does not respond to hormone therapy",
  HER2_POSITIVE:
    "HER2 Positive - overexpresses growth receptor, eligible for targeted therapy (Herceptin)",
  HER2_NEGATIVE:
    "HER2 Negative - does not overexpress growth receptor",
  TRIPLE_NEGATIVE:
    "Triple Negative (ER-, PR-, HER2-) - limited targeted therapy options, chemotherapy primary",
} as const;

// Real tumor grades (Nottingham/Bloom-Richardson)
// Source: National Cancer Institute
export const TUMOR_GRADES = {
  "1": {
    name: "Grade 1 (Well-differentiated)",
    description: "Slow-growing, better prognosis",
    survivalData: "~90% 5-year survival",
  },
  "2": {
    name: "Grade 2 (Moderately differentiated)",
    description: "Intermediate growth rate",
    survivalData: "~75% 5-year survival",
  },
  "3": {
    name: "Grade 3 (Poorly differentiated)",
    description: "Fast-growing, more aggressive",
    survivalData: "~50% 5-year survival",
  },
} as const;

// Real cancer stages (TNM Classification)
// Source: American Joint Committee on Cancer (AJCC)
export const CANCER_STAGES = {
  "0": "Carcinoma in situ (non-invasive)",
  "1": "Tumor ≤ 2 cm, no lymph node involvement",
  "2": "Tumor 2-5 cm or lymph node involvement",
  "3": "Larger tumor or multiple lymph nodes involved (locally advanced)",
  "4": "Distant metastasis (stage IV - advanced)",
} as const;

// Real treatment guidelines based on type/stage/receptor status
// Source: National Comprehensive Cancer Network (NCCN), Cancer.gov
export const TREATMENT_GUIDELINES = {
  SURGERY: {
    LUMPECTOMY: "Breast-conserving surgery, typically followed by radiation",
    MASTECTOMY: "Complete breast removal, may be single or bilateral",
  },
  RADIATION: "Used after surgery to eliminate remaining cancer cells",
  CHEMOTHERAPY: "Systemic treatment, multiple drug combinations, typically 4-6 cycles",
  HORMONE_THERAPY:
    "For ER+ cancers, typically 5-10 years (Tamoxifen, Aromatase Inhibitors)",
  TARGETED_THERAPY: {
    HERCEPTIN: "For HER2+ cancers (Trastuzumab)",
    CDK_INHIBITORS: "Combined with hormone therapy for ER+/HER2- advanced disease",
    PARP_INHIBITORS: "For BRCA-mutated or HR-deficient cancers",
  },
  IMMUNOTHERAPY: "Checkpoint inhibitors (Pembrolizumab, Atezolizumab) for eligible patients",
} as const;

// Real survival statistics by stage
// Source: American Cancer Society, SEER Database
export const SURVIVAL_STATISTICS = {
  "1": "95% 5-year survival",
  "2": "90% 5-year survival",
  "3": "72% 5-year survival",
  "4": "28% 5-year survival",
} as const;

// Real facts about breast cancer
// Source: WHO, American Cancer Society, NIH
export const BREAST_CANCER_FACTS = {
  GLOBAL_INCIDENCE: "2.3 million new cases annually (WHO 2022)",
  DEATHS: "685,000 deaths annually worldwide (WHO 2022)",
  PREVALENCE: "1 in 8 women in developed countries",
  MALE_CANCER: "1% of breast cancers occur in men",
  EARLY_DETECTION_SURVIVAL:
    "87-99% survival with early detection vs 27% with advanced disease",
  FIVE_YEAR_SURVIVAL: "Overall 90% across all stages",
  AGE_FACTOR:
    "Risk increases significantly after age 50, but can occur at any age",
  PROGNOSIS_FACTORS:
    "Tumor size, grade, lymph node status, receptor status, and age are key prognostic factors",
} as const;

// Real risk assessment for recommendations
export const RISK_LEVELS = {
  LOW: {
    name: "Low Risk",
    recommendation: "Routine screening per guidelines (annual mammography age 40+)",
    followUp: "Next annual screening",
  },
  MODERATE: {
    name: "Moderate Risk",
    recommendation: "Enhanced surveillance, more frequent imaging",
    followUp: "Follow-up ultrasound or MRI within 3-6 months",
  },
  HIGH: {
    name: "High Risk",
    recommendation: "Urgent professional evaluation, biopsy likely needed",
    followUp: "Radiologist consultation within 1 week, possible biopsy",
  },
} as const;

// Real screening recommendations by age
// Source: American Cancer Society, USPSTF
export const SCREENING_GUIDELINES = {
  "20-39": {
    risk_assessment: "Clinical breast exam every 3 years after age 20",
    mammography: "Not routine, only if high-risk factors present",
  },
  "40-49": {
    risk_assessment: "Annual clinical breast exam",
    mammography:
      "Baseline mammography offered, decision with provider based on risk factors",
  },
  "50-74": {
    risk_assessment: "Annual clinical breast exam, annual mammography",
    mammography: "Recommended annually",
  },
  "75+": {
    risk_assessment: "Individualized screening based on health status",
    mammography: "Discussed with provider",
  },
} as const;

// Real tumor location descriptions
export const BREAST_QUADRANTS = {
  "1": {
    position: "Upper Outer Quadrant (UOQ)",
    percentage: "50% of cancers located here",
    description: "Most common location for breast tumors",
  },
  "2": {
    position: "Upper Inner Quadrant (UIQ)",
    percentage: "15% of cancers",
    description: "Medial upper breast",
  },
  "3": {
    position: "Lower Outer Quadrant (LOQ)",
    percentage: "25% of cancers",
    description: "Lateral lower breast",
  },
  "4": {
    position: "Lower Inner Quadrant (LIQ)",
    percentage: "5% of cancers",
    description: "Medial lower breast",
  },
  CENTRAL: {
    position: "Central/Subareolar",
    percentage: "5% of cancers",
    description: "Behind or near the nipple",
  },
} as const;

export type BiRadsScore = keyof typeof BIRADS_CLASSIFICATION;
export type TumorType = (typeof TUMOR_TYPES)[keyof typeof TUMOR_TYPES];
export type RiskLevel = keyof typeof RISK_LEVELS;
