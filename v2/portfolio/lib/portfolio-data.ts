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
  summary: string;
  focus: string;
  evidenceKind: EvidenceKind;
  relatedIds: string[];
  linkedProjects: string[];
  linkedExperience: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  title: string;
  period?: string;
  summary: string;
  responsibilities: string[];
  technologies: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  affiliation?: string;
  programme: string;
  period?: string;
  description: string;
  highlights?: string[];
}

export type ProjectScope = "Personal" | "Academic" | "Professional";

export interface ProjectItem {
  id: string;
  name: string;
  scope: ProjectScope;
  purpose: string;
  description: string;
  technologies: string[];
  highlights: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export interface ContactLinkItem {
  id: string;
  label: string;
  handle: string;
  href: string;
}

export const IDENTITY = {
  name: "DILRUK JAYASINGHE",
  shortHandle: "d8l25",
  tagline: "Software Engineer | Backend-focused | Full-stack curious",
  intro:
    "Focused on backend architecture, reliable APIs, and thoughtful web craft.",
  music: {
    genres: ["EDM", "Dance", "Trance", "Pop"],
    note: "Electronic rhythms and melodic energy keep long coding sessions focused—balanced like music and logic.",
  },
  secretMessage: [
    "// Hidden workspace note",
    "Rain on the glass, clean builds in the terminal, and a Trance mix playing softly.",
    "Thanks for exploring beyond the scroll.",
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "backend",
    label: "Backend Engineering",
    shortLabel: "Backend",
    accentVar: "var(--ctp-mauve)",
    description:
      "Service design in Java and Spring Boot, focused on clean API boundaries, modular services, and domain modeling.",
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
      "Relational modeling with MySQL and MariaDB paired with Redis caching for fast state and query paths.",
    progressionPath: ["MySQL", "MariaDB", "Redis"],
  },
  {
    id: "messaging",
    label: "Messaging & Distributed Systems",
    shortLabel: "Messaging",
    accentVar: "var(--ctp-peach)",
    description:
      "Asynchronous service communication and decoupled workflows with Apache Kafka and RabbitMQ.",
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
      "Responsive, accessible interfaces built with HTML, CSS, Tailwind CSS, JavaScript, TypeScript, and React.",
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
      "Daily workflow across Git, Linux, Docker, GitLab CI/CD, Maven, Postman, and DataGrip.",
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
      "Python used for academic tooling, graphical progression utilities, and scripting.",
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
    summary:
      "Primary backend programming language used across object-oriented foundations and server-side services.",
    focus: "Core backend language powering Spring Boot APIs and modular services.",
    evidenceKind: "documented",
    relatedIds: ["spring-boot", "rest-apis", "maven", "ddd"],
    linkedProjects: [],
    linkedExperience: ["circles-life"],
  },
  {
    id: "rest-apis",
    name: "REST APIs",
    categoryId: "backend",
    tier: 1,
    summary:
      "Resource-oriented HTTP service design with clear request validation and response contracts.",
    focus: "Interface boundary connecting backend services and client applications.",
    evidenceKind: "inferred",
    relatedIds: ["java", "spring-boot", "postman", "microservices"],
    linkedProjects: [],
    linkedExperience: ["circles-life"],
  },
  {
    id: "spring-boot",
    name: "Spring Boot",
    categoryId: "backend",
    tier: 2,
    summary:
      "Core framework for building production Java backend services, dependency injection, and web layers.",
    focus: "Primary application framework for backend engineering work.",
    evidenceKind: "documented",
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
    summary:
      "Structuring backend services around clear domain models, boundaries, and business invariants.",
    focus: "Architectural discipline guiding service decomposition.",
    evidenceKind: "inferred",
    relatedIds: ["spring-boot", "microservices", "event-driven"],
    linkedProjects: [],
    linkedExperience: [],
  },
  {
    id: "microservices",
    name: "Microservices",
    categoryId: "backend",
    tier: 4,
    summary:
      "Designing independently deployable backend capabilities connected over APIs and asynchronous events.",
    focus: "Scalable service architecture paired with Spring Boot and containers.",
    evidenceKind: "documented",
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
    summary:
      "Relational schema modeling, indexing, and transactional SQL persistence.",
    focus: "Primary relational database paired with backend services.",
    evidenceKind: "inferred",
    relatedIds: ["spring-boot", "mariadb", "datagrip"],
    linkedProjects: [],
    linkedExperience: [],
  },
  {
    id: "mariadb",
    name: "MariaDB",
    categoryId: "databases",
    tier: 2,
    summary:
      "MySQL-compatible relational engine for structured application persistence.",
    focus: "Relational persistence alongside MySQL and DataGrip tooling.",
    evidenceKind: "inferred",
    relatedIds: ["mysql", "datagrip", "docker"],
    linkedProjects: [],
    linkedExperience: [],
  },
  {
    id: "redis",
    name: "Redis",
    categoryId: "databases",
    tier: 3,
    summary:
      "In-memory key-value store for caching hot lookups and transient coordination state.",
    focus: "Low-latency caching layer reducing relational read pressure.",
    evidenceKind: "inferred",
    relatedIds: ["spring-boot", "microservices", "mysql"],
    linkedProjects: [],
    linkedExperience: [],
  },

  // Messaging & Distributed Systems
  {
    id: "rabbitmq",
    name: "RabbitMQ",
    categoryId: "messaging",
    tier: 2,
    summary:
      "Message broker for reliable work queues, routing exchanges, and asynchronous background tasks.",
    focus: "Decoupling background workflows from synchronous request paths.",
    evidenceKind: "inferred",
    relatedIds: ["microservices", "event-driven", "kafka"],
    linkedProjects: [],
    linkedExperience: [],
  },
  {
    id: "kafka",
    name: "Apache Kafka",
    categoryId: "messaging",
    tier: 3,
    summary:
      "Distributed event streaming platform for high-throughput topic pipelines.",
    focus: "Streaming domain events across decoupled backend services.",
    evidenceKind: "inferred",
    relatedIds: ["microservices", "rabbitmq", "event-driven"],
    linkedProjects: [],
    linkedExperience: [],
  },
  {
    id: "event-driven",
    name: "Event-driven architecture",
    categoryId: "messaging",
    tier: 4,
    summary:
      "System design pattern where services publish and react to domain events asynchronously.",
    focus: "Connecting DDD boundaries with Kafka and RabbitMQ messaging.",
    evidenceKind: "inferred",
    relatedIds: ["kafka", "rabbitmq", "microservices", "ddd"],
    linkedProjects: [],
    linkedExperience: [],
  },

  // Frontend
  {
    id: "html",
    name: "HTML",
    categoryId: "frontend",
    tier: 0,
    summary:
      "Semantic document structure and accessible landmarks across web projects.",
    focus: "Foundation of accessible browser interfaces.",
    evidenceKind: "documented",
    relatedIds: ["css", "javascript", "react"],
    linkedProjects: ["portfolio", "flame-jumper", "expense-tracker"],
    linkedExperience: [],
  },
  {
    id: "css",
    name: "CSS",
    categoryId: "frontend",
    tier: 1,
    summary:
      "Custom properties, responsive layout systems, and lightweight keyframe motion.",
    focus: "Theme tokenization and responsive styling.",
    evidenceKind: "documented",
    relatedIds: ["html", "tailwind", "javascript"],
    linkedProjects: ["portfolio", "flame-jumper"],
    linkedExperience: [],
  },
  {
    id: "javascript",
    name: "JavaScript",
    categoryId: "frontend",
    tier: 2,
    summary:
      "Browser scripting for interactive DOM behavior and 2D game mechanics.",
    focus: "Interactive client logic and foundation for TypeScript.",
    evidenceKind: "documented",
    relatedIds: ["html", "css", "typescript", "react"],
    linkedProjects: ["flame-jumper", "expense-tracker"],
    linkedExperience: [],
  },
  {
    id: "typescript",
    name: "TypeScript",
    categoryId: "frontend",
    tier: 3,
    summary:
      "Static typing for React components, data models, and safe client state.",
    focus: "Type-safe full-stack UI development in Next.js.",
    evidenceKind: "documented",
    relatedIds: ["javascript", "react", "tailwind"],
    linkedProjects: ["portfolio"],
    linkedExperience: [],
  },
  {
    id: "tailwind",
    name: "Tailwind CSS",
    categoryId: "frontend",
    tier: 3,
    summary:
      "Utility-first styling paired with CSS variables for consistent Catppuccin theming.",
    focus: "Rapid, maintainable UI composition.",
    evidenceKind: "documented",
    relatedIds: ["css", "typescript", "react"],
    linkedProjects: ["portfolio"],
    linkedExperience: [],
  },
  {
    id: "react",
    name: "React",
    categoryId: "frontend",
    tier: 4,
    summary:
      "Component-based UI architecture with accessible interactions in Next.js App Router.",
    focus: "Interactive frontend layer for full-stack exploration.",
    evidenceKind: "documented",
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
    summary:
      "Version control for branching, clean history, and collaborative repositories.",
    focus: "Source control across personal, academic, and team codebases.",
    evidenceKind: "documented",
    relatedIds: ["gitlab-ci", "linux"],
    linkedProjects: ["portfolio", "flame-jumper", "py-progress-tracker"],
    linkedExperience: [],
  },
  {
    id: "linux",
    name: "Linux",
    categoryId: "devops",
    tier: 1,
    summary:
      "Command-line environment, shell tooling, and container host workflows.",
    focus: "Development and server runtime environment.",
    evidenceKind: "inferred",
    relatedIds: ["git", "docker", "gitlab-ci"],
    linkedProjects: [],
    linkedExperience: [],
  },
  {
    id: "maven",
    name: "Maven",
    categoryId: "devops",
    tier: 1,
    summary:
      "Build lifecycle, dependency management, and test execution for Java projects.",
    focus: "Standardizing builds and dependencies in Spring Boot services.",
    evidenceKind: "inferred",
    relatedIds: ["java", "spring-boot", "gitlab-ci"],
    linkedProjects: [],
    linkedExperience: [],
  },
  {
    id: "postman",
    name: "Postman",
    categoryId: "devops",
    tier: 2,
    summary:
      "API collections and payload verification during backend service development.",
    focus: "Endpoint testing and contract debugging.",
    evidenceKind: "inferred",
    relatedIds: ["rest-apis", "spring-boot"],
    linkedProjects: [],
    linkedExperience: [],
  },
  {
    id: "datagrip",
    name: "DataGrip",
    categoryId: "devops",
    tier: 2,
    summary:
      "Database IDE for schema inspection and SQL query diagnostics.",
    focus: "Inspecting relational tables and query performance.",
    evidenceKind: "inferred",
    relatedIds: ["mysql", "mariadb"],
    linkedProjects: [],
    linkedExperience: [],
  },
  {
    id: "docker",
    name: "Docker",
    categoryId: "devops",
    tier: 3,
    summary:
      "Containerizing services and local dependencies for reproducible environments.",
    focus: "Consistent local stacks and microservice packaging.",
    evidenceKind: "inferred",
    relatedIds: ["linux", "microservices", "gitlab-ci", "mariadb"],
    linkedProjects: [],
    linkedExperience: [],
  },
  {
    id: "gitlab-ci",
    name: "GitLab CI/CD",
    categoryId: "devops",
    tier: 4,
    summary:
      "Automated build, test, and delivery pipelines on repository changes.",
    focus: "Continuous integration workflows for backend services.",
    evidenceKind: "inferred",
    relatedIds: ["git", "docker", "maven", "linux"],
    linkedProjects: [],
    linkedExperience: [],
  },

  // Additional Programming
  {
    id: "python",
    name: "Python",
    categoryId: "languages",
    tier: 0,
    summary:
      "Programming language used for academic progression tooling and scripting.",
    focus: "Graphical academic tracking utility and problem-solving.",
    evidenceKind: "documented",
    relatedIds: ["git", "linux"],
    linkedProjects: ["py-progress-tracker"],
    linkedExperience: [],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "circles-life",
    company: "Circles.Life",
    title: "Software Engineering Intern / Backend Software Engineering",
    period: "2+ years professional experience",
    summary:
      "Contributing to backend software engineering with a focus on Java and Spring Boot services.",
    responsibilities: [
      "Building and maintaining backend services with Java and Spring Boot.",
      "Collaborating on API design, service reliability, and scalable backend architecture.",
    ],
    technologies: ["Java", "Spring Boot", "REST APIs", "Microservices"],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: "iit-westminster",
    institution: "Informatics Institute of Technology (IIT)",
    affiliation: "In affiliation with University of Westminster",
    programme: "Software Engineering Undergraduate",
    description:
      "Undergraduate studies in Software Engineering covering object-oriented development, web engineering, and collaborative coursework.",
    highlights: [
      "Flame Jumper: Red Cap Rescue — 2D JavaScript game",
      "PyProgressTracker — Python student progression tracker",
      "CommunityCare — Neighbourhood support web project",
    ],
  },
  {
    id: "mahinda-college",
    institution: "Mahinda College",
    affiliation: "Galle, Sri Lanka",
    programme: "Primary & Secondary Education",
    description:
      "Completed school education at Mahinda College in Galle prior to starting undergraduate Software Engineering studies.",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "portfolio",
    name: "Developer Workspace Portfolio",
    scope: "Personal",
    purpose: "Interactive rainy-night workspace portfolio",
    description:
      "Built with Next.js App Router, TypeScript, Tailwind CSS, Motion, and Catppuccin Mocha/Latte themes.",
    technologies: [
      "Next.js",
      "TypeScript",
      "React",
      "Tailwind CSS",
      "Motion",
    ],
    highlights: [
      "Interactive monitor opening a safe allowlisted simulated terminal.",
      "Connected skill progression explorer and dual Mocha/Latte themes.",
    ],
    githubUrl: "https://github.com/dilruk25/portfolio",
  },
  {
    id: "flame-jumper",
    name: "Flame Jumper: Red Cap Rescue",
    scope: "Academic",
    purpose: "2D browser game",
    description:
      "A 2D interactive game built in JavaScript, HTML, and CSS.",
    technologies: ["JavaScript", "HTML", "CSS"],
    highlights: ["Browser-based 2D gameplay implemented in vanilla JavaScript."],
    githubUrl: "https://github.com/dilruk25/Flame-Jumper-Red-Cap-Rescue",
  },
  {
    id: "py-progress-tracker",
    name: "PyProgressTracker",
    scope: "Academic",
    purpose: "Graphical student progression tracker",
    description:
      "Python program built to compute and display student academic progression graphically.",
    technologies: ["Python", "Git"],
    highlights: ["Graphical output for tracking student module progression."],
    githubUrl: "https://github.com/dilruk25/PyProgressTracker",
  },
  {
    id: "community-care",
    name: "CommunityCare",
    scope: "Academic",
    purpose: "Neighbourhood connection web project",
    description:
      "Web application concept supporting communication and mutual assistance among neighbours.",
    technologies: ["HTML", "CSS", "JavaScript"],
    highlights: ["Accessible static web interface for local community support."],
    githubUrl: "https://github.com/dilruk25/community-care",
  },
  {
    id: "expense-tracker",
    name: "Expense Tracker",
    scope: "Personal",
    purpose: "Web-based personal expense utility",
    description:
      "Browser-first repository for recording and organizing personal expenses.",
    technologies: ["HTML", "CSS", "JavaScript"],
    highlights: ["Zero-backend static web utility."],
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
