import { useTranslation } from "react-i18next";
import { useParams } from "react-router";

export function BarView() {
  const { t } = useTranslation();
  const { barId } = useParams();

  return <h2>{t("bars.barTitle", { id: barId })}</h2>;
}
