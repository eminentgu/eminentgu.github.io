
import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { HandoffStudy } from './components/HandoffStudy';
import { Hero } from './components/Hero';
import { ResearchMap } from './components/ResearchMap';
import { ProjectCard } from './components/ProjectCard';
import { Footer } from './components/Footer';
import { DarkSide } from './components/DarkSide';
import type { NavLink, Project, RewardItem } from './types';
import { slidesHref } from './slides';

const App: React.FC = () => {
  const [view, setView] = useState(window.location.hash === '#web3');

  const navLinks: NavLink[] = [
    { href: '#research', label: 'Research' },
    { href: '#education', label: 'Background' },
    { href: '#contact', label: 'Contact' },
  ];

  const publications: Project[] = [
    {
      id: 'pub-aaai2026',
      name: '[AAAI 2026 · Co-first author, listed first] Multimodal Robust Prompt Distillation',
      description: "I co-designed the distillation method and ran the PointNet, DGCNN and PointBERT benchmarks. Only the 3D student runs at inference. Across eight ModelNet40 corruptions, mean robust accuracy rose from 65.89% to 72.58% over the adversarial-training baseline.",
      technologies: ['AI Security', '3D Point Cloud', 'Multimodal', 'Distillation'],
      repoUrl: 'https://github.com/eminentgu/MRPD',
      liveUrl: 'https://arxiv.org/abs/2511.21574v1',
      imageUrl: '/media/mrpd.webp'
    },
    {
      id: 'pub1',
      name: '[ECAI 2024 · First author] Dynamic Multimodal Prompt Tuning',
      description: "I designed and tested a prompt generator conditioned on the shape of each point cloud. With four examples per class on ModelNet40, it reached 88.5% accuracy against 78.9% for PointCLIPV2. The work led to granted patent CN119399577B.",
      technologies: ['Point Cloud', 'Multimodal Learning', 'VLM', 'Few-shot Learning', 'AI'],
      imageUrl: '/media/dmmpt.webp',
      repoUrl: 'https://github.com/eminentgu/DMMPT',
      liveUrl: 'https://doi.org/10.3233/FAIA240559',
    },
    {
      id: 'pub-iccv2025',
      name: '[ICCV 2025 · Fourth author] CIARD',
      description: "I led the implementation and evaluated the distilled models across multiple attacks. The student learns from a fixed clean teacher and a robust teacher that is refreshed during training.",
      technologies: ['AI Security', 'Robustness Distillation', 'Adversarial Defense'],
      repoUrl: 'https://github.com/CIARD2025/CIARD',
      liveUrl: 'https://openaccess.thecvf.com/content/ICCV2025/html/Lu_CIARD_Cyclic_Iterative_Adversarial_Robustness_Distillation_ICCV_2025_paper.html',
      imageUrl: '/media/ciard.webp'
    },
    {
      id: 'pub-quest',
      name: '[IEEE T-IFS 2026 · Fourth author] QuEST',
      description: "I implemented the experiments comparing the same model at full and reduced precision. We studied how a security audit can miss behavior that appears only after quantization.",
      technologies: ['AI Security', 'Quantization', 'Backdoor Attacks', 'Stealthy Trojan'],
      liveUrl: 'https://ieeexplore.ieee.org/document/11422282',
      imageUrl: '/media/quest.webp'
    },
    {
      id: 'pub-dream',
      name: '[arXiv preprint · Second author] DREAM',
      description: "I helped design an evaluation of tool-using agents across connected environments. We measured how well twelve models contained the effects of an earlier action as a task moved from one environment to the next.",
      technologies: ['LLM Agents', 'Red-teaming', 'AI Safety', 'Knowledge Graph'],
      liveUrl: 'https://arxiv.org/abs/2512.19016',
      imageUrl: '/media/dream.webp'
    },
    {
      id: 'pub2',
      name: '[PRCV 2024 · Fourth author] TriEn-Net',
      description: "We studied non-parametric representations for semantic segmentation in large LiDAR scenes. On SemanticKITTI, the model reached 57.8% mIoU with 1.57 million parameters.",
      technologies: ['Point Cloud', 'Semantic Segmentation', 'Representation Learning', 'Deep Learning'],
      imageUrl: '/media/triennet.webp',
      liveUrl: 'https://openreview.net/forum?id=6ta26od5lk'
    }
  ];

  const rewardsData: RewardItem[] = [
    { id: 'rw1', name: 'Third prize of the 13th Blue Bridge Cup National Software and Information Technology Professionals Competition', level: 'Provincial Level' },
    { id: 'rw2', name: 'Third Prize in the 11th Teddy Cup Data Mining Challenge', level: 'National Level' },
    { id: 'rw3', name: 'Third-class Scholarship', level: 'Nanjing University of Science and Technology' },
  ];
  
  const [activeSection, setActiveSection] = useState<string>('');
  useEffect(() => {
    const updateView = () => setView(window.location.hash === '#web3');
    window.addEventListener('hashchange', updateView);
    return () => window.removeEventListener('hashchange', updateView);
  }, []);

  useEffect(() => {
    if (view) {
      window.scrollTo(0, 0);
      return;
    }

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          setActiveSection(['agents', 'physical', 'handoff', 'transfer'].includes(id) ? 'research' : id);
        }
      });
    }, { rootMargin: '-25% 0px -65% 0px' });

    document.querySelectorAll('main section[id]').forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, [view]);

  useEffect(() => {
    if (view) return;
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView();
  }, [view]);

  if (view) {
    return <DarkSide onBack={() => { window.location.hash = 'hero'; }} />;
  }

  const papers = (...ids: string[]) => ids.map(id => {
    const paper = publications.find(item => item.id === id);
    return paper && <ProjectCard key={id} {...paper} />;
  });

  return (
    <div className="portfolio">
      <a className="skip" href="#hero">Skip to profile</a>
      <Header name="Xiang Gu" navLinks={navLinks} activeSection={activeSection} slidesHref={slidesHref} />
      <main>
        <Hero />
        <ResearchMap />
        <div className="research-body wrap" id="publications">
          <section className="branch agent" id="agents" aria-labelledby="agent-title">
            <div className="branch-sign"><span className="route-dot" />Research direction</div>
            <h2 id="agent-title">Evolving agent systems</h2>
            <p className="branch-lead">When one agent repairs another’s work, who should remember the lesson? That question grew out of two systems I helped build.</p>
            <div className="branch-grid">
              <div className="history" id="experience"><h3>Where the question came from</h3>
                <div><small>2025–26 · NOVOAI</small><h4>Checking the source clause</h4><p>I built a clerk–auditor workflow for medical policies over 100 pages long. One agent drafted a finding. Another checked it against the original clause. That separation now informs how I plan to verify a partner’s correction.</p></div>
                <div><small>2026–present · Amber Group</small><h4>Following work between agents</h4><p>I built the Go workflow layer for NEX. It records who owns a task, which outputs it depends on and which version a colleague receives. Agents start from the same template, yet people curate different private skills as the work diverges.</p></div>
              </div>
              <div className="work"><h3>Trustworthy AI</h3><p>Before an agent keeps a correction, it needs a way to tell whether the change helped. My evaluation work follows what happens when a model or its output enters a new setting.</p>
                {papers('pub-dream', 'pub-iccv2025', 'pub-quest')}
                <details className="paper-record"><summary><span className="paper-venue">Submitted manuscript · Engineering contribution</span><strong>SQUIRL</strong></summary><p>I built the semantic index and checkpoint recovery pipeline for a library of roughly 47,000 records used to retrieve safety guidance for tool calls.</p></details>
              </div>
            </div>
            <HandoffStudy />
          </section>
          <section className="branch physical" id="physical" aria-labelledby="physical-title">
            <div className="branch-sign"><span className="route-dot" />Research direction</div>
            <h2 id="physical-title">Physical AI</h2>
            <p className="branch-lead">A robot might place an object exactly where it was asked, yet leave too little clearance for the next arm to grasp it. To learn from that handoff, the pair first needs a reliable picture of the scene.</p>
            <div className="branch-grid">
              <div className="history"><h3>Learning from 3D shapes</h3>
                <div><small>2024 · ECAI</small><h4>Four examples per class</h4><p>At Nanjing University of Science and Technology, I began with a recognition problem. Could a frozen model learn a new shape from just a few point clouds? I designed DMMPT to adapt its prompts to each object’s geometry. Four-shot ModelNet40 accuracy rose from 78.9% with PointCLIPV2 to 88.5%.</p></div>
                <a className="field-photo" href="https://x.com/eminentgu/status/1848345127003312635"><img src="/media/ecai-room.webp" loading="lazy" alt="DMMPT projected on the conference screen at ECAI 2024" /><span>ECAI 2024 · Conference photographs ↗</span></a>
                <div><small>2026 · AAAI</small><h4>Recognizing a damaged scan</h4><p>MRPD asked what happens when the point cloud itself is corrupted. We used image and text teachers during training. Across eight ModelNet40 corruptions, the 3D student raised mean robust accuracy from 65.89% to 72.58% over adversarial training.</p></div>
              </div>
              <div className="work"><h3>3D perception &amp; embodied safety</h3><p>These studies supply two pieces of my proposed robot experiment: compact prompts that adapt perception, and a test of how a multimodal model behaves on a physical arm.</p>
                {papers('pub-aaai2026', 'pub1', 'pub2')}
                <details className="paper-record"><summary><span className="paper-venue">arXiv preprint · Second author</span><strong>E²AT</strong></summary><p>I co-authored a multimodal safety study that included testing a JetCobot arm on hazardous manipulation requests.</p><a className="text-link" href="https://arxiv.org/abs/2503.04833v3">Paper ↗</a></details>
                <details className="paper-record"><summary><span className="paper-venue">Submitted manuscript · Contributing author</span><strong>CAMEL</strong></summary><p>Our project studies how to record joint ownership in generated 3D Gaussian splats using watermarks.</p></details>
              </div>
            </div>
          </section>
        </div>
        <section className="proposal" id="transfer"><div className="wrap proposal-grid">
          <div><p className="folio">Proposed PhD experiments</p><h2>Does the skill travel?</h2><a className="text-link" href={slidesHref}>Full proposal · slides 17–20 ↗</a></div>
          <ol><li><h3>Give the agent a new partner</h3><p>Start with software and policy-audit tasks. Clear the shared history and measure how much rework a stranger still has to do. Compare against a shared library with the same storage and compute.</p></li>
            <li><h3>Find what is worth keeping</h3><p>Test when to split, revise or retire a skill. Then distill the ones that survive into compact prompts, building on DMMPT and MRPD.</p></li>
            <li><h3>Move the handoff into a new scene</h3><p>Ask one robot to place an object for another. Change the partner and layout to test whether a learned correction about clearance or orientation still helps.</p></li></ol>
        </div></section>
        <section className="wrap background" id="education"><div><p className="folio">Background</p><h2>Before &amp; alongside<br />the research</h2></div>
          <div id="about"><p><strong>The University of Hong Kong</strong><br />MSc in Data Science · 2025–March 2027 (expected)</p><p><strong>Nanjing University of Science and Technology</strong><br />BEng in Data Science and Big Data Technology · 2021–2025<br />Research assistant with Prof. Shuchao Pang · 2023–2025</p>
            <details><summary>Earlier engineering work</summary><p>At Ximalaya I built a blind listening test for multilingual speech synthesis. At Luxshare I coordinated wearable-device failure analysis. I also led the four-person team behind WhisperCare, a speech and memory-retrieval prototype for reminiscence conversations.</p></details>
            <details id="skills"><summary>Tools &amp; open source</summary><p>Go, PostgreSQL and pgvector for persistent workflows. Python and PyTorch for research. My undergraduate thesis explored kernel-checked proof search, and I contributed Lean 4 proofs to <a className="text-link" href="https://github.com/open-goat/pequalnp-proofs">pequalnp-proofs ↗</a>.</p></details>
            <details id="awards"><summary>Honors &amp; awards</summary><ul>{rewardsData.map(item => <li key={item.id}>{item.name} · {item.level}</li>)}</ul></details>
          </div>
        </section>
        <section className="contact" id="contact"><div className="wrap"><p className="folio">Get in touch</p><h2>Let’s talk research.</h2><p>I’m looking for PhD and research engineering opportunities in Hong Kong for 2027.</p><a className="contact-email" href="mailto:XiangGu2003@icloud.com">XiangGu2003@icloud.com ↗</a></div></section>
      </main>
      <Footer name="Xiang Gu" />
    </div>
  );
};

export default App;
