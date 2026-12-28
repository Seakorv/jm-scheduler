import { useTranslation } from "react-i18next";
import type { Project } from "../../model/generated";
import { AddAreaForm } from "./AddAreaForm";
import { AreaRow } from "./AreaRow";

type AreaListProps = {
  project: Project;
};

export function AreaList({ project }: AreaListProps) {
  const { t, i18n } = useTranslation();

  const sortedAreas = project.areas.toSorted((a, b) =>
    a.name.localeCompare(b.name, i18n.language),
  );

  return (
    <section>
      <h2>{t("area.heading")}</h2>
      <AddAreaForm />
      {project.areas.length === 0 ? (
        <p>{t("area.noAreas")}</p>
      ) : (
        <ul>
          {sortedAreas.map((area) => (
            <AreaRow key={area.id} area={area} />
          ))}
        </ul>
      )}
    </section>
  );
}
