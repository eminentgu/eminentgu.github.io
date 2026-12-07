import { animate } from 'motion/mini';
import { WorkCards } from './WorkCards';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { academic, experience } from '../workEntries';

const tabs = [
  { id: 'publications', label: 'Academic work', entries: academic },
  { id: 'experience', label: 'Work experience', entries: experience },
] as const;

function normalized(value: string) {
  return value.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

export function WorkLibrary() {
  const detail = useRef<HTMLElement>(null);
  const [tab, setTab] = useState(0);
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(academic[0].id);
  const library = useRef<HTMLElement>(null);
  const tabButtons = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    function openBookmark() {
      const id = window.location.hash.slice(1);
      const index = tabs.findIndex(t => t.id === id || t.entries.some(e => e.id === id));
      if (index < 0) return;
      setQuery('');
      setTab(index);
      setSelected(id === tabs[index].id ? tabs[index].entries[0].id : id);
      library.current?.scrollIntoView({ block: 'start' });
    }
    openBookmark();
    window.addEventListener('hashchange', openBookmark);
    return () => window.removeEventListener('hashchange', openBookmark);
  }, []);

  function chooseTab(index: number) {
    setTab(index);
    setQuery('');
    setSelected(tabs[index].entries[0].id);
    window.history.replaceState(null, '', '#' + tabs[index].id);
  }

  const terms = normalized(query.trim()).split(/\s+/).filter(Boolean);
  const matches = tabs[tab].entries.filter(e => {
    const text = normalized([e.title, e.meta, e.role, ...e.fields.map(f => f[1])].join(' '));
    return terms.every(term => text.includes(term));
  });
  const current = matches.find(e => e.id === selected) || matches[0];

  useLayoutEffect(() => {
    const panel = detail.current;
    if (!panel || !panel.animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timing = { duration: 0.28, ease: [0.2, 0.75, 0.25, 1] as const };
    const transitions = [animate(panel, { opacity: [0.65, 1], transform: ['translateY(7px)', 'translateY(0px)'] }, timing)];
    const figure = panel.querySelector<HTMLElement>('.record-figure');
    if (figure) transitions.push(animate(figure, { clipPath: ['inset(0 12% 0 0)', 'inset(0 0% 0 0)'] }, timing));
    panel.querySelectorAll<HTMLElement>('dl > div').forEach((field, i) => {
      transitions.push(animate(field, { opacity: [0.6, 1], transform: ['translateY(4px)', 'translateY(0px)'] }, { ...timing, delay: i * 0.035 }));
    });
    return () => transitions.forEach(transition => transition.stop());
  }, [current?.id]);

  return (
    <section id="portfolio-work" className="work-library" ref={library} aria-labelledby="library-title">
      <div className="wrap">
        <h2 id="library-title">Selected work</h2>
        <div className="library-tools">
          <div role="tablist" aria-label="Type of work" className="work-tabs">
            {tabs.map((t, i) => <button key={t.id} id={t.id} ref={el => { tabButtons.current[i] = el; }} type="button" role="tab" aria-selected={tab === i} aria-controls="work-results" tabIndex={tab === i ? 0 : -1}
              onClick={() => chooseTab(i)} onKeyDown={event => {
                if (!['ArrowRight','ArrowLeft','Home','End'].includes(event.key)) return;
                event.preventDefault();
                const next = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : 1 - i;
                chooseTab(next); tabButtons.current[next]?.focus();
              }}>{t.label} <span>{t.entries.length}</span></button>)}
          </div>
          <label className="work-search"><span className="sr-only">Search {tabs[tab].label.toLowerCase()}</span>
            <input type="search" value={query} placeholder={tab === 0 ? 'Search papers, venues, methods…' : 'Search companies, roles, projects…'}
              onChange={e => {
                setQuery(e.target.value);
                window.history.replaceState(null, '', '#' + tabs[tab].id);
              }} /></label>
        </div>
        <div id="work-results" role="tabpanel" aria-labelledby={tabs[tab].id}>
          <p className="result-line" role="status">{query.trim() ? matches.length + ' matching records' : tab === 0 ? '5 peer-reviewed papers · 2 preprints · 2 submitted manuscripts' : '4 internships · 2 projects'}</p>
          {current ? <div className="catalog">
            <WorkCards entries={matches} active={current.id} select={id => {
              setSelected(id);
              window.history.replaceState(null, '', '#' + id);
            }} />
            <article key={current.id} ref={detail} className="record-detail" id="record-detail" aria-labelledby={current.id}>
              <p className="byline">{current.meta} <span> / </span> {current.role}</p>
              <h3 id={current.id}>{current.title}</h3>
              <div className={"record-body" + (current.image ? " illustrated" : "")}>
              {current.image && <a className="record-figure" href={current.image} aria-label={'Open full-size figure for ' + current.title}><img src={current.image} alt={current.alt} loading="lazy" /></a>}
              <div><dl>{current.fields.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
              {current.links.length > 0 && <div className="reader-links">{current.links.map(([label, url]) => <a key={url} href={url}>{label} ↗</a>)}</div>}
              </div></div>
            </article>
          </div> : <div className="no-matches"><p>No matches for “{query}”.</p><button type="button" onClick={() => setQuery('')}>Clear search</button></div>}
        </div>
      </div>
    </section>
  );
}
