import React from 'react';
import { slidesHref } from '../slides';

export const Hero: React.FC = () => (
  <section className="identity wrap" id="hero" tabIndex={-1} aria-labelledby="name">
    <div className="identity-copy">
      <p className="folio">Personal homepage <span>/</span> Hong Kong</p>
      <h1 id="name">Xiang Gu<span lang="zh-Hant">顧翔</span></h1>
      <p className="roles">MSc in Data Science, The University of Hong Kong<br />AI Research Intern, Amber Group</p>
      <p className="intro">I work on how AI agents learn from each other, and how they see and act in the physical world. My path here started with 3D point clouds.</p>
      <div className="actions"><a className="solid-link" href="#research">Explore my research <span aria-hidden="true">↓</span></a><a className="text-link" href={slidesHref}>Portfolio slides ↗</a></div>
      <div className="social"><a href="/documents/xianggu_resume.pdf">Résumé (PDF)</a><a href="mailto:XiangGu2003@icloud.com">Email</a><a href="https://hk.linkedin.com/in/xianggu2003">LinkedIn</a><a href="https://github.com/eminentgu">GitHub</a><a href="https://x.com/eminentgu">X</a></div>
    </div>
    <figure className="conference-print" id="notes">
      <a href="https://x.com/eminentgu/status/2027225743659602253" aria-label="Original AAAI 2026 conference post on X">
        <div className="photo-window"><img src="/media/aaai-2026.webp" alt="My photo from the AAAI conference, with the conference letters in the foreground" width="1400" height="1050" fetchPriority="high" /></div>
      </a>
      <figcaption><strong>AAAI 2026</strong><a href="https://x.com/eminentgu/status/2027225743659602253">MRPD poster presentation ↗</a></figcaption>
    </figure>
  </section>
);
