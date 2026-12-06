import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  User,
  Shield,
  Cpu,
  Compass,
  MapPin,
  ArrowRight,
  CheckCircle2,
  Terminal,
} from 'lucide-react';
import { SITE_CONFIG, TOOLBOX_GROUPS } from '../content/siteConfig';
import { ToolboxStatusBadge } from '../components/StatusBadge';
import { ToolboxStatus } from '../types/content';
import { HorusEmblem } from '../components/HorusEmblem';

export const AboutPage: React.FC = () => {
  const [selectedStatus, setSelectedStatus] = useState<'All' | ToolboxStatus>('All');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-20">
      {/* =====================================================================
          13. AUTHENTIC BIOGRAPHY & ENGINEERING IDENTITY
          ===================================================================== */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start border-b border-border-subtle pb-14">
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-phosphor">
            <User className="w-4 h-4" />
            <span>IDENTITY DOSSIER // HORUS405</span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-bold text-text-primary tracking-tight">
            Ahmed Khaled (<span className="text-phosphor">HORUS405</span>)
          </h1>

          <p className="font-mono text-xs sm:text-sm text-amber flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            <span>
              {SITE_CONFIG.identity.university} · Alexandria, Egypt
            </span>
          </p>

          <div className="space-y-4 text-sm sm:text-base text-text-secondary leading-relaxed">
            <p>
              I am an engineering student at the{' '}
              <strong className="text-text-primary">
                Faculty of Engineering, Alexandria University
              </strong>{' '}
              in Egypt, focused on computer and communication engineering, offensive and
              defensive cybersecurity, low-level systems programming, embedded electronics,
              and autonomous aerial systems.
            </p>
            <p>
              My technical curiosity centers on understanding how complex systems operate
              beneath their surface interfaces: how C source code compiles down to ELF/PE
              machine instructions and dynamic linker tables, how subtle memory corruption or
              logic flaws emerge across trust boundaries, how microcontrollers interact with
              sensors and power rails on custom PCBs, and how autonomous machines rely on
              resilient telemetry and control loops.
            </p>
            <p>
              Alongside my independent security research and CTF participation, I am involved
              with <strong className="text-amber">Alex Eagles</strong> at Alexandria
              University, where I explore embedded hardware design (such as the custom
              AE27-HW ESP32-S3 USB-C board in Altium Designer), telemetry architectures, and
              autonomous drone engineering concepts.
            </p>
          </div>

          {/* Core Philosophy Callout */}
          <blockquote className="p-5 bg-bg-secondary border-l-4 border-phosphor rounded-r-sm space-y-1.5">
            <span className="font-mono text-[11px] uppercase tracking-wider text-phosphor block">
              ENGINEERING PHILOSOPHY
            </span>
            <p className="font-display text-lg font-bold text-text-primary">
              “{SITE_CONFIG.identity.philosophy}”
            </p>
          </blockquote>
        </div>

        {/* Right Column: Structured Identity & Principles Panel */}
        <div className="lg:col-span-5 bg-bg-secondary border border-border-subtle rounded-sm p-6 sm:p-7 space-y-6">
          <div className="flex items-center gap-3 border-b border-border-subtle pb-4">
            <HorusEmblem size={36} variant="dual" />
            <div>
              <h2 className="font-display text-lg font-bold text-text-primary">
                Operating Principles
              </h2>
              <p className="font-mono text-xs text-text-muted">
                PRACTICAL · REPRODUCIBLE · DISCIPLINED
              </p>
            </div>
          </div>

          <ul className="space-y-3.5 text-xs sm:text-sm text-text-secondary">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-phosphor shrink-0 mt-0.5" />
              <div>
                <strong className="text-text-primary block">
                  Hands-On Building Over Certificate Collecting
                </strong>
                Developing real emulators (CHIP-8 in C), ELF parsers, custom Altium PCBs, and
                reproducible exploit scripts rather than relying on passive theory.
              </div>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-phosphor shrink-0 mt-0.5" />
              <div>
                <strong className="text-text-primary block">
                  Strict Technical Authenticity
                </strong>
                Distinguishing verified completed repositories from ongoing hardware
                prototypes, lab notes, and planned autonomous simulation templates.
              </div>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-amber shrink-0 mt-0.5" />
              <div>
                <strong className="text-text-primary block">
                  Cross-Domain Systems Perspective
                </strong>
                Connecting binary security, embedded firmware/hardware, and UAV telemetry
                under a unified systems engineering mindset.
              </div>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-phosphor shrink-0 mt-0.5" />
              <div>
                <strong className="text-text-primary block">
                  Responsible Security Research
                </strong>
                Conducting all security experiments strictly within local labs, academic
                environments, CTF platforms, and authorized scopes.
              </div>
            </li>
          </ul>

          <div className="pt-4 border-t border-border-subtle flex flex-wrap gap-3 text-xs font-mono">
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-phosphor hover:underline"
            >
              <span>Inspect Portfolio</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 text-amber hover:underline"
            >
              <span>Verified Profiles &amp; Contact</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* =====================================================================
          11. TECHNICAL TOOLBOX — Honest Status Labels (No Arbitrary Percentages)
          ===================================================================== */}
      <section className="space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-border-subtle pb-6">
          <div className="space-y-2">
            <span className="font-mono text-xs uppercase tracking-widest text-phosphor">
              SECTION 11 // CONFIGURABLE TECHNICAL TOOLBOX
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-text-primary">
              Technologies, Toolchains &amp; Honest Experience Matrix
            </h2>
            <p className="text-sm text-text-secondary max-w-2xl">
              Instead of arbitrary percentage bars, every tool and technology is labeled with
              its verified context:{' '}
              <span className="font-mono text-xs text-phosphor">Used in Projects</span>,{' '}
              <span className="font-mono text-xs text-emerald-300">Practiced in Labs</span>,{' '}
              <span className="font-mono text-xs text-amber">Actively Learning</span>, or{' '}
              <span className="font-mono text-xs text-text-muted">Currently Exploring</span>.
            </p>
          </div>

          {/* Filter by Honest Experience Label */}
          <div className="flex flex-wrap gap-1.5 font-mono text-xs">
            {(
              [
                'All',
                'Used in Projects',
                'Practiced in Labs',
                'Actively Learning',
                'Currently Exploring',
              ] as const
            ).map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setSelectedStatus(status)}
                className={`px-3 py-1.5 border rounded-sm transition-colors ${
                  selectedStatus === status
                    ? 'border-phosphor bg-phosphor-surface text-phosphor font-semibold'
                    : 'border-border-subtle bg-bg-secondary text-text-secondary hover:text-text-primary'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-10">
          {TOOLBOX_GROUPS.map((group) => {
            const visibleItems = group.items.filter(
              (item) => selectedStatus === 'All' || item.status === selectedStatus
            );
            if (visibleItems.length === 0) return null;

            return (
              <div key={group.id} className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <h3 className="font-display text-xl font-bold text-text-primary flex items-center gap-2">
                    <span
                      className={`w-2 h-2 rounded-full ${
                        group.accent === 'amber' ? 'bg-amber' : 'bg-phosphor'
                      }`}
                    />
                    {group.title}
                  </h3>
                  <span className="text-xs font-mono text-text-muted">
                    {group.subtitle}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {visibleItems.map((item) => (
                    <div
                      key={item.name}
                      className="bg-bg-secondary border border-border-subtle rounded-sm p-5 flex flex-col justify-between space-y-4"
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="font-display text-base font-bold text-text-primary">
                            {item.name}
                          </h4>
                          <ToolboxStatusBadge status={item.status} />
                        </div>
                        <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                          {item.description}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-border-subtle text-[11px] font-mono">
                        <span className="text-text-muted block uppercase text-[10px]">
                          VERIFIED EVIDENCE / CONTEXT:
                        </span>
                        <span className="text-text-primary">{item.evidenceOrContext}</span>
                      </div>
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
