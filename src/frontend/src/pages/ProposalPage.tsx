import { useState } from 'react';
import { Button } from '@/components/ui/button';
import HeartsBackground from '@/components/HeartsBackground';
import EvasiveNoButton from '@/components/EvasiveNoButton';
import AcceptanceModal from '@/components/AcceptanceModal';
import FlirtyMessageBanner from '@/components/FlirtyMessageBanner';
import CelebrationOverlay from '@/components/CelebrationOverlay';
import { Heart } from 'lucide-react';

const FLIRTY_MESSAGES = [
  "Wait... I can't let you leave like that! 💜",
  "Come on, give me a chance here... 🥺",
  "You're making this harder than it needs to be! 💕",
  "Still running? I'm not giving up that easily! ✨",
  "One more try... please? My heart can't take this! 💗"
];

export default function ProposalPage() {
  const [showAcceptance, setShowAcceptance] = useState(false);
  const [noAttempts, setNoAttempts] = useState(0);
  const [currentMessage, setCurrentMessage] = useState('');
  const [showMessage, setShowMessage] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);

  const handleNoAttempt = () => {
    const messageIndex = noAttempts % FLIRTY_MESSAGES.length;
    setCurrentMessage(FLIRTY_MESSAGES[messageIndex]);
    setShowMessage(true);
    setNoAttempts(prev => prev + 1);
    
    // Hide message after 3 seconds
    setTimeout(() => {
      setShowMessage(false);
    }, 3000);
  };

  const handleYes = () => {
    setShowCelebration(true);
    setShowAcceptance(true);
    
    // Reset celebration state after animation completes
    setTimeout(() => {
      setShowCelebration(false);
    }, 6000);
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-[#1a0b2e] via-[#2d1b4e] to-[#1a0b2e]">
      <HeartsBackground />
      
      <main className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 py-12">
        <div className="w-full max-w-2xl space-y-8 text-center">
          {/* Header with decorative hearts */}
          <div className="space-y-4">
            <div className="flex items-center justify-center gap-3">
              <Heart className="h-8 w-8 fill-pink-400 text-pink-400 animate-pulse" />
              <h1 className="font-serif text-5xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-purple-300 to-pink-300 md:text-6xl lg:text-7xl">
                Anandika
              </h1>
              <Heart className="h-8 w-8 fill-pink-400 text-pink-400 animate-pulse" />
            </div>
            
            <p className="text-xl text-purple-200 md:text-2xl font-light tracking-wide">
              There's something I've been wanting to ask you...
            </p>
          </div>

          {/* Main question card */}
          <div className="mx-auto max-w-lg rounded-3xl border border-purple-400/20 bg-gradient-to-br from-purple-900/40 to-pink-900/30 p-8 shadow-2xl backdrop-blur-xl md:p-12">
            <div className="space-y-6">
              <div className="flex justify-center">
                <div className="rounded-full bg-gradient-to-br from-pink-500/20 to-purple-500/20 p-6">
                  <Heart className="h-16 w-16 fill-pink-400 text-pink-400" />
                </div>
              </div>
              
              <h2 className="text-2xl font-semibold text-purple-100 md:text-3xl">
                Will you be mine?
              </h2>
              
              <p className="text-base text-purple-200/80 md:text-lg">
                I promise to make every moment special, to cherish every smile, and to be there through it all.
              </p>

              {/* CTA Buttons */}
              <div className="relative pt-4">
                <div className="flex items-center justify-center gap-4">
                  <Button
                    onClick={handleYes}
                    size="lg"
                    className="relative overflow-hidden bg-gradient-to-r from-pink-500 to-purple-500 text-white hover:from-pink-600 hover:to-purple-600 shadow-lg shadow-pink-500/50 transition-all hover:shadow-xl hover:shadow-pink-500/60 hover:scale-105 text-lg px-8 py-6 rounded-2xl font-semibold"
                  >
                    Yes! 💕
                  </Button>
                  
                  <EvasiveNoButton onAttempt={handleNoAttempt} />
                </div>
              </div>
            </div>
          </div>

          {/* Flirty message banner */}
          {showMessage && (
            <FlirtyMessageBanner message={currentMessage} />
          )}

          {/* Subtle hint text */}
          <p className="text-sm text-purple-300/60 italic">
            (Hint: There's really only one right answer here... 💜)
          </p>
        </div>
      </main>

      {/* Celebration Overlay */}
      {showCelebration && <CelebrationOverlay />}

      {/* Acceptance Modal */}
      <AcceptanceModal open={showAcceptance} onOpenChange={setShowAcceptance} />
    </div>
  );
}
