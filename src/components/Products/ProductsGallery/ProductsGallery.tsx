"use client";

import cn from "classnames";

import Card from "@/components/UI/Card";
import useProducts from "@/hooks/useProducts";
import { ComponentPropsWithRef } from "react";

import styles from "./productsGallery.module.scss";

type ProductsGalleryProps = ComponentPropsWithRef<"div">;

export default function ProductsGallery({ className, ...props }: ProductsGalleryProps) {
  const { data: products, isLoading, isError } = useProducts();

  if (isLoading) {
    return <div className="row">Loading...</div>;
  }

  if (isError || !products) {
    return <div className="row">Error loading products.</div>;
  }

  return (
    <div className={cn(styles.productsGallery, className)} {...props}>
      {products.map((product) => (
        <div key={product.id} className={styles.productsGallery_item}>
          <Card {...product} />
        </div>
      ))}
    </div>
  );
}
