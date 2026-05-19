export type Player = {
  id: string;
  nickname: string;
  score: number;
};

export type PlayerResponse = {
  playerId: string;
  optionIndex: number;
  timestamp: number; // Temps écoulé en ms depuis le début de la question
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
  currentResponses: PlayerResponse[];
  roundFact?: string;
};
