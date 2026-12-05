import { useState } from "react";
import { Dialog } from "radix-ui";
import { useTranslation } from "react-i18next";
import { Button } from "../Button/Button";
import styles from "./NewProjectDialog.module.css";
import { useProjectStore } from "../../store/projectStore";
import { useNavigate } from "react-router";
import { newProject } from "../../api";
import { useMutation } from "@tanstack/react-query";
import { defaultEventDate } from "../../utils/eventDate";

export function NewProjectDialog() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [eventDate, setEventDate] = useState(defaultEventDate());

  const { t } = useTranslation();

  const setProject = useProjectStore((s) => s.setProject);
  const navigate = useNavigate();
  const mutation = useMutation({
    mutationFn: newProject,
    onSuccess: async (project) => {
      setProject(project);
      handleOpenChange(false);
      await navigate("/event");
    },
  });

  function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    mutation.mutate({ name, eventDate });
  }

  function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen);
    if (!nextOpen) {
      setName("");
      setEventDate(defaultEventDate());
      mutation.reset();
    }
  }

  return (
    <Dialog.Root open={open} onOpenChange={handleOpenChange}>
      <Dialog.Trigger asChild>
        <Button>{t("newProject.open")}</Button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className={styles.overlay} />
        <Dialog.Content className={styles.content}>
          <Dialog.Title className={styles.title}>
            {t("newProject.title")}
          </Dialog.Title>

          <form className={styles.form} onSubmit={handleSubmit}>
            <label className={styles.field}>
              {t("newProject.name")}
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </label>

            <label className={styles.field}>
              {t("newProject.date")}
              <input
                type="date"
                value={eventDate}
                onChange={(e) => setEventDate(e.target.value)}
                required
              />
            </label>
            {mutation.error && (
              <p className={styles.error}>{mutation.error.message}</p>
            )}
            <div className={styles.actions}>
              <Dialog.Close asChild>
                <Button type="button">{t("newProject.cancel")}</Button>
              </Dialog.Close>
              <Button type="submit" disabled={mutation.isPending}>
                {t("newProject.create")}
              </Button>
            </div>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
