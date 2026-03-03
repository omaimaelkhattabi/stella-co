import Filters from "../Products/Filters";
import ProductsList from "../ProductsList";

export default function Catalogue() {
  return (
    <div className="container">
      <Filters />
      <ProductsList />
    </div>
  );
}
