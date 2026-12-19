import {
  CONTACT_LINKS,
  EDUCATION,
  EXPERIENCE,
  IDENTITY,
  PROJECTS,
  SKILL_CATEGORIES,
  SKILLS,
} from "../../lib/portfolio-data";

export const ALLOWED_COMMANDS = [
  "help",
  "whoami",
  "skills",
  "experience",
  "education",
  "projects",
  "music",
  "secret",
  "clear",
  "exit",
] as const;

export type AllowedCommand = (typeof ALLOWED_COMMANDS)[number];

export interface TerminalLine {
  text: string;
  tone?: "default" | "accent" | "muted" | "success" | "warn";
  href?: string;
}

export type TerminalResult =
  | { kind: "output"; command: AllowedCommand; lines: TerminalLine[] }
  | { kind: "clear" }
  | { kind: "exit" }
  | { kind: "error"; command: string; lines: TerminalLine[] };

const COMMAND_SET = new Set<string>(ALLOWED_COMMANDS);

const COMMAND_HELP: Record<AllowedCommand, string> = {
  help: "List supported terminal commands",
  whoami: "Introduce Dilruk Jayasinghe and engineering focus",
  skills: "Display technical skill categories",
  experience: "Reveal professional engineering experience",
  education: "Show academic background at IIT",
  projects: "List featured projects with repository links",
  music: "Reveal electronic music influences",
  secret: "Open a hidden rainy-night workspace note",
  clear: "Clear terminal history",
  exit: "Close monitor terminal and return to portfolio",
};

export function getMatchingCommands(rawPrefix: string): AllowedCommand[] {
  const normalized = rawPrefix.trim().toLowerCase();
  if (!normalized) return [...ALLOWED_COMMANDS];
  return ALLOWED_COMMANDS.filter((cmd) => cmd.startsWith(normalized));
}

export function executeTerminalCommand(rawInput: string): TerminalResult {
  const trimmed = rawInput.trim();
  if (!trimmed) {
    return {
      kind: "output",
      command: "help",
      lines: [{ text: 'Type "help" to list supported commands.', tone: "muted" }],
    };
  }

  const token = trimmed.split(/\s+/)[0]?.toLowerCase() ?? "";
  if (!COMMAND_SET.has(token)) {
    const safeToken = token.replace(/[^\w-]/g, "").slice(0, 24) || "input";
    return {
      kind: "error",
      command: safeToken,
      lines: [
        {
          text: `command not found: ${safeToken}. Safe allowlist only.`,
          tone: "warn",
        },
        { text: 'Type "help" to view available commands.', tone: "muted" },
      ],
    };
  }

  const cmd = token as AllowedCommand;

  switch (cmd) {
    case "clear":
      return { kind: "clear" };
    case "exit":
      return { kind: "exit" };
    case "help":
      return {
        kind: "output",
        command: cmd,
        lines: [
          { text: "Supported workspace commands:", tone: "accent" },
          ...ALLOWED_COMMANDS.map((name) => ({
            text: `  ${name.padEnd(12, " ")} ${COMMAND_HELP[name]}`,
          })),
        ],
      };
    case "whoami":
      return {
        kind: "output",
        command: cmd,
        lines: [
          { text: IDENTITY.name, tone: "accent" },
          { text: IDENTITY.tagline, tone: "success" },
          { text: IDENTITY.intro },
          {
            text: `GitHub: ${CONTACT_LINKS[0].href}`,
            href: CONTACT_LINKS[0].href,
            tone: "muted",
          },
        ],
      };
    case "skills":
      return {
        kind: "output",
        command: cmd,
        lines: [
          { text: "Technical Skill Categories:", tone: "accent" },
          ...SKILL_CATEGORIES.map((category) => {
            const names = SKILLS.filter((s) => s.categoryId === category.id)
              .map((s) => s.name)
              .join(", ");
            return { text: `  [${category.shortLabel}] ${names}` };
          }),
        ],
      };
    case "experience":
      return {
        kind: "output",
        command: cmd,
        lines: EXPERIENCE.flatMap((exp) => [
          { text: `${exp.company} — ${exp.title}`, tone: "accent" as const },
          { text: `Period: ${exp.period}`, tone: "muted" as const },
          ...exp.responsibilities.map((item) => ({ text: `  • ${item}` })),
        ]),
      };
    case "education":
      return {
        kind: "output",
        command: cmd,
        lines: EDUCATION.flatMap((edu) => [
          { text: edu.institution, tone: "accent" as const },
          ...(edu.affiliation ? [{ text: edu.affiliation, tone: "muted" as const }] : []),
          { text: edu.programme },
          { text: `Status: ${edu.period}`, tone: "muted" as const },
        ]),
      };
    case "projects":
      return {
        kind: "output",
        command: cmd,
        lines: [
          { text: "Featured & Candidate Projects:", tone: "accent" },
          ...PROJECTS.map((project) => ({
            text: `  • ${project.name} [${project.scope}] — ${project.purpose}`,
            href: project.githubUrl,
          })),
        ],
      };
    case "music":
      return {
        kind: "output",
        command: cmd,
        lines: [
          {
            text: `Now vibing to: ${IDENTITY.music.genres.join(" / ")}`,
            tone: "accent",
          },
          { text: IDENTITY.music.note },
        ],
      };
    case "secret":
      return {
        kind: "output",
        command: cmd,
        lines: IDENTITY.secretMessage.map((line, idx) => ({
          text: line,
          tone: idx === 0 ? "success" : "default",
        })),
      };
  }
}
