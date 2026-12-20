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
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const SCOPE_OPTIONS: Array<"All" | ProjectScope> = [
  "All",
  "Personal",
  "Academic",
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
    "occacia"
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
      className="border-t border-border/60 py-12 md:py-24"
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
              Personal and academic repositories from GitHub.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter projects by scope"
            className="flex flex-wrap gap-1.5"
          >
            {SCOPE_OPTIONS.map((scope) => (
              <Button
                key={scope}
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setScopeFilter(scope)}
                className={cn(
                  "h-auto rounded-full px-3 py-1 font-mono text-xs",
                  scopeFilter === scope
                    ? "border-ctp-teal bg-ctp-teal/15 text-ctp-teal hover:bg-ctp-teal/15 hover:text-ctp-teal dark:border-ctp-teal dark:bg-ctp-teal/15 dark:hover:bg-ctp-teal/15"
                    : "border-border bg-ctp-mantle text-ctp-subtext1 hover:bg-ctp-mantle hover:text-ctp-text dark:border-border dark:bg-ctp-mantle dark:hover:bg-ctp-mantle"
                )}
              >
                {scope}
              </Button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {visibleProjects.map((project, index) => {
            const expanded = expandedId === project.id;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: index * 0.04 }}
                className="flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-border bg-ctp-mantle/90 p-4 transition-colors hover:border-ctp-surface2 sm:p-6"
              >
                <div className="min-w-0">
                  <div className="mb-5 flex min-w-0 items-center justify-between gap-2 rounded-xl border border-border/70 bg-ctp-crust/80 px-3 py-2.5 font-mono text-xs sm:px-4 sm:py-3">
                    <span className="min-w-0 truncate text-ctp-subtext0">
                      ~/projects/{project.id}
                    </span>
                    <span
                      className={cn(
                        "shrink-0 rounded-full border px-2.5 py-0.5 text-[11px]",
                        SCOPE_BADGE[project.scope]
                      )}
                    >
                      {project.scope}
                    </span>
                  </div>

                  <h3 className="text-xl font-semibold break-words text-ctp-text">
                    {project.name}
                  </h3>
                  <p className="mt-1 font-mono text-xs break-words text-ctp-teal">
                    {project.purpose}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed break-words text-ctp-subtext1">
                    {project.description}
                  </p>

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
                    <div className="mt-5 border-t border-border/70 pt-4 text-sm">
                      <h4 className="font-mono text-xs font-semibold text-ctp-subtext0 uppercase">
                        Highlights
                      </h4>
                      <ul className="mt-1.5 space-y-1 text-ctp-subtext1">
                        {project.highlights.map((item) => (
                          <li key={item} className="flex min-w-0 gap-2">
                            <span className="shrink-0 text-ctp-teal" aria-hidden="true">
                              /
                            </span>
                            <span className="min-w-0 break-words">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-4">
                  <Button
                    type="button"
                    variant="ghost"
                    size="xs"
                    onClick={() =>
                      setExpandedId(expanded ? null : project.id)
                    }
                    aria-expanded={expanded}
                    className="h-auto px-0 font-mono text-xs text-ctp-subtext1 hover:bg-transparent hover:text-ctp-text dark:hover:bg-transparent"
                  >
                    <span>{expanded ? "Hide highlights" : "Highlights"}</span>
                    {expanded ? (
                      <ChevronUp className="size-3.5" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="size-3.5" aria-hidden="true" />
                    )}
                  </Button>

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
