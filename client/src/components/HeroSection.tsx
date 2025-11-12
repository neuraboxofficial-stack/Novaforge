import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, Sparkles } from "lucide-react";

export default function HeroSection() {
  const [projectInput, setProjectInput] = useState("");

  const handleStartProject = () => {
    console.log("Starting project with:", projectInput);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 bg-gradient-to-b from-background via-background to-muted/30">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-primary/5 to-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-8 animate-float">
          <Sparkles className="w-4 h-4 text-accent" />
          <span className="text-sm font-medium text-accent">Powered by LumixCore Technology</span>
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold mb-6 leading-tight">
          <span className="gradient-text">Dream It.</span>
          <br />
          <span className="gradient-text">Launch It.</span>
          <br />
          <span className="gradient-text">Monetize It.</span>
        </h1>

        <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-12">
          Build the future with LumixCore technology. Plan, write, test, deploy, and earn with intelligent assistance.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-2xl mx-auto mb-8">
          <div className="w-full sm:flex-1">
            <Input
              type="text"
              placeholder="What can I build for you today?"
              value={projectInput}
              onChange={(e) => setProjectInput(e.target.value)}
              className="h-14 text-base bg-card border-primary/20 focus:border-primary shadow-lg"
              data-testid="input-project-idea"
            />
          </div>
          <Button
            size="lg"
            className="w-full sm:w-auto h-14 px-8 animate-glow text-base"
            onClick={handleStartProject}
            data-testid="button-start-building"
          >
            Start Building
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-8">
          <Button variant="outline" size="lg" className="h-12" data-testid="button-import-figma">
            Import from Figma
          </Button>
          <Button variant="outline" size="lg" className="h-12" data-testid="button-import-github">
            Import from GitHub
          </Button>
        </div>

        <p className="text-sm text-muted-foreground">
          No credit card required • Free 14-day trial • Cancel anytime
        </p>
      </div>
    </section>
  );
}
