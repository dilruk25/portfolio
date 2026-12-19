import { describe, expect, it } from "vitest";
import {
  ALLOWED_COMMANDS,
  executeTerminalCommand,
  getMatchingCommands,
} from "./TerminalCommands";

describe("TerminalCommands", () => {
  it("executes every command on the explicit allowlist safely", () => {
    for (const cmd of ALLOWED_COMMANDS) {
      const result = executeTerminalCommand(`  ${cmd.toUpperCase()}  `);
      if (cmd === "clear") {
        expect(result.kind).toBe("clear");
      } else if (cmd === "exit") {
        expect(result.kind).toBe("exit");
      } else {
        expect(result.kind).toBe("output");
        if (result.kind === "output") {
          expect(result.lines.length).toBeGreaterThan(0);
        }
      }
    }
  });

  it("rejects arbitrary shell or unsafe commands", () => {
    const result = executeTerminalCommand("rm -rf / && process.env");
    expect(result.kind).toBe("error");
    if (result.kind === "error") {
      expect(result.lines[0]?.text).toMatch(/Safe allowlist only/);
    }
  });

  it("returns help hint on empty input", () => {
    const result = executeTerminalCommand("   ");
    expect(result.kind).toBe("output");
    if (result.kind === "output") {
      expect(result.lines[0]?.text).toMatch(/help/);
    }
  });

  it("includes Mahinda College in education output", () => {
    const result = executeTerminalCommand("education");
    expect(result.kind).toBe("output");
    if (result.kind === "output") {
      expect(result.lines.some((l) => l.text.includes("Mahinda College"))).toBe(
        true
      );
    }
  });

  it("matches command prefixes for autocomplete", () => {
    expect(getMatchingCommands("ex")).toEqual(["experience", "exit"]);
    expect(getMatchingCommands("mu")).toEqual(["music"]);
    expect(getMatchingCommands("")).toEqual([...ALLOWED_COMMANDS]);
  });
});
