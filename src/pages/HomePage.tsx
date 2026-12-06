import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Shield,
  Cpu,
  Compass,
  FolderGit2,
  BookOpen,
  Terminal,
  FileCode2,
  MapPin,
  Github,
  Mail,
} from 'lucide-react';
import { SITE_CONFIG } from '../content/siteConfig';
import { PROJECTS } from '../content/projects';
import { ARTICLES } from '../content/articles';
import { HeroSystemSchematic } from '../components/TechnicalDiagrams';
import { StatusBadge, ArticleKindBadge } from '../components/StatusBadge';
import { ScrollyWorkstation } from '../components/ScrollyWorkstation';

export const HomePage: React.FC = () => {
  const [viewMode, setViewMode] = useState<'scrolly' | 'editorial'>('scrolly');
  const featuredProjects = PROJECTS.filter((p) => p.featured);
  const latestArticles = ARTICLES.slice(0, 5);

  return (
    <div className="relative">
      {/* HUD View Mode Switcher (3D Scrollytelling Workstation vs. Editorial Dossier) */}
      <div className="fixed bottom-6 right-8 z-30 hidden sm:flex items-center gap-1 rounded-sm border border-[#292E29] bg-[#0B0D0C]/90 p-1 backdrop-blur-md shadow-lg font-mono text-[10px] tracking-widest uppercase">
        <button
          type="button"
          onClick={() => {
            setViewMode('scrolly');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className={`px-2.5 py-1 transition-colors ${
            viewMode === 'scrolly'
              ? 'bg-[#B8FF5C] text-[#0B0D0C] font-bold'
              : 'text-[#969D96] hover:text-[#E9ECE7]'
          }`}
        >
          3D Lab Scrolly
        </button>
        <button
          type="button"
          onClick={() => {
            setViewMode('editorial');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className={`px-2.5 py-1 transition-colors ${
            viewMode === 'editorial'
              ? 'bg-[#B8FF5C] text-[#0B0D0C] font-bold'
              : 'text-[#969D96] hover:text-[#E9ECE7]'
          }`}
        >
          Editorial Dossier
        </button>
      </div>

      {viewMode === 'scrolly' ? (
        <ScrollyWorkstation />
      ) : (
        <div className="space-y-24 pb-12">
      {/* =====================================================================
          5.1 HERO SECTION — Asymmetric Editorial & Technical Workstation
          ===================================================================== */}
      <section className="relative bg-lab-grid border-b border-border-subtle pt-10 pb-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Column: Editorial Typography & Identity Metadata */}
            <div className="lg:col-span-6 space-y-6">
              {/* Identity Metadata Header */}
              <div className="inline-flex flex-wrap items-center gap-2 px-3 py-1.5 bg-bg-secondary border border-border-subtle rounded-sm text-xs font-mono">
                <span className="w-2 h-2 rounded-full bg-phosphor" />
                <span className="font-bold text-text-primary">
                  {SITE_CONFIG.identity.handle}
                </span>
                <span className="text-border-strong">·</span>
                <span className="text-text-secondary">
                  {SITE_CONFIG.identity.roleLine}
                </span>
              </div>

              <div className="space-y-4">
                <p className="font-mono text-xs uppercase tracking-widest text-phosphor">
                  FOCUS // {SITE_CONFIG.identity.focusLine}
                </p>
                <h1 className="font-display text-4xl sm:text-5xl xl:text-6xl font-bold tracking-tight text-text-primary leading-[1.08]">
                  {SITE_CONFIG.identity.heroHeadline}
                </h1>
                <p className="text-base sm:text-lg text-text-secondary leading-relaxed max-w-xl">
                  {SITE_CONFIG.identity.heroSupporting}
                </p>
              </div>

              {/* Structured Identity Metadata Table */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1 font-mono text-xs">
                <div className="p-3 bg-bg-secondary border border-border-subtle rounded-sm">
                  <span className="block text-[10px] text-text-muted uppercase">
                    01 // IDENTITY
                  </span>
                  <span className="text-text-primary font-semibold">
                    {SITE_CONFIG.identity.handle} ({SITE_CONFIG.identity.fullName})
                  </span>
                </div>
                <div className="p-3 bg-bg-secondary border border-border-subtle rounded-sm">
                  <span className="block text-[10px] text-text-muted uppercase">
                    02 // INSTITUTION
                  </span>
                  <span className="text-text-primary font-semibold">
                    Alexandria Univ. · Eng.
                  </span>
                </div>
                <div className="p-3 bg-bg-secondary border border-border-subtle rounded-sm">
                  <span className="block text-[10px] text-text-muted uppercase">
                    03 // AEROSPACE TEAM
                  </span>
                  <span className="text-amber font-semibold">
                    Alex Eagles Member
                  </span>
                </div>
              </div>

              {/* Primary, Secondary, and Tertiary CTAs */}
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 px-5 py-3 text-xs sm:text-sm font-mono font-semibold uppercase tracking-wider bg-phosphor text-[#0B0D0C] hover:opacity-90 rounded-sm transition-opacity"
                >
                  <span>Explore My Work</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  to="/blog"
                  className="inline-flex items-center gap-2 px-5 py-3 text-xs sm:text-sm font-mono font-semibold uppercase tracking-wider bg-bg-secondary text-text-primary border border-border-strong hover:border-phosphor rounded-sm transition-colors"
                >
                  <BookOpen className="w-4 h-4 text-phosphor" />
                  <span>Read the Research</span>
                </Link>

                <Link
                  to="/autonomous"
                  className="inline-flex items-center gap-1.5 px-2 py-2 text-xs sm:text-sm font-mono text-amber hover:underline underline-offset-4"
                >
                  <span>Explore Drone Engineering</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Philosophy Footnote */}
              <blockquote className="pt-3 border-t border-border-subtle text-xs font-mono text-text-muted">
                PHILOSOPHY // "{SITE_CONFIG.identity.philosophy}"
              </blockquote>
            </div>

            {/* Right Column: Interactive Multi-Layer Technical Schematic */}
            <div className="lg:col-span-6">
              <HeroSystemSchematic />
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          5.2 THREE TECHNICAL PILLARS — Editorial Layout (Not 3 Identical Cards)
          ===================================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border-subtle pb-6">
          <div className="space-y-2">
            <span className="font-mono text-xs uppercase tracking-widest text-phosphor">
              01 // ARCHITECTURE OF DISCIPLINES
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-text-primary">
              Three Interconnected Engineering Pillars
            </h2>
          </div>
          <p className="text-sm text-text-secondary max-w-md">
            Connected by a common foundation: understanding complex systems from the inside —
            from raw ELF binaries to microcontroller PCBs and autonomous flight links.
          </p>
        </div>

        {/* Asymmetric Editorial Grid */}
        <div className="space-y-6">
          {/* Pillar 01: Primary Full-Width Editorial Spread — Security Research */}
          <div className="grid grid-cols-1 lg:grid-cols-12 bg-bg-secondary border border-border-subtle rounded-sm overflow-hidden">
            <div className="lg:col-span-7 p-6 sm:p-8 space-y-5 border-b lg:border-b-0 lg:border-r border-border-subtle">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-phosphor uppercase tracking-wider flex items-center gap-2">
                  <Shield className="w-4 h-4" />
                  PILLAR 01 // PRIMARY DIRECTION
                </span>
                <span className="font-mono text-[11px] text-text-muted">
                  OFFENSIVE &amp; DEFENSIVE LAB
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="font-display text-2xl font-bold text-text-primary">
                  Security Research &amp; Binary Analysis
                </h3>
                <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
                  Investigating software behavior, vulnerabilities, memory safety, application
                  security, and reverse engineering. Focused on how abstractions fail at the
                  boundary between user input, dynamic linkers, and process memory.
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {[
                  'Binary Exploitation',
                  'Reverse Engineering',
                  'ELF / PE Internals',
                  'GDB / pwndbg',
                  'IDA Pro & Ghidra',
                  'Web & API Security',
                  'Android IPC & Frida',
                  'LD_PRELOAD Hooking',
                ].map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 text-xs font-mono bg-bg-primary border border-border-subtle text-text-secondary rounded-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="pt-3 flex flex-wrap items-center gap-6 text-xs font-mono">
                <Link
                  to="/security"
                  className="inline-flex items-center gap-1.5 text-phosphor hover:underline"
                >
                  <span>Enter Security Research Lab</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  to="/projects?discipline=Security"
                  className="inline-flex items-center gap-1.5 text-text-secondary hover:text-text-primary"
                >
                  <span>View Security Projects</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  to="/blog?category=Binary+Exploitation"
                  className="inline-flex items-center gap-1.5 text-text-secondary hover:text-text-primary"
                >
                  <span>Read Security Write-ups</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Right Motif: Memory & Disassembly Trace */}
            <div className="lg:col-span-5 p-6 bg-bg-primary/70 font-mono text-xs flex flex-col justify-between space-y-4">
              <div className="flex items-center justify-between text-[11px] text-text-muted border-b border-border-subtle pb-2">
                <span>TRACE // ELF64 SYMBOL RESOLUTION</span>
                <span className="text-phosphor">x86-64 ABI</span>
              </div>
              <div className="space-y-1.5 text-[11px] leading-relaxed">
                <div className="text-text-muted">
                  0x401050 &lt;_start&gt;: xor ebp, ebp
                </div>
                <div className="text-phosphor">
                  0x401068 &lt;_start+24&gt;: lea rdi, [rip+0xd5] ; -&gt; main()
                </div>
                <div className="text-text-secondary">
                  0x40106f &lt;_start+31&gt;: call __libc_start_main@plt
                </div>
                <div className="text-amber">
                  0x401245 &lt;admin_backup_handler&gt;: ; struct-&gt;handler target
                </div>
              </div>
              <div className="p-2.5 bg-bg-secondary border border-border-subtle rounded-sm text-[11px] text-text-secondary">
                Verified Write-ups: <span className="text-phosphor">LD_PRELOAD Hooking</span> ·{' '}
                <span className="text-phosphor">ICMTC 2025 n1njaShop</span> ·{' '}
                <span className="text-phosphor">Stripped Binaries</span>
              </div>
            </div>
          </div>

          {/* Pillars 02 & 03: Two-Column Asymmetric Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Pillar 02: Embedded & Systems Engineering */}
            <div className="lg:col-span-6 bg-bg-secondary border border-border-subtle rounded-sm p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-phosphor uppercase tracking-wider flex items-center gap-2">
                    <Cpu className="w-4 h-4" />
                    PILLAR 02 // SYSTEMS &amp; HARDWARE
                  </span>
                  <span className="font-mono text-[11px] text-text-muted">
                    C · STM32 · ESP32 · PCB
                  </span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-bold text-text-primary">
                  Embedded &amp; Low-Level Systems Engineering
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  Working with C, Linux systems programming, virtual machine emulators,
                  microcontrollers, firmware, and custom multi-layer PCBs in Altium Designer.
                </p>

                {/* PCB / Register Motif */}
                <div className="p-3 bg-bg-primary border border-border-subtle rounded-sm font-mono text-[11px] space-y-1">
                  <div className="text-phosphor">
                    [CHIP-8 VM] 4KB RAM (0x000-0xFFF) · 16 Regs (V0-VF) · 60Hz Timers
                  </div>
                  <div className="text-amber">
                    [AE27-HW PCB] ESP32-S3-MINI-1 · FT231XQ-R · TL1963A 3.3V 1.5A LDO
                  </div>
                  <div className="text-text-secondary">
                    [BLUE PILL PCB] STM32F103C8T6 Cortex-M3 · 8MHz HSE · SWD Header
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {[
                    'C Programming',
                    'STM32F103',
                    'ESP32-S3',
                    'Altium Designer',
                    'CHIP-8 Emulator',
                    'ELF Parser',
                    'UART / SPI / I2C',
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 text-xs font-mono bg-bg-primary border border-border-subtle text-text-secondary rounded-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-border-subtle flex flex-wrap items-center gap-5 text-xs font-mono">
                <Link
                  to="/embedded"
                  className="inline-flex items-center gap-1.5 text-phosphor hover:underline"
                >
                  <span>Explore Embedded &amp; Hardware Lab</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  to="/projects?discipline=Embedded"
                  className="inline-flex items-center gap-1.5 text-text-secondary hover:text-text-primary"
                >
                  <span>Hardware Projects</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Pillar 03: Autonomous Systems & Drones */}
            <div className="lg:col-span-6 bg-bg-secondary border border-amber/30 rounded-sm p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-amber uppercase tracking-wider flex items-center gap-2">
                    <Compass className="w-4 h-4" />
                    PILLAR 03 // AEROSPACE &amp; ROBOTICS
                  </span>
                  <span className="font-mono text-[11px] text-amber">
                    ALEX EAGLES CONTEXT
                  </span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-bold text-text-primary">
                  Autonomous Systems &amp; Drone Engineering
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  Exploring drone engineering, flight-controller concepts, telemetry framing,
                  Software-In-The-Loop (SITL) simulation, multi-drone coordination, and resilient
                  communication security.
                </p>

                {/* Telemetry Vector Motif */}
                <div className="p-3 bg-bg-primary border border-amber/25 rounded-sm font-mono text-[11px] space-y-1">
                  <div className="text-amber">
                    [TELEMETRY LINK] Frame Integrity · 64-Packet Anti-Replay Bitmap
                  </div>
                  <div className="text-text-secondary">
                    [SITL PIPELINE] Sensor Bus -&gt; EKF Estimator -&gt; Failsafe Guard
                  </div>
                  <div className="text-phosphor">
                    [DRONE SECURITY] Replay Resistance · Parser Memory Safety
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {[
                    'Drone Telemetry',
                    'Flight Control Concepts',
                    'SITL Simulation',
                    'Drone Security',
                    'Sensor Integration',
                    'Swarm Coordination',
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 text-xs font-mono bg-bg-primary border border-border-subtle text-text-secondary rounded-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-border-subtle flex flex-wrap items-center gap-5 text-xs font-mono">
                <Link
                  to="/autonomous"
                  className="inline-flex items-center gap-1.5 text-amber hover:underline"
                >
                  <span>Enter Autonomous Systems Hub</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  to="/blog/uav-telemetry-framing-security"
                  className="inline-flex items-center gap-1.5 text-text-secondary hover:text-text-primary"
                >
                  <span>Read Telemetry Security Note</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          5.3 FEATURED PROJECTS — Technical Storytelling & Authentic Status
          ===================================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-border-subtle pb-6">
          <div className="space-y-2">
            <span className="font-mono text-xs uppercase tracking-widest text-phosphor">
              02 // SELECTED ENGINEERING &amp; RESEARCH ARTIFACTS
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-text-primary">
              Featured Projects &amp; System Architectures
            </h2>
          </div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-xs font-mono text-phosphor hover:underline"
          >
            <span>View All {PROJECTS.length} Projects &amp; Templates</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featuredProjects.map((project) => {
            const isAmber =
              project.disciplines.includes('Drones') ||
              project.disciplines.includes('Hardware');
            return (
              <article
                key={project.id}
                className="group bg-bg-secondary border border-border-subtle hover:border-border-strong rounded-sm p-6 flex flex-col justify-between space-y-5 transition-colors"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs text-text-muted">
                      {project.id} // {project.category}
                    </span>
                    <StatusBadge status={project.status} />
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-display text-xl font-bold text-text-primary group-hover:text-phosphor transition-colors">
                      <Link to={`/projects/${project.slug}`}>{project.title}</Link>
                    </h3>
                    <p className="text-sm text-text-secondary leading-relaxed">
                      {project.summary}
                    </p>
                  </div>

                  {/* Problem & Engineering Approach Summary */}
                  <div className="p-3.5 bg-bg-primary border border-border-subtle rounded-sm space-y-2 text-xs">
                    <div>
                      <span className="font-mono uppercase text-text-muted block text-[10px]">
                        PROBLEM STATEMENT
                      </span>
                      <p className="text-text-secondary line-clamp-2">
                        {project.problemStatement}
                      </p>
                    </div>
                    <div className="pt-1 border-t border-border-subtle/60">
                      <span className="font-mono uppercase text-text-muted block text-[10px]">
                        ENGINEERING APPROACH
                      </span>
                      <p className="text-text-secondary line-clamp-2">
                        {project.engineeringApproach}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 6).map((tech) => (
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
                    <span>Inspect Architecture &amp; Specs</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>

                  {project.repositoryUrl ? (
                    <a
                      href={project.repositoryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-text-secondary hover:text-text-primary"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>Source Repo ↗</span>
                    </a>
                  ) : (
                    <span className="text-text-muted text-[11px]">
                      {project.verificationBadge}
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* =====================================================================
          5.4 LATEST WRITING — Editorial Feed of Verified Articles & Lab Notes
          ===================================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-border-subtle pb-6">
          <div className="space-y-2">
            <span className="font-mono text-xs uppercase tracking-widest text-phosphor">
              03 // RESEARCH PUBLICATION &amp; WRITE-UPS
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-text-primary">
              Latest Technical Writing
            </h2>
          </div>
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-xs font-mono text-phosphor hover:underline"
          >
            <span>Open Complete Publication Archive</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="divide-y divide-border-subtle border border-border-subtle bg-bg-secondary rounded-sm">
          {latestArticles.map((article) => (
            <article
              key={article.slug}
              className="p-5 sm:p-6 hover:bg-bg-elevated/60 transition-colors flex flex-col lg:flex-row lg:items-center justify-between gap-6"
            >
              <div className="space-y-2.5 max-w-3xl">
                <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono">
                  <span className="text-text-muted">{article.publishedAt}</span>
                  <span className="text-border-strong">·</span>
                  <span className="text-phosphor">{article.category}</span>
                  <span className="text-border-strong">·</span>
                  <span className="text-text-muted">{article.readingTime}</span>
                  <ArticleKindBadge kind={article.entryType} />
                </div>

                <h3 className="font-display text-lg sm:text-xl font-bold text-text-primary">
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

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {article.tags.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 text-[11px] font-mono bg-bg-primary border border-border-subtle text-text-muted rounded-sm"
                    >
                      #{t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="shrink-0 flex lg:flex-col items-end justify-between gap-3">
                <Link
                  to={`/blog/${article.slug}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-mono bg-bg-primary border border-border-subtle hover:border-phosphor text-text-primary rounded-sm transition-colors"
                >
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5 text-phosphor" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* =====================================================================
          5.5 CURRENT FOCUS — Editable "Currently Exploring" (No Fake Progress)
          ===================================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-border-subtle pb-6">
          <div className="space-y-2">
            <span className="font-mono text-xs uppercase tracking-widest text-amber">
              04 // ACTIVE LABORATORY PRIORITIES
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-text-primary">
              Currently Exploring
            </h2>
          </div>
          <Link
            to="/journal"
            className="inline-flex items-center gap-2 text-xs font-mono text-amber hover:underline"
          >
            <span>Inspect Chronological Lab Journal</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {SITE_CONFIG.currentlyExploring.map((item) => (
            <div
              key={item.id}
              className="bg-bg-secondary border border-border-subtle rounded-sm p-5 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between font-mono text-[11px]">
                  <span className="text-text-muted">{item.id}</span>
                  <span
                    className={`px-2 py-0.5 border rounded-sm ${
                      item.accent === 'amber'
                        ? 'border-amber/40 bg-amber-surface text-amber'
                        : 'border-phosphor/40 bg-phosphor-surface text-phosphor'
                    }`}
                  >
                    {item.status}
                  </span>
                </div>

                <h3 className="font-display text-base font-bold text-text-primary">
                  {item.domain}
                </h3>

                <p className="text-xs text-text-secondary leading-relaxed">
                  {item.summary}
                </p>
              </div>

              <div className="space-y-3 pt-3 border-t border-border-subtle">
                <div className="flex flex-wrap gap-1">
                  {item.tools.map((tool) => (
                    <span
                      key={tool}
                      className="px-1.5 py-0.5 text-[10px] font-mono bg-bg-primary text-text-muted border border-border-subtle rounded-sm"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
                <Link
                  to={item.relatedLink}
                  className="inline-flex items-center gap-1 text-xs font-mono text-text-primary hover:text-phosphor"
                >
                  <span>View Domain Notes</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =====================================================================
          5.6 CONTACT PREVIEW — Clean Invitation for Technical Collaboration
          ===================================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="bg-bg-secondary border border-border-strong rounded-sm p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-3">
            <span className="font-mono text-xs uppercase tracking-widest text-phosphor">
              05 // COLLABORATION &amp; OPPORTUNITIES
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-text-primary">
              Open to Technical Discussions, Research Exchanges &amp; Engineering Internships
            </h2>
            <p className="text-sm sm:text-base text-text-secondary leading-relaxed max-w-2xl">
              Whether you are recruiting for cybersecurity and low-level systems roles,
              collaborating on embedded STM32/ESP32 hardware, or exploring autonomous UAV
              telemetry and security, feel free to reach out directly.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-mono font-semibold uppercase tracking-wider bg-phosphor text-[#0B0D0C] rounded-sm hover:opacity-90 transition-opacity"
            >
              <Mail className="w-4 h-4" />
              <span>Open Contact &amp; Verified Links</span>
            </Link>
            <a
              href={SITE_CONFIG.verifiedLinks.github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-mono font-semibold uppercase tracking-wider bg-bg-primary text-text-primary border border-border-subtle hover:border-phosphor rounded-sm transition-colors"
            >
              <Github className="w-4 h-4 text-phosphor" />
              <span>GitHub // @HORUS405</span>
            </a>
          </div>
        </div>
      </section>
        </div>
      )}
    </div>
  );
};
