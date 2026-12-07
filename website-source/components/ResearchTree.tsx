import { linkVertical } from 'd3-shape';

type BranchGroup = { label: string; links: [string, string][] };

const agentGroups: BranchGroup[] = [
  { label: 'Systems', links: [['NOVOAI', 'work-novoai'], ['SQUIRL', 'pub-squirl'], ['DREAM', 'pub-dream']] },
  { label: 'Data', links: [['Ximalaya', 'work-ximalaya']] },
  { label: 'Applications', links: [['WhisperCare', 'work-whispercare'], ['Skyrail', 'work-skyrail']] },
];
const physicalGroups: BranchGroup[] = [
  { label: '3D point clouds', links: [['DMMPT · Few-shot recognition', 'pub1'], ['TriEn-Net · Segmentation', 'pub2']] },
  { label: 'Embodied safety', links: [['E²AT · JetCobot arm', 'pub-e2at']] },
  { label: '3D generation', links: [['CAMEL · Scene watermarking', 'pub-camel']] },
];

const families = [
  { id: 'agents', title: 'Agent systems', group: 'Evolution', name: 'Amber Group', mark: 'amber_logo.png',
    work: 'NEX & WeKnora', record: 'work-amber', groups: agentGroups },
  { id: 'physical', title: 'Physical AI', group: '3D point clouds', name: 'AAAI 2026', mark: 'aaai_logo.png',
    work: 'MRPD · Robust 3D recognition', record: 'pub-aaai2026', groups: physicalGroups },
];

const branch = linkVertical();
export function ResearchTree() {
  return <nav className="rp-tree" aria-label="Research directions and their supporting work">
    <p className="branch-root">Transferable expertise</p>
    <svg className="branch-fork" aria-hidden="true" viewBox="0 0 1000 52" preserveAspectRatio="none">
      <path d={branch({source:[24,0],target:[24,52]})!} />
      <path className="side-branch" d={branch({source:[24,0],target:[650,52]})!} />
    </svg>
    <div className="branch-lanes">
      {families.map(f => <section className="branch-lane" key={f.id} id={f.id} aria-labelledby={f.id + '-name'}>
        <h3 id={f.id + '-name'}>{f.title}</h3>
        <a className="branch-feature" href={'#' + f.record}>
          <img src={'/slides/phd-portfolio-assets/' + f.mark} alt="" />
          <span><small>{f.group}</small><strong>{f.name}</strong><span>{f.work}</span></span>
          <b aria-hidden="true">↗</b>
        </a>
        <dl className="branch-twigs">{f.groups.map(g => <div key={g.label}>
          <dt>{g.label}</dt><dd>{g.links.map(([label, id]) => <a href={'#' + id} key={id}>{label}</a>)}</dd>
        </div>)}</dl>
      </section>)}
    </div>
  </nav>;
}
