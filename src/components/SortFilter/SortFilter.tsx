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
        options={SORT_VARIANTS}
        labels={SORT_LABELS}
        onChange={(e) => setSortValue(e.target.value)}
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
