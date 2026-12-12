import { GlassSurface } from './GlassSurface';
import { Fragment, useEffect, useState } from 'react';
import { academic, experience } from '../workEntries';
import { chineseWork } from '../workZh';
import { useLocale } from '../locale';
import { WorkMark } from './WorkCards';

const questions = [
  { title: 'How does a skill take shape?', zh: '技能是怎样形成的？', anchor: 'agents', ids: ['work-amber', 'pub-squirl'] },
  { title: 'What survives a handoff?', zh: '交接之后，哪些信息能保留下来？', anchor: 'research-handoffs', ids: ['work-novoai', 'pub-dream', 'work-skyrail'] },
  { title: 'How do we check the result?', zh: '怎样验证实际效果？', anchor: 'research-evaluation', ids: ['work-ximalaya', 'work-whispercare', 'pub-e2at'] },
  { title: 'What carries over to a new scene?', zh: '换一个场景，还能保留什么？', anchor: 'physical', ids: ['pub-aaai2026', 'pub1', 'pub2', 'pub-camel'] },
];

const works = new Map([...academic, ...experience].map(entry => [entry.id, entry]));

function fromBookmark() {
  return questions.find(q => '#' + q.anchor === location.hash)?.ids[0];
}

export function ResearchTree() {
  const { lang, t } = useLocale();
  const [selected, setSelected] = useState(() => fromBookmark() || 'work-amber');

  useEffect(() => {
    const open = () => {
      const id = fromBookmark();
      if (id) setSelected(id);
    };
    window.addEventListener('hashchange', open);
    return () => window.removeEventListener('hashchange', open);
  }, []);

  const localized = (id: string) => {
    const entry = works.get(id)!;
    return lang === 'zh' ? chineseWork(entry) : entry;
  };

  const entry = localized(selected);
  const image =
    selected === 'work-amber'
      ? t('/media/nex-architecture.webp', '/media/nex-architecture-zh.webp')
      : entry.image || entry.thumbnail;

  return (
    <div className="research-path" aria-label={t('Projects behind the proposal', '博士课题的工作脉络')}>
      {questions.map((q, i) => {
        const active = q.ids.includes(selected);
        return (
          <Fragment key={q.anchor}>
            <section className="path-stop" data-active={active} id={q.anchor} style={{ gridRow: i + 1 }}>
              <div className="path-stop-head">
                <span className="step-num">0{i + 1}</span>
                <h3>{t(q.title, q.zh)}</h3>
              </div>
              <div className="path-works">
                {q.ids.map(id => {
                  const name = localized(id).title.split(' · ')[0];
                  return (
                    <button
                      type="button"
                      className="work-chip"
                      key={id}
                      aria-pressed={id === selected}
                      aria-controls="research-preview"
                      onClick={() => setSelected(id)}
                    >
                      {id === 'pub-aaai2026' ? 'AAAI · MRPD' : name}
                    </button>
                  );
                })}
              </div>
            </section>

            {active && (
              <article id="research-preview" className="arch-card research-preview glass-surface" aria-live="polite">
                <GlassSurface clear />
                <div key={selected} className="path-detail">
                  {image && (
                    <div className="preview-figure">
                      <img
                        src={image}
                        alt={
                          selected === 'work-amber'
                            ? t('NEX multi-agent workflow architecture', 'NEX 多智能体工作流架构')
                            : entry.alt || ''
                        }
                        loading="lazy"
                      />
                    </div>
                  )}
                  <div className="record-credit">
                    <WorkMark entry={entry} />
                    <p className="byline">
                      <span>{entry.meta}</span>
                      <span className="byline-dot" aria-hidden="true">·</span>
                      <span>{entry.role}</span>
                    </p>
                  </div>
                  <h4>{entry.title}</h4>
                  <p>{entry.fields[0][1]}</p>
                  <div>
                    <a className="btn btn-secondary btn-sm" href={'#' + selected}>
                      <span>
                        {selected.startsWith('pub')
                          ? t('Read paper details', '查看论文详情')
                          : t('Read project details', '查看项目详情')}
                      </span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </div>
              </article>
            )}
          </Fragment>
        );
      })}
    </div>
  );
}
