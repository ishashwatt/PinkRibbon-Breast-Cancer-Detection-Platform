import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-slate-50 dark:bg-slate-900 border-t border-slate-200/50 dark:border-slate-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="font-bold text-lg mb-2">HealthScreen AI</h3>
            <p className="text-sm text-muted-foreground">
              Early Detection. Accurate Analysis. Better Health.
            </p>
            <p className="text-xs text-muted-foreground mt-3">
              © 2024 HealthScreen AI - Free & Open Source
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="text-muted-foreground hover:text-foreground">Home</Link></li>
              <li><Link href="/analyze/image" className="text-muted-foreground hover:text-foreground">Analyze Image</Link></li>
              <li><Link href="/analyze/report" className="text-muted-foreground hover:text-foreground">Analyze Report</Link></li>
              <li><Link href="/dashboard" className="text-muted-foreground hover:text-foreground">Dashboard</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/resources" className="text-muted-foreground hover:text-foreground">Educational Guide</Link></li>
              <li><a href="https://www.cancer.org" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground">Cancer.org</a></li>
              <li><a href="https://www.who.int" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground">WHO Resources</a></li>
              <li><a href="https://www.cancer.gov" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground">Cancer.gov</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about#terms" className="text-muted-foreground hover:text-foreground">Terms of Service</Link></li>
              <li><Link href="/about#privacy" className="text-muted-foreground hover:text-foreground">Privacy Policy</Link></li>
              <li><Link href="/about#disclaimer" className="text-muted-foreground hover:text-foreground">Disclaimer</Link></li>
              <li><Link href="/about" className="text-muted-foreground hover:text-foreground">About Us</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-200 dark:border-slate-800 pt-8">
          <p className="text-xs text-muted-foreground text-center">
            Built with verified medical data from WHO, NIH, and cancer.org
          </p>
        </div>
      </div>
    </footer>
  );
}
