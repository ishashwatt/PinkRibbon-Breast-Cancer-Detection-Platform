import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";

export default function ResourcesPage() {
  const resources = [
    {
      id: "1",
      title: "What is Breast Cancer?",
      description: "Definition, epidemiology, and key facts",
      content: [
        "Breast cancer is a malignant tumor that develops in breast tissue.",
        "Global incidence: 2.3 million cases annually (WHO, 2022)",
        "Prevalence: 1 in 8 women in developed countries",
        "Mortality: 685,000 deaths annually worldwide",
        "Types vary by invasiveness, stage, and hormone sensitivity",
      ],
      link: "https://www.who.int/news-room/fact-sheets/detail/breast-cancer",
    },
    {
      id: "2",
      title: "Breast Cancer Types",
      description: "Understanding different classifications",
      content: [
        "Invasive Ductal Carcinoma (IDC): 70-80% of all cases",
        "Invasive Lobular Carcinoma (ILC): 10-15% of all cases",
        "Ductal Carcinoma In Situ (DCIS): Non-invasive/pre-cancerous",
        "Inflammatory Breast Cancer: Rare (1%) but aggressive",
        "Triple-Negative Breast Cancer: More treatment-resistant",
      ],
      link: "https://www.cancer.gov/types/breast",
    },
    {
      id: "3",
      title: "Risk Factors & Causes",
      description: "What increases breast cancer risk",
      content: [
        "Age: Risk increases significantly after age 50",
        "Family history: BRCA1/BRCA2 gene mutations",
        "Reproductive history: Menopause, pregnancy, breastfeeding duration",
        "Hormone therapy: HRT increases risk by ~26%",
        "Lifestyle: Alcohol (7% per drink), obesity, smoking",
        "Prior cancer: History increases recurrence risk",
      ],
      link: "https://www.cancer.gov/types/breast/risk-factors",
    },
    {
      id: "4",
      title: "Prevention & Early Detection",
      description: "Reducing risk and detecting early",
      content: [
        "Self-examination: Monthly breast self-checks recommended",
        "Clinical exams: Annual professional assessment after age 40",
        "Screening guidelines: Ages vary (40-50+ depending on risk)",
        "Lifestyle: Exercise 150+ min/week, limit alcohol, maintain healthy weight",
        "Family screening: First-degree relatives of cancer patients",
        "Genetic testing: If family history or age <50 at diagnosis",
      ],
      link: "https://www.cancer.org/cancer/breast-cancer/screening-tests-and-early-detection.html",
    },
    {
      id: "5",
      title: "Detection & Screening Methods",
      description: "Different imaging and diagnostic tools",
      content: [
        "Mammography (2D): Standard screening, ~85-90% sensitive",
        "Tomosynthesis (3D): Improved detection, especially in dense breast tissue",
        "Ultrasound: Best for dense breasts, evaluates masses",
        "MRI: High sensitivity (94-99%), used for high-risk patients",
        "Clinical exam: Manual palpation by healthcare provider",
        "Self-exam: Monthly checks increase awareness of changes",
      ],
      link: "https://www.cancer.gov/types/breast/detection-diagnosis-staging",
    },
    {
      id: "6",
      title: "Understanding BI-RADS Classification",
      description: "Radiological Assessment and Diagnostic System",
      content: [
        "BI-RADS 0: Incomplete - Requires additional imaging",
        "BI-RADS 1: Normal - 0% cancer risk",
        "BI-RADS 2: Benign findings - 0% cancer risk",
        "BI-RADS 3: Probably Benign - 0-2% risk, follow-up in 6 months",
        "BI-RADS 4: Suspicious - 4-95% risk, biopsy recommended",
        "BI-RADS 5: Malignant - 95%+ cancer, immediate action needed",
        "BI-RADS 6: Known Cancer - Confirmed malignancy",
      ],
      link: "https://www.radiologyassistant.nl/en/p55a8bb41ea94d/breast/bi-rads",
    },
    {
      id: "7",
      title: "Treatment Options",
      description: "Comprehensive breast cancer treatment",
      content: [
        "Surgery: Lumpectomy (breast-conserving) or mastectomy (removal)",
        "Radiation: Kills cancer cells, often after surgery",
        "Chemotherapy: Systemic treatment, multiple drug combinations",
        "Hormone therapy: For ER+ cancers, typically 5-10 years",
        "Targeted therapy: Herceptin (HER2+), CDK inhibitors, TKIs",
        "Immunotherapy: Checkpoint inhibitors for eligible patients",
        "Combination approaches: Often used based on stage and type",
      ],
      link: "https://www.cancer.gov/types/breast/treatment",
    },
    {
      id: "8",
      title: "When to See a Doctor & Next Steps",
      description: "Professional medical consultation guide",
      content: [
        "Symptoms requiring immediate attention: Lumps, dimpling, discharge",
        "Follow-up timelines: Depend on findings (1 week to 3 months)",
        "Questions to ask your doctor: Diagnosis, stage, treatment options",
        "Preparing for appointments: Bring previous imaging, list symptoms",
        "Clinical trial options: May be available for specific subtypes",
        "Second opinions: Recommended for all cancer diagnoses",
        "Support resources: Support groups, counseling, financial assistance",
      ],
      link: "https://www.cancer.org/cancer/managing-cancer-care/finding-and-paying-for-treatment.html",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-1 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-4xl font-bold mb-4">Educational Resources</h1>
            <p className="text-lg text-muted-foreground">
              Comprehensive guide to breast cancer detection, treatment, and prevention.
              All information sourced from verified medical authorities.
            </p>
          </div>

          {/* Resource Accordion */}
          <Accordion type="single" collapsible className="space-y-4">
            {resources.map((resource) => (
              <Card key={resource.id}>
                <AccordionItem value={resource.id}>
                  <AccordionTrigger className="px-6 py-4 hover:no-underline">
                    <div className="text-left">
                      <h3 className="font-semibold text-lg">{resource.title}</h3>
                      <p className="text-sm text-muted-foreground">{resource.description}</p>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-6 space-y-4">
                    <div className="space-y-2">
                      {resource.content.map((item, idx) => (
                        <div key={idx} className="flex gap-3">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0 mt-2" />
                          <p className="text-sm text-foreground">{item}</p>
                        </div>
                      ))}
                    </div>
                    <a href={resource.link} target="_blank" rel="noopener noreferrer">
                      <Button variant="outline" size="sm" className="flex items-center gap-2">
                        Learn More <ExternalLink className="w-4 h-4" />
                      </Button>
                    </a>
                  </AccordionContent>
                </AccordionItem>
              </Card>
            ))}
          </Accordion>

          {/* Verified Sources */}
          <Card className="mt-12 bg-slate-50 dark:bg-slate-900/50">
            <CardHeader>
              <CardTitle>Verified Medical Sources</CardTitle>
              <CardDescription>All information sourced from authoritative medical organizations</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <a href="https://www.who.int" target="_blank" rel="noopener noreferrer" className="block p-3 hover-elevate rounded border border-slate-200 dark:border-slate-800">
                <p className="font-semibold text-sm flex items-center gap-2">
                  World Health Organization (WHO) <ExternalLink className="w-3 h-3" />
                </p>
                <p className="text-xs text-muted-foreground">Global cancer statistics and guidelines</p>
              </a>
              <a href="https://www.cancer.gov" target="_blank" rel="noopener noreferrer" className="block p-3 hover-elevate rounded border border-slate-200 dark:border-slate-800">
                <p className="font-semibold text-sm flex items-center gap-2">
                  National Cancer Institute (cancer.gov) <ExternalLink className="w-3 h-3" />
                </p>
                <p className="text-xs text-muted-foreground">U.S. comprehensive cancer information</p>
              </a>
              <a href="https://www.cancer.org" target="_blank" rel="noopener noreferrer" className="block p-3 hover-elevate rounded border border-slate-200 dark:border-slate-800">
                <p className="font-semibold text-sm flex items-center gap-2">
                  American Cancer Society <ExternalLink className="w-3 h-3" />
                </p>
                <p className="text-xs text-muted-foreground">Patient-focused cancer education and support</p>
              </a>
              <a href="https://www.breastcancer.org" target="_blank" rel="noopener noreferrer" className="block p-3 hover-elevate rounded border border-slate-200 dark:border-slate-800">
                <p className="font-semibold text-sm flex items-center gap-2">
                  BreastCancer.org <ExternalLink className="w-3 h-3" />
                </p>
                <p className="text-xs text-muted-foreground">Breast cancer-specific clinical information</p>
              </a>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
}
