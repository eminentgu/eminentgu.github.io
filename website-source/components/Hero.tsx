import React from 'react';
import { slidesHref } from '../slides';

interface HeroProps {
  name: string;
  title: string;
  location: string;
}

export const Hero: React.FC<HeroProps> = ({ name, title, location }) => (
  <section id="hero" className="research-hero">
    <div className="hero-copy" data-enter>
      <p className="hero-location">{location}</p>
      <h1>{name}</h1>
      <p className="hero-role">{title}</p>
      <p className="hero-summary">
        I study how to make AI agents safer and 3D perception systems more robust.
      </p>
      <div className="hero-actions">
        <a className="portfolio-button portfolio-button-primary" href="#publications">Research publications</a>
        <a className="portfolio-button" href={slidesHref}>PhD Slides <span aria-hidden="true">↗</span></a>
      </div>
    </div>
    <figure className="hero-figure" data-enter>
      <div className="hero-figure-label"><span>3D perception</span><span>AAAI 2026</span></div>
      <img src="/media/mrpd.webp" alt="MRPD research figure showing multimodal distillation for 3D point clouds" fetchPriority="high" />
      <a href="#pub-aaai2026">Multimodal Robust Prompt Distillation <span aria-hidden="true">↘</span></a>
    </figure>
  </section>
);
