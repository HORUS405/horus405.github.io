import { ProjectEntry } from '../types/content';

export const PROJECTS: ProjectEntry[] = [
  {
    id: 'PRJ-SYS-01',
    title: 'CHIP-8 Virtual Machine & Emulator in C',
    slug: 'chip8-emulator-c',
    category: 'Low-Level Systems & Emulation',
    disciplines: ['Systems'],
    status: 'Completed',
    verificationBadge: 'Verified GitHub Repository (HORUS405/chip-8)',
    featured: true,
    summary:
      'A complete 8-bit CHIP-8 interpretive virtual machine implemented in C, modeling a 4KB linear memory space, 16 general-purpose registers (V0–VF), a 16-level call stack, 60Hz timers, and a 64×32 monochrome framebuffer.',
    fullDescription:
      'Built from specification in C to understand instruction set architecture (ISA) emulation, fetch-decode-execute cycles, bitmask opcode decoding, and hardware timer synchronization at the byte level.',
    problemStatement:
      'High-level abstractions hide how a CPU fetches two-byte opcodes from memory, decodes bitfields, updates flags (such as the VF carry/collision register), and renders sprites via XOR bit-blitting.',
    engineeringApproach:
      'Designed a modular C architecture separating the core VM state (src/chip8.c, src/chip8.h) from the host platform rendering and input layer (src/platform.c). Loaded built-in hexadecimal font sprites at 0x050–0x09F and ROM binaries starting at 0x200.',
    systemArchitecture: [
      '4096-byte (0x000–0xFFF) linear RAM array with reserved interpreter region (0x000–0x1FF) and ROM entry at 0x200.',
      'CPU state register file: 16 8-bit registers (V0–VF, where VF serves as carry/borrow/collision flag), 16-bit Index register (I), and 16-bit Program Counter (PC).',
      'Two big-endian successive bytes merged per cycle (opcode = memory[pc] << 8 | memory[pc + 1]) and dispatched across 35 standard CHIP-8 instructions.',
      '64×32 boolean pixel framebuffer with XOR sprite drawing and collision detection.',
    ],
    technologies: ['C', 'Systems Programming', 'Bitwise Opcode Decoding', 'Makefile', 'GCC', 'GDB'],
    startDate: '2026-01',
    lastUpdated: '2026-06',
    repositoryUrl: 'https://github.com/HORUS405/chip-8',
    diagramType: 'chip8-vm-arch',
    diagramCaption: 'CHIP-8 4KB Memory Map (0x000–0xFFF) & Fetch-Decode-Execute Register Pipeline',
    technicalChallenges: [
      'Correctly handling big-endian 16-bit opcode merging on a little-endian x86-64 host.',
      'Ensuring VF flag updates occur after arithmetic register writes without clobbering operand values when VX == VF.',
      'Mitigating XOR sprite erase/redraw flicker and maintaining deterministic 60Hz delay/sound timer decrements.',
    ],
    implementationDetails: [
      'Fontset bytes (80 bytes for hexadecimal digits 0–F, 4×5 pixels each) mapped into 0x050–0x09F.',
      'Implemented opcode families 0x00E0 (CLS), 0x00EE (RET), 0x1NNN–0xBNNN jumps/calls, 0x8XY0–0x8XYE ALU ops, and 0xDXYN sprite rendering.',
      'Tested against custom ROMs (ahmed.ch8) and standard CHIP-8 instruction test suites.',
    ],
    results: [
      'Verified functional execution of CHIP-8 ROMs and custom test binaries.',
      'Documented complete register, memory, and font specification in repository notes.',
    ],
    lessonsLearned: [
      'Writing an emulator in C bridges the gap between assembly reverse engineering and systems architecture: every instruction is simply a deterministic state transition over memory and registers.',
    ],
    codeArtifact: {
      filename: 'src/chip8.c (Opcode Fetch & Decode Excerpt)',
      language: 'c',
      code: `// Merge two successive bytes into a 16-bit big-endian CHIP-8 opcode
uint16_t opcode = (chip8->memory[chip8->pc] << 8u) | chip8->memory[chip8->pc + 1];
chip8->pc += 2;

uint8_t vx = (opcode & 0x0F00u) >> 8u;
uint8_t vy = (opcode & 0x00F0u) >> 4u;
uint8_t kk = (opcode & 0x00FFu);
uint16_t nnn = (opcode & 0x0FFFu);

switch (opcode & 0xF000u) {
    case 0x1000u: // 1NNN: Jump to address NNN
        chip8->pc = nnn;
        break;
    case 0x6000u: // 6XKK: Set VX = KK
        chip8->V[vx] = kk;
        break;
    case 0xA000u: // ANNN: Set Index Register I = NNN
        chip8->I = nnn;
        break;
}`,
    },
    relatedArticles: ['stripped-and-unstripped-binaries', 'elf-got-plt-dynamic-linking'],
  },
  {
    id: 'PRJ-SYS-02',
    title: 'C Bank Management System',
    slug: 'c-bank-management-system',
    category: 'Low-Level Systems & Data Persistence',
    disciplines: ['Systems'],
    status: 'Completed',
    verificationBadge: 'Verified GitHub Repository (HORUS405/Bank-Management-System)',
    featured: true,
    summary:
      'A multi-module financial account and transaction management system written in C, featuring structured file persistence, authentication, account indexing, transaction logging, and reporting.',
    fullDescription:
      'Developed as a comprehensive C systems engineering project (HORUS405/Bank-Management-System), demonstrating clean separation of concerns across 8 compilation units and header interfaces without external database dependencies.',
    problemStatement:
      'Designing a reliable record-management system in pure C requires careful handling of fixed-width structures, file stream synchronization, input sanitization, and atomic transaction updates across disk files.',
    engineeringApproach:
      'Architected into dedicated C modules under src/ and include/: auth.c, accounts.c, transactions.c, storage.c, search.c, reporting.c, and utils.c, backed by structured flat-file persistence in data/accounts.txt and data/users.txt.',
    systemArchitecture: [
      'Authentication Layer (auth.c / auth.h): Credential verification against data/users.txt before granting access to administrative or teller operations.',
      'Storage Engine (storage.c / storage.h): Serialization and parsing of account structures and per-account transaction logs.',
      'Core Domain Modules (accounts.c, transactions.c, search.c, reporting.c): Account creation, deposits, withdrawals, transfers, multi-key search, and audit reporting.',
      'Reverse-Engineering Inspection: Also analyzed the compiled binary (bank_system.exe.i64) inside IDA Pro to compare source C structures against compiler-generated assembly.',
    ],
    technologies: ['C', 'File I/O & Serialization', 'Modular C Headers', 'Data Structures', 'GCC / MinGW', 'IDA Pro'],
    startDate: '2025-11',
    lastUpdated: '2026-06',
    repositoryUrl: 'https://github.com/HORUS405/Bank-Management-System',
    diagramType: 'c-bank-storage',
    diagramCaption: 'Modular C Compilation Units & Persistent Transaction Storage Pipeline',
    technicalChallenges: [
      'Preventing buffer overflows and newline residual bugs during interactive console input parsing.',
      'Keeping in-memory struct arrays synchronized with on-disk account and transaction files.',
    ],
    implementationDetails: [
      '8 modular source files (main.c, auth.c, accounts.c, transactions.c, storage.c, search.c, reporting.c, utils.c) with matching header guards in include/.',
      'Automated Windows batch build script (build.bat) compiling all translation units cleanly.',
    ],
    results: [
      'Completed and verified on GitHub (HORUS405/Bank-Management-System).',
      'Used compiled binary artifact (.i64) as a self-built target for IDA Pro static analysis.',
    ],
    lessonsLearned: [
      'Inspecting your own multi-module C project in IDA Pro after compiling it is one of the fastest ways to learn how compilers lay out structs, switch tables, and stack frames.',
    ],
    codeArtifact: {
      filename: 'Project Module Layout (src/ & include/)',
      language: 'c',
      code: `// Modular header architecture in HORUS405/Bank-Management-System
#include "data_types.h"
#include "auth.h"
#include "accounts.h"
#include "transactions.h"
#include "storage.h"
#include "search.h"
#include "reporting.h"
#include "utils.h"

// Compile pipeline (build.bat):
// gcc src/main.c src/auth.c src/accounts.c src/transactions.c \\
//     src/storage.c src/search.c src/reporting.c src/utils.c \\
//     -Iinclude -o bank_system.exe`,
    },
    relatedArticles: ['stripped-and-unstripped-binaries'],
  },
  {
    id: 'PRJ-SYS-04',
    title: 'MARS-OPS — Autonomous Mars Colony Management & Emergency Simulator',
    slug: 'mars-ops-colony-simulator',
    category: 'Object-Oriented Systems Simulation',
    disciplines: ['Systems', 'Autonomous Systems'],
    status: 'Completed',
    verificationBadge: 'Verified GitHub Repository (HORUS405/MARS-OPS)',
    featured: true,
    summary:
      'An object-oriented Java simulation of an autonomous Mars research colony modeling human crew, robotic units (rovers, drones, repair robots), colony facilities, shared resources, missions, environmental hazards, and emergency responses.',
    fullDescription:
      'Engineered across six collaborating Java packages (marsops.colony, personnel, robotics, facilities, missions, emergencies), MARS-OPS enforces polymorphic capability dispatch, all-or-nothing multi-facility resource allocation, and deterministic mission state transitions under dust storms and communication disruptions.',
    problemStatement:
      'Modeling complex autonomous operations with heterogeneous agents, finite life-support resources, and cascading emergencies quickly degenerates into fragile conditional logic without clean polymorphic boundaries and transactional resource checks.',
    engineeringApproach:
      'Designed abstract base hierarchies (CrewMember, Robot, Facility, Mission, Emergency) with polymorphic capability dispatch (canPerform, canHandle) instead of instanceof checks, backed by centralized colony-wide resource validation and agent reservation/release semantics.',
    systemArchitecture: [
      'Colony Coordinator (marsops.colony.MarsColony): Orchestrates single active mission constraints, multi-facility resource consumption, and environmental state transitions (NORMAL, DUST_STORMS, COMMUNICATION_DISRUPTION).',
      'Personnel & Robotics (marsops.personnel / marsops.robotics): Polymorphic CrewMember (Scientist, Engineer, MedicalOfficer, FireFighter) and Robot (ExplorationRover, RepairRobot, Drone) agents with health, battery, fatigue, and availability reservation.',
      'Facilities & Resources (marsops.facilities): Habitat (with LifeSupportSystem), Laboratory, StorageFacility, PowerStation, and CommunicationStation tracking shared ResourceType pools.',
      'Missions & Emergencies (marsops.missions / marsops.emergencies): State-machine driven missions (ASSIGNED -> IN_PROGRESS -> COMPLETED/FAILED) and dispatchable emergencies (OxygenLeak, FireEmergency, MedicalEmergency, RoverBreakdown).',
    ],
    technologies: ['Java', 'Object-Oriented Architecture', 'State Machines', 'Polymorphic Dispatch', 'Bash'],
    startDate: '2026-10',
    lastUpdated: '2026-11',
    repositoryUrl: 'https://github.com/HORUS405/MARS-OPS',
    diagramType: 'swarm-consensus-mesh',
    diagramCaption: 'MARS-OPS Colony Coordinator, Polymorphic Crew/Robot Agents & Emergency Dispatch Architecture',
    technicalChallenges: [
      'Ensuring atomic all-or-nothing multi-facility resource consumption so failed allocations never leave negative or partially deducted balances.',
      'Handling dynamic mid-mission environmental transitions (e.g., DUST_STORMS aborting active surface exploration and releasing reserved agents cleanly).',
    ],
    implementationDetails: [
      'Organized cleanly under src/marsops/ across 6 packages with a reproducible ./run.sh script executing 5 end-to-end demonstration scenarios.',
      'Repository cleaned of compiled .class artifacts with Java .gitignore, MIT license, and full architecture README.',
    ],
    results: [
      'Verified execution of all 5 required colony scenarios: successful exploration, unsuitable-agent rejection, resource-shortage rollback, multi-emergency dispatch, and dust-storm abort.',
    ],
    lessonsLearned: [
      'Replacing type-checking chains with polymorphic capability contracts (canPerform / canHandle) keeps multi-agent simulation rules extensible without modifying core dispatch loops.',
    ],
    codeArtifact: {
      filename: 'Build & Run Pipeline (HORUS405/MARS-OPS)',
      language: 'bash',
      code: `# Compile all 6 Java packages and execute the 5 demonstration scenarios
mkdir -p out
javac -d out $(find src -name "*.java")
java -cp out marsops.Main`,
    },
    relatedArticles: ['uav-telemetry-framing-security'],
  },
  {
    id: 'PRJ-SEC-02',
    title: 'AutoRat — Bug Bounty Reconnaissance Automation',
    slug: 'autorat-recon-automation',
    category: 'Security Tooling & Bug Bounty Automation',
    disciplines: ['Security'],
    status: 'Completed',
    verificationBadge: 'Verified GitHub Repository (HORUS405/AutoRat)',
    featured: false,
    summary:
      'Python reconnaissance automation pipeline built to streamline authorized bug bounty enumeration across ASN/CIDR discovery, Wayback Machine & JS endpoint extraction, crt.sh, Subfinder, Amass, httprobe, and Aquatone.',
    fullDescription:
      'AutoRat (HORUS405/AutoRat) automates initial attack-surface discovery for a target domain by creating an isolated target workspace and chaining passive/active enumeration tools into structured text artifacts.',
    problemStatement:
      'Manual reconnaissance across BGP looking glasses, certificate transparency logs, historical archives, and subdomain tools slows down authorized vulnerability assessments and introduces coverage gaps.',
    engineeringApproach:
      'Implemented a Python orchestrator (AutoRat.py) paired with a POSIX installer (setup.sh) that queries bgp.he.net, Wayback CDX, and crt.sh via HTTP/BeautifulSoup and invokes subfinder, amass, httprobe, and aquatone.',
    systemArchitecture: [
      'Passive Intel Stage: Scrapes ASN/CIDR blocks from bgp.he.net, historical URLs & JavaScript endpoints from web.archive.org, and certificate transparency records from crt.sh.',
      'Active Enumeration & Probing Stage: Chains subfinder and amass into httprobe for live-host filtering, alternate port probing, and aquatone visual captures.',
    ],
    technologies: ['Python', 'Bash', 'BeautifulSoup', 'Subfinder', 'Amass', 'httprobe', 'Aquatone'],
    startDate: '2021-10',
    lastUpdated: '2026-12',
    repositoryUrl: 'https://github.com/HORUS405/AutoRat',
    diagramType: 'recon-pipeline',
    diagramCaption: 'AutoRat Passive Intel, Subdomain Enumeration & HTTP Probing Pipeline',
    technicalChallenges: [
      'Handling rate limits and normalizing output formats across multiple independent external CLI tools.',
      'Keeping external Go/Snap tool installations predictable across Linux environments.',
    ],
    implementationDetails: [
      'Published on GitHub at HORUS405/AutoRat with full pipeline documentation, requirements.txt, setup.sh, and MIT license.',
    ],
    results: [
      'Completed and publicly documented on GitHub for authorized bug bounty reconnaissance workflows.',
    ],
    lessonsLearned: [
      'Automated reconnaissance provides breadth, but high-impact findings come from manually inspecting the discovered JS endpoints and unique ports.',
    ],
    relatedArticles: ['htb-sau-walkthrough', 'htb-pc-walkthrough'],
  },
  {
    id: 'PRJ-SEC-04',
    title: 'Nuclei_Radar — Community Nuclei Template Aggregator',
    slug: 'nuclei-radar-aggregator',
    category: 'Security Tooling & Detection Engineering',
    disciplines: ['Security'],
    status: 'Completed',
    verificationBadge: 'Verified GitHub Repository (HORUS405/Nuclei_Radar)',
    featured: false,
    summary:
      'Python automation utility that clones and consolidates community-maintained Nuclei YAML vulnerability detection templates from 140+ curated GitHub repositories into a unified local database.',
    fullDescription:
      'Nuclei_Radar (HORUS405/Nuclei_Radar) solves template fragmentation by automating repository cloning from a curated index (sources/templates_sources.txt) and recursively extracting all .yaml detection templates into a single auditable directory.',
    problemStatement:
      'High-value community Nuclei templates are scattered across dozens of independent researcher repositories, making it tedious to keep a local detection corpus synchronized and auditable.',
    engineeringApproach:
      'Built a lightweight, zero-external-dependency Python script (using only os and shutil) backed by a 140+ repo source list and a clean workspace setup script (setup.sh).',
    systemArchitecture: [
      'Source Registry (sources/templates_sources.txt): Curated list of 140+ public community Nuclei template repositories.',
      'Collector (nuclei_radar.py): Iteratively clones source repositories into templates/ and recursively extracts .yaml definitions into tempelate_database/.',
    ],
    technologies: ['Python', 'Bash', 'Nuclei', 'YAML', 'Git Automation'],
    startDate: '2023-03',
    lastUpdated: '2026-12',
    repositoryUrl: 'https://github.com/HORUS405/Nuclei_Radar',
    diagramType: 'recon-pipeline',
    diagramCaption: 'Nuclei_Radar Multi-Repository Cloning & YAML Template Aggregation Workflow',
    technicalChallenges: [
      'Consolidating nested directory layouts across 140+ heterogeneous community repositories into a flat, scannable template store.',
    ],
    implementationDetails: [
      'Published on GitHub at HORUS405/Nuclei_Radar with cleaned setup.sh, .gitignore, MIT license, and usage documentation.',
    ],
    results: [
      'Completed and publicly documented on GitHub.',
    ],
    lessonsLearned: [
      'Third-party community detection templates should always be audited manually before execution against authorized targets.',
    ],
    relatedArticles: ['htb-sau-walkthrough', 'htb-pc-walkthrough'],
  },
  {
    id: 'PRJ-SYS-05',
    title: 'Multi-Container Flask Microservices Lab (Docker Compose)',
    slug: 'docker-flask-microservices-lab',
    category: 'Containerization & Systems Networking',
    disciplines: ['Systems'],
    status: 'Completed',
    verificationBadge: 'Verified GitHub Repository (HORUS405/zinad-intern-dockerTask)',
    featured: false,
    summary:
      'Containerized service-to-service communication lab running two Alpine-based Python Flask microservices over an isolated Docker Compose bridge network with internal DNS resolution.',
    fullDescription:
      'Built for the Zinad Internship Docker engineering task (HORUS405/zinad-intern-dockerTask), demonstrating multi-container orchestration, minimal Alpine Linux Dockerfiles, port mapping, and bidirectional HTTP JSON communication between isolated services.',
    problemStatement:
      'Microservices deployed in separate containers need deterministic internal DNS discovery and network isolation without hardcoding ephemeral container IP addresses.',
    engineeringApproach:
      'Packaged app1 (:5000) and app2 (:5001) in dedicated Alpine Linux Dockerfiles orchestrated by docker-compose.yml on a custom bridge network (my-network), enabling bidirectional /ping -> /receive JSON health exchanges.',
    systemArchitecture: [
      'Service app1 (Dockerfile.app1 / app1.py): Alpine + Python 3 + Flask exposing /, /ping (calls http://app2:5001/receive), and /receive on port 5000.',
      'Service app2 (Dockerfile.app2 / app2.py): Alpine + Python 3 + Flask exposing /, /ping (calls http://app1:5000/receive), and /receive on port 5001.',
      'Bridge Network (docker-compose.yml): Custom my-network bridge providing automatic container name DNS resolution and host port forwarding.',
    ],
    technologies: ['Docker', 'Docker Compose', 'Python', 'Flask', 'Alpine Linux', 'HTTP / REST'],
    startDate: '2025-07',
    lastUpdated: '2026-12',
    repositoryUrl: 'https://github.com/HORUS405/zinad-intern-dockerTask',
    diagramType: 'c-bank-storage',
    diagramCaption: 'Docker Compose Bridge Network & Bidirectional Flask Microservice Topology',
    technicalChallenges: [
      'Configuring clean container-to-container hostnames and binding Flask to 0.0.0.0 inside minimal Alpine images.',
    ],
    implementationDetails: [
      'Published on GitHub at HORUS405/zinad-intern-dockerTask with architecture documentation, API endpoint reference, and curl verification steps.',
    ],
    results: [
      'Verified bidirectional JSON ping/pong communication across isolated containers via docker compose up --build.',
    ],
    lessonsLearned: [
      'User-defined Docker bridge networks provide built-in service discovery by container name, eliminating brittle IP configuration.',
    ],
    relatedArticles: [],
  },
  {
    id: 'PRJ-SEC-05',
    title: 'The Bat Cave — Gamified Cybersecurity Obsidian Vault',
    slug: 'bat-cave-cybersecurity-vault',
    category: 'Security Research Workflow & Knowledge Engineering',
    disciplines: ['Security'],
    status: 'Completed',
    verificationBadge: 'Verified GitHub Repository (HORUS405/Gamified-cyber-security-Batman-theme)',
    featured: false,
    summary:
      'A Batman-themed, gamified Obsidian knowledge base structured into 10 operational districts and custom Templater/Dataview templates to track CTF quests, bug bounty cases, CVE research, and low-level engineering build logs.',
    fullDescription:
      'Designed as a low-friction personal operations HUD (00 - The Batcomputer) inside Obsidian (HORUS405/Gamified-cyber-security-Batman-theme), turning daily security research, memory corruption labs, and hardware engineering into structured quests, case files, and XP milestones.',
    problemStatement:
      'Security research spans messy GDB dumps, Burp requests, exploit drafts, and hardware logs; without a structured capture workflow, valuable findings become unsearchable clutter.',
    engineeringApproach:
      'Organized the vault into thematic operational districts (01-Arkham-Asylum for binary exploitation, 02-Iceberg-Lounge for bug bounty, 03-Wayne-RnD for source/CVE auditing, 06-Ace-Chemicals for C/VHDL build logs) backed by 9 reusable Obsidian templates.',
    systemArchitecture: [
      'Central HUD (00-Dashboard / 00 - The Batcomputer.md): Aggregates Active Ops, XP progress, and rank tiers.',
      'Operational Districts (01–09): Separates CTF quests, live web targets, CVE R&D, university electronics training, and engineering build logs.',
      'Template Engine (99-Templates): Reusable Markdown templates for Quest, Boss Fight Note, Daily Log, Ace Chemicals, Wayne R&D, and Badge tracking.',
    ],
    technologies: ['Obsidian', 'Markdown', 'Dataview', 'Templater', 'Security Operations Workflow'],
    startDate: '2026-08',
    lastUpdated: '2026-12',
    repositoryUrl: 'https://github.com/HORUS405/Gamified-cyber-security-Batman-theme',
    diagramType: 'recon-pipeline',
    diagramCaption: 'The Bat Cave Obsidian Vault District Hierarchy & Daily Operations Workflow',
    technicalChallenges: [
      'Balancing gamified XP tracking with minimal daily friction so note-taking never interrupts deep debugging sessions.',
    ],
    implementationDetails: [
      'Published on GitHub at HORUS405/Gamified-cyber-security-Batman-theme with complete setup instructions, district reference table, and HUD screenshots.',
    ],
    results: [
      'Actively used to organize CTF write-ups, bug bounty engagements, and embedded engineering study arcs.',
    ],
    lessonsLearned: [
      'Raw, messy notes captured during active debugging are far more valuable than polished templates that never get filled out.',
    ],
    relatedArticles: ['n1njashop-icmtc-2025', 'ld-preload-hooking'],
  },
  {
    id: 'PRJ-SYS-03',
    title: 'Custom ELF Binary Parser & Packer Lab (myPacker)',
    slug: 'custom-elf-packer-parser',
    category: 'Reverse Engineering & Binary Internals',
    disciplines: ['Security', 'Systems'],
    status: 'Experimental',
    verificationBadge: 'Verified Local C Project (D:\\Projects\\myPacker)',
    featured: false,
    summary:
      'Experimental C library and command-line toolset for parsing 64-bit Linux ELF headers, program segments, and section tables to explore how binary packers and runtime stubs operate.',
    fullDescription:
      'An experimental low-level C project investigating the internal anatomy of ELF executables (Elf64_Ehdr, Elf64_Phdr, Elf64_Shdr), entry point redirection, and runtime unpacking stubs.',
    problemStatement:
      'Reverse engineering packed or obfuscated ELF binaries requires a concrete understanding of how the Linux kernel loader maps PT_LOAD segments and transfers execution to e_entry.',
    engineeringApproach:
      'Built a custom elfParser C module alongside a stub directory to parse ELF headers directly from raw file descriptors and inspect segment permissions and entry points.',
    systemArchitecture: [
      'ELF Header Validator: Verifies magic bytes (0x7F "ELF"), architecture class (ELFCLASS64), and endianness.',
      'Segment & Section Inspector: Iterates over Elf64_Phdr and Elf64_Shdr tables to map virtual addresses to file offsets.',
      'Stub Experimentation: Explores entry-point redirection and runtime memory restoration concepts.',
    ],
    technologies: ['C', 'ELF64 Specification', 'Linux System Calls', 'Makefile', 'readelf', 'GDB'],
    startDate: '2026-03',
    lastUpdated: '2026-08',
    diagramType: 'elf-memory-layout',
    diagramCaption: 'ELF64 File Header, Program Header Table (PT_LOAD) & Process Virtual Memory Mapping',
    technicalChallenges: [
      'Maintaining page-aligned virtual addresses and file offsets when modifying or extending PT_LOAD segments.',
    ],
    implementationDetails: [
      'Organized into elfParser/ (src, include, tests, Makefile), src/main.c, and stub/ in local workspace.',
    ],
    results: [
      'Experimental lab implementation for parsing ELF metadata and studying binary structure modification.',
    ],
    lessonsLearned: [
      'The Linux kernel loader cares only about Program Headers (Elf64_Phdr), whereas debuggers and static tools often rely on Section Headers (Elf64_Shdr).',
    ],
    relatedArticles: ['stripped-and-unstripped-binaries', 'elf-got-plt-dynamic-linking', 'ld-preload-hooking'],
  },
  {
    id: 'PRJ-SEC-03',
    title: 'Android Application Security & IPC Instrumentation Labs',
    slug: 'android-security-experiments',
    category: 'Mobile Application Security',
    disciplines: ['Security'],
    status: 'Experimental',
    verificationBadge: 'Verified Local Lab Environment & Research Notes',
    featured: false,
    summary:
      'Practical security analysis of Android APKs focusing on exported Activities, Intent spoofing, ContentProvider SQLi/path traversal, BroadcastReceivers, Deep Links, and BLE communication.',
    fullDescription:
      'A structured collection of Android application security experiments using JADX, JEB Decompiler, ADB, and Frida to audit inter-process communication (IPC) boundaries and application signing.',
    problemStatement:
      'Android applications expose rich IPC surfaces (Intents, Binder, ContentProviders, Deep Links) where misconfigured manifest permissions or unvalidated Intent extras lead to privilege escalation and data leakage.',
    engineeringApproach:
      'Decompile target laboratory APKs in JADX and JEB, map exported components in AndroidManifest.xml, craft custom proof-of-concept exploit Activities in Java/Android Studio or via ADB am/content commands, and hook runtime checks.',
    systemArchitecture: [
      'Static Manifest & DEX Analysis: Identifying android:exported="true" components and custom permission levels in JADX / JEB.',
      'IPC Boundary Testing: Crafting explicit/implicit Intents, querying ContentProviders (content:// URIs), and testing browsable Deep Links.',
      'Dynamic Instrumentation: Inspecting runtime state via ADB and Frida hooks.',
    ],
    technologies: ['Android Security', 'JADX', 'JEB Decompiler', 'Frida', 'ADB', 'Java', 'BLE Analysis'],
    startDate: '2025-07',
    lastUpdated: '2026-08',
    diagramType: 'android-ipc-binder',
    diagramCaption: 'Android IPC Attack Surface: Exported Activities, ContentProviders & Intent Trust Boundaries',
    technicalChallenges: [
      'Tracing asynchronous Intent flow across multi-activity chains and BroadcastReceivers.',
    ],
    implementationDetails: [
      'Documented 14+ modular lab notebooks covering Activities, ADB Commands, Androguard, App Structure, Application Signing, BLE, BroadcastReceivers, ContentProviders, Deep Links, and Services.',
    ],
    results: [
      'Completed hands-on laboratory challenges (including Hextree Android security labs and local APK reversing).',
    ],
    lessonsLearned: [
      'Every exported Android component is an external API endpoint; trusting Intent extras without caller verification breaks application sandboxing.',
    ],
    relatedArticles: ['ld-preload-hooking'],
  },

  /* ============================================================================
   * AUTONOMOUS SYSTEMS & DRONE ENGINEERING TEMPLATES (Section 7.3: Projects A–E)
   * Explicitly labeled as Planned or Experimental per strict Content Authenticity
   * ============================================================================ */
  {
    id: 'PRJ-UAV-A',
    title: 'Project A — Drone Telemetry Dashboard',
    slug: 'drone-telemetry-dashboard',
    category: 'Autonomous Systems · Project Template A',
    disciplines: ['Drones', 'Autonomous Systems', 'Systems'],
    status: 'Planned',
    verificationBadge: 'Planned Architecture Template (Simulated Telemetry Only)',
    featured: true,
    summary:
      'Planned ground-control telemetry visualization interface designed to monitor battery state, altitude, attitude (roll/pitch/yaw), GPS coordinates, packet loss, and system health over simulated telemetry streams.',
    fullDescription:
      'Architecture blueprint and planned engineering project for a lightweight, high-contrast telemetry workstation that ingests framed UAV telemetry packets (via UDP/Serial from a local simulator) and renders real-time flight envelopes and link diagnostics.',
    problemStatement:
      'During embedded flight-controller testing and SITL simulations, raw serial hex dumps make it difficult to spot estimator drift, voltage sag, or intermittent packet drops before a fault cascades.',
    engineeringApproach:
      'Build a Python telemetry ingestion daemon that parses framed telemetry messages (heartbeat, attitude, battery, HUD state), validates sequence numbers and CRCs, and streams structured telemetry to a responsive web dashboard.',
    systemArchitecture: [
      'Telemetry Ingestion Layer (Python): Reads simulated MAVLink/custom binary frames over local UDP or UART.',
      'Frame Validator & Link Monitor: Tracks packet sequence continuity, link latency, RSSI, and CRC error counters.',
      'Workstation UI (React / TypeScript): Displays attitude horizon, altitude/voltage time-series plots, and failsafe state transitions.',
    ],
    technologies: ['Python', 'TypeScript', 'React', 'Telemetry Protocols', 'Data Visualization', 'UDP / Serial'],
    startDate: 'Planned',
    lastUpdated: '2026-10',
    diagramType: 'drone-telemetry-arch',
    diagramCaption: 'End-to-End Telemetry Ingestion, Sequence Validation & Ground Workstation Pipeline',
    technicalChallenges: [
      'Maintaining low-latency 30–60Hz UI rendering without main-thread frame drops during high-rate telemetry bursts.',
      'Clearly flagging stale data when telemetry heartbeats time out.',
    ],
    implementationDetails: [
      'Status: Planned project template — architecture and packet schema defined; intended for validation against simulated UDP telemetry streams before any hardware integration.',
    ],
    results: [
      'Planned specification complete; no physical flight testing or completed deployment is claimed.',
    ],
    lessonsLearned: [
      'A telemetry dashboard must prioritize data freshness indicators (heartbeat age) so operators never mistake a frozen display for stable hover.',
    ],
    droneDocs: {
      engineeringObjective:
        'Provide a clean, deterministic ground-station visualization tool for inspecting simulated and benchtop UAV telemetry streams.',
      communicationFlow: [
        'Simulated Flight Controller / SITL Node -> Framed Binary Telemetry (UDP 14550 / UART 115200 baud)',
        'Python Parser Bridge -> CRC-16 / Sequence Check -> WebSocket Stream',
        'Telemetry Dashboard UI -> Attitude, Battery, Link Health & Alert Panels',
      ],
      testingMethodology: [
        'Replay recorded simulation telemetry logs with synthetic packet loss (5%, 15%, 40%) and verify link-degradation alerts.',
        'Inject out-of-range voltage and altitude values to confirm boundary warning triggers.',
      ],
      observedLimitations: [
        'Currently a planned architecture template; has not been connected to a physical airframe.',
      ],
      safetyConsiderations: [
        'Read-only monitoring architecture by default to prevent accidental command transmission during initial testing.',
      ],
      developmentLog: [
        {
          date: '2026-09',
          milestone: 'Specification & Telemetry Schema Defined',
          detail: 'Defined packet structure, sequence window tracking, and UI telemetry panel hierarchy.',
        },
      ],
    },
    relatedArticles: ['uav-telemetry-framing-security'],
  },
  {
    id: 'PRJ-UAV-B',
    title: 'Project B — Autonomous Drone Simulation (SITL)',
    slug: 'autonomous-drone-simulation',
    category: 'Autonomous Systems · Project Template B',
    disciplines: ['Drones', 'Autonomous Systems'],
    status: 'Planned',
    verificationBadge: 'Planned Simulation Template (SITL Only — Not Flight-Validated)',
    featured: false,
    summary:
      'Planned Software-In-The-Loop (SITL) simulation environment for evaluating waypoint navigation, sensor input handling, obstacle avoidance concepts, and deterministic failsafe state machines.',
    fullDescription:
      'A planned simulation testbed designed to explore autonomous flight control loops, waypoint state machines, and safe failure recovery using PX4 / ROS 2 / Gazebo concepts in a purely virtual environment.',
    problemStatement:
      'Testing navigation algorithms or fault-handling logic directly on physical multirotor hardware risks airframe damage and safety hazards when edge-case sensor glitches occur.',
    engineeringApproach:
      'Construct a reproducible SITL pipeline where waypoint missions, synthetic sensor noise, and link-loss events can be scripted and evaluated deterministically before any hardware-in-the-loop step.',
    systemArchitecture: [
      'Physics & Sensor Simulator (Gazebo / SITL Concept): Generates synthetic IMU, barometer, magnetometer, and GPS state vectors.',
      'Flight Control & State Estimator (PX4 / Offboard Node): Executes attitude/position PID loops and EKF state estimation.',
      'Mission & Failsafe Supervisor (Python / C++): Dispatches waypoint trajectories and monitors heartbeat/battery thresholds for automatic RTL/Land.',
    ],
    technologies: ['PX4 (Concept)', 'ROS 2 (Concept)', 'Gazebo', 'Python', 'C++', 'SITL Simulation'],
    startDate: 'Planned',
    lastUpdated: '2026-10',
    diagramType: 'sitl-nav-loop',
    diagramCaption: 'Software-In-The-Loop (SITL) Closed-Loop Navigation & Failsafe State Machine',
    technicalChallenges: [
      'Handling graceful transitions between offboard waypoint control and onboard failsafe modes when simulated GPS lock degrades.',
    ],
    implementationDetails: [
      'Status: Planned project template — designed strictly for software simulation studies.',
    ],
    results: [
      'Planned simulation architecture; not validated on physical aircraft.',
    ],
    lessonsLearned: [
      'Every autonomous navigation loop must be paired with an independent watchdog that triggers a safe fallback state if offboard setpoints stop arriving.',
    ],
    droneDocs: {
      engineeringObjective:
        'Explore waypoint trajectory following, sensor fusion basics, and failsafe transitions in a reproducible software-in-the-loop simulator.',
      communicationFlow: [
        'Simulated Sensors (IMU/GPS/Baro) -> State Estimator (EKF)',
        'Offboard Mission Planner -> Position/Velocity Setpoints -> Flight Controller Loop',
        'Failsafe Monitor -> Mode Override (HOLD / RTL) on Timeout or Sensor Fault',
      ],
      testingMethodology: [
        'Execute square and figure-eight waypoint missions in SITL while logging cross-track error.',
        'Inject synthetic GPS dropout mid-mission to verify automatic transition to altitude-hold or land mode.',
      ],
      observedLimitations: [
        'Simulation models idealized aerodynamics and does not capture real-world vibration, ESC desync, or RF multipath interference.',
      ],
      safetyConsiderations: [
        'All experiments are strictly confined to local software simulation.',
      ],
      developmentLog: [
        {
          date: '2026-10',
          milestone: 'SITL Control Loop & Failsafe Architecture Drafted',
          detail: 'Documented waypoint state machine and failure-injection test cases.',
        },
      ],
    },
    relatedArticles: ['uav-telemetry-framing-security'],
  },
  {
    id: 'PRJ-UAV-C',
    title: 'Project C — Multi-Drone Coordination Simulator',
    slug: 'multi-drone-coordination-simulator',
    category: 'Autonomous Systems · Project Template C',
    disciplines: ['Drones', 'Autonomous Systems'],
    status: 'Planned',
    verificationBadge: 'Planned Research Template (Distributed Simulation)',
    featured: false,
    summary:
      'Planned simulation framework exploring state sharing, collision-free formation spacing, and distributed decision-making across multiple simulated UAV nodes under constrained communication links.',
    fullDescription:
      'Conceptual and planned simulation project investigating how multiple autonomous agents exchange position/velocity state vectors, maintain minimum separation distances, and handle node drop-outs.',
    problemStatement:
      'Coordinating multiple autonomous vehicles introduces distributed systems challenges: packet delay, out-of-order state broadcasts, and single-point-of-failure risks in centralized coordinators.',
    engineeringApproach:
      'Simulate a lightweight peer-to-peer state-sharing mesh in Python/ROS 2 where each virtual drone broadcasts signed state heartbeats and computes local repulsive potential fields for separation.',
    systemArchitecture: [
      'Virtual Agent Nodes (UAV 01..N): Each maintains local state (position, velocity Vector3) and a neighbor state table with timestamps.',
      'Simulated Mesh Channel: Configurable packet loss, latency jitter, and bandwidth caps.',
      'Decentralized Separation Controller: Computes formation offsets and minimum-distance avoidance vectors.',
    ],
    technologies: ['Python', 'ROS 2 (Concept)', 'Distributed Systems', 'Simulation', 'Swarm Concepts'],
    startDate: 'Planned',
    lastUpdated: '2026-10',
    diagramType: 'swarm-consensus-mesh',
    diagramCaption: 'Decentralized Multi-UAV State Broadcast & Minimum-Separation Control Topology',
    technicalChallenges: [
      'Preventing oscillatory trajectories when neighbor position updates arrive with variable network latency.',
    ],
    implementationDetails: [
      'Status: Planned research template for multi-agent simulation experiments.',
    ],
    results: [
      'Conceptual architecture documented for future multi-agent simulation labs.',
    ],
    lessonsLearned: [
      'Distributed coordination algorithms must degrade gracefully to local station-keeping when neighbor heartbeats expire.',
    ],
    droneDocs: {
      engineeringObjective:
        'Study state-sharing bandwidth constraints and decentralized collision avoidance between simulated UAV agents.',
      communicationFlow: [
        'Agent i State Broadcast (ID, Pos, Vel, Timestamp, Seq) -> Simulated Lossy Mesh',
        'Agent j Neighbor Table Update -> Stale Entry Pruning -> Separation Vector Calculation',
      ],
      testingMethodology: [
        'Simulate 3–5 virtual nodes transitioning between line and triangle formations under 10% simulated packet loss.',
      ],
      observedLimitations: [
        'Planned 2D/3D kinematic simulation only; does not model aerodynamic downwash between close airframes.',
      ],
      safetyConsiderations: [
        'Purely mathematical and software-simulated multi-agent study.',
      ],
      developmentLog: [
        {
          date: '2026-10',
          milestone: 'Topology & State Packet Definition',
          detail: 'Defined neighbor table expiration logic and separation constraints.',
        },
      ],
    },
    relatedArticles: ['uav-telemetry-framing-security'],
  },
  {
    id: 'PRJ-UAV-D',
    title: 'Project D — Secure Drone Communications Lab',
    slug: 'secure-drone-comms-lab',
    category: 'Drone Security · Project Template D',
    disciplines: ['Security', 'Drones', 'Autonomous Systems'],
    status: 'Planned',
    verificationBadge: 'Planned Security Lab Template (Controlled Local Testbed)',
    featured: true,
    summary:
      'Planned offensive/defensive protocol laboratory evaluating message authentication, HMAC/AEAD integrity, 64-packet sliding-window replay resistance, and malformed-frame fault handling in UAV telemetry links.',
    fullDescription:
      'Bridges HORUS405’s core cybersecurity focus with autonomous drone engineering by modeling a controlled telemetry link between a simulated Flight Controller and Ground Control Station and testing cryptographic and parser defenses.',
    problemStatement:
      'Unauthenticated or poorly validated telemetry protocols allow an adversary on the radio link to inject spoofed disarm/waypoint commands, replay captured frames, or trigger parser buffer overflows.',
    engineeringApproach:
      'Implement a simulated telemetry channel in C and Python supporting authenticated frame tags and a 64-bit bitmap sliding sequence window, then subject the parser to replay bursts, bit flips, and boundary fuzzing in a local loopback lab.',
    systemArchitecture: [
      'Simulated GCS Transmitter: Packages command frames with monotonic 32-bit sequence numbers and authentication tags.',
      'Controlled Adversary Proxy (Loopback): Capable of dropping, delaying, mutating, or replaying captured UDP frames in the lab.',
      'Hardened Flight Telemetry Receiver (C): Enforces constant-time MAC verification, 64-packet sliding anti-replay window, and strict bounds checking.',
    ],
    technologies: ['C', 'Python', 'Protocol Analysis', 'Cryptographic Primitives', 'Simulated Telemetry'],
    startDate: 'Planned',
    lastUpdated: '2026-10',
    diagramType: 'secure-mavlink-channel',
    diagramCaption: 'Authenticated UAV Telemetry Frame & 64-Packet Sliding-Window Replay Defense',
    technicalChallenges: [
      'Keeping cryptographic tag verification and sequence-window updates deterministic with zero dynamic heap allocation on embedded targets.',
      'Handling legitimate out-of-order UDP packets without opening a replay window vulnerability.',
    ],
    implementationDetails: [
      'Anti-replay C verification logic (verify_sequence_window) and frame layout documented in companion research note.',
    ],
    results: [
      'Reference anti-replay C implementation and threat model documented; full interactive test harness planned.',
    ],
    lessonsLearned: [
      'Security in autonomous systems is inseparable from reliability: a parser crash or unhandled replay attack has the same physical consequence as a mechanical failure.',
    ],
    droneDocs: {
      engineeringObjective:
        'Evaluate authentication, message integrity, replay resistance, and parser memory safety for UAV telemetry protocols in an isolated loopback lab.',
      communicationFlow: [
        'GCS Command Frame -> [Seq + Payload + Auth Tag] -> Loopback Fault/Replay Proxy',
        'Onboard Receiver Parser -> Length/Bounds Check -> Sequence Window Check -> Constant-Time Tag Check -> Command Dispatch',
      ],
      testingMethodology: [
        'Replay previously valid command frames and verify 100% rejection by the 64-packet bitmap window.',
        'Fuzz frame length fields (LEN > buffer size) to verify absence of stack/heap buffer overflows in C parser.',
      ],
      observedLimitations: [
        'Evaluates protocol-layer integrity and replay resistance; does not mitigate physical-layer RF jamming.',
      ],
      safetyConsiderations: [
        'All protocol testing runs strictly over local UDP loopback (127.0.0.1) in an authorized offline lab.',
      ],
      developmentLog: [
        {
          date: '2026-09',
          milestone: 'Sliding-Window Anti-Replay C Reference Written',
          detail: 'Implemented 64-bit bitmap sequence verifier and threat model.',
        },
      ],
    },
    relatedArticles: ['uav-telemetry-framing-security', 'n1njashop-icmtc-2025'],
  },
  {
    id: 'PRJ-UAV-E',
    title: 'Project E — Embedded Flight-System & Sensor Bus Experiments',
    slug: 'embedded-flight-system-experiments',
    category: 'Embedded Systems & Robotics · Project Template E',
    disciplines: ['Embedded', 'Hardware', 'Drones'],
    status: 'Experimental',
    verificationBadge: 'Experimental Benchtop & Hardware Track (STM32 / ESP32 / Arduino)',
    featured: false,
    summary:
      'Documenting microcontroller peripheral bring-up, PWM actuator control, Wi-Fi IoT telemetry nodes, and sensor communication interfaces (UART, I2C, SPI) across STM32, ESP32, and Arduino platforms.',
    fullDescription:
      'Connects HORUS405’s verified embedded C/Arduino experiments (controlled motor PWM, Wi-Fi IoT telemetry node, AE27-HW ESP32-S3, and STM32 Blue Pill PCB designs) into a structured hardware foundation for future flight-system integration.',
    problemStatement:
      'Reliable autonomous flight depends on deterministic low-level firmware: clean PWM/motor signal generation, noise-free I2C/SPI inertial sensor reads, and non-blocking UART telemetry.',
    engineeringApproach:
      'Build incremental benchtop hardware and firmware experiments—starting from motor control, ADC sensor reading, and Wi-Fi telemetry nodes—while designing custom STM32 and ESP32-S3 PCBs in Altium Designer.',
    systemArchitecture: [
      'Microcontroller Layer: STM32F103 (Cortex-M3) and ESP32-S3 custom development boards.',
      'Actuator & Sensor Interfaces: PWM motor control routines, analog/digital sensor acquisition, and I2C/SPI peripheral buses.',
      'Telemetry Link Experiment: Embedded C node communicating with a Python Flask telemetry server over Wi-Fi (verified in D:\\Projects\\Arduino\\wifi_iot).',
    ],
    technologies: ['STM32', 'ESP32', 'Embedded C/C++', 'Arduino', 'Python Flask', 'Altium Designer', 'UART / I2C / SPI'],
    startDate: '2025-07',
    lastUpdated: '2026-09',
    diagramType: 'embedded-flight-bus',
    diagramCaption: 'Embedded Flight-System Peripheral Bus Architecture (MCU, IMU SPI/I2C, PWM & Telemetry UART)',
    technicalChallenges: [
      'Avoiding blocking delays in main firmware loops so serial telemetry and actuator PWM updates remain responsive.',
    ],
    implementationDetails: [
      'Includes verified local embedded experiments: wifi_iot (arduino.c + Python server.py), controled_motor (PWM motor control), AE27-HW ESP32-S3 PCB, and STM32 Blue Pill PCB.',
    ],
    results: [
      'Benchtop motor control, Wi-Fi telemetry client/server prototype, and custom Altium PCB layouts completed; full flight-controller IMU fusion remains an ongoing experimental goal.',
    ],
    lessonsLearned: [
      'Benchtop verification of power rails, logic levels, and serial framing saves hours of debugging when integrating multiple sensors.',
    ],
    droneDocs: {
      engineeringObjective:
        'Develop and document practical microcontroller firmware, sensor bus interfacing, and custom PCB hardware as building blocks for aerial robotics.',
      communicationFlow: [
        'Inertial / Environmental Sensors -> I2C / SPI Bus -> Microcontroller (STM32 / ESP32-S3)',
        'Microcontroller Control Loop -> Timer PWM Output -> Motor Driver Stage',
        'Microcontroller UART / Wi-Fi -> Framed Telemetry -> Host Python Server',
      ],
      testingMethodology: [
        'Benchtop logic analyzer and serial monitor verification of packet rates and PWM duty cycles.',
      ],
      observedLimitations: [
        'Benchtop subsystem experiments and custom PCB designs only — not a flight-ready autopilot stack.',
      ],
      safetyConsiderations: [
        'All motor driver experiments are conducted on current-limited bench supplies with propellers removed.',
      ],
      developmentLog: [
        {
          date: '2025-07',
          milestone: 'PWM Motor Control & Wi-Fi IoT Node Prototypes',
          detail: 'Implemented embedded C firmware (arduino.c, controled_motor.ino) and Python telemetry endpoint (server.py).',
        },
        {
          date: '2026-09',
          milestone: 'AE27-HW ESP32-S3 & STM32 Blue Pill PCBs',
          detail: 'Completed custom schematic and PCB designs in Altium Designer.',
        },
      ],
    },
    relatedArticles: ['esp32-s3-usbc-hardware-architecture', 'uav-telemetry-framing-security'],
  },
];
