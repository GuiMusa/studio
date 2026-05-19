import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Player, Question } from '@/lib/game-types';
import { CheckCircle2, Trophy, Info, Sparkles, Timer } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

interface JudgingViewProps {
  question: Question;
  players: Player[];
  winnerId?: string | null;
  aiFact?: string;
}

export const JudgingView: React.FC<JudgingViewProps> = ({ question, players, winnerId, aiFact }) => {
  const winner = players.find(p => p.id === winnerId);
  const correctPlayers = players
    .filter(p => p.lastAnswerIndex === question.correctIndex)
    .sort((a, b) => (a.lastResponseTime || 99999) - (b.lastResponseTime || 99999));

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-3xl space-y-6">
        <header className="text-center space-y-4">
          <Badge className="bg-secondary/20 text-secondary border-none uppercase tracking-widest text-xs font-bold px-3 py-1">
            Résultats de la manche
          </Badge>
          <div className="flex items-center justify-center gap-3">
            <Timer className="h-5 w-5 text-muted-foreground animate-pulse" />
            <span className="text-sm font-medium text-muted-foreground">Prochaine question bientôt...</span>
          </div>
        </header>

        <Card className="glass-panel border-white/10 overflow-hidden shadow-2xl">
          <CardHeader className="bg-white/5 border-b border-white/5">
            <div className="flex flex-col gap-2">
              <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Question</span>
              <p className="text-lg font-medium">{question.text}</p>
              <div className="mt-2 flex items-center gap-2 p-3 rounded-lg bg-green-500/10 border border-green-500/20 text-green-400">
                <CheckCircle2 className="h-5 w-5" />
                <span className="font-bold">La réponse était : {question.options[question.correctIndex]}</span>
              </div>
            </div>
          </CardHeader>
          
          <CardContent className="p-6 space-y-8">
            <div className="text-center space-y-4 py-4">
              {winner ? (
                <div className="animate-in zoom-in-50 duration-500">
                  <div className="inline-flex p-4 rounded-full bg-yellow-500/20 text-yellow-500 mb-4 ring-4 ring-yellow-500/10">
                    <Trophy className="h-12 w-12" />
                  </div>
                  <h3 className="text-3xl font-headline font-bold text-primary">{winner.nickname} est le plus rapide !</h3>
                  <p className="text-muted-foreground">Répondu en {(winner.lastResponseTime! / 1000).toFixed(2)}s</p>
                </div>
              ) : (
                <div className="animate-in fade-in duration-500">
                  <h3 className="text-2xl font-headline font-bold text-destructive">Personne n'a trouvé !</h3>
                  <p className="text-muted-foreground italic">Pas de point attribué cette fois.</p>
                </div>
              )}
            </div>

            <div className="space-y-3">
              <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Classement de rapidité (Bonnes réponses)</h4>
              <div className="grid gap-2">
                {correctPlayers.length > 0 ? (
                  correctPlayers.map((player, idx) => (
                    <div
                      key={player.id}
                      className={`flex items-center justify-between p-3 rounded-lg border transition-all ${
                        player.id === winnerId 
                          ? 'border-primary/50 bg-primary/10' 
                          : 'border-white/5 bg-white/5 opacity-70'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs opacity-50">#{idx + 1}</span>
                        <span className="font-bold">{player.nickname}</span>
                      </div>
                      <span className="text-xs font-mono">{(player.lastResponseTime! / 1000).toFixed(2)}s</span>
                    </div>
                  ))
                ) : (
                  <p className="text-center text-sm text-muted-foreground py-2 italic">Aucune bonne réponse</p>
                )}
              </div>
            </div>

            {aiFact && (
              <div className="mt-8 p-6 rounded-2xl bg-primary/5 border border-primary/10 text-left relative overflow-hidden animate-in slide-in-from-bottom-4 duration-700 delay-300">
                <Sparkles className="absolute -right-4 -top-4 w-20 h-20 text-primary/10 rotate-12" />
                <div className="flex items-start gap-3 relative z-10">
                  <div className="p-2 rounded-lg bg-primary/20 text-primary mt-1">
                    <Info className="h-4 w-4" />
                  </div>
                  <div className="space-y-1">
                    <span className="text-xs font-bold text-primary uppercase tracking-tighter">Le saviez-vous ? ({question.countryName})</span>
                    <p className="text-sm italic leading-relaxed text-muted-foreground">{aiFact}</p>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
