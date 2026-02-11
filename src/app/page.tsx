"use client";

import Hero from "@/components/Hero";
import Products from "@/components/Products";
import Projects from "@/components/Projects/Projects";
import Reviews from "@/components/Reviews";
import Services from "@/components/Services";
import { useRef } from "react";

export default function Home() {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  return (
    <>
      <Hero />
      <div ref={wrapperRef}>
        <Projects />
        <Products wrapperRef={wrapperRef} />
        <Services />
        <Reviews />
      </div>
    </>
  );
}
