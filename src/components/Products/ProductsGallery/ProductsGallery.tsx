"use client";

import useProducts from "@/hooks/useProducts";

function ProductsGallery() {
  const { data } = useProducts();
  console.log(data);

  return <div>ProductsGallery</div>;
}

export default ProductsGallery;
