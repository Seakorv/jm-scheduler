// Claude generated tests
import { version } from "uuid";
import { beforeEach, describe, expect, it } from "vitest";
import example from "../../../examples/2026.jvms.json";
import type { Area, Project } from "../model/generated";
import { findLocation } from "../utils/findLocation";
import { useProjectStore } from "./projectStore";

/** A fresh copy each time, so no test can affect another through the shared JSON import. */
function exampleProject(): Project {
  return structuredClone(example) as Project;
}

/** The current project, failing the test if there is none. */
function currentProject(): Project {
  const { project } = useProjectStore.getState();
  if (!project) throw new Error("store has no project");
  return project;
}

/** The area with this name, failing the test if there is none. */
function findArea(project: Project, name: string): Area {
  const area = project.areas.find((area) => area.name === name);
  if (!area) throw new Error(`no area named ${name}`);
  return area;
}

beforeEach(() => {
  useProjectStore.setState(useProjectStore.getInitialState(), true);
});

describe("projectStore", () => {
  it("starts without a project", () => {
    expect(useProjectStore.getState().project).toBeNull();
  });

  it("setProject stores the project", () => {
    const project = exampleProject();

    useProjectStore.getState().setProject(project);

    expect(currentProject()).toEqual(project);
  });

  it("setName changes the name", () => {
    useProjectStore.getState().setProject(exampleProject());

    useProjectStore.getState().setName("Uusi nimi");

    expect(currentProject().name).toBe("Uusi nimi");
  });

  it("setLineDuration changes the line duration setting", () => {
    useProjectStore.getState().setProject(exampleProject());

    useProjectStore.getState().setLineDuration(240);

    expect(currentProject().settings.lineDuration).toBe(240);
  });

  it("actions do nothing without a project", () => {
    useProjectStore.getState().setName("Uusi nimi");
    useProjectStore.getState().setLineDuration(240);
    useProjectStore.getState().updateEventSettings({
      name: "Uusi nimi",
      settings: { lineDuration: 240, stopsPerLine: 4 },
    });
    useProjectStore
      .getState()
      .updateLocation("some-id", { name: "Uusi", address: "Uusikatu 1" });
    useProjectStore.getState().addArea("Uusi alue");
    useProjectStore.getState().renameArea("some-id", "Uusi alue");
    useProjectStore.getState().deleteArea("some-id");

    expect(useProjectStore.getState().project).toBeNull();
  });

  it("updates create a new project and keep the old one unchanged", () => {
    useProjectStore.getState().setProject(exampleProject());
    const before = currentProject();
    const oldName = before.name;

    useProjectStore.getState().setName("Uusi nimi");
    const after = currentProject();

    expect(after).not.toBe(before);
    expect(before.name).toBe(oldName);
    expect(after.settings).toBe(before.settings);
    expect(after.lines).toBe(before.lines);
  });

  it("setLineDuration only replaces the parts on the path to the change", () => {
    useProjectStore.getState().setProject(exampleProject());
    const before = currentProject();

    useProjectStore.getState().setLineDuration(240);
    const after = currentProject();

    expect(after.settings).not.toBe(before.settings);
    expect(before.settings.lineDuration).toBe(300);
    expect(after.settings.barThresholds).toBe(before.settings.barThresholds);
    expect(after.locations).toBe(before.locations);
  });

  it("updateEventSettings changes the name, line duration and stops per line", () => {
    useProjectStore.getState().setProject(exampleProject());

    useProjectStore.getState().updateEventSettings({
      name: "Uusi nimi",
      settings: { lineDuration: 240, stopsPerLine: 4 },
    });

    const project = currentProject();
    expect(project.name).toBe("Uusi nimi");
    expect(project.settings.lineDuration).toBe(240);
    expect(project.settings.stopsPerLine).toBe(4);
  });

  it("updateEventSettings leaves the other settings and the old project unchanged", () => {
    useProjectStore.getState().setProject(exampleProject());
    const before = currentProject();

    useProjectStore.getState().updateEventSettings({
      name: "Uusi nimi",
      settings: { lineDuration: 240, stopsPerLine: 4 },
    });
    const after = currentProject();

    expect(after.settings).toEqual({
      ...before.settings,
      lineDuration: 240,
      stopsPerLine: 4,
    });
    expect(before.name).not.toBe("Uusi nimi");
    expect(before.settings.lineDuration).toBe(300);
    expect(after.lines).toBe(before.lines);
  });

  it("updateLocation changes the name and address of the given location", () => {
    useProjectStore.getState().setProject(exampleProject());
    const { startLocationId } = currentProject();

    useProjectStore.getState().updateLocation(startLocationId, {
      name: "Uusi lähtö",
      address: "Uusikatu 1, 40100 Jyväskylä",
    });

    const start = findLocation(currentProject(), startLocationId);
    expect(start?.name).toBe("Uusi lähtö");
    expect(start?.address).toBe("Uusikatu 1, 40100 Jyväskylä");
  });

  it("updateLocation leaves everything else unchanged", () => {
    useProjectStore.getState().setProject(exampleProject());
    const before = currentProject();
    const details = { name: "Uusi lähtö", address: "Uusikatu 1" };

    useProjectStore.getState().updateLocation(before.startLocationId, details);

    expect(currentProject()).toEqual({
      ...before,
      locations: before.locations.map((location) =>
        location.id === before.startLocationId
          ? { ...location, ...details }
          : location,
      ),
    });
  });

  it("updateLocation does nothing with an unknown id", () => {
    useProjectStore.getState().setProject(exampleProject());
    const before = currentProject();

    useProjectStore
      .getState()
      .updateLocation("unknown-id", { name: "Uusi", address: "Uusikatu 1" });

    expect(currentProject()).toEqual(before);
  });

  it("addArea adds the area to the end and keeps the old ones", () => {
    useProjectStore.getState().setProject(exampleProject());
    const before = currentProject();

    useProjectStore.getState().addArea("Uusi alue");

    const { areas } = currentProject();
    expect(areas.slice(0, -1)).toEqual(before.areas);
    expect(areas.at(-1)?.name).toBe("Uusi alue");
  });

  it("addArea gives every area its own version 7 id", () => {
    useProjectStore.getState().setProject({ ...exampleProject(), areas: [] });

    useProjectStore.getState().addArea("Eka");
    useProjectStore.getState().addArea("Toka");

    const ids = currentProject().areas.map((area) => area.id);
    expect(ids).toHaveLength(2);
    expect(ids[0]).not.toBe(ids[1]);
    expect(ids.map((id) => version(id))).toEqual([7, 7]);
  });

  it("renameArea changes only the name of the given area", () => {
    useProjectStore.getState().setProject(exampleProject());
    const before = currentProject();
    const { id } = findArea(before, "Kuokkala");

    useProjectStore.getState().renameArea(id, "Uusi nimi");

    expect(currentProject()).toEqual({
      ...before,
      areas: before.areas.map((area) =>
        area.id === id ? { id, name: "Uusi nimi" } : area,
      ),
    });
  });

  it("renameArea does nothing with an unknown id", () => {
    useProjectStore.getState().setProject(exampleProject());
    const before = currentProject();

    useProjectStore.getState().renameArea("unknown-id", "Uusi nimi");

    expect(currentProject()).toEqual(before);
  });

  it("deleteArea removes only the given area", () => {
    useProjectStore.getState().setProject(exampleProject());
    const before = currentProject();
    const { id } = findArea(before, "Kuokkala");

    useProjectStore.getState().deleteArea(id);

    expect(currentProject()).toEqual({
      ...before,
      areas: before.areas.filter((area) => area.id !== id),
    });
    expect(currentProject().areas).toHaveLength(before.areas.length - 1);
  });

  it("deleteArea does nothing with an unknown id", () => {
    useProjectStore.getState().setProject(exampleProject());
    const before = currentProject();

    useProjectStore.getState().deleteArea("unknown-id");

    expect(currentProject()).toEqual(before);
  });
});
