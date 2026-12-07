import React from 'react';
import type { Project } from '../types';

export const ProjectCard: React.FC<Project> = ({ id, name, description, technologies, imageUrl, repoUrl, liveUrl }) => {
  const parts = /^\[([^\]]+)\]\s*(.*)$/.exec(name);
  const venue = parts?.[1];
  const title = parts?.[2] ?? name;

  return (
    <article id={id} className="publication-row">
      <div className="publication-art">
        {imageUrl && <img src={imageUrl} alt="" loading="lazy" decoding="async" />}
      </div>
      <div className="publication-copy">
        {venue && <p className="publication-venue">{venue}</p>}
        <h3>{title}</h3>
        <p>{description}</p>
        <ul className="publication-topics" aria-label="Topics">
          {technologies.map(tech => <li key={tech}>{tech}</li>)}
        </ul>
        <div className="publication-links">
          {liveUrl && <a href={liveUrl} target="_blank" rel="noopener noreferrer">Paper <span aria-hidden="true">↗</span></a>}
          {repoUrl && <a href={repoUrl} target="_blank" rel="noopener noreferrer">Code <span aria-hidden="true">↗</span></a>}
        </div>
      </div>
    </article>
  );
};
