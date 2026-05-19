"use client";

import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Question, Player } from '@/lib/game-types';
import { Trophy, Globe2, UserCheck } from 'lucide-react';

interface QuizViewProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  players: Player[];
  onWin: (playerId: string | null) => void;
}

export const QuizView: React.FC<QuizViewProps> = ({ 
  question, 
  questionNumber, 
  totalQuestions, 
  players, 
  onWin 
}) => {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4 md:p-8">
      <div className="w-full max-w-5xl space-y-8">
        <header className="flex items-center justify-between gap-4 bg-card/40 p-4 rounded-xl border border-white/5 backdrop-blur-sm">
          <div className="flex flex-col">
            <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Question</span>
            <span className="text-2xl font-headline font-bold text-foreground">
              {questionNumber} <span className="text-muted-foreground text-sm">/ {totalQuestions}</span>
            </span>
          </div>
          <Badge variant="secondary" className="bg-primary/10 text-primary border-none text-md px-4 py-1">
            Mode Local
          </Badge>
        </header>

        <Card className="glass-panel border-primary/20 overflow-hidden shadow-2xl">
          <CardHeader className="text-center py-12 px-6 bg-gradient-to-b from-primary/5 to-transparent border-b border-white/5">
            <div className="mb-4 inline-flex p-3 rounded-full bg-secondary/10 text-secondary">
              <Globe2 className="h-8 w-8" />
            </div>
            <CardTitle className="text-3xl md:text-4xl font-headline font-semibold leading-tight">
              {question.text}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {question.options.map((option, idx) => (
                <div key={idx} className="h-16 flex items-center justify-center text-xl font-medium border border-white/10 rounded-xl bg-white/5">
                  <span className="opacity-50 font-mono mr-4">{String.fromCharCode(65 + idx)}</span>
                  {option}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <h3 className="text-center text-muted-foreground font-bold uppercase tracking-widest text-xs">Qui a répondu correctement en premier ?</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {players.map(player => (
              <Button 
                key={player.id} 
                onClick={() => onWin(player.id)}
                variant="outline"
                className="h-16 text-lg font-bold border-secondary/20 hover:bg-secondary/10 hover:border-secondary transition-all"
              >
                <UserCheck className="mr-2 h-5 w-5" /> {player.nickname}
              </Button>
            ))}
            <Button 
              onClick={() => onWin(null)} 
              variant="ghost" 
              className="h-16 text-muted-foreground hover:text-foreground"
            >
              Personne
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
