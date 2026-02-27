"use client";

import cn from "classnames";

import styles from "./navbarLinks.module.scss";
import { ComponentPropsWithRef } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";

export type NavbarLinksProps = ComponentPropsWithRef<"div">;

export default function NavbarLinks({ className, ...props }: NavbarLinksProps) {
  const pathname = usePathname();
  return (
    <div className={cn(styles.navbarLinks, className)} {...props}>
      {NAVBAR_LINKS.map(({ href, label }) => (
        <Link
          key={href}
          href={href}
          className={cn(styles.navbarLinks_item, {
            [styles.navbarLinks_activeItem]: pathname === href,
          })}
        >
          {label}
        </Link>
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
    label: "Contact",
  },
] as const;
