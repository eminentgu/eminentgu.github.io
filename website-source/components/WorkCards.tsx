import { useLocale } from '../locale';
import type { WorkEntry } from '../workEntries';

const assets = '/slides/phd-portfolio-assets/';
const publicationMarks: Record<string, string> = {
  'pub-aaai2026': assets + 'aaai_logo.png',
  'pub-iccv2025': '/media/iccv-logo.svg',
  'pub-dream': '/media/arxiv-logo.svg',
  'pub-e2at': '/media/arxiv-logo.svg',
  pub1: assets + 'ecai_logo.png',
};

export function WorkMark({ entry }: { entry: WorkEntry }) {
  const source = entry.thumbnail || publicationMarks[entry.id];
  const short = (entry.meta.startsWith('Submitted') || entry.meta === '已投稿') ? 'MS' : entry.id === 'work-whispercare' ? 'WC'
    : entry.id === 'work-skyrail' ? 'SR' : entry.meta.split(' ')[0];
  return <span className="work-mark" data-entry={entry.id} aria-hidden="true">{source
    ? <img src={source} alt="" /> : <span>{short}</span>}</span>;
}

interface Props {
  detailId: string;
  entries: readonly WorkEntry[];
  active: string;
  select: (id: string) => void;
}

export function WorkCards({ entries, active, select, detailId }: Props) {
  const { t } = useLocale();
  return <div className="catalog-index" role="group" aria-label={t("Matching records","匹配的条目")}>
    {entries.map(entry => <button type="button" key={entry.id} className="index-card"
      aria-pressed={entry.id === active} aria-controls={detailId} onClick={() => select(entry.id)} title={entry.title}>
      <WorkMark entry={entry} /><span><strong>{entry.title.split(' · ')[0]}</strong>
        <small>{entry.id.startsWith('work-') ? entry.role.split(' · ')[0] : entry.meta}</small></span>
    </button>)}
  </div>;
}

export function NeighborCard({ entry, side, choose }: { entry: WorkEntry; side: 'previous' | 'next'; choose: () => void }) {
  const { t } = useLocale();
  return <button type="button" className={'neighbor ' + side} onClick={choose} aria-label={t(side + ': ',side === 'previous' ? '上一项：' : '下一项：') + entry.title}>
    <span className="neighbor-face" aria-hidden="true">
      <WorkMark entry={entry}/><strong>{entry.title.split(' · ')[0]}</strong><small>{entry.meta}</small>
      {entry.image && <img className="neighbor-figure" src={entry.image} alt="" loading="lazy" />}
    </span>
  </button>;
}
