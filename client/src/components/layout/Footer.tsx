import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export function Footer() {
  return (
    <footer className="bg-slate-50 dark:bg-slate-900 border-t border-slate-200/50 dark:border-slate-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Left Side */}
          <div>
            <h3 className="font-bold text-lg">HealthScreen AI</h3>
            <p className="text-sm text-muted-foreground">
              Early Detection. Accurate Analysis. Better Health.
            </p>
          </div>

          {/* Center - Resources Button */}
          <Link href="/resources">
            <Button variant="outline" size="sm">
              Resources & Education
            </Button>
          </Link>

          {/* Right Side - About */}
          <Link href="/about" className="text-sm text-muted-foreground hover:text-foreground">
            About Us
          </Link>
        </div>
      </div>
    </footer>
  );
}
