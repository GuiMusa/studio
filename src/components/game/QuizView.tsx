"use client";

import React, { useState, useEffect, useRef } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Question, Player, PlayerResponse } from '@/lib/game-types';
import { Globe2, Timer, CheckCircle2 } from 'lucide-react';

interface QuizViewProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  players: Player[];
  timeLimit: number;
  onComplete: (responses: PlayerResponse[]) => void;
}

export const QuizView: React.FC<QuizViewProps> = ({ 
  question, 
  questionNumber, 
  totalQuestions, 
  players, 
  timeLimit,
  onComplete
}) => {
  const [timeLeft, setTimeLeft] = useState(timeLimit);
  const [responses, setResponses] = useState<PlayerResponse[]>([]);
  const startTime = useRef(Date.now());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 0) {
          clearInterval(timer);
          onComplete(responses);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [responses, onComplete]);

  const handleResponse = (playerId: string, optionIndex: number) => {
    if (responses.find(r => r.playerId === playerId)) return;

    const newResponse: PlayerResponse = {
      playerId,
      optionIndex,
      timestamp: Date.now() - startTime.current
    };

    const newResponses = [...responses, newResponse];
    setResponses(newResponses);

    if (newResponses.length === players.length) {
      onComplete(newResponses);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-6xl space-y-6">
        <div className="flex items-center justify-between gap-4 glass-panel p-4 rounded-xl">
          <div className="flex flex-col">
            <span className="text-xs font-bold text-muted-foreground uppercase">Question</span>
            <span className="text-2xl font-headline font-bold">
              {questionNumber} <span className="text-muted-foreground text-sm">/ {totalQuestions}</span>
            </span>
          </div>
          
          <div className="flex-1 max-w-md px-8">
            <div className="flex items-center justify-between mb-1">
              <span className="flex items-center gap-1 text-xs font-bold text-muted-foreground uppercase">
                <Timer className="w-3 h-3" /> Temps restant
              </span>
              <span className={`text-sm font-bold ${timeLeft < 5 ? 'text-destructive animate-pulse' : 'text-primary'}`}>
                {timeLeft}s
              </span>
            </div>
            <Progress value={(timeLeft / timeLimit) * 100} className="h-2" />
          </div>

          <Badge variant="outline" className="border-secondary/20 text-secondary">
            {responses.length} / {players.length} réponses
          </Badge>
        </div>

        <Card className="glass-panel border-primary/20 overflow-hidden shadow-2xl">
          <CardHeader className="text-center py-10 px-6 bg-primary/5">
            <CardTitle className="text-2xl md:text-3xl font-headline font-semibold">
              {question.text}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-2 gap-4">
              {question.options.map((option, idx) => (
                <div key={idx} className="p-4 flex items-center justify-center text-lg font-medium border border-white/10 rounded-xl bg-white/5">
                  <span className="opacity-50 font-mono mr-4">{String.fromCharCode(65 + idx)}</span>
                  {option}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {players.map(player => {
            const hasAnswered = responses.find(r => r.playerId === player.id);
            return (
              <div key={player.id} className={`glass-panel p-4 rounded-xl border-2 transition-all ${hasAnswered ? 'border-green-500/50 bg-green-500/10' : 'border-white/5'}`}>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-bold text-sm truncate">{player.nickname}</span>
                  {hasAnswered && <CheckCircle2 className="w-4 h-4 text-green-500" />}
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {['A', 'B', 'C', 'D'].map((label, idx) => (
                    <Button
                      key={label}
                      disabled={!!hasAnswered}
                      onClick={() => handleResponse(player.id, idx)}
                      variant={hasAnswered?.optionIndex === idx ? 'default' : 'outline'}
                      className="h-10 text-xs font-bold"
                    >
                      {label}
                    </Button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
