import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { FileCode2, ArrowRight, Search, RotateCcw } from 'lucide-react';
import { JOURNAL_ENTRIES } from '../content/journal';
import { CodeBlock } from '../components/MarkdownRenderer';

export const JournalPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = useMemo(() => {
    const set = new Set(JOURNAL_ENTRIES.map((e) => e.category));
    return ['All', ...Array.from(set)];
  }, []);

  const filteredEntries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return JOURNAL_ENTRIES.filter((entry) => {
      const matchesCat =
        selectedCategory === 'All' || entry.category === selectedCategory;
      const matchesQuery =
        !q ||
        entry.title.toLowerCase().includes(q) ||
        entry.shortDescription.toLowerCase().includes(q) ||
        entry.tags.some((t) => t.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-12">
      {/* Header */}
      <header className="space-y-4 border-b border-border-subtle pb-8">
        <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-phosphor">
          <FileCode2 className="w-4 h-4" />
          <span>CHRONOLOGICAL ENGINEERING NOTEBOOK // SECTION 12</span>
        </div>
        <h1 className="font-display text-3xl sm:text-5xl font-bold text-text-primary tracking-tight">
          Research Log &amp; Engineering Journal
        </h1>
        <p className="text-base text-text-secondary max-w-3xl leading-relaxed">
          A transparent chronological log of memory corruption experiments, ELF binary
          observations, Android IPC analysis, custom PCB design milestones, and UAV telemetry
          simulations — making the continuous engineering process visible without pretending
          every lab experiment is a breakthrough.
        </p>
      </header>

      {/* Filter Bar */}
      <section className="bg-bg-secondary border border-border-subtle rounded-sm p-5 space-y-4">
        <div className="relative">
          <Search className="w-4 h-4 text-phosphor absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search journal entries by keyword, tool, or tag (e.g. LD_PRELOAD, ESP32-S3, CHIP-8, BLE, ICMTC)..."
            aria-label="Search journal entries"
            className="w-full pl-10 pr-4 py-2.5 bg-bg-primary border border-border-subtle focus:border-phosphor rounded-sm text-xs sm:text-sm font-mono text-text-primary placeholder:text-text-muted focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 text-xs font-mono border rounded-sm transition-colors ${
                selectedCategory === cat
                  ? 'border-phosphor bg-phosphor-surface text-phosphor font-semibold'
                  : 'border-border-subtle bg-bg-primary text-text-secondary hover:text-text-primary'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Chronological Timeline */}
      {filteredEntries.length === 0 ? (
        <div className="p-12 bg-bg-secondary border border-border-subtle rounded-sm text-center space-y-3">
          <p className="font-mono text-sm text-text-primary">
            No journal entries matched your filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setSearchQuery('');
            }}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-mono bg-phosphor text-[#0B0D0C] font-semibold rounded-sm"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Journal Filters</span>
          </button>
        </div>
      ) : (
        <div className="relative border-l-2 border-border-subtle ml-3 sm:ml-6 pl-6 sm:pl-8 space-y-10">
          {filteredEntries.map((entry) => {
            const isAmber =
              entry.category === 'Drone Engineering' ||
              entry.category === 'Embedded Engineering';
            return (
              <article
                key={entry.id}
                className="relative bg-bg-secondary border border-border-subtle rounded-sm p-6 space-y-4"
              >
                {/* Timeline Dot */}
                <span
                  className={`absolute -left-[31px] sm:-left-[39px] top-7 w-3.5 h-3.5 rounded-full border-2 border-bg-primary ${
                    isAmber ? 'bg-amber' : 'bg-phosphor'
                  }`}
                />

                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                  <div className="flex items-center gap-2.5">
                    <span className={isAmber ? 'text-amber font-bold' : 'text-phosphor font-bold'}>
                      {entry.date}
                    </span>
                    <span className="text-border-strong">·</span>
                    <span className="text-text-muted">{entry.id}</span>
                    <span className="text-border-strong">·</span>
                    <span className="text-text-secondary">{entry.category}</span>
                  </div>
                  <span className="px-2 py-0.5 text-[10px] border border-border-subtle bg-bg-primary text-text-muted rounded-sm uppercase">
                    {entry.entryStatus}
                  </span>
                </div>

                <div className="space-y-2">
                  <h2 className="font-display text-xl font-bold text-text-primary">
                    {entry.title}
                  </h2>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {entry.shortDescription}
                  </p>
                </div>

                {/* Key Observations */}
                <div className="p-4 bg-bg-primary border border-border-subtle rounded-sm space-y-2">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-text-muted block">
                    TECHNICAL OBSERVATIONS
                  </span>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-text-secondary list-disc pl-4">
                    {entry.observations.map((obs, idx) => (
                      <li key={idx}>{obs}</li>
                    ))}
                  </ul>
                </div>

                {entry.codeSnippet && (
                  <CodeBlock
                    language={entry.codeSnippet.language}
                    filename={entry.codeSnippet.label}
                    code={entry.codeSnippet.code}
                  />
                )}

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle text-xs font-mono">
                  <div className="flex flex-wrap gap-1.5">
                    {entry.tags.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 text-[11px] bg-bg-primary border border-border-subtle text-text-muted rounded-sm"
                      >
                        #{t}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-4">
                    {entry.relatedProjectSlug && (
                      <Link
                        to={`/projects/${entry.relatedProjectSlug}`}
                        className="inline-flex items-center gap-1 text-text-secondary hover:text-phosphor"
                      >
                        <span>Project Spec</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    )}
                    {entry.relatedArticleSlug && (
                      <Link
                        to={`/blog/${entry.relatedArticleSlug}`}
                        className="inline-flex items-center gap-1 text-phosphor hover:underline"
                      >
                        <span>Full Article</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
