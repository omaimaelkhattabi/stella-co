"use client";

import cn from "classnames";

import styles from "./products.module.scss";
import { ComponentPropsWithRef, useRef } from "react";
import ProductsGallery from "./ProductsGallery";
import Filters from "./Filters";

export type ProductsProps = ComponentPropsWithRef<"div"> & {
  wrapperRef: React.RefObject<HTMLDivElement | null>;
};

export default function Products({ wrapperRef, className, ...props }: ProductsProps) {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  return (
    <div className={cn(styles.products, className)} {...props} ref={sectionRef}>
      <div className="container">
        <h2 className={styles.products_title}>
          See how we&apos;ve transformed <br /> spaces into beautiful works of art.
        </h2>
        <Filters />
        <ProductsGallery sectionRef={sectionRef} wrapperRef={wrapperRef} />
      </div>
    </div>
  );
}
