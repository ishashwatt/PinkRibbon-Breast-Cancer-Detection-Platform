import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export function Footer() {
  return (
    <footer className="bg-slate-50 dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Left - Branding */}
          <div>
            <h3 className="font-bold text-foreground">Pink Ribbon</h3>
          </div>

          {/* Center - Quick Links */}
          <div className="flex flex-col md:flex-row gap-6">
            <Link href="/analyze/image">
              <p className="text-sm text-primary font-medium hover:text-primary/80 transition-colors cursor-pointer">Analyse Image</p>
            </Link>
            <Link href="/analyze/report">
              <p className="text-sm text-primary font-medium hover:text-primary/80 transition-colors cursor-pointer">Analyse Report</p>
            </Link>
          </div>

          {/* Right - Resources Button */}
          <div>
            <Link href="/resources">
              <Button variant="outline" size="sm">
                Resources
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
