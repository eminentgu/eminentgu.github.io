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
    <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-900">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 px-4 py-3 sm:px-6 lg:px-12">
        <a href="#hero" className="mr-auto whitespace-nowrap text-lg font-semibold">{name}</a>
        <a href={slidesHref} className="rounded border border-sky-400/60 px-3 py-2 text-sm font-semibold text-sky-200 hover:bg-sky-950 lg:order-last">
          Slides <span aria-hidden="true">↗</span>
        </a>
        <button
          type="button"
          className="rounded px-2 py-2 text-sm text-slate-300 hover:text-white lg:hidden"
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
                    className={`block rounded px-2 py-2 text-sm hover:bg-slate-800 hover:text-sky-200 ${current ? 'text-sky-300' : 'text-slate-300'}`}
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
