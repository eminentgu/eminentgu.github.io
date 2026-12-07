import React, { useState } from 'react';
import type { NavLink } from '../types';

interface HeaderProps {
  name: string;
  navLinks: NavLink[];
  activeSection: string;
  slidesHref: string;
}

export const Header: React.FC<HeaderProps> = ({ name, navLinks, activeSection, slidesHref }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="portfolio-header">
      <div className="portfolio-shell flex flex-wrap items-center gap-x-4 py-3">
        <a href="#hero" className="portfolio-brand mr-auto whitespace-nowrap">{name}</a>
        <a href="#web3" className="web3-link order-none lg:order-last">Web3 <span aria-hidden="true">↗</span></a>
        <a href={slidesHref} className="nav-slides lg:order-last">
          Slides <span aria-hidden="true">↗</span>
        </a>
        <button
          type="button"
          className="rounded px-2 py-2 text-sm lg:hidden"
          onClick={() => setMenuOpen(open => !open)}
          aria-expanded={menuOpen}
          aria-controls="site-navigation"
        >
          Menu
        </button>
        <nav id="site-navigation" aria-label="Main navigation" className={`${menuOpen ? 'block' : 'hidden'} w-full pt-2 lg:block lg:w-auto lg:pt-0`}>
          <ul className="flex flex-col lg:flex-row lg:gap-1">
            {navLinks.map(({ href, label }) => {
              const current = activeSection === href.slice(1);
              return (
                <li key={href}>
                  <a
                    href={href}
                    aria-current={current ? 'location' : undefined}
                    onClick={() => setMenuOpen(false)}
                    className={`block rounded px-2 py-2 text-sm nav-item ${current ? 'is-current' : ''}`}
                  >
                    {label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
};
