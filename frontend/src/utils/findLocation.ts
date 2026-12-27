import type { LocationId, Project } from "../model/generated";

export function findLocation(project: Project, locationId: LocationId) {
  return project.locations.find((location) => location.id === locationId);
}
