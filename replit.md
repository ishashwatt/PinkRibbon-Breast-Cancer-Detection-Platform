# Breast Cancer Detection AI Platform

## Overview
This project is a free, web-based AI platform designed to assist in breast cancer screening. It provides image analysis for medical scans, report analysis for pathology documents, and comprehensive educational resources. The platform aims to democratize early cancer detection through accurate AI analysis and patient education, utilizing real medical data verified by organizations like WHO, NIH, and cancer.org. It prioritizes user privacy by not collecting personal data or storing medical information.

## User Preferences
I prefer simple language and detailed explanations. I want iterative development and for you to ask before making major changes. Do not make changes to the folder `Z`. Do not make changes to the file `Y`.

## System Architecture

### UI/UX Decisions
The platform features a responsive design with a mobile-first approach, adapting layouts for mobile, tablet, and desktop breakpoints. It uses a modern, clean interface with glassmorphic cards for statistics and an intuitive navigation system. Key UI elements include a responsive navbar, drag-and-drop upload zones, and expandable sections for detailed information. Design emphasizes clarity, ease of use, and accessibility for medical information.

### Technical Implementations
- **Image Analysis:** Utilizes AI models like EfficientNet-B4 for classification and U-Net for segmentation. The process involves preprocessing (windowing, CLAHE, noise reduction), segmentation to identify areas of interest, classification (benign vs. malignant), confidence scoring, and heatmap generation for explainability.
- **Report Analysis:** Employs OCR for text extraction from PDFs/images and natural language processing for medical entity recognition (e.g., BI-RADS, tumor type, receptor status). It structures findings and simplifies medical jargon.
- **Results Presentation:** Provides an overall summary with risk stratification, multi-position image visualization with detailed characteristics, and a combined view. Results are exportable as comprehensive PDF reports, optionally including original images or reports.
- **Dashboard:** Allows users to view and manage their analysis history, with filtering, sorting, and export options.
- **Educational Resources:** Presents verified medical information in an accessible, expandable card format, with search functionality and external resource links.

### Feature Specifications
- **Landing Page:** Hero section with CTAs, real-time statistics from verified sources, "How It Works" section, dual analysis mode selection, comprehensive educational resources, and a medical disclaimer.
- **Analysis Pages (`/analyze/image`, `/analyze/report`):** Dedicated upload interfaces for medical images (JPG, PNG, DICOM, TIFF) and reports (PDF, JPG, PNG, text input), with guidelines for optimal results.
- **Results Page (`/results/{id}`):** Displays analysis summary, detailed position-by-position findings, image overlays, and actions to download reports or re-analyze.
- **PDF Report Generation:** Creates multi-page PDF reports including executive summary, detailed position analysis with images, combined view, educational references, and legal disclaimers. Options for downloading with original images or reports.
- **Dashboard (`/dashboard`):** Personalized overview of all past analyses with options to view, re-analyze, download, or delete reports.
- **About/Legal Page (`/about`):** Details the platform's mission, technical stack, accuracy statement, data privacy policy, and lists all medical data sources and references.

## External Dependencies
- **Frontend:** React.js, Tailwind CSS
- **Backend:** Express.js, Node.js
- **AI Models:** OpenAI Vision API (for image processing and analysis), Tesseract.js (for OCR)
- **Database:** PostgreSQL (Replit Database)
- **Hosting:** Replit (free tier)
- **Medical Data Sources:** World Health Organization (WHO), National Institutes of Health (NIH), American Cancer Society, Cancer.gov, BreastCancer.org, Radiology Assistant (for BI-RADS classification). All statistics and medical information are sourced and verified from these organizations.