import { useTranslation } from "react-i18next";
import { useProjectStore } from "../../store/projectStore";
import { Button } from "../Button/Button";
import { fileSave } from "browser-fs-access";
import { projectFileName } from "../../utils/fileName";
import { useToastStore } from "../../store/toastStore";
import { errorMessageKey } from "../../utils/errorMessage";

export function SaveButton() {
  const { t } = useTranslation();
  const project = useProjectStore((s) => s.project);
  const showToast = useToastStore((s) => s.showToast);

  const handleClick = async () => {
    if (project != null) {
      const projectJSON = JSON.stringify(project, null, 2);
      const blob = new Blob([projectJSON], { type: "application/json" });

      try {
        await fileSave(blob, {
          fileName: projectFileName(project.name),
          extensions: [".json"],
          description: t("save.description"),
        });
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        } else {
          showToast(t(errorMessageKey(error)));
        }
      }
    }
  };

  return (
    <Button
      type="button"
      disabled={project === null}
      onClick={() => void handleClick()}
    >
      {t("save.save")}
    </Button>
  );
}
