import React, { useState, useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Clock,
  Calendar,
  Tag,
  List,
  FolderGit2,
} from 'lucide-react';
import { ARTICLES } from '../content/articles';
import { PROJECTS } from '../content/projects';
import { ArticleKindBadge, StatusBadge } from '../components/StatusBadge';
import {
  MarkdownRenderer,
  extractTocFromMarkdown,
} from '../components/MarkdownRenderer';

export const ArticlePage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [readingProgress, setReadingProgress] = useState(0);

  const articleIndex = ARTICLES.findIndex((a) => a.slug === slug);
  const article = articleIndex >= 0 ? ARTICLES[articleIndex] : undefined;

  const prevArticle = articleIndex > 0 ? ARTICLES[articleIndex - 1] : undefined;
  const nextArticle =
    articleIndex >= 0 && articleIndex < ARTICLES.length - 1
      ? ARTICLES[articleIndex + 1]
      : undefined;

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (docHeight <= 0) {
        setReadingProgress(100);
      } else {
        setReadingProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [slug]);

  const toc = useMemo(
    () => (article ? extractTocFromMarkdown(article.content) : []),
    [article]
  );

  if (!article) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-20 text-center space-y-4">
        <p className="font-mono text-xs text-amber uppercase">
          ERR // ARTICLE_NOT_FOUND
        </p>
        <h1 className="font-display text-3xl font-bold text-text-primary">
          Research Article Not Found
        </h1>
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-mono bg-phosphor text-[#0B0D0C] font-semibold rounded-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Technical Publication</span>
        </Link>
      </div>
    );
  }

  const relatedProjects = PROJECTS.filter((p) =>
    article.relatedProjects.includes(p.slug)
  );
  const relatedArticles = ARTICLES.filter(
    (a) =>
      a.slug !== article.slug &&
      (a.category === article.category ||
        a.tags.some((t) => article.tags.includes(t)))
  ).slice(0, 2);

  return (
    <div className="relative">
      {/* Subtle Top Reading Progress Indicator (Section 9 & 15) */}
      <div
        className="fixed top-0 left-0 right-0 z-50 h-1 bg-transparent pointer-events-none"
        aria-hidden="true"
      >
        <div
          className="h-full bg-phosphor transition-all duration-100"
          style={{ width: `${readingProgress}%` }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-12">
        {/* Top Breadcrumb Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-subtle pb-4 text-xs font-mono">
          <Link
            to="/blog"
            className="inline-flex items-center gap-1.5 text-text-secondary hover:text-phosphor transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>BACK TO RESEARCH ARCHIVE</span>
          </Link>
          <div className="flex items-center gap-3 text-text-muted">
            <span>READING PROGRESS: {Math.round(readingProgress)}%</span>
          </div>
        </div>

        {/* Article Header */}
        <header className="max-w-4xl space-y-5">
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
            <ArticleKindBadge kind={article.entryType} />
            <span className="px-2.5 py-0.5 bg-bg-secondary border border-border-subtle text-phosphor rounded-sm">
              {article.category}
            </span>
            <span className="inline-flex items-center gap-1 text-text-muted">
              <Calendar className="w-3.5 h-3.5" />
              Published: {article.publishedAt}
            </span>
            <span className="inline-flex items-center gap-1 text-text-muted">
              <Clock className="w-3.5 h-3.5" />
              {article.readingTime}
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary tracking-tight leading-tight">
            {article.title}
          </h1>

          <p className="text-base sm:text-lg text-text-secondary leading-relaxed">
            {article.description}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <div className="flex flex-wrap gap-1.5">
              {article.tags.map((t) => (
                <span
                  key={t}
                  className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-mono bg-bg-secondary border border-border-subtle text-text-secondary rounded-sm"
                >
                  <Tag className="w-3 h-3 text-phosphor" />
                  {t}
                </span>
              ))}
            </div>

            {article.externalCanonicalUrl && (
              <a
                href={article.externalCanonicalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono bg-bg-secondary border border-border-subtle hover:border-phosphor text-phosphor rounded-sm transition-colors"
              >
                <span>Verified Original on horus405.github.io</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </header>

        {/* Main Content + Sticky Table of Contents */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start border-t border-border-subtle pt-10">
          {/* Article Body */}
          <article className="lg:col-span-8 min-w-0">
            <MarkdownRenderer content={article.content} />
          </article>

          {/* Right Sidebar: Generated Table of Contents & Related Projects */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
            {toc.length > 0 && (
              <div className="bg-bg-secondary border border-border-subtle rounded-sm p-5 space-y-3">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-phosphor border-b border-border-subtle pb-2.5">
                  <List className="w-4 h-4" />
                  <span>Table of Contents</span>
                </div>
                <nav aria-label="Table of Contents" className="space-y-1.5 text-xs font-mono">
                  {toc.map((heading) => (
                    <a
                      key={heading.id}
                      href={`#${heading.id}`}
                      className={`block py-1 text-text-secondary hover:text-phosphor transition-colors ${
                        heading.level === 3 ? 'pl-4 text-[11px] text-text-muted' : ''
                      }`}
                    >
                      {heading.text}
                    </a>
                  ))}
                </nav>
              </div>
            )}

            {relatedProjects.length > 0 && (
              <div className="bg-bg-secondary border border-border-subtle rounded-sm p-5 space-y-3">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-amber border-b border-border-subtle pb-2.5">
                  <FolderGit2 className="w-4 h-4" />
                  <span>Related Portfolio Projects</span>
                </div>
                <div className="space-y-2.5">
                  {relatedProjects.map((prj) => (
                    <Link
                      key={prj.slug}
                      to={`/projects/${prj.slug}`}
                      className="block p-3 bg-bg-primary border border-border-subtle hover:border-phosphor rounded-sm space-y-1.5 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] text-text-muted">
                          {prj.id}
                        </span>
                        <StatusBadge status={prj.status} />
                      </div>
                      <h4 className="font-display text-xs sm:text-sm font-bold text-text-primary">
                        {prj.title}
                      </h4>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>

        {/* Previous / Next Article Navigation */}
        <nav
          aria-label="Article Pagination"
          className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t border-border-subtle pt-10"
        >
          {prevArticle ? (
            <Link
              to={`/blog/${prevArticle.slug}`}
              className="p-5 bg-bg-secondary border border-border-subtle hover:border-phosphor rounded-sm space-y-1 transition-colors"
            >
              <span className="inline-flex items-center gap-1 font-mono text-xs text-text-muted">
                <ArrowLeft className="w-3.5 h-3.5 text-phosphor" />
                PREVIOUS ARTICLE
              </span>
              <p className="font-display text-base font-bold text-text-primary">
                {prevArticle.title}
              </p>
            </Link>
          ) : (
            <div />
          )}

          {nextArticle && (
            <Link
              to={`/blog/${nextArticle.slug}`}
              className="p-5 bg-bg-secondary border border-border-subtle hover:border-phosphor rounded-sm space-y-1 md:text-right transition-colors"
            >
              <span className="inline-flex items-center md:justify-end gap-1 font-mono text-xs text-text-muted">
                NEXT ARTICLE
                <ArrowRight className="w-3.5 h-3.5 text-phosphor" />
              </span>
              <p className="font-display text-base font-bold text-text-primary">
                {nextArticle.title}
              </p>
            </Link>
          )}
        </nav>

        {/* Related Articles */}
        {relatedArticles.length > 0 && (
          <section className="border-t border-border-subtle pt-10 space-y-4">
            <h2 className="font-mono text-xs uppercase tracking-wider text-phosphor">
              FURTHER TECHNICAL READING
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {relatedArticles.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/blog/${rel.slug}`}
                  className="p-5 bg-bg-secondary border border-border-subtle hover:border-phosphor rounded-sm space-y-2 transition-colors"
                >
                  <div className="flex items-center justify-between text-xs font-mono text-text-muted">
                    <span>{rel.category}</span>
                    <span>{rel.readingTime}</span>
                  </div>
                  <h3 className="font-display text-base font-bold text-text-primary">
                    {rel.title}
                  </h3>
                  <p className="text-xs text-text-secondary line-clamp-2">
                    {rel.description}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
