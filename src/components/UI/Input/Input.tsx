import cn from "classnames";
import styles from "./input.module.scss";

import { ComponentPropsWithRef } from "react";
import { FieldError } from "react-hook-form";

export type InputProps = ComponentPropsWithRef<"input"> & {
  label: string;
  error: FieldError | undefined;
};

export default function Input({
  id,
  label,
  type = "text",
  error,
  className,
  ...props
}: InputProps & { type?: string }) {
  return (
    <div className={cn(styles.input, className)}>
      <label htmlFor={id} className={styles.input_label}>
        {label}
      </label>
      <input type={type} id={id} className={styles.input_field} autoComplete="off" {...props} />
      {error && <p className={styles.input_error}>{error.message}</p>}
    </div>
  );
}
