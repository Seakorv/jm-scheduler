import { useTranslation } from "react-i18next";

export function EventView() {
  const { t } = useTranslation();

  return <h2>{t("event.title")}</h2>;
}
