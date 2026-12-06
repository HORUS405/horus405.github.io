import React, { useState, useMemo, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Search,
  RotateCcw,
  ArrowRight,
  Github,
  CheckCircle2,
  FlaskConical,
  Clock,
} from 'lucide-react';
import { PROJECTS } from '../content/projects';
import { ProjectEntry, ProjectStatus, TechnicalDiscipline } from '../types/content';

const DISCIPLINE_FILTERS: ('All' | TechnicalDiscipline)[] = [
  'All',
  'Security',
  'Systems',
  'Embedded',
  'Hardware',
  'Drones',
  'Autonomous Systems',
];

const STATUS_GROUPS: {
  id: string;
  title: string;
  subtitle: string;
  statuses: ProjectStatus[];
  badgeLabel: string;
  icon: typeof CheckCircle2;
  badgeClass: string;
}[] = [
  {
    id: 'built-tested',
    title: 'Built & Tested',
    subtitle: 'Completed software systems, security tools, and repositories with source code.',
    statuses: ['Completed'],
    badgeLabel: 'Built & Tested',
    icon: CheckCircle2,
    badgeClass: 'bg-phosphor-surface text-phosphor border-phosphor/30',
  },
  {
    id: 'research-experiments',
    title: 'Research & Experiments',
    subtitle: 'Exploratory C, Android, and benchtop embedded hardware labs.',
    statuses: ['Experimental'],
    badgeLabel: 'Experimental',
    icon: FlaskConical,
    badgeClass: 'bg-sky-500/10 text-sky-300 border-sky-400/30',
  },
  {
    id: 'planned-in-progress',
    title: 'Planned & Architecture Proposals',
    subtitle: 'Documented system specifications and SITL simulation proposals — not yet built.',
    statuses: ['Planned', 'In Progress'],
    badgeLabel: 'Planned Proposal',
    icon: Clock,
    badgeClass: 'bg-amber-surface text-amber border-amber/30',
  },
];

export const ProjectsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialDiscipline =
    (searchParams.get('discipline') as 'All' | TechnicalDiscipline) || 'All';

  const [selectedDiscipline, setSelectedDiscipline] = useState<'All' | TechnicalDiscipline>(
    DISCIPLINE_FILTERS.includes(initialDiscipline) ? initialDiscipline : 'All'
  );
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const d = searchParams.get('discipline') as 'All' | TechnicalDiscipline;
    if (d && DISCIPLINE_FILTERS.includes(d)) setSelectedDiscipline(d);
  }, [searchParams]);

  const handleDisciplineChange = (disc: 'All' | TechnicalDiscipline) => {
    setSelectedDiscipline(disc);
    const next = new URLSearchParams(searchParams);
    if (disc === 'All') next.delete('discipline');
    else next.set('discipline', disc);
    setSearchParams(next, { replace: true });
  };

  const resetFilters = () => {
    setSelectedDiscipline('All');
    setSearchQuery('');
    setSearchParams({}, { replace: true });
  };

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      const matchesDiscipline =
        selectedDiscipline === 'All' || p.disciplines.includes(selectedDiscipline);
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.technologies.some((t) => t.toLowerCase().includes(q));
      return matchesDiscipline && matchesQuery;
    });
  }, [selectedDiscipline, searchQuery]);

  const renderCard = (
    project: ProjectEntry,
    group: (typeof STATUS_GROUPS)[number]
  ) => {
    const Icon = group.icon;
    return (
      <article
        key={project.id}
        className="bg-bg-secondary border border-border-subtle hover:border-border-strong rounded-sm p-6 flex flex-col justify-between space-y-5 transition-colors"
      >
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[11px] text-text-muted uppercase">
              {project.category}
            </span>
            <span
              className={`inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-mono border rounded-sm ${group.badgeClass}`}
            >
              <Icon className="w-3 h-3" aria-hidden="true" />
              <span>{group.badgeLabel}</span>
            </span>
          </div>

          <h3 className="font-display text-xl font-bold text-text-primary leading-snug">
            <Link
              to={`/projects/${project.slug}`}
              className="hover:text-phosphor transition-colors"
            >
              {project.title}
            </Link>
          </h3>

          <p className="text-sm text-text-secondary leading-relaxed">
            {project.summary}
          </p>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {project.technologies.slice(0, 6).map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 text-[11px] font-mono bg-bg-primary border border-border-subtle text-text-muted rounded-sm"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-border-subtle flex items-center justify-between gap-4 text-xs font-mono">
          <Link
            to={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-phosphor font-semibold hover:underline"
          >
            <span>Read Case Study</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>

          {project.repositoryUrl ? (
            <a
              href={project.repositoryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-text-secondary hover:text-text-primary transition-colors"
            >
              <Github className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Source</span>
            </a>
          ) : (
            <span className="text-text-muted">{project.lastUpdated}</span>
          )}
        </div>
      </article>
    );
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-12">
      {/* Page Header */}
      <header className="space-y-4 border-b border-border-subtle pb-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="font-mono text-xs uppercase tracking-widest text-phosphor">
            WORK // ENGINEERING ARCHIVE
          </span>
          <div className="flex flex-wrap gap-3 text-xs font-mono">
            <Link to="/embedded" className="text-amber hover:underline">
              Embedded Hardware →
            </Link>
            <Link to="/autonomous" className="text-amber hover:underline">
              Autonomous Systems →
            </Link>
          </div>
        </div>
        <h1 className="font-display text-3xl sm:text-5xl font-bold text-text-primary tracking-tight">
          Selected Work &amp; Technical Projects
        </h1>
        <p className="text-base text-text-secondary max-w-3xl leading-relaxed">
          Separated strictly by engineering maturity so verified repositories are never
          conflated with exploratory labs or planned architecture proposals.
        </p>
      </header>

      {/* Search & Discipline Filter */}
      <section aria-label="Project Filters" className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by title, language, or technology..."
              aria-label="Search projects"
              className="w-full pl-10 pr-4 py-2.5 bg-bg-secondary border border-border-subtle focus:border-phosphor rounded-sm text-sm font-mono text-text-primary placeholder:text-text-muted focus:outline-none"
            />
          </div>

          {(selectedDiscipline !== 'All' || searchQuery.trim() !== '') && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-xs font-mono bg-bg-secondary border border-border-strong hover:border-phosphor text-text-primary rounded-sm transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5 text-phosphor" aria-hidden="true" />
              <span>Reset</span>
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by discipline">
          {DISCIPLINE_FILTERS.map((disc) => {
            const active = selectedDiscipline === disc;
            const isAmber =
              disc === 'Drones' ||
              disc === 'Autonomous Systems' ||
              disc === 'Embedded' ||
              disc === 'Hardware';
            return (
              <button
                key={disc}
                type="button"
                onClick={() => handleDisciplineChange(disc)}
                className={`px-3 py-1.5 text-xs font-mono rounded-sm border transition-colors ${
                  active
                    ? isAmber
                      ? 'border-amber bg-amber-surface text-amber font-semibold'
                      : 'border-phosphor bg-phosphor-surface text-phosphor font-semibold'
                    : 'border-border-subtle bg-bg-secondary text-text-secondary hover:text-text-primary'
                }`}
              >
                {disc}
              </button>
            );
          })}
        </div>
      </section>

      {/* Grouped Status Sections */}
      {filteredProjects.length === 0 ? (
        <div className="bg-bg-secondary border border-border-subtle rounded-sm p-10 text-center space-y-4">
          <p className="text-sm text-text-secondary">
            No projects matched your current filter.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-mono bg-phosphor text-[#0B0D0C] font-semibold rounded-sm"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset Filters</span>
          </button>
        </div>
      ) : (
        <div className="space-y-14">
          {STATUS_GROUPS.map((group) => {
            const items = filteredProjects.filter((p) =>
              group.statuses.includes(p.status)
            );
            if (items.length === 0) return null;
            return (
              <section key={group.id} className="space-y-6">
                <div className="border-b border-border-subtle pb-4 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-display text-2xl font-bold text-text-primary">
                      {group.title}
                    </h2>
                    <span className="font-mono text-xs text-text-muted">
                      {items.length} {items.length === 1 ? 'entry' : 'entries'}
                    </span>
                  </div>
                  <p className="text-sm text-text-secondary">{group.subtitle}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {items.map((p) => renderCard(p, group))}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
};
