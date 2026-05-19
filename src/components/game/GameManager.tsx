"use client";

import React, { useState, useEffect } from 'react';
import { HomeView } from './HomeView';
import { LobbyView } from './LobbyView';
import { QuizView } from './QuizView';
import { JudgingView } from './JudgingView';
import { ResultsView } from './ResultsView';
import { Room, Player } from '@/lib/game-types';
import { getRandomQuestions } from '@/lib/questions-data';
import { useToast } from '@/hooks/use-toast';
import { learnCountryFacts } from '@/ai/flows/learn-country-facts';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { Trophy, Globe2 } from 'lucide-react';
import { playRevealSound, playResultsSound } from '@/lib/sounds';

export const GameManager: React.FC = () => {
  const { toast } = useToast();
  const [currentUser, setCurrentUser] = useState<Player | null>(null);
  const [room, setRoom] = useState<Room | null>(null);
  const [hasAnswered, setHasAnswered] = useState(false);

  const generateRoomCode = () => {
    return Math.random().toString(36).substring(2, 8).toUpperCase();
  };

  const createRoom = (nickname: string) => {
    const host: Player = {
      id: 'p1',
      nickname,
      score: 0,
      isHost: true
    };
    setCurrentUser(host);
    
    const newRoom: Room = {
      id: 'r1',
      code: generateRoomCode(),
      players: [host],
      status: 'LOBBY',
      currentQuestionIndex: 0,
      questions: []
    };
    setRoom(newRoom);

    setTimeout(() => {
      setRoom(prev => {
        if (!prev) return prev;
        const bot: Player = { id: 'bot1', nickname: 'BotExplorer', score: 0, isHost: false };
        return { ...prev, players: [...prev.players, bot] };
      });
    }, 2000);
  };

  const joinRoom = (nickname: string, code: string) => {
    const player: Player = {
      id: 'p2',
      nickname,
      score: 0,
      isHost: false
    };
    setCurrentUser(player);

    const mockRoom: Room = {
      id: 'r1',
      code: code,
      players: [
        { id: 'p1', nickname: 'HôteGeo', score: 0, isHost: true },
        player
      ],
      status: 'LOBBY',
      currentQuestionIndex: 0,
      questions: []
    };
    setRoom(mockRoom);
  };

  const startGame = () => {
    if (!room) return;
    const questions = getRandomQuestions(10);
    setRoom({
      ...room,
      status: 'QUIZ',
      questions,
      currentQuestionIndex: 0
    });
  };

  const restartGame = () => {
    setRoom(prev => {
      if (!prev) return null;
      return {
        ...prev,
        status: 'LOBBY',
        currentQuestionIndex: 0,
        questions: [],
        players: prev.players.map(p => ({ 
          ...p, 
          score: 0, 
          lastAnswerIndex: undefined, 
          lastResponseTime: undefined 
        })),
        currentWinnerId: undefined,
        roundFact: undefined
      };
    });
    setHasAnswered(false);
  };

  const handleAnswer = (index: number, responseTime: number) => {
    if (!currentUser || !room) return;
    setHasAnswered(true);

    setRoom(prev => {
      if (!prev) return prev;
      return {
        ...prev,
        players: prev.players.map(p => 
          p.id === currentUser.id ? { ...p, lastAnswerIndex: index, lastResponseTime: responseTime } : p
        )
      };
    });

    setTimeout(() => {
      setRoom(prev => {
        if (!prev) return prev;
        const bot = prev.players.find(p => p.id === 'bot1');
        if (!bot) return prev;
        
        const q = prev.questions[prev.currentQuestionIndex];
        const botCorrect = Math.random() > 0.4;
        const botAns = botCorrect ? q.correctIndex : (q.correctIndex + 1) % 4;
        const botTime = 5000 + Math.random() * 8000;

        const updatedPlayers = prev.players.map(p => 
          p.id === 'bot1' ? { ...p, lastAnswerIndex: botAns, lastResponseTime: botTime } : p
        );

        const question = prev.questions[prev.currentQuestionIndex];
        const correctOnes = updatedPlayers
          .filter(p => p.lastAnswerIndex === question.correctIndex)
          .sort((a, b) => (a.lastResponseTime || 999999) - (b.lastResponseTime || 999999));

        const winnerId = correctOnes.length > 0 ? correctOnes[0].id : null;

        playRevealSound();

        return { 
          ...prev, 
          players: updatedPlayers, 
          status: 'JUDGING',
          currentWinnerId: winnerId
        };
      });
    }, 1500);
  };

  useEffect(() => {
    if (room?.status === 'JUDGING' && room.questions[room.currentQuestionIndex]) {
      const country = room.questions[room.currentQuestionIndex].countryName;
      learnCountryFacts({ countryName: country }).then(result => {
        setRoom(prev => prev ? { ...prev, roundFact: result.fact } : prev);
      });

      const timer = setTimeout(() => {
        setRoom(prev => {
          if (!prev) return prev;
          const winnerId = prev.currentWinnerId;
          const updatedPlayers = prev.players.map(p => 
            p.id === winnerId ? { ...p, score: p.score + 1 } : p
          );
          return { ...prev, players: updatedPlayers, status: 'ROUND_RECAP' };
        });
      }, 6000);

      return () => clearTimeout(timer);
    }
  }, [room?.status, room?.currentQuestionIndex]);

  useEffect(() => {
    if (room?.status === 'ROUND_RECAP') {
      const timer = setTimeout(() => {
        setRoom(prev => {
          if (!prev) return prev;
          const nextIdx = prev.currentQuestionIndex + 1;
          const isEnd = nextIdx >= 10;
          setHasAnswered(false);

          if (isEnd) {
            return { ...prev, status: 'RESULTS' };
          } else {
            return { 
              ...prev, 
              status: 'QUIZ', 
              currentQuestionIndex: nextIdx, 
              players: prev.players.map(p => ({ ...p, lastAnswerIndex: undefined, lastResponseTime: undefined })), 
              currentWinnerId: undefined, 
              roundFact: undefined 
            };
          }
        });
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [room?.status]);

  useEffect(() => {
    if (room?.status === 'RESULTS') {
      playResultsSound();
    }
  }, [room?.status]);

  const leaveRoom = () => {
    setRoom(null);
    setCurrentUser(null);
    setHasAnswered(false);
  };

  if (!room || !currentUser) {
    return <HomeView onCreateRoom={createRoom} onJoinRoom={joinRoom} />;
  }

  switch (room.status) {
    case 'LOBBY':
      return <LobbyView roomCode={room.code} players={room.players} isHost={currentUser.isHost} onStart={startGame} onLeave={leaveRoom} />;
    
    case 'QUIZ':
      return (
        <QuizView 
          question={room.questions[room.currentQuestionIndex]} 
          questionNumber={room.currentQuestionIndex + 1}
          totalQuestions={10}
          players={room.players}
          currentPlayerId={currentUser.id}
          onAnswer={handleAnswer}
          hasAnswered={hasAnswered}
        />
      );

    case 'JUDGING':
      return (
        <JudgingView 
          question={room.questions[room.currentQuestionIndex]} 
          players={room.players} 
          winnerId={room.currentWinnerId}
          aiFact={room.roundFact}
        />
      );

    case 'ROUND_RECAP':
      const winner = room.players.find(p => p.id === room.currentWinnerId);
      return (
        <div className="min-h-screen flex items-center justify-center bg-background p-6">
          <Card className="max-w-md w-full glass-panel text-center animate-in zoom-in-95 duration-300 border-secondary/40">
            <CardHeader className="space-y-4">
              <div className="mx-auto w-20 h-20 bg-secondary/10 rounded-full flex items-center justify-center border-2 border-secondary/20">
                {winner ? (
                  <Trophy className="w-10 h-10 text-secondary" />
                ) : (
                  <Globe2 className="w-10 h-10 text-primary animate-pulse" />
                )}
              </div>
              <CardTitle className="text-3xl font-headline font-bold">
                {winner ? `${winner.nickname} gagne !` : "Question suivante..."}
              </CardTitle>
              {winner && <p className="text-muted-foreground">Préparation de la prochaine question...</p>}
            </CardHeader>
          </Card>
        </div>
      );

    case 'RESULTS':
      return <ResultsView players={room.players} onRestart={restartGame} onQuit={leaveRoom} />;

    default:
      return <HomeView onCreateRoom={createRoom} onJoinRoom={joinRoom} />;
  }
};
