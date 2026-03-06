"use client";

import { useState } from "react";
import Filters from "../Products/Filters";
import ProductsList from "../ProductsList";
import SortFilter from "../SortFilter";

import styles from "./catalogue.module.scss";

export default function Catalogue() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  return (
    <div className="container">
      <div className={styles.catalogue_header}>
        <Filters selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} />
        <SortFilter />
      </div>
      <ProductsList selectedCategory={selectedCategory} />
    </div>
  );
}
