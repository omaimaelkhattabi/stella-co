import { SortTypeList } from "@/components/SortFilter/SortFilter";
import { GetProductsResponse } from "@/types/Products";

export default function sortProducts(products: GetProductsResponse, sortValue: SortTypeList) {
  if (!sortValue) return products;

  const sorted = [...products];

  switch (sortValue) {
    case "lowest":
      return sorted.sort((a, b) => a.price - b.price);
    case "highest":
      return sorted.sort((a, b) => b.price - a.price);
    case "name-asc":
      return sorted.sort((a, b) => a.name.localeCompare(b.name));
    case "name-desc":
      return sorted.sort((a, b) => b.name.localeCompare(a.name));
    default:
      return products;
  }
}
