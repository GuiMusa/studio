import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Player, Question } from '@/lib/game-types';
import { CheckCircle2, UserCheck, XCircle, Info, Sparkles } from 'lucide-react';

interface JudgingViewProps {
  isHost: boolean;
  question: Question;
  players: Player[];
  onJudge: (winnerId: string | null) => void;
  aiFact?: string;
}

export const JudgingView: React.FC<JudgingViewProps> = ({ isHost, question, players, onJudge, aiFact }) => {
  const correctPlayers = players
    .filter(p => p.lastAnswerIndex === question.correctIndex)
    .sort((a, b) => (a.lastResponseTime || 99999) - (b.lastResponseTime || 99999));

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-3xl space-y-6">
        <header className="text-center space-y-2">
          <Badge className="bg-secondary/20 text-secondary border-none uppercase tracking-widest text-xs font-bold px-3 py-1">
            Phase d'arbitrage
          </Badge>
          <h2 className="text-3xl font-headline font-bold">Qui mérite le point ?</h2>
        </header>

        <Card className="glass-panel border-white/10 overflow-hidden">
          <CardHeader className="bg-white/5 border-b border-white/5">
            <div className="flex flex-col gap-2">
              <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Question posée</span>
              <p className="text-lg font-medium">{question.text}</p>
              <div className="mt-2 flex items-center gap-2 p-3 rounded-lg bg-green-500/10 border border-green-500/20 text-green-400">
                <CheckCircle2 className="h-5 w-5" />
                <span className="font-bold">Bonne réponse : {question.options[question.correctIndex]}</span>
              </div>
            </div>
          </CardHeader>
          
          <CardContent className="p-6">
            {!isHost ? (
              <div className="text-center py-10 space-y-4">
                <div className="inline-flex p-4 rounded-full bg-primary/10 text-primary animate-pulse">
                  <UserCheck className="h-10 w-10" />
                </div>
                <div className="space-y-2">
                  <p className="text-xl font-medium">L'hôte délibère...</p>
                  <p className="text-muted-foreground">Regardez l'écran principal pour découvrir le gagnant de la manche.</p>
                </div>
                {aiFact && (
                  <div className="mt-8 p-6 rounded-2xl bg-primary/5 border border-primary/10 text-left relative overflow-hidden">
                    <Sparkles className="absolute -right-4 -top-4 w-20 h-20 text-primary/10 rotate-12" />
                    <div className="flex items-start gap-3 relative z-10">
                      <div className="p-2 rounded-lg bg-primary/20 text-primary mt-1">
                        <Info className="h-4 w-4" />
                      </div>
                      <div className="space-y-1">
                        <span className="text-xs font-bold text-primary uppercase tracking-tighter">Le saviez-vous ?</span>
                        <p className="text-sm italic leading-relaxed text-muted-foreground">{aiFact}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-400" /> Joueurs avec la bonne réponse
                  </h3>
                  <span className="text-xs text-muted-foreground italic">(Classés par rapidité)</span>
                </div>

                <div className="grid gap-3">
                  {correctPlayers.length > 0 ? (
                    correctPlayers.map((player, idx) => (
                      <button
                        key={player.id}
                        onClick={() => onJudge(player.id)}
                        className="group flex items-center justify-between p-4 rounded-xl border border-white/5 bg-white/5 hover:border-primary/50 hover:bg-primary/5 transition-all text-left"
                      >
                        <div className="flex items-center gap-4">
                          <div className={`flex items-center justify-center w-8 h-8 rounded-full font-bold text-xs ${idx === 0 ? 'bg-secondary text-secondary-foreground shadow-lg shadow-secondary/20' : 'bg-muted text-muted-foreground'}`}>
                            {idx + 1}
                          </div>
                          <div className="flex flex-col">
                            <span className="font-bold text-lg group-hover:text-primary transition-colors">{player.nickname}</span>
                            <span className="text-xs text-muted-foreground">Répondu en {(player.lastResponseTime! / 1000).toFixed(2)}s</span>
                          </div>
                        </div>
                        <div className="p-2 rounded-full bg-primary/10 text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                          <UserCheck className="h-5 w-5" />
                        </div>
                      </button>
                    ))
                  ) : (
                    <div className="text-center py-6 border-2 border-dashed border-white/5 rounded-xl">
                      <p className="text-muted-foreground">Personne n'a trouvé la bonne réponse !</p>
                    </div>
                  )}
                </div>

                <div className="flex justify-center pt-4">
                  <Button variant="ghost" className="text-destructive hover:bg-destructive/10" onClick={() => onJudge(null)}>
                    <XCircle className="mr-2 h-4 w-4" /> Aucun gagnant pour cette manche
                  </Button>
                </div>

                {aiFact && (
                  <div className="p-4 rounded-xl bg-primary/5 border border-primary/10 flex items-start gap-3">
                    <Info className="h-4 w-4 text-primary mt-1 shrink-0" />
                    <p className="text-xs text-muted-foreground italic">{aiFact}</p>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
