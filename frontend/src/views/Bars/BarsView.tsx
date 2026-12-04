import { useTranslation } from "react-i18next";

export function BarsView() {
  const { t } = useTranslation();

  return <h2>{t("bars.title")}</h2>;
}
