import { useTranslation } from "react-i18next";
import { useProjectStore } from "../../store/projectStore";
import { formatEventDate } from "../../utils/formatEventDate";
import { EventSettingsForm } from "../../components/EventSettingsForm/EventSettingsForm";
import { LocationForm } from "../../components/LocationForm/LocationForm";
import { findLocation } from "../../utils/findLocation";
import { AreaList } from "../../components/AreaList/AreaList";
import { BarsTable } from "../../components/BarsTable/BarsTable";

export function EventView() {
  const { t } = useTranslation();
  const project = useProjectStore((s) => s.project);

  if (project === null) {
    return (
      <div>
        <h2>{t("event.title")}</h2>
        <p>{t("event.noProject")}</p>
      </div>
    );
  }

  const start = findLocation(project, project.startLocationId);
  const end = findLocation(project, project.endLocationId);

  return (
    <div>
      <h2>{t("event.title")}</h2>
      <p>{t("event.date", { date: formatEventDate(project.eventDate) })}</p>
      <EventSettingsForm project={project}></EventSettingsForm>
      {start && <LocationForm title={t("location.start")} location={start} />}
      {end && <LocationForm title={t("location.end")} location={end} />}
      <AreaList project={project} />
      <BarsTable project={project} />
    </div>
  );
}
