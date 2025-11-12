import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, Sparkles } from "lucide-react";
import heroBackground from "@assets/generated_images/Futuristic_AI_tech_background_8bb2eda2.png";

export default function HeroSection() {
  const [projectInput, setProjectInput] = useState("");

  const handleStartProject = () => {
    console.log("Starting project with:", projectInput);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBackground})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/95 via-background/80 to-background" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-8 animate-float">
          <Sparkles className="w-4 h-4 text-accent" />
          <span className="text-sm font-medium text-accent">AI-Powered Development</span>
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold mb-6 leading-tight">
          <span className="gradient-text">Dream It.</span>
          <br />
          <span className="gradient-text">Launch It.</span>
          <br />
          <span className="gradient-text">Monetize It.</span>
        </h1>

        <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-12">
          Build the future with our AI-powered coding platform. Plan, write, test, deploy, and earn with intelligent assistance.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-2xl mx-auto mb-8">
          <div className="w-full sm:flex-1">
            <Input
              type="text"
              placeholder="Describe your project idea..."
              value={projectInput}
              onChange={(e) => setProjectInput(e.target.value)}
              className="h-12 text-base bg-card border-primary/20 focus:border-primary"
              data-testid="input-project-idea"
            />
          </div>
          <Button
            size="lg"
            className="w-full sm:w-auto h-12 px-8 animate-glow"
            onClick={handleStartProject}
            data-testid="button-start-building"
          >
            Start Building
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Button variant="outline" size="lg" className="backdrop-blur-sm" data-testid="button-import-figma">
            Import from Figma
          </Button>
          <Button variant="outline" size="lg" className="backdrop-blur-sm" data-testid="button-import-github">
            Import from GitHub
          </Button>
        </div>

        <p className="text-sm text-muted-foreground mt-8">
          No credit card required • Free 14-day trial • Cancel anytime
        </p>
      </div>
    </section>
  );
}
