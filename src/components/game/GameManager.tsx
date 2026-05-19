"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { HomeView } from './HomeView';
import { LobbyView } from './LobbyView';
import { QuizView } from './QuizView';
import { JudgingView } from './JudgingView';
import { ResultsView } from './ResultsView';
import { GameState, Room, Player, Question } from '@/lib/game-types';
import { getRandomQuestions } from '@/lib/questions-data';
import { useToast } from '@/hooks/use-toast';
import { learnCountryFacts } from '@/ai/flows/learn-country-facts';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { Trophy, XCircle } from 'lucide-react';

export const GameManager: React.FC = () => {
  const { toast } = useToast();
  const [currentUser, setCurrentUser] = useState<Player | null>(null);
  const [room, setRoom] = useState<Room | null>(null);
  const [hasAnswered, setHasAnswered] = useState(false);

  // Generate 6-char room code
  const generateRoomCode = () => {
    return Math.random().toString(36).substring(2, 8).toUpperCase();
  };

  // Mock Socket interaction: Create Room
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

    // Simulation: Add a bot after 3 seconds
    setTimeout(() => {
      setRoom(prev => {
        if (!prev) return prev;
        const bot: Player = { id: 'bot1', nickname: 'BotExplorer', score: 0, isHost: false };
        return { ...prev, players: [...prev.players, bot] };
      });
    }, 3000);
  };

  // Mock Socket interaction: Join Room
  const joinRoom = (nickname: string, code: string) => {
    // In a real app, we would verify with server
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

  // Mock Socket interaction: Start Game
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

  // Mock Socket interaction: Answer Question
  const handleAnswer = (index: number, responseTime: number) => {
    if (!currentUser || !room) return;
    setHasAnswered(true);

    // Update local player state
    setRoom(prev => {
      if (!prev) return prev;
      const updatedPlayers = prev.players.map(p => {
        if (p.id === currentUser.id) {
          return { ...p, lastAnswerIndex: index, lastResponseTime: responseTime };
        }
        return p;
      });
      return { ...prev, players: updatedPlayers };
    });

    // Mock bot answering immediately
    setTimeout(() => {
      setRoom(prev => {
        if (!prev) return prev;
        const bot = prev.players.find(p => p.id === 'bot1');
        if (!bot) return prev;
        
        const q = prev.questions[prev.currentQuestionIndex];
        const botCorrect = Math.random() > 0.3; // 70% chance bot is right
        const botAns = botCorrect ? q.correctIndex : (q.correctIndex + 1) % 4;

        const updatedPlayers = prev.players.map(p => {
          if (p.id === 'bot1') {
            return { ...p, lastAnswerIndex: botAns, lastResponseTime: 8000 + Math.random() * 5000 };
          }
          return p;
        });
        
        // Transition to JUDGING when everyone has "answered"
        return { ...prev, players: updatedPlayers, status: 'JUDGING' };
      });
    }, 2000);
  };

  // Effect to load AI fact when entering judging phase
  useEffect(() => {
    if (room?.status === 'JUDGING' && room.questions[room.currentQuestionIndex]) {
      const country = room.questions[room.currentQuestionIndex].countryName;
      learnCountryFacts({ countryName: country }).then(result => {
        setRoom(prev => prev ? { ...prev, roundFact: result.fact } : prev);
      });
    }
  }, [room?.status, room?.currentQuestionIndex]);

  // Mock Socket interaction: Judge winner
  const handleJudge = (winnerId: string | null) => {
    if (!room) return;

    setRoom(prev => {
      if (!prev) return prev;
      const updatedPlayers = prev.players.map(p => {
        if (p.id === winnerId) {
          return { ...p, score: p.score + 1 };
        }
        return p;
      });
      return { ...prev, players: updatedPlayers, status: 'ROUND_RECAP', currentWinnerId: winnerId };
    });

    // After 3 seconds of recap, move to next question or end
    setTimeout(() => {
      setRoom(prev => {
        if (!prev) return prev;
        const nextIdx = prev.currentQuestionIndex + 1;
        const isEnd = nextIdx >= 10;
        
        setHasAnswered(false);

        if (isEnd) {
          return { ...prev, status: 'RESULTS' };
        } else {
          // Reset round data
          const resetPlayers = prev.players.map(p => ({ ...p, lastAnswerIndex: undefined, lastResponseTime: undefined }));
          return { ...prev, status: 'QUIZ', currentQuestionIndex: nextIdx, players: resetPlayers, currentWinnerId: undefined, roundFact: undefined };
        }
      });
    }, 3000);
  };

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
          isHost={currentUser.isHost} 
          question={room.questions[room.currentQuestionIndex]} 
          players={room.players} 
          onJudge={handleJudge}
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
                {winner ? <Trophy className="w-10 h-10 text-secondary" /> : <XCircle className="w-10 h-10 text-destructive" />}
              </div>
              <CardTitle className="text-3xl font-headline font-bold">
                {winner ? `${winner.nickname} gagne !` : "Aucun gagnant"}
              </CardTitle>
              <p className="text-muted-foreground">Préparation de la prochaine question...</p>
            </CardHeader>
          </Card>
        </div>
      );

    case 'RESULTS':
      return <ResultsView players={room.players} onRestart={leaveRoom} onQuit={leaveRoom} />;

    default:
      return <HomeView onCreateRoom={createRoom} onJoinRoom={joinRoom} />;
  }
};
