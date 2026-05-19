"use client";

import React, { useState, useEffect, useRef } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Question, Player, PlayerResponse } from '@/lib/game-types';
import { Timer, User, CheckCircle2 } from 'lucide-react';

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
  const [currentPlayerIdx, setCurrentPlayerIdx] = useState(0);
  const [responses, setResponses] = useState<PlayerResponse[]>([]);
  const turnStartTime = useRef(Date.now());

  // Timer global pour la manche
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 0) {
          clearInterval(timer);
          onComplete(responses); // On termine avec les réponses reçues
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [responses, onComplete]);

  const handleResponse = (optionIndex: number) => {
    const currentPlayer = players[currentPlayerIdx];
    
    const newResponse: PlayerResponse = {
      playerId: currentPlayer.id,
      optionIndex,
      timestamp: Date.now() - turnStartTime.current
    };

    const newResponses = [...responses, newResponse];
    setResponses(newResponses);

    if (currentPlayerIdx < players.length - 1) {
      setCurrentPlayerIdx(prev => prev + 1);
      turnStartTime.current = Date.now(); // Reset pour le prochain joueur
    } else {
      onComplete(newResponses);
    }
  };

  const activePlayer = players[currentPlayerIdx];

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-4xl space-y-6">
        {/* Header Stats */}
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
                <Timer className="w-3 h-3" /> Temps Total
              </span>
              <span className={`text-sm font-bold ${timeLeft < 5 ? 'text-destructive animate-pulse' : 'text-primary'}`}>
                {timeLeft}s
              </span>
            </div>
            <Progress value={(timeLeft / timeLimit) * 100} className="h-2" />
          </div>

          <Badge variant="outline" className="border-secondary/20 text-secondary">
            {responses.length} / {players.length} Joueurs
          </Badge>
        </div>

        {/* Question Area */}
        <Card className="glass-panel border-primary/20 overflow-hidden shadow-2xl">
          <CardHeader className="text-center py-8 px-6 bg-primary/5">
            <CardTitle className="text-2xl md:text-3xl font-headline font-semibold">
              {question.text}
            </CardTitle>
          </CardHeader>
          
          {/* Active Turn Indicator */}
          <div className="bg-primary/10 py-4 flex flex-col items-center gap-2 border-y border-primary/20">
            <div className="flex items-center gap-3">
              <Avatar className="h-10 w-10 border-2 border-primary">
                <AvatarFallback className="bg-primary/20 text-primary font-bold">
                  {activePlayer.nickname.substring(0, 2).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-primary uppercase tracking-widest">C'est le tour de</span>
                <span className="text-xl font-headline font-bold">{activePlayer.nickname}</span>
              </div>
            </div>
          </div>

          <CardContent className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {question.options.map((option, idx) => (
                <Button
                  key={idx}
                  onClick={() => handleResponse(idx)}
                  variant="outline"
                  className="h-20 text-lg font-medium border-white/10 bg-white/5 hover:bg-primary/20 hover:border-primary/50 transition-all justify-start px-6 group"
                >
                  <span className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center mr-4 group-hover:bg-primary/30 transition-colors">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  {option}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Player Status List */}
        <div className="flex flex-wrap justify-center gap-3">
          {players.map((player, idx) => {
            const hasAnswered = responses.some(r => r.playerId === player.id);
            const isActive = idx === currentPlayerIdx;
            
            return (
              <div 
                key={player.id} 
                className={`flex items-center gap-3 px-4 py-2 rounded-full border transition-all ${
                  isActive 
                    ? 'bg-primary/20 border-primary scale-110 shadow-lg' 
                    : hasAnswered 
                      ? 'bg-green-500/10 border-green-500/30 opacity-60' 
                      : 'bg-white/5 border-white/10 opacity-40'
                }`}
              >
                <div className={`w-2 h-2 rounded-full ${isActive ? 'bg-primary animate-pulse' : hasAnswered ? 'bg-green-500' : 'bg-muted-foreground'}`} />
                <span className="text-sm font-bold">{player.nickname}</span>
                {hasAnswered && <CheckCircle2 className="w-4 h-4 text-green-500" />}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
