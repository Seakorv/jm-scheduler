import { useTranslation } from "react-i18next";
import { useParams } from "react-router";

export function LineView() {
  const { t } = useTranslation();
  const { lineId } = useParams();

  return <h2>{t("lines.lineTitle", { id: lineId })}</h2>;
}
