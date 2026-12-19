import { describe, expect, it } from "vitest";
import { resolveTheme } from "./ThemeProvider";

describe("resolveTheme", () => {
  it("resolves system mode using OS color scheme preference", () => {
    expect(resolveTheme("system", true)).toBe("dark");
    expect(resolveTheme("system", false)).toBe("light");
  });

  it("respects explicit light and dark overrides regardless of system preference", () => {
    expect(resolveTheme("light", true)).toBe("light");
    expect(resolveTheme("light", false)).toBe("light");
    expect(resolveTheme("dark", false)).toBe("dark");
    expect(resolveTheme("dark", true)).toBe("dark");
  });
});
