import fs from 'node:fs';
import path from 'node:path';

const BASE_URL = 'https://horus405.github.io';
const OG_IMAGE = `${BASE_URL}/og-preview.svg`;
const distDir = path.resolve('dist');
const indexHtmlPath = path.join(distDir, 'index.html');

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function extractEntries(tsPath, fieldForDesc) {
  const src = fs.readFileSync(tsPath, 'utf-8');
  const results = [];
  const regex = new RegExp(
    `slug:\\s*'([^']+)'[\\s\\S]*?${fieldForDesc}:\\s*(?:\\n\\s*)?'([^']+)'`,
    'g'
  );
  // Extract title + slug + summary/description cleanly per object block
  const blocks = src.split(/\n  \{\n/);
  for (const block of blocks.slice(1)) {
    const slugMatch = block.match(/slug:\s*'([^']+)'/);
    const titleMatch = block.match(/title:\s*(?:\n\s*)?'([^']+)'/);
    const descMatch = block.match(new RegExp(`${fieldForDesc}:\\s*(?:\\n\\s*)?'([^']+)'`));
    if (slugMatch && titleMatch) {
      results.push({
        slug: slugMatch[1],
        title: titleMatch[1],
        description: descMatch ? descMatch[1] : titleMatch[1],
      });
    }
  }
  return results;
}

function injectRouteMeta(templateHtml, { route, title, description, ogType = 'website' }) {
  const canonical = route ? `${BASE_URL}/${route}` : `${BASE_URL}/`;
  const safeTitle = escapeHtml(title);
  const safeDesc = escapeHtml(description);

  return templateHtml
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
    .replace(
      /<meta\s+name="description"[\s\S]*?\/>/,
      `<meta name="description" content="${safeDesc}" />`
    )
    .replace(
      /<link\s+rel="canonical"[\s\S]*?\/>/,
      `<link rel="canonical" href="${canonical}" />`
    )
    .replace(
      /<meta\s+property="og:type"[\s\S]*?\/>/,
      `<meta property="og:type" content="${ogType}" />`
    )
    .replace(
      /<meta\s+property="og:title"[\s\S]*?\/>/,
      `<meta property="og:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+property="og:description"[\s\S]*?\/>/,
      `<meta property="og:description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+property="og:url"[\s\S]*?\/>/,
      `<meta property="og:url" content="${canonical}" />`
    )
    .replace(
      /<meta\s+property="og:image"[\s\S]*?\/>/,
      `<meta property="og:image" content="${OG_IMAGE}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"[\s\S]*?\/>/,
      `<meta name="twitter:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"[\s\S]*?\/>/,
      `<meta name="twitter:description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+name="twitter:image"[\s\S]*?\/>/,
      `<meta name="twitter:image" content="${OG_IMAGE}" />`
    );
}

if (fs.existsSync(indexHtmlPath)) {
  const baseHtml = fs.readFileSync(indexHtmlPath, 'utf-8');

  // Create 404.html fallback for SPA routing on GitHub Pages
  fs.writeFileSync(path.join(distDir, '404.html'), baseHtml, 'utf-8');

  const topRoutes = [
    {
      route: 'projects',
      title: 'Selected Work & Engineering Projects | HORUS405',
      description:
        'Verified software systems, security tooling, embedded experiments, and planned autonomous system architectures by Ahmed Khaled (HORUS405).',
    },
    {
      route: 'security',
      title: 'Security Research & Binary Analysis | HORUS405',
      description:
        'Independent research in binary exploitation, reverse engineering, Linux internals, application security, and Android IPC analysis.',
    },
    {
      route: 'embedded',
      title: 'Embedded Systems & Hardware Engineering | HORUS405',
      description:
        'Microcontroller firmware, STM32/ESP32 experimentation, and hardware engineering notes by Ahmed Khaled (HORUS405).',
    },
    {
      route: 'autonomous',
      title: 'Autonomous Systems & UAV Engineering | HORUS405',
      description:
        'UAV telemetry framing, SITL simulation studies, and autonomous systems engineering work.',
    },
    {
      route: 'blog',
      title: 'Technical Writing & Research Articles | HORUS405',
      description:
        'Security write-ups, reverse engineering analyses, CTF walkthroughs, and systems engineering articles.',
    },
    {
      route: 'journal',
      title: 'Research Journal & Lab Notes | HORUS405',
      description:
        'Chronological engineering notes and laboratory observations across binary analysis, Linux internals, and embedded systems.',
    },
    {
      route: 'about',
      title: 'About Ahmed Khaled (HORUS405)',
      description:
        'Academic background at Alexandria University, technical focus, engineering philosophy, and evidence-backed skills.',
    },
    {
      route: 'contact',
      title: 'Contact & Verified Links | HORUS405',
      description:
        'Verified GitHub, security research profiles, and direct email contact for Ahmed Khaled (HORUS405).',
    },
  ];

  const projects = extractEntries(path.resolve('src/content/projects.ts'), 'summary');
  const articles = extractEntries(path.resolve('src/content/articles.ts'), 'description');

  const allRoutes = [
    ...topRoutes,
    ...projects.map((p) => ({
      route: `projects/${p.slug}`,
      title: `${p.title} | HORUS405`,
      description: p.description,
    })),
    ...articles.map((a) => ({
      route: `blog/${a.slug}`,
      title: `${a.title} | HORUS405`,
      description: a.description,
      ogType: 'article',
    })),
  ];

  for (const entry of allRoutes) {
    const routeDir = path.join(distDir, entry.route);
    fs.mkdirSync(routeDir, { recursive: true });
    fs.writeFileSync(
      path.join(routeDir, 'index.html'),
      injectRouteMeta(baseHtml, entry),
      'utf-8'
    );
  }

  console.log(
    `[generate-static-meta] Generated 404.html and ${allRoutes.length} route entrypoints with unique SEO/OG metadata in dist/`
  );
}
