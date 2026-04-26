export type LetterStatus = 'empty' | 'absent' | 'present' | 'correct';

export type Letter = {
  char: string;
  status: LetterStatus;
};

export type Guess = Letter[];

export type GameStatus = 'playing' | 'won' | 'lost';

export type GameState = {
  answer: string;
  guesses: Guess[];
  currentGuess: string;
  status: GameStatus;
};
