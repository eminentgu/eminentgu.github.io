import { GallerySwitch } from './GallerySwitch';
import { useCardSwipe } from './useCardSwipe';
import { AmberCase } from './AmberCase';
import { WorkMark } from './WorkCards';
import { useEffect, useRef, useState } from 'react';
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
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(entries[0].id);
  const library = useRef<HTMLElement>(null);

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

  const at = matches.indexOf(current);
  const previous = matches[(at - 1 + matches.length) % matches.length];
  const next = matches[(at + 1) % matches.length];
  function select(id: string) {
    setSelected(id);
    window.history.replaceState(null, '', '#' + id);
  }
  const swipe = useCardSwipe(matches.length > 1, travel => select(travel < 0 ? previous.id : next.id));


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
            <GallerySwitch className="record-index" aria-label={title} aria-controls={detailId}
              items={matches.map(entry => ({
                value: entry.id,
                label: <><strong>{entry.title.split(' · ')[0]}</strong>
                  <small>{papers ? entry.meta : entry.role.split(' · ')[0]}</small></>,
              }))}
              value={current.id} onValueChange={select} />
            <article className="record-detail" data-entry={current.id} id={detailId} aria-labelledby={current.id}
              onKeyDown={event => {
                if (event.target !== event.currentTarget || matches.length < 2) return;
                if (event.key === 'ArrowLeft') select(previous.id);
                if (event.key === 'ArrowRight') select(next.id);
              }}
              tabIndex={0}
              {...swipe}>
              {matches.length > 1 && <div className="deck-tools" role="group" aria-label={t('Browse records', '浏览条目')}>
                <button type="button" onClick={() => select(previous.id)} aria-label={t('Previous record', '上一项')}>←</button>
                <span className="deck-position">{at + 1} / {matches.length}
                  <span className="swipe-hint"> · {t('Swipe to browse', '左右滑动切换')}</span>
                </span>
                <button type="button" onClick={() => select(next.id)} aria-label={t('Next record', '下一项')}>→</button>
              </div>}
              <header key={current.id} className="record-titlebar">
                <div className="record-credit">
                  <WorkMark entry={current} />
                  <p className="byline">{current.meta} <span> / </span> {current.role}</p>
                </div>
                <h3 id={current.id}>{current.title}</h3>
              </header>
              <div className="record-content">
                {current.id === 'work-amber' && <AmberCase />}
                <div className={"record-body" + (current.image && current.id !== 'work-amber' ? " illustrated" : "")}>
                  {current.image && current.id !== 'work-amber' && <a className="record-figure" href={current.image} aria-label={t('Open full-size figure for ','查看大图：') + current.title}>
                    <img src={current.image} alt={current.alt} loading="lazy" />
                  </a>}
                  <div>
                    <dl>{current.fields.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
                    {current.links.length > 0 && <div className="reader-links">{current.links.map(([label, url]) => <a key={url} href={url}>{label} ↗</a>)}</div>}
                  </div>
                </div>
              </div>
            </article>
          </div> : <div className="no-matches"><p>{t('No matches for “' + query + '”.','没有找到与「' + query + '」匹配的记录。')}</p><button type="button" onClick={() => setQuery('')}>{t("Clear search","清空搜索")}</button></div>}
        </div>
      </div>
    </section>
  );
}
