"use client";

import { ArrowDown, Terminal } from "lucide-react";
import { motion } from "motion/react";
import { IDENTITY } from "@/lib/portfolio-data";
import WorkspaceScene from "@/components/hero/WorkspaceScene";
import { Button } from "@/components/ui/button";

interface RainyWorkspaceProps {
  onOpenTerminal: () => void;
}

export default function RainyWorkspace({
  onOpenTerminal,
}: RainyWorkspaceProps) {
  return (
    <section
      id="workspace"
      className="relative flex min-h-[calc(100svh-3.5rem)] w-full flex-col justify-center overflow-hidden bg-ctp-base pb-8 lg:pb-0"
    >
      {/* Full-bleed borderless anime workspace */}
      <div className="relative w-full">
        <WorkspaceScene onOpenTerminal={onOpenTerminal} />

        {/* Desktop overlay placed in the calm left negative space */}
        <div className="mx-auto max-w-6xl px-4 pt-6 sm:px-6 lg:pointer-events-none lg:absolute lg:inset-0 lg:flex lg:items-center lg:px-8 lg:pt-0">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="flex max-w-md flex-col items-start gap-4 lg:pointer-events-auto"
          >
            <div className="space-y-2.5">
              <h1 className="text-3xl font-bold tracking-tight text-ctp-text sm:text-4xl lg:text-5xl">
                {IDENTITY.name}
              </h1>
              <p className="font-mono text-sm font-medium text-ctp-teal sm:text-base">
                <span className="block">
                  Software Engineer | Backend-focused
                </span>
                <span className="block">Full-stack curious</span>
              </p>
            </div>

            <p className="text-sm leading-relaxed text-ctp-subtext1 sm:text-base">
              {IDENTITY.intro}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button
                type="button"
                size="lg"
                onClick={onOpenTerminal}
                className="gap-2 bg-ctp-mauve text-primary-foreground hover:bg-ctp-mauve/90"
              >
                <Terminal className="size-4" aria-hidden="true" />
                Enter Terminal
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href="#progression">Explore Skills</a>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="mt-6 flex justify-center lg:absolute lg:inset-x-0 lg:bottom-5 lg:mt-0">
        <a
          href="#progression"
          className="inline-flex items-center gap-2 rounded-full bg-ctp-mantle/80 px-4 py-1.5 font-mono text-xs text-ctp-subtext0 backdrop-blur-sm transition-colors hover:text-ctp-teal"
        >
          <span>scroll to explore</span>
          <ArrowDown className="size-3.5" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
