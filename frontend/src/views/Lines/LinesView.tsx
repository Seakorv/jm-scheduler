import { useTranslation } from "react-i18next";

export function LinesView() {
  const { t } = useTranslation();

  return <h2>{t("lines.title")}</h2>;
}
