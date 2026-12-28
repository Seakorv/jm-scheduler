import type { AreaId, Project } from "../model/generated";

export function isAreaNameTaken(
  project: Project,
  name: string,
  ignoreId?: AreaId,
) {
  return project.areas.some(
    (area) =>
      area.name.trim().toLowerCase() === name.trim().toLowerCase() &&
      area.id !== ignoreId,
  );
}
