import cn from "classnames";

import styles from "./select.module.scss";
import { ComponentPropsWithRef } from "react";

type SelectProps = ComponentPropsWithRef<"select">;
export default function Select({ className, ...props }: SelectProps) {
  return (
    <select className={cn(styles.select, className)} {...props}>
      {SORT_VARIANTS.map((value) => {
        const label = SORT_LABELS[value];
        return (
          <option key={value} value={value}>
            {label}
          </option>
        );
      })}
    </select>
  );
}

export const SORT_VARIANTS = ["lowest", "highest", "name-asc", "name-desc"] as const;
export type SortTypeList = (typeof SORT_VARIANTS)[number];

const SORT_LABELS = {
  lowest: "Price (Lowest)",
  highest: "Price (Highest)",
  "name-asc": "Name (A-Z)",
  "name-desc": "Name (Z-A)",
};
