import { GlassPanel } from './GlassPanel';
import { Button, Glass } from 'glisse';
import { GallerySwitch } from './GallerySwitch';
import { animate } from 'motion/mini';
import { AmberCase } from './AmberCase';
import { NeighborCard, WorkMark } from './WorkCards';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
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

export function WorkLibrary({ section }: { section: keyof typeof sections }) {
  const { lang, t } = useLocale();
  const { entries, translated } = sections[section];
  const papers = section === 'publications';
  const title = papers ? t('Publications', '科研成果') : t('Work experience', '工作经历');
  const detailId = section + '-detail';
  const detail = useRef<HTMLElement>(null);
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(entries[0].id);
  const direction = useRef(1);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const library = useRef<HTMLElement>(null);
  const selector = useRef<HTMLDivElement>(null);


  useEffect(() => {
    function openBookmark() {
      const id = window.location.hash.slice(1);
      const record = entries.find(e => e.id === id);
      if (!record) return;
      setQuery('');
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
    const text = normalized(translations.flatMap(e => [e.title, e.meta, e.role, ...e.fields.flat(), ...e.links.map(([label]) => label)]).join(' '));
    return terms.every(term => text.includes(term));
  });
  const current = matches.find(e => e.id === selected) || matches[0];

  const cover = current?.id === 'work-amber' ? undefined
    : current?.id === 'pub-aaai2026' ? '/media/aaai-2026.webp' : current?.image || current?.thumbnail;
  const at = matches.indexOf(current);
  const previous = matches[(at - 1 + matches.length) % matches.length];
  const next = matches[(at + 1) % matches.length];
  function select(id: string, travel = matches.findIndex(e => e.id === id) >= at ? 1 : -1) {
    direction.current = travel;
    setSelected(id);
    window.history.replaceState(null, '', '#' + id);
  }

  useLayoutEffect(() => {
    const rail = selector.current;
    const item = rail?.querySelector('[role="radio"][data-selected]');
    if (!rail || !item) return;
    const { left, right } = item.getBoundingClientRect();
    const bounds = rail.getBoundingClientRect();
    if (left < bounds.left) rail.scrollLeft += left - bounds.left;
    if (right > bounds.right) rail.scrollLeft += right - bounds.right;
  }, [current?.id, query, lang]);

  useLayoutEffect(() => {
    const panel = detail.current;
    if (!panel || !panel.animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timing = { duration: 0.35, ease: [0.2, 0.75, 0.25, 1] as const };
    const transitions = [animate(panel, { opacity: [0.65, 1], transform: [`translateX(${direction.current * 24}px) rotate(${direction.current * 1.2}deg)`, 'translateX(0px) rotate(0deg)'] }, timing)];
    const figure = panel.querySelector<HTMLElement>('.record-figure');
    if (figure) transitions.push(animate(figure, { clipPath: ['inset(0 12% 0 0)', 'inset(0 0% 0 0)'] }, timing));
    panel.querySelectorAll<HTMLElement>('dl > div').forEach((field, i) => {
      transitions.push(animate(field, { opacity: [0.6, 1], transform: ['translateY(4px)', 'translateY(0px)'] }, { ...timing, delay: i * 0.035 }));
    });
    return () => transitions.forEach(transition => transition.stop());
  }, [current?.id]);

  return (
    <section id={section} className="work-library" ref={library} aria-labelledby={section + '-title'}>
      <div className="wrap">
        <div className="library-tools">
          <h2 id={section + '-title'}>{papers && <span id="portfolio-work" aria-hidden="true" />}{title}</h2>
          <label className="work-search"><span className="sr-only">{t('Search ', '搜索')}{title}</span>
            <input type="search" value={query} placeholder={papers ? t('Search papers, venues, methods…','搜索论文、会议、方法…') : t('Search companies, roles, projects…','搜索公司、职位、项目…')}
              onChange={e => {
                setQuery(e.target.value);
                window.history.replaceState(null, '', '#' + section);
              }} /></label>
        </div>
        <div>
          <p className="result-line" role="status">{query.trim() ? t(matches.length + ' matching records', '找到 ' + matches.length + ' 项') : papers ? t('5 peer-reviewed papers · 2 preprints · 2 submitted manuscripts','5 篇同行评审论文 · 2 篇预印本 · 2 篇已投稿') : t('4 internships · 2 projects','4 段实习 · 2 个项目')}</p>
          {current ? <div className="catalog">
            <div className="record-selector" ref={selector}>
              <GallerySwitch className="record-switch" aria-label={title} aria-controls={detailId}
                items={matches.map(entry => ({ value: entry.id, label: entry.title.split(' · ')[0] }))}
                value={current.id} onValueChange={id => select(id)} />
            </div>
            <div className="card-deck" role="region" aria-label={title} tabIndex={0}
              onKeyDown={event => {
                if (event.defaultPrevented || (event.target as Element).closest('input,[role="radiogroup"]')) return;
                if (matches.length < 2 || !['ArrowRight', 'ArrowLeft'].includes(event.key)) return;
                event.preventDefault();
                if (event.key === 'ArrowRight') select(next.id, 1); else select(previous.id, -1);
              }}>
            <div className="deck-tools" role="group" aria-label={t("Record navigation","切换条目")}>
              <Button type="button" size="md" disabled={matches.length < 2} onClick={() => select(previous.id, -1)} aria-label={t("Previous record","上一项")}>←</Button>
              <span role="status" aria-label={t("Record position","当前位置")}>{String(at + 1).padStart(2, '0')} / {String(matches.length).padStart(2, '0')}</span>
              <Button type="button" size="md" disabled={matches.length < 2} onClick={() => select(next.id, 1)} aria-label={t("Next record","下一项")}>→</Button>
            </div>
            <div className="deck-stage" data-single={matches.length === 1}>
              {matches.length > 2 && <NeighborCard entry={previous} side="previous" choose={() => select(previous.id, -1)} />}
              {matches.length > 1 && <NeighborCard entry={next} side="next" choose={() => select(next.id, 1)} />}
            <article key={current.id} ref={detail} className="record-detail" data-entry={current.id} id={detailId} aria-labelledby={current.id}
              onTouchStart={event => {
                const point = event.touches[0];
                touch.current = event.touches.length === 1 && !(event.target as Element).closest('a,button,[role="radiogroup"]')
                  ? { x: point.clientX, y: point.clientY } : null;
              }}
              onTouchMove={event => {
                const start = touch.current;
                if (!start || event.touches.length !== 1 || matches.length < 2) {
                  event.currentTarget.style.removeProperty('--card-drag');
                  return;
                }
                const point = event.touches[0];
                const dx = point.clientX - start.x;
                if (Math.abs(dx) > 8 && Math.abs(dx) > 1.6 * Math.abs(point.clientY - start.y)) {
                  event.currentTarget.style.setProperty('--card-drag', Math.max(-36, Math.min(36, dx * .4)) + 'px');
                }
              }}
              onTouchCancel={event => {
                touch.current = null;
                event.currentTarget.style.removeProperty('--card-drag');
              }}
              onTouchEnd={event => {
                event.currentTarget.style.removeProperty('--card-drag');
                const start = touch.current;
                touch.current = null;
                if (!start || matches.length < 2 || event.touches.length || window.getSelection()?.toString()) return;
                const dx = event.changedTouches[0].clientX - start.x;
                const dy = event.changedTouches[0].clientY - start.y;
                if (Math.abs(dx) > 55 && Math.abs(dx) > 1.6 * Math.abs(dy)) {
                  if (dx < 0) select(next.id, 1); else select(previous.id, -1);
                }
              }}>
              <GlassPanel variant="clear" className="reader-glass">
                <div className="record-cover">
                  {cover && <img data-glisse-backdrop="" className="record-cover-image" src={cover} alt="" loading="lazy" />}
                  <Glass variant="clear" className="record-titlebar">
                    <div className="record-credit">
                      <WorkMark entry={current} />
                      <p className="byline">{current.meta} <span> / </span> {current.role}</p>
                    </div>
                    <h3 id={current.id}>{current.title}</h3>
                  </Glass>
                </div>
                <div className="record-content">
                  {current.id === 'work-amber' && <AmberCase />}
                  <div className={"record-body" + (current.image && current.id !== 'work-amber' ? " illustrated" : "")}>
                    {current.image && current.id !== 'work-amber' && <a className="record-figure" href={current.image} aria-label={t('Open full-size figure for ','查看大图：') + current.title}>
                      <img data-glisse-backdrop="" src={current.image} alt={current.alt} loading="lazy" />
                    </a>}
                    <div>
                      <dl>{current.fields.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
                      {current.links.length > 0 && <div className="reader-links">{current.links.map(([label, url]) => <a key={url} href={url}>{label} ↗</a>)}</div>}
                    </div>
                  </div>
                </div>
              </GlassPanel>
            </article>
            </div></div>
          </div> : <div className="no-matches"><p>{t('No matches for “' + query + '”.','没有找到与「' + query + '」匹配的记录。')}</p><button type="button" onClick={() => setQuery('')}>{t("Clear search","清空搜索")}</button></div>}
        </div>
      </div>
    </section>
  );
}
