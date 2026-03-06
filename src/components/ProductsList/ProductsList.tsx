"use client";

import useProducts from "@/hooks/useProducts";
import styles from "./productsList.module.scss";
import Card from "../UI/Card";

export default function ProductsList({ selectedCategory }: { selectedCategory: string }) {
  const { data: products } = useProducts({ category: selectedCategory });

  if (products?.length === 0) {
    return <div className={styles.productsList}>No products found in this category.</div>;
  }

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
