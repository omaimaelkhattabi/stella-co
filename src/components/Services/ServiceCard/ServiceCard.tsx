import cn from "classnames";

import styles from "./serviceCard.module.scss";
import { ComponentPropsWithRef } from "react";
import { Service } from "@/types/Services";

export type ServiceCardProps = ComponentPropsWithRef<"div"> & Service & { index: number };

export default function ServiceCard({
  title,
  description,
  image,
  index,
  className,
  ...props
}: ServiceCardProps) {
  return (
    <div className={cn(styles.serviceCard, className)} {...props}>
      <span className={styles.serviceCard_numbredTitle}>
        {index < 10 ? 0 : ""}
        {index + 1}
      </span>
      <h2 className={styles.serviceCard_title}>{title}</h2>
      <p className={styles.serviceCard_description}>{description}</p>
      <img src={image} alt="service_image" className={styles.serviceCard_image} />
    </div>
  );
}
