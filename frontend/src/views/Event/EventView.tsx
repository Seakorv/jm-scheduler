import { useTranslation } from "react-i18next";
import { useProjectStore } from "../../store/projectStore";
import { formatEventDate } from "../../utils/formatEventDate";
import { EventSettingsForm } from "../../components/EventSettingsForm/EventSettingsForm";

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

  return (
    <div>
      <h2>{t("event.title")}</h2>
      <p>{t("event.date", { date: formatEventDate(project.eventDate) })}</p>
      <EventSettingsForm project={project}></EventSettingsForm>
    </div>
  );
}
