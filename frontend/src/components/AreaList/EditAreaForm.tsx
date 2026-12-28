import { useTranslation } from "react-i18next";
import styles from "./AreaList.module.css";
import type { Area } from "../../model/generated";
import { useForm } from "react-hook-form";
import { areaFormSchema, type AreaFormValues } from "./areaFormSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "../Button/Button";
import { useProjectStore } from "../../store/projectStore";
import { barsInArea } from "../../utils/barsInArea";
import { isAreaNameTaken } from "../../utils/isAreaNameTaken";

type EditAreaFormProps = {
  area: Area;
  onClose: () => void;
};

export function EditAreaForm({ area, onClose }: EditAreaFormProps) {
  const { t } = useTranslation();
  const renameArea = useProjectStore((s) => s.renameArea);
  const deleteArea = useProjectStore((s) => s.deleteArea);
  const project = useProjectStore((s) => s.project);

  const {
    register,
    setError,
    handleSubmit,
    formState: { errors },
  } = useForm<AreaFormValues>({
    resolver: zodResolver(areaFormSchema),
    defaultValues: { name: area.name },
  });

  function onValid(data: AreaFormValues) {
    if (project && isAreaNameTaken(project, data.name, area.id)) {
      setError("name", { message: t("area.nameTaken") });
      return;
    }
    renameArea(area.id, data.name);
    onClose();
  }

  function handleDelete() {
    if (project) {
      const areaBars = barsInArea(project, area.id);
      if (areaBars.length !== 0) {
        const barNames = areaBars.map((bar) => bar.name).join(", ");
        setError("root", { message: t("area.inUse", { names: barNames }) });
      } else {
        deleteArea(area.id);
      }
    }
  }

  return (
    <form
      className={styles.editForm}
      onSubmit={(e) => void handleSubmit(onValid)(e)}
      noValidate
    >
      <input aria-label={t("area.label")} autoFocus {...register("name")} />
      <Button type="submit" size="sm">
        {t("area.update")}
      </Button>
      <Button type="button" onClick={onClose} size="sm">
        {t("area.cancel")}
      </Button>
      <Button type="button" size="sm" onClick={handleDelete}>
        {t("area.delete")}
      </Button>
      {errors.name && <p className={styles.error}>{errors.name?.message}</p>}
      {errors.root && <p className={styles.error}>{errors.root?.message}</p>}
    </form>
  );
}
