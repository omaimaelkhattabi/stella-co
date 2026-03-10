/* eslint-disable @next/next/no-img-element */
"use client";

import cn from "classnames";
import { ComponentPropsWithRef } from "react";
import Link from "next/link";
import { FaHeart } from "react-icons/fa6";

import styles from "./card.module.scss";
import { Product } from "@/types/Products";
import formatCurrency from "@/utils/formatCurrency";
import { trpc } from "@/app/_trpc/client";

export interface CardProps
  extends
    Omit<ComponentPropsWithRef<"a">, "id">,
    Pick<Product, "id" | "name" | "image" | "price"> {}
export default function Card({ id, name, image, price, className, ...props }: CardProps) {
  const utils = trpc.useUtils();
  const { data: favoritesData } = trpc.getFavorites.useQuery();
  const isFavorited = favoritesData?.some((p) => p.productId === id) ?? false;

  const addFavorite = trpc.addFavorite.useMutation({
    onSuccess: () => utils.getFavorites.invalidate(),
  });
  const removeFavorite = trpc.removeFavorite.useMutation({
    onSuccess: () => utils.getFavorites.invalidate(),
  });

  function handleFavoriteClick(e: React.MouseEvent) {
    e.preventDefault();
    if (isFavorited) {
      removeFavorite.mutate({ productId: id });
    } else {
      addFavorite.mutate({ productId: id });
    }
  }

  return (
    <Link className={cn(styles.card, className)} href={`/products/${id}`} {...props}>
      <img src={image} alt={name} className={styles.card_image} />
      <div className={styles.card_content}>
        <h3 className={styles.card_title}>{name}</h3>
        <p className={styles.card_currency}>{formatCurrency(price)}</p>
      </div>
      <button
        type="button"
        className={cn(styles.card_favoriteButton, {
          [styles.card_favoriteButton_active]: isFavorited,
        })}
        onClick={handleFavoriteClick}
      >
        <FaHeart className={styles.card_favoriteIcon} />
      </button>
    </Link>
  );
}
