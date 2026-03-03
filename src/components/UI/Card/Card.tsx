/* eslint-disable @next/next/no-img-element */
import cn from "classnames";
import { ComponentPropsWithRef } from "react";
import Link from "next/link";

import styles from "./card.module.scss";
import { Product } from "@/types/Products";
import formatCurrency from "@/utils/formatCurrency";

export interface CardProps
  extends
    Omit<ComponentPropsWithRef<"a">, "id">,
    Pick<Product, "id" | "name" | "image" | "price"> {}
export default function Card({ id, name, image, price, className, ...props }: CardProps) {
  return (
    <Link className={cn(styles.card, className)} href={`/products/${id}`} {...props}>
      <img src={image} alt={name} className={styles.card_image} />
      <div className={styles.card_content}>
        <h3 className={styles.card_title}>{name}</h3>
        <p className={styles.card_currency}>{formatCurrency(price)}</p>
      </div>
    </Link>
  );
}
