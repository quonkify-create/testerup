import { Button } from '@/components/ui/button';
import { Sparkles } from 'lucide-react';

interface HeroSectionProps {
  onGetStarted: () => void;
}

const HeroSection = ({ onGetStarted }: HeroSectionProps) => {
  return (
    <section className="relative min-h-[30vh] flex flex-col items-center justify-center px-6 text-center pt-8">
      {/* Background glow effect */}
      <div className="absolute inset-0 bg-gradient-glow opacity-30 rounded-full blur-3xl animate-glow-pulse" />
      
      <div className="relative z-10 max-w-4xl mx-auto space-y-8 animate-float-up">
        {/* Sparkle icon */}
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-r from-primary to-accent shadow-glow-strong mb-6">
          <Sparkles className="w-10 h-10 text-white" />
        </div>

        {/* Main headline */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight">
          <span className="glow-text bg-gradient-to-r from-white via-primary-glow to-accent-glow bg-clip-text text-transparent">
            Get Paid to Test
          </span>
          <br />
          <span className="text-white">
            Apps & Games
          </span>
        </h1>

        {/* Subheadline */}
        <p className="text-xl md:text-2xl lg:text-3xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
          Join thousands earning real money by testing apps, websites, and digital products. 
          <span className="text-primary glow-text font-semibold"> Your opinion pays.</span>
        </p>

        {/* Earnings highlight */}
        <div className="inline-flex items-center gap-4 px-8 py-4 rounded-2xl glow-card">
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-primary glow-text">$120+</div>
            <div className="text-sm text-muted-foreground">Per Test</div>
          </div>
          <div className="w-px h-12 bg-border opacity-50" />
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-accent glow-text">24/7</div>
            <div className="text-sm text-muted-foreground">Available</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;