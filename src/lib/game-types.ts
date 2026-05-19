export type Player = {
  id: string;
  nickname: string;
  score: number;
  isHost: boolean;
  lastResponseTime?: number; // in ms
  lastAnswerIndex?: number;
};

export type Question = {
  id: number;
  text: string;
  options: string[];
  correctIndex: number;
  countryName: string; // Used for AI facts
};

export type GameState = 'HOME' | 'LOBBY' | 'QUIZ' | 'JUDGING' | 'ROUND_RECAP' | 'RESULTS';

export type Room = {
  id: string;
  code: string;
  players: Player[];
  status: GameState;
  currentQuestionIndex: number;
  questions: Question[];
  currentWinnerId?: string | null;
  roundFact?: string;
};
