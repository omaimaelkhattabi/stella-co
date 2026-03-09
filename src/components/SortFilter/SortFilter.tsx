import cn from "classnames";

import styles from "./sortFilter.module.scss";
import { ComponentPropsWithRef, Dispatch, SetStateAction } from "react";
import Select from "../Select";

export type SortFilterProps = ComponentPropsWithRef<"div"> & {
  setSortValue: Dispatch<SetStateAction<SortTypeList>>;
};

export default function SortFilter({ setSortValue, className, ...props }: SortFilterProps) {
  return (
    <div className={cn(styles.sortFilter, className)} {...props}>
      <Select
        options={sortOptions}
        onChange={(e) => setSortValue(e.target.value as SortTypeList)}
      />
    </div>
  );
}

export const SORT_VARIANTS = ["lowest", "highest", "name-asc", "name-desc"] as const;
export type SortTypeList = (typeof SORT_VARIANTS)[number];

const SORT_LABELS = {
  lowest: "Price (Lowest)",
  highest: "Price (Highest)",
  "name-asc": "Name (A - Z)",
  "name-desc": "Name (Z - A)",
};

const sortOptions = SORT_VARIANTS.map((variant) => ({
  value: variant,
  label: SORT_LABELS[variant],
}));
