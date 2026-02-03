/* eslint-disable @next/next/no-img-element */

import cn from "classnames";

import styles from "./gallery.module.scss";
import { ComponentPropsWithRef } from "react";
import BaseLink from "@/components/UI/BaseLink";

export type GalleryProps = ComponentPropsWithRef<"div">;

export default function Gallery({ className, ...props }: GalleryProps) {
  return (
    <div className={cn(styles.gallery, className)} {...props}>
      <h3 className={styles.gallery_title}>Over 300 spaces uniquely designed</h3>
      <div className={styles.gallery_grid}>
        {GALLERY_IMAGES.map((image, index) => (
          <img
            key={index}
            src={image}
            alt={`Gallery item ${index + 1}`}
            className={styles.gallery_image}
          />
        ))}
      </div>

      <BaseLink href="/projects" variant="outline" className={styles.gallery_link}>
        View all projects
      </BaseLink>
    </div>
  );
}

const GALLERY_IMAGES = [
  "/assets/gallery1.jpg",
  "/assets/gallery2.jpg",
  "/assets/gallery3.jpg",
  "/assets/gallery4.jpg",
  "/assets/gallery5.jpg",
];
