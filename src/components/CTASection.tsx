import { Button } from '@/components/ui/button';
import { ArrowRight, Zap } from 'lucide-react';

interface CTASectionProps {
  onGetStarted: () => void;
}

const CTASection = ({ onGetStarted }: CTASectionProps) => {
  return (
    <section className="relative py-8 px-6">
      <div className="max-w-2xl mx-auto text-center space-y-8">
        {/* CTA Button - easily customizable */}
        <div className="relative">
          {/* Glow background */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 rounded-3xl blur-2xl animate-glow-pulse" />
          
          <Button
            variant="hero"
            size="xl"
            onClick={onGetStarted}
            className="relative group"
          >
            <Zap className="w-6 h-6 mr-3 group-hover:animate-pulse" />
            Start Earning Now
            <ArrowRight className="w-6 h-6 ml-3 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>

        {/* Supporting text */}
        <p className="text-lg text-muted-foreground">
          No experience required • Available worldwide • Instant payouts
        </p>
      </div>
    </section>
  );
};

export default CTASection;