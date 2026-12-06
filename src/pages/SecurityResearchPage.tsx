import React, { useState, useMemo, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Shield,
  Search,
  Terminal,
  ArrowRight,
  BookOpen,
  FolderGit2,
  ShieldCheck,
  FileCode2,
  RotateCcw,
} from 'lucide-react';
import { SECURITY_TOPICS } from '../content/securityTopics';
import { ARTICLES } from '../content/articles';
import { PROJECTS } from '../content/projects';
import { StatusBadge, ArticleKindBadge } from '../components/StatusBadge';

export const SecurityResearchPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTopic = searchParams.get('topic') || 'All';

  const [selectedTopicId, setSelectedTopicId] = useState<string>(initialTopic);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [viewMode, setViewMode] = useState<'all' | 'published' | 'notes'>('all');

  useEffect(() => {
    const t = searchParams.get('topic');
    if (t) setSelectedTopicId(t);
  }, [searchParams]);

  const handleSelectTopic = (id: string) => {
    setSelectedTopicId(id);
    const next = new URLSearchParams(searchParams);
    if (id === 'All') next.delete('topic');
    else next.set('topic', id);
    setSearchParams(next, { replace: true });
  };

  const filteredTopics = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SECURITY_TOPICS.filter((topic) => {
      const matchesTopic = selectedTopicId === 'All' || topic.id === selectedTopicId;
      const matchesSearch =
        !q ||
        topic.title.toLowerCase().includes(q) ||
        topic.overview.toLowerCase().includes(q) ||
        topic.subtopics.some((s) => s.toLowerCase().includes(q)) ||
        topic.tools.some((t) => t.toLowerCase().includes(q));
      return matchesTopic && matchesSearch;
    });
  }, [selectedTopicId, searchQuery]);

  const publishedWriteups = ARTICLES.filter((a) => a.entryType === 'Published Write-up');
  const labResearchNotes = ARTICLES.filter((a) => a.entryType === 'Lab Research Note');

  return (
    <div className="space-y-16 pb-12">
      {/* Hero Banner */}
      <section className="bg-lab-grid border-b border-border-subtle py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-phosphor-surface border border-phosphor/40 rounded-sm text-xs font-mono text-phosphor">
            <Shield className="w-3.5 h-3.5" />
            <span>PILLAR 01 // OFFENSIVE &amp; DEFENSIVE RESEARCH PUBLICATION</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-3">
              <h1 className="font-display text-3xl sm:text-5xl font-bold text-text-primary tracking-tight">
                Security Research &amp; Binary Internals
              </h1>
              <p className="text-base sm:text-lg text-text-secondary leading-relaxed">
                Investigating how software, binaries, mobile applications, and network
                protocols behave when their underlying assumptions are violated. Every research
                area below explicitly separates{' '}
                <span className="text-phosphor font-mono text-xs">
                  Published Write-ups
                </span>{' '}
                from{' '}
                <span className="text-amber font-mono text-xs">
                  Personal Learning &amp; Lab Notes
                </span>
                .
              </p>
            </div>

            <div className="lg:col-span-4 p-4 bg-bg-secondary border border-border-subtle rounded-sm font-mono text-xs space-y-1.5">
              <div className="flex items-center gap-2 text-phosphor">
                <ShieldCheck className="w-4 h-4" />
                <span>AUTHORIZED SCOPE &amp; LAB POLICY</span>
              </div>
              <p className="text-text-muted leading-relaxed">
                Demonstrations and write-ups are strictly confined to local Linux/Android labs,
                academic coursework, CTF platforms (HackTheBox, ICMTC, picoCTF), and authorized
                bug bounty scopes.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-14">
        {/* Filter & Search Bar */}
        <section
          aria-label="Security Topic Filters"
          className="bg-bg-secondary border border-border-subtle rounded-sm p-5 space-y-4"
        >
          <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-phosphor absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search security topics, tools (pwndbg, IDA, Frida, JEB, Burp), or techniques (ROP, tcache, SSRF, LD_PRELOAD)..."
                aria-label="Search security research topics"
                className="w-full pl-10 pr-4 py-2.5 bg-bg-primary border border-border-subtle focus:border-phosphor rounded-sm text-xs sm:text-sm font-mono text-text-primary placeholder:text-text-muted focus:outline-none"
              />
            </div>

            {/* Separation Toggle: All vs Published Findings vs Personal Lab Notes */}
            <div
              className="inline-flex rounded-sm border border-border-subtle bg-bg-primary p-0.5 font-mono text-xs"
              role="group"
              aria-label="Filter evidence type"
            >
              <button
                type="button"
                onClick={() => setViewMode('all')}
                className={`px-3 py-1.5 rounded-sm transition-colors ${
                  viewMode === 'all'
                    ? 'bg-phosphor text-[#0B0D0C] font-semibold'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                All Evidence
              </button>
              <button
                type="button"
                onClick={() => setViewMode('published')}
                className={`px-3 py-1.5 rounded-sm transition-colors ${
                  viewMode === 'published'
                    ? 'bg-phosphor text-[#0B0D0C] font-semibold'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                Published Write-ups ({publishedWriteups.length})
              </button>
              <button
                type="button"
                onClick={() => setViewMode('notes')}
                className={`px-3 py-1.5 rounded-sm transition-colors ${
                  viewMode === 'notes'
                    ? 'bg-amber text-[#0B0D0C] font-semibold'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                Lab Notes ({labResearchNotes.length})
              </button>
            </div>
          </div>

          {/* Topic Selector Pills */}
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => handleSelectTopic('All')}
              className={`px-3 py-1.5 text-xs font-mono border rounded-sm transition-colors ${
                selectedTopicId === 'All'
                  ? 'border-phosphor bg-phosphor-surface text-phosphor font-semibold'
                  : 'border-border-subtle bg-bg-primary text-text-secondary hover:text-text-primary'
              }`}
            >
              ALL 6 RESEARCH DOMAINS
            </button>
            {SECURITY_TOPICS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => handleSelectTopic(t.id)}
                className={`px-3 py-1.5 text-xs font-mono border rounded-sm transition-colors ${
                  selectedTopicId === t.id
                    ? 'border-phosphor bg-phosphor-surface text-phosphor font-semibold'
                    : 'border-border-subtle bg-bg-primary text-text-secondary hover:text-text-primary'
                }`}
              >
                {t.title}
              </button>
            ))}
          </div>
        </section>

        {/* Six Structured Security Research Domains */}
        {filteredTopics.length === 0 ? (
          <div className="p-12 bg-bg-secondary border border-border-subtle rounded-sm text-center space-y-3">
            <p className="font-mono text-sm text-text-primary">
              No security research domains matched "{searchQuery}".
            </p>
            <button
              type="button"
              onClick={() => {
                handleSelectTopic('All');
                setSearchQuery('');
              }}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-mono bg-phosphor text-[#0B0D0C] font-semibold rounded-sm"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Filter</span>
            </button>
          </div>
        ) : (
          <div className="space-y-8">
            {filteredTopics.map((topic) => {
              const publishedForTopic = ARTICLES.filter((a) =>
                topic.publishedFindingsSlugs.includes(a.slug)
              );
              const labNotesForTopic = ARTICLES.filter((a) =>
                topic.labNotesSlugs.includes(a.slug)
              );
              const projectsForTopic = PROJECTS.filter((p) =>
                topic.relatedProjectSlugs.includes(p.slug)
              );

              return (
                <article
                  key={topic.id}
                  className="bg-bg-secondary border border-border-subtle rounded-sm overflow-hidden"
                >
                  {/* Topic Header */}
                  <div className="p-6 sm:p-8 border-b border-border-subtle space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                      <span className="text-phosphor font-semibold">{topic.code}</span>
                      <span className="text-text-muted">{topic.labEnvironmentNote}</span>
                    </div>

                    <div className="space-y-2">
                      <h2 className="font-display text-2xl font-bold text-text-primary">
                        {topic.title}
                      </h2>
                      <p className="text-sm sm:text-base text-text-secondary leading-relaxed max-w-4xl">
                        {topic.overview}
                      </p>
                    </div>

                    {/* Subtopics & Tools Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
                      <div className="lg:col-span-7 space-y-2">
                        <h3 className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
                          FOCUS SUBTOPICS &amp; RESEARCH VECTORS
                        </h3>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-text-secondary">
                          {topic.subtopics.map((sub, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span className="text-phosphor font-mono mt-0.5">›</span>
                              <span>{sub}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="lg:col-span-5 space-y-2">
                        <h3 className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
                          INSTRUMENTATION &amp; TOOLING
                        </h3>
                        <div className="flex flex-wrap gap-1.5">
                          {topic.tools.map((tool) => (
                            <span
                              key={tool}
                              className="px-2.5 py-1 text-xs font-mono bg-bg-primary border border-border-subtle text-phosphor rounded-sm"
                            >
                              {tool}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Clear Separation: Published Findings vs Personal Learning Notes vs Related Projects */}
                  <div className="p-6 sm:p-8 bg-bg-primary/50 grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Column 1: Published Write-ups */}
                    {(viewMode === 'all' || viewMode === 'published') && (
                      <div className="space-y-3">
                        <div className="flex items-center justify-between border-b border-border-subtle pb-2">
                          <span className="font-mono text-xs text-phosphor uppercase font-semibold">
                            Published Write-ups ({publishedForTopic.length})
                          </span>
                          <span className="text-[10px] font-mono text-text-muted">
                            VERIFIED PUBLIC
                          </span>
                        </div>
                        {publishedForTopic.length === 0 ? (
                          <p className="text-xs font-mono text-text-muted py-2">
                            No public write-ups published in this category yet — active research
                            currently tracked in personal lab notebooks.
                          </p>
                        ) : (
                          <div className="space-y-2">
                            {publishedForTopic.map((art) => (
                              <Link
                                key={art.slug}
                                to={`/blog/${art.slug}`}
                                className="block p-3 bg-bg-secondary border border-border-subtle hover:border-phosphor rounded-sm space-y-1 transition-colors"
                              >
                                <div className="flex items-center justify-between text-[10px] font-mono text-phosphor">
                                  <span>{art.publishedAt}</span>
                                  <span>{art.readingTime}</span>
                                </div>
                                <h4 className="text-xs sm:text-sm font-semibold text-text-primary">
                                  {art.title}
                                </h4>
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    {/* Column 2: Personal Learning & Lab Notes */}
                    {(viewMode === 'all' || viewMode === 'notes') && (
                      <div className="space-y-3">
                        <div className="flex items-center justify-between border-b border-border-subtle pb-2">
                          <span className="font-mono text-xs text-amber uppercase font-semibold">
                            Personal Learning &amp; Lab Notes ({labNotesForTopic.length})
                          </span>
                          <span className="text-[10px] font-mono text-text-muted">
                            NOTEBOOK STUDY
                          </span>
                        </div>
                        {labNotesForTopic.length === 0 ? (
                          <p className="text-xs font-mono text-text-muted py-2">
                            Tracked in local Obsidian study vault; see the{' '}
                            <Link to="/journal" className="text-amber underline">
                              Engineering Journal
                            </Link>{' '}
                            for recent lab entries.
                          </p>
                        ) : (
                          <div className="space-y-2">
                            {labNotesForTopic.map((note) => (
                              <Link
                                key={note.slug}
                                to={`/blog/${note.slug}`}
                                className="block p-3 bg-bg-secondary border border-border-subtle hover:border-amber rounded-sm space-y-1 transition-colors"
                              >
                                <div className="flex items-center justify-between text-[10px] font-mono text-amber">
                                  <span>LAB STUDY NOTE</span>
                                  <span>{note.readingTime}</span>
                                </div>
                                <h4 className="text-xs sm:text-sm font-semibold text-text-primary">
                                  {note.title}
                                </h4>
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    {/* Column 3: Relevant Projects */}
                    <div className="space-y-3">
                      <div className="flex items-center justify-between border-b border-border-subtle pb-2">
                        <span className="font-mono text-xs text-text-primary uppercase font-semibold">
                          Related Projects ({projectsForTopic.length})
                        </span>
                        <span className="text-[10px] font-mono text-text-muted">
                          PORTFOLIO
                        </span>
                      </div>
                      <div className="space-y-2">
                        {projectsForTopic.map((prj) => (
                          <Link
                            key={prj.slug}
                            to={`/projects/${prj.slug}`}
                            className="block p-3 bg-bg-secondary border border-border-subtle hover:border-phosphor rounded-sm space-y-1.5 transition-colors"
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-mono text-[10px] text-text-muted">
                                {prj.id}
                              </span>
                              <StatusBadge status={prj.status} />
                            </div>
                            <h4 className="text-xs sm:text-sm font-semibold text-text-primary">
                              {prj.title}
                            </h4>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
