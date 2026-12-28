import { useState } from "react";
import type { Area } from "../../model/generated";
import { Button } from "../Button/Button";
import { useTranslation } from "react-i18next";
import { EditAreaForm } from "./EditAreaForm";

type AreaRowProps = {
  area: Area;
};

export function AreaRow({ area }: AreaRowProps) {
  const [editing, setEditing] = useState(false);
  const { t } = useTranslation();

  return (
    <li>
      {editing ? (
        <EditAreaForm area={area} onClose={() => setEditing(false)} />
      ) : (
        <>
          {area.name}
          <Button type="button" onClick={() => setEditing(true)} size="sm">
            {t("area.edit")}
          </Button>
        </>
      )}
    </li>
  );
}
