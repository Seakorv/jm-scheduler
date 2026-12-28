import styles from "./Button.module.css";
import clsx from "clsx";

type ButtonProps = React.ComponentProps<"button"> & {
  size?: "sm" | "md";
};

export function Button({ size = "md", className, ...props }: ButtonProps) {
  return (
    <button
      className={clsx(styles.button, size === "sm" && styles.small, className)}
      {...props}
    />
  );
}
