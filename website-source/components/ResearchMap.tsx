import { slidesHref } from '../slides';

// Each bundle follows the same trunk before bending towards its research direction.
function BranchLines() {
  return <svg className="tree-lines" viewBox="0 0 480 170" preserveAspectRatio="none" aria-hidden="true">
    {[-1, 1].map(direction => (
      <g key={direction} className={direction < 0 ? 'agent-ink' : 'physical-ink'} fill="none">
        {Array.from({ length: 24 }, (_, i) => {
          const spread = i / 23;
          const end = 240 + direction * 120;
          const path = `M240 0 C240 ${30 + spread * 70}, ${end - direction * (40 + spread * 110)} 46, ${end} 164`;
          return <path key={i} d={path} strokeWidth="1" opacity={0.32 + spread * 0.5} />;
        })}
      </g>
    ))}
  </svg>;
}

type BranchGroup = { label: string; links: [string, string][] };

const agentGroups: BranchGroup[] = [
  { label: 'Evolution', links: [['Amber Group · NEX', 'work-amber']] },
  { label: 'Systems', links: [['NOVOAI', 'work-novoai'], ['SQUIRL', 'pub-squirl'], ['DREAM', 'pub-dream']] },
  { label: 'Data', links: [['Ximalaya', 'work-ximalaya']] },
  { label: 'Applications', links: [['WhisperCare', 'work-whispercare'], ['Skyrail', 'work-skyrail']] },
];
const physicalGroups: BranchGroup[] = [
  { label: '3D point clouds', links: [['DMMPT · Few-shot recognition', 'pub1'], ['MRPD · Robust recognition', 'pub-aaai2026'], ['TriEn-Net · Segmentation', 'pub2']] },
  { label: 'Embodied safety', links: [['E²AT · JetCobot arm', 'pub-e2at']] },
  { label: '3D generation', links: [['CAMEL · Scene watermarking', 'pub-camel']] },
];

function TreeBranch({ id, title, groups }: { id: string; title: string; groups: BranchGroup[] }) {
  return <div id={id} className="tree-branch"><h3>{title}</h3>
    <ul>{groups.map(group => <li key={group.label}><strong>{group.label}</strong>
      <div>{group.links.map(([label, target]) => <a key={target} href={'#' + target}>{label}</a>)}</div>
    </li>)}</ul>
  </div>;
}

export const ResearchMap = () => (
  <section id="research" className="map-section" aria-labelledby="proposal-title">
    <div className="wrap">
      <header className="map-copy"><p className="folio">PhD research proposal</p>
        <h2 id="proposal-title">How do identical agents develop <em>different skills?</em></h2>
        <p>At Amber, I watched people teach different routines to agents that began with the same template. I want to test whether agents can learn those routines from the repairs their partners make, then use them with a new partner or in a new physical setting.</p>
      </header>
      <nav className="rp-tree" aria-label="Research directions and their supporting work">
        <div className="map-root">Transferable expertise</div>
        <BranchLines />
        <div className="tree-branches">
          <TreeBranch id="agents" title="Agent systems" groups={agentGroups} />
          <TreeBranch id="physical" title="Physical AI" groups={physicalGroups} />
        </div>
      </nav>
      <div className="study-plan" id="transfer">
        <header><p className="folio">Proposed study</p><h3>What would count as specialization?</h3></header>
        <ol>
          <li id="handoff"><h4>Replay the same handoff</h4><p>Start agents with the same model, tools and memory budget. At a saved checkpoint, give one the recipient’s exact repair. Compare it with its own trace, a failure flag and a neutral message of the same length.</p></li>
          <li><h4>Keep a rule only if it transfers</h4><p>An independent verifier checks the repair on held-out tasks. Split a skill library only when a rule helps one family of tasks and hurts another. Measure the rework saved against the cost of storing and retrieving the rule.</p></li>
          <li><h4>Change the partner</h4><p>Clear the shared history and test the agent alone and with a stranger. Swap the learned skills, then merge them into an equally sized shared pool. If the gains vanish with a new partner, they depended on that pairing.</p></li>
        </ol>
        <a className="text-link" href={slidesHref + '#proposal'}>Explore the experimental design ↗</a>
      </div>

    </div>
  </section>
);
