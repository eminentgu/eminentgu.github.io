
import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Section } from './components/Section';
import { ProjectCard } from './components/ProjectCard';
import { Footer } from './components/Footer';
import { DarkSide } from './components/DarkSide';
import type { NavLink, Project, RewardItem } from './types';
import { slidesHref } from './slides';

const App: React.FC = () => {
  const [view, setView] = useState(window.location.hash === '#web3');

  const navLinks: NavLink[] = [
    { href: '#experience', label: 'Engineering' },
    { href: '#publications', label: 'Papers' },
    { href: '#notes', label: 'Field notes' },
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
        if (entry.isIntersecting) setActiveSection(entry.target.id);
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

  return (
    <div className="portfolio min-h-screen">
      <Header name="Xiang Gu" navLinks={navLinks} activeSection={activeSection} slidesHref={slidesHref} />
      
      <main className="portfolio-shell">
        <Hero />

        <Section id="experience" title="Systems I’ve built">
          <div className="work-entry">
            <p className="work-date">Apr 2026 — present</p>
            <div><h3>Amber Group</h3><p className="work-role">AI Research Intern · Hong Kong</p>
              <p>I built the Go layer that records task ownership and dependencies in NEX. An agent can resume a workflow in another session with its earlier decisions intact. I also worked on the links between employee profiles and versioned meeting records in WeKnora.</p>
              <p className="work-footnote">In one week of production logs, 298 NEX agent instances recorded 18,001 runs for 261 employees.</p></div>
          </div>
          <div className="work-entry">
            <p className="work-date">Oct 2025 — Apr 2026</p>
            <div><h3>NOVOAI</h3><p className="work-role">LLM Full-Stack Intern · Hong Kong</p>
              <p>I implemented a two-agent workflow for medical insurance claims. A clerk prepares the assessment. An independent auditor checks its evidence against the original clauses in policies that can run past 100 pages.</p></div>
          </div>
          <div className="work-entry"><p className="work-date">2024</p><div><h3>Ximalaya & Luxshare</h3>
            <p>At Ximalaya I built multilingual speech-data pipelines and a blind listening test for text-to-speech models. Earlier at Luxshare, I coordinated failure analysis and quality reporting for Apple Watch production.</p></div></div>
        </Section>

        <Section id="publications" title="Selected papers">
          <div className="publication-list">{publications.map(pub => <ProjectCard key={pub.id} {...pub} />)}</div>
          <aside className="research-next"><h3>My PhD question</h3><p>When one agent has to redo another agent’s work, can that rework teach them to specialize? My Fall 2027 proposal tests this under a fixed capacity budget.</p><a href={slidesHref}>Read the proposal in slides 17–20 ↗</a></aside>
        </Section>

        <Section id="notes" title="From the conference floor">
          <div className="notes-grid">
            <article>
              <a href="#pub-aaai2026"><img className="note-paper" src="/media/mrpd.webp" loading="lazy" alt="The multimodal distillation method from our AAAI poster" /></a>
              <h3>AAAI · 2026</h3>
              <p>I presented our MRPD work as a poster. I also got to give a talk for a friend’s paper at the same conference.</p>
              <a href="https://x.com/eminentgu/status/2027225743659602253">Conference photo ↗</a> · <a href="https://hk.linkedin.com/in/xianggu2003">LinkedIn ↗</a>
            </article>
            <article>
              <a className="ecai-photos" href="https://x.com/eminentgu/status/1848345127003312635">
                <img src="/media/ecai-room.webp" loading="lazy" alt="DMMPT on the conference room screen" />
                <img src="/media/ecai-poster.webp" loading="lazy" alt="The DMMPT poster at ECAI" />
              </a>
              <h3>ECAI · 2024</h3>
              <p>My first-author paper on learning to recognize 3D shapes from four examples per class.</p>
              <a href="https://x.com/eminentgu/status/1848345127003312635">Original photographs ↗</a>
            </article>
          </div>
        </Section>

        <Section id="education" title="Background">
          <div id="about" className="background-copy"><p><strong>The University of Hong Kong</strong><br />MSc in Data Science · September 2025 – March 2027 (expected)</p>
          <p><strong>Nanjing University of Science and Technology</strong><br />BEng in Data Science and Big Data Technology · 2021–2025. I worked with Prof. Shuchao Pang on multimodal learning for point clouds.</p></div>
          <details id="skills"><summary>Engineering tools</summary><p>Go, PostgreSQL and pgvector for persistent workflows. Python and PyTorch for model training and evaluation.</p></details>
          <details id="awards"><summary>Honors and awards</summary><ul>{rewardsData.map(item => <li key={item.id}>{item.name} · {item.level}</li>)}</ul></details>
        </Section>

        <Section id="contact" title="Get in touch">
          <p>I’m looking for PhD and research engineering opportunities in Hong Kong for 2027.</p>
          <div className="contact-strip"><a href="mailto:XiangGu2003@icloud.com">XiangGu2003@icloud.com</a><a href="https://hk.linkedin.com/in/xianggu2003">LinkedIn ↗</a><a href="https://github.com/eminentgu">GitHub ↗</a><a href="https://x.com/eminentgu">@eminentgu ↗</a></div>
        </Section>
      </main>
      
      <Footer name="Xiang Gu" />
    </div>
  );
};

export default App;
