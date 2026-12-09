import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { ExternalLink, HeartHandshake, ShieldCheck } from "lucide-react";

const RESOURCES = [
  {
    id: "1",
    title: "Understanding Breast Cancer",
    description: "Clear overview, global context, and why early awareness helps",
    content: [
      "Breast cancer begins when cells in breast tissue—most often in the milk ducts or lobules—grow abnormally.",
      "According to the World Health Organization (WHO), roughly 2.3 million cases are diagnosed worldwide each year.",
      "Outcomes vary widely by stage and subtype; when detected early and localized, 5-year survival rates are very high (87–99% per NCI data).",
      "Most breast lumps and imaging callbacks turn out to be benign (non-cancerous), such as cysts or fibroadenomas, which is why calm follow-up matters.",
    ],
    link: "https://www.who.int/news-room/fact-sheets/detail/breast-cancer",
  },
  {
    id: "2",
    title: "Common Breast Cancer Types & Biomarkers",
    description: "What terms like IDC, ILC, DCIS, and ER/PR/HER2 mean",
    content: [
      "Ductal Carcinoma In Situ (DCIS): Non-invasive Stage 0 cells confined inside the milk duct.",
      "Invasive Ductal Carcinoma (IDC): The most common type (~70–80% of cases), starting in a milk duct and extending into nearby tissue.",
      "Invasive Lobular Carcinoma (ILC): Starts in the milk-producing lobules (~10–15% of cases) and can feel like thickening rather than a firm lump.",
      "Receptor Status (ER, PR, HER2): Pathology tests check whether cancer cells respond to estrogen (ER), progesterone (PR), or overexpress HER2 protein—guiding targeted and hormone therapies.",
      "Triple-Negative Breast Cancer: Tests negative for ER, PR, and HER2, and is typically treated with chemotherapy, immunotherapy, or specialized clinical protocols.",
    ],
    link: "https://www.cancer.gov/types/breast",
  },
  {
    id: "3",
    title: "Understanding BI-RADS Categories",
    description: "How radiologists standardize mammogram and ultrasound findings",
    content: [
      "BI-RADS 0 (Incomplete): Additional imaging views or comparison with prior scans are needed.",
      "BI-RADS 1 (Normal): No abnormal findings; continue routine screening.",
      "BI-RADS 2 (Benign): Definite non-cancerous findings such as simple cysts or benign calcifications.",
      "BI-RADS 3 (Probably Benign): Very low likelihood of cancer (0–2%); short-interval follow-up (often 6 months) is recommended.",
      "BI-RADS 4 (Suspicious): Ranges from low (4A) to moderate (4C) suspicion; a biopsy is typically recommended for a definitive answer.",
      "BI-RADS 5 (Highly Suggestive): Findings strongly point toward malignancy; prompt biopsy and specialist consultation are advised.",
      "BI-RADS 6 (Known Malignancy): Used when cancer has already been confirmed by biopsy.",
    ],
    link: "https://www.cancer.org/cancer/types/breast-cancer/screening-tests-and-early-detection/mammograms/understanding-your-mammogram-report.html",
  },
  {
    id: "4",
    title: "Screening & Diagnostic Tools",
    description: "How mammograms, ultrasound, MRI, and biopsies work together",
    content: [
      "2D & 3D Mammography (Tomosynthesis): Primary screening tools; 3D mammography is especially helpful for dense breast tissue.",
      "Breast Ultrasound: Uses sound waves (no radiation) to evaluate a specific lump or dense tissue and distinguish fluid-filled cysts from solid masses.",
      "Breast MRI: High-sensitivity imaging often used for high-risk screening or treatment planning.",
      "Core Needle Biopsy: The definitive way to know whether an area of concern is benign or cancerous by examining a tiny tissue sample under a microscope.",
    ],
    link: "https://www.cancer.gov/types/breast/detection-diagnosis-staging",
  },
  {
    id: "5",
    title: "Risk Factors & Everyday Prevention",
    description: "Factors you cannot change and habits that support breast health",
    content: [
      "Non-modifiable factors include age (risk rises after 50), family history, inherited variants (such as BRCA1/BRCA2), and dense breast tissue.",
      "Supportive lifestyle habits: regular physical activity (150+ minutes/week), limiting alcohol, avoiding tobacco, and maintaining a balanced weight.",
      "Know your normal: report new lumps, skin dimpling, nipple retraction, or unexpected discharge to a clinician promptly.",
    ],
    link: "https://www.cancer.gov/types/breast/risk-factors",
  },
  {
    id: "6",
    title: "Preparing for Your Doctor's Appointment",
    description: "Practical steps and questions to bring to your consultation",
    content: [
      "Bring prior mammograms or pathology PDFs so your care team can compare changes over time.",
      "Helpful questions to ask: What is my BI-RADS score? Do I need additional imaging or a biopsy? What are my ER/PR/HER2 results?",
      "Consider bringing a trusted friend or family member to take notes, and never hesitate to request a second opinion.",
      "If you feel anxious while waiting for results, reach out to patient support helplines or oncology social workers for guidance.",
    ],
    link: "https://www.cancer.org/cancer/managing-cancer-care/finding-and-paying-for-treatment.html",
  },
];

export default function ResourcesPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Navbar />

      <main className="flex-1 py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-xs font-mono uppercase tracking-widest text-primary mb-2">
              Patient Education
            </p>
            <h1 className="font-serif text-4xl md:text-5xl tracking-tight mb-4">
              Trusted Breast Health Resources
            </h1>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              Clear, evidence-based information from recognized medical institutions to help you navigate screening, reports, and next steps with confidence.
            </p>
          </div>

          <div className="mb-10 rounded-2xl bg-secondary/60 border border-border p-6 flex gap-4 items-start">
            <HeartHandshake className="w-5 h-5 text-primary shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="text-sm font-medium text-foreground">Take things one step at a time</p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Reading medical reports can feel overwhelming. Most callbacks after a routine mammogram turn out to be non-cancerous, and even when follow-up is needed, early care offers the strongest outcomes.
              </p>
            </div>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {RESOURCES.map((resource) => (
              <Card key={resource.id} className="border-border/80 overflow-hidden">
                <AccordionItem value={resource.id} className="border-none">
                  <AccordionTrigger className="px-6 py-5 hover:no-underline hover:bg-secondary/30 transition-colors">
                    <div className="text-left">
                      <h3 className="font-serif text-2xl text-foreground">{resource.title}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{resource.description}</p>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-6 pt-2 space-y-5">
                    <div className="space-y-3">
                      {resource.content.map((item, idx) => (
                        <div key={idx} className="flex gap-3">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0 mt-2" />
                          <p className="text-sm text-foreground/90 leading-relaxed">{item}</p>
                        </div>
                      ))}
                    </div>
                    <a href={resource.link} target="_blank" rel="noopener noreferrer" className="inline-block">
                      <Button variant="outline" size="sm" className="rounded-full">
                        Read Official Guide
                        <ExternalLink className="w-3.5 h-3.5 ml-2 text-primary" />
                      </Button>
                    </a>
                  </AccordionContent>
                </AccordionItem>
              </Card>
            ))}
          </Accordion>

          <Card className="mt-12 bg-secondary/40 border-border/80">
            <CardHeader>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-primary" />
                <CardTitle className="font-serif text-2xl">Verified Medical Authorities</CardTitle>
              </div>
              <CardDescription>
                Explore full clinical guidelines and patient support programs directly from these organizations
              </CardDescription>
            </CardHeader>
            <CardContent className="grid sm:grid-cols-2 gap-3">
              <a
                href="https://www.who.int/news-room/fact-sheets/detail/breast-cancer"
                target="_blank"
                rel="noopener noreferrer"
                className="block p-4 rounded-xl bg-background border border-border/80 hover:border-primary/40 transition-colors"
              >
                <p className="font-semibold text-sm flex items-center gap-2">
                  World Health Organization (WHO) <ExternalLink className="w-3.5 h-3.5 text-primary" />
                </p>
                <p className="text-xs text-muted-foreground mt-1">Global breast cancer fact sheet &amp; data</p>
              </a>
              <a
                href="https://www.cancer.gov/types/breast"
                target="_blank"
                rel="noopener noreferrer"
                className="block p-4 rounded-xl bg-background border border-border/80 hover:border-primary/40 transition-colors"
              >
                <p className="font-semibold text-sm flex items-center gap-2">
                  National Cancer Institute (NCI) <ExternalLink className="w-3.5 h-3.5 text-primary" />
                </p>
                <p className="text-xs text-muted-foreground mt-1">Evidence-based screening &amp; treatment guides</p>
              </a>
              <a
                href="https://www.cancer.org/cancer/types/breast-cancer.html"
                target="_blank"
                rel="noopener noreferrer"
                className="block p-4 rounded-xl bg-background border border-border/80 hover:border-primary/40 transition-colors"
              >
                <p className="font-semibold text-sm flex items-center gap-2">
                  American Cancer Society (ACS) <ExternalLink className="w-3.5 h-3.5 text-primary" />
                </p>
                <p className="text-xs text-muted-foreground mt-1">Patient education, helplines &amp; support</p>
              </a>
              <a
                href="https://www.breastcancer.org"
                target="_blank"
                rel="noopener noreferrer"
                className="block p-4 rounded-xl bg-background border border-border/80 hover:border-primary/40 transition-colors"
              >
                <p className="font-semibold text-sm flex items-center gap-2">
                  BreastCancer.org <ExternalLink className="w-3.5 h-3.5 text-primary" />
                </p>
                <p className="text-xs text-muted-foreground mt-1">Detailed pathology &amp; community resources</p>
              </a>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
}
