export type SkillCategoryId =
  | "backend"
  | "databases"
  | "messaging"
  | "frontend"
  | "devops"
  | "languages";

export type EvidenceKind = "documented" | "inferred";

export interface SkillCategory {
  id: SkillCategoryId;
  label: string;
  shortLabel: string;
  accentVar: string;
  description: string;
  progressionPath: string[];
}

export interface SkillNodeData {
  id: string;
  name: string;
  categoryId: SkillCategoryId;
  tier: number;
  lane: number;
  summary: string;
  evidenceKind: EvidenceKind;
  timeline: {
    firstAppearance: string;
    context: string;
    subsequentUses: string;
    mostRecent: string;
  };
  relatedIds: string[];
  linkedProjects: string[];
  linkedExperience: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  title: string;
  period: string;
  statusNote: string;
  summary: string;
  responsibilities: string[];
  technologies: string[];
  highlights: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  affiliation?: string;
  programme: string;
  period: string;
  status: string;
  description: string;
  courseworkAndProjects: string[];
}

export type ProjectScope = "Personal" | "Academic" | "Professional";

export interface ProjectItem {
  id: string;
  name: string;
  scope: ProjectScope;
  purpose: string;
  description: string;
  technologies: string[];
  features: string[];
  engineeringDecisions: string[];
  githubUrl?: string;
  liveUrl?: string;
  verificationNote?: string;
}

export interface ContactLinkItem {
  id: string;
  label: string;
  handle: string;
  href: string;
}

export const IDENTITY = {
  name: "DILRUK JAYASINGHE",
  shortHandle: "dilruk",
  tagline: "Software Engineer | Backend-focused | Full-stack curious",
  intro:
    "Building reliable backend services, event-driven systems, and thoughtful interfaces from a quiet rainy-night workspace.",
  locationNote: "Sri Lanka",
  music: {
    genres: ["EDM", "Dance", "Trance", "Pop"],
    note: "Electronic melodies and driving rhythms keep late-night debugging sessions focused and balanced—like music and logic.",
  },
  secretMessage: [
    "// Rainy Night Workspace Log :: 01:11 AM",
    "Coffee is warm, builds are green, and a Trance mix is running in the background.",
    "Thanks for clicking the monitor instead of just scrolling past it.",
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "backend",
    label: "Backend Engineering",
    shortLabel: "Backend",
    accentVar: "var(--ctp-mauve)",
    description:
      "Core service design in Java and Spring Boot, focused on clean API boundaries, modular services, and domain modeling.",
    progressionPath: [
      "Java",
      "REST APIs",
      "Spring Boot",
      "Domain-Driven Design",
      "Microservices",
    ],
  },
  {
    id: "databases",
    label: "Databases & Caching",
    shortLabel: "Databases",
    accentVar: "var(--ctp-teal)",
    description:
      "Relational persistence with MySQL and MariaDB paired with Redis caching for low-latency reads and transient state.",
    progressionPath: ["MySQL", "MariaDB", "Redis"],
  },
  {
    id: "messaging",
    label: "Messaging & Distributed Systems",
    shortLabel: "Messaging",
    accentVar: "var(--ctp-peach)",
    description:
      "Asynchronous service communication and decoupled workflows using Apache Kafka and RabbitMQ.",
    progressionPath: [
      "RabbitMQ",
      "Apache Kafka",
      "Event-driven architecture",
    ],
  },
  {
    id: "frontend",
    label: "Frontend Engineering",
    shortLabel: "Frontend",
    accentVar: "var(--ctp-blue)",
    description:
      "Accessible, responsive interfaces crafted with semantic HTML, CSS, Tailwind CSS, TypeScript, and React.",
    progressionPath: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "Tailwind CSS",
      "React",
    ],
  },
  {
    id: "devops",
    label: "DevOps & Development Tools",
    shortLabel: "DevOps & Tools",
    accentVar: "var(--ctp-green)",
    description:
      "Everyday engineering workflow across Linux, Docker containers, GitLab CI/CD pipelines, and API/database tooling.",
    progressionPath: [
      "Git",
      "Linux",
      "Maven",
      "Postman",
      "DataGrip",
      "Docker",
      "GitLab CI/CD",
    ],
  },
  {
    id: "languages",
    label: "Additional Programming",
    shortLabel: "Languages",
    accentVar: "var(--ctp-yellow)",
    description:
      "Python used for academic tooling, scripting, and graphical progression tracking utilities.",
    progressionPath: ["Python"],
  },
];

export const SKILLS: SkillNodeData[] = [
  // Backend Engineering
  {
    id: "java",
    name: "Java",
    categoryId: "backend",
    tier: 0,
    lane: 0,
    summary:
      "Primary backend programming language used across academic foundations and server-side service development.",
    evidenceKind: "documented",
    timeline: {
      firstAppearance: "Academic foundation & v1 portfolio stack",
      context: "University coursework and core OOP foundations (v1/portfolio).",
      subsequentUses: "Backend services built with Spring Boot and Maven.",
      mostRecent: "Primary backend engineering stack.",
    },
    relatedIds: ["spring-boot", "rest-apis", "maven", "ddd"],
    linkedProjects: [],
    linkedExperience: ["circles-life"],
  },
  {
    id: "rest-apis",
    name: "REST APIs",
    categoryId: "backend",
    tier: 1,
    lane: 0,
    summary:
      "Designing resource-oriented HTTP endpoints, validation boundaries, and predictable service contracts.",
    evidenceKind: "inferred",
    timeline: {
      firstAppearance: "Backend service engineering",
      context: "HTTP API endpoints exposed by Spring Boot services.",
      subsequentUses: "Tested with Postman and consumed by frontend clients.",
      mostRecent: "Backend service architecture & API design.",
    },
    relatedIds: ["java", "spring-boot", "postman", "microservices"],
    linkedProjects: ["booktrail"],
    linkedExperience: ["circles-life"],
  },
  {
    id: "spring-boot",
    name: "Spring Boot",
    categoryId: "backend",
    tier: 2,
    lane: 0,
    summary:
      "Framework of choice for building production-oriented Java services, dependency injection, and API layers.",
    evidenceKind: "documented",
    timeline: {
      firstAppearance: "v2/portfolio initial stack declaration",
      context: "Documented core backend engineering focus.",
      subsequentUses: "Service development alongside Maven, MySQL/MariaDB, and Redis.",
      mostRecent: "Primary backend framework.",
    },
    relatedIds: [
      "java",
      "rest-apis",
      "microservices",
      "ddd",
      "mysql",
      "redis",
      "maven",
    ],
    linkedProjects: [],
    linkedExperience: ["circles-life"],
  },
  {
    id: "ddd",
    name: "Domain-Driven Design",
    categoryId: "backend",
    tier: 3,
    lane: 0,
    summary:
      "Structuring backend modules around bounded contexts, domain models, and clear business invariants.",
    evidenceKind: "inferred",
    timeline: {
      firstAppearance: "Illustrative progression beyond Spring Boot",
      context: "Applied when structuring complex service domains.",
      subsequentUses: "Aligning microservice boundaries and domain events.",
      mostRecent: "Backend architecture practice.",
    },
    relatedIds: ["spring-boot", "microservices", "event-driven"],
    linkedProjects: [],
    linkedExperience: ["circles-life"],
  },
  {
    id: "microservices",
    name: "Microservices",
    categoryId: "backend",
    tier: 4,
    lane: 0,
    summary:
      "Decomposing backend capabilities into independently deployable services communicating over APIs and events.",
    evidenceKind: "documented",
    timeline: {
      firstAppearance: "v2/portfolio initial stack declaration",
      context: "Backend engineering focus with Spring Boot.",
      subsequentUses: "Integrated with Docker, GitLab CI/CD, and async messaging.",
      mostRecent: "Backend distributed systems architecture.",
    },
    relatedIds: [
      "spring-boot",
      "rest-apis",
      "ddd",
      "kafka",
      "rabbitmq",
      "event-driven",
      "docker",
    ],
    linkedProjects: [],
    linkedExperience: ["circles-life"],
  },

  // Databases
  {
    id: "mysql",
    name: "MySQL",
    categoryId: "databases",
    tier: 1,
    lane: 1,
    summary:
      "Relational database modeling, indexing, and transactional SQL queries for backend services.",
    evidenceKind: "inferred",
    timeline: {
      firstAppearance: "Backend persistence layer",
      context: "Relational data storage paired with Spring Boot services.",
      subsequentUses: "Queried and inspected via DataGrip.",
      mostRecent: "Core relational database skill.",
    },
    relatedIds: ["spring-boot", "mariadb", "datagrip"],
    linkedProjects: [],
    linkedExperience: ["circles-life"],
  },
  {
    id: "mariadb",
    name: "MariaDB",
    categoryId: "databases",
    tier: 2,
    lane: 1,
    summary:
      "Open-source MySQL-compatible relational engine used for structured service persistence.",
    evidenceKind: "inferred",
    timeline: {
      firstAppearance: "Relational database ecosystem",
      context: "Drop-in relational engine alongside MySQL workflows.",
      subsequentUses: "Schema inspection and query tuning in DataGrip.",
      mostRecent: "Relational persistence stack.",
    },
    relatedIds: ["mysql", "datagrip", "docker"],
    linkedProjects: [],
    linkedExperience: ["circles-life"],
  },
  {
    id: "redis",
    name: "Redis",
    categoryId: "databases",
    tier: 3,
    lane: 1,
    summary:
      "In-memory key-value store used for caching hot lookups, session/state coordination, and reducing DB load.",
    evidenceKind: "inferred",
    timeline: {
      firstAppearance: "Backend caching layer",
      context: "Paired with relational stores in Spring Boot services.",
      subsequentUses: "Supporting low-latency microservice reads.",
      mostRecent: "Caching and fast-access data store.",
    },
    relatedIds: ["spring-boot", "microservices", "mysql"],
    linkedProjects: [],
    linkedExperience: ["circles-life"],
  },

  // Messaging & Distributed Systems
  {
    id: "rabbitmq",
    name: "RabbitMQ",
    categoryId: "messaging",
    tier: 2,
    lane: 2,
    summary:
      "Message broker for reliable task queues, routing exchanges, and asynchronous background processing.",
    evidenceKind: "inferred",
    timeline: {
      firstAppearance: "Asynchronous service messaging",
      context: "Decoupling background tasks from synchronous HTTP calls.",
      subsequentUses: "Part of distributed systems messaging toolkit.",
      mostRecent: "Message broker integration.",
    },
    relatedIds: ["microservices", "event-driven", "kafka"],
    linkedProjects: [],
    linkedExperience: ["circles-life"],
  },
  {
    id: "kafka",
    name: "Apache Kafka",
    categoryId: "messaging",
    tier: 3,
    lane: 2,
    summary:
      "Distributed event streaming platform for high-throughput topic pipelines and event-driven services.",
    evidenceKind: "inferred",
    timeline: {
      firstAppearance: "Event streaming & distributed systems",
      context: "Publish/subscribe event streams across microservices.",
      subsequentUses: "Foundation for event-driven architecture patterns.",
      mostRecent: "Distributed messaging stack.",
    },
    relatedIds: ["microservices", "rabbitmq", "event-driven"],
    linkedProjects: [],
    linkedExperience: ["circles-life"],
  },
  {
    id: "event-driven",
    name: "Event-driven architecture",
    categoryId: "messaging",
    tier: 4,
    lane: 2,
    summary:
      "Designing loosely coupled services that react to domain events rather than tight synchronous chains.",
    evidenceKind: "inferred",
    timeline: {
      firstAppearance: "Illustrative progression beyond brokers",
      context: "Synthesizing DDD bounded contexts with Kafka/RabbitMQ.",
      subsequentUses: "Resilient, asynchronous microservice workflows.",
      mostRecent: "Distributed architecture focus.",
    },
    relatedIds: ["kafka", "rabbitmq", "microservices", "ddd"],
    linkedProjects: [],
    linkedExperience: ["circles-life"],
  },

  // Frontend
  {
    id: "html",
    name: "HTML",
    categoryId: "frontend",
    tier: 0,
    lane: 3,
    summary:
      "Semantic document structure and accessible landmarks forming the base of every web project.",
    evidenceKind: "documented",
    timeline: {
      firstAppearance: "v1/portfolio & GIT-Project-1",
      context: "Early web fundamentals and freeCodeCamp exercises.",
      subsequentUses: "Semantic JSX structure in React and Next.js.",
      mostRecent: "Active across v2/portfolio.",
    },
    relatedIds: ["css", "javascript", "react"],
    linkedProjects: ["portfolio", "flame-jumper", "expense-tracker"],
    linkedExperience: [],
  },
  {
    id: "css",
    name: "CSS",
    categoryId: "frontend",
    tier: 1,
    lane: 3,
    summary:
      "Custom styling, CSS variables, keyframe motion, and responsive layout systems.",
    evidenceKind: "documented",
    timeline: {
      firstAppearance: "v1/portfolio/styles.css & GIT-Project-1",
      context: "Hand-written stylesheets and responsive design practice.",
      subsequentUses: "CSS custom properties for Catppuccin theming.",
      mostRecent: "Active in v2/portfolio globals.css.",
    },
    relatedIds: ["html", "tailwind", "javascript"],
    linkedProjects: ["portfolio", "flame-jumper"],
    linkedExperience: [],
  },
  {
    id: "javascript",
    name: "JavaScript",
    categoryId: "frontend",
    tier: 2,
    lane: 3,
    summary:
      "Core browser scripting language used for interactive DOM mechanics and 2D game logic.",
    evidenceKind: "documented",
    timeline: {
      firstAppearance: "Flame-Jumper-Red-Cap-Rescue & v1/portfolio",
      context: "Browser game loop and client-side interactivity.",
      subsequentUses: "Stepping stone to TypeScript and React.",
      mostRecent: "Foundation for full-stack UI work.",
    },
    relatedIds: ["html", "css", "typescript", "react"],
    linkedProjects: ["flame-jumper", "expense-tracker"],
    linkedExperience: [],
  },
  {
    id: "typescript",
    name: "TypeScript",
    categoryId: "frontend",
    tier: 3,
    lane: 3,
    summary:
      "Static type safety for component props, data models, and safe UI state transitions.",
    evidenceKind: "documented",
    timeline: {
      firstAppearance: "v2/portfolio (tsconfig.json & Next.js)",
      context: "Adopted for typed Next.js App Router development.",
      subsequentUses: "Strict data models and safe terminal command parsing.",
      mostRecent: "Active in v2/portfolio.",
    },
    relatedIds: ["javascript", "react", "tailwind"],
    linkedProjects: ["portfolio"],
    linkedExperience: [],
  },
  {
    id: "tailwind",
    name: "Tailwind CSS",
    categoryId: "frontend",
    tier: 3,
    lane: 4,
    summary:
      "Utility-first styling paired with CSS variables for rapid, consistent Catppuccin theme implementation.",
    evidenceKind: "documented",
    timeline: {
      firstAppearance: "v2/portfolio (Tailwind CSS v4 setup)",
      context: "Configured with @theme inline tokens and dark variant.",
      subsequentUses: "Responsive layout and design system styling.",
      mostRecent: "Active in v2/portfolio.",
    },
    relatedIds: ["css", "typescript", "react"],
    linkedProjects: ["portfolio"],
    linkedExperience: [],
  },
  {
    id: "react",
    name: "React",
    categoryId: "frontend",
    tier: 4,
    lane: 3,
    summary:
      "Component-driven UI architecture with hooks, accessible dialogs, and Next.js App Router composition.",
    evidenceKind: "documented",
    timeline: {
      firstAppearance: "v2/portfolio (React 19 + Next.js 16)",
      context: "Building isolated interactive client components.",
      subsequentUses: "Custom hooks, terminal modal, and skill graph UI.",
      mostRecent: "Active in v2/portfolio.",
    },
    relatedIds: ["typescript", "tailwind", "javascript"],
    linkedProjects: ["portfolio"],
    linkedExperience: [],
  },

  // DevOps & Tools
  {
    id: "git",
    name: "Git",
    categoryId: "devops",
    tier: 0,
    lane: 4,
    summary:
      "Version control for branching, clean commit history, and collaborative repositories.",
    evidenceKind: "documented",
    timeline: {
      firstAppearance: "github.com/dilruk25 repositories",
      context: "Used across all personal, academic, and portfolio repos.",
      subsequentUses: "Branching and CI integration with GitLab.",
      mostRecent: "Daily engineering workflow.",
    },
    relatedIds: ["gitlab-ci", "linux"],
    linkedProjects: ["portfolio", "flame-jumper", "py-progress-tracker"],
    linkedExperience: ["circles-life"],
  },
  {
    id: "linux",
    name: "Linux",
    categoryId: "devops",
    tier: 1,
    lane: 5,
    summary:
      "Command-line environment, shell tooling, process inspection, and container runtime host.",
    evidenceKind: "inferred",
    timeline: {
      firstAppearance: "Development & server runtime environment",
      context: "CLI navigation, service logs, and container workflows.",
      subsequentUses: "CI runner environments and local development.",
      mostRecent: "Daily engineering environment.",
    },
    relatedIds: ["git", "docker", "gitlab-ci"],
    linkedProjects: [],
    linkedExperience: ["circles-life"],
  },
  {
    id: "maven",
    name: "Maven",
    categoryId: "devops",
    tier: 1,
    lane: 4,
    summary:
      "Build lifecycle, dependency management, and test execution for Java and Spring Boot projects.",
    evidenceKind: "inferred",
    timeline: {
      firstAppearance: "Java & Spring Boot build tooling",
      context: "Managing multi-module dependencies and test phases.",
      subsequentUses: "Automated build steps in GitLab CI/CD pipelines.",
      mostRecent: "Standard Java build workflow.",
    },
    relatedIds: ["java", "spring-boot", "gitlab-ci"],
    linkedProjects: [],
    linkedExperience: ["circles-life"],
  },
  {
    id: "postman",
    name: "Postman",
    categoryId: "devops",
    tier: 2,
    lane: 5,
    summary:
      "API request collections, payload verification, and endpoint debugging during backend development.",
    evidenceKind: "inferred",
    timeline: {
      firstAppearance: "API development & verification",
      context: "Validating REST endpoints and error responses.",
      subsequentUses: "Integration testing across microservice endpoints.",
      mostRecent: "Daily API testing tool.",
    },
    relatedIds: ["rest-apis", "spring-boot"],
    linkedProjects: [],
    linkedExperience: ["circles-life"],
  },
  {
    id: "datagrip",
    name: "DataGrip",
    categoryId: "devops",
    tier: 2,
    lane: 4,
    summary:
      "Database IDE for inspecting schemas, running SQL diagnostics, and checking MySQL/MariaDB state.",
    evidenceKind: "inferred",
    timeline: {
      firstAppearance: "Relational database tooling",
      context: "Schema exploration and query verification.",
      subsequentUses: "Debugging service persistence with MySQL/MariaDB.",
      mostRecent: "Primary database client.",
    },
    relatedIds: ["mysql", "mariadb"],
    linkedProjects: [],
    linkedExperience: ["circles-life"],
  },
  {
    id: "docker",
    name: "Docker",
    categoryId: "devops",
    tier: 3,
    lane: 5,
    summary:
      "Containerizing services and local dependencies (databases, brokers) for reproducible environments.",
    evidenceKind: "inferred",
    timeline: {
      firstAppearance: "Containerized backend workflow",
      context: "Running isolated databases, Redis, and brokers locally.",
      subsequentUses: "Packaging microservices consistently across stages.",
      mostRecent: "Core deployment & local runtime tool.",
    },
    relatedIds: ["linux", "microservices", "gitlab-ci", "mariadb"],
    linkedProjects: [],
    linkedExperience: ["circles-life"],
  },
  {
    id: "gitlab-ci",
    name: "GitLab CI/CD",
    categoryId: "devops",
    tier: 4,
    lane: 5,
    summary:
      "Automated build, test, and container pipeline stages triggered on repository pushes and merge requests.",
    evidenceKind: "inferred",
    timeline: {
      firstAppearance: "CI/CD pipeline automation",
      context: "Running automated tests and Maven/Docker builds.",
      subsequentUses: "Continuous delivery workflows for backend services.",
      mostRecent: "Automated delivery pipeline tooling.",
    },
    relatedIds: ["git", "docker", "maven", "linux"],
    linkedProjects: [],
    linkedExperience: ["circles-life"],
  },

  // Additional Programming
  {
    id: "python",
    name: "Python",
    categoryId: "languages",
    tier: 0,
    lane: 5,
    summary:
      "Programming language used for academic progression tooling and scripting fundamentals.",
    evidenceKind: "documented",
    timeline: {
      firstAppearance: "PyProgressTracker & v1/portfolio stack",
      context: "Built a Python program to plot student progression graphically.",
      subsequentUses: "Utility scripting and problem-solving practice.",
      mostRecent: "Additional programming language.",
    },
    relatedIds: ["git", "linux"],
    linkedProjects: ["py-progress-tracker"],
    linkedExperience: [],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "circles-life",
    company: "Circles.Life",
    title: "Software Engineering Intern / Backend Software Engineering Intern",
    period: "Verified dates & duration pending LinkedIn confirmation",
    statusNote: "Exact title, dates, and metrics pending LinkedIn verification",
    summary:
      "Backend software engineering experience contributing to Java and Spring Boot services within a distributed microservice architecture.",
    responsibilities: [
      "Developing and maintaining backend REST APIs using Java and Spring Boot.",
      "Working with relational data stores (MySQL / MariaDB), Redis caching, and message-driven patterns.",
      "Collaborating across Git, Maven, Docker, and GitLab CI/CD engineering workflows.",
    ],
    technologies: [
      "Java",
      "Spring Boot",
      "Microservices",
      "REST APIs",
      "Domain-Driven Design",
      "MySQL",
      "MariaDB",
      "Redis",
      "Apache Kafka",
      "RabbitMQ",
      "Docker",
      "GitLab CI/CD",
    ],
    highlights: [
      "Over two years of professional software engineering context supplied by owner; specific project outcomes to be added once verified.",
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: "iit-westminster",
    institution: "Informatics Institute of Technology (IIT)",
    affiliation: "In affiliation with University of Westminster",
    programme: "BEng / BSc Software Engineering Undergraduate (Exact title pending)",
    period: "Dates & current academic year pending verification",
    status: "Undergraduate — Sri Lanka",
    description:
      "Undergraduate Software Engineering studies combining foundational computer science, object-oriented programming, web engineering, and collaborative software projects.",
    courseworkAndProjects: [
      "Flame Jumper: Red Cap Rescue — 2D JavaScript game built during undergraduate study.",
      "PyProgressTracker — Python academic progression tracking application.",
      "CommunityCare — Collaborative neighbourhood support web project.",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "booktrail",
    name: "BookTrail",
    scope: "Personal",
    purpose: "Candidate featured project — implementation details pending verification",
    description:
      "BookTrail is earmarked as a featured showcase project. Public repository details under github.com/dilruk25 could not be verified yet, so features and architecture are intentionally left unfabricated until linked.",
    technologies: ["Verification Pending"],
    features: [
      "Repository link, stack, and live demo slot ready once verified.",
    ],
    engineeringDecisions: [
      "Kept free of invented technologies or metrics until the live source repository is confirmed.",
    ],
    verificationNote:
      "Pending: Share the BookTrail repository URL or tech stack to populate verified architecture notes.",
  },
  {
    id: "portfolio",
    name: "Rainy Night Developer Workspace (v2)",
    scope: "Personal",
    purpose: "Personal developer portfolio and interactive terminal experience",
    description:
      "The portfolio you are exploring right now: built with Next.js App Router, TypeScript, Tailwind CSS v4, Motion, and custom Catppuccin Mocha/Latte theming.",
    technologies: [
      "Next.js",
      "TypeScript",
      "React",
      "Tailwind CSS",
      "Motion",
      "Lucide React",
    ],
    features: [
      "Catppuccin Mocha (rainy night) and Latte (overcast workspace) dual theme system.",
      "Interactive monitor modal hosting a safe allowlisted simulated terminal.",
      "Connected skill tree distinguishing documented evidence from inferred paths.",
      "Custom shaking slash cursor respecting touch devices and reduced motion.",
    ],
    engineeringDecisions: [
      "Used lightweight SVG + CSS keyframes instead of heavy background videos for fast loads.",
      "Built terminal commands against an explicit TypeScript allowlist with zero shell execution.",
    ],
    githubUrl: "https://github.com/dilruk25/portfolio",
  },
  {
    id: "flame-jumper",
    name: "Flame Jumper: Red Cap Rescue",
    scope: "Academic",
    purpose: "2D browser-based arcade game",
    description:
      "A 2D interactive browser game built with JavaScript, HTML, and CSS, originally showcased in v1 of this portfolio.",
    technologies: ["JavaScript", "HTML", "CSS"],
    features: [
      "2D player movement, obstacle interaction, and arcade-style game loop.",
    ],
    engineeringDecisions: [
      "Implemented directly with browser-native JavaScript and DOM/Canvas rendering without external game engines.",
    ],
    githubUrl: "https://github.com/dilruk25/Flame-Jumper-Red-Cap-Rescue",
  },
  {
    id: "py-progress-tracker",
    name: "PyProgressTracker",
    scope: "Academic",
    purpose: "Graphical student academic progression tracker",
    description:
      "Python program built to compute and display student module progression outcomes graphically.",
    technologies: ["Python", "Git"],
    features: [
      "Validates credit inputs and visualizes progression outcomes graphically.",
    ],
    engineeringDecisions: [
      "Focused on clean input validation and clear graphical progression feedback.",
    ],
    githubUrl: "https://github.com/dilruk25/PyProgressTracker",
  },
  {
    id: "community-care",
    name: "CommunityCare",
    scope: "Academic",
    purpose: "Neighbourhood support and community connection concept",
    description:
      "Web project aimed at strengthening communication and mutual support between neighbours, featured in v1 of this portfolio.",
    technologies: ["HTML", "CSS", "JavaScript"],
    features: [
      "Community support listings and neighbourhood outreach flows.",
    ],
    engineeringDecisions: [
      "Designed around approachable, low-friction web pages for local residents.",
    ],
    githubUrl: "https://github.com/dilruk25/community-care",
  },
  {
    id: "expense-tracker",
    name: "Expense Tracker",
    scope: "Personal",
    purpose: "Lightweight web expense tracking utility",
    description:
      "A focused front-end utility repository on GitHub for recording and reviewing personal expenses in the browser.",
    technologies: ["HTML", "CSS", "JavaScript"],
    features: [
      "Simple browser-first expense entry and summary layout.",
    ],
    engineeringDecisions: [
      "Kept zero-backend and minimal so it runs directly as static web files.",
    ],
    githubUrl: "https://github.com/dilruk25/expense-tracker",
  },
];

export const CONTACT_LINKS: ContactLinkItem[] = [
  {
    id: "github",
    label: "GitHub",
    handle: "@dilruk25",
    href: "https://github.com/dilruk25",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "dilruk-jayasinghe-842839283",
    href: "https://www.linkedin.com/in/dilruk-jayasinghe-842839283",
  },
  {
    id: "email",
    label: "Email",
    handle: "dilrukjayasinghe25@outlook.com",
    href: "mailto:dilrukjayasinghe25@outlook.com",
  },
  {
    id: "leetcode",
    label: "LeetCode",
    handle: "dilruk25",
    href: "https://leetcode.com/dilruk25/",
  },
  {
    id: "stackoverflow",
    label: "Stack Overflow",
    handle: "dilruk-jayasinghe",
    href: "https://stackoverflow.com/users/22343313/dilruk-jayasinghe",
  },
];
