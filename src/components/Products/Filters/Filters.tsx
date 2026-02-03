import cn from "classnames";

import styles from "./filters.module.scss";
import { ComponentPropsWithRef } from "react";
import { MdOutlineBedroomParent, MdOutlineRoomService, MdMenuBook } from "react-icons/md";
import { TbLocationPlus } from "react-icons/tb";

export type FiltersProps = ComponentPropsWithRef<"div">;

export default function Filters({ className, ...props }: FiltersProps) {
  return (
    <div className={cn(styles.filters, className)} {...props}>
      {FILTERS_VARIANTS.map(({ label, icon: Icon }) => (
        <button type="button" key={label} className={styles.filters_button}>
          <Icon className={styles.filter_icon} />
          <span>{label}</span>
        </button>
      ))}
    </div>
  );
}

const FILTERS_VARIANTS = [
  { label: "bedroom", icon: MdOutlineBedroomParent },
  { label: "living room", icon: MdOutlineRoomService },
  { label: "office", icon: MdMenuBook },
  { label: "explore more", icon: TbLocationPlus },
] as const;
