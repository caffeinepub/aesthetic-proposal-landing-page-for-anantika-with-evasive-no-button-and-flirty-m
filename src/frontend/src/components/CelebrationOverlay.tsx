import { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

interface Particle {
  id: number;
  type: 'confetti' | 'heart';
  x: number;
  y: number;
  rotation: number;
  delay: number;
  duration: number;
  color?: string;
  origin: 'top' | 'left' | 'right';
}

const CONFETTI_COLORS = [
  'oklch(0.75 0.25 330)', // pink
  'oklch(0.70 0.25 320)', // purple
  'oklch(0.80 0.20 340)', // light pink
  'oklch(0.65 0.22 310)', // deep purple
  'oklch(0.85 0.15 350)', // pale pink
];

export default function CelebrationOverlay() {
  const [particles, setParticles] = useState<Particle[]>([]);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      // Minimal celebration for reduced motion
      const minimalParticles: Particle[] = Array.from({ length: 5 }, (_, i) => ({
        id: i,
        type: 'heart',
        x: 20 + i * 15,
        y: -20,
        rotation: 0,
        delay: i * 0.2,
        duration: 2,
        origin: 'top' as const,
      }));
      setParticles(minimalParticles);

      const timer = setTimeout(() => {
        setParticles([]);
      }, 2500);

      return () => clearTimeout(timer);
    }

    // Full celebration effect
    const newParticles: Particle[] = [];
    let id = 0;

    // Top particles (confetti and hearts falling down)
    for (let i = 0; i < 30; i++) {
      const isHeart = Math.random() > 0.6;
      newParticles.push({
        id: id++,
        type: isHeart ? 'heart' : 'confetti',
        x: Math.random() * 100,
        y: -20,
        rotation: Math.random() * 360,
        delay: Math.random() * 1.5,
        duration: 3 + Math.random() * 2,
        color: isHeart ? undefined : CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
        origin: 'top',
      });
    }

    // Left side particles (entering from left)
    for (let i = 0; i < 15; i++) {
      const isHeart = Math.random() > 0.5;
      newParticles.push({
        id: id++,
        type: isHeart ? 'heart' : 'confetti',
        x: -10,
        y: Math.random() * 80,
        rotation: Math.random() * 360,
        delay: Math.random() * 2,
        duration: 2.5 + Math.random() * 1.5,
        color: isHeart ? undefined : CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
        origin: 'left',
      });
    }

    // Right side particles (entering from right)
    for (let i = 0; i < 15; i++) {
      const isHeart = Math.random() > 0.5;
      newParticles.push({
        id: id++,
        type: isHeart ? 'heart' : 'confetti',
        x: 110,
        y: Math.random() * 80,
        rotation: Math.random() * 360,
        delay: Math.random() * 2,
        duration: 2.5 + Math.random() * 1.5,
        color: isHeart ? undefined : CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
        origin: 'right',
      });
    }

    setParticles(newParticles);

    // Cleanup after animation completes
    const maxDuration = Math.max(...newParticles.map(p => p.duration + p.delay));
    const cleanupTimer = setTimeout(() => {
      setParticles([]);
    }, maxDuration * 1000 + 500);

    return () => clearTimeout(cleanupTimer);
  }, [prefersReducedMotion]);

  if (particles.length === 0) return null;

  return (
    <div className="celebration-overlay pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {particles.map((particle) => {
        const animationClass = prefersReducedMotion
          ? 'celebration-particle-minimal'
          : `celebration-particle-${particle.origin}`;

        return (
          <div
            key={particle.id}
            className={`absolute ${animationClass}`}
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              animationDelay: `${particle.delay}s`,
              animationDuration: `${particle.duration}s`,
              transform: `rotate(${particle.rotation}deg)`,
            }}
          >
            {particle.type === 'heart' ? (
              <Heart
                className="h-6 w-6 fill-pink-400 text-pink-400"
                style={{ filter: 'drop-shadow(0 0 8px rgba(244, 114, 182, 0.6))' }}
              />
            ) : (
              <div
                className="h-3 w-3 rounded-sm"
                style={{
                  backgroundColor: particle.color,
                  filter: 'drop-shadow(0 0 4px rgba(255, 255, 255, 0.3))',
                }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
