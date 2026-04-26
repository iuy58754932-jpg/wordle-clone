import type { Guess, Letter } from './types';
import { MAX_GUESSES, WORD_LENGTH } from './constants';

export function createEmptyBoard(): Guess[] {
  return Array.from({ length: MAX_GUESSES }, () =>
    Array.from(
      { length: WORD_LENGTH },
      (): Letter => ({ char: '', status: 'empty' }),
    ),
  );
}
