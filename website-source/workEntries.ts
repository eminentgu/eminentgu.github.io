import { papers } from './papers';
import { slidesHref } from './slides';

export interface WorkEntry {
  id: string;
  title: string;
  meta: string;
  role: string;
  thumbnail?: string;
  image?: string;
  cardImage?: string;
  alt?: string;
  fields: [string, string][];
  links: [string, string][];
}

export const academic: WorkEntry[] = papers.map(p => ({
  id: p.id, title: p.title, meta: p.venue, role: p.role,
  image: p.figure ? '/slides/phd-portfolio-assets/fig_' + p.figure + '.png' : undefined,
  cardImage: p.figure ? '/media/paper-cards/fig_' + p.figure + '.webp' : undefined,
  alt: p.figureAlt,
  fields: [['Method', p.method], ['Finding', p.result], ['My contribution', p.contribution]],
  links: [...(p.paper ? [['Read paper', p.paper] as [string,string]] : []),
    ...(p.code ? [['Code', p.code] as [string,string]] : [])],
}));

export const experience: WorkEntry[] = [
  {
    id: 'work-amber', thumbnail: '/media/ambr-logo.svg', title: 'AMBR · MIA & NEX', meta: 'Apr 2026 – present', role: 'AI Research Intern',
    fields: [
      ['MIA · Agents for enterprise', 'MIA is AMBR’s enterprise AI agent service for growth, management and security.'],
      ['NEX · Goal management', 'NEX turns goals into plans and task cards. Teams can track owners, deadlines, progress and handoffs in a shared workspace.'],
      ['Research link', 'This work informs my research on how agents can learn from feedback at handoffs and how teams can verify a delivery.'],
    ], links: [['MIA for Enterprise', 'https://www.ambr.io/agents/enterprise'], ['NEX overview', 'https://mia.ambr.io/management/nex']],
  },
  {
    id: 'work-novoai', thumbnail: '/slides/phd-portfolio-assets/novoai_logo.png', title: 'NOVOAI · Policy verification', meta: 'Oct 2025 – Apr 2026', role: 'LLM Full-Stack Intern',
    fields: [
      ['System', 'A clerk extracts findings from Hong Kong medical policies that can exceed 100 pages. An independent auditor checks each finding against the original clause.'],
      ['My contribution', 'I implemented the two-agent verification workflow, separating evidence retrieval, finding generation and clause-level review.'],
      ['Research link', 'At NOVOAI, a separate auditor checked the evidence. This informs my research on how to independently verify a proposed handoff repair.'],
    ], links: [['View the verification workflow', slidesHref + '#sys-novoai']],
  },
  {
    id: 'work-ximalaya', thumbnail: '/slides/phd-portfolio-assets/ximalaya_logo.png', title: 'Ximalaya · Speech data & evaluation', meta: 'Aug – Nov 2024', role: 'AI Data Development Intern',
    fields: [
      ['Data', 'Multilingual speech synthesis needed aligned audio and transcripts, consistent speakers and comparable listening tests.'],
      ['My contribution', 'I worked on speech data quality and built MOS_Test, a blind listening platform for comparing synthesized voices.'],
    ], links: [['MOS_Test on GitHub', 'https://github.com/eminentgu/MOS_Test']],
  },
  {
    id: 'work-luxshare', thumbnail: '/slides/phd-portfolio-assets/luxshare_logo.png', title: 'Luxshare · Wearable-device quality', meta: 'May – Jun 2024', role: 'Project Management Intern',
    fields: [
      ['Work', 'Coordinated smartwatch failure analysis and followed hardware and sensor findings through testing and sign-off.'],
      ['Research link', 'Checking a result on the actual device made the costs of a missed failure and an extra test explicit.'],
    ], links: [['Portfolio', slidesHref + '#sys-other']],
  },
  {
    id: 'work-whispercare', title: 'WhisperCare · Assistive speech', meta: 'Team project', role: 'Technical lead · Four-person team',
    fields: [
      ['Application', 'A reminiscence dialogue prototype for older speakers combines speech recognition with retrieval of personal memories.'],
      ['My contribution', 'I led the four-person team’s architecture and modeling work, pairing Whisper-large-v3 adaptation for dysfluent and dialect speech with episodic retrieval.'],
    ], links: [['Portfolio', slidesHref + '#sys-other']],
  },
  {
    id: 'work-skyrail', title: 'Skyrail · Human–agent handoff', meta: 'Open source', role: 'Developer',
    image: '/media/skyrail-workspace.webp', alt: 'Skyrail showing a Codex conversation and the Mac window under control.',
    fields: [
      ['Application', 'Skyrail runs Codex on a Mac and streams the workspace to a phone or desktop browser. A person can watch the application, take over and return control to the agent.'],
      ['My contribution', 'I developed the local-first workspace around the Codex runtime, including live app views and the interface for human takeover.'],
    ], links: [['Source code', 'https://github.com/eminentgu/skyrail']],
  },
];
