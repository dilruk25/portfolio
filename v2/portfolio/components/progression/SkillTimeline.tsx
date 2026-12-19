"use client";

import { GitCommitHorizontal, Link2, Sparkles } from "lucide-react";
import {
  EXPERIENCE,
  PROJECTS,
  SKILL_CATEGORIES,
  SKILLS,
  type SkillNodeData,
} from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";

interface SkillTimelineProps {
  skill: SkillNodeData;
  onSelectSkill: (skillId: string) => void;
}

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

  const milestones = [
    { label: "First documented appearance", value: skill.timeline.firstAppearance },
    { label: "Initial context", value: skill.timeline.context },
    { label: "Subsequent applications", value: skill.timeline.subsequentUses },
    { label: "Most recent evidence", value: skill.timeline.mostRecent },
  ];

  return (
    <aside
      aria-label="Selected skill evidence and progression"
      className="flex flex-col gap-5 rounded-2xl border border-border bg-ctp-mantle/95 p-5 shadow-sm"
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
          <Sparkles className="size-3" aria-hidden="true" />
          {skill.evidenceKind === "documented"
            ? "Documented Evidence"
            : "Inferred Progression"}
        </span>
      </div>

      <p className="text-sm leading-relaxed text-ctp-subtext1">{skill.summary}</p>

      {/* Undated Milestone Progression */}
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h4 className="font-mono text-xs font-semibold tracking-wider text-ctp-subtext0 uppercase">
            Evidence Milestone Trail
          </h4>
          <span className="font-mono text-[11px] text-ctp-overlay1">
            undated evidence view
          </span>
        </div>

        <ol className="relative space-y-3 border-l border-ctp-surface1 pl-4">
          {milestones.map((step) => (
            <li key={step.label} className="relative">
              <span
                className="absolute -left-[21px] top-1.5 size-2.5 rounded-full border-2 border-ctp-mantle bg-ctp-teal"
                aria-hidden="true"
              />
              <p className="font-mono text-[11px] text-ctp-teal">{step.label}</p>
              <p className="text-xs leading-relaxed text-ctp-subtext1 sm:text-sm">
                {step.value}
              </p>
            </li>
          ))}
        </ol>
      </div>

      {/* Related Technologies */}
      {relatedSkills.length > 0 && (
        <div className="space-y-2 border-t border-border/70 pt-4">
          <h4 className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-ctp-subtext0 uppercase">
            <GitCommitHorizontal className="size-3.5" aria-hidden="true" />
            Connected Technologies
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {relatedSkills.map((rel) => (
              <button
                key={rel.id}
                type="button"
                onClick={() => onSelectSkill(rel.id)}
                className="rounded-lg border border-border bg-ctp-base px-2.5 py-1 font-mono text-xs text-ctp-subtext1 transition-colors hover:border-ctp-teal/70 hover:text-ctp-teal"
              >
                {rel.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Linked Experience / Projects */}
      {(linkedExperiences.length > 0 || linkedProjects.length > 0) && (
        <div className="space-y-2 border-t border-border/70 pt-4">
          <h4 className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-ctp-subtext0 uppercase">
            <Link2 className="size-3.5" aria-hidden="true" />
            Related Context
          </h4>
          <div className="flex flex-wrap gap-2 text-xs">
            {linkedExperiences.map((exp) => (
              <a
                key={exp.id}
                href="#experience"
                className="rounded-md border border-ctp-mauve/30 bg-ctp-mauve/10 px-2.5 py-1 text-ctp-mauve hover:bg-ctp-mauve/20"
              >
                {exp.company}
              </a>
            ))}
            {linkedProjects.map((proj) => (
              <a
                key={proj.id}
                href="#projects"
                className="rounded-md border border-ctp-teal/30 bg-ctp-teal/10 px-2.5 py-1 text-ctp-teal hover:bg-ctp-teal/20"
              >
                {proj.name}
              </a>
            ))}
          </div>
        </div>
      )}

      {category && (
        <div className="rounded-xl border border-border/70 bg-ctp-base/70 p-3">
          <p className="font-mono text-[11px] text-ctp-subtext0">
            Illustrative path (not a verified chronology):
          </p>
          <p className="mt-1 font-mono text-xs text-ctp-text">
            {category.progressionPath.join(" → ")}
          </p>
        </div>
      )}
    </aside>
  );
}
