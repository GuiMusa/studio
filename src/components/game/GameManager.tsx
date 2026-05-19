"use client";

import React, { useState, useEffect } from 'react';
import { SetupView } from './SetupView';
import { QuizView } from './QuizView';
import { JudgingView } from './JudgingView';
import { ResultsView } from './ResultsView';
import { GameState, Player, PlayerResponse } from '@/lib/game-types';
import { getRandomQuestions } from '@/lib/questions-data';
import { learnCountryFacts } from '@/ai/flows/learn-country-facts';
import { playRevealSound, playResultsSound } from '@/lib/sounds';

const TOTAL_QUESTIONS = 10;
const ROUND_TIME = 20;

export const GameManager: React.FC = () => {
  const [game, setGame] = useState<GameState>({
    players: [],
    status: 'SETUP',
    currentQuestionIndex: 0,
    questions: [],
    currentResponses: []
  });

  const startGame = (players: Player[]) => {
    setGame({
      players,
      status: 'QUIZ',
      questions: getRandomQuestions(TOTAL_QUESTIONS),
      currentQuestionIndex: 0,
      currentResponses: []
    });
  };

  const handleAllResponded = (responses: PlayerResponse[]) => {
    const currentQuestion = game.questions[game.currentQuestionIndex];
    
    // Calcul des points
    const correctPlayers = responses.filter(r => r.optionIndex === currentQuestion.correctIndex);
    
    setGame(prev => ({
      ...prev,
      status: 'FACT',
      currentResponses: responses,
      players: prev.players.map(p => {
        const isCorrect = correctPlayers.some(cp => cp.playerId === p.id);
        return isCorrect ? { ...p, score: p.score + 1 } : p;
      })
    }));

    playRevealSound();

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
        currentResponses: [],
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
      currentResponses: []
    });
  };

  const restartWithSamePlayers = () => {
    setGame(prev => ({
      ...prev,
      players: prev.players.map(p => ({ ...p, score: 0 })),
      status: 'QUIZ',
      questions: getRandomQuestions(TOTAL_QUESTIONS),
      currentQuestionIndex: 0,
      currentResponses: [],
      roundFact: undefined
    }));
  };

  return (
    <div className="min-h-screen">
      {game.status === 'SETUP' && <SetupView onStart={startGame} />}
      
      {game.status === 'QUIZ' && (
        <QuizView 
          question={game.questions[game.currentQuestionIndex]} 
          questionNumber={game.currentQuestionIndex + 1}
          totalQuestions={TOTAL_QUESTIONS}
          players={game.players}
          timeLimit={ROUND_TIME}
          onComplete={handleAllResponded}
        />
      )}

      {game.status === 'FACT' && (
        <JudgingView 
          question={game.questions[game.currentQuestionIndex]}
          players={game.players}
          responses={game.currentResponses}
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
    </div>
  );
};
