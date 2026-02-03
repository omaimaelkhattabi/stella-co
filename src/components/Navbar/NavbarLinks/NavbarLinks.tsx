import cn from "classnames";

import styles from "./navbarLinks.module.scss";
import { ComponentPropsWithRef } from "react";
import BaseLink from "@/components/UI/BaseLink";

export type NavbarLinksProps = ComponentPropsWithRef<"div">;

export default function NavbarLinks({ className, ...props }: NavbarLinksProps) {
  return (
    <div className={cn(styles.navbarLinks, className)} {...props}>
      {NAVBAR_LINKS.map(({ href, label }) => (
        <BaseLink key={href} href={href} variant="unstyled" size="md">
          {label}
        </BaseLink>
      ))}
    </div>
  );
}

const NAVBAR_LINKS = [
  {
    href: "/",
    label: "Home",
  },
  {
    href: "/projects",
    label: "Projects",
  },
  {
    href: "/services",
    label: "Services",
  },
  {
    href: "/products",
    label: "Products",
  },
  {
    href: "/contact",
    label: "Contact-Us",
  },
] as const;
