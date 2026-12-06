import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Cpu,
  Layers,
  Wrench,
  Shield,
  Compass,
  ArrowRight,
  CheckCircle2,
  FileSpreadsheet,
} from 'lucide-react';
import { PROJECTS } from '../content/projects';
import { StatusBadge } from '../components/StatusBadge';
import { DiagramRenderer } from '../components/TechnicalDiagrams';

export const EmbeddedSystemsPage: React.FC = () => {
  const hardwareProjects = PROJECTS.filter(
    (p) => p.disciplines.includes('Embedded') || p.disciplines.includes('Hardware')
  );

  const esp32Project = PROJECTS.find((p) => p.slug === 'esp32-usbc-dev-board');
  const stm32Project = PROJECTS.find((p) => p.slug === 'stm32-blue-pill-hardware');

  const [selectedBoard, setSelectedBoard] = useState<'esp32' | 'stm32'>('esp32');
  const activeBoardProject = selectedBoard === 'esp32' ? esp32Project : stm32Project;

  return (
    <div className="space-y-16 pb-12">
      {/* Header Banner */}
      <section className="bg-aerospace-grid border-b border-border-subtle py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-surface border border-amber/40 rounded-sm text-xs font-mono text-amber">
            <Cpu className="w-3.5 h-3.5" />
            <span>PILLAR 02 // EMBEDDED SYSTEMS, MICROCONTROLLERS &amp; PCB WORKBENCH</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-3">
              <h1 className="font-display text-3xl sm:text-5xl font-bold text-text-primary tracking-tight">
                Embedded Systems &amp; Custom Hardware Engineering
              </h1>
              <p className="text-base sm:text-lg text-text-secondary leading-relaxed">
                Bridging low-level C software, microcontroller peripherals (STM32 &amp;
                ESP32-S3), schematic capture, and custom PCB layout in Altium Designer —
                serving as the physical layer beneath both hardware security analysis and
                autonomous drone electronics.
              </p>
            </div>

            <div className="lg:col-span-4 p-4 bg-bg-secondary border border-border-subtle rounded-sm font-mono text-xs space-y-2">
              <span className="text-phosphor block font-semibold">
                CROSS-DISCIPLINARY INTERSECTIONS
              </span>
              <div className="flex flex-col gap-1.5">
                <Link
                  to="/security"
                  className="inline-flex items-center justify-between text-text-secondary hover:text-phosphor"
                >
                  <span>→ Firmware &amp; Debug Interface Security</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  to="/autonomous"
                  className="inline-flex items-center justify-between text-text-secondary hover:text-amber"
                >
                  <span>→ Alex Eagles UAV Flight Electronics</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-16">
        {/* Interactive Hardware Workbench Inspector: AE27-HW ESP32-S3 vs STM32 Blue Pill */}
        {activeBoardProject && activeBoardProject.hardwareDocs && (
          <section className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border-subtle pb-5">
              <div className="space-y-1">
                <span className="font-mono text-xs uppercase tracking-widest text-amber">
                  01 // INTERACTIVE HARDWARE WORKBENCH &amp; BOM INSPECTOR
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-text-primary">
                  Verified Altium Designer PCB Specifications
                </h2>
              </div>

              <div
                className="inline-flex rounded-sm border border-border-subtle bg-bg-secondary p-1 font-mono text-xs"
                role="tablist"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={selectedBoard === 'esp32'}
                  onClick={() => setSelectedBoard('esp32')}
                  className={`px-3.5 py-2 rounded-sm transition-colors ${
                    selectedBoard === 'esp32'
                      ? 'bg-amber text-[#0B0D0C] font-semibold'
                      : 'text-text-secondary hover:text-text-primary'
                  }`}
                >
                  AE27-HW: ESP32-S3 USB-C
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={selectedBoard === 'stm32'}
                  onClick={() => setSelectedBoard('stm32')}
                  className={`px-3.5 py-2 rounded-sm transition-colors ${
                    selectedBoard === 'stm32'
                      ? 'bg-phosphor text-[#0B0D0C] font-semibold'
                      : 'text-text-secondary hover:text-text-primary'
                  }`}
                >
                  STM32F103: Blue Pill PCB
                </button>
              </div>
            </div>

            {/* Active Board Schematic & Metadata */}
            <div className="bg-bg-secondary border border-border-subtle rounded-sm p-6 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2.5">
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-text-primary">
                      {activeBoardProject.title}
                    </h3>
                    <StatusBadge status={activeBoardProject.status} />
                  </div>
                  <p className="text-xs font-mono text-text-muted">
                    {activeBoardProject.verificationBadge} · Power:{' '}
                    <span className="text-phosphor">
                      {activeBoardProject.hardwareDocs.powerArchitecture}
                    </span>
                  </p>
                </div>

                <Link
                  to={`/projects/${activeBoardProject.slug}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-mono bg-bg-primary border border-border-strong hover:border-amber text-amber rounded-sm"
                >
                  <span>Full Project Page</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <DiagramRenderer
                kind={activeBoardProject.diagramType}
                caption={activeBoardProject.diagramCaption}
              />

              {/* Two-Column BOM & Pin Table Preview */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 space-y-2">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-amber flex items-center gap-1.5">
                    <FileSpreadsheet className="w-3.5 h-3.5" />
                    <span>Bill of Materials ({activeBoardProject.hardwareDocs.bom.length} Verified Entries)</span>
                  </h4>
                  <div className="overflow-x-auto border border-border-subtle rounded-sm">
                    <table className="w-full text-left border-collapse text-xs font-mono">
                      <thead>
                        <tr className="bg-bg-primary border-b border-border-subtle text-text-primary">
                          <th className="py-2 px-3">Ref</th>
                          <th className="py-2 px-3">Part Number</th>
                          <th className="py-2 px-3">Description</th>
                          <th className="py-2 px-3">Pkg</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border-subtle bg-bg-primary/60">
                        {activeBoardProject.hardwareDocs.bom.map((item, i) => (
                          <tr key={i}>
                            <td className="py-2 px-3 text-amber font-semibold">
                              {item.designator}
                            </td>
                            <td className="py-2 px-3 text-phosphor">{item.partNumber}</td>
                            <td className="py-2 px-3 text-text-secondary">
                              {item.description}
                            </td>
                            <td className="py-2 px-3 text-text-muted">{item.package}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-2">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-phosphor">
                    Key Pin Mappings &amp; Buses
                  </h4>
                  <div className="overflow-x-auto border border-border-subtle rounded-sm">
                    <table className="w-full text-left border-collapse text-xs font-mono">
                      <thead>
                        <tr className="bg-bg-primary border-b border-border-subtle text-text-primary">
                          <th className="py-2 px-3">Pin</th>
                          <th className="py-2 px-3">Signal</th>
                          <th className="py-2 px-3">Notes</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border-subtle bg-bg-primary/60">
                        {activeBoardProject.hardwareDocs.pinTable.map((pin, i) => (
                          <tr key={i}>
                            <td className="py-2 px-3 text-phosphor font-semibold">
                              {pin.pin}
                            </td>
                            <td className="py-2 px-3 text-amber">{pin.signal}</td>
                            <td className="py-2 px-3 text-text-secondary">{pin.notes}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* All Embedded & Hardware Projects Grid */}
        <section className="space-y-6">
          <div className="border-b border-border-subtle pb-4">
            <span className="font-mono text-xs uppercase tracking-widest text-phosphor">
              02 // EMBEDDED &amp; HARDWARE PROJECT ARCHIVE
            </span>
            <h2 className="font-display text-2xl font-bold text-text-primary mt-1">
              Microcontroller, PCB &amp; Firmware Projects
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {hardwareProjects.map((prj) => (
              <article
                key={prj.id}
                className="bg-bg-secondary border border-border-subtle hover:border-amber/50 rounded-sm p-6 flex flex-col justify-between space-y-4 transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-text-muted">{prj.id}</span>
                    <StatusBadge status={prj.status} />
                  </div>
                  <h3 className="font-display text-lg font-bold text-text-primary">
                    <Link to={`/projects/${prj.slug}`} className="hover:text-amber">
                      {prj.title}
                    </Link>
                  </h3>
                  <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                    {prj.summary}
                  </p>
                </div>

                <div className="pt-3 border-t border-border-subtle flex items-center justify-between text-xs font-mono">
                  <Link
                    to={`/projects/${prj.slug}`}
                    className="inline-flex items-center gap-1 text-amber hover:underline"
                  >
                    <span>Inspect Specs</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <span className="text-[10px] text-text-muted">Altium / C</span>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
