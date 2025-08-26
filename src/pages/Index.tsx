import ParticleBackground from '@/components/ParticleBackground';
import VouchNotifications from '@/components/VouchNotifications';
import HeroSection from '@/components/HeroSection';
import CTASection from '@/components/CTASection';
import StepsSection from '@/components/StepsSection';
import LocationNotice from '@/components/LocationNotice';

const Index = () => {
  // This function can be easily modified to redirect to your affiliate link
  const handleGetStarted = () => {
    // TODO: Replace with your TesterUp affiliate link
    window.location.href = 'https://rewarduplevel.com/aff_c?offer_id=2414&aff_id=2898';
  };

  return (
    <div className="relative min-h-screen">
      {/* Particle background effect */}
      <ParticleBackground />
      
      {/* Vouch notifications */}
      <VouchNotifications />
      
      {/* Main content */}
      <main className="relative z-10">
        {/* Hero section with hook */}
        <HeroSection onGetStarted={handleGetStarted} />
        
        {/* Central CTA button */}
        <CTASection onGetStarted={handleGetStarted} />
        
        {/* Three steps section */}
        <StepsSection onGetStarted={handleGetStarted} />
        
        {/* Location notice */}
        <LocationNotice onGetStarted={handleGetStarted} />
      </main>
      
      {/* Background overlay for better text readability */}
      <div className="fixed inset-0 bg-gradient-primary opacity-95 -z-10" />
    </div>
  );
};

export default Index;
