"use client";

import * as React from "react";
import type { SkillCategoryId } from "@/lib/portfolio-data";
import RainyWorkspace from "@/components/hero/RainyWorkspace";
import TerminalWindow from "@/components/terminal/TerminalWindow";
import SkillTree from "@/components/progression/SkillTree";
import SkillCards from "@/components/skills/SkillCards";
import ExperienceTimeline from "@/components/experience/ExperienceTimeline";
import EducationTimeline from "@/components/education/EducationTimeline";
import ProjectShowcase from "@/components/projects/ProjectShowcase";
import ContactSection from "@/components/contact/ContactSection";

export default function HomePage() {
  const [terminalOpen, setTerminalOpen] = React.useState(false);
  const [activeCategory, setActiveCategory] = React.useState<
    SkillCategoryId | "all"
  >("all");
  const [selectedSkillId, setSelectedSkillId] = React.useState("java");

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

      <div className="editorial-canvas">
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
    </>
  );
}
