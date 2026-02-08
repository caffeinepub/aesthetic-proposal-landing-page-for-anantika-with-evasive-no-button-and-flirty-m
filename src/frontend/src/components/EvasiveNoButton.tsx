import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';

interface EvasiveNoButtonProps {
  onAttempt: () => void;
}

export default function EvasiveNoButton({ onAttempt }: EvasiveNoButtonProps) {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isPositioned, setIsPositioned] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const moveButton = () => {
    if (!buttonRef.current || !containerRef.current) return;

    const button = buttonRef.current;
    const container = containerRef.current;
    
    const buttonRect = button.getBoundingClientRect();
    const containerRect = container.getBoundingClientRect();
    
    // Get viewport dimensions
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    
    // Calculate safe bounds (keeping button fully visible)
    const maxX = Math.min(containerRect.width, viewportWidth) - buttonRect.width - 20;
    const maxY = Math.min(containerRect.height, viewportHeight) - buttonRect.height - 20;
    
    // Generate random position within safe bounds
    const newX = Math.random() * Math.max(maxX, 100) - 50;
    const newY = Math.random() * Math.max(maxY, 100) - 50;
    
    setPosition({ x: newX, y: newY });
    setIsPositioned(true);
    onAttempt();
  };

  const handleInteraction = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    moveButton();
  };

  useEffect(() => {
    // Reset position on resize
    const handleResize = () => {
      setPosition({ x: 0, y: 0 });
      setIsPositioned(false);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div ref={containerRef} className="relative">
      <Button
        ref={buttonRef}
        onMouseEnter={handleInteraction}
        onTouchStart={handleInteraction}
        onClick={handleInteraction}
        size="lg"
        variant="outline"
        className="border-2 border-purple-400/50 bg-purple-900/30 text-purple-200 hover:bg-purple-800/40 hover:text-purple-100 hover:border-purple-400/70 shadow-lg transition-all text-lg px-8 py-6 rounded-2xl font-semibold backdrop-blur-sm"
        style={{
          transform: isPositioned ? `translate(${position.x}px, ${position.y}px)` : 'none',
          transition: isPositioned ? 'transform 0.3s ease-out' : 'none',
          position: isPositioned ? 'relative' : 'static'
        }}
      >
        No
      </Button>
    </div>
  );
}
