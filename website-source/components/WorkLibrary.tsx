import { GlassSurface } from './GlassSurface';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { GallerySwitch } from './GallerySwitch';
import { AmberCase } from './AmberCase';
import type { WorkEntry } from '../workEntries';
import { WorkMark } from './WorkCards';
import { academic, experience } from '../workEntries';
import { chineseWork } from '../workZh';
import { useLocale } from '../locale';

const sections = {
  publications: { entries: academic, translated: academic.map(chineseWork) },
  experience: { entries: experience, translated: experience.map(chineseWork) },
};

function normalized(value: string) {
  return value.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

function centerSlide(rail: HTMLDivElement, slide: HTMLElement, behavior: ScrollBehavior = 'instant') {
  rail.scrollTo({ left: slide.offsetLeft + (slide.offsetWidth - rail.clientWidth) / 2, behavior });
}

function RecordFace({ current }: { current: WorkEntry }) {
  const { t } = useLocale();
  const hasFigure = Boolean(current.image && current.id !== 'work-amber');
  const [shortName, ...subtitleParts] = current.title.split(' · ');
  const subtitle = subtitleParts.join(' · ');

  return (
    <div className="record-face glass-surface" data-record={current.id}>
      <GlassSurface clear />
      <header className="record-titlebar glass-surface">
        <GlassSurface clear />
        <div className="record-credit">
          <WorkMark entry={current} />
          <p className="byline">
            <span>{current.meta}</span>
            <span className="byline-dot" aria-hidden="true">·</span>
            <span>{current.role}</span>
          </p>
        </div>
        <h3 id={current.id}>
          {subtitle ? (
            <>
              <strong>{shortName}</strong>{' '}
              <span className="record-subtitle">{subtitle}</span>
            </>
          ) : (
            current.title
          )}
        </h3>
      </header>

      <div className="record-content">
        {current.id === 'work-amber' && <AmberCase />}
        <div className={'record-body' + (hasFigure ? ' illustrated' : '')}>
          {hasFigure && (
            <a
              className="record-figure"
              href={current.image}
              aria-label={t('Open full-size figure for ', '查看大图：') + current.title}
            >
              <img src={current.image} alt={current.alt} loading="lazy" />
            </a>
          )}
          <div className="record-specs">
            <dl className="record-rows">
              {current.fields.map(([label, value]) => (
                <div className="spec-row" key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            {current.links.length > 0 && (
              <div className="reader-links">
                {current.links.map(([label, url], idx) => (
                  <a className={idx === 0 ? 'btn btn-primary btn-sm' : 'btn btn-secondary btn-sm'} key={url} href={url}>
                    <span>{label}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function WorkLibrary({ section }: { section: keyof typeof sections }) {
  const { lang, t } = useLocale();
  const { entries, translated } = sections[section];
  const papers = section === 'publications';
  const title = papers ? t('Publications', '科研成果') : t('Work experience', '工作经历');
  const detailId = section + '-detail';
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(entries[0].id);
  const track = useRef<HTMLDivElement>(null);
  const scrollTimer = useRef(0);
  const library = useRef<HTMLElement>(null);

  useEffect(() => {
    function openBookmark() {
      const id = window.location.hash.slice(1);
      const record = entries.find(e => e.id === id);
      if (!record) return;
      setQuery('');
      setSelected(record.id);
      requestAnimationFrame(() => {
        const rail = track.current;
        const slide = rail?.querySelector<HTMLElement>('[data-current]');
        if (rail && slide) centerSlide(rail, slide);
      });
      library.current?.scrollIntoView({ block: 'start' });
    }
    openBookmark();
    window.addEventListener('hashchange', openBookmark);
    return () => window.removeEventListener('hashchange', openBookmark);
  }, [entries]);

  const terms = normalized(query.trim()).split(/\s+/).filter(Boolean);
  const matches = (lang === 'zh' ? translated : entries).filter((_, i) => {
    const translations = [entries[i], translated[i]];
    const text = normalized(
      translations
        .flatMap(e => [e.title, e.meta, e.role, ...e.fields.flat(), ...e.links.map(([label]) => label)])
        .join(' ')
    );
    return terms.every(term => text.includes(term));
  });
  const current = matches.find(e => e.id === selected) || matches[0];

  const at = matches.indexOf(current);
  const hasNeighbors = matches.length > 1;
  const slots = hasNeighbors ? [matches[matches.length - 1], ...matches, matches[0]] : matches;
  const firstRealSlot = hasNeighbors ? 1 : 0;
  const trackKey = matches.map(entry => entry.id).join(',');

  useLayoutEffect(() => {
    const rail = track.current;
    if (!rail) return;
    const realign = () => {
      window.clearTimeout(scrollTimer.current);
      const slide = rail.querySelector<HTMLElement>('[data-current]');
      if (slide) centerSlide(rail, slide);
    };
    realign();
    let width = rail.clientWidth;
    const observer = new ResizeObserver(() => {
      if (rail.clientWidth === width) return;
      width = rail.clientWidth;
      realign();
    });
    observer.observe(rail);
    return () => {
      observer.disconnect();
      window.clearTimeout(scrollTimer.current);
    };
  }, [trackKey]);

  function commit(id: string) {
    setSelected(id);
    window.history.replaceState(null, '', '#' + id);
  }

  function select(id: string) {
    const index = matches.findIndex(entry => entry.id === id);
    const rail = track.current;
    const slide = rail?.children[index + firstRealSlot] as HTMLElement | undefined;
    if (!rail || !slide || index < 0) return;
    window.clearTimeout(scrollTimer.current);
    const animate = Math.abs(index - at) === 1 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    centerSlide(rail, slide, animate ? 'smooth' : 'instant');
    commit(id);
  }

  function settleScroll(rail: HTMLDivElement) {
    window.clearTimeout(scrollTimer.current);
    scrollTimer.current = window.setTimeout(() => {
      const first = rail.children[0] as HTMLElement;
      const second = rail.children[1] as HTMLElement;
      const step = second.offsetLeft - first.offsetLeft;
      if (!step) return;
      const index = Math.max(0, Math.min(slots.length - 1, Math.round(rail.scrollLeft / step)));
      const entry = slots[index];
      // The outer copies provide a visible neighbor and allow swiping around either end.
      if (index === 0 || index === slots.length - 1) {
        centerSlide(rail, rail.children[index === 0 ? slots.length - 2 : 1] as HTMLElement);
      }
      if (entry.id !== current.id) commit(entry.id);
    }, 140);
  }

  return (
    <section
      id={section}
      className={`work-library ${papers ? 'ground-stone' : 'ground-paper'}`}
      ref={library}
      aria-labelledby={section + '-title'}
    >
      <div className="wrap">
        <div className="section-head">
          <div>
            <h2 id={section + '-title'}>
              {papers && <span id="portfolio-work" aria-hidden="true" />}
              {title}
            </h2>
            <p className="result-line" role="status">
              {query.trim()
                ? t(matches.length + ' matching records', '找到 ' + matches.length + ' 项')
                : papers
                  ? t('5 peer-reviewed papers · 2 preprints · 2 submitted manuscripts', '5 篇同行评审论文 · 2 篇预印本 · 2 篇已投稿')
                  : t('4 internships · 2 projects', '4 段实习 · 2 个项目')}
            </p>
          </div>

          <label className="work-search">
            <span className="sr-only">
              {t('Search ', '搜索')}
              {title}
            </span>
            <svg className="search-icon" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <circle cx="7" cy="7" r="4.75" />
              <path d="M10.5 10.5 14 14" strokeLinecap="round" />
            </svg>
            <input
              type="search"
              value={query}
              placeholder={
                papers
                  ? t('Search papers, venues, methods…', '搜索论文、会议、方法…')
                  : t('Search companies, roles, projects…', '搜索公司、职位、项目…')
              }
              onChange={e => {
                setQuery(e.target.value);
                window.history.replaceState(null, '', '#' + section);
              }}
            />
          </label>
        </div>

        {current ? (
          <div className="catalog">
            <GallerySwitch
              className="record-index"
              aria-label={title}
              aria-controls={detailId}
              items={matches.map(entry => ({
                value: entry.id,
                label: (
                  <>
                    <strong>{entry.title.split(' · ')[0]}</strong>
                    <small>{papers ? entry.meta : entry.role.split(' · ')[0]}</small>
                  </>
                ),
              }))}
              value={current.id}
              onValueChange={select}
            />

            <article
              className="record-detail"
              data-entry={current.id}
              id={detailId}
              aria-labelledby={current.id}
              onKeyDown={event => {
                if (event.target !== event.currentTarget || matches.length < 2) return;
                if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
                event.preventDefault();
                const index = (at + (event.key === 'ArrowLeft' ? -1 : 1) + matches.length) % matches.length;
                select(matches[index].id);
              }}
              tabIndex={0}
            >
              <div
                className="record-track"
                key={trackKey}
                ref={track}
                tabIndex={-1}
                data-multiple={hasNeighbors || undefined}
                onScroll={hasNeighbors ? event => settleScroll(event.currentTarget) : undefined}
              >
                {slots.map((entry, index) => {
                  const active = index === at + firstRealSlot;
                  return (
                    <div
                      key={index + ':' + entry.id}
                      className="record-stack"
                      data-current={active || undefined}
                    >
                      {active ? <RecordFace current={current} /> : (
                        <button
                          type="button"
                          className="record-preview glass-surface"
                          aria-label={t('View ', '查看') + entry.title}
                          tabIndex={-1}
                          onClick={() => select(entry.id)}
                        >
                          <GlassSurface clear />
                          <span className="record-credit">
                            <WorkMark entry={entry} />
                            <span className="byline">{entry.meta}</span>
                          </span>
                          <strong>{entry.title.split(' · ')[0]}</strong>
                          <span className="record-preview-summary">{entry.fields[0]?.[1]}</span>
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </article>
          </div>
        ) : (
          <div className="no-matches">
            <p>{t('No matches for “' + query + '”.', '没有找到与「' + query + '」匹配的记录。')}</p>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => setQuery('')}>
              {t('Clear search', '清空搜索')}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
