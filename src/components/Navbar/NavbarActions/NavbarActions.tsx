import { ComponentPropsWithRef } from "react";
import { FaRegUser, FaRegHeart, FaShoppingBag } from "react-icons/fa";
import cn from "classnames";

import styles from "./navbarActions.module.scss";
import BaseLink from "@/components/UI/BaseLink";
import { FavoritesBadge } from "./Badges";
export type NavbarActionsProps = ComponentPropsWithRef<"div">;
export default function NavbarActions({ className, ...props }: NavbarActionsProps) {
  return (
    <div className={cn(styles.navbarActions, className)} {...props}>
      {NAVBAR_ACTIONS_VARIANTS.map((action) => {
        const Icon = action.icon;
        const Badge = "badge" in action ? action.badge : null;

        return (
          <BaseLink
            key={action.href}
            href={action.href}
            shape="rounded"
            size="xs"
            variant="solid"
            className={styles.navbarActions_item}
          >
            <Icon />
            {Badge && <Badge />}
          </BaseLink>
        );
      })}
    </div>
  );
}

type NavbarActionVariant = {
  icon: React.ComponentType;
  href: string;
  badge?: React.ComponentType;
};

const NAVBAR_ACTIONS_VARIANTS: NavbarActionVariant[] = [
  {
    icon: FaRegUser,
    href: "/login",
  },
  {
    icon: FaRegHeart,
    href: "/favorites",
    badge: FavoritesBadge,
  },
  {
    icon: FaShoppingBag,
    href: "/cart",
  },
];
