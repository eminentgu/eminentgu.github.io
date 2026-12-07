import { animate } from 'motion/mini';
import { AmberCase } from './AmberCase';
import { NeighborCard, WorkCards, WorkMark } from './WorkCards';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { academic, experience } from '../workEntries';

import { chineseWork } from '../workZh';
import { useLocale } from '../locale';

const englishTabs = [
  { id: 'publications', label: 'Academic work', entries: academic },
  { id: 'experience', label: 'Work experience', entries: experience },
] as const;

const chineseTabs = englishTabs.map((tab, i) => ({
  ...tab, label: i === 0 ? '学术成果' : '工作经历', entries:tab.entries.map(chineseWork),
}));
function normalized(value: string) {
  return value.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

export function WorkLibrary() {
  const { lang, t } = useLocale();
  const tabs = lang === "zh" ? chineseTabs : englishTabs;
  const detail = useRef<HTMLElement>(null);
  const [tab, setTab] = useState(0);
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(academic[0].id);
  const direction = useRef(1);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const library = useRef<HTMLElement>(null);
  const tabButtons = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    function openBookmark() {
      const id = window.location.hash.slice(1);
      const index = englishTabs.findIndex(t => t.id === id || t.entries.some(e => e.id === id));
      if (index < 0) return;
      setQuery('');
      setTab(index);
      setSelected(id === englishTabs[index].id ? englishTabs[index].entries[0].id : id);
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
  const matches = tabs[tab].entries.filter((_, i) => {
    const translations = [englishTabs[tab].entries[i], chineseTabs[tab].entries[i]];
    const text = normalized(translations.flatMap(e => [e.title, e.meta, e.role, ...e.fields.flat(), ...e.links.map(([label]) => label)]).join(' '));
    return terms.every(term => text.includes(term));
  });
  const current = matches.find(e => e.id === selected) || matches[0];

  const at = matches.indexOf(current);
  const previous = matches[(at - 1 + matches.length) % matches.length];
  const next = matches[(at + 1) % matches.length];
  function select(id: string, travel = matches.findIndex(e => e.id === id) >= at ? 1 : -1) {
    direction.current = travel;
    setSelected(id);
    window.history.replaceState(null, '', '#' + id);
  }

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
    <section id="portfolio-work" className="work-library" ref={library} aria-labelledby="library-title">
      <div className="wrap">
        <h2 id="library-title">{t("Selected work","代表工作")}</h2>
        <div className="library-tools">
          <div role="tablist" aria-label={t("Type of work","工作类型")} className="work-tabs">
            {tabs.map((t, i) => <button key={t.id} id={t.id} ref={el => { tabButtons.current[i] = el; }} type="button" role="tab" aria-selected={tab === i} aria-controls="work-results" tabIndex={tab === i ? 0 : -1}
              onClick={() => chooseTab(i)} onKeyDown={event => {
                if (!['ArrowRight','ArrowLeft','Home','End'].includes(event.key)) return;
                event.preventDefault();
                const next = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : 1 - i;
                chooseTab(next); tabButtons.current[next]?.focus();
              }}>{t.label} <span>{t.entries.length}</span></button>)}
          </div>
          <label className="work-search"><span className="sr-only">{t("Search ","搜索")}{tabs[tab].label.toLowerCase()}</span>
            <input type="search" value={query} placeholder={tab === 0 ? t('Search papers, venues, methods…','搜索论文、会议、方法…') : t('Search companies, roles, projects…','搜索公司、职位、项目…')}
              onChange={e => {
                setQuery(e.target.value);
                window.history.replaceState(null, '', '#' + tabs[tab].id);
              }} /></label>
        </div>
        <div id="work-results" role="tabpanel" aria-labelledby={tabs[tab].id}>
          <p className="result-line" role="status">{query.trim() ? t(matches.length + ' matching records', '找到 ' + matches.length + ' 项') : tab === 0 ? t('5 peer-reviewed papers · 2 preprints · 2 submitted manuscripts','5 篇同行评审论文 · 2 篇预印本 · 2 篇已投稿') : t('4 internships · 2 projects','4 段实习 · 2 个项目')}</p>
          {current ? <div className="catalog">
            <WorkCards entries={matches} active={current.id} select={select} />
            <div className="card-deck" role="region" aria-label={t("Work reader","成果详情")} tabIndex={0}
              onKeyDown={event => {
                if (matches.length < 2 || !['ArrowRight', 'ArrowLeft'].includes(event.key)) return;
                event.preventDefault();
                if (event.key === 'ArrowRight') select(next.id, 1); else select(previous.id, -1);
              }}>
            <div className="deck-tools" aria-label={t("Record navigation","切换条目")}>
              <button type="button" disabled={matches.length < 2} onClick={() => select(previous.id, -1)} aria-label={t("Previous record","上一项")}>←</button>
              <span role="status" aria-label={t("Record position","当前位置")}>{String(at + 1).padStart(2, '0')} / {String(matches.length).padStart(2, '0')}</span>
              <button type="button" disabled={matches.length < 2} onClick={() => select(next.id, 1)} aria-label={t("Next record","下一项")}>→</button>
            </div>
            <div className="deck-stage" data-single={matches.length === 1}>
              {matches.length > 2 && <NeighborCard entry={previous} side="previous" choose={() => select(previous.id, -1)} />}
              {matches.length > 1 && <NeighborCard entry={next} side="next" choose={() => select(next.id, 1)} />}
            <article key={current.id} ref={detail} className="record-detail" data-entry={current.id} id="record-detail" aria-labelledby={current.id}
              onTouchStart={event => {
                const point = event.touches[0];
                touch.current = event.touches.length === 1 && !(event.target as Element).closest('a,button')
                  ? { x: point.clientX, y: point.clientY } : null;
              }}
              onTouchCancel={() => { touch.current = null; }}
              onTouchEnd={event => {
                const start = touch.current;
                touch.current = null;
                if (!start || matches.length < 2 || event.touches.length || window.getSelection()?.toString()) return;
                const dx = event.changedTouches[0].clientX - start.x;
                const dy = event.changedTouches[0].clientY - start.y;
                if (Math.abs(dx) > 55 && Math.abs(dx) > 1.6 * Math.abs(dy)) {
                  if (dx < 0) select(next.id, 1); else select(previous.id, -1);
                }
              }}>
              <div className="record-credit"><WorkMark entry={current} />
                <p className="byline">{current.meta} <span> / </span> {current.role}</p></div>
              <h3 id={current.id}>{current.title}</h3>
              {current.id === 'work-amber' && <AmberCase />}
              <div className={"record-body" + (current.image && current.id !== 'work-amber' ? " illustrated" : "")}>
              {current.image && current.id !== 'work-amber' && <a className="record-figure" href={current.image} aria-label={t('Open full-size figure for ','查看大图：') + current.title}><img src={current.image} alt={current.alt} loading="lazy" /></a>}
              <div><dl>{current.fields.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
              {current.links.length > 0 && <div className="reader-links">{current.links.map(([label, url]) => <a key={url} href={url}>{label} ↗</a>)}</div>}
              </div></div>
            </article>
            </div></div>
          </div> : <div className="no-matches"><p>{t('No matches for “' + query + '”.','没有找到与「' + query + '」匹配的记录。')}</p><button type="button" onClick={() => setQuery('')}>{t("Clear search","清空搜索")}</button></div>}
        </div>
      </div>
    </section>
  );
}
