import { useTranslation } from "react-i18next";

export function ExportView() {
  const { t } = useTranslation();

  return <h2>{t("export.title")}</h2>;
}
