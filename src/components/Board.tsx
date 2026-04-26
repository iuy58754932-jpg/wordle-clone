import type { Guess } from '@/lib/types';
import { Row } from './Row';

type Props = {
  rows: Guess[];
};

export function Board({ rows }: Props) {
  return (
    <div className="flex flex-col gap-1.5">
      {rows.map((row, i) => (
        <Row key={i} guess={row} />
      ))}
    </div>
  );
}
