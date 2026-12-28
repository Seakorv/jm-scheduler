import { useTranslation } from "react-i18next";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormField } from "../FormField/FormField";
import styles from "./AreaList.module.css";
import { useProjectStore } from "../../store/projectStore";
import { Button } from "../Button/Button";
import { areaFormSchema, type AreaFormValues } from "./areaFormSchema";
import { isAreaNameTaken } from "../../utils/isAreaNameTaken";

export function AddAreaForm() {
  const { t } = useTranslation();
  const addArea = useProjectStore((s) => s.addArea);
  const project = useProjectStore((s) => s.project);

  const {
    register,
    setError,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm<AreaFormValues>({
    resolver: zodResolver(areaFormSchema),
    defaultValues: { name: "" },
  });

  function onValid(data: AreaFormValues) {
    if (project && isAreaNameTaken(project, data.name)) {
      setError("name", { message: t("area.nameTaken") });
      return;
    }
    addArea(data.name);
    reset();
  }

  return (
    <form
      className={styles.form}
      onSubmit={(e) => void handleSubmit(onValid)(e)}
      noValidate
    >
      <fieldset className={styles.input}>
        <FormField label={t("area.label")} error={errors.name?.message}>
          <input {...register("name")} />
        </FormField>
        <Button type="submit">{t("area.add")}</Button>
      </fieldset>
    </form>
  );
}
