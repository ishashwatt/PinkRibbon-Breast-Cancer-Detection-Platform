import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Heart, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  const isActive = (path: string) => location === path;

  return (
    <nav className="sticky top-0 z-50 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-primary/20 dark:border-primary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group" title="Go to Home" data-testid="link-home">
            <span className="font-bold text-foreground text-[19px] group-hover:text-primary/80 transition-colors cursor-pointer">Pink Ribbon</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {/* Features Dropdown */}
            <div className="relative group">
              <Button
                variant="ghost"
                size="sm"
                className="flex items-center gap-2"
              >
                Features
              </Button>
              <div className="absolute left-0 mt-0 w-56 bg-white/95 dark:bg-slate-900/95 backdrop-blur-lg rounded-2xl shadow-xl border border-primary/20 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10">
                <Link href="/analyze/image" onClick={() => setMobileMenuOpen(false)}>
                  <button className="w-full px-6 py-3 text-left hover:bg-primary/10 first:rounded-t-2xl text-sm font-medium transition-colors">
                    Image Analysis
                    <p className="text-xs text-muted-foreground mt-1">Mammograms & Medical Images</p>
                  </button>
                </Link>
                <Link href="/analyze/report" onClick={() => setMobileMenuOpen(false)}>
                  <button className="w-full px-6 py-3 text-left hover:bg-primary/10 last:rounded-b-2xl border-t border-primary/10 text-sm font-medium transition-colors">
                    Report Analysis
                    <p className="text-xs text-muted-foreground mt-1">Pathology & Medical Reports</p>
                  </button>
                </Link>
              </div>
            </div>

            <Link href="/about">
              <Button 
                variant="ghost" 
                size="sm"
                className={isActive("/about") ? "bg-primary/10 text-primary" : ""}
              >
                About
              </Button>
            </Link>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2 md:gap-4">
            <Link href="/dashboard">
              <Button 
                variant="ghost" 
                size="sm"
                className={isActive("/dashboard") ? "bg-primary/10 text-primary" : ""}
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
          <div className="md:hidden pb-4 border-t border-primary/10">
            <Link href="/analyze/image" onClick={() => setMobileMenuOpen(false)}>
              <Button variant="ghost" size="sm" className="w-full justify-start mb-2 text-left">
                <span>Image Analysis</span>
              </Button>
            </Link>
            <Link href="/analyze/report" onClick={() => setMobileMenuOpen(false)}>
              <Button variant="ghost" size="sm" className="w-full justify-start mb-2">
                Report Analysis
              </Button>
            </Link>
            <Link href="/about" onClick={() => setMobileMenuOpen(false)}>
              <Button variant="ghost" size="sm" className="w-full justify-start mb-2">
                About
              </Button>
            </Link>
            <Link href="/dashboard" onClick={() => setMobileMenuOpen(false)}>
              <Button variant="ghost" size="sm" className="w-full justify-start">
                Dashboard
              </Button>
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
