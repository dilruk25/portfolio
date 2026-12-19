"use client";

import {
  Briefcase,
  Code,
  ExternalLink,
  GitBranch,
  Mail,
  MessageSquareCode,
  Terminal,
} from "lucide-react";
import { CONTACT_LINKS } from "@/lib/portfolio-data";

const LINK_ICON: Record<string, typeof GitBranch> = {
  github: GitBranch,
  linkedin: Briefcase,
  email: Mail,
  leetcode: Code,
  stackoverflow: MessageSquareCode,
};

export default function ContactSection() {
  return (
    <section id="contact" className="border-t border-border/60 py-12 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-3">
          <p className="inline-flex items-center gap-2 font-mono text-xs text-ctp-teal uppercase">
            <Terminal className="size-3.5" aria-hidden="true" />
            Connect
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-ctp-text sm:text-3xl">
            Let&apos;s Connect
          </h2>
          <p className="text-sm leading-relaxed text-ctp-subtext1 sm:text-base">
            Open to conversations around backend engineering, distributed
            systems, and thoughtful software craftsmanship.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CONTACT_LINKS.map((item) => {
            const Icon = LINK_ICON[item.id] ?? ExternalLink;
            const isMail = item.href.startsWith("mailto:");

            return (
              <a
                key={item.id}
                href={item.href}
                target={isMail ? undefined : "_blank"}
                rel={isMail ? undefined : "noreferrer noopener"}
                className="group flex min-w-0 items-center justify-between rounded-2xl border border-border bg-ctp-mantle p-4 transition-colors hover:border-ctp-teal/70 sm:p-5"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl border border-border bg-ctp-base text-ctp-mauve transition-colors group-hover:text-ctp-teal">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-ctp-text">
                      {item.label}
                    </p>
                    <p className="truncate font-mono text-xs text-ctp-subtext0">
                      {item.handle}
                    </p>
                  </div>
                </div>
                <ExternalLink
                  className="size-4 shrink-0 text-ctp-overlay1 transition-transform group-hover:translate-x-0.5 group-hover:text-ctp-teal"
                  aria-hidden="true"
                />
              </a>
            );
          })}
        </div>

        <div className="mt-12 rounded-2xl border border-border bg-ctp-crust px-4 py-3.5 font-mono text-xs break-words text-ctp-subtext1 sm:px-5 sm:py-4 sm:text-sm">
          <span className="text-ctp-teal">dilruk@portfolio:~$</span>{" "}
          <span className="text-ctp-text">Let&apos;s build something meaningful.</span>
          <span
            className="ml-1.5 inline-block h-4 w-2 translate-y-0.5 bg-ctp-mauve align-baseline animate-code-cursor"
            aria-hidden="true"
          />
        </div>
      </div>
    </section>
  );
}
