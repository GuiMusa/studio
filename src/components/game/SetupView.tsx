"use client";

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Globe2, UserPlus, Play, UserX } from 'lucide-react';
import { Player } from '@/lib/game-types';

interface SetupViewProps {
  onStart: (players: Player[]) => void;
}

export const SetupView: React.FC<SetupViewProps> = ({ onStart }) => {
  const [players, setPlayers] = useState<Player[]>([]);
  const [currentName, setCurrentName] = useState('');

  const addPlayer = () => {
    if (!currentName.trim()) return;
    const newPlayer: Player = {
      id: Math.random().toString(36).substr(2, 9),
      nickname: currentName.trim(),
      score: 0
    };
    setPlayers([...players, newPlayer]);
    setCurrentName('');
  };

  const removePlayer = (id: string) => {
    setPlayers(players.filter(p => p.id !== id));
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-4 bg-[url('https://picsum.photos/seed/geo/1920/1080')] bg-cover bg-center">
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />
      
      <Card className="w-full max-w-md relative glass-panel border-primary/20">
        <CardHeader className="text-center space-y-2">
          <div className="mx-auto w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mb-2">
            <Globe2 className="w-10 h-10 text-primary" />
          </div>
          <CardTitle className="text-4xl font-headline font-bold text-primary tracking-tight">
            GeoJuge Duel
          </CardTitle>
          <p className="text-muted-foreground font-medium">Enregistrement des joueurs</p>
        </CardHeader>
        
        <CardContent className="space-y-6">
          <div className="flex gap-2">
            <Input 
              placeholder="Nom du joueur..." 
              value={currentName} 
              onChange={(e) => setCurrentName(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addPlayer()}
              className="bg-background/50 border-white/10"
            />
            <Button onClick={addPlayer} size="icon" variant="secondary">
              <UserPlus className="h-5 w-5" />
            </Button>
          </div>

          <div className="space-y-2">
            {players.map(player => (
              <div key={player.id} className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/10 animate-in slide-in-from-left-2">
                <span className="font-bold text-lg">{player.nickname}</span>
                <Button variant="ghost" size="icon" className="text-destructive hover:bg-destructive/10" onClick={() => removePlayer(player.id)}>
                  <UserX className="h-4 w-4" />
                </Button>
              </div>
            ))}
            {players.length === 0 && (
              <p className="text-center text-muted-foreground italic text-sm py-4">Ajoutez au moins 2 joueurs pour commencer</p>
            )}
          </div>
        </CardContent>

        <CardFooter className="pt-4">
          <Button 
            className="w-full h-14 text-xl font-bold" 
            disabled={players.length < 2}
            onClick={() => onStart(players)}
          >
            <Play className="mr-2 h-6 w-6 fill-current" /> Lancer le Quiz
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
};
