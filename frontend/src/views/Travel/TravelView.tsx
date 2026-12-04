import { useTranslation } from "react-i18next";

export function TravelView() {
  const { t } = useTranslation();

  return <h2>{t("travel.title")}</h2>;
}
