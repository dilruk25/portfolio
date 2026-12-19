"use client";

import * as React from "react";
import { motion } from "motion/react";
import {
  ChevronDown,
  ChevronUp,
  ExternalLink,
  FolderGit2,
  GitBranch,
} from "lucide-react";
import { PROJECTS, type ProjectScope } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";

const SCOPE_OPTIONS: Array<"All" | ProjectScope> = [
  "All",
  "Personal",
  "Academic",
  "Professional",
];

const SCOPE_BADGE: Record<ProjectScope, string> = {
  Personal: "border-ctp-mauve/40 bg-ctp-mauve/10 text-ctp-mauve",
  Academic: "border-ctp-teal/40 bg-ctp-teal/10 text-ctp-teal",
  Professional: "border-ctp-blue/40 bg-ctp-blue/10 text-ctp-blue",
};

export default function ProjectShowcase() {
  const [scopeFilter, setScopeFilter] = React.useState<"All" | ProjectScope>(
    "All"
  );
  const [expandedId, setExpandedId] = React.useState<string | null>(
    "portfolio"
  );

  const visibleProjects = React.useMemo(
    () =>
      scopeFilter === "All"
        ? PROJECTS
        : PROJECTS.filter((p) => p.scope === scopeFilter),
    [scopeFilter]
  );

  return (
    <section
      id="projects"
      className="border-b border-border/70 py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl space-y-3">
            <p className="inline-flex items-center gap-2 font-mono text-xs text-ctp-mauve uppercase">
              <FolderGit2 className="size-3.5" aria-hidden="true" />
              Featured Projects
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-ctp-text sm:text-3xl">
              Selected Builds &amp; Repositories
            </h2>
            <p className="text-sm leading-relaxed text-ctp-subtext1 sm:text-base">
              Personal builds, academic coursework, and BookTrail (candidate
              showcase slot awaiting repository verification).
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter projects by scope"
            className="flex flex-wrap gap-1.5"
          >
            {SCOPE_OPTIONS.map((scope) => (
              <button
                key={scope}
                type="button"
                onClick={() => setScopeFilter(scope)}
                className={cn(
                  "rounded-full border px-3 py-1 font-mono text-xs transition-colors",
                  scopeFilter === scope
                    ? "border-ctp-teal bg-ctp-teal/15 text-ctp-teal"
                    : "border-border bg-ctp-mantle text-ctp-subtext1 hover:text-ctp-text"
                )}
              >
                {scope}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {visibleProjects.map((project, index) => {
            const expanded = expandedId === project.id;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: index * 0.04 }}
                className="flex flex-col justify-between rounded-2xl border border-border bg-ctp-mantle p-6 transition-colors hover:border-ctp-surface2"
              >
                <div>
                  {/* Preview Header Strip */}
                  <div className="mb-5 flex items-center justify-between rounded-xl border border-border/70 bg-ctp-crust/80 px-4 py-3 font-mono text-xs">
                    <span className="truncate text-ctp-subtext0">
                      ~/projects/{project.id}
                    </span>
                    <span
                      className={cn(
                        "rounded-full border px-2.5 py-0.5 text-[11px]",
                        SCOPE_BADGE[project.scope]
                      )}
                    >
                      {project.scope}
                    </span>
                  </div>

                  <h3 className="text-xl font-semibold text-ctp-text">
                    {project.name}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-ctp-teal">
                    {project.purpose}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-ctp-subtext1">
                    {project.description}
                  </p>

                  {project.verificationNote && (
                    <p className="mt-3 rounded-lg border border-ctp-peach/35 bg-ctp-peach/10 px-3 py-2 font-mono text-xs text-ctp-peach">
                      {project.verificationNote}
                    </p>
                  )}

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-border bg-ctp-base px-2.5 py-1 font-mono text-xs text-ctp-subtext1"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {expanded && (
                    <div className="mt-5 space-y-4 border-t border-border/70 pt-4 text-sm">
                      <div>
                        <h4 className="font-mono text-xs font-semibold text-ctp-subtext0 uppercase">
                          Important Features
                        </h4>
                        <ul className="mt-1.5 space-y-1 text-ctp-subtext1">
                          {project.features.map((feat) => (
                            <li key={feat} className="flex gap-2">
                              <span className="text-ctp-teal" aria-hidden="true">
                                /
                              </span>
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-mono text-xs font-semibold text-ctp-subtext0 uppercase">
                          Engineering Decisions
                        </h4>
                        <ul className="mt-1.5 space-y-1 text-ctp-subtext1">
                          {project.engineeringDecisions.map((decision) => (
                            <li key={decision} className="flex gap-2">
                              <span className="text-ctp-mauve" aria-hidden="true">
                                /
                              </span>
                              <span>{decision}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-4">
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedId(expanded ? null : project.id)
                    }
                    aria-expanded={expanded}
                    className="inline-flex items-center gap-1 font-mono text-xs text-ctp-subtext1 transition-colors hover:text-ctp-text"
                  >
                    <span>{expanded ? "Hide details" : "Engineering notes"}</span>
                    {expanded ? (
                      <ChevronUp className="size-3.5" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="size-3.5" aria-hidden="true" />
                    )}
                  </button>

                  <div className="flex items-center gap-3">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-1.5 font-mono text-xs text-ctp-mauve hover:text-ctp-teal"
                      >
                        <GitBranch className="size-3.5" aria-hidden="true" />
                        <span>GitHub</span>
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-1.5 font-mono text-xs text-ctp-teal hover:underline"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="size-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
