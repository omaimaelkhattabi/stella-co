"use client";

import cn from "classnames";

import Card from "@/components/UI/Card";
import useProducts from "@/hooks/useProducts";
import { ComponentPropsWithRef, RefObject, useRef } from "react";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLayoutEffect } from "react";

import styles from "./productsGallery.module.scss";

type ProductsGalleryProps = ComponentPropsWithRef<"div"> & {
  sectionRef: RefObject<HTMLDivElement | null>;
  wrapperRef: RefObject<HTMLDivElement | null>;
};

export default function ProductsGallery({
  wrapperRef,
  sectionRef,
  className,
  ...props
}: ProductsGalleryProps) {
  const { data: products, isLoading, isError } = useProducts({ isFeatured: true });
  console.log(products);

  const cardsRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    if (!products || !cardsRef.current || !sectionRef.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const cards = cardsRef.current.querySelectorAll(".card") as NodeListOf<HTMLDivElement>;
    const cardWidth = cards[0].offsetWidth;
    const totalX = (cards.length - 4) * cardWidth;
    const ctx = gsap.context(() => {
      gsap.to(cardsRef.current, {
        x: -totalX,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 15%",
          pinSpacing: false,
          pin: wrapperRef.current,
          end: `+=${totalX * 2}`,
          scrub: true,
          anticipatePin: 1,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [products]);

  if (isLoading) return <div>Loading...</div>;
  if (isError || !products) return <div>Error loading products.</div>;

  return (
    <div
      ref={cardsRef}
      className={cn("cards row g-3", styles.productsGallery, className)}
      {...props}
    >
      {products.map((product) => (
        <div key={product.id} className="card col-md-3">
          <Card {...product} className={styles.productsGallery_card} />
        </div>
      ))}
    </div>
  );
}
