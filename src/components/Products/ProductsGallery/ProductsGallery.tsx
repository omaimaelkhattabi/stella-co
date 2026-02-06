"use client";

import cn from "classnames";

import Card from "@/components/UI/Card";
import useProducts from "@/hooks/useProducts";
import { ComponentPropsWithRef } from "react";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLayoutEffect, useRef } from "react";

import styles from "./productsGallery.module.scss";

type ProductsGalleryProps = ComponentPropsWithRef<"div">;

export default function ProductsGallery({ className, ...props }: ProductsGalleryProps) {
  const { data: products, isLoading, isError } = useProducts({ isFeatured: true });

  const sectionRef = useRef<HTMLDivElement | null>(null);
  const cardsRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    if (!products || !cardsRef.current || !sectionRef.current) return;

    gsap.registerPlugin(ScrollTrigger);

    const cards = cardsRef.current.querySelectorAll(".card") as NodeListOf<HTMLAnchorElement>;
    const cardWidth = cards[0].offsetWidth;
    // const gap = 16;

    const totalX = (cards.length - 4) * cardWidth;

    // The first value of start or end are related to the animated element, and the second value is related to the viewport.

    const ctx = gsap.context(() => {
      gsap.to(cardsRef.current, {
        x: -totalX,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top center",
          pin: true,
          end: `+=${totalX}`,
          scrub: 1,
          anticipatePin: 1,
          markers: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [products]);

  if (isLoading) return <div>Loading...</div>;
  if (isError || !products) return <div>Error loading products.</div>;

  return (
    <section ref={sectionRef} className="horizontal-section">
      <div
        ref={cardsRef}
        className={cn("cards row g-3", styles.productsGallery, className)}
        {...props}
      >
        {products.map((product) => (
          <div key={product.id} className="card col-md-3">
            <Card {...product} />
          </div>
        ))}
      </div>
    </section>
  );
}
