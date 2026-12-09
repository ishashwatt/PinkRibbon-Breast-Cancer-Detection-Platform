import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export function Footer() {
  return (
    <footer className="bg-secondary/40 border-t border-border/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h3 className="font-serif text-xl text-foreground">Pink Ribbon</h3>
            <p className="text-xs text-muted-foreground mt-1">
              AI-assisted breast screening &amp; pathology clarity.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-sm">
            <Link href="/analyze/image" className="text-foreground/80 hover:text-primary transition-colors">
              Analyze Image
            </Link>
            <Link href="/analyze/report" className="text-foreground/80 hover:text-primary transition-colors">
              Analyze Report
            </Link>
            <Link href="/dashboard" className="text-foreground/80 hover:text-primary transition-colors">
              Dashboard
            </Link>
            <Link href="/about" className="text-foreground/80 hover:text-primary transition-colors">
              About
            </Link>
          </div>

          <div>
            <Link href="/resources">
              <Button variant="outline" size="sm" className="rounded-full">
                Resources
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
