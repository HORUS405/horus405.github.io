import React, { useState, useMemo, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Search,
  Filter,
  RotateCcw,
  ArrowRight,
  Github,
  FolderGit2,
  ShieldAlert,
} from 'lucide-react';
import { PROJECTS } from '../content/projects';
import { ProjectStatus, TechnicalDiscipline } from '../types/content';
import { StatusBadge } from '../components/StatusBadge';

const DISCIPLINE_FILTERS: ('All' | TechnicalDiscipline)[] = [
  'All',
  'Security',
  'Systems',
  'Embedded',
  'Hardware',
  'Drones',
  'Autonomous Systems',
];

const STATUS_FILTERS: ('All' | ProjectStatus)[] = [
  'All',
  'Completed',
  'Experimental',
  'Planned',
];

export const ProjectsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialDiscipline =
    (searchParams.get('discipline') as 'All' | TechnicalDiscipline) || 'All';
  const initialStatus = (searchParams.get('status') as 'All' | ProjectStatus) || 'All';

  const [selectedDiscipline, setSelectedDiscipline] = useState<'All' | TechnicalDiscipline>(
    DISCIPLINE_FILTERS.includes(initialDiscipline) ? initialDiscipline : 'All'
  );
  const [selectedStatus, setSelectedStatus] = useState<'All' | ProjectStatus>(
    STATUS_FILTERS.includes(initialStatus) ? initialStatus : 'All'
  );
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const d = searchParams.get('discipline') as 'All' | TechnicalDiscipline;
    const s = searchParams.get('status') as 'All' | ProjectStatus;
    if (d && DISCIPLINE_FILTERS.includes(d)) setSelectedDiscipline(d);
    if (s && STATUS_FILTERS.includes(s)) setSelectedStatus(s);
  }, [searchParams]);

  const handleDisciplineChange = (disc: 'All' | TechnicalDiscipline) => {
    setSelectedDiscipline(disc);
    const next = new URLSearchParams(searchParams);
    if (disc === 'All') next.delete('discipline');
    else next.set('discipline', disc);
    setSearchParams(next, { replace: true });
  };

  const handleStatusChange = (st: 'All' | ProjectStatus) => {
    setSelectedStatus(st);
    const next = new URLSearchParams(searchParams);
    if (st === 'All') next.delete('status');
    else next.set('status', st);
    setSearchParams(next, { replace: true });
  };

  const resetFilters = () => {
    setSelectedDiscipline('All');
    setSelectedStatus('All');
    setSearchQuery('');
    setSearchParams({}, { replace: true });
  };

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      const matchesDiscipline =
        selectedDiscipline === 'All' || p.disciplines.includes(selectedDiscipline);
      const matchesStatus = selectedStatus === 'All' || p.status === selectedStatus;
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.technologies.some((t) => t.toLowerCase().includes(q));
      return matchesDiscipline && matchesStatus && matchesQuery;
    });
  }, [selectedDiscipline, selectedStatus, searchQuery]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      {/* Page Header */}
      <header className="space-y-4 border-b border-border-subtle pb-8">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-phosphor">
          <FolderGit2 className="w-4 h-4" />
          <span>PORTFOLIO SYSTEM // VERIFIED ARTIFACTS &amp; ARCHITECTURES</span>
        </div>
        <h1 className="font-display text-3xl sm:text-5xl font-bold text-text-primary tracking-tight">
          Engineering Projects &amp; Research Templates
        </h1>
        <p className="text-base text-text-secondary max-w-3xl leading-relaxed">
          Every entry below is categorized by discipline and explicitly labeled with its
          current engineering status (
          <span className="text-phosphor font-mono text-xs">Completed</span>,{' '}
          <span className="text-sky-300 font-mono text-xs">Experimental</span>, or{' '}
          <span className="text-text-muted font-mono text-xs">Planned</span>). Completed
          projects link directly to verified repositories; planned entries present detailed
          system architectures for upcoming work.
        </p>
      </header>

      {/* Filter & Search Console */}
      <section
        aria-label="Project Filters"
        className="bg-bg-secondary border border-border-subtle rounded-sm p-5 space-y-5"
      >
        <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-phosphor absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter by title, technology (C, ESP32-S3, STM32, IDA, Python, SITL), or keyword..."
              aria-label="Search projects"
              className="w-full pl-10 pr-4 py-2.5 bg-bg-primary border border-border-subtle focus:border-phosphor rounded-sm text-xs sm:text-sm font-mono text-text-primary placeholder:text-text-muted focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-between md:justify-end gap-3 text-xs font-mono">
            <span className="text-text-muted">
              SHOWING <strong className="text-text-primary">{filteredProjects.length}</strong> OF{' '}
              {PROJECTS.length} ENTRIES
            </span>
            {(selectedDiscipline !== 'All' ||
              selectedStatus !== 'All' ||
              searchQuery.trim() !== '') && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-bg-primary border border-border-strong hover:border-phosphor text-text-primary rounded-sm transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5 text-phosphor" />
                <span>Reset Filters</span>
              </button>
            )}
          </div>
        </div>

        {/* Discipline Filter Pills */}
        <div className="space-y-2">
          <span className="block font-mono text-[11px] uppercase tracking-wider text-text-muted">
            FILTER BY TECHNICAL DISCIPLINE:
          </span>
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
                      : 'border-border-subtle bg-bg-primary text-text-secondary hover:text-text-primary'
                  }`}
                >
                  {disc}
                </button>
              );
            })}
          </div>
        </div>

        {/* Status Filter Pills */}
        <div className="space-y-2 pt-1 border-t border-border-subtle/70">
          <span className="block font-mono text-[11px] uppercase tracking-wider text-text-muted">
            FILTER BY IMPLEMENTATION STATUS:
          </span>
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by status">
            {STATUS_FILTERS.map((st) => {
              const active = selectedStatus === st;
              return (
                <button
                  key={st}
                  type="button"
                  onClick={() => handleStatusChange(st)}
                  className={`px-3 py-1.5 text-xs font-mono rounded-sm border transition-colors ${
                    active
                      ? 'border-phosphor bg-phosphor-surface text-phosphor font-semibold'
                      : 'border-border-subtle bg-bg-primary text-text-secondary hover:text-text-primary'
                  }`}
                >
                  {st}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Project Grid or Empty State */}
      {filteredProjects.length === 0 ? (
        <div className="bg-bg-secondary border border-border-subtle rounded-sm p-12 text-center space-y-4">
          <div className="inline-flex p-3 bg-bg-primary border border-border-subtle rounded-sm text-amber">
            <Filter className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h2 className="font-display text-xl font-bold text-text-primary">
              No Projects Match the Active Filter Combination
            </h2>
            <p className="text-sm text-text-secondary max-w-md mx-auto">
              No entries matched Discipline ={' '}
              <code className="font-mono text-phosphor">{selectedDiscipline}</code>, Status ={' '}
              <code className="font-mono text-amber">{selectedStatus}</code>
              {searchQuery && (
                <>
                  , and Query = <code className="font-mono text-phosphor">"{searchQuery}"</code>
                </>
              )}
              .
            </p>
          </div>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-mono uppercase tracking-wider bg-phosphor text-[#0B0D0C] font-semibold rounded-sm"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset All Filters</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((project) => {
            const isAmber =
              project.disciplines.includes('Drones') ||
              project.disciplines.includes('Hardware');
            return (
              <article
                key={project.id}
                className="bg-bg-secondary border border-border-subtle hover:border-border-strong rounded-sm p-6 flex flex-col justify-between space-y-5 transition-colors"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs text-text-muted">
                      {project.id} // {project.category}
                    </span>
                    <StatusBadge status={project.status} />
                  </div>

                  <div className="space-y-2">
                    <h2 className="font-display text-xl font-bold text-text-primary">
                      <Link
                        to={`/projects/${project.slug}`}
                        className="hover:text-phosphor transition-colors"
                      >
                        {project.title}
                      </Link>
                    </h2>
                    <p className="text-sm text-text-secondary leading-relaxed">
                      {project.summary}
                    </p>
                  </div>

                  <div className="p-3.5 bg-bg-primary border border-border-subtle rounded-sm space-y-2 text-xs">
                    <div>
                      <span className="font-mono text-[10px] uppercase text-text-muted block">
                        PROBLEM STATEMENT
                      </span>
                      <p className="text-text-secondary line-clamp-2">
                        {project.problemStatement}
                      </p>
                    </div>
                    <div className="pt-1.5 border-t border-border-subtle/60">
                      <span className="font-mono text-[10px] uppercase text-text-muted block">
                        VERIFICATION &amp; EVIDENCE
                      </span>
                      <p className="font-mono text-[11px] text-text-primary">
                        {project.verificationBadge}
                      </p>
                    </div>
                  </div>

                  {/* Discipline & Tech Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.disciplines.map((d) => (
                      <span
                        key={d}
                        className={`px-2 py-0.5 text-[10px] font-mono uppercase rounded-sm border ${
                          d === 'Drones' || d === 'Autonomous Systems' || d === 'Hardware'
                            ? 'border-amber/30 bg-amber-surface text-amber'
                            : 'border-phosphor/30 bg-phosphor-surface text-phosphor'
                        }`}
                      >
                        {d}
                      </span>
                    ))}
                    {project.technologies.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 text-[11px] font-mono bg-bg-primary border border-border-subtle text-text-secondary rounded-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-border-subtle flex items-center justify-between gap-4 text-xs font-mono">
                  <Link
                    to={`/projects/${project.slug}`}
                    className={`inline-flex items-center gap-1.5 font-semibold ${
                      isAmber ? 'text-amber' : 'text-phosphor'
                    } hover:underline`}
                  >
                    <span>Open Full Engineering Spec</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>

                  {project.repositoryUrl ? (
                    <a
                      href={project.repositoryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-text-secondary hover:text-text-primary"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>GitHub Repo ↗</span>
                    </a>
                  ) : (
                    <span className="text-[11px] text-text-muted">
                      {project.status === 'Planned' ? 'Planned Template' : 'Local Workspace'}
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
