import { ArticleEntry } from '../types/content';

/**
 * Safely parses an ISO-like date string (YYYY-MM-DD) into a UTC timestamp.
 * Returns -Infinity for missing or invalid dates so undated items sort last.
 */
export function parseArticleDate(dateStr?: string): number {
  if (!dateStr || typeof dateStr !== 'string') return Number.NEGATIVE_INFINITY;
  const trimmed = dateStr.trim();
  if (!trimmed) return Number.NEGATIVE_INFINITY;
  const parsed = Date.parse(trimmed);
  return Number.isNaN(parsed) ? Number.NEGATIVE_INFINITY : parsed;
}

/**
 * Returns a new array of articles sorted newest-first by publishedAt.
 * Ties break deterministically by slug.
 */
export function sortArticlesByDate(articles: readonly ArticleEntry[]): ArticleEntry[] {
  return [...articles].sort((a, b) => {
    const diff = parseArticleDate(b.publishedAt) - parseArticleDate(a.publishedAt);
    if (diff !== 0) return diff;
    return a.slug.localeCompare(b.slug);
  });
}

/**
 * Maps legacy Jekyll `/posts/<slug>/` paths to current `/blog/<slug>` routes.
 */
export const LEGACY_POST_REDIRECTS: Record<string, string> = {
  'ld_preload-hooking': '/blog/ld-preload-hooking',
  'n1njashop-v1.0-web-challengewriteup-icmtc-2025': '/blog/n1njashop-icmtc-2025',
  'stripped-and-unstripped-binaries': '/blog/stripped-and-unstripped-binaries',
  'sau-walkthrough': '/blog/htb-sau-walkthrough',
  'pc-walkthrough': '/blog/htb-pc-walkthrough',
  'what-is-pe': '/blog/what-is-pe',
  'what-is-pe-1': '/blog/what-is-pe',
};
