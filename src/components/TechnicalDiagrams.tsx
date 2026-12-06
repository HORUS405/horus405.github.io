import React, { useState } from 'react';
import { DiagramKind } from '../types/content';
import { HorusEmblem } from './HorusEmblem';

/**
 * Interactive Multi-Layer Hero Technical Schematic (Section 5.1)
 * Connects HORUS405's three disciplines without fake live stats or fabricated metrics.
 */
export const HeroSystemSchematic: React.FC = () => {
  const [activeLayer, setActiveLayer] = useState<'binary' | 'hardware' | 'telemetry'>('binary');
  const [selectedOffset, setSelectedOffset] = useState<number>(4);

  const memoryBlocks = [
    {
      offset: '0x00 .. 0x1F',
      field: 'char name[32]',
      size: '32 B',
      value: '"backup_node_01\\0"',
      status: 'Nominal Buffer',
      detail: 'Fixed 32-byte identifier array at base of struct backups (0x00).',
      highlight: false,
    },
    {
      offset: '0x20 .. 0x5F',
      field: 'char path[64]',
      size: '64 B',
      value: '"ABCD" * 16 (Cyclic)',
      status: 'Unbounded Copy Source',
      detail: 'Overflow originates here; 4-byte cyclic blocks bypass the 20-char repetition filter.',
      highlight: false,
    },
    {
      offset: '0x60 .. 0x63',
      field: 'int active',
      size: '4 B',
      value: '0x00000001 (Little-Endian)',
      status: 'Execution Gate',
      detail: 'Must remain 1 (\\x01\\x00\\x00\\x00) so execute_operation() dispatches the handler.',
      highlight: false,
    },
    {
      offset: '0x64 .. 0x83',
      field: 'char desc[32]',
      size: '32 B',
      value: '"EFGH" * 8 + "IIII"',
      status: 'Alignment Bridge',
      detail: 'Advances payload pointer across description field to reach function pointer at 0x84.',
      highlight: false,
    },
    {
      offset: '0x84 .. 0x8B',
      field: 'void (*handler)()',
      size: '8 B',
      value: '0x0000000000401245',
      status: 'Control-Flow Target -> admin_backup_handler',
      detail: 'Overwritten 64-bit function pointer redirects RIP to admin_backup_handler (0x401245).',
      highlight: true,
    },
  ];

  return (
    <div className="w-full bg-bg-secondary border border-border-subtle rounded-sm overflow-hidden shadow-2xl">
      {/* Top Workstation Chrome */}
      <div className="px-4 py-2.5 bg-bg-primary border-b border-border-subtle flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <HorusEmblem size={20} variant={activeLayer === 'binary' ? 'green' : 'amber'} />
          <span className="font-mono text-[11px] uppercase tracking-wider text-text-primary">
            HORUS405 // SYSTEM_ARCHITECT_INSPECTOR
          </span>
        </div>
        <span className="font-mono text-[10px] text-text-muted px-2 py-0.5 border border-border-subtle rounded-sm">
          VERIFIED ARTIFACT SCHEMATIC
        </span>
      </div>

      {/* Layer Selector Tabs */}
      <div
        role="tablist"
        aria-label="Technical Schematic Layers"
        className="grid grid-cols-3 border-b border-border-subtle bg-bg-primary/60 font-mono text-[11px]"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeLayer === 'binary'}
          onClick={() => setActiveLayer('binary')}
          className={`py-2.5 px-3 text-left border-r border-border-subtle transition-colors ${
            activeLayer === 'binary'
              ? 'bg-phosphor-surface text-phosphor font-semibold border-b-2 border-b-phosphor'
              : 'text-text-secondary hover:text-text-primary'
          }`}
        >
          <span className="block text-[9px] text-text-muted">LAYER 01 // SEC</span>
          <span>ELF Struct & Trace</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeLayer === 'hardware'}
          onClick={() => setActiveLayer('hardware')}
          className={`py-2.5 px-3 text-left border-r border-border-subtle transition-colors ${
            activeLayer === 'hardware'
              ? 'bg-amber-surface text-amber font-semibold border-b-2 border-b-amber'
              : 'text-text-secondary hover:text-text-primary'
          }`}
        >
          <span className="block text-[9px] text-text-muted">LAYER 02 // PCB</span>
          <span>AE27-HW ESP32-S3</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeLayer === 'telemetry'}
          onClick={() => setActiveLayer('telemetry')}
          className={`py-2.5 px-3 text-left transition-colors ${
            activeLayer === 'telemetry'
              ? 'bg-amber-surface text-amber font-semibold border-b-2 border-b-amber'
              : 'text-text-secondary hover:text-text-primary'
          }`}
        >
          <span className="block text-[9px] text-text-muted">LAYER 03 // UAV</span>
          <span>Flight & Link Vector</span>
        </button>
      </div>

      {/* Layer 01: Binary Exploitation & Memory Layout */}
      {activeLayer === 'binary' && (
        <div className="p-4 sm:p-5 space-y-4">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-phosphor">
              TARGET: struct backups (144 Bytes / 0x90) — ICMTC 2025 Write-up
            </span>
            <span className="text-text-muted">ARCH: ELF64 x86-64</span>
          </div>

          <div className="space-y-1.5" role="group" aria-label="Memory structure offsets">
            {memoryBlocks.map((blk, i) => {
              const isSelected = selectedOffset === i;
              return (
                <button
                  key={blk.offset}
                  type="button"
                  onClick={() => setSelectedOffset(i)}
                  className={`w-full text-left p-2.5 border rounded-sm font-mono text-xs transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-1 ${
                    isSelected
                      ? blk.highlight
                        ? 'border-amber bg-amber-surface text-text-primary'
                        : 'border-phosphor bg-phosphor-surface text-text-primary'
                      : 'border-border-subtle bg-bg-primary/80 text-text-secondary hover:border-border-strong'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`px-1.5 py-0.5 text-[10px] rounded-sm ${
                        blk.highlight
                          ? 'bg-amber/20 text-amber'
                          : 'bg-bg-secondary text-phosphor'
                      }`}
                    >
                      {blk.offset}
                    </span>
                    <span className="font-semibold text-text-primary">{blk.field}</span>
                  </div>
                  <div className="flex items-center gap-3 text-[11px]">
                    <span className="text-text-muted">{blk.size}</span>
                    <span className={blk.highlight ? 'text-amber font-semibold' : 'text-phosphor'}>
                      {blk.value}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Interactive Inspector Readout */}
          <div className="p-3 bg-bg-primary border border-border-subtle rounded-sm font-mono text-xs space-y-1">
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-phosphor">
                INSPECTING OFFSET [{memoryBlocks[selectedOffset].offset}]
              </span>
              <span className="text-amber">{memoryBlocks[selectedOffset].status}</span>
            </div>
            <p className="text-text-secondary leading-relaxed">
              {memoryBlocks[selectedOffset].detail}
            </p>
          </div>
        </div>
      )}

      {/* Layer 02: AE27-HW ESP32-S3 USB-C Schematic Block */}
      {activeLayer === 'hardware' && (
        <div className="p-4 sm:p-5 space-y-4">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-amber">
              ALTIUM DESIGN: AE27-HW.PrjPcb (ESP32-S3-MINI-1-N8 USB-C)
            </span>
            <span className="text-text-muted">BOM: 23 VERIFIED PARTS</span>
          </div>

          <svg
            viewBox="0 0 560 230"
            className="w-full h-auto bg-bg-primary border border-border-subtle rounded-sm p-2"
            role="img"
            aria-label="AE27-HW ESP32-S3 USB-C Hardware Block Diagram"
          >
            {/* USB-C Input Block */}
            <rect x="14" y="28" width="118" height="76" fill="#121613" stroke="#E5A64B" strokeWidth="1.5" />
            <text x="24" y="48" fill="#E5A64B" fontSize="10" fontFamily="JetBrains Mono" fontWeight="bold">
              J1: USB-C 24P
            </text>
            <text x="24" y="64" fill="#E9ECE7" fontSize="9" fontFamily="JetBrains Mono">
              217179-0001
            </text>
            <text x="24" y="80" fill="#969D96" fontSize="8.5" fontFamily="JetBrains Mono">
              CC1/CC2: 5.1kΩ 1%
            </text>
            <text x="24" y="94" fill="#B8FF5C" fontSize="8.5" fontFamily="JetBrains Mono">
              TVS: AQ3045-01ETG
            </text>

            {/* LDO Power Block */}
            <rect x="14" y="128" width="118" height="76" fill="#121613" stroke="#292E29" strokeWidth="1.5" />
            <text x="24" y="148" fill="#B8FF5C" fontSize="10" fontFamily="JetBrains Mono" fontWeight="bold">
              U3: 3.3V 1.5A LDO
            </text>
            <text x="24" y="164" fill="#E9ECE7" fontSize="9" fontFamily="JetBrains Mono">
              TL1963A-33DCYR
            </text>
            <text x="24" y="180" fill="#969D96" fontSize="8.5" fontFamily="JetBrains Mono">
              SOT223-4 Reg
            </text>
            <text x="24" y="194" fill="#969D96" fontSize="8.5" fontFamily="JetBrains Mono">
              10µF/4.7µF/0.1µF
            </text>

            {/* FT231XQ Bridge Block */}
            <rect x="186" y="28" width="145" height="76" fill="#121613" stroke="#292E29" strokeWidth="1.5" />
            <text x="196" y="48" fill="#E9ECE7" fontSize="10" fontFamily="JetBrains Mono" fontWeight="bold">
              U2: FT231XQ-R
            </text>
            <text x="196" y="64" fill="#969D96" fontSize="8.5" fontFamily="JetBrains Mono">
              USB-UART (20-QFN)
            </text>
            <text x="196" y="80" fill="#E5A64B" fontSize="8.5" fontFamily="JetBrains Mono">
              D+/D-: 27Ω Match
            </text>
            <text x="196" y="94" fill="#B8FF5C" fontSize="8.5" fontFamily="JetBrains Mono">
              DTR/RTS -&gt; 2x SS8050
            </text>

            {/* ESP32-S3 Core Block */}
            <rect x="382" y="28" width="164" height="176" fill="#121613" stroke="#B8FF5C" strokeWidth="1.5" />
            <text x="394" y="52" fill="#B8FF5C" fontSize="10.5" fontFamily="JetBrains Mono" fontWeight="bold">
              U1: ESP32-S3-MINI-1
            </text>
            <text x="394" y="70" fill="#E9ECE7" fontSize="9" fontFamily="JetBrains Mono">
              ESP32-S3FN8 (8MB SPI)
            </text>
            <text x="394" y="92" fill="#969D96" fontSize="8.5" fontFamily="JetBrains Mono">
              • Dual XTensa LX7
            </text>
            <text x="394" y="108" fill="#969D96" fontSize="8.5" fontFamily="JetBrains Mono">
              • 2.4GHz Wi-Fi + BLE 5
            </text>
            <text x="394" y="124" fill="#E5A64B" fontSize="8.5" fontFamily="JetBrains Mono">
              • Auto-Boot (EN / IO0)
            </text>
            <text x="394" y="140" fill="#969D96" fontSize="8.5" fontFamily="JetBrains Mono">
              • 24-Pos 2.54mm GPIO
            </text>
            <rect x="394" y="158" width="140" height="32" fill="#0B0D0C" stroke="#292E29" />
            <text x="404" y="178" fill="#E5A64B" fontSize="8.5" fontFamily="JetBrains Mono">
              ANTENNA KEEP-OUT ZONE
            </text>

            {/* PCB Trace Interconnects */}
            <path d="M132 58 H186" stroke="#E5A64B" strokeWidth="1.75" />
            <path d="M73 104 V128" stroke="#E5A64B" strokeWidth="1.75" />
            <path d="M132 166 H382" stroke="#B8FF5C" strokeWidth="1.75" strokeDasharray="4 2" />
            <path d="M331 66 H382" stroke="#B8FF5C" strokeWidth="1.75" />
            <text x="140" y="52" fill="#E5A64B" fontSize="8" fontFamily="JetBrains Mono">
              D+/D-
            </text>
            <text x="338" y="58" fill="#B8FF5C" fontSize="8" fontFamily="JetBrains Mono">
              TX/RX
            </text>
            <text x="215" y="158" fill="#B8FF5C" fontSize="8.5" fontFamily="JetBrains Mono">
              +3.3V REGULATED RAIL (1.5A)
            </text>
          </svg>

          <p className="font-mono text-xs text-text-secondary">
            Verified from local Altium Designer project (<code className="text-amber">AE27-HW.PrjPcb</code>) and Bill of Materials (<code className="text-amber">components.xlsx</code>).
          </p>
        </div>
      )}

      {/* Layer 03: Autonomous Flight & Telemetry Vector */}
      {activeLayer === 'telemetry' && (
        <div className="p-4 sm:p-5 space-y-4">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-amber">
              SITL NAVIGATION & AUTHENTICATED TELEMETRY ENVELOPE
            </span>
            <span className="text-text-muted">MODE: CONCEPT / SITL LAB</span>
          </div>

          <svg
            viewBox="0 0 560 225"
            className="w-full h-auto bg-bg-primary border border-border-subtle rounded-sm p-2"
            role="img"
            aria-label="Autonomous Flight Path and Authenticated Telemetry Frame Diagram"
          >
            {/* Coordinate Grid Lines */}
            <line x1="20" y1="40" x2="540" y2="40" stroke="#292E29" strokeDasharray="2 4" />
            <line x1="20" y1="90" x2="540" y2="90" stroke="#292E29" strokeDasharray="2 4" />
            <line x1="20" y1="140" x2="540" y2="140" stroke="#292E29" strokeDasharray="2 4" />
            <line x1="140" y1="15" x2="140" y2="155" stroke="#292E29" strokeDasharray="2 4" />
            <line x1="300" y1="15" x2="300" y2="155" stroke="#292E29" strokeDasharray="2 4" />
            <line x1="450" y1="15" x2="450" y2="155" stroke="#292E29" strokeDasharray="2 4" />

            {/* Planned Flight Path Trajectory */}
            <path
              d="M 45 130 Q 140 35, 250 85 T 485 42"
              fill="none"
              stroke="#E5A64B"
              strokeWidth="2.2"
            />
            {/* Waypoint Nodes */}
            <circle cx="45" cy="130" r="4.5" fill="#0B0D0C" stroke="#B8FF5C" strokeWidth="2" />
            <text x="35" y="148" fill="#B8FF5C" fontSize="8.5" fontFamily="JetBrains Mono">
              WP_00 (HOME)
            </text>

            <circle cx="175" cy="58" r="4.5" fill="#0B0D0C" stroke="#E5A64B" strokeWidth="2" />
            <text x="145" y="45" fill="#E5A64B" fontSize="8.5" fontFamily="JetBrains Mono">
              WP_01 (SEQ:0x41)
            </text>

            <circle cx="335" cy="92" r="4.5" fill="#0B0D0C" stroke="#E5A64B" strokeWidth="2" />
            <text x="305" y="112" fill="#E5A64B" fontSize="8.5" fontFamily="JetBrains Mono">
              WP_02 (SEQ:0x42)
            </text>

            <circle cx="485" cy="42" r="5" fill="#B8FF5C" />
            <text x="435" y="28" fill="#B8FF5C" fontSize="8.5" fontFamily="JetBrains Mono">
              WP_03 (RTL_GUARD)
            </text>

            {/* Bottom Frame Anatomy Strip */}
            <rect x="20" y="168" width="520" height="44" fill="#121613" stroke="#292E29" />
            <text x="30" y="185" fill="#969D96" fontSize="8.5" fontFamily="JetBrains Mono">
              TELEMETRY FRAME:
            </text>
            <text x="30" y="201" fill="#E9ECE7" fontSize="9.5" fontFamily="JetBrains Mono">
              [STX:1B] [LEN:1B] [SEQ:4B (64-Bit Anti-Replay Window)] [SYS/MSG:2B] [PAYLOAD] [MAC_TAG:16B]
            </text>
          </svg>

          <p className="font-mono text-xs text-text-secondary">
            Connecting embedded sensor buses, SITL waypoint state machines, and cryptographic anti-replay telemetry verification.
          </p>
        </div>
      )}
    </div>
  );
};

/**
 * Reusable Technical Diagram Renderer for Project & Pillar Pages
 */
export const DiagramRenderer: React.FC<{ kind: DiagramKind; caption?: string }> = ({
  kind,
  caption,
}) => {
  return (
    <figure className="bg-bg-secondary border border-border-subtle rounded-sm p-4 sm:p-6 space-y-3">
      <div className="flex items-center justify-between border-b border-border-subtle pb-2.5 text-[11px] font-mono text-text-muted">
        <span>SCHEMATIC.ID // {kind.toUpperCase()}</span>
        <span>VECTOR SPECIFICATION</span>
      </div>

      <div className="overflow-x-auto">
        {kind === 'chip8-vm-arch' && (
          <svg viewBox="0 0 680 220" className="w-full min-w-[520px] h-auto">
            <rect x="15" y="20" width="190" height="180" fill="#0B0D0C" stroke="#B8FF5C" strokeWidth="1.5" />
            <text x="28" y="42" fill="#B8FF5C" fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">
              4KB RAM (0x000 - 0xFFF)
            </text>
            <rect x="28" y="54" width="164" height="32" fill="#121613" stroke="#292E29" />
            <text x="36" y="74" fill="#969D96" fontSize="9.5" fontFamily="JetBrains Mono">
              0x050-0x09F: Font Sprites
            </text>
            <rect x="28" y="94" width="164" height="90" fill="#121613" stroke="#B8FF5C" strokeDasharray="3 2" />
            <text x="36" y="118" fill="#E9ECE7" fontSize="10" fontFamily="JetBrains Mono">
              0x200-0xFFF: Program ROM
            </text>
            <text x="36" y="138" fill="#B8FF5C" fontSize="9" fontFamily="JetBrains Mono">
              op = mem[pc]&lt;&lt;8 | mem[pc+1]
            </text>

            <rect x="245" y="20" width="205" height="180" fill="#0B0D0C" stroke="#292E29" strokeWidth="1.5" />
            <text x="258" y="42" fill="#E9ECE7" fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">
              CPU REGISTER FILE
            </text>
            <text x="258" y="68" fill="#B8FF5C" fontSize="9.5" fontFamily="JetBrains Mono">
              • V0..VE: 15x 8-Bit Regs
            </text>
            <text x="258" y="88" fill="#E5A64B" fontSize="9.5" fontFamily="JetBrains Mono">
              • VF: Carry/Collision Flag
            </text>
            <text x="258" y="108" fill="#E9ECE7" fontSize="9.5" fontFamily="JetBrains Mono">
              • I: 16-Bit Index Register
            </text>
            <text x="258" y="128" fill="#E9ECE7" fontSize="9.5" fontFamily="JetBrains Mono">
              • PC: 16-Bit Program Counter
            </text>
            <text x="258" y="148" fill="#969D96" fontSize="9.5" fontFamily="JetBrains Mono">
              • Stack[16] + SP
            </text>
            <text x="258" y="168" fill="#969D96" fontSize="9.5" fontFamily="JetBrains Mono">
              • 60Hz Delay &amp; Sound Timers
            </text>

            <rect x="490" y="20" width="175" height="180" fill="#0B0D0C" stroke="#E5A64B" strokeWidth="1.5" />
            <text x="502" y="42" fill="#E5A64B" fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">
              DISPLAY &amp; KEYPAD
            </text>
            <rect x="504" y="58" width="146" height="74" fill="#121613" stroke="#B8FF5C" />
            <text x="518" y="92" fill="#B8FF5C" fontSize="10" fontFamily="JetBrains Mono">
              64 × 32 Monochrome
            </text>
            <text x="518" y="110" fill="#969D96" fontSize="8.5" fontFamily="JetBrains Mono">
              XOR Sprite Blitter
            </text>
            <text x="504" y="158" fill="#E9ECE7" fontSize="9.5" fontFamily="JetBrains Mono">
              16-Key Hex Keypad (0-F)
            </text>

            <path d="M205 110 H245" stroke="#B8FF5C" strokeWidth="2" />
            <path d="M450 110 H490" stroke="#E5A64B" strokeWidth="2" />
          </svg>
        )}

        {kind === 'esp32-s3-usbc-pcb' && (
          <svg viewBox="0 0 680 210" className="w-full min-w-[520px] h-auto">
            <rect x="15" y="25" width="145" height="160" fill="#0B0D0C" stroke="#E5A64B" strokeWidth="1.5" />
            <text x="26" y="48" fill="#E5A64B" fontSize="10.5" fontFamily="JetBrains Mono" fontWeight="bold">
              USB-C &amp; ESD STAGE
            </text>
            <text x="26" y="72" fill="#E9ECE7" fontSize="9" fontFamily="JetBrains Mono">
              J1: 217179-0001 (24P)
            </text>
            <text x="26" y="92" fill="#969D96" fontSize="9" fontFamily="JetBrains Mono">
              CC1/2: 2x 5.1kΩ 0402
            </text>
            <text x="26" y="112" fill="#B8FF5C" fontSize="9" fontFamily="JetBrains Mono">
              TVS: AQ3045-01ETG
            </text>
            <text x="26" y="132" fill="#969D96" fontSize="9" fontFamily="JetBrains Mono">
              D+/D-: 2x 27Ω 0402
            </text>

            <rect x="200" y="25" width="210" height="72" fill="#0B0D0C" stroke="#292E29" strokeWidth="1.5" />
            <text x="212" y="46" fill="#E9ECE7" fontSize="10" fontFamily="JetBrains Mono" fontWeight="bold">
              FT231XQ-R + AUTO-RESET
            </text>
            <text x="212" y="66" fill="#969D96" fontSize="9" fontFamily="JetBrains Mono">
              20-QFN UART + 2x SS8050-G NPN
            </text>
            <text x="212" y="84" fill="#B8FF5C" fontSize="8.5" fontFamily="JetBrains Mono">
              DTR#/RTS# -&gt; EN &amp; GPIO0 Strapping
            </text>

            <rect x="200" y="113" width="210" height="72" fill="#0B0D0C" stroke="#B8FF5C" strokeWidth="1.5" />
            <text x="212" y="134" fill="#B8FF5C" fontSize="10" fontFamily="JetBrains Mono" fontWeight="bold">
              TL1963A-33DCYR LDO (1.5A)
            </text>
            <text x="212" y="154" fill="#E9ECE7" fontSize="9" fontFamily="JetBrains Mono">
              SOT223-4 · +5V VBUS to +3.3V
            </text>
            <text x="212" y="172" fill="#969D96" fontSize="8.5" fontFamily="JetBrains Mono">
              Decoupling: 10µF / 4.7µF / 1µF / 0.1µF
            </text>

            <rect x="450" y="25" width="215" height="160" fill="#0B0D0C" stroke="#B8FF5C" strokeWidth="1.5" />
            <text x="464" y="48" fill="#B8FF5C" fontSize="10.5" fontFamily="JetBrains Mono" fontWeight="bold">
              ESP32-S3-MINI-1-N8
            </text>
            <text x="464" y="72" fill="#E9ECE7" fontSize="9.5" fontFamily="JetBrains Mono">
              8MB SPI Flash · 2.4GHz RF
            </text>
            <text x="464" y="96" fill="#969D96" fontSize="9" fontFamily="JetBrains Mono">
              SW_EN &amp; SW_BOOT: PTS645SH50
            </text>
            <text x="464" y="116" fill="#E5A64B" fontSize="9" fontFamily="JetBrains Mono">
              LEDs: VLMG1500 / VLMS1500
            </text>
            <text x="464" y="136" fill="#E9ECE7" fontSize="9" fontFamily="JetBrains Mono">
              Breakout: 24-Pos 2.54mm (22284245)
            </text>

            <path d="M160 60 H200" stroke="#E5A64B" strokeWidth="2" />
            <path d="M160 150 H200" stroke="#E5A64B" strokeWidth="2" />
            <path d="M410 60 H450" stroke="#B8FF5C" strokeWidth="2" />
            <path d="M410 150 H450" stroke="#B8FF5C" strokeWidth="2" />
          </svg>
        )}

        {kind !== 'chip8-vm-arch' && kind !== 'esp32-s3-usbc-pcb' && (
          <svg viewBox="0 0 680 190" className="w-full min-w-[500px] h-auto">
            <rect x="16" y="24" width="190" height="142" fill="#0B0D0C" stroke="#292E29" strokeWidth="1.5" />
            <text x="30" y="50" fill="#B8FF5C" fontSize="10.5" fontFamily="JetBrains Mono" fontWeight="bold">
              STAGE 01 // INPUT &amp; BUS
            </text>
            <text x="30" y="76" fill="#E9ECE7" fontSize="9.5" fontFamily="JetBrains Mono">
              {kind.includes('drone') || kind.includes('sitl') || kind.includes('swarm') || kind.includes('mavlink') || kind.includes('flight')
                ? 'Sensors / Telemetry Frame'
                : 'Binary / Protocol Input'}
            </text>
            <text x="30" y="98" fill="#969D96" fontSize="8.5" fontFamily="JetBrains Mono">
              Strict Framing &amp; Alignment
            </text>
            <text x="30" y="118" fill="#969D96" fontSize="8.5" fontFamily="JetBrains Mono">
              Boundary &amp; Header Check
            </text>

            <rect x="245" y="24" width="190" height="142" fill="#0B0D0C" stroke="#B8FF5C" strokeWidth="1.5" />
            <text x="259" y="50" fill="#B8FF5C" fontSize="10.5" fontFamily="JetBrains Mono" fontWeight="bold">
              STAGE 02 // CORE ENGINE
            </text>
            <text x="259" y="76" fill="#E9ECE7" fontSize="9.5" fontFamily="JetBrains Mono">
              {kind === 'elf-memory-layout' && 'Struct / GOT / PLT Layout'}
              {kind === 'stm32-bluepill-pcb' && 'STM32F103C8T6 Cortex-M3'}
              {kind === 'c-bank-storage' && '8 Modular C Units (src/)'}
              {kind === 'recon-pipeline' && 'AutoRat & Nuclei_Radar'}
              {kind === 'drone-telemetry-arch' && 'Sequence & CRC Validator'}
              {kind === 'sitl-nav-loop' && 'EKF & Waypoint Controller'}
              {kind === 'swarm-consensus-mesh' && 'Neighbor State Table'}
              {kind === 'secure-mavlink-channel' && '64-Bit Anti-Replay Window'}
              {kind === 'embedded-flight-bus' && 'SPI / I2C / PWM Loop'}
              {kind === 'android-ipc-binder' && 'Intent & Binder IPC Audit'}
            </text>
            <text x="259" y="98" fill="#E5A64B" fontSize="8.5" fontFamily="JetBrains Mono">
              Deterministic State Transition
            </text>
            <text x="259" y="118" fill="#969D96" fontSize="8.5" fontFamily="JetBrains Mono">
              Zero Unchecked Assumptions
            </text>

            <rect x="474" y="24" width="190" height="142" fill="#0B0D0C" stroke="#E5A64B" strokeWidth="1.5" />
            <text x="488" y="50" fill="#E5A64B" fontSize="10.5" fontFamily="JetBrains Mono" fontWeight="bold">
              STAGE 03 // VERIFICATION
            </text>
            <text x="488" y="76" fill="#E9ECE7" fontSize="9.5" fontFamily="JetBrains Mono">
              {kind.includes('drone') || kind.includes('sitl') || kind.includes('swarm') || kind.includes('mavlink')
                ? 'Failsafe & Telemetry HUD'
                : 'Verified Output & Logs'}
            </text>
            <text x="488" y="98" fill="#969D96" fontSize="8.5" fontFamily="JetBrains Mono">
              Reproducible Lab Evidence
            </text>
            <text x="488" y="118" fill="#B8FF5C" fontSize="8.5" fontFamily="JetBrains Mono">
              Documented Architecture
            </text>

            <path d="M206 95 H245" stroke="#B8FF5C" strokeWidth="2" />
            <path d="M435 95 H474" stroke="#E5A64B" strokeWidth="2" />
          </svg>
        )}
      </div>

      {caption && (
        <figcaption className="text-xs font-mono text-text-secondary pt-1">
          FIG // {caption}
        </figcaption>
      )}
    </figure>
  );
};
