# HORUS405 — Cybersecurity Research, Low-Level Systems & Autonomous Engineering Portfolio

Production-quality personal portfolio, technical research publication, embedded hardware workbench, and autonomous drone engineering showcase for **HORUS405 (Ahmed Khaled)** — Faculty of Engineering, Alexandria University.

> *"Understand the system. Investigate its boundaries. Build it. Test it. Document what you discover."*

---

## Architecture & Directory Structure

```text
d:\website\
├── public/
│   ├── favicon.svg              # Abstract geometric Horus reticle emblem
│   ├── feed.xml                 # RSS 2.0 Technical Publication Feed
│   ├── robots.txt               # Crawler configuration
│   └── sitemap.xml              # Complete XML Sitemap
├── src/
│   ├── content/                 # Content-Driven Configuration (Separated from UI)
│   │   ├── articles/            # Standalone Markdown (.md) Research Articles
│   │   │   ├── ld-preload-hooking.md
│   │   │   ├── n1njashop-icmtc-2025.md
│   │   │   ├── stripped-and-unstripped-binaries.md
│   │   │   ├── elf-got-plt-dynamic-linking.md
│   │   │   ├── esp32-s3-usbc-hardware-architecture.md
│   │   │   ├── uav-telemetry-framing-security.md
│   │   │   ├── htb-sau-walkthrough.md
│   │   │   └── htb-pc-walkthrough.md
│   │   ├── articles.ts          # Article metadata registry & reading-time estimator
│   │   ├── projects.ts          # Portfolio projects, Altium BOMs & Drone templates (A-E)
│   │   ├── securityTopics.ts    # 6 Security Research domains (Published vs Lab Notes)
│   │   ├── journal.ts           # Chronological Engineering Journal entries
│   │   └── siteConfig.ts        # Identity, Alex Eagles context, Currently Exploring & Toolbox
│   ├── components/
│   │   ├── HorusEmblem.tsx      # Geometric Horus falcon-eye vector emblem
│   │   ├── Navbar.tsx           # Responsive navigation, Command Palette trigger & Theme toggle
│   │   ├── Footer.tsx           # Swiss editorial footer & ethics statement
│   │   ├── CommandPalette.tsx   # Global Ctrl+K / Cmd+K quick navigation & search
│   │   ├── TechnicalDiagrams.tsx# Interactive Hero schematic & SVG architecture diagrams
│   │   ├── MarkdownRenderer.tsx # Syntax highlighter, Copy buttons, Callouts, Tables & Math
│   │   └── StatusBadge.tsx      # Completed / In Progress / Experimental / Planned badges
│   └── pages/
│       ├── HomePage.tsx
│       ├── ProjectsPage.tsx
│       ├── ProjectDetailPage.tsx
│       ├── SecurityResearchPage.tsx
│       ├── EmbeddedSystemsPage.tsx
│       ├── AutonomousSystemsPage.tsx
│       ├── BlogPage.tsx
│       ├── ArticlePage.tsx
│       ├── JournalPage.tsx
│       ├── AboutPage.tsx
│       ├── ContactPage.tsx
│       └── NotFoundPage.tsx
├── scripts/
│   └── generate-static-meta.mjs # Static route pre-generator for GitHub Pages (dist/)
├── dist/                        # Compiled production bundle ready for static deployment
└── serve.py                     # Instant zero-dependency local server for Windows/Linux
```

---

## Running & Building the Website

### 1. Instant Local Preview (Windows PowerShell)
A pre-compiled production build is located in `dist/` and can be served immediately via Python:
```powershell
python serve.py
# Open http://localhost:4173
```

### 2. Development & Rebuild (Node.js / WSL)
```bash
npm run dev      # Start Vite development server on http://localhost:5173
npm run build    # Type-check and compile production static bundle into dist/
```

---

## Adding or Updating Content

1. **Adding a New Blog Article**:
   - Create a `.md` file in `src/content/articles/` using the 12-section research template.
   - Register its metadata entry in `src/content/articles.ts`.
2. **Updating "Currently Exploring" or Toolbox Statuses**:
   - Edit `currentlyExploring` or `TOOLBOX_GROUPS` in `src/content/siteConfig.ts`.
3. **Updating Alex Eagles Role or Project Statuses**:
   - Edit `SITE_CONFIG.alexEagles` in `src/content/siteConfig.ts` or update project status badges (`Completed`, `In Progress`, `Experimental`, `Planned`) in `src/content/projects.ts`.
