import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Globe2, Users, Trophy } from 'lucide-react';

interface HomeViewProps {
  onCreateRoom: (nickname: string) => void;
  onJoinRoom: (nickname: string, code: string) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ onCreateRoom, onJoinRoom }) => {
  const [nickname, setNickname] = useState('');
  const [roomCode, setRoomCode] = useState('');
  const [error, setError] = useState('');

  const handleCreate = () => {
    if (!nickname.trim()) {
      setError('Veuillez entrer un pseudo.');
      return;
    }
    onCreateRoom(nickname);
  };

  const handleJoin = () => {
    if (!nickname.trim()) {
      setError('Veuillez entrer un pseudo.');
      return;
    }
    if (roomCode.length !== 6) {
      setError('Le code de salle doit comporter 6 caractères.');
      return;
    }
    onJoinRoom(nickname, roomCode.toUpperCase());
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
          <p className="text-muted-foreground font-medium">L'arbitrage ultime de la connaissance géographique</p>
        </CardHeader>
        
        <CardContent className="space-y-6 pt-4">
          <div className="space-y-2">
            <label className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Ton Pseudo</label>
            <Input 
              placeholder="Ex: Explorateur24" 
              value={nickname} 
              onChange={(e) => {
                setNickname(e.target.value);
                setError('');
              }}
              className="bg-background/50 border-white/10 h-12 text-lg focus:ring-primary"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 pt-2">
            <Button onClick={handleCreate} size="lg" className="h-14 text-lg font-bold">
              <Users className="mr-2 h-5 w-5" /> Créer une salle
            </Button>
            
            <div className="relative py-2">
              <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-white/10" /></div>
              <div className="relative flex justify-center text-xs uppercase"><span className="bg-card px-2 text-muted-foreground">OU REJOINDRE</span></div>
            </div>

            <div className="flex gap-2">
              <Input 
                placeholder="Code (ex: AZERTY)" 
                value={roomCode} 
                onChange={(e) => {
                  setRoomCode(e.target.value.toUpperCase());
                  setError('');
                }}
                className="uppercase bg-background/50 border-white/10 h-12 text-center font-mono text-xl tracking-widest"
                maxLength={6}
              />
              <Button onClick={handleJoin} variant="secondary" size="lg" className="h-12 px-8 font-bold">
                Rejoindre
              </Button>
            </div>
          </div>

          {error && <p className="text-destructive text-sm font-medium text-center animate-bounce">{error}</p>}
        </CardContent>

        <CardFooter className="flex justify-around text-muted-foreground text-xs font-medium border-t border-white/5 pt-6">
          <div className="flex items-center gap-1"><Trophy className="w-3 h-3 text-secondary" /> 10 Questions</div>
          <div className="flex items-center gap-1"><Users className="w-3 h-3 text-secondary" /> Multi-joueur</div>
          <div className="flex items-center gap-1"><Globe2 className="w-3 h-3 text-secondary" /> Temps Réel</div>
        </CardFooter>
      </Card>
    </div>
  );
};
