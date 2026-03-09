"use client";

import { useState } from "react";
import Filters from "../Products/Filters";
import ProductsList from "../ProductsList";
import SortFilter from "../SortFilter";

import styles from "./catalogue.module.scss";
import { SortTypeList } from "../SortFilter/SortFilter";

export default function Catalogue() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [sortValue, setSortValue] = useState<SortTypeList>("lowest");
  console.log(sortValue);
  return (
    <div className="container">
      <div className={styles.catalogue_header}>
        <Filters selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} />
        <SortFilter setSortValue={setSortValue} />
      </div>
      <ProductsList selectedCategory={selectedCategory} sortValue={sortValue} />
    </div>
  );
}
