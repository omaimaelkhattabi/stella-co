"use client";

import { trpc } from "@/app/_trpc/client";

import styles from "./badges.module.scss";

export function FavoritesBadge() {
  const { data } = trpc.getFavorites.useQuery();
  const count = data?.length ?? 0;
  if (count === 0) return null;

  return <span className={styles.favoritesBadge}>{count}</span>;
}
