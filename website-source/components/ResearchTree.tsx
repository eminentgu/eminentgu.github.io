import { useEffect, useState } from 'react';
import { cluster, hierarchy } from 'd3-hierarchy';
import { linkHorizontal } from 'd3-shape';
import { academic, experience } from '../workEntries';

type Topic = { label: string; id?: string; children?: Topic[] };
const families: Topic[] = [
  { label: 'Agent systems', id: 'agents', children: [
    { label: 'Evolution', children: [{ label: 'Amber Group · NEX', id: 'work-amber' }] },
    { label: 'Systems', children: [{ label: 'NOVOAI', id: 'work-novoai' }, { label: 'SQUIRL', id: 'pub-squirl' }, { label: 'DREAM', id: 'pub-dream' }] },
    { label: 'Data', children: [{ label: 'Ximalaya', id: 'work-ximalaya' }] },
    { label: 'Applications', children: [{ label: 'WhisperCare', id: 'work-whispercare' }, { label: 'Skyrail', id: 'work-skyrail' }] },
  ] },
  { label: 'Physical AI', id: 'physical', children: [
    { label: '3D point clouds', children: [{ label: 'AAAI 2026 · MRPD', id: 'pub-aaai2026' }, { label: 'DMMPT', id: 'pub1' }, { label: 'TriEn-Net', id: 'pub2' }] },
    { label: 'Embodied safety', children: [{ label: 'E²AT', id: 'pub-e2at' }] },
    { label: '3D generation', children: [{ label: 'CAMEL', id: 'pub-camel' }] },
  ] },
];

// The cluster keeps the works aligned at the tips. Extra separation distinguishes topics.
const charts = families.map(f => cluster<Topic>().size([100, 100])
  .separation((a, b) => a.parent === b.parent ? 1 : 1.45)(hierarchy(f)));
const works = new Map([...academic, ...experience].map(work => [work.id, work]));
const branch = linkHorizontal();
const columns = [2, 34, 61];
function position(depth: number, row: number): [number, number] {
  return [columns[depth], row];
}

export function ResearchTree() {
  const [family, setFamily] = useState(0);
  const [selected, setSelected] = useState('work-amber');
  function changeFamily(i: number) {
    setFamily(i);
    setSelected(charts[i].leaves()[0].data.id!);
  }
  useEffect(() => {
    function openBranch() {
      const index = families.findIndex(f => '#' + f.id === window.location.hash);
      if (index >= 0) changeFamily(index);
    }
    openBranch();
    window.addEventListener('hashchange', openBranch);
    return () => window.removeEventListener('hashchange', openBranch);
  }, []);

  const root = charts[family];
  const leaf = root.leaves().find(n => n.data.id === selected)!;
  const active = new Set(leaf.ancestors());
  const work = works.get(selected)!;
  const image = work.image || work.thumbnail;

  return <div className="research-atlas" data-family={root.data.id}>
    <header className="atlas-head"><h3>Transferable expertise</h3>
      <div className="atlas-switch" role="group" aria-label="Research branch">
        {families.map((f, i) => <button id={f.id} key={f.id} type="button" aria-pressed={family === i}
          aria-controls="research-chart" onClick={() => changeFamily(i)}>{f.label}<small>{i === 0 ? 'Amber Group' : 'AAAI 2026'}</small></button>)}
      </div>
    </header>
    <div className="atlas-spread">
      <div className="atlas-plot" id="research-chart" role="group" aria-label={root.data.label + ' research map'}>
        <svg className="atlas-lines" aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none">
          {root.links().map(({ source, target }) => <path key={target.data.label} data-lit={active.has(target)}
            d={branch({source:position(source.depth, source.x),target:position(target.depth,target.x)})!} />)}
        </svg>
        {root.descendants().map(node => {
          const style = { left: columns[node.depth] + '%', top: node.x + '%' };
          if (node.children) return <span className="atlas-junction" key={node.data.label} style={style} data-lit={active.has(node)}>
            <i aria-hidden="true" />{node.depth > 0 && <span>{node.data.label}</span>}</span>;
          return <button className="atlas-tip" key={node.data.id} type="button" aria-controls="research-preview"
            aria-pressed={selected === node.data.id} style={style} onClick={() => setSelected(node.data.id!)}>
            <i aria-hidden="true" />{node.data.label}</button>;
        })}
      </div>
      <article id="research-preview" className="atlas-preview" aria-live="polite">
        <div className="atlas-sample" key={selected}>
          <p className="atlas-path">{root.data.label} <span> / </span> {leaf.parent!.data.label}</p>
          {image && <img className={work.image ? 'atlas-figure' : 'atlas-logo'} src={image} alt={work.alt || ''} loading="lazy" />}
          <small>{work.id.startsWith('pub') ? work.meta : work.role}</small>
          <h4>{work.title}</h4>
          <p>{work.fields[0][1]}</p>
          <a href={'#' + work.id}>Open {work.id.startsWith('pub') ? 'paper' : 'project'} <span aria-hidden="true">↗</span></a>
        </div>
      </article>
    </div>
  </div>;
}
