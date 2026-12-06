import React, { useState, useMemo, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, ArrowRight, RotateCcw } from 'lucide-react';
import { ARTICLES, BLOG_CATEGORIES } from '../content/articles';
import { sortArticlesByDate } from '../utils/articles';

export const BlogPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';

  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');

  const sortedArticles = useMemo(() => sortArticlesByDate(ARTICLES), []);

  useEffect(() => {
    const c = searchParams.get('category');
    if (c) setSelectedCategory(c);
  }, [searchParams]);

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    const next = new URLSearchParams(searchParams);
    if (cat === 'All') next.delete('category');
    else next.set('category', cat);
    setSearchParams(next, { replace: true });
  };

  // Only show categories that actually have articles
  const activeCategories = useMemo(
    () => BLOG_CATEGORIES.filter((cat) => ARTICLES.some((a) => a.category === cat)),
    []
  );

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return sortedArticles.filter((art) => {
      const matchesCat =
        selectedCategory === 'All' || art.category === selectedCategory;
      const matchesSearch =
        !q ||
        art.title.toLowerCase().includes(q) ||
        art.description.toLowerCase().includes(q) ||
        art.category.toLowerCase().includes(q) ||
        art.tags.some((t) => t.toLowerCase().includes(q));
      return matchesCat && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      {/* Simple Header */}
      <header className="space-y-3 border-b border-border-subtle pb-6">
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-text-primary tracking-tight">
          Blog
        </h1>
        <p className="text-base text-text-secondary max-w-2xl leading-relaxed">
          Security write-ups, reverse engineering notes, and systems engineering articles.
        </p>
      </header>

      {/* Search & Category Filter */}
      <section aria-label="Blog Search and Filters" className="space-y-4">
        <div className="relative">
          <Search className="w-4 h-4 text-text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search posts..."
            aria-label="Search blog posts"
            className="w-full pl-10 pr-4 py-2.5 bg-bg-secondary border border-border-subtle focus:border-phosphor rounded-sm text-sm font-mono text-text-primary placeholder:text-text-muted focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => handleCategoryChange('All')}
            className={`px-3 py-1 text-xs font-mono border rounded-sm transition-colors ${
              selectedCategory === 'All'
                ? 'border-phosphor bg-phosphor-surface text-phosphor font-semibold'
                : 'border-border-subtle bg-bg-secondary text-text-secondary hover:text-text-primary'
            }`}
          >
            All ({ARTICLES.length})
          </button>
          {activeCategories.map((cat) => {
            const count = ARTICLES.filter((a) => a.category === cat).length;
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryChange(cat)}
                className={`px-3 py-1 text-xs font-mono border rounded-sm transition-colors ${
                  active
                    ? 'border-phosphor bg-phosphor-surface text-phosphor font-semibold'
                    : 'border-border-subtle bg-bg-secondary text-text-secondary hover:text-text-primary'
                }`}
              >
                {cat} ({count})
              </button>
            );
          })}
        </div>
      </section>

      {/* Articles List */}
      {filteredArticles.length === 0 ? (
        <div className="bg-bg-secondary border border-border-subtle rounded-sm p-10 text-center space-y-4">
          <p className="text-sm text-text-secondary">
            No posts matched your search or category filter.
          </p>
          <button
            type="button"
            onClick={() => {
              handleCategoryChange('All');
              setSearchQuery('');
            }}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-mono bg-phosphor text-[#0B0D0C] font-semibold rounded-sm"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Filters</span>
          </button>
        </div>
      ) : (
        <div className="divide-y divide-border-subtle border-t border-b border-border-subtle">
          {filteredArticles.map((article) => (
            <article key={article.slug} className="py-6 space-y-3">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-text-muted">
                <span>{article.publishedAt}</span>
                <span>·</span>
                <span className="text-phosphor">{article.category}</span>
                <span>·</span>
                <span>{article.readingTime}</span>
              </div>

              <h2 className="font-display text-xl sm:text-2xl font-bold text-text-primary">
                <Link
                  to={`/blog/${article.slug}`}
                  className="hover:text-phosphor transition-colors"
                >
                  {article.title}
                </Link>
              </h2>

              <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
                {article.description}
              </p>

              <div className="pt-1 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {article.tags.slice(0, 4).map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 text-[11px] font-mono bg-bg-secondary border border-border-subtle text-text-muted rounded-sm"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                <Link
                  to={`/blog/${article.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-phosphor font-semibold hover:underline"
                >
                  <span>Read</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
