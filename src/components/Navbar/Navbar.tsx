"use client";

import cn from "classnames";

import styles from "./navbar.module.scss";
import { ComponentPropsWithRef } from "react";
import Link from "next/link";
import NavbarLinks from "./NavbarLinks";
import NavbarActions from "./NavbarActions";
import { usePathname } from "next/navigation";

export type NavbarProps = ComponentPropsWithRef<"div">;

export default function Navbar({ className, ...props }: NavbarProps) {
  const pathname = usePathname();

  const isHomePage = pathname === "/";
  const variant = getNavbarVariant({ isHomePage });

  return (
    <div className={cn(styles.navbar, styles[`navbar_${variant}`], className)} {...props}>
      <div className="container">
        <div className={styles.navbar_container}>
          <Link href="/" className={styles.navbar_logo}>
            Stella & Co
          </Link>
          <NavbarLinks />
          <NavbarActions />
        </div>
      </div>
    </div>
  );
}

function getNavbarVariant({ isHomePage }: { isHomePage: boolean }) {
  if (isHomePage) {
    return "blured";
  } else {
    return "solid";
  }
}
