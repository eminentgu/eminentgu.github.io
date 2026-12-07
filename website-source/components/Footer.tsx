
import React from 'react';

interface FooterProps {
  name: string;
}

export const Footer: React.FC<FooterProps> = ({ name }) => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="portfolio-footer portfolio-shell">
      <p className="text-sm text-slate-500">
        &copy; {currentYear} {name}. All rights reserved.
      </p>
    </footer>
  );
};
