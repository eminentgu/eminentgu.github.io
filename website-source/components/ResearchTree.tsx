import { useState } from 'react';
import { hierarchy, partition } from 'd3-hierarchy';
import { arc } from 'd3-shape';

type BranchGroup = { label: string; links: [string, string][] };

const agentGroups: BranchGroup[] = [
  { label: 'Evolution', links: [['Amber Group · NEX', 'work-amber']] },
  { label: 'Systems', links: [['NOVOAI', 'work-novoai'], ['SQUIRL', 'pub-squirl'], ['DREAM', 'pub-dream']] },
  { label: 'Data', links: [['Ximalaya', 'work-ximalaya']] },
  { label: 'Applications', links: [['WhisperCare', 'work-whispercare'], ['Skyrail', 'work-skyrail']] },
];
const physicalGroups: BranchGroup[] = [
  { label: '3D point clouds', links: [['DMMPT · Few-shot recognition', 'pub1'], ['MRPD · Robust recognition', 'pub-aaai2026'], ['TriEn-Net · Segmentation', 'pub2']] },
  { label: 'Embodied safety', links: [['E²AT · JetCobot arm', 'pub-e2at']] },
  { label: '3D generation', links: [['CAMEL · Scene watermarking', 'pub-camel']] },
];

const families = [
  { id: 'agents', title: 'Agent systems', groups: agentGroups },
  { id: 'physical', title: 'Physical AI', groups: physicalGroups },
];

interface Topic {
  id: string;
  label: string;
  children?: Topic[];
}
const topic: Topic = {
  id: 'root', label: 'Transferable expertise',
  children: families.map(f => ({
    id: f.id, label: f.title,
    children: f.groups.map(g => ({
      id: f.id + '-' + g.label, label: g.label,
      children: g.links.map(([label, id]) => ({ id, label })),
    })),
  })),
};

const tau = 2 * Math.PI;
const root = partition<Topic>().size([tau, 4])(hierarchy(topic).count());
const rings = [[0, 0], [65, 100], [104, 155], [159, 199]];
const fill = {
  agents: ['#4a3d6a', '#b4a0ce', '#dfd4e7'],
  physical: ['#794229', '#d7ab82', '#f1d8b9'],
};
const sector = arc();
const sectors = root.descendants().slice(1).map(node => {
  const chain = node.ancestors();
  const family = chain.find(n => n.depth === 1)!.data.id as keyof typeof fill;
  const [innerRadius, outerRadius] = rings[node.depth];
  const rotation = Math.PI * 5 / 12;
  const startAngle = node.x0 + rotation;
  const endAngle = node.x1 + rotation;
  const theta = (startAngle + endAngle) / 2;
  const radius = (innerRadius + outerRadius) / 2;
  const tangent = (theta * 180 / Math.PI) % 360;
  const angle = tangent > 90 && tangent < 270 ? tangent + 180 : tangent;
  return {
    ...node.data, depth: node.depth, chain: chain.map(n => n.data.id), family,
    d: sector({ innerRadius, outerRadius, startAngle, endAngle, padAngle: 0.014 })!,
    color: fill[family][node.depth - 1],
    transform: `translate(${Math.sin(theta) * radius} ${-Math.cos(theta) * radius}) rotate(${angle})`,
  };
});

export function ResearchTree() {
  const [hover, setHover] = useState('');
  const [focus, setFocus] = useState('');
  const active = hover || focus;
  const lineage = sectors.find(s => s.id === active)?.chain || [];
  const isRelated = (id: string, chain: string[]) => !active || lineage.includes(id) || chain.includes(active);

  return <nav className="rp-tree" aria-label="Research directions and their supporting work">
    <svg className="research-dial" viewBox="-214 -214 428 428" aria-hidden="true" focusable="false" onPointerLeave={() => setHover('')}>
      <circle r="203.5" fill="none" stroke="#b7a9a1" strokeWidth=".65" />
      {Array.from({ length: 60 }, (_, i) => <line key={i} x1="0" y1="-204" x2="0" y2={i % 5 ? '-206' : '-210'} stroke="#93877c" strokeWidth=".8" transform={'rotate(' + i * 6 + ')'} />)}
      {sectors.map(s => {
        const label = s.label.split(' · ')[0];
        const split = s.depth === 2 && s.children?.length === 1 && label.length > 11;
        const words = label.split(' ');
        const graphic = <>
          <path d={s.d} fill={s.color} />
          <text transform={s.transform} textAnchor="middle" dominantBaseline="central"
            fontSize={s.depth === 1 ? 12 : 10.6} fontWeight={s.depth === 1 ? 600 : 500} fill={s.depth === 1 ? 'white' : '#332b31'}>
            {split ? <><tspan x="0" dy="-0.52em">{words[0]}</tspan><tspan x="0" dy="1.04em">{words.slice(1).join(' ')}</tspan></> : label}
          </text>
        </>;
        const attrs = { className: 'dial-sector', 'data-related': isRelated(s.id, s.chain), onPointerEnter: () => setHover(s.id) };
        return s.depth === 3
          ? <a key={s.id} href={'#' + s.id} tabIndex={-1} {...attrs}>{graphic}</a>
          : <g key={s.id} {...attrs}>{graphic}</g>;
      })}
      <circle r="59" fill="#fffaf0" stroke="#cec4b7" strokeWidth=".7" />
      <text textAnchor="middle" fontFamily="Georgia,serif" fontStyle="italic" fontSize="15" fill="#433942">
        <tspan x="0" y="-3">Transferable</tspan><tspan x="0" y="15">expertise</tspan>
      </text>
    </svg>
    <div className="tree-register">
      <p className="sr-only">{topic.label}</p>
      {families.map(f => <div className="family-register" key={f.id} id={f.id}>
        <h3>{f.title}</h3>
        <dl>{f.groups.map(g => <div className="register-row" key={g.label}>
          <dt>{g.label}</dt>
          <dd>{g.links.map(([label, id]) => <a key={id} href={'#' + id} data-active={id === active}
            onPointerEnter={() => setHover(id)} onPointerLeave={() => setHover('')}
            onFocus={() => setFocus(id)} onBlur={() => setFocus('')}>{label}</a>)}</dd>
        </div>)}</dl>
      </div>)}
    </div>
  </nav>;
}
