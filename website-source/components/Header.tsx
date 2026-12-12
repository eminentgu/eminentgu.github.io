import { usePhoneBackdrop } from './usePhoneBackdrop';
import { GlassSurface } from './GlassSurface';
import { useState } from 'react';
import type { NavLink } from '../types';
import { LanguageSwitch, useLocale } from '../locale';

interface HeaderProps {
  name: string;
  navLinks: NavLink[];
  activeSection: string;
  slidesHref: string;
}

export function Header({ name, navLinks, activeSection, slidesHref }: HeaderProps) {
  const { t } = useLocale();
  const bar = usePhoneBackdrop();
  const [open, setOpen] = useState(false);

  return (
    <header ref={bar} className="portfolio-header" data-menu-open={open}>
      <div className="wrap site-nav glass-surface">
        <GlassSurface clear />
        <a className="portfolio-brand" href="#hero" onClick={() => setOpen(false)}>
          {name}
        </a>

        <nav id="site-navigation" data-open={open} aria-label={t('Main navigation', '主导航')}>
          {navLinks.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              aria-current={activeSection === href.slice(1) ? 'location' : undefined}
            >
              {label}
            </a>
          ))}
          <a href={slidesHref} onClick={() => setOpen(false)}>
            {t('Slides', '作品集')} ↗
          </a>
        </nav>

        <div className="nav-utilities">
          <a className="btn btn-secondary btn-nav" href="#web3" aria-label={t('Web3 investment portfolio', 'Web3 投资作品集')}>
            <span>Web3</span>
            <span aria-hidden="true">↗</span>
          </a>
          <LanguageSwitch />
          <button
            type="button"
            className="btn btn-secondary menu-toggle"
            aria-expanded={open}
            aria-controls="site-navigation"
            aria-label={open ? t('Close menu', '收起菜单') : t('Open menu', '打开菜单')}
            onClick={() => setOpen(!open)}
          >
            <svg viewBox="0 0 18 18" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
              {open ? (
                <path d="M4.5 4.5l9 9M13.5 4.5l-9 9" />
              ) : (
                <path d="M2.75 5.25h12.5M2.75 9h12.5M2.75 12.75h12.5" />
              )}
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
