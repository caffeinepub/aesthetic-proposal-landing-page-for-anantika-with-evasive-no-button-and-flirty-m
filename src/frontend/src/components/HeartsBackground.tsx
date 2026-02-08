import { useEffect, useRef } from 'react';

export default function HeartsBackground() {
  const canvasRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    // Create floating hearts
    const container = canvasRef.current;
    const heartCount = 15;

    for (let i = 0; i < heartCount; i++) {
      const heart = document.createElement('div');
      heart.className = 'floating-heart';
      heart.innerHTML = '💜';
      
      // Random positioning and animation delay
      const left = Math.random() * 100;
      const animationDuration = 15 + Math.random() * 10;
      const animationDelay = Math.random() * 5;
      const size = 20 + Math.random() * 30;
      
      heart.style.left = `${left}%`;
      heart.style.fontSize = `${size}px`;
      heart.style.animationDuration = `${animationDuration}s`;
      heart.style.animationDelay = `${animationDelay}s`;
      heart.style.opacity = `${0.15 + Math.random() * 0.25}`;
      
      container.appendChild(heart);
    }

    return () => {
      if (container) {
        container.innerHTML = '';
      }
    };
  }, []);

  return (
    <>
      {/* Background gradient with heart pattern */}
      <div 
        className="absolute inset-0 z-0 opacity-30"
        style={{
          backgroundImage: 'url(/assets/generated/bg-hearts.dim_1920x1080.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      />
      
      {/* Subtle heart pattern overlay */}
      <div 
        className="absolute inset-0 z-0 opacity-5"
        style={{
          backgroundImage: 'url(/assets/generated/heart-pattern-tile.dim_512x512.png)',
          backgroundSize: '256px 256px',
          backgroundRepeat: 'repeat'
        }}
      />

      {/* Floating hearts container */}
      <div ref={canvasRef} className="absolute inset-0 z-0 overflow-hidden pointer-events-none" />

      {/* Decorative heart stickers */}
      <div className="absolute top-10 left-10 z-0 opacity-20 animate-float-slow hidden md:block">
        <img 
          src="/assets/generated/heart-sticker.dim_512x512.png" 
          alt="" 
          className="h-24 w-24"
        />
      </div>
      <div className="absolute bottom-20 right-10 z-0 opacity-15 animate-float-slower hidden md:block">
        <img 
          src="/assets/generated/heart-sticker.dim_512x512.png" 
          alt="" 
          className="h-32 w-32"
        />
      </div>
    </>
  );
}
