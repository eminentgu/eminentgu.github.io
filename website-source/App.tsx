
import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { HandoffStudy } from './components/HandoffStudy';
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
    { href: '#experience', label: 'Origin' },
    { href: '#handoff', label: 'Experiment' },
    { href: '#transfer', label: 'Transfer' },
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

        <section className="origin-spread" id="experience" aria-labelledby="origin-title">
          <div className="origin-margin"><p className="ink-label">The observation</p><p>Amber Group<br />Hong Kong · 2026</p></div>
          <div className="origin-text"><h2 id="origin-title">The work after<br /><em>“done.”</em></h2>
            <p>I built the Go workflow layer for NEX at Amber. It records task ownership, dependencies and artifact versions, so another agent can pick up an interrupted job.</p>
            <p>That record made a small failure visible. A query could pass its own checks and still leave the next worker fixing a date boundary. Meanwhile, colleagues who started with the same Buddy template were hand-curating quite different skills. What if the agent could decide which repairs were worth remembering?</p>
          </div>
        </section>

        <HandoffStudy />

        <Section id="transfer" title="Take the partner away.">
          <p className="chapter-lead">A pair can get better together by learning a private convention. To call it expertise, I want to know what each worker can carry into its next assignment.</p>
          <dl className="transfer-tests">
            <div><dt>Change the partner</dt><dd>Clear the shared history. Test the worker alone and with a stranger. If the gain disappears, it depended on the original pair.</dd></div>
            <div><dt>Exchange the skills</dt><dd>Give each worker the other’s learned procedures. If both perform just as well, there is little evidence that different specialties emerged.</dd></div>
            <div><dt>Merge the libraries</dt><dd>Return every procedure to a common pool. Match total storage, active context and compute. Does keeping some skills separate still reduce rework on unseen tasks?</dd></div>
          </dl>
          <p className="measure-line">I plan to track task success, how much the recipient must revise, what old skills survive and the tokens each update costs.</p>
        </Section>

        <section className="trajectory" aria-labelledby="trajectory-title">
          <p className="ink-label">Research plan</p><h2 id="trajectory-title">From one repair<br />to a lasting skill.</h2>
          <div className="trajectory-list">
            <article><span>Year one</span><h3>Learn what to keep.</h3><p>Start with software and audit handoffs. Keep common protocols shared. Split a bounded skill store only when a rule helps one family of tasks and harms another. At NOVOAI, building a separate auditor for medical policy clauses taught me why a recipient’s edit needs an independent check.</p></article>
            <article><span>Year two</span><h3>Learn how to revise.</h3><p>Once a skill transfers, test whether the worker can improve the rule it uses to update, merge or retire skills. My DMMPT and MRPD work suggests a compact representation to try next: learned prompts on a frozen model.</p></article>
            <article><span>Year three</span><h3>Move into 3D.</h3><p>Give identically configured robots a placement handoff. Can a correction about clearance or orientation help a new partner act successfully in a different layout?</p></article>
          </div>
          <a href={slidesHref}>Research portfolio · proposal on slides 17–20 ↗</a>
        </section>

        <Section id="publications" title="Earlier work behind the proposal">
          <p className="chapter-lead">DREAM gave me a way to follow the consequences of one action across environments. My 3D work asks a related question about representation: how much useful knowledge can a small set of prompts carry?</p>
          <div className="publication-list">{publications.map(pub => <ProjectCard key={pub.id} {...pub} />)}</div>
        </Section>

        <Section id="notes" title="From the conference floor">
          <div className="notes-grid">
            <article>
              <a href="https://x.com/eminentgu/status/2027225743659602253"><img src="/media/aaai-2026.webp" loading="lazy" alt="At AAAI 2026, in front of the conference sign" /></a>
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
          <details><summary>Earlier engineering work</summary><p>At Ximalaya I built speech-data pipelines and a blind listening test for multilingual text-to-speech models. At Luxshare I coordinated failure analysis and quality reporting for Apple Watch production.</p></details>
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
