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

function RecordFace({ current, headingId }: { current: WorkEntry; headingId?: string }) {
  const { t } = useLocale();
  const inactive = !headingId;
  const hasFigure = Boolean(current.image && current.id !== 'work-amber');
  const [shortName, ...subtitleParts] = current.title.split(' · ');
  const subtitle = subtitleParts.join(' · ');

  return (
    <div
      className="record-face glass-surface"
      data-record={current.id}
      aria-hidden={inactive || undefined}
      ref={node => { if (node) node.inert = inactive; }}
    >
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
        <h3 id={headingId}>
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
              <img src={current.cardImage ?? current.image} alt={current.alt} />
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
  const [selected, setSelected] = useState(() => {
    const id = window.location.hash.slice(1);
    return entries.find(entry => entry.id === id)?.id ?? entries[0].id;
  });
  const [bookmarkRequest, setBookmarkRequest] = useState(0);
  const [readyImages, setReadyImages] = useState('');
  const track = useRef<HTMLDivElement>(null);
  const requestedSlide = useRef<HTMLElement | null>(null);
  const scrollTimer = useRef(0);
  const library = useRef<HTMLElement>(null);

  useEffect(() => {
    function openBookmark() {
      const id = window.location.hash.slice(1);
      const record = entries.find(e => e.id === id);
      if (!record) return;
      window.clearTimeout(scrollTimer.current);
      setQuery('');
      setSelected(record.id);
      setBookmarkRequest(request => request + 1);
    }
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
  const imageKey = lang + ':' + trackKey;
  const imagesReady = readyImages === imageKey;

  useEffect(() => {
    const rail = track.current;
    if (!rail) return;
    let current = true;
    const images = Array.from(rail.querySelectorAll<HTMLImageElement>('.record-figure img, .nex-plate img'));
    Promise.allSettled(images.map(image => image.decode())).then(() => {
      if (current) setReadyImages(imageKey);
    });
    return () => { current = false; };
  }, [imageKey]);

  useLayoutEffect(() => {
    if (!entries.some(entry => '#' + entry.id === window.location.hash)) return;
    requestedSlide.current = null;
    const rail = track.current;
    const slide = rail?.querySelector<HTMLElement>('[data-current]');
    if (rail && slide) centerSlide(rail, slide);
    library.current?.scrollIntoView({ block: 'start', inline: 'nearest', behavior: 'instant' });
  }, [entries, bookmarkRequest]);

  useLayoutEffect(() => {
    const rail = track.current;
    if (!rail) return;
    const settle = () => {
      const slides = Array.from(rail.children) as HTMLElement[];
      if (slides.length < 2) return;
      const center = rail.getBoundingClientRect().left + rail.clientWidth / 2;
      let index = 0;
      let nearest = Infinity;
      for (const [i, slide] of slides.entries()) {
        const rect = slide.getBoundingClientRect();
        const distance = Math.abs(rect.left + rect.width / 2 - center);
        if (distance >= nearest) continue;
        nearest = distance;
        index = i;
      }
      // A canceled smooth scroll can emit scrollend during a newer selection.
      if (requestedSlide.current) {
        if (slides[index] !== requestedSlide.current || nearest > 2) return;
        requestedSlide.current = null;
      }
      // Rebase a wraparound preview to its equivalent position among the real slides.
      if (index === 0 || index === slides.length - 1) {
        centerSlide(rail, slides[index === 0 ? slides.length - 2 : 1]);
      }
      const id = slides[index].dataset.slide;
      if (id && rail.querySelector<HTMLElement>('[data-current]')?.dataset.slide !== id) commit(id);
    };
    const onScroll = () => {
      window.clearTimeout(scrollTimer.current);
      scrollTimer.current = window.setTimeout(settle, 140);
    };
    const onScrollEnd = () => {
      settle();
    };
    const interruptSelection = () => { requestedSlide.current = null; };
    const realign = () => {
      window.clearTimeout(scrollTimer.current);
      interruptSelection();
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
    rail.addEventListener('scroll', onScroll, { passive: true });
    rail.addEventListener('scrollend', onScrollEnd);
    rail.addEventListener('pointerdown', interruptSelection, { passive: true });
    rail.addEventListener('wheel', interruptSelection, { passive: true });
    return () => {
      observer.disconnect();
      rail.removeEventListener('scroll', onScroll);
      rail.removeEventListener('scrollend', onScrollEnd);
      rail.removeEventListener('pointerdown', interruptSelection);
      rail.removeEventListener('wheel', interruptSelection);
      window.clearTimeout(scrollTimer.current);
    };
  }, [trackKey]);

  function commit(id: string) {
    setSelected(id);
    if (window.location.hash !== '#' + id) window.history.replaceState(null, '', '#' + id);
  }

  function select(id: string) {
    const index = matches.findIndex(entry => entry.id === id);
    const rail = track.current;
    const slide = rail?.children[index + firstRealSlot] as HTMLElement | undefined;
    if (!rail || !slide || index < 0) return;
    window.clearTimeout(scrollTimer.current);
    requestedSlide.current = slide;
    const animate = Math.abs(index - at) === 1 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    centerSlide(rail, slide, animate ? 'smooth' : 'instant');
    commit(id);
  }

  return (
    <section
      id={section}
      className={`work-library ${papers ? 'ground-stone' : 'ground-paper'}`}
      ref={library}
      aria-labelledby={section + '-title'}
    >
      {entries.map(entry => <span key={entry.id} id={entry.id} className="record-anchor" aria-hidden="true" />)}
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
              aria-labelledby={detailId + '-heading'}
              aria-busy={!imagesReady}
              onKeyDown={event => {
                if (!imagesReady) return;
                if (event.target !== event.currentTarget || matches.length < 2) return;
                if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
                event.preventDefault();
                const index = (at + (event.key === 'ArrowLeft' ? -1 : 1) + matches.length) % matches.length;
                select(matches[index].id);
              }}
              tabIndex={0}
            >
              {!imagesReady && (
                <p className="record-loading" role="status">{t('Preparing cards…', '正在准备卡片…')}</p>
              )}
              <div
                className="record-track"
                key={trackKey}
                ref={track}
                tabIndex={-1}
                data-multiple={hasNeighbors || undefined}
                data-ready={imagesReady || undefined}
              >
                {slots.map((entry, index) => {
                  const active = index === at + firstRealSlot;
                  return (
                    <div
                      key={index + ':' + entry.id}
                      className="record-stack"
                      data-slide={entry.id}
                      data-current={active || undefined}
                    >
                      <RecordFace current={entry} headingId={active ? detailId + '-heading' : undefined} />
                      {!active && (
                        <button
                          type="button"
                          className="record-preview-hit"
                          aria-label={t('View ', '查看') + entry.title}
                          tabIndex={-1}
                          onClick={() => select(entry.id)}
                        />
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
