import cn from "classnames";

import styles from "./products.module.scss";
import { ComponentPropsWithRef } from "react";
import Filters from "./Filters";
import ProductsGallery from "./ProductsGallery";

export type ProductsProps = ComponentPropsWithRef<"div">;

export default function Products({ className, ...props }: ProductsProps) {
  return (
    <div className={cn(styles.products, className)} {...props}>
      <div className="container">
        <h2 className={styles.products_title}>
          See how we&apos;ve transformed <br /> spaces into beautiful works of art.
        </h2>
        <Filters />
        <ProductsGallery />
      </div>
    </div>
  );
}
