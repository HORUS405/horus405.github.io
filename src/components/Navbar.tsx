import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, Sun, Moon, Menu, X, Github } from 'lucide-react';
import { HorusEmblem } from './HorusEmblem';
import { SITE_CONFIG } from '../content/siteConfig';

interface NavbarProps {
  onOpenCommandPalette: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

const PRIMARY_NAV = [
  { label: 'Home', path: '/', matchPrefixes: ['/'] },
  { label: 'Work', path: '/projects', matchPrefixes: ['/projects', '/embedded', '/autonomous', '/work'] },
  { label: 'Research', path: '/security', matchPrefixes: ['/security', '/research'] },
  { label: 'Writing', path: '/blog', matchPrefixes: ['/blog', '/journal', '/writing'] },
  { label: 'About', path: '/about', matchPrefixes: ['/about'] },
  { label: 'Contact', path: '/contact', matchPrefixes: ['/contact'] },
];

const SECONDARY_SECTIONS = [
  {
    group: 'Work',
    links: [
      { label: 'Software Projects', path: '/projects' },
      { label: 'Embedded Hardware', path: '/embedded' },
      { label: 'Autonomous Systems', path: '/autonomous' },
    ],
  },
  {
    group: 'Writing',
    links: [
      { label: 'Technical Articles & Write-ups', path: '/blog' },
      { label: 'Research Journal', path: '/journal' },
    ],
  },
];

export const Navbar: React.FC<NavbarProps> = ({
  onOpenCommandPalette,
  theme,
  onToggleTheme,
}) => {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const isAmberPage =
    location.pathname.startsWith('/autonomous') || location.pathname.startsWith('/embedded');

  const isNavActive = (prefixes: string[]) => {
    if (prefixes.length === 1 && prefixes[0] === '/') {
      return location.pathname === '/';
    }
    return prefixes.some(
      (p) => location.pathname === p || location.pathname.startsWith(`${p}/`)
    );
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-bg-primary/95 backdrop-blur-sm border-b border-border-subtle">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Wordmark */}
        <Link
          to="/"
          className="group flex items-center gap-2.5 focus:outline-none shrink-0"
          aria-label="HORUS405 Home"
        >
          <HorusEmblem size={28} variant={isAmberPage ? 'amber' : 'dual'} />
          <div className="flex items-baseline gap-1.5">
            <span className="font-display font-bold text-base sm:text-lg tracking-tight text-text-primary">
              HORUS405
            </span>
            <span className="hidden sm:inline font-mono text-[11px] text-text-muted">
              / dossier
            </span>
          </div>
        </Link>

        {/* Primary Desktop Navigation (6 items) */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-1">
          {PRIMARY_NAV.map((item) => {
            const active = isNavActive(item.matchPrefixes);
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`px-3 py-1.5 text-sm font-medium rounded-sm transition-colors ${
                  active
                    ? isAmberPage && item.label === 'Work'
                      ? 'text-amber bg-amber-surface'
                      : 'text-phosphor bg-phosphor-surface'
                    : 'text-text-secondary hover:text-text-primary hover:bg-bg-secondary'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Utility Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            className="flex items-center gap-2 px-2.5 py-1.5 text-xs font-mono text-text-secondary bg-bg-secondary hover:text-text-primary border border-border-subtle hover:border-border-strong rounded-sm transition-colors"
            aria-label="Search site (Ctrl+K)"
            title="Search (Ctrl+K)"
          >
            <Search className="w-3.5 h-3.5 text-phosphor" />
            <span className="hidden lg:inline">Search</span>
            <kbd className="hidden lg:inline-block px-1 py-0.5 text-[10px] bg-bg-primary border border-border-subtle rounded-sm text-text-muted">
              ⌘K
            </kbd>
          </button>

          <a
            href={SITE_CONFIG.verifiedLinks.github.url}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 text-text-secondary hover:text-text-primary bg-bg-secondary border border-border-subtle hover:border-border-strong rounded-sm transition-colors"
            aria-label="GitHub (@HORUS405)"
            title="GitHub: @HORUS405"
          >
            <Github className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={onToggleTheme}
            className="p-2 text-text-secondary hover:text-text-primary bg-bg-secondary border border-border-subtle hover:border-border-strong rounded-sm transition-colors"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} mode`}
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-amber" />
            ) : (
              <Moon className="w-4 h-4 text-phosphor" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 text-text-secondary hover:text-text-primary bg-bg-secondary border border-border-subtle rounded-sm"
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-b border-border-subtle bg-bg-secondary px-4 pt-3 pb-5 space-y-4">
          <nav aria-label="Mobile Primary Navigation" className="grid grid-cols-2 gap-1.5">
            {PRIMARY_NAV.map((item) => {
              const active = isNavActive(item.matchPrefixes);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`px-3 py-2 text-sm font-medium border rounded-sm transition-colors ${
                    active
                      ? 'border-phosphor/40 bg-phosphor-surface text-phosphor'
                      : 'border-border-subtle bg-bg-primary text-text-secondary hover:text-text-primary'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="pt-3 border-t border-border-subtle grid grid-cols-2 gap-4 text-xs">
            {SECONDARY_SECTIONS.map((sec) => (
              <div key={sec.group} className="space-y-1.5">
                <span className="font-mono uppercase tracking-wider text-[10px] text-text-muted block">
                  {sec.group}
                </span>
                <ul className="space-y-1">
                  {sec.links.map((l) => (
                    <li key={l.path}>
                      <Link
                        to={l.path}
                        className="text-text-secondary hover:text-phosphor transition-colors block py-0.5"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
