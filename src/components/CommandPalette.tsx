import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  X,
  ArrowRight,
  FolderGit2,
  BookOpen,
  Shield,
  Compass,
  Cpu,
  FileCode2,
} from 'lucide-react';
import { PROJECTS } from '../content/projects';
import { ARTICLES } from '../content/articles';
import { SECURITY_TOPICS } from '../content/securityTopics';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

interface PaletteItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'Navigation' | 'Project' | 'Research Article' | 'Security Topic';
  path: string;
  accent: 'green' | 'amber';
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const allItems: PaletteItem[] = useMemo(() => {
    const navItems: PaletteItem[] = [
      {
        id: 'nav-home',
        title: 'Home — HORUS405 Workstation',
        subtitle: 'Overview, Three Technical Pillars, Featured Work & Latest Research',
        category: 'Navigation',
        path: '/',
        accent: 'green',
      },
      {
        id: 'nav-projects',
        title: 'Projects Portfolio & Architecture Showcase',
        subtitle: 'Filter by Security, Systems, Embedded, Hardware, and Autonomous Drones',
        category: 'Navigation',
        path: '/projects',
        accent: 'green',
      },
      {
        id: 'nav-security',
        title: 'Security Research Laboratory',
        subtitle: 'Binary Exploitation, Reverse Engineering, Web/API, Android & Linux Security',
        category: 'Navigation',
        path: '/security',
        accent: 'green',
      },
      {
        id: 'nav-embedded',
        title: 'Embedded Systems & Custom Hardware PCBs',
        subtitle: 'AE27-HW ESP32-S3 USB-C Board, STM32 Blue Pill, Altium BOMs & Pin Tables',
        category: 'Navigation',
        path: '/embedded',
        accent: 'amber',
      },
      {
        id: 'nav-autonomous',
        title: 'Autonomous Systems & Drone Engineering',
        subtitle: 'Alex Eagles Involvement, Flight Control, Telemetry, SITL & Drone Security',
        category: 'Navigation',
        path: '/autonomous',
        accent: 'amber',
      },
      {
        id: 'nav-blog',
        title: 'Technical Blog & Research Publication',
        subtitle: 'Long-form security write-ups, lab notes, and engineering documentation',
        category: 'Navigation',
        path: '/blog',
        accent: 'green',
      },
      {
        id: 'nav-journal',
        title: 'Research Log & Engineering Journal',
        subtitle: 'Chronological notebook of lab experiments, PCB milestones, and binary observations',
        category: 'Navigation',
        path: '/journal',
        accent: 'green',
      },
      {
        id: 'nav-about',
        title: 'About HORUS405 (Ahmed Khaled) & Technical Toolbox',
        subtitle: 'Biography, Alexandria University engineering background & honest skill matrix',
        category: 'Navigation',
        path: '/about',
        accent: 'green',
      },
      {
        id: 'nav-contact',
        title: 'Contact & Verified Professional Links',
        subtitle: 'GitHub, Hack The Box, TryHackMe, HackerOne, Bugcrowd, LinkedIn & Direct Dispatch',
        category: 'Navigation',
        path: '/contact',
        accent: 'green',
      },
    ];

    const projectItems: PaletteItem[] = PROJECTS.map((p) => ({
      id: `prj-${p.slug}`,
      title: `${p.title} [${p.status}]`,
      subtitle: `${p.category} · ${p.technologies.slice(0, 4).join(', ')}`,
      category: 'Project',
      path: `/projects/${p.slug}`,
      accent:
        p.disciplines.includes('Drones') || p.disciplines.includes('Hardware')
          ? 'amber'
          : 'green',
    }));

    const articleItems: PaletteItem[] = ARTICLES.map((a) => ({
      id: `art-${a.slug}`,
      title: a.title,
      subtitle: `${a.category} · ${a.entryType} · ${a.readingTime}`,
      category: 'Research Article',
      path: `/blog/${a.slug}`,
      accent:
        a.category === 'Drone Engineering' || a.category === 'Embedded Engineering'
          ? 'amber'
          : 'green',
    }));

    const topicItems: PaletteItem[] = SECURITY_TOPICS.map((t) => ({
      id: `sec-${t.id}`,
      title: `${t.code} — ${t.title}`,
      subtitle: t.subtopics.slice(0, 2).join(' · '),
      category: 'Security Topic',
      path: `/security?topic=${t.id}`,
      accent: 'green',
    }));

    return [...navItems, ...projectItems, ...articleItems, ...topicItems];
  }, []);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems.slice(0, 14);
    return allItems.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    );
  }, [allItems, query]);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [isOpen]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      }
      if (!isOpen) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filteredItems.length > 0 ? (prev + 1) % filteredItems.length : 0
        );
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filteredItems.length > 0
            ? (prev - 1 + filteredItems.length) % filteredItems.length
            : 0
        );
      } else if (e.key === 'Enter' && filteredItems[selectedIndex]) {
        e.preventDefault();
        navigate(filteredItems[selectedIndex].path);
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filteredItems, selectedIndex, navigate, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="HORUS405 Command Palette"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-bg-secondary border border-border-strong rounded-sm shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Header */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-border-subtle bg-bg-primary">
          <Search className="w-4 h-4 text-phosphor shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to project, security topic, PCB spec, drone template, or research article..."
            className="w-full bg-transparent text-sm font-mono text-text-primary placeholder:text-text-muted focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-xs font-mono text-text-muted hover:text-text-primary"
            >
              CLEAR
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-text-muted hover:text-text-primary border border-border-subtle rounded-sm"
            aria-label="Close command palette"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-[65vh] overflow-y-auto divide-y divide-border-subtle/60">
          {filteredItems.length === 0 ? (
            <div className="py-12 px-6 text-center space-y-2">
              <p className="font-mono text-sm text-text-primary">
                No matching targets found for "{query}"
              </p>
              <p className="text-xs text-text-muted">
                Try searching for "LD_PRELOAD", "ESP32", "STM32", "CHIP-8", "Drone", "ROP", or "ICMTC".
              </p>
            </div>
          ) : (
            filteredItems.map((item, idx) => {
              const active = idx === selectedIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setSelectedIndex(idx)}
                  onClick={() => {
                    navigate(item.path);
                    onClose();
                  }}
                  className={`w-full text-left px-4 py-3 flex items-center justify-between gap-4 transition-colors ${
                    active ? 'bg-bg-elevated' : 'hover:bg-bg-elevated/60'
                  }`}
                >
                  <div className="min-w-0 space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-[10px] font-mono uppercase px-1.5 py-0.5 border rounded-sm ${
                          item.accent === 'amber'
                            ? 'border-amber/40 text-amber bg-amber-surface'
                            : 'border-phosphor/40 text-phosphor bg-phosphor-surface'
                        }`}
                      >
                        {item.category}
                      </span>
                      <span className="text-sm font-medium text-text-primary truncate">
                        {item.title}
                      </span>
                    </div>
                    <p className="text-xs text-text-secondary truncate font-mono">
                      {item.subtitle}
                    </p>
                  </div>
                  <ArrowRight
                    className={`w-4 h-4 shrink-0 transition-transform ${
                      active
                        ? item.accent === 'amber'
                          ? 'text-amber translate-x-0.5'
                          : 'text-phosphor translate-x-0.5'
                        : 'text-text-muted'
                    }`}
                  />
                </button>
              );
            })
          )}
        </div>

        {/* Footer Hints */}
        <div className="px-4 py-2 bg-bg-primary border-t border-border-subtle flex items-center justify-between text-[11px] font-mono text-text-muted">
          <div className="flex items-center gap-3">
            <span>↑↓ Navigate</span>
            <span>↵ Open</span>
            <span>ESC Dismiss</span>
          </div>
          <span>HORUS405 // COMMAND INDEX</span>
        </div>
      </div>
    </div>
  );
};
