import { GetReviewsResponse } from "@/types/Reviews";
import { NextResponse } from "next/server";
import { v4 as uuid4 } from "uuid";

export function GET() {
  return NextResponse.json(REVIEWS);
}

export const REVIEWS: GetReviewsResponse = [
  {
    name: "Olivia M.",
    review:
      "A flawless experience from start to finish. The team curated a space that feels refined, balanced, and effortlessly elegant. Every detail was intentional. Truly exceptional work.",
  },
  {
    name: "Daniel R.",
    review:
      "The craftsmanship is outstanding. Our custom pieces look timeless and sophisticated, perfectly complementing the design. Professional, attentive, and remarkably talented.",
  },
  {
    name: "Sarah L.",
    review:
      "They transformed my home with a calm, luxurious aesthetic I didn’t know I needed. Clean lines, soft textures, and a beautifully composed palette. Absolutely stunning.",
  },
  {
    name: "Jonathan K.",
    review:
      "Impeccable taste and incredible attention to detail. Our office now feels elevated and boutique-level, with furniture that looks and feels premium. A world-class team.",
  },
].map((rev) => {
  return {
    ...rev,
    id: uuid4(),
  };
});
