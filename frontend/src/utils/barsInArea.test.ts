// Claude generated tests
import { describe, expect, it } from "vitest";
import example from "../../../examples/2026.jvms.json";
import type { Project } from "../model/generated";
import { barsInArea } from "./barsInArea";

const project = example as Project;

/** The names of the bars in the area with this name. */
function barNames(areaName: string) {
  const area = project.areas.find((area) => area.name === areaName);
  if (!area) throw new Error(`no area named ${areaName}`);
  return barsInArea(project, area.id).map((bar) => bar.name);
}

describe("barsInArea", () => {
  it("returns every bar in the area", () => {
    expect(barNames("Keskusta")).toEqual(["Teerenpeli", "Cheers", "DeLorean"]);
  });

  it("returns a single bar as a list too", () => {
    expect(barNames("Lutakko")).toEqual(["Hiisi"]);
  });

  it("returns an empty list for an area without bars", () => {
    const withEmptyArea: Project = {
      ...project,
      areas: [...project.areas, { id: "empty-area", name: "Tyhjä" }],
    };

    expect(barsInArea(withEmptyArea, "empty-area")).toEqual([]);
  });

  it("puts every bar in exactly one area, and never the start or end", () => {
    const found = project.areas.flatMap((area) => barsInArea(project, area.id));
    const bars = project.locations.filter(
      (location) => location.kind.type === "bar",
    );

    expect(found).toHaveLength(bars.length);
    expect(new Set(found)).toEqual(new Set(bars));
  });
});
