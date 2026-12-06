import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Search,
  Sun,
  Moon,
  Menu,
  X,
  Github,
  Terminal,
  Cpu,
  Compass,
  BookOpen,
  FolderGit2,
  User,
  Mail,
  FileCode2,
} from 'lucide-react';
import { HorusEmblem } from './HorusEmblem';
import { SITE_CONFIG } from '../content/siteConfig';

interface NavbarProps {
  onOpenCommandPalette: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

const NAV_ITEMS = [
  { label: 'Home', path: '/', code: '00' },
  { label: 'Projects', path: '/projects', code: '01' },
  { label: 'Security Research', path: '/security', code: '02', accent: 'green' as const },
  { label: 'Embedded & Hardware', path: '/embedded', code: '03', accent: 'amber' as const },
  { label: 'Autonomous Systems', path: '/autonomous', code: '04', accent: 'amber' as const },
  { label: 'Blog', path: '/blog', code: '05' },
  { label: 'Journal', path: '/journal', code: '06' },
  { label: 'About', path: '/about', code: '07' },
  { label: 'Contact', path: '/contact', code: '08' },
];

export const Navbar: React.FC<NavbarProps> = ({
  onOpenCommandPalette,
  theme,
  onToggleTheme,
}) => {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const isAmberPage =
    location.pathname.startsWith('/autonomous') || location.pathname.startsWith('/embedded');

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname === path || location.pathname.startsWith(`${path}/`);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-bg-primary/90 backdrop-blur-md border-b border-border-subtle">
      {/* Top Micro Telemetry Bar */}
      <div className="hidden md:flex items-center justify-between px-6 py-1 bg-bg-secondary border-b border-border-subtle text-[11px] font-mono text-text-secondary">
        <div className="flex items-center gap-4">
          <span className="inline-flex items-center gap-1.5 text-text-primary">
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                isAmberPage ? 'bg-amber' : 'bg-phosphor'
              }`}
            />
            SYS.ID // {SITE_CONFIG.identity.handle}
          </span>
          <span className="text-border-strong">|</span>
          <span>ALEXANDRIA UNIVERSITY · FACULTY OF ENGINEERING</span>
          <span className="text-border-strong hidden lg:inline">|</span>
          <span className="hidden lg:inline text-text-muted">
            DISCIPLINES: [SEC_RESEARCH] · [LOW_LEVEL_SYS] · [AUTONOMOUS_UAV]
          </span>
        </div>
        <div className="flex items-center gap-4">
          <Link
            to="/journal"
            className="hover:text-phosphor transition-colors flex items-center gap-1"
          >
            <FileCode2 className="w-3 h-3" />
            <span>LAB_JOURNAL</span>
          </Link>
          <span className="text-border-strong">|</span>
          <a
            href="/feed.xml"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-phosphor transition-colors"
          >
            RSS.XML
          </a>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        {/* Custom HORUS405 Wordmark */}
        <Link
          to="/"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="HORUS405 Home"
        >
          <HorusEmblem
            size={34}
            variant={isAmberPage ? 'amber' : 'dual'}
            className="transition-transform duration-200 group-hover:scale-105"
          />
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="font-display font-bold text-lg tracking-tight text-text-primary">
                HORUS
              </span>
              <span
                className={`font-mono font-bold text-xs px-1.5 py-0.5 rounded-sm border ${
                  isAmberPage
                    ? 'border-amber/40 bg-amber-surface text-amber'
                    : 'border-phosphor/40 bg-phosphor-surface text-phosphor'
                }`}
              >
                405
              </span>
            </div>
            <span className="font-mono text-[10px] tracking-widest uppercase text-text-muted">
              SEC · SYS · UAV LAB
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center gap-1"
        >
          {NAV_ITEMS.filter((item) => item.path !== '/journal').map((item) => {
            const active = isActive(item.path);
            const useAmber = item.accent === 'amber';
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`relative px-3 py-2 text-xs font-mono tracking-wide transition-colors rounded-sm ${
                  active
                    ? useAmber
                      ? 'text-amber bg-amber-surface font-semibold'
                      : 'text-phosphor bg-phosphor-surface font-semibold'
                    : 'text-text-secondary hover:text-text-primary hover:bg-bg-secondary'
                }`}
              >
                {item.label}
                {active && (
                  <span
                    className={`absolute bottom-0 left-2 right-2 h-0.5 ${
                      useAmber ? 'bg-amber' : 'bg-phosphor'
                    }`}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Action Controls: Command Palette, GitHub, Theme Toggle, Mobile Menu */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            className="flex items-center gap-2 px-2.5 py-1.5 text-xs font-mono text-text-secondary bg-bg-secondary hover:text-text-primary border border-border-subtle hover:border-border-strong rounded-sm transition-colors"
            aria-label="Open command palette and quick search"
            title="Command Palette (Ctrl+K)"
          >
            <Search className="w-3.5 h-3.5 text-phosphor" />
            <span className="hidden sm:inline">Search / Jump</span>
            <kbd className="hidden md:inline-block px-1.5 py-0.5 text-[10px] bg-bg-primary border border-border-subtle rounded-sm text-text-muted">
              Ctrl+K
            </kbd>
          </button>

          <a
            href={SITE_CONFIG.verifiedLinks.github.url}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 text-text-secondary hover:text-text-primary bg-bg-secondary border border-border-subtle hover:border-border-strong rounded-sm transition-colors"
            aria-label="Verified GitHub Profile (@HORUS405)"
            title="GitHub: @HORUS405"
          >
            <Github className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={onToggleTheme}
            className="p-2 text-text-secondary hover:text-text-primary bg-bg-secondary border border-border-subtle hover:border-border-strong rounded-sm transition-colors"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            title={`Switch to ${theme === 'dark' ? 'Light (Blueprint)' : 'Dark (Laboratory)'} mode`}
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-amber" />
            ) : (
              <Moon className="w-4 h-4 text-phosphor" />
            )}
          </button>

          {/* Mobile / Tablet Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="xl:hidden p-2 text-text-secondary hover:text-text-primary bg-bg-secondary border border-border-subtle rounded-sm"
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-b border-border-subtle bg-bg-secondary px-4 pt-3 pb-6 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.path);
              const useAmber = item.accent === 'amber';
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center justify-between px-3 py-2.5 text-xs font-mono border rounded-sm transition-colors ${
                    active
                      ? useAmber
                        ? 'border-amber/50 bg-amber-surface text-amber font-semibold'
                        : 'border-phosphor/50 bg-phosphor-surface text-phosphor font-semibold'
                      : 'border-border-subtle bg-bg-primary text-text-secondary hover:text-text-primary'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className="text-text-muted">{item.code} //</span>
                    <span>{item.label}</span>
                  </span>
                  {active && (
                    <span
                      className={`w-2 h-2 rounded-full ${
                        useAmber ? 'bg-amber' : 'bg-phosphor'
                      }`}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          <div className="pt-2 border-t border-border-subtle flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-text-muted">
            <span>HORUS405 // AHMED KHALED</span>
            <div className="flex items-center gap-4">
              <a
                href={SITE_CONFIG.verifiedLinks.github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-phosphor hover:underline"
              >
                GitHub ↗
              </a>
              <a
                href={SITE_CONFIG.verifiedLinks.legacyBlog.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-secondary hover:underline"
              >
                horus405.github.io ↗
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
