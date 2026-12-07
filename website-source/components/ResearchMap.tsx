import { PaperReader } from './PaperReader';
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
      <div className="research-pair">
        <article className="agent-thread" id="agents" aria-labelledby="agent-title">
          <h3 id="agent-title">Learning from a handoff</h3>
          <p id="experience">At NOVOAI I built a second agent to check insurance findings against their source clauses. At Amber I built the Go workflow layer that tracks a task as it moves between agents. Together these led me to a test: after a partner corrects an output, does the next partner have less to fix?</p>
          <figure className="system-plate"><a href="https://github.com/eminentgu/skyrail"><img src="/media/skyrail-workspace.webp" width="1350" height="847" alt="Skyrail showing a Codex conversation beside the Mac application the user can take over" loading="lazy" /></a></figure>
          <h4>Skyrail · a workspace for human handoffs</h4>
          <p>I built Skyrail to run Codex on my Mac and follow its work from a phone or desktop browser. I can see the application it is using, take control when a task needs my input, and hand it back. It gives me a concrete setting for thinking about who controls the next action.</p>
          <div className="evidence-links"><a href="https://github.com/eminentgu/skyrail">Skyrail source ↗</a><a href={slidesHref + '#sys-amber'}>NEX architecture ↗</a><a href="#pub-dream">DREAM paper ↓</a></div>
        </article>
        <article className="physical-thread" id="physical" aria-labelledby="physical-title">
          <h3 id="physical-title">Carrying a skill into a new scene</h3>
          <p>My first-author ECAI work used four examples per class to recognize 3D shapes. At AAAI, our MRPD model improved accuracy on corrupted point clouds from 65.89% to 72.58%. I want to test transfer on a robot arm next: can it learn from a difficult grasp how to place an object for a different partner?</p>
          <figure className="system-plate conference-scene"><a href="https://x.com/eminentgu/status/1848345127003312635"><img src="/media/ecai-room.webp" alt="DMMPT on the projection screen at ECAI 2024" loading="lazy" /></a></figure>
          <h4>From object prompts to robot handoffs</h4>
          <p>DMMPT taught me how a small set of prompts can adapt a frozen model. E²AT took evaluation onto a JetCobot arm. For the proposed handoff study, I would change the layout and the receiving arm, then check whether a learned placement rule still leaves the object graspable.</p>
          <div className="evidence-links"><a href="#pub-aaai2026">MRPD paper ↓</a><a href="#pub1">DMMPT paper ↓</a><a href="#pub-e2at">E²AT preprint ↓</a></div>
        </article>
      </div>
      <div className="study-plan" id="transfer">
        <header><p className="folio">Proposed study</p><h3>What would count as specialization?</h3></header>
        <ol>
          <li id="handoff"><h4>Replay the same handoff</h4><p>Start agents with the same model, tools and memory budget. At a saved checkpoint, give one the recipient’s exact repair. Compare it with its own trace, a failure flag and a neutral message of the same length.</p></li>
          <li><h4>Keep a rule only if it transfers</h4><p>An independent verifier checks the repair on held-out tasks. Split a skill library only when a rule helps one family of tasks and hurts another. Measure the rework saved against the cost of storing and retrieving the rule.</p></li>
          <li><h4>Change the partner</h4><p>Clear the shared history and test the agent alone and with a stranger. Swap the learned skills, then merge them into an equally sized shared pool. If the gains vanish with a new partner, they depended on that pairing.</p></li>
        </ol>
        <a className="text-link" href={slidesHref + '#proposal'}>Explore the experimental design ↗</a>
      </div>
      <PaperReader />
    </div>
  </section>
);
