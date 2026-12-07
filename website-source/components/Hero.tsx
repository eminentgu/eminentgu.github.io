import React from 'react';
import { slidesHref } from '../slides';

export const Hero: React.FC = () => (
  <section className="research-hero" id="hero">
    <div className="hero-copy">
      <p className="overline">Hong Kong · Research & engineering</p>
      <h1>Xiang Gu<span lang="zh-Hant">顧翔</span></h1>
      <p className="hero-bio">I build agent workflows that can resume across sessions.</p>
      <p className="hero-detail">At Amber Group, I write the Go workflow layer for NEX. At the University of Hong Kong, I’m finishing my MSc in Data Science. My earlier work used vision and language models to train smaller models for 3D perception.</p>
      <div className="hero-actions">
        <a className="primary-action" href="#publications">Read my research <span aria-hidden="true">↓</span></a>
        <a href={slidesHref}>Research slides ↗</a>
      </div>
    </div>
    <figure className="hero-photo">
      <a href="https://x.com/eminentgu/status/2027225743659602253" aria-label="Open my AAAI conference photo on X">
        <img src="/media/aaai-2026.webp" width="1400" height="1050" alt="Two attendees in front of the AAAI sign, with the original cat stickers over their faces" fetchPriority="high" />
      </a>
      <figcaption><span>AAAI · 2026</span><span>Photo from @eminentgu ↗</span></figcaption>
    </figure>
  </section>
);
