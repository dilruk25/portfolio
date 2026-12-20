"use client";

import * as React from "react";
import { ArrowRight, Compass } from "lucide-react";
import {
  SKILL_CATEGORIES,
  SKILLS,
  type SkillCategoryId,
} from "@/lib/portfolio-data";
import SkillNode from "@/components/progression/SkillNode";
import SkillTimeline from "@/components/progression/SkillTimeline";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface SkillTreeProps {
  activeCategory: SkillCategoryId | "all";
  onCategoryChange: (category: SkillCategoryId | "all") => void;
  selectedSkillId: string;
  onSelectSkill: (skillId: string) => void;
}

export default function SkillTree({
  activeCategory,
  onCategoryChange,
  selectedSkillId,
  onSelectSkill,
}: SkillTreeProps) {
  const selectedSkill = React.useMemo(
    () => SKILLS.find((s) => s.id === selectedSkillId) ?? SKILLS[0],
    [selectedSkillId]
  );

  const visibleCategories = React.useMemo(
    () =>
      activeCategory === "all"
        ? SKILL_CATEGORIES
        : SKILL_CATEGORIES.filter((c) => c.id === activeCategory),
    [activeCategory]
  );

  const relatedSet = React.useMemo(
    () => new Set([selectedSkill.id, ...selectedSkill.relatedIds]),
    [selectedSkill]
  );

  return (
    <section
      id="progression"
      className="border-t border-border/60 py-12 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-3">
          <p className="inline-flex items-center gap-2 font-mono text-xs text-ctp-mauve uppercase">
            <Compass className="size-3.5" aria-hidden="true" />
            Developer Skill Tree
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-ctp-text sm:text-3xl">
            Interactive Technology Progression
          </h2>
          <p className="text-sm leading-relaxed text-ctp-subtext1 sm:text-base">
            Select any node to trace how backend services, databases, messaging
            brokers, frontend tools, and DevOps workflows connect, separating
            documented evidence (<span className="font-mono text-ctp-teal">doc</span>)
            from illustrative progression paths (
            <span className="font-mono text-ctp-subtext0">path</span>).
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter skill tree by category"
          className="mt-8 flex flex-wrap gap-2"
        >
          <Button
            type="button"
            role="tab"
            variant="outline"
            size="sm"
            aria-selected={activeCategory === "all"}
            onClick={() => onCategoryChange("all")}
            className={cn(
              "h-auto rounded-full px-3.5 py-1.5 font-mono text-xs",
              activeCategory === "all"
                ? "border-ctp-mauve bg-ctp-mauve/15 text-ctp-mauve hover:bg-ctp-mauve/15 hover:text-ctp-mauve dark:border-ctp-mauve dark:bg-ctp-mauve/15 dark:hover:bg-ctp-mauve/15"
                : "border-border bg-ctp-mantle text-ctp-subtext1 hover:bg-ctp-mantle hover:text-ctp-text dark:border-border dark:bg-ctp-mantle dark:hover:bg-ctp-mantle"
            )}
          >
            All Paths
          </Button>
          {SKILL_CATEGORIES.map((category) => {
            const active = activeCategory === category.id;
            return (
              <Button
                key={category.id}
                type="button"
                role="tab"
                variant="outline"
                size="sm"
                aria-selected={active}
                onClick={() => {
                  onCategoryChange(category.id);
                  const firstSkill = SKILLS.find(
                    (s) => s.categoryId === category.id
                  );
                  if (firstSkill) onSelectSkill(firstSkill.id);
                }}
                className={cn(
                  "h-auto rounded-full px-3.5 py-1.5 font-mono text-xs",
                  active
                    ? "border-ctp-teal bg-ctp-teal/15 text-ctp-teal hover:bg-ctp-teal/15 hover:text-ctp-teal dark:border-ctp-teal dark:bg-ctp-teal/15 dark:hover:bg-ctp-teal/15"
                    : "border-border bg-ctp-mantle text-ctp-subtext1 hover:bg-ctp-mantle hover:text-ctp-text dark:border-border dark:bg-ctp-mantle dark:hover:bg-ctp-mantle"
                )}
              >
                {category.shortLabel}
              </Button>
            );
          })}
        </div>

        {/* Graph + Evidence Timeline */}
        <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
          <div className="min-w-0 space-y-4">
            {visibleCategories.map((category) => {
              const categorySkills = SKILLS.filter(
                (s) => s.categoryId === category.id
              ).sort((a, b) => a.tier - b.tier);

              return (
                <div
                  key={category.id}
                  className="min-w-0 rounded-2xl border border-border bg-ctp-mantle/80 p-3.5 sm:p-5"
                >
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <h3 className="flex items-center gap-2 text-sm font-semibold text-ctp-text">
                      <span
                        className="size-2.5 rounded-full"
                        style={{ backgroundColor: category.accentVar }}
                        aria-hidden="true"
                      />
                      {category.label}
                    </h3>
                    <span className="font-mono text-[11px] text-ctp-subtext0">
                      {categorySkills.length}{" "}
                      {categorySkills.length === 1 ? "node" : "nodes"}
                    </span>
                  </div>

                  {/* Connected Progression Nodes */}
                  <div className="flex flex-wrap items-center gap-2">
                    {categorySkills.map((skill, idx) => {
                      const isSelected = skill.id === selectedSkill.id;
                      const isConnected =
                        !isSelected && relatedSet.has(skill.id);
                      const isDimmed = !relatedSet.has(skill.id);

                      return (
                        <div key={skill.id} className="inline-flex max-w-full items-center gap-1.5 sm:gap-2">
                          <SkillNode
                            skill={skill}
                            accentVar={category.accentVar}
                            selected={isSelected}
                            connected={isConnected}
                            dimmed={isDimmed}
                            onSelect={onSelectSkill}
                          />
                          {idx < categorySkills.length - 1 && (
                            <ArrowRight
                              className="size-3.5 shrink-0 text-ctp-overlay0"
                              aria-hidden="true"
                            />
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="min-w-0 lg:sticky lg:top-20 lg:max-h-[calc(100svh-6rem)] lg:overflow-y-auto">
            <SkillTimeline
              skill={selectedSkill}
              onSelectSkill={onSelectSkill}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
