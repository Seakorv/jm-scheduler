import type { Project } from "../../model/generated";
import { useForm } from "react-hook-form";
import styles from "./EventSettingsForm.module.css";
import { useTranslation } from "react-i18next";
import { Button } from "../Button/Button";
import { z } from "zod";
import i18n from "../../i18n";
import { zodResolver } from "@hookform/resolvers/zod";
import { useProjectStore } from "../../store/projectStore";

const positiveInt = z
  .number({ error: () => i18n.t("validation.wholeNumber") })
  .int({ error: () => i18n.t("validation.wholeNumber") })
  .min(1, { error: () => i18n.t("validation.atLeastOne") });

const eventSettingsSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, { error: () => i18n.t("validation.required") }),
  lineDuration: positiveInt,
  stopsPerLine: positiveInt,
});

type EventFormValues = z.infer<typeof eventSettingsSchema>;
type EventSettingsFormProps = { project: Project };

export function EventSettingsForm({ project }: EventSettingsFormProps) {
  const { t } = useTranslation();
  const updateEventSettings = useProjectStore((s) => s.updateEventSettings);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<EventFormValues>({
    resolver: zodResolver(eventSettingsSchema),
    values: {
      name: project.name,
      lineDuration: project.settings.lineDuration,
      stopsPerLine: project.settings.stopsPerLine,
    },
  });

  function onValid(data: EventFormValues) {
    updateEventSettings(data);
  }

  return (
    <form
      className={styles.form}
      onSubmit={(e) => void handleSubmit(onValid)(e)}
      noValidate
    >
      <label className={styles.field}>
        {t("event.settings.name")}
        <input {...register("name")} />
        {errors.name && <p className={styles.error}>{errors.name.message}</p>}
      </label>
      <label className={styles.field}>
        {t("event.settings.lineDuration")}
        <input
          type="number"
          {...register("lineDuration", { valueAsNumber: true })}
        />
        {errors.lineDuration && (
          <p className={styles.error}>{errors.lineDuration.message}</p>
        )}
      </label>
      <label className={styles.field}>
        {t("event.settings.stopsPerLine")}
        <input
          type="number"
          {...register("stopsPerLine", { valueAsNumber: true })}
        />
        {errors.stopsPerLine && (
          <p className={styles.error}>{errors.stopsPerLine.message}</p>
        )}
      </label>
      <Button type="submit">{t("event.settings.save")}</Button>
    </form>
  );
}
