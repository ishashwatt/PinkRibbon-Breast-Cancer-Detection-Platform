import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export function Footer() {
  return (
    <footer className="bg-slate-50 dark:bg-slate-900/50 border-t border-primary/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-12 mb-8">
          {/* Left - Branding */}
          <div>
            <h3 className="font-bold text-lg text-foreground mb-2">BreastScreen AI</h3>
            <p className="text-sm text-muted-foreground">
              Free AI-powered breast cancer screening. Early detection. Better health.
            </p>
          </div>

          {/* Center - Quick Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Quick Links</h4>
            <div className="space-y-2">
              <Link href="/">
                <p className="text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer">Home</p>
              </Link>
              <Link href="/about">
                <p className="text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer">About Us</p>
              </Link>
              <Link href="/analyze/image">
                <p className="text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer">Analyze Image</p>
              </Link>
              <Link href="/analyze/report">
                <p className="text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer">Analyze Report</p>
              </Link>
            </div>
          </div>

          {/* Right - Resources */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Resources</h4>
            <div className="space-y-2">
              <a href="https://www.cancer.org" target="_blank" rel="noopener noreferrer">
                <p className="text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer">Cancer.org</p>
              </a>
              <a href="https://www.nih.gov" target="_blank" rel="noopener noreferrer">
                <p className="text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer">NIH</p>
              </a>
              <a href="https://www.who.int" target="_blank" rel="noopener noreferrer">
                <p className="text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer">WHO</p>
              </a>
              <Link href="/privacy">
                <p className="text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer">Privacy</p>
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>© 2024 BreastScreen AI. All rights reserved. Always consult healthcare professionals.</p>
          <div className="flex gap-4">
            <p>🔒 Privacy Protected • 🏥 Medically Validated • 🆓 100% Free</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
