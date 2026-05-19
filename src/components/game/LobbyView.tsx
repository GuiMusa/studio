import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Copy, Play, User, LogOut, Loader2 } from 'lucide-react';
import { Player } from '@/lib/game-types';
import { useToast } from '@/hooks/use-toast';

interface LobbyViewProps {
  roomCode: string;
  players: Player[];
  isHost: boolean;
  onStart: () => void;
  onLeave: () => void;
}

export const LobbyView: React.FC<LobbyViewProps> = ({ roomCode, players, isHost, onStart, onLeave }) => {
  const { toast } = useToast();

  const copyCode = () => {
    navigator.clipboard.writeText(roomCode);
    toast({
      title: "Code copié !",
      description: `Le code ${roomCode} est prêt à être partagé.`,
    });
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-2xl space-y-6">
        <header className="flex justify-between items-center w-full bg-card/40 p-4 rounded-xl border border-white/5 backdrop-blur-sm">
          <div className="flex flex-col">
            <span className="text-xs font-bold text-muted-foreground uppercase tracking-tighter">Code de la salle</span>
            <div className="flex items-center gap-2">
              <span className="text-3xl font-mono font-bold text-primary tracking-widest">{roomCode}</span>
              <Button size="icon" variant="ghost" className="h-8 w-8 text-muted-foreground hover:text-primary" onClick={copyCode}>
                <Copy className="h-4 w-4" />
              </Button>
            </div>
          </div>
          <Button variant="ghost" className="text-destructive hover:bg-destructive/10" onClick={onLeave}>
            <LogOut className="mr-2 h-4 w-4" /> Quitter
          </Button>
        </header>

        <Card className="glass-panel border-primary/10 overflow-hidden">
          <CardHeader className="border-b border-white/5 bg-white/5">
            <div className="flex justify-between items-center">
              <CardTitle className="text-xl font-headline flex items-center gap-2">
                <User className="h-5 w-5 text-secondary" /> Joueurs connectés
              </CardTitle>
              <Badge variant="outline" className="bg-secondary/10 text-secondary border-secondary/20">
                {players.length} / 8
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="p-0 max-h-[400px] overflow-y-auto">
            <div className="divide-y divide-white/5">
              {players.map((player) => (
                <div key={player.id} className="flex items-center justify-between p-4 hover:bg-white/5 transition-colors">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10 border-2 border-white/10">
                      <AvatarFallback className="bg-primary/20 text-primary font-bold">
                        {player.nickname.substring(0, 2).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <span className={`text-lg font-medium ${player.isHost ? 'text-primary' : 'text-foreground'}`}>
                      {player.nickname}
                    </span>
                  </div>
                  {player.isHost && (
                    <Badge className="bg-primary text-primary-foreground font-bold uppercase text-[10px]">Hôte</Badge>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
          <CardFooter className="p-6 bg-white/5 border-t border-white/5 flex flex-col gap-4">
            {isHost ? (
              <div className="w-full space-y-3">
                <Button 
                  onClick={onStart} 
                  disabled={players.length < 2} 
                  className="w-full h-14 text-xl font-bold shadow-lg shadow-primary/20"
                >
                  <Play className="mr-2 h-6 w-6 fill-current" /> Lancer la partie
                </Button>
                {players.length < 2 && (
                  <p className="text-center text-xs text-muted-foreground font-medium italic">
                    Attendez au moins un autre explorateur pour commencer...
                  </p>
                )}
              </div>
            ) : (
              <div className="flex items-center justify-center gap-3 w-full py-2">
                <Loader2 className="h-5 w-5 text-secondary animate-spin" />
                <span className="text-muted-foreground font-medium italic">En attente du lancement par l'hôte...</span>
              </div>
            )}
          </CardFooter>
        </Card>
      </div>
    </div>
  );
};
