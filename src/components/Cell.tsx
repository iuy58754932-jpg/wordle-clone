import type { Letter, LetterStatus } from '@/lib/types';

const statusClasses: Record<LetterStatus, string> = {
  empty: 'border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100',
  absent: 'bg-zinc-500 border-zinc-500 text-white',
  present: 'bg-yellow-500 border-yellow-500 text-white',
  correct: 'bg-green-600 border-green-600 text-white',
};

type Props = {
  letter: Letter;
};

export function Cell({ letter }: Props) {
  return (
    <div
      className={`flex h-14 w-14 items-center justify-center border-2 text-3xl font-bold uppercase ${statusClasses[letter.status]}`}
    >
      {letter.char}
    </div>
  );
}
