import { ToolboxGroup } from '../types/content';

export const SITE_CONFIG = {
  identity: {
    handle: 'HORUS405',
    aliases: ['HORUS-405', 'HORUS05'],
    fullName: 'Ahmed Khaled',
    roleLine: 'Engineering Student · Alexandria, Egypt',
    university: 'Faculty of Engineering, Alexandria University',
    departmentFocus: 'Computer & Communication Engineering Interest',
    focusLine: 'Security Research / Low-Level Systems / Autonomous Systems',
    philosophy:
      'Understand the system. Investigate its boundaries. Build it. Test it. Document what you discover.',
    centralMessage:
      'I investigate how software and hardware work, how complex systems fail, and how to engineer more reliable and secure systems — from individual binaries to embedded devices and autonomous machines.',
    heroHeadline: 'Understanding systems by breaking assumptions.',
    heroSupporting:
      'Engineering student. Security enthusiast. Systems builder. Exploring how software, hardware, and autonomous machines work — and how to make them more secure.',
  },

  alexEagles: {
    teamName: 'Alex Eagles',
    institution: 'Alexandria University',
    editableRoleNote:
      'Involved with Alex Eagles at the Faculty of Engineering, Alexandria University — contributing to embedded electronics, custom PCB hardware design (AE27-HW), and exploring UAV telemetry, simulation, and flight-system reliability.',
    authenticityDisclaimer:
      'Note: Specific competition rankings, formal leadership titles, and airframe flight-test certifications are omitted unless formally verified. Listed autonomous systems entries clearly distinguish active hardware work from planned simulation templates.',
  },

  verifiedLinks: {
    github: {
      label: 'GitHub',
      handle: '@HORUS405',
      url: 'https://github.com/HORUS405',
      verified: true,
      category: 'Code & Repositories',
    },
    legacyBlog: {
      label: 'Jekyll Research Archive',
      handle: 'horus405.github.io',
      url: 'https://horus405.github.io/',
      verified: true,
      category: 'Technical Publication',
    },
    hackTheBox: {
      label: 'Hack The Box',
      handle: 'User #275956',
      url: 'https://app.hackthebox.com/users/275956',
      verified: true,
      category: 'Offensive Labs & CTF',
    },
    tryHackMe: {
      label: 'TryHackMe',
      handle: 'HORUS05',
      url: 'https://tryhackme.com/p/HORUS05',
      verified: true,
      category: 'Offensive Labs & CTF',
    },
    picoCtf: {
      label: 'picoCTF',
      handle: 'HORUS-405',
      url: 'https://play.picoctf.org/users/HORUS-405',
      verified: true,
      category: 'Offensive Labs & CTF',
    },
    hackerOne: {
      label: 'HackerOne',
      handle: 'horus05',
      url: 'https://hackerone.com/horus05/?type=user',
      verified: true,
      category: 'Vulnerability Research',
    },
    bugcrowd: {
      label: 'Bugcrowd',
      handle: 'HORUS-405',
      url: 'https://bugcrowd.com/HORUS-405',
      verified: true,
      category: 'Vulnerability Research',
    },
    linkedIn: {
      label: 'LinkedIn',
      handle: 'Ahmed Khaled',
      url: 'https://www.linkedin.com/in/ahmed-khaled-6b018a207/',
      verified: true,
      category: 'Professional Network',
    },
    twitter: {
      label: 'X (Twitter)',
      handle: '@Horus405',
      url: 'https://twitter.com/Horus405',
      verified: true,
      category: 'Community',
    },
    email: {
      label: 'Email',
      handle: 'ahmedkhaled201690@gmail.com',
      url: 'mailto:ahmedkhaled201690@gmail.com',
      verified: true,
      category: 'Direct Dispatch',
    },
    discord: {
      label: 'Discord',
      handle: 'horus405',
      url: '',
      verified: true,
      category: 'Direct Dispatch',
    },
  },

  /**
   * Editable "Currently Exploring" configuration (Section 5.5).
   * No invented percentages, fake deadlines, or fabricated live metrics.
   */
  currentlyExploring: [
    {
      id: 'FOCUS-01',
      domain: 'Binary Exploitation & Heap Internals',
      status: 'Active Lab Study',
      accent: 'green' as const,
      summary:
        'Investigating glibc ptmalloc chunk metadata, tcache poisoning primitives, return-oriented programming (ROP), and ELF dynamic linker behavior in local pwn.college and CTF lab environments.',
      tools: ['GDB / pwndbg', 'pwntools', 'IDA Pro', 'Ghidra', 'x86-64 ASM'],
      relatedLink: '/security',
    },
    {
      id: 'FOCUS-02',
      domain: 'Android Application Security & Instrumentation',
      status: 'Active Lab Study',
      accent: 'green' as const,
      summary:
        'Analyzing APK attack surfaces across exported Activities, ContentProviders, BroadcastReceivers, Deep Links, and BLE interfaces using static decompilation and runtime Frida hooks.',
      tools: ['JADX', 'JEB Decompiler', 'Frida', 'ADB', 'Android SDK'],
      relatedLink: '/security',
    },
    {
      id: 'FOCUS-03',
      domain: 'Embedded Hardware & Custom PCB Engineering',
      status: 'Hardware Prototyping',
      accent: 'amber' as const,
      summary:
        'Designing schematics and multi-layer PCBs in Altium Designer for ESP32-S3 USB-C (AE27-HW) and STM32F103 Blue Pill boards, focusing on clean power regulation, ESD protection, and hardware bring-up.',
      tools: ['Altium Designer', 'ESP32-S3', 'STM32F103', 'Embedded C', 'UART / SPI / I2C'],
      relatedLink: '/embedded',
    },
    {
      id: 'FOCUS-04',
      domain: 'Autonomous Drone Telemetry & Simulation',
      status: 'Architecture & Concept Study',
      accent: 'amber' as const,
      summary:
        'Exploring flight-control state estimation, MAVLink-style telemetry framing, software-in-the-loop (SITL) simulation concepts, and resilient communication links aligned with Alex Eagles work.',
      tools: ['Telemetry Protocols', 'Python', 'SITL Concepts', 'Sensor Fusion', 'Link Security'],
      relatedLink: '/autonomous',
    },
  ],
};

export const TOOLBOX_GROUPS: ToolboxGroup[] = [
  {
    id: 'prog-systems',
    title: 'Programming & Low-Level Systems',
    subtitle: 'Foundational languages, memory management, and operating system internals.',
    accent: 'green',
    items: [
      {
        name: 'C Programming',
        status: 'Used in Projects',
        description:
          'Pointers, manual heap allocation, structs, binary file I/O, socket programming, and virtual machine emulation.',
        evidenceOrContext: 'CHIP-8 Emulator, Bank Management System, Custom ELF Packer, Redis in C',
      },
      {
        name: 'Python',
        status: 'Used in Projects',
        description:
          'Security automation, exploit scripting, network protocol tooling, and backend services.',
        evidenceOrContext: 'AutoRat, Nuclei_Radar, pwntools exploit scripts, ICMTC 2025 payload generator',
      },
      {
        name: 'x86-64 & ARM Assembly',
        status: 'Practiced in Labs',
        description:
          'Calling conventions (SysV ABI), stack frame layout, register-level control flow, and shellcode construction.',
        evidenceOrContext: 'OST2 Assembly notes, SLAE shellcoding labs, stripped binary reversing',
      },
      {
        name: 'Linux Internals',
        status: 'Practiced in Labs',
        description:
          'Virtual memory layout, ELF dynamic linking (ld.so, GOT/PLT), LD_PRELOAD hooking, and process inspection.',
        evidenceOrContext: 'LD_PRELOAD Hooking write-up, glibc heap internals study',
      },
      {
        name: 'Bash & POSIX Tooling',
        status: 'Used in Projects',
        description:
          'Build automation, recon pipeline orchestration, and Linux environment configuration.',
        evidenceOrContext: 'AutoRat & Nuclei_Radar setup scripts, CTF lab automation',
      },
      {
        name: 'Git & Collaborative Workflows',
        status: 'Used in Projects',
        description:
          'Version control, branch management, and technical documentation across software and PCB repositories.',
        evidenceOrContext: 'GitHub repositories & Alex Eagles Phase 1 Git workflows',
      },
    ],
  },
  {
    id: 'binary-analysis',
    title: 'Binary Analysis & Exploitation',
    subtitle: 'Static decompilation, dynamic debugging, and memory corruption analysis.',
    accent: 'green',
    items: [
      {
        name: 'GDB & pwndbg',
        status: 'Practiced in Labs',
        description:
          'Runtime memory inspection, breakpoint scripting, stack/heap chunk visualization, and register tracing.',
        evidenceOrContext: 'Used to resolve function offsets and verify payloads in n1njaShop v1.0 & pwn labs',
      },
      {
        name: 'pwntools',
        status: 'Practiced in Labs',
        description:
          'Exploit prototyping, ELF symbol resolution, ROP chain construction, and local/remote process interaction.',
        evidenceOrContext: 'Binary exploitation write-ups, libc-lottery and stack pivoting labs',
      },
      {
        name: 'IDA Pro',
        status: 'Practiced in Labs',
        description:
          'Static disassembly, control-flow graph inspection, struct reconstruction, and pseudocode decompilation.',
        evidenceOrContext: 'Used to reverse create_operation and handler tables in ICMTC 2025 backup_tool',
      },
      {
        name: 'Ghidra',
        status: 'Practiced in Labs',
        description:
          'Cross-architecture ELF/PE decompilation, symbol recovery in stripped binaries, and binary diffing.',
        evidenceOrContext: 'Stripped vs. Unstripped Binaries research & reverse engineering coursework',
      },
      {
        name: 'Binary Ninja',
        status: 'Actively Learning',
        description:
          'Intermediate representation (LLIL/MLIL/HLIL) inspection and control-flow analysis.',
        evidenceOrContext: 'Reverse engineering lab comparisons',
      },
      {
        name: 'readelf / objdump / ldd',
        status: 'Used in Projects',
        description:
          'Inspecting ELF headers, program segments, section tables, relocations, and shared library dependencies.',
        evidenceOrContext: 'Custom ELF parser (myPacker) and LD_PRELOAD hooking experiments',
      },
    ],
  },
  {
    id: 'app-security',
    title: 'Application & Network Security',
    subtitle: 'Web, API, Android mobile instrumentation, and network protocol testing.',
    accent: 'green',
    items: [
      {
        name: 'Burp Suite',
        status: 'Practiced in Labs',
        description:
          'HTTP/HTTPS traffic interception, authentication/session analysis, IDOR testing, and business logic auditing.',
        evidenceOrContext: 'Web security labs, API authentication & JWT attack notes',
      },
      {
        name: 'JADX & JEB Decompiler',
        status: 'Practiced in Labs',
        description:
          'Android DEX-to-Java decompilation, AndroidManifest inspection, and exported component analysis.',
        evidenceOrContext: 'Android BlackBelt labs (Activities, ContentProviders, BroadcastReceivers, Deep Links)',
      },
      {
        name: 'Frida & ADB',
        status: 'Actively Learning',
        description:
          'Dynamic instrumentation of Android applications, runtime method hooking, and IPC intent manipulation.',
        evidenceOrContext: 'Mobile pentesting lab environment & Hextree Android challenges',
      },
      {
        name: 'Nmap, SQLMap & grpcui',
        status: 'Practiced in Labs',
        description:
          'Service enumeration, gRPC endpoint introspection, SSRF exploitation, and database injection analysis.',
        evidenceOrContext: 'HackTheBox Sau and PC machine walkthroughs',
      },
      {
        name: 'Wireshark & Protocol Analysis',
        status: 'Practiced in Labs',
        description:
          'Packet capture inspection, active/passive traffic analysis, and network trust boundary evaluation.',
        evidenceOrContext: 'Attacking Network Protocols research notes',
      },
    ],
  },
  {
    id: 'embedded-hw',
    title: 'Embedded Engineering & Hardware',
    subtitle: 'Microcontroller development, schematic capture, and custom PCB layout.',
    accent: 'amber',
    items: [
      {
        name: 'Altium Designer',
        status: 'Used in Projects',
        description:
          'Schematic capture (.SchDoc), custom footprint/symbol libraries (.PcbLib/.SchLib), multi-layer PCB routing, and BOM generation.',
        evidenceOrContext: 'AE27-HW (ESP32-S3 USB-C board) and STM32F103 Blue Pill PCB project files',
      },
      {
        name: 'ESP32 / ESP32-S3',
        status: 'Used in Projects',
        description:
          'Wi-Fi IoT telemetry nodes, USB-UART bridge design (FT231XQ-R), auto-reset circuitry, and embedded C/C++ firmware.',
        evidenceOrContext: 'AE27-HW custom board design & Wi-Fi IoT server/node implementation',
      },
      {
        name: 'STM32 (ARM Cortex-M3)',
        status: 'Practiced in Labs',
        description:
          'STM32F103C8T6 Blue Pill hardware architecture, SWD debugging interface, clock tree, and GPIO/UART peripherals.',
        evidenceOrContext: 'STM32 Blue Pill schematic & PCB layout project',
      },
      {
        name: 'Embedded C / C++',
        status: 'Used in Projects',
        description:
          'Register-level manipulation, PWM motor control, ADC sensor acquisition, and serial communication.',
        evidenceOrContext: 'Controlled motor driver, color mixer, and IoT firmware modules',
      },
      {
        name: 'Circuit Protection & Power Design',
        status: 'Practiced in Labs',
        description:
          'LDO voltage regulation (TL1963A-33), USB-C CC pull-down configuration, and TVS ESD diode clamping (AQ3045).',
        evidenceOrContext: 'Verified in AE27-HW Bill of Materials (components.xlsx)',
      },
    ],
  },
  {
    id: 'autonomous-drones',
    title: 'Autonomous Systems & Drone Engineering',
    subtitle: 'Aerial robotics concepts, telemetry links, simulation, and communication security.',
    accent: 'amber',
    items: [
      {
        name: 'UAV Hardware Integration',
        status: 'Actively Learning',
        description:
          'Power distribution, flight-controller peripheral buses (SPI/I2C/UART), and onboard companion electronics.',
        evidenceOrContext: 'Alex Eagles electronics & hardware development track',
      },
      {
        name: 'Telemetry & Framing Protocols',
        status: 'Currently Exploring',
        description:
          'Packet framing, sequence numbering, checksum/CRC validation, and link-quality monitoring for ground control stations.',
        evidenceOrContext: 'Drone Telemetry Dashboard & Secure Drone Communications Lab designs',
      },
      {
        name: 'Flight Simulation (SITL / Gazebo / PX4 / ROS 2)',
        status: 'Currently Exploring',
        description:
          'Software-in-the-loop architecture for testing waypoint navigation and failsafe logic before physical flight.',
        evidenceOrContext: 'Autonomous Drone Simulation & Multi-Drone Coordination templates',
      },
      {
        name: 'Drone Communication Security',
        status: 'Currently Exploring',
        description:
          'Threat modeling telemetry links against spoofing, replay attacks, and unauthorized command injection.',
        evidenceOrContext: 'Intersection of offensive security research and UAV systems engineering',
      },
    ],
  },
];
