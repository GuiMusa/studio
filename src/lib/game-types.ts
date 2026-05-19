export type Player = {
  id: string;
  nickname: string;
  score: number;
};

export type Question = {
  id: number;
  text: string;
  options: string[];
  correctIndex: number;
  countryName: string;
};

export type GameStatus = 'SETUP' | 'QUIZ' | 'FACT' | 'RESULTS';

export type GameState = {
  players: Player[];
  status: GameStatus;
  currentQuestionIndex: number;
  questions: Question[];
  currentWinnerId?: string | null;
  roundFact?: string;
};
