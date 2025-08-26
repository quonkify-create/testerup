import { MapPin, Check, ArrowRight, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface LocationNoticeProps {
  onGetStarted: () => void;
}

const LocationNotice = ({ onGetStarted }: LocationNoticeProps) => {
  const countries = [
    { code: "US", name: "United States", flag: "🇺🇸" },
    { code: "UK", name: "United Kingdom", flag: "🇬🇧" },
    { code: "CA", name: "Canada", flag: "🇨🇦" },
    { code: "AU", name: "Australia", flag: "🇦🇺" }
  ];

  return (
    <section className="relative py-16 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Background glow */}
        <div className="absolute inset-0 bg-gradient-to-r from-accent/20 to-primary/20 rounded-3xl blur-2xl opacity-50" />
        
        <div className="relative glow-card rounded-3xl p-8 md:p-12 text-center space-y-8">
          {/* Icon */}
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-r from-accent to-primary shadow-glow-strong">
            <MapPin className="w-10 h-10 text-white" />
          </div>

          {/* Main notice */}
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
              <span className="glow-text text-accent">Exclusive Access</span>
              <br />
              <span className="text-foreground">Available in Select Regions</span>
            </h2>
            
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              This premium testing opportunity is currently available to residents of:
            </p>
          </div>

          {/* Countries grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
            {countries.map((country) => (
              <div 
                key={country.code}
                className="flex flex-col items-center p-6 rounded-2xl bg-secondary/30 border border-primary/20 hover:border-primary/40 hover:shadow-glow transition-all duration-300"
              >
                <div className="text-4xl mb-3">{country.flag}</div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-primary" />
                  <span className="text-sm font-medium text-foreground">{country.name}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Fine print */}
          <p className="text-base text-muted-foreground border-t border-border/30 pt-6">
            Geographic restrictions are in place to ensure the highest quality testing experience 
            and compliance with local regulations.
          </p>

          {/* Second CTA Button */}
          <div className="pt-8">
            <Button
              variant="hero"
              size="lg"
              onClick={onGetStarted}
              className="group"
            >
              <Zap className="w-5 h-5 mr-2 group-hover:animate-pulse" />
              Join TesterUp Now
              <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationNotice;