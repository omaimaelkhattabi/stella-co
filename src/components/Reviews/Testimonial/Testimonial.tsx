import cn from "classnames";
import { ComponentPropsWithRef } from "react";

import styles from "./testimonial.module.scss";
import { Review } from "@/types/Reviews";

type TestimonialProps = ComponentPropsWithRef<"div"> & Omit<Review, "id">;

export default function Testimonial({ name, review, className, ...props }: TestimonialProps) {
  return (
    <div className={cn(styles.testimonial, className)} {...props}>
      <h2 className={styles.testimonial_name}>{name}</h2>
      <p className={styles.testimonial_review}>{review}</p>
    </div>
  );
}
