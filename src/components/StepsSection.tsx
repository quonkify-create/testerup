import { UserPlus, Smartphone, DollarSign } from 'lucide-react';
import { MapPin, Check, ArrowRight, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface StepsSectionProps {
  onGetStarted: () => void;
}

const StepsSection = ({ onGetStarted }: StepsSectionProps) => {
  const steps = [
    {
      number: "01",
      icon: UserPlus,
      title: "Sign Up",
      description: "Create your tester profile in under 2 minutes. No experience needed."
    },
    {
      number: "02", 
      icon: Smartphone,
      title: "Test & Review",
      description: "Try out apps and websites, then share your honest feedback and experience."
    },
    {
      number: "03",
      icon: DollarSign,
      title: "Get Paid",
      description: "Receive instant payments directly to your preferred payment method."
    }
  ];

  return (
    <section className="relative py-24 px-6 text-center">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold">
            <span className="glow-text text-primary">Three Simple Steps</span>
            <br />
            <span className="text-foreground">to Start Earning</span>
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
            Our streamlined process gets you earning in minutes, not days
          </p>
        </div>

        {/* Steps grid */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step, index) => (
            <div 
              key={step.number}
              className="relative group animate-slide-up"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {/* Background glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Step card */}
              <div className="relative glow-card rounded-3xl p-8 h-full text-center space-y-6 hover:border-primary/40 transition-all duration-500">
                {/* Icon */}
                <div className="flex justify-center">
                  <div className="w-16 h-16 rounded-2xl bg-secondary/50 flex items-center justify-center group-hover:shadow-glow transition-all duration-500">
                    <step.icon className="w-8 h-8 text-primary group-hover:text-primary-glow transition-colors" />
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-3">
                  <h3 className="text-2xl md:text-3xl font-bold text-foreground">
                    {step.title}
                  </h3>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Connecting line (hidden on mobile) */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-6 lg:-right-12 w-6 lg:w-12 h-px bg-gradient-to-r from-primary/50 to-accent/50" />
                )}
              </div>
            </div>
          ))}
        </div>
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
    </section>
  );
};

export default StepsSection;