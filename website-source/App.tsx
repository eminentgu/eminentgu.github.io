import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { WorkLibrary } from './components/WorkLibrary';
import { ResearchMap } from './components/ResearchMap';
import { Footer } from './components/Footer';
import { DarkSide } from './components/DarkSide';
import { PaperBackdrop } from './components/PaperBackdrop';
import { useLocale } from './locale';

const navLinks = [
  { href: '#hero', label: 'Profile', zh: '个人简介' },
  { href: '#publications', label: 'Publications', zh: '科研成果' },
  { href: '#experience', label: 'Experience', zh: '工作经历' },
  { href: '#research', label: 'PhD proposal', zh: '博士课题' },
];

// Previously shared bookmarks that now live in the full research showcase.
const showcaseChapters: Record<string, string> = {
  skills: 'research-more',
};

export default function App() {
  const { t, slidePath: slidesHref } = useLocale();
  const [web3, setWeb3] = useState(window.location.hash === '#web3');
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const navigate = () => {
      const id = window.location.hash.slice(1);
      if (Object.prototype.hasOwnProperty.call(showcaseChapters, id)) {
        window.location.replace(slidesHref + '#' + showcaseChapters[id]);
        return;
      }
      setWeb3(id === 'web3');
    };
    navigate();
    window.addEventListener('hashchange', navigate);
    return () => window.removeEventListener('hashchange', navigate);
  }, [slidesHref]);

  useEffect(() => {
    if (web3) {
      window.scrollTo(0, 0);
      return;
    }
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
    const observer = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        }
      },
      { rootMargin: '-12% 0px -30% 0px' }
    );
    navLinks.forEach(({ href }) => {
      const target = document.querySelector(href);
      if (target) observer.observe(target);
    });
    return () => observer.disconnect();
  }, [web3]);

  if (web3) return <DarkSide onBack={() => { window.location.hash = 'hero'; }} />;

  return (
    <div className="portfolio paper-edition" data-theme="light">
      <PaperBackdrop />
      <a className="skip" href="#hero">{t('Skip to profile', '跳到个人介绍')}</a>
      <Header
        name={t('Xiang Gu', '顾翔')}
        navLinks={navLinks.map(link => ({ ...link, label: t(link.label, link.zh) }))}
        activeSection={activeSection}
        slidesHref={slidesHref}
      />
      <main>
        <Hero />
        <WorkLibrary section="publications" />
        <WorkLibrary section="experience" />
        <ResearchMap />
      </main>
      <Footer name={t('Xiang Gu', '顾翔')} />
    </div>
  );
}
