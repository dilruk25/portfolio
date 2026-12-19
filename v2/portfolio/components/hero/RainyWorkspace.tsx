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
      className="rainy-backdrop relative overflow-hidden border-b border-border/70 pt-10 pb-14 md:pt-14 md:pb-20"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.28fr)]">
          {/* Identity Overlay kept cleanly separated so illustration remains unobstructed */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col items-start gap-5"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-ctp-mauve/30 bg-ctp-mantle/90 px-3 py-1 font-mono text-xs text-ctp-mauve">
              <span className="size-2 rounded-full bg-ctp-teal" aria-hidden="true" />
              rainy-night workspace
            </span>

            <div className="space-y-3">
              <h1 className="text-3xl font-bold tracking-tight text-ctp-text sm:text-4xl lg:text-5xl">
                {IDENTITY.name}
              </h1>
              <p className="font-mono text-sm font-medium text-ctp-teal sm:text-base">
                {IDENTITY.tagline}
              </p>
            </div>

            <p className="max-w-xl text-base leading-relaxed text-ctp-subtext1">
              {IDENTITY.intro}
            </p>

            <p className="text-xs italic text-ctp-subtext0">
              &ldquo;A developer&apos;s workspace. A world of code, creativity and
              continuous learning.&rdquo;
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button
                type="button"
                size="lg"
                onClick={onOpenTerminal}
                className="gap-2 bg-ctp-mauve text-primary-foreground hover:bg-ctp-mauve/90"
              >
                <Terminal className="size-4" aria-hidden="true" />
                Enter Workspace Terminal
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href="#progression">Explore Skill Tree</a>
              </Button>
            </div>
          </motion.div>

          {/* Illustrated Rainy Workspace + Clickable Monitor */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
          >
            <WorkspaceScene onOpenTerminal={onOpenTerminal} />
          </motion.div>
        </div>

        {/* Clear Scroll Indicator */}
        <div className="flex justify-center pt-2">
          <a
            href="#progression"
            className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-ctp-mantle/80 px-4 py-1.5 font-mono text-xs text-ctp-subtext0 transition-colors hover:border-ctp-teal/60 hover:text-ctp-teal"
          >
            <span>scroll to explore journey</span>
            <ArrowDown className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
