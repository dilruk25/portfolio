"use client";

import { GraduationCap } from "lucide-react";
import { motion } from "motion/react";
import { EDUCATION } from "@/lib/portfolio-data";

export default function EducationTimeline() {
  return (
    <section
      id="education"
      className="border-b border-border/70 bg-ctp-mantle/35 py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-3">
          <p className="inline-flex items-center gap-2 font-mono text-xs text-ctp-teal uppercase">
            <GraduationCap className="size-3.5" aria-hidden="true" />
            Academic Background
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-ctp-text sm:text-3xl">
            Education
          </h2>
        </div>

        <div className="mt-10 space-y-6 border-l-2 border-ctp-surface1 pl-6 sm:pl-8">
          {EDUCATION.map((edu) => (
            <motion.article
              key={edu.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35 }}
              className="relative rounded-2xl border border-border bg-ctp-mantle p-6 sm:p-7"
            >
              <span
                className="absolute -left-[33px] top-7 size-3.5 rounded-full border-2 border-ctp-base bg-ctp-teal sm:-left-[41px]"
                aria-hidden="true"
              />

              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-xl font-semibold text-ctp-text">
                    {edu.institution}
                  </h3>
                  {edu.affiliation && (
                    <p className="mt-0.5 text-sm text-ctp-subtext0">
                      {edu.affiliation}
                    </p>
                  )}
                  <p className="mt-1 font-mono text-sm text-ctp-mauve">
                    {edu.programme}
                  </p>
                </div>
                <div className="flex flex-col items-start gap-1 sm:items-end">
                  <span className="rounded-full border border-border bg-ctp-base px-3 py-1 font-mono text-xs text-ctp-subtext1">
                    {edu.status}
                  </span>
                  <span className="font-mono text-xs text-ctp-peach">
                    {edu.period}
                  </span>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-ctp-subtext1 sm:text-base">
                {edu.description}
              </p>

              <div className="mt-5 border-t border-border/70 pt-4">
                <h4 className="font-mono text-xs font-semibold text-ctp-subtext0 uppercase">
                  Verified Academic Projects
                </h4>
                <ul className="mt-2.5 space-y-1.5 text-sm text-ctp-subtext1">
                  {edu.courseworkAndProjects.map((entry) => (
                    <li key={entry} className="flex gap-2">
                      <span className="text-ctp-teal" aria-hidden="true">
                        /
                      </span>
                      <span>{entry}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
