// Claude generated tests
import { beforeEach, describe, expect, it } from "vitest";
import example from "../../../examples/2026.jvms.json";
import type { Project } from "../model/generated";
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
});
