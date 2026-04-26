import type { Letter } from '@/lib/types';

type Props = {
  letter: Letter;
};

export function Cell({ letter }: Props) {
  return (
    <div className="w-14 h-14 border-2 border-zinc-300 dark:border-zinc-700 flex items-center justify-center text-3xl font-bold uppercase text-zinc-900 dark:text-zinc-100">
      {letter.char}
    </div>
  );
}
