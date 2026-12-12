import { useId } from 'react';
import { GallerySwitch } from './GallerySwitch';
import { useLocale } from '../locale';

const english = [
  {
    name: 'NEX workflow',
    title: 'One task, across sessions',
    steps: [],
    metric: '18,001 runs',
    context: '298 agents · 261 active employees',
    evidence: 'NEX fleet · 7 days to 1 Dec 2026',
  },
  {
    name: 'WeKnora',
    title: 'From meeting to employee profile',
    steps: [
      ['MeetingBot', 'A recording becomes a transcript and notes'],
      ['WeKnora', 'A versioned record supports a profile update'],
      ['Employee profile', 'The update links back to its meeting evidence'],
    ],
    metric: '2,837 source docs',
    context: '6,162 linked wiki pages · 270 profiles',
    evidence: 'WeKnora staging inventory · 17 Nov 2026',
  },
];

const chinese = [
  {
    name: 'NEX 工作流',
    title: '一个任务，跨会话接续',
    steps: [],
    metric: '18,001 次运行',
    context: '298 个智能体 · 261 名活跃员工',
    evidence: 'NEX 全系统 · 截至 2026 年 12 月 1 日的七天',
  },
  {
    name: 'WeKnora 知识层',
    title: '从会议记录到员工画像',
    steps: [
      ['MeetingBot', '将录音整理为文字稿和纪要'],
      ['WeKnora', '以特定版本的记录作为画像更新的依据'],
      ['员工画像', '每次更新都能追溯到原始会议证据'],
    ],
    metric: '2,837 篇源文档',
    context: '6,162 个关联 Wiki 页面 · 270 份员工画像',
    evidence: 'WeKnora 预发布环境 · 2026 年 11 月 17 日',
  },
];

export function AmberCase({ index, onChange }: { index: number; onChange: (index: number) => void }) {
  const { lang, t, slidePath: slidesHref } = useLocale();
  const diagramId = useId();
  const systems = lang === 'zh' ? chinese : english;
  const system = systems[index];

  return (
    <section className="amber-case" aria-label={t('Amber Group systems', 'Amber Group 系统')}>
      <div className="amber-bar">
        <div className="amber-bar-left">
          <GallerySwitch
            className="amber-switch"
            aria-label={t('Explore Amber systems', '浏览 Amber 系统')}
            aria-controls={diagramId}
            items={systems.map((item, i) => ({ value: String(i), label: item.name }))}
            value={String(index)}
            onValueChange={value => onChange(Number(value))}
          />
          <h4>{system.title}</h4>
        </div>

        <div className="amber-stat">
          <strong>{system.metric}</strong>
          <span>{system.context}</span>
          <small>{system.evidence}</small>
        </div>
      </div>

      <div id={diagramId} className="amber-diagram" aria-live="polite">
        {index === 0 ? (
          <a
            className="nex-plate"
            href={slidesHref + '#sys-amber'}
            aria-label={t('Open NEX architecture slide', '查看 NEX 架构原页')}
          >
            <img
              data-rail-image=""
              src={t('/media/nex-architecture.webp', '/media/nex-architecture-zh.webp')}
              width="1918"
              height={t('537', '531')}
              alt={t(
                'NEX architecture. The Go control plane persists ownership, dependencies and artifacts for Centaur cloud sessions and on-device Buddy agents.',
                'NEX 架构：Go 控制层为 Centaur 云端会话与终端 Buddy 智能体持久化存储任务归属、依赖和产物。'
              )}
            />
          </a>
        ) : (
          <ol className="amber-steps">
            {system.steps.map(([label, detail], stepIdx) => (
              <li key={label}>
                <span className="step-num">0{stepIdx + 1}</span>
                <strong>{label}</strong>
                <span>{detail}</span>
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}
