import React from 'react';
import type { Project } from '../types';

export const ProjectCard: React.FC<Project> = ({ id, name, description, imageUrl, repoUrl, liveUrl }) => {
  const parts = /^\[([^\]]+)\]\s*(.*)$/.exec(name);
  return (
    <details id={id} className="paper-record" open={id === 'pub-aaai2026' || id === 'pub-dream'}>
      <summary><span className="paper-venue">{parts?.[1]}</span><strong>{parts?.[2] ?? name}</strong></summary>
      <div className="paper-evidence">
        {imageUrl && <img src={imageUrl} alt="" loading="lazy" decoding="async" />}
        <div><p>{description}</p><div className="publication-links">
          {liveUrl && <a href={liveUrl}>Paper ↗</a>}
          {repoUrl && <a href={repoUrl}>Code ↗</a>}
        </div></div>
      </div>
    </details>
  );
};
