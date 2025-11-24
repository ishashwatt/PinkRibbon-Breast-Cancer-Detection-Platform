import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Home, BarChart3, BookOpen, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  const isActive = (path: string) => location === path;

  return (
    <nav className="sticky top-0 z-50 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-200/50 dark:border-slate-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 hover-elevate">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center">
              <span className="text-white font-bold text-lg">H</span>
            </div>
            <span className="font-bold text-lg hidden sm:inline text-foreground">
              HealthScreen
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            <DropdownMenu />
            <Link href="/?section=features">
              <Button 
                variant="ghost" 
                size="sm"
                className={isActive("/?section=features") ? "bg-slate-100 dark:bg-slate-800" : ""}
              >
                Features
              </Button>
            </Link>
            <Link href="/?section=how-it-works">
              <Button 
                variant="ghost" 
                size="sm"
                className={isActive("/?section=how-it-works") ? "bg-slate-100 dark:bg-slate-800" : ""}
              >
                How It Works
              </Button>
            </Link>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2 md:gap-4">
            <Link href="/dashboard">
              <Button 
                variant="ghost" 
                size="sm"
                className={isActive("/dashboard") ? "bg-slate-100 dark:bg-slate-800" : ""}
              >
                <BarChart3 className="w-4 h-4 md:mr-2" />
                <span className="hidden md:inline">Dashboard</span>
              </Button>
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 hover-elevate rounded-md"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4 border-t border-slate-200/50 dark:border-slate-800/50">
            <DropdownMenu />
            <Link href="/?section=features" onClick={() => setMobileMenuOpen(false)}>
              <Button variant="ghost" size="sm" className="w-full justify-start mb-2">
                Features
              </Button>
            </Link>
            <Link href="/?section=how-it-works" onClick={() => setMobileMenuOpen(false)}>
              <Button variant="ghost" size="sm" className="w-full justify-start mb-2">
                How It Works
              </Button>
            </Link>
            <Link href="/resources" onClick={() => setMobileMenuOpen(false)}>
              <Button variant="ghost" size="sm" className="w-full justify-start mb-2">
                <BookOpen className="w-4 h-4 mr-2" />
                Resources
              </Button>
            </Link>
            <Link href="/about" onClick={() => setMobileMenuOpen(false)}>
              <Button variant="ghost" size="sm" className="w-full justify-start">
                <FileText className="w-4 h-4 mr-2" />
                About
              </Button>
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}

function DropdownMenu() {
  return (
    <div className="relative group">
      <Button
        variant="default"
        size="sm"
        className="flex items-center gap-2"
      >
        Start Analysis ▼
      </Button>
      <div className="absolute left-0 mt-0 w-48 bg-white dark:bg-slate-900 rounded-lg shadow-lg border border-slate-200 dark:border-slate-800 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10">
        <Link href="/analyze/image">
          <button className="w-full px-4 py-2 text-left hover:bg-slate-100 dark:hover:bg-slate-800 first:rounded-t-lg">
            Analyze Image
          </button>
        </Link>
        <Link href="/analyze/report">
          <button className="w-full px-4 py-2 text-left hover:bg-slate-100 dark:hover:bg-slate-800 last:rounded-b-lg border-t border-slate-200 dark:border-slate-800">
            Analyze Report
          </button>
        </Link>
      </div>
    </div>
  );
}
