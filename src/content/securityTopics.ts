import { SecurityTopicArea } from '../types/content';

export const SECURITY_TOPICS: SecurityTopicArea[] = [
  {
    id: 'binary-exploitation',
    code: 'SEC-01 // PWN',
    title: 'Binary Exploitation & Memory Corruption',
    overview:
      'Investigating how memory management errors in compiled C/C++ binaries corrupt control-flow data structures across the stack, data segments, and glibc heap allocator.',
    subtopics: [
      'Stack-based memory corruption & saved RIP overwrites',
      'Intra-structure buffer overflows & function-pointer hijacking',
      'Return-Oriented Programming (ROP), ret2libc & stack pivoting',
      'Glibc ptmalloc heap chunk metadata & tcache poisoning primitives',
      'Format string arbitrary read/write primitives',
      'Mitigation analysis: NX, ASLR, Stack Canaries, PIE & Partial/Full RELRO',
    ],
    tools: ['GDB', 'pwndbg', 'pwntools', 'ROPgadget', 'one_gadget', 'checksec', 'Python'],
    publishedFindingsSlugs: ['n1njashop-icmtc-2025', 'stripped-and-unstripped-binaries'],
    labNotesSlugs: ['elf-got-plt-dynamic-linking'],
    relatedProjectSlugs: ['custom-elf-packer-parser'],
    labEnvironmentNote:
      'All memory corruption experiments are conducted in local Linux containers, pwn.college academic modules, and authorized CTF competitions (ICMTC 2025).',
  },
  {
    id: 'reverse-engineering',
    code: 'SEC-02 // REV',
    title: 'Reverse Engineering & Binary Internals',
    overview:
      'Dissecting compiled executables at the machine-instruction and file-format level to reconstruct program logic, data structures, and dynamic linker behavior without source code.',
    subtopics: [
      'x86-64 (SysV ABI) & ARM64 assembly analysis and control-flow reconstruction',
      'ELF64 file anatomy: Elf64_Ehdr, PT_LOAD segments, .symtab vs .dynsym',
      'Recovering main() and internal structures in symbol-stripped binaries (gcc -s)',
      'Dynamic linker interposition (LD_PRELOAD, dlsym RTLD_NEXT, PLT/GOT trampolines)',
      'VM-based protection concepts & custom ELF binary packing (myPacker)',
      'PE (Portable Executable) header and Windows architecture fundamentals (Ongoing Study)',
    ],
    tools: ['IDA Pro 9.1', 'Ghidra', 'Binary Ninja', 'GDB / pwndbg', 'readelf', 'objdump', 'strace / ltrace'],
    publishedFindingsSlugs: ['ld-preload-hooking', 'stripped-and-unstripped-binaries', 'n1njashop-icmtc-2025'],
    labNotesSlugs: ['elf-got-plt-dynamic-linking'],
    relatedProjectSlugs: ['custom-elf-packer-parser', 'chip8-emulator-c', 'c-bank-management-system'],
    labEnvironmentNote:
      'Focused on academic coursework binaries, custom-compiled C targets (such as Bank Management System & myPacker), and authorized CTF challenges.',
  },
  {
    id: 'web-api-security',
    code: 'SEC-03 // WEB-API',
    title: 'Web & API Security',
    overview:
      'Analyzing authentication workflows, broken access controls, server-side request handling, and RPC endpoints where application state assumptions break down.',
    subtopics: [
      'Authentication & session management vulnerabilities (JWT attacks, token scope)',
      'Authorization flaws, IDOR & multi-step business logic bypasses',
      'Server-Side Request Forgery (SSRF) pivoting across internal services',
      'gRPC service reflection enumeration & Protobuf parameter injection',
      'GraphQL introspection, rate-limit evasion & API security auditing',
      'Local File Inclusion (LFI) to native binary extraction chains',
    ],
    tools: ['Burp Suite Pro', 'grpcui', 'sqlmap', 'Nuclei', 'ffuf', 'curl', 'Python Requests'],
    publishedFindingsSlugs: ['htb-sau-walkthrough', 'htb-pc-walkthrough', 'n1njashop-icmtc-2025'],
    labNotesSlugs: [],
    relatedProjectSlugs: ['autorat-recon-automation'],
    labEnvironmentNote:
      'Practiced on authorized HackTheBox machines (Sau, PC), PortSwigger labs, and scoped bug bounty targets.',
  },
  {
    id: 'android-security',
    code: 'SEC-04 // ANDROID',
    title: 'Android Application Security',
    overview:
      'Auditing Android APK packages through static DEX decompilation, manifest inspection, IPC boundary testing, and dynamic runtime instrumentation.',
    subtopics: [
      'Android application architecture, APK structure & v1/v2/v3 signing schemes',
      'Exported Activities, Intent spoofing & unvalidated extras',
      'ContentProvider URI permissions, SQL injection & path traversal',
      'BroadcastReceivers, background Services & PendingIntent pitfalls',
      'Deep Links / App Links validation flaws',
      'Bluetooth Low Energy (BLE) GATT characteristic inspection & dynamic Frida hooking',
    ],
    tools: ['JADX-GUI', 'JEB Decompiler', 'Frida', 'ADB', 'Androguard', 'Android Studio'],
    publishedFindingsSlugs: [],
    labNotesSlugs: ['ld-preload-hooking'],
    relatedProjectSlugs: ['android-security-experiments'],
    labEnvironmentNote:
      'Documented across 14+ local laboratory notebooks (Android BlackBelt & Hextree labs) using dedicated Android emulator instances.',
  },
  {
    id: 'linux-network-security',
    code: 'SEC-05 // LINUX-NET',
    title: 'Linux Internals & Network Security',
    overview:
      'Understanding operating system privilege boundaries, virtual memory management, process execution environments, and network protocol traffic analysis.',
    subtopics: [
      'Linux virtual memory layout, page permissions & /proc/<pid>/maps inspection',
      'Dynamic loader environment security (LD_PRELOAD, AT_SECURE, setuid boundaries)',
      'Privilege escalation vectors: sudoers misconfigurations, systemd pagers & capabilities',
      'SSH local/remote port forwarding & internal network pivoting',
      'Active and passive network traffic capture & protocol dissection',
      'Ring-3 userland rootkit mechanics (LD_PRELOAD syscall/libc wrapping study)',
    ],
    tools: ['Linux', 'Wireshark', 'Nmap', 'OpenSSH', 'linpeas', 'gcc', 'systemd'],
    publishedFindingsSlugs: ['ld-preload-hooking', 'htb-sau-walkthrough', 'htb-pc-walkthrough'],
    labNotesSlugs: ['elf-got-plt-dynamic-linking', 'uav-telemetry-framing-security'],
    relatedProjectSlugs: ['custom-elf-packer-parser', 'secure-drone-comms-lab'],
    labEnvironmentNote:
      'Conducted in isolated VirtualBox/WSL2 Linux virtual machines and authorized HackTheBox network labs.',
  },
  {
    id: 'vulnerability-research',
    code: 'SEC-06 // VR-LAB',
    title: 'Vulnerability Research & Security Tooling',
    overview:
      'Combining automated reconnaissance with manual root-cause analysis to understand how vulnerabilities emerge in real software and embedded protocols.',
    subtopics: [
      'Reproducible vulnerability lab construction & CVE root-cause analysis',
      'Custom reconnaissance & Nuclei template aggregation tooling (AutoRat, Nuclei_Radar)',
      'Integer overflow/underflow & out-of-bounds (OOB) read/write mechanics',
      'Embedded & UAV telemetry protocol threat modeling (replay, spoofing, parser bounds)',
      'Technical documentation & responsible disclosure principles',
    ],
    tools: ['Python', 'C', 'Git', 'IDA Pro', 'GDB', 'Nuclei', 'Docker'],
    publishedFindingsSlugs: ['n1njashop-icmtc-2025', 'htb-sau-walkthrough'],
    labNotesSlugs: ['uav-telemetry-framing-security'],
    relatedProjectSlugs: ['autorat-recon-automation', 'nuclei-radar-aggregator', 'secure-drone-comms-lab'],
    labEnvironmentNote:
      'Strict adherence to authorized scopes, reproducible local Docker/VM testbeds, and responsible security engineering.',
  },
];
