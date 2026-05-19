"use client";

import React, { useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Player, Question, PlayerResponse } from '@/lib/game-types';
import { CheckCircle2, Trophy, Info, Sparkles, ChevronRight, Clock } from 'lucide-react';

interface JudgingViewProps {
  question: Question;
  players: Player[];
  responses: PlayerResponse[];
  aiFact?: string;
  onNext: () => void;
}

export const JudgingView: React.FC<JudgingViewProps> = ({ question, players, responses, aiFact, onNext }) => {
  const correctOption = question.options[question.correctIndex];
  
  // Filtrer et trier les gagnants par rapidité
  const winners = responses
    .filter(r => r.optionIndex === question.correctIndex)
    .sort((a, b) => a.timestamp - b.timestamp)
    .map(r => ({
      ...players.find(p => p.id === r.playerId)!,
      time: (r.timestamp / 1000).toFixed(2)
    }));

  // Auto-next après 8 secondes si l'utilisateur ne clique pas
  useEffect(() => {
    const timer = setTimeout(onNext, 8000);
    return () => clearTimeout(timer);
  }, [onNext]);

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-3xl space-y-6">
        <Card className="glass-panel border-white/10 overflow-hidden shadow-2xl">
          <CardHeader className="bg-green-500/10 border-b border-green-500/20 text-center py-8">
            <div className="flex flex-col items-center gap-2">
              <CheckCircle2 className="h-10 w-10 text-green-400" />
              <span className="text-sm font-bold text-green-400 uppercase tracking-widest">Réponse Correcte</span>
              <CardTitle className="text-3xl font-headline font-bold">{correctOption}</CardTitle>
            </div>
          </CardHeader>
          
          <CardContent className="p-8 space-y-8">
            <div className="space-y-4">
              <h3 className="text-center text-xs font-bold text-muted-foreground uppercase tracking-widest">Ceux qui ont trouvé :</h3>
              <div className="grid grid-cols-1 gap-3">
                {winners.length > 0 ? (
                  winners.map((winner, idx) => (
                    <div key={winner.id} className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10 animate-in slide-in-from-bottom-2" style={{ animationDelay: `${idx * 100}ms` }}>
                      <div className="flex items-center gap-4">
                        {idx === 0 && <Trophy className="w-5 h-5 text-yellow-500" />}
                        <span className="font-bold text-lg">{winner.nickname}</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <Badge variant="secondary" className="bg-primary/20 text-primary border-none">
                          +1 Point
                        </Badge>
                        <span className="flex items-center gap-1 text-xs text-muted-foreground font-mono">
                          <Clock className="w-3 h-3" /> {winner.time}s
                        </span>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-center text-muted-foreground italic">Aucun joueur n'a trouvé la bonne réponse...</p>
                )}
              </div>
            </div>

            {aiFact && (
              <div className="p-6 rounded-2xl bg-primary/5 border border-primary/10 relative overflow-hidden animate-in fade-in duration-700">
                <Sparkles className="absolute -right-4 -top-4 w-20 h-20 text-primary/10 rotate-12" />
                <div className="flex items-start gap-3 relative z-10">
                  <div className="p-2 rounded-lg bg-primary/20 text-primary mt-1">
                    <Info className="h-4 w-4" />
                  </div>
                  <div className="space-y-1">
                    <span className="text-xs font-bold text-primary uppercase tracking-tighter">Le saviez-vous ? ({question.countryName})</span>
                    <p className="text-md italic leading-relaxed text-muted-foreground">{aiFact}</p>
                  </div>
                </div>
              </div>
            )}
          </CardContent>

          <CardFooter className="p-6 border-t border-white/5">
            <Button onClick={onNext} size="lg" className="w-full h-14 text-xl font-bold">
              Continuer <ChevronRight className="ml-2 h-6 w-6" />
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
};
