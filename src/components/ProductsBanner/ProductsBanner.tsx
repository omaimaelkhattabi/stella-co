/* eslint-disable @next/next/no-img-element */

import cn from "classnames";

import styles from "./productsBanner.module.scss";
import { ComponentPropsWithRef } from "react";

type ProductsBannerProps = ComponentPropsWithRef<"div">;

export default function ProductsBanner({ className, ...props }: ProductsBannerProps) {
  return (
    <div className={cn(styles.productsBanner, className)} {...props}>
      <div className="container">
        <div className="row align-items-center">
          <div className="col">
            <div className={styles.productsBanner_content}>
              <h2 className={styles.productsBanner_title}>Crafted with Care. Designed for You.</h2>
              <p className={styles.productsBanner_note}>
                Each piece in our collection is thoughtfully designed and carefully crafted to bring
                comfort, character, and lasting quality into your home. From timeless silhouettes to
                refined details, our furniture is made to be lived in and loved for years to come.
              </p>
              <div className={styles.productsBanner_buttonContainer}>
                <button className={styles.productsBanner_button}>
                  Discover our new collection
                </button>
              </div>
            </div>
          </div>
          <div className="col">
            <div className={styles.productsBanner_media}>
              <img
                src="/assets/products-banner.jpg"
                alt=""
                className={styles.productsBanner_image}
              />
              <img
                src="/assets/products-accent-image.jpg"
                alt=""
                className={styles.productsBanner_accentImage}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
