import cn from "classnames";

import styles from "./sortFilter.module.scss";
import { ComponentPropsWithRef } from "react";
import Select from "../Select";

export type SortFilterProps = ComponentPropsWithRef<"div">;

export default function SortFilter({ className, ...props }: SortFilterProps) {
  return (
    <div className={cn(styles.sortFilter, className)} {...props}>
      <span>Sort By:</span>
      <Select />
    </div>
  );
}
