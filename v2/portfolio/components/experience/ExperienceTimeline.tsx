"use client";

import { Briefcase } from "lucide-react";
import { motion } from "motion/react";
import { EXPERIENCE } from "@/lib/portfolio-data";

export default function ExperienceTimeline() {
  return (
    <section
      id="experience"
      className="border-t border-border/60 py-12 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-3">
          <p className="inline-flex items-center gap-2 font-mono text-xs text-ctp-mauve uppercase">
            <Briefcase className="size-3.5" aria-hidden="true" />
            Professional Experience
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-ctp-text sm:text-3xl">
            Engineering Experience
          </h2>
          <p className="text-sm leading-relaxed text-ctp-subtext1 sm:text-base">
            Backend engineering work centered on Java, Spring Boot services, and
            clean API boundaries.
          </p>
        </div>

        <div className="mt-10 space-y-8 border-l-2 border-ctp-surface1 pl-4 sm:pl-8">
          {EXPERIENCE.map((item) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35 }}
              className="relative min-w-0 rounded-2xl border border-border bg-ctp-mantle/90 p-4 sm:p-7"
            >
              <span
                className="absolute -left-[23px] top-6 size-3.5 rounded-full border-2 border-ctp-base bg-ctp-mauve sm:-left-[41px] sm:top-7"
                aria-hidden="true"
              />

              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="text-xl font-semibold text-ctp-text">
                    {item.company}
                  </h3>
                  <p className="mt-0.5 font-mono text-sm text-ctp-teal">
                    {item.title}
                  </p>
                </div>
                {item.period && (
                  <span className="rounded-full border border-ctp-teal/35 bg-ctp-teal/10 px-3 py-1 font-mono text-xs text-ctp-teal">
                    {item.period}
                  </span>
                )}
              </div>

              <p className="mt-4 text-sm leading-relaxed text-ctp-subtext1 sm:text-base">
                {item.summary}
              </p>

              <div className="mt-5">
                <h4 className="font-mono text-xs font-semibold text-ctp-subtext0 uppercase">
                  Key Focus Areas
                </h4>
                <ul className="mt-2.5 space-y-2 text-sm text-ctp-subtext1">
                  {item.responsibilities.map((bullet) => (
                    <li key={bullet} className="flex gap-2">
                      <span className="text-ctp-mauve" aria-hidden="true">
                        /
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-1.5 border-t border-border/70 pt-4">
                {item.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-border bg-ctp-base px-2.5 py-1 font-mono text-xs text-ctp-subtext1"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
