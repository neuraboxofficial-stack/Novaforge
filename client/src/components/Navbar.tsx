import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-md bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <span className="text-white font-bold text-lg">AI</span>
            </div>
            <span className="font-display font-bold text-lg">CodeLaunch</span>
          </div>

          <div className="hidden md:flex items-center gap-6">
            <a href="#features" className="text-sm font-medium hover-elevate active-elevate-2 px-3 py-2 rounded-md">
              Features
            </a>
            <a href="#integrations" className="text-sm font-medium hover-elevate active-elevate-2 px-3 py-2 rounded-md">
              Integrations
            </a>
            <a href="#pricing" className="text-sm font-medium hover-elevate active-elevate-2 px-3 py-2 rounded-md">
              Pricing
            </a>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Button variant="ghost" size="sm" data-testid="button-signin">
              Sign In
            </Button>
            <Button size="sm" className="animate-glow" data-testid="button-start-free">
              Start Free
            </Button>
          </div>

          <button
            className="md:hidden p-2 hover-elevate active-elevate-2 rounded-md"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="button-menu-toggle"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t bg-background">
          <div className="px-4 py-4 space-y-3">
            <a
              href="#features"
              className="block px-3 py-2 rounded-md hover-elevate active-elevate-2 text-sm font-medium"
              onClick={() => setMobileMenuOpen(false)}
            >
              Features
            </a>
            <a
              href="#integrations"
              className="block px-3 py-2 rounded-md hover-elevate active-elevate-2 text-sm font-medium"
              onClick={() => setMobileMenuOpen(false)}
            >
              Integrations
            </a>
            <a
              href="#pricing"
              className="block px-3 py-2 rounded-md hover-elevate active-elevate-2 text-sm font-medium"
              onClick={() => setMobileMenuOpen(false)}
            >
              Pricing
            </a>
            <div className="pt-3 space-y-2 border-t">
              <Button variant="ghost" className="w-full" data-testid="button-signin-mobile">
                Sign In
              </Button>
              <Button className="w-full" data-testid="button-start-free-mobile">
                Start Free
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
