import cn from "classnames";

import styles from "./filters.module.scss";
import { ComponentPropsWithRef, Dispatch, SetStateAction } from "react";
import { MdOutlineBedroomParent, MdOutlineRoomService, MdMenuBook } from "react-icons/md";
import { TbLocationPlus } from "react-icons/tb";

export type FiltersProps = ComponentPropsWithRef<"div"> & {
  selectedCategory: string;
  setSelectedCategory: Dispatch<SetStateAction<FiltersProps["selectedCategory"]>>;
};

export default function Filters({
  selectedCategory,
  setSelectedCategory,
  className,
  ...props
}: FiltersProps) {
  return (
    <div className={cn(styles.filters, className)} {...props}>
      {FILTERS_VARIANTS.map(({ label }) => (
        <button
          type="button"
          key={label}
          className={cn(styles.filters_button, {
            [styles.filters_selectedCategory]: label === selectedCategory,
          })}
          onClick={() => setSelectedCategory(label)}
        >
          <span>{label}</span>
        </button>
      ))}
    </div>
  );
}

const FILTERS_VARIANTS = [
  { label: "all", icon: MdMenuBook },
  { label: "office", icon: MdMenuBook },
  { label: "living room", icon: MdOutlineRoomService },
  { label: "kitchen", icon: MdMenuBook },
  { label: "bedroom", icon: MdOutlineBedroomParent },
  { label: "dinning", icon: TbLocationPlus },
  { label: "kids", icon: TbLocationPlus },
] as const;
