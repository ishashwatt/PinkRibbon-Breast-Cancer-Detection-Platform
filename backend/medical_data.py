"""Medical reference constants grounded in BI-RADS, WHO, and NCI guidelines."""

TUMOR_TYPES = {
    "IDC": "Invasive Ductal Carcinoma (IDC)",
    "ILC": "Invasive Lobular Carcinoma (ILC)",
    "DCIS": "Ductal Carcinoma In Situ (DCIS)",
    "LCIS": "Lobular Carcinoma In Situ (LCIS)",
    "INFLAMMATORY": "Inflammatory Breast Cancer",
    "TRIPLE_NEGATIVE": "Triple-Negative Breast Cancer",
    "HER2_POSITIVE": "HER2-Positive Breast Cancer",
}

BIRADS_CLASSIFICATION = {
    "0": {
        "name": "Incomplete",
        "description": "Requires additional imaging or technical evaluation",
        "malignancyRisk": "0%",
        "recommendation": "Additional imaging required",
    },
    "1": {
        "name": "Normal",
        "description": "No findings of concern",
        "malignancyRisk": "0%",
        "recommendation": "Routine screening",
    },
    "2": {
        "name": "Benign",
        "description": "Benign findings (fibroadenomas, fat necrosis, cysts)",
        "malignancyRisk": "0%",
        "recommendation": "Routine screening",
    },
    "3": {
        "name": "Probably Benign",
        "description": "Probably benign findings (round masses, microlobulated margins)",
        "malignancyRisk": "0-2%",
        "recommendation": "Follow-up imaging in 6 months",
    },
    "4": {
        "name": "Suspicious",
        "description": "Suspicious findings (irregular margins, spiculated masses)",
        "malignancyRisk": "4-95%",
        "recommendation": "Biopsy recommended",
    },
    "5": {
        "name": "Malignant",
        "description": "Findings highly suggestive of malignancy",
        "malignancyRisk": "95%+",
        "recommendation": "Biopsy or surgical excision recommended",
    },
    "6": {
        "name": "Known Cancer",
        "description": "Confirmed malignancy on biopsy/surgery",
        "malignancyRisk": "100%",
        "recommendation": "Treatment planning required",
    },
}

MEDICAL_DISCLAIMER = (
    "IMPORTANT: This analysis is for screening assistance only and is NOT a medical "
    "diagnosis. Results must be confirmed by a qualified radiologist or oncologist."
)
