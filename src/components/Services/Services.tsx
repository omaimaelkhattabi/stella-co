import cn from "classnames";
import styles from "./services.module.scss";
import { ComponentPropsWithRef } from "react";
import ServicesList from "./ServicesList";

export type ServicesProps = ComponentPropsWithRef<"div">;
export default function Services({ className, ...props }: ServicesProps) {
  return (
    <div className={cn(styles.services, className)} {...props}>
      <div className="container">
        <h2 className={styles.services_title}>Transform your home in 3 steps</h2>
        <ServicesList />
      </div>
    </div>
  );
}
