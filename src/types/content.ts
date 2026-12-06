export type ProjectStatus = 'Completed' | 'In Progress' | 'Experimental' | 'Planned';

export type TechnicalDiscipline =
  | 'Security'
  | 'Systems'
  | 'Embedded'
  | 'Hardware'
  | 'Drones'
  | 'Autonomous Systems';

export type DiagramKind =
  | 'elf-memory-layout'
  | 'chip8-vm-arch'
  | 'esp32-s3-usbc-pcb'
  | 'stm32-bluepill-pcb'
  | 'c-bank-storage'
  | 'recon-pipeline'
  | 'drone-telemetry-arch'
  | 'sitl-nav-loop'
  | 'swarm-consensus-mesh'
  | 'secure-mavlink-channel'
  | 'embedded-flight-bus'
  | 'android-ipc-binder';

export interface BomComponent {
  designator: string;
  partNumber: string;
  description: string;
  package: string;
  subsystem: string;
}

export interface PinMapping {
  pin: string;
  signal: string;
  busOrPeripheral: string;
  direction: 'IN' | 'OUT' | 'BIDIR' | 'PWR';
  notes: string;
}

export interface HardwareDocumentation {
  mcuOrCore: string;
  cadTool: string;
  powerArchitecture: string;
  hardwareRequirements: string[];
  buildInstructions: string[];
  bom: BomComponent[];
  pinTable: PinMapping[];
  debuggingNotes: string[];
  knownIssues: string[];
  testResults: string[];
}

export interface DroneDocumentation {
  engineeringObjective: string;
  communicationFlow: string[];
  testingMethodology: string[];
  observedLimitations: string[];
  safetyConsiderations: string[];
  developmentLog: { date: string; milestone: string; detail: string }[];
}

export interface ProjectEntry {
  id: string;
  title: string;
  slug: string;
  category: string;
  disciplines: TechnicalDiscipline[];
  status: ProjectStatus;
  verificationBadge: string;
  featured: boolean;
  summary: string;
  fullDescription: string;
  problemStatement: string;
  engineeringApproach: string;
  systemArchitecture: string[];
  technologies: string[];
  startDate: string;
  lastUpdated: string;
  repositoryUrl?: string;
  demoUrl?: string;
  diagramType: DiagramKind;
  diagramCaption: string;
  technicalChallenges: string[];
  implementationDetails: string[];
  results: string[];
  lessonsLearned: string[];
  codeArtifact?: {
    filename: string;
    language: string;
    code: string;
  };
  hardwareDocs?: HardwareDocumentation;
  droneDocs?: DroneDocumentation;
  relatedArticles: string[];
}

export type BlogCategory =
  | 'Binary Exploitation'
  | 'Reverse Engineering'
  | 'Web Security'
  | 'Android Security'
  | 'Linux and Systems'
  | 'Embedded Engineering'
  | 'Drone Engineering'
  | 'Autonomous Systems'
  | 'Hardware Security'
  | 'Engineering Notes'
  | 'Tutorials and Experiments';

export type ArticleKind = 'Published Write-up' | 'Lab Research Note' | 'Research Template';

export interface ArticleEntry {
  slug: string;
  title: string;
  description: string;
  category: BlogCategory;
  entryType: ArticleKind;
  publishedAt: string;
  updatedAt?: string;
  readingTime: string;
  tags: string[];
  featured?: boolean;
  externalCanonicalUrl?: string;
  relatedProjects: string[];
  content: string;
}

export type ToolboxStatus =
  | 'Used in Projects'
  | 'Practiced in Labs'
  | 'Actively Learning'
  | 'Currently Exploring';

export interface ToolboxItem {
  name: string;
  status: ToolboxStatus;
  description: string;
  evidenceOrContext: string;
}

export interface ToolboxGroup {
  id: string;
  title: string;
  subtitle: string;
  accent: 'green' | 'amber';
  items: ToolboxItem[];
}

export interface JournalEntry {
  id: string;
  date: string;
  title: string;
  shortDescription: string;
  category: BlogCategory;
  entryStatus: 'Lab Experiment' | 'Field Note' | 'Architecture Study';
  tags: string[];
  observations: string[];
  codeSnippet?: {
    language: string;
    label: string;
    code: string;
  };
  relatedProjectSlug?: string;
  relatedArticleSlug?: string;
}

export interface SecurityTopicArea {
  id: string;
  code: string;
  title: string;
  overview: string;
  subtopics: string[];
  tools: string[];
  publishedFindingsSlugs: string[];
  labNotesSlugs: string[];
  relatedProjectSlugs: string[];
  labEnvironmentNote: string;
}
