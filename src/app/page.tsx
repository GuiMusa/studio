import { GameManager } from '@/components/game/GameManager';
import { Toaster } from '@/components/ui/toaster';

export default function Home() {
  return (
    <main className="min-h-screen selection:bg-primary/30">
      <GameManager />
      <Toaster />
    </main>
  );
}
