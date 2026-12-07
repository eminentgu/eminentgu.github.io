import { useState } from 'react';
import { slidesHref } from '../slides';

const systems = [
  {
    name: 'NEX workflow', title: 'One task, across sessions',
    steps: [],
    metric: '18,001 runs', context: '298 agents · 261 active employees',
    evidence: 'NEX fleet · 7 days to 1 Dec 2026',
  },
  {
    name: 'Knowledge layer', title: 'From meeting to employee profile',
    steps: [['MeetingBot', 'A recording becomes a transcript and notes'], ['WeKnora', 'A versioned record supports a profile update'], ['Employee profile', 'The update links back to its meeting evidence']],
    metric: '2,837 source docs', context: '6,162 linked wiki pages · 270 profiles',
    evidence: 'WeKnora staging inventory · 17 Nov 2026',
  },
];

export function AmberCase() {
  const [index, setIndex] = useState(0);
  const system = systems[index];
  return <div className="amber-case">
    <div className="amber-identity">
      <img src="/media/ambr-agents.webp" width="1050" height="551" alt="AMBR" />
      <div className="amber-metrics"><strong>{system.metric}</strong><span>{system.context}</span><small>{system.evidence}</small></div>
    </div>
    <div className="amber-system">
      <div className="amber-switch" role="group" aria-label="Explore Amber systems">
        {systems.map((s, i) => <button type="button" key={s.name} aria-pressed={index === i} aria-controls="amber-diagram"
          onClick={() => setIndex(i)}>{s.name}</button>)}
      </div>
      <div id="amber-diagram" key={system.name} className="amber-diagram" aria-live="polite">
        <h4>{system.title}</h4>
        {index === 0 ? <a className="nex-plate" href={slidesHref + '#sys-amber'}>
          <img src="/media/nex-architecture.webp" width="1918" height="537" loading="lazy"
            alt="NEX architecture. The Go control plane persists ownership, dependencies and artifacts for Centaur cloud sessions and on-device Buddy agents." />
          <span>Read the architecture slide ↗</span>
        </a> : <ol>{system.steps.map(([label, detail]) => <li key={label}><strong>{label}</strong><span>{detail}</span></li>)}</ol>}
      </div>
    </div>
  </div>;
}
