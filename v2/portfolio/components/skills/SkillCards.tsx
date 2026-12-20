"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  BrainCircuit,
  Database,
  Layers,
  Radio,
  Server,
  Wrench,
} from "lucide-react";
import {
  SKILL_CATEGORIES,
  SKILLS,
  type SkillCategoryId,
} from "@/lib/portfolio-data";

const CATEGORY_ICON: Record<SkillCategoryId, typeof Server> = {
  backend: Server,
  databases: Database,
  messaging: Radio,
  frontend: Layers,
  devops: Wrench,
  "ai-ml": BrainCircuit,
};

interface SkillCardsProps {
  onInspectCategory: (categoryId: SkillCategoryId, firstSkillId?: string) => void;
}

export default function SkillCards({ onInspectCategory }: SkillCardsProps) {
  return (
    <section
      id="skills"
      className="border-t border-border/60 py-12 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-3">
          <p className="font-mono text-xs text-ctp-teal uppercase">
            Technical Stack
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-ctp-text sm:text-3xl">
            Categorized Engineering Capabilities
          </h2>
          <p className="text-sm leading-relaxed text-ctp-subtext1 sm:text-base">
            Scroll through each discipline or jump straight back into the
            interactive skill tree to see how technologies relate.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, index) => {
            const Icon = CATEGORY_ICON[category.id];
            const items = SKILLS.filter((s) => s.categoryId === category.id);
            const firstSkillId = items[0]?.id;

            return (
              <motion.article
                key={category.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                className="group flex min-w-0 flex-col justify-between rounded-2xl border border-border bg-ctp-mantle p-4 transition-colors hover:border-ctp-surface2 sm:p-6"
              >
                <div className="min-w-0 space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className="inline-flex size-10 items-center justify-center rounded-xl border border-border bg-ctp-base"
                      style={{ color: category.accentVar }}
                    >
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs text-ctp-subtext0">
                      {items.length} {items.length === 1 ? "skill" : "skills"}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-ctp-text">
                      {category.label}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ctp-subtext1">
                      {category.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {items.map((skill) => (
                      <span
                        key={skill.id}
                        className="rounded-md border border-border/80 bg-ctp-base px-2.5 py-1 font-mono text-xs text-ctp-subtext1"
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 border-t border-border/70 pt-4">
                  <Link
                    href="/#progression"
                    onClick={() => onInspectCategory(category.id, firstSkillId)}
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-ctp-mauve transition-colors hover:text-ctp-teal"
                  >
                    <span>Explore in skill progression</span>
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
