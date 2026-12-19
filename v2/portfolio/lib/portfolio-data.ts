export type SkillCategoryId =
  | "backend"
  | "databases"
  | "messaging"
  | "frontend"
  | "devops"
  | "ai-ml";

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
    id: "ai-ml",
    label: "AI & Machine Learning",
    shortLabel: "AI & ML",
    accentVar: "var(--ctp-yellow)",
    description:
      "Exploring reinforcement learning in Python and Jupyter Notebook—alongside using Python for FastAPI backend services.",
    progressionPath: ["Python", "Jupyter Notebook", "Reinforcement Learning"],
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
      "Primary backend programming language used across OOP systems, CLI concurrency simulations, and Spring Boot services.",
    focus: "Core backend language powering Spring Boot APIs and OOP applications.",
    evidenceKind: "documented",
    relatedIds: ["spring-boot", "rest-apis", "maven", "ddd"],
    linkedProjects: ["ticketcorner", "plane-booking"],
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
    evidenceKind: "documented",
    relatedIds: ["java", "spring-boot", "postman", "microservices"],
    linkedProjects: ["occacia", "ticketcorner"],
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
    linkedProjects: ["ticketcorner"],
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
    focus: "Relational persistence used alongside Spring Boot and JPA.",
    evidenceKind: "documented",
    relatedIds: ["spring-boot", "mariadb", "datagrip"],
    linkedProjects: ["ticketcorner"],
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
    focus: "Low-latency caching and token/session backing in containerized stacks.",
    evidenceKind: "documented",
    relatedIds: ["spring-boot", "microservices", "mysql"],
    linkedProjects: ["occacia"],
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
    linkedProjects: [
      "portfolio",
      "life-below-water",
      "flame-jumper",
      "expense-tracker",
    ],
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
    linkedProjects: ["portfolio", "life-below-water", "flame-jumper"],
    linkedExperience: [],
  },
  {
    id: "javascript",
    name: "JavaScript",
    categoryId: "frontend",
    tier: 2,
    summary:
      "Browser scripting for interactive DOM behavior, web modules, and 2D game mechanics.",
    focus: "Interactive client logic and foundation for TypeScript.",
    evidenceKind: "documented",
    relatedIds: ["html", "css", "typescript", "react"],
    linkedProjects: ["life-below-water", "flame-jumper", "expense-tracker"],
    linkedExperience: [],
  },
  {
    id: "typescript",
    name: "TypeScript",
    categoryId: "frontend",
    tier: 3,
    summary:
      "Static typing for React and Angular components, data models, and safe client state.",
    focus: "Type-safe full-stack UI development.",
    evidenceKind: "documented",
    relatedIds: ["javascript", "react", "tailwind"],
    linkedProjects: ["booktrail", "occacia", "ticketcorner", "portfolio"],
    linkedExperience: [],
  },
  {
    id: "tailwind",
    name: "Tailwind CSS",
    categoryId: "frontend",
    tier: 3,
    summary:
      "Utility-first styling paired with CSS variables for consistent UI theming.",
    focus: "Rapid, maintainable UI composition across React and Next.js apps.",
    evidenceKind: "documented",
    relatedIds: ["css", "typescript", "react"],
    linkedProjects: ["booktrail", "occacia", "portfolio"],
    linkedExperience: [],
  },
  {
    id: "react",
    name: "React",
    categoryId: "frontend",
    tier: 4,
    summary:
      "Component-based UI architecture across Vite and Next.js App Router applications.",
    focus: "Interactive frontend layer for full-stack exploration.",
    evidenceKind: "documented",
    relatedIds: ["typescript", "tailwind", "javascript"],
    linkedProjects: ["booktrail", "occacia", "portfolio"],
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
    linkedProjects: [
      "occacia",
      "ticketcorner",
      "booktrail",
      "community-care",
      "plane-booking",
      "portfolio",
    ],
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
    linkedProjects: ["occacia"],
    linkedExperience: [],
  },
  {
    id: "maven",
    name: "Maven",
    categoryId: "devops",
    tier: 1,
    summary:
      "Build lifecycle, dependency management, and test execution for Java projects.",
    focus: "Standardizing builds and dependencies in Java and Spring Boot services.",
    evidenceKind: "documented",
    relatedIds: ["java", "spring-boot", "gitlab-ci"],
    linkedProjects: ["ticketcorner"],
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
      "Containerizing services, databases, and reverse proxies for reproducible deployments.",
    focus: "Multi-container application orchestration via Docker Compose.",
    evidenceKind: "documented",
    relatedIds: ["linux", "microservices", "gitlab-ci", "mariadb"],
    linkedProjects: ["occacia"],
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

  // AI & Machine Learning
  {
    id: "python",
    name: "Python",
    categoryId: "ai-ml",
    tier: 0,
    summary:
      "Used across both FastAPI backend engineering and Applied AI reinforcement learning experimentation.",
    focus: "Shared foundation bridging Occacia backend services and ML notebooks.",
    evidenceKind: "documented",
    relatedIds: [
      "jupyter",
      "reinforcement-learning",
      "git",
      "docker",
      "rest-apis",
    ],
    linkedProjects: [
      "adaptive-traffic-signal",
      "occacia",
      "py-progress-tracker",
    ],
    linkedExperience: [],
  },
  {
    id: "jupyter",
    name: "Jupyter Notebook",
    categoryId: "ai-ml",
    tier: 1,
    summary:
      "Interactive notebook environment for Applied AI research, model iteration, and simulation experiments.",
    focus: "Prototyping adaptive traffic signal control models and comparative evaluations.",
    evidenceKind: "documented",
    relatedIds: ["python", "reinforcement-learning"],
    linkedProjects: ["adaptive-traffic-signal"],
    linkedExperience: [],
  },
  {
    id: "reinforcement-learning",
    name: "Reinforcement Learning",
    categoryId: "ai-ml",
    tier: 2,
    summary:
      "Reward-based learning explored to transition fixed-time traffic controllers toward adaptive signal control.",
    focus: "Applied AI coursework studying single-intersection congestion reduction.",
    evidenceKind: "documented",
    relatedIds: ["python", "jupyter"],
    linkedProjects: ["adaptive-traffic-signal"],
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
      "Undergraduate studies in Software Engineering covering object-oriented programming, client-side engineering, web development, and software development group projects.",
    highlights: [
      "Occacia — University Software Development Group Project (SDGP)",
      "TicketCorner — University Object-Oriented Programming module system",
      "BookTrail — Advanced Client-Side Development web app",
      "Adaptive Traffic Signal Control — Reinforcement learning Applied AI coursework",
      "Plane Booking System — Java OOP seat and ticket management project",
      "Life Below Water — University Web Development module group project",
      "PyProgressTracker — Python student progression tracker",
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
    id: "occacia",
    name: "Occacia",
    scope: "Academic",
    purpose: "University SDGP — AI-Powered Occasion Planning Marketplace",
    description:
      "Software Development Group Project (Group Y3-12) marketplace where I engineered the backend services without AI tools.",
    technologies: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Redis",
      "SQLAlchemy",
      "Alembic",
      "Docker",
      "Next.js",
      "TypeScript",
    ],
    highlights: [
      "Backend built without AI tools using FastAPI, SQLAlchemy, Alembic migrations, and PostgreSQL.",
      "Docker Compose stack with Redis caching, PyJWT/Argon2 auth, Google Calendar OAuth, and Nginx.",
    ],
    githubUrl: "https://github.com/dilruk25/occacia-monorepo",
  },
  {
    id: "ticketcorner",
    name: "TicketCorner",
    scope: "Academic",
    purpose: "University OOP module & multi-platform booking system",
    description:
      "A movie ticket booking system originally built for the university Object-Oriented Programming module without agentic tools, spanning a concurrent Java CLI simulation and expanded Spring Boot, Angular, and Kotlin clients.",
    technologies: [
      "Java",
      "Spring Boot",
      "MySQL",
      "Angular",
      "TypeScript",
      "Kotlin",
      "Maven",
    ],
    highlights: [
      "cli-java: Multi-threaded producer-consumer TicketPool simulation written without agentic tools.",
      "backend-springboot: Spring Boot REST API with JPA/Hibernate, validation, and MySQL/H2 persistence.",
      "frontend-angular & app-kotlin: Angular TypeScript web app and Jetpack Compose Android client.",
    ],
  },
  {
    id: "booktrail",
    name: "BookTrail",
    scope: "Academic",
    purpose: "Library Book Lending Management Application (5COSC026W)",
    description:
      "Modern client-side web application developed for the Advanced Client-Side Development module at the University of Westminster.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Vite"],
    highlights: [
      "Component-driven library lending interface built with React 19, TypeScript, Tailwind CSS v4, and Vite.",
    ],
    githubUrl: "https://github.com/dilruk25/book-trail",
  },
  {
    id: "community-care",
    name: "CommunityCare",
    scope: "Personal",
    purpose: "Neighbourly assistance mobile hub (built in 1 day)",
    description:
      "Cross-platform mobile application written in Flutter—built in a single day self-paced without prior Flutter knowledge or agentic tools.",
    technologies: ["Flutter", "Dart", "Material Design"],
    highlights: [
      "Self-taught and shipped in 1 day without agentic tools.",
    ],
    githubUrl: "https://github.com/dilruk25/community-care",
  },
  {
    id: "plane-booking",
    name: "Plane Booking System",
    scope: "Academic",
    purpose: "Java OOP flight seat & ticket management system",
    description:
      "Object-oriented console seat reservation and ticket management system built in Java without AI tools.",
    technologies: ["Java"],
    highlights: [
      "Structured around PlaneManagement, Person, and Ticket domain classes without AI tools.",
    ],
    githubUrl: "https://github.com/dilruk25/plane-booking-system",
  },
  {
    id: "life-below-water",
    name: "Life Below Water",
    scope: "Academic",
    purpose: "University Web Development module group project",
    description:
      "Collaborative web development group project built for the university Web Development module without AI tools.",
    technologies: ["HTML", "CSS", "JavaScript"],
    highlights: [
      "Built collaboratively for the university Web Development module without AI tools.",
    ],
  },
  {
    id: "adaptive-traffic-signal",
    name: "Adaptive Traffic Signal Control",
    scope: "Academic",
    purpose: "Applied AI reinforcement learning coursework (in progress)",
    description:
      "Ongoing Jupyter Notebook research and implementation project exploring reinforcement learning to upgrade fixed-time single-intersection traffic controllers.",
    technologies: ["Python", "Jupyter Notebook", "Reinforcement Learning"],
    highlights: [
      "Investigating reward-based adaptive signal timing to reduce intersection congestion.",
    ],
  },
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
