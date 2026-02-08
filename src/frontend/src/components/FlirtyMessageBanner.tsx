import { Card } from '@/components/ui/card';
import { Heart } from 'lucide-react';

interface FlirtyMessageBannerProps {
  message: string;
}

export default function FlirtyMessageBanner({ message }: FlirtyMessageBannerProps) {
  return (
    <div className="animate-in fade-in slide-in-from-top-4 duration-500">
      <Card className="mx-auto max-w-md border-pink-400/30 bg-gradient-to-r from-pink-900/60 to-purple-900/60 backdrop-blur-xl shadow-xl">
        <div className="flex items-center gap-3 p-4">
          <Heart className="h-6 w-6 flex-shrink-0 fill-pink-400 text-pink-400 animate-pulse" />
          <p className="text-base font-medium text-purple-100 md:text-lg">
            {message}
          </p>
        </div>
      </Card>
    </div>
  );
}
