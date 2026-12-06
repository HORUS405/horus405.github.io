import React from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Github,
  Cpu,
  Shield,
  Compass,
  BookOpen,
  AlertTriangle,
  CheckCircle2,
  Wrench,
  Layers,
} from 'lucide-react';
import { PROJECTS } from '../content/projects';
import { ARTICLES } from '../content/articles';
import { StatusBadge } from '../components/StatusBadge';
import { DiagramRenderer } from '../components/TechnicalDiagrams';
import { CodeBlock } from '../components/MarkdownRenderer';

export const ProjectDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-20 text-center space-y-4">
        <p className="font-mono text-xs text-amber uppercase">
          ERR // PROJECT_ENTRY_NOT_FOUND
        </p>
        <h1 className="font-display text-3xl font-bold text-text-primary">
          Project Specification Not Found
        </h1>
        <p className="text-sm text-text-secondary">
          The requested project slug (<code className="font-mono text-phosphor">{slug}</code>)
          does not match any entry in the portfolio registry.
        </p>
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-mono bg-phosphor text-[#0B0D0C] font-semibold rounded-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Projects Archive</span>
        </Link>
      </div>
    );
  }

  const relatedArticles = ARTICLES.filter((a) => project.relatedArticles.includes(a.slug));
  const isAmber =
    project.disciplines.includes('Drones') || project.disciplines.includes('Hardware');

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-12">
      {/* Breadcrumb & Back Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-subtle pb-4 text-xs font-mono">
        <Link
          to="/projects"
          className="inline-flex items-center gap-1.5 text-text-secondary hover:text-phosphor transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>BACK TO PROJECTS PORTFOLIO</span>
        </Link>
        <div className="flex items-center gap-3 text-text-muted">
          <span>ID: {project.id}</span>
          <span>·</span>
          <span>UPDATED: {project.lastUpdated}</span>
        </div>
      </div>

      {/* Header Block */}
      <header className="space-y-6">
        <div className="flex flex-wrap items-center gap-3">
          <StatusBadge status={project.status} />
          <span className="px-2.5 py-0.5 text-[11px] font-mono bg-bg-secondary border border-border-subtle text-text-secondary rounded-sm">
            {project.verificationBadge}
          </span>
          <span className="font-mono text-xs text-text-muted">
            {project.category}
          </span>
        </div>

        <h1 className="font-display text-3xl sm:text-5xl font-bold text-text-primary tracking-tight">
          {project.title}
        </h1>

        <p className="text-base sm:text-lg text-text-secondary leading-relaxed max-w-4xl">
          {project.fullDescription}
        </p>

        {/* Action & Metadata Strip */}
        <div className="flex flex-wrap items-center gap-4 pt-2">
          {project.repositoryUrl && (
            <a
              href={project.repositoryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-mono font-semibold uppercase tracking-wider bg-phosphor text-[#0B0D0C] rounded-sm hover:opacity-90 transition-opacity"
            >
              <Github className="w-4 h-4" />
              <span>View Verified GitHub Repository ↗</span>
            </a>
          )}

          <div className="flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 text-xs font-mono bg-bg-secondary border border-border-subtle text-text-secondary rounded-sm"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Honest Status Banner for Planned or Experimental Entries */}
        {(project.status === 'Planned' || project.status === 'Experimental') && (
          <div className="p-4 bg-amber-surface border-l-4 border-amber rounded-r-sm flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber shrink-0 mt-0.5" />
            <div className="space-y-1 text-xs sm:text-sm">
              <span className="font-mono font-semibold uppercase text-amber block">
                AUTHENTICITY &amp; ENGINEERING STATUS NOTICE ({project.status.toUpperCase()})
              </span>
              <p className="text-text-secondary">
                {project.status === 'Planned'
                  ? 'This entry is a structured architecture and project template representing planned engineering work. No physical aircraft validation or completed production deployment is claimed.'
                  : 'This entry documents an active experimental prototype or local laboratory investigation.'}
              </p>
            </div>
          </div>
        )}
      </header>

      {/* Problem Statement & Engineering Approach Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-bg-secondary border border-border-subtle rounded-sm p-6 space-y-2">
          <span className="font-mono text-xs uppercase tracking-wider text-phosphor">
            01 // PROBLEM STATEMENT
          </span>
          <h2 className="font-display text-lg font-bold text-text-primary">
            System Constraint &amp; Challenge
          </h2>
          <p className="text-sm text-text-secondary leading-relaxed">
            {project.problemStatement}
          </p>
        </div>

        <div className="bg-bg-secondary border border-border-subtle rounded-sm p-6 space-y-2">
          <span className="font-mono text-xs uppercase tracking-wider text-amber">
            02 // ENGINEERING APPROACH
          </span>
          <h2 className="font-display text-lg font-bold text-text-primary">
            Architecture &amp; Methodology
          </h2>
          <p className="text-sm text-text-secondary leading-relaxed">
            {project.engineeringApproach}
          </p>
        </div>
      </section>

      {/* First-Class Technical Schematic / Diagram */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs uppercase tracking-wider text-phosphor">
            03 // SYSTEM ARCHITECTURE &amp; BLOCK DIAGRAM
          </span>
        </div>
        <DiagramRenderer kind={project.diagramType} caption={project.diagramCaption} />

        <div className="bg-bg-secondary border border-border-subtle rounded-sm p-6 space-y-3">
          <h3 className="font-mono text-xs uppercase tracking-wider text-text-primary">
            Architectural Subsystems
          </h3>
          <ul className="space-y-2 text-sm text-text-secondary list-disc pl-5">
            {project.systemArchitecture.map((item, idx) => (
              <li key={idx} className="leading-relaxed">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Optional Source Code Artifact */}
      {project.codeArtifact && (
        <section className="space-y-3">
          <span className="font-mono text-xs uppercase tracking-wider text-phosphor">
            04 // VERIFIED CODE ARTIFACT
          </span>
          <CodeBlock
            language={project.codeArtifact.language}
            filename={project.codeArtifact.filename}
            code={project.codeArtifact.code}
          />
        </section>
      )}

      {/* Optional Hardware Documentation (Section 8: BOM, Pin Table, Build Instructions, Debugging) */}
      {project.hardwareDocs && (
        <section className="space-y-8 border-t border-border-subtle pt-10">
          <div className="space-y-2">
            <span className="font-mono text-xs uppercase tracking-widest text-amber">
              HARDWARE WORKBENCH // ALTIUM DESIGNER &amp; PCB DOCUMENTATION
            </span>
            <h2 className="font-display text-2xl font-bold text-text-primary">
              Component BOM, Pin Mapping &amp; Bring-Up Specification
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
            <div className="p-4 bg-bg-secondary border border-border-subtle rounded-sm space-y-1">
              <span className="text-text-muted block">MCU / CORE MODULE</span>
              <span className="text-text-primary font-semibold">
                {project.hardwareDocs.mcuOrCore}
              </span>
            </div>
            <div className="p-4 bg-bg-secondary border border-border-subtle rounded-sm space-y-1">
              <span className="text-text-muted block">EDA / CAD ENVIRONMENT</span>
              <span className="text-amber font-semibold">
                {project.hardwareDocs.cadTool}
              </span>
            </div>
            <div className="p-4 bg-bg-secondary border border-border-subtle rounded-sm space-y-1">
              <span className="text-text-muted block">POWER ARCHITECTURE</span>
              <span className="text-phosphor font-semibold">
                {project.hardwareDocs.powerArchitecture}
              </span>
            </div>
          </div>

          {/* Bill of Materials Table */}
          <div className="space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-wider text-text-primary">
              Verified Bill of Materials (BOM)
            </h3>
            <div className="overflow-x-auto border border-border-subtle rounded-sm">
              <table className="w-full text-left border-collapse text-xs font-mono">
                <thead>
                  <tr className="bg-bg-secondary border-b border-border-subtle text-text-primary">
                    <th className="py-2.5 px-4">Ref</th>
                    <th className="py-2.5 px-4">Part Number</th>
                    <th className="py-2.5 px-4">Description</th>
                    <th className="py-2.5 px-4">Package</th>
                    <th className="py-2.5 px-4">Subsystem</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-subtle bg-bg-primary">
                  {project.hardwareDocs.bom.map((row, idx) => (
                    <tr key={idx} className="hover:bg-bg-secondary/60">
                      <td className="py-2.5 px-4 text-amber font-semibold">
                        {row.designator}
                      </td>
                      <td className="py-2.5 px-4 text-phosphor">{row.partNumber}</td>
                      <td className="py-2.5 px-4 text-text-secondary">{row.description}</td>
                      <td className="py-2.5 px-4 text-text-muted">{row.package}</td>
                      <td className="py-2.5 px-4 text-text-secondary">{row.subsystem}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Pin Mapping Table */}
          <div className="space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-wider text-text-primary">
              Pin Table &amp; Signal Routing
            </h3>
            <div className="overflow-x-auto border border-border-subtle rounded-sm">
              <table className="w-full text-left border-collapse text-xs font-mono">
                <thead>
                  <tr className="bg-bg-secondary border-b border-border-subtle text-text-primary">
                    <th className="py-2.5 px-4">Pin / Net</th>
                    <th className="py-2.5 px-4">Signal Name</th>
                    <th className="py-2.5 px-4">Bus / Peripheral</th>
                    <th className="py-2.5 px-4">Dir</th>
                    <th className="py-2.5 px-4">Engineering Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-subtle bg-bg-primary">
                  {project.hardwareDocs.pinTable.map((p, idx) => (
                    <tr key={idx} className="hover:bg-bg-secondary/60">
                      <td className="py-2.5 px-4 text-phosphor font-semibold">{p.pin}</td>
                      <td className="py-2.5 px-4 text-text-primary">{p.signal}</td>
                      <td className="py-2.5 px-4 text-amber">{p.busOrPeripheral}</td>
                      <td className="py-2.5 px-4 text-text-muted">{p.direction}</td>
                      <td className="py-2.5 px-4 text-text-secondary">{p.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Build Instructions & Debugging Notes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-bg-secondary border border-border-subtle rounded-sm p-5 space-y-3">
              <h3 className="font-mono text-xs uppercase tracking-wider text-phosphor">
                Hardware Bring-Up &amp; Build Instructions
              </h3>
              <ol className="space-y-2 text-xs sm:text-sm text-text-secondary list-decimal pl-5">
                {project.hardwareDocs.buildInstructions.map((step, i) => (
                  <li key={i}>{step}</li>
                ))}
              </ol>
            </div>
            <div className="bg-bg-secondary border border-border-subtle rounded-sm p-5 space-y-3">
              <h3 className="font-mono text-xs uppercase tracking-wider text-amber">
                Debugging Notes &amp; Known Considerations
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm text-text-secondary list-disc pl-5">
                {project.hardwareDocs.debuggingNotes.map((note, i) => (
                  <li key={i}>{note}</li>
                ))}
                {project.hardwareDocs.knownIssues.map((issue, i) => (
                  <li key={`issue-${i}`} className="text-amber">
                    Known Consideration: {issue}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* Optional Drone Documentation (Section 7.4) */}
      {project.droneDocs && (
        <section className="space-y-8 border-t border-border-subtle pt-10">
          <div className="space-y-2">
            <span className="font-mono text-xs uppercase tracking-widest text-amber">
              AUTONOMOUS SYSTEMS SPECIFICATION // SECTION 7.4
            </span>
            <h2 className="font-display text-2xl font-bold text-text-primary">
              Communication Flow, Simulation Testing &amp; Safety Envelope
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-bg-secondary border border-border-subtle rounded-sm p-5 space-y-3">
              <h3 className="font-mono text-xs uppercase tracking-wider text-amber">
                Communication &amp; Signal Flow
              </h3>
              <ol className="space-y-2 text-xs sm:text-sm font-mono text-text-secondary list-decimal pl-5">
                {project.droneDocs.communicationFlow.map((flow, i) => (
                  <li key={i}>{flow}</li>
                ))}
              </ol>
            </div>

            <div className="bg-bg-secondary border border-border-subtle rounded-sm p-5 space-y-3">
              <h3 className="font-mono text-xs uppercase tracking-wider text-phosphor">
                Testing Methodology
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm text-text-secondary list-disc pl-5">
                {project.droneDocs.testingMethodology.map((m, i) => (
                  <li key={i}>{m}</li>
                ))}
              </ul>
            </div>

            <div className="bg-bg-secondary border border-border-subtle rounded-sm p-5 space-y-3">
              <h3 className="font-mono text-xs uppercase tracking-wider text-amber">
                Observed Limitations
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm text-text-secondary list-disc pl-5">
                {project.droneDocs.observedLimitations.map((lim, i) => (
                  <li key={i}>{lim}</li>
                ))}
              </ul>
            </div>

            <div className="bg-bg-secondary border border-border-subtle rounded-sm p-5 space-y-3">
              <h3 className="font-mono text-xs uppercase tracking-wider text-phosphor">
                Safety Considerations
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm text-text-secondary list-disc pl-5">
                {project.droneDocs.safetyConsiderations.map((safe, i) => (
                  <li key={i}>{safe}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Development Log */}
          <div className="bg-bg-secondary border border-border-subtle rounded-sm p-5 space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-wider text-text-primary">
              Development &amp; Specification Log
            </h3>
            <div className="divide-y divide-border-subtle">
              {project.droneDocs.developmentLog.map((entry, idx) => (
                <div key={idx} className="py-3 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 text-xs">
                  <span className="font-mono text-amber shrink-0">{entry.date}</span>
                  <span className="font-semibold text-text-primary shrink-0">
                    {entry.milestone}
                  </span>
                  <span className="text-text-secondary">{entry.detail}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Technical Challenges, Results & Key Lessons */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-border-subtle pt-10">
        <div className="bg-bg-secondary border border-border-subtle rounded-sm p-5 space-y-3">
          <h3 className="font-mono text-xs uppercase tracking-wider text-amber">
            Technical Challenges
          </h3>
          <ul className="space-y-2 text-xs sm:text-sm text-text-secondary list-disc pl-4">
            {project.technicalChallenges.map((c, i) => (
              <li key={i}>{c}</li>
            ))}
          </ul>
        </div>

        <div className="bg-bg-secondary border border-border-subtle rounded-sm p-5 space-y-3">
          <h3 className="font-mono text-xs uppercase tracking-wider text-phosphor">
            Verified Status &amp; Results
          </h3>
          <ul className="space-y-2 text-xs sm:text-sm text-text-secondary list-disc pl-4">
            {project.results.map((r, i) => (
              <li key={i}>{r}</li>
            ))}
          </ul>
        </div>

        <div className="bg-bg-secondary border border-border-subtle rounded-sm p-5 space-y-3">
          <h3 className="font-mono text-xs uppercase tracking-wider text-text-primary">
            Key Engineering Lessons
          </h3>
          <ul className="space-y-2 text-xs sm:text-sm text-text-secondary list-disc pl-4">
            {project.lessonsLearned.map((l, i) => (
              <li key={i}>{l}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Related Research Articles */}
      {relatedArticles.length > 0 && (
        <section className="border-t border-border-subtle pt-10 space-y-4">
          <h2 className="font-mono text-xs uppercase tracking-wider text-phosphor">
            RELATED TECHNICAL WRITING &amp; LAB NOTES
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {relatedArticles.map((art) => (
              <Link
                key={art.slug}
                to={`/blog/${art.slug}`}
                className="p-4 bg-bg-secondary border border-border-subtle hover:border-phosphor rounded-sm flex items-center justify-between gap-4 transition-colors"
              >
                <div className="space-y-1">
                  <span className="font-mono text-[10px] text-phosphor uppercase">
                    {art.category} · {art.entryType}
                  </span>
                  <h3 className="font-display text-sm font-bold text-text-primary">
                    {art.title}
                  </h3>
                </div>
                <ArrowRight className="w-4 h-4 text-phosphor shrink-0" />
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
