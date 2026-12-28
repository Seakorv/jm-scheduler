// Claude generated tests
import { describe, expect, it } from "vitest";
import example from "../../../examples/2026.jvms.json";
import type { Project } from "../model/generated";
import { isAreaNameTaken } from "./isAreaNameTaken";

const project: Project = {
  ...(example as Project),
  areas: [
    { id: "palokka", name: "Palokka" },
    { id: "kuokkala", name: " Kuokkala " },
  ],
};

describe("isAreaNameTaken", () => {
  it.each(["Palokka", "palokka", "PALOKKA", "  palokka  "])(
    "finds Palokka when the name is '%s'",
    (name) => {
      expect(isAreaNameTaken(project, name)).toBe(true);
    },
  );

  it("ignores spaces around the saved name too", () => {
    expect(isAreaNameTaken(project, "Kuokkala")).toBe(true);
  });

  it.each(["Lutakko", "Palo", "Palokka 2"])(
    "allows the new name '%s'",
    (name) => {
      expect(isAreaNameTaken(project, name)).toBe(false);
    },
  );

  it("ignores the area that is being renamed", () => {
    expect(isAreaNameTaken(project, "PALOKKA", "palokka")).toBe(false);
  });

  it("still finds another area with the name when renaming", () => {
    expect(isAreaNameTaken(project, "Palokka", "kuokkala")).toBe(true);
  });

  it("allows any name when there are no areas", () => {
    expect(isAreaNameTaken({ ...project, areas: [] }, "Palokka")).toBe(false);
  });
});
