import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, BarChart3, LogOut, User as UserIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location, navigate] = useLocation();
  const { user, logout } = useAuth();

  const isActive = (path: string) => location === path;

  const handleLogout = () => {
    logout();
    setMobileMenuOpen(false);
    navigate("/");
  };

  return (
    <nav className="sticky top-0 z-50 bg-background/85 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Brand */}
          <Link href="/" className="flex items-center gap-2.5 group" data-testid="link-home">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="w-6 h-6 text-primary transition-transform group-hover:scale-105"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 13c-2.5-3.2-4-5.5-4-7.5a4 4 0 0 1 8 0c0 2-1.5 4.3-4 7.5Z" />
              <path d="M12 13l-4.5 7.5" />
              <path d="M12 13l4.5 7.5" />
            </svg>
            <span className="font-serif text-2xl tracking-tight text-foreground group-hover:text-primary transition-colors">
              Pink Ribbon
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            <div className="relative group">
              <Button variant="ghost" size="sm" className="flex items-center gap-2">
                Screening
              </Button>
              <div className="absolute left-0 mt-1 w-60 bg-background/95 backdrop-blur-lg rounded-xl shadow-lg border border-border opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-20 overflow-hidden">
                <Link href="/analyze/image">
                  <button className="w-full px-5 py-3 text-left hover:bg-secondary/70 text-sm font-medium transition-colors">
                    Image Analysis
                    <p className="text-xs text-muted-foreground mt-0.5">Mammograms, DICOM &amp; Histology</p>
                  </button>
                </Link>
                <Link href="/analyze/report">
                  <button className="w-full px-5 py-3 text-left hover:bg-secondary/70 border-t border-border text-sm font-medium transition-colors">
                    Report Analysis
                    <p className="text-xs text-muted-foreground mt-0.5">PDF &amp; Pathology Reports</p>
                  </button>
                </Link>
              </div>
            </div>

            <Link href="/resources">
              <Button variant="ghost" size="sm" className={isActive("/resources") ? "bg-secondary text-primary" : ""}>
                Resources
              </Button>
            </Link>

            <Link href="/about">
              <Button variant="ghost" size="sm" className={isActive("/about") ? "bg-secondary text-primary" : ""}>
                About
              </Button>
            </Link>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2 md:gap-3">
            <Link href="/dashboard">
              <Button
                variant="ghost"
                size="sm"
                className={isActive("/dashboard") ? "bg-secondary text-primary" : ""}
              >
                <BarChart3 className="w-4 h-4 md:mr-2" />
                <span className="hidden md:inline">Dashboard</span>
              </Button>
            </Link>

            {user ? (
              <div className="hidden md:flex items-center gap-2 pl-2 border-l border-border">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground px-2.5 py-1 rounded-full bg-secondary">
                  <UserIcon className="w-3.5 h-3.5 text-primary" />
                  {user.name}
                </span>
                <Button variant="ghost" size="sm" onClick={handleLogout} title="Sign out">
                  <LogOut className="w-4 h-4" />
                </Button>
              </div>
            ) : (
              <Link href="/auth" className="hidden md:inline-flex">
                <Button size="sm" className="rounded-full px-4">
                  Sign In
                </Button>
              </Link>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-md hover:bg-secondary transition-colors"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4 pt-2 border-t border-border space-y-1">
            <Link href="/analyze/image" onClick={() => setMobileMenuOpen(false)}>
              <Button variant="ghost" size="sm" className="w-full justify-start">
                Image Analysis
              </Button>
            </Link>
            <Link href="/analyze/report" onClick={() => setMobileMenuOpen(false)}>
              <Button variant="ghost" size="sm" className="w-full justify-start">
                Report Analysis
              </Button>
            </Link>
            <Link href="/resources" onClick={() => setMobileMenuOpen(false)}>
              <Button variant="ghost" size="sm" className="w-full justify-start">
                Resources
              </Button>
            </Link>
            <Link href="/about" onClick={() => setMobileMenuOpen(false)}>
              <Button variant="ghost" size="sm" className="w-full justify-start">
                About
              </Button>
            </Link>
            {user ? (
              <Button variant="ghost" size="sm" className="w-full justify-start text-destructive" onClick={handleLogout}>
                Sign Out ({user.name})
              </Button>
            ) : (
              <Link href="/auth" onClick={() => setMobileMenuOpen(false)}>
                <Button size="sm" className="w-full mt-2">
                  Sign In / Create Account
                </Button>
              </Link>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
