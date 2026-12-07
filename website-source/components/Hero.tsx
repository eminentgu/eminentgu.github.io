import React from 'react';
import { slidesHref } from '../slides';

export const Hero: React.FC = () => (
  <section className="proposal-cover" id="hero" aria-labelledby="proposal-title">
    <img className="cover-art" src="/media/specialization-study.webp" width="1200" height="800" alt="" fetchPriority="high" />
    <div className="cover-type">
      <p className="cover-byline">Xiang Gu <span lang="zh-Hant">顧翔</span> · Doctoral research proposal</p>
      <h1 id="proposal-title">Common origins,<br /><em>distinct expertise.</em></h1>
      <p className="cover-question">Two agents start with the same model and tools. Can the work they redo for each other teach them different skills?</p>
      <div className="hero-actions">
        <a href="#handoff" className="primary-action">Explore a handoff <span aria-hidden="true">↓</span></a>
        <a href={slidesHref}>Research slides ↗</a>
      </div>
    </div>
    <a className="cover-photo-credit" href="https://x.com/eminentgu/status/2027225743659602253">
      <img src="/media/aaai-2026.webp" alt="" width="96" height="72" />
      <span>Xiang Gu at AAAI 2026 ↗</span>
    </a>
  </section>
);
