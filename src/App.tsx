import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CommandPalette } from './components/CommandPalette';
import { HomePage } from './pages/HomePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { SecurityResearchPage } from './pages/SecurityResearchPage';
import { AutonomousSystemsPage } from './pages/AutonomousSystemsPage';
import { EmbeddedSystemsPage } from './pages/EmbeddedSystemsPage';
import { BlogPage } from './pages/BlogPage';
import { ArticlePage } from './pages/ArticlePage';
import { JournalPage } from './pages/JournalPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PROJECTS } from './content/projects';
import { ARTICLES } from './content/articles';

const PAGE_TITLES: Record<string, string> = {
  '/': 'HORUS405 — Security Research, Low-Level Systems & Autonomous Engineering',
  '/projects': 'Projects Portfolio & System Architectures | HORUS405',
  '/security': 'Security Research & Binary Analysis Laboratory | HORUS405',
  '/embedded': 'Embedded Systems, STM32/ESP32 & Custom Hardware PCBs | HORUS405',
  '/autonomous': 'Autonomous Systems & Drone Engineering (Alex Eagles Context) | HORUS405',
  '/blog': 'Technical Blog & Research Publication | HORUS405',
  '/journal': 'Research Log & Chronological Engineering Journal | HORUS405',
  '/about': 'About HORUS405 (Ahmed Khaled) & Technical Toolbox | HORUS405',
  '/contact': 'Contact & Verified Professional Links | HORUS405',
};

export const App: React.FC = () => {
  const location = useLocation();
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  // Scroll to top & update SEO document title + canonical link on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });

    let title = PAGE_TITLES[location.pathname];
    if (!title) {
      if (location.pathname.startsWith('/projects/')) {
        const slug = location.pathname.replace('/projects/', '');
        const prj = PROJECTS.find((p) => p.slug === slug);
        title = prj
          ? `${prj.title} [${prj.status}] | HORUS405 Portfolio`
          : 'Project Specification | HORUS405';
      } else if (location.pathname.startsWith('/blog/')) {
        const slug = location.pathname.replace('/blog/', '');
        const art = ARTICLES.find((a) => a.slug === slug);
        title = art ? `${art.title} | HORUS405 Research` : 'Research Article | HORUS405';
      } else {
        title = '404 — Segment Not Mapped | HORUS405';
      }
    }
    document.title = title;

    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl) {
      canonicalEl.setAttribute(
        'href',
        `https://horus405.github.io${location.pathname === '/' ? '/' : location.pathname}`
      );
    }
  }, [location.pathname]);

  // Sync dark/light class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') {
      root.classList.remove('dark');
      root.classList.add('light');
    } else {
      root.classList.remove('light');
      root.classList.add('dark');
    }
  }, [theme]);

  // Global Ctrl+K / Cmd+K shortcut to open Command Palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-bg-primary text-text-primary selection:bg-phosphor selection:text-[#0B0D0C]">
      {/* Skip to Main Content Link for Keyboard Accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-phosphor focus:text-[#0B0D0C] focus:font-mono focus:text-xs focus:font-bold"
      >
        Skip to main content
      </a>

      <Navbar
        onOpenCommandPalette={() => setCommandPaletteOpen(true)}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
      />

      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
      />

      <main id="main-content" className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/:slug" element={<ProjectDetailPage />} />
          <Route path="/security" element={<SecurityResearchPage />} />
          <Route path="/embedded" element={<EmbeddedSystemsPage />} />
          <Route path="/autonomous" element={<AutonomousSystemsPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<ArticlePage />} />
          <Route path="/journal" element={<JournalPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
};

export default App;
