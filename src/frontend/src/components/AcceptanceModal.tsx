import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Heart, Sparkles } from 'lucide-react';

interface AcceptanceModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function AcceptanceModal({ open, onOpenChange }: AcceptanceModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="border-pink-400/30 bg-gradient-to-br from-purple-900/95 to-pink-900/90 backdrop-blur-xl sm:max-w-md">
        <DialogHeader className="space-y-4">
          <div className="flex justify-center">
            <div className="relative">
              <Heart className="h-20 w-20 fill-pink-400 text-pink-400 animate-pulse" />
              <Sparkles className="absolute -top-2 -right-2 h-8 w-8 text-yellow-300 animate-spin" style={{ animationDuration: '3s' }} />
              <Sparkles className="absolute -bottom-2 -left-2 h-6 w-6 text-yellow-300 animate-spin" style={{ animationDuration: '4s' }} />
            </div>
          </div>
          
          <DialogTitle className="text-center text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-300 to-purple-300">
            You said Yes! 💕
          </DialogTitle>
          
          <DialogDescription className="text-center text-lg text-purple-200 space-y-3">
            <p className="font-semibold">
              You've just made me the happiest person alive!
            </p>
            <p className="text-base">
              I promise to cherish every moment with you, to make you smile every day, and to love you with all my heart. ✨
            </p>
            <p className="text-sm italic text-pink-300 pt-2">
              This is just the beginning of our beautiful story together... 💜
            </p>
          </DialogDescription>
        </DialogHeader>
        
        <div className="flex justify-center pt-4">
          <div className="flex gap-2">
            <Heart className="h-6 w-6 fill-pink-400 text-pink-400 animate-bounce" style={{ animationDelay: '0s' }} />
            <Heart className="h-6 w-6 fill-purple-400 text-purple-400 animate-bounce" style={{ animationDelay: '0.1s' }} />
            <Heart className="h-6 w-6 fill-pink-400 text-pink-400 animate-bounce" style={{ animationDelay: '0.2s' }} />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
