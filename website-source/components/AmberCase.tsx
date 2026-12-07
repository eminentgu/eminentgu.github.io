import { GlassPanel } from './GlassPanel';
import { GallerySwitch } from './GallerySwitch';
import { useState } from 'react';
import { useLocale } from '../locale';

const english = [
  {
    name: 'NEX workflow', title: 'One task, across sessions',
    steps: [],
    metric: '18,001 runs', context: '298 agents · 261 active employees',
    evidence: 'NEX fleet · 7 days to 1 Dec 2026',
  },
  {
    name: 'Knowledge layer', title: 'From meeting to employee profile',
    steps: [['MeetingBot', 'A recording becomes a transcript and notes'], ['WeKnora', 'A versioned record supports a profile update'], ['Employee profile', 'The update links back to its meeting evidence']],
    metric: '2,837 source docs', context: '6,162 linked wiki pages · 270 profiles',
    evidence: 'WeKnora staging inventory · 17 Nov 2026',
  },
];

const chinese = [
  { name:'NEX 工作流', title:'一个任务，跨会话接续', steps:[], metric:'18,001 次运行',
    context:'298 个智能体 · 261 名活跃员工', evidence:'NEX 全系统 · 截至 2026 年 12 月 1 日的七天' },
  { name:'企业知识层', title:'从会议记录到员工画像',
    steps:[['MeetingBot','将录音整理为文字稿和纪要'],['WeKnora','以特定版本的记录作为画像更新的依据'],['员工画像','每次更新都能追溯到原始会议证据']],
    metric:'2,837 篇源文档', context:'6,162 个关联 Wiki 页面 · 270 份员工画像', evidence:'WeKnora 预发布环境 · 2026 年 11 月 17 日' },
];

export function AmberCase() {
  const { lang, t, slidePath: slidesHref } = useLocale();
  const systems = lang === 'zh' ? chinese : english;
  const [index, setIndex] = useState(0);
  const system = systems[index];
  return <GlassPanel className="amber-case">
    <div className="amber-banner">
      <img className="amber-art" data-glisse-backdrop="" src="/media/ambr-agents.webp" alt="" loading="lazy" />
      <GlassPanel variant="clear" className="amber-titlebar">
        <img className="amber-brand" src="/media/ambr-logo.svg" width="123" height="40" alt="AMBR" />
        <GallerySwitch className="amber-switch" aria-label={t("Explore Amber systems","浏览 Amber 系统")}
          aria-controls="amber-diagram" items={systems.map((s, i) => ({ value: String(i), label: s.name }))}
          value={String(index)} onValueChange={value => setIndex(Number(value))} />
      </GlassPanel>
    </div>
    <div id="amber-diagram" key={system.name} className="amber-system amber-diagram" aria-live="polite">
      <div className="amber-summary">
        <h4>{system.title}</h4>
        <div className="amber-metrics"><strong>{system.metric}</strong><span>{system.context}</span><small>{system.evidence}</small></div>
      </div>
      {index === 0 ? <a className="nex-plate" href={slidesHref + '#sys-amber'}>
        <img src={t("/media/nex-architecture.webp","/media/nex-architecture-zh.webp")} width="1918" height="537" loading="lazy"
          alt={t("NEX architecture. The Go control plane persists ownership, dependencies and artifacts for Centaur cloud sessions and on-device Buddy agents.","NEX 架构：Go 控制层为 Centaur 云端会话与终端 Buddy 智能体持久化存储任务归属、依赖和产物。")} />
        <span>{t("Read the architecture slide ↗","查看架构原页 ↗")}</span>
      </a> : <ol>{system.steps.map(([label, detail]) => <li key={label}><strong>{label}</strong><span>{detail}</span></li>)}</ol>}
    </div>
  </GlassPanel>;
}
