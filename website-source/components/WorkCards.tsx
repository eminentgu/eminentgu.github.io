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
