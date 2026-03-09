import { GetProductsResponse } from "@/types/Products";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const isFeatured = searchParams.get("featured") === "true";
  const category = searchParams.get("category");

  const apiUrl = process.env.NEXT_PUBLIC_API_URL;

  if (!apiUrl) {
    return NextResponse.json(
      { error: "NEXT_PUBLIC_API_URL not defined in environment" },
      { status: 500 },
    );
  }

  try {
    const response = await fetch(`${apiUrl}/react-store-products`);

    if (!response.ok) {
      throw new Error("Failed to fetch products");
    }

    const allProducts: GetProductsResponse = await response.json();

    const filteredProducts = filterProducts({ products: allProducts, isFeatured, category });

    return NextResponse.json(filteredProducts);
  } catch (error) {
    return NextResponse.json(
      { error: (error as Error).message },
      { status: 500 },
    );
  }
}

function filterProducts({
  products,
  isFeatured,
  category,
}: {
  products: GetProductsResponse;
  isFeatured?: boolean;
  category?: string | null;
}) {
  if (!isFeatured && !category) return products;

  return products.filter((product) => {
    if (isFeatured) {
      return product.featured === isFeatured;
    }
    if (category === "all") return true;

    if (category) {
      return product.category === category;
    }

    return true;
  });
}
