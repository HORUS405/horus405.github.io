import { JournalEntry } from '../types/content';

export const JOURNAL_ENTRIES: JournalEntry[] = [
  {
    id: 'LOG-2026-09-18',
    date: '2026-09-18',
    title: 'Sliding-Window Anti-Replay Verification for Framed UAV Telemetry',
    shortDescription:
      'Implemented a 64-packet bitmask sliding window in C to evaluate how embedded flight telemetry parsers can reject replayed command frames while tolerating minor UDP out-of-order delivery.',
    category: 'Drone Engineering',
    entryStatus: 'Architecture Study',
    tags: ['Drone Security', 'Telemetry', 'C', 'Replay Resistance', 'SITL'],
    observations: [
      'A monotonic sequence counter paired with a single uint64_t bitmap tracks the last 64 sequence numbers in O(1) time and zero heap allocations.',
      'Frames older than (last_seq - 64) or with an already-set bit in window_bitmap are deterministically dropped before payload parsing.',
    ],
    codeSnippet: {
      language: 'c',
      label: 'replay_window.c',
      code: `uint32_t diff = st->last_seq - seq;
if (diff >= 64) return false; // Expired outside window
uint64_t mask = (1ULL << diff);
if (st->window_bitmap & mask) return false; // Replay detected!
st->window_bitmap |= mask;`,
    },
    relatedProjectSlug: 'secure-drone-comms-lab',
    relatedArticleSlug: 'uav-telemetry-framing-security',
  },
  {
    id: 'LOG-2026-09-02',
    date: '2026-09-02',
    title: 'AE27-HW ESP32-S3 USB-C Board: BOM Verification & CC Pin Configuration',
    shortDescription:
      'Finalized the 23-line SMD 0402/QFN/SOT223 Bill of Materials (components.xlsx) and schematic routing in Altium Designer for the AE27-HW ESP32-S3-MINI-1-N8 development board.',
    category: 'Embedded Engineering',
    entryStatus: 'Field Note',
    tags: ['ESP32-S3', 'Altium Designer', 'PCB Design', 'USB-C', 'Alex Eagles'],
    observations: [
      'Selected two independent 5.1kΩ 1% 0402 resistors (AC0402FR-075K1L) on CC1 and CC2 of the 217179-0001 USB-C connector to ensure reliable +5V VBUS delivery from native USB-C hosts.',
      'Paired the FT231XQ-R (20-QFN) USB-UART bridge with 27Ω series termination resistors (RC0402FR-0727RL) and an AQ3045-01ETG TVS diode array.',
      'Chose the TL1963A-33DCYR (1.5A LDO) to provide ample current headroom during 2.4GHz Wi-Fi TX bursts.',
    ],
    relatedProjectSlug: 'embedded-flight-system-experiments',
    relatedArticleSlug: 'esp32-s3-usbc-hardware-architecture',
  },
  {
    id: 'LOG-2026-08-31',
    date: '2026-08-31',
    title: 'Bypassing Binary Password Checks via LD_PRELOAD & dlsym(RTLD_NEXT)',
    shortDescription:
      'Solved a university binary challenge where patching the ELF on disk was prohibited by interposing strcmp() at runtime via LD_PRELOAD and building a C process launcher.',
    category: 'Linux and Systems',
    entryStatus: 'Lab Experiment',
    tags: ['Linux', 'LD_PRELOAD', 'Reverse Engineering', 'C', 'ELF'],
    observations: [
      'Using dlsym(RTLD_NEXT, "strcmp") allows the hooked function to delegate normal comparisons back to glibc while intercepting comparisons matching getenv("NEW_PASSWORD").',
      'Demonstrates why dynamic linker environment variables (LD_PRELOAD, LD_LIBRARY_PATH) are stripped by ld.so across setuid security boundaries.',
    ],
    codeSnippet: {
      language: 'c',
      label: 'hook.c',
      code: `real_strcmp = (strcmp_t)dlsym(RTLD_NEXT, "strcmp");
const char *new_password = getenv("NEW_PASSWORD");
if (new_password && real_strcmp(a, new_password) == 0) return 0;`,
    },
    relatedProjectSlug: 'custom-elf-packer-parser',
    relatedArticleSlug: 'ld-preload-hooking',
  },
  {
    id: 'LOG-2026-08-18',
    date: '2026-08-18',
    title: 'Android IPC Attack Surface: Exported Activities, ContentProviders & BLE',
    shortDescription:
      'Documented laboratory notes on Android application security covering Activity lifecycle hijacking, Intent spoofing, ContentProvider URI injection, and Bluetooth Low Energy (BLE) GATT inspection.',
    category: 'Android Security',
    entryStatus: 'Lab Experiment',
    tags: ['Android Security', 'JADX', 'JEB', 'IPC', 'BLE'],
    observations: [
      'Components declared with android:exported="true" (or defining an <intent-filter> on older SDK targets without explicit export flags) can be invoked directly by unprivileged third-party apps or via adb shell am start.',
      'ContentProviders that construct raw SQL queries from projection or selection arguments allow cross-application SQLite extraction.',
    ],
    codeSnippet: {
      language: 'bash',
      label: 'ADB IPC Verification Commands',
      code: `# Invoke an exported Activity with custom Intent extras
adb shell am start -n com.target.app/.ExportedActivity --es "auth_mode" "admin"

# Query an exported ContentProvider URI
adb shell content query --uri content://com.target.app.provider/users`,
    },
    relatedProjectSlug: 'android-security-experiments',
  },
  {
    id: 'LOG-2026-07-15',
    date: '2026-07-15',
    title: 'STM32F103 Blue Pill Schematic Capture & LQFP-48 Routing in Altium',
    shortDescription:
      'Designed custom schematic symbols (Schlib1.SchLib) and PCB footprints (PcbLib1.PcbLib) for an STM32F103C8T6 Cortex-M3 development board (Blue Pill.PrjPcb).',
    category: 'Embedded Engineering',
    entryStatus: 'Field Note',
    tags: ['STM32', 'ARM Cortex-M3', 'Altium Designer', 'PCB Design'],
    observations: [
      'Placed 100nF ceramic bypass capacitors immediately adjacent to each VDD/VSS pin pair on the LQFP-48 package.',
      'Routed the 8MHz HSE crystal oscillator and 32.768kHz RTC crystal with short symmetric traces isolated from high-speed GPIO switching lines.',
    ],
    relatedProjectSlug: 'embedded-flight-system-experiments',
    relatedArticleSlug: 'esp32-s3-usbc-hardware-architecture',
  },
  {
    id: 'LOG-2026-03-22',
    date: '2026-03-22',
    title: 'Parsing ELF64 Headers & Exploring Custom Binary Packers (myPacker)',
    shortDescription:
      'Built an experimental C ELF parser (elfParser) to inspect Elf64_Ehdr, PT_LOAD program headers, and entry-point redirection mechanics.',
    category: 'Reverse Engineering',
    entryStatus: 'Lab Experiment',
    tags: ['ELF64', 'C', 'Reverse Engineering', 'Linux Internals'],
    observations: [
      'Verified how e_phoff and e_phentsize index the Program Header Table that governs kernel memory mapping (mmap of PT_LOAD segments).',
      'Compared readelf -l output against custom C struct parsing over raw binary files.',
    ],
    relatedProjectSlug: 'custom-elf-packer-parser',
    relatedArticleSlug: 'stripped-and-unstripped-binaries',
  },
  {
    id: 'LOG-2026-02-01',
    date: '2026-02-01',
    title: 'Completing the CHIP-8 Virtual Machine & Opcode Dispatcher in C',
    shortDescription:
      'Implemented the 35-instruction CHIP-8 interpreter in C with 4KB RAM, 16 registers (V0–VF), 60Hz delay/sound timers, and XOR framebuffer sprite rendering.',
    category: 'Linux and Systems',
    entryStatus: 'Lab Experiment',
    tags: ['C', 'Emulator', 'CHIP-8', 'Computer Architecture'],
    observations: [
      'Merged big-endian byte pairs (memory[pc] << 8 | memory[pc + 1]) and used bitmask extraction for register indices VX (0x0F00) and VY (0x00F0).',
      'Noted how XOR sprite drawing naturally produces collision detection via VF = 1 when an existing lit pixel is flipped off.',
    ],
    relatedProjectSlug: 'chip8-emulator-c',
  },
  {
    id: 'LOG-2025-06-28',
    date: '2025-06-28',
    title: 'ICMTC 2025 n1njaShop v1.0: Bypassing the 20-Char Repetition Filter',
    shortDescription:
      'Reversed /app/backup_tool in IDA Pro 9.1 and crafted a non-repeating cyclic overflow payload to overwrite struct backups->handler with admin_backup_handler (0x401245).',
    category: 'Binary Exploitation',
    entryStatus: 'Lab Experiment',
    tags: ['Binary Exploitation', 'CTF', 'IDA Pro', 'GDB', 'ICMTC 2025'],
    observations: [
      'The binary rejected traditional "AAAA..." padding due to a streak check prohibiting >20 identical consecutive characters.',
      'Using repeating 4-byte blocks ("ABCD" * 16 + "EFGH" * 8) bypassed the filter while preserving active = 1 at offset 0x60 and overwriting handler at offset 0x84.',
    ],
    relatedProjectSlug: 'custom-elf-packer-parser',
    relatedArticleSlug: 'n1njashop-icmtc-2025',
  },
];
