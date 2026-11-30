import { useState, useEffect } from 'react';
import { getActiveSection } from '../../../lib/navigation';
import type { NavItem } from '../../../types/navigation';
import { ThemeToggle } from '../ThemeToggle';
import { MenuIcon } from '../../ui/icons';
import { RESUME_PATH } from '@/content';

const NAV_ITEMS: NavItem[] = [
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' }
];

export const Navigation = () => {
  const [activeSection, setActiveSection] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sectionIds = NAV_ITEMS.map(item => item.href.slice(1));
      setActiveSection(getActiveSection(sectionIds));
    };

    window.addEventListener('scroll', handleScroll);
    // Call once to set initial active section
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav
      aria-label="Main"
      className="sticky top-0 z-50 border-b border-gray-200/70 bg-white/80 backdrop-blur dark:border-gray-800/70 dark:bg-gray-950/80"
    >
      <div className="relative mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <a href="#" onClick={handleLogoClick} className="font-semibold tracking-tight">
          Will Chen
        </a>

        <div className="flex items-center gap-2 sm:gap-6">
          {/* One list of links: a dropdown under the bar on phones, inline from sm up. */}
          <div
            id="nav-links"
            onClick={() => setMenuOpen(false)}
            className={`${
              menuOpen ? 'flex' : 'hidden'
            } absolute inset-x-0 top-16 flex-col gap-1 border-b border-gray-200 bg-white px-6 py-3 dark:border-gray-800 dark:bg-gray-950 sm:static sm:flex sm:flex-row sm:gap-6 sm:border-0 sm:bg-transparent sm:p-0 dark:sm:bg-transparent`}
          >
            {NAV_ITEMS.map(item => {
              const isActive = activeSection === item.href.slice(1);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'true' : undefined}
                  className={`py-2 text-sm font-medium transition-colors sm:py-1 ${
                    isActive
                      ? 'text-gray-900 dark:text-white'
                      : 'text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>

          <a
            href={RESUME_PATH}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary !px-3 !py-1.5"
          >
            Resume
          </a>
          <ThemeToggle />
          <button
            type="button"
            aria-label="Menu"
            aria-expanded={menuOpen}
            aria-controls="nav-links"
            onClick={() => setMenuOpen(open => !open)}
            className="btn btn-secondary !p-2 sm:hidden"
          >
            <MenuIcon />
          </button>
        </div>
      </div>
    </nav>
  );
};
