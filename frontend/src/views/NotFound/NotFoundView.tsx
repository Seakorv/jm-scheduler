import { useTranslation } from "react-i18next";

export function NotFoundView() {
  const { t } = useTranslation();

  return <h2>{t("notFound.title")}</h2>;
}
