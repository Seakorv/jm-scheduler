import styles from "./FormField.module.css";

type FormFieldProps = {
  label: string;
  error?: string;
  children: React.ReactNode;
};

export function FormField({ label, error, children }: FormFieldProps) {
  return (
    <label className={styles.field}>
      {label}
      {children}
      {error && <p className={styles.error}>{error}</p>}
    </label>
  );
}
