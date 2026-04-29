import type { Letter, LetterStatus } from './types';

export function evaluateGuess(guess: string, answer: string): Letter[] {
  const length = guess.length;
  const statuses: LetterStatus[] = new Array(length).fill('absent');
  const consumed: boolean[] = new Array(length).fill(false);

  // Pass 1: mark exact matches as 'correct' (green)
  for (let i = 0; i < length; i++) {
    if (guess[i] === answer[i]) {
      statuses[i] = 'correct';
      consumed[i] = true;
    }
  }

  // Pass 2: mark remaining letters as 'present' (yellow) if they exist
  // somewhere in the answer (in a position not already consumed)
  for (let i = 0; i < length; i++) {
    if (statuses[i] === 'correct') continue;
    for (let j = 0; j < length; j++) {
      if (!consumed[j] && guess[i] === answer[j]) {
        statuses[i] = 'present';
        consumed[j] = true;
        break;
      }
    }
  }

  return guess.split('').map(
    (char, i): Letter => ({ char, status: statuses[i] }),
  );
}
