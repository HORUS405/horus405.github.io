import React, { useState, Suspense, lazy } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Github,
  BookOpen,
  Mail,
  Shield,
  Cpu,
  Terminal,
  Globe,
  Layers,
  CheckCircle2,
  FlaskConical,
  Clock,
} from 'lucide-react';
import { SITE_CONFIG } from '../content/siteConfig';
import { PROJECTS } from '../content/projects';
import { ARTICLES } from '../content/articles';
import { sortArticlesByDate } from '../utils/articles';

const ScrollyWorkstation = lazy(() =>
  import('../components/ScrollyWorkstation').then((m) => ({ default: m.ScrollyWorkstation }))
);

const SELECTED_PROJECT_SLUGS = [
  'chip8-emulator-c',
  'mars-ops-colony-simulator',
  'c-bank-management-system',
  'autorat-recon-automation',
];

const RESEARCH_AREAS = [
  {
    index: '01',
    title: 'Binary Exploitation & Reverse Engineering',
    description:
      'Memory corruption mechanics, struct function-pointer hijacking, ELF/PE binary anatomy, symbol recovery in stripped binaries, and static/dynamic analysis in IDA Pro, Ghidra, and GDB.',
    accent: 'green' as const,
    icon: Shield,
    primaryLink: { label: 'Security Research', to: '/security' },
    links: [
      { label: 'n1njaShop v1.0 (ICMTC 2025)', to: '/blog/n1njashop-icmtc-2025' },
      { label: 'Stripped vs. Unstripped ELF', to: '/blog/stripped-and-unstripped-binaries' },
      { label: 'Windows PE Format Internals', to: '/blog/what-is-pe' },
    ],
  },
  {
    index: '02',
    title: 'Systems & Linux Internals',
    description:
      'Dynamic linking (PLT/GOT), LD_PRELOAD runtime interposition, virtual machine emulation, modular C systems programming, and custom ELF64 header parsing.',
    accent: 'green' as const,
    icon: Terminal,
    primaryLink: { label: 'Systems Projects', to: '/projects?discipline=Systems' },
    links: [
      { label: 'LD_PRELOAD Function Hooking', to: '/blog/ld-preload-hooking' },
      { label: 'ELF PLT / GOT Dynamic Linking', to: '/blog/elf-got-plt-dynamic-linking' },
      { label: 'CHIP-8 Virtual Machine in C', to: '/projects/chip8-emulator-c' },
    ],
  },
  {
    index: '03',
    title: 'Application Security',
    description:
      'Authorized web, API, and Android IPC security analysis — SSRF chaining, gRPC introspection, automated recon tooling, and exported Android component auditing.',
    accent: 'green' as const,
    icon: Globe,
    primaryLink: { label: 'Explore Findings', to: '/security' },
    links: [
      { label: 'HTB Sau (SSRF & Escalation)', to: '/blog/htb-sau-walkthrough' },
      { label: 'HTB PC (gRPC & SQLi)', to: '/blog/htb-pc-walkthrough' },
      { label: 'Android IPC Security Labs', to: '/projects/android-security-experiments' },
    ],
  },
  {
    index: '04',
    title: 'Embedded Systems & Autonomous Engineering',
    description:
      'STM32/ESP32 microcontroller bring-up, sensor buses (UART/I2C/SPI), UAV telemetry framing with modular anti-replay verification, and SITL simulation concepts with Alex Eagles.',
    accent: 'amber' as const,
    icon: Cpu,
    primaryLink: { label: 'Embedded & UAV', to: '/autonomous' },
    links: [
      { label: 'UAV Telemetry Anti-Replay Study', to: '/blog/uav-telemetry-framing-security' },
      { label: 'ESP32-S3 Hardware Architecture Note', to: '/blog/esp32-s3-usbc-hardware-architecture' },
      { label: 'Embedded Flight-System Labs', to: '/projects/embedded-flight-system-experiments' },
    ],
  },
];

function StatusPill({ status }: { status: string }) {
  if (status === 'Completed') {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-mono bg-phosphor-surface text-phosphor border border-phosphor/30 rounded-sm">
        <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
        <span>Built &amp; Tested</span>
      </span>
    );
  }
  if (status === 'Experimental') {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-mono bg-sky-500/10 text-sky-300 border border-sky-400/30 rounded-sm">
        <FlaskConical className="w-3 h-3" aria-hidden="true" />
        <span>Experimental</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-mono bg-amber-surface text-amber border border-amber/30 rounded-sm">
      <Clock className="w-3 h-3" aria-hidden="true" />
      <span>{status}</span>
    </span>
  );
}

export const HomePage: React.FC = () => {
  const [viewMode, setViewMode] = useState<'scrolly' | 'editorial'>('scrolly');

  const selectedProjects = SELECTED_PROJECT_SLUGS.map((slug) =>
    PROJECTS.find((p) => p.slug === slug)
  ).filter((p): p is NonNullable<typeof p> => Boolean(p));

  const latestArticles = sortArticlesByDate(ARTICLES).slice(0, 5);

  const viewSwitcher = (
    <div
      className="fixed bottom-3 right-3 sm:bottom-6 sm:right-6 z-40 flex items-center gap-1 rounded-sm border border-border-strong bg-bg-primary/95 p-1 backdrop-blur-md shadow-lg font-mono text-[10px] sm:text-[11px] uppercase tracking-wider"
      role="group"
      aria-label="Homepage view mode"
    >
      <button
        type="button"
        onClick={() => {
          setViewMode('scrolly');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        className={`px-2.5 py-1 rounded-sm transition-colors ${
          viewMode === 'scrolly'
            ? 'bg-phosphor text-[#0B0D0C] font-semibold'
            : 'text-text-secondary hover:text-text-primary'
        }`}
      >
        3D Lab
      </button>
      <button
        type="button"
        onClick={() => {
          setViewMode('editorial');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        className={`px-2.5 py-1 rounded-sm transition-colors ${
          viewMode === 'editorial'
            ? 'bg-phosphor text-[#0B0D0C] font-semibold'
            : 'text-text-secondary hover:text-text-primary'
        }`}
      >
        Editorial
      </button>
    </div>
  );

  if (viewMode === 'scrolly') {
    return (
      <div className="relative">
        {viewSwitcher}
        <Suspense
          fallback={
            <div className="min-h-screen flex items-center justify-center bg-[#0B0D0C] font-mono text-xs text-text-muted">
              Initializing HORUS405 Eagle &amp; Drone 3D Workstation...
            </div>
          }
        >
          <ScrollyWorkstation />
        </Suspense>
      </div>
    );
  }

  return (
    <div className="relative pb-20 space-y-20 sm:space-y-24">
      {viewSwitcher}
      {/* =====================================================================
          HERO SECTION — Technical Research Dossier
          ===================================================================== */}
      <section className="border-b border-border-subtle bg-lab-grid">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left: Editorial Hero Copy */}
            <div className="lg:col-span-8 space-y-6">
              <p className="font-mono text-xs uppercase tracking-widest text-phosphor">
                AHMED KHALED / ENGINEERING STUDENT
              </p>

              <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.25rem] font-bold tracking-tight text-text-primary leading-[1.08]">
                {SITE_CONFIG.identity.heroHeadline}
              </h1>

              <p className="text-base sm:text-lg text-text-secondary leading-relaxed max-w-2xl">
                {SITE_CONFIG.identity.heroSupporting}
              </p>

              {/* Primary Actions */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-mono font-semibold bg-phosphor text-[#0B0D0C] hover:opacity-90 rounded-sm transition-opacity"
                >
                  <span>Explore Selected Work</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>

                <Link
                  to="/security"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-mono font-medium bg-bg-secondary text-text-primary border border-border-strong hover:border-phosphor rounded-sm transition-colors"
                >
                  <BookOpen className="w-4 h-4 text-phosphor" aria-hidden="true" />
                  <span>Read Research</span>
                </Link>

                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-mono text-text-secondary hover:text-text-primary border border-border-subtle hover:border-border-strong rounded-sm transition-colors"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>Contact</span>
                </Link>
              </div>

              {/* Verified External Links Row */}
              <div className="pt-4 border-t border-border-subtle flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-mono text-text-muted">
                <a
                  href={SITE_CONFIG.verifiedLinks.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-text-secondary hover:text-phosphor transition-colors"
                >
                  <Github className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>github.com/HORUS405</span>
                </a>
                <a
                  href={SITE_CONFIG.verifiedLinks.linkedIn.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-text-secondary hover:text-phosphor transition-colors"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                </a>
                <a
                  href={SITE_CONFIG.verifiedLinks.hackTheBox.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-text-secondary hover:text-phosphor transition-colors"
                >
                  <span>Hack The Box</span>
                  <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                </a>
                <a
                  href={SITE_CONFIG.verifiedLinks.tryHackMe.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-text-secondary hover:text-phosphor transition-colors"
                >
                  <span>TryHackMe</span>
                  <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right: Restrained Dossier Metadata Card */}
            <aside className="lg:col-span-4 bg-bg-secondary border border-border-subtle rounded-sm p-5 sm:p-6 space-y-5">
              <div className="flex items-center justify-between border-b border-border-subtle pb-3">
                <span className="font-mono text-[11px] uppercase tracking-widest text-text-muted">
                  RESEARCHER PROFILE
                </span>
                <span className="font-mono text-[11px] text-phosphor">HORUS405</span>
              </div>

              <dl className="space-y-3.5 text-xs font-mono">
                <div>
                  <dt className="text-text-muted uppercase text-[10px]">Institution</dt>
                  <dd className="text-text-primary mt-0.5">
                    Faculty of Engineering, Alexandria University
                  </dd>
                </div>
                <div>
                  <dt className="text-text-muted uppercase text-[10px]">Primary Focus</dt>
                  <dd className="text-text-primary mt-0.5">
                    Binary Exploitation · Reverse Engineering · Systems Programming
                  </dd>
                </div>
                <div>
                  <dt className="text-text-muted uppercase text-[10px]">Secondary Engineering</dt>
                  <dd className="text-amber mt-0.5">
                    Embedded Hardware (STM32/ESP32) · UAV Systems (Alex Eagles)
                  </dd>
                </div>
                <div>
                  <dt className="text-text-muted uppercase text-[10px]">Location</dt>
                  <dd className="text-text-primary mt-0.5">Alexandria, Egypt</dd>
                </div>
              </dl>

              <div className="pt-3 border-t border-border-subtle flex items-center justify-between gap-2">
                <span className="text-[11px] font-mono text-text-muted">
                  Interactive 3D Lab View
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setViewMode('scrolly');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-mono text-text-secondary hover:text-phosphor bg-bg-primary border border-border-subtle hover:border-phosphor rounded-sm transition-colors"
                >
                  <Layers className="w-3 h-3" aria-hidden="true" />
                  <span>Open 3D Lab</span>
                </button>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SELECTED WORK (4 Verified Projects)
          ===================================================================== */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-border-subtle pb-5">
          <div className="space-y-1.5">
            <span className="font-mono text-xs uppercase tracking-widest text-phosphor">
              01 // SELECTED WORK
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-text-primary">
              Built &amp; Verified Engineering Projects
            </h2>
          </div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-phosphor hover:underline shrink-0"
          >
            <span>View All Projects</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {selectedProjects.map((project) => (
            <article
              key={project.id}
              className="bg-bg-secondary border border-border-subtle hover:border-border-strong rounded-sm p-6 flex flex-col justify-between space-y-5 transition-colors"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-text-muted uppercase">
                    {project.category}
                  </span>
                  <StatusPill status={project.status} />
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
                  {project.technologies.slice(0, 5).map((tech) => (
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
                  <span>Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>

                {project.repositoryUrl && (
                  <a
                    href={project.repositoryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-text-secondary hover:text-text-primary transition-colors"
                  >
                    <Github className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Source</span>
                    <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* =====================================================================
          RESEARCH AREAS (4 Structured Technical Domains)
          ===================================================================== */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-border-subtle pb-5">
          <div className="space-y-1.5">
            <span className="font-mono text-xs uppercase tracking-widest text-phosphor">
              02 // RESEARCH AREAS
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-text-primary">
              Core Domains of Investigation
            </h2>
          </div>
          <Link
            to="/security"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-phosphor hover:underline shrink-0"
          >
            <span>Open Security Research</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {RESEARCH_AREAS.map((area) => {
            const Icon = area.icon;
            const isAmber = area.accent === 'amber';
            return (
              <div
                key={area.index}
                className="bg-bg-secondary border border-border-subtle rounded-sm p-6 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider ${
                        isAmber ? 'text-amber' : 'text-phosphor'
                      }`}
                    >
                      <Icon className="w-4 h-4" aria-hidden="true" />
                      <span>Domain {area.index}</span>
                    </span>
                    <Link
                      to={area.primaryLink.to}
                      className="text-xs font-mono text-text-muted hover:text-text-primary inline-flex items-center gap-1"
                    >
                      <span>{area.primaryLink.label}</span>
                      <ArrowRight className="w-3 h-3" aria-hidden="true" />
                    </Link>
                  </div>

                  <h3 className="font-display text-lg sm:text-xl font-bold text-text-primary">
                    {area.title}
                  </h3>

                  <p className="text-sm text-text-secondary leading-relaxed">
                    {area.description}
                  </p>
                </div>

                <ul className="pt-3 border-t border-border-subtle space-y-1.5 text-xs font-mono">
                  {area.links.map((item) => (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        className="inline-flex items-center gap-1.5 text-text-secondary hover:text-phosphor transition-colors"
                      >
                        <span className={isAmber ? 'text-amber' : 'text-phosphor'}>→</span>
                        <span>{item.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {/* =====================================================================
          LATEST WRITING (5 Genuinely Newest Articles Sorted by Date)
          ===================================================================== */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-border-subtle pb-5">
          <div className="space-y-1.5">
            <span className="font-mono text-xs uppercase tracking-widest text-phosphor">
              03 // LATEST WRITING
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-text-primary">
              Recent Technical Articles &amp; Write-ups
            </h2>
          </div>
          <Link
            to="/blog"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-phosphor hover:underline shrink-0"
          >
            <span>All {ARTICLES.length} Articles</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="divide-y divide-border-subtle border-t border-b border-border-subtle">
          {latestArticles.map((article) => (
            <article
              key={article.slug}
              className="py-5 flex flex-col md:flex-row md:items-baseline justify-between gap-3"
            >
              <div className="space-y-1.5 max-w-3xl">
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-text-muted">
                  <time dateTime={article.publishedAt}>{article.publishedAt}</time>
                  <span>·</span>
                  <span className="text-phosphor">{article.category}</span>
                  <span>·</span>
                  <span>{article.readingTime}</span>
                </div>
                <h3 className="font-display text-lg font-bold text-text-primary">
                  <Link
                    to={`/blog/${article.slug}`}
                    className="hover:text-phosphor transition-colors"
                  >
                    {article.title}
                  </Link>
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {article.description}
                </p>
              </div>

              <Link
                to={`/blog/${article.slug}`}
                className="inline-flex items-center gap-1.5 text-xs font-mono text-phosphor font-semibold hover:underline shrink-0"
              >
                <span>Read</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* =====================================================================
          CURRENT FOCUS
          ===================================================================== */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="border-b border-border-subtle pb-4 space-y-1.5">
          <span className="font-mono text-xs uppercase tracking-widest text-phosphor">
            04 // CURRENT FOCUS
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-text-primary">
            Active Study &amp; Engineering Tracks
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SITE_CONFIG.currentlyExploring.map((item) => (
            <Link
              key={item.id}
              to={item.relatedLink}
              className="bg-bg-secondary border border-border-subtle hover:border-border-strong rounded-sm p-5 space-y-2.5 transition-colors block"
            >
              <span
                className={`font-mono text-[10px] uppercase tracking-wider block ${
                  item.accent === 'amber' ? 'text-amber' : 'text-phosphor'
                }`}
              >
                {item.status}
              </span>
              <h3 className="font-display text-base font-bold text-text-primary leading-snug">
                {item.domain}
              </h3>
              <p className="text-xs text-text-secondary leading-relaxed line-clamp-3">
                {item.summary}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};
