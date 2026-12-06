import { useTranslation } from "react-i18next";
import type { Severity } from "../../model/generated";
import { useEvaluation } from "../../hooks/useEvaluation";
import styles from "./ViolationBadge.module.css";

const severities: Severity[] = ["block", "warning", "slight"];

const icons: Record<Severity, string> = {
  block: "✖",
  warning: "⚠",
  slight: "●",
};

export function ViolationBadge() {
  const { t } = useTranslation();
  const { data } = useEvaluation();

  if (data == null) {
    return null;
  }

  if (data.violations.length === 0) {
    return <div className={styles.badge}>{t("violationBadge.none")}</div>;
  }

  const counts: Record<Severity, number> = {
    block: 0,
    warning: 0,
    slight: 0,
  };

  for (const violation of data.violations) {
    counts[violation.severity] += 1;
  }

  return (
    <div className={styles.badge}>
      {severities
        .filter((s) => counts[s] > 0)
        .map((s) => (
          <span key={s}>
            <span aria-hidden="true" className={styles[s]}>
              {icons[s]}
            </span>
            {t(`violationBadge.${s}`, { count: counts[s] })}
          </span>
        ))}
    </div>
  );
}
