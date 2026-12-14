import type { Project } from "../../model/generated";
import { useForm, type FieldErrors } from "react-hook-form";
import styles from "./EventSettingsForm.module.css";
import { useTranslation } from "react-i18next";
import { Button } from "../Button/Button";
import { z } from "zod";
import i18n from "../../i18n";
import { zodResolver } from "@hookform/resolvers/zod";
import { useProjectStore } from "../../store/projectStore";
import {
  Disclosure,
  Heading,
  Button as AriaButton,
  DisclosurePanel,
} from "react-aria-components";
import { FormField } from "../FormField/FormField";
import { useState } from "react";

const positiveInt = z
  .number({ error: () => i18n.t("validation.wholeNumber") })
  .int({ error: () => i18n.t("validation.wholeNumber") })
  .min(1, { error: () => i18n.t("validation.atLeastOne") });

const nonNegativeInt = z
  .number({ error: () => i18n.t("validation.wholeNumber") })
  .int({ error: () => i18n.t("validation.wholeNumber") })
  .min(0, { error: () => i18n.t("validation.nonZero") });

const percent = nonNegativeInt.max(100, {
  error: () => i18n.t("validation.percent"),
});

const departureStep = positiveInt.multipleOf(5, {
  error: () => i18n.t("validation.multipleOfFive"),
});

const eventSettingsSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, { error: () => i18n.t("validation.required") }),
  settings: z
    .object({
      lineDuration: positiveInt,
      stopsPerLine: positiveInt,
      defaultStay: positiveInt,
      stayMinSoft: nonNegativeInt,
      stayMaxSoft: nonNegativeInt,
      roundingStep: positiveInt,
      barGapTime: nonNegativeInt,
      sameAreaMinTravel: nonNegativeInt,
      departureStep,
      barThresholds: z
        .object({
          minor: percent,
          warning: percent,
          block: percent,
          simultaneousLeeway: nonNegativeInt,
        })
        .refine((thresholds) => thresholds.minor <= thresholds.warning, {
          error: () => i18n.t("validation.thresholds.minorBigger"),
          path: ["warning"],
        })
        .refine((thresholds) => thresholds.warning <= thresholds.block, {
          error: () => i18n.t("validation.thresholds.warningBigger"),
          path: ["block"],
        }),
    })
    .refine((settings) => settings.stayMinSoft <= settings.stayMaxSoft, {
      error: () => i18n.t("validation.minSoftBigger"),
      path: ["stayMaxSoft"],
    }),
});

type EventFormValues = z.infer<typeof eventSettingsSchema>;
type EventSettingsFormProps = { project: Project };

export function EventSettingsForm({ project }: EventSettingsFormProps) {
  const { t } = useTranslation();
  const updateEventSettings = useProjectStore((s) => s.updateEventSettings);
  const [advancedOpen, setAdvancedOpen] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<EventFormValues>({
    resolver: zodResolver(eventSettingsSchema),
    values: {
      name: project.name,
      settings: project.settings,
    },
  });

  function onValid(data: EventFormValues) {
    updateEventSettings(data);
  }

  function onInvalid(formErrors: FieldErrors<EventFormValues>) {
    const hasAdvancedError = Object.keys(formErrors.settings ?? {}).some(
      (key) => key !== "lineDuration" && key !== "stopsPerLine",
    );

    if (hasAdvancedError) setAdvancedOpen(true);
  }

  return (
    <form
      className={styles.form}
      onSubmit={(e) => void handleSubmit(onValid, onInvalid)(e)}
      noValidate
    >
      <FormField label={t("event.settings.name")} error={errors.name?.message}>
        <input {...register("name")} />
      </FormField>
      <FormField
        label={t("event.settings.lineDuration")}
        error={errors.settings?.lineDuration?.message}
      >
        <input
          type="number"
          {...register("settings.lineDuration", { valueAsNumber: true })}
        />
      </FormField>
      <FormField
        label={t("event.settings.stopsPerLine")}
        error={errors.settings?.stopsPerLine?.message}
      >
        <input
          type="number"
          {...register("settings.stopsPerLine", { valueAsNumber: true })}
        />
      </FormField>
      <Disclosure
        className={styles.advanced}
        isExpanded={advancedOpen}
        onExpandedChange={setAdvancedOpen}
      >
        <Heading level={3}>
          <AriaButton slot="trigger" className={styles.trigger}>
            {t("event.settings.advanced")}
          </AriaButton>
        </Heading>
        <DisclosurePanel className={styles.panel}>
          <FormField
            label={t("event.settings.defaultStay")}
            error={errors.settings?.defaultStay?.message}
          >
            <input
              type="number"
              {...register("settings.defaultStay", { valueAsNumber: true })}
            />
          </FormField>
          <FormField
            label={t("event.settings.stayMinSoft")}
            error={errors.settings?.stayMinSoft?.message}
          >
            <input
              type="number"
              {...register("settings.stayMinSoft", { valueAsNumber: true })}
            />
          </FormField>
          <FormField
            label={t("event.settings.stayMaxSoft")}
            error={errors.settings?.stayMaxSoft?.message}
          >
            <input
              type="number"
              {...register("settings.stayMaxSoft", { valueAsNumber: true })}
            />
          </FormField>
          <FormField
            label={t("event.settings.roundingStep")}
            error={errors.settings?.roundingStep?.message}
          >
            <input
              type="number"
              {...register("settings.roundingStep", { valueAsNumber: true })}
            />
          </FormField>
          <FormField
            label={t("event.settings.barGapTime")}
            error={errors.settings?.barGapTime?.message}
          >
            <input
              type="number"
              {...register("settings.barGapTime", { valueAsNumber: true })}
            />
          </FormField>
          <FormField
            label={t("event.settings.sameAreaMinTravel")}
            error={errors.settings?.sameAreaMinTravel?.message}
          >
            <input
              type="number"
              {...register("settings.sameAreaMinTravel", {
                valueAsNumber: true,
              })}
            />
          </FormField>
          <FormField
            label={t("event.settings.departureStep")}
            error={errors.settings?.departureStep?.message}
          >
            <input
              type="number"
              step={5}
              {...register("settings.departureStep", {
                valueAsNumber: true,
              })}
            />
          </FormField>
          <fieldset className={styles.thresholds}>
            <legend>{t("event.settings.barThresholds.title")}</legend>
            <FormField
              label={t("event.settings.barThresholds.minor")}
              error={errors.settings?.barThresholds?.minor?.message}
            >
              <input
                type="number"
                {...register("settings.barThresholds.minor", {
                  valueAsNumber: true,
                })}
              />
            </FormField>
            <FormField
              label={t("event.settings.barThresholds.warning")}
              error={errors.settings?.barThresholds?.warning?.message}
            >
              <input
                type="number"
                {...register("settings.barThresholds.warning", {
                  valueAsNumber: true,
                })}
              />
            </FormField>
            <FormField
              label={t("event.settings.barThresholds.block")}
              error={errors.settings?.barThresholds?.block?.message}
            >
              <input
                type="number"
                {...register("settings.barThresholds.block", {
                  valueAsNumber: true,
                })}
              />
            </FormField>
            <FormField
              label={t("event.settings.barThresholds.simultaneousLeeway")}
              error={
                errors.settings?.barThresholds?.simultaneousLeeway?.message
              }
            >
              <input
                type="number"
                {...register("settings.barThresholds.simultaneousLeeway", {
                  valueAsNumber: true,
                })}
              />
            </FormField>
          </fieldset>
        </DisclosurePanel>
      </Disclosure>
      <Button type="submit">{t("event.settings.update")}</Button>
    </form>
  );
}
