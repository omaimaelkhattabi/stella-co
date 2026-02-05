/* eslint-disable @next/next/no-img-element */
import cn from "classnames";
import { ComponentPropsWithRef } from "react";
import Link from "next/link";

import styles from "./card.module.scss";
import { Product } from "@/types/Products";

export interface CardProps
  extends Omit<ComponentPropsWithRef<"a">, "id">, Pick<Product, "id" | "name" | "image"> {}
export default function Card({ id, name, image, className, ...props }: CardProps) {
  return (
    <Link className={cn(styles.card, className)} href={`/products/${id}`} {...props}>
      <img src={image} alt={name} className={styles.card_image} />
    </Link>
  );
}
