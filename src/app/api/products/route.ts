import { NextResponse } from "next/server";

export async function GET() {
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

    const allProducts = await response.json();

    return NextResponse.json(allProducts);
  } catch (error) {
    return NextResponse.json({
      error: (error as Error).message,
      status: 500,
    });
  }
}
