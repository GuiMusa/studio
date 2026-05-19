"use client";

import React from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Player, Question } from '@/lib/game-types';
import { CheckCircle2, Trophy, Info, Sparkles, ChevronRight } from 'lucide-react';

interface JudgingViewProps {
  question: Question;
  winner?: Player;
  aiFact?: string;
  onNext: () => void;
}

export const JudgingView: React.FC<JudgingViewProps> = ({ question, winner, aiFact, onNext }) => {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-2xl space-y-6">
        <Card className="glass-panel border-white/10 overflow-hidden shadow-2xl">
          <CardHeader className="bg-white/5 border-b border-white/5 text-center">
            <div className="flex flex-col gap-2">
              <div className="mt-2 flex items-center justify-center gap-2 text-green-400">
                <CheckCircle2 className="h-6 w-6" />
                <span className="text-xl font-bold">Réponse : {question.options[question.correctIndex]}</span>
              </div>
            </div>
          </CardHeader>
          
          <CardContent className="p-8 space-y-8">
            <div className="text-center py-4">
              {winner ? (
                <div className="animate-in zoom-in-50 duration-500">
                  <div className="inline-flex p-4 rounded-full bg-yellow-500/20 text-yellow-500 mb-4 ring-4 ring-yellow-500/10">
                    <Trophy className="h-12 w-12" />
                  </div>
                  <h3 className="text-4xl font-headline font-bold text-primary">+1 Point pour {winner.nickname}</h3>
                </div>
              ) : (
                <h3 className="text-2xl font-headline font-bold text-muted-foreground">Pas de gagnant pour cette manche</h3>
              )}
            </div>

            {aiFact && (
              <div className="p-6 rounded-2xl bg-primary/5 border border-primary/10 relative overflow-hidden animate-in slide-in-from-bottom-4 duration-700">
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
