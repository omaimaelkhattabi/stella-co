import cn from "classnames";

import styles from "./select.module.scss";
import { ComponentPropsWithRef } from "react";

type SelectProps<T extends string> = ComponentPropsWithRef<"select"> & {
  options: {
    label: string;
    value: T;
  }[];
};
export default function Select<T extends string>({ options, className, ...props }: SelectProps<T>) {
  return (
    <select className={cn(styles.select, className)} {...props}>
      {options.map((option) => {
        return (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        );
      })}
    </select>
  );
}
