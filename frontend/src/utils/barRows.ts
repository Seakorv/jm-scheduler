import type { LocationId, Project } from "../model/generated";

/// The type which format the rows the Bar table has in event (settings) view.
export type BarRow = {
  id: LocationId;
  name: string;
  address: string;
  area: string;
  capacity: number;
  notes: string;
};

/// Function which takes the project and returns project's bars as an array of BarRows:s
export function barRows(project: Project): BarRow[] {
  const rows: BarRow[] = project.locations.flatMap((bar) => {
    const { kind } = bar;
    if (kind.type !== "bar") return []; // taking only bars
    const areaName = project.areas.find(
      (area) => kind.areaId === area.id,
    )?.name; // area field needs only the name of the area
    return [
      {
        id: bar.id,
        name: bar.name,
        address: bar.address,
        area: areaName ? areaName : "",
        capacity: kind.capacity,
        notes: bar.notes ? bar.notes : "",
      },
    ];
  });

  return rows;
}
