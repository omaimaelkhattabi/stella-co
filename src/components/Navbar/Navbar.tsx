import cn from "classnames";

import styles from "./navbar.module.scss";
import { ComponentPropsWithRef } from "react";
import Link from "next/link";
import NavbarLinks from "./NavbarLinks";
import NavbarActions from "./NavbarActions";

export type NavbarProps = ComponentPropsWithRef<"div">;

export default function Navbar({ className, ...props }: NavbarProps) {
  return (
    <div className={cn(styles.navbar, className)} {...props}>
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
