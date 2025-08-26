import { useEffect, useState } from 'react';

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  color: string;
}

const ParticleBackground = () => {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const colors = [
      'hsl(348 91% 58%)', // Primary red
      'hsl(240 100% 70%)', // Accent blue  
      'hsl(180 100% 70%)', // Accent cyan
    ];

    const createParticle = (id: number): Particle => ({
      id,
      x: Math.random() * 100,
      y: 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 6 + 8, // 8-14 seconds
      color: colors[Math.floor(Math.random() * colors.length)],
    });

    // Initial particles
    const initialParticles = Array.from({ length: 12 }, (_, i) => ({
      ...createParticle(i),
      y: Math.random() * 100, // Start at random positions
    }));
    setParticles(initialParticles);

    // Add new particles periodically
    const interval = setInterval(() => {
      setParticles(prev => {
        const newId = Date.now();
        const newParticle = createParticle(newId);
        
        // Remove old particles and add new one
        const filtered = prev.filter(p => Date.now() - p.id < p.duration * 1000);
        return [...filtered, newParticle];
      });
    }, 2000); // New particle every 2 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="particles-bg">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="particle"
          style={{
            left: `${particle.x}%`,
            '--duration': `${particle.duration}s`,
            background: `radial-gradient(circle, ${particle.color}40 0%, transparent 70%)`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
          } as React.CSSProperties}
        />
      ))}
    </div>
  );
};

export default ParticleBackground;