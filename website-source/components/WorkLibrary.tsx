import { GlassSurface } from './GlassSurface';
import { useEffect, useRef, useState } from 'react';
import { GallerySwitch } from './GallerySwitch';
import { useCardSwipe } from './useCardSwipe';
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

type Turn = { from: WorkEntry; to: string; direction: -1 | 1 };

function RecordFace({ current, phase }: { current: WorkEntry; phase: 'rest' | 'entering' | 'leaving' }) {
  const { t } = useLocale();
  const hasFigure = Boolean(current.image && current.id !== 'work-amber');
  const headingArt = current.id === 'pub-aaai2026' ? '/media/aaai-2026.webp' : current.image;
  const [shortName, ...subtitleParts] = current.title.split(' · ');
  const subtitle = subtitleParts.join(' · ');

  return (
    <div
      className="record-face glass-surface"
      data-phase={phase}
      data-record={current.id}
      aria-hidden={phase === 'leaving' || undefined}
      ref={node => {
        if (node) node.inert = phase === 'leaving';
      }}
    >
      <GlassSurface />
      <header className="record-titlebar glass-surface">
        {headingArt && <img className="record-heading-art" src={headingArt} alt="" loading="lazy" data-glisse-backdrop="" />}
        <GlassSurface clear />
        <div className="record-credit">
          <WorkMark entry={current} />
          <p className="byline">
            <span>{current.meta}</span>
            <span className="byline-dot" aria-hidden="true">·</span>
            <span>{current.role}</span>
          </p>
        </div>
        <h3 id={phase === 'leaving' ? undefined : current.id}>
          {subtitle ? (
            <>
              <strong>{shortName}</strong>
              <span className="muted"> — {subtitle}</span>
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
  const [turn, setTurn] = useState<Turn | null>(null);
  const library = useRef<HTMLElement>(null);

  useEffect(() => {
    function openBookmark() {
      const id = window.location.hash.slice(1);
      const record = entries.find(e => e.id === id);
      if (!record) return;
      setQuery('');
      setTurn(null);
      setSelected(record.id);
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
  const previous = matches[(at - 1 + matches.length) % matches.length];
  const next = matches[(at + 1) % matches.length];

  useEffect(() => {
    if (!turn) return;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finish = () => {
      if (preference.matches) setTurn(null);
    };
    preference.addEventListener('change', finish);
    finish();
    return () => preference.removeEventListener('change', finish);
  }, [turn]);

  const transition = turn?.to === current?.id ? turn : null;

  function select(id: string, direction: -1 | 1 = matches.findIndex(item => item.id === id) < at ? -1 : 1) {
    if (id === current.id) return;
    setTurn(window.matchMedia('(prefers-reduced-motion: reduce)').matches ? null : { from: current, to: id, direction });
    setSelected(id);
    window.history.replaceState(null, '', '#' + id);
  }

  const swipe = useCardSwipe(matches.length > 1, travel => select(travel < 0 ? previous.id : next.id, travel));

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
                setTurn(null);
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
                if (event.key === 'ArrowLeft') select(previous.id, -1);
                else select(next.id, 1);
              }}
              tabIndex={0}
              {...swipe}
            >
              {matches.length > 1 && (
                <div className="deck-tools glass-surface" role="group" aria-label={t('Browse records', '浏览条目')}>
                  <GlassSurface />
                  <span className="deck-position">
                    {at + 1} / {matches.length}
                    <span className="swipe-hint"> · {t('Swipe to browse', '左右滑动切换')}</span>
                  </span>
                  <div className="deck-Step-buttons">
                    <button
                      type="button"
                      className="step-btn"
                      onClick={() => select(previous.id, -1)}
                      aria-label={t('Previous record', '上一项')}
                    >
                      <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M10 3.5 5.5 8l4.5 4.5" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      className="step-btn"
                      onClick={() => select(next.id, 1)}
                      aria-label={t('Next record', '下一项')}
                    >
                      <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M6 3.5 10.5 8 6 12.5" />
                      </svg>
                    </button>
                  </div>
                </div>
              )}

              <div
                className="record-stack"
                data-direction={transition?.direction === -1 ? 'backward' : 'forward'}
                onAnimationEnd={event => {
                  if (event.animationName === 'record-enter') setTurn(null);
                }}
              >
                {transition && <RecordFace key={transition.from.id} current={transition.from} phase="leaving" />}
                <RecordFace key={current.id} current={current} phase={transition ? 'entering' : 'rest'} />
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
