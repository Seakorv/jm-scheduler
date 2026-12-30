// Claude generated tests
import { describe, expect, it } from "vitest";
import example from "../../../examples/2026.jvms.json";
import type { Location, Project } from "../model/generated";
import { barRows } from "./barRows";

const project = example as Project;

const bar: Location = {
  id: "bar-1",
  name: "Testibaari",
  kind: { type: "bar", capacity: 3, areaId: "area-1", overload: null },
  address: "Testikatu 1",
  coords: null,
  notes: "Sisäpiha",
};

/** The example project with only this bar, in an area called Testialue. */
function projectWith(location: Location): Project {
  return {
    ...project,
    areas: [{ id: "area-1", name: "Testialue" }],
    locations: [location],
  };
}

describe("barRows", () => {
  it("fills every field of the row", () => {
    expect(barRows(projectWith(bar))).toEqual([
      {
        id: "bar-1",
        name: "Testibaari",
        address: "Testikatu 1",
        area: "Testialue",
        capacity: 3,
        notes: "Sisäpiha",
      },
    ]);
  });

  it("gives an empty text when there are no notes", () => {
    const [row] = barRows(projectWith({ ...bar, notes: null }));

    expect(row?.notes).toBe("");
  });

  it("gives an empty text when the area isn't found", () => {
    const [row] = barRows({ ...projectWith(bar), areas: [] });

    expect(row?.area).toBe("");
  });

  it("has every bar in the project's order, without the start and end", () => {
    const ids = barRows(project).map((row) => row.id);

    expect(ids).toEqual(
      project.locations
        .filter((location) => location.kind.type === "bar")
        .map((location) => location.id),
    );
    expect(ids).not.toContain(project.startLocationId);
    expect(ids).not.toContain(project.endLocationId);
  });

  it("returns an empty list when there are no bars", () => {
    expect(barRows({ ...project, locations: [] })).toEqual([]);
  });
});
