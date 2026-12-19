import { describe, expect, it } from "vitest";
import {
  CONTACT_LINKS,
  EDUCATION,
  EXPERIENCE,
  IDENTITY,
  PROJECTS,
  SKILL_CATEGORIES,
  SKILLS,
} from "./portfolio-data";

describe("portfolio-data integrity", () => {
  it("exposes expected identity handle and verified education institutions", () => {
    expect(IDENTITY.shortHandle).toBe("d8l25");
    expect(
      EDUCATION.some((edu) => edu.institution.includes("Mahinda College"))
    ).toBe(true);
    expect(
      EDUCATION.some((edu) =>
        edu.institution.includes("Informatics Institute of Technology")
      )
    ).toBe(true);
  });

  it("includes all verified projects with accurate technologies", () => {
    const projectIds = new Set(PROJECTS.map((p) => p.id));

    for (const requiredId of [
      "occacia",
      "ticketcorner",
      "booktrail",
      "community-care",
      "plane-booking",
      "life-below-water",
      "adaptive-traffic-signal",
    ]) {
      expect(projectIds.has(requiredId)).toBe(true);
    }

    const communityCare = PROJECTS.find((p) => p.id === "community-care");
    expect(communityCare?.technologies).toContain("Flutter");

    // TicketCorner and Life Below Water are private/404 on GitHub API, so omit broken URLs.
    expect(
      PROJECTS.find((p) => p.id === "ticketcorner")?.githubUrl
    ).toBeUndefined();
    expect(
      PROJECTS.find((p) => p.id === "life-below-water")?.githubUrl
    ).toBeUndefined();
  });

  it("maintains valid skill graph cross-references and AI/ML nodes", () => {
    const skillIds = new Set(SKILLS.map((s) => s.id));
    const categoryIds = new Set(SKILL_CATEGORIES.map((c) => c.id));
    const projectIds = new Set(PROJECTS.map((p) => p.id));
    const expIds = new Set(EXPERIENCE.map((e) => e.id));

    for (const mlSkillId of ["python", "jupyter", "reinforcement-learning"]) {
      expect(skillIds.has(mlSkillId)).toBe(true);
    }

    for (const skill of SKILLS) {
      expect(categoryIds.has(skill.categoryId)).toBe(true);
      for (const rel of skill.relatedIds) {
        expect(skillIds.has(rel)).toBe(true);
      }
      for (const proj of skill.linkedProjects) {
        expect(projectIds.has(proj)).toBe(true);
      }
      for (const exp of skill.linkedExperience) {
        expect(expIds.has(exp)).toBe(true);
      }
    }
  });

  it("contains zero placeholder warnings or em-dashes and all 5 contact links", () => {
    const serialized = JSON.stringify({
      IDENTITY,
      SKILL_CATEGORIES,
      SKILLS,
      EXPERIENCE,
      EDUCATION,
      PROJECTS,
    });
    expect(serialized).not.toMatch(/pending verification|verification pending/i);
    expect(serialized).not.toMatch(/\u2014/);
    expect(CONTACT_LINKS).toHaveLength(5);
  });
});
