import Filters from "../Products/Filters";
import ProductsList from "../ProductsList";
import SortFilter from "../SortFilter";

import styles from "./catalogue.module.scss";

export default function Catalogue() {
  return (
    <div className="container">
      <div className={styles.catalogue_header}>
        <Filters />
        <SortFilter />
      </div>
      <ProductsList />
    </div>
  );
}
