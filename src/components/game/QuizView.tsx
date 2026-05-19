import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Question, Player } from '@/lib/game-types';
import { Timer, Trophy, CheckCircle2, Globe2 } from 'lucide-react';

interface QuizViewProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  players: Player[];
  currentPlayerId: string;
  onAnswer: (index: number, responseTime: number) => void;
  hasAnswered: boolean;
}

export const QuizView: React.FC<QuizViewProps> = ({ 
  question, 
  questionNumber, 
  totalQuestions, 
  players, 
  currentPlayerId, 
  onAnswer,
  hasAnswered
}) => {
  const [timeLeft, setTimeLeft] = useState(20);
  const [startTime] = useState(Date.now());
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (hasAnswered) return;
    if (timeLeft <= 0) {
      onAnswer(-1, 20000);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, hasAnswered, onAnswer]);

  const handleSelect = (index: number) => {
    if (hasAnswered) return;
    setSelectedIndex(index);
    const timeTaken = Date.now() - startTime;
    onAnswer(index, timeTaken);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row p-4 gap-6">
      {/* Sidebar - Scores */}
      <aside className="w-full md:w-64 space-y-4 order-2 md:order-1">
        <div className="glass-panel p-4 rounded-xl border-primary/10">
          <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-4 flex items-center gap-2">
            <Trophy className="h-3 w-3 text-secondary" /> Classement en direct
          </h3>
          <div className="space-y-3">
            {[...players].sort((a, b) => b.score - a.score).map((player, idx) => (
              <div key={player.id} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-muted-foreground w-4">{idx + 1}.</span>
                  <span className={`text-sm font-medium ${player.id === currentPlayerId ? 'text-primary font-bold' : ''}`}>
                    {player.nickname}
                  </span>
                </div>
                <Badge variant="secondary" className="bg-primary/10 text-primary border-none">
                  {player.score} pts
                </Badge>
              </div>
            ))}
          </div>
        </div>
      </aside>

      {/* Main Quiz Section */}
      <main className="flex-1 space-y-6 order-1 md:order-2 max-w-4xl mx-auto w-full">
        <header className="flex items-center justify-between gap-4 bg-card/40 p-4 rounded-xl border border-white/5 backdrop-blur-sm">
          <div className="flex flex-col">
            <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Progression</span>
            <div className="flex items-center gap-2">
              <span className="text-2xl font-headline font-bold text-foreground">{questionNumber} <span className="text-muted-foreground text-sm">/ {totalQuestions}</span></span>
            </div>
          </div>

          <div className="flex flex-col items-end">
            <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Temps restant</span>
            <div className={`flex items-center gap-2 ${timeLeft < 5 ? 'text-destructive animate-pulse' : 'text-secondary'}`}>
              <Timer className="h-6 w-6" />
              <span className="text-3xl font-mono font-bold">{timeLeft}s</span>
            </div>
          </div>
        </header>

        <Progress value={(timeLeft / 20) * 100} className="h-2 bg-white/5" />

        <Card className="glass-panel border-primary/20 overflow-hidden shadow-2xl">
          <CardHeader className="text-center py-10 px-6 bg-gradient-to-b from-primary/5 to-transparent border-b border-white/5">
            <div className="mb-4 inline-flex p-3 rounded-full bg-secondary/10 text-secondary">
              <Globe2 className="h-8 w-8" />
            </div>
            <CardTitle className="text-2xl md:text-3xl font-headline font-semibold leading-tight">
              {question.text}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 md:p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {question.options.map((option, idx) => {
                const isSelected = selectedIndex === idx;
                return (
                  <Button
                    key={idx}
                    variant={isSelected ? "default" : "outline"}
                    disabled={hasAnswered}
                    onClick={() => handleSelect(idx)}
                    className={`h-20 text-lg font-medium transition-all duration-300 border-white/10 ${
                      isSelected 
                        ? 'ring-4 ring-primary/20 scale-[1.02] shadow-xl' 
                        : 'hover:bg-white/5'
                    }`}
                  >
                    <span className="mr-auto opacity-50 text-xs font-mono bg-white/10 w-6 h-6 rounded-full flex items-center justify-center mr-3">{String.fromCharCode(65 + idx)}</span>
                    <span className="flex-1">{option}</span>
                    {isSelected && <CheckCircle2 className="ml-2 h-5 w-5" />}
                  </Button>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {hasAnswered && (
          <div className="flex items-center justify-center gap-4 bg-secondary/10 p-4 rounded-xl border border-secondary/20 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <CheckCircle2 className="h-5 w-5 text-secondary" />
            <p className="font-medium text-secondary">Réponse enregistrée. En attente des autres joueurs...</p>
          </div>
        )}
      </main>
    </div>
  );
};
