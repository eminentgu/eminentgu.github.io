import { useEffect } from 'react';
import { papers } from '../papers';

export function PaperReader() {
  useEffect(() => {
    function openLinkedPaper() {
      const target = document.getElementById(window.location.hash.slice(1));
      if (target instanceof HTMLDetailsElement && target.classList.contains('research-paper')) {
        target.open = true;
        target.scrollIntoView({ block: 'start' });
      }
    }
    openLinkedPaper();
    window.addEventListener('hashchange', openLinkedPaper);
    return () => window.removeEventListener('hashchange', openLinkedPaper);
  }, []);

  return (
    <div id="publications" className="paper-library">
      <div className="library-heading"><h3>Papers &amp; manuscripts</h3><p>5 peer-reviewed papers · 2 preprints · 2 submitted manuscripts</p></div>
      {papers.map((p, i) => {
        const figure = '/slides/phd-portfolio-assets/fig_' + p.figure + '.png';
        return (
          <details key={p.id} id={p.id} className="research-paper" open={i === 0}>
            <summary><span className="paper-meta">{p.venue}</span><strong>{p.title}</strong><span className="author-role">{p.role}</span></summary>
            <div className={'paper-spread' + (p.figure ? '' : ' text-only')}>
              {p.figure && <a className="original-figure" href={figure} aria-label={'Open full-size figure for ' + p.title}><img src={figure} alt={p.figureAlt} loading="lazy" decoding="async" /></a>}
              <div><dl>{[['Method', p.method], ['Finding', p.result], ['My contribution', p.contribution]].map(([term, text]) => <div key={term}><dt>{term}</dt><dd>{text}</dd></div>)}</dl>
                <div className="reader-links">{p.paper && <a href={p.paper}>Read paper ↗</a>}{p.code && <a href={p.code}>Code ↗</a>}</div></div>
            </div>
          </details>
        );
      })}
    </div>
  );
}
