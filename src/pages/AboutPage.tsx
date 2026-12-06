import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, ArrowRight, CheckCircle2, ExternalLink } from 'lucide-react';
import { SITE_CONFIG, TOOLBOX_GROUPS } from '../content/siteConfig';
import { HorusEmblem } from '../components/HorusEmblem';

const SKILL_TIERS = [
  {
    id: 'hands-on',
    title: 'Hands-On Experience',
    subtitle: 'Applied directly in built repositories, firmware, or published write-ups.',
    statuses: ['Used in Projects'],
    accent: 'text-phosphor',
  },
  {
    id: 'working',
    title: 'Working Knowledge',
    subtitle: 'Practiced regularly across security laboratories, CTFs, and coursework.',
    statuses: ['Practiced in Labs'],
    accent: 'text-text-primary',
  },
  {
    id: 'learning',
    title: 'Currently Learning',
    subtitle: 'Active study tracks and emerging engineering areas.',
    statuses: ['Actively Learning', 'Currently Exploring'],
    accent: 'text-amber',
  },
];

export const AboutPage: React.FC = () => {
  const allSkills = TOOLBOX_GROUPS.flatMap((group) =>
    group.items.map((item) => ({ ...item, groupTitle: group.title }))
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-16">
      {/* Biography & Engineering Identity */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start border-b border-border-subtle pb-12">
        <div className="lg:col-span-7 space-y-6">
          <span className="font-mono text-xs uppercase tracking-widest text-phosphor block">
            ABOUT // AHMED KHALED (HORUS405)
          </span>

          <h1 className="font-display text-3xl sm:text-5xl font-bold text-text-primary tracking-tight">
            Ahmed Khaled
          </h1>

          <p className="font-mono text-xs sm:text-sm text-amber flex items-center gap-2">
            <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{SITE_CONFIG.identity.university} · Alexandria, Egypt</span>
          </p>

          <div className="space-y-4 text-sm sm:text-base text-text-secondary leading-relaxed">
            <p>
              I am an engineering student at the{' '}
              <strong className="text-text-primary">
                Faculty of Engineering, Alexandria University
              </strong>{' '}
              exploring software security and low-level systems through binary exploitation,
              reverse engineering, and hands-on systems programming.
            </p>
            <p>
              My focus is understanding how software and hardware actually execute beneath
              surface abstractions — how C compiles into ELF/PE binaries and dynamic linker
              tables, how memory corruption and logic flaws emerge across trust boundaries,
              and how microcontrollers interface with sensors and communication links.
            </p>
            <p>
              Alongside independent security research and CTF participation, I am involved
              with <strong className="text-amber">Alex Eagles</strong> at Alexandria
              University, where I explore embedded hardware (STM32/ESP32), telemetry
              framing, and autonomous systems engineering.
            </p>
          </div>

          <blockquote className="p-5 bg-bg-secondary border-l-2 border-phosphor rounded-r-sm space-y-1">
            <span className="font-mono text-[11px] uppercase tracking-wider text-phosphor block">
              Engineering Philosophy
            </span>
            <p className="font-display text-base sm:text-lg font-semibold text-text-primary">
              “{SITE_CONFIG.identity.philosophy}”
            </p>
          </blockquote>
        </div>

        {/* Right Column: Operating Principles & Links */}
        <aside className="lg:col-span-5 bg-bg-secondary border border-border-subtle rounded-sm p-6 space-y-6">
          <div className="flex items-center gap-3 border-b border-border-subtle pb-4">
            <HorusEmblem size={32} variant="dual" />
            <div>
              <h2 className="font-display text-lg font-bold text-text-primary">
                Current Direction
              </h2>
              <p className="font-mono text-xs text-text-muted">
                Practical · Reproducible · Honest Scope
              </p>
            </div>
          </div>

          <ul className="space-y-3.5 text-sm text-text-secondary">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-phosphor shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                <strong className="text-text-primary">Build to understand:</strong> Writing
                emulators (CHIP-8 in C), ELF parsers, and modular C/Java systems from first
                principles.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-phosphor shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                <strong className="text-text-primary">Controlled security research:</strong>{' '}
                All binary exploitation and application security testing is performed in
                local labs, academic modules, and authorized CTF or bug-bounty scopes.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-amber shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                <strong className="text-text-primary">Hardware &amp; UAV exploration:</strong>{' '}
                Bridging embedded microcontroller work with resilient telemetry design.
              </span>
            </li>
          </ul>

          <div className="pt-4 border-t border-border-subtle flex flex-wrap gap-4 text-xs font-mono">
            <Link to="/projects" className="inline-flex items-center gap-1 text-phosphor hover:underline">
              <span>Selected Work</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
            <Link to="/contact" className="inline-flex items-center gap-1 text-text-secondary hover:text-text-primary">
              <span>Contact</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
            <a
              href={SITE_CONFIG.verifiedLinks.github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-text-secondary hover:text-phosphor"
            >
              <span>GitHub</span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
          </div>
        </aside>
      </section>

      {/* Skills Organized into 3 Clear Evidence-Backed Tiers */}
      <section className="space-y-10">
        <div className="border-b border-border-subtle pb-5 space-y-2">
          <span className="font-mono text-xs uppercase tracking-widest text-phosphor block">
            TECHNICAL SKILLS
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-text-primary">
            Evidence-Backed Technical Matrix
          </h2>
          <p className="text-sm text-text-secondary max-w-2xl">
            Grouped honestly by depth of practice rather than arbitrary percentages.
          </p>
        </div>

        <div className="space-y-10">
          {SKILL_TIERS.map((tier) => {
            const items = allSkills.filter((s) => tier.statuses.includes(s.status));
            return (
              <div key={tier.id} className="space-y-4">
                <div className="space-y-1">
                  <h3 className={`font-display text-xl font-bold ${tier.accent}`}>
                    {tier.title}
                  </h3>
                  <p className="text-xs font-mono text-text-muted">{tier.subtitle}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {items.map((item) => (
                    <div
                      key={item.name}
                      className="bg-bg-secondary border border-border-subtle rounded-sm p-4 space-y-2"
                    >
                      <h4 className="font-display text-base font-bold text-text-primary">
                        {item.name}
                      </h4>
                      <p className="text-xs text-text-secondary leading-relaxed">
                        {item.description}
                      </p>
                      <p className="pt-2 border-t border-border-subtle text-[11px] font-mono text-text-muted">
                        {item.evidenceOrContext}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
