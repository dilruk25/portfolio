"use client";

import { ArrowDown, Terminal } from "lucide-react";
import { motion } from "motion/react";
import { IDENTITY } from "@/lib/portfolio-data";
import SectionLink from "@/components/SectionLink";
import WorkspaceScene from "@/components/hero/WorkspaceScene";
import { Button } from "@/components/ui/button";

interface RainyWorkspaceProps {
  onOpenTerminal: () => void;
}

export default function RainyWorkspace({ onOpenTerminal }: RainyWorkspaceProps) {
  return (
    <section
      id="workspace"
      className="relative flex w-full flex-col justify-start overflow-hidden bg-ctp-base pb-8 lg:pb-0"
    >
      {/* Full-bleed borderless anime workspace spanning viewport width */}
      <div className="relative w-full">
        <div className="relative flex w-full items-center overflow-hidden lg:max-h-[calc(100svh-3.5rem)]">
          <WorkspaceScene onOpenTerminal={onOpenTerminal} />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ctp-base to-transparent"
          />
        </div>

        {/* Desktop overlay anchored in the calm left third of the workspace stage */}
        <div className="mx-auto max-w-2xl px-3.5 pt-6 sm:px-6 lg:pointer-events-none lg:absolute lg:inset-0 lg:flex lg:max-w-none lg:items-center lg:px-10 lg:pt-0 xl:px-16 2xl:px-24">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="flex max-w-xl min-w-0 flex-col items-start gap-3.5 sm:gap-4 lg:pointer-events-auto lg:max-w-[35%] 2xl:max-w-xl"
          >
            <div className="space-y-2 sm:space-y-2.5">
              <h1 className="text-2xl font-bold tracking-tight text-ctp-text sm:text-4xl lg:text-[2.25rem] xl:text-5xl 2xl:text-6xl">
                {IDENTITY.name}
              </h1>
              <p className="font-mono text-xs font-medium text-ctp-teal sm:text-base 2xl:text-lg">
                <span className="block">Software Engineer | Backend-focused</span>
                <span className="block">Full-stack curious</span>
              </p>
            </div>

            <p className="text-sm leading-relaxed text-ctp-subtext1 sm:text-base 2xl:text-lg">
              {IDENTITY.intro}
            </p>

            <div className="flex w-full flex-col items-stretch gap-2.5 pt-1 sm:w-auto sm:flex-row sm:items-center sm:gap-3">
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
                <SectionLink href="/#progression">Explore Skills</SectionLink>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="mt-6 flex justify-center lg:absolute lg:inset-x-0 lg:bottom-5 lg:mt-0">
        <SectionLink
          href="/#progression"
          className="inline-flex items-center gap-2 rounded-full bg-ctp-mantle/80 px-4 py-1.5 font-mono text-xs text-ctp-subtext0 backdrop-blur-sm transition-colors hover:text-ctp-teal"
        >
          <span>scroll to explore</span>
          <ArrowDown className="size-3.5" aria-hidden="true" />
        </SectionLink>
      </div>
    </section>
  );
}
