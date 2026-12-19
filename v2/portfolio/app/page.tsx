"use client";

import * as React from "react";
import { motion, useScroll } from "motion/react";
import type { SkillCategoryId } from "@/lib/portfolio-data";
import RainyWorkspace from "@/components/hero/RainyWorkspace";
import TerminalWindow from "@/components/terminal/TerminalWindow";
import SkillTree from "@/components/progression/SkillTree";
import SkillCards from "@/components/skills/SkillCards";
import ExperienceTimeline from "@/components/experience/ExperienceTimeline";
import EducationTimeline from "@/components/education/EducationTimeline";
import ProjectShowcase from "@/components/projects/ProjectShowcase";
import ContactSection from "@/components/contact/ContactSection";

const MARGIN_RAIN = [
  { left: "3%", dur: "11s", delay: "0s", height: "42px" },
  { left: "7.5%", dur: "14s", delay: "-4s", height: "34px" },
  { left: "11%", dur: "12.5s", delay: "-8s", height: "48px" },
  { left: "89%", dur: "13s", delay: "-2s", height: "40px" },
  { left: "93%", dur: "10.5s", delay: "-6s", height: "36px" },
  { left: "96.5%", dur: "15s", delay: "-9s", height: "46px" },
];

export default function HomePage() {
  const [terminalOpen, setTerminalOpen] = React.useState(false);
  const [activeCategory, setActiveCategory] = React.useState<
    SkillCategoryId | "all"
  >("all");
  const [selectedSkillId, setSelectedSkillId] = React.useState("java");
  const contentRef = React.useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: contentRef,
    offset: ["start start", "end end"],
  });

  React.useEffect(() => {
    const onOpenTerminal = () => setTerminalOpen(true);
    window.addEventListener("portfolio:open-terminal", onOpenTerminal);
    return () => {
      window.removeEventListener("portfolio:open-terminal", onOpenTerminal);
    };
  }, []);

  const handleInspectCategory = React.useCallback(
    (categoryId: SkillCategoryId, firstSkillId?: string) => {
      setActiveCategory(categoryId);
      if (firstSkillId) setSelectedSkillId(firstSkillId);
    },
    []
  );

  return (
    <>
      <RainyWorkspace onOpenTerminal={() => setTerminalOpen(true)} />

      <TerminalWindow
        open={terminalOpen}
        onClose={() => setTerminalOpen(false)}
      />

      <div ref={contentRef} className="editorial-canvas relative">
        {/* Tactile film grain, architectural frame rails, and scroll-linked rail */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-x-clip"
        >
          <div className="sticky top-14 h-[calc(100vh-3.5rem)] w-full overflow-hidden">
            <div className="editorial-grain absolute inset-0" />

            <div className="relative mx-auto h-full max-w-6xl border-x border-ctp-surface1/25">
              <motion.div
                style={{ scaleY: scrollYProgress }}
                className="absolute top-0 -left-px h-full w-px origin-top bg-gradient-to-b from-ctp-mauve via-ctp-teal to-ctp-mauve opacity-70"
              />
            </div>

            <div className="hidden lg:block">
              {MARGIN_RAIN.map((streak) => (
                <span
                  key={streak.left}
                  className="animate-mist-fall absolute top-0 w-px bg-gradient-to-b from-transparent via-ctp-sky/35 to-transparent"
                  style={
                    {
                      left: streak.left,
                      height: streak.height,
                      "--mist-dur": streak.dur,
                      "--mist-delay": streak.delay,
                    } as React.CSSProperties
                  }
                />
              ))}
            </div>
          </div>
        </div>

        <div className="relative z-10">
          <SkillTree
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            selectedSkillId={selectedSkillId}
            onSelectSkill={setSelectedSkillId}
          />

          <SkillCards onInspectCategory={handleInspectCategory} />

          <ExperienceTimeline />

          <EducationTimeline />

          <ProjectShowcase />

          <ContactSection />
        </div>
      </div>
    </>
  );
}
