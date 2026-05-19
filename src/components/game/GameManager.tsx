"use client";

import React, { useState, useEffect } from 'react';
import { SetupView } from './SetupView';
import { QuizView } from './QuizView';
import { JudgingView } from './JudgingView';
import { ResultsView } from './ResultsView';
import { GameState, Player, Question } from '@/lib/game-types';
import { getRandomQuestions } from '@/lib/questions-data';
import { learnCountryFacts } from '@/ai/flows/learn-country-facts';
import { playRevealSound, playResultsSound } from '@/lib/sounds';
import { Toaster } from '@/components/ui/toaster';

const TOTAL_QUESTIONS = 10;

export const GameManager: React.FC = () => {
  const [game, setGame] = useState<GameState>({
    players: [],
    status: 'SETUP',
    currentQuestionIndex: 0,
    questions: []
  });

  const startGame = (players: Player[]) => {
    setGame({
      players,
      status: 'QUIZ',
      questions: getRandomQuestions(TOTAL_QUESTIONS),
      currentQuestionIndex: 0
    });
  };

  const handlePointAttribution = (winnerId: string | null) => {
    const currentQuestion = game.questions[game.currentQuestionIndex];
    
    // Jouer le son de révélation
    playRevealSound();

    setGame(prev => ({
      ...prev,
      status: 'FACT',
      currentWinnerId: winnerId,
      players: prev.players.map(p => p.id === winnerId ? { ...p, score: p.score + 1 } : p)
    }));

    // Charger le fait IA
    learnCountryFacts({ countryName: currentQuestion.countryName }).then(result => {
      setGame(prev => ({ ...prev, roundFact: result.fact }));
    });
  };

  const nextQuestion = () => {
    setGame(prev => {
      const nextIdx = prev.currentQuestionIndex + 1;
      if (nextIdx >= TOTAL_QUESTIONS) {
        playResultsSound();
        return { ...prev, status: 'RESULTS' };
      }
      return {
        ...prev,
        status: 'QUIZ',
        currentQuestionIndex: nextIdx,
        currentWinnerId: undefined,
        roundFact: undefined
      };
    });
  };

  const resetGame = () => {
    setGame({
      players: [],
      status: 'SETUP',
      currentQuestionIndex: 0,
      questions: [],
      currentWinnerId: undefined,
      roundFact: undefined
    });
  };

  const restartWithSamePlayers = () => {
    setGame(prev => ({
      ...prev,
      players: prev.players.map(p => ({ ...p, score: 0 })),
      status: 'QUIZ',
      questions: getRandomQuestions(TOTAL_QUESTIONS),
      currentQuestionIndex: 0,
      currentWinnerId: undefined,
      roundFact: undefined
    }));
  };

  return (
    <main className="min-h-screen bg-background text-foreground">
      {game.status === 'SETUP' && <SetupView onStart={startGame} />}
      
      {game.status === 'QUIZ' && (
        <QuizView 
          question={game.questions[game.currentQuestionIndex]} 
          questionNumber={game.currentQuestionIndex + 1}
          totalQuestions={TOTAL_QUESTIONS}
          players={game.players}
          onWin={handlePointAttribution}
        />
      )}

      {game.status === 'FACT' && (
        <JudgingView 
          question={game.questions[game.currentQuestionIndex]}
          winner={game.players.find(p => p.id === game.currentWinnerId)}
          aiFact={game.roundFact}
          onNext={nextQuestion}
        />
      )}

      {game.status === 'RESULTS' && (
        <ResultsView 
          players={game.players} 
          onRestart={restartWithSamePlayers} 
          onNewGame={resetGame} 
        />
      )}
      
      <Toaster />
    </main>
  );
};
