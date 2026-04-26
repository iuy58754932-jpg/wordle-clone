import type { GameState, Guess, Letter } from './types';
import { MAX_GUESSES, WORD_LENGTH } from './constants';

export function buildDisplayRows(state: GameState): Guess[] {
  return Array.from({ length: MAX_GUESSES }, (_, rowIndex): Guess => {
    if (rowIndex < state.guesses.length) {
      return state.guesses[rowIndex];
    }
    if (rowIndex === state.guesses.length) {
      return Array.from(
        { length: WORD_LENGTH },
        (_, i): Letter => ({
          char: state.currentGuess[i] ?? '',
          status: 'empty',
        }),
      );
    }
    return Array.from(
      { length: WORD_LENGTH },
      (): Letter => ({ char: '', status: 'empty' }),
    );
  });
}
