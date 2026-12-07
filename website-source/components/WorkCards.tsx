import type { WorkEntry } from '../workEntries';

interface Props {
  entries: readonly WorkEntry[];
  active: string;
  select: (id: string) => void;
}

export function WorkCards({ entries, active, select }: Props) {
  return <div className="catalog-index" role="group" aria-label="Matching records">
    {entries.map(entry => {
      const [name, subtitle] = entry.title.split(' · ');
      return <button type="button" key={entry.id} className="index-card" aria-pressed={entry.id === active}
        aria-controls="record-detail" onClick={() => select(entry.id)} title={entry.title}>
        <span className="index-dot" aria-hidden="true" />
        <span className="index-name">{name}</span>
        <small>{entry.meta}</small>
        <span className="sr-only">{subtitle}</span>
      </button>;
    })}
  </div>;
}
