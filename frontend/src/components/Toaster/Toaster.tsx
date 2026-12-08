import styles from "./Toaster.module.css";
import { Toast } from "radix-ui";
import { useTranslation } from "react-i18next";
import { useToastStore } from "../../store/toastStore";

export function Toaster() {
  const { t } = useTranslation();
  const toasts = useToastStore((s) => s.toasts);
  const dismissToast = useToastStore((s) => s.dismissToast);

  return (
    <Toast.Provider>
      {toasts.map((toast) => (
        <Toast.Root
          className={styles.toast}
          key={toast.id}
          onOpenChange={(open) => {
            if (!open) {
              dismissToast(toast.id);
            }
          }}
          type="foreground"
        >
          <Toast.Description>{toast.message}</Toast.Description>
          <Toast.Close className={styles.close}>
            {t("toaster.close")}
          </Toast.Close>
        </Toast.Root>
      ))}
      <Toast.Viewport className={styles.viewport} />
    </Toast.Provider>
  );
}
