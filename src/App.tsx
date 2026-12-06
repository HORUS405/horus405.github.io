import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation, useParams } from 'react-router-dom';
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
import { LEGACY_POST_REDIRECTS } from './utils/articles';

const PAGE_META: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'HORUS405 — Ahmed Khaled · Security Research & Low-Level Systems',
    description:
      'Engineering student exploring software security and low-level systems through binary exploitation, reverse engineering, systems programming, and embedded hardware.',
  },
  '/projects': {
    title: 'Selected Work & Engineering Projects | HORUS405',
    description:
      'Verified software systems, security tooling, embedded experiments, and planned autonomous system architectures by Ahmed Khaled (HORUS405).',
  },
  '/security': {
    title: 'Security Research & Binary Analysis | HORUS405',
    description:
      'Independent research in binary exploitation, reverse engineering, Linux internals, application security, and Android IPC analysis.',
  },
  '/embedded': {
    title: 'Embedded Systems & Hardware Engineering | HORUS405',
    description:
      'Microcontroller firmware, STM32/ESP32 experimentation, and hardware engineering notes by Ahmed Khaled (HORUS405).',
  },
  '/autonomous': {
    title: 'Autonomous Systems & UAV Engineering | HORUS405',
    description:
      'UAV telemetry framing, SITL simulation studies, and autonomous systems engineering work.',
  },
  '/blog': {
    title: 'Technical Writing & Research Articles | HORUS405',
    description:
      'Security write-ups, reverse engineering analyses, CTF walkthroughs, and systems engineering articles.',
  },
  '/journal': {
    title: 'Research Journal & Lab Notes | HORUS405',
    description:
      'Chronological engineering notes and laboratory observations across binary analysis, Linux internals, and embedded systems.',
  },
  '/about': {
    title: 'About Ahmed Khaled (HORUS405)',
    description:
      'Academic background at Alexandria University, technical focus, engineering philosophy, and evidence-backed skills.',
  },
  '/contact': {
    title: 'Contact & Verified Links | HORUS405',
    description:
      'Verified GitHub, security research profiles, and direct email contact for Ahmed Khaled (HORUS405).',
  },
};

const LegacyPostRedirect: React.FC = () => {
  const params = useParams();
  const raw = (params['*'] || '').replace(/\/+$/, '').toLowerCase();
  const target = LEGACY_POST_REDIRECTS[raw] || '/blog';
  return <Navigate to={target} replace />;
};

function updateMetaTag(selector: string, content: string) {
  const el = document.querySelector(selector);
  if (el) el.setAttribute('content', content);
}

export const App: React.FC = () => {
  const location = useLocation();
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });

    let meta = PAGE_META[location.pathname];
    if (!meta) {
      if (location.pathname.startsWith('/projects/')) {
        const slug = location.pathname.replace('/projects/', '');
        const prj = PROJECTS.find((p) => p.slug === slug);
        meta = prj
          ? { title: `${prj.title} | HORUS405`, description: prj.summary }
          : { title: 'Project Not Found | HORUS405', description: 'HORUS405 engineering portfolio.' };
      } else if (location.pathname.startsWith('/blog/')) {
        const slug = location.pathname.replace('/blog/', '');
        const art = ARTICLES.find((a) => a.slug === slug);
        meta = art
          ? { title: `${art.title} | HORUS405`, description: art.description }
          : { title: 'Article Not Found | HORUS405', description: 'HORUS405 technical writing.' };
      } else {
        meta = { title: '404 — Page Not Found | HORUS405', description: 'HORUS405 technical research dossier.' };
      }
    }

    const canonicalUrl = `https://horus405.github.io${location.pathname === '/' ? '/' : location.pathname}`;
    document.title = meta.title;
    updateMetaTag('meta[name="description"]', meta.description);
    updateMetaTag('meta[property="og:title"]', meta.title);
    updateMetaTag('meta[property="og:description"]', meta.description);
    updateMetaTag('meta[property="og:url"]', canonicalUrl);
    updateMetaTag('meta[name="twitter:title"]', meta.title);
    updateMetaTag('meta[name="twitter:description"]', meta.description);

    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl) {
      canonicalEl.setAttribute('href', canonicalUrl);
    }
  }, [location.pathname]);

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
          <Route path="/work" element={<Navigate to="/projects" replace />} />
          <Route path="/security" element={<SecurityResearchPage />} />
          <Route path="/research" element={<Navigate to="/security" replace />} />
          <Route path="/embedded" element={<EmbeddedSystemsPage />} />
          <Route path="/autonomous" element={<AutonomousSystemsPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<ArticlePage />} />
          <Route path="/writing" element={<Navigate to="/blog" replace />} />
          <Route path="/posts/*" element={<LegacyPostRedirect />} />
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
