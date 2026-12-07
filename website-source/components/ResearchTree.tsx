import { useLayoutEffect, useRef, useState } from 'react';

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

interface Edge {
  node: string;
  family: string;
  path: string;
}

export function ResearchTree() {
  const canvas = useRef<HTMLElement>(null);
  const [edges, setEdges] = useState<Edge[]>([]);
  const [trail, setTrail] = useState<string[]>([]);
  const [entered, setEntered] = useState(false);

  useLayoutEffect(() => {
    const diagram = canvas.current;
    if (!diagram) return;
    const nodes = Array.from(diagram.querySelectorAll<HTMLElement>('[data-node]'));
    const lookup = new Map(nodes.map(node => [node.dataset.node, node]));
    const measure = () => {
      const origin = diagram.getBoundingClientRect();
      const stacked = getComputedStyle(diagram).getPropertyValue('--stacked').trim() === '1';
      const next: Edge[] = [];
      for (const child of nodes) {
        const parent = lookup.get(child.dataset.parent);
        if (!parent) continue;
        const a = parent.getBoundingClientRect();
        const b = child.getBoundingClientRect();
        let path: string;
        if (stacked) {
          const x = a.left - origin.left + 9, y = a.bottom - origin.top;
          const endX = b.left - origin.left, endY = b.top - origin.top + b.height / 2;
          const bend = Math.max(0, Math.min(9, endX - x, endY - y));
          path = `M ${x} ${y} V ${endY - bend} Q ${x} ${endY} ${x + bend} ${endY} H ${endX}`;
        } else {
          const x = a.right - origin.left, y = a.top - origin.top + a.height / 2;
          const endX = b.left - origin.left, endY = b.top - origin.top + b.height / 2;
          const spine = (x + endX) / 2;
          path = `M ${x} ${y} C ${spine} ${y}, ${spine} ${endY}, ${endX} ${endY}`;
        }
        next.push({ node: child.dataset.node!, family: child.dataset.family!, path });
      }
      setEdges(next);
    };
    measure();
    const resize = typeof ResizeObserver === 'function' ? new ResizeObserver(measure) : null;
    for (const node of [diagram, ...nodes]) resize?.observe(node);
    window.addEventListener('resize', measure);
    const reveal = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) { setEntered(true); reveal.disconnect(); }
    });
    reveal.observe(diagram);
    return () => { resize?.disconnect(); reveal.disconnect(); window.removeEventListener('resize', measure); };
  }, []);

  return <nav ref={canvas} className="rp-tree" data-entered={entered} aria-label="Research directions and their supporting work">
    <svg className="tree-wires" aria-hidden="true"><g fill="none">
      {edges.map(edge => <path key={edge.node} d={edge.path} pathLength="1" data-family={edge.family}
        data-lit={trail.includes(edge.node)} data-muted={trail.length > 0 && !trail.includes(edge.node)} />)}
    </g></svg>
    <div className="tree-origin" data-node="root">Transferable expertise</div>
    <div className="tree-families">{families.map(family =>
      <div key={family.id} id={family.id} className="tree-family" data-family={family.id}>
        <h3 data-node={family.id} data-parent="root" data-family={family.id} data-lit={trail.includes(family.id)}>{family.title}</h3>
        <ul className="tree-groups">{family.groups.map(group => {
          const key = family.id + '-' + group.label;
          return <li key={key}><strong className="tree-group" data-parent={family.id} data-node={key} data-family={family.id} data-lit={trail.includes(key)}>{group.label}</strong>
            <ul className="tree-projects">{group.links.map(([label,target]) =>
              <li key={target}><a href={'#' + target} data-node={target} data-parent={key} data-family={family.id}
                onPointerEnter={() => setTrail([family.id, key, target])} onPointerLeave={() => setTrail([])}
                onFocus={() => setTrail([family.id, key, target])} onBlur={() => setTrail([])}>{label}</a></li>
            )}</ul>
          </li>;
        })}</ul>
      </div>
    )}</div>
  </nav>;
}
