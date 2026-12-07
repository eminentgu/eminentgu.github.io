import React from 'react';
import { GitHubActivity } from './GitHubActivity';
import { slidesHref } from '../slides';

export const Hero: React.FC = () => (
  <section className="identity wrap" id="hero" tabIndex={-1} aria-labelledby="name">
    <div className="identity-copy">
      <p className="folio">Personal homepage <span>/</span> Hong Kong</p>
      <h1 id="name">Xiang Gu<span lang="zh-Hant">顧翔</span></h1>
      <p className="roles">MSc student at The University of Hong Kong<br />AI Research Intern at Amber Group</p>
      <p className="intro">I study how agents learn skills they can use with a new partner, in software and in the physical world.</p>
      <div className="profile-dossier">
      <dl className="profile-facts" aria-label="Education, publications and experience">
        <div id="education"><dt>Education</dt><dd><strong>MSc</strong><span>Data Science, HKU<br />BEng, NJUST</span></dd></div>
        <div><dt>Publications</dt><dd><strong>5</strong><span>Peer-reviewed papers<br />2 first or co-first</span></dd></div>
        <div><dt>Experience</dt><dd><strong>4</strong><span>Industry internships<br />2024–present</span></dd></div>
      </dl>
      <GitHubActivity />
      </div>

      <div className="actions"><a className="solid-link" href="#portfolio-work">Browse my work <span aria-hidden="true">↓</span></a><a className="text-link" href={slidesHref}>Portfolio slides ↗</a></div>
      <div className="social"><a href="/documents/xianggu_resume.pdf">Résumé (PDF)</a><a href="mailto:XiangGu2003@icloud.com">Email</a><a href="https://hk.linkedin.com/in/xianggu2003">LinkedIn</a><a href="https://x.com/eminentgu">X</a></div>
    </div>
    <figure className="conference-print" id="notes">
      <a href="https://x.com/eminentgu/status/2027225743659602253" aria-label="Original AAAI 2026 conference post on X">
        <div className="photo-window"><img src="/media/aaai-2026.webp" alt="My photo from the AAAI conference, with the conference letters in the foreground" width="1400" height="1050" fetchPriority="high" /></div>
      </a>
      <figcaption><strong>AAAI 2026</strong><a href="https://x.com/eminentgu/status/2027225743659602253">MRPD poster presentation ↗</a></figcaption>
    </figure>
  </section>
);
