import cn from "classnames";

import styles from "./productsView.module.scss";
import { ComponentPropsWithRef } from "react";
import ProductsBanner from "@/components/ProductsBanner";
import Catalogue from "@/components/Catalogue";

export type ProductsViewProps = ComponentPropsWithRef<"div">;

export default function ProductsView({ className, ...props }: ProductsViewProps) {
  return (
    <div className={cn(styles.productsView, className)} {...props}>
      <ProductsBanner />
      <Catalogue />
    </div>
  );
}
