import type { AreaId, Project } from "../model/generated";

export function barsInArea(project: Project, areaId: AreaId) {
  return project.locations.filter(
    (location) =>
      location.kind.type === "bar" && location.kind.areaId === areaId,
  );
}
