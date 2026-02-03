import { ComponentPropsWithRef } from "react";
import Link from "next/link";
import cn from "classnames";

import styles from "./baseLink.module.scss";

export interface BaseLinkProps extends Omit<ComponentPropsWithRef<"a">, "href"> {
  variant?: "outline" | "solid" | "unstyled";
  size?: "xs" | "sm" | "md" | "lg";
  shape?: "rounded" | "square" | "pill";
  href: string;
}

export default function BaseLink({
  variant = "solid",
  size = "md",
  shape = "pill",
  href,
  className,
  ...props
}: BaseLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        styles.link,
        styles[`link_${variant}`],
        styles[`link_${size}`],
        styles[`link_${shape}`],
        className,
      )}
      {...props}
    />
  );
}
