import React from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Player } from '@/lib/game-types';
import { Trophy, Home, RefreshCw, Medal, Star } from 'lucide-react';

interface ResultsViewProps {
  players: Player[];
  onRestart: () => void;
  onQuit: () => void;
}

export const ResultsView: React.FC<ResultsViewProps> = ({ players, onRestart, onQuit }) => {
  const sortedPlayers = [...players].sort((a, b) => b.score - a.score);
  const winner = sortedPlayers[0];

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-4xl space-y-8 animate-in zoom-in-95 duration-700">
        <header className="text-center space-y-4">
          <div className="inline-flex relative">
            <Trophy className="h-20 w-20 text-yellow-500 animate-bounce" />
            <Star className="absolute -top-2 -right-2 h-8 w-8 text-secondary fill-current animate-pulse" />
          </div>
          <h1 className="text-5xl font-headline font-bold text-foreground">Partie Terminée !</h1>
          <p className="text-xl text-muted-foreground">Félicitations à tous les explorateurs</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Winner Hero Card */}
          <Card className="md:col-span-3 glass-panel border-primary/30 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-5">
              <Trophy className="h-64 w-64 text-primary" />
            </div>
            <CardContent className="p-10 flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
              <div className="flex items-center gap-6">
                <div className="relative">
                  <Avatar className="h-24 w-24 border-4 border-primary shadow-2xl shadow-primary/20">
                    <AvatarFallback className="bg-primary/20 text-primary text-3xl font-bold">
                      {winner.nickname.substring(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div className="absolute -bottom-2 -right-2 bg-yellow-500 text-yellow-950 p-2 rounded-full shadow-lg">
                    <Medal className="h-6 w-6" />
                  </div>
                </div>
                <div className="space-y-1">
                  <span className="text-xs font-bold text-primary uppercase tracking-widest">Grand Gagnant</span>
                  <h2 className="text-4xl font-headline font-bold">{winner.nickname}</h2>
                </div>
              </div>
              <div className="text-center md:text-right">
                <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Score Final</span>
                <p className="text-6xl font-headline font-bold text-primary">{winner.score} <span className="text-2xl text-muted-foreground">pts</span></p>
              </div>
            </CardContent>
          </Card>

          {/* Ranking List */}
          <div className="md:col-span-3">
            <Card className="glass-panel border-white/5">
              <CardHeader className="bg-white/5 border-b border-white/5">
                <CardTitle className="text-lg font-headline flex items-center gap-2">
                  <Star className="h-5 w-5 text-secondary" /> Tableau de bord final
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="divide-y divide-white/5">
                  {sortedPlayers.map((player, idx) => (
                    <div key={player.id} className="flex items-center justify-between p-5 hover:bg-white/5 transition-colors">
                      <div className="flex items-center gap-4">
                        <span className={`text-xl font-headline font-bold w-6 ${idx === 0 ? 'text-yellow-500' : idx === 1 ? 'text-slate-400' : idx === 2 ? 'text-amber-600' : 'text-muted-foreground'}`}>
                          {idx + 1}.
                        </span>
                        <Avatar className="h-10 w-10 border border-white/10">
                          <AvatarFallback className="bg-muted text-foreground font-bold">
                            {player.nickname.substring(0, 2).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <span className="text-lg font-medium">{player.nickname}</span>
                      </div>
                      <div className="flex items-center gap-2">
                         <Badge variant="outline" className="text-primary border-primary/20 bg-primary/5">
                           {player.score} points
                         </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <footer className="flex flex-col sm:flex-row gap-4 pt-4">
          <Button onClick={onRestart} size="lg" className="flex-1 h-16 text-xl font-bold shadow-lg shadow-primary/20">
            <RefreshCw className="mr-2 h-6 w-6" /> Rejouer
          </Button>
          <Button onClick={onQuit} variant="outline" size="lg" className="flex-1 h-16 text-xl font-bold border-white/10 hover:bg-white/5">
            <Home className="mr-2 h-6 w-6" /> Menu Principal
          </Button>
        </footer>
      </div>
    </div>
  );
};
