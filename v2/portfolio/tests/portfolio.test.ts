import assert from "node:assert/strict";
import test from "node:test";
import {
  ALLOWED_COMMANDS,
  executeTerminalCommand,
  getMatchingCommands,
} from "../components/terminal/TerminalCommands";
import {
  CONTACT_LINKS,
  EDUCATION,
  EXPERIENCE,
  IDENTITY,
  PROJECTS,
  SKILL_CATEGORIES,
  SKILLS,
} from "../lib/portfolio-data";

test("terminal allowlist executes all supported commands safely", () => {
  for (const cmd of ALLOWED_COMMANDS) {
    const result = executeTerminalCommand(`  ${cmd}  `);
    if (cmd === "clear") {
      assert.equal(result.kind, "clear");
    } else if (cmd === "exit") {
      assert.equal(result.kind, "exit");
    } else {
      assert.equal(result.kind, "output");
      assert.ok(result.lines.length > 0);
    }
  }
});

test("terminal rejects arbitrary or unsafe commands", () => {
  const res = executeTerminalCommand("rm -rf / && env");
  assert.equal(res.kind, "error");
  assert.match(res.lines[0]?.text ?? "", /Safe allowlist only/);
});

test("terminal autocomplete matches command prefixes", () => {
  assert.deepEqual(getMatchingCommands("ex"), ["experience", "exit"]);
  assert.deepEqual(getMatchingCommands("mu"), ["music"]);
});

test("portfolio data includes verified projects, Mahinda College, valid graph links, and zero placeholder leaks", () => {
  assert.equal(IDENTITY.shortHandle, "d8l25");
  assert.ok(
    EDUCATION.some((edu) => edu.institution.includes("Mahinda College")),
    "Education should include Mahinda College"
  );

  const eduResult = executeTerminalCommand("education");
  assert.equal(eduResult.kind, "output");
  assert.ok(
    eduResult.lines.some((line) => line.text.includes("Mahinda College"))
  );

  const skillIds = new Set(SKILLS.map((s) => s.id));
  const categoryIds = new Set(SKILL_CATEGORIES.map((c) => c.id));
  const projectIds = new Set(PROJECTS.map((p) => p.id));
  const expIds = new Set(EXPERIENCE.map((e) => e.id));

  for (const requiredId of [
    "occacia",
    "ticketcorner",
    "booktrail",
    "community-care",
    "plane-booking",
    "life-below-water",
    "adaptive-traffic-signal",
  ]) {
    assert.ok(projectIds.has(requiredId), `Missing project ${requiredId}`);
  }

  for (const mlSkillId of ["python", "jupyter", "reinforcement-learning"]) {
    assert.ok(skillIds.has(mlSkillId), `Missing AI/ML skill ${mlSkillId}`);
  }

  const communityCare = PROJECTS.find((p) => p.id === "community-care");
  assert.ok(communityCare?.technologies.includes("Flutter"));

  for (const skill of SKILLS) {
    assert.ok(categoryIds.has(skill.categoryId), `Bad category on ${skill.id}`);
    for (const rel of skill.relatedIds) {
      assert.ok(skillIds.has(rel), `Missing related skill ${rel} on ${skill.id}`);
    }
    for (const proj of skill.linkedProjects) {
      assert.ok(projectIds.has(proj), `Missing project ${proj} on ${skill.id}`);
    }
    for (const exp of skill.linkedExperience) {
      assert.ok(expIds.has(exp), `Missing experience ${exp} on ${skill.id}`);
    }
  }

  const serialized = JSON.stringify({
    IDENTITY,
    SKILL_CATEGORIES,
    SKILLS,
    EXPERIENCE,
    EDUCATION,
    PROJECTS,
  });
  assert.doesNotMatch(serialized, /pending verification|verification pending/i);
  assert.doesNotMatch(serialized, /\u2014/);
  assert.equal(CONTACT_LINKS.length, 5);
});
