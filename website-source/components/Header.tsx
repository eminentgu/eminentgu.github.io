import { Glass } from 'glisse';
import { useState } from 'react';
import type { NavLink } from '../types';
import { LanguageSwitch, useLocale } from '../locale';

interface HeaderProps { name: string; navLinks: NavLink[]; activeSection: string; slidesHref: string }
export function Header({ name, navLinks, activeSection, slidesHref }: HeaderProps) {
  const { t } = useLocale();
  const [open, setOpen] = useState(false);
  return <header className="portfolio-header"><div className="portfolio-shell site-nav">
      <Glass variant="clear" className="header-glass" aria-hidden="true" />
    <a className="portfolio-brand" href="#hero" onClick={() => setOpen(false)}>{name}</a>
    <nav id="site-navigation" data-open={open} aria-label={t('Main navigation','主导航')}>
      {navLinks.map(({href,label}) => <a key={href} href={href} onClick={() => setOpen(false)}
        aria-current={activeSection === href.slice(1) ? 'location' : undefined}>{label}</a>)}
      <a href={slidesHref}>{t('Slides','作品集')} ↗</a>
    </nav>
    <a className="web-portal" href="#web3" aria-label={t('Web3 investment portfolio','Web3 投资作品集')}>
      <span>Web3</span><span className="portal-arrow" aria-hidden="true">↗</span>
    </a>
    <LanguageSwitch /><button type="button" className="menu-toggle" aria-expanded={open} aria-controls="site-navigation"
      onClick={() => setOpen(!open)}>{open ? t('Close','收起') : t('Menu','菜单')}</button>
  </div></header>;
}
