"use client";

import type { SkillNodeData } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";

interface SkillNodeProps {
  skill: SkillNodeData;
  accentVar: string;
  selected: boolean;
  connected: boolean;
  dimmed: boolean;
  onSelect: (skillId: string) => void;
}

export default function SkillNode({
  skill,
  accentVar,
  selected,
  connected,
  dimmed,
  onSelect,
}: SkillNodeProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(skill.id)}
      aria-pressed={selected}
      className={cn(
        "group relative inline-flex max-w-full items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-left text-xs font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ctp-mauve sm:gap-2 sm:px-3 sm:py-2 sm:text-sm",
        selected
          ? "border-ctp-mauve bg-ctp-surface0 text-ctp-text shadow-sm"
          : connected
            ? "border-ctp-teal/70 bg-ctp-mantle text-ctp-text"
            : dimmed
              ? "border-border/60 bg-ctp-base/40 text-ctp-overlay2 hover:border-ctp-surface2 hover:bg-ctp-base/75 hover:text-ctp-text"
              : "border-border bg-ctp-base/75 text-ctp-subtext1 hover:border-ctp-surface2 hover:text-ctp-text"
      )}
      style={
        selected
          ? { boxShadow: `0 0 0 1px ${accentVar}, 0 8px 20px -12px ${accentVar}` }
          : undefined
      }
    >
      <span
        className={cn(
          "size-2 shrink-0 rounded-full transition-transform group-hover:scale-125",
          dimmed && "opacity-55"
        )}
        style={{ backgroundColor: accentVar }}
        aria-hidden="true"
      />
      <span className="min-w-0 break-words">{skill.name}</span>
      <span
        title={
          skill.evidenceKind === "documented"
            ? "Documented evidence"
            : "Inferred architectural progression"
        }
        className={cn(
          "ml-0.5 shrink-0 rounded px-1 py-0.5 font-mono text-[10px]",
          skill.evidenceKind === "documented"
            ? "bg-ctp-teal/15 text-ctp-teal"
            : "bg-ctp-surface0 text-ctp-subtext0"
        )}
      >
        {skill.evidenceKind === "documented" ? "doc" : "path"}
      </span>
    </button>
  );
}
