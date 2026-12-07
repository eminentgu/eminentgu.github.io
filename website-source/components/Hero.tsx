import React from 'react';
import { slidesHref } from '../slides';
import type { ContactLink } from '../types';

interface HeroProps {
  name: string;
  title: string;
  location: string;
  contactLinks: ContactLink[];
  isTextIlluminated?: boolean;
  onDarkSideClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ name, title, location, contactLinks, isTextIlluminated, onDarkSideClick }) => (
  <section id="hero" className="scroll-mt-20 border-b border-slate-800 py-14 sm:py-20">
    <p className="mb-4 text-sm font-medium text-slate-400">{location}</p>
    <h1
      id="hero-main-name-text"
      data-projectable-text="true"
      className={`projectable-text font-serif text-6xl tracking-tight text-slate-100 sm:text-8xl ${isTextIlluminated ? 'projected-text-active' : ''}`}
    >
      {name}
    </h1>
    <p className="mt-5 text-xl font-medium text-sky-200 sm:text-2xl">{title}</p>
    <p className="mt-3 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
      My research spans trustworthy AI, agent security, and robust 3D perception.
    </p>
    <div className="mt-8 flex flex-wrap gap-3">
      <a href={slidesHref} className="rounded bg-sky-300 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-sky-200">
        View PhD Slides <span aria-hidden="true">↗</span>
      </a>
      <a href="#publications" className="rounded border border-slate-600 px-5 py-3 text-sm font-semibold hover:border-sky-300">
        Publications
      </a>
    </div>
    <div className="mt-8 flex flex-wrap items-center gap-5 text-slate-400">
      {contactLinks.map(({ href, label, icon }) => (
        <a key={href} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="hover:text-sky-300">
          {icon}
        </a>
      ))}
      <button type="button" onClick={onDarkSideClick} className="py-2 text-sm text-slate-400 hover:text-red-300">
        Dark Side
      </button>
    </div>
  </section>
);
