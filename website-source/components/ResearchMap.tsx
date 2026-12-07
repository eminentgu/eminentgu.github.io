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
    <div className="wrap map-grid">
      <div className="map-copy"><p className="folio">My PhD research question</p>
        <h2>How do identical agents develop <em>different skills?</em></h2>
        <p>At Amber, I noticed that a task could pass its checks and still leave the next person fixing it. I want to know whether those edits can teach agents complementary skills they can use with someone new.</p>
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
  </section>
);
