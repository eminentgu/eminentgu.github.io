import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ResearchMap } from './components/ResearchMap';
import { Footer } from './components/Footer';
import { DarkSide } from './components/DarkSide';
import { slidesHref } from './slides';

const navLinks = [
  { href: '#hero', label: 'Profile' },
  { href: '#research', label: 'Research' },
  { href: '#contact', label: 'Contact' },
];

// Previously shared bookmarks that now live in the full research showcase.
const showcaseChapters: Record<string, string> = {
  handoff: 'proposal', transfer: 'proposal', skills: 'research-more',
  'pub-aaai2026': 'paper-mrpd', pub1: 'paper-dmmpt', pub2: 'research-more',
  'pub-iccv2025': 'research-more', 'pub-quest': 'research-more', 'pub-dream': 'research-more',
};

export default function App() {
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
  }, []);

  useEffect(() => {
    if (web3) {
      window.scrollTo(0, 0);
      return;
    }
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) setActiveSection(entry.target.id);
      }
    }, { rootMargin: '-10% 0px -25% 0px' });
    navLinks.forEach(({ href }) => {
      const target = document.querySelector(href);
      if (target) observer.observe(target);
    });
    return () => observer.disconnect();
  }, [web3]);

  if (web3) return <DarkSide onBack={() => { window.location.hash = 'hero'; }} />;

  return (
    <div className="portfolio">
      <a className="skip" href="#hero">Skip to profile</a>
      <Header name="Xiang Gu" navLinks={navLinks} activeSection={activeSection} slidesHref={slidesHref} />
      <main>
        <Hero />
        <ResearchMap />
      </main>
      <Footer name="Xiang Gu" />
    </div>
  );
}
