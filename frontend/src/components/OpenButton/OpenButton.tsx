import { Button } from "../Button/Button";
import { useTranslation } from "react-i18next";
import { fileOpen } from "browser-fs-access";
import { validateProject } from "../../api";
import { useMutation } from "@tanstack/react-query";
import { useProjectStore } from "../../store/projectStore";
import { useNavigate } from "react-router";
import { useToastStore } from "../../store/toastStore";
import { errorMessageKey } from "../../utils/errorMessage";

export function OpenButton() {
  const { t } = useTranslation();
  const setProject = useProjectStore((s) => s.setProject);
  const navigate = useNavigate();
  const showToast = useToastStore((s) => s.showToast);

  const mutation = useMutation({
    mutationFn: validateProject,
    onSuccess: async (project) => {
      setProject(project);
      await navigate("/event");
    },
    onError: (error) => showToast(t(errorMessageKey(error))),
  });

  const handleClick = async () => {
    let loadedFile;

    try {
      loadedFile = await fileOpen({
        extensions: [".json"],
        mimeTypes: ["application/json"],
        description: t("open.description"),
      });
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError")) {
        showToast(t(errorMessageKey(error)));
      }
      return;
    }

    const projectText = await loadedFile.text();
    mutation.mutate(projectText);
  };

  return (
    <Button
      type="button"
      onClick={() => void handleClick()}
      disabled={mutation.isPending}
    >
      {t("open.open")}
    </Button>
  );
}
