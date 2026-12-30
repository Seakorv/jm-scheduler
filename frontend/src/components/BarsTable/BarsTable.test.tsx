// Claude generated tests
import fi from "@shared/i18n/fi.json";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import example from "../../../../examples/2026.jvms.json";
import type { Project } from "../../model/generated";
import { barRows } from "../../utils/barRows";
import { BarsTable } from "./BarsTable";

const project = example as Project;
const names = barRows(project).map((row) => row.name);

/** What a column shows from top to bottom, without the heading. */
function columnTexts(heading: string) {
  const index = screen
    .getAllByRole("columnheader")
    .findIndex((header) => header.textContent === heading);
  const [, ...rows] = screen.getAllByRole("row");
  return rows.map(
    (row) => within(row).getAllByRole("cell")[index]?.textContent,
  );
}

async function clickHeading(heading: string) {
  const user = userEvent.setup();
  await user.click(screen.getByRole("button", { name: heading }));
}

function heading(name: string) {
  return screen.getByRole("columnheader", { name });
}

describe("BarsTable", () => {
  it("shows every bar in the project's order at first", () => {
    render(<BarsTable project={project} />);

    expect(columnTexts(fi.barTable.name)).toEqual(names);
  });

  it("shows a bar's own details on its row", () => {
    render(<BarsTable project={project} />);

    const row = screen.getByRole("row", { name: /Teerenpeli/ });
    const texts = within(row)
      .getAllByRole("cell")
      .map((cell) => cell.textContent);
    expect(texts).toEqual([
      "Teerenpeli",
      "Kauppakatu 32, 40100 Jyväskylä",
      "Keskusta",
      "2",
      "",
    ]);
  });

  it("sorts by name: first A to Z, then Z to A, then the original order", async () => {
    render(<BarsTable project={project} />);
    const sorted = names.toSorted((a, b) => a.localeCompare(b, "fi"));

    await clickHeading(fi.barTable.name);
    expect(columnTexts(fi.barTable.name)).toEqual(sorted);
    expect(heading(fi.barTable.name)).toHaveAttribute("aria-sort", "ascending");

    await clickHeading(fi.barTable.name);
    expect(columnTexts(fi.barTable.name)).toEqual(sorted.toReversed());
    expect(heading(fi.barTable.name)).toHaveAttribute(
      "aria-sort",
      "descending",
    );

    await clickHeading(fi.barTable.name);
    expect(columnTexts(fi.barTable.name)).toEqual(names);
    expect(heading(fi.barTable.name)).not.toHaveAttribute("aria-sort");
  });

  it("puts Å, Ä and Ö after Z", async () => {
    const newNames = ["Öylätti", "Zeppelin", "Äijälä", "Ångström"];
    const bars = project.locations.filter(
      (location) => location.kind.type === "bar",
    );
    const locations = newNames.flatMap((name, index) => {
      const bar = bars[index];
      return bar ? [{ ...bar, name }] : [];
    });
    render(<BarsTable project={{ ...project, locations }} />);

    await clickHeading(fi.barTable.name);

    expect(columnTexts(fi.barTable.name)).toEqual([
      "Zeppelin",
      "Ångström",
      "Äijälä",
      "Öylätti",
    ]);
  });

  it("sorts by the area's name", async () => {
    render(<BarsTable project={project} />);
    const areas = barRows(project).map((row) => row.area);

    await clickHeading(fi.barTable.area);

    expect(columnTexts(fi.barTable.area)).toEqual(
      areas.toSorted((a, b) => a.localeCompare(b, "fi")),
    );
  });

  it("sorts capacity from the largest first", async () => {
    render(<BarsTable project={project} />);
    const capacities = barRows(project).map((row) => row.capacity);

    await clickHeading(fi.barTable.capacity);

    expect(columnTexts(fi.barTable.capacity)).toEqual(
      capacities.toSorted((a, b) => b - a).map(String),
    );
  });

  it("only shows one column as sorted at a time", async () => {
    render(<BarsTable project={project} />);

    await clickHeading(fi.barTable.name);
    await clickHeading(fi.barTable.area);

    expect(heading(fi.barTable.name)).not.toHaveAttribute("aria-sort");
    expect(heading(fi.barTable.area)).toHaveAttribute("aria-sort", "ascending");
  });

  it("can't be sorted by notes", () => {
    render(<BarsTable project={project} />);

    expect(heading(fi.barTable.notes)).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: fi.barTable.notes }),
    ).not.toBeInTheDocument();
  });
});
