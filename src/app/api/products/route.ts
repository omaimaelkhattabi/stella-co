import { GetProductsResponse } from "@/types/Products";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const isFeatured = searchParams.get("featured") === "true";

  const apiUrl = process.env.NEXT_PUBLIC_API_URL;

  if (!apiUrl) {
    return NextResponse.json({
      error: "NEXT_PUBLIC_API_URL not defined in environment",
      status: 500,
    });
  }

  try {
    const response = await fetch(`${apiUrl}/react-store-products`);

    if (!response.ok) {
      throw new Error("Failed to fetch products");
    }

    const allProducts: GetProductsResponse = await response.json();

    const filteredProducts = filterProducts({ products: allProducts, isFeatured });

    return NextResponse.json(filteredProducts);
  } catch (error) {
    return NextResponse.json({
      error: (error as Error).message,
      status: 500,
    });
  }
}

function filterProducts({
  products,
  isFeatured,
}: {
  products: GetProductsResponse;
  isFeatured: boolean;
}) {
  if (!isFeatured) return products;

  return products.filter((product) => product.featured === isFeatured);
}
