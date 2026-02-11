import { GetServicesResponse } from "@/types/Services";
import { NextResponse } from "next/server";
import { v4 as uuid4 } from "uuid";
export async function GET() {
  return NextResponse.json(SERVICES);
}

export const SERVICES: GetServicesResponse = [
  {
    title: "Vision & Plot",
    image: "/assets/service1.jpg",
    description:
      "We take the time to understand your lifestyle, preferences, and aspirations, translating your ideas into a clear direction.",
  },
  {
    title: "Design & Planning",
    image: "/assets/service2.jpg",
    description:
      "We translate the concept into thoughtful layouts and curated selections. Every detail is intentional and aligned with the overall vision.",
  },
  {
    title: "Execution & Reveal",
    image: "/assets/service3.jpg",
    description:
      "We bring the design to life with precision and care. The result is a space that feels cohesive, elevated, and truly yours.",
  },
].map((step) => {
  return {
    ...step,
    id: uuid4(),
  };
});
