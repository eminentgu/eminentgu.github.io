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

export const ResearchMap = () => (
  <section id="research" className="map-section">
    <div className="wrap"><div className="map-grid">
      <div className="map-copy"><p className="folio">My PhD research question</p>
        <h2>How do identical agents develop <em>different skills?</em></h2>
        <p>At Amber, I saw agents start from the same template and people teach them different routines. My PhD proposal asks whether agents can learn those routines themselves, from the fixes their partners make.</p>
      </div>
      <nav className="research-map" aria-label="Explore the two research directions">
        <div className="map-root">Transferable expertise</div>
        <BranchLines />
        <div className="map-leaves">
          <a className="agent-leaf" href="#agents"><strong>Evolving agent systems</strong><span>Trustworthy AI ↓</span></a>
          <a className="physical-leaf" href="#physical"><strong>Physical AI</strong><span>3D perception ↓</span></a>
        </div>
      </nav>
      </div>
      <div className="research-pair" id="publications">
        <article className="agent-thread" id="agents" aria-labelledby="agent-title">
          <h3 id="agent-title">Learning from a handoff</h3>
          <p id="experience">At NOVOAI I built a second agent to check insurance findings against their source clauses. At Amber I built the Go workflow layer that tracks a task as it moves between agents. Together these led me to a test: after a partner corrects an output, does the next partner have less to fix?</p>
          <div className="evidence-links"><a href={slidesHref + '#sys-amber'}>Inside NEX ↗</a><a href="https://arxiv.org/abs/2512.19016">DREAM · agent safety ↗</a></div>
        </article>
        <article className="physical-thread" id="physical" aria-labelledby="physical-title">
          <h3 id="physical-title">Carrying a skill into a new scene</h3>
          <p>My first-author ECAI work used four examples per class to recognize 3D shapes. At AAAI, our MRPD model improved accuracy on corrupted point clouds from 65.89% to 72.58%. I want to test transfer on a robot arm next: can it learn from a difficult grasp how to place an object for a different partner?</p>
          <div className="evidence-links"><a href={slidesHref + '#paper-mrpd'}>MRPD · AAAI ↗</a><a href={slidesHref + '#paper-dmmpt'}>DMMPT · ECAI ↗</a></div>
        </article>
      </div>
      <a className="text-link proposal-link" href={slidesHref + '#proposal'}>Explore the proposed experiments ↗</a>
    </div>
  </section>
);
