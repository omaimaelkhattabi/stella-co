"use client";

import useProducts from "@/hooks/useProducts";
import styles from "./productsList.module.scss";
import Card from "../UI/Card";
import { SortTypeList } from "../SortFilter/SortFilter";
import sortProducts from "./utils/sortProducts";

export default function ProductsList({
  selectedCategory,
  sortValue,
}: {
  selectedCategory: string;
  sortValue: SortTypeList;
}) {
  const { data: products } = useProducts({ category: selectedCategory });

  if (products?.length === 0) {
    return <div className={styles.productsList}>No products found in this category.</div>;
  }

  if (!products) {
    return <div className={styles.productsList}>Loading...</div>;
  }

  const sortedProducts = sortProducts(products, sortValue);

  return (
    <div className="row g-4">
      {sortedProducts?.map((p) => {
        return (
          <div className="col-3" key={p.id}>
            <Card {...p} className={styles.productsList_card} />
          </div>
        );
      })}
    </div>
  );
}
