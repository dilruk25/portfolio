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
    note: "Electronic rhythms and melodic energy keep long coding sessions focused, balanced like music and logic.",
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
      "Writing Java and Spring Boot services with clear API contracts, clean domain models, and modular boundaries.",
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
      "Storing structured data in MySQL and MariaDB, and pairing it with Redis when reads need to stay fast.",
    progressionPath: ["MySQL", "MariaDB", "Redis"],
  },
  {
    id: "messaging",
    label: "Messaging & Distributed Systems",
    shortLabel: "Messaging",
    accentVar: "var(--ctp-peach)",
    description:
      "Moving background work and cross-service updates onto asynchronous queues and event streams with RabbitMQ and Apache Kafka.",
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
      "Building clean, responsive interfaces with HTML, CSS, Tailwind CSS, JavaScript, TypeScript, and React.",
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
      "The tools I rely on every day: Git, Linux, Docker, GitLab CI/CD, Maven, Postman, and DataGrip.",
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
      "Exploring reinforcement learning in Python and Jupyter Notebook, alongside using Python for FastAPI backend services.",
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
      "My main backend language, from university OOP projects and concurrency exercises to Spring Boot services.",
    focus: "Everyday backend language behind my Spring Boot APIs and OOP builds.",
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
      "Designing clean HTTP endpoints, validation rules, and predictable JSON responses.",
    focus: "How backend services talk to web and mobile clients cleanly.",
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
      "My go-to Java framework for building REST APIs, wiring dependencies, and shipping backend services.",
    focus: "Core framework in my professional and backend project work.",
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
      "Organizing backend code around domain rules and boundaries instead of just mirroring database tables.",
    focus: "Helps keep growing services clear and separated by business responsibility.",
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
      "Splitting larger systems into focused services that deploy independently and communicate over APIs or events.",
    focus: "Scalable service design paired with Spring Boot and Docker.",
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
      "Designing relational tables, indexes, and SQL queries for transactional backend data.",
    focus: "Relational database I pair with Spring Boot and JPA.",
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
      "Open-source MySQL-compatible database used for structured relational storage.",
    focus: "Works alongside MySQL and DataGrip in relational backend setups.",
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
      "Fast in-memory store for caching frequent lookups and holding short-lived state.",
    focus: "Takes read pressure off the primary database in containerized stacks.",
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
      "Message broker for background queues, routing exchanges, and reliable async jobs.",
    focus: "Keeps heavy tasks off the main request-response path.",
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
      "Distributed event log for streaming high-volume updates across services.",
    focus: "Passes domain events reliably between decoupled services.",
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
      "Letting services publish and react to events asynchronously instead of chaining synchronous calls.",
    focus: "Ties DDD service boundaries together with Kafka and RabbitMQ.",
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
      "Clean, semantic markup and accessible document structure across web projects.",
    focus: "Where every web interface starts.",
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
      "Layouts, custom CSS variables, and lightweight animations without heavy libraries.",
    focus: "Drives theme tokens and responsive styling.",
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
      "Client-side scripting for interactive pages, university web modules, and 2D browser games.",
    focus: "Interactive browser logic and the stepping stone to TypeScript.",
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
      "Static types for React and Angular components, API payloads, and UI state.",
    focus: "Catches contract mismatches early across frontend projects.",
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
      "Fast utility styling paired with CSS variables for consistent light and dark themes.",
    focus: "How I style React and Next.js interfaces quickly without messy stylesheets.",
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
      "Building interactive component UIs in Vite and Next.js App Router.",
    focus: "Main frontend library I reach for on full-stack projects.",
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
      "Branching, clean commits, and collaboration across personal and group repos.",
    focus: "Everyday version control across all my projects.",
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
      "Comfortable in the terminal for local tooling, logs, and container environments.",
    focus: "Everyday dev environment and production container target.",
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
      "Dependency management, builds, and test runs for Java and Spring Boot projects.",
    focus: "Keeps Java multi-module builds predictable.",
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
      "Testing API endpoints, inspecting payloads, and debugging auth headers.",
    focus: "Quick sanity checks while building backend routes.",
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
      "Browsing schemas, writing queries, and checking live database state.",
    focus: "My main SQL client when working with MySQL and MariaDB.",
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
      "Packing apps, databases, and caches into containers that run the same anywhere.",
    focus: "Used Docker Compose to wire Postgres, Redis, backend, frontend, and Nginx together.",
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
      "Automated test, build, and deployment pipelines on every push.",
    focus: "Keeps builds verified before changes land.",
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
      "Used for both FastAPI backend APIs and Applied AI reinforcement learning coursework.",
    focus: "Bridges my Occacia backend work and my ML notebooks.",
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
      "Interactive notebook environment for Applied AI research, notes, and model experiments.",
    focus: "Where I prototype and test adaptive traffic signal control ideas.",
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
      "Exploring reward-based learning to replace static traffic light timers with adaptive control.",
    focus: "Focus of my current Applied AI coursework on intersection congestion.",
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
      "Working on backend services in Java and Spring Boot.",
    responsibilities: [
      "Building and maintaining Java and Spring Boot backend services.",
      "Working on API design, reliability, and day-to-day backend engineering tasks.",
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
      "Studying Software Engineering with coursework across OOP, web development, client-side engineering, and group software projects.",
    highlights: [
      "Occacia: University Software Development Group Project (SDGP)",
      "TicketCorner: University Object-Oriented Programming module system",
      "BookTrail: Advanced Client-Side Development web app",
      "Adaptive Traffic Signal Control: Reinforcement learning Applied AI coursework",
      "Plane Booking System: Java OOP seat and ticket management project",
      "Life Below Water: University Web Development module group project",
      "PyProgressTracker: Python student progression tracker",
    ],
  },
  {
    id: "mahinda-college",
    institution: "Mahinda College",
    affiliation: "Galle, Sri Lanka",
    programme: "Primary & Secondary Education",
    description:
      "Completed primary and secondary schooling in Galle before starting my Software Engineering degree.",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "occacia",
    name: "Occacia",
    scope: "Academic",
    purpose: "University SDGP: AI-Powered Occasion Planning Marketplace",
    description:
      "Built the backend without AI tools for our Y3-12 group marketplace project.",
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
      "Wrote the backend without AI tools using FastAPI, SQLAlchemy, Alembic migrations, and PostgreSQL.",
      "Wired up Docker Compose with Redis caching, PyJWT/Argon2 auth, Google Calendar OAuth, and Nginx.",
    ],
    githubUrl: "https://github.com/dilruk25/occacia-monorepo",
  },
  {
    id: "ticketcorner",
    name: "TicketCorner",
    scope: "Academic",
    purpose: "University OOP module & multi-platform booking system",
    description:
      "A movie ticket booking system first built for the university Object-Oriented Programming module without agentic tools, starting as a concurrent Java CLI simulation and expanded with Spring Boot, Angular, and Kotlin clients.",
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
      "backend-springboot: Spring Boot REST API with JPA/Hibernate, validation, and MySQL/H2 storage.",
      "frontend-angular & app-kotlin: Angular TypeScript web app and Jetpack Compose Android client.",
    ],
  },
  {
    id: "booktrail",
    name: "BookTrail",
    scope: "Academic",
    purpose: "Library Book Lending Management Application (5COSC026W)",
    description:
      "Client-side web app built for the Advanced Client-Side Development module at the University of Westminster.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Vite"],
    highlights: [
      "Built a library book lending interface with React 19, TypeScript, Tailwind CSS v4, and Vite.",
    ],
    githubUrl: "https://github.com/dilruk25/book-trail",
  },
  {
    id: "community-care",
    name: "CommunityCare",
    scope: "Personal",
    purpose: "Neighbourly assistance mobile hub (built in 1 day)",
    description:
      "Cross-platform Flutter app built in a single day, self-taught without prior Flutter experience or agentic tools.",
    technologies: ["Flutter", "Dart", "Material Design"],
    highlights: [
      "Learned the basics and shipped the app in one day without agentic tools.",
    ],
    githubUrl: "https://github.com/dilruk25/community-care",
  },
  {
    id: "plane-booking",
    name: "Plane Booking System",
    scope: "Academic",
    purpose: "Java OOP flight seat & ticket management system",
    description:
      "Console seat reservation and ticket management system built in Java without AI tools.",
    technologies: ["Java"],
    highlights: [
      "Modeled around PlaneManagement, Person, and Ticket classes without AI tools.",
    ],
    githubUrl: "https://github.com/dilruk25/plane-booking-system",
  },
  {
    id: "life-below-water",
    name: "Life Below Water",
    scope: "Academic",
    purpose: "University Web Development module group project",
    description:
      "Group web project built for the university Web Development module without AI tools.",
    technologies: ["HTML", "CSS", "JavaScript"],
    highlights: [
      "Built together with my university group for the Web Development module without AI tools.",
    ],
  },
  {
    id: "adaptive-traffic-signal",
    name: "Adaptive Traffic Signal Control",
    scope: "Academic",
    purpose: "Applied AI reinforcement learning coursework (in progress)",
    description:
      "Ongoing Jupyter Notebook project using reinforcement learning to upgrade fixed-time single-intersection traffic lights.",
    technologies: ["Python", "Jupyter Notebook", "Reinforcement Learning"],
    highlights: [
      "Exploring reward-based adaptive signal timing to cut down intersection congestion.",
    ],
  },
  {
    id: "portfolio",
    name: "Developer Workspace Portfolio",
    scope: "Personal",
    purpose: "Interactive rainy-night workspace portfolio",
    description:
      "My personal site built with Next.js App Router, TypeScript, Tailwind CSS, Motion, and Catppuccin Mocha/Latte themes.",
    technologies: [
      "Next.js",
      "TypeScript",
      "React",
      "Tailwind CSS",
      "Motion",
    ],
    highlights: [
      "Click the monitor in the hero to open a simulated command terminal.",
      "Interactive skill tree and dual Catppuccin Mocha/Latte themes.",
    ],
    githubUrl: "https://github.com/dilruk25/portfolio",
  },
  {
    id: "flame-jumper",
    name: "Flame Jumper: Red Cap Rescue",
    scope: "Academic",
    purpose: "2D browser game",
    description:
      "A 2D browser game built with JavaScript, HTML, and CSS.",
    technologies: ["JavaScript", "HTML", "CSS"],
    highlights: ["Runs right in the browser using plain JavaScript."],
    githubUrl: "https://github.com/dilruk25/Flame-Jumper-Red-Cap-Rescue",
  },
  {
    id: "py-progress-tracker",
    name: "PyProgressTracker",
    scope: "Academic",
    purpose: "Graphical student progression tracker",
    description:
      "Python script that calculates and plots student module progression outcomes.",
    technologies: ["Python", "Git"],
    highlights: ["Plots student progression results graphically."],
    githubUrl: "https://github.com/dilruk25/PyProgressTracker",
  },
  {
    id: "expense-tracker",
    name: "Expense Tracker",
    scope: "Personal",
    purpose: "Web-based personal expense utility",
    description:
      "Lightweight browser tool for logging and keeping track of daily expenses.",
    technologies: ["HTML", "CSS", "JavaScript"],
    highlights: ["Runs purely as static HTML, CSS, and JavaScript."],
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
