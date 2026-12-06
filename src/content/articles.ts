import { ArticleEntry, BlogCategory } from '../types/content';

import ldPreloadMd from './articles/ld-preload-hooking.md?raw';
import n1njaShopMd from './articles/n1njashop-icmtc-2025.md?raw';
import strippedBinariesMd from './articles/stripped-and-unstripped-binaries.md?raw';
import gotPltMd from './articles/elf-got-plt-dynamic-linking.md?raw';
import esp32HwMd from './articles/esp32-s3-usbc-hardware-architecture.md?raw';
import uavTelemetryMd from './articles/uav-telemetry-framing-security.md?raw';
import htbSauMd from './articles/htb-sau-walkthrough.md?raw';
import htbPcMd from './articles/htb-pc-walkthrough.md?raw';
import whatIsPeMd from './articles/what-is-pe.md?raw';

function estimateReadingTime(markdown: string): string {
  const words = markdown.trim().split(/\s+/).length;
  const minutes = Math.max(3, Math.ceil(words / 185));
  return `${minutes} min read`;
}

export const BLOG_CATEGORIES: BlogCategory[] = [
  'Binary Exploitation',
  'Reverse Engineering',
  'Web Security',
  'Android Security',
  'Linux and Systems',
  'Embedded Engineering',
  'Drone Engineering',
  'Autonomous Systems',
  'Hardware Security',
  'Engineering Notes',
  'Tutorials and Experiments',
];

export const ARTICLES: ArticleEntry[] = [
  {
    slug: 'ld-preload-hooking',
    title: 'LD_PRELOAD Function Hooking: Intercepting Runtime Library Calls on Linux',
    description:
      'How to alter a compiled ELF binary’s password verification behavior at runtime without patching a single byte on disk, using dynamic linker symbol interposition (LD_PRELOAD and dlsym RTLD_NEXT).',
    category: 'Linux and Systems',
    entryType: 'Published Write-up',
    publishedAt: '2026-08-31',
    updatedAt: '2026-08-31',
    readingTime: estimateReadingTime(ldPreloadMd),
    tags: ['Linux', 'Reverse Engineering', 'LD_PRELOAD', 'Hooking', 'C', 'ELF'],
    featured: true,
    externalCanonicalUrl: 'https://horus405.github.io/posts/LD_PRELOAD-Hooking/',
    relatedProjects: ['custom-elf-packer-parser'],
    content: ldPreloadMd,
  },
  {
    slug: 'n1njashop-icmtc-2025',
    title: 'n1njaShop v1.0 — Backup Binary Reversing & Struct Function-Pointer Overflow (ICMTC 2025)',
    description:
      'Reversing a 64-bit ELF backup utility extracted via LFI in ICMTC 2025, reconstructing its 144-byte C struct in IDA, bypassing a 20-char repetition filter, and overwriting a handler pointer to execute admin_backup_handler.',
    category: 'Binary Exploitation',
    entryType: 'Published Write-up',
    publishedAt: '2025-06-28',
    updatedAt: '2025-06-28',
    readingTime: estimateReadingTime(n1njaShopMd),
    tags: ['Binary Exploitation', 'Reverse Engineering', 'CTF', 'ICMTC 2025', 'IDA Pro', 'GDB'],
    featured: true,
    externalCanonicalUrl:
      'https://horus405.github.io/posts/n1njaShop-v1.0-Web-ChallengeWriteup-ICMTC-2025/',
    relatedProjects: ['custom-elf-packer-parser'],
    content: n1njaShopMd,
  },
  {
    slug: 'esp32-s3-usbc-hardware-architecture',
    title: 'Designing the AE27-HW ESP32-S3 USB-C Development Board: Power, ESD & Auto-Reset Architecture',
    description:
      'Engineering documentation for the custom AE27-HW ESP32-S3-MINI-1-N8 PCB in Altium Designer, covering USB-C CC pull-downs, TL1963A 1.5A LDO decoupling, AQ3045 TVS protection, and FT231XQ auto-reset logic.',
    category: 'Embedded Engineering',
    entryType: 'Lab Research Note',
    publishedAt: '2026-09-02',
    readingTime: estimateReadingTime(esp32HwMd),
    tags: ['ESP32-S3', 'PCB Design', 'Altium Designer', 'USB-C', 'Hardware', 'Alex Eagles'],
    featured: true,
    relatedProjects: ['embedded-flight-system-experiments'],
    content: esp32HwMd,
  },
  {
    slug: 'stripped-and-unstripped-binaries',
    title: 'Stripped vs. Unstripped ELF Binaries: Locating main() Without Symbol Tables',
    description:
      'Understanding the structural difference between stripped (gcc -s) and unstripped ELF binaries, and tracing execution from the e_entry (_start) header through __libc_start_main in GDB to recover main().',
    category: 'Reverse Engineering',
    entryType: 'Published Write-up',
    publishedAt: '2023-07-01',
    readingTime: estimateReadingTime(strippedBinariesMd),
    tags: ['Binary Exploitation', 'Reverse Engineering', 'ELF', 'GDB', 'x86-64 ABI'],
    featured: true,
    externalCanonicalUrl: 'https://horus405.github.io/posts/Stripped-and-Unstripped-Binaries/',
    relatedProjects: ['custom-elf-packer-parser'],
    content: strippedBinariesMd,
  },
  {
    slug: 'elf-got-plt-dynamic-linking',
    title: 'ELF Dynamic Linking Internals: Procedure Linkage Table (PLT) & Global Offset Table (GOT)',
    description:
      'Dissecting how dynamically linked Linux binaries resolve shared library symbols lazily via _dl_runtime_resolve, how GOT overwrites work in memory corruption labs, and how Full RELRO hardens the binary.',
    category: 'Reverse Engineering',
    entryType: 'Lab Research Note',
    publishedAt: '2025-02-14',
    readingTime: estimateReadingTime(gotPltMd),
    tags: ['ELF', 'GOT / PLT', 'Dynamic Linking', 'RELRO', 'Linux Internals'],
    relatedProjects: ['custom-elf-packer-parser'],
    content: gotPltMd,
  },
  {
    slug: 'uav-telemetry-framing-security',
    title: 'Telemetry Framing, Replay Resistance & SITL Fault Injection in Autonomous Drone Links',
    description:
      'Evaluating authentication tags, 64-packet sliding sequence windows for anti-replay defense, and software-in-the-loop (SITL) fault injection for resilient UAV telemetry links.',
    category: 'Drone Engineering',
    entryType: 'Lab Research Note',
    publishedAt: '2026-09-18',
    readingTime: estimateReadingTime(uavTelemetryMd),
    tags: ['Drone Security', 'Telemetry', 'Autonomous Systems', 'SITL', 'Protocol Security', 'C'],
    featured: true,
    relatedProjects: ['secure-drone-comms-lab', 'drone-telemetry-dashboard', 'autonomous-drone-simulation'],
    content: uavTelemetryMd,
  },
  {
    slug: 'what-is-pe',
    title: 'What is PE? — Windows Portable Executable Format Internals (Arabic)',
    description:
      'A practical walkthrough of the Windows Portable Executable (PE) structure using PE-bear on calc.exe, covering the DOS Header, e_lfanew, NT Headers, Optional Header, Section Table, and Data Directories.',
    category: 'Reverse Engineering',
    entryType: 'Published Write-up',
    publishedAt: '2024-11-21',
    readingTime: estimateReadingTime(whatIsPeMd),
    tags: ['Windows', 'PE Format', 'Reverse Engineering', 'Binary Exploitation', 'Arabic'],
    relatedProjects: ['custom-elf-packer-parser'],
    content: whatIsPeMd,
  },
  {
    slug: 'htb-sau-walkthrough',
    title: 'HackTheBox — Sau Machine Walkthrough: SSRF Chaining & Service Enumeration',
    description:
      'Step-by-step walkthrough of the HackTheBox Sau machine: leveraging request-baskets SSRF (CVE-2023-27163) to reach an internal filtered Maltrail instance, command injection, and systemd pager privilege escalation.',
    category: 'Web Security',
    entryType: 'Published Write-up',
    publishedAt: '2023-07-10',
    readingTime: estimateReadingTime(htbSauMd),
    tags: ['HackTheBox', 'CTF', 'SSRF', 'Command Injection', 'Linux'],
    externalCanonicalUrl: 'https://horus405.github.io/posts/Sau-Walkthrough/',
    relatedProjects: ['autorat-recon-automation'],
    content: htbSauMd,
  },
  {
    slug: 'htb-pc-walkthrough',
    title: 'HackTheBox — PC Machine Walkthrough: gRPC Enumeration, SQLi & Local Port Forwarding',
    description:
      'Enumerating an exposed gRPC reflection endpoint with grpcui, exploiting authenticated SQL injection in protobuf service handlers, and tunneling internal localhost services via SSH.',
    category: 'Web Security',
    entryType: 'Published Write-up',
    publishedAt: '2023-05-30',
    readingTime: estimateReadingTime(htbPcMd),
    tags: ['HackTheBox', 'CTF', 'gRPC', 'SQL Injection', 'Port Forwarding'],
    externalCanonicalUrl: 'https://horus405.github.io/posts/PC-Walkthrough/',
    relatedProjects: ['autorat-recon-automation'],
    content: htbPcMd,
  },
];
