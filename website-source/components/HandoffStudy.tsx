import React, { useState } from 'react';

const steps = [
  {
    label: 'Delivery', heading: 'The query runs.',
    body: 'A worker is asked for all of April’s transactions. The query passes its syntax check. A timestamp late on the last day exposes the missing condition.',
    expression: "posted_at ≤ 'Apr 30 00:00'", value: 'Apr 30, 16:45', verdict: 'Excluded by the query',
  },
  {
    label: 'Repair', heading: 'The recipient changes one boundary.',
    body: 'The next worker replaces the upper limit with the start of May. The proposed feedback is the actual edit, together with the row that made it necessary.',
    expression: "posted_at < 'May 01 00:00'", value: 'Apr 30, 16:45', verdict: 'Included after the edit',
  },
  {
    label: 'Retest', heading: 'Would the rule survive another job?',
    body: 'An independent verifier tries a different month on held-out records. The proposed learner keeps a revision only if the extra utility justifies its cost. A partner can make a bad edit, too.',
    expression: 'posted_at < next_month_start', value: 'Unseen month and partner', verdict: 'Outcome to be measured',
  },
];

export const HandoffStudy: React.FC = () => {
  const [index, setIndex] = useState(0);
  const step = steps[index];
  return (
    <section id="handoff" className="handoff-study" aria-labelledby="handoff-title">
      <div className="study-intro">
        <p className="ink-label">Proposed experiment</p>
        <h2 id="handoff-title">Look at the edit.</h2>
        <p>I would replay the same handoff with four kinds of feedback: the worker’s own trace, a failure flag, the recipient’s edit, or a neutral message. Each worker gets the same model, tools and learning budget.</p>
      </div>
      <div className="study-console">
        <div className="console-heading">Illustrative handoff <span>Monthly ledger</span></div>
        <div className="step-picker" aria-label="Handoff stage" role="group">
          {steps.map((item, i) => <button key={item.label} type="button" aria-pressed={index === i} onClick={() => setIndex(i)}>{item.label}</button>)}
        </div>
        <div className="step-body" aria-live="polite">
          <h3>{step.heading}</h3>
          <code>{step.expression}</code>
          <p className="trace-result">{step.value} <span aria-hidden="true">→</span> {step.verdict}</p>
          <p>{step.body}</p>
        </div>
      </div>
    </section>
  );
};
