import { Board } from '@/components/Board';
import { createEmptyBoard } from '@/lib/board';

export default function Home() {
  const rows = createEmptyBoard();

  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-8 bg-zinc-50 p-4 dark:bg-zinc-950">
      <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
        Wordle Clone
      </h1>
      <Board rows={rows} />
    </main>
  );
}
