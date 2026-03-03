"use client";

import useProducts from "@/hooks/useProducts";
import styles from "./productsList.module.scss";
import Card from "../UI/Card";

export default function ProductsList() {
  const { data: products } = useProducts();
  return (
    <div className="row g-4">
      {products?.map((p) => {
        return (
          <div className="col-3" key={p.id}>
            <Card {...p} className={styles.productsList_card} />
          </div>
        );
      })}
    </div>
  );
}
