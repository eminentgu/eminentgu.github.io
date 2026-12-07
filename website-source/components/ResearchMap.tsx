import { ResearchTree } from './ResearchTree';
import { slidesHref } from '../slides';

export const ResearchMap = () => (
  <section id="research" className="map-section" aria-labelledby="proposal-title">
    <div className="wrap">
      <header className="map-copy"><p className="folio">PhD research proposal</p>
        <h2 id="proposal-title">How do identical agents develop <em>different skills?</em></h2>
        <p>At Amber, I watched people teach different routines to agents that began with the same template. I want to test whether agents can learn those routines from the repairs their partners make, then use them with a new partner or in a new physical setting.</p>
      </header>
      <ResearchTree />
      <div className="study-plan" id="transfer">
        <header><p className="folio">Proposed study</p><h3>What would count as specialization?</h3></header>
        <ol>
          <li id="handoff"><h4>Replay the same handoff</h4><p>Start agents with the same model, tools and memory budget. At a saved checkpoint, give one the recipient’s exact repair. Compare it with its own trace, a failure flag and a neutral message of the same length.</p></li>
          <li><h4>Keep a rule only if it transfers</h4><p>An independent verifier checks the repair on held-out tasks. Split a skill library only when a rule helps one family of tasks and hurts another. Measure the rework saved against the cost of storing and retrieving the rule.</p></li>
          <li><h4>Change the partner</h4><p>Clear the shared history and test the agent alone and with a stranger. Swap the learned skills, then merge them into an equally sized shared pool. If the gains vanish with a new partner, they depended on that pairing.</p></li>
        </ol>
        <a className="text-link" href={slidesHref + '#proposal-experiments'}>Explore the experimental design ↗</a>
      </div>

    </div>
  </section>
);
