import React from 'react';
import { Link } from 'react-router-dom';
import {
  Compass,
  Cpu,
  Radio,
  Shield,
  Layers,
  Activity,
  ArrowRight,
  AlertTriangle,
  BookOpen,
} from 'lucide-react';
import { SITE_CONFIG } from '../content/siteConfig';
import { PROJECTS } from '../content/projects';
import { StatusBadge } from '../components/StatusBadge';
import { DiagramRenderer } from '../components/TechnicalDiagrams';

const DRONE_TECHNICAL_AREAS = [
  {
    code: 'UAV-01 // EMBEDDED FLIGHT',
    title: 'Flight Controllers & Embedded Firmware',
    status: 'Technical Interest & Hardware Study',
    points: [
      'STM32 (ARM Cortex-M) & ESP32-S3 microcontroller architectures',
      'Embedded C/C++ peripheral bring-up and interrupt-driven loops',
      'Inertial sensor interfaces (SPI / I2C IMU, barometer, magnetometer)',
      'Flight-control state estimation & PID control loop architecture',
      'Real-time timing constraints & watchdog timer supervision',
      'Hardware-level firmware debugging via SWD and UART',
    ],
  },
  {
    code: 'UAV-02 // TELEMETRY LINKS',
    title: 'Telemetry & Resilient Communication',
    status: 'Active Concept & Protocol Study',
    points: [
      'Real-time ground-control telemetry visualization & HUD state',
      'Lightweight binary framing protocols (MAVLink-style packet anatomy)',
      'CRC checksums, sequence numbering & message integrity validation',
      'Link quality monitoring, heartbeat timeouts & packet-loss metrics',
      'Deterministic fault handling during intermittent RF dropouts',
    ],
  },
  {
    code: 'UAV-03 // NAVIGATION',
    title: 'Autonomous Navigation & State Estimation',
    status: 'Simulation & Algorithm Interest',
    points: [
      'Waypoint trajectory following & 3D coordinate frame transformations',
      'Position, velocity, and attitude state estimation (EKF concepts)',
      'Multi-sensor fusion & outlier rejection',
      'Obstacle avoidance & minimum-separation vector concepts',
      'Safe handling of GPS degradation and sensor failure conditions',
    ],
  },
  {
    code: 'UAV-04 // MULTI-AGENT',
    title: 'Multi-Drone Systems & Swarm Concepts',
    status: 'Planned Simulation Area',
    points: [
      'Decentralized coordination & formation spacing concepts',
      'Peer-to-peer state vector broadcasting & neighbor tables',
      'Distributed decision-making without single-point-of-failure coordinators',
      'Operating under bandwidth, latency, and packet-loss constraints',
      'Simulation-based multi-agent experiments',
    ],
  },
  {
    code: 'UAV-05 // SITL TESTING',
    title: 'Simulation & Software-In-The-Loop (SITL)',
    status: 'Planned Simulation Area',
    points: [
      'Software-In-The-Loop (SITL) verification prior to hardware testing',
      'PX4, ROS 2, and Gazebo architectural concepts',
      'Flight behavior visualization & telemetry log replay',
      'Synthetic sensor noise & deterministic failure injection',
      'Reproducible mission and failsafe test harnesses',
    ],
  },
  {
    code: 'UAV-06 // DRONE SECURITY',
    title: 'Drone & Telemetry Communication Security',
    status: 'Core Security Research Intersection',
    points: [
      'Threat modeling UAV command, control (C2), and telemetry links',
      'Embedded firmware security & debug interface hardening (SWD/UART)',
      'Message authentication (HMAC / AEAD) & telemetry trust boundaries',
      'Sliding-window sequence verification for replay attack resistance',
      'Parser memory safety against malformed radio frames',
    ],
  },
];

export const AutonomousSystemsPage: React.FC = () => {
  const droneProjects = PROJECTS.filter((p) => p.disciplines.includes('Drones'));

  return (
    <div className="space-y-20 pb-12">
      {/* =====================================================================
          7.1 DRONE ENGINEERING OVERVIEW — Distinct Aerospace Amber Aesthetic
          ===================================================================== */}
      <section className="bg-aerospace-grid border-b border-amber/30 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-surface border border-amber/40 rounded-sm text-xs font-mono text-amber">
            <Compass className="w-3.5 h-3.5" />
            <span>PILLAR 03 // AUTONOMOUS SYSTEMS &amp; AERIAL ROBOTICS WORKSTATION</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-4">
              <h1 className="font-display text-3xl sm:text-5xl font-bold text-text-primary tracking-tight">
                From embedded hardware to autonomous flight.
              </h1>
              <p className="text-base sm:text-lg text-text-secondary leading-relaxed">
                Exploring the systems behind autonomous machines — from firmware and telemetry
                to navigation, simulation, and resilient communication.
              </p>

              <div className="flex flex-wrap gap-3 pt-2 font-mono text-xs">
                <Link
                  to="/blog/uav-telemetry-framing-security"
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-amber text-[#0B0D0C] font-semibold uppercase tracking-wider rounded-sm hover:opacity-90 transition-opacity"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Read UAV Telemetry Security Note</span>
                </Link>
                <Link
                  to="/embedded"
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-bg-secondary text-text-primary border border-border-strong hover:border-amber rounded-sm transition-colors"
                >
                  <Cpu className="w-4 h-4 text-amber" />
                  <span>Inspect AE27-HW &amp; STM32 Hardware</span>
                </Link>
              </div>
            </div>

            {/* Alex Eagles Involvement Card (Editable & Strictly Authentic) */}
            <div className="lg:col-span-5 bg-bg-secondary border border-amber/40 rounded-sm p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-border-subtle pb-3 font-mono text-xs">
                <span className="text-amber font-semibold">
                  TEAM CONTEXT // {SITE_CONFIG.alexEagles.teamName.toUpperCase()}
                </span>
                <span className="text-text-muted">{SITE_CONFIG.alexEagles.institution}</span>
              </div>
              <p className="text-sm text-text-secondary leading-relaxed">
                {SITE_CONFIG.alexEagles.editableRoleNote}
              </p>
              <div className="p-3 bg-bg-primary border border-border-subtle rounded-sm text-[11px] font-mono text-text-muted leading-relaxed">
                {SITE_CONFIG.alexEagles.authenticityDisclaimer}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-20">
        {/* =====================================================================
            7.2 SIX STRUCTURED TECHNICAL AREAS
            ===================================================================== */}
        <section className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border-subtle pb-6">
            <div className="space-y-2">
              <span className="font-mono text-xs uppercase tracking-widest text-amber">
                01 // TECHNICAL ARCHITECTURE DOMAINS
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-text-primary">
                Six Core Areas of Autonomous &amp; Drone Engineering
              </h2>
            </div>
            <p className="text-xs font-mono text-text-muted max-w-md">
              Presented honestly as active engineering study areas, benchtop hardware
              experiments, and simulation research domains.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DRONE_TECHNICAL_AREAS.map((area) => (
              <div
                key={area.code}
                className="bg-bg-secondary border border-border-subtle hover:border-amber/50 rounded-sm p-6 flex flex-col justify-between space-y-4 transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <span className="text-amber font-semibold">{area.code}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-text-primary">
                    {area.title}
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-text-secondary pt-1">
                    {area.points.map((pt, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-amber font-mono">›</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 border-t border-border-subtle flex items-center justify-between text-[11px] font-mono text-text-muted">
                  <span>SCOPE STATUS:</span>
                  <span className="text-amber">{area.status}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* System Schematic: Telemetry & Link Security */}
        <section className="space-y-4">
          <div className="space-y-1">
            <span className="font-mono text-xs uppercase tracking-widest text-amber">
              02 // END-TO-END FLIGHT &amp; TELEMETRY ARCHITECTURE
            </span>
            <h2 className="font-display text-2xl font-bold text-text-primary">
              Closed-Loop Control &amp; Authenticated Telemetry Pipeline
            </h2>
          </div>
          <DiagramRenderer
            kind="secure-mavlink-channel"
            caption="Sensor Acquisition -> Flight Control Loop -> Framed Telemetry with 64-Packet Anti-Replay Window -> Ground Station"
          />
        </section>

        {/* =====================================================================
            7.3 & 7.4 FEATURED DRONE PROJECT TEMPLATES (PROJECTS A–E)
            ===================================================================== */}
        <section className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border-subtle pb-6">
            <div className="space-y-2">
              <span className="font-mono text-xs uppercase tracking-widest text-amber">
                03 // STRUCTURED DRONE PROJECT TEMPLATES (PROJECTS A–E)
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-text-primary">
                Autonomous Systems Project Specifications
              </h2>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 bg-amber-surface border border-amber/40 rounded-sm text-xs font-mono text-amber">
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>Explicitly Labeled: Planned / Experimental</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {droneProjects.map((project) => (
              <article
                key={project.id}
                className="bg-bg-secondary border border-border-subtle hover:border-amber/60 rounded-sm p-6 flex flex-col justify-between space-y-5 transition-colors"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs text-amber">{project.id}</span>
                    <StatusBadge status={project.status} />
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-display text-xl font-bold text-text-primary">
                      <Link
                        to={`/projects/${project.slug}`}
                        className="hover:text-amber transition-colors"
                      >
                        {project.title}
                      </Link>
                    </h3>
                    <p className="text-sm text-text-secondary leading-relaxed">
                      {project.summary}
                    </p>
                  </div>

                  {project.droneDocs && (
                    <div className="p-3.5 bg-bg-primary border border-border-subtle rounded-sm space-y-2 text-xs">
                      <span className="font-mono text-[10px] uppercase text-amber block">
                        ENGINEERING OBJECTIVE
                      </span>
                      <p className="text-text-secondary">
                        {project.droneDocs.engineeringObjective}
                      </p>
                      <div className="pt-1.5 border-t border-border-subtle/60">
                        <span className="font-mono text-[10px] uppercase text-text-muted block">
                          LIMITATION &amp; SAFETY BOUNDARY
                        </span>
                        <p className="text-text-muted">
                          {project.droneDocs.observedLimitations[0]}
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 text-[11px] font-mono bg-bg-primary border border-border-subtle text-text-secondary rounded-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-border-subtle flex items-center justify-between text-xs font-mono">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-amber font-semibold hover:underline"
                  >
                    <span>Open Full Project Architecture &amp; Logs</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <span className="text-text-muted text-[11px]">
                    {project.verificationBadge}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
