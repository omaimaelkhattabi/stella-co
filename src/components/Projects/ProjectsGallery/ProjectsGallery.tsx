/* eslint-disable @next/next/no-img-element */

import cn from "classnames";

import styles from "./projectsGallery.module.scss";
import { ComponentPropsWithRef } from "react";
import BaseLink from "@/components/UI/BaseLink";
import { IoNavigate } from "react-icons/io5";

export type ProjectsGalleryProps = ComponentPropsWithRef<"div">;
export default function ProjectsGallery({ className, ...props }: ProjectsGalleryProps) {
  return (
    <div className={cn(styles.projectsGallery, className)} {...props}>
      {GALLERY_IMAGES.map(({ image, title }, index) => (
        <div key={index} className={styles.projectsGallery_imageContainer}>
          <img src={image} alt="Project" className={styles.projectsGallery_image} />
          <BaseLink className={styles.projectsGallery_titleLink} href="/projects" size="sm">
            <IoNavigate className={styles.projectsGallery_icon} />
            <span className={styles.projectsGallery_title}>{title}</span>
          </BaseLink>
        </div>
      ))}
    </div>
  );
}

const GALLERY_IMAGES = [
  { image: "/assets/project6.jpg", title: "minimalist design" },
  { image: "/assets/project1.jpg", title: "decorative wooden accents" },
  { image: "/assets/project3.jpg", title: "Exlusive home accessories" },
  { image: "/assets/project5.jpg", title: "modern interior design" },
];
