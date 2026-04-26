import type { Guess } from '@/lib/types';
import { Cell } from './Cell';

type Props = {
  guess: Guess;
};

export function Row({ guess }: Props) {
  return (
    <div className="flex gap-1.5">
      {guess.map((letter, i) => (
        <Cell key={i} letter={letter} />
      ))}
    </div>
  );
}
