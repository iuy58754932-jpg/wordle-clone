'use client';

import { useEffect, useState } from 'react';
import type { GameState } from '@/lib/types';
import { WORD_LENGTH } from '@/lib/constants';
import { buildDisplayRows } from '@/lib/board';
import { evaluateGuess } from '@/lib/validate';
import { Board } from './Board';

const ANSWER = 'REACT';

export function Game() {
  const [state, setState] = useState<GameState>({
    answer: ANSWER,
    guesses: [],
    currentGuess: '',
    status: 'playing',
  });

  useEffect(() => {
    function handleKeydown(e: KeyboardEvent) {
      const key = e.key.toUpperCase();

      if (key === 'BACKSPACE') {
        setState((prev) => {
          if (prev.status !== 'playing') return prev;
          return { ...prev, currentGuess: prev.currentGuess.slice(0, -1) };
        });
        return;
      }

      if (key === 'ENTER') {
        setState((prev) => {
          if (prev.status !== 'playing') return prev;
          if (prev.currentGuess.length !== WORD_LENGTH) return prev;

          const evaluated = evaluateGuess(prev.currentGuess, prev.answer);
          return {
            ...prev,
            guesses: [...prev.guesses, evaluated],
            currentGuess: '',
          };
        });
        return;
      }

      if (/^[A-Z]$/.test(key)) {
        setState((prev) => {
          if (prev.status !== 'playing') return prev;
          if (prev.currentGuess.length >= WORD_LENGTH) return prev;
          return { ...prev, currentGuess: prev.currentGuess + key };
        });
      }
    }

    window.addEventListener('keydown', handleKeydown);
    return () => window.removeEventListener('keydown', handleKeydown);
  }, []);

  return <Board rows={buildDisplayRows(state)} />;
}
