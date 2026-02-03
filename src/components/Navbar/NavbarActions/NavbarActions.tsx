import { ComponentPropsWithRef } from "react";
import { FaRegUser, FaRegHeart, FaShoppingBag } from "react-icons/fa";
import cn from "classnames";

import styles from "./navbarActions.module.scss";
import BaseLink from "@/components/UI/BaseLink";

export type NavbarActionsProps = ComponentPropsWithRef<"div">;
export default function NavbarActions({ className, ...props }: NavbarActionsProps) {
  return (
    <div className={cn(styles.navbarActions, className)} {...props}>
      {NAVBAR_ACTIONS_VARIANTS.map((action) => {
        const Icon = action.icon;
        return (
          <BaseLink key={action.href} href={action.href} shape="rounded" size="sm" variant="solid">
            <Icon />
          </BaseLink>
        );
      })}
    </div>
  );
}

const NAVBAR_ACTIONS_VARIANTS = [
  {
    icon: FaRegUser,
    href: "/login",
  },
  {
    icon: FaRegHeart,
    href: "/favorites",
  },
  {
    icon: FaShoppingBag,
    href: "/cart",
  },
] as const;
