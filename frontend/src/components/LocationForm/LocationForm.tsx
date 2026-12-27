import { useTranslation } from "react-i18next";
import type { Location } from "../../model/generated";
import styles from "./LocationForm.module.css";
import { requiredText } from "../../utils/schemas";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormField } from "../FormField/FormField";
import { Button } from "../Button/Button";
import { useProjectStore } from "../../store/projectStore";

const locationFormSchema = z.object({
  name: requiredText,
  address: requiredText,
});

type LocationFormValues = z.infer<typeof locationFormSchema>;

type LocationFormProps = {
  title: string;
  location: Location;
};

export function LocationForm({ title, location }: LocationFormProps) {
  const { t } = useTranslation();
  const updateLocation = useProjectStore((s) => s.updateLocation);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LocationFormValues>({
    resolver: zodResolver(locationFormSchema),
    values: {
      name: location.name,
      address: location.address,
    },
  });

  function onValid(data: LocationFormValues) {
    updateLocation(location.id, data);
  }

  return (
    <form
      className={styles.form}
      onSubmit={(e) => void handleSubmit(onValid)(e)}
      noValidate
    >
      <fieldset className={styles.input}>
        <legend>{title}</legend>
        <FormField label={t("location.name")} error={errors.name?.message}>
          <input {...register("name")} />
        </FormField>
        <FormField
          label={t("location.address")}
          error={errors.address?.message}
        >
          <input {...register("address")} />
        </FormField>
        <Button type="submit">{t("location.update")}</Button>
      </fieldset>
    </form>
  );
}
