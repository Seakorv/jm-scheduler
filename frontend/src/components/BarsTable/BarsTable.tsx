import { useTranslation } from "react-i18next";
import i18n from "../../i18n";
import type { Project } from "../../model/generated";
import { barRows, type BarRow } from "../../utils/barRows";
import styles from "./BarsTable.module.css";
import {
  createColumnHelper,
  createSortedRowModel,
  tableFeatures,
  useTable,
  rowSortingFeature,
  type SortFn,
} from "@tanstack/react-table";
import { useMemo } from "react";

type BarsTableProps = {
  project: Project;
};

const features = tableFeatures({
  rowSortingFeature,
  sortedRowModel: createSortedRowModel(),
});

const byText: SortFn<typeof features, BarRow> = (rowA, rowB, columnId) =>
  rowA
    .getValue<string>(columnId)
    .localeCompare(rowB.getValue<string>(columnId), i18n.language);

const columnHelper = createColumnHelper<typeof features, BarRow>();

const columns = columnHelper.columns([
  columnHelper.accessor("name", {
    header: () => i18n.t("barTable.name"),
    sortFn: byText,
  }),
  columnHelper.accessor("address", {
    header: () => i18n.t("barTable.address"),
    sortFn: byText,
  }),
  columnHelper.accessor("area", {
    header: () => i18n.t("barTable.area"),
    sortFn: byText,
  }),
  columnHelper.accessor("capacity", {
    header: () => i18n.t("barTable.capacity"),
  }),
  columnHelper.accessor("notes", {
    header: () => i18n.t("barTable.notes"),
    enableSorting: false,
  }),
]);

const ariaSort = { asc: "ascending", desc: "descending" } as const;

export function BarsTable({ project }: BarsTableProps) {
  const { t } = useTranslation();
  const rows = useMemo(() => barRows(project), [project]);
  const table = useTable({
    features,
    columns,
    data: rows,
    getRowId: (row) => row.id,
  });

  return (
    <section className={styles.section}>
      <h2>{t("barTable.header")}</h2>
      <table className={styles.table}>
        <thead>
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => {
                const sorted = header.column.getIsSorted();
                return (
                  <th
                    key={header.id}
                    aria-sort={sorted ? ariaSort[sorted] : undefined}
                  >
                    {header.column.getCanSort() ? (
                      <button
                        className={styles.sortButton}
                        type="button"
                        onClick={header.column.getToggleSortingHandler()}
                      >
                        <table.FlexRender header={header} />
                      </button>
                    ) : (
                      <table.FlexRender header={header} />
                    )}
                  </th>
                );
              })}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id}>
              {row.getAllCells().map((cell) => (
                <td key={cell.id}>
                  <table.FlexRender cell={cell} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
