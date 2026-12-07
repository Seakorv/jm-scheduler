// Claude generated tests
import { describe, expect, it } from "vitest";
import { projectFileName } from "./fileName";

describe("projectFileName", () => {
  it("adds the .jvms.json extension", () => {
    expect(projectFileName("Jyväsmetro 2026")).toBe(
      "Jyväsmetro 2026.jvms.json",
    );
  });

  it("trims whitespace from both ends", () => {
    expect(projectFileName("  Jyväsmetro  ")).toBe("Jyväsmetro.jvms.json");
  });

  it("keeps spaces inside the name", () => {
    expect(projectFileName("Kevät bileet")).toBe("Kevät bileet.jvms.json");
  });

  it.each([
    ["/", "a/b"],
    ["\\", "a\\b"],
    [":", "a:b"],
    ["*", "a*b"],
    ["?", "a?b"],
    ['"', 'a"b'],
    ["<", "a<b"],
    [">", "a>b"],
    ["|", "a|b"],
  ])("replaces %s with -", (_char, name) => {
    expect(projectFileName(name)).toBe("a-b.jvms.json");
  });

  it("replaces every forbidden character, not just the first", () => {
    expect(projectFileName("a/b/c")).toBe("a-b-c.jvms.json");
  });

  it("replaces a mix of forbidden characters", () => {
    expect(projectFileName("a:b*c?")).toBe("a-b-c-.jvms.json");
  });

  it("trims before replacing, so outer spaces don't survive", () => {
    expect(projectFileName("  Bileet 1/2  ")).toBe("Bileet 1-2.jvms.json");
  });
});
