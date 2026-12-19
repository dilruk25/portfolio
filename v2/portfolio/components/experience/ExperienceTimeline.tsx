"use client";

import { Briefcase } from "lucide-react";
import { motion } from "motion/react";
import { EXPERIENCE } from "@/lib/portfolio-data";

export default function ExperienceTimeline() {
  return (
    <section
      id="experience"
      className="border-b border-border/70 py-16 md:py-24"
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
            Backend engineering work focused on Java, Spring Boot microservices,
            data persistence, and event-driven systems.
          </p>
        </div>

        <div className="mt-10 space-y-8 border-l-2 border-ctp-surface1 pl-6 sm:pl-8">
          {EXPERIENCE.map((item) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35 }}
              className="relative rounded-2xl border border-border bg-ctp-mantle p-6 sm:p-7"
            >
              <span
                className="absolute -left-[33px] top-7 size-3.5 rounded-full border-2 border-ctp-base bg-ctp-mauve sm:-left-[41px]"
                aria-hidden="true"
              />

              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-xl font-semibold text-ctp-text">
                    {item.company}
                  </h3>
                  <p className="mt-0.5 font-mono text-sm text-ctp-teal">
                    {item.title}
                  </p>
                </div>
                <span className="rounded-full border border-ctp-peach/40 bg-ctp-peach/10 px-3 py-1 font-mono text-xs text-ctp-peach">
                  {item.period}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-ctp-subtext1 sm:text-base">
                {item.summary}
              </p>

              <div className="mt-5 grid gap-6 md:grid-cols-2">
                <div>
                  <h4 className="font-mono text-xs font-semibold text-ctp-subtext0 uppercase">
                    Engineering Responsibilities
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

                <div>
                  <h4 className="font-mono text-xs font-semibold text-ctp-subtext0 uppercase">
                    Notes & Verification
                  </h4>
                  <ul className="mt-2.5 space-y-2 text-sm text-ctp-subtext1">
                    {item.highlights.map((note) => (
                      <li key={note} className="flex gap-2">
                        <span className="text-ctp-teal" aria-hidden="true">
                          /
                        </span>
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>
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
