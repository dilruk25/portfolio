"use client";

import Link from "next/link";
import type { SkillCategoryId } from "@/lib/portfolio-data";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface SkillTimelineProps {
  skill: {
    id: string;
    name: string;
    categoryId: SkillCategoryId;
    summary: string;
    focus: string;
    evidenceKind: "documented" | "inferred";
    relatedIds: string[];
    linkedProjects: string[];
    linkedExperience: string[];
  };
  onSelectSkill: (skillId: string) => void;
}

import { GitCommitHorizontal, Layers3, Link2 } from "lucide-react";
import {
  EXPERIENCE,
  PROJECTS,
  SKILL_CATEGORIES,
  SKILLS,
} from "@/lib/portfolio-data";

export default function SkillTimeline({
  skill,
  onSelectSkill,
}: SkillTimelineProps) {
  const category = SKILL_CATEGORIES.find((c) => c.id === skill.categoryId);
  const relatedSkills = SKILLS.filter((item) =>
    skill.relatedIds.includes(item.id)
  );
  const linkedProjects = PROJECTS.filter((project) =>
    skill.linkedProjects.includes(project.id)
  );
  const linkedExperiences = EXPERIENCE.filter((exp) =>
    skill.linkedExperience.includes(exp.id)
  );

  return (
    <aside
      aria-label="Selected technology details"
      className="flex flex-col gap-4 rounded-2xl border border-border bg-ctp-mantle/90 p-4 shadow-sm sm:gap-5 sm:p-5"
    >
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border/80 pb-4">
        <div>
          <p className="font-mono text-xs text-ctp-subtext0">
            {category?.label}
          </p>
          <h3 className="mt-0.5 text-xl font-semibold text-ctp-text">
            {skill.name}
          </h3>
        </div>
        <span
          className={cn(
            "inline-flex items-center gap-1 rounded-full border px-2.5 py-1 font-mono text-[11px]",
            skill.evidenceKind === "documented"
              ? "border-ctp-teal/40 bg-ctp-teal/10 text-ctp-teal"
              : "border-ctp-mauve/35 bg-ctp-mauve/10 text-ctp-mauve"
          )}
        >
          <Layers3 className="size-3" aria-hidden="true" />
          {skill.evidenceKind === "documented"
            ? "Verified Stack"
            : "Core Architecture"}
        </span>
      </div>

      <p className="text-sm leading-relaxed text-ctp-subtext1">{skill.summary}</p>

      <div className="rounded-xl border border-border/70 bg-ctp-base/75 p-3.5">
        <p className="font-mono text-[11px] text-ctp-teal uppercase">
          Engineering Role
        </p>
        <p className="mt-1 text-sm leading-relaxed text-ctp-subtext1">
          {skill.focus}
        </p>
      </div>

      {relatedSkills.length > 0 && (
        <div className="space-y-2 border-t border-border/70 pt-4">
          <h4 className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-ctp-subtext0 uppercase">
            <GitCommitHorizontal className="size-3.5" aria-hidden="true" />
            Connected Technologies
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {relatedSkills.map((rel) => (
              <Button
                key={rel.id}
                type="button"
                variant="outline"
                size="xs"
                onClick={() => onSelectSkill(rel.id)}
                className="h-auto rounded-lg border-border bg-ctp-base px-2.5 py-1 font-mono text-xs text-ctp-subtext1 hover:border-ctp-teal/70 hover:bg-ctp-base hover:text-ctp-teal dark:border-border dark:bg-ctp-base dark:hover:bg-ctp-base"
              >
                {rel.name}
              </Button>
            ))}
          </div>
        </div>
      )}

      {(linkedExperiences.length > 0 || linkedProjects.length > 0) && (
        <div className="space-y-2 border-t border-border/70 pt-4">
          <h4 className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-ctp-subtext0 uppercase">
            <Link2 className="size-3.5" aria-hidden="true" />
            Applied In
          </h4>
          <div className="flex flex-wrap gap-2 text-xs">
            {linkedExperiences.map((exp) => (
              <Link
                key={exp.id}
                href="/#experience"
                className="rounded-md border border-ctp-mauve/30 bg-ctp-mauve/10 px-2.5 py-1 text-ctp-mauve hover:bg-ctp-mauve/20"
              >
                {exp.company}
              </Link>
            ))}
            {linkedProjects.map((proj) => (
              <Link
                key={proj.id}
                href="/#projects"
                className="rounded-md border border-ctp-teal/30 bg-ctp-teal/10 px-2.5 py-1 text-ctp-teal hover:bg-ctp-teal/20"
              >
                {proj.name}
              </Link>
            ))}
          </div>
        </div>
      )}

      {category && (
        <div className="rounded-xl border border-border/70 bg-ctp-base/70 p-3">
          <p className="font-mono text-[11px] text-ctp-subtext0">
            Progression path:
          </p>
          <p className="mt-1 font-mono text-xs break-words text-ctp-text">
            {category.progressionPath.join(" → ")}
          </p>
        </div>
      )}
    </aside>
  );
}
